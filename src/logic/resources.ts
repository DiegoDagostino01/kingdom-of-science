import { RESOURCES, type ResourceId } from '../data/resources';
import { NODE_BY_ID, TECH_TREE, type Cost } from '../data/techTree';
import type { Unlocked } from './graph';

export type Resources = Record<ResourceId, number>;

export const EMPTY_RESOURCES = Object.fromEntries(RESOURCES.map((r) => [r.id, 0])) as Resources;

/** Boost level → how many times the material's base rate it adds. */
const BOOST_BASES = { 1: 0.5, 2: 1, 3: 2 } as const;
/**
 * Seconds of production the main ingredient of the first / last node costs on the reference
 * path below. Tuned so a full run takes about three hours (tests/balance.test.ts).
 */
export const FIRST_NODE_SECONDS = 12;
export const LAST_NODE_SECONDS = 140;

const twoDigits = (x: number) => Number(x.toPrecision(2));
const niceAmount = (x: number) => Math.max(1, Math.round(twoDigits(x)));

/**
 * Prices every node from its ingredient weights. Walks a reference playthrough (shallowest
 * nodes first) tracking production, and charges each node a growing number of seconds of the
 * production a player on that path would have — so new nodes and boosts balance themselves.
 * ponytail: one fixed reference path; players who skip boosters are slower, which is the point.
 */
function priceTree() {
  const depth = new Map<string, number>();
  const depthOf = (id: string): number => {
    let d = depth.get(id);
    if (d === undefined) {
      const pre = NODE_BY_ID.get(id)?.prerequisites ?? [];
      d = pre.length ? 1 + Math.max(...pre.map(depthOf)) : 0;
      depth.set(id, d);
    }
    return d;
  };
  const order = [...TECH_TREE].sort((a, b) => depthOf(a.id) - depthOf(b.id));
  const rate = startingRates();
  const costs = new Map<string, Cost>();
  const gains = new Map<string, Cost>();
  order.forEach((node, i) => {
    const seconds =
      FIRST_NODE_SECONDS + ((LAST_NODE_SECONDS - FIRST_NODE_SECONDS) * i) / (order.length - 1);
    const weights = costEntries(node.cost);
    const heaviest = Math.max(...weights.map(([, w]) => w));
    costs.set(
      node.id,
      Object.fromEntries(
        weights.map(([r, w]) => [r, niceAmount((w / heaviest) * seconds * rate[r])]),
      ),
    );
    const gain: Cost = {};
    for (const r of RESOURCES) {
      if (r.unlockedBy === node.id) gain[r.id] = r.base;
      const level = node.boost?.[r.id];
      if (level) gain[r.id] = twoDigits((gain[r.id] ?? 0) + r.base * BOOST_BASES[level]);
      rate[r.id] += gain[r.id] ?? 0;
    }
    if (weights.length || Object.keys(gain).length) gains.set(node.id, gain);
  });
  return { costs, gains };
}

function startingRates(): Resources {
  return Object.fromEntries(RESOURCES.map((r) => [r.id, r.unlockedBy ? 0 : r.base])) as Resources;
}

const PRICED = priceTree();

/** Resource amounts needed to unlock a node in Survival Mode. */
export const nodeCost = (id: string): Cost => PRICED.costs.get(id) ?? {};
/** Production per second a node adds once unlocked. */
export const nodeGain = (id: string): Cost => PRICED.gains.get(id) ?? {};

export function productionRates(unlocked: Unlocked): Resources {
  const rate = startingRates();
  for (const id of unlocked) for (const [r, g] of costEntries(nodeGain(id))) rate[r] += g;
  return rate;
}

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

/** Seconds until `cost` is affordable at `rates`; Infinity if something isn't being produced. */
export function secondsUntilAffordable(
  cost: Cost | undefined,
  resources: Resources,
  rates: Resources,
): number {
  return Math.max(
    0,
    ...costEntries(cost).map(([id, need]) =>
      resources[id] >= need ? 0 : rates[id] > 0 ? (need - resources[id]) / rates[id] : Infinity,
    ),
  );
}

export function addProduction(resources: Resources, rates: Resources, seconds: number): Resources {
  const next = { ...resources };
  for (const { id } of RESOURCES) next[id] += rates[id] * seconds;
  return next;
}

const compact = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 });
export const formatAmount = (n: number) => compact.format(Math.floor(n));
export const formatRate = (n: number) => compact.format(n);

export function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds)) return '—';
  const s = Math.ceil(seconds);
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  return m < 60 ? `${m}m ${s % 60}s` : `${Math.floor(m / 60)}h ${m % 60}m`;
}
