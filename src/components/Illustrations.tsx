import { NODE_BY_ID } from '../data/techTree';
import { ENGRAVINGS } from './engravings';

interface IllustrationProps {
  id: string;
  className?: string;
}

export function TechIllustration({ id, className = 'h-20 w-24' }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 120 96"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      {ENGRAVINGS[id] ?? (
        <text x="60" y="62" fontSize="40" textAnchor="middle" stroke="none" fill="currentColor">
          {NODE_BY_ID.get(id)?.emoji}
        </text>
      )}
    </svg>
  );
}

/** Faint naturalist map marginalia pinned behind the research map */
export function MapMarginalia() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* Top-right compass rose & mountain ridge */}
      <svg
        viewBox="0 0 260 130"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="absolute top-3 right-4 hidden h-28 w-56 text-ink opacity-24 lg:block"
      >
        {/* Distant sketched peaks */}
        <path d="M8 76 44 48 64 62 96 34 128 60 150 48 176 76" strokeWidth="1.2" />
        <path d="M96 34 88 55 104 66M44 48 39 64M128 60l-8 14" strokeWidth="0.9" opacity="0.7" />
        <circle cx="132" cy="24" r="8" strokeWidth="1" opacity="0.65" />
        {/* Compass rose */}
        <g transform="translate(216 54)">
          <circle cx="0" cy="0" r="22" strokeWidth="0.9" opacity="0.65" />
          <circle cx="0" cy="0" r="18" strokeWidth="0.6" strokeDasharray="2 2" opacity="0.5" />
          <path d="M0-28 4-4 28 0 4 4 0 28-4 4-28 0-4-4Z" strokeWidth="1.1" />
          <path d="M0-28 4-4 0 0Z" fill="currentColor" opacity="0.45" />
          <path d="M28 0 4 4 0 0Z" fill="currentColor" opacity="0.45" />
          <path d="M0 28-4 4 0 0Z" fill="currentColor" opacity="0.45" />
          <path d="M-28 0-4-4 0 0Z" fill="currentColor" opacity="0.45" />
          <text
            x="0"
            y="-32"
            textAnchor="middle"
            fontSize="9"
            fill="currentColor"
            stroke="none"
            fontFamily="var(--font-subtitle)"
          >
            N
          </text>
          <text
            x="34"
            y="3"
            textAnchor="middle"
            fontSize="8"
            fill="currentColor"
            stroke="none"
            fontFamily="var(--font-subtitle)"
          >
            E
          </text>
          <text
            x="0"
            y="39"
            textAnchor="middle"
            fontSize="8"
            fill="currentColor"
            stroke="none"
            fontFamily="var(--font-subtitle)"
          >
            S
          </text>
          <text
            x="-35"
            y="3"
            textAnchor="middle"
            fontSize="8"
            fill="currentColor"
            stroke="none"
            fontFamily="var(--font-subtitle)"
          >
            W
          </text>
        </g>
      </svg>

      {/* Bottom-left botanical sprout sketch */}
      <svg
        viewBox="0 0 120 120"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="absolute bottom-14 left-3 hidden h-28 w-28 text-ink opacity-18 xl:block"
      >
        <path d="M58 102c-2-22 1-42 6-62" strokeWidth="1.4" />
        <path d="M62 66c-15-4-24-14-26-28 14 2 24 10 26 28Z" strokeWidth="1.2" />
        <path d="M63 54c13-6 22-15 24-28-13 2-22 10-24 28Z" strokeWidth="1.2" />
        <path d="M36 102c14-3 34-3 48 0" strokeWidth="1" opacity="0.7" />
      </svg>

      {/* Bottom-right drafting scale bar */}
      <svg
        viewBox="0 0 170 28"
        fill="none"
        stroke="currentColor"
        className="absolute right-6 bottom-3 hidden h-7 w-40 text-ink opacity-32 md:block"
      >
        <path d="M8 20h150M8 14v6M58 16v4M108 16v4M158 14v6" strokeWidth="1.1" />
        <text
          x="8"
          y="10"
          fontSize="8.5"
          fill="currentColor"
          stroke="none"
          fontFamily="var(--font-mono)"
        >
          0
        </text>
        <text
          x="53"
          y="10"
          fontSize="8.5"
          fill="currentColor"
          stroke="none"
          fontFamily="var(--font-mono)"
        >
          50
        </text>
        <text
          x="100"
          y="10"
          fontSize="8.5"
          fill="currentColor"
          stroke="none"
          fontFamily="var(--font-mono)"
        >
          100
        </text>
        <text
          x="136"
          y="10"
          fontSize="8.5"
          fill="currentColor"
          stroke="none"
          fontFamily="var(--font-mono)"
        >
          200 km
        </text>
      </svg>
    </div>
  );
}
