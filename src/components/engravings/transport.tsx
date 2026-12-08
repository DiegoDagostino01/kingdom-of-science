import type { ReactNode } from 'react';

export const ENGRAVINGS: Record<string, ReactNode> = {
  sextant: (
    <>
      <ellipse cx="60" cy="83" rx="30" ry="4.5" fill="currentColor" opacity="0.12" />
      <path d="M60 16 32 64.5A56 56 0 0 0 88 64.5Z" fill="currentColor" opacity="0.14" />
      <path d="M60 16 32 64.5A56 56 0 0 0 88 64.5Z" />
      <path d="M60 16 42 63M60 16 78 63" strokeWidth="1.1" opacity="0.45" />
      <path d="M35 59.3A50 50 0 0 0 85 59.3" strokeWidth="1.1" />
      <path
        d="M77.1 63l2.1 5.6M68.7 65.2l1 6M60 66v6M51.3 65.2l-1 6M42.9 63l-2.1 5.6"
        strokeWidth="1"
        opacity="0.6"
      />
      <rect x="30" y="35" width="28" height="7" rx="1.5" fill="var(--paper-page)" />
      <path d="M30 36.5h-4v4h4M36 35v7" strokeWidth="1.2" />
      <rect x="66" y="30" width="5" height="12" fill="currentColor" opacity="0.3" />
      <path d="M58.5 17 70 76h6L61.5 17Z" fill="var(--paper-page)" />
      <path d="M67 72h12v5H67Z" fill="currentColor" opacity="0.3" />
      <rect x="54" y="10" width="12" height="7" rx="1" fill="var(--paper-page)" />
      <circle cx="98" cy="14" r="3.5" fill="currentColor" opacity="0.25" />
      <path d="M98 6v2M106 14h-2M103.7 8.3l-1.4 1.4" strokeWidth="1" opacity="0.6" />
      <path d="M94 15 67 13" strokeWidth="1" strokeDasharray="2 2.5" opacity="0.6" />
    </>
  ),

  raft: (
    <>
      <path d="M14 80c10-3 20 3 30 0s20 3 30 0 20 3 32 0" strokeWidth="1.3" opacity="0.6" />
      <g fill="currentColor" fillOpacity="0.14">
        <rect x="30" y="44" width="68" height="7" rx="3.5" />
        <rect x="27" y="51.5" width="68" height="7" rx="3.5" />
        <rect x="24" y="59" width="68" height="7" rx="3.5" />
        <rect x="21" y="66.5" width="68" height="7" rx="3.5" />
      </g>
      <g fill="currentColor" opacity="0.3" stroke="none">
        <ellipse cx="32.5" cy="47.5" rx="2" ry="3" />
        <ellipse cx="29.5" cy="55" rx="2" ry="3" />
        <ellipse cx="26.5" cy="62.5" rx="2" ry="3" />
        <ellipse cx="23.5" cy="70" rx="2" ry="3" />
      </g>
      <path d="M42 47.5h14M62 55h20M36 62.5h12M58 70h18" strokeWidth="1" opacity="0.5" />
      <path d="M44 42v33M80 42v33" strokeWidth="3.4" opacity="0.25" />
      <path
        d="M42 46l4-3M42 53.5l4-3M42 61l4-3M42 68.5l4-3M78 46l4-3M78 53.5l4-3M78 61l4-3M78 68.5l4-3"
        strokeWidth="1.2"
      />
      <path d="M68 14l18 62" strokeWidth="2.4" />
      <path d="M86 76c3 1 6 1 8 0" strokeWidth="1" opacity="0.6" />
    </>
  ),

  go_kart: (
    <g transform="rotate(9 60 56)">
      <path d="M10 71h100" />
      <path
        d="M16 74l-3 4M30 74l-3 4M44 74l-3 4M58 74l-3 4M72 74l-3 4M86 74l-3 4M100 74l-3 4"
        strokeWidth="1"
        opacity="0.45"
      />
      <path d="M24 50V36h18v14M24 43h18" fill="currentColor" fillOpacity="0.18" />
      <rect x="20" y="50" width="78" height="6" rx="1" fill="currentColor" fillOpacity="0.22" />
      <path d="M88 50 84 32m-5 0h10" strokeWidth="2" />
      <path d="M6 40h10M4 47h12M8 54h8" strokeWidth="1.1" opacity="0.5" />
      <g fill="var(--paper-page)">
        <circle cx="32" cy="62" r="9" />
        <circle cx="86" cy="62" r="9" />
      </g>
      <path
        d="M38 62a6 6 0 1 1-12 0 6 6 0 1 1 12 0M92 62a6 6 0 1 1-12 0 6 6 0 1 1 12 0"
        strokeWidth="1.1"
        opacity="0.6"
      />
      <circle cx="32" cy="62" r="2" fill="currentColor" />
      <circle cx="86" cy="62" r="2" fill="currentColor" />
    </g>
  ),

  bamboo_wheels: (
    <>
      <ellipse cx="60" cy="82" rx="30" ry="4.5" fill="currentColor" opacity="0.12" />
      <circle cx="60" cy="46" r="31.4" fill="currentColor" opacity="0.1" />
      <circle cx="60" cy="46" r="31.4" />
      <circle cx="60" cy="46" r="26.6" />
      <path
        d="M86.6 46L91 50.9M85.3 54.2L88 60.3M81.5 61.6L82.2 68.2M75.6 67.5L74.3 74M68.2 71.3L64.9 77M60 72.6L55.1 77M51.8 71.3L45.7 74M44.4 67.5L37.8 68.2M38.5 61.6L32 60.3M34.7 54.2L29 50.9M33.4 46L29 41.1M34.7 37.8L32 31.7M38.5 30.4L37.8 23.8M44.4 24.5L45.7 18M51.8 20.7L55.1 15M60 19.4L64.9 15M68.2 20.7L74.3 18M75.6 24.5L82.2 23.8M81.5 30.4L88 31.7M85.3 37.8L91 41.1"
        strokeWidth="1.1"
        opacity="0.6"
      />
      <path
        d="M66 48.4Q75.4 57.2 62.7 71.9M66 48.4Q78.8 48.6 79.9 29.3M62.5 52Q63 64.8 43.6 66.2M62.5 52Q71.4 61.2 85.9 48.3M57.6 52Q48.8 61.4 34.1 48.7M57.6 52Q57.4 64.8 76.7 65.9M54 48.5Q41.2 49 39.8 29.6M54 48.5Q44.8 57.4 57.7 71.9M54 43.6Q44.6 34.8 57.3 20.1M54 43.6Q41.2 43.4 40.1 62.7M57.5 40Q57 27.2 76.4 25.8M57.5 40Q48.6 30.8 34.1 43.7M62.4 40Q71.2 30.6 85.9 43.3M62.4 40Q62.6 27.2 43.3 26.1M66 43.5Q78.8 43 80.2 62.4M66 43.5Q75.2 34.6 62.3 20.1"
        strokeWidth="1.3"
      />
      <circle cx="60" cy="46" r="6.5" fill="var(--paper-page)" />
      <circle cx="60" cy="46" r="2.5" fill="currentColor" />
    </>
  ),

  armored_tank: (
    <>
      <ellipse cx="60" cy="81" rx="42" ry="4.5" fill="currentColor" opacity="0.12" />
      <path d="M46 30V16h5v14M56 30V18h5v12" fill="currentColor" fillOpacity="0.3" />
      <circle cx="49" cy="10" r="3" opacity="0.4" />
      <circle cx="59" cy="12" r="2.5" opacity="0.4" />
      <path d="M18 62 24 40l16-10h42l14 10 6 22Z" fill="currentColor" fillOpacity="0.18" />
      <path d="M40 30v32M82 30v32M24 40h72" strokeWidth="1.1" opacity="0.55" />
      <path d="M26 46h68M26 57h68" strokeWidth="2.2" strokeDasharray="0.1 6" />
      <rect x="86" y="43" width="8" height="2.6" fill="currentColor" />
      <g fill="var(--paper-page)">
        <circle cx="36" cy="66" r="12" />
        <circle cx="84" cy="66" r="12" />
      </g>
      <path
        d="M44 66a8 8 0 1 1-16 0 8 8 0 1 1 16 0M92 66a8 8 0 1 1-16 0 8 8 0 1 1 16 0"
        fill="currentColor"
        fillOpacity="0.2"
        strokeWidth="1.2"
      />
      <circle cx="36" cy="66" r="2.5" fill="currentColor" />
      <circle cx="84" cy="66" r="2.5" fill="currentColor" />
    </>
  ),

  tank: (
    <>
      <ellipse cx="60" cy="83" rx="44" ry="4" fill="currentColor" opacity="0.12" />
      <path d="M26 48V34h6v14" fill="currentColor" fillOpacity="0.3" />
      <path d="M29 28a3.5 3.5 0 1 1 5-6 4.5 4.5 0 1 1 6 6" strokeWidth="1.2" opacity="0.5" />
      <path d="M73 38.5 103 32l1 4-30 6.5Z" fill="var(--paper-page)" />
      <path d="M44 48c0-10 6-14 16-14s16 4 16 14Z" fill="currentColor" fillOpacity="0.22" />
      <path d="M20 62 28 48h64l10 14Z" fill="currentColor" fillOpacity="0.16" />
      <path d="M30 56h62" strokeWidth="2.2" strokeDasharray="0.1 6" />
      <path
        d="M24 62h72a9 9 0 0 1 0 18H24a9 9 0 0 1 0-18Z"
        fill="currentColor"
        fillOpacity="0.28"
      />
      <path
        d="M24 62h72M24 80h72"
        strokeWidth="3"
        strokeDasharray="1.2 3"
        strokeLinecap="butt"
        opacity="0.6"
      />
      <g fill="var(--paper-page)">
        <circle cx="26" cy="71" r="6" />
        <circle cx="43" cy="71" r="6" />
        <circle cx="60" cy="71" r="6" />
        <circle cx="77" cy="71" r="6" />
        <circle cx="94" cy="71" r="6" />
      </g>
    </>
  ),

  steam_car_2: (
    <g transform="rotate(-8 60 60)">
      <path d="M14 76h90" />
      <path
        d="M20 79l-3 4M34 79l-3 4M48 79l-3 4M62 79l-3 4M76 79l-3 4M90 79l-3 4"
        strokeWidth="1"
        opacity="0.45"
      />
      <path d="M29 30V17m-3 0h6" strokeWidth="2.4" />
      <path d="M32 12a3 3 0 1 1 4-4 4 4 0 1 1 6 3" strokeWidth="1.2" opacity="0.5" />
      <rect x="22" y="30" width="14" height="28" rx="3" fill="currentColor" fillOpacity="0.22" />
      <path d="M24 38h10M24 46h10" strokeWidth="1" opacity="0.5" />
      <path d="M22 60h70" strokeWidth="2.4" />
      <path d="M60 36l3 14h17" strokeWidth="3.2" />
      <path d="M71 52v8M86 60l2-18h5" strokeWidth="1.8" />
      <path d="M46 42h14v5H46ZM46 50h14v5H46Z" fill="currentColor" fillOpacity="0.32" />
      <g fill="var(--paper-page)">
        <circle cx="38" cy="64" r="12" />
        <circle cx="86" cy="68" r="8" />
      </g>
      <path d="M38 52v24M26 64h24M86 60v16M78 68h16" strokeWidth="1" opacity="0.55" />
      <path d="M46 44.5 42 58M46 52.5 34 70" strokeWidth="1.6" />
      <circle cx="38" cy="64" r="2.4" fill="currentColor" />
    </g>
  ),

  motorboat: (
    <>
      <path d="M28 54 100 47q0 11-12 19H31Z" fill="currentColor" fillOpacity="0.2" />
      <path d="M30 60h62" strokeWidth="1" opacity="0.5" />
      <path d="M64 52.5 70 42h6l4 7" fill="currentColor" fillOpacity="0.12" />
      <path d="M50 52v-6h8" strokeWidth="1.3" opacity="0.7" />
      <path d="M22 56v18M15 50l-5-3" strokeWidth="2.4" />
      <rect x="15" y="45" width="14" height="11" rx="2.5" fill="currentColor" fillOpacity="0.32" />
      <path d="M18 71l8 5M18 76l8-5" strokeWidth="1.7" />
      <path d="M8 68c8-3 14 3 22 0s14 3 22 0 14 3 22 0 14 3 22 0 10 2 14 0" strokeWidth="1.3" />
      <path d="M101 58c4-2 6-6 7-10M95 64c5-1 9-3 12-7" strokeWidth="1" opacity="0.6" />
      <path d="M4 61h8M6 56h6M30 82c12-2 24 2 36 0s20 2 30 0" strokeWidth="1" opacity="0.45" />
    </>
  ),

  gps: (
    <>
      <ellipse cx="60" cy="82" rx="40" ry="4" fill="currentColor" opacity="0.1" />
      <path
        d="M72.9 39.9A50.9 50.9 0 0 1 45.9 66.9M78.6 65.2A49.7 49.7 0 0 1 50.1 41.2M53.8 42A42.4 42.4 0 0 1 64.3 72"
        strokeWidth="1.2"
        strokeDasharray="3 2.5"
        opacity="0.7"
      />
      <path d="M22.5 16.5h7v7h-7ZM90.5 14.5h7v7h-7Z" fill="currentColor" fillOpacity="0.35" />
      <path
        d="M13 17.5h8v5h-8ZM31 17.5h8v5h-8ZM81 15.5h8v5h-8ZM99 15.5h8v5h-8ZM17 20h4M31 20h8M81 18h8M99 18h8"
        strokeWidth="1.1"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path d="M15 82l7-18 7 18M17.5 76h9M19.5 70h5M22 64v-3" strokeWidth="1.5" />
      <path d="M15 60a9 9 0 0 1 14 0M12 56a13 13 0 0 1 20 0" strokeWidth="1" opacity="0.55" />
      <ellipse cx="62" cy="57" rx="8" ry="2.5" fill="currentColor" opacity="0.2" stroke="none" />
      <path
        d="M62 57c-5-7-9-11-9-16a9 9 0 0 1 18 0c0 5-4 9-9 16Z"
        fill="currentColor"
        fillOpacity="0.3"
      />
      <circle cx="62" cy="41" r="3.2" fill="var(--paper-page)" />
    </>
  ),

  rails: (
    <>
      <path d="M12 47c6-18 24-32 48-33 24 1 42 15 48 33Z" fill="currentColor" opacity="0.08" />
      <path d="M12 47c6-18 24-32 48-33 24 1 42 15 48 33" strokeWidth="1.2" opacity="0.6" />
      <path d="M46 47V31a14 12 0 0 1 28 0v16Z" fill="currentColor" opacity="0.38" />
      <path d="M44 47V27M76 47V27M40 27h40" strokeWidth="2.6" />
      <path d="M16 84 52 47h16l36 37Z" fill="currentColor" opacity="0.1" />
      <path d="M12 47h96" strokeWidth="1" opacity="0.5" />
      <path
        d="M23.5 79h73M32.5 69h55M39.5 61h41M45 55h30M49 50.5h22"
        strokeWidth="2.6"
        opacity="0.4"
      />
      <path d="M24 84 54 47M30 84 56 47M96 84 66 47M90 84 64 47" />
    </>
  ),

  mine_cart: (
    <>
      <ellipse cx="60" cy="83" rx="40" ry="4" fill="currentColor" opacity="0.12" />
      <path
        d="M26 80v3M46 80v3M66 80v3M86 80v3"
        strokeWidth="5"
        strokeLinecap="butt"
        opacity="0.3"
      />
      <path d="M14 79h92" strokeWidth="2.4" />
      <path
        d="M28 34c2-8 8-12 14-10 3-6 10-8 16-4 5-5 14-4 18 2 6-2 12 2 14 12Z"
        fill="currentColor"
        fillOpacity="0.32"
      />
      <path d="M40 30l4 3M56 26l-3 5M70 28l3 4M82 30l-3 3" strokeWidth="1" opacity="0.6" />
      <path d="M26 34h68l-6 34H32Z" fill="currentColor" fillOpacity="0.16" />
      <path d="M23 34h74" strokeWidth="3" />
      <path d="M44 34l2 34M76 34l-2 34" strokeWidth="1.1" opacity="0.55" />
      <path d="M31 40h58M33 62h54" strokeWidth="2.2" strokeDasharray="0.1 5" />
      <g fill="var(--paper-page)">
        <circle cx="42" cy="71" r="7" />
        <circle cx="78" cy="71" r="7" />
      </g>
      <circle cx="42" cy="71" r="2" fill="currentColor" />
      <circle cx="78" cy="71" r="2" fill="currentColor" />
    </>
  ),

  asphalt: (
    <>
      <ellipse cx="60" cy="81" rx="46" ry="4" fill="currentColor" opacity="0.12" />
      <path d="M14 52 62 38l44 14v14L58 80 14 66Z" fill="currentColor" opacity="0.1" />
      <path d="M14 52 62 38l44 14-48 14Z" fill="currentColor" opacity="0.34" />
      <path d="M14 52l44 14 48-14v5L58 71 14 57Z" fill="currentColor" opacity="0.45" />
      <path d="M36 59 84 45" stroke="var(--paper-page)" strokeWidth="1.6" strokeDasharray="5 4" />
      <path
        d="M18 62l36 11M22 67l32 10M62 73l40-12M62 77l36-11"
        strokeWidth="2.2"
        strokeDasharray="0.1 4"
        opacity="0.6"
      />
      <path d="M14 52 62 38l44 14v14L58 80 14 66ZM14 52l44 14 48-14M58 66v14" />
      <path
        d="M46 34c-3-4 3-6 0-10s3-6 0-10M60 30c-3-4 3-6 0-10s3-6 0-10M74 34c-3-4 3-6 0-10s3-6 0-10"
        strokeWidth="1.1"
        opacity="0.5"
      />
    </>
  ),

  model_ship: (
    <>
      <ellipse cx="60" cy="83" rx="38" ry="4" fill="currentColor" opacity="0.12" />
      <path d="M22 72h76v8H22Z" fill="currentColor" fillOpacity="0.2" />
      <path
        d="M26 76h68"
        strokeWidth="4"
        strokeDasharray="0.8 5"
        strokeLinecap="butt"
        opacity="0.55"
      />
      <path d="M44 72v-9M76 72v-9M39 63h10M71 63h10" strokeWidth="1.8" />
      <path
        d="M20 46c14 3 66 3 82-2-4 10-12 16-22 16H40c-10 0-16-5-20-14Z"
        fill="currentColor"
        fillOpacity="0.2"
      />
      <path d="M32 52h50" strokeWidth="2.2" strokeDasharray="0.1 5" />
      <path d="M40 47V22M60 47V14M80 46V22" strokeWidth="1.6" />
      <path d="M34 28h12M53 21h14M54 31h12M75 28h10" strokeWidth="1.3" opacity="0.75" />
      <path d="M21 45 40 22l20-8 20 8 20 21" strokeWidth="0.9" opacity="0.5" />
    </>
  ),

  aircraft_carrier: (
    <>
      <path d="M14 48 100 43l6 7-86 6Z" fill="currentColor" fillOpacity="0.1" />
      <path d="M20 56 106 50l-8 16-70 4Z" fill="currentColor" fillOpacity="0.24" />
      <path d="M26 63 100 58" strokeWidth="1" strokeDasharray="2 2.5" opacity="0.6" />
      <path d="M22 51.5l58-4" strokeWidth="1" strokeDasharray="4 3" opacity="0.6" />
      <path d="M78 50l24-1.6" strokeWidth="2" opacity="0.5" />
      <path d="M66 46V30h12v15" fill="currentColor" fillOpacity="0.28" />
      <path d="M72 30V18M68 22h8M68 35h8" strokeWidth="1.3" />
      <path d="M82 47.5h16M91.5 42.5l-1.5 10M84 45.5v4" strokeWidth="2.2" />
      <path d="M12 74c8-3 14 3 22 0s14 3 22 0 14 3 22 0 14 3 22 0 8 2 10 1" strokeWidth="1.3" />
    </>
  ),

  captured_steamship: (
    <>
      <path d="M38 48V20h8v28" fill="currentColor" fillOpacity="0.32" />
      <path d="M36 20h12" strokeWidth="2.2" />
      <path d="M46 15a4 4 0 1 1 6-5 5 5 0 1 1 8 2 4 4 0 1 1-3 7" strokeWidth="1.2" opacity="0.5" />
      <path d="M26 60V48h60v12" fill="currentColor" fillOpacity="0.14" />
      <path
        d="M30 53h50"
        strokeWidth="2.6"
        strokeDasharray="2.6 4"
        strokeLinecap="butt"
        opacity="0.5"
      />
      <path d="M14 60h82l10-4-8 14H22Z" fill="currentColor" fillOpacity="0.22" />
      <path d="M50 64a14 14 0 0 1 28 0" fill="var(--paper-page)" />
      <path d="M50 64a14 14 0 0 1 28 0Z" fill="currentColor" fillOpacity="0.2" />
      <path
        d="M64 64V50M64 64l-10-10M64 64l10-10M64 64H50M64 64h14"
        strokeWidth="1.1"
        opacity="0.65"
      />
      <path
        d="M20 60V40m0 0h11l-3 4 3 4H20"
        fill="currentColor"
        fillOpacity="0.25"
        strokeWidth="1.3"
      />
      <path d="M10 74c8-3 14 3 22 0s14 3 22 0 14 3 22 0 14 3 22 0 10 2 12 1" strokeWidth="1.3" />
    </>
  ),

  spinnaker: (
    <>
      <path d="M8 30h16M6 38h20M10 46h14" strokeWidth="1.1" opacity="0.45" />
      <path d="M46 17 30 60h16Z" fill="currentColor" fillOpacity="0.08" strokeWidth="1.3" />
      <path d="M48 64V12" strokeWidth="2" />
      <path
        d="M49 13C90 8 112 40 96 60q-6 4-12 2C80 40 66 22 49 13Z"
        fill="currentColor"
        fillOpacity="0.2"
      />
      <path d="M49 13c31 3 49 21 43 45M49 13c25 7 41 25 38 47" strokeWidth="1" opacity="0.55" />
      <path
        d="M26 64c14 4 46 4 64 0-4 8-12 12-22 12H44c-10 0-16-4-18-12Z"
        fill="currentColor"
        fillOpacity="0.22"
      />
      <path d="M96 60 90 65" strokeWidth="1" />
      <path d="M14 80c10-3 18 3 28 0s18 3 28 0 18 3 28 0 8 2 10 1" strokeWidth="1.3" />
    </>
  ),

  decoy_ship: (
    <>
      <path
        d="M14 58 22 72h76l6-14H74V48H58v-6H44V30h-6v12H30v16Z"
        strokeWidth="1.1"
        strokeDasharray="3 3"
        opacity="0.45"
      />
      <path d="M48 66h32l-4 8H52Z" fill="var(--paper-page)" />
      <path d="M48 66h32l-4 8H52Z" fill="currentColor" fillOpacity="0.26" />
      <path d="M64 66V38M76 66v-8" strokeWidth="1.6" />
      <path d="M64 22l8 8-8 8-8-8Z" fill="currentColor" fillOpacity="0.22" />
      <path d="M56 30h16M64 22v16" strokeWidth="1" opacity="0.7" />
      <path d="M76 48l5 5-5 5-5-5Z" fill="currentColor" fillOpacity="0.22" />
      <path
        d="M82 22a14 14 0 0 1 0 16M88 18a20 20 0 0 1 0 24M94 14a26 26 0 0 1 0 32"
        strokeWidth="1.2"
        opacity="0.65"
      />
      <path d="M10 76c8-3 14 3 22 0s14 3 22 0 14 3 22 0 14 3 22 0 10 2 12 1" strokeWidth="1.3" />
    </>
  ),

  tires: (
    <>
      <ellipse cx="60" cy="80" rx="30" ry="4" fill="currentColor" opacity="0.12" />
      <path
        d="M52 16h12a20 30 0 0 1 0 60H52a20 30 0 0 0 0-60Z"
        fill="currentColor"
        fillOpacity="0.3"
      />
      <path
        d="M60.1 18.6L67.7 19.8L72.1 18.6M63.8 21.7L71.1 23.4L75.8 21.7M66.9 25.9L74 27.9L78.9 25.9M69.3 31L76.1 33.3L81.3 31M71 36.7L77.5 39.3L83 36.7M71.9 42.9L78 45.5L83.9 42.9M71.9 49.1L77.6 51.7L83.9 49.1M71 55.3L76.4 57.7L83 55.3M69.3 61L74.4 63.2L81.3 61M66.9 66.1L71.6 67.9L78.9 66.1M63.8 70.3L68.3 71.7L75.8 70.3M60.1 73.4L64.5 74.4L72.1 73.4"
        strokeWidth="1.1"
        opacity="0.6"
      />
      <ellipse cx="52" cy="46" rx="20" ry="30" fill="var(--paper-page)" />
      <ellipse cx="52" cy="46" rx="20" ry="30" fill="currentColor" fillOpacity="0.16" />
      <path d="M38 30c-3 6-4 18 0 28" strokeWidth="1" opacity="0.5" />
      <ellipse cx="52" cy="46" rx="11" ry="17" fill="var(--paper-page)" />
      <ellipse cx="52" cy="46" rx="7" ry="10.5" strokeWidth="2.2" strokeDasharray="0.1 5.5" />
      <ellipse cx="52" cy="46" rx="3.5" ry="5" fill="currentColor" opacity="0.35" />
      <path d="M58 60l3 5" strokeWidth="2" />
    </>
  ),

  motorcycle: (
    <>
      <ellipse cx="60" cy="82" rx="44" ry="4" fill="currentColor" opacity="0.12" />
      <path d="M58 60q-6 8-20 6H22" strokeWidth="2" />
      <path d="M32 64 50 46h22l16 18M50 46l8 14 14-14" />
      <path d="M33 61l25-5M33 67l27-6" strokeWidth="1" opacity="0.6" />
      <rect x="52" y="49" width="14" height="11" rx="2" fill="currentColor" fillOpacity="0.24" />
      <path d="M50 45c2-7 18-8 24-2l-2 3H50Z" fill="currentColor" fillOpacity="0.32" />
      <path d="M34 42h16" strokeWidth="3.4" />
      <path d="M88 64 78 34m-5-2h9" strokeWidth="2.2" />
      <circle cx="84" cy="40" r="3" fill="currentColor" fillOpacity="0.2" />
      <g strokeWidth="2.6" strokeDasharray="2 2.6">
        <circle cx="32" cy="64" r="13" />
        <circle cx="88" cy="64" r="13" />
      </g>
      <path
        d="M43 64a11 11 0 1 1-22 0 11 11 0 1 1 22 0M99 64a11 11 0 1 1-22 0 11 11 0 1 1 22 0"
        strokeWidth="1.2"
      />
      <circle cx="32" cy="64" r="2.5" fill="currentColor" />
      <circle cx="88" cy="64" r="2.5" fill="currentColor" />
    </>
  ),

  ropeway: (
    <>
      <path
        d="M10 84c6-26 14-38 24-40 8 2 12 18 14 40ZM70 84c4-32 14-46 22-48 8 2 12 22 14 48Z"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path d="M48 82c8-2 14 2 22 0" strokeWidth="1" opacity="0.5" />
      <path d="M28 44l4-22 4 22M29.5 36h5M88 36l4-18 4 18M89.5 29h5" strokeWidth="1.5" />
      <path d="M32 22q30 24 60-4" strokeWidth="1.4" />
      <circle cx="56.5" cy="32.5" r="2.2" fill="currentColor" />
      <circle cx="62" cy="33" r="2.2" fill="currentColor" />
      <path d="M59 34v10M46 44h26" strokeWidth="1.6" />
      <rect x="48" y="44" width="22" height="18" rx="3" fill="currentColor" fillOpacity="0.2" />
      <path d="M51 48h16v6H51ZM59 48v6" fill="var(--paper-page)" strokeWidth="1.1" />
    </>
  ),

  stealth_ship: (
    <>
      <path d="M38 58l8-18h28l10 18Z" fill="currentColor" fillOpacity="0.32" />
      <path d="M60 40l8 18M74 40l-6 18" strokeWidth="1" opacity="0.6" />
      <path d="M56 40l4-12 4 12" fill="currentColor" fillOpacity="0.2" />
      <path d="M14 58h92l-8 7H20Z" fill="currentColor" fillOpacity="0.18" />
      <path d="M20 65h78l-6 8H26Z" fill="currentColor" fillOpacity="0.34" />
      <path d="M106 36 84 47" strokeWidth="1.1" strokeDasharray="2.5 2.5" opacity="0.65" />
      <path d="M84 47 102 16m-5 1 5-1 1 5" strokeWidth="1.1" opacity="0.65" />
      <path d="M10 76c8-3 14 3 22 0s14 3 22 0 14 3 22 0 14 3 22 0 10 2 12 1" strokeWidth="1.3" />
    </>
  ),

  elevator: (
    <>
      <path d="M36 82V12M88 82V12" strokeWidth="2.2" />
      <path d="M30 12h64M30 80h64" strokeWidth="1.8" />
      <path d="M36 12l52 70M88 12 36 82" strokeWidth="0.9" opacity="0.2" />
      <path d="M52 24v18M74 24v14" strokeWidth="1.2" />
      <circle cx="63" cy="23" r="11" fill="var(--paper-page)" />
      <path d="M63 12v-0.1M63 23l-7 6M63 23l7 6" strokeWidth="1" opacity="0.6" />
      <circle cx="63" cy="23" r="2.2" fill="currentColor" />
      <rect x="40" y="42" width="24" height="36" rx="1.5" fill="var(--paper-page)" />
      <rect x="40" y="42" width="24" height="36" rx="1.5" fill="currentColor" fillOpacity="0.14" />
      <path d="M44 46l16 14-16 14M60 46 44 60l16 14" strokeWidth="1" opacity="0.6" />
      <rect x="71" y="38" width="6" height="18" fill="currentColor" fillOpacity="0.4" />
    </>
  ),

  cart: (
    <>
      <ellipse cx="60" cy="81" rx="40" ry="4" fill="currentColor" opacity="0.12" />
      <path
        d="M44 46c0-8 4-12 10-12s10 4 10 12M62 46c0-6 4-10 9-10s9 4 9 10"
        fill="currentColor"
        fillOpacity="0.24"
      />
      <path d="M32 46h56v10H32Z" fill="currentColor" fillOpacity="0.16" />
      <path d="M32 51h56" strokeWidth="1" opacity="0.55" />
      <path d="M34 50 16 42" strokeWidth="2.6" />
      <path d="M36 56v22" strokeWidth="2" />
      <circle cx="62" cy="63" r="15" fill="var(--paper-page)" />
      <circle cx="62" cy="63" r="12" strokeWidth="1.1" opacity="0.6" />
      <path d="M62 48v30M47 63h30M51.4 52.4l21.2 21.2M51.4 73.6l21.2-21.2" strokeWidth="1.1" />
      <circle cx="62" cy="63" r="3" fill="currentColor" />
    </>
  ),

  new_perseus: (
    <>
      <path d="M84 52V22M78 28h12" strokeWidth="1.5" />
      <path d="M57 45l3-12h11l-2 12" fill="currentColor" fillOpacity="0.36" />
      <path d="M36 56V46h40v10" fill="currentColor" fillOpacity="0.14" />
      <path d="M40 50.5h32" strokeWidth="2.2" strokeDasharray="0.1 4.5" />
      <path d="M14 56l92-4q-4 14-14 20H24Z" fill="currentColor" fillOpacity="0.2" />
      <path
        d="M30 64h22"
        strokeWidth="7"
        strokeDasharray="1.2 1.8"
        strokeLinecap="butt"
        opacity="0.45"
      />
      <rect x="29" y="60" width="24" height="8" rx="2" strokeWidth="1.1" />
      <path d="M29 65 17 73" strokeWidth="1.1" strokeDasharray="2 2" />
      <path d="M13 69l7 8M20 69l-7 8" strokeWidth="1.7" />
      <path
        d="M104 62c4-2 6-6 8-10M98 68c6-1 10-4 12-8M2 58h8M4 64h6"
        strokeWidth="1"
        opacity="0.55"
      />
      <path d="M8 74c8-3 14 3 22 0s14 3 22 0 14 3 22 0 14 3 22 0 10 2 14 0" strokeWidth="1.3" />
    </>
  ),

  theodolite: (
    <>
      <ellipse cx="60" cy="83" rx="34" ry="3.5" fill="currentColor" opacity="0.12" />
      <path d="M56 52 30 82M64 52l26 30M60 52v31" strokeWidth="2" />
      <path d="M46 51h28" strokeWidth="3" />
      <path d="M50 51v-4h20v4" fill="currentColor" fillOpacity="0.2" />
      <ellipse cx="60" cy="45" rx="15" ry="3.5" fill="var(--paper-page)" />
      <ellipse cx="60" cy="45" rx="12" ry="2.4" strokeWidth="2" strokeDasharray="0.1 3" />
      <path d="M48 44V24h4v20M68 44V24h4v20" fill="currentColor" fillOpacity="0.3" />
      <circle cx="60" cy="28" r="10" fill="var(--paper-page)" />
      <circle cx="60" cy="28" r="7.5" strokeWidth="2" strokeDasharray="0.1 3" />
      <path d="M44 26.5l32-4 1 8-32 4Z" fill="var(--paper-page)" />
      <path d="M44 26.5l32-4 1 8-32 4Z" fill="currentColor" fillOpacity="0.16" />
      <path d="M76 22.5l5-.6 1.4 10-5 .6M44 26.5l-3.5.5 1 6 3.5-.5" strokeWidth="1.3" />
      <path d="M54 38h12" strokeWidth="3" />
    </>
  ),

  coastal_ship: (
    <>
      <path d="M70 34a3 3 0 1 1 4-3 3 3 0 1 1 5 1" strokeWidth="1.1" opacity="0.5" />
      <path d="M66 42v-8h8v8" fill="currentColor" fillOpacity="0.32" />
      <path d="M38 42v-7h14v7" fill="currentColor" fillOpacity="0.2" />
      <path d="M34 50v-8h46v8" fill="currentColor" fillOpacity="0.12" />
      <path d="M24 60V50h70v10" fill="currentColor" fillOpacity="0.08" />
      <path
        d="M38 46h38M28 55h62"
        strokeWidth="2.6"
        strokeDasharray="3 2.4"
        strokeLinecap="butt"
        opacity="0.5"
      />
      <path d="M14 60h92l-6 12q-40 5-78 0Z" fill="currentColor" fillOpacity="0.22" />
      <rect x="30" y="63" width="14" height="6" rx="1" fill="var(--paper-page)" />
      <path d="M44 65v2M33 66h4M35 64v4M39 66h3" strokeWidth="1.2" />
      <path d="M8 76c8-3 14 3 22 0s14 3 22 0 14 3 22 0 14 3 22 0 10 2 14 0" strokeWidth="1.3" />
    </>
  ),

  weather_vane: (
    <>
      <path d="M20 84 60 68l40 16Z" fill="currentColor" fillOpacity="0.16" />
      <path d="M60 68V18" strokeWidth="2" />
      <path d="M40 48h40M52 53l16-10" strokeWidth="1.3" />
      <text x="33" y="50.5" fontSize="7" stroke="none" fill="currentColor">
        W
      </text>
      <text x="82" y="50.5" fontSize="7" stroke="none" fill="currentColor">
        E
      </text>
      <path d="M30 24h56" strokeWidth="1.8" />
      <path d="M94 24l-9-5v10Z" fill="currentColor" />
      <path d="M30 24l-6-8h10l6 8-6 8H24Z" fill="currentColor" fillOpacity="0.25" />
      <circle cx="60" cy="24" r="2" fill="currentColor" />
      <path d="M88 79V58M80 58h16" strokeWidth="1.3" />
      <path d="M77 58a3 3 0 0 0 6 0ZM93 58a3 3 0 0 1 6 0Z" fill="currentColor" />
      <path d="M8 18h12M6 26h10" strokeWidth="1" opacity="0.45" />
    </>
  ),

  submarine: (
    <>
      <path d="M8 16c8-3 14 3 22 0s14 3 22 0 14 3 22 0 14 3 22 0 10 2 14 0" strokeWidth="1.3" />
      <path d="M68 34V14h4" strokeWidth="1.8" />
      <path d="M56 44V34h18l2 10" fill="currentColor" fillOpacity="0.3" />
      <path
        d="M100 55c0 7-8 11-18 11H34l-16-8v-6l16-8h48c10 0 18 4 18 11Z"
        fill="currentColor"
        fillOpacity="0.2"
      />
      <path d="M40 55h44" strokeWidth="2.6" strokeDasharray="0.1 6" />
      <path d="M84 48l8-4M24 50l-4-7h5l4 6" strokeWidth="1.4" />
      <ellipse cx="15" cy="55" rx="2" ry="7" fill="currentColor" fillOpacity="0.3" />
      <g strokeWidth="1" opacity="0.6">
        <circle cx="50" cy="28" r="1.6" />
        <circle cx="46" cy="21" r="2.2" />
        <circle cx="12" cy="40" r="1.6" />
      </g>
      <path d="M12 82c14-4 28 2 44-1s30 2 50-1" strokeWidth="1.2" opacity="0.5" />
    </>
  ),

  canoe: (
    <>
      <path d="M16 46c20 18 68 18 88 0-8 22-80 22-88 0Z" fill="currentColor" fillOpacity="0.26" />
      <path d="M16 46c20-8 68-8 88 0-20 12-68 12-88 0Z" fill="currentColor" fillOpacity="0.1" />
      <path d="M30 50c10-12 22-16 36-16M66 34c8 4 14 10 18 16" strokeWidth="1.2" opacity="0.8" />
      <path
        d="M40 41c-3-4-1-8 4-9 1 5-1 8-4 9ZM52 36c-1-5 2-8 6-8 0 5-2 8-6 8ZM74 38c1-5 5-7 9-6-2 5-5 7-9 6ZM80 44c4-2 8-1 9 3-4 2-7 1-9-3ZM34 46c-4 0-6-3-6-6 4 0 6 2 6 6Z"
        fill="currentColor"
        fillOpacity="0.35"
        strokeWidth="1.1"
      />
      <path d="M72 18 92 70" strokeWidth="2" />
      <path d="M88 60l6-2 6 14-6 2Z" fill="currentColor" fillOpacity="0.3" />
      <path
        d="M8 66c8-3 14 3 22 0s14 3 22 0 14 3 22 0 14 3 22 0 10 2 14 0M30 76c10-2 20 2 30 0s20 2 30 0"
        strokeWidth="1.2"
      />
    </>
  ),

  abandoned_lifeboat: (
    <>
      <path d="M8 82c24-8 60-10 104-4" strokeWidth="1.2" opacity="0.6" />
      <ellipse cx="60" cy="76" rx="40" ry="4" fill="currentColor" opacity="0.12" />
      <path d="M20 54c20-8 54-12 80-10-26 10-56 14-80 10Z" fill="currentColor" fillOpacity="0.1" />
      <path d="M44 50l4 6M66 46l4 6" strokeWidth="1.8" opacity="0.8" />
      <path d="M20 54c24 4 54 0 80-10-10 18-30 28-70 28Z" fill="currentColor" fillOpacity="0.24" />
      <path d="M24 62c28 2 50-2 70-12M28 67c26 1 46-3 62-12" strokeWidth="1" opacity="0.5" />
      <path d="M56 62l3-3 2 3 3-2" strokeWidth="1.1" />
      <path d="M26 40l60 24" strokeWidth="2" />
      <path d="M26 40c-6-4-10-3-10 0s6 4 10 0Z" fill="currentColor" fillOpacity="0.3" />
      <path d="M100 80l-2-8M103 80l1-9M106 80l3-6M14 80l-2-6M17 80l1-7" strokeWidth="1.2" />
    </>
  ),
};
