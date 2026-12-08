import { useMemo } from 'react';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { RESOURCES } from '../data/resources';
import { ERA_BY_ID, type EraId } from '../data/eras';
import { NODE_BY_ID, TECH_TREE } from '../data/techTree';
import { isAvailable } from '../logic/graph';
import { CHALLENGE_GOAL } from '../logic/progress';
import {
  EMPTY_RESOURCES,
  addProduction,
  canAfford,
  nodeCost,
  productionRates,
  spend,
  type Resources,
} from '../logic/resources';

export type Mode = 'free' | 'challenge';
export type Theme = 'dark' | 'light';

export interface SaveData {
  /** In unlock order — Challenge Mode counts steps from it. */
  unlocked: string[];
  mode: Mode;
  survival: boolean;
  resources: Resources;
  /** null = follow the OS preference. */
  theme: Theme | null;
}

interface GameState extends SaveData {
  selectedId: string | null;
  roadmapId: string | null;
  milestoneId: string | null;
  /** Last ordinary unlock, shown as a brief pop-up. */
  toastId: string | null;
  /** Era just entered for the first time; shown as a full celebration. */
  eraId: EraId | null;
  announcement: string;
  select: (id: string | null) => void;
  setRoadmap: (id: string | null) => void;
  unlock: (id: string) => boolean;
  reset: () => void;
  setMode: (mode: Mode) => void;
  setSurvival: (on: boolean) => void;
  /** Advances the production clock. */
  tick: (seconds: number) => void;
  setTheme: (theme: Theme) => void;
  dismissMilestone: () => void;
  dismissEra: () => void;
  announce: (message: string) => void;
  exportProgress: () => string;
  importProgress: (json: string) => boolean;
}

export const STORAGE_KEY = 'kingdom-of-science';

const DEFAULTS: SaveData = {
  unlocked: [],
  mode: 'free',
  survival: true,
  resources: EMPTY_RESOURCES,
  theme: null,
};

/** Validates untrusted save data (localStorage or an imported file). Returns null if invalid. */
export function parseSave(raw: unknown): SaveData | null {
  if (typeof raw !== 'object' || raw === null) return null;
  const r = raw as Record<string, unknown>;
  if (!Array.isArray(r.unlocked)) return null;
  const unlocked: string[] = [];
  const seen = new Set<string>();
  for (const id of r.unlocked) {
    // Order must respect prerequisites, so a save can never contain an impossible state.
    if (typeof id !== 'string' || seen.has(id) || !isAvailable(id, seen)) return null;
    seen.add(id);
    unlocked.push(id);
  }
  const resources = { ...EMPTY_RESOURCES };
  if (r.resources !== undefined) {
    if (typeof r.resources !== 'object' || r.resources === null) return null;
    const res = r.resources as Record<string, unknown>;
    for (const { id } of RESOURCES) {
      const v = res[id] ?? 0;
      if (typeof v !== 'number' || !Number.isFinite(v) || v < 0) return null;
      resources[id] = v;
    }
  }
  return {
    unlocked,
    mode: r.mode === 'challenge' ? 'challenge' : 'free',
    survival: r.survival !== false,
    resources,
    theme: r.theme === 'dark' || r.theme === 'light' ? r.theme : null,
  };
}

const pickSave = ({ unlocked, mode, survival, resources, theme }: SaveData): SaveData => ({
  unlocked,
  mode,
  survival,
  resources,
  theme,
});

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      ...DEFAULTS,
      selectedId: null,
      roadmapId: null,
      milestoneId: null,
      toastId: null,
      eraId: null,
      announcement: '',

      select: (selectedId) => set({ selectedId }),
      setRoadmap: (roadmapId) =>
        set((s) => ({
          roadmapId,
          selectedId: roadmapId ?? s.selectedId,
          announcement: roadmapId
            ? `Roadmap focused on ${NODE_BY_ID.get(roadmapId)?.name ?? roadmapId}.`
            : 'Showing full research map.',
        })),

      unlock: (id) => {
        const s = get();
        const node = NODE_BY_ID.get(id);
        const done = new Set(s.unlocked);
        if (!node || done.has(id) || !isAvailable(id, done)) return false;
        const cost = nodeCost(id);
        if (s.survival && !canAfford(cost, s.resources)) {
          set({ announcement: `Not enough resources to unlock ${node.name}.` });
          return false;
        }
        const unlocked = [...s.unlocked, id];
        const wonChallenge = s.mode === 'challenge' && id === CHALLENGE_GOAL;
        const newEra = !s.unlocked.some((u) => NODE_BY_ID.get(u)?.era === node.era);
        const milestone = node.milestone && !wonChallenge;
        set({
          unlocked,
          resources: s.survival ? spend(cost, s.resources) : s.resources,
          milestoneId: milestone ? id : s.milestoneId,
          eraId: newEra ? node.era : s.eraId,
          // Bigger celebrations already name the invention; skip the pop-up under them.
          toastId: newEra || milestone || wonChallenge ? null : id,
          announcement: `${node.name} unlocked.${newEra ? ` New era: ${ERA_BY_ID[node.era].name}.` : ''} ${unlocked.length} of ${TECH_TREE.length} technologies restored.`,
        });
        return true;
      },

      reset: () =>
        set({
          unlocked: [],
          resources: EMPTY_RESOURCES,
          selectedId: null,
          roadmapId: null,
          milestoneId: null,
          eraId: null,
          toastId: null,
          announcement: 'Progress reset. Back to the stone age.',
        }),

      setMode: (mode) => {
        if (mode === 'challenge') {
          get().reset();
          set({
            mode,
            announcement: 'Challenge started: build the Radio in as few steps as possible.',
          });
        } else {
          set({ mode, announcement: 'Free Mode.' });
        }
      },

      setSurvival: (survival) =>
        set({ survival, announcement: survival ? 'Survival Mode on.' : 'Survival Mode off.' }),

      tick: (seconds) => {
        const s = get();
        if (!s.survival) return;
        set({
          resources: addProduction(s.resources, productionRates(new Set(s.unlocked)), seconds),
        });
      },

      setTheme: (theme) => set({ theme }),
      dismissMilestone: () => set({ milestoneId: null }),
      dismissEra: () => set({ eraId: null }),
      announce: (announcement) => set({ announcement }),

      exportProgress: () =>
        JSON.stringify({ app: STORAGE_KEY, version: 1, ...pickSave(get()) }, null, 2),

      importProgress: (json) => {
        let parsed: unknown;
        try {
          parsed = JSON.parse(json);
        } catch {
          parsed = null;
        }
        const save = parseSave(parsed);
        if (!save) {
          set({ announcement: 'Import failed: that file is not a valid save.' });
          return false;
        }
        set({
          ...save,
          selectedId: null,
          milestoneId: null,
          eraId: null,
          toastId: null,
          announcement: 'Progress imported.',
        });
        return true;
      },
    }),
    {
      name: STORAGE_KEY,
      version: 2,
      // v1 saves predate the clock economy, so switch them over to it.
      migrate: (persisted, version) =>
        version < 2 ? { ...(persisted as object), survival: true } : persisted,
      partialize: (s) => pickSave(s),
      merge: (persisted, current) => ({ ...current, ...parseSave(persisted) }),
    },
  ),
);

export function useUnlockedSet(): ReadonlySet<string> {
  const unlocked = useGameStore((s) => s.unlocked);
  return useMemo(() => new Set(unlocked), [unlocked]);
}

export function useProductionRates(): Resources {
  const unlocked = useUnlockedSet();
  return useMemo(() => productionRates(unlocked), [unlocked]);
}
