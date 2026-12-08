export default function ProgressBar({ percent }: { percent: number }) {
  return (
    <div className="flex min-w-44 flex-1 items-center gap-2.5">
      <span
        id="progress-label"
        className="font-mono text-xs font-medium whitespace-nowrap text-header-ink tabular-nums"
      >
        Civilisation restored: {percent}%
      </span>
      <div
        role="progressbar"
        aria-labelledby="progress-label"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        className="h-2.5 flex-1 overflow-hidden rounded-full border border-header-line bg-black/25"
      >
        <div
          className="h-full rounded-full bg-sprout transition-[width] duration-400 motion-reduce:transition-none"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
