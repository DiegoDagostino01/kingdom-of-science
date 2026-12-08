export const RESOURCES = [
  { id: 'stone', name: 'Stone', emoji: '🪨' },
  { id: 'wood', name: 'Wood', emoji: '🪵' },
  { id: 'clay', name: 'Clay', emoji: '🟤' },
  { id: 'shells', name: 'Shells', emoji: '🐚' },
  { id: 'sulfur', name: 'Sulfur', emoji: '🟡' },
  { id: 'iron_ore', name: 'Iron ore', emoji: '⚫' },
  { id: 'copper_ore', name: 'Copper ore', emoji: '🟠' },
] as const;

export type ResourceId = (typeof RESOURCES)[number]['id'];

export const GATHER_COOLDOWN_MS = 1500;
