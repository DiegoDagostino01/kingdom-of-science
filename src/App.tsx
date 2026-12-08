import { useEffect } from 'react';
import { TECH_TREE } from './data/techTree';
import { getLayout, layoutRoadmap, nextNodeInDirection, type Direction } from './logic/graph';
import { challengeStats, currentEra, progressPercent } from './logic/progress';
import { useGameStore, useUnlockedSet } from './store/useGameStore';
import EraBadge from './components/EraBadge';
import { BrandMarkIcon } from './components/Icons';
import { TechIllustration } from './components/Illustrations';
import InfoPanel from './components/InfoPanel';
import {
  ChallengeWinModal,
  EraModal,
  MilestoneModal,
  UnlockToast,
} from './components/MilestoneModal';
import ProgressBar from './components/ProgressBar';
import ResourceHud from './components/ResourceHud';
import TechGraph from './components/TechGraph';
import Toolbar from './components/Toolbar';

const ARROWS: Record<string, Direction> = {
  ArrowLeft: 'left',
  ArrowRight: 'right',
  ArrowUp: 'up',
  ArrowDown: 'down',
};

function useKeyboard() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (document.querySelector('dialog[open]')) return;
      const target = e.target as HTMLElement;
      const { selectedId, roadmapId, select, unlock } = useGameStore.getState();
      if (e.key === 'Escape') {
        if (target.tagName !== 'INPUT') select(null);
        return;
      }
      if (target.closest('input, textarea, select, button, a, label')) return;
      if (e.key === 'Enter' && selectedId) {
        e.preventDefault();
        unlock(selectedId);
        return;
      }
      const dir = ARROWS[e.key];
      if (!dir) return;
      e.preventDefault();
      const activeNodes = (roadmapId ? layoutRoadmap(roadmapId) : getLayout()).nodes;
      const next = selectedId
        ? (nextNodeInDirection(selectedId, dir, activeNodes) ?? selectedId)
        : TECH_TREE[0].id;
      select(next);
      document
        .querySelector<HTMLElement>(`.react-flow__node[data-id="${next}"]`)
        ?.focus({ preventScroll: true });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
}

/** Production runs only while the page is open: nothing accrues while it's closed. */
function useClock() {
  useEffect(() => {
    let last = performance.now();
    const id = setInterval(() => {
      const now = performance.now();
      // Capped so a throttled background tab still earns, but a sleeping laptop doesn't.
      useGameStore.getState().tick(Math.min(now - last, 60_000) / 1000);
      last = now;
    }, 1000);
    return () => clearInterval(id);
  }, []);
}

function useThemeAttribute() {
  const theme = useGameStore((s) => s.theme);
  useEffect(() => {
    const root = document.documentElement;
    if (theme) root.dataset.theme = theme;
    else delete root.dataset.theme;
  }, [theme]);
}

function Header() {
  const unlocked = useUnlockedSet();
  const order = useGameStore((s) => s.unlocked);
  const mode = useGameStore((s) => s.mode);
  const era = currentEra(unlocked);
  const { steps, optimal, wasted } = challengeStats(order);
  return (
    <header className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1.5 border-b border-header-line bg-header px-3 py-2 text-header-ink md:px-4">
      <div className="flex items-center gap-3">
        <h1 className="flex items-center gap-2 whitespace-nowrap">
          <BrandMarkIcon className="h-6 w-6 shrink-0 text-sprout" />
          <span className="title-cracked-stone text-xl sm:text-2xl">Kingdom of Science</span>
        </h1>
        <div className="hidden border-l border-header-line pl-3 leading-tight xl:block">
          <div className="text-xs font-bold text-header-ink">
            An interactive invention tech tree
          </div>
          <div className="text-[11px] text-header-muted">
            Rebuilding civilisation with ingenuity and handmade tools.
          </div>
        </div>
      </div>
      <ProgressBar percent={progressPercent(unlocked)} />
      <div className="flex flex-wrap items-center gap-2 text-xs">
        {era ? (
          <EraBadge era={era} label="Current" />
        ) : (
          <span className="font-mono text-header-muted">No era yet — start with Fire.</span>
        )}
        <span className="font-mono font-semibold text-header-ink tabular-nums">
          {unlocked.size}/{TECH_TREE.length} unlocked
        </span>
        {mode === 'challenge' && (
          <span className="inline-flex items-center gap-1.5 rounded-[3px] border border-sprout/60 bg-black/25 px-2 py-0.5 font-mono text-[11px] font-semibold text-sprout">
            <TechIllustration id="radio" className="h-4 w-5" />
            <span>
              Goal: Radio · Steps: {steps} · Optimal: {optimal} · Wasted: {wasted}
            </span>
          </span>
        )}
      </div>
    </header>
  );
}

export default function App() {
  useKeyboard();
  useClock();
  useThemeAttribute();
  const selectedId = useGameStore((s) => s.selectedId);
  const survival = useGameStore((s) => s.survival);
  const announcement = useGameStore((s) => s.announcement);

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-paper text-ink">
      <Header />
      <Toolbar />
      {survival && <ResourceHud />}
      <main className="flex min-h-0 flex-1">
        <TechGraph />
        {selectedId && <InfoPanel id={selectedId} />}
      </main>
      <footer className="shrink-0 border-t border-linework bg-page px-3 py-1 text-[11px] leading-snug text-muted md:px-4">
        Unofficial fan project inspired by <cite>Dr. Stone</cite>. Not affiliated with or endorsed
        by its creators or publishers. All text and line illustrations are original.
      </footer>
      <MilestoneModal />
      {/* Rendered after the milestone so it opens on top: era first, then the milestone. */}
      <EraModal />
      <ChallengeWinModal />
      <UnlockToast />
      <div aria-live="polite" role="status" className="sr-only">
        {announcement}
      </div>
    </div>
  );
}
