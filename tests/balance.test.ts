import { expect, it } from 'vitest';
import { RESOURCES } from '../src/data/resources';
import { TECH_TREE } from '../src/data/techTree';
import { isAvailable } from '../src/logic/graph';
import {
  EMPTY_RESOURCES,
  addProduction,
  nodeCost,
  productionRates,
  secondsUntilAffordable,
  spend,
} from '../src/logic/resources';

/** A sharp player: always builds whatever becomes affordable soonest. Returns seconds taken. */
function playthrough(): number {
  const unlocked = new Set<string>();
  let resources = EMPTY_RESOURCES;
  let seconds = 0;
  while (unlocked.size < TECH_TREE.length) {
    const rates = productionRates(unlocked);
    let best = '';
    let wait = Infinity;
    for (const n of TECH_TREE) {
      if (unlocked.has(n.id) || !isAvailable(n.id, unlocked)) continue;
      const s = secondsUntilAffordable(nodeCost(n.id), resources, rates);
      if (s < wait) [best, wait] = [n.id, s];
    }
    expect(wait, `stuck after ${unlocked.size} unlocks`).toBeLessThan(Infinity);
    resources = spend(nodeCost(best), addProduction(resources, rates, wait));
    seconds += wait;
    unlocked.add(best);
  }
  return seconds;
}

it('a full Survival run takes a sharp player 2–3 hours', () => {
  const hours = playthrough() / 3600;
  expect(hours).toBeGreaterThan(2);
  expect(hours).toBeLessThan(3);
});

it('every material is used and every gated one gets faster after it unlocks', () => {
  const all = new Set(TECH_TREE.map((n) => n.id));
  const used = new Set(TECH_TREE.flatMap((n) => Object.keys(nodeCost(n.id))));
  const final = productionRates(all);
  for (const r of RESOURCES) {
    expect(used.has(r.id), `${r.id} is never spent`).toBe(true);
    expect(final[r.id], `${r.id} is never boosted`).toBeGreaterThan(r.base);
  }
});
