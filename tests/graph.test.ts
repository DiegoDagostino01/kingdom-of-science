import { describe, expect, it } from 'vitest';
import { TECH_TREE, type TechNode } from '../src/data/techTree';
import {
  NODE_HEIGHT,
  NODE_WIDTH,
  OUTLINE_STEP,
  getDependents,
  isAvailable,
  layoutNodes,
  layoutRoadmap,
  missingChain,
  nextNodeInDirection,
  validateTree,
} from '../src/logic/graph';
import { edgeRouter, flattenRoute } from '../src/logic/routing';

const node = (id: string, prerequisites: string[] = []): TechNode => ({
  id,
  name: id,
  emoji: '?',
  era: 'stone',
  prerequisites,
  description: '',
  science: '',
});

describe('validateTree', () => {
  it('accepts the real tech tree', () => {
    expect(() => validateTree(TECH_TREE)).not.toThrow();
    expect(TECH_TREE).toHaveLength(445);
  });

  it('throws on duplicate ids', () => {
    expect(() => validateTree([node('a'), node('a')])).toThrow(/Duplicate/);
  });

  it('throws on unknown prerequisites', () => {
    expect(() => validateTree([node('a', ['ghost'])])).toThrow(/unknown tech "ghost"/);
  });

  it('throws on cycles, including indirect ones', () => {
    expect(() => validateTree([node('a', ['b']), node('b', ['a'])])).toThrow(/Cycle/);
    expect(() => validateTree([node('a', ['c']), node('b', ['a']), node('c', ['b'])])).toThrow(
      /Cycle/,
    );
    expect(() => validateTree([node('a', ['a'])])).toThrow(/Cycle/);
  });

  it('accepts diamonds (shared prerequisites are not cycles)', () => {
    expect(() =>
      validateTree([node('a'), node('b', ['a']), node('c', ['a']), node('d', ['b', 'c'])]),
    ).not.toThrow();
  });
});

describe('isAvailable', () => {
  it('is true for nodes with no prerequisites', () => {
    expect(isAvailable('fire', new Set())).toBe(true);
  });

  it('is false when only some prerequisites are unlocked', () => {
    expect(isAvailable('furnace', new Set(['charcoal', 'bellows']))).toBe(false);
  });

  it('is true when all prerequisites are unlocked', () => {
    expect(isAvailable('furnace', new Set(['charcoal', 'bellows', 'pottery']))).toBe(true);
  });

  it('is false for unknown ids', () => {
    expect(isAvailable('warp_drive', new Set())).toBe(false);
  });
});

describe('getDependents', () => {
  it('lists the nodes that require a node', () => {
    expect(getDependents('lens').map((n) => n.id)).toEqual([
      'microscope',
      'telescope',
      'melon_glasses',
      'fire_lens',
      'daguerreotype_camera',
      'magnifying_glass',
    ]);
    expect(getDependents('time_machine')).toEqual([]);
  });
});

describe('missingChain', () => {
  it('traces only the unbuilt route to a node', () => {
    const chain = missingChain('glass', new Set(['fire', 'lime']));
    expect(chain).toContain('glass');
    expect(chain).toContain('furnace');
    expect(chain).not.toContain('lime');
  });
});

