import type { ReactNode } from 'react';

const num = (x: number, y: number, n: string, size = 8) => (
  <text
    x={x}
    y={y}
    fontSize={size}
    fontFamily="serif"
    fontWeight="bold"
    textAnchor="middle"
    stroke="none"
    fill="currentColor"
  >
    {n}
  </text>
);

export const ENGRAVINGS: Record<string, ReactNode> = {
  paper_airplane: (
    <>
      <ellipse cx="62" cy="84" rx="24" ry="3.5" fill="currentColor" opacity="0.1" />
      <path d="M28 60c-6 4-10 9-13 16" strokeWidth="1.1" opacity="0.45" strokeDasharray="2 3.5" />
      <path d="M14 40h10M10 47h12M18 33h8" strokeWidth="1.1" opacity="0.45" />
      <path d="M100 20 46 52l8 6Z" fill="currentColor" opacity="0.28" />
      <path d="M100 20 46 52l8 6Z" />
      <path d="M100 20 30 38l16 14Z" fill="currentColor" opacity="0.08" />
      <path d="M100 20 30 38l16 14Z" />
      <path d="M100 20 46 52 28 66Z" fill="var(--paper-page)" />
      <path d="M100 20 46 52 28 66Z" fill="currentColor" opacity="0.16" />
      <path d="M100 20 46 52 28 66Z" />
      <path d="M100 20 38 45M100 20 37 59" strokeWidth="1" opacity="0.5" />
    </>
  ),

  weather_balloon: (
    <>
      <ellipse cx="30" cy="84" rx="14" ry="3" fill="currentColor" opacity="0.12" />
      <path
        d="M22 82c4-14 14-26 30-34 8-4 14-6 18-6"
        strokeWidth="1.1"
        opacity="0.45"
        strokeDasharray="1.5 3.5"
      />
      <path d="M17 82h10M22 82v-5" strokeWidth="1.3" />
      <path d="M12 22h16M23 17l5 5-5 5M16 36h12M24 32l4 4-4 4" strokeWidth="1.2" opacity="0.55" />
      <circle cx="76" cy="28" r="17" fill="currentColor" opacity="0.12" />
      <circle cx="76" cy="28" r="17" />
      <path d="M66 20c2-5 6-8 11-8" strokeWidth="1.2" opacity="0.6" />
      <path d="M82 17c5 5 6 14 2 22M88 24c2 5 1 10-2 14" strokeWidth="1" opacity="0.45" />
      <path d="M72 44l4 5 4-5M76 49c-2 5 2 8 0 13" />
      <rect x="72" y="62" width="8" height="6" rx="1" fill="currentColor" opacity="0.25" />
      <rect x="72" y="62" width="8" height="6" rx="1" />
    </>
  ),

  aerial_photography: (
    <>
      <ellipse cx="60" cy="84" rx="40" ry="3.5" fill="currentColor" opacity="0.1" />
      <path d="M18 82 30 66h72L90 82Z" fill="currentColor" opacity="0.1" />
      <path d="M18 82 30 66h72L90 82Z" />
      <path d="M48 66l-6 16M72 66l-6 16M24 74h72" strokeWidth="1" opacity="0.55" />
      <path d="M90 66c-6 5-2 9-10 16" strokeWidth="1.3" opacity="0.7" />
      <path d="M57 47 36 66M63 47l21 19" strokeWidth="1" opacity="0.5" strokeDasharray="3 3" />
      <ellipse cx="60" cy="15" rx="14" ry="9" fill="currentColor" opacity="0.14" />
      <ellipse cx="60" cy="15" rx="14" ry="9" />
      <path d="M48 19l6 13M72 19l-6 13" strokeWidth="1.2" />
      <rect x="52" y="32" width="16" height="11" rx="1.5" fill="currentColor" opacity="0.22" />
      <rect x="52" y="32" width="16" height="11" rx="1.5" />
      <path d="M56 43h8l-1 4h-6Z" fill="currentColor" opacity="0.4" />
      <path d="M56 43h8l-1 4h-6Z" />
    </>
  ),

  propeller_blade: (
    <>
      <ellipse cx="60" cy="85" rx="30" ry="3.5" fill="currentColor" opacity="0.11" />
      <path
        d="M30 30c4-8 10-13 17-16M47 14l-5-1M47 14l-3 4M90 64c-4 8-10 13-17 16M73 80l5 1M73 80l3-4"
        strokeWidth="1.1"
        opacity="0.5"
      />
      <path
        d="M63 43C70 30 83 18 97 12c-2 9-14 24-29 35ZM57 51C50 64 37 76 23 82c2-9 14-24 29-35Z"
        fill="currentColor"
        opacity="0.16"
      />
      <path d="M63 43C70 30 83 18 97 12c-2 9-14 24-29 35ZM57 51C50 64 37 76 23 82c2-9 14-24 29-35Z" />
      <path d="M65 45C76 32 86 20 97 12M55 49C44 62 34 74 23 82" strokeWidth="1.1" opacity="0.7" />
      <path
        d="M72 37l4 3M78 30l4 3M84 24l4 2.5M72 37l-2-4M78 30l-2-4M84 24l-2-4M48 57l-4-3M42 64l-4-3M36 70l-4-2.5M48 57l2 4M42 64l2 4M36 70l2 4"
        strokeWidth="1"
        opacity="0.55"
      />
      <circle cx="60" cy="47" r="7" fill="var(--paper-page)" />
      <circle cx="60" cy="47" r="7" fill="currentColor" opacity="0.25" />
      <circle cx="60" cy="47" r="7" />
      <circle cx="60" cy="47" r="2.5" fill="currentColor" opacity="0.5" />
    </>
  ),

  drone_1: (
    <>
      <ellipse cx="60" cy="83" rx="30" ry="3.5" fill="currentColor" opacity="0.11" />
      <ellipse cx="60" cy="27" rx="42" ry="5" strokeWidth="1" opacity="0.4" strokeDasharray="4 3" />
      <path d="M20 29 100 25" strokeWidth="2.4" />
      <path d="M60 27v13M50 63l-4 9M70 63l4 9M36 72h20M64 72h20" />
      <rect x="55" y="23" width="10" height="5" rx="1.5" fill="var(--paper-page)" />
      <rect x="55" y="23" width="10" height="5" rx="1.5" />
      <path
        d="M42 52c0-8 8-12 18-12s18 4 18 12-8 12-18 12-18-4-18-12Z"
        fill="currentColor"
        opacity="0.16"
      />
      <path d="M42 52c0-8 8-12 18-12s18 4 18 12-8 12-18 12-18-4-18-12Z" />
      <circle cx="69" cy="52" r="4.5" fill="var(--paper-page)" />
      <circle cx="69" cy="52" r="4.5" />
      <circle cx="69" cy="52" r="1.8" fill="currentColor" opacity="0.5" />
      <path d="M34 44c-6 6-4 16 4 20M38 64h-5M38 64l-1-5" strokeWidth="1.2" opacity="0.6" />
      <path d="M88 44l5-3M88 50h6M86 56l5 3" strokeWidth="1.1" opacity="0.5" />
    </>
  ),

  drone_2: (
    <>
      <ellipse cx="60" cy="83" rx="34" ry="3.5" fill="currentColor" opacity="0.11" />
      <path d="M36 29 60 47 90 61M84 29 60 47 30 61" strokeWidth="2.2" />
      <g fill="currentColor" opacity="0.1">
        <ellipse cx="36" cy="29" rx="12" ry="4" />
        <ellipse cx="84" cy="29" rx="12" ry="4" />
        <ellipse cx="30" cy="61" rx="15" ry="5" />
        <ellipse cx="90" cy="61" rx="15" ry="5" />
      </g>
      <g strokeWidth="1.2">
        <ellipse cx="36" cy="29" rx="12" ry="4" />
        <ellipse cx="84" cy="29" rx="12" ry="4" />
        <ellipse cx="30" cy="61" rx="15" ry="5" />
        <ellipse cx="90" cy="61" rx="15" ry="5" />
      </g>
      <path d="M27 27l18 4M75 31l18-4M18 59l24 4M78 63l24-4" strokeWidth="1.8" />
      <path d="M52 54l-3 11M68 54l3 11M44 65h10M66 65h10" />
      <rect x="47" y="40" width="26" height="14" rx="5" fill="var(--paper-page)" />
      <rect x="47" y="40" width="26" height="14" rx="5" fill="currentColor" opacity="0.2" />
      <rect x="47" y="40" width="26" height="14" rx="5" />
      <path d="M52 45h16" strokeWidth="1" opacity="0.5" />
      <circle cx="60" cy="58" r="3.5" fill="var(--paper-page)" />
      <circle cx="60" cy="58" r="3.5" />
      <path
        d="M20 53c4-3 10-3 14 0l-4 0M34 53l-1-4M100 53c-4-3-10-3-14 0l4 0M86 53l1-4"
        strokeWidth="1.1"
        opacity="0.6"
      />
    </>
  ),

  planetarium: (
    <>
      <ellipse cx="60" cy="83" rx="40" ry="4.5" fill="currentColor" opacity="0.12" />
      <path d="M22 58C22 34 38 20 60 20s38 14 38 38Z" fill="currentColor" opacity="0.1" />
      <path d="M22 58C22 34 38 20 60 20s38 14 38 38Z" />
      <path
        d="M60 20v38M41 25c-5 9-7 20-7 33M79 25c5 9 7 20 7 33M24 46c22-5 50-5 72 0"
        strokeWidth="1"
        opacity="0.5"
      />
      <rect x="26" y="58" width="68" height="22" fill="currentColor" opacity="0.16" />
      <rect x="26" y="58" width="68" height="22" />
      <path d="M30 64h10M30 71h8M80 64h10M82 71h8" strokeWidth="1" opacity="0.45" />
      <path d="M46 80V58a14 14 0 0 1 28 0v22Z" fill="var(--paper-page)" />
      <path d="M46 80V58a14 14 0 0 1 28 0v22Z" fill="currentColor" opacity="0.24" />
      <path d="M46 80V58a14 14 0 0 1 28 0v22Z" />
      <circle cx="60" cy="59" r="9" fill="var(--paper-page)" />
      <circle cx="60" cy="59" r="9" fill="currentColor" opacity="0.1" />
      <circle cx="60" cy="59" r="9" />
      <ellipse cx="60" cy="59" rx="4" ry="9" strokeWidth="1" opacity="0.6" />
      <path d="M51 59h18M60 68v8M54 77h12" strokeWidth="1.2" />
      <path d="M20 12v6M17 15h6M100 10v6M97 13h6M92 28v4M90 30h4" strokeWidth="1.1" opacity="0.6" />
    </>
  ),

  aircraft: (
    <>
      <ellipse cx="60" cy="83" rx="40" ry="3.5" fill="currentColor" opacity="0.12" />
      <path d="M82 48 88 30h5l1 20Z" fill="currentColor" opacity="0.2" />
      <path d="M82 48 88 30h5l1 20Z" />
      <path
        d="M28 53c0-5 4-9 10-9h30l26 6v6l-26 6H38c-6 0-10-3-10-9Z"
        fill="currentColor"
        opacity="0.14"
      />
      <path d="M28 53c0-5 4-9 10-9h30l26 6v6l-26 6H38c-6 0-10-3-10-9Z" />
      <path d="M80 55h18" strokeWidth="2" />
      <path d="M36 41h34c2 0 2 3 0 3H36c-2 0-2-3 0-3Z" fill="currentColor" opacity="0.3" />
      <path d="M36 41h34c2 0 2 3 0 3H36c-2 0-2-3 0-3Z" />
      <path d="M43 47h13v6H40Z" fill="var(--paper-page)" />
      <path d="M43 47h13v6H40Z" />
      <path d="M50 59 62 44M70 48v12" strokeWidth="1.2" />
      <path d="M28 49c-4 0-6 2-6 4s2 4 6 4" fill="currentColor" opacity="0.3" />
      <path d="M22 33v40" strokeWidth="2.2" />
      <ellipse
        cx="22"
        cy="53"
        rx="3.5"
        ry="21"
        strokeWidth="1"
        opacity="0.35"
        strokeDasharray="3 3"
      />
      <path d="M34 61v12M58 62l2 10" />
      <circle cx="34" cy="77" r="4.5" fill="currentColor" opacity="0.25" />
      <circle cx="34" cy="77" r="4.5" />
      <circle cx="60" cy="77" r="5" fill="currentColor" opacity="0.25" />
      <circle cx="60" cy="77" r="5" />
    </>
  ),

  rocket_sled: (
    <>
      <ellipse cx="60" cy="83" rx="46" ry="3.5" fill="currentColor" opacity="0.11" />
      <path d="M12 74h96" strokeWidth="2" />
      <path
        d="M18 74v5M30 74v5M42 74v5M54 74v5M66 74v5M78 74v5M90 74v5M102 74v5"
        strokeWidth="1.2"
        opacity="0.55"
      />
      <g fill="currentColor" opacity="0.14">
        <circle cx="13" cy="56" r="6" />
        <circle cx="10" cy="66" r="4.5" />
      </g>
      <g strokeWidth="1" opacity="0.5">
        <circle cx="13" cy="56" r="6" />
        <circle cx="10" cy="66" r="4.5" />
      </g>
      <path d="M28 58 12 63l16 6Z" fill="currentColor" opacity="0.25" />
      <path d="M28 58 12 63l16 6Z" />
      <rect x="28" y="56" width="10" height="14" rx="1" fill="currentColor" opacity="0.3" />
      <rect x="28" y="56" width="10" height="14" rx="1" />
      <path d="M38 56h38l24 9v5H38Z" fill="currentColor" opacity="0.14" />
      <path d="M38 56h38l24 9v5H38Z" />
      <path d="M54 56c1-6 13-6 14 0" fill="var(--paper-page)" />
      <path d="M54 56c1-6 13-6 14 0" />
      <path d="M42 63h34" strokeWidth="1" opacity="0.5" />
      <path d="M46 70v4M88 70v4" strokeWidth="2.6" />
      <path d="M42 46h12M70 44h22M78 50h14" strokeWidth="1.1" opacity="0.45" />
    </>
  ),

  rocket_engine_1: (
    <>
      <ellipse cx="60" cy="83" rx="40" ry="3.5" fill="currentColor" opacity="0.12" />
      <path d="M40 64l-4 12M64 64l4 12M30 76h46" />
      <path d="M30 32h40l20 8v16l-20 8H30Z" fill="currentColor" opacity="0.12" />
      <path d="M30 32h40l20 8v16l-20 8H30Z" />
      <path d="M40 34v28M45 35v26M50 36v24M55 37v22" strokeWidth="1.1" opacity="0.6" />
      <ellipse cx="64" cy="48" rx="5" ry="8" fill="currentColor" opacity="0.3" />
      <ellipse cx="64" cy="48" rx="5" ry="8" strokeWidth="1.2" />
      <path d="M74 39v18M79 41v14M84 43v10" strokeWidth="1.1" opacity="0.6" />
      <path d="M36 48h54" strokeWidth="1" opacity="0.5" />
      <path d="M90 40l8 4v8l-8 4" />
      <path d="M14 48h10" strokeWidth="3" />
      <ellipse cx="30" cy="48" rx="6" ry="16" fill="var(--paper-page)" />
      <ellipse cx="30" cy="48" rx="6" ry="16" fill="currentColor" opacity="0.2" />
      <ellipse cx="30" cy="48" rx="6" ry="16" />
      <path d="M30 33v30M25.5 38l9 20M34.5 38l-9 20" strokeWidth="1" opacity="0.7" />
      <path d="M101 45c3 1 5 0 8 1M101 51c3 1 5 0 8 1" strokeWidth="1" opacity="0.45" />
    </>
  ),

  test_rocket: (
    <>
      <ellipse cx="62" cy="83" rx="38" ry="3.5" fill="currentColor" opacity="0.12" />
      <path d="M70 55l-4 27M92 42l4 40M67 70h28" />
      <path d="M24 64l-5-1M27 69l-4 3M30 73l-1 4" strokeWidth="1.1" opacity="0.6" />
      <g transform="rotate(-32 60 50)">
        <rect x="22" y="56" width="76" height="4" fill="currentColor" opacity="0.25" />
        <rect x="22" y="56" width="76" height="4" />
        <path d="M42 45 34 36h-5l3 9Z" fill="currentColor" opacity="0.2" />
        <path d="M42 45 34 36h-5l3 9Z" />
        <path d="M32 45h44c8 0 14 3 18 5-4 2-10 5-18 5H32Z" fill="var(--paper-page)" />
        <path d="M32 45h44c8 0 14 3 18 5-4 2-10 5-18 5H32Z" fill="currentColor" opacity="0.14" />
        <path d="M32 45h44c8 0 14 3 18 5-4 2-10 5-18 5H32Z" />
        <rect x="64" y="45" width="12" height="10" fill="currentColor" opacity="0.28" />
        <path d="M64 45v10M68 45v10M72 45v10M76 45v10M32 47h-3v6h3" strokeWidth="1.2" />
        {num(49, 53.3, '1', 7.5)}
      </g>
    </>
  ),

  launchpad: (
    <>
      <ellipse cx="60" cy="84" rx="48" ry="3.5" fill="currentColor" opacity="0.12" />
      <path d="M26 58h68l10 8H16Z" fill="currentColor" opacity="0.1" />
      <path d="M26 58h68l10 8H16Z" />
      <rect x="16" y="66" width="88" height="15" fill="currentColor" opacity="0.2" />
      <rect x="16" y="66" width="88" height="15" />
      <path
        d="M20 71h24M76 71h24M20 76h24M76 76h24M26 66v15M36 66v15M84 66v15M94 66v15"
        strokeWidth="1"
        opacity="0.4"
      />
      <path d="M46 81v-7a14 7 0 0 1 28 0v7Z" fill="currentColor" opacity="0.45" />
      <path d="M46 81v-7a14 7 0 0 1 28 0v7Z" />
      <path d="M50 44h20v16c0 2-20 2-20 0Z" fill="var(--paper-page)" />
      <path d="M50 44h20v16c0 2-20 2-20 0Z" fill="currentColor" opacity="0.18" />
      <path d="M50 44h20v16c0 2-20 2-20 0Z" />
      <ellipse cx="60" cy="44" rx="10" ry="2.5" fill="currentColor" opacity="0.4" />
      <path d="M50 44l-4-8 3-1M70 44l4-8-3-1" strokeWidth="1.8" />
      <path d="M24 58v-6h6M96 58v-6h-6" strokeWidth="1.6" />
      <path
        d="M30 50c4-7 10-9 16-7M90 50c-4-7-10-9-16-7M30 46c3-9 11-13 18-11M90 46c-3-9-11-13-18-11"
        strokeWidth="1.1"
        opacity="0.55"
        strokeDasharray="2 3"
      />
    </>
  ),

  launch_site: (
    <>
      <path
        d="M12 84c4-2 8-2 12 0s8 2 12 0 8-2 12 0 8 2 12 0 8-2 12 0 8 2 12 0 8-2 12 0 8 2 12 0"
        strokeWidth="1.2"
        opacity="0.55"
      />
      <path d="M12 74h96v4H12Z" fill="currentColor" opacity="0.18" />
      <path d="M12 74h96" />
      <rect x="20" y="46" width="26" height="28" fill="currentColor" opacity="0.16" />
      <rect x="20" y="46" width="26" height="28" />
      <path d="M28 74V56h10v18" strokeWidth="1.2" />
      <path d="M20 51h26" strokeWidth="1" opacity="0.5" />
      <circle cx="56" cy="63" r="7" fill="currentColor" opacity="0.14" />
      <circle cx="56" cy="63" r="7" />
      <path d="M51 68l-2 6M61 68l2 6" />
      <path d="M88 16v58M96 16v58M88 16h8" />
      <path d="M88 22l8 8-8 8 8 8-8 8 8 8-8 8" strokeWidth="1" opacity="0.7" />
      <path d="M80 28h8M80 48h8" strokeWidth="1.3" />
      <path d="M76 14c3 4 4 9 4 15v41h-8V29c0-6 1-11 4-15Z" fill="var(--paper-page)" />
      <path d="M76 14c3 4 4 9 4 15v41h-8V29c0-6 1-11 4-15Z" fill="currentColor" opacity="0.14" />
      <path d="M76 14c3 4 4 9 4 15v41h-8V29c0-6 1-11 4-15Z" />
      <path d="M72 64l-4 8h4M80 64l4 8h-4M72 44h8" strokeWidth="1.2" />
    </>
  ),

  rocket_engine_99: (
    <>
      <ellipse cx="60" cy="84" rx="34" ry="3.5" fill="currentColor" opacity="0.12" />
      <path d="M54 42c0 14-10 27-24 37h60C76 69 66 56 66 42Z" fill="currentColor" opacity="0.16" />
      <path d="M54 42c0 14-10 27-24 37h60C76 69 66 56 66 42Z" />
      <path
        d="M56 43c-2 14-9 27-18 36M58 43c-1 14-5 27-10 36M60 43v36M62 43c1 14 5 27 10 36M64 43c2 14 9 27 18 36"
        strokeWidth="1"
        opacity="0.45"
      />
      <ellipse cx="60" cy="79" rx="30" ry="3.5" fill="currentColor" opacity="0.3" />
      <ellipse cx="60" cy="79" rx="30" ry="3.5" />
      <path d="M50 18h20v12c0 5-4 7-4 12H54c0-5-4-7-4-12Z" fill="var(--paper-page)" />
      <path d="M50 18h20v12c0 5-4 7-4 12H54c0-5-4-7-4-12Z" fill="currentColor" opacity="0.26" />
      <path d="M50 18h20v12c0 5-4 7-4 12H54c0-5-4-7-4-12Z" />
      <rect x="47" y="15" width="26" height="4" rx="1" fill="currentColor" opacity="0.35" />
      <rect x="47" y="15" width="26" height="4" rx="1" />
      <path d="M54 15l2-6h8l2 6M60 9V5" />
      <path d="M75 28h-5M80 37c-2 6-6 8-12 8M50 24c-6 0-10 4-10 10s4 10 12 10" strokeWidth="1.6" />
      <circle cx="82" cy="30" r="7" fill="currentColor" opacity="0.2" />
      <circle cx="82" cy="30" r="7" />
      <circle cx="82" cy="30" r="2.5" strokeWidth="1.2" />
    </>
  ),

  rocket_2: (
    <>
      <ellipse cx="56" cy="85" rx="18" ry="3" fill="currentColor" opacity="0.1" />
      <path d="M52 77c1 3 3 6 4 8 1-2 3-5 4-8" strokeWidth="1.3" opacity="0.7" />
      <path d="M48 64l-7 9v4l7-3ZM64 64l7 9v4l-7-3Z" fill="currentColor" opacity="0.2" />
      <path d="M48 64l-7 9v4l7-3ZM64 64l7 9v4l-7-3Z" />
      <path d="M48 76V46l3-3 3 3 3-3 3 3 3-3 1 2v31Z" fill="var(--paper-page)" />
      <path d="M48 76V46l3-3 3 3 3-3 3 3 3-3 1 2v31Z" fill="currentColor" opacity="0.14" />
      <path d="M48 76V46l3-3 3 3 3-3 3 3 3-3 1 2v31Z" />
      {num(56, 67, '2')}
      <g transform="rotate(10 56 28)">
        <path
          d="M56 8c5 5 7 12 7 18v11l-3-2-3 3-3-3-3 3-2-2V26c0-6 2-13 7-18Z"
          fill="var(--paper-page)"
        />
        <path
          d="M56 8c5 5 7 12 7 18v11l-3-2-3 3-3-3-3 3-2-2V26c0-6 2-13 7-18Z"
          fill="currentColor"
          opacity="0.14"
        />
        <path d="M56 8c5 5 7 12 7 18v11l-3-2-3 3-3-3-3 3-2-2V26c0-6 2-13 7-18Z" />
      </g>
      <path
        d="M84 42l-8.5 2.3 4.4 7.6-7.6-4.4L70 56l-2.3-8.5-7.6 4.4 4.4-7.6L56 42l8.5-2.3-4.4-7.6 7.6 4.4L70 28l2.3 8.5 7.6-4.4-4.4 7.6Z"
        fill="var(--paper-page)"
      />
      <path
        d="M84 42l-8.5 2.3 4.4 7.6-7.6-4.4L70 56l-2.3-8.5-7.6 4.4 4.4-7.6L56 42l8.5-2.3-4.4-7.6 7.6 4.4L70 28l2.3 8.5 7.6-4.4-4.4 7.6Z"
        fill="currentColor"
        opacity="0.2"
      />
      <path d="M84 42l-8.5 2.3 4.4 7.6-7.6-4.4L70 56l-2.3-8.5-7.6 4.4 4.4-7.6L56 42l8.5-2.3-4.4-7.6 7.6 4.4L70 28l2.3 8.5 7.6-4.4-4.4 7.6Z" />
      <circle cx="70" cy="42" r="3" fill="currentColor" opacity="0.45" />
      <path
        d="M90 26l4-2 1 4ZM92 58l4 1-2 4ZM34 40l-4-1 1 4Z"
        fill="currentColor"
        opacity="0.3"
        strokeWidth="1.2"
      />
    </>
  ),

  rocket_3: (
    <>
      <ellipse cx="60" cy="84" rx="40" ry="3.5" fill="currentColor" opacity="0.12" />
      <path d="M64 60c8 0 10 6 14 10s6 4 10 4" strokeWidth="2" />
      <rect x="86" y="58" width="12" height="20" rx="5" fill="currentColor" opacity="0.16" />
      <rect x="86" y="58" width="12" height="20" rx="5" />
      <path d="M86 64h12" strokeWidth="1" opacity="0.6" />
      <rect x="34" y="76" width="44" height="5" fill="currentColor" opacity="0.25" />
      <rect x="34" y="76" width="44" height="5" />
      <path d="M48 66l-7 8v2h7ZM64 66l7 8v2h-7Z" fill="currentColor" opacity="0.22" />
      <path d="M48 66l-7 8v2h7ZM64 66l7 8v2h-7Z" />
      <path
        d="M56 8c4 4 6 9 6 14v14h1v18h1v22H48V54h1V36h1V22c0-5 2-10 6-14Z"
        fill="currentColor"
        opacity="0.12"
      />
      <path d="M56 8c4 4 6 9 6 14v14h1v18h1v22H48V54h1V36h1V22c0-5 2-10 6-14Z" />
      <path d="M50 36h12M49 54h14" />
      {num(56, 49, '3')}
      <rect x="51" y="57" width="10" height="14" rx="1" fill="var(--paper-page)" />
      <path d="M51 62h10v8a1 1 0 0 1-1 1h-8a1 1 0 0 1-1-1Z" fill="currentColor" opacity="0.3" />
      <rect x="51" y="57" width="10" height="14" rx="1" />
      <g strokeWidth="1">
        <circle cx="54" cy="67.5" r="1.5" />
        <circle cx="58.5" cy="64.5" r="1.5" />
      </g>
    </>
  ),

  rocket_7: (
    <>
      <path d="M4 97C30 79 90 79 116 97Z" fill="currentColor" opacity="0.14" />
      <path d="M4 97C30 79 90 79 116 97" />
      <path d="M10 91C34 74 86 74 110 91" strokeWidth="1" opacity="0.4" strokeDasharray="2 3" />
      <g fill="currentColor" stroke="none" opacity="0.6">
        <circle cx="20" cy="14" r="1" />
        <circle cx="34" cy="30" r="0.8" />
        <circle cx="98" cy="56" r="1" />
        <circle cx="104" cy="24" r="0.8" />
        <circle cx="90" cy="8" r="1" />
      </g>
      <g transform="rotate(-24 34 62)">
        <rect x="28" y="50" width="12" height="22" rx="1" fill="currentColor" opacity="0.22" />
        <rect x="28" y="50" width="12" height="22" rx="1" />
        <path d="M28 66l-4 6h4M40 66l4 6h-4" />
        <ellipse cx="34" cy="50" rx="6" ry="1.5" fill="currentColor" opacity="0.4" />
      </g>
      <path d="M18 48c-3 3-3 7 0 10" strokeWidth="1" opacity="0.5" />
      <g transform="rotate(28 66 34)">
        <path d="M63 50c0 6 2 10 3 14 1-4 3-8 3-14Z" fill="currentColor" opacity="0.2" />
        <path d="M63 50c0 6 2 10 3 14 1-4 3-8 3-14Z" />
        <path d="M66 6c4 4 5 9 5 14v26H61V20c0-5 1-10 5-14Z" fill="var(--paper-page)" />
        <path d="M66 6c4 4 5 9 5 14v26H61V20c0-5 1-10 5-14Z" fill="currentColor" opacity="0.14" />
        <path d="M66 6c4 4 5 9 5 14v26H61V20c0-5 1-10 5-14Z" />
        <path d="M61 22h10M61 32h10M63 46l-1 3h8l-1-3" />
        {num(66, 43, '7', 7.5)}
      </g>
    </>
  ),

  satellite: (
    <>
      <g fill="currentColor" stroke="none" opacity="0.6">
        <circle cx="20" cy="16" r="1" />
        <circle cx="100" cy="14" r="0.8" />
        <circle cx="96" cy="76" r="1" />
        <circle cx="24" cy="74" r="0.8" />
      </g>
      <path d="M18 40h26v16H18ZM78 40h26v16H78Z" fill="currentColor" opacity="0.14" />
      <path d="M18 40h26v16H18ZM78 40h26v16H78Z" />
      <path
        d="M24.5 40v16M31 40v16M37.5 40v16M18 48h26M84.5 40v16M91 40v16M97.5 40v16M78 48h26"
        strokeWidth="1"
        opacity="0.6"
      />
      <path d="M44 48h6M74 48h4" />
      <path d="M50 38h20v20H50Z" fill="currentColor" opacity="0.2" />
      <path d="M50 38l4-4h20l-4 4Z" fill="currentColor" opacity="0.1" />
      <path d="M70 38l4-4v20l-4 4Z" fill="currentColor" opacity="0.32" />
      <path d="M50 38h20v20H50ZM50 38l4-4h20v20l-4 4M70 38l4-4" />
      <path d="M60 26v8" />
      <path d="M51 20c3 6 15 6 18 0Z" fill="currentColor" opacity="0.2" />
      <path d="M51 20c3 6 15 6 18 0Z" />
      <path d="M55 58h10l-2 5h-6Z" fill="currentColor" opacity="0.3" />
      <path d="M55 58h10l-2 5h-6Z" />
      <path
        d="M50 70c6 4 14 4 20 0M44 77c9 6 23 6 32 0"
        strokeWidth="1.1"
        opacity="0.5"
        strokeDasharray="2 3"
      />
    </>
  ),

  space_telescope: (
    <>
      <circle cx="102" cy="14" r="7" fill="currentColor" opacity="0.14" />
      <circle cx="102" cy="14" r="7" />
      <path d="M99 12a1.8 1.8 0 1 0 0 .1M104 17a1.2 1.2 0 1 0 0 .1" strokeWidth="1" opacity="0.6" />
      <g fill="currentColor" stroke="none" opacity="0.6">
        <circle cx="20" cy="20" r="1" />
        <circle cx="96" cy="70" r="0.8" />
        <circle cx="16" cy="70" r="0.8" />
      </g>
      <g transform="translate(0 -3) rotate(-20 60 50)">
        <path d="M40 18h10v20H40ZM40 62h10v20H40Z" fill="currentColor" opacity="0.14" />
        <path d="M40 18h10v20H40ZM40 62h10v20H40Z" />
        <path
          d="M40 25h10M40 32h10M40 69h10M40 76h10M45 18v20M45 62v20"
          strokeWidth="1"
          opacity="0.5"
        />
        <rect x="20" y="42" width="10" height="16" rx="1" fill="currentColor" opacity="0.3" />
        <rect x="20" y="42" width="10" height="16" rx="1" />
        <rect x="30" y="40" width="52" height="20" rx="2" fill="var(--paper-page)" />
        <rect x="30" y="40" width="52" height="20" rx="2" fill="currentColor" opacity="0.12" />
        <rect x="30" y="40" width="52" height="20" rx="2" />
        <path d="M56 40v20M68 40v20" strokeWidth="1" opacity="0.5" />
        <ellipse cx="82" cy="50" rx="3" ry="10" fill="currentColor" opacity="0.4" />
        <ellipse cx="82" cy="50" rx="3" ry="10" />
        <path d="M82 40l11-9 2 2.5-11 8Z" fill="currentColor" opacity="0.2" />
        <path d="M82 40l11-9 2 2.5-11 8Z" />
      </g>
    </>
  ),

  rocket_seat: (
    <>
      <ellipse cx="62" cy="84" rx="34" ry="3.5" fill="currentColor" opacity="0.12" />
      <path d="M58 66v14M86 60l-3 20M44 80h50" strokeWidth="2" />
      <path d="M54 69l8 2-8 2 8 2-8 2" strokeWidth="1" />
      <path d="M28 22c0 10 6 20 16 30s14 12 20 8l10-6c4-3 8-3 11 0l11 10" strokeWidth="14" />
      <path
        d="M28 22c0 10 6 20 16 30s14 12 20 8l10-6c4-3 8-3 11 0l11 10"
        strokeWidth="11"
        stroke="var(--paper-page)"
      />
      <path
        d="M28 22c0 10 6 20 16 30s14 12 20 8l10-6c4-3 8-3 11 0l11 10"
        strokeWidth="11"
        opacity="0.2"
      />
      <path
        d="M30 40l8-4M36.4 48.7l7.2-5.4M50.2 62l3.6-8M71.8 50l4.5 8M87 62l6-6.6"
        strokeWidth="1"
        opacity="0.5"
      />
      <path d="M50 48c4-6 12-6 15 0" strokeWidth="1.6" />
    </>
  ),
  model_rocket: (
    <>
      <ellipse cx="54" cy="83" rx="28" ry="3.5" fill="currentColor" opacity="0.12" />
      <path d="M61 70V18" strokeWidth="1" opacity="0.7" />
      <path d="M46 70h20M56 70l-8 11M56 70l8 11M57 40h4" strokeWidth="1.4" />
      <path
        d="M51 58l-4 6v2h4ZM57 58l4 6v2h-4ZM51 44l-3 4v1h3ZM57 44l3 4v1h-3Z"
        fill="currentColor"
        opacity="0.25"
      />
      <path d="M51 58l-4 6v2h4ZM57 58l4 6v2h-4ZM51 44l-3 4v1h3ZM57 44l3 4v1h-3Z" />
      <path d="M54 26c2 3 3 6 3 9v31h-6V35c0-3 1-6 3-9Z" fill="var(--paper-page)" />
      <path d="M54 26c2 3 3 6 3 9v31h-6V35c0-3 1-6 3-9Z" fill="currentColor" opacity="0.16" />
      <path d="M54 26c2 3 3 6 3 9v31h-6V35c0-3 1-6 3-9Z" />
      <path d="M51 51h6" strokeWidth="1.2" />
      <circle cx="36" cy="42" r="3" />
      <path d="M36 39a3 3 0 0 1 0 6Z" fill="currentColor" />
      <circle cx="36" cy="56" r="2" fill="currentColor" />
      <path d="M39 42h11M38 56h12" strokeWidth="1" opacity="0.5" strokeDasharray="2 2" />
      <rect x="76" y="16" width="10" height="66" rx="1" fill="currentColor" opacity="0.14" />
      <rect x="76" y="16" width="10" height="66" rx="1" />
      <path
        d="M76 22h3M76 28h5M76 34h3M76 40h5M76 46h3M76 52h5M76 58h3M76 64h5M76 70h3M76 76h5"
        strokeWidth="1"
        opacity="0.7"
      />
    </>
  ),

  moon_rocket: (
    <>
      <ellipse cx="56" cy="85" rx="26" ry="3" fill="currentColor" opacity="0.12" />
      <path d="M92 10a13 13 0 1 0 8 23 10.5 10.5 0 1 1-8-23Z" fill="currentColor" opacity="0.14" />
      <path d="M92 10a13 13 0 1 0 8 23 10.5 10.5 0 1 1-8-23Z" />
      <g fill="currentColor" stroke="none" opacity="0.6">
        <circle cx="24" cy="18" r="1" />
        <circle cx="32" cy="40" r="0.8" />
        <circle cx="96" cy="58" r="1" />
      </g>
      <path d="M45 71l-6 8h6M67 71l6 8h-6" fill="currentColor" opacity="0.2" />
      <path d="M45 71l-6 8h6M67 71l6 8h-6" />
      <path d="M48 78l-1 4h5l-1-4M59 78l-1 4h5l-1-4" strokeWidth="1.2" />
      <path d="M50 22h12v14l4 5v17h1v20H45V58h1V41l4-5Z" fill="var(--paper-page)" />
      <path d="M50 22h12v14l4 5v17h1v20H45V58h1V41l4-5Z" fill="currentColor" opacity="0.1" />
      <path
        d="M45 58h6v8h-6ZM61 66h6v8h-6ZM50 22h4v6h-4Z"
        fill="currentColor"
        stroke="none"
        opacity="0.35"
      />
      <path d="M50 22h12v14l4 5v17h1v20H45V58h1V41l4-5Z" />
      <path d="M50 36h12M46 41h20M46 58h20M46 50h20" strokeWidth="1.1" />
      <path d="M51 22l5-9 5 9Z" fill="currentColor" opacity="0.3" />
      <path d="M51 22l5-9 5 9Z" />
      <path d="M56 13V5M54 13l2-5 2 5" strokeWidth="1.2" />
    </>
  ),

  space_suit: (
    <>
      <ellipse cx="60" cy="84" rx="26" ry="3.5" fill="currentColor" opacity="0.12" />
      <path d="M74 50c10 2 16 8 18 18 1 6 4 10 10 10" strokeWidth="2.6" />
      <path
        d="M74 50c10 2 16 8 18 18 1 6 4 10 10 10"
        strokeWidth="1"
        stroke="var(--paper-page)"
        strokeDasharray="1 3"
      />
      <path d="M45 58 43 78h12l3-15h4l3 15h12l-2-20Z" fill="currentColor" opacity="0.14" />
      <path d="M45 58 43 78h12l3-15h4l3 15h12l-2-20Z" />
      <path d="M41 78h15v4H41ZM64 78h15v4H64Z" fill="currentColor" opacity="0.3" />
      <path d="M41 78h15v4H41ZM64 78h15v4H64Z" />
      <path
        d="M46 38c-7 2-11 8-12 16l-1 10h7l1-9c1-5 3-8 6-9ZM74 38c7 2 11 8 12 16l1 10h-7l-1-9c-1-5-3-8-6-9Z"
        fill="currentColor"
        opacity="0.14"
      />
      <path d="M46 38c-7 2-11 8-12 16l-1 10h7l1-9c1-5 3-8 6-9ZM74 38c7 2 11 8 12 16l1 10h-7l-1-9c-1-5-3-8-6-9Z" />
      <circle cx="36.5" cy="67" r="3.5" fill="currentColor" opacity="0.3" />
      <circle cx="83.5" cy="67" r="3.5" fill="currentColor" opacity="0.3" />
      <path d="M46 36h28l2 22H44Z" fill="var(--paper-page)" />
      <path d="M46 36h28l2 22H44Z" fill="currentColor" opacity="0.14" />
      <path d="M46 36h28l2 22H44Z" />
      <rect x="53" y="41" width="14" height="8" rx="1" fill="var(--paper-page)" />
      <rect x="53" y="41" width="14" height="8" rx="1" />
      <path d="M44 54h32" strokeWidth="1" opacity="0.5" />
      <rect x="48" y="33" width="24" height="4" rx="1" fill="currentColor" opacity="0.3" />
      <circle cx="60" cy="22" r="12" fill="var(--paper-page)" />
      <circle cx="60" cy="22" r="12" />
      <path d="M51 21a9 7 0 0 1 18 0v2a9 6 0 0 1-18 0Z" fill="currentColor" opacity="0.35" />
      <path d="M51 21a9 7 0 0 1 18 0v2a9 6 0 0 1-18 0Z" strokeWidth="1.2" />
    </>
  ),

  space_ramen: (
    <>
      <ellipse cx="60" cy="84" rx="28" ry="3.5" fill="currentColor" opacity="0.1" />
      <path d="M38 30h44l4 46c0 4-2 6-6 6H40c-4 0-6-2-6-6Z" fill="currentColor" opacity="0.14" />
      <path d="M38 30h44l4 46c0 4-2 6-6 6H40c-4 0-6-2-6-6Z" />
      <path d="M56 24v-6h8v6" />
      <rect x="55" y="13" width="10" height="5" rx="1" fill="currentColor" opacity="0.35" />
      <rect x="55" y="13" width="10" height="5" rx="1" />
      <rect x="38" y="24" width="44" height="6" rx="1" fill="currentColor" opacity="0.28" />
      <rect x="38" y="24" width="44" height="6" rx="1" />
      <path d="M43 24v6M48 24v6M53 24v6M67 24v6M72 24v6M77 24v6" strokeWidth="1" opacity="0.5" />
      <rect x="44" y="42" width="32" height="26" rx="4" fill="var(--paper-page)" />
      <rect x="44" y="42" width="32" height="26" rx="4" />
      <path
        d="M47 50c3-3 5 3 8 0s5 3 8 0 5 3 8 0M47 56c3-3 5 3 8 0s5 3 8 0 5 3 8 0M47 62c3-3 5 3 8 0s5 3 8 0 5 3 8 0"
        strokeWidth="1.2"
        opacity="0.7"
      />
      <path d="M90 42c3-3 5 3 8 0s5 3 8 0" strokeWidth="1.2" opacity="0.7" />
      <g fill="currentColor" opacity="0.18">
        <circle cx="22" cy="40" r="3" />
        <circle cx="96" cy="26" r="2.2" />
        <circle cx="100" cy="60" r="3.2" />
        <circle cx="20" cy="62" r="2" />
      </g>
      <g strokeWidth="1.1">
        <circle cx="22" cy="40" r="3" />
        <circle cx="96" cy="26" r="2.2" />
        <circle cx="100" cy="60" r="3.2" />
        <circle cx="20" cy="62" r="2" />
      </g>
    </>
  ),

  eva_suit: (
    <>
      <g fill="currentColor" stroke="none" opacity="0.6">
        <circle cx="18" cy="16" r="1" />
        <circle cx="92" cy="14" r="0.8" />
        <circle cx="22" cy="80" r="0.8" />
        <circle cx="86" cy="82" r="1" />
      </g>
      <rect x="98" y="38" width="5" height="26" rx="2.5" fill="currentColor" opacity="0.25" />
      <rect x="98" y="38" width="5" height="26" rx="2.5" />
      <path d="M66 47c8 8 16-4 24 2s8 6 8 6" strokeWidth="1.3" />
      <g transform="rotate(-20 56 48)">
        <rect x="42" y="26" width="28" height="28" rx="3" fill="var(--paper-page)" />
        <rect x="42" y="26" width="28" height="28" rx="3" fill="currentColor" opacity="0.28" />
        <rect x="42" y="26" width="28" height="28" rx="3" />
        <path
          d="M48 36C40 40 36 46 34 54M64 36c8 2 14 6 20 4M50 54c-2 8-5 13-10 20M62 54c2 8 5 12 10 18"
          strokeWidth="10"
        />
        <path
          d="M48 36C40 40 36 46 34 54M64 36c8 2 14 6 20 4M50 54c-2 8-5 13-10 20M62 54c2 8 5 12 10 18"
          strokeWidth="7"
          stroke="var(--paper-page)"
        />
        <path
          d="M36.5 44l5 3.6M34 48.5l5 3.6M74 36.5v6M78 37v6M44 61.5l5 3M41.5 66.5l5 3M63 65l5-2.5M65.5 69l5-2.5"
          strokeWidth="1"
          opacity="0.6"
        />
        <rect x="46" y="30" width="20" height="26" rx="5" fill="var(--paper-page)" />
        <rect x="46" y="30" width="20" height="26" rx="5" fill="currentColor" opacity="0.1" />
        <rect x="46" y="30" width="20" height="26" rx="5" />
        <rect x="51" y="37" width="10" height="7" rx="1" fill="currentColor" opacity="0.25" />
        <circle cx="56" cy="21" r="10" fill="var(--paper-page)" />
        <circle cx="56" cy="21" r="10" />
        <path
          d="M48.5 20a7.5 6 0 0 1 15 0v2a7.5 5.5 0 0 1-15 0Z"
          fill="currentColor"
          opacity="0.4"
        />
        <path d="M41 28l-6-4M41 33h-7M41 38l-6 3" strokeWidth="1" opacity="0.5" />
      </g>
    </>
  ),

  lunar_rover: (
    <>
      <ellipse cx="60" cy="83" rx="46" ry="3.5" fill="currentColor" opacity="0.12" />
      <path d="M12 82c14-2 26 1 40 0s28-2 56 0" strokeWidth="1.2" opacity="0.55" />
      <path d="M88 58V32M26 58l-2-14" strokeWidth="1.4" />
      <path d="M78 28c4 7 16 7 20 0Z" fill="currentColor" opacity="0.18" />
      <path d="M78 28c4 7 16 7 20 0Z" />
      <path d="M50 58V44l5-2v16ZM62 58V44l5-2v16Z" fill="currentColor" opacity="0.14" />
      <path d="M50 58V44l5-2v16ZM62 58V44l5-2v16Z" />
      <path d="M42 58V47h-4" strokeWidth="1.6" />
      <rect x="22" y="58" width="76" height="6" rx="1" fill="currentColor" opacity="0.22" />
      <rect x="22" y="58" width="76" height="6" rx="1" />
      <g fill="var(--paper-page)">
        <circle cx="36" cy="71" r="10" />
        <circle cx="84" cy="71" r="10" />
      </g>
      <g fill="currentColor" opacity="0.14">
        <circle cx="36" cy="71" r="10" />
        <circle cx="84" cy="71" r="10" />
      </g>
      <circle cx="36" cy="71" r="10" />
      <circle cx="84" cy="71" r="10" />
      <path
        d="M29 64l14 14M29 78l14-14M77 64l14 14M77 78l14-14M33 71a3 3 0 1 0 6 0 3 3 0 1 0-6 0M81 71a3 3 0 1 0 6 0 3 3 0 1 0-6 0"
        strokeWidth="1"
        opacity="0.55"
      />
    </>
  ),

  passenger_plane: (
    <>
      <path
        d="M38 56v30M26 62v24M82 56v30M94 62v24"
        strokeWidth="1"
        opacity="0.3"
        strokeDasharray="3 4"
      />
      <path d="M55 34 16 56v4l39-10ZM65 34l39 22v4L65 50Z" fill="currentColor" opacity="0.2" />
      <path d="M55 34 16 56v4l39-10ZM65 34l39 22v4L65 50Z" />
      <g fill="var(--paper-page)">
        <rect x="35" y="42" width="6" height="12" rx="3" />
        <rect x="23" y="49" width="6" height="12" rx="3" />
        <rect x="79" y="42" width="6" height="12" rx="3" />
        <rect x="91" y="49" width="6" height="12" rx="3" />
      </g>
      <g fill="currentColor" opacity="0.3">
        <rect x="35" y="42" width="6" height="12" rx="3" />
        <rect x="23" y="49" width="6" height="12" rx="3" />
        <rect x="79" y="42" width="6" height="12" rx="3" />
        <rect x="91" y="49" width="6" height="12" rx="3" />
      </g>
      <g strokeWidth="1.3">
        <rect x="35" y="42" width="6" height="12" rx="3" />
        <rect x="23" y="49" width="6" height="12" rx="3" />
        <rect x="79" y="42" width="6" height="12" rx="3" />
        <rect x="91" y="49" width="6" height="12" rx="3" />
      </g>
      <path d="M56 72 42 80v3l14-4ZM64 72l14 8v3l-14-4Z" fill="currentColor" opacity="0.2" />
      <path d="M56 72 42 80v3l14-4ZM64 72l14 8v3l-14-4Z" />
      <path
        d="M60 8c4 0 5 6 5 12v46c0 6-2 12-5 16-3-4-5-10-5-16V20c0-6 1-12 5-12Z"
        fill="var(--paper-page)"
      />
      <path
        d="M60 8c4 0 5 6 5 12v46c0 6-2 12-5 16-3-4-5-10-5-16V20c0-6 1-12 5-12Z"
        fill="currentColor"
        opacity="0.14"
      />
      <path d="M60 8c4 0 5 6 5 12v46c0 6-2 12-5 16-3-4-5-10-5-16V20c0-6 1-12 5-12Z" />
      <path d="M57.5 15h5" strokeWidth="1.4" />
      <path d="M58 24v40" strokeWidth="1" opacity="0.35" />
    </>
  ),

  landing_strip: (
    <>
      <path d="M12 24h96" strokeWidth="1" opacity="0.4" />
      <path
        d="M20 50l2-4 2 4M14 70l2-4 2 4M98 64l2-4 2 4M104 80l2-4 2 4"
        strokeWidth="1"
        opacity="0.45"
      />
      <path d="M48 24h24l32 58H16Z" fill="currentColor" opacity="0.2" />
      <path d="M48 24h24l32 58H16Z" />
      <path d="M60 28v4M60 37v7M60 50v11" strokeWidth="1.5" />
      <path
        d="M27 72l-2 7M33 72l-1.5 7M39 72l-1 7M45 72l-.5 7M75 72l.5 7M81 72l1 7M87 72l1.5 7M93 72l2 7"
        strokeWidth="2"
      />
      <g fill="currentColor" stroke="none">
        <circle cx="40" cy="38.5" r="1.2" />
        <circle cx="32" cy="53" r="1.4" />
        <circle cx="24" cy="67.5" r="1.6" />
        <circle cx="80" cy="38.5" r="1.2" />
        <circle cx="88" cy="53" r="1.4" />
        <circle cx="96" cy="67.5" r="1.6" />
      </g>
      <path d="M60 6v12M52 12h16M56 17h8" strokeWidth="1.6" />
      <path d="M100 52V28" strokeWidth="1.3" />
      <path d="M100 29l10 2v4l-10 2Z" fill="currentColor" opacity="0.25" />
      <path d="M100 29l10 2v4l-10 2ZM105 30v6" strokeWidth="1.2" />
    </>
  ),

  soyuz_capsule: (
    <>
      <ellipse cx="60" cy="83" rx="38" ry="4" fill="currentColor" opacity="0.14" />
      <path d="M16 82l2-5 2 5M100 82l2-5 2 5" strokeWidth="1" opacity="0.5" />
      <path d="M70 6v8M66 10h8M80 16v4M78 18h4" strokeWidth="1.2" opacity="0.7" />
      <g transform="rotate(6 60 50)">
        <path
          d="M46 32c0-7 6-11 14-11s14 4 14 11l11 30c2 6-10 10-25 10s-27-4-25-10Z"
          fill="currentColor"
          opacity="0.18"
        />
        <path d="M46 32c0-7 6-11 14-11s14 4 14 11l11 30c2 6-10 10-25 10s-27-4-25-10Z" />
        <path
          d="M35 62c4 5 46 5 50 0 1 7-10 12-25 12s-26-5-25-12Z"
          fill="currentColor"
          opacity="0.42"
        />
        <path d="M35 62c4 5 46 5 50 0 1 7-10 12-25 12s-26-5-25-12Z" />
        <path d="M48 32l-6 26M54 26l-3 34M70 30l6 26M64 26l2 32" strokeWidth="1" opacity="0.45" />
        <circle cx="68" cy="44" r="4" fill="var(--paper-page)" />
        <circle cx="68" cy="44" r="4" />
        <ellipse cx="60" cy="21" rx="8" ry="2.5" fill="currentColor" opacity="0.4" />
        <path d="M52 21 46 11l7-3 7 12Z" fill="var(--paper-page)" />
        <path d="M52 21 46 11l7-3 7 12Z" fill="currentColor" opacity="0.2" />
        <path d="M52 21 46 11l7-3 7 12Z" />
      </g>
    </>
  ),

  soyuz_kit: (
    <>
      <ellipse cx="58" cy="84" rx="42" ry="3.5" fill="currentColor" opacity="0.12" />
      <path d="M30 38 26 12h60l6 26Z" fill="currentColor" opacity="0.1" />
      <path d="M30 38 26 12h60l6 26Z" />
      <path d="M34 18h44l2 14H36Z" strokeWidth="1" opacity="0.5" />
      <path d="M68 41 74 24l4 1.4-5.5 16.6Z" fill="var(--paper-page)" />
      <path d="M68 41 74 24l4 1.4-5.5 16.6Z" fill="currentColor" opacity="0.3" />
      <path d="M68 41 74 24l4 1.4-5.5 16.6ZM74 24l1-3 4 1.4-1 3" />
      <path d="M22 44l8-6h62l-8 6Z" fill="currentColor" opacity="0.4" />
      <path d="M22 44l8-6h62l-8 6Z" />
      <rect x="22" y="44" width="62" height="28" fill="currentColor" opacity="0.16" />
      <rect x="22" y="44" width="62" height="28" />
      <path d="M84 44l8-6v28l-8 6Z" fill="currentColor" opacity="0.3" />
      <path d="M84 44l8-6v28l-8 6Z" />
      <path d="M40 52v10M35 57h10" strokeWidth="2.4" />
      <path d="M56 54h8v6h-8Z" strokeWidth="1.2" />
      <path d="M22 82l18-3 1 4-18 3Z" fill="currentColor" opacity="0.45" />
      <path d="M22 82l18-3 1 4-18 3Z" />
      <path d="M40 79l50-8c6-1 7 4 2 5l-51 8Z" fill="var(--paper-page)" />
      <path d="M40 79l50-8c6-1 7 4 2 5l-51 8Z" />
    </>
  ),

  diamond_ring: (
    <>
      <ellipse cx="60" cy="84" rx="28" ry="3.5" fill="currentColor" opacity="0.12" />
      <path
        d="M34 64a26 11 0 1 0 52 0 26 11 0 1 0-52 0ZM41 64a19 6.5 0 1 0 38 0 19 6.5 0 1 0-38 0Z"
        fill="currentColor"
        fillRule="evenodd"
        opacity="0.22"
      />
      <path d="M34 64a26 11 0 1 0 52 0 26 11 0 1 0-52 0ZM41 64a19 6.5 0 1 0 38 0 19 6.5 0 1 0-38 0Z" />
      <path d="M44 72c10 3 22 3 32 0" strokeWidth="1" opacity="0.5" />
      <path d="M53 53l-2-8M67 53l2-8M57 53l-1-6M63 53l1-6" strokeWidth="1.3" />
      <path d="M52 53h16l-2 3H54Z" fill="currentColor" opacity="0.3" />
      <path d="M52 53h16l-2 3H54Z" />
      <path d="M46 30l7-9h14l7 9-14 18Z" fill="var(--paper-page)" />
      <path d="M46 30l7-9h14l7 9-14 18Z" fill="currentColor" opacity="0.1" />
      <path d="M46 30l7-9h14l7 9-14 18Z" />
      <path
        d="M46 30h28M53 21l4 9 3-9 3 9 4-9M57 30l3 18M63 30l-3 18"
        strokeWidth="1"
        opacity="0.6"
      />
      <path d="M84 18v8M80 22h8M34 26v6M31 29h6" strokeWidth="1.2" opacity="0.7" />
    </>
  ),
};
