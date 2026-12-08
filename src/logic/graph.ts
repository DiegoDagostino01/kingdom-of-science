import { ERAS, type EraId } from '../data/eras';
import { RESOURCES } from '../data/resources';
import { NODE_BY_ID, TECH_TREE, type TechNode } from '../data/techTree';

export type NodeState = 'locked' | 'available' | 'unlocked';
export type Unlocked = ReadonlySet<string>;

export function isAvailable(id: string, unlocked: Unlocked): boolean {
  const node = NODE_BY_ID.get(id);
  return !!node && node.prerequisites.every((p) => unlocked.has(p));
}

export function getNodeState(id: string, unlocked: Unlocked): NodeState {
  if (unlocked.has(id)) return 'unlocked';
  return isAvailable(id, unlocked) ? 'available' : 'locked';
}

/** Throws on duplicate ids, unknown prerequisites or cycles (DFS with a "visiting" mark). */
export function validateTree(nodes: readonly TechNode[]): void {
  const byId = new Map<string, TechNode>();
  for (const n of nodes) {
    if (byId.has(n.id)) throw new Error(`Duplicate tech id: ${n.id}`);
    byId.set(n.id, n);
  }
  for (const n of nodes) {
    for (const p of n.prerequisites) {
      if (!byId.has(p)) throw new Error(`"${n.id}" requires unknown tech "${p}"`);
    }
  }
  const marks = new Map<string, 'visiting' | 'done'>();
  const visit = (id: string, path: string[]): void => {
    if (marks.get(id) === 'done') return;
    if (marks.get(id) === 'visiting')
      throw new Error(`Cycle detected: ${[...path, id].join(' → ')}`);
    marks.set(id, 'visiting');
    for (const p of byId.get(id)?.prerequisites ?? []) visit(p, [...path, id]);
    marks.set(id, 'done');
  };
  for (const n of nodes) visit(n.id, []);

  // Survival Mode: a node may only cost (or boost) materials you can already gather.
  const ancestors = (id: string, out = new Set<string>()): Set<string> => {
    for (const p of byId.get(id)?.prerequisites ?? []) if (!out.has(p)) ancestors(p, out.add(p));
    return out;
  };
  for (const n of nodes) {
    const before = ancestors(n.id);
    const check = (ids: string[], allowSelf: boolean) => {
      for (const r of RESOURCES) {
        const gate = r.unlockedBy;
        if (!ids.includes(r.id) || !gate || before.has(gate) || (allowSelf && gate === n.id))
          continue;
        throw new Error(`"${n.id}" uses ${r.id} before "${gate}" (which unlocks it) is required`);
      }
    };
    check(Object.keys(n.cost ?? {}), false);
    check(Object.keys(n.boost ?? {}), true);
  }
}

export function getDependents(id: string, nodes: readonly TechNode[] = TECH_TREE): TechNode[] {
  return nodes.filter((n) => n.prerequisites.includes(id));
}

/** The node plus every node it transitively requires. */
export function prerequisiteClosure(id: string): Set<string> {
  const out = new Set<string>();
  const walk = (cur: string): void => {
    if (out.has(cur)) return;
    out.add(cur);
    NODE_BY_ID.get(cur)?.prerequisites.forEach(walk);
  };
  walk(id);
  return out;
}

/** Everything still missing on the way to `id`, including `id` itself. */
export function missingChain(id: string, unlocked: Unlocked): Set<string> {
  return new Set([...prerequisiteClosure(id)].filter((n) => !unlocked.has(n)));
}

export const NODE_WIDTH = 172;
export const NODE_HEIGHT = 186;
/** Below this zoom, cards draw as light tiles and all stay mounted (no culling churn while panning). */
export const FAR_ZOOM = 0.5;
const MARGIN = 28;
/** Minimum horizontal breathing room between a card and anything it unlocks. */
const STEP_GAP = 190;
/** Per-card horizontal drift on top of STEP_GAP, so nothing lines up into columns. */
const DRIFT_X = 240;
/** Per-card vertical drift on each target, so strands never settle into rows. */
const DRIFT_Y = 110;
/** Cards this close horizontally must be stacked with GAP_Y clear space between them. */
const GAP_X = 96;
const GAP_Y = 96;
const ERA_PAD = 36;
const ERA_GAP = 120;
const ERA_LABEL_SPACE = 40;
const ERA_LABEL_WIDTH = 280;
export const OUTLINE_STEP = 32;
const OUTLINE_SMOOTH = 3;
const SETTLE_SWEEPS = 4;
const SLIDE_STEP = 170;
const MAX_SLIDES = 3;
/** Vertical px a card would rather be off its ideal height than slide 1px sideways. */
const SLIDE_COST = 0.4;
const ROADMAP_TOP = MARGIN + 56;

