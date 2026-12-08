import { describe, expect, it } from 'vitest';
import {
  CHALLENGE_CLOSURE,
  challengeStats,
  currentEra,
  progressPercent,
} from '../src/logic/progress';

describe('progressPercent', () => {
  it('rounds unlocked / total to a whole percent', () => {
    expect(progressPercent(new Set())).toBe(0);
    expect(progressPercent(new Set(['fire']))).toBe(0); // 1/445
    expect(progressPercent(new Set(['a', 'b', 'c']), 4)).toBe(75);
    expect(progressPercent(new Set(['a', 'b']), 2)).toBe(100);
  });
});

describe('currentEra', () => {
  it('is null before anything is unlocked', () => {
    expect(currentEra(new Set())).toBeNull();
  });

  it('is the latest era with at least one unlocked node', () => {
    expect(currentEra(new Set(['fire']))).toBe('stone');
    expect(currentEra(new Set(['fire', 'stone_tools', 'sulfur']))).toBe('chemistry');
    // Optics comes after Metallurgy even though Glass was unlocked first.
    expect(currentEra(new Set(['glass', 'iron']))).toBe('optics');
  });
});

describe('Challenge Mode', () => {
  it('computes the minimal prerequisite closure of the radio', () => {
    expect([...CHALLENGE_CLOSURE].sort()).toEqual(
      [
        'radio',
        'vacuum_tube',
        'battery',
        'wire',
        'light_bulb',
        'generator',
        'glass',
        'charcoal',
        'magnet',
        'iron',
        'furnace',
        'bellows',
        'pottery',
        'fire',
        'rope',
        'stone_tools',
        'copper',
        'malachite',
        'natural_magnet',
        'iron_sand',
        'lime',
        'sulfuric_acid',
        'sulfur',
      ].sort(),
    );
    expect(challengeStats([]).optimal).toBe(23);
  });

  it('counts steps, wasted unlocks and the win', () => {
    expect(challengeStats(['fire', 'soap', 'stone_tools'])).toEqual({
      steps: 3,
      optimal: 23,
      wasted: 1,
      won: false,
    });
    expect(challengeStats([...CHALLENGE_CLOSURE]).won).toBe(true);
    expect(challengeStats([...CHALLENGE_CLOSURE]).wasted).toBe(0);
  });
});
