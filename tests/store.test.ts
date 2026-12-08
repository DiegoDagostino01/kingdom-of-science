import { beforeEach, describe, expect, it } from 'vitest';
import { TECH_TREE } from '../src/data/techTree';
import { CHALLENGE_CLOSURE } from '../src/logic/progress';
import { EMPTY_RESOURCES } from '../src/logic/resources';
import { STORAGE_KEY, parseSave, useGameStore } from '../src/store/useGameStore';

const store = () => useGameStore.getState();

beforeEach(() => {
  localStorage.clear();
  useGameStore.setState({
    unlocked: [],
    mode: 'free',
    survival: false,
    resources: EMPTY_RESOURCES,
    theme: null,
    selectedId: null,
    milestoneId: null,
    eraId: null,
    toastId: null,
  });
});

describe('game store', () => {
  it('celebrates the first unlock of each era, and pops up ordinary unlocks', () => {
    store().unlock('fire');
    expect(store().eraId).toBe('stone'); // first ever unlock enters the Stone era
    expect(store().toastId).toBeNull(); // the era celebration already names it
    store().dismissEra();
    store().unlock('pottery');
    expect(store().eraId).toBeNull(); // still Stone era
    expect(store().toastId).toBe('pottery');
    store().unlock('stone_tools');
    store().unlock('sulfur');
    expect(store().eraId).toBe('chemistry');
    store().dismissEra();
    store().unlock('sulfuric_acid'); // milestone: its own modal, no pop-up
    expect(store().milestoneId).toBe('sulfuric_acid');
    expect(store().toastId).toBeNull();
  });

  it('unlocks available nodes and refuses locked ones', () => {
    expect(store().unlock('pottery')).toBe(false);
    expect(store().unlock('fire')).toBe(true);
    expect(store().unlock('pottery')).toBe(true);
    expect(store().unlock('fire')).toBe(false);
    expect(store().unlocked).toEqual(['fire', 'pottery']);
  });

  it('opens the milestone modal for milestone nodes, except the Challenge win', () => {
    for (const id of ['fire', 'stone_tools', 'pottery', 'sulfur', 'sulfuric_acid'])
      store().unlock(id);
    expect(store().milestoneId).toBe('sulfuric_acid');

    store().setMode('challenge');
    for (const n of TECH_TREE) if (CHALLENGE_CLOSURE.has(n.id)) store().unlock(n.id);
    expect(store().unlocked).toContain('radio');
    expect(store().milestoneId).not.toBe('radio');
  });

  it('resets progress', () => {
    store().unlock('fire');
    store().reset();
    expect(store().unlocked).toEqual([]);
  });

  it('starting a challenge clears progress', () => {
    store().unlock('fire');
    store().setMode('challenge');
    expect(store().mode).toBe('challenge');
    expect(store().unlocked).toEqual([]);
  });

  it('saves to and restores from localStorage', async () => {
    store().unlock('fire');
    store().unlock('charcoal');
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}').state.unlocked).toEqual([
      'fire',
      'charcoal',
    ]);

    useGameStore.setState({ unlocked: [] });
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ state: { unlocked: ['stone_tools', 'rope'], mode: 'free' }, version: 1 }),
    );
    await useGameStore.persist.rehydrate();
    expect(store().unlocked).toEqual(['stone_tools', 'rope']);
  });

  it('ignores corrupted saved state', async () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ state: { unlocked: ['rope'] }, version: 1 }), // rope without stone_tools
    );
    await useGameStore.persist.rehydrate();
    expect(store().unlocked).toEqual([]);
  });

  it('round-trips export/import and rejects invalid files', () => {
    store().unlock('fire');
    const json = store().exportProgress();
    store().reset();
    expect(store().importProgress(json)).toBe(true);
    expect(store().unlocked).toEqual(['fire']);
    expect(store().importProgress('not json')).toBe(false);
    expect(store().importProgress('{"unlocked":["warp_drive"]}')).toBe(false);
    expect(store().unlocked).toEqual(['fire']);
  });

  it('survival mode requires and spends resources', () => {
    store().setSurvival(true);
    expect(store().unlock('stone_tools')).toBe(false); // costs 3 stone
    for (let i = 0; i < 3; i++) store().gather('stone');
    expect(store().unlock('stone_tools')).toBe(true);
    expect(store().resources.stone).toBe(0);
    store().gather('stone'); // stone_tools adds +1 stone per gather
    expect(store().resources.stone).toBe(2);
  });
});

describe('parseSave', () => {
  it('rejects negative or non-integer resources', () => {
    expect(parseSave({ unlocked: [], resources: { stone: -1 } })).toBeNull();
    expect(parseSave({ unlocked: [], resources: { stone: 1.5 } })).toBeNull();
    expect(parseSave({ unlocked: [], resources: { stone: 4 } })?.resources.stone).toBe(4);
  });
});
