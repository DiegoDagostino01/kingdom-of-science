import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { ERAS, ERA_BY_ID } from '../data/eras';
import { NODE_BY_ID, TECH_TREE } from '../data/techTree';
import { challengeStats } from '../logic/progress';
import { useGameStore } from '../store/useGameStore';
import { TechIllustration } from './Illustrations';

const MILESTONE_STAMP: Record<string, string> = {
  sulfuric_acid: 'Reagent unlocked',
  iron: 'Iron age begins',
  glass: 'Clear vessels & optics',
  generator: 'Power on demand',
  light_bulb: 'First light',
  sulfa_drug: 'First real medicine',
  radio: 'Voices on the air',
  car: 'Wheels under power',
  revival_fluid: 'Fictional capstone',
};

const SPARK_COLORS = ['var(--ready)', 'var(--unlocked)', 'var(--stamp)', 'var(--linework-strong)'];

// Deterministic spread so render stays pure.
const SPARKS = Array.from({ length: 24 }, (_, i) => ({
  left: `${(i * 41) % 100}%`,
  animationDelay: `${(i % 6) * 0.06}s`,
  background: SPARK_COLORS[i % SPARK_COLORS.length],
  '--drift': `${((i * 53) % 140) - 70}px`,
}));

/** Native modal <dialog>: focus trap and Esc-to-close come for free. */
function Dialog({
  onClose,
  labelId,
  children,
  className = 'w-[min(92vw,27rem)] border-linework-strong',
  style,
}: {
  onClose: () => void;
  labelId: string;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby={labelId}
      onClose={onClose}
      // Native Esc-to-close is swallowed in some embedded Chromium builds; close explicitly.
      onKeyDown={(e) => e.key === 'Escape' && ref.current?.close()}
      style={style}
      className={`m-auto overflow-hidden rounded-[6px] border-2 bg-page p-0 text-ink shadow-2xl ${className}`}
    >
      <div className="notebook-page relative space-y-4 p-6 text-center">{children}</div>
    </dialog>
  );
}

const buttonClass =
  'min-h-10 cursor-pointer rounded-[4px] px-4 py-2 text-sm font-bold tracking-wide transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-selected';

export function MilestoneModal() {
  const id = useGameStore((s) => s.milestoneId);
  const dismiss = useGameStore((s) => s.dismissMilestone);
  const tech = id ? NODE_BY_ID.get(id) : undefined;
  if (!tech) return null;
  const stamp = MILESTONE_STAMP[tech.id] ?? 'Breakthrough';
  return (
    <Dialog key={tech.id} onClose={dismiss} labelId="milestone-title">
      <div aria-hidden className="milestone-sparks">
        {SPARKS.map((style, i) => (
          <span key={i} style={style as CSSProperties} />
        ))}
      </div>
      <div className="mx-auto flex h-24 w-32 items-center justify-center rounded-[5px] border border-ready/70 bg-paper text-ink">
        <TechIllustration id={tech.id} era={tech.era} className="h-22 w-28" />
      </div>
      <div className="space-y-1.5">
        <p className="notebook-stamp border-stamp text-stamp">{stamp}</p>
        <h2 id="milestone-title" className="font-subtitle text-2xl font-bold tracking-wide">
          {tech.name} built
        </h2>
      </div>
      {tech.funFact && (
        <p className="border-t border-b border-linework py-3 text-left text-[15px] leading-relaxed text-muted">
          <strong className="font-subtitle text-xs font-bold tracking-wider text-ink uppercase">
            Margin note:{' '}
          </strong>
          {tech.funFact}
        </p>
      )}
      <form method="dialog">
        <button
          className={`${buttonClass} border border-ready bg-ready-btn text-ready-btn-ink`}
          autoFocus
        >
          Back to the bench
        </button>
      </form>
    </Dialog>
  );
}

const ERA_SPARKS = Array.from({ length: 56 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  animationDelay: `${(i % 8) * 0.07}s`,
  background: i % 3 === 0 ? 'var(--ready)' : 'var(--era)',
  '--drift': `${((i * 59) % 180) - 90}px`,
}));

