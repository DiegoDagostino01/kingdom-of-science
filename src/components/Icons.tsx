import type { ReactNode } from 'react';
import type { ResourceId } from '../data/resources';
import { NODE_BY_ID } from '../data/techTree';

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

/**
 * Unified 24×24 technical ink-line illustrations.
 * Hero silhouettes (fire, furnace, glass, generator, radio) carry richer drafted detail;
 * the remaining inventions share the same stroke weight and ink grammar.
 */
const TECH_GLYPHS: Record<string, ReactNode> = {
  // --- Hero silhouettes ---
  fire: (
    <>
      <path d="M12.3 2.5c.8 2.8 3.7 4.4 3.7 8a4.2 4.2 0 0 1-8.4 0c0-1.6.7-3.1 1.7-4.3.1 1.4.8 2.2 1.6 2.5-.2-2.4.4-4.5 1.4-6.2Z" />
      <path d="M12 10.2c.9 1 1.5 2 1.5 3.1a1.6 1.6 0 0 1-3.2 0c0-1.1.7-2.1 1.7-3.1Z" />
      <path d="M4.5 19.5 19.5 16M4.5 16l15 3.5" />
    </>
  ),
  furnace: (
    <>
      <path d="M9.5 3h5l1 5.5c2.2 1.5 3.5 4.2 3.5 7.5v4H5v-4c0-3.3 1.3-6 3.5-7.5L9.5 3Z" />
      <path d="M9.5 20v-4.2a2.5 2.5 0 0 1 5 0V20" />
      <path d="M12 15.2v1.6M8.5 8.5h7M2.5 17.5H5M19 17.5h2.5" />
    </>
  ),
  glass: (
    <>
      <path d="M9.5 3h5M10.5 3v4.8L5.8 16a4 4 0 0 0 3.4 6h5.6a4 4 0 0 0 3.4-6l-4.7-8.2V3" />
      <path d="M7.6 15.5h8.8" />
      <path d="M10.2 11.2 8.7 13.8" />
    </>
  ),
  generator: (
    <>
      <circle cx="10.5" cy="12" r="5.5" />
      <circle cx="10.5" cy="12" r="2" />
      <path d="M10.5 6.5V4M10.5 20v-2.5M5 12H3M7 8.5 5.4 7M14 8.5 15.6 7" />
      <path d="M16 12h3v-3.5h2.5" />
      <path d="M4.5 20h12" />
    </>
  ),
  radio: (
    <>
      <path d="M5.5 9 18 3.5" />
      <path d="M19.5 5.2a3.2 3.2 0 0 1 1 3.8M17.2 6.8a1.8 1.8 0 0 1 .5 2.1" />
      <rect x="3" y="9" width="18" height="11.5" rx="1.8" />
      <path d="M6 12.5h5.5M6 15h5.5M6 17.5h5.5" />
      <circle cx="16.5" cy="13.5" r="1.6" />
      <circle cx="16.5" cy="17.7" r="1" />
    </>
  ),

  // --- Stone era ---
  stone_tools: (
    <>
      <path d="M14.5 4.5 19 9l-3.5 3.5-4.5-4.5 3.5-3.5Z" />
      <path d="M12.5 10.5 5 18l1.5 1.5 7.5-7.5" />
    </>
  ),
  rope: (
    <>
      <circle cx="9" cy="12" r="4.5" />
      <circle cx="15" cy="12" r="4.5" />
      <path d="M10.5 8 13.5 16M13.5 8 10.5 16" />
    </>
  ),
  pottery: (
    <>
      <path d="M8.5 4h7M9.5 4v2.5c-2.5 1.2-4 3.7-4 6.5 0 3.3 2 5.8 3.5 7h6c1.5-1.2 3.5-3.7 3.5-7 0-2.8-1.5-5.3-4-6.5V4" />
      <path d="M6.2 12.5h11.6" />
    </>
  ),
  charcoal: (
    <>
      <path d="M5 15.5 7.5 8l6-3 5.5 4-2 8.5-7.5 2-4.5-4Z" />
      <path d="M7.5 8l6 3.5 5.5-2.5M13.5 11.5 11.5 19.5" />
    </>
  ),
  lime: (
    <>
      <path d="M4 16.5c0-6 3.6-11 8-11s8 5 8 11c-2.5 1.8-5.3 2.5-8 2.5s-5.5-.7-8-2.5Z" />
      <path d="M12 5.5V19M8.5 7 10.5 18.8M15.5 7 13.5 18.8" />
    </>
  ),
  mortar: (
    <>
      <rect x="3.5" y="6" width="17" height="12" rx="1" />
      <path d="M3.5 10h17M3.5 14h17M9.5 6v4M15.5 6v4M12 10v4M7.5 14v4M14.5 14v4" />
    </>
  ),

  // --- Chemistry era ---
  sulfur: (
    <>
      <path d="M12 3.5 18.5 10 15 20H9L5.5 10 12 3.5Z" />
      <path d="M12 3.5 9.5 12 15 20M5.5 10h13" />
    </>
  ),
  sulfuric_acid: (
    <>
      <path d="M9 3h6M10 3v5.5L6.5 19a1.5 1.5 0 0 0 1.4 2h8.2a1.5 1.5 0 0 0 1.4-2L14 8.5V3" />
      <path d="M7.8 15h8.4" />
      <circle cx="11" cy="17.8" r="0.6" fill="currentColor" />
      <circle cx="13.8" cy="12.5" r="0.6" fill="currentColor" />
    </>
  ),
  soap: (
    <>
      <rect x="4" y="9" width="14" height="10" rx="4" />
      <path d="M7.5 14h7" />
      <circle cx="18.5" cy="6.5" r="2" />
      <circle cx="14.5" cy="5" r="1" />
    </>
  ),
  distillation: (
    <>
      <circle cx="8" cy="15.5" r="4" />
      <path d="M8 11.5V6.5h4.5l4.5 4.5v4.5" />
      <path d="M15 19.5h4.5M17 15.5v4" />
    </>
  ),

  // --- Metallurgy era ---
  bellows: (
    <>
      <path d="M4 9.5 14.5 6l1.5 6-1.5 6L4 14.5v-5Z" />
      <path d="M16 12h4.5M7.5 8.5v7M11 7.3v9.4" />
    </>
  ),
  iron: (
    <>
      <path d="M4 10h14.5c1.5 0 2 1 1.5 2l-2 2.5H7.5L5.5 13H4v-3Z" />
      <path d="M8.5 14.5 7 19h10l-1.5-4.5M6 19h12" />
    </>
  ),
  copper: (
    <>
      <path d="M5 17 7.5 9h9L19 17H5Z" />
      <path d="M7.5 9 9.5 6.5h5L16.5 9" />
      <path d="M9 13h6" />
    </>
  ),
  wire: (
    <>
      <ellipse cx="10.5" cy="12" rx="5.5" ry="6.5" />
      <ellipse cx="13.5" cy="12" rx="5.5" ry="6.5" />
      <path d="M17.5 17 21 19.5M6.5 7 3 4.5" />
    </>
  ),
  magnet: (
    <>
      <path d="M6.5 5v7.5a5.5 5.5 0 0 0 11 0V5" />
      <path d="M4.5 5h4v3.5h-4zM15.5 5h4v3.5h-4z" />
    </>
  ),

  // --- Optics era ---
  lens: (
    <>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="M15 15l5.5 5.5" />
      <path d="M8.2 8.2a3.3 3.3 0 0 1 4.2-.4" />
    </>
  ),
  microscope: (
    <>
      <path d="M13 4.5 15.5 7l-4.5 5-2.5-2.5 4.5-5Z" />
      <path d="M13.5 9.5c2.5 1.3 4 3.5 4 6.5v3.5M6.5 15h6.5M5 19.5h14" />
    </>
  ),
  telescope: (
    <>
      <path d="M4 11.5 19.5 6.5l1 3.5L5 14.5l-1-3Z" />
      <path d="M12 12.5 8 20M12 12.5l4 7.5M12 12.5V20" />
    </>
  ),

  // --- Electricity era ---
  battery: (
    <>
      <rect x="4" y="6.5" width="16" height="13" rx="1.5" />
      <path d="M8 6.5V4.5M16 6.5V4.5M7 12h3M8.5 10.5v3M14 12h3" />
    </>
  ),
  light_bulb: (
    <>
      <path d="M9 14.5c-1.8-1.1-3-3-3-5.2a6 6 0 1 1 12 0c0 2.2-1.2 4.1-3 5.2v2H9v-2Z" />
      <path d="M9.5 19.5h5M10.5 16.5v-4.5l1.5 1.5 1.5-1.5v4.5" />
    </>
  ),

  // --- Medicine era ---
  sulfa_drug: (
    <>
      <path d="M8.5 18.5a4 4 0 0 1-5.6-5.6l7.5-7.5a4 4 0 0 1 5.6 5.6l-7.5 7.5Z" />
      <path d="M9.5 9.5 14.5 14.5" />
      <path d="M17.5 15v5M15 17.5h5" />
    </>
  ),

  // --- Communication era ---
  vacuum_tube: (
    <>
      <path d="M7.5 16V9.5a4.5 4.5 0 0 1 9 0V16H7.5Z" />
      <path d="M9.5 16v4M12 16v4M14.5 16v4M10 11.5h4M10 13.8h4" />
    </>
  ),
  telephone: (
    <>
      <path d="M5 9.5c2-2.5 12-2.5 14 0l1.5 2.5-3 1.2-1-2H7.5l-1 2-3-1.2L5 9.5Z" />
      <path d="M8.5 12.5 6.5 19h11l-2-6.5" />
      <circle cx="12" cy="15.8" r="1.4" />
    </>
  ),

  // --- Industry era ---
  steel: (
    <>
      <path d="M5 5h14v3h-5v8h5v3H5v-3h5V8H5V5Z" />
    </>
  ),
  steam_engine: (
    <>
      <rect x="4" y="10" width="13" height="6.5" rx="1" />
      <path d="M7 10V6.5h3V10M17 11.5h3v5h-3M7 4.5c.8-.8 2-.8 2.8 0" />
      <circle cx="7.5" cy="18.5" r="2" />
      <circle cx="14" cy="18.5" r="2" />
      <path d="M7.5 18.5H14" />
    </>
  ),
  engine: (
    <>
      <rect x="7" y="4.5" width="10" height="7" rx="1" />
      <path d="M7 7.5h10M12 11.5v4.5" />
      <circle cx="12" cy="18" r="2.2" />
      <path d="M4.5 18h5.3M14.2 18h5.3" />
    </>
  ),
  car: (
    <>
      <path d="M4 15.5v-3l2.5-4.5h9l3 4.5h1.5v3H4Z" />
      <circle cx="7.5" cy="16.5" r="2" />
      <circle cx="16.5" cy="16.5" r="2" />
      <path d="M6.5 12.5h11" />
    </>
  ),

  // --- Endgame ---
  nitric_acid: (
    <>
      <path d="M12 3.5c2.8 4 5.5 7 5.5 10.5a5.5 5.5 0 0 1-11 0c0-3.5 2.7-6.5 5.5-10.5Z" />
      <path d="M9.8 14.5a2.4 2.4 0 0 0 2.4 2.2" />
    </>
  ),
  revival_fluid: (
    <>
      <path d="M9.5 3.5h5M10.5 3.5v4.2l-4 7.8a3.2 3.2 0 0 0 2.9 4.5h5.2a3.2 3.2 0 0 0 2.9-4.5l-4-7.8V3.5" />
      <path d="M12 11.5v4M10 13.5h4" />
      <path d="M18.5 5v2.5M17.2 6.2h2.6" />
    </>
  ),
};

const RESOURCE_GLYPHS: Record<ResourceId, ReactNode> = {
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

export function TechIcon({ id, className = 'h-6 w-6' }: { id: string; className?: string }) {
  const glyph = TECH_GLYPHS[id];
  if (!glyph) {
    return (
      <span
        aria-hidden
        className={`inline-flex items-center justify-center leading-none ${className}`}
      >
        {NODE_BY_ID.get(id)?.emoji ?? '•'}
      </span>
    );
  }
  return (
    <svg {...SVG_BASE} className={className}>
      {glyph}
    </svg>
  );
}

export function ResourceIcon({
  id,
  className = 'h-4 w-4',
}: {
  id: ResourceId;
  className?: string;
}) {
  return (
    <svg {...SVG_BASE} className={className}>
      {RESOURCE_GLYPHS[id]}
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
