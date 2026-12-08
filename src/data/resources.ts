export type ResourceId =
  | 'wood'
  | 'stone'
  | 'clay'
  | 'shells'
  | 'charcoal'
  | 'sulfur'
  | 'salt'
  | 'copper_ore'
  | 'iron_ore'
  | 'gold'
  | 'glass'
  | 'power'
  | 'steel'
  | 'rubber'
  | 'oil'
  | 'alloy';

export interface Resource {
  id: ResourceId;
  name: string;
  emoji: string;
  /** Per second, from the start — or from researching `unlockedBy`. Boosts build on it (logic/economy.ts). */
  base: number;
  /** Tech that lets you start gathering it. Omitted = available from the start. */
  unlockedBy?: string;
}

export const RESOURCES: readonly Resource[] = [
  { id: 'wood', name: 'Wood', emoji: '🪵', base: 1 },
  { id: 'stone', name: 'Stone', emoji: '🪨', base: 1 },
  { id: 'clay', name: 'Clay', emoji: '🟤', base: 0.6 },
  { id: 'shells', name: 'Shells', emoji: '🐚', base: 0.6 },
  { id: 'charcoal', name: 'Charcoal', emoji: '⬛', base: 0.5, unlockedBy: 'charcoal' },
  { id: 'sulfur', name: 'Sulfur', emoji: '🟡', base: 0.5, unlockedBy: 'sulfur' },
  { id: 'salt', name: 'Salt', emoji: '🧂', base: 0.5, unlockedBy: 'salt' },
  { id: 'copper_ore', name: 'Copper ore', emoji: '🟠', base: 0.5, unlockedBy: 'malachite' },
  { id: 'iron_ore', name: 'Iron ore', emoji: '⚫', base: 0.5, unlockedBy: 'iron_sand' },
  { id: 'gold', name: 'Gold', emoji: '🪙', base: 0.1, unlockedBy: 'gold' },
  { id: 'glass', name: 'Glass', emoji: '🔷', base: 0.4, unlockedBy: 'glass' },
  { id: 'power', name: 'Power', emoji: '⚡', base: 0.4, unlockedBy: 'battery' },
  { id: 'steel', name: 'Steel', emoji: '🔩', base: 0.4, unlockedBy: 'steel' },
  { id: 'rubber', name: 'Rubber', emoji: '🛞', base: 0.3, unlockedBy: 'rubber' },
  { id: 'oil', name: 'Oil', emoji: '🛢️', base: 0.3, unlockedBy: 'crude_oil' },
  { id: 'alloy', name: 'Superalloy', emoji: '💠', base: 0.2, unlockedBy: 'inconel' },
];
