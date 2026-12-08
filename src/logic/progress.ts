import { ERAS, type EraId } from '../data/eras';
import { TECH_TREE } from '../data/techTree';
import { prerequisiteClosure, type Unlocked } from './graph';

export function progressPercent(unlocked: Unlocked, total = TECH_TREE.length): number {
  return total ? Math.round((unlocked.size / total) * 100) : 0;
}

/** The latest era (in progression order) with at least one unlocked node. */
export function currentEra(unlocked: Unlocked): EraId | null {
  const era = [...ERAS]
    .reverse()
    .find((e) => TECH_TREE.some((n) => n.era === e.id && unlocked.has(n.id)));
  return era?.id ?? null;
}

export const CHALLENGE_GOAL = 'radio';
export const CHALLENGE_CLOSURE: ReadonlySet<string> = prerequisiteClosure(CHALLENGE_GOAL);

export interface ChallengeStats {
  steps: number;
  optimal: number;
  wasted: number;
  won: boolean;
}

export function challengeStats(unlockOrder: readonly string[]): ChallengeStats {
  return {
    steps: unlockOrder.length,
    optimal: CHALLENGE_CLOSURE.size,
    wasted: unlockOrder.filter((id) => !CHALLENGE_CLOSURE.has(id)).length,
    won: unlockOrder.includes(CHALLENGE_GOAL),
  };
}
