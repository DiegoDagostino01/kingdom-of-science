import { ERAS, type EraId } from '../data/eras';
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
const NODE_GAP = 28;
const SUBCOL_STEP = NODE_WIDTH + 54;
const RANK_GAP = 104;
const ROW_HEIGHT = NODE_HEIGHT + NODE_GAP;
const MAX_ROWS_PER_ERA_RANK = 2;
const MAX_ROWS_ROADMAP = 4;
const MARGIN = 28;
const ERA_LABEL_SPACE = 44;
const ERA_PADDING = 20;
const ERA_GAP = 40;

export interface Point {
  x: number;
  y: number;
}
export interface Box extends Point {
  width: number;
  height: number;
}
export interface Layout {
  nodes: Record<string, Point>;
  eras: Partial<Record<EraId, Box>>;
}

/**
 * Places a column slice of nodes symmetrically around their target Y values with guaranteed
 * ROW_HEIGHT separation so branches fan out and converge instead of jamming to row 0.
 */
function packColumn(items: { node: TechNode; targetY: number }[]): Map<string, number> {
  const sorted = [...items].sort(
    (a, b) => a.targetY - b.targetY || a.node.id.localeCompare(b.node.id),
  );
  const ys = sorted.map((it) => it.targetY);

  for (let i = 1; i < ys.length; i++) {
    if (ys[i] < ys[i - 1] + ROW_HEIGHT) ys[i] = ys[i - 1] + ROW_HEIGHT;
  }

  if (ys.length > 0) {
    const targetMean = sorted.reduce((s, it) => s + it.targetY, 0) / sorted.length;
    const placedMean = ys.reduce((s, y) => s + y, 0) / ys.length;
    const shift = targetMean - placedMean;
    for (let i = 0; i < ys.length; i++) ys[i] += shift;
  }

  for (let i = ys.length - 2; i >= 0; i--) {
    const maxY = ys[i + 1] - ROW_HEIGHT;
    if (ys[i] < sorted[i].targetY) ys[i] = Math.min(sorted[i].targetY, maxY);
  }

  const out = new Map<string, number>();
  sorted.forEach((it, i) => out.set(it.node.id, Math.round(ys[i])));
  return out;
}

/**
 * Horizontal panoramic roadmap layout:
 * - Global topological rank flows strictly left-to-right (every edge points right).
 * - Dense ranks expand horizontally into sub-columns (capped at MAX_ROWS_PER_RANK tall)
 *   so eras stay low-profile horizontal bands instead of tall vertical towers.
 * - Era boxes are packed in 2D horizontal lanes (side-by-side whenever X-ranges do not collide).
 */
