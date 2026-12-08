import { NODE_HEIGHT, NODE_WIDTH, type Point } from './graph';

/** Space a line always keeps from any card it passes. */
const CLEARANCE = 14;
/** Where a channel is wide enough, lines keep this much extra distance and drift to its middle. */
const CHANNEL_MARGIN = 40;
const SIMPLIFY_TOLERANCE = 4;
/** Elastic-band relaxation: spacing of its beads, sweeps, and how far cards push it away. */
const BAND_STEP = 80;
const BAND_SWEEPS = 8;
const HASH = 160;
const BAND_REACH = 72;
const BAND_PUSH = 9;
const BAND_MAX_MOVE = 14;
/** Travelling backwards (right→left) is allowed to escape dead ends, but discouraged. */
const BACKTRACK_PENALTY = 4;
/** Cost of crossing one of the open strips beyond the sheet's left/right edge. */
const OUTER_STRIP_COST = 4000;

/**
 * A smooth line: straight runs between control points, each interior corner rounded by a
 * quadratic curve that starts/ends `round[i]` (0..0.5) of the way along its two neighbouring runs.
 */
export interface Route {
  points: Point[];
  round: number[];
}

/** The route as pieces: a straight run to `from`, then a quadratic `from` →(via)→ `to`. */
function pieces({ points, round }: Route): { from: Point; via: Point; to: Point }[] {
  const lerp = (a: Point, b: Point, t: number) => ({
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t,
  });
  return points.slice(1, -1).map((p, k) => {
    const i = k + 1;
    return { from: lerp(p, points[i - 1], round[i]), via: p, to: lerp(p, points[i + 1], round[i]) };
  });
}

/** SVG path for a route. */
export function routePath(route: Route): string {
  const f = (p: Point) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  const curves = pieces(route).map(({ from, via, to }) => ` L${f(from)} Q${f(via)} ${f(to)}`);
  return `M${f(route.points[0])}${curves.join('')} L${f(route.points[route.points.length - 1])}`;
}

/** The exact drawn curve as a dense polyline (for checks), `steps` samples per rounded corner. */
export function flattenRoute(route: Route, steps = 12): Point[] {
  const out = [route.points[0]];
  for (const { from, via, to } of pieces(route)) {
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const u = 1 - t;
      out.push({
        x: u * u * from.x + 2 * u * t * via.x + t * t * to.x,
        y: u * u * from.y + 2 * u * t * via.y + t * t * to.y,
      });
    }
  }
  out.push(route.points[route.points.length - 1]);
  return out;
}

interface Rect {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
}
type Interval = [number, number];
interface Portal {
  left: Point;
  right: Point;
}
/** Stand-in for the open sky/ground above and below every card. */
const FAR = 1e6;

const clamp = (v: number, [lo, hi]: Interval) => Math.min(hi, Math.max(lo, v));

/** Twice the signed area of a,b,c (sign tells which side of a→b point c lies on). */
const triarea2 = (a: Point, b: Point, c: Point) =>
  (c.x - a.x) * (b.y - a.y) - (b.x - a.x) * (c.y - a.y);
const same = (a: Point, b: Point) => Math.abs(a.x - b.x) < 1e-6 && Math.abs(a.y - b.y) < 1e-6;

/**
 * Shortest path through a chain of portals ("simple stupid funnel" string pulling): the taut
 * string from the first portal to the last. Each straight run crosses every portal inside it.
 */
function pullString(portals: Portal[]): Point[] {
  const path = [portals[0].left];
  let apex = portals[0].left;
  let left = apex;
  let right = apex;
  let leftIndex = 0;
  let rightIndex = 0;
  for (let i = 1; i < portals.length; i++) {
    const { left: pl, right: pr } = portals[i];
    if (triarea2(apex, right, pr) <= 0) {
      if (same(apex, right) || triarea2(apex, left, pr) > 0) {
        right = pr;
        rightIndex = i;
      } else {
        // Right crossed over left: left becomes a bend; restart the scan from there.
        path.push(left);
        apex = right = left;
        i = rightIndex = leftIndex;
        continue;
      }
    }
    if (triarea2(apex, left, pl) >= 0) {
      if (same(apex, left) || triarea2(apex, right, pl) < 0) {
        left = pl;
        leftIndex = i;
      } else {
        path.push(right);
        apex = left = right;
        i = leftIndex = rightIndex;
        continue;
      }
    }
  }
  const end = portals[portals.length - 1].left;
  if (!same(path[path.length - 1], end)) path.push(end);
  return path;
}

