import { useState } from 'react';
import { GATHER_COOLDOWN_MS, RESOURCES, type ResourceId } from '../data/resources';
import { gatherAmount } from '../logic/resources';
import { useGameStore, useUnlockedSet } from '../store/useGameStore';
import { ResourceIcon } from './Icons';

export default function ResourceHud() {
  const resources = useGameStore((s) => s.resources);
  const gather = useGameStore((s) => s.gather);
  const unlocked = useUnlockedSet();
  const [cooling, setCooling] = useState<ReadonlySet<ResourceId>>(new Set());

  const onGather = (id: ResourceId) => {
    gather(id);
    setCooling((c) => new Set(c).add(id));
    setTimeout(
      () =>
        setCooling((c) => {
          const next = new Set(c);
          next.delete(id);
          return next;
        }),
      GATHER_COOLDOWN_MS,
    );
  };

  return (
    <section
      aria-label="Resources"
      className="strip-scroll flex shrink-0 gap-1.5 overflow-x-auto border-b border-linework-strong bg-raised/70 px-3 py-1.5 md:flex-wrap md:px-4"
    >
      {RESOURCES.map(({ id, name }) => {
        const amount = gatherAmount(id, unlocked);
        return (
          <div
            key={id}
            className="flex shrink-0 items-center gap-1.5 rounded-[3px] border border-linework bg-page py-0.5 pr-1 pl-2 text-xs whitespace-nowrap"
          >
            <ResourceIcon id={id} className="h-3.5 w-3.5 text-muted" />
            <span>
              {name}: <strong className="font-mono tabular-nums">{resources[id]}</strong>
            </span>
            <button
              type="button"
              onClick={() => onGather(id)}
              disabled={cooling.has(id)}
              aria-label={`Gather ${name}, plus ${amount}`}
              className="min-h-6 cursor-pointer rounded-[2px] border border-ready/60 bg-ready-soft px-1.5 py-0.5 font-mono text-[11px] font-bold text-ready-ink transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-selected disabled:cursor-not-allowed disabled:opacity-45"
            >
              +{amount}
            </button>
          </div>
        );
      })}
    </section>
  );
}
