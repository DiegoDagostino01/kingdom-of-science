import { RESOURCES } from '../data/resources';
import { NODE_BY_ID } from '../data/techTree';
import { formatAmount, formatRate } from '../logic/resources';
import { useGameStore, useProductionRates, useUnlockedSet } from '../store/useGameStore';
import { LockIcon, ResourceIcon } from './Icons';

const chip =
  'flex shrink-0 items-center gap-1.5 rounded-[3px] border border-linework bg-page py-0.5 px-2 text-xs whitespace-nowrap';

export default function ResourceHud() {
  const resources = useGameStore((s) => s.resources);
  const unlocked = useUnlockedSet();
  const rates = useProductionRates();

  return (
    <section
      aria-label="Resources"
      className="strip-scroll flex shrink-0 gap-1.5 overflow-x-auto border-b border-linework-strong bg-raised/70 px-3 py-1.5 md:flex-wrap md:px-4"
    >
      {RESOURCES.map(({ id, name, unlockedBy }) => {
        if (unlockedBy && !unlocked.has(unlockedBy)) {
          const how = `Research ${NODE_BY_ID.get(unlockedBy)?.name ?? unlockedBy} to start gathering ${name}`;
          return (
            <div key={id} title={how} className={`${chip} border-dashed text-muted opacity-60`}>
              <LockIcon className="h-3 w-3" />
              <ResourceIcon id={id} className="h-3.5 w-3.5" />
              <span className="sr-only">{how}</span>
            </div>
          );
        }
        return (
          <div key={id} className={chip}>
            <ResourceIcon id={id} className="h-3.5 w-3.5 text-muted" />
            <span>
              {name}:{' '}
              <strong className="font-mono tabular-nums">{formatAmount(resources[id])}</strong>
            </span>
            <span className="font-mono text-[11px] font-bold text-ready-ink tabular-nums">
              +{formatRate(rates[id])}/s
            </span>
          </div>
        );
      })}
    </section>
  );
}