/** True when the segment a→b enters the open interior of `r` (allocation-free: hot path). */
function crosses(a: Point, b: Point, r: Rect): boolean {
  if (a.x <= r.x0 && b.x <= r.x0) return false;
  if (a.x >= r.x1 && b.x >= r.x1) return false;
  if (a.y <= r.y0 && b.y <= r.y0) return false;
  if (a.y >= r.y1 && b.y >= r.y1) return false;
  // Past the box test, a zero component already lies strictly inside that slab.
  let lo = 0;
  let hi = 1;
  const dx = b.x - a.x;
  if (dx !== 0) {
    const t1 = (r.x0 - a.x) / dx;
    const t2 = (r.x1 - a.x) / dx;
    lo = Math.max(lo, Math.min(t1, t2));
    hi = Math.min(hi, Math.max(t1, t2));
  }
  const dy = b.y - a.y;
  if (dy !== 0) {
    const t1 = (r.y0 - a.y) / dy;
    const t2 = (r.y1 - a.y) / dy;
    lo = Math.max(lo, Math.min(t1, t2));
    hi = Math.min(hi, Math.max(t1, t2));
  }
  return lo < hi;
}

class MinHeap {
  private items: [number, number][] = [];
  get size() {
    return this.items.length;
  }
  push(priority: number, value: number) {
    const a = this.items;
    a.push([priority, value]);
    for (let i = a.length - 1; i > 0;) {
      const parent = (i - 1) >> 1;
      if (a[parent][0] <= a[i][0]) break;
      [a[parent], a[i]] = [a[i], a[parent]];
      i = parent;
    }
  }
  pop(): number {
    const a = this.items;
    const top = a[0][1];
    const last = a.pop()!;
    if (a.length) {
      a[0] = last;
      for (let i = 0; ;) {
        const l = 2 * i + 1;
        const r = l + 1;
        let m = i;
        if (l < a.length && a[l][0] < a[m][0]) m = l;
        if (r < a.length && a[r][0] < a[m][0]) m = r;
        if (m === i) break;
        [a[m], a[i]] = [a[i], a[m]];
        i = m;
      }
    }
    return top;
  }
}

type Router = (sourceId: string, targetId: string) => Route;
const routers = new WeakMap<Record<string, Point>, Router>();

/**
 * Routes lines as free-flowing streams that never touch a card. One router (and its route cache)
 * per positions object, so remounts and switching roadmaps reuse lines already routed.
 *
 * Free space is cut into vertical strips at every (padded) card edge, so inside a strip the set of
 * cards is constant and the gaps between them are clear rectangles ("cells"). Cells in neighbouring
 * strips connect where their gaps overlap. A* finds a chain of cells from source to target (a route
 * always exists: every strip's top gap is open, and so are the strips beyond the sheet's edges).
 * The first route is the taut string through that chain's shared boundaries; each of its straight
 * runs stays inside clear cells, so it cannot cross a card.
 * The route is then relaxed like an elastic band (smoothed, pushed away from nearby cards) where a
 * bead only moves if both its segments stay clear, simplified only through shortcuts re-checked as
 * clear, and its corners are rounded only as far as their curve's triangle holds no card.
 */
export function edgeRouter(positions: Record<string, Point>): Router {
  let router = routers.get(positions);
  if (!router) routers.set(positions, (router = buildRouter(positions)));
  return router;
}

