import { useState, type ChangeEvent, type FormEvent } from 'react';
import { TECH_TREE } from '../data/techTree';
import { useGameStore, type Mode } from '../store/useGameStore';
import { MoonIcon, SunIcon } from './Icons';

const btn =
  'inline-flex min-h-8 shrink-0 items-center justify-center whitespace-nowrap rounded-[3px] border border-linework-strong bg-raised px-2.5 py-1 text-xs font-semibold text-ink transition-colors hover:bg-paper focus-within:outline-2 focus-within:outline-selected focus-visible:outline-2 focus-visible:outline-selected aria-pressed:border-unlocked aria-pressed:bg-unlocked-soft aria-pressed:text-unlocked-ink cursor-pointer';

function download(text: string, filename: string) {
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url));
}

function Search() {
  const select = useGameStore((s) => s.select);
  const announce = useGameStore((s) => s.announce);
  const [query, setQuery] = useState('');
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim().toLowerCase();
    if (!q) return;
    const hit =
      TECH_TREE.find((n) => n.name.toLowerCase() === q) ??
      TECH_TREE.find((n) => n.name.toLowerCase().includes(q));
    if (hit) {
      select(hit.id);
      announce(`Found ${hit.name}.`);
    } else announce(`No technology matches “${query.trim()}”.`);
  };
  return (
    <form role="search" onSubmit={onSubmit} className="flex shrink-0 gap-1">
      <label htmlFor="tech-search" className="sr-only">
        Find a technology
      </label>
      <input
        id="tech-search"
        type="search"
        list="tech-names"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Find an invention…"
        className="min-h-8 w-40 rounded-[3px] border border-linework-strong bg-paper px-2.5 py-1 text-xs text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-selected sm:w-44"
      />
      <datalist id="tech-names">
        {TECH_TREE.map((n) => (
          <option key={n.id} value={n.name} />
        ))}
      </datalist>
      <button className={btn}>Find</button>
    </form>
  );
}

export default function Toolbar() {
  const mode = useGameStore((s) => s.mode);
  const setMode = useGameStore((s) => s.setMode);
  const survival = useGameStore((s) => s.survival);
  const setSurvival = useGameStore((s) => s.setSurvival);
  const hasProgress = useGameStore((s) => s.unlocked.length > 0);
  const reset = useGameStore((s) => s.reset);
  const theme = useGameStore((s) => s.theme);
  const setTheme = useGameStore((s) => s.setTheme);
  const exportProgress = useGameStore((s) => s.exportProgress);
  const importProgress = useGameStore((s) => s.importProgress);

  const effectiveTheme =
    theme ?? (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');

  const chooseMode = (next: Mode) => {
    if (next === mode) return;
    if (
      next === 'challenge' &&
      hasProgress &&
      !window.confirm('Start a Challenge run? Your current progress will be reset.')
    )
      return;
    setMode(next);
  };

  const onImport = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (file) importProgress(await file.text());
  };

  return (
    <div className="strip-scroll flex shrink-0 items-center gap-1.5 overflow-x-auto border-b border-linework-strong bg-page px-3 py-1.5 md:flex-wrap md:px-4">
      <div role="group" aria-label="Game mode" className="flex shrink-0 gap-1">
        <button
          type="button"
          className={btn}
          aria-pressed={mode === 'free'}
          onClick={() => chooseMode('free')}
        >
          Free Mode
        </button>
        <button
          type="button"
          className={btn}
          aria-pressed={mode === 'challenge'}
          onClick={() => chooseMode('challenge')}
        >
          Challenge Mode
        </button>
      </div>
      <label className={`${btn} gap-1.5`}>
        <input
          type="checkbox"
          checked={survival}
          onChange={(e) => setSurvival(e.target.checked)}
          className="accent-unlocked"
        />
        Survival Mode
      </label>
      <Search />
      <div className="flex shrink-0 gap-1 md:ml-auto">
        <button
          type="button"
          className={btn}
          onClick={() => download(exportProgress(), 'kingdom-of-science-save.json')}
        >
          Export
        </button>
        <label className={btn}>
          Import
          <input
            type="file"
            accept="application/json,.json"
            onChange={onImport}
            className="sr-only"
          />
        </label>
        <button
          type="button"
          className={btn}
          onClick={() => window.confirm('Reset all progress? This cannot be undone.') && reset()}
        >
          Reset
        </button>
        <button
          type="button"
          className={`${btn} w-8 px-0`}
          onClick={() => setTheme(effectiveTheme === 'dark' ? 'light' : 'dark')}
          aria-label={`Switch to ${effectiveTheme === 'dark' ? 'light' : 'dark'} theme`}
          title={`Switch to ${effectiveTheme === 'dark' ? 'warm paper' : 'charcoal'} theme`}
        >
          {effectiveTheme === 'dark' ? (
            <SunIcon className="h-4 w-4" />
          ) : (
            <MoonIcon className="h-4 w-4" />
          )}
        </button>
      </div>
    </div>
  );
}