export interface Point {
  x: number;
  y: number;
}
/** A soft, hand-drawn era band: top/bottom edges sampled every OUTLINE_STEP from `x`. */
export interface EraShape {
  x: number;
  top: number[];
  bottom: number[];
  label: Point;
}
export interface Layout {
  nodes: Record<string, Point>;
  eras: Partial<Record<EraId, EraShape>>;
}

/** Stable 0..1 pseudo-random per string, so the organic drift is identical on every load. */
function hash01(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return (h >>> 0) / 4294967296;
}

/**
 * Left-to-right placement without columns: a card sits STEP_GAP plus its own drift past its
 * rightmost prerequisite. Unpinned cards are then pulled right toward what they unlock so
 * late-era starters don't strand at the far left.
 */
function flowX(nodes: readonly TechNode[]): Map<string, number> {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const drift = (id: string) => hash01(`${id}:x`) * DRIFT_X;
  const xs = new Map<string, number>();
  const xOf = (id: string): number => {
    let x = xs.get(id);
    if (x === undefined) {
      const prereqs = byId.get(id)!.prerequisites.filter((p) => byId.has(p));
      const after = Math.max(MARGIN - NODE_WIDTH - STEP_GAP, ...prereqs.map(xOf));
      x = after + NODE_WIDTH + STEP_GAP + drift(id);
      xs.set(id, x);
    }
    return x;
  };
  nodes.forEach((n) => xOf(n.id));

  const dependents = new Map<string, string[]>();
  for (const n of nodes) {
    for (const p of n.prerequisites) {
      if (byId.has(p)) dependents.set(p, [...(dependents.get(p) ?? []), n.id]);
    }
  }
  // Right-to-left, so every dependent has already settled when its prerequisite moves.
  for (const n of [...nodes].sort((a, b) => xs.get(b.id)! - xs.get(a.id)!)) {
    const deps = dependents.get(n.id);
    if (!deps || (n.era === 'stone' && n.prerequisites.length === 0)) continue;
    const latest = Math.min(...deps.map((d) => xs.get(d)!)) - NODE_WIDTH - STEP_GAP - drift(n.id);
    if (latest > xs.get(n.id)!) xs.set(n.id, latest);
  }
  return xs;
}

/**
 * Places every card (x and y) in one left-to-right pass, then refines it with a few sweeps.
 *
 * A card starts no earlier than its flowX home and a full step past every prerequisite. If its
 * ideal height (the mean of its placed neighbours, plus drift) is crowded, it may instead slide
 * right, which pushes everything it unlocks along with it, so siblings cascade diagonally instead
 * of stacking into a column. Cards only crowd cards of the same stream (era band).
 */
