import { describe, expect, it } from 'vitest';
import { TECH_TREE, type TechNode } from '../src/data/techTree';
import {
  NODE_HEIGHT,
  NODE_WIDTH,
  getDependents,
  isAvailable,
  layoutNodes,
  layoutRoadmap,
  missingChain,
  nextNodeInDirection,
  validateTree,
} from '../src/logic/graph';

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

  it('positions every node and flows left to right', () => {
    expect(Object.keys(layout.nodes)).toHaveLength(TECH_TREE.length);
    for (const n of TECH_TREE) {
      for (const p of n.prerequisites) expect(layout.nodes[p].x).toBeLessThan(layout.nodes[n.id].x);
    }
  });

  it('keeps each era inside its own box', () => {
    for (const n of TECH_TREE) {
      const box = layout.eras[n.era];
      const { x, y } = layout.nodes[n.id];
      expect(box).toBeDefined();
      expect(x).toBeGreaterThanOrEqual(box!.x);
      expect(y).toBeGreaterThanOrEqual(box!.y);
      expect(x + NODE_WIDTH).toBeLessThanOrEqual(box!.x + box!.width);
      expect(y + NODE_HEIGHT).toBeLessThanOrEqual(box!.y + box!.height);
    }
  });

  it('places era boxes without 2D overlap, flows horizontally, and never stacks two nodes', () => {
    const boxes = Object.values(layout.eras).filter((b): b is NonNullable<typeof b> => Boolean(b));
    for (let i = 0; i < boxes.length; i++) {
      for (let j = i + 1; j < boxes.length; j++) {
        const a = boxes[i];
        const b = boxes[j];
        const separated =
          a.x + a.width <= b.x ||
          b.x + b.width <= a.x ||
          a.y + a.height <= b.y ||
          b.y + b.height <= a.y;
        expect(separated).toBe(true);
      }
    }
    const maxX = Math.max(...boxes.map((b) => b.x + b.width));
    const maxY = Math.max(...boxes.map((b) => b.y + b.height));
    expect(maxX).toBeGreaterThan(maxY);
    const spots = Object.values(layout.nodes).map(({ x, y }) => `${x},${y}`);
    expect(new Set(spots).size).toBe(spots.length);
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
