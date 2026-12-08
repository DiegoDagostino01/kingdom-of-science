import type { ReactNode } from 'react';

export const ENGRAVINGS: Record<string, ReactNode> = {
  millet_flour: (
    <>
      <ellipse cx="58" cy="83" rx="38" ry="5.5" fill="currentColor" opacity="0.12" />
      <path
        d="M36 40c-6 12-8 27-5 39 1 3 3 4 6 4h38c3 0 5-1 6-4 3-12 1-27-5-39Z"
        fill="currentColor"
        opacity="0.15"
      />
      <path d="M36 40c-6 12-8 27-5 39 1 3 3 4 6 4h38c3 0 5-1 6-4 3-12 1-27-5-39" />
      <ellipse cx="56" cy="40" rx="20" ry="5" fill="var(--paper-page)" />
      <path d="M38 41c3-11 33-11 36 0" fill="var(--paper-page)" />
      <path d="M36 40c0-2 1-3 2-3.5C42 28 70 28 74 36.5c1 .5 2 1.5 2 3.5 0 3.5-9 6-20 6s-20-2.5-20-6Z" />
      <path d="M47 35h0M55 33h0M63 34h0M52 38h0M60 37h0M68 38h0" strokeWidth="2" opacity="0.45" />
      <path
        d="M39 56c11 3 23 3 34 0M37 68c12 3 26 3 38 0M46 47l-2 34M66 47l2 34"
        strokeWidth="1"
        opacity="0.45"
      />
      <path d="M92 82c-1-18 1-34 4-46" strokeWidth="1.4" />
      <path d="M92 64c-6-3-10-9-11-16 6 3 10 9 11 16Z" fill="currentColor" opacity="0.18" />
      <path
        d="M96 36c-5 4-7 12-6 20M96 36c2 6 3 13 1 19M96 36c-7 2-11 8-12 15"
        strokeWidth="3"
        strokeDasharray="0.1 3.2"
        opacity="0.75"
      />
      <path d="M14 82c4-8 16-9 22 0Z" fill="currentColor" opacity="0.22" />
      <path d="M14 82c4-8 16-9 22 0M21 77h0M27 76h0" strokeWidth="1.3" />
    </>
  ),

  millet_noodles: (
    <>
      <ellipse cx="60" cy="83" rx="38" ry="5.5" fill="currentColor" opacity="0.12" />
      <path d="M28 20v62M92 20v62M22 82h12M86 82h12" />
      <path d="M39 26h18v38l-9 3-9-2ZM65 26h18v38l-9 3-9-2Z" fill="currentColor" opacity="0.13" />
      <path
        d="M40 26c-1 12 1 24-1 38M44 26c1 13-1 26 1 40M48 26c-1 12 1 25-1 37M52 26c1 13-1 26 1 39M56 26c-1 12 1 24 0 36M66 26c-1 12 1 24-1 38M70 26c1 13-1 26 1 40M74 26c-1 12 1 25-1 37M78 26c1 13-1 26 1 39M82 26c-1 12 1 24 0 36"
        strokeWidth="1.2"
      />
      <path d="M39 26c0-4.5 18-4.5 18 0M65 26c0-4.5 18-4.5 18 0" strokeWidth="1.2" />
      <path d="M22 24h76" strokeWidth="2.4" />
      <path d="M44 76c4-2 12-2 16 0M62 78c4-2 10-2 14 0" strokeWidth="1.1" opacity="0.5" />
    </>
  ),

  ramen_cart: (
    <>
      <ellipse cx="60" cy="83" rx="42" ry="5.5" fill="currentColor" opacity="0.12" />
      <path d="M26 30v22M92 30v22" strokeWidth="1.8" />
      <path d="M14 31 24 17h72l10 14Z" fill="currentColor" opacity="0.2" />
      <path d="M14 31 24 17h72l10 14Z" />
      <path d="M38 17l-4 14M52 17l-2 14M68 17l2 14M82 17l4 14" strokeWidth="1" opacity="0.5" />
      <rect x="34" y="31" width="20" height="13" rx="1.5" fill="var(--paper-page)" />
      <rect x="34" y="31" width="20" height="13" rx="1.5" />
      <path d="M38 38c2-2 4 2 6 0s4 2 6 0" strokeWidth="1.2" />
      <path d="M68 42h18v8c0 1.5-1 2-2 2H70c-1 0-2-.5-2-2Z" fill="currentColor" opacity="0.3" />
      <path d="M66 42h22M68 42v8c0 1.5 1 2 2 2h14c1 0 2-.5 2-2v-8" />
      <path d="M73 37c-2-3 2-4 0-8M81 37c-2-3 2-4 0-8" strokeWidth="1.1" opacity="0.55" />
      <rect x="20" y="52" width="76" height="20" rx="1.5" fill="currentColor" opacity="0.14" />
      <rect x="20" y="52" width="76" height="20" rx="1.5" />
      <path d="M20 58h76M58 52v20" strokeWidth="1" opacity="0.5" />
      <rect x="66" y="61" width="14" height="8" fill="currentColor" opacity="0.32" />
      <path d="M96 60l14-3" strokeWidth="2.2" />
      <circle cx="40" cy="73" r="10" fill="var(--paper-page)" />
      <circle cx="40" cy="73" r="10" />
      <path d="M40 63v20M30 73h20M33 66l14 14M47 66 33 80" strokeWidth="1.1" opacity="0.6" />
      <circle cx="40" cy="73" r="2.2" fill="currentColor" />
    </>
  ),

  cola: (
    <>
      <ellipse cx="60" cy="83" rx="22" ry="5" fill="currentColor" opacity="0.12" />
      <path
        d="M55 15h10v11c0 4 9 8 9 18 0 6-4 9-4 14 0 4 4 7 4 13v7c0 2-1 4-3 4H49c-2 0-3-2-3-4v-7c0-6 4-9 4-13 0-5-4-8-4-14 0-10 9-14 9-18Z"
        fill="currentColor"
        opacity="0.3"
      />
      <path d="M55 15h10v11c0 4 9 8 9 18 0 6-4 9-4 14 0 4 4 7 4 13v7c0 2-1 4-3 4H49c-2 0-3-2-3-4v-7c0-6 4-9 4-13 0-5-4-8-4-14 0-10 9-14 9-18Z" />
      <rect x="53.5" y="10" width="13" height="5.5" rx="1" fill="var(--paper-page)" />
      <rect x="53.5" y="10" width="13" height="5.5" rx="1" />
      <path d="M56 10v5.5M60 10v5.5M64 10v5.5" strokeWidth="0.9" opacity="0.6" />
      <path d="M50 46c6 2 14 2 20 0" strokeWidth="1.2" />
      <path d="M54 50v6M60 50v7M66 50v6M54 66v6M60 65v8M66 66v6" strokeWidth="1" opacity="0.5" />
      <path
        d="M50 64c-1 4-1 8 0 12M53 30c-2 2-3 4-3 7"
        stroke="var(--paper-page)"
        strokeWidth="2"
      />
      <circle cx="82" cy="34" r="2.2" />
      <circle cx="86" cy="24" r="1.6" />
      <circle cx="80" cy="16" r="1.2" />
    </>
  ),

  instant_ramen: (
    <>
      <ellipse cx="60" cy="83" rx="28" ry="5.5" fill="currentColor" opacity="0.12" />
      <path d="M44 25c2-10 18-17 34-14 7 1 10 5 9 9-2 3-6 4-11 4Z" fill="var(--paper-page)" />
      <path
        d="M44 25c2-10 18-17 34-14 7 1 10 5 9 9-2 3-6 4-11 4Z"
        fill="currentColor"
        opacity="0.1"
      />
      <path d="M44 25c2-10 18-17 34-14 7 1 10 5 9 9-2 3-6 4-11 4" />
      <path d="M36 30l6 48c0 3 8 5 18 5s18-2 18-5l6-48" fill="currentColor" opacity="0.12" />
      <path
        d="M38.5 48c8 3 35 3 43 0l-1.8 14c-8 3-31.4 3-39.4 0Z"
        fill="currentColor"
        opacity="0.22"
      />
      <path d="M36 30l6 48c0 3 8 5 18 5s18-2 18-5l6-48M38.5 48c8 3 35 3 43 0M40.3 62c8 3 31.4 3 39.4 0" />
      <ellipse cx="60" cy="30" rx="24" ry="6" fill="var(--paper-page)" />
      <ellipse cx="60" cy="30" rx="24" ry="6" />
      <ellipse cx="60" cy="30.5" rx="20" ry="4" fill="currentColor" opacity="0.2" />
      <path d="M44 30c2-2 4 2 6 0s4 2 6 0 4 2 6 0 4 2 6 0 4 2 6 0" strokeWidth="1.1" />
      <path d="M52 55h16" strokeWidth="1.1" opacity="0.6" />
    </>
  ),

  sugar_crystals: (
    <>
      <ellipse cx="60" cy="83" rx="28" ry="5.5" fill="currentColor" opacity="0.12" />
      <path d="M60 9v12" strokeWidth="2.2" />
      <path
        d="M60 18l7 4 2 7 6 3-1 8 5 5-4 7 3 7-6 4-1 5H49l-2-5-6-4 2-7-4-6 5-5-1-8 6-4 2-7Z"
        fill="currentColor"
        opacity="0.16"
      />
      <path d="M60 18l7 4 2 7 6 3-1 8 5 5-4 7 3 7-6 4-1 5H49l-2-5-6-4 2-7-4-6 5-5-1-8 6-4 2-7Z" />
      <path
        d="M60 18l-1 10 8 4M53 22l6 6M47 37l9 2 4 9M69 29l-5 10 10 1M44 51l9-1 6 7M76 52l-9 1-5 8M52 63l4-6"
        strokeWidth="1"
        opacity="0.6"
      />
      <path d="M44 61h32l-3 20H47Z" fill="var(--paper-page)" />
      <path d="M45 66h30l-2 15H47Z" fill="currentColor" opacity="0.18" />
      <path d="M44 61h32l-3 20H47Z" />
      <path d="M88 20v8M84 24h8M30 34v6M27 37h6M90 46v5M87.5 48.5h5" strokeWidth="1.2" />
      <path d="M28 80l3-3 3 3-3 2ZM86 80l3-4 4 3-3 2Z" fill="currentColor" opacity="0.3" />
    </>
  ),

  cotton_candy: (
    <>
      <ellipse cx="60" cy="83" rx="18" ry="4.5" fill="currentColor" opacity="0.12" />
      <path d="M60 82V50" strokeWidth="2.6" />
      <path
        d="M40 50c-9 0-12-10-6-15-4-8 4-16 12-13 2-8 14-10 18-3 7-4 17 1 15 9 8 2 9 13 1 16 2 7-6 12-12 8-5 5-14 4-17-1-3 2-8 2-11-1Z"
        fill="currentColor"
        opacity="0.14"
      />
      <path d="M40 50c-9 0-12-10-6-15-4-8 4-16 12-13 2-8 14-10 18-3 7-4 17 1 15 9 8 2 9 13 1 16 2 7-6 12-12 8-5 5-14 4-17-1-3 2-8 2-11-1Z" />
      <path
        d="M42 36c6-5 14-3 18 3M54 27c8-3 16 3 16 11M42 45c8 2 16-2 22-6M68 46c5-2 9-6 9-11M50 33c2 3 2 6 0 9"
        strokeWidth="1.1"
        opacity="0.5"
      />
      <path d="M57 74h6" strokeWidth="1.2" opacity="0.6" />
    </>
  ),

  pickling: (
    <>
      <ellipse cx="60" cy="83" rx="30" ry="5.5" fill="currentColor" opacity="0.12" />
      <path d="M36 42h48v34c0 4-2 6-6 6H42c-4 0-6-2-6-6Z" fill="currentColor" opacity="0.1" />
      <path d="M40 31h40v5c3 2 4 4 4 8v32c0 4-2 6-6 6H42c-4 0-6-2-6-6V44c0-4 1-6 4-8Z" />
      <path d="M36 42h48" strokeWidth="1" opacity="0.6" />
      <path
        d="M42 51c0-6 9-6 9 0v24c0 4-9 4-9 0ZM55 47c0-6 9-6 9 0v28c0 4-9 4-9 0ZM68 53c0-6 9-6 9 0v22c0 4-9 4-9 0Z"
        fill="currentColor"
        opacity="0.24"
      />
      <path d="M42 51c0-6 9-6 9 0v24c0 4-9 4-9 0ZM55 47c0-6 9-6 9 0v28c0 4-9 4-9 0ZM68 53c0-6 9-6 9 0v22c0 4-9 4-9 0Z" />
      <path
        d="M46 56h0M47 64h0M45 71h0M59 52h0M60 61h0M59 70h0M72 58h0M73 67h0"
        strokeWidth="2"
        opacity="0.6"
      />
      <rect x="37" y="20" width="46" height="11" rx="2" fill="currentColor" opacity="0.28" />
      <rect x="37" y="20" width="46" height="11" rx="2" />
      <path
        d="M43 20v11M49 20v11M55 20v11M61 20v11M67 20v11M73 20v11M79 20v11"
        strokeWidth="1"
        opacity="0.5"
      />
      <path d="M81 48v18" stroke="var(--paper-page)" strokeWidth="2" />
    </>
  ),

  beeswax: (
    <>
      <ellipse cx="56" cy="83" rx="32" ry="5" fill="currentColor" opacity="0.12" />
      <path
        d="M54 43l7.8 4.5v9l-7.8 4.5-7.8-4.5v-9ZM46.2 29.5l7.8 4.5v9l-7.8 4.5-7.8-4.5v-9ZM61.8 56.5l7.8 4.5v9l-7.8 4.5-7.8-4.5v-9Z"
        fill="currentColor"
        opacity="0.22"
      />
      <path d="M54 43l7.8 4.5v9l-7.8 4.5-7.8-4.5v-9ZM38.4 43l7.8 4.5v9l-7.8 4.5-7.8-4.5v-9ZM69.6 43l7.8 4.5v9l-7.8 4.5-7.8-4.5v-9ZM46.2 29.5l7.8 4.5v9l-7.8 4.5-7.8-4.5v-9ZM61.8 29.5l7.8 4.5v9l-7.8 4.5-7.8-4.5v-9ZM46.2 56.5l7.8 4.5v9l-7.8 4.5-7.8-4.5v-9ZM61.8 56.5l7.8 4.5v9l-7.8 4.5-7.8-4.5v-9Z" />
      <path d="M38.4 48.5v7M69.6 48.5v7M61.8 35v7M46.2 62v7" strokeWidth="1" opacity="0.5" />
      <path d="M46.2 74.5v3.5a2 2 0 0 0 4 0c0-2-2-3-2-5" fill="currentColor" opacity="0.25" />
      <ellipse
        cx="87"
        cy="17"
        rx="4.5"
        ry="3"
        fill="var(--paper-page)"
        transform="rotate(-30 87 17)"
      />
      <ellipse cx="87" cy="17" rx="4.5" ry="3" transform="rotate(-30 87 17)" />
      <ellipse cx="92" cy="25" rx="7" ry="4.5" fill="currentColor" opacity="0.22" />
      <ellipse cx="92" cy="25" rx="7" ry="4.5" />
      <path d="M90 21v8M94 21v8M99 25h2" strokeWidth="1.6" />
      <path d="M84 30c-5 4-10 4-12 0" strokeWidth="1.1" strokeDasharray="2 3" opacity="0.6" />
    </>
  ),

  hemp: (
    <>
      <ellipse cx="60" cy="83" rx="40" ry="5" fill="currentColor" opacity="0.12" />
      <path
        d="M60 50c-3-10-3-24 0-34 3 10 3 24 0 34ZM60 50c-8-6-15-14-18-24 8 4 15 12 18 24ZM60 50c8-6 15-14 18-24-8 4-15 12-18 24ZM60 50c-9-1-18-3-24-7 8-1 17 2 24 7ZM60 50c9-1 18-3 24-7-8-1-17 2-24 7Z"
        fill="currentColor"
        opacity="0.16"
      />
      <path d="M60 50c-3-10-3-24 0-34 3 10 3 24 0 34ZM60 50c-8-6-15-14-18-24 8 4 15 12 18 24ZM60 50c8-6 15-14 18-24-8 4-15 12-18 24ZM60 50c-9-1-18-3-24-7 8-1 17 2 24 7ZM60 50c9-1 18-3 24-7-8-1-17 2-24 7Z" />
      <path
        d="M16 58c10 1 18 5 26 6 12-4 24-4 36 0 8-1 16-5 26-6v16c-10-1-18-5-26-6-12 4-24 4-36 0-8 1-16 5-26 6Z"
        fill="var(--paper-page)"
      />
      <path
        d="M16 58c10 1 18 5 26 6 12-4 24-4 36 0 8-1 16-5 26-6v16c-10-1-18-5-26-6-12 4-24 4-36 0-8 1-16 5-26 6Z"
        fill="currentColor"
        opacity="0.14"
      />
      <path d="M16 58c10 1 18 5 26 6 12-4 24-4 36 0 8-1 16-5 26-6M16 74c10-1 18-5 26-6 12 4 24 4 36 0 8 1 16 5 26 6" />
      <path
        d="M17 62c10 1 18 3 25 4 12-2 24-2 36 0 7-1 15-3 25-4M17 70c10-1 18-3 25-4 12 2 24 2 36 0 7 1 15 3 25 4M14 64l-2-1M14 68l-2 1M106 64l2-1M106 68l2 1"
        strokeWidth="1"
        opacity="0.55"
      />
      <path d="M42 62v8M78 62v8" strokeWidth="3.4" />
    </>
  ),

  thresher: (
    <>
      <ellipse cx="62" cy="83" rx="36" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M54 56l-8 26M78 56l8 26" />
      <path d="M16 36l32 9" strokeWidth="2.4" />
      <path d="M18 31l26 8M21 26l24 11" strokeWidth="1.2" opacity="0.75" />
      <path d="M40 36l7 2M40 31l7 4" strokeWidth="3" strokeDasharray="0.1 2.4" />
      <circle cx="64" cy="44" r="15" fill="currentColor" opacity="0.12" />
      <circle cx="64" cy="44" r="15" />
      <path
        d="M64 29v30M49 44h30M53.4 33.4l21.2 21.2M74.6 33.4 53.4 54.6"
        strokeWidth="1.2"
        opacity="0.7"
      />
      <path
        d="M64 29h0M64 59h0M49 44h0M79 44h0M53.4 33.4h0M74.6 54.6h0M74.6 33.4h0M53.4 54.6h0"
        strokeWidth="5"
      />
      <path d="M46 48c4 14 32 14 36 0" strokeWidth="2.2" />
      <path d="M64 44 82 30l4 2" strokeWidth="2" />
      <circle cx="64" cy="44" r="2.5" fill="var(--paper-page)" />
      <path d="M53 70h22l-3 11H56Z" fill="currentColor" opacity="0.22" />
      <path d="M53 70h22l-3 11H56Z" />
      <path d="M60 62h0M66 63h0M63 66h0M58 70h0M64 70h0M69 70h0" strokeWidth="2.4" />
      <path d="M86 48l7-2M88 54h8M86 60l7 2" strokeWidth="1" opacity="0.5" />
    </>
  ),

  hoe: (
    <>
      <ellipse cx="62" cy="83" rx="34" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M34 10l46 46" strokeWidth="5.5" />
      <path d="M34 10l46 46" stroke="var(--paper-page)" strokeWidth="2.4" />
      <path d="M42 18l30 30" strokeWidth="0.9" opacity="0.5" />
      <path d="M84 54 64 72l6 6.5 20-18Z" fill="currentColor" opacity="0.3" />
      <path d="M84 54 64 72l6 6.5 20-18Z" />
      <path d="M78 55l7 7" strokeWidth="4" />
      <path d="M70 70l13-12M68 72l2.4 2.6" strokeWidth="1" opacity="0.55" />
      <path d="M48 82c6-8 18-10 30-6 6-2 12 0 16 6Z" fill="var(--paper-page)" />
      <path d="M48 82c6-8 18-10 30-6 6-2 12 0 16 6Z" fill="currentColor" opacity="0.2" />
      <path d="M48 82c6-8 18-10 30-6 6-2 12 0 16 6" />
      <path
        d="M30 81c-1-5-4-8-7-9M30 81c1-5 4-7 7-8M30 81v-7M58 79h0M86 79h0M72 80h0"
        strokeWidth="1.1"
        opacity="0.7"
      />
    </>
  ),

  bread_fail: (
    <>
      <ellipse cx="60" cy="83" rx="38" ry="5.5" fill="currentColor" opacity="0.14" />
      <path
        d="M24 72c0-14 14-24 34-26 22-1 38 8 38 24 0 7-4 11-10 11H34c-6 0-10-3-10-9Z"
        fill="currentColor"
        opacity="0.4"
      />
      <path d="M24 72c0-14 14-24 34-26 22-1 38 8 38 24 0 7-4 11-10 11H34c-6 0-10-3-10-9Z" />
      <path
        d="M40 52l5 8-5 5 3 6M62 47l-2 9 6 5-3 9M82 54l-5 7 4 5"
        strokeWidth="1.6"
        stroke="var(--paper-page)"
      />
      <path d="M28 74c18 3 48 3 66 0" strokeWidth="1.1" opacity="0.6" />
      <path
        d="M44 40c-3-4 3-7 0-11s3-7 0-10M62 37c-3-4 3-7 0-11s3-7 0-10M78 41c-3-4 3-6 0-10"
        strokeWidth="1.2"
        opacity="0.5"
      />
      <path d="M98 81l3-6 6 2-2 5Z" fill="currentColor" opacity="0.4" />
      <path d="M98 81l3-6 6 2-2 5Z" />
    </>
  ),

  goat_butter: (
    <>
      <ellipse cx="62" cy="83" rx="42" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M52 28V10M45 11h14" strokeWidth="2.4" />
      <path d="M36 30h32l6 48c0 3-2 4-5 4H35c-3 0-5-1-5-4Z" fill="currentColor" opacity="0.16" />
      <path d="M36 30h32l6 48c0 3-2 4-5 4H35c-3 0-5-1-5-4Z" />
      <path d="M44 30l-2 52M52 31v51M60 30l2 52" strokeWidth="1" opacity="0.45" />
      <path d="M35 42h34M32 67h40" strokeWidth="2.4" />
      <ellipse cx="52" cy="30" rx="17" ry="4" fill="var(--paper-page)" />
      <ellipse cx="52" cy="30" rx="17" ry="4" />
      <path d="M52 28V22" strokeWidth="2.4" />
      <ellipse cx="94" cy="80" rx="14" ry="3" fill="var(--paper-page)" />
      <ellipse cx="94" cy="80" rx="14" ry="3" />
      <path d="M84 73l6-4h12v6l-6 4H84Z" fill="currentColor" opacity="0.2" />
      <path d="M84 73l6-4h12v6l-6 4H84ZM84 73h12l6-4M96 73v6" />
    </>
  ),

  bread_oven: (
    <>
      <ellipse cx="62" cy="83" rx="42" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M66 14h8v18h-8Z" fill="currentColor" opacity="0.2" />
      <path d="M66 32V14h8v18" />
      <path d="M70 10c-3-3 2-5-1-8M61 26c-3-3 2-5-1-8" strokeWidth="1.1" opacity="0.5" />
      <rect x="20" y="32" width="64" height="46" rx="3" fill="currentColor" opacity="0.15" />
      <rect x="20" y="32" width="64" height="46" rx="3" />
      <path
        d="M20 42h64M20 52h10M74 52h10M20 62h10M74 62h10M32 32v10M50 32v10M68 32v10"
        strokeWidth="1"
        opacity="0.45"
      />
      <path d="M34 78V60a18 12 0 0 1 36 0v18Z" fill="currentColor" opacity="0.32" />
      <path d="M34 78V60a18 12 0 0 1 36 0v18" />
      <path d="M40 74c1-8 23-8 24 0Z" fill="var(--paper-page)" />
      <path d="M40 74c1-8 23-8 24 0ZM47 69l4-3M53 68l4-3" strokeWidth="1.3" />
      <rect x="90" y="46" width="14" height="32" rx="7" fill="currentColor" opacity="0.2" />
      <rect x="90" y="46" width="14" height="32" rx="7" />
      <path d="M97 46v-8H84" strokeWidth="2" />
      <path d="M58 64c4-3 0-6 4-9M46 63c4-3 0-6 4-9" strokeWidth="1.1" stroke="var(--paper-page)" />
      <path d="M16 79h92" strokeWidth="2" />
    </>
  ),

  bread: (
    <>
      <ellipse cx="60" cy="83" rx="40" ry="5" fill="currentColor" opacity="0.12" />
      <path
        d="M18 66c0-14 14-24 34-24s34 10 34 22c0 9-6 14-12 14H28c-6 0-10-5-10-12Z"
        fill="currentColor"
        opacity="0.18"
      />
      <path d="M18 66c0-14 14-24 34-24s34 10 34 22c0 9-6 14-12 14H28c-6 0-10-5-10-12Z" />
      <path d="M30 52c5 3 8 8 8 13M44 46c5 4 8 9 8 15M60 45c5 4 7 9 7 14" strokeWidth="2" />
      <path d="M22 70c12 4 40 5 54 1" strokeWidth="1" opacity="0.5" />
      <path d="M74 82V58c0-8 6-12 13-12s13 4 13 12v24Z" fill="var(--paper-page)" />
      <path d="M74 82V58c0-8 6-12 13-12s13 4 13 12v24Z" />
      <path d="M77.5 82V58.5c0-6 4-9 9.5-9s9.5 3 9.5 9V82" strokeWidth="1" opacity="0.6" />
      <path d="M83 60h0M91 63h0M85 70h0M93 72h0M88 77h0M82 77h0" strokeWidth="2.2" opacity="0.45" />
    </>
  ),

  scythe: (
    <>
      <ellipse cx="56" cy="83" rx="40" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M88 10c-6 22-18 44-32 64" strokeWidth="5" />
      <path d="M88 10c-6 22-18 44-32 64" stroke="var(--paper-page)" strokeWidth="2" />
      <path d="M82 32l-12-3M70 54l-12-3" strokeWidth="3" />
      <path d="M58 70c-14-6-32-6-44 2 14-2 30-1 44 4Z" fill="currentColor" opacity="0.3" />
      <path d="M58 70c-14-6-32-6-44 2 14-2 30-1 44 4Z" />
      <path d="M54 72c-12-3-24-3-34 1" strokeWidth="1.1" stroke="var(--paper-page)" />
      <path d="M92 82V56M98 82V52M104 82V58" strokeWidth="1.2" />
      <path d="M92 56v-8M98 52v-8M104 58v-8" strokeWidth="3.2" strokeDasharray="0.1 2.4" />
    </>
  ),

  artificial_chocolate: (
    <>
      <ellipse cx="60" cy="83" rx="40" ry="5" fill="currentColor" opacity="0.12" />
      <g transform="rotate(-10 60 50)">
        <rect x="22" y="30" width="56" height="36" rx="2" fill="currentColor" opacity="0.34" />
        <rect x="22" y="30" width="56" height="36" rx="2" />
        <path d="M36 30v36M50 30v36M64 30v36M22 48h56" strokeWidth="1.6" />
        <path
          d="M25 45V33h8M39 45V33h8M53 45V33h8M25 63V51h8M39 63V51h8M53 63V51h8"
          strokeWidth="1"
          stroke="var(--paper-page)"
        />
        <path
          d="M66 26h32v44H66c3-4-3-7 0-11s-3-7 0-11-3-7 0-11-3-7 0-11Z"
          fill="var(--paper-page)"
        />
        <path
          d="M66 26h32v44H66c3-4-3-7 0-11s-3-7 0-11-3-7 0-11-3-7 0-11Z"
          fill="currentColor"
          opacity="0.1"
        />
        <path d="M66 26h32v44H66c3-4-3-7 0-11s-3-7 0-11-3-7 0-11-3-7 0-11Z" />
        <path d="M74 40h18M74 46h14M74 52h18" strokeWidth="1.1" opacity="0.6" />
      </g>
      <path d="M20 80l2-9 10 1-2 9Z" fill="currentColor" opacity="0.34" />
      <path d="M20 80l2-9 10 1-2 9Z" />
    </>
  ),

  bug_net: (
    <>
      <ellipse cx="62" cy="83" rx="36" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M62 30l32 50" strokeWidth="5" />
      <path d="M62 30l32 50" stroke="var(--paper-page)" strokeWidth="2" />
      <path d="M26 28c2 18 10 32 20 38 8-6 14-20 16-38" fill="currentColor" opacity="0.08" />
      <path d="M26 28c2 18 10 32 20 38 8-6 14-20 16-38" />
      <path
        d="M29 40c8 4 22 4 31 0M33 51c6 3 18 3 24 0M36 31l8 33M44 33v31M53 31l-6 33M30 34l20 30M60 34 42 64"
        strokeWidth="0.9"
        opacity="0.45"
      />
      <ellipse cx="44" cy="28" rx="18" ry="7" strokeWidth="2.2" />
      <path
        d="M90 24c-6-9-15-7-13 0 2 4 9 4 13 0ZM90 24c6-9 15-7 13 0-2 4-9 4-13 0ZM90 26c-4 4-8 7-10 5s2-6 10-5ZM90 26c4 4 8 7 10 5s-2-6-10-5Z"
        fill="currentColor"
        opacity="0.2"
      />
      <path d="M90 24c-6-9-15-7-13 0 2 4 9 4 13 0ZM90 24c6-9 15-7 13 0-2 4-9 4-13 0ZM90 26c-4 4-8 7-10 5s2-6 10-5ZM90 26c4 4 8 7 10 5s-2-6-10-5Z" />
      <path d="M90 20v10M90 20l-3-4M90 20l3-4" strokeWidth="1.4" />
    </>
  ),

  gum_syrup: (
    <>
      <ellipse cx="60" cy="83" rx="30" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M36 52h48v24c0 4-2 6-6 6H42c-4 0-6-2-6-6Z" fill="currentColor" opacity="0.28" />
      <path d="M52 20h16v12c10 3 16 10 16 20v24c0 4-2 6-6 6H42c-4 0-6-2-6-6V52c0-10 6-17 16-20Z" />
      <path d="M36 52c8-2 40-2 48 0" strokeWidth="1.1" />
      <rect x="53" y="11" width="14" height="10" rx="1.5" fill="currentColor" opacity="0.2" />
      <rect x="53" y="11" width="14" height="10" rx="1.5" />
      <path d="M68 25c3 1 3 4 3 7v6a2 2 0 0 1-4 0v-5" fill="currentColor" opacity="0.3" />
      <rect x="45" y="58" width="30" height="16" rx="1.5" fill="var(--paper-page)" />
      <rect x="45" y="58" width="30" height="16" rx="1.5" />
      <path d="M60 72V61" strokeWidth="1" />
      <path
        d="M60 63c-3 0-4 2-4 3 3 0 4-1 4-3ZM60 63c3 0 4 2 4 3-3 0-4-1-4-3ZM60 67c-3 0-4 2-4 3 3 0 4-1 4-3ZM60 67c3 0 4 2 4 3-3 0-4-1-4-3Z"
        fill="currentColor"
        opacity="0.5"
      />
      <path d="M40 56v18" stroke="var(--paper-page)" strokeWidth="2" />
    </>
  ),

  yogurt: (
    <>
      <ellipse cx="60" cy="83" rx="30" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M68 38 88 12" strokeWidth="3" />
      <path d="M34 44h52l-4 32c0 4-3 6-7 6H45c-4 0-7-2-7-6Z" fill="currentColor" opacity="0.15" />
      <path d="M34 44h52l-4 32c0 4-3 6-7 6H45c-4 0-7-2-7-6ZM35 51h50" />
      <path
        d="M36 44c1-8 12-12 24-12 4-6 10-8 14-4-3 1-4 3-4 5 8 2 14 6 14 11Z"
        fill="var(--paper-page)"
      />
      <path d="M36 44c1-8 12-12 24-12 4-6 10-8 14-4-3 1-4 3-4 5 8 2 14 6 14 11" />
      <path d="M44 40c6-3 16-3 24 0M56 35c4-1 9-1 13 1" strokeWidth="1.1" opacity="0.5" />
      <path
        d="M46 62h0M54 66h0M62 62h0M70 66h0M78 62h0M50 72h0M66 72h0"
        strokeWidth="2.2"
        opacity="0.4"
      />
    </>
  ),

  calpico: (
    <>
      <ellipse cx="60" cy="83" rx="30" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M52 40 44 10" strokeWidth="2.6" />
      <path d="M35 38h50l-4 40c0 3-2 4-5 4H44c-3 0-5-1-5-4Z" fill="currentColor" opacity="0.08" />
      <path d="M34 30h52l-5 48c0 3-2 4-5 4H44c-3 0-5-1-5-4Z" />
      <path d="M35 38h50" strokeWidth="1.1" opacity="0.7" />
      <path d="M41 40l8-2 2 8-8 2ZM60 41h9v8h-9Z" strokeWidth="1.1" opacity="0.7" />
      <path
        d="M46 56h0M58 56h0M70 56h0M52 65h0M64 65h0M76 65h0M46 74h0M58 74h0M70 74h0M78 46h0"
        strokeWidth="5"
        opacity="0.32"
      />
      <circle cx="84" cy="28" r="8.5" fill="var(--paper-page)" />
      <circle cx="84" cy="28" r="8.5" />
      <circle cx="84" cy="28" r="6" strokeWidth="1" opacity="0.6" />
      <path
        d="M84 22v12M78 28h12M79.8 23.8l8.4 8.4M88.2 23.8l-8.4 8.4"
        strokeWidth="0.9"
        opacity="0.55"
      />
    </>
  ),

  wort: (
    <>
      <ellipse cx="58" cy="83" rx="38" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M28 62l-2 20M60 62l2 20" />
      <path d="M22 28h44l-4 34H26Z" fill="currentColor" opacity="0.15" />
      <path d="M22 28h44l-4 34H26Z" />
      <path d="M23 34c6 2 36 2 42 0" strokeWidth="1.2" />
      <path d="M30 31h0M36 32h0M43 31h0M50 32h0M57 31h0" strokeWidth="2.4" opacity="0.6" />
      <path d="M23.5 42h41M25 54h38" strokeWidth="2.2" />
      <path d="M34 50v-6M44 50v-6M54 50v-6" strokeWidth="1" opacity="0.45" />
      <path d="M36 23c-3-3 2-5-1-8M50 23c-3-3 2-5-1-8" strokeWidth="1.1" opacity="0.5" />
      <path d="M62 57h16v4" strokeWidth="2.4" />
      <path d="M78 63v8" strokeWidth="2" opacity="0.55" />
      <path d="M67 72h24l-2 10H69Z" fill="currentColor" opacity="0.3" />
      <path d="M66 70h26l-3 12H69ZM66 70c-2-6 2-10 13-10s15 4 13 10" />
    </>
  ),

  beer: (
    <>
      <ellipse cx="60" cy="83" rx="30" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M34 44h40v32c0 3-2 5-5 5H39c-3 0-5-2-5-5Z" fill="currentColor" opacity="0.26" />
      <path d="M34 38v38c0 3 2 5 5 5h30c3 0 5-2 5-5V38" />
      <path d="M74 44h8a6 6 0 0 1 6 6v14a6 6 0 0 1-6 6h-8M74 50h6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-6" />
      <path d="M44 50v24M54 50v24M64 50v24" strokeWidth="1" opacity="0.4" />
      <path d="M40 66h0M49 58h0M59 70h0M68 62h0" strokeWidth="2" stroke="var(--paper-page)" />
      <path
        d="M31 40c-3-6 2-11 7-9 1-5 8-7 12-3 3-4 10-4 13 0 4-3 11-1 11 5 4 1 5 6 2 8-1 3-4 3-5 1v6c0 2-3 2-3 0v-4H34c-2 0-3-2-3-4Z"
        fill="var(--paper-page)"
      />
      <path d="M31 40c-3-6 2-11 7-9 1-5 8-7 12-3 3-4 10-4 13 0 4-3 11-1 11 5 4 1 5 6 2 8-1 3-4 3-5 1v6c0 2-3 2-3 0v-4H34c-2 0-3-2-3-4Z" />
      <path d="M40 37c3-2 6-2 8 0M56 34c3-2 6-2 8 0" strokeWidth="1" opacity="0.5" />
    </>
  ),

  matcha_beer: (
    <>
      <ellipse cx="60" cy="83" rx="40" ry="5" fill="currentColor" opacity="0.12" />
      <path
        d="M45 24h26l-5 48c-.5 2-2 3-4 3h-8c-2 0-3.5-1-4-3Z"
        fill="currentColor"
        opacity="0.3"
      />
      <path d="M44 14l6 58c.5 2 2 3 4 3h8c2 0 3.5-1 4-3l6-58" />
      <path d="M50 75h16l2 5H48Z" fill="currentColor" opacity="0.2" />
      <path d="M50 75h16l2 5H48Z" />
      <path
        d="M44 14c0-4 6-6 14-6s14 2 14 6l-1 10c-3-2-6 2-9 0s-6 2-9 0-5 2-8 0Z"
        fill="var(--paper-page)"
      />
      <path d="M44 14c0-4 6-6 14-6s14 2 14 6l-1 10c-3-2-6 2-9 0s-6 2-9 0-5 2-8 0Z" />
      <path
        d="M52 36h0M61 42h0M55 50h0M62 58h0M56 64h0"
        strokeWidth="1.8"
        stroke="var(--paper-page)"
      />
      <path d="M92 38v18" strokeWidth="3.6" />
      <path d="M84 80c0-10 3-17 8-24 5 7 8 14 8 24Z" fill="currentColor" opacity="0.14" />
      <path
        d="M84 80c0-10 3-17 8-24 5 7 8 14 8 24ZM88 80c0-8 2-14 4-24M96 80c0-8-2-14-4-24M92 80V56"
        strokeWidth="1.3"
      />
      <path d="M18 80c2-8 10-12 18-10-2 8-10 12-18 10Z" fill="currentColor" opacity="0.24" />
      <path d="M18 80c2-8 10-12 18-10-2 8-10 12-18 10ZM19 79l15-8" strokeWidth="1.3" />
    </>
  ),

  two_side_sunshine: (
    <>
      <ellipse cx="60" cy="83" rx="24" ry="4.5" fill="currentColor" opacity="0.12" />
      <path
        d="M38.5 42h43c-3 11-10 18-21.5 18S41.5 53 38.5 42Z"
        fill="currentColor"
        opacity="0.34"
      />
      <path
        d="M36.2 30h47.6c-.3 4-1 8-2.3 12H38.5c-1.3-4-2-8-2.3-12Z"
        fill="currentColor"
        opacity="0.12"
      />
      <path d="M36 24h48c0 22-8 36-24 36S36 46 36 24ZM60 60v14M46 80c0-4 6-6 14-6s14 2 14 6Z" />
      <path d="M36.2 30h47.6M38.5 42h43" strokeWidth="1" opacity="0.7" />
      <circle cx="84" cy="22" r="8" fill="var(--paper-page)" />
      <circle cx="84" cy="22" r="8" />
      <path d="M84 15v14M77 22h14M79 17l10 10M89 17 79 27" strokeWidth="0.9" opacity="0.55" />
      <path
        d="M84 10V6M84 34v4M72 22h-4M96 22h4M75.5 13.5l-2.8-2.8M92.5 13.5l2.8-2.8M92.5 30.5l2.8 2.8"
        strokeWidth="1.4"
      />
    </>
  ),

  grenadine_tonic: (
    <>
      <ellipse cx="60" cy="83" rx="24" ry="4.5" fill="currentColor" opacity="0.12" />
      <path d="M68 8 64 44" strokeWidth="1.8" />
      <path d="M44 56h32v20c0 3-2 5-5 5H49c-3 0-5-2-5-5Z" fill="currentColor" opacity="0.4" />
      <path d="M44 44h32v12H44Z" fill="currentColor" opacity="0.16" />
      <path d="M44 14v62c0 3 2 5 5 5h22c3 0 5-2 5-5V14" />
      <path d="M44 20h32" strokeWidth="1" opacity="0.6" />
      <path d="M49 24l8-2 2 8-8 2ZM62 28h9v8h-9Z" strokeWidth="1.2" />
      <path
        d="M52 40h0M67 42h0M57 48h0M70 52h0M49 52h0M62 38h0M58 60h0M66 68h0"
        strokeWidth="2"
        opacity="0.5"
      />
      <path d="M33 13a9 9 0 0 0 18 0Z" fill="var(--paper-page)" />
      <path d="M33 13a9 9 0 0 0 18 0Z" fill="currentColor" opacity="0.14" />
      <path d="M33 13a9 9 0 0 0 18 0ZM42 13v8M42 13l-6 5M42 13l6 5" strokeWidth="1.3" />
    </>
  ),

  piquant_cinderella: (
    <>
      <ellipse cx="62" cy="83" rx="38" ry="4.5" fill="currentColor" opacity="0.12" />
      <path d="M27.5 26h45L50 52Z" fill="currentColor" opacity="0.24" />
      <path d="M38 13l14 24" strokeWidth="1.3" />
      <path d="M24 22h52L50 52ZM50 52v22" />
      <ellipse cx="50" cy="76.5" rx="12" ry="3" fill="var(--paper-page)" />
      <ellipse cx="50" cy="76.5" rx="12" ry="3" />
      <circle cx="37" cy="16" r="4.5" fill="currentColor" opacity="0.4" />
      <circle cx="37" cy="16" r="4.5" />
      <path
        d="M43 30h0M53 32h0M48 39h0M58 28h0M51 45h0"
        strokeWidth="1.8"
        stroke="var(--paper-page)"
      />
      <path
        d="M90 34h8v6c3 2 4 5 4 9v28c0 3-2 4-4 4h-8c-2 0-4-1-4-4V49c0-4 1-7 4-9Z"
        fill="currentColor"
        opacity="0.2"
      />
      <path d="M90 34h8v6c3 2 4 5 4 9v28c0 3-2 4-4 4h-8c-2 0-4-1-4-4V49c0-4 1-7 4-9ZM86 52h16M86 70h16M94 34v-5" />
      <circle cx="94" cy="27" r="2.6" fill="currentColor" />
      <path d="M78 81h0M73 80h0M81 78h0" strokeWidth="2.4" />
    </>
  ),

  spicy_cola: (
    <>
      <ellipse cx="60" cy="83" rx="24" ry="4.5" fill="currentColor" opacity="0.12" />
      <path d="M62 24l8-17h7" strokeWidth="2.6" />
      <path d="M38 30h44l-5 50c0 1-1 2-2 2H45c-1 0-2-1-2-2Z" fill="currentColor" opacity="0.14" />
      <path d="M38 30h44l-5 50c0 1-1 2-2 2H45c-1 0-2-1-2-2ZM39 38h42M42.4 72h35.2" />
      <path d="M35 30h50v-3c0-3-3-6-6-6H41c-3 0-6 3-6 6Z" fill="var(--paper-page)" />
      <path d="M35 30h50v-3c0-3-3-6-6-6H41c-3 0-6 3-6 6Z" fill="currentColor" opacity="0.24" />
      <path d="M35 30h50v-3c0-3-3-6-6-6H41c-3 0-6 3-6 6Z" />
      <path
        d="M48 48c10-2 20 4 22 14 1 5-1 9-3 11-1-8-7-14-19-16-3 0-3-8 0-9Z"
        fill="currentColor"
        opacity="0.4"
      />
      <path d="M48 48c10-2 20 4 22 14 1 5-1 9-3 11-1-8-7-14-19-16-3 0-3-8 0-9ZM48 48c-1 3-1 6 0 9M47 52c-4-1-6-4-6-7" />
      <path d="M53 51c6 0 11 4 13 9" strokeWidth="1.3" stroke="var(--paper-page)" />
      <path
        d="M22 44c3 3-2 6 1 9s-2 6 1 9M96 44c3 3-2 6 1 9s-2 6 1 9"
        strokeWidth="1.3"
        opacity="0.6"
      />
    </>
  ),

  tea_latte: (
    <>
      <ellipse cx="58" cy="83" rx="26" ry="4.5" fill="currentColor" opacity="0.12" />
      <path d="M52 28 46 8" strokeWidth="4" />
      <path d="M52 28 46 8" stroke="var(--paper-page)" strokeWidth="1.4" />
      <path d="M38.6 28h38.8l-1.2 14H39.8Z" fill="currentColor" opacity="0.24" />
      <path d="M39.8 42h36.4l-1.2 12H41Z" fill="currentColor" opacity="0.05" />
      <path
        d="M41 54h34l-.8 10c0 4-3 6-6 6H47.8c-3 0-6-2-6-6Z"
        fill="currentColor"
        opacity="0.42"
      />
      <path d="M38 22h40l-3 42c0 4-3 6-6 6H47c-3 0-6-2-6-6ZM58 70v6M46 80c0-3 5-4 12-4s12 1 12 4Z" />
      <path d="M38.6 28h38.8M39.8 42h36.4M41 54h34" strokeWidth="1" opacity="0.7" />
      <path d="M77 30h5a7 7 0 0 1 7 7v12a7 7 0 0 1-7 7h-6" strokeWidth="2.6" />
    </>
  ),

  gator_burger: (
    <>
      <ellipse cx="60" cy="83" rx="40" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M60 22V8l12 3-12 3" strokeWidth="1.4" />
      <path d="M26 44c0-16 16-24 34-24s34 8 34 24Z" fill="currentColor" opacity="0.16" />
      <path d="M26 44c0-16 16-24 34-24s34 8 34 24Z" />
      <path
        d="M44 30h1.5M56 27h1.5M68 29h1.5M78 35h1.5M50 37h1.5M64 36h1.5M38 38h1.5"
        strokeWidth="1.8"
        opacity="0.55"
      />
      <path
        d="M24 47c4 4 8-3 12 1s8-3 12 1 8-3 12 1 8-3 12 1 8-3 12 1 8-3 12-2"
        strokeWidth="1.6"
      />
      <rect x="24" y="51" width="72" height="9" rx="4.5" fill="currentColor" opacity="0.42" />
      <rect x="24" y="51" width="72" height="9" rx="4.5" />
      <rect x="24" y="62" width="72" height="9" rx="4.5" fill="currentColor" opacity="0.42" />
      <rect x="24" y="62" width="72" height="9" rx="4.5" />
      <path
        d="M31 55.5l4 2 4-2 4 2 4-2 4 2 4-2 4 2 4-2 4 2 4-2 4 2 4-2 4 2 4-2 4 2M31 66.5l4 2 4-2 4 2 4-2 4 2 4-2 4 2 4-2 4 2 4-2 4 2 4-2 4 2 4-2 4 2"
        strokeWidth="1"
        stroke="var(--paper-page)"
      />
      <path d="M26 73h68c0 5-4 9-10 9H36c-6 0-10-4-10-9Z" fill="currentColor" opacity="0.16" />
      <path d="M26 73h68c0 5-4 9-10 9H36c-6 0-10-4-10-9Z" />
    </>
  ),

  ice_cream: (
    <>
      <ellipse cx="62" cy="83" rx="30" ry="4.5" fill="currentColor" opacity="0.12" />
      <path d="M44 44h32L60 82Z" fill="currentColor" opacity="0.18" />
      <path d="M44 44h32L60 82Z" />
      <path
        d="M45.6 47.8 68 63M50.4 59.2 63.2 74.4M54 44l17.2 11.4M74.4 47.8 52 63M69.6 59.2 56.8 74.4M66 44 48.8 55.4"
        strokeWidth="1"
        opacity="0.55"
      />
      <path
        d="M40 46c-4-2-4-8 0-10 0-10 9-18 20-18s20 8 20 18c4 2 4 8 0 10-4 2-6-2-10 0s-6-2-10 0-6-2-10 0-6-2-10 0Z"
        fill="var(--paper-page)"
      />
      <path
        d="M40 46c-4-2-4-8 0-10 0-10 9-18 20-18s20 8 20 18c4 2 4 8 0 10-4 2-6-2-10 0s-6-2-10 0-6-2-10 0-6-2-10 0Z"
        fill="currentColor"
        opacity="0.06"
      />
      <path d="M40 46c-4-2-4-8 0-10 0-10 9-18 20-18s20 8 20 18c4 2 4 8 0 10-4 2-6-2-10 0s-6-2-10 0-6-2-10 0-6-2-10 0Z" />
      <path
        d="M50 28h0M58 24h0M66 30h0M54 36h0M70 38h0M46 38h0M62 40h0"
        strokeWidth="1.8"
        opacity="0.6"
      />
      <path d="M44 26c3-3 7-5 11-5" strokeWidth="1.1" opacity="0.5" />
      <path d="M74 80c8-1 16-5 22-12" strokeWidth="2.6" />
      <path d="M96 68l3-3" strokeWidth="1.2" />
    </>
  ),

  millstone: (
    <>
      <ellipse cx="60" cy="83" rx="40" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M24 62v10c0 5 16 9 36 9s36-4 36-9V62Z" fill="currentColor" opacity="0.24" />
      <path d="M24 62v10c0 5 16 9 36 9s36-4 36-9V62" />
      <ellipse cx="60" cy="62" rx="36" ry="9" fill="var(--paper-page)" />
      <ellipse cx="60" cy="62" rx="36" ry="9" />
      <path d="M32 48v10c0 4 13 7 28 7s28-3 28-7V48Z" fill="var(--paper-page)" />
      <path d="M32 48v10c0 4 13 7 28 7s28-3 28-7V48Z" fill="currentColor" opacity="0.16" />
      <path d="M32 48v10c0 4 13 7 28 7s28-3 28-7V48" />
      <ellipse cx="60" cy="48" rx="28" ry="7" fill="var(--paper-page)" />
      <ellipse cx="60" cy="48" rx="28" ry="7" />
      <ellipse cx="60" cy="48" rx="5" ry="2" fill="currentColor" opacity="0.5" />
      <path
        d="M38 47l10 1M44 52l9-1.5M72 45l9 1.5M68 52l9-1M38 72l6 1M56 75h8M76 73l6-1"
        strokeWidth="1"
        opacity="0.5"
      />
      <path d="M82 48V28" strokeWidth="4.6" />
      <path d="M82 48V28" stroke="var(--paper-page)" strokeWidth="1.8" />
      <path d="M60 42h0M58.5 36h0M61 31h0M59 25h0" strokeWidth="2.4" />
      <path d="M90 82c3-7 12-8 18 0Z" fill="currentColor" opacity="0.22" />
      <path d="M90 82c3-7 12-8 18 0M96 77h0M101 78h0" strokeWidth="1.2" />
    </>
  ),

  olive_oil: (
    <>
      <ellipse cx="58" cy="83" rx="40" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M45 50h30v26c0 3-2 5-5 5H50c-3 0-5-2-5-5Z" fill="currentColor" opacity="0.26" />
      <path d="M55 22h10v10c7 4 10 10 10 18v26c0 3-2 5-5 5H50c-3 0-5-2-5-5V50c0-8 3-14 10-18Z" />
      <path d="M45 50h30" strokeWidth="1.1" />
      <rect x="55.5" y="13" width="9" height="9" rx="2" fill="currentColor" opacity="0.32" />
      <rect x="55.5" y="13" width="9" height="9" rx="2" />
      <path d="M50 56v18" stroke="var(--paper-page)" strokeWidth="2" />
      <path d="M12 56c10 2 18 8 24 18" strokeWidth="1.4" />
      <path
        d="M18 57c3-6 9-8 14-6-3 5-9 7-14 6ZM26 62c1-6 6-10 11-10-1 6-6 9-11 10ZM16 60c-1 6 2 10 6 12 1-5-2-10-6-12Z"
        fill="currentColor"
        opacity="0.2"
      />
      <path
        d="M18 57c3-6 9-8 14-6-3 5-9 7-14 6ZM26 62c1-6 6-10 11-10-1 6-6 9-11 10ZM16 60c-1 6 2 10 6 12 1-5-2-10-6-12Z"
        strokeWidth="1.2"
      />
      <ellipse cx="30" cy="74" rx="4" ry="5.5" fill="currentColor" opacity="0.42" />
      <ellipse cx="30" cy="74" rx="4" ry="5.5" />
      <ellipse cx="38" cy="77" rx="4" ry="5.5" fill="currentColor" opacity="0.42" />
      <ellipse cx="38" cy="77" rx="4" ry="5.5" />
      <path
        d="M92 46c-4 6-6 9-6 12a6 6 0 0 0 12 0c0-3-2-6-6-12Z"
        fill="currentColor"
        opacity="0.26"
      />
      <path d="M92 46c-4 6-6 9-6 12a6 6 0 0 0 12 0c0-3-2-6-6-12Z" />
    </>
  ),

  archimedes_screw: (
    <>
      <ellipse cx="60" cy="83" rx="40" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M52 82l8-30 8 30" />
      <path d="M8 80c5-3 10 3 15 0s10 3 15 0" strokeWidth="1.3" />
      <g transform="rotate(-30 60 50)">
        <path d="M20 40h80v20H20Z" fill="var(--paper-page)" />
        <path d="M20 40h80v20H20Z" fill="currentColor" opacity="0.1" />
        <path
          d="M34 40l-8 20M44 40l-8 20M54 40l-8 20M64 40l-8 20M74 40l-8 20M84 40l-8 20M94 40l-8 20"
          strokeWidth="1"
          opacity="0.3"
        />
        <path
          d="M26 40l8 20M36 40l8 20M46 40l8 20M56 40l8 20M66 40l8 20M76 40l8 20M86 40l8 20"
          strokeWidth="1.6"
        />
        <path d="M20 40h80M20 60h80" />
        <ellipse cx="20" cy="50" rx="3.5" ry="10" fill="var(--paper-page)" />
        <ellipse cx="20" cy="50" rx="3.5" ry="10" />
        <ellipse cx="100" cy="50" rx="3.5" ry="10" fill="currentColor" opacity="0.2" />
        <ellipse cx="100" cy="50" rx="3.5" ry="10" />
        <path d="M8 50h10M104 50h8v-9h6" strokeWidth="2.4" />
      </g>
      <path d="M98 36c2 4 2 8 1 12M94 38c1 3 1 6 0 9" strokeWidth="1.3" opacity="0.6" />
    </>
  ),

  phosphorite: (
    <>
      <ellipse cx="60" cy="83" rx="42" ry="5" fill="currentColor" opacity="0.12" />
      <path
        d="M20 80c-2-12 4-22 14-28 6-12 18-18 30-16 12 2 22 10 26 22 6 6 10 14 8 22Z"
        fill="currentColor"
        opacity="0.14"
      />
      <path
        d="M24 60c12-3 24 1 38-2s22 0 30 2l6 8c-8 1-22-1-30 0-16 4-32-2-46 2Z"
        fill="currentColor"
        opacity="0.2"
      />
      <path d="M20 80c-2-12 4-22 14-28 6-12 18-18 30-16 12 2 22 10 26 22 6 6 10 14 8 22Z" />
      <path
        d="M22 70c14-4 30 2 46-2s22 2 30 0M24 60c12-3 24 1 38-2s22 0 30 2M36 48c8-2 18 0 28-2 6 0 12 1 18 3"
        strokeWidth="1.2"
        opacity="0.65"
      />
      <path
        d="M40 64h0M56 63h0M78 64h0M46 76h0M70 75h0M50 54h0M72 53h0M36 76h0"
        strokeWidth="2.6"
        opacity="0.5"
      />
      <path d="M62 37c0-7-1-11-3-15" strokeWidth="1.4" />
      <path
        d="M59 25c-6-3-10-2-13 1 5 3 9 2 13-1ZM60 29c5-5 10-5 14-3-4 4-9 5-14 3Z"
        fill="currentColor"
        opacity="0.22"
      />
      <path
        d="M59 25c-6-3-10-2-13 1 5 3 9 2 13-1ZM60 29c5-5 10-5 14-3-4 4-9 5-14 3Z"
        strokeWidth="1.3"
      />
    </>
  ),

  rice_transplanter: (
    <>
      <ellipse cx="58" cy="83" rx="42" ry="4.5" fill="currentColor" opacity="0.1" />
      <path
        d="M12 79c6-2 12 2 18 0s12 2 18 0 12 2 18 0 12 2 18 0 12 2 18 0"
        strokeWidth="1.2"
        opacity="0.6"
      />
      <path d="M22 37 12 23H7" strokeWidth="2.2" />
      <path d="M40 46l-4 20M52 51l-4 16" strokeWidth="1.4" />
      <path d="M28 67h36" strokeWidth="2.6" />
      <path d="M20 30l42 16v7L20 37Z" fill="currentColor" opacity="0.22" />
      <path d="M20 30l42 16v7L20 37Z" />
      <path
        d="M24 31.5v-6M29 33.4v-6M34 35.3v-6M39 37.2v-6M44 39.1v-6M49 41v-6M54 42.9v-6M59 44.8v-6"
        strokeWidth="1.2"
      />
      <rect x="62" y="32" width="26" height="18" rx="3" fill="currentColor" opacity="0.2" />
      <rect x="62" y="32" width="26" height="18" rx="3" />
      <path d="M66 38h18M66 43h18" strokeWidth="1" opacity="0.5" />
      <circle cx="75" cy="64" r="13" fill="var(--paper-page)" />
      <circle cx="75" cy="64" r="13" />
      <path
        d="M75 51v26M62 64h26M65.8 54.8l18.4 18.4M84.2 54.8 65.8 73.2"
        strokeWidth="1.2"
        opacity="0.65"
      />
      <circle cx="75" cy="64" r="3" fill="currentColor" />
      <path
        d="M22 79c-1-4-3-6-5-7M22 79c0-5 1-7 3-9M22 79c1-3 3-5 6-6M38 79c-1-4-3-6-5-7M38 79c0-5 1-7 3-9M38 79c1-3 3-5 6-6M100 79c-1-4-3-6-5-7M100 79c0-5 1-7 3-9"
        strokeWidth="1.2"
      />
    </>
  ),

  rice_harvester: (
    <>
      <ellipse cx="58" cy="83" rx="44" ry="4.5" fill="currentColor" opacity="0.12" />
      <path d="M86 32l12-12h4" strokeWidth="3" />
      <rect x="66" y="28" width="22" height="14" fill="currentColor" opacity="0.2" />
      <rect x="66" y="28" width="22" height="14" />
      <path d="M70 26h0M76 25h0M82 26h0" strokeWidth="2.4" />
      <rect x="40" y="42" width="54" height="24" fill="currentColor" opacity="0.14" />
      <rect x="40" y="42" width="54" height="24" />
      <path d="M42 20h18v22H42Z" fill="var(--paper-page)" />
      <path d="M42 20h18v22H42Z" />
      <path d="M45 24h12v9H45Z" fill="currentColor" opacity="0.22" />
      <path d="M40 56H22l-6 10h24Z" fill="currentColor" opacity="0.24" />
      <path d="M40 56H22l-6 10h24Z" />
      <path d="M24 48l16-2" strokeWidth="1.6" />
      <circle cx="24" cy="48" r="9" fill="var(--paper-page)" />
      <circle cx="24" cy="48" r="9" />
      <path
        d="M24 39v18M15 48h18M17.6 41.6l12.8 12.8M30.4 41.6 17.6 54.4"
        strokeWidth="1"
        opacity="0.65"
      />
      <rect x="34" y="66" width="62" height="14" rx="7" fill="currentColor" opacity="0.28" />
      <rect x="34" y="66" width="62" height="14" rx="7" />
      <path
        d="M42 73h0M54 73h0M66 73h0M78 73h0M89 73h0"
        strokeWidth="5"
        stroke="var(--paper-page)"
      />
      <path d="M98 54l6 4M98 60l7 2" strokeWidth="1" opacity="0.55" />
    </>
  ),

  cigarette: (
    <>
      <ellipse cx="60" cy="84" rx="38" ry="4" fill="currentColor" opacity="0.12" />
      <path d="M24 70c0 7 16 12 36 12s36-5 36-12Z" fill="currentColor" opacity="0.18" />
      <path d="M24 70c0 7 16 12 36 12s36-5 36-12" />
      <ellipse cx="60" cy="70" rx="36" ry="8" fill="var(--paper-page)" />
      <ellipse cx="60" cy="70" rx="36" ry="8" />
      <ellipse cx="60" cy="71" rx="26" ry="5" fill="currentColor" opacity="0.22" />
      <g transform="rotate(-18 66 56)">
        <rect x="34" y="52" width="64" height="8" rx="1.5" fill="var(--paper-page)" />
        <rect x="34" y="52" width="18" height="8" fill="currentColor" opacity="0.3" />
        <rect x="94" y="52" width="4" height="8" fill="currentColor" opacity="0.45" />
        <rect x="34" y="52" width="64" height="8" rx="1.5" />
        <path d="M52 52v8M94 52v8" strokeWidth="1.2" />
      </g>
      <path d="M98 42c-4-5 4-9 0-14s4-9 0-14" strokeWidth="1.3" opacity="0.55" />
    </>
  ),

  chewable_cigarettes: (
    <>
      <ellipse cx="58" cy="83" rx="40" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M30 42l4-16h40l-4 16Z" fill="currentColor" opacity="0.1" />
      <path d="M30 42l4-16h40l-4 16" />
      <path
        d="M36 30h8v14h-8ZM46 24l2 2 2-2 2 2 2-2v20h-8ZM56 32h8v12h-8Z"
        fill="var(--paper-page)"
      />
      <path
        d="M36 30h8v5h-8ZM46 24l2 2 2-2 2 2 2-2v5h-8ZM56 32h8v5h-8Z"
        fill="currentColor"
        opacity="0.3"
      />
      <path d="M36 30h8v14h-8ZM46 24l2 2 2-2 2 2 2-2v20h-8ZM56 32h8v12h-8Z" strokeWidth="1.4" />
      <path d="M30 42h40v38H30Z" fill="var(--paper-page)" />
      <path d="M30 42h40v38H30Z" fill="currentColor" opacity="0.14" />
      <path d="M30 42h40v38H30Z" />
      <path d="M36 56h28M36 63h20M36 70h24" strokeWidth="1" opacity="0.5" />
      <circle cx="92" cy="32" r="12" fill="var(--paper-page)" />
      <path
        d="M92 24c3 4 5 6 5 10a5 5 0 0 1-10 0c0-4 3-6 5-10Z"
        fill="currentColor"
        opacity="0.22"
      />
      <path d="M92 24c3 4 5 6 5 10a5 5 0 0 1-10 0c0-4 3-6 5-10Z" strokeWidth="1.3" />
      <circle cx="92" cy="32" r="12" strokeWidth="2.2" />
      <path d="M83.5 23.5l17 17" strokeWidth="2.2" />
      <path d="M76 76l20-6 1.5 5-20 6Z" fill="var(--paper-page)" />
      <path d="M76 76l20-6 1.5 5-20 6ZM90.5 71.6l1.5 5" strokeWidth="1.4" />
    </>
  ),

  tractor: (
    <>
      <ellipse cx="60" cy="83" rx="42" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M80 44V28" strokeWidth="2.6" />
      <path d="M80 23c-3-3 2-5-1-8M86 19c-3-2 2-5-1-7" strokeWidth="1.1" opacity="0.5" />
      <path d="M33 20h22v26H33Z" fill="currentColor" opacity="0.08" />
      <path d="M30 18h28" strokeWidth="2.8" />
      <path d="M33 18v30M55 18v26" strokeWidth="1.8" />
      <path d="M48 42l5-8" strokeWidth="1.6" />
      <path d="M52 44h38c3 0 5 2 5 5v15H52Z" fill="currentColor" opacity="0.18" />
      <path d="M52 44h38c3 0 5 2 5 5v15H52Z" />
      <path d="M89 50h6M89 54h6M89 58h6M62 50h20" strokeWidth="1" opacity="0.55" />
      <circle cx="38" cy="64" r="18" fill="var(--paper-page)" />
      <circle cx="38" cy="64" r="16.5" strokeWidth="3.5" strokeDasharray="3 3.4" />
      <circle cx="38" cy="64" r="15" />
      <circle cx="38" cy="64" r="8" fill="currentColor" opacity="0.22" />
      <circle cx="38" cy="64" r="8" />
      <circle cx="38" cy="64" r="2.6" fill="currentColor" />
      <path d="M16 62a22 22 0 0 1 44 0" strokeWidth="2.4" />
      <circle cx="86" cy="72" r="10" fill="var(--paper-page)" />
      <circle cx="86" cy="72" r="10" />
      <circle cx="86" cy="72" r="5" fill="currentColor" opacity="0.22" />
      <circle cx="86" cy="72" r="1.8" fill="currentColor" />
    </>
  ),

  fake_blood: (
    <>
      <ellipse cx="58" cy="83" rx="36" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M22 34l26-6 8 34-26 6Z" fill="currentColor" opacity="0.3" />
      <path d="M22 34l26-6 8 34-26 6ZM23.4 40l26-6" />
      <path d="M44 34h36v40c0 3-2 5-5 5H49c-3 0-5-2-5-5Z" fill="var(--paper-page)" />
      <path
        d="M44 50c10-3 26 3 36 0v24c0 3-2 5-5 5H49c-3 0-5-2-5-5Z"
        fill="currentColor"
        opacity="0.42"
      />
      <path d="M44 34h36v40c0 3-2 5-5 5H49c-3 0-5-2-5-5ZM44 41h36" />
      <path
        d="M48 34v7M52 34v7M56 34v7M60 34v7M64 34v7M68 34v7M72 34v7M76 34v7"
        strokeWidth="1"
        opacity="0.5"
      />
      <path d="M49 56v14" stroke="var(--paper-page)" strokeWidth="2" />
      <path
        d="M92 52c-3 5-5 8-5 11a5 5 0 0 0 10 0c0-3-2-6-5-11Z"
        fill="currentColor"
        opacity="0.42"
      />
      <path d="M92 52c-3 5-5 8-5 11a5 5 0 0 0 10 0c0-3-2-6-5-11Z" />
      <ellipse cx="92" cy="80" rx="9" ry="2.2" fill="currentColor" opacity="0.42" />
    </>
  ),
};
