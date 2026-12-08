import { useState } from 'react';
import { RESOURCES } from '../data/resources';
import { NODE_BY_ID, TECH_TREE } from '../data/techTree';
import { getDependents, getNodeState, type NodeState } from '../logic/graph';
import {
  canAfford,
  costEntries,
  formatAmount,
  formatDuration,
  formatRate,
  nodeCost,
  nodeGain,
  secondsUntilAffordable,
} from '../logic/resources';
import { useGameStore, useProductionRates, useUnlockedSet } from '../store/useGameStore';
import EraBadge from './EraBadge';
import { CheckIcon, ChevronRightIcon, CloseIcon, LockIcon, ReadyIcon, ResourceIcon } from './Icons';
import { TechIllustration } from './Illustrations';

const ENTRY_INDEX = new Map(TECH_TREE.map((n, i) => [n.id, i + 1]));

const MARGIN_NOTES: Record<string, string> = {
  fire: 'Heat changes everything.',
  pottery: 'Clay vessels hold a brighter world.',
  charcoal: 'Purified carbon, hotter flame.',
  lime: 'From seashells to stronger craft.',
  bellows: 'More air, higher temperatures.',
  furnace: 'Reach the heat to transform ore.',
  glass: 'Clarity reveals a wider world.',
  lens: 'Bend light to see further.',
  generator: 'Motion turned to steady current.',
  light_bulb: 'First light against the dark.',
  radio: 'Voices carried through thin air.',
  revival_fluid: 'Fiction built on real chemistry.',
};

type PanelTab = 'details' | 'notes' | 'related';