function flowLayout(
  nodes: readonly TechNode[],
  streamOf: (n: TechNode) => string,
  links: (id: string) => readonly string[],
): { xs: Map<string, number>; ys: Map<string, number> } {
  const home = flowX(nodes);
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const prereqsOf = (id: string) => byId.get(id)!.prerequisites.filter((p) => byId.has(p));
  const dependents = new Map<string, string[]>();
  for (const n of nodes) {
    for (const p of prereqsOf(n.id)) dependents.set(p, [...(dependents.get(p) ?? []), n.id]);
  }
  const step = NODE_WIDTH + STEP_GAP;
  const order = [...nodes]
    .sort((a, b) => home.get(a.id)! - home.get(b.id)! || a.id.localeCompare(b.id))
    .map((n) => n.id);
  const xs = new Map<string, number>();
  const ys = new Map<string, number>();
  const streams = new Map<string, string[]>();

  const nearestFree = (id: string, x: number, target: number): number => {
    const bans: [number, number][] = [];
    for (const other of streams.get(streamOf(byId.get(id)!)) ?? []) {
      const y = ys.get(other);
      if (other === id || y === undefined) continue;
      if (Math.abs(xs.get(other)! - x) < NODE_WIDTH + GAP_X) {
        bans.push([y - NODE_HEIGHT - GAP_Y, y + NODE_HEIGHT + GAP_Y]);
      }
    }
    let best = target;
    let bestDist = Infinity;
    for (const y of [target, ...bans.flat()]) {
      if (bans.some(([lo, hi]) => y > lo && y < hi)) continue;
      if (Math.abs(y - target) < bestDist) {
        bestDist = Math.abs(y - target);
        best = y;
      }
    }
    return best;
  };

  /** Puts `id` at the cheapest candidate x: closeness to its ideal height vs. sliding sideways. */
  const place = (id: string, candidates: number[], origin: number) => {
    ys.delete(id);
    const linked = links(id).flatMap((o) => (ys.has(o) ? [ys.get(o)!] : []));
    const mean = linked.length ? linked.reduce((a, b) => a + b, 0) / linked.length : 0;
    const target = mean + (hash01(`${id}:y`) - 0.5) * 2 * DRIFT_Y;
    let best = { cost: Infinity, x: candidates[0], y: target };
    for (const x of candidates) {
      const y = nearestFree(id, x, target);
      const cost = Math.abs(y - target) + SLIDE_COST * Math.abs(x - origin);
      if (cost < best.cost) best = { cost, x, y };
    }
    xs.set(id, best.x);
    ys.set(id, best.y);
  };

  for (const id of order) {
    const after = Math.max(...prereqsOf(id).map((p) => xs.get(p)! + step));
    const lo = Math.max(home.get(id)!, after + hash01(`${id}:x`) * DRIFT_X);
    const stream = streamOf(byId.get(id)!);
    streams.set(stream, [...(streams.get(stream) ?? []), id]);
    place(
      id,
      Array.from({ length: MAX_SLIDES + 1 }, (_, k) => lo + k * SLIDE_STEP),
      lo,
    );
  }

  // Refinement: now that later neighbours exist, let each card re-settle within the room its
  // prerequisites and dependents leave it.
  const origin = new Map(xs);
  for (let sweep = 0; sweep < SETTLE_SWEEPS; sweep++) {
    for (const id of sweep % 2 ? order : [...order].reverse()) {
      const lo = Math.max(MARGIN, ...prereqsOf(id).map((p) => xs.get(p)! + step));
      const hi = Math.min(Infinity, ...(dependents.get(id) ?? []).map((d) => xs.get(d)! - step));
      const o = origin.get(id)!;
      const candidates = [xs.get(id)!];
      for (let k = -MAX_SLIDES; k <= MAX_SLIDES; k++) {
        const x = o + k * SLIDE_STEP;
        if (x >= lo && x <= hi) candidates.push(x);
      }
      place(id, candidates, o);
    }
  }
  return { xs, ys };
}
/**
 * Smooth envelope of padded cards: per-sample min top / max bottom, gaps bridged linearly, then
 * a min-filter + box-average (morphological closing) that only ever grows the band, so every
 * card stays inside its outline. The first ERA_LABEL_WIDTH is raised to make room for the name.
 */
function eraOutline(cards: readonly Point[]): EraShape {
  const x =
    Math.floor((Math.min(...cards.map((c) => c.x)) - ERA_PAD) / OUTLINE_STEP) * OUTLINE_STEP;
  const right = Math.max(...cards.map((c) => c.x)) + NODE_WIDTH + ERA_PAD;
  const n = Math.ceil((right - x) / OUTLINE_STEP) + 1;
  const top = new Array<number>(n).fill(Infinity);
  const bottom = new Array<number>(n).fill(-Infinity);
  for (const c of cards) {
    const i0 = Math.floor((c.x - ERA_PAD - x) / OUTLINE_STEP);
    const i1 = Math.min(n - 1, Math.ceil((c.x + NODE_WIDTH + ERA_PAD - x) / OUTLINE_STEP));
    for (let i = i0; i <= i1; i++) {
      top[i] = Math.min(top[i], c.y - ERA_PAD);
      bottom[i] = Math.max(bottom[i], c.y + NODE_HEIGHT + ERA_PAD);
    }
  }
  for (const edge of [top, bottom]) {
    for (let i = 0; i < n; i++) {
      if (Number.isFinite(edge[i])) continue;
      let j = i;
      while (!Number.isFinite(edge[j])) j++;
      for (let k = i; k < j; k++)
        edge[k] = edge[i - 1] + ((edge[j] - edge[i - 1]) * (k - i + 1)) / (j - i + 1);
      i = j;
    }
  }

  const labelEnd = Math.min(n - 1, Math.ceil(ERA_LABEL_WIDTH / OUTLINE_STEP));
  const labelTop = Math.min(...top.slice(0, labelEnd + 1)) - ERA_LABEL_SPACE;
  for (let i = 0; i <= labelEnd; i++) top[i] = Math.min(top[i], labelTop);

  const close = (edge: number[], pick: (...v: number[]) => number) => {
    const window = (i: number, src: number[]) =>
      src.slice(Math.max(0, i - OUTLINE_SMOOTH), i + OUTLINE_SMOOTH + 1);
    const filtered = edge.map((_, i) => pick(...window(i, edge)));
    return filtered.map((_, i) => {
      const w = window(i, filtered);
      return w.reduce((a, b) => a + b, 0) / w.length;
    });
  };
  return {
    x,
    top: close(top, Math.min),
    bottom: close(bottom, Math.max),
    label: { x: x + ERA_PAD, y: labelTop + 6 },
  };
}

const shiftShape = (s: EraShape, dy: number): EraShape => ({
  x: s.x,
  top: s.top.map((y) => y + dy),
  bottom: s.bottom.map((y) => y + dy),
  label: { x: s.label.x, y: s.label.y + dy },
});