export function layoutNodes(nodes: readonly TechNode[] = TECH_TREE): Layout {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const dependents = new Map<string, TechNode[]>();
  for (const n of nodes) {
    for (const p of n.prerequisites) {
      dependents.set(p, [...(dependents.get(p) ?? []), n]);
    }
  }

  const ranks = new Map<string, number>();
  const rankOf = (id: string): number => {
    let r = ranks.get(id);
    if (r === undefined) {
      r = Math.max(-1, ...(byId.get(id)?.prerequisites ?? []).map(rankOf)) + 1;
      ranks.set(id, r);
    }
    return r;
  };
  for (const n of nodes) rankOf(n.id);

  // Pull non-Stone slack nodes rightward toward their dependents so late eras sit further right
  for (let pass = 0; pass < 3; pass++) {
    for (const n of nodes) {
      if (n.era === 'stone' && n.prerequisites.length === 0) continue;
      const d = dependents.get(n.id);
      if (!d?.length) continue;
      const maxAllowed = Math.min(...d.map((child) => rankOf(child.id))) - 1;
      if (maxAllowed > rankOf(n.id)) ranks.set(n.id, maxAllowed);
    }
  }

  // Group nodes by era and rank, and measure how many horizontal sub-columns each global rank needs
  const eraRankGroups = new Map<EraId, Map<number, TechNode[]>>();
  const maxRankCount = new Map<number, number>();
  let maxRank = 0;

  for (const n of nodes) {
    const r = rankOf(n.id);
    maxRank = Math.max(maxRank, r);
    let byRank = eraRankGroups.get(n.era);
    if (!byRank) {
      byRank = new Map();
      eraRankGroups.set(n.era, byRank);
    }
    const list = [...(byRank.get(r) ?? []), n];
    byRank.set(r, list);
    maxRankCount.set(r, Math.max(maxRankCount.get(r) ?? 0, list.length));
  }

  // Compute disjoint horizontal X slices for every global rank r = 0..maxRank
  const rankStartX: number[] = [];
  const rankSubCols: number[] = [];
  let cursorX = MARGIN;
  for (let r = 0; r <= maxRank; r++) {
    const subCols = Math.max(1, Math.ceil((maxRankCount.get(r) ?? 1) / MAX_ROWS_PER_ERA_RANK));
    rankStartX[r] = cursorX;
    rankSubCols[r] = subCols;
    cursorX += (subCols - 1) * SUBCOL_STEP + NODE_WIDTH + RANK_GAP;
  }

  const layout: Layout = { nodes: {}, eras: {} };
  const placedEraBoxes: Box[] = [];

  for (const era of ERAS) {
    const byRank = eraRankGroups.get(era.id);
    if (!byRank?.size) continue;

    const eraIds = new Set<string>();
    for (const list of byRank.values()) for (const n of list) eraIds.add(n.id);

    const eraRanks = [...byRank.keys()].sort((a, b) => a - b);
    const localPos = new Map<string, Point>();
    const hasTwoRows = [...byRank.values()].some((list) => list.length > 1);
    const midY = hasTwoRows ? ROW_HEIGHT / 2 : 0;

    // Forward pass: lay each era out as a sleek 1–2 row horizontal ribbon flowing left-to-right
    for (const r of eraRanks) {
      const list = byRank.get(r)!;
      const scored = list
        .map((n, idx) => {
          const sameEraYs = n.prerequisites
            .filter((p) => eraIds.has(p) && localPos.has(p))
            .map((p) => localPos.get(p)!.y);
          const targetY = sameEraYs.length
            ? sameEraYs.reduce((a, b) => a + b, 0) / sameEraYs.length
            : (idx % MAX_ROWS_PER_ERA_RANK) * ROW_HEIGHT;
          return { node: n, targetY };
        })
        .sort((a, b) => a.targetY - b.targetY || a.node.id.localeCompare(b.node.id));

      const subCols = Math.min(
        rankSubCols[r],
        Math.max(1, Math.ceil(scored.length / MAX_ROWS_PER_ERA_RANK)),
      );
      const buckets: { node: TechNode; targetY: number }[][] = Array.from(
        { length: subCols },
        () => [],
      );
      scored.forEach((item, i) => buckets[i % subCols].push(item));

      buckets.forEach((bucket, sc) => {
        bucket.sort((a, b) => a.targetY - b.targetY || a.node.id.localeCompare(b.node.id));
        bucket.forEach(({ node, targetY }, rowIdx) => {
          const stagger = node.milestone ? 16 : sc % 2 === 1 ? 8 : 0;
          const y =
            bucket.length === 1
              ? Math.max(0, Math.min(hasTwoRows ? ROW_HEIGHT : 0, Math.round((targetY + midY) / 2)))
              : rowIdx * ROW_HEIGHT;
          localPos.set(node.id, {
            x: rankStartX[r] + sc * SUBCOL_STEP + stagger,
            y,
          });
        });
      });
    }

    // Compute snug local bounding box for this era
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    for (const p of localPos.values()) {
      minX = Math.min(minX, p.x);
      maxX = Math.max(maxX, p.x);
      minY = Math.min(minY, p.y);
      maxY = Math.max(maxY, p.y);
    }

    const boxX = minX - ERA_PADDING;
    const boxWidth = maxX - minX + NODE_WIDTH + 2 * ERA_PADDING;
    const boxHeight = ERA_LABEL_SPACE + (maxY - minY) + NODE_HEIGHT + ERA_PADDING;

    // 2D horizontal shelf placement: find the topmost Y where this era's X-span doesn't collide
    let boxY = MARGIN;
    let moved = true;
    while (moved) {
      moved = false;
      for (const other of placedEraBoxes) {
        const xOverlap =
          boxX < other.x + other.width + ERA_GAP && boxX + boxWidth + ERA_GAP > other.x;
        const yOverlap =
          boxY < other.y + other.height + ERA_GAP && boxY + boxHeight + ERA_GAP > other.y;
        if (xOverlap && yOverlap) {
          boxY = other.y + other.height + ERA_GAP;
          moved = true;
        }
      }
    }

    const yOffset = boxY + ERA_LABEL_SPACE - minY;
    for (const [id, p] of localPos) {
      layout.nodes[id] = { x: Math.round(p.x), y: Math.round(p.y + yOffset) };
    }
    const eraBox: Box = {
      x: Math.round(boxX),
      y: Math.round(boxY),
      width: Math.round(boxWidth),
      height: Math.round(boxHeight),
    };
    layout.eras[era.id] = eraBox;
    placedEraBoxes.push(eraBox);
  }

  return layout;
}

