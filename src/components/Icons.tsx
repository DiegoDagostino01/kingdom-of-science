import type { ReactNode } from 'react';
import { RESOURCES, type ResourceId } from '../data/resources';

interface IconProps {
  className?: string;
}

const SVG_BASE = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true as const,
};

const RESOURCE_GLYPHS: Partial<Record<ResourceId, ReactNode>> = {
  stone: (
    <>
      <path d="M4.5 16.5 7 8.5l5.5-3 6.5 4.5-1.5 7.5-7 2-6-3Z" />
      <path d="M7 8.5 12 13l7-3" />
    </>
  ),
  wood: (
    <>
      <rect x="3.5" y="8" width="17" height="8" rx="3" />
      <ellipse cx="17.5" cy="12" rx="2.5" ry="4" />
      <path d="M7 10.5h6M8 13.5h4.5" />
    </>
  ),
  clay: (
    <>
      <path d="M4.5 17.5c0-4.5 3-8.5 7.5-8.5s7.5 4 7.5 8.5H4.5Z" />
      <path d="M8.5 14c1.2-.8 2.8-.8 4 0" />
    </>
  ),
  shells: (
    <>
      <path d="M4.5 16.5c0-5.5 3.4-10 7.5-10s7.5 4.5 7.5 10c-2.2 1.5-4.8 2.2-7.5 2.2s-5.3-.7-7.5-2.2Z" />
      <path d="M12 6.5v12M8.5 8 10.5 18.4M15.5 8 13.5 18.4" />
    </>
  ),
  sulfur: (
    <>
      <path d="M12 4 18 10.5 14.5 19.5h-5L6 10.5 12 4Z" />
      <path d="M6 10.5h12" />
    </>
  ),
  iron_ore: (
    <>
      <path d="M5 15 8 6.5l7.5-1.5 4 6-2.5 7.5-8.5 1L5 15Z" />
      <path d="M10 10.5h3.5v3.5H10z" />
    </>
  ),
  copper_ore: (
    <>
      <path d="M5 15 8 6.5l7.5-1.5 4 6-2.5 7.5-8.5 1L5 15Z" />
      <circle cx="12" cy="12" r="2" />
    </>
  ),
};

export function ResourceIcon({
  id,
  className = 'h-4 w-4',
}: {
  id: ResourceId;
  className?: string;
}) {
  const glyph = RESOURCE_GLYPHS[id];
  if (!glyph) {
    return (
      <span
        aria-hidden
        className={`inline-flex items-center justify-center text-[0.8em] leading-none ${className}`}
      >
        {RESOURCES.find((r) => r.id === id)?.emoji}
      </span>
    );
  }
  return (
    <svg {...SVG_BASE} className={className}>
      {glyph}
    </svg>
  );
}

export function BrandMarkIcon({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg {...SVG_BASE} className={className}>
      <path d="M12 20V11" strokeWidth={1.9} />
      <path
        d="M12 13C7.5 13 4.5 9.8 4.5 5.5c4.3 0 7.5 2.7 7.5 7.5Z"
        fill="currentColor"
        fillOpacity={0.28}
      />
      <path
        d="M12 11.5c4.5 0 7.5-3 7.5-7-4.2 0-7.5 2.6-7.5 7Z"
        fill="currentColor"
        fillOpacity={0.45}
      />
    </svg>
  );
}

export function ChevronRightIcon({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg {...SVG_BASE} strokeWidth={2} className={className}>
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

export function LockIcon({ className = 'h-3.5 w-3.5' }: IconProps) {
  return (
    <svg {...SVG_BASE} strokeWidth={1.9} className={className}>
      <rect x="5" y="11" width="14" height="9.5" rx="1.8" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

export function CheckIcon({ className = 'h-3.5 w-3.5' }: IconProps) {
  return (
    <svg {...SVG_BASE} strokeWidth={2.2} className={className}>
      <path d="M4.5 12.5 9.5 17.5 19.5 6.5" />
    </svg>
  );
}

export function ReadyIcon({ className = 'h-3.5 w-3.5' }: IconProps) {
  return (
    <svg {...SVG_BASE} strokeWidth={1.9} className={className}>
      <path d="M12 3.5 14 9.5 20 11.5 14 13.5 12 19.5 10 13.5 4 11.5 10 9.5 12 3.5Z" />
    </svg>
  );
}

export function CloseIcon({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg {...SVG_BASE} strokeWidth={2} className={className}>
      <path d="M6 6 18 18M18 6 6 18" />
    </svg>
  );
}

export function SunIcon({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg {...SVG_BASE} className={className}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v2M12 19v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M3 12h2M19 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

export function MoonIcon({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg {...SVG_BASE} className={className}>
      <path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5Z" />
    </svg>
  );
}
