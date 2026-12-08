import type { ReactNode } from 'react';

export const ENGRAVINGS: Record<string, ReactNode> = {
  lightning_rod: (
    <>
      <ellipse cx="60" cy="82" rx="36" ry="5.5" fill="currentColor" opacity="0.12" />
      <path d="M34 52h44v28H34Z" fill="currentColor" opacity="0.1" />
      <path d="M34 52h44v28H34Z" />
      <path d="M28 54 56 34l28 20Z" fill="var(--paper-page)" />
      <path d="M28 54 56 34l28 20Z" fill="currentColor" opacity="0.24" />
      <path d="M28 54 56 34l28 20Z" />
      <path d="M40 64h10v16H40ZM60 61h10v8H60Z" strokeWidth="1.3" />
      <path d="M56 34V15" strokeWidth="2.2" />
      <path d="M53.5 17 56 11l2.5 6" />
      <path d="M86 2 72 9h6l-20 4 24-6h-5l13-5Z" fill="currentColor" opacity="0.3" />
      <path d="M86 2 72 9h6l-20 4 24-6h-5l13-5Z" strokeWidth="1.2" />
      <path d="M58 35 88 56v24M83 82h10M85 85h6" strokeWidth="1.3" />
      <path d="M36 50l20-14M44 54h12" strokeWidth="1" opacity="0.45" />
    </>
  ),

  strong_magnet: (
    <>
      <ellipse cx="60" cy="82" rx="38" ry="5.5" fill="currentColor" opacity="0.12" />
      <path
        d="M24 46C32 24 88 24 96 46M24 58c8 22 64 22 72 0"
        strokeWidth="1.1"
        strokeDasharray="3 3"
        opacity="0.55"
      />
      <rect x="22" y="45" width="76" height="14" rx="2" fill="var(--paper-page)" />
      <rect x="22" y="45" width="76" height="14" rx="2" fill="currentColor" opacity="0.14" />
      <path d="M22 47a2 2 0 0 1 2-2h10v14H24a2 2 0 0 1-2-2Z" fill="currentColor" opacity="0.32" />
      <rect x="22" y="45" width="76" height="14" rx="2" />
      <path d="M40 41h42a3 11 0 0 1 0 22H40a3 11 0 0 1 0-22Z" fill="var(--paper-page)" />
      <path d="M40 41h42a3 11 0 0 1 0 22H40a3 11 0 0 1 0-22Z" fill="currentColor" opacity="0.22" />
      <path d="M40 41h42a3 11 0 0 1 0 22H40a3 11 0 0 1 0-22Z" />
      <path
        d="M42 63l4-22M47 63l4-22M52 63l4-22M57 63l4-22M62 63l4-22M67 63l4-22M72 63l4-22M77 63l4-22"
        strokeWidth="1.1"
        opacity="0.7"
      />
      <path d="M40 63c-4 6-8 10-14 12M84 41c3-7 6-11 11-14" strokeWidth="1.3" />
      <path d="M101 10l-5 8h6l-5 8" strokeWidth="1.6" />
    </>
  ),

  bamboo_filament: (
    <>
      <ellipse cx="60" cy="82" rx="36" ry="5.5" fill="currentColor" opacity="0.12" />
      <path d="M26 80V16h10v64Z" fill="currentColor" opacity="0.16" />
      <path d="M26 80V16h10v64Z" />
      <ellipse cx="31" cy="16" rx="5" ry="1.6" fill="var(--paper-page)" />
      <path d="M25 34h12M25 54h12M25 72h12" strokeWidth="1.9" />
      <path d="M36 26c8-6 15-7 21-5-6 4-13 6-21 5Z" fill="currentColor" opacity="0.2" />
      <path d="M36 26c8-6 15-7 21-5-6 4-13 6-21 5ZM30 20v12M30 38v14" />
      <ellipse cx="76" cy="40" rx="17" ry="19" fill="currentColor" opacity="0.1" />
      <path d="M76 14v-4M91 22l3-3M61 22l-3-3M97 40h4M55 40h-4" strokeWidth="1.2" opacity="0.6" />
      <path d="M62 80h28l-4-9H66Z" fill="currentColor" opacity="0.22" />
      <path d="M62 80h28l-4-9H66Z" />
      <path d="M70 71V52M82 71V52" strokeWidth="1.2" />
      <path d="M70 52V38c0-10 12-10 12 0v14" strokeWidth="2.4" />
    </>
  ),

  sound_bomb: (
    <>
      <ellipse cx="54" cy="82" rx="30" ry="5.5" fill="currentColor" opacity="0.12" />
      <path
        d="M48 70c-13-3-22-14-22-28 0-15 11-26 26-26s26 11 26 26c0 14-9 25-22 28Z"
        fill="currentColor"
        opacity="0.14"
      />
      <path d="M48 70c-13-3-22-14-22-28 0-15 11-26 26-26s26 11 26 26c0 14-9 25-22 28Z" />
      <path d="M38 30c6 8 6 20 2 30M58 22c4 10 6 22 4 34" strokeWidth="1" opacity="0.45" />
      <path d="M35 36c2-7 6-11 11-13" strokeWidth="1.3" opacity="0.6" />
      <path d="M48 70l-2 7h12l-2-7M47 73h10M52 77c0 3 3 4 2 6" />
      <path
        d="M90 12l3 8 8-4-4 8 9 3-9 3 4 8-8-4-3 8-3-8-8 4 4-8-9-3 9-3-4-8 8 4Z"
        fill="var(--paper-page)"
      />
      <path
        d="M90 12l3 8 8-4-4 8 9 3-9 3 4 8-8-4-3 8-3-8-8 4 4-8-9-3 9-3-4-8 8 4Z"
        fill="currentColor"
        opacity="0.26"
      />
      <path d="M90 12l3 8 8-4-4 8 9 3-9 3 4 8-8-4-3 8-3-8-8 4 4-8-9-3 9-3-4-8 8 4Z" />
      <path d="M92 48c3 3 4 7 2 11M98 45c5 5 6 12 3 18" strokeWidth="1.2" opacity="0.6" />
    </>
  ),

  flash_grenade: (
    <>
      <ellipse cx="60" cy="82" rx="28" ry="5.5" fill="currentColor" opacity="0.12" />
      <circle cx="60" cy="36" r="24" fill="currentColor" opacity="0.1" />
      <path
        d="M60 4v9M85 11l-6 6M96 36h-9M35 11l6 6M24 36h9M86 58l-5-4M34 58l5-4"
        strokeWidth="1.4"
        opacity="0.7"
      />
      <path d="M46 50V36a14 14 0 0 1 28 0v14Z" fill="var(--paper-page)" />
      <path d="M46 50V36a14 14 0 0 1 28 0v14Z" />
      <path d="M51 30a10 10 0 0 1 6-5" strokeWidth="1.2" opacity="0.6" />
      <path d="M52 45c2-8 8-10 10-4s-6 8-4 2 8-6 9 0-5 6-9 6" strokeWidth="1" opacity="0.7" />
      <path d="M44 50h32v28H44Z" fill="currentColor" opacity="0.24" />
      <path d="M44 50h32v28H44ZM44 56h32M44 72h32" />
      <path d="M70 59v10M66 59v10" strokeWidth="1" opacity="0.45" />
      <path d="M76 53h6v13" strokeWidth="1.4" />
      <circle cx="84" cy="70" r="4" />
    </>
  ),

  hydro_plant: (
    <>
      <ellipse cx="60" cy="82" rx="42" ry="5.5" fill="currentColor" opacity="0.12" />
      <path d="M16 36h22v44H16Z" fill="currentColor" opacity="0.15" />
      <path d="M16 36h22M19 42h7M29 47h6M18 54h9M22 62h7M18 70h8" strokeWidth="1" opacity="0.55" />
      <path d="M38 28h8l16 52H38Z" fill="var(--paper-page)" />
      <path d="M38 28h8l16 52H38Z" fill="currentColor" opacity="0.26" />
      <path d="M38 28h8l16 52H38Z" />
      <path d="M39 42h11M39 56h15M39 69h19" strokeWidth="1" opacity="0.5" />
      <path d="M52 48l14 11M53 53l13 10" strokeWidth="1.3" />
      <path d="M66 54h26v26H66Z" fill="currentColor" opacity="0.12" />
      <path d="M66 54h26v26H66ZM63 55l16-10 16 10Z" />
      <circle cx="79" cy="67" r="6" fill="var(--paper-page)" />
      <path d="M79 61v12M73 67h12" strokeWidth="1" opacity="0.6" />
      <path d="M102 80V30M96 34h12M99 80l3-9 3 9M92 46c4-6 7-10 10-12" strokeWidth="1.3" />
    </>
  ),

  lead_acid_battery: (
    <>
      <ellipse cx="58" cy="82" rx="38" ry="5.5" fill="currentColor" opacity="0.12" />
      <path d="M24 44h56v36H24Z" fill="currentColor" opacity="0.12" />
      <path d="M24 44l12-10h56L80 44Z" fill="currentColor" opacity="0.06" />
      <path d="M80 44l12-10v36L80 80Z" fill="currentColor" opacity="0.3" />
      <path d="M24 44h56v36H24ZM24 44l12-10h56L80 44M80 80l12-10V34" />
      <path
        d="M30 54v22M35 54v22M40 54v22M48 54v22M53 54v22M58 54v22M66 54v22M71 54v22M76 54v22"
        strokeWidth="1"
        opacity="0.5"
      />
      <path d="M44 48v32M62 48v32" strokeWidth="1.2" />
      <path d="M26 51h52" strokeWidth="1" strokeDasharray="2 2" opacity="0.6" />
      <path d="M33 39v-7h6v7M75 39v-7h6v7" fill="currentColor" fillOpacity="0.3" />
      <path d="M45 38h5M47.5 35.5v5M64 38h5" strokeWidth="1.3" />
    </>
  ),

  vacuum_pump: (
    <>
      <ellipse cx="60" cy="82" rx="34" ry="5.5" fill="currentColor" opacity="0.12" />
      <path d="M92 80V12M86 80h12M62 18h30M62 62h30" strokeWidth="1.2" opacity="0.6" />
      <path d="M49 10h22l-8 13h-6Z" fill="currentColor" opacity="0.32" />
      <path d="M49 10h22l-8 13h-6Z" />
      <path d="M58 23v51M62 23v51M58 33H40M58 37H40" />
      <path
        d="M58.5 30a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0ZM58.5 42a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0ZM58.5 52a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0ZM58.5 61a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0ZM58.5 69a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0Z"
        fill="currentColor"
        stroke="none"
      />
      <circle cx="31" cy="35" r="10" fill="currentColor" opacity="0.07" />
      <circle cx="31" cy="35" r="10" />
      <path d="M25 30a7 7 0 0 1 5-4" strokeWidth="1.2" opacity="0.6" />
      <path d="M29 42v-5a2 2 0 0 1 4 0v5M27 45h8v7h-8Z" strokeWidth="1.1" />
      <path d="M46 74h28l-3 7H49Z" fill="currentColor" opacity="0.34" />
      <path d="M46 74h28l-3 7H49Z" />
    </>
  ),

  light_switch: (
    <>
      <ellipse cx="60" cy="82" rx="42" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M18 64l10-10h78L96 64Z" fill="currentColor" opacity="0.1" />
      <path d="M18 64h78v9H18Z" fill="currentColor" opacity="0.26" />
      <path d="M18 64l10-10h78L96 64ZM18 64h78v9H18ZM96 73l10-10v-9" />
      <path d="M32 60V48h9v12M76 60V46M82 60V46M73 60h12" />
      <path d="M35 50l36-27 4 5-36 27Z" fill="var(--paper-page)" />
      <path d="M35 50l36-27 4 5-36 27Z" fill="currentColor" opacity="0.18" />
      <path d="M35 50l36-27 4 5-36 27Z" />
      <path d="M70 22l11-9 5 6-11 9Z" fill="currentColor" opacity="0.4" />
      <path d="M70 22l11-9 5 6-11 9Z" />
      <circle cx="37" cy="52" r="2" fill="var(--paper-page)" />
      <path d="M26 61h.1M90 58h.1" strokeWidth="3" />
      <path d="M79 40l-2-4M84 42l3-3" strokeWidth="1.1" opacity="0.55" />
    </>
  ),

  head_lamp: (
    <>
      <ellipse cx="58" cy="82" rx="36" ry="5.5" fill="currentColor" opacity="0.12" />
      <path d="M92 44l14-8v32l-14-8Z" fill="currentColor" opacity="0.1" />
      <path d="M92 44l14-8M92 60l14 8M94 52h12" strokeWidth="1.1" opacity="0.55" />
      <path d="M28 50a28 11 0 0 1 56 0" strokeWidth="5" opacity="0.15" />
      <path d="M28 47a28 11 0 0 1 56 0" strokeWidth="1.2" opacity="0.6" />
      <path d="M38 42c4-18 32-18 36 0" strokeWidth="4" opacity="0.2" />
      <path d="M38 42c4-18 32-18 36 0" strokeWidth="1.2" />
      <path d="M28 47a28 11 0 0 0 56 0v6a28 11 0 0 1-56 0Z" fill="currentColor" opacity="0.22" />
      <path d="M28 47a28 11 0 0 0 56 0v6a28 11 0 0 1-56 0Z" />
      <rect x="18" y="42" width="11" height="16" rx="2" fill="currentColor" opacity="0.3" />
      <rect x="18" y="42" width="11" height="16" rx="2" />
      <path d="M78 42h12v20H78Z" fill="var(--paper-page)" />
      <path d="M78 42h12v20H78Z" fill="currentColor" opacity="0.2" />
      <path d="M78 42h12v20H78Z" />
      <ellipse cx="91" cy="52" rx="2.5" ry="9" fill="var(--paper-page)" />
    </>
  ),

  electrolyzer: (
    <>
      <ellipse cx="60" cy="82" rx="34" ry="5.5" fill="currentColor" opacity="0.12" />
      <path
        d="M36 44h8v26h13V36h6v34h13V30h8v42a6 6 0 0 1-6 6H42a6 6 0 0 1-6-6Z"
        fill="currentColor"
        opacity="0.2"
      />
      <path d="M36 16v56a6 6 0 0 0 6 6h36a6 6 0 0 0 6-6V16M44 16v54h13V30M63 30v40h13V16" />
      <circle cx="60" cy="22" r="8" fill="currentColor" opacity="0.08" />
      <path d="M56 15a8 8 0 1 0 8 0M33 16h14M73 16h14M40 16v-5M80 16v-5" />
      <path d="M36 44h8M76 30h8" strokeWidth="1" />
      <path d="M40 70v-8M80 70v-8" strokeWidth="2.6" />
      <path
        d="M40 52a1 1 0 1 0 .1 0M39 58a1.2 1.2 0 1 0 .1 0M80 40a1 1 0 1 0 .1 0M81 50a1.2 1.2 0 1 0 .1 0M79 56a1 1 0 1 0 .1 0"
        strokeWidth="1"
      />
      <path d="M36 66h-8V54M84 66h8V54" strokeWidth="1.3" />
      <path d="M26 48h4M90 48h4M92 46v4" strokeWidth="1.3" />
    </>
  ),

  tungsten_filament: (
    <>
      <ellipse cx="60" cy="82" rx="30" ry="5.5" fill="currentColor" opacity="0.12" />
      <ellipse cx="60" cy="38" rx="32" ry="17" fill="currentColor" opacity="0.1" />
      <path d="M60 15v-5M85 21l3-3M35 21l-3-3M96 38h5M24 38h-5" strokeWidth="1.2" opacity="0.55" />
      <path d="M52 80h16l-3-14H55Z" fill="currentColor" opacity="0.2" />
      <path d="M52 80h16l-3-14H55Z" />
      <path d="M56 66 34 40M64 66 86 40M60 66V42" strokeWidth="1.2" />
      <path
        d="M34 40c6-1 8-9 4-9s-4 8 2 9c6-1 8-9 4-9s-4 8 2 9c6-1 8-9 4-9s-4 8 2 9c6-1 8-9 4-9s-4 8 2 9c6-1 8-9 4-9s-4 8 2 9c6-1 8-9 4-9s-4 8 2 9c6-1 8-9 4-9s-4 8 2 9c6-1 8-9 4-9s-4 8 2 9"
        strokeWidth="1.5"
      />
      <path d="M34 40h-2M82 40h4" strokeWidth="1.5" />
    </>
  ),

  gold_wire: (
    <>
      <ellipse cx="60" cy="82" rx="38" ry="5.5" fill="currentColor" opacity="0.12" />
      <path d="M40 18h14v62H40Z" fill="currentColor" opacity="0.26" />
      <path d="M40 18h14v62H40Z" />
      <path d="M50 20v58" strokeWidth="1" opacity="0.4" />
      <path
        d="M43.4 28a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0-7.2 0ZM44 39a3 3 0 1 0 6 0a3 3 0 1 0-6 0ZM44.6 49a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0-4.8 0ZM45.2 58a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0ZM45.8 66a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0-2.4 0Z"
        fill="var(--paper-page)"
        strokeWidth="1.2"
      />
      <path d="M18 49h26" strokeWidth="2.8" />
      <path
        d="M50 49c10 0 16-6 24-6 10 0 13 10 5 12s-10-10 0-14 17 6 15 16c-2 8-12 12-24 14"
        strokeWidth="1.1"
      />
      <path d="M20 78l4-8h12l4 8Z" fill="currentColor" opacity="0.32" />
      <path d="M20 78l4-8h12l4 8Z" />
      <path d="M88 20v8M84 24h8" strokeWidth="1.1" opacity="0.6" />
    </>
  ),

  zinc_manganese_battery: (
    <>
      <ellipse cx="60" cy="82" rx="26" ry="5.5" fill="currentColor" opacity="0.12" />
      <path d="M44 26v50a16 4.5 0 0 0 32 0V26Z" fill="currentColor" opacity="0.14" />
      <path d="M44 26v50a16 4.5 0 0 0 32 0V26" />
      <ellipse cx="60" cy="26" rx="16" ry="4.5" fill="var(--paper-page)" />
      <ellipse cx="60" cy="26" rx="16" ry="4.5" />
      <path d="M55 25v-6h10v6" fill="var(--paper-page)" />
      <ellipse cx="60" cy="19" rx="5" ry="1.6" />
      <path d="M44 40a16 4.5 0 0 0 32 0M44 64a16 4.5 0 0 0 32 0" strokeWidth="1.2" />
      <path d="M50 44v21h20V44" fill="var(--paper-page)" strokeWidth="1.1" />
      <path d="M57 46h6v18h-6Z" fill="currentColor" opacity="0.5" />
      <path
        d="M53 50h.1M53 58h.1M67 48h.1M67 56h.1M54 62h.1M66 62h.1"
        strokeWidth="2.2"
        opacity="0.5"
      />
      <path d="M60 30v6M57 33h6" strokeWidth="1.3" />
      <path d="M72 30v46" strokeWidth="2.4" opacity="0.15" />
    </>
  ),

  hickman_pump: (
    <>
      <ellipse cx="58" cy="82" rx="36" ry="5.5" fill="currentColor" opacity="0.12" />
      <path d="M36 15h48v6H36Z" fill="currentColor" opacity="0.32" />
      <path d="M36 15h48v6H36Z" />
      <path d="M44 21h32v46H44Z" fill="currentColor" opacity="0.08" />
      <path d="M44 21h32v46H44ZM48 21v46M72 21v46" />
      <path d="M76 28h10M76 58h10" strokeWidth="2.2" />
      <path d="M60 64V28M53 35l7-6 7 6M53 47l7-6 7 6" strokeWidth="1.4" />
      <path d="M54 38l-3 6M66 38l3 6M54 50l-3 6M66 50l3 6" strokeWidth="1" opacity="0.6" />
      <path d="M44 67h32l-4 8H48Z" fill="currentColor" opacity="0.34" />
      <path d="M44 67h32l-4 8H48Z" />
      <path d="M48 80l2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2" strokeWidth="1.2" />
      <path d="M44 56H24v14M44 61H29v9" />
    </>
  ),

  stun_gun: (
    <>
      <ellipse cx="60" cy="82" rx="22" ry="5" fill="currentColor" opacity="0.12" />
      <path
        d="M44 40c0-4 2-6 6-6h20c4 0 6 2 6 6v14c0 3-2 4-4 4v20c0 1-1 2-2 2H52c-1 0-2-1-2-2V58c-4 0-6-1-6-4Z"
        fill="currentColor"
        opacity="0.2"
      />
      <path d="M44 40c0-4 2-6 6-6h20c4 0 6 2 6 6v14c0 3-2 4-4 4v20c0 1-1 2-2 2H52c-1 0-2-1-2-2V58c-4 0-6-1-6-4Z" />
      <path d="M52 63h18M52 68h18M52 73h18" strokeWidth="1" opacity="0.5" />
      <path d="M63 41h6v9h-6Z" fill="currentColor" opacity="0.45" />
      <path d="M48 29h24v6H48Z" fill="currentColor" opacity="0.34" />
      <path d="M48 29h24v6H48Z" />
      <path d="M54 29V19M66 29V19" strokeWidth="2.2" />
      <path d="M54 17l3-5 2 6 2-7 2 6 3-5" strokeWidth="1.5" />
      <path d="M48 13l-3-3M72 13l3-3M60 8V4" strokeWidth="1.1" opacity="0.6" />
    </>
  ),

  metal_detector: (
    <>
      <ellipse cx="60" cy="82" rx="38" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M20 79h82" strokeWidth="1" opacity="0.45" />
      <path d="M92 13 46 68" strokeWidth="2.4" />
      <path d="M86 12c3-5 11-4 12 2" strokeWidth="1.6" />
      <path d="M80 23l6 5" strokeWidth="3.6" />
      <path d="M64 34l9-8 7 8-9 8Z" fill="currentColor" opacity="0.32" />
      <path d="M64 34l9-8 7 8-9 8Z" />
      <path d="M44 68l2-4" strokeWidth="1.8" />
      <ellipse cx="42" cy="72" rx="17" ry="4.5" fill="var(--paper-page)" />
      <ellipse cx="42" cy="72" rx="17" ry="4.5" fill="currentColor" opacity="0.16" />
      <ellipse cx="42" cy="72" rx="17" ry="4.5" />
      <ellipse cx="42" cy="72" rx="11" ry="2.4" strokeWidth="1" opacity="0.55" />
      <ellipse cx="82" cy="76" rx="5" ry="1.8" fill="currentColor" opacity="0.4" />
      <path d="M76 69c3-3 9-3 12 0M73 65c5-5 13-5 18 0" strokeWidth="1.1" opacity="0.6" />
    </>
  ),

  motor: (
    <>
      <ellipse cx="60" cy="82" rx="38" ry="5.5" fill="currentColor" opacity="0.12" />
      <path d="M28 74h60v5H28Z" fill="currentColor" opacity="0.28" />
      <path d="M28 74h60v5H28ZM38 68l-2 6M74 68l2 6" />
      <path d="M36 34h40a8 17 0 0 1 0 34H36a8 17 0 0 1 0-34Z" fill="currentColor" opacity="0.14" />
      <path d="M36 34h40a8 17 0 0 1 0 34H36a8 17 0 0 1 0-34Z" />
      <rect x="40" y="39" width="26" height="24" rx="2" fill="var(--paper-page)" />
      <path
        d="M43 41l10 20M48 41l10 20M53 41l10 20M41 47l7 14M58 41l6 12"
        strokeWidth="1.1"
        opacity="0.65"
      />
      <rect x="40" y="39" width="26" height="24" rx="2" strokeWidth="1.2" />
      <ellipse cx="76" cy="51" rx="8" ry="17" fill="var(--paper-page)" />
      <ellipse cx="76" cy="51" rx="8" ry="17" />
      <circle cx="76" cy="51" r="3" fill="currentColor" opacity="0.3" />
      <path d="M79 51h16" strokeWidth="3" />
      <path d="M95 45h5v12h-5Z" fill="currentColor" opacity="0.35" />
      <path d="M90 34a17 17 0 0 1 8 6m0 0-1-4m1 4-4 0" strokeWidth="1.2" opacity="0.7" />
    </>
  ),

  potentiometer: (
    <>
      <ellipse cx="60" cy="82" rx="42" ry="5.5" fill="currentColor" opacity="0.12" />
      <path d="M27 30h66M27 30v16M93 30v16" strokeWidth="1.8" />
      <path d="M22 46h10v32H22ZM88 46h10v32H88Z" fill="currentColor" opacity="0.28" />
      <path d="M22 46h10v32H22ZM88 46h10v32H88Z" />
      <path d="M32 52h56v18H32Z" fill="currentColor" opacity="0.1" />
      <path d="M32 52h56v18H32Z" />
      <path
        d="M35 52v18M38 52v18M41 52v18M44 52v18M47 52v18M50 52v18M53 52v18M56 52v18M59 52v18M62 52v18M65 52v18M68 52v18M71 52v18M74 52v18M77 52v18M80 52v18M83 52v18"
        strokeWidth="1"
        opacity="0.6"
      />
      <path d="M60 36v16" strokeWidth="2.2" />
      <path d="M53 25h14v11H53Z" fill="var(--paper-page)" />
      <path d="M53 25h14v11H53Z" fill="currentColor" opacity="0.38" />
      <path d="M53 25h14v11H53Z" />
      <path
        d="M46 18h-9l3-2.5M37 18l3 2.5M74 18h9l-3-2.5M83 18l-3 2.5"
        strokeWidth="1.1"
        opacity="0.65"
      />
    </>
  ),

  geiger_counter: (
    <>
      <ellipse cx="58" cy="82" rx="40" ry="5.5" fill="currentColor" opacity="0.12" />
      <path d="M28 46v-8h24v8" strokeWidth="2" />
      <path d="M20 46h40v34H20Z" fill="currentColor" opacity="0.16" />
      <path d="M20 46h40v34H20Z" />
      <path d="M25 51h30v14H25Z" fill="var(--paper-page)" />
      <path d="M25 51h30v14H25Z" strokeWidth="1.2" />
      <path d="M30 63a10 10 0 0 1 20 0" strokeWidth="1" opacity="0.55" />
      <path d="M40 63l6-8" strokeWidth="1.3" />
      <circle cx="29" cy="73" r="2.6" />
      <path d="M40 71h14M40 75h14" strokeWidth="1" opacity="0.5" />
      <path d="M60 56c8-2 6-24 16-27" strokeWidth="1.3" />
      <path d="M74 32l6-3 14 30-6 3Z" fill="currentColor" opacity="0.24" />
      <path d="M74 32l6-3 14 30-6 3Z" />
      <path d="M87 62l8-4" strokeWidth="2.6" />
      <path d="M86 80c0-6 4-9 9-8s7 4 6 8Z" fill="currentColor" opacity="0.32" />
      <path d="M86 80c0-6 4-9 9-8s7 4 6 8Z" />
      <path d="M99 64l3-3M102 70l3-1M84 67l-3-1" strokeWidth="1.1" opacity="0.6" />
    </>
  ),

  parametron: (
    <>
      <ellipse cx="60" cy="82" rx="40" ry="5.5" fill="currentColor" opacity="0.12" />
      <path d="M44 18c3-4 5-4 8 0s5 4 8 0 5-4 8 0 5 4 8 0" strokeWidth="1.2" opacity="0.6" />
      <path d="M40 58v11h18M62 69h18V58M58 64v10M62 64v10" strokeWidth="1.3" />
      <path
        d="M24 46a16 12 0 1 0 32 0a16 12 0 1 0-32 0ZM32 46a8 5 0 1 0 16 0a8 5 0 1 0-16 0ZM64 46a16 12 0 1 0 32 0a16 12 0 1 0-32 0ZM72 46a8 5 0 1 0 16 0a8 5 0 1 0-16 0Z"
        fill="currentColor"
        fillRule="evenodd"
        opacity="0.28"
      />
      <path d="M24 46a16 12 0 1 0 32 0a16 12 0 1 0-32 0ZM32 46a8 5 0 1 0 16 0a8 5 0 1 0-16 0ZM64 46a16 12 0 1 0 32 0a16 12 0 1 0-32 0ZM72 46a8 5 0 1 0 16 0a8 5 0 1 0-16 0Z" />
      <path
        d="M48 46h8M45.7 49.5l5.6 5M40 51v7M34.3 49.5l-5.6 5M32 46h-8M34.3 42.5l-5.6-5M40 41v-7M45.7 42.5l5.6-5M88 46h8M85.7 49.5l5.6 5M80 51v7M74.3 49.5l-5.6 5M72 46h-8M74.3 42.5l-5.6-5M80 41v-7M85.7 42.5l5.6-5"
        strokeWidth="1.8"
      />
    </>
  ),

  adder: (
    <>
      <ellipse cx="60" cy="82" rx="40" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M22 26h30M22 38h30M32 26v31h18M40 38v31h10M84 32h14M72 63h26" strokeWidth="1.4" />
      <path
        d="M50 20h18c8 0 13 6 16 12-3 6-8 12-16 12H50c3-7 3-17 0-24Z"
        fill="var(--paper-page)"
      />
      <path
        d="M50 20h18c8 0 13 6 16 12-3 6-8 12-16 12H50c3-7 3-17 0-24Z"
        fill="currentColor"
        opacity="0.14"
      />
      <path d="M50 20h18c8 0 13 6 16 12-3 6-8 12-16 12H50c3-7 3-17 0-24ZM45 20c3 7 3 17 0 24" />
      <path d="M50 52h12a11 11 0 0 1 0 22H50Z" fill="var(--paper-page)" />
      <path d="M50 52h12a11 11 0 0 1 0 22H50Z" fill="currentColor" opacity="0.26" />
      <path d="M50 52h12a11 11 0 0 1 0 22H50Z" />
      <path
        d="M30 26a2 2 0 1 0 4 0a2 2 0 1 0-4 0ZM38 38a2 2 0 1 0 4 0a2 2 0 1 0-4 0Z"
        fill="currentColor"
      />
      <path
        d="M16 26a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0ZM16 38a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0ZM98 32a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0ZM98 63a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0Z"
        fill="var(--paper-page)"
      />
      <path d="M24 56v10M19 61h10" strokeWidth="2" />
    </>
  ),

  chessboard: (
    <>
      <ellipse cx="60" cy="82" rx="42" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M20 70h80v6H20Z" fill="currentColor" opacity="0.26" />
      <path d="M32 46h56l12 24H20ZM20 70h80v6H20Z" />
      <path
        d="M32 46H46L44.5 52H29ZM60 46H74L75.5 52H60ZM44.5 52H60V58H43ZM75.5 52H91L94 58H77ZM26 58H43L41.5 64H23ZM60 58H77L78.5 64H60ZM41.5 64H60V70H40ZM78.5 64H97L100 70H80Z"
        fill="currentColor"
        opacity="0.3"
      />
      <path
        d="M29 52h62M26 58h68M23 64h74M46 46l-6 24M60 46v24M74 46l6 24"
        strokeWidth="1"
        opacity="0.6"
      />
      <path d="M40 58h16l-2-5h-2l-1-14h-6l-1 14h-2Z" fill="var(--paper-page)" />
      <path d="M40 58h16l-2-5h-2l-1-14h-6l-1 14h-2Z" fill="currentColor" opacity="0.18" />
      <path d="M40 58h16l-2-5h-2l-1-14h-6l-1 14h-2ZM43 39h10l1-4H42ZM48 35v-8M45.5 30h5" />
      <path d="M66 64h12l-2-4h-2l-1-7h-2l-1 7h-2Z" fill="var(--paper-page)" />
      <circle cx="72" cy="49.5" r="4" fill="var(--paper-page)" />
      <path d="M66 64h12l-2-4h-2l-1-7h-2l-1 7h-2Z" />
      <circle cx="72" cy="49.5" r="4" />
    </>
  ),

  magnetic_memory: (
    <>
      <ellipse cx="60" cy="84" rx="36" ry="4.5" fill="currentColor" opacity="0.12" />
      <rect x="28" y="16" width="64" height="64" rx="2" fill="currentColor" opacity="0.08" />
      <rect x="28" y="16" width="64" height="64" rx="2" />
      <rect x="31" y="19" width="58" height="58" strokeWidth="1" opacity="0.5" />
      <path
        d="M31 27h58M31 41h58M31 55h58M31 69h58M39 19v58M53 19v58M67 19v58M81 19v58"
        strokeWidth="0.9"
        opacity="0.55"
      />
      <path d="M31 77 89 19" strokeWidth="0.9" opacity="0.4" />
      <path
        d="M36.45 24.45a3.6 2 45 1 0 5.1 5.1a3.6 2 45 1 0-5.1-5.1ZM50.45 29.55a3.6 2-45 1 0 5.1-5.1a3.6 2-45 1 0-5.1 5.1ZM64.45 24.45a3.6 2 45 1 0 5.1 5.1a3.6 2 45 1 0-5.1-5.1ZM78.45 29.55a3.6 2-45 1 0 5.1-5.1a3.6 2-45 1 0-5.1 5.1ZM36.45 43.55a3.6 2-45 1 0 5.1-5.1a3.6 2-45 1 0-5.1 5.1ZM50.45 38.45a3.6 2 45 1 0 5.1 5.1a3.6 2 45 1 0-5.1-5.1ZM64.45 43.55a3.6 2-45 1 0 5.1-5.1a3.6 2-45 1 0-5.1 5.1ZM78.45 38.45a3.6 2 45 1 0 5.1 5.1a3.6 2 45 1 0-5.1-5.1ZM36.45 52.45a3.6 2 45 1 0 5.1 5.1a3.6 2 45 1 0-5.1-5.1ZM50.45 57.55a3.6 2-45 1 0 5.1-5.1a3.6 2-45 1 0-5.1 5.1ZM64.45 52.45a3.6 2 45 1 0 5.1 5.1a3.6 2 45 1 0-5.1-5.1ZM78.45 57.55a3.6 2-45 1 0 5.1-5.1a3.6 2-45 1 0-5.1 5.1ZM36.45 71.55a3.6 2-45 1 0 5.1-5.1a3.6 2-45 1 0-5.1 5.1ZM50.45 66.45a3.6 2 45 1 0 5.1 5.1a3.6 2 45 1 0-5.1-5.1ZM64.45 71.55a3.6 2-45 1 0 5.1-5.1a3.6 2-45 1 0-5.1 5.1ZM78.45 66.45a3.6 2 45 1 0 5.1 5.1a3.6 2 45 1 0-5.1-5.1Z"
        strokeWidth="2.2"
      />
    </>
  ),

  nixie_tubes: (
    <>
      <ellipse cx="60" cy="84" rx="40" ry="4.5" fill="currentColor" opacity="0.12" />
      <path
        d="M24 70V30a9 9 0 0 1 18 0v40ZM51 70V30a9 9 0 0 1 18 0v40ZM78 70V30a9 9 0 0 1 18 0v40Z"
        fill="currentColor"
        opacity="0.1"
      />
      <path d="M24 70V30a9 9 0 0 1 18 0v40M51 70V30a9 9 0 0 1 18 0v40M78 70V30a9 9 0 0 1 18 0v40" />
      <path
        d="M27 36h12M54 36h12M81 36h12M27 60h12M54 60h12M81 60h12"
        strokeWidth="0.9"
        opacity="0.35"
      />
      <path
        d="M30 42l3-3v18M60 38.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 1 1 0-7Zm0 7a4.5 4.5 0 1 1 0 9 4.5 4.5 0 1 1 0-9ZM83 43a4 4 0 1 1 7 3l-7 11h8"
        strokeWidth="2"
      />
      <path d="M20 70h80v8H20Z" fill="currentColor" opacity="0.32" />
      <path d="M20 70h80v8H20Z" />
      <path
        d="M29 23a6 6 0 0 1 4-3M56 23a6 6 0 0 1 4-3M83 23a6 6 0 0 1 4-3"
        strokeWidth="1.1"
        opacity="0.6"
      />
    </>
  ),

  calculator: (
    <>
      <ellipse cx="60" cy="82" rx="42" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M30 22h60v18H30Z" fill="currentColor" opacity="0.14" />
      <path d="M30 40h60l10 26H20Z" fill="currentColor" opacity="0.08" />
      <path d="M20 66h80v10H20Z" fill="currentColor" opacity="0.28" />
      <path d="M30 22h60v18H30ZM30 40h60l10 26H20ZM20 66h80v10H20Z" />
      <path d="M36 26h48v10H36Z" fill="currentColor" opacity="0.4" />
      <path d="M41 28v6M48 28v6M55 28h3v6h-3M66 28h3v3h-3v3h3M76 28v6" strokeWidth="1.1" />
      <path
        d="M34 43.5h8v4.5h-8ZM45 43.5h8v4.5h-8ZM56 43.5h8v4.5h-8ZM67 43.5h8v4.5h-8ZM78 43.5h8v4.5h-8ZM30.5 50.5h9v5h-9ZM43 50.5h9v5h-9ZM55.5 50.5h9v5h-9ZM68 50.5h9v5h-9ZM80.5 50.5h9v5h-9ZM27 58h10v5.5H27ZM41 58h10v5.5H41ZM55 58h10v5.5H55ZM69 58h10v5.5H69Z"
        fill="var(--paper-page)"
        strokeWidth="1.1"
      />
      <path d="M83 58h10v5.5H83Z" fill="currentColor" opacity="0.5" />
    </>
  ),

  solar_panel: (
    <>
      <ellipse cx="66" cy="82" rx="36" ry="5" fill="currentColor" opacity="0.12" />
      <circle cx="22" cy="20" r="6" fill="currentColor" opacity="0.2" />
      <circle cx="22" cy="20" r="6" />
      <path
        d="M22 8v3M22 29v3M10 20h3M31 20h3M13.5 11.5l2 2M28.5 26.5l2 2M30.5 11.5l-2 2"
        strokeWidth="1.2"
        opacity="0.7"
      />
      <path d="M54 70v12M88 62v20M60 50l28 12" strokeWidth="1.6" />
      <path d="M28 46l58-16 10 28-58 16Z" fill="var(--paper-page)" />
      <path d="M28 46l58-16 10 28-58 16Z" fill="currentColor" opacity="0.22" />
      <path d="M28 46l58-16 10 28-58 16Z" />
      <path
        d="M42.5 42l10 28M57 38l10 28M71.5 34l10 28M31.3 55.3l58-16M34.7 64.7l58-16"
        strokeWidth="1.1"
        opacity="0.7"
      />
      <path d="M36 50l10-3M40 60l8-2" strokeWidth="1" opacity="0.45" />
    </>
  ),

  voting_machine: (
    <>
      <ellipse cx="60" cy="82" rx="40" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M32 18h56v58H32Z" fill="currentColor" opacity="0.08" />
      <path d="M32 18l-10 6v54l10-2ZM88 18l10 6v54l-10-2Z" fill="currentColor" opacity="0.26" />
      <path d="M32 18h56v58H32ZM32 18l-10 6v54l10-2M88 18l10 6v54l-10-2M28 18h64" />
      <path d="M42 44h36v18H42Z" fill="var(--paper-page)" />
      <path d="M42 44h36v18H42Z" fill="currentColor" opacity="0.18" />
      <path d="M42 44h36v18H42Z" />
      <circle cx="51" cy="53" r="4" fill="var(--paper-page)" />
      <circle cx="51" cy="53" r="4" />
      <circle cx="60" cy="53" r="4" fill="currentColor" opacity="0.55" />
      <circle cx="60" cy="53" r="4" />
      <circle cx="69" cy="53" r="4" fill="var(--paper-page)" />
      <circle cx="69" cy="53" r="4" />
      <path d="M52 30l5 5 11-11" strokeWidth="2.6" />
      <path d="M60 62v14" strokeWidth="1.2" opacity="0.6" />
    </>
  ),

  internet: (
    <>
      <ellipse cx="60" cy="82" rx="30" ry="4.5" fill="currentColor" opacity="0.12" />
      <circle cx="60" cy="46" r="26" fill="currentColor" opacity="0.1" />
      <circle cx="60" cy="46" r="26" />
      <path
        d="M60 20c-14 8-14 44 0 52M60 20c14 8 14 44 0 52M60 20v52M36 36c16 5 32 5 48 0M36 56c16 5 32 5 48 0M34 46h52"
        strokeWidth="1"
        opacity="0.5"
      />
      <path
        d="M22 22 44 30 72 24 98 32M44 30 52 52 80 60 98 72M22 66 52 52M72 24 80 60"
        strokeWidth="1.3"
      />
      <path
        d="M19.4 22a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0-5.2 0ZM41.4 30a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0-5.2 0ZM69.4 24a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0-5.2 0ZM95.4 32a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0-5.2 0ZM49.4 52a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0-5.2 0ZM77.4 60a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0-5.2 0ZM95.4 72a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0-5.2 0ZM19.4 66a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0-5.2 0Z"
        fill="var(--paper-page)"
      />
    </>
  ),

  e_paper: (
    <>
      <ellipse cx="60" cy="82" rx="40" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M20 58v5l38 18 44-24v-5L58 76Z" fill="currentColor" opacity="0.28" />
      <path d="M20 58 64 36l38 16-44 24Z" fill="currentColor" opacity="0.1" />
      <path d="M20 58 64 36l38 16-44 24ZM20 58v5l38 18 44-24v-5M58 76v5" />
      <path d="M29 57 64 40l29 12-35 18Z" fill="var(--paper-page)" strokeWidth="1.1" />
      <path d="M38 61c6-6 10 2 16-3s9-7 15-6" strokeWidth="1.5" />
      <circle cx="69" cy="52" r="4" fill="currentColor" opacity="0.22" />
      <path d="M86 11l6 4-20 34-3 3v-4Z" fill="var(--paper-page)" />
      <path d="M86 11l6 4-20 34-3 3v-4Z" fill="currentColor" opacity="0.22" />
      <path d="M86 11l6 4-20 34-3 3v-4Z" />
      <path d="M89 13c4-5 9-4 12 0" strokeWidth="1.1" opacity="0.7" />
      <path d="M63 50h-4M66 58l-2 3M75 56l3 2" strokeWidth="1.1" opacity="0.6" />
    </>
  ),

  microwave_oven: (
    <>
      <ellipse cx="62" cy="82" rx="44" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M100 30l6-6v48l-6 6Z" fill="currentColor" opacity="0.3" />
      <path d="M20 30h80v48H20Z" fill="currentColor" opacity="0.12" />
      <path d="M20 30h80v48H20ZM20 30l6-6h80l-6 6M100 78l6-6V24M80 30v48" />
      <path d="M25 35h50v38H25Z" fill="var(--paper-page)" />
      <path d="M29 39h42v30H29Z" fill="currentColor" opacity="0.24" />
      <path d="M25 35h50v38H25ZM29 39h42v30H29Z" strokeWidth="1.2" />
      <ellipse cx="50" cy="63" rx="15" ry="3" fill="var(--paper-page)" />
      <path d="M42 61a8 6 0 0 0 16 0Z" fill="var(--paper-page)" />
      <path d="M42 61a8 6 0 0 0 16 0ZM35 63a15 3 0 0 0 30 0" />
      <path
        d="M36 48c2-2 4 2 6 0s4 2 6 0M52 45c2-2 4 2 6 0s4 2 6 0"
        strokeWidth="1.1"
        opacity="0.65"
      />
      <path d="M84 34h12v5H84Z" fill="currentColor" opacity="0.4" />
      <circle cx="90" cy="48" r="4.5" fill="var(--paper-page)" />
      <path d="M90 48l2-3" strokeWidth="1.2" />
      <path d="M84 58h4v3h-4ZM92 58h4v3h-4ZM84 65h4v3h-4ZM92 65h4v3h-4Z" strokeWidth="1" />
    </>
  ),

  washing_machine: (
    <>
      <ellipse cx="60" cy="83" rx="34" ry="4.5" fill="currentColor" opacity="0.12" />
      <path d="M30 18h60v62H30Z" fill="currentColor" opacity="0.1" />
      <path d="M30 18h60v62H30ZM30 30h60M34 80v3M86 80v3" />
      <path d="M35 21h14v6H35Z" fill="currentColor" opacity="0.3" />
      <path d="M35 21h14v6H35ZM55 24h8" strokeWidth="1.2" />
      <circle cx="80" cy="24" r="3.5" />
      <circle cx="60" cy="55" r="19" fill="var(--paper-page)" />
      <circle cx="60" cy="55" r="19" />
      <circle cx="60" cy="55" r="14" fill="currentColor" opacity="0.14" />
      <path d="M47 59c4-3 8 3 13 0s8-3 13 0a14 14 0 0 1-26 0Z" fill="currentColor" opacity="0.22" />
      <circle cx="60" cy="55" r="14" strokeWidth="1.3" />
      <path d="M51 50c4-6 13-5 15 2" strokeWidth="1.3" opacity="0.7" />
      <path
        d="M55 46a1.5 1.5 0 1 0 .1 0M66 47a1 1 0 1 0 .1 0M58 64a1.2 1.2 0 1 0 .1 0"
        strokeWidth="1"
      />
      <path d="M38 50v10" strokeWidth="2.4" />
      <path
        d="M20 14a3 3 0 1 0 .1 0M16 23a2 2 0 1 0 .1 0M98 12a2.5 2.5 0 1 0 .1 0"
        strokeWidth="1.1"
        opacity="0.6"
      />
    </>
  ),

  mini_fridge: (
    <>
      <ellipse cx="64" cy="82" rx="34" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M34 20h44v60H34Z" fill="currentColor" opacity="0.1" />
      <path d="M38 24h36v52H38Z" fill="currentColor" opacity="0.26" />
      <path d="M34 20h44v60H34ZM38 24h36v52H38ZM38 34h36M38 52h36" />
      <path d="M44 76V64l2-3v-3h3v3l2 3v12Z" fill="var(--paper-page)" />
      <path d="M44 76V64l2-3v-3h3v3l2 3v12ZM56 76v-9h7v9" />
      <path d="M62 52V42l3-3 3 3v10Z" fill="var(--paper-page)" />
      <path d="M62 52V42l3-3 3 3v10ZM44 52v-8h8v8" />
      <path d="M78 20l16 6v50l-16 4Z" fill="var(--paper-page)" />
      <path d="M78 20l16 6v50l-16 4Z" fill="currentColor" opacity="0.14" />
      <path d="M78 20l16 6v50l-16 4ZM81 42l10 3M81 60l10 1" />
      <path d="M50 29h12M56 26v6M52 27l8 4M60 27l-8 4" strokeWidth="1" opacity="0.6" />
      <path d="M37 80v3M75 80v3" />
    </>
  ),

  game_console: (
    <>
      <ellipse cx="62" cy="82" rx="42" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M88 44l10-8v12l-10 8Z" fill="currentColor" opacity="0.4" />
      <path d="M40 44l10-8h48l-10 8Z" fill="currentColor" opacity="0.1" />
      <path d="M40 44h48v12H40Z" fill="currentColor" opacity="0.26" />
      <path d="M40 44h48v12H40ZM40 44l10-8h48l-10 8M88 56l10-8V36" />
      <path d="M62 40V26h16v14" fill="var(--paper-page)" />
      <path d="M62 40V26h16v14M65 30h10M65 34h10" />
      <path d="M46 50h.1" strokeWidth="3" />
      <path d="M72 50h6M81 50h4" strokeWidth="1.6" />
      <path d="M40 60c0-5 4-4 8-4" strokeWidth="1.2" />
      <path
        d="M20 68c0-5 4-8 9-8h22c5 0 9 3 9 8s-3 10-8 10c-3 0-5-2-7-4H34c-2 2-4 4-7 4-5 0-7-5-7-10Z"
        fill="var(--paper-page)"
      />
      <path
        d="M20 68c0-5 4-8 9-8h22c5 0 9 3 9 8s-3 10-8 10c-3 0-5-2-7-4H34c-2 2-4 4-7 4-5 0-7-5-7-10Z"
        fill="currentColor"
        opacity="0.18"
      />
      <path d="M20 68c0-5 4-8 9-8h22c5 0 9 3 9 8s-3 10-8 10c-3 0-5-2-7-4H34c-2 2-4 4-7 4-5 0-7-5-7-10Z" />
      <path d="M29 63v8M25 67h8" strokeWidth="2.2" />
      <path
        d="M49 69a2 2 0 1 0 4 0a2 2 0 1 0-4 0ZM53 64a2 2 0 1 0 4 0a2 2 0 1 0-4 0Z"
        fill="currentColor"
      />
    </>
  ),

  lcd: (
    <>
      <ellipse cx="58" cy="82" rx="40" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M26 28v-4h74v42h-4" strokeWidth="1.2" opacity="0.55" />
      <path d="M22 32v-4h74v42h-4" strokeWidth="1.2" opacity="0.75" />
      <path d="M30 28l4-4M44 28l4-4M58 28l4-4M72 28l4-4M86 28l4-4" strokeWidth="1" opacity="0.4" />
      <rect x="18" y="32" width="74" height="42" rx="2" fill="var(--paper-page)" />
      <rect x="18" y="32" width="74" height="42" rx="2" fill="currentColor" opacity="0.12" />
      <rect x="18" y="32" width="74" height="42" rx="2" />
      <rect x="23" y="37" width="64" height="32" strokeWidth="1" opacity="0.5" />
      <path
        d="M31.5 43h9M42 44.5v7M42 54.5v7M31.5 63h9M30 54.5v7M30 44.5v7M31.5 53h9M50.5 43h9M61 44.5v7M61 54.5v7M50.5 63h9M49 54.5v7M49 44.5v7M50.5 53h9M69.5 43h9M80 44.5v7M80 54.5v7M69.5 63h9M68 54.5v7M68 44.5v7M69.5 53h9"
        strokeWidth="2.8"
        opacity="0.13"
      />
      <path
        d="M31.5 43h9M42 44.5v7M31.5 53h9M30 54.5v7M31.5 63h9M49 44.5v7M50.5 53h9M61 44.5v7M61 54.5v7M69.5 43h9M80 44.5v7M80 54.5v7"
        strokeWidth="2.8"
      />
    </>
  ),

  smartphone: (
    <>
      <ellipse cx="60" cy="83" rx="24" ry="4.5" fill="currentColor" opacity="0.12" />
      <path d="M70 20V10" strokeWidth="2.8" />
      <rect x="42" y="20" width="36" height="60" rx="6" fill="currentColor" opacity="0.2" />
      <rect x="42" y="20" width="36" height="60" rx="6" />
      <rect
        x="47"
        y="27"
        width="26"
        height="20"
        rx="1.5"
        fill="var(--paper-page)"
        strokeWidth="1.2"
      />
      <path d="M51 32h18v11H51Zm0 0 9 6 9-6" strokeWidth="1" />
      <path d="M55 23.5h10" strokeWidth="1" opacity="0.6" />
      <path
        d="M48 52h6v4h-6ZM57 52h6v4h-6ZM66 52h6v4h-6ZM48 59h6v4h-6ZM57 59h6v4h-6ZM66 59h6v4h-6ZM48 66h6v4h-6ZM57 66h6v4h-6ZM66 66h6v4h-6Z"
        fill="var(--paper-page)"
        strokeWidth="1"
      />
      <path d="M76 9c3 2 4 6 3 9M82 5c5 4 6 11 4 17" strokeWidth="1.2" opacity="0.6" />
      <path d="M74 28v46" strokeWidth="2" opacity="0.18" />
    </>
  ),

  capacitors_transistors: (
    <>
      <ellipse cx="58" cy="83" rx="42" ry="4.5" fill="currentColor" opacity="0.12" />
      <path d="M16 70l10-8h80L96 70Z" fill="currentColor" opacity="0.1" />
      <path d="M16 70h80v7H16Z" fill="currentColor" opacity="0.3" />
      <path d="M16 70l10-8h80L96 70ZM16 70h80v7H16ZM96 77l10-8v-7" />
      <path d="M30 67h22l4-3h12M70 67h18" strokeWidth="1" opacity="0.5" />
      <path
        d="M31 60v6M37 60v6M55 50v14M59 50v14M63 50v14M80 47l-2 17M88 47l2 15"
        strokeWidth="1.2"
      />
      <path d="M26 28v30a8 2.5 0 0 0 16 0V28Z" fill="currentColor" opacity="0.2" />
      <path d="M26 28v30a8 2.5 0 0 0 16 0V28" />
      <ellipse cx="34" cy="28" rx="8" ry="2.5" fill="var(--paper-page)" />
      <path d="M38 31v26" strokeWidth="2.6" opacity="0.35" />
      <path d="M52 50V40a7 7 0 0 1 14 0v10Z" fill="currentColor" opacity="0.42" />
      <path d="M52 50V40a7 7 0 0 1 14 0v10ZM52 44h14" />
      <circle cx="84" cy="40" r="9" fill="currentColor" opacity="0.16" />
      <circle cx="84" cy="40" r="9" />
    </>
  ),

  encryption_device: (
    <>
      <ellipse cx="60" cy="82" rx="42" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M20 56l10-18h60l10 18Z" fill="currentColor" opacity="0.08" />
      <path d="M20 56h80v24H20Z" fill="currentColor" opacity="0.24" />
      <path d="M20 56l10-18h60l10 18ZM20 56h80v24H20Z" />
      <path d="M44 18h8v24h-8ZM56 18h8v24h-8ZM68 18h8v24h-8Z" fill="var(--paper-page)" />
      <path d="M44 18h8v24h-8ZM56 18h8v24h-8ZM68 18h8v24h-8Z" fill="currentColor" opacity="0.22" />
      <path d="M44 18h8v24h-8ZM56 18h8v24h-8ZM68 18h8v24h-8Z" />
      <path
        d="M44 22h8M44 26h8M44 30h8M44 34h8M56 22h8M56 26h8M56 30h8M56 34h8M68 22h8M68 26h8M68 30h8M68 34h8"
        strokeWidth="1"
        opacity="0.55"
      />
      <path
        d="M34.2 47a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0ZM42.2 47a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0ZM50.2 47a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0ZM58.2 47a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0ZM66.2 47a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0ZM74.2 47a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0ZM82.2 47a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0ZM30.2 52a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0ZM38.2 52a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0ZM46.2 52a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0ZM54.2 52a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0ZM62.2 52a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0ZM70.2 52a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0ZM78.2 52a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0ZM86.2 52a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0Z"
        fill="var(--paper-page)"
        strokeWidth="1"
      />
      <path
        d="M28 63h.1M28 71h.1M36 63h.1M36 71h.1M84 63h.1M84 71h.1M92 63h.1M92 71h.1"
        strokeWidth="2.6"
      />
      <path d="M36 63c6 12 42 12 48 0" strokeWidth="1.4" />
    </>
  ),

  oscilloscope: (
    <>
      <ellipse cx="60" cy="82" rx="42" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M20 24h80v54H20Z" fill="currentColor" opacity="0.14" />
      <path d="M20 24h80v54H20ZM24 78v4M96 78v4" />
      <rect x="26" y="30" width="46" height="40" rx="6" fill="var(--paper-page)" />
      <path d="M37.5 30v40M60.5 30v40M26 40h46M26 60h46" strokeWidth="0.9" opacity="0.25" />
      <path d="M26 50h46M49 30v40" strokeWidth="1" opacity="0.45" />
      <path d="M28 50c4-16 7-16 10.5 0s7 16 10.5 0 7-16 10.5 0 7 16 10.5 0" strokeWidth="1.7" />
      <rect x="26" y="30" width="46" height="40" rx="6" />
      <circle cx="86" cy="37" r="5.5" fill="var(--paper-page)" />
      <path d="M86 37l3-3.5" strokeWidth="1.3" />
      <circle cx="86" cy="53" r="3.5" fill="var(--paper-page)" />
      <circle cx="86" cy="66" r="2" fill="currentColor" />
      <path d="M86 66c2 8 10 10 16 6l3-6" strokeWidth="1.4" />
    </>
  ),

  shaver_motor: (
    <>
      <ellipse cx="62" cy="82" rx="40" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M24 30h28l-4 50H28Z" fill="currentColor" opacity="0.18" />
      <path d="M24 30h28l-4 50H28Z" />
      <path d="M22 30v-8c0-4 4-7 8-7h16c4 0 8 3 8 7v8Z" fill="var(--paper-page)" />
      <path d="M22 30v-8c0-4 4-7 8-7h16c4 0 8 3 8 7v8Z" fill="currentColor" opacity="0.3" />
      <path d="M22 30v-8c0-4 4-7 8-7h16c4 0 8 3 8 7v8Z" />
      <path d="M27 19v10M32 17v12M38 16v13M44 17v12M49 19v10" strokeWidth="1" opacity="0.6" />
      <path d="M35 40h6v12h-6Z" fill="currentColor" opacity="0.45" />
      <path
        d="M64 52h18a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4H64a4 4 0 0 1-4-4V56a4 4 0 0 1 4-4Z"
        fill="currentColor"
        opacity="0.26"
      />
      <path d="M64 52h18a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4H64a4 4 0 0 1-4-4V56a4 4 0 0 1 4-4ZM68 52v20" />
      <path d="M86 62h10" strokeWidth="2.2" />
      <path d="M96 57v10" strokeWidth="3.4" />
      <path d="M60 57h-4M60 67h-4" strokeWidth="2" />
      <path d="M90 50a8 8 0 0 1 8 4m0 0 0-4m0 4-4-1" strokeWidth="1.2" opacity="0.7" />
      <path d="M52 40c8-6 16-4 20 6" strokeWidth="1.2" strokeDasharray="2.5 2.5" opacity="0.6" />
    </>
  ),
};