function TechRowList({
  title,
  ids,
  emptyText,
  highlightMissing = false,
}: {
  title: string;
  ids: string[];
  emptyText?: string;
  highlightMissing?: boolean;
}) {
  const unlocked = useUnlockedSet();
  const select = useGameStore((s) => s.select);
  if (ids.length === 0 && !emptyText) return null;

  return (
    <section>
      <h3 className="mb-2 font-subtitle text-xs font-bold tracking-[0.09em] text-muted uppercase">
        {title}
      </h3>
      {ids.length === 0 ? (
        <p className="text-sm text-muted">{emptyText}</p>
      ) : (
        <ul className="space-y-1.5">
          {ids.map((id) => {
            const tech = NODE_BY_ID.get(id);
            if (!tech) return null;
            const state = getNodeState(id, unlocked);
            const rowStyle =
              state === 'available'
                ? 'border-ready/70 bg-ready-soft/75 hover:bg-ready-soft'
                : state === 'unlocked'
                  ? 'border-unlocked/45 bg-unlocked-soft hover:bg-unlocked-band/40'
                  : highlightMissing
                    ? 'border-dashed border-ready/75 bg-page hover:bg-raised'
                    : 'border-linework bg-page hover:bg-raised';
            return (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => select(id)}
                  className={`flex min-h-12 w-full cursor-pointer items-center gap-2.5 rounded-[5px] border px-2.5 py-1.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-selected ${rowStyle}`}
                >
                  <div className="flex h-10 w-12 shrink-0 items-center justify-center rounded-[3px] border border-linework/70 bg-paper/70">
                    <TechIllustration id={tech.id} className="h-9 w-11 text-ink" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="truncate font-subtitle text-sm font-bold text-ink">
                        {tech.name}
                      </span>
                      {state === 'unlocked' && (
                        <CheckIcon className="h-3.5 w-3.5 shrink-0 text-unlocked" />
                      )}
                      {state === 'available' && (
                        <span
                          aria-hidden
                          className="rounded-[2px] bg-ready-band px-1 py-px font-accent text-[8.5px] text-ready-ink uppercase"
                        >
                          Ready
                        </span>
                      )}
                    </div>
                    <p className="truncate text-xs text-muted">{tech.description}</p>
                  </div>
                  <ChevronRightIcon className="h-4 w-4 shrink-0 text-muted" />
                  <span className="sr-only">, {state}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

function CostList({ id }: { id: string }) {
  const resources = useGameStore((s) => s.resources);
  const rates = useProductionRates();
  const cost = nodeCost(id);
  const entries = costEntries(cost);
  if (!entries.length) return null;
  const eta = secondsUntilAffordable(cost, resources, rates);
  return (
    <section>
      <h3 className="mb-1.5 font-subtitle text-xs font-bold tracking-[0.09em] text-muted uppercase">
        Materials required
        {eta > 0 && Number.isFinite(eta) && (
          <span className="ml-1.5 font-mono tracking-normal normal-case">
            · ready in {formatDuration(eta)}
          </span>
        )}
      </h3>
      <ul className="flex flex-wrap gap-1.5 text-xs font-medium">
        {entries.map(([rid, need]) => {
          const res = RESOURCES.find((r) => r.id === rid);
          const ok = resources[rid] >= need;
          const gate = rates[rid] > 0 ? undefined : NODE_BY_ID.get(res?.unlockedBy ?? '');
          return (
            <li
              key={rid}
              className={`inline-flex items-center gap-1.5 rounded-[3px] border px-2 py-1 font-mono tabular-nums ${
                ok
                  ? 'border-unlocked/50 bg-unlocked-soft text-unlocked-ink'
                  : 'border-danger/60 bg-page text-danger'
              }`}
            >
              <ResourceIcon id={rid} className="h-3.5 w-3.5" />
              <span>
                {res?.name} {formatAmount(Math.min(resources[rid], need))}/{formatAmount(need)}
              </span>
              {gate ? (
                <span className="inline-flex items-center gap-0.5 font-sans">
                  <LockIcon className="h-3 w-3" /> {gate.name}
                </span>
              ) : (
                <span aria-hidden>{ok ? '✓' : '✗'}</span>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function GainList({ id, unlocked }: { id: string; unlocked: boolean }) {
  const entries = costEntries(nodeGain(id));
  if (!entries.length) return null;
  return (
    <section>
      <h3 className="mb-1.5 font-subtitle text-xs font-bold tracking-[0.09em] text-muted uppercase">
        {unlocked ? 'Speeds up gathering' : 'Will speed up gathering'}
      </h3>
      <ul className="flex flex-wrap gap-1.5 text-xs font-medium">
        {entries.map(([rid, gain]) => (
          <li
            key={rid}
            className="inline-flex items-center gap-1.5 rounded-[3px] border border-ready/50 bg-ready-soft px-2 py-1 font-mono text-ready-ink tabular-nums"
          >
            <ResourceIcon id={rid} className="h-3.5 w-3.5" />
            <span>
              +{formatRate(gain)} {RESOURCES.find((r) => r.id === rid)?.name}/s
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function StatusCard({ state }: { state: NodeState }) {
  if (state === 'locked') {
    return (
      <div className="flex items-start gap-2.5 rounded-[5px] border border-linework bg-raised/75 px-3 py-2.5">
        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] bg-locked-band text-muted">
          <LockIcon className="h-4 w-4" />
        </span>
        <div>
          <div className="font-subtitle text-sm font-bold tracking-wide text-ink">Locked</div>
          <p className="text-xs leading-snug text-muted">
            Complete the required research to unlock this invention. Amber lines on the map trace
            the missing route.
          </p>
        </div>
      </div>
    );
  }
  if (state === 'unlocked') {
    return (
      <div className="flex items-center gap-2.5 rounded-[5px] border border-unlocked/45 bg-unlocked-soft px-3 py-2">
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-unlocked text-white">
          <CheckIcon className="h-3.5 w-3.5" />
        </span>
        <div>
          <div className="font-subtitle text-sm font-bold tracking-wide text-unlocked-ink">
            Unlocked
          </div>
          <p className="text-xs text-muted">Recorded in your Kingdom of Science notebook.</p>
        </div>
      </div>
    );
  }
  return null;
}

export default function InfoPanel({ id }: { id: string }) {
  const unlocked = useUnlockedSet();
  const survival = useGameStore((s) => s.survival);
  const resources = useGameStore((s) => s.resources);
  const select = useGameStore((s) => s.select);
  const unlock = useGameStore((s) => s.unlock);
  const roadmapId = useGameStore((s) => s.roadmapId);
  const setRoadmap = useGameStore((s) => s.setRoadmap);
  const [tab, setTab] = useState<PanelTab>('details');

  const tech = NODE_BY_ID.get(id);
  if (!tech) return null;

  const state = getNodeState(id, unlocked);
  const affordable = !survival || canAfford(nodeCost(id), resources);
  const missingPrereqs = tech.prerequisites.filter((p) => !unlocked.has(p));
  const metPrereqs = tech.prerequisites.filter((p) => unlocked.has(p));
  const dependents = getDependents(id).map((n) => n.id);
  const entryNo = String(ENTRY_INDEX.get(id) ?? 0).padStart(2, '0');
  const marginNote = MARGIN_NOTES[id] ?? 'Explore. Experiment. Improve.';

  return (
    <aside
      aria-labelledby="info-title"
      className="fixed inset-x-0 bottom-0 z-20 flex max-h-[54dvh] flex-col rounded-t-lg border-t-2 border-linework-strong bg-page shadow-2xl md:static md:max-h-none md:w-[25rem] md:shrink-0 md:rounded-none md:border-t-0 md:border-l md:border-linework-strong md:shadow-none"
    >
      {/* Top tab strip + close + pinned title/Unlock CTA so phone users never scroll to unlock */}
      <div className="shrink-0 border-b border-linework bg-page px-4 pt-2 pb-3">
        <div
          aria-hidden
          className="mx-auto mb-2 h-1 w-10 rounded-full bg-linework-strong/60 md:hidden"
        />
        <div className="mb-2.5 flex items-center justify-between border-b border-linework">
          <div role="tablist" aria-label="Notebook sections" className="flex gap-4">
            {(
              [
                ['details', 'Details'],
                ['notes', 'Notes'],
                ['related', 'Related'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={tab === key}
                onClick={() => setTab(key)}
                className={`-mb-px cursor-pointer border-b-2 pb-1.5 font-subtitle text-xs font-bold tracking-wider uppercase transition-colors focus-visible:outline-2 focus-visible:outline-selected ${
                  tab === key
                    ? 'border-unlocked text-ink'
                    : 'border-transparent text-muted hover:text-ink'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => select(null)}
            aria-label="Close details"
            className="mb-1 flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-[4px] text-muted hover:bg-raised hover:text-ink focus-visible:outline-2 focus-visible:outline-selected"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <h2
            id="info-title"
            className="font-subtitle text-2xl leading-tight font-bold tracking-[0.02em] text-ink sm:text-[28px]"
          >
            {tech.name}
          </h2>
          <EraBadge era={tech.era} />
          {tech.fictional && (
            <span className="notebook-stamp border-dashed border-stamp text-stamp">
              Fictional · story nod
            </span>
          )}
        </div>
        <p className="mt-1 text-sm leading-snug text-muted">{tech.description}</p>

        {state === 'available' && (
          <button
            type="button"
            onClick={() => unlock(id)}
            disabled={!affordable}
            className="mt-2.5 flex min-h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-[5px] border border-ready bg-ready-btn px-4 py-2 font-subtitle text-sm font-bold tracking-wider text-ready-btn-ink uppercase shadow-xs transition-opacity hover:opacity-92 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-selected disabled:cursor-not-allowed disabled:opacity-55"
          >
            <ReadyIcon className="h-4 w-4" />
            <span>{affordable ? `Unlock ${tech.name}` : 'Waiting for materials…'}</span>
          </button>
        )}

        {tech.prerequisites.length > 0 && (
          <button
            type="button"
            onClick={() => setRoadmap(roadmapId === id ? null : id)}
            className={`mt-2 flex min-h-8 w-full cursor-pointer items-center justify-center gap-1.5 rounded-[4px] border px-3 py-1 font-subtitle text-xs font-bold tracking-wider uppercase transition-colors focus-visible:outline-2 focus-visible:outline-selected ${
              roadmapId === id
                ? 'border-unlocked bg-unlocked-band text-unlocked-ink'
                : 'border-linework-strong bg-raised text-ink hover:bg-paper'
            }`}
          >
            {roadmapId === id
              ? 'Showing roadmap · Back to full map'
              : `Open roadmap to ${tech.name}`}
          </button>
        )}
      </div>

      {/* Scrollable notebook page body */}
      <div className="notebook-page min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-3.5">
        {tab === 'details' && (
          <>
            {/* Hero engraved showcase */}
            <div className="relative flex items-center justify-center rounded-[6px] border border-linework/75 bg-paper/75 py-3">
              <span className="absolute top-2 left-2.5 font-accent text-[9px] tracking-[0.08em] text-muted uppercase">
                Entry No. {entryNo}
              </span>
              <TechIllustration id={tech.id} className="h-36 w-48 text-ink" />
              <span
                aria-hidden
                className="pointer-events-none absolute top-3 right-3 max-w-24 -rotate-3 text-right text-[11px] leading-tight text-muted/85 italic"
              >
                {marginNote}
              </span>
            </div>

            <StatusCard state={state} />

            {survival && state !== 'unlocked' && <CostList id={id} />}
            {survival && <GainList id={id} unlocked={state === 'unlocked'} />}

            {state === 'locked' && (
              <>
                <TechRowList title="Still needed" ids={missingPrereqs} highlightMissing />
                {metPrereqs.length > 0 && <TechRowList title="Already built" ids={metPrereqs} />}
              </>
            )}

            {state !== 'locked' && tech.prerequisites.length > 0 && (
              <TechRowList title="Built from" ids={tech.prerequisites} />
            )}

            <TechRowList
              title="What this unlocks"
              ids={dependents}
              emptyText="End of this branch."
            />

            <section className="flex items-start gap-2.5 rounded-[5px] border border-linework bg-raised/70 p-3">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border border-linework bg-page text-ink">
                <TechIllustration id={tech.id} className="h-6 w-7" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-subtitle text-xs font-bold tracking-[0.08em] text-ink uppercase">
                  A note on the science
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink/90">{tech.science}</p>
              </div>
            </section>
          </>
        )}

        {tab === 'notes' && (
          <>
            <div className="flex items-center justify-between border-b border-linework pb-2 font-accent text-[10px] tracking-[0.08em] text-muted uppercase">
              <span>Field Entry No. {entryNo}</span>
              <span>{state}</span>
            </div>
            <section className="space-y-2">
              <h3 className="font-subtitle text-xs font-bold tracking-[0.09em] text-muted uppercase">
                Summary
              </h3>
              <p className="text-[15px] leading-relaxed font-bold text-ink">{tech.description}</p>
            </section>
            <section className="border-l-2 border-unlocked pl-3">
              <h3 className="mb-1 font-subtitle text-xs font-bold tracking-[0.09em] text-muted uppercase">
                A note on the science
              </h3>
              <p className="text-[15px] leading-relaxed text-ink/95">{tech.science}</p>
            </section>
            {tech.funFact && (
              <section className="rounded-[5px] border border-linework bg-raised/75 p-3">
                <h3 className="mb-1 font-subtitle text-xs font-bold tracking-[0.09em] text-muted uppercase">
                  Margin note
                </h3>
                <p className="text-sm leading-relaxed text-muted">{tech.funFact}</p>
              </section>
            )}
          </>
        )}

        {tab === 'related' && (
          <>
            {state === 'locked' ? (
              <>
                <TechRowList title="Still needed" ids={missingPrereqs} highlightMissing />
                {metPrereqs.length > 0 && <TechRowList title="Already built" ids={metPrereqs} />}
              </>
            ) : (
              <TechRowList
                title="Built from"
                ids={tech.prerequisites}
                emptyText="Foundational discovery — no prerequisites."
              />
            )}
            <TechRowList
              title="What this unlocks"
              ids={dependents}
              emptyText="End of this branch."
            />
          </>
        )}
      </div>
    </aside>
  );
}