describe('layout', () => {
  const layout = layoutNodes();

  it('positions every node, flows left to right, and never snaps cards into columns', () => {
    expect(Object.keys(layout.nodes)).toHaveLength(TECH_TREE.length);
    for (const n of TECH_TREE) {
      for (const p of n.prerequisites) {
        expect(layout.nodes[p].x + NODE_WIDTH).toBeLessThan(layout.nodes[n.id].x);
      }
    }
    const xs = new Set(Object.values(layout.nodes).map((p) => p.x));
    expect(xs.size).toBeGreaterThan(TECH_TREE.length * 0.8);
  });

  it('never overlaps two cards', () => {
    const cards = Object.entries(layout.nodes);
    const overlaps: string[] = [];
    for (let i = 0; i < cards.length; i++) {
      for (let j = i + 1; j < cards.length; j++) {
        const [a, p] = cards[i];
        const [b, q] = cards[j];
        if (Math.abs(p.x - q.x) < NODE_WIDTH && Math.abs(p.y - q.y) < NODE_HEIGHT) {
          overlaps.push(`${a} overlaps ${b}`);
        }
      }
    }
    expect(overlaps).toEqual([]);
  });

  it('routes every line clear of every card, its own two included', () => {
    // Does segment a→b enter the open interior of card c? (Liang–Barsky clip)
    const enters = (
      a: { x: number; y: number },
      b: { x: number; y: number },
      c: { x: number; y: number },
    ) => {
      if (Math.max(a.x, b.x) <= c.x || Math.min(a.x, b.x) >= c.x + NODE_WIDTH) return false;
      if (Math.max(a.y, b.y) <= c.y || Math.min(a.y, b.y) >= c.y + NODE_HEIGHT) return false;
      let lo = 0;
      let hi = 1;
      for (const [p, d, min, max] of [
        [a.x, b.x - a.x, c.x, c.x + NODE_WIDTH],
        [a.y, b.y - a.y, c.y, c.y + NODE_HEIGHT],
      ]) {
        if (d === 0) {
          if (p <= min || p >= max) return false;
          continue;
        }
        const [t1, t2] = [(min - p) / d, (max - p) / d].sort((u, v) => u - v);
        lo = Math.max(lo, t1);
        hi = Math.min(hi, t2);
      }
      return lo < hi;
    };
    const crossings: string[] = [];
    const detours: string[] = [];
    for (const nodes of [
      layout.nodes,
      layoutRoadmap('moon_rocket').nodes,
      layoutRoadmap('glass').nodes,
    ]) {
      const route = edgeRouter(nodes);
      const cards = Object.entries(nodes).sort((a, b) => a[1].x - b[1].x);
      /** Cards whose x-span can meet [from, to]. */
      const cardsIn = (from: number, to: number) => {
        let lo = 0;
        let hi = cards.length;
        while (lo < hi) {
          const mid = (lo + hi) >> 1;
          if (cards[mid][1].x < from - NODE_WIDTH) lo = mid + 1;
          else hi = mid;
        }
        const out: typeof cards = [];
        for (let i = lo; i < cards.length && cards[i][1].x <= to; i++) out.push(cards[i]);
        return out;
      };
      for (const n of TECH_TREE) {
        for (const p of n.prerequisites) {
          if (!nodes[p] || !nodes[n.id]) continue;
          const pts = flattenRoute(route(p, n.id));
          expect(pts[0]).toEqual({ x: nodes[p].x + NODE_WIDTH, y: nodes[p].y + NODE_HEIGHT / 2 });
          expect(pts.at(-1)).toEqual({ x: nodes[n.id].x, y: nodes[n.id].y + NODE_HEIGHT / 2 });
          let length = 0;
          for (let i = 1; i < pts.length; i++) {
            const [a, b] = [pts[i - 1], pts[i]];
            length += Math.hypot(b.x - a.x, b.y - a.y);
            for (const [id, c] of cardsIn(Math.min(a.x, b.x), Math.max(a.x, b.x))) {
              if (enters(a, b, c)) crossings.push(`${p}->${n.id} crosses ${id}`);
            }
          }
          // No hairpins or wandering: a line stays close to as short as its two ends allow.
          const direct = Math.hypot(pts.at(-1)!.x - pts[0].x, pts.at(-1)!.y - pts[0].y);
          if (length > 1.5 * direct) detours.push(`${p}->${n.id} is ${Math.round(length)}px long`);
        }
      }
    }
    expect(crossings).toEqual([]);
    expect(detours).toEqual([]);
  }, 30_000);

  it('keeps each card inside its own era outline and never lets outlines overlap', () => {
    const band = (era: (typeof TECH_TREE)[number]['era'], x: number) => {
      const s = layout.eras[era]!;
      const f = (x - s.x) / OUTLINE_STEP;
      const i = Math.floor(f);
      if (i < 0 || i >= s.top.length - 1) return undefined;
      const lerp = (e: number[]) => e[i] + (e[i + 1] - e[i]) * (f - i);
      return { top: lerp(s.top), bottom: lerp(s.bottom) };
    };
    const problems: string[] = [];
    for (const n of TECH_TREE) {
      const c = layout.nodes[n.id];
      for (let x = c.x; x <= c.x + NODE_WIDTH; x += 8) {
        const own = band(n.era, x);
        if (!own || own.top > c.y || own.bottom < c.y + NODE_HEIGHT) {
          problems.push(`${n.id} pokes out of its era at x=${x}`);
        }
      }
    }
    const eras = Object.keys(layout.eras) as (typeof TECH_TREE)[number]['era'][];
    const width = Math.max(...Object.values(layout.nodes).map((p) => p.x)) + NODE_WIDTH;
    for (let x = 0; x < width; x += OUTLINE_STEP / 2) {
      const bands = eras.flatMap((e) => band(e, x) ?? []).sort((a, b) => a.top - b.top);
      for (let i = 1; i < bands.length; i++) {
        if (bands[i].top <= bands[i - 1].bottom) problems.push(`era outlines overlap at x=${x}`);
      }
    }
    expect(problems).toEqual([]);
  });
  it('builds horizontal converging roadmaps all the way to space travel', () => {
    for (const goal of ['glass', 'radio', 'moon_rocket', 'lunar_rover']) {
      const map = layoutRoadmap(goal);
      expect(map.nodes[goal]).toBeDefined();
      const goalX = map.nodes[goal].x;
      for (const [id, p] of Object.entries(map.nodes)) {
        if (id !== goal) expect(p.x).toBeLessThan(goalX);
      }
      const xs = Object.values(map.nodes).map((p) => p.x);
      const ys = Object.values(map.nodes).map((p) => p.y);
      expect(Math.max(...xs) - Math.min(...xs)).toBeGreaterThan(Math.max(...ys) - Math.min(...ys));
    }
  });

  it('finds the nearest node in a direction', () => {
    const pos = {
      a: { x: 0, y: 0 },
      b: { x: 100, y: 0 },
      c: { x: 100, y: 300 },
      d: { x: 0, y: 80 },
    };
    expect(nextNodeInDirection('a', 'right', pos)).toBe('b');
    expect(nextNodeInDirection('a', 'down', pos)).toBe('d');
    expect(nextNodeInDirection('a', 'left', pos)).toBeNull();
  });
});