/**
 * Organic river layout of the whole tree:
 * - Every prerequisite sits left of what it unlocks, but at its own drifting distance (no columns).
 * - Each era settles as its own stream with a soft outline; streams are dropped onto a skyline of
 *   the streams above so they nest into each other's contours instead of stacking as boxes.
 */
export function layoutNodes(nodes: readonly TechNode[] = TECH_TREE): Layout {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const sameEraLinks = new Map<string, string[]>();
  for (const n of nodes) {
    for (const p of n.prerequisites) {
      if (byId.get(p)?.era !== n.era) continue;
      sameEraLinks.set(n.id, [...(sameEraLinks.get(n.id) ?? []), p]);
      sameEraLinks.set(p, [...(sameEraLinks.get(p) ?? []), n.id]);
    }
  }
  const { xs, ys } = flowLayout(
    nodes,
    (n) => n.era,
    (id) => sameEraLinks.get(id) ?? [],
  );

  const layout: Layout = { nodes: {}, eras: {} };
  const skyline = new Map<number, number>();
  for (const era of ERAS) {
    const ids = nodes.filter((n) => n.era === era.id).map((n) => n.id);
    if (!ids.length) continue;
    const shape = eraOutline(ids.map((id) => ({ x: xs.get(id)!, y: ys.get(id)! })));

    const first = shape.x / OUTLINE_STEP;
    let dy = MARGIN - Math.min(...shape.top);
    shape.top.forEach((t, i) => {
      const above = skyline.get(first + i);
      if (above !== undefined) dy = Math.max(dy, above + ERA_GAP - t);
    });
    const placed = shiftShape(shape, dy);
    placed.bottom.forEach((b, i) =>
      skyline.set(first + i, Math.max(skyline.get(first + i) ?? -Infinity, b)),
    );

    for (const id of ids)
      layout.nodes[id] = { x: Math.round(xs.get(id)!), y: Math.round(ys.get(id)! + dy) };
    layout.eras[era.id] = placed;
  }
  return layout;
}

const roadmapCache = new Map<string, Layout>();

/**
 * Focused Dr. Stone-style roadmap for one invention: its prerequisite closure as a single
 * free-flowing stream converging left-to-right into the goal.
 */
export function layoutRoadmap(goalId: string, allNodes: readonly TechNode[] = TECH_TREE): Layout {
  const cacheable = allNodes === TECH_TREE;
  const hit = cacheable ? roadmapCache.get(goalId) : undefined;
  if (hit) return hit;

  const byId = new Map(allNodes.map((n) => [n.id, n]));
  if (!byId.has(goalId)) return { nodes: {}, eras: {} };
  const closure = new Set<string>();
  const walk = (id: string) => {
    if (closure.has(id)) return;
    closure.add(id);
    byId.get(id)?.prerequisites.forEach(walk);
  };
  walk(goalId);

  const subNodes = allNodes.filter((n) => closure.has(n.id));
  const links = new Map<string, string[]>();
  for (const n of subNodes) {
    for (const p of n.prerequisites) {
      links.set(n.id, [...(links.get(n.id) ?? []), p]);
      links.set(p, [...(links.get(p) ?? []), n.id]);
    }
  }
  const { xs, ys } = flowLayout(
    subNodes,
    () => 'roadmap',
    (id) => links.get(id) ?? [],
  );
  const minY = Math.min(...ys.values());

  const layout: Layout = { nodes: {}, eras: {} };
  for (const id of closure) {
    layout.nodes[id] = {
      x: Math.round(xs.get(id)!),
      y: Math.round(ys.get(id)! - minY + ROADMAP_TOP),
    };
  }
  if (cacheable) roadmapCache.set(goalId, layout);
  return layout;
}

let cachedLayout: Layout | undefined;
export const getLayout = (): Layout => (cachedLayout ??= layoutNodes());

export type Direction = 'left' | 'right' | 'up' | 'down';

/** Nearest node in a direction, favouring nodes in line with the current one. */
export function nextNodeInDirection(
  fromId: string,
  dir: Direction,
  positions: Record<string, Point>,
): string | null {
  const from = positions[fromId];
  if (!from) return null;
  let best: string | null = null;
  let bestScore = Infinity;
  for (const [id, p] of Object.entries(positions)) {
    const dx = p.x - from.x;
    const dy = p.y - from.y;
    const [main, cross] = dir === 'left' || dir === 'right' ? [dx, dy] : [dy, dx];
    const forward = dir === 'right' || dir === 'down' ? main : -main;
    if (forward <= 1) continue;
    const score = forward + Math.abs(cross) * 2;
    if (score < bestScore) {
      bestScore = score;
      best = id;
    }
  }
  return best;
}
