import type { ReactNode } from 'react';
import type { EraId } from '../data/eras';

interface IllustrationProps {
  id: string;
  era?: EraId;
  className?: string;
}

/**
 * Hand-inked scientific engraving illustrations (120×96) with tonal washes,
 * cross-hatching strokes, highlights, and ground shadows.
 * Every glyph inherits currentColor so it adapts seamlessly between warm paper and charcoal themes.
 */
const ENGRAVINGS: Record<string, ReactNode> = {
  // === STONE ERA ===
  fire: (
    <>
      <ellipse cx="60" cy="81" rx="38" ry="6.5" fill="currentColor" opacity="0.11" />
      {/* Flames with inner bright core and ink contour */}
      <path
        d="M59 13c3 11 15 17 15 32 0 9-6.5 16-14.5 16S45 54 45 45c0-7 3.5-13 8-18 .5 5 3 8 6 9-1-9 .5-16 0-23Z"
        fill="currentColor"
        opacity="0.1"
      />
      <path d="M59 13c3 11 15 17 15 32 0 9-6.5 16-14.5 16S45 54 45 45c0-7 3.5-13 8-18 .5 5 3 8 6 9-1-9 .5-16 0-23Z" />
      <path d="M59.5 31c4 5 6.5 9.5 6.5 15a6.5 6.5 0 1 1-13 0c0-5.5 3-10 6.5-15Z" />
      <path d="M49 26c-4 5-7 10-7 16M71 27c4 4.5 6.5 9.5 6.5 15" strokeWidth="1.2" opacity="0.7" />
      <path d="M55 19v-5M67 20l2-4M47 21l-2-3.5" strokeWidth="1.1" opacity="0.55" />
      {/* Crossed split firewood logs with bark hatching */}
      <g fill="var(--paper-page)">
        <path d="M26 73 84 55l4 8-58 18-4-8Z" />
        <path d="M32 56 91 74l-4 8-59-18 4-8Z" />
      </g>
      <ellipse cx="28" cy="77" rx="3.2" ry="4.6" fill="currentColor" opacity="0.22" />
      <ellipse cx="89" cy="78" rx="3.2" ry="4.6" fill="currentColor" opacity="0.22" />
      <ellipse cx="34" cy="60" rx="2.6" ry="4" fill="currentColor" opacity="0.18" />
      {/* Bark grain & shading lines */}
      <path
        d="M36 74l14-4.5M58 67l18-5.5M42 62l16 5M64 69l17 5.5M48 67l9 3M34 78l48-15"
        strokeWidth="1"
        opacity="0.55"
      />
      <path d="M29 82h62" strokeWidth="0.9" opacity="0.35" />
    </>
  ),

  stone_tools: (
    <>
      <ellipse cx="60" cy="82" rx="36" ry="6" fill="currentColor" opacity="0.11" />
      {/* Wooden haft */}
      <path d="M27 77 77 32l5 6-50 45-5-6Z" fill="currentColor" opacity="0.14" />
      <path d="M27 77 77 32l5 6-50 45-5-6Z" />
      <path d="M36 73l34-31M32 76l18-16" strokeWidth="1" opacity="0.5" />
      {/* Knapped flint axe head with conchoidal flake lines */}
      <path d="M66 20c9-2 19 3 26 11l-9 13c-8-3-16-8-22-15l5-9Z" fill="var(--paper-page)" />
      <path
        d="M66 20c9-2 19 3 26 11l-9 13c-8-3-16-8-22-15l5-9Z"
        fill="currentColor"
        opacity="0.16"
      />
      <path d="M66 20c9-2 19 3 26 11l-9 13c-8-3-16-8-22-15l5-9Z" />
      <path
        d="M72 22c4 5 7 9 13 13M68 27c5 4 9 7 15 10M82 26l-4 7"
        strokeWidth="1.1"
        opacity="0.65"
      />
      {/* Rawhide lashing */}
      <path d="M61 31l13 12M65 28l12 11M61 42l14-12M64 45l13-11" strokeWidth="1.7" />
      {/* Small chert hand-blade on ground */}
      <path d="M74 75c5-7 13-9 20-6-3 7-11 10-20 6Z" fill="currentColor" opacity="0.18" />
      <path d="M74 75c5-7 13-9 20-6-3 7-11 10-20 6Z" />
    </>
  ),

  rope: (
    <>
      <ellipse cx="60" cy="82" rx="34" ry="6" fill="currentColor" opacity="0.11" />
      {/* Coiled braided hemp rope */}
      <ellipse cx="60" cy="52" rx="28" ry="22" fill="currentColor" opacity="0.08" />
      <ellipse cx="60" cy="52" rx="28" ry="22" strokeWidth="6" opacity="0.16" />
      <ellipse cx="60" cy="52" rx="31" ry="25" />
      <ellipse cx="60" cy="52" rx="24" ry="18" />
      <ellipse cx="60" cy="52" rx="17" ry="12" />
      {/* Diagonal ply twist lines around coil */}
      <path
        d="M32 45l7 4M31 55l7-2M36 65l6-5M47 73l4-7M60 76v-7M73 73l-4-7M84 65l-6-5M89 55l-7-2M88 45l-7 4M81 35l-5 5M69 29l-3 7M51 29l3 7M39 35l5 5"
        strokeWidth="1.3"
      />
      {/* Loose trailing end */}
      <path d="M84 65c8 3 12 9 13 15M80 69c6 2 10 6 11 11" />
      <path d="M97 80l3 2M95 82l1 3M92 80l-1 4" strokeWidth="1.1" />
    </>
  ),

  pottery: (
    <>
      <ellipse cx="60" cy="83" rx="30" ry="6" fill="currentColor" opacity="0.13" />
      {/* Hand-thrown clay vessel body */}
      <path
        d="M36 27h48c-2 4-2 7 0 11 6 8 7 22-1 33-5 7-13 10-23 10s-18-3-23-10c-8-11-7-25-1-33 2-4 2-7 0-11Z"
        fill="currentColor"
        opacity="0.14"
      />
      <path d="M36 27h48c-2 4-2 7 0 11 6 8 7 22-1 33-5 7-13 10-23 10s-18-3-23-10c-8-11-7-25-1-33 2-4 2-7 0-11Z" />
      {/* Elliptical rim & dark interior */}
      <ellipse cx="60" cy="27" rx="24" ry="6.5" fill="var(--paper-page)" />
      <ellipse cx="60" cy="27" rx="24" ry="6.5" />
      <ellipse cx="60" cy="27.5" rx="19" ry="4" fill="currentColor" opacity="0.28" />
      {/* Clay turning grooves & cross-hatched shadow on right side */}
      <path d="M34 45c16 4 36 4 52 0M33 56c17 4.5 37 4.5 54 0" strokeWidth="1.1" opacity="0.6" />
      <path
        d="M66 36c6 12 6 28-1 43M73 38c5 11 5 25-2 38M79 42c4 9 3 21-3 31M62 67l18-5M60 73l16-4"
        strokeWidth="1"
        opacity="0.45"
      />
    </>
  ),

  charcoal: (
    <>
      <ellipse cx="60" cy="81" rx="38" ry="6.5" fill="currentColor" opacity="0.14" />
      {/* Back charcoal block */}
      <path d="M42 25 68 18l16 14-8 20-26 6-14-15 6-18Z" fill="currentColor" opacity="0.32" />
      <path d="M42 25 68 18l16 14-8 20-26 6-14-15 6-18Z" />
      <path d="M42 25l16 11 26-4M58 36l-8 22" strokeWidth="1.2" />
      {/* Left front charred log chunk */}
      <path d="M23 51 48 42l12 13-6 21-25 4-10-14 4-15Z" fill="var(--paper-page)" />
      <path d="M23 51 48 42l12 13-6 21-25 4-10-14 4-15Z" fill="currentColor" opacity="0.38" />
      <path d="M23 51 48 42l12 13-6 21-25 4-10-14 4-15Z" />
      <path d="M23 51l17 9 20-5M40 60l-11 20" strokeWidth="1.2" />
      {/* Right front fractured charcoal */}
      <path d="M60 52 84 44l14 14-7 19-26 3-9-13 4-15Z" fill="var(--paper-page)" />
      <path d="M60 52 84 44l14 14-7 19-26 3-9-13 4-15Z" fill="currentColor" opacity="0.34" />
      <path d="M60 52 84 44l14 14-7 19-26 3-9-13 4-15Z" />
      <path d="M60 52l18 8 20-2M78 60l-13 20" strokeWidth="1.2" />
      {/* Carbon fissure hatching */}
      <path d="M48 31l14-4M29 63l9 4M67 65l9 4M81 66l9-3M50 28v11" strokeWidth="1" opacity="0.55" />
    </>
  ),

  lime: (
    <>
      <ellipse cx="60" cy="83" rx="34" ry="6" fill="currentColor" opacity="0.12" />
      {/* Scallop seashell with fluted ribs & hinge ears */}
      <path
        d="M24 55c-2-18 14-36 36-36s38 18 36 36c-2 10-12 18-24 22l2 5H46l2-5c-12-4-22-12-24-22Z"
        fill="currentColor"
        opacity="0.12"
      />
      <path d="M24 55c-2-18 14-36 36-36s38 18 36 36c-2 10-12 18-24 22l2 5H46l2-5c-12-4-22-12-24-22Z" />
      {/* Radial shell ribs */}
      <path d="M60 77V19M60 77 48 21M60 77 36 27M60 77 27 38M60 77 72 21M60 77 84 27M60 77 93 38" />
      {/* Growth rings & hatched right shadow */}
      <path d="M30 49c17 6 43 6 60 0M36 62c14 5 34 5 48 0" strokeWidth="1" opacity="0.55" />
      <path d="M74 28l8 36M82 36l6 24M67 24l6 46" strokeWidth="0.9" opacity="0.35" />
    </>
  ),

  mortar: (
    <>
      <ellipse cx="60" cy="83" rx="38" ry="6" fill="currentColor" opacity="0.12" />
      {/* Masonry wall courses */}
      <rect x="24" y="34" width="72" height="46" rx="2" fill="currentColor" opacity="0.1" />
      <rect x="24" y="34" width="72" height="46" rx="2" />
      <path d="M24 49h72M24 64h72M48 34v15M72 34v15M36 49v15M60 49v15M84 49v15M48 64v16M72 64v16" />
      {/* Trowel resting on top course */}
      <path d="M52 28 73 16l10 12-31 0Z" fill="var(--paper-page)" />
      <path d="M52 28 73 16l10 12H52Z" />
      <path d="M77 20l9-6 3 4-9 6" />
      {/* Stone texture hatching */}
      <path
        d="M29 40h10M77 41h12M41 56h12M65 57h11M29 72h12M78 72h11"
        strokeWidth="1"
        opacity="0.45"
      />
    </>
  ),

  // === CHEMISTRY ERA ===
  sulfur: (
    <>
      <ellipse cx="60" cy="83" rx="34" ry="6" fill="currentColor" opacity="0.12" />
      {/* Clustered orthorhombic sulfur crystals */}
      <path d="M58 15 74 36 69 78H47L42 36 58 15Z" fill="currentColor" opacity="0.15" />
      <path d="M58 15 74 36 69 78H47L42 36 58 15Z" />
      <path d="M58 15 54 44 69 78M42 36l12 8 20-8" />
      <path d="M35 38 46 48 44 78H28L25 53 35 38Z" fill="var(--paper-page)" />
      <path d="M35 38 46 48 44 78H28L25 53 35 38Z" fill="currentColor" opacity="0.2" />
      <path d="M35 38 46 48 44 78H28L25 53 35 38Z" />
      <path d="M84 35 95 50 90 78H72L70 50 84 35Z" fill="var(--paper-page)" />
      <path d="M84 35 95 50 90 78H72L70 50 84 35Z" fill="currentColor" opacity="0.22" />
      <path d="M84 35 95 50 90 78H72L70 50 84 35Z" />
      <path d="M84 35 80 56 90 78M35 38 36 58 28 78" strokeWidth="1.1" />
    </>
  ),

  sulfuric_acid: (
    <>
      <ellipse cx="60" cy="84" rx="28" ry="5.5" fill="currentColor" opacity="0.12" />
      {/* Glazed chemical reagent flask with bubbling acid */}
      <path
        d="M48 16h24v5h-4v15l18 30c3 5 0 14-7 14H41c-7 0-10-9-7-14l18-30V21h-4v-5Z"
        fill="var(--paper-page)"
      />
      <path
        d="M36 58h48l6 10c2 4 0 12-7 12H37c-7 0-9-8-7-12l6-10Z"
        fill="currentColor"
        opacity="0.2"
      />
      <path d="M48 16h24v5h-4v15l18 30c3 5 0 14-7 14H41c-7 0-10-9-7-14l18-30V21h-4v-5Z" />
      <path d="M38 58c8 3 36 3 44 0" />
      {/* Vapour curls & bubbles */}
      <circle cx="53" cy="68" r="2.2" />
      <circle cx="65" cy="72" r="1.7" />
      <circle cx="60" cy="63" r="1.4" />
      <path d="M55 12c0-4 4-4 4-8M64 13c0-3 3-3 3-7" strokeWidth="1.2" opacity="0.6" />
      {/* Flask highlight & crosshatch */}
      <path d="M49 41 41 55M74 61l7 13M69 63l6 13" strokeWidth="1" opacity="0.45" />
    </>
  ),

  soap: (
    <>
      <ellipse cx="56" cy="81" rx="34" ry="6" fill="currentColor" opacity="0.12" />
      {/* Hand-cut tallow soap bar */}
      <path d="M24 48 44 35h44l-20 13H24Z" fill="currentColor" opacity="0.09" />
      <path d="M24 48h44v27H24V48Z" fill="currentColor" opacity="0.15" />
      <path d="M68 48 88 35v27L68 75V48Z" fill="currentColor" opacity="0.26" />
      <path d="M24 48 44 35h44v27L68 75H24V48Z" />
      <path d="M24 48h44l20-13M68 48v27" />
      <path d="M37 43h22" strokeWidth="1.1" opacity="0.55" />
      {/* Soap lather bubbles */}
      <circle cx="84" cy="24" r="8" fill="var(--paper-page)" />
      <circle cx="84" cy="24" r="8" />
      <path d="M80 21a4.5 4.5 0 0 1 5-1.5" strokeWidth="1.2" />
      <circle cx="96" cy="33" r="4.5" />
      <circle cx="71" cy="21" r="3.2" />
    </>
  ),

  distillation: (
    <>
      <ellipse cx="60" cy="83" rx="38" ry="5.5" fill="currentColor" opacity="0.12" />
      {/* Boiling retort over brazier */}
      <circle cx="38" cy="56" r="16" fill="currentColor" opacity="0.13" />
      <circle cx="38" cy="56" r="16" />
      <path d="M24 61c9 3 19 3 28 0" strokeWidth="1.1" />
      {/* Long angled swan-neck condenser */}
      <path d="M36 40c2-15 11-22 22-18l28 19v12" />
      <path d="M43 41c2-10 8-15 15-12l24 16v8" />
      {/* Receiving vessel */}
      <path
        d="M77 53h18l3 24c0 3-2 4-5 4H79c-3 0-5-1-5-4l3-24Z"
        fill="currentColor"
        opacity="0.15"
      />
      <path d="M77 53h18l3 24c0 3-2 4-5 4H79c-3 0-5-1-5-4l3-24Z" />
      <path d="M77 69h18" />
      {/* Condensate drip & tripod stand */}
      <path d="M86 58v5M26 72l-4 9M50 72l4 9M38 72v9" />
    </>
  ),

  // === METALLURGY ERA ===
  bellows: (
    <>
      <ellipse cx="60" cy="82" rx="38" ry="6" fill="currentColor" opacity="0.12" />
      {/* Forged leather-and-wood blacksmith bellows */}
      <path
        d="M25 60c-2-10 8-22 24-27l24-7 5 9-12 19-28 14c-7 2-12-2-13-8Z"
        fill="currentColor"
        opacity="0.18"
      />
      <path d="M25 60c-2-10 8-22 24-27l24-7 5 9-12 19-28 14c-7 2-12-2-13-8Z" />
      {/* Upper carved wooden paddle */}
      <path
        d="M25 54c1-11 11-21 27-26l21-6 4 6-24 14c-11 7-20 14-28 12Z"
        fill="var(--paper-page)"
      />
      <path
        d="M25 54c1-11 11-21 27-26l21-6 4 6-24 14c-11 7-20 14-28 12Z"
        fill="currentColor"
        opacity="0.12"
      />
      <path d="M25 54c1-11 11-21 27-26l21-6 4 6-24 14c-11 7-20 14-28 12Z" />
      {/* Pleated leather folds */}
      <path d="M29 58l36-18M34 64l34-17M42 66l26-14" strokeWidth="1.2" />
      {/* Brass rivets */}
      <circle cx="37" cy="49" r="1.2" fill="currentColor" />
      <circle cx="47" cy="42" r="1.2" fill="currentColor" />
      <circle cx="57" cy="36" r="1.2" fill="currentColor" />
      {/* Tapered iron blast nozzle & rear wooden handles */}
      <path d="M73 26 95 16l3 5-20 14" fill="currentColor" opacity="0.22" />
      <path d="M73 26 95 16l3 5-20 14" />
      <path d="M26 57l-10 6 3 5 11-5M36 66l-8 8 4 4 10-9" />
    </>
  ),

  furnace: (
    <>
      <ellipse cx="60" cy="83" rx="40" ry="6.5" fill="currentColor" opacity="0.13" />
      {/* Domed brick & clay blast furnace */}
      <path
        d="M48 16h24l3 14c10 7 16 20 16 36v15H29V66c0-16 6-29 16-36l3-14Z"
        fill="currentColor"
        opacity="0.15"
      />
      <path d="M48 16h24l3 14c10 7 16 20 16 36v15H29V66c0-16 6-29 16-36l3-14Z" />
      {/* Top chimney rim */}
      <ellipse cx="60" cy="16" rx="12" ry="3.2" fill="var(--paper-page)" />
      <ellipse cx="60" cy="16" rx="12" ry="3.2" />
      <ellipse cx="60" cy="16" rx="7.5" ry="1.6" fill="currentColor" opacity="0.35" />
      {/* Masonry stone courses */}
      <path
        d="M45 31c10 2 20 2 30 0M36 44c16 2.5 32 2.5 48 0M31 58c19 2.5 39 2.5 58 0M30 70h16M74 70h16"
        strokeWidth="1.1"
        opacity="0.65"
      />
      <path
        d="M54 31v13M68 31v13M44 44v14M60 44v14M76 44v14M38 58v12M82 58v12"
        strokeWidth="1"
        opacity="0.55"
      />
      {/* Deep arched firebox mouth */}
      <path d="M47 81V64a13 13 0 0 1 26 0v17H47Z" fill="currentColor" opacity="0.38" />
      <path d="M47 81V64a13 13 0 0 1 26 0v17" />
      {/* Inner ember grate & rising heat wisps */}
      <path d="M51 77h18M54 73h12M57 67c1-3 3-4 4-7" strokeWidth="1.2" />
      <path d="M21 75h8M91 75h8" strokeWidth="1.1" opacity="0.5" />
    </>
  ),

  iron: (
    <>
      <ellipse cx="60" cy="83" rx="38" ry="6" fill="currentColor" opacity="0.14" />
      {/* Forged blacksmith anvil */}
      <path
        d="M19 42h64c9 0 17 4 19 8-6 4-14 7-24 8H42l-7-9H22l-3-7Z"
        fill="currentColor"
        opacity="0.22"
      />
      <path d="M19 42h64c9 0 17 4 19 8-6 4-14 7-24 8H42l-7-9H22l-3-7Z" />
      <path d="M44 58h32l-4 13 9 9H34l9-9-3-13Z" fill="currentColor" opacity="0.28" />
      <path d="M44 58h32l-4 13 9 9H34l9-9-3-13Z" />
      {/* Smithing hammer resting across horn */}
      <path d="M36 22h22v11H36V22Z" fill="var(--paper-page)" />
      <path d="M36 22h22v11H36V22Z" />
      <path d="M58 27h28v4H58" />
      <path d="M28 46h48M48 64h20" strokeWidth="1" opacity="0.5" />
    </>
  ),

  copper: (
    <>
      <ellipse cx="60" cy="82" rx="36" ry="6" fill="currentColor" opacity="0.12" />
      {/* Stacked cast copper ingots */}
      <path d="M24 76 32 56h36l8 20H24Z" fill="currentColor" opacity="0.2" />
      <path d="M24 76 32 56h36l8 20H24Z" />
      <path d="M52 76 60 56h36l8 20H52Z" fill="var(--paper-page)" />
      <path d="M52 76 60 56h36l8 20H52Z" fill="currentColor" opacity="0.24" />
      <path d="M52 76 60 56h36l8 20H52Z" />
      <path d="M38 56 46 36h36l8 20H38Z" fill="var(--paper-page)" />
      <path d="M38 56 46 36h36l8 20H38Z" fill="currentColor" opacity="0.16" />
      <path d="M38 56 46 36h36l8 20H38Z" />
      <path d="M48 41h28M62 61h28M34 61h20" strokeWidth="1.1" opacity="0.55" />
    </>
  ),

  wire: (
    <>
      <ellipse cx="60" cy="83" rx="34" ry="6" fill="currentColor" opacity="0.12" />
      {/* Wooden workshop spool wound tightly with copper wire */}
      <ellipse cx="60" cy="74" rx="26" ry="7" fill="currentColor" opacity="0.22" />
      <ellipse cx="60" cy="74" rx="26" ry="7" />
      <rect x="40" y="28" width="40" height="44" fill="currentColor" opacity="0.14" />
      <path d="M40 28v44M80 28v44" />
      {/* Horizontal wound copper coils */}
      <path
        d="M40 35c13 3 27 3 40 0M40 41c13 3 27 3 40 0M40 47c13 3 27 3 40 0M40 53c13 3 27 3 40 0M40 59c13 3 27 3 40 0M40 65c13 3 27 3 40 0"
        strokeWidth="1.3"
      />
      <ellipse cx="60" cy="26" rx="26" ry="7" fill="var(--paper-page)" />
      <ellipse cx="60" cy="26" rx="26" ry="7" />
      <ellipse cx="60" cy="26" rx="7" ry="2.2" fill="currentColor" opacity="0.3" />
      {/* Loose drawn copper lead */}
      <path d="M80 62c12 2 16 11 10 18-4 4-10 3-13 0" />
    </>
  ),

  magnet: (
    <>
      <ellipse cx="60" cy="83" rx="32" ry="5.5" fill="currentColor" opacity="0.12" />
      {/* Heavy horseshoe magnet */}
      <path
        d="M36 22h14v33a10 10 0 0 0 20 0V22h14v33a24 24 0 0 1-48 0V22Z"
        fill="currentColor"
        opacity="0.18"
      />
      <path d="M36 22h14v33a10 10 0 0 0 20 0V22h14v33a24 24 0 0 1-48 0V22Z" />
      <path d="M36 33h14M70 33h14" />
      {/* Magnetic field arcs */}
      <path
        d="M43 17c5-6 29-6 34 0M36 14c10-9 38-9 48 0M45 20c4-3 26-3 30 0"
        strokeDasharray="3 3"
        strokeWidth="1.1"
        opacity="0.65"
      />
      <path d="M40 42v14M77 42v14" strokeWidth="1" opacity="0.45" />
    </>
  ),

  // === OPTICS ERA ===
  glass: (
    <>
      <ellipse cx="60" cy="85" rx="28" ry="5.5" fill="currentColor" opacity="0.14" />
      {/* Faint drafting construction circles behind the blown flask */}
      <circle cx="60" cy="60" r="27" strokeDasharray="2 3" strokeWidth="0.7" opacity="0.28" />
      <path d="M60 11v76M28 60h64" strokeWidth="0.6" opacity="0.18" />
      {/* Hand-blown round-bottom glass vessel */}
      <path
        d="M50 16h20l-2 4v18c12 5 18 15 18 26 0 13-11 21-26 21S34 77 34 64c0-11 6-21 18-26V20l-2-4Z"
        fill="currentColor"
        opacity="0.09"
      />
      <path d="M50 16h20l-2 4v18c12 5 18 15 18 26 0 13-11 21-26 21S34 77 34 64c0-11 6-21 18-26V20l-2-4Z" />
      {/* Flared glass lip */}
      <ellipse cx="60" cy="16" rx="10.5" ry="2.6" fill="var(--paper-page)" />
      <ellipse cx="60" cy="16" rx="10.5" ry="2.6" />
      {/* Curved specular glass highlights & subtle cross-hatching */}
      <path
        d="M54 24v15M41 55c-2 8 1 16 7 21M45 48c-2 4-3 8-3 12"
        strokeWidth="1.3"
        opacity="0.65"
      />
      <path
        d="M78 52c3 9 0 19-8 25M73 48c4 8 2 18-5 25M49 78c7 3 15 3 22 0M71 67l9-4M68 73l9-4"
        strokeWidth="0.95"
        opacity="0.45"
      />
    </>
  ),

  lens: (
    <>
      <ellipse cx="60" cy="83" rx="30" ry="5.5" fill="currentColor" opacity="0.12" />
      {/* Polished biconvex glass lens in brass rim */}
      <ellipse cx="55" cy="48" rx="22" ry="26" fill="currentColor" opacity="0.1" />
      <ellipse cx="61" cy="48" rx="22" ry="26" fill="var(--paper-page)" />
      <ellipse cx="61" cy="48" rx="22" ry="26" fill="currentColor" opacity="0.09" />
      <ellipse cx="61" cy="48" rx="22" ry="26" />
      <path d="M55 22h6M55 74h6M39 48c0-14 7-25 16-26M39 48c0 14 7 25 16 26" />
      {/* Optical highlights & refracted light rays */}
      <path d="M50 36c3-5 8-8 14-8M48 44c1-3 2-5 4-7" strokeWidth="1.4" opacity="0.7" />
      <path
        d="M17 37h21M17 48h20M17 59h21M84 40l19 8M84 48h19M84 56l19-8"
        strokeDasharray="3 2.5"
        strokeWidth="1"
        opacity="0.55"
      />
    </>
  ),

  microscope: (
    <>
      <ellipse cx="60" cy="84" rx="30" ry="5" fill="currentColor" opacity="0.13" />
      {/* Horseshoe base & curved brass arm */}
      <path d="M35 78h50l-4 5H39l-4-5Z" fill="currentColor" opacity="0.24" />
      <path d="M35 78h50l-4 5H39l-4-5Z" />
      <path d="M68 78V54c0-11-5-19-13-24" strokeWidth="4" opacity="0.22" />
      <path d="M68 78V54c0-11-5-19-13-24" />
      {/* Optical tube, eyepiece & objective */}
      <path d="M47 16l10 3-9 32-10-3 9-32Z" fill="var(--paper-page)" />
      <path d="M47 16l10 3-9 32-10-3 9-32Z" fill="currentColor" opacity="0.15" />
      <path d="M47 16l10 3-9 32-10-3 9-32Z" />
      <path d="M46 13l12 3.5M40 50l7 2-2 6-7-2 2-6Z" />
      {/* Specimen stage, mirror & focus wheel */}
      <path d="M35 61h30" strokeWidth="2.4" />
      <circle cx="64" cy="40" r="4.5" fill="var(--paper-page)" />
      <circle cx="64" cy="40" r="4.5" />
      <ellipse cx="47" cy="71" rx="7" ry="3" />
    </>
  ),

  telescope: (
    <>
      <ellipse cx="60" cy="84" rx="36" ry="5" fill="currentColor" opacity="0.12" />
      {/* Wooden tripod legs */}
      <path d="M58 51 34 83M58 51 84 83M58 51v32" strokeWidth="2.1" />
      <circle cx="58" cy="51" r="4" fill="var(--paper-page)" />
      <circle cx="58" cy="51" r="4" />
      {/* Tapered brass refractor tube */}
      <path d="M22 50 86 24l6 15-64 20-6-9Z" fill="var(--paper-page)" />
      <path d="M22 50 86 24l6 15-64 20-6-9Z" fill="currentColor" opacity="0.16" />
      <path d="M22 50 86 24l6 15-64 20-6-9Z" />
      <path d="M44 41l4 11M68 31l5 13M22 50l-6 2 3 6 6-2" />
      {/* Objective lens cap & star glint */}
      <ellipse cx="89" cy="31.5" rx="3" ry="8" transform="rotate(-22 89 31.5)" />
      <path d="M98 18v6M95 21h6" strokeWidth="1.2" opacity="0.65" />
    </>
  ),

  // === ELECTRICITY ERA ===
  battery: (
    <>
      <ellipse cx="60" cy="83" rx="34" ry="5.5" fill="currentColor" opacity="0.12" />
      {/* Acid-jar Voltaic cell with copper/zinc plates */}
      <rect x="33" y="31" width="54" height="50" rx="4" fill="currentColor" opacity="0.12" />
      <rect x="33" y="31" width="54" height="50" rx="4" />
      <path d="M33 49c14 3 40 3 54 0" strokeWidth="1.1" />
      {/* Metal electrode plates dipping into electrolyte */}
      <rect x="43" y="18" width="9" height="52" fill="currentColor" opacity="0.24" />
      <rect x="43" y="18" width="9" height="52" />
      <rect x="68" y="18" width="9" height="52" fill="var(--paper-page)" />
      <rect x="68" y="18" width="9" height="52" />
      {/* Binding posts & terminal polarity */}
      <path d="M47.5 18v-5M72.5 18v-5M41 40h6M44 37v6M70 40h6" strokeWidth="1.6" />
      <path d="M47.5 13c8-5 17-5 25 0" strokeDasharray="3 2.5" strokeWidth="1.1" opacity="0.65" />
    </>
  ),

  generator: (
    <>
      <ellipse cx="60" cy="84" rx="40" ry="5.5" fill="currentColor" opacity="0.13" />
      {/* Timber workshop base */}
      <rect x="20" y="72" width="80" height="9" rx="1.5" fill="currentColor" opacity="0.22" />
      <rect x="20" y="72" width="80" height="9" rx="1.5" />
      {/* Magnet horseshoe & copper-wound dynamo stator */}
      <circle cx="52" cy="46" r="21" fill="currentColor" opacity="0.14" />
      <circle cx="52" cy="46" r="21" />
      <circle cx="52" cy="46" r="13" fill="var(--paper-page)" />
      <circle cx="52" cy="46" r="13" />
      <circle cx="52" cy="46" r="5" fill="currentColor" opacity="0.28" />
      <circle cx="52" cy="46" r="5" />
      {/* Copper coil winding ticks around stator */}
      <path
        d="M52 25v8M52 59v8M31 46h8M65 46h8M37 31l6 6M61 55l6 6M67 31l-6 6M43 55l-6 6"
        strokeWidth="1.5"
      />
      {/* Support stanchions */}
      <path d="M38 63l-4 9M66 63l4 9" strokeWidth="2.2" />
      {/* Drive shaft & hand crank */}
      <path d="M73 46h16V29h11" strokeWidth="2.2" />
      <rect x="94" y="25" width="9" height="7" rx="2" fill="var(--paper-page)" />
      <rect x="94" y="25" width="9" height="7" rx="2" />
      {/* Output lead spark */}
      <path d="M26 32l-4 7h6l-4 7" strokeWidth="1.4" opacity="0.75" />
    </>
  ),

  light_bulb: (
    <>
      <ellipse cx="60" cy="85" rx="22" ry="4.5" fill="currentColor" opacity="0.12" />
      {/* Soft radiating light rays */}
      <path
        d="M60 8v6M33 17l5 4M87 17l-5 4M23 41h7M90 41h7M32 63l5-4M88 63l-5-4"
        strokeWidth="1.2"
        opacity="0.5"
      />
      {/* Blown glass bulb envelope */}
      <path
        d="M46 61c-8-5-13-13-13-22a27 27 0 1 1 54 0c0 9-5 17-13 22v6H46v-6Z"
        fill="currentColor"
        opacity="0.1"
      />
      <path d="M46 61c-8-5-13-13-13-22a27 27 0 1 1 54 0c0 9-5 17-13 22v6H46v-6Z" />
      {/* Carbon hairpin filament inside */}
      <path d="M53 67V47c0-9 14-9 14 0v20" strokeWidth="1.4" />
      <path d="M42 33c2-7 8-12 15-13" strokeWidth="1.2" opacity="0.6" />
      {/* Threaded brass screw base */}
      <rect x="47" y="67" width="26" height="12" rx="2" fill="currentColor" opacity="0.24" />
      <rect x="47" y="67" width="26" height="12" rx="2" />
      <path d="M47 71h26M47 75h26M54 79l2 4h8l2-4" />
    </>
  ),

  // === MEDICINE ERA ===
  sulfa_drug: (
    <>
      <ellipse cx="60" cy="83" rx="34" ry="5.5" fill="currentColor" opacity="0.12" />
      {/* Apothecary mortar, pestle & medicine vial */}
      <path d="M25 53h46c0 15-9 26-23 26S25 68 25 53Z" fill="currentColor" opacity="0.16" />
      <path d="M25 53h46c0 15-9 26-23 26S25 68 25 53Z" />
      <path d="M36 79h24" strokeWidth="2.5" />
      <path d="M52 53 68 26l6 4-15 23" fill="var(--paper-page)" />
      <path d="M52 53 68 26l6 4-15 23" />
      {/* Corked apothecary bottle with cross label */}
      <rect x="75" y="40" width="21" height="39" rx="3" fill="var(--paper-page)" />
      <rect x="75" y="40" width="21" height="39" rx="3" fill="currentColor" opacity="0.12" />
      <rect x="75" y="40" width="21" height="39" rx="3" />
      <rect x="80" y="31" width="11" height="9" />
      <rect x="82" y="25" width="7" height="6" fill="currentColor" opacity="0.25" />
      <path d="M85.5 54v10M80.5 59h10" strokeWidth="1.8" />
    </>
  ),

  // === COMMUNICATION ERA ===
  vacuum_tube: (
    <>
      <ellipse cx="60" cy="85" rx="24" ry="5" fill="currentColor" opacity="0.12" />
      {/* Cylindrical glass triode envelope */}
      <path d="M40 65V34a20 20 0 1 1 40 0v31H40Z" fill="currentColor" opacity="0.09" />
      <path d="M40 65V34a20 20 0 1 1 40 0v31H40Z" />
      {/* Internal anode plate, control grid & glowing filament */}
      <rect x="49" y="32" width="22" height="24" rx="1" fill="currentColor" opacity="0.16" />
      <rect x="49" y="32" width="22" height="24" rx="1" />
      <path d="M52 38h16M52 44h16M52 50h16" strokeDasharray="2 2" strokeWidth="1.2" />
      <path d="M57 56V37l3-4 3 4v19" strokeWidth="1.3" />
      {/* Bakelite base & 4 brass pins */}
      <rect x="38" y="65" width="44" height="10" rx="1.5" fill="currentColor" opacity="0.28" />
      <rect x="38" y="65" width="44" height="10" rx="1.5" />
      <path d="M46 75v9M55 75v9M65 75v9M74 75v9" strokeWidth="2" />
    </>
  ),

  radio: (
    <>
      <ellipse cx="60" cy="84" rx="40" ry="5.5" fill="currentColor" opacity="0.14" />
      {/* Telescoping antenna + radiating signal arcs */}
      <path d="M34 36 86 12" strokeWidth="2" />
      <circle cx="86" cy="12" r="2.2" fill="currentColor" />
      <path d="M91 17c4 4 5 10 2 15M96 13c6 6 8 15 4 22" strokeWidth="1.2" opacity="0.65" />
      {/* Wooden field transceiver cabinet */}
      <rect x="21" y="36" width="78" height="45" rx="3.5" fill="currentColor" opacity="0.15" />
      <rect x="21" y="36" width="78" height="45" rx="3.5" />
      <rect x="26" y="41" width="68" height="35" rx="1.5" fill="var(--paper-page)" />
      <rect x="26" y="41" width="68" height="35" rx="1.5" />
      {/* Slotted acoustic speaker grille */}
      <path d="M32 48h28M32 54h28M32 60h28M32 66h28M32 71h28" strokeWidth="1.6" />
      {/* Frequency scale window & twin tuning knobs */}
      <rect x="66" y="46" width="22" height="10" rx="1" fill="currentColor" opacity="0.14" />
      <rect x="66" y="46" width="22" height="10" rx="1" />
      <path d="M77 46v10M70 51h14" strokeWidth="1" />
      <circle cx="71" cy="67" r="5" fill="currentColor" opacity="0.22" />
      <circle cx="71" cy="67" r="5" />
      <circle cx="84" cy="67" r="4" fill="currentColor" opacity="0.22" />
      <circle cx="84" cy="67" r="4" />
    </>
  ),

  telephone: (
    <>
      <ellipse cx="60" cy="83" rx="34" ry="5.5" fill="currentColor" opacity="0.12" />
      {/* Early desktop candlestick/cradle telephone */}
      <path d="M35 79 44 50h32l9 29H35Z" fill="currentColor" opacity="0.18" />
      <path d="M35 79 44 50h32l9 29H35Z" />
      <circle cx="60" cy="66" r="9" fill="var(--paper-page)" />
      <circle cx="60" cy="66" r="9" />
      <circle cx="60" cy="66" r="3" />
      {/* Handset resting on twin brass cradles */}
      <path d="M49 50v-9M71 50v-9" strokeWidth="2" />
      <path d="M24 38c8-11 64-11 72 0l3 9-13 4-4-8H38l-4 8-13-4 3-9Z" fill="var(--paper-page)" />
      <path
        d="M24 38c8-11 64-11 72 0l3 9-13 4-4-8H38l-4 8-13-4 3-9Z"
        fill="currentColor"
        opacity="0.18"
      />
      <path d="M24 38c8-11 64-11 72 0l3 9-13 4-4-8H38l-4 8-13-4 3-9Z" />
    </>
  ),

  // === INDUSTRY ERA ===
  steel: (
    <>
      <ellipse cx="60" cy="82" rx="38" ry="6" fill="currentColor" opacity="0.13" />
      {/* Perspective structural steel I-beam */}
      <path d="M24 33h38v9H49v24h13v9H24v-9h13V42H24v-9Z" fill="currentColor" opacity="0.22" />
      <path d="M24 33h38v9H49v24h13v9H24v-9h13V42H24v-9Z" />
      <path
        d="M24 33 54 19h38l-30 14H24ZM62 33 92 19v9L62 42v-9ZM49 42 79 28v24L49 66V42ZM62 66 92 52v9L62 75v-9Z"
        fill="currentColor"
        opacity="0.13"
      />
      <path d="M24 33 54 19h38v9L79 34v18l13-0v9L62 75M62 33l30-14M62 42l17-8M49 66l30-14M62 66l30-14" />
    </>
  ),

  steam_engine: (
    <>
      <ellipse cx="60" cy="84" rx="40" ry="5.5" fill="currentColor" opacity="0.14" />
      {/* Steam plumes */}
      <path d="M36 28c-4-5 1-11 7-10 3-4 11-4 14 1 5-1 9 4 6 9" strokeWidth="1.2" opacity="0.6" />
      {/* Horizontal riveted boiler + cab + smokestack */}
      <rect x="26" y="42" width="46" height="24" rx="4" fill="currentColor" opacity="0.18" />
      <rect x="26" y="42" width="46" height="24" rx="4" />
      <rect x="72" y="34" width="22" height="32" rx="1.5" fill="currentColor" opacity="0.13" />
      <rect x="72" y="34" width="22" height="32" rx="1.5" />
      <rect x="77" y="40" width="11" height="10" fill="var(--paper-page)" />
      <rect x="77" y="40" width="11" height="10" />
      <path d="M34 42V29h10v13M52 42v-6h8v6" />
      {/* Driving wheels & coupling rod */}
      <circle cx="38" cy="72" r="9" fill="var(--paper-page)" />
      <circle cx="38" cy="72" r="9" />
      <circle cx="62" cy="72" r="9" fill="var(--paper-page)" />
      <circle cx="62" cy="72" r="9" />
      <circle cx="84" cy="74" r="7" fill="var(--paper-page)" />
      <circle cx="84" cy="74" r="7" />
      <path d="M38 72h24" strokeWidth="2.4" />
    </>
  ),

  engine: (
    <>
      <ellipse cx="60" cy="84" rx="34" ry="5" fill="currentColor" opacity="0.13" />
      {/* Cutaway piston cylinder & crankshaft */}
      <rect x="37" y="20" width="46" height="44" rx="2" fill="currentColor" opacity="0.12" />
      <rect x="37" y="20" width="46" height="44" rx="2" />
      {/* Cooling fins */}
      <path d="M31 28h6M31 36h6M31 44h6M83 28h6M83 36h6M83 44h6" strokeWidth="2" />
      {/* Piston head & rings */}
      <rect x="44" y="28" width="32" height="15" rx="1" fill="currentColor" opacity="0.28" />
      <rect x="44" y="28" width="32" height="15" rx="1" />
      <path d="M44 33h32M44 38h32" strokeWidth="1" />
      {/* Connecting rod & crank flywheel */}
      <path d="M60 43v25" strokeWidth="3" />
      <circle cx="60" cy="70" r="11" fill="var(--paper-page)" />
      <circle cx="60" cy="70" r="11" />
      <circle cx="60" cy="70" r="4" fill="currentColor" opacity="0.3" />
      {/* Spark plug at crown */}
      <path d="M56 13h8v7h-8zM60 20v5" />
    </>
  ),

  car: (
    <>
      <ellipse cx="60" cy="82" rx="42" ry="5.5" fill="currentColor" opacity="0.14" />
      {/* Hand-built expedition roadster */}
      <path d="M21 66v-13l14-4 10-17h29l12 17 13 3v14H21Z" fill="currentColor" opacity="0.16" />
      <path d="M21 66v-13l14-4 10-17h29l12 17 13 3v14H21Z" />
      {/* Cabin frame & windscreen */}
      <path d="M46 37h24l9 13H39l7-13Z" fill="var(--paper-page)" />
      <path d="M46 37h24l9 13H39l7-13Z" />
      <path d="M59 37v13M24 57h72" strokeWidth="1.2" />
      {/* Spoked wheels */}
      <circle cx="38" cy="69" r="11" fill="var(--paper-page)" />
      <circle cx="38" cy="69" r="11" />
      <circle cx="38" cy="69" r="4.5" fill="currentColor" opacity="0.25" />
      <circle cx="82" cy="69" r="11" fill="var(--paper-page)" />
      <circle cx="82" cy="69" r="11" />
      <circle cx="82" cy="69" r="4.5" fill="currentColor" opacity="0.25" />
      <path d="M38 58v22M27 69h22M82 58v22M71 69h22" strokeWidth="1" opacity="0.55" />
    </>
  ),

  // === ENDGAME ===
  nitric_acid: (
    <>
      <ellipse cx="60" cy="84" rx="28" ry="5" fill="currentColor" opacity="0.12" />
      {/* Stoppered glass reagent bottle with rising oxidizing vapour */}
      <path
        d="M52 21h16v12l14 14v31c0 3-2 4-5 4H43c-3 0-5-1-5-4V47l14-14V21Z"
        fill="currentColor"
        opacity="0.13"
      />
      <path d="M52 21h16v12l14 14v31c0 3-2 4-5 4H43c-3 0-5-1-5-4V47l14-14V21Z" />
      <path d="M54 14h12l-2 7H56l-2-7Z" fill="currentColor" opacity="0.25" />
      <path d="M54 14h12l-2 7H56l-2-7Z" />
      <path d="M38 59c14 3 30 3 44 0" />
      <rect x="46" y="49" width="28" height="17" fill="var(--paper-page)" />
      <rect x="46" y="49" width="28" height="17" />
      <path d="M52 55h16M55 60h10" strokeWidth="1.2" />
    </>
  ),

  revival_fluid: (
    <>
      <ellipse cx="60" cy="84" rx="28" ry="5.5" fill="currentColor" opacity="0.13" />
      {/* Luminous alchemical gourd-flask with radiating sparkle marks */}
      <path
        d="M52 17h16l-2 6v12c11 4 17 13 17 24 0 13-10 22-23 22S37 72 37 59c0-11 6-20 17-24V23l-2-6Z"
        fill="currentColor"
        opacity="0.13"
      />
      <path d="M52 17h16l-2 6v12c11 4 17 13 17 24 0 13-10 22-23 22S37 72 37 59c0-11 6-20 17-24V23l-2-6Z" />
      <path d="M39 60c13 4 29 4 42 0" />
      {/* Inner glow droplet & star glints */}
      <path d="M60 44v14M53 51h14" strokeWidth="1.6" />
      <path
        d="M89 24v10M84 29h10M29 31v8M25 35h8M88 64v6M85 67h6"
        strokeWidth="1.3"
        opacity="0.7"
      />
    </>
  ),

  // === DOMAIN & EXPANDED DISCOVERY ENGRAVINGS ===
  mineral_crystal: (
    <>
      <ellipse cx="60" cy="82" rx="35" ry="6" fill="currentColor" opacity="0.12" />
      <path d="M31 68 44 28l19-10 18 14 9 36-21 11-38-11Z" fill="currentColor" opacity="0.14" />
      <path d="M31 68 44 28l19-10 18 14 9 36-21 11-38-11Z" />
      <path d="M44 28l15 16 22-12M59 44l10 35M31 68l28-24" strokeWidth="1.2" />
      <path d="M46 53l12-4M67 52l14-4M40 66l15-5" strokeWidth="1" opacity="0.45" />
    </>
  ),

  garment_loom: (
    <>
      <ellipse cx="60" cy="83" rx="34" ry="5.5" fill="currentColor" opacity="0.12" />
      <rect x="27" y="20" width="66" height="58" rx="2" fill="currentColor" opacity="0.08" />
      <path d="M27 20v58M93 20v58M22 28h76M22 70h76" strokeWidth="2.2" />
      <path
        d="M37 28v42M47 28v42M57 28v42M67 28v42M77 28v42M85 28v42"
        strokeWidth="1.1"
        opacity="0.65"
      />
      <rect x="33" y="42" width="54" height="18" fill="currentColor" opacity="0.2" />
      <path d="M20 51h80" strokeWidth="1.8" />
    </>
  ),

  wheat_harvest: (
    <>
      <ellipse cx="60" cy="83" rx="30" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M60 80V22M46 79c2-18 6-34 14-48M74 79c-2-18-6-34-14-48" strokeWidth="1.4" />
      <path
        d="M60 22c-6 3-8 8-4 12 4-4 6-8 4-12ZM60 22c6 3 8 8 4 12-4-4-6-8-4-12ZM60 34c-7 3-9 8-4 12 5-4 6-8 4-12ZM60 34c7 3 9 8 4 12-5-4-6-8-4-12ZM60 46c-7 3-9 8-4 12 5-4 6-8 4-12ZM60 46c7 3 9 8 4 12-5-4-6-8-4-12Z"
        fill="currentColor"
        opacity="0.18"
      />
      <path d="M47 64h26M45 68h30" strokeWidth="1.5" />
    </>
  ),

  ramen_bowl: (
    <>
      <ellipse cx="60" cy="83" rx="32" ry="5.5" fill="currentColor" opacity="0.12" />
      <path d="M24 44h72c-2 21-15 35-36 35S26 65 24 44Z" fill="currentColor" opacity="0.15" />
      <path d="M24 44h72c-2 21-15 35-36 35S26 65 24 44Z" />
      <ellipse cx="60" cy="44" rx="36" ry="7" fill="var(--paper-page)" />
      <ellipse cx="60" cy="44" rx="36" ry="7" />
      <path d="M52 44 90 19M59 45 94 26" strokeWidth="1.7" />
      <path
        d="M39 34c-2-6 4-7 2-14M51 31c-2-6 4-7 2-14M63 32c-2-5 3-7 2-13"
        strokeWidth="1.2"
        opacity="0.6"
      />
      <path d="M44 79h32" strokeWidth="2.4" />
    </>
  ),

  ferment_jug: (
    <>
      <ellipse cx="60" cy="83" rx="28" ry="5.5" fill="currentColor" opacity="0.12" />
      <path
        d="M49 17h22v7l-3 5c12 5 18 16 18 29 0 13-10 22-26 22S34 71 34 58c0-13 6-24 18-29l-3-5v-7Z"
        fill="currentColor"
        opacity="0.15"
      />
      <path d="M49 17h22v7l-3 5c12 5 18 16 18 29 0 13-10 22-26 22S34 71 34 58c0-13 6-24 18-29l-3-5v-7Z" />
      <path d="M72 30c12 0 15 16 7 24" strokeWidth="2" />
      <path d="M38 56c14 4 30 4 44 0" strokeWidth="1.1" opacity="0.6" />
    </>
  ),

  chemical_reagent: (
    <>
      <ellipse cx="60" cy="83" rx="36" ry="5.5" fill="currentColor" opacity="0.12" />
      <path d="M27 33h32v44c0 3-2 4-5 4H32c-3 0-5-1-5-4V33Z" fill="currentColor" opacity="0.12" />
      <path d="M24 33h35v44c0 3-2 4-5 4H32c-3 0-5-1-5-4V33" />
      <path d="M27 56h32M31 44h7M31 50h5M31 62h7" strokeWidth="1.1" />
      <path d="M73 20h14v51a7 7 0 0 1-14 0V20Z" fill="var(--paper-page)" />
      <path d="M73 50h14v21a7 7 0 0 1-14 0V50Z" fill="currentColor" opacity="0.22" />
      <path d="M70 20h20M73 20v51a7 7 0 0 0 14 0V20" />
      <circle cx="80" cy="40" r="2" />
      <circle cx="78" cy="31" r="1.4" />
    </>
  ),

  gunpowder_keg: (
    <>
      <ellipse cx="60" cy="83" rx="30" ry="5.5" fill="currentColor" opacity="0.13" />
      <path d="M37 26h46c7 15 7 37 0 52H37c-7-15-7-37 0-52Z" fill="currentColor" opacity="0.18" />
      <path d="M37 26h46c7 15 7 37 0 52H37c-7-15-7-37 0-52Z" />
      <path d="M34 38h52M34 66h52M50 26c-4 17-4 35 0 52M70 26c4 17 4 35 0 52" strokeWidth="1.2" />
      <path d="M60 26c2-10 11-14 19-11" strokeWidth="1.8" />
      <path d="M84 10v10M79 15h10M81 12l6 6M87 12l-6 6" strokeWidth="1.3" />
    </>
  ),

  crucible_ore: (
    <>
      <ellipse cx="60" cy="83" rx="32" ry="5.5" fill="currentColor" opacity="0.13" />
      <path
        d="M32 35h56l-9 43c-1 3-4 4-8 4H49c-4 0-7-1-8-4l-9-43Z"
        fill="currentColor"
        opacity="0.2"
      />
      <path d="M32 35h56l-9 43c-1 3-4 4-8 4H49c-4 0-7-1-8-4l-9-43Z" />
      <ellipse cx="60" cy="35" rx="28" ry="6.5" fill="var(--paper-page)" />
      <ellipse cx="60" cy="35" rx="28" ry="6.5" />
      <path d="M40 35c7-8 14-12 20-12s13 4 20 12" fill="currentColor" opacity="0.26" />
      <path d="M46 53h28M49 65h22" strokeWidth="1.1" opacity="0.55" />
    </>
  ),

  gear_wheel: (
    <>
      <ellipse cx="60" cy="84" rx="34" ry="5" fill="currentColor" opacity="0.12" />
      <circle cx="48" cy="52" r="22" fill="currentColor" opacity="0.13" />
      <circle cx="48" cy="52" r="22" strokeDasharray="7 5" strokeWidth="5" />
      <circle cx="48" cy="52" r="18" />
      <circle cx="48" cy="52" r="6" fill="var(--paper-page)" />
      <circle cx="48" cy="52" r="6" />
      <path d="M48 34v12M48 58v12M30 52h12M54 52h12" strokeWidth="1.4" />
      <circle cx="81" cy="36" r="13" fill="var(--paper-page)" />
      <circle cx="81" cy="36" r="13" strokeDasharray="5 4" strokeWidth="4" />
      <circle cx="81" cy="36" r="10" />
      <circle cx="81" cy="36" r="3.5" fill="currentColor" opacity="0.3" />
    </>
  ),

  water_wheel: (
    <>
      <ellipse cx="60" cy="83" rx="38" ry="5.5" fill="currentColor" opacity="0.12" />
      <circle cx="60" cy="48" r="28" fill="currentColor" opacity="0.09" />
      <circle cx="60" cy="48" r="28" />
      <circle cx="60" cy="48" r="19" />
      <circle cx="60" cy="48" r="5" fill="currentColor" opacity="0.3" />
      <path d="M60 15v66M27 48h66M37 25l46 46M83 25 37 71" strokeWidth="1.6" />
      <path d="M20 79c10-4 20 4 30 0s20 4 30 0 20 4 24 1" strokeWidth="1.4" />
    </>
  ),

  mirror_glasses: (
    <>
      <ellipse cx="60" cy="83" rx="36" ry="5" fill="currentColor" opacity="0.11" />
      <circle cx="38" cy="55" r="15" fill="currentColor" opacity="0.1" />
      <circle cx="38" cy="55" r="15" />
      <circle cx="82" cy="55" r="15" fill="currentColor" opacity="0.1" />
      <circle cx="82" cy="55" r="15" />
      <path d="M53 54c4-5 10-5 14 0" strokeWidth="1.8" />
      <path d="M23 52 34 31c2-4 7-4 10-2M97 52 86 31c-2-4-7-4-10-2" strokeWidth="1.6" />
      <path d="M31 48c3-4 7-5 11-4M75 48c3-4 7-5 11-4" strokeWidth="1.2" opacity="0.6" />
    </>
  ),

  lightning_coil: (
    <>
      <ellipse cx="60" cy="83" rx="34" ry="5.5" fill="currentColor" opacity="0.12" />
      <path d="M44 79h32l-4-12H48l-4 12Z" fill="currentColor" opacity="0.22" />
      <path d="M44 79h32l-4-12H48l-4 12Z" />
      <rect x="52" y="34" width="16" height="33" fill="currentColor" opacity="0.14" />
      <rect x="52" y="34" width="16" height="33" />
      <path d="M52 40h16M52 46h16M52 52h16M52 58h16" strokeWidth="1.2" />
      <ellipse cx="60" cy="27" rx="18" ry="6" fill="var(--paper-page)" />
      <ellipse cx="60" cy="27" rx="18" ry="6" />
      <path d="M42 25l-12-7 5-6-11-4M78 25l12-7-5-6 11-4" strokeWidth="1.4" />
    </>
  ),

  apothecary_herb: (
    <>
      <ellipse cx="60" cy="83" rx="32" ry="5" fill="currentColor" opacity="0.11" />
      <path d="M60 79V20" strokeWidth="1.5" />
      <path
        d="M60 66c-17-3-26-14-27-26 14 2 23 11 27 26ZM60 54c17-3 26-14 27-26-14 2-23 11-27 26ZM60 40c-12-4-18-12-17-22 10 3 16 11 17 22Z"
        fill="currentColor"
        opacity="0.15"
      />
      <path d="M60 66c-17-3-26-14-27-26 14 2 23 11 27 26ZM60 54c17-3 26-14 27-26-14 2-23 11-27 26ZM60 40c-12-4-18-12-17-22 10 3 16 11 17 22Z" />
      <circle cx="84" cy="67" r="11" fill="var(--paper-page)" />
      <circle cx="84" cy="67" r="11" />
      <path d="M84 61v12M78 67h12" strokeWidth="2.1" />
    </>
  ),

  signal_tower: (
    <>
      <ellipse cx="60" cy="84" rx="34" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M40 82 58 22h4l18 60" strokeWidth="1.9" />
      <path
        d="M45 66h30M49 50h22M53 36h14M45 66l26-16M75 66 49 50M49 50l18-14M71 50 53 36"
        strokeWidth="1.2"
      />
      <circle cx="60" cy="19" r="3" fill="currentColor" />
      <path
        d="M47 13a18 18 0 0 0 0 18M73 13a18 18 0 0 1 0 18M39 9a27 27 0 0 0 0 26M81 9a27 27 0 0 1 0 26"
        strokeWidth="1.2"
        opacity="0.65"
      />
    </>
  ),

  sailing_ship: (
    <>
      <ellipse cx="60" cy="84" rx="40" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M22 65h76l-10 15H32l-10-15Z" fill="currentColor" opacity="0.2" />
      <path d="M22 65h76l-10 15H32l-10-15Z" />
      <path d="M56 65V16" strokeWidth="2.2" />
      <path d="M56 20c18 6 24 22 20 38H56V20Z" fill="currentColor" opacity="0.14" />
      <path d="M56 20c18 6 24 22 20 38H56V20Z" />
      <path d="M56 26 30 58h26V26Z" fill="currentColor" opacity="0.1" />
      <path d="M56 26 30 58h26V26Z" />
      <path d="M18 82c12-4 24 4 36 0s24 4 36 0 12 2 14 2" strokeWidth="1.3" />
    </>
  ),

  compass_sextant: (
    <>
      <ellipse cx="60" cy="83" rx="34" ry="5" fill="currentColor" opacity="0.12" />
      <circle cx="60" cy="49" r="29" fill="currentColor" opacity="0.1" />
      <circle cx="60" cy="49" r="29" />
      <circle cx="60" cy="49" r="23" strokeDasharray="2 3" strokeWidth="1" />
      <path d="M60 22l5 27-5 27-5-27 5-27Z" fill="var(--paper-page)" />
      <path d="M60 22l5 27-5-4-5 4 5-27Z" fill="currentColor" opacity="0.45" />
      <path d="M60 22l5 27-5 27-5-27 5-27Z" />
      <path d="M35 49h50" strokeWidth="1" opacity="0.55" />
      <circle cx="60" cy="49" r="3" fill="currentColor" />
    </>
  ),

  circuit_computer: (
    <>
      <ellipse cx="60" cy="83" rx="36" ry="5" fill="currentColor" opacity="0.12" />
      <rect x="26" y="22" width="68" height="46" rx="3" fill="currentColor" opacity="0.14" />
      <rect x="26" y="22" width="68" height="46" rx="3" />
      <rect x="33" y="29" width="38" height="28" rx="1.5" fill="var(--paper-page)" />
      <rect x="33" y="29" width="38" height="28" rx="1.5" />
      <path d="M39 38h14M39 44h24M39 50h18" strokeWidth="1.4" />
      <circle cx="81" cy="34" r="3.2" />
      <circle cx="81" cy="45" r="3.2" />
      <circle cx="81" cy="56" r="3.2" fill="currentColor" opacity="0.3" />
      <path d="M22 68h76l5 12H17l5-12Z" fill="currentColor" opacity="0.18" />
      <path d="M22 68h76l5 12H17l5-12Z" />
      <path d="M30 74h60" strokeDasharray="5 3" strokeWidth="1.5" />
    </>
  ),

  hot_air_balloon: (
    <>
      <ellipse cx="60" cy="86" rx="18" ry="4" fill="currentColor" opacity="0.12" />
      <path
        d="M60 12c17 0 28 12 28 28 0 14-10 24-18 30H50c-8-6-18-16-18-30 0-16 11-28 28-28Z"
        fill="currentColor"
        opacity="0.14"
      />
      <path d="M60 12c17 0 28 12 28 28 0 14-10 24-18 30H50c-8-6-18-16-18-30 0-16 11-28 28-28Z" />
      <path
        d="M60 12v58M49 14c-7 15-7 38 4 56M71 14c7 15 7 38-4 56"
        strokeWidth="1.1"
        opacity="0.65"
      />
      <path d="M52 70l2 7M68 70l-2 7" />
      <rect x="52" y="77" width="16" height="8" rx="1" fill="currentColor" opacity="0.25" />
      <rect x="52" y="77" width="16" height="8" rx="1" />
    </>
  ),

  rocket_craft: (
    <>
      <ellipse cx="60" cy="86" rx="26" ry="4.5" fill="currentColor" opacity="0.12" />
      <path
        d="M60 11c9 11 13 24 13 40v18H47V51c0-16 4-29 13-40Z"
        fill="currentColor"
        opacity="0.15"
      />
      <path d="M60 11c9 11 13 24 13 40v18H47V51c0-16 4-29 13-40Z" />
      <path d="M47 54 33 70v6l14-7M73 54l14 16v6l-14-7" fill="currentColor" opacity="0.2" />
      <path d="M47 54 33 70v6l14-7M73 54l14 16v6l-14-7" />
      <circle cx="60" cy="39" r="5" fill="var(--paper-page)" />
      <circle cx="60" cy="39" r="5" />
      <path d="M47 51h26M52 69l-3 6h22l-3-6" />
      <path d="M56 76c1 5 3 8 4 10 1-2 3-5 4-10" strokeWidth="1.4" opacity="0.7" />
    </>
  ),
};