/**
 * Focused Dr. Stone-style horizontal converging roadmap for a single target invention:
 * lays out its prerequisite closure flowing horizontally from left to right into the goal node,
 * expanding busy ranks horizontally so even 100-step space-travel roadmaps stay sleek and wide.
 */
export function layoutRoadmap(goalId: string, allNodes: readonly TechNode[] = TECH_TREE): Layout {
  const byId = new Map(allNodes.map((n) => [n.id, n]));
  if (!byId.has(goalId)) return { nodes: {}, eras: {} };

  const closureIds = new Set<string>();
  const walk = (id: string) => {
    if (closureIds.has(id)) return;
    closureIds.add(id);
    byId.get(id)?.prerequisites.forEach(walk);
  };
  walk(goalId);

  const subNodes = allNodes.filter((n) => closureIds.has(n.id));
  const dependents = new Map<string, TechNode[]>();
  for (const n of subNodes) {
    for (const p of n.prerequisites) {
      if (closureIds.has(p)) dependents.set(p, [...(dependents.get(p) ?? []), n]);
    }
  }

  const rank = new Map<string, number>();
  const rankOf = (id: string): number => {
    let r = rank.get(id);
    if (r === undefined) {
      const prereqs = (byId.get(id)?.prerequisites ?? []).filter((p) => closureIds.has(p));
      r = Math.max(-1, ...prereqs.map(rankOf)) + 1;
      rank.set(id, r);
    }
    return r;
  };

  const byRank = new Map<number, TechNode[]>();
  for (const n of subNodes) {
    const r = rankOf(n.id);
    byRank.set(r, [...(byRank.get(r) ?? []), n]);
  }
  const ranks = [...byRank.keys()].sort((a, b) => a - b);

  // Allocate horizontal slices per rank (spreading ranks with >4 nodes horizontally)
  const rankX = new Map<number, number>();
  const subColCount = new Map<number, number>();
  let cursorX = MARGIN;
  for (const r of ranks) {
    const sc = Math.max(1, Math.ceil(byRank.get(r)!.length / MAX_ROWS_ROADMAP));
    rankX.set(r, cursorX);
    subColCount.set(r, sc);
    cursorX += (sc - 1) * SUBCOL_STEP + NODE_WIDTH + RANK_GAP;
  }

  const pos = new Map<string, Point>();

  // Forward pass: fan out horizontally and converge vertically around prerequisites
  for (const r of ranks) {
    const list = byRank.get(r)!;
    const scored = list
      .map((n, idx) => {
        const pYs = n.prerequisites.filter((p) => pos.has(p)).map((p) => pos.get(p)!.y);
        const targetY = pYs.length
          ? pYs.reduce((a, b) => a + b, 0) / pYs.length
          : (idx - (list.length - 1) / 2) * ROW_HEIGHT;
        return { node: n, targetY };
      })
      .sort((a, b) => a.targetY - b.targetY || a.node.id.localeCompare(b.node.id));

    const sc = subColCount.get(r)!;
    const buckets: { node: TechNode; targetY: number }[][] = Array.from({ length: sc }, () => []);
    scored.forEach((item, i) => buckets[i % sc].push(item));

    buckets.forEach((bucket, colIdx) => {
      const packed = packColumn(bucket);
      for (const { node } of bucket) {
        const boost = node.id === goalId ? 30 : node.milestone ? 16 : 0;
        pos.set(node.id, {
          x: rankX.get(r)! + colIdx * SUBCOL_STEP + boost,
          y: packed.get(node.id) ?? 0,
        });
      }
    });
  }

  // Backward pull pass: center feeder branches symmetrically around the goal spine
  for (let ri = ranks.length - 2; ri >= 0; ri--) {
    const r = ranks[ri];
    if (subColCount.get(r)! > 1) continue;
    const list = byRank.get(r)!;
    const items = list.map((n) => {
      const cur = pos.get(n.id)!.y;
      const cYs = (dependents.get(n.id) ?? [])
        .filter((d) => pos.has(d.id))
        .map((d) => pos.get(d.id)!.y);
      if (!cYs.length) return { node: n, targetY: cur };
      const target = cYs.reduce((a, b) => a + b, 0) / cYs.length;
      return { node: n, targetY: n.prerequisites.length ? (cur + target) / 2 : target };
    });
    const packed = packColumn(items);
    for (const n of list) {
      const p = pos.get(n.id)!;
      pos.set(n.id, { x: p.x, y: packed.get(n.id) ?? p.y });
    }
  }

  const minY = Math.min(...[...pos.values()].map((p) => p.y));
  const layout: Layout = { nodes: {}, eras: {} };
  for (const [id, p] of pos) {
    layout.nodes[id] = { x: Math.round(p.x), y: Math.round(p.y - minY + MARGIN + 56) };
  }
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
