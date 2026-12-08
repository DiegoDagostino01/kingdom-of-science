import { memo, type CSSProperties } from 'react';
import { Handle, Position, useViewportStore, type Node, type NodeProps } from '@xyflow/react';
import type { TechNode as Tech } from '../data/techTree';
import { FAR_ZOOM, type NodeState } from '../logic/graph';
import { CheckIcon, LockIcon, ReadyIcon } from './Icons';
import { TechIllustration } from './Illustrations';

export type TechNodeData = {
  tech: Tech;
  state: NodeState;
  highlighted: boolean;
  isGoal?: boolean;
};
export type TechFlowNode = Node<TechNodeData, 'tech'>;

function CornerMedallion({ state }: { state: NodeState }) {
  if (state === 'unlocked') {
    return (
      <span
        aria-hidden
        className="absolute top-2 left-2 flex h-5.5 w-5.5 items-center justify-center rounded-full bg-unlocked text-white shadow-xs"
      >
        <CheckIcon className="h-3.5 w-3.5" />
      </span>
    );
  }
  if (state === 'available') {
    return (
      <span
        aria-hidden
        className="absolute top-2 left-2 flex h-5.5 w-5.5 items-center justify-center rounded-full bg-ready text-white shadow-xs"
      >
        <ReadyIcon className="h-3.5 w-3.5" />
      </span>
    );
  }
  return null;
}

function StatusBand({ state }: { state: NodeState }) {
  if (state === 'available') {
    return (
      <div
        aria-hidden
        className="flex h-7 shrink-0 items-center justify-center gap-1 rounded-b-[4px] border-t border-ready/45 bg-ready-band font-accent text-[10px] tracking-[0.07em] text-ready-ink uppercase"
      >
        <span>Ready</span>
      </div>
    );
  }
  if (state === 'unlocked') {
    return (
      <div
        aria-hidden
        className="flex h-7 shrink-0 items-center justify-center gap-1 rounded-b-[4px] border-t border-unlocked/35 bg-unlocked-band font-subtitle text-xs font-bold tracking-wider text-unlocked-ink uppercase"
      >
        <span>Unlocked</span>
      </div>
    );
  }
  return (
    <div
      aria-hidden
      className="flex h-7 shrink-0 items-center justify-center gap-1.5 rounded-b-[4px] border-t border-linework bg-locked-band font-subtitle text-xs font-bold tracking-wider text-muted uppercase"
    >
      <LockIcon className="h-3 w-3" />
      <span>Locked</span>
    </div>
  );
}

function TechNode({ data, selected }: NodeProps<TechFlowNode>) {
  const { tech, state, highlighted, isGoal } = data;
  // Level of detail: illustrations are unreadable when zoomed out, so draw a light tile instead.
  const zoomedOut = useViewportStore((s) => s.transform[2] < FAR_ZOOM);
  const classes = [
    'tech-node',
    `tech-${state}`,
    tech.milestone && 'tech-milestone',
    isGoal && 'tech-goal',
    highlighted && 'tech-highlight',
    selected && 'tech-selected',
    zoomedOut && 'tech-far',
  ];

  if (zoomedOut) {
    return (
      <div
        className={classes.filter(Boolean).join(' ')}
        style={{ '--era': `var(--era-${tech.era})` } as CSSProperties}
      >
        <Handle type="target" position={Position.Left} isConnectable={false} />
        <span className="tech-far-name">{tech.name}</span>
        <Handle type="source" position={Position.Right} isConnectable={false} />
      </div>
    );
  }

  return (
    <div
      className={classes.filter(Boolean).join(' ')}
      style={{ '--era': `var(--era-${tech.era})` } as CSSProperties}
    >
      {isGoal && (
        <span
          aria-hidden
          className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-[3px] border border-ready bg-ready-btn px-2 py-0.5 font-accent text-[8.5px] tracking-[0.1em] whitespace-nowrap text-ready-btn-ink uppercase shadow-xs"
        >
          Goal
        </span>
      )}
      {!isGoal && tech.milestone && (
        <span
          aria-hidden
          className="absolute -top-2.5 right-2 rounded-[2px] border border-linework-strong bg-page px-1.5 py-px font-accent text-[7.5px] tracking-[0.08em] text-stamp uppercase"
        >
          Milestone
        </span>
      )}
      {selected && (
        <span aria-hidden className="tech-brackets">
          <span />
          <span />
          <span />
          <span />
        </span>
      )}
      <Handle type="target" position={Position.Left} isConnectable={false} />
      <CornerMedallion state={state} />
      <span
        aria-hidden
        className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full opacity-80"
        style={{ background: 'var(--era)' }}
      />
      <div className="flex h-[84px] shrink-0 items-center justify-center px-3 pt-2.5">
        <TechIllustration
          id={tech.id}
          era={tech.era}
          className="tech-art h-[74px] w-[96px] text-ink"
        />
      </div>
      <div className="flex min-h-0 flex-1 flex-col justify-start px-2.5 pb-1.5">
        <div className="flex items-baseline gap-1">
          <span className="truncate font-subtitle text-[15px] leading-tight font-bold tracking-[0.02em] text-ink">
            {tech.name}
          </span>
          {tech.fictional && (
            <span aria-hidden className="shrink-0 font-accent text-[8px] text-stamp uppercase">
              Fic
            </span>
          )}
        </div>
        <p className="mt-0.5 line-clamp-2 text-[11.5px] leading-snug text-muted">
          {tech.description}
        </p>
      </div>
      <StatusBand state={state} />
      <Handle type="source" position={Position.Right} isConnectable={false} />
    </div>
  );
}

export default memo(TechNode);
