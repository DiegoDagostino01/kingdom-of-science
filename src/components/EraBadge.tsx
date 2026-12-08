import { ERA_BY_ID, type EraId } from '../data/eras';

export default function EraBadge({ era, label }: { era: EraId; label?: string }) {
  const { name } = ERA_BY_ID[era];
  return (
    <span className="inline-flex items-center gap-1.5 rounded-[3px] border border-linework bg-raised px-2 py-0.5 font-subtitle text-xs font-bold tracking-wider whitespace-nowrap text-ink uppercase">
      <span
        aria-hidden
        className="inline-block h-2.5 w-1.5 rounded-[1px]"
        style={{ background: `var(--era-${era})` }}
      />
      <span>
        {label ? `${label}: ` : ''}
        {name} era
      </span>
    </span>
  );
}
