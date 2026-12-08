import { RESOURCES, type ResourceId } from '../data/resources';
import { TECH_TREE, type Cost } from '../data/techTree';
import type { Unlocked } from './graph';

export type Resources = Record<ResourceId, number>;

export const EMPTY_RESOURCES = Object.fromEntries(RESOURCES.map((r) => [r.id, 0])) as Resources;

export function costEntries(cost: Cost = {}): [ResourceId, number][] {
  return RESOURCES.flatMap(({ id }) => (cost[id] ? [[id, cost[id]] as [ResourceId, number]] : []));
}

export function canAfford(cost: Cost | undefined, resources: Resources): boolean {
  return costEntries(cost).every(([id, amount]) => resources[id] >= amount);
}

export function spend(cost: Cost | undefined, resources: Resources): Resources {
  const next = { ...resources };
  for (const [id, amount] of costEntries(cost)) next[id] -= amount;
  return next;
}

export function gatherAmount(id: ResourceId, unlocked: Unlocked): number {
  return TECH_TREE.reduce(
    (sum, n) => sum + (unlocked.has(n.id) ? (n.gatherBonus?.[id] ?? 0) : 0),
    1,
  );
}