const ERA_FALLBACK: Record<EraId, string> = {
  stone: 'stone_tools',
  agriculture: 'wheat_harvest',
  chemistry: 'chemical_reagent',
  metallurgy: 'crucible_ore',
  optics: 'lens',
  electricity: 'lightning_coil',
  medicine: 'apothecary_herb',
  communication: 'signal_tower',
  industry: 'gear_wheel',
  transport: 'sailing_ship',
  computing: 'circuit_computer',
  aerospace: 'rocket_craft',
  endgame: 'revival_fluid',
};

const KEYWORD_RULES: ReadonlyArray<[RegExp, string]> = [
  [
    /rocket|aircraft|plane|drone|glider|propeller|jet|orbit|space|lunar|moon|satellite|soyuz/,
    'rocket_craft',
  ],
  [/balloon|airship|parachute/, 'hot_air_balloon'],
  [/glasses|goggles|spectacle/, 'mirror_glasses'],
  [/glass|flask|beaker|jar|mirror|prism/, 'glass'],
  [/telescope|observatory|planetarium|star/, 'telescope'],
  [/microscope/, 'microscope'],
  [/lens|optic|camera|photo|laser/, 'lens'],
  [/furnace|kiln|hearth|stove|oven|boiler|heater|heating/, 'furnace'],
  [/bellows|pump|fan|siphon|valve/, 'bellows'],
  [/fire|torch|flame|candle|match|spark/, 'fire'],
  [/charcoal|coal|coke|carbon|graphite|soot/, 'charcoal'],
  [/pottery|clay|ceramic|porcelain|brick|tile/, 'pottery'],
  [/lime|shell|calcium|chalk|plaster|gypsum/, 'lime'],
  [/mortar|cement|concrete|asphalt|wall|bridge|road/, 'mortar'],
  [/rope|cord|hemp|string|thread|net|trap/, 'rope'],
  [/cloth|skirt|garment|leather|silk|wool|cotton|loom|weave|paper|book|print/, 'garment_loom'],
  [/ramen|noodle|soup|bread|flour|bake|candy|sugar|food|salt|pickle|cheese/, 'ramen_bowl'],
  [/wine|beer|alcohol|ferment|vinegar|cola|drink|oil|wax|honey/, 'ferment_jug'],
  [/wheat|millet|grain|seed|farm|plow|crop|compost|herb|plant/, 'wheat_harvest'],
  [/gunpowder|dynamite|nitro|bomb|grenade|cannon|explosive|black_powder/, 'gunpowder_keg'],
  [/sulfur|pyrite/, 'sulfur'],
  [
    /sulfuric|acid|alkali|soda|hydroxide|carbonate|ammonia|chlorine|nitrate|reagent/,
    'chemical_reagent',
  ],
  [/soap|bubble|detergent/, 'soap'],
  [/distill|ether|solvent|resin|rubber|plastic|polymer/, 'distillation'],
  [
    /sand|quartz|flint|obsidian|calcite|stone|rock(?!et)|slate|mineral|corundum|galena|cinnabar|malachite/,
    'mineral_crystal',
  ],
  [/iron|anvil|forge|blacksmith/, 'iron'],
  [/steel|alloy|titanium|aluminum|tungsten|inconel|beam/, 'steel'],
  [/copper|bronze|brass|gold|silver|tin|lead|zinc|ore|smelt|crucible/, 'crucible_ore'],
  [/wire|cable|coil|filament|tube/, 'wire'],
  [/magnet|compass|sextant|gps|radar|sonar/, 'compass_sextant'],
  [/battery|cell|capacitor|accumulator/, 'battery'],
  [/generator|dynamo|alternator|hydro|turbine/, 'generator'],
  [/bulb|lamp|light|led|nixie|lcd|screen/, 'light_bulb'],
  [/lightning|electro|shock|tesla|circuit|relay|switch/, 'lightning_coil'],
  [
    /sulfa|drug|medicine|pill|antibiotic|vaccine|needle|blood|mask|bandage|paste/,
    'apothecary_herb',
  ],
  [/vacuum_tube|triode|diode|transistor/, 'vacuum_tube'],
  [/radio|transceiver|walkie|cell_phone|antenna|speaker|megaphone|microphone|record/, 'radio'],
  [/telephone|telegraph|morse/, 'telephone'],
  [/tower|broadcast|signal|internet/, 'signal_tower'],
  [/steam|locomotive|train|rail|mine_cart/, 'steam_engine'],
  [/engine|motor|piston|diesel/, 'engine'],
  [/car|kart|tank|vehicle|truck|wheel|bicycle/, 'car'],
  [/water_wheel|windmill|mill/, 'water_wheel'],
  [/gear|rack|pinion|lathe|centrifuge|press|crane|drill|pulley/, 'gear_wheel'],
  [/ship|boat|raft|sail|rudder|submarine|vessel|perseus/, 'sailing_ship'],
  [/computer|calculator|adder|parametron|memory|chip|console|voting|chess/, 'circuit_computer'],
];

function resolveEngravingKey(id: string, era?: EraId): string {
  if (ENGRAVINGS[id]) return id;
  for (const [pattern, key] of KEYWORD_RULES) {
    if (pattern.test(id)) return key;
  }
  return era ? ERA_FALLBACK[era] : 'chemical_reagent';
}

export function TechIllustration({ id, era, className = 'h-20 w-24' }: IllustrationProps) {
  const key = resolveEngravingKey(id, era);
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
      {ENGRAVINGS[key]}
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