function buildRouter(positions: Record<string, Point>): Router {
  const padded = new Map<string, Rect>(
    Object.entries(positions).map(([id, p]) => [
      id,
      {
        x0: p.x - CLEARANCE,
        x1: p.x + NODE_WIDTH + CLEARANCE,
        y0: p.y - CLEARANCE,
        y1: p.y + NODE_HEIGHT + CLEARANCE,
      },
    ]),
  );
  const rects = [...padded.values()];
  // Spatial hash of cards for fast "anything near here?" checks on the hot paths.
  const buckets = new Map<number, Rect[]>();
  const bucketKey = (cx: number, cy: number) => cx * 100003 + cy;
  for (const r of rects) {
    for (let cx = Math.floor(r.x0 / HASH); cx <= Math.floor(r.x1 / HASH); cx++) {
      for (let cy = Math.floor(r.y0 / HASH); cy <= Math.floor(r.y1 / HASH); cy++) {
        const k = bucketKey(cx, cy);
        const list = buckets.get(k);
        if (list) list.push(r);
        else buckets.set(k, [r]);
      }
    }
  }
  /** True if `test` holds for any card whose bucket touches the box. */
  const anyNear = (x0: number, y0: number, x1: number, y1: number, test: (r: Rect) => boolean) => {
    for (let cx = Math.floor(x0 / HASH); cx <= Math.floor(x1 / HASH); cx++) {
      for (let cy = Math.floor(y0 / HASH); cy <= Math.floor(y1 / HASH); cy++) {
        const list = buckets.get(bucketKey(cx, cy));
        if (list) for (const r of list) if (test(r)) return true;
      }
    }
    return false;
  };
  // Strip k spans edges[k-1]..edges[k]; strip 0 and the last strip are the open outside.
  const edges = [...new Set(rects.flatMap((r) => [r.x0, r.x1]))].sort((a, b) => a - b);
  const stripOf = (x: number) => {
    let lo = 0;
    let hi = edges.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (edges[mid] <= x) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  const stripCount = edges.length + 1;
  const covering: Rect[][] = Array.from({ length: stripCount }, () => []);
  for (const r of rects) {
    for (let k = stripOf(r.x0); k < stripOf(r.x1); k++) covering[k].push(r);
  }

  const cellLo: number[] = [];
  const cellHi: number[] = [];
  const cellStrip: number[] = [];
  const stripCells: number[][] = covering.map((list, k) => {
    const ids: number[] = [];
    const add = (lo: number, hi: number) => {
      ids.push(cellLo.length);
      cellLo.push(lo);
      cellHi.push(hi);
      cellStrip.push(k);
    };
    let cursor = -Infinity;
    for (const r of [...list].sort((a, b) => a.y0 - b.y0)) {
      if (r.y0 > cursor) add(cursor, r.y0);
      cursor = Math.max(cursor, r.y1);
    }
    add(cursor, Infinity);
    return ids;
  });
  const neighbours: number[][] = cellLo.map(() => []);
  for (let k = 0; k + 1 < stripCount; k++) {
    const left = stripCells[k];
    const right = stripCells[k + 1];
    let i = 0;
    let j = 0;
    while (i < left.length && j < right.length) {
      const [a, b] = [left[i], right[j]];
      if (Math.max(cellLo[a], cellLo[b]) <= Math.min(cellHi[a], cellHi[b])) {
        neighbours[a].push(b);
        neighbours[b].push(a);
      }
      if (cellHi[a] < cellHi[b]) i++;
      else j++;
    }
  }
  const stripWidth = (k: number) =>
    k === 0 || k === stripCount - 1 ? OUTER_STRIP_COST : edges[k] - edges[k - 1];
  const cellAt = (strip: number, y: number) => {
    const cells = stripCells[strip];
    const miss = (c: number) => Math.max(0, cellLo[c] - y, y - cellHi[c]);
    return cells.reduce((best, c) => (miss(c) < miss(best) ? c : best), cells[0]);
  };

  const routes = new Map<string, Route>();
  const route = (sourceId: string, targetId: string): Route => {
    const s = positions[sourceId];
    const t = positions[targetId];
    const from = padded.get(sourceId)!;
    const to = padded.get(targetId)!;
    const start = { x: from.x1, y: s.y + NODE_HEIGHT / 2 };
    const end = { x: to.x0, y: t.y + NODE_HEIGHT / 2 };
    const first = cellAt(stripOf(start.x), start.y);
    const last = cellAt(stripOf(end.x) - 1, end.y);

    // A* over cells; each visit remembers the y it entered at so vertical travel is costed too.
    const cost = new Map<number, number>([[first, 0]]);
    const yIn = new Map<number, number>([[first, start.y]]);
    const prev = new Map<number, number>();
    const heap = new MinHeap();
    const estimate = (c: number, y: number) =>
      Math.abs(end.x - edges[Math.min(cellStrip[c], edges.length - 1)]) + Math.abs(end.y - y);
    heap.push(estimate(first, start.y), first);
    const done = new Set<number>();
    while (heap.size) {
      const c = heap.pop();
      if (c === last) break;
      if (done.has(c)) continue;
      done.add(c);
      for (const n of neighbours[c]) {
        const y = clamp(yIn.get(c)!, [
          Math.max(cellLo[c], cellLo[n]),
          Math.min(cellHi[c], cellHi[n]),
        ]);
        const forward = cellStrip[n] > cellStrip[c];
        const step =
          stripWidth(cellStrip[n]) * (forward ? 1 : BACKTRACK_PENALTY) + Math.abs(y - yIn.get(c)!);
        const total = cost.get(c)! + step;
        if (total < (cost.get(n) ?? Infinity)) {
          cost.set(n, total);
          yIn.set(n, y);
          prev.set(n, c);
          heap.push(total + estimate(n, y), n);
        }
      }
    }
    const cells = [last];
    while (cells[0] !== first) cells.unshift(prev.get(cells[0])!);

    // One portal per strip boundary crossed: the overlap of the two gaps, pulled in from the
    // cards by up to CHANNEL_MARGIN so lines ride the middle of channels.
    const roomy = ([lo, hi]: Interval): Interval => {
      const m = Math.min(CHANNEL_MARGIN, Number.isFinite(hi - lo) ? (hi - lo) / 2 : CHANNEL_MARGIN);
      return [Math.max(lo + m, -FAR), Math.min(hi - m, FAR)];
    };
    const portals: Portal[] = [{ left: start, right: start }];
    for (let i = 1; i < cells.length; i++) {
      const [a, b] = [cells[i - 1], cells[i]];
      const x = edges[Math.max(cellStrip[a], cellStrip[b]) - 1];
      const [lo, hi] = roomy([Math.max(cellLo[a], cellLo[b]), Math.min(cellHi[a], cellHi[b])]);
      const top = { x, y: lo };
      const bottom = { x, y: hi };
      // "left"/"right" relative to travel direction (y grows downward on screen).
      portals.push(
        cellStrip[b] > cellStrip[a] ? { left: bottom, right: top } : { left: top, right: bottom },
      );
    }
    portals.push({ left: end, right: end });
    const routed = [
      { x: s.x + NODE_WIDTH, y: start.y },
      ...pullString(portals),
      { x: t.x, y: end.y },
    ];

    const cardOnly = (id: string): Rect => {
      const p = positions[id];
      return { x0: p.x, x1: p.x + NODE_WIDTH, y0: p.y, y1: p.y + NODE_HEIGHT };
    };
    const ends = [cardOnly(sourceId), cardOnly(targetId)];
    const clear = (a: Point, b: Point) =>
      !anyNear(
        Math.min(a.x, b.x),
        Math.min(a.y, b.y),
        Math.max(a.x, b.x),
        Math.max(a.y, b.y),
        (r) => r !== from && r !== to && crosses(a, b, r),
      ) &&
      !crosses(a, b, ends[0]) &&
      !crosses(a, b, ends[1]);

    // Douglas–Peucker, but a shortcut is only taken if it stays clear of every card.
    const simplified = (line: Point[], tolerance: number): Point[] => {
      const keep = new Set([0, line.length - 1]);
      const split = (a: number, b: number) => {
        if (b - a < 2) return;
        const [p, q] = [line[a], line[b]];
        const len = Math.hypot(q.x - p.x, q.y - p.y) || 1;
        let worst = a + 1;
        let worstDist = -1;
        for (let k = a + 1; k < b; k++) {
          const d =
            Math.abs((q.x - p.x) * (p.y - line[k].y) - (p.x - line[k].x) * (q.y - p.y)) / len;
          if (d > worstDist) {
            worstDist = d;
            worst = k;
          }
        }
        if (worstDist <= tolerance && clear(p, q)) return;
        keep.add(worst);
        split(a, worst);
        split(worst, b);
      };
      split(0, line.length - 1);
      return [...keep].sort((a, b) => a - b).map((i) => line[i]);
    };

    // Elastic band: beads pulled toward their neighbours' midpoint (smoothness) and pushed away
    // from nearby cards (breathing room). A bead only moves if both its segments stay clear.
    // The dense first route (a point per strip) is thinned first so beads sit ~BAND_STEP apart.
    const coarse = simplified(routed, SIMPLIFY_TOLERANCE);
    const pts: Point[] = [coarse[0]];
    for (let i = 1; i < coarse.length; i++) {
      const [a, b] = [coarse[i - 1], coarse[i]];
      const n = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / BAND_STEP));
      for (let k = 1; k <= n; k++) {
        pts.push({ x: a.x + ((b.x - a.x) * k) / n, y: a.y + ((b.y - a.y) * k) / n });
      }
    }
    for (let sweep = 0, moved = true; sweep < BAND_SWEEPS && moved; sweep++) {
      moved = false;
      for (let i = 2; i < pts.length - 2; i++) {
        const p = pts[i];
        let fx = ((pts[i - 1].x + pts[i + 1].x) / 2 - p.x) / 2;
        let fy = ((pts[i - 1].y + pts[i + 1].y) / 2 - p.y) / 2;
        // Each card within reach pushes the bead away from its nearest point.
        const seen: Rect[] = [];
        const repel = (r: Rect) => {
          if (seen.includes(r)) return;
          seen.push(r);
          const dx = p.x - Math.min(r.x1, Math.max(r.x0, p.x));
          const dy = p.y - Math.min(r.y1, Math.max(r.y0, p.y));
          const d = Math.hypot(dx, dy);
          if (d === 0 || d >= BAND_REACH) return;
          const push = (1 - d / BAND_REACH) * BAND_PUSH;
          fx += (dx / d) * push;
          fy += (dy / d) * push;
        };
        anyNear(p.x - BAND_REACH, p.y - BAND_REACH, p.x + BAND_REACH, p.y + BAND_REACH, (r) => {
          if (r !== from && r !== to) repel(r);
          return false;
        });
        ends.forEach(repel);
        if (Math.abs(fx) + Math.abs(fy) < 0.25) continue;
        const len = Math.hypot(fx, fy);
        if (len > BAND_MAX_MOVE) {
          fx *= BAND_MAX_MOVE / len;
          fy *= BAND_MAX_MOVE / len;
        }
        for (const scale of [1, 0.5, 0.25]) {
          const c = { x: p.x + fx * scale, y: p.y + fy * scale };
          if (clear(pts[i - 1], c) && clear(c, pts[i + 1])) {
            pts[i] = c;
            moved ||= Math.abs(fx * scale) + Math.abs(fy * scale) > 0.5;
            break;
          }
        }
      }
    }

    const points = simplified(pts, SIMPLIFY_TOLERANCE);

    // Round each corner as much as possible (half of each run); shrink the rounding until the
    // corner's triangle holds no card. Its two sides lie on clear runs, so only the chord and
    // card corners inside the triangle can break it.
    const inside = (p: Point, a: Point, b: Point, c: Point) => {
      const side = (u: Point, v: Point) => (v.x - u.x) * (p.y - u.y) - (v.y - u.y) * (p.x - u.x);
      const [d1, d2, d3] = [side(a, b), side(b, c), side(c, a)];
      return (d1 > 0 && d2 > 0 && d3 > 0) || (d1 < 0 && d2 < 0 && d3 < 0);
    };
    const cornerClear = (a: Point, via: Point, b: Point) => {
      const hasCornerInside = (r: Rect) =>
        inside({ x: r.x0, y: r.y0 }, a, via, b) ||
        inside({ x: r.x1, y: r.y0 }, a, via, b) ||
        inside({ x: r.x0, y: r.y1 }, a, via, b) ||
        inside({ x: r.x1, y: r.y1 }, a, via, b);
      return (
        clear(a, b) &&
        !anyNear(
          Math.min(a.x, via.x, b.x),
          Math.min(a.y, via.y, b.y),
          Math.max(a.x, via.x, b.x),
          Math.max(a.y, via.y, b.y),
          (r) => r !== from && r !== to && hasCornerInside(r),
        ) &&
        !ends.some(hasCornerInside)
      );
    };
    const round = points.map((p, i) => {
      if (i === 0 || i === points.length - 1) return 0;
      for (let r = 0.5; r > 0.01; r /= 2) {
        const a = { x: p.x + (points[i - 1].x - p.x) * r, y: p.y + (points[i - 1].y - p.y) * r };
        const b = { x: p.x + (points[i + 1].x - p.x) * r, y: p.y + (points[i + 1].y - p.y) * r };
        if (cornerClear(a, p, b)) return r;
      }
      return 0;
    });
    return { points, round };
  };

  // Routed on first request and remembered, so only lines actually drawn pay the cost.
  return (sourceId: string, targetId: string): Route => {
    const id = `${sourceId}->${targetId}`;
    let r = routes.get(id);
    if (!r) routes.set(id, (r = route(sourceId, targetId)));
    return r;
  };
}