/** Grand celebration the first time any invention from an era is unlocked. */
export function EraModal() {
  const eraId = useGameStore((s) => s.eraId);
  const dismiss = useGameStore((s) => s.dismissEra);
  const unlocked = useGameStore((s) => s.unlocked);
  if (!eraId) return null;
  const era = ERA_BY_ID[eraId];
  const number = String(ERAS.indexOf(era) + 1).padStart(2, '0');
  const reached = new Set(unlocked.map((u) => NODE_BY_ID.get(u)?.era)).size;
  const inEra = TECH_TREE.filter((t) => t.era === eraId);
  const highlights = [...inEra.filter((t) => t.milestone), ...inEra].slice(0, 3);
  return (
    <Dialog
      key={eraId}
      onClose={dismiss}
      labelId="era-title"
      className="era-dialog w-[min(94vw,34rem)]"
      style={{ '--era': `var(--era-${eraId})` } as CSSProperties}
    >
      <div aria-hidden className="milestone-sparks era-sparks">
        {ERA_SPARKS.map((style, i) => (
          <span key={i} style={style as CSSProperties} />
        ))}
      </div>
      <div aria-hidden className="era-glow" />
      <p className="relative font-accent text-[11px] tracking-[0.3em] text-muted uppercase">
        A new age dawns
      </p>
      <div className="relative space-y-1">
        <div aria-hidden className="era-numeral font-subtitle">
          {number}
        </div>
        <h2 id="era-title" className="font-subtitle text-4xl leading-none font-bold tracking-wide">
          {era.name} Era
        </h2>
        <p className="pt-1 text-[15px] text-muted italic">{era.tagline}</p>
      </div>
      <div className="relative mx-auto h-1.5 w-40 overflow-hidden rounded-full bg-linework/50">
        <div
          className="h-full rounded-full"
          style={{ width: `${(reached / ERAS.length) * 100}%`, background: 'var(--era)' }}
        />
      </div>
      <p className="relative font-mono text-xs text-muted">
        {reached} of {ERAS.length} eras reached · {inEra.length} inventions to discover here
      </p>
      <ul className="relative flex justify-center gap-3">
        {highlights.map((t) => (
          <li
            key={t.id}
            className="flex w-28 flex-col items-center gap-1 rounded-[5px] border border-linework bg-paper/80 p-2"
          >
            <TechIllustration id={t.id} era={t.era} className="h-12 w-16" />
            <span className="text-[11px] leading-tight font-semibold">{t.name}</span>
          </li>
        ))}
      </ul>
      <form method="dialog" className="relative">
        <button
          className={`${buttonClass} border border-ready bg-ready-btn text-ready-btn-ink`}
          autoFocus
        >
          Into the {era.name} Era
        </button>
      </form>
    </Dialog>
  );
}

/** Brief, non-blocking card for ordinary unlocks; fades itself out via CSS. */
export function UnlockToast() {
  const id = useGameStore((s) => s.toastId);
  const tech = id ? NODE_BY_ID.get(id) : undefined;
  if (!tech) return null;
  // aria-hidden: the status live region already announces the unlock.
  return (
    <div
      key={tech.id}
      aria-hidden
      className="unlock-toast"
      style={{ '--era': `var(--era-${tech.era})` } as CSSProperties}
    >
      <TechIllustration id={tech.id} era={tech.era} className="h-11 w-14 shrink-0" />
      <div className="min-w-0 text-left">
        <p className="font-accent text-[10px] tracking-[0.14em] text-unlocked-ink uppercase">
          Unlocked
        </p>
        <p className="truncate font-subtitle text-lg leading-tight font-bold">{tech.name}</p>
        <p className="text-[11px] text-muted">{ERA_BY_ID[tech.era].name} era</p>
      </div>
    </div>
  );
}

export function ChallengeWinModal() {
  const mode = useGameStore((s) => s.mode);
  const unlocked = useGameStore((s) => s.unlocked);
  const setMode = useGameStore((s) => s.setMode);
  const { steps, optimal, wasted, won } = challengeStats(unlocked);
  if (mode !== 'challenge' || !won) return null;
  return (
    <Dialog onClose={() => setMode('free')} labelId="win-title">
      <div aria-hidden className="milestone-sparks">
        {SPARKS.map((style, i) => (
          <span key={i} style={style as CSSProperties} />
        ))}
      </div>
      <div className="mx-auto flex h-24 w-32 items-center justify-center rounded-[5px] border border-unlocked/70 bg-paper text-ink">
        <TechIllustration id="radio" className="h-22 w-28" />
      </div>
      <div className="space-y-1">
        <p className="notebook-stamp border-unlocked text-unlocked-ink">Signal live</p>
        <h2 id="win-title" className="font-subtitle text-2xl font-bold tracking-wide">
          Radio on the air
        </h2>
      </div>
      <dl className="grid grid-cols-3 gap-2 text-sm">
        {[
          ['Your steps', steps],
          ['Optimal', optimal],
          ['Wasted', wasted],
        ].map(([label, value]) => (
          <div key={label} className="rounded-[4px] border border-linework bg-raised p-2">
            <dt className="font-mono text-[10px] tracking-wider text-muted uppercase">{label}</dt>
            <dd className="font-mono text-2xl font-bold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="text-sm text-muted">
        {wasted === 0
          ? 'Clean run: every experiment sat on the critical path.'
          : `${wasted} experiment${wasted === 1 ? ' was' : 's were'} off the critical path to the Radio.`}
      </p>
      <div className="flex justify-center gap-2.5">
        <button
          type="button"
          className={`${buttonClass} border border-ready bg-ready-btn text-ready-btn-ink`}
          onClick={() => setMode('challenge')}
        >
          Run again
        </button>
        <form method="dialog">
          <button className={`${buttonClass} border border-linework-strong bg-raised text-ink`}>
            Keep exploring
          </button>
        </form>
      </div>
    </Dialog>
  );
}
