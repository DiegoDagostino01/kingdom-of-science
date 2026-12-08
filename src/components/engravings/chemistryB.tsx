import type { ReactNode } from 'react';

export const ENGRAVINGS: Record<string, ReactNode> = {
  bluff_bullet: (
    <>
      <ellipse cx="60" cy="82" rx="30" ry="5" fill="currentColor" opacity="0.12" />
      <path
        d="M60 11L63 22L72 15L69 26L81 24L72 32L83 37L71 39L77 49L66 44L66 56L60 46L54 56L54 44L43 49L49 39L37 37L48 32L39 24L51 26L48 15L57 22Z"
        fill="currentColor"
        opacity="0.12"
      />
      <path d="M60 11L63 22L72 15L69 26L81 24L72 32L83 37L71 39L77 49L66 44L66 56L60 46L54 56L54 44L43 49L49 39L37 37L48 32L39 24L51 26L48 15L57 22Z" />
      <path
        d="M64 26L64 32L70 32L65 37L69 42L63 41L61 47L58 41L52 44L55 38L49 35L55 33L54 27L59 31Z"
        strokeWidth="1.2"
        opacity="0.7"
      />
      <path
        d="M46 52l4 4 3-5 4 5 3-5 4 5 3-5 4 5 3-4v26a14 3.5 0 0 1-28 0Z"
        fill="var(--paper-page)"
      />
      <path
        d="M46 52l4 4 3-5 4 5 3-5 4 5 3-5 4 5 3-4v26a14 3.5 0 0 1-28 0Z"
        fill="currentColor"
        opacity="0.22"
      />
      <path d="M46 52l4 4 3-5 4 5 3-5 4 5 3-5 4 5 3-4v26a14 3.5 0 0 1-28 0Z" />
      <path
        d="M46 62c9 2.5 19 2.5 28 0M46 71c9 2.5 19 2.5 28 0M69 58v20"
        strokeWidth="1.1"
        opacity="0.55"
      />
      <path
        d="M28 42c-4 6-4 14 0 20M21 37c-6 9-6 21 0 30M92 42c4 6 4 14 0 20M99 37c6 9 6 21 0 30"
        strokeWidth="1.2"
        opacity="0.55"
      />
    </>
  ),

  nitroglycerin: (
    <>
      <ellipse cx="60" cy="82" rx="26" ry="5" fill="currentColor" opacity="0.12" />
      <path
        d="M54 24h12v9c9 5 15 14 15 25 0 12-9 21-21 21S39 70 39 58c0-11 6-20 15-25v-9Z"
        fill="currentColor"
        opacity="0.07"
      />
      <path
        d="M40.5 54c6 3 13-2 19.5 0s13 3 19.5 0c.6 1.5.5 3 .5 4 0 11-9 20-20 20S40 69 40 58c0-1 0-2.5.5-4Z"
        fill="currentColor"
        opacity="0.24"
      />
      <path d="M54 24h12v9c9 5 15 14 15 25 0 12-9 21-21 21S39 70 39 58c0-11 6-20 15-25v-9Z" />
      <path d="M52 14h16l-2 10H54Z" fill="currentColor" opacity="0.3" />
      <path d="M52 14h16l-2 10H54Z" />
      <path
        d="M46 42c-3 4-4 8-3.5 12M54 66a3 2 0 1 0 0.1 0M66 70a2 1.4 0 1 0 0.1 0"
        strokeWidth="1.1"
        opacity="0.6"
      />
      <path d="M31 44l-5 4 5 4-5 4 5 4M89 44l5 4-5 4 5 4-5 4" strokeWidth="1.3" opacity="0.65" />
    </>
  ),

  dynamite: (
    <>
      <ellipse cx="60" cy="82" rx="30" ry="5" fill="currentColor" opacity="0.12" />
      <g fill="currentColor" opacity="0.2">
        <path d="M37 40h15v37a7.5 2.5 0 0 1-15 0Z" />
        <path d="M68 40h15v37a7.5 2.5 0 0 1-15 0Z" />
      </g>
      <path d="M37 40h15v37a7.5 2.5 0 0 1-15 0ZM68 40h15v37a7.5 2.5 0 0 1-15 0Z" />
      <ellipse cx="44.5" cy="40" rx="7.5" ry="2.5" />
      <ellipse cx="75.5" cy="40" rx="7.5" ry="2.5" />
      <path d="M51 34h18v44a9 2.8 0 0 1-18 0Z" fill="var(--paper-page)" />
      <path d="M51 34h18v44a9 2.8 0 0 1-18 0Z" fill="currentColor" opacity="0.12" />
      <path d="M51 34h18v44a9 2.8 0 0 1-18 0Z" />
      <ellipse cx="60" cy="34" rx="9" ry="2.8" fill="var(--paper-page)" />
      <g fill="currentColor" opacity="0.5" stroke="none">
        <rect x="36" y="50" width="48" height="5" />
        <rect x="36" y="66" width="48" height="5" />
      </g>
      <path d="M58 24h4v10h-4Z" fill="currentColor" opacity="0.35" />
      <path d="M58 24h4v10h-4ZM60 24c0-8 6-12 12-10s9-2 11-6" />
      <path d="M86 10v8M82 14h8M83 11l6 6M89 11l-6 6" strokeWidth="1.2" />
    </>
  ),

  thermometer: (
    <>
      <ellipse cx="60" cy="83" rx="24" ry="4.5" fill="currentColor" opacity="0.12" />
      <rect x="42" y="10" width="36" height="70" rx="5" fill="currentColor" opacity="0.12" />
      <rect x="42" y="10" width="36" height="70" rx="5" />
      <circle cx="60" cy="15" r="1.8" strokeWidth="1.1" />
      <path d="M56.5 22a3.5 3.5 0 0 1 7 0v43.5a7.5 7.5 0 1 1-7 0Z" fill="var(--paper-page)" />
      <path d="M56.5 22a3.5 3.5 0 0 1 7 0v43.5a7.5 7.5 0 1 1-7 0Z" />
      <circle cx="60" cy="72" r="4.6" fill="currentColor" opacity="0.55" stroke="none" />
      <path d="M60 68V36" strokeWidth="2.6" opacity="0.6" />
      <path
        d="M46 26h6M48 32h4M46 38h6M48 44h4M46 50h6M48 56h4M46 62h6M68 26h6M68 32h4M68 38h6M68 44h4M68 50h6M68 56h4M68 62h6"
        strokeWidth="1"
        opacity="0.6"
      />
    </>
  ),

  litmus_paper: (
    <>
      <ellipse cx="60" cy="82" rx="30" ry="5" fill="currentColor" opacity="0.12" />
      <g transform="rotate(-20 60 84)">
        <rect x="55" y="40" width="10" height="40" rx="1" fill="var(--paper-page)" />
        <rect x="55" y="60" width="10" height="20" rx="1" fill="currentColor" opacity="0.42" />
        <rect x="55" y="40" width="10" height="40" rx="1" />
      </g>
      <g transform="rotate(20 60 84)">
        <rect x="55" y="40" width="10" height="40" rx="1" fill="var(--paper-page)" />
        <rect x="55" y="60" width="10" height="20" rx="1" fill="currentColor" opacity="0.18" />
        <rect x="55" y="40" width="10" height="40" rx="1" />
      </g>
      <rect x="55" y="40" width="10" height="40" rx="1" fill="var(--paper-page)" />
      <rect x="55" y="40" width="10" height="40" rx="1" />
      <ellipse cx="60" cy="47" rx="3.5" ry="4" fill="currentColor" opacity="0.3" stroke="none" />
      <path d="M57 10a3 3 0 0 1 6 0v8h-6Z" fill="currentColor" opacity="0.3" />
      <path d="M57 10a3 3 0 0 1 6 0v8h-6ZM57.5 18h5l-1.5 10h-2Z" />
      <path
        d="M60 31c-1.5 2.3-2.3 3.6-2.3 4.8a2.3 2.3 0 0 0 4.6 0c0-1.2-.8-2.5-2.3-4.8Z"
        fill="currentColor"
        opacity="0.4"
      />
    </>
  ),

  matches: (
    <>
      <ellipse cx="60" cy="82" rx="40" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M20 66l10-8h40l-10 8Z" fill="currentColor" opacity="0.2" />
      <path d="M20 66l10-8h40l-10 8Z" />
      <path d="M26 64.5l30-2.5M30 61.8l30-2.5M34 59.2l30-2.5" strokeWidth="1.4" />
      <path d="M26 64.5h0M30 61.8h0M34 59.2h0" strokeWidth="4.2" />
      <path d="M20 66h42v10H20Z" fill="var(--paper-page)" />
      <path d="M20 66h42v10H20Z" fill="currentColor" opacity="0.1" />
      <path d="M20 66h42v10H20Z" />
      <path d="M44 63 56 31" strokeWidth="2.2" />
      <path
        d="M57 10c4 5 6 9 6 12a6 6 0 0 1-12 0c0-3 2-7 6-12Z"
        fill="currentColor"
        opacity="0.14"
      />
      <path d="M57 10c4 5 6 9 6 12a6 6 0 0 1-12 0c0-3 2-7 6-12Z" />
      <ellipse cx="56.4" cy="29.5" rx="2.5" ry="3.2" fill="currentColor" />
      <path d="M58 62h32v16H58Z" fill="var(--paper-page)" />
      <path d="M58 62l10-8h32l-10 8Z" fill="currentColor" opacity="0.1" />
      <path d="M90 62l10-8v16l-10 8Z" fill="currentColor" opacity="0.32" />
      <path d="M58 62h32v16H58ZM58 62l10-8h32l-10 8M90 62l10-8v16l-10 8" />
      <path d="M92 65l6-5M92 69l6-5M92 73l6-5" strokeWidth="1" opacity="0.6" />
    </>
  ),

  chloroacetone: (
    <>
      <ellipse cx="58" cy="82" rx="26" ry="4.5" fill="currentColor" opacity="0.12" />
      <path
        d="M58 42c-7-1-9-9-3-12-1-7 7-11 13-6 3-7 14-6 15 1 7-1 11 6 7 11 5 3 2 11-4 10-2 5-10 6-13 1-4 3-11 1-11-3-1 0-3-1-4-2Z"
        fill="currentColor"
        opacity="0.1"
      />
      <path d="M58 42c-7-1-9-9-3-12-1-7 7-11 13-6 3-7 14-6 15 1 7-1 11 6 7 11 5 3 2 11-4 10-2 5-10 6-13 1-4 3-11 1-11-3-1 0-3-1-4-2Z" />
      <path d="M64 32c3-3 8-3 10 0M76 38c2-2 6-2 8 1" strokeWidth="1.1" opacity="0.55" />
      <path d="M48 52h20v26a10 3 0 0 1-20 0Z" fill="currentColor" opacity="0.26" />
      <path d="M48 52h20v26a10 3 0 0 1-20 0Z" />
      <ellipse cx="58" cy="52" rx="10" ry="3" fill="var(--paper-page)" />
      <path d="M54 44h8v8h-8Z" fill="var(--paper-page)" />
      <path d="M54 44h8v8h-8ZM62 46c4 0 7 3 7 8v18" />
      <circle cx="51" cy="45" r="3" strokeWidth="1.3" />
      <path d="M48 62c6 2 14 2 20 0" strokeWidth="1.1" opacity="0.55" />
      <path
        d="M32 30c-3 5-5 8-5 10.5a5 5 0 0 0 10 0c0-2.5-2-5.5-5-10.5Z"
        fill="currentColor"
        opacity="0.2"
      />
      <path d="M32 30c-3 5-5 8-5 10.5a5 5 0 0 0 10 0c0-2.5-2-5.5-5-10.5Z" />
    </>
  ),

  skatole: (
    <>
      <ellipse cx="60" cy="82" rx="30" ry="5" fill="currentColor" opacity="0.12" />
      <path
        d="M44 41 55.3 47.5 67.7 43.5 75.3 54 67.7 64.5 55.3 60.5 44 67 32.7 60.5V47.5Z"
        fill="currentColor"
        opacity="0.1"
        stroke="none"
      />
      <path d="M44 41 55.3 47.5V60.5L44 67 32.7 60.5V47.5ZM55.3 47.5 67.7 43.5 75.3 54 67.7 64.5 55.3 60.5M67.7 43.5 72 31" />
      <path
        d="M45 44l8 4.6M52.8 59.1 45 63.6M35.2 58V50M67.5 47l5 7"
        strokeWidth="1.3"
        opacity="0.8"
      />
      <circle cx="67.7" cy="64.5" r="4.6" fill="var(--paper-page)" stroke="none" />
      <text
        x="67.7"
        y="67.6"
        fontSize="8.5"
        fontWeight="700"
        textAnchor="middle"
        stroke="none"
        fill="currentColor"
      >
        N
      </text>
      <path
        d="M34 36c-3-4 3-7 0-11s3-7 0-10M44 32c-3-4 3-7 0-11M24 40c-3-4 3-7 0-11"
        strokeWidth="1.2"
        opacity="0.6"
      />
      <path
        d="M90 60L92 66L98.5 66L93.2 69.8L95.3 76L90 72.2L84.7 76L86.8 69.8L81.5 66L88 66Z"
        fill="currentColor"
        opacity="0.14"
      />
      <path d="M90 60L92 66L98.5 66L93.2 69.8L95.3 76L90 72.2L84.7 76L86.8 69.8L81.5 66L88 66Z" />
      <path d="M90 76c0 3-1 5-3 6" strokeWidth="1.2" />
    </>
  ),

  shampoo: (
    <>
      <ellipse cx="60" cy="82" rx="34" ry="5" fill="currentColor" opacity="0.12" />
      <path
        d="M32 40c0-3 2-5 5-5h14c3 0 5 2 5 5v36a3 3 0 0 1-3 3H35a3 3 0 0 1-3-3Z"
        fill="currentColor"
        opacity="0.14"
      />
      <path d="M32 40c0-3 2-5 5-5h14c3 0 5 2 5 5v36a3 3 0 0 1-3 3H35a3 3 0 0 1-3-3ZM39 29h10v6H39ZM42 22h4v7h-4ZM36 17h14v5H36ZM36 19.5h-6v3" />
      <rect x="36" y="48" width="16" height="20" rx="2" fill="var(--paper-page)" />
      <path d="M40 54h8M40 58h8M40 62h5" strokeWidth="1.1" opacity="0.6" />
      <path
        d="M66 36c0-4 3-6 7-6h6c4 0 7 2 7 6l2 38a5 5 0 0 1-5 5H69a5 5 0 0 1-5-5Z"
        fill="currentColor"
        opacity="0.28"
      />
      <path d="M66 36c0-4 3-6 7-6h6c4 0 7 2 7 6l2 38a5 5 0 0 1-5 5H69a5 5 0 0 1-5-5ZM70 22h12v8H70ZM70 25h12" />
      <ellipse cx="76" cy="56" rx="7" ry="9" fill="var(--paper-page)" />
      <path d="M72.5 56c2-3 5-3 7 0" strokeWidth="1.1" opacity="0.6" />
      <circle cx="93" cy="30" r="4" strokeWidth="1.2" />
      <circle cx="98" cy="20" r="2.6" strokeWidth="1.1" />
      <circle cx="26" cy="24" r="3" strokeWidth="1.1" />
    </>
  ),

  foundation: (
    <>
      <ellipse cx="60" cy="81" rx="32" ry="5" fill="currentColor" opacity="0.12" />
      <ellipse cx="60" cy="34" rx="27" ry="22" fill="currentColor" opacity="0.16" />
      <ellipse cx="60" cy="34" rx="27" ry="22" />
      <ellipse cx="60" cy="34" rx="21" ry="16.5" fill="var(--paper-page)" />
      <ellipse cx="60" cy="34" rx="21" ry="16.5" />
      <path d="M48 32l10-10M50 40l16-16M60 44l8-8" strokeWidth="1" opacity="0.45" />
      <path d="M33 62v6a27 9 0 0 0 54 0v-6a27 9 0 0 1-54 0Z" fill="currentColor" opacity="0.26" />
      <path d="M33 62v6a27 9 0 0 0 54 0v-6" />
      <ellipse cx="60" cy="62" rx="27" ry="9" fill="var(--paper-page)" />
      <ellipse cx="60" cy="62" rx="27" ry="9" />
      <ellipse cx="60" cy="62" rx="21" ry="6.5" fill="currentColor" opacity="0.3" />
      <ellipse cx="66" cy="62" rx="10" ry="4" fill="var(--paper-page)" />
      <ellipse cx="66" cy="62" rx="10" ry="4" />
      <path d="M62 60.5c2-1.5 6-1.5 8 0" strokeWidth="1.1" opacity="0.6" />
    </>
  ),

  perfume_lipstick: (
    <>
      <ellipse cx="62" cy="82" rx="38" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M26 52l6-8h22l6 8v20l-6 8H32l-6-8Z" fill="currentColor" opacity="0.14" />
      <path d="M26 52l6-8h22l6 8v20l-6 8H32l-6-8ZM38 38h10v6H38ZM40 32h6v6h-6Z" />
      <path d="M32 44v36M54 44v36M26 52h34M26 72h34" strokeWidth="1" opacity="0.5" />
      <path d="M40 34c-6 0-10-2-13-6" strokeWidth="1.3" />
      <ellipse cx="23" cy="24" rx="5" ry="6.5" fill="currentColor" opacity="0.3" />
      <ellipse cx="23" cy="24" rx="5" ry="6.5" />
      <path d="M50 30h0M54 28h0M53 33h0M58 31h0" strokeWidth="2" opacity="0.6" />
      <path d="M70 58h16v20a2 2 0 0 1-2 2H72a2 2 0 0 1-2-2Z" fill="currentColor" opacity="0.3" />
      <path d="M73.5 46V34l9-6v18Z" fill="currentColor" opacity="0.45" />
      <path d="M70 58h16v20a2 2 0 0 1-2 2H72a2 2 0 0 1-2-2ZM72 46h12v12H72ZM73.5 46V34l9-6v18" />
      <path d="M90 70h10v10H90Z" fill="currentColor" opacity="0.3" />
      <path d="M90 70h10v10H90Z" />
    </>
  ),

  plaster: (
    <>
      <ellipse cx="62" cy="82" rx="40" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M32 38c4-8 12-12 20-12s16 4 20 12Z" fill="var(--paper-page)" />
      <path d="M32 38c4-8 12-12 20-12s16 4 20 12M40 33h0M48 30h0M58 31h0M64 34h0M52 35h0" />
      <path d="M58 30 72 14" strokeWidth="3.2" />
      <path d="M58 30 72 14" strokeWidth="1.2" stroke="var(--paper-page)" />
      <path d="M32 46c-4 12-6 22-4 33h48c2-11 0-21-4-33Z" fill="currentColor" opacity="0.14" />
      <path d="M32 46c-4 12-6 22-4 33h48c2-11 0-21-4-33" />
      <path d="M38 56c1 8 1 15-1 22M66 56c-1 8-1 15 1 22" strokeWidth="1" opacity="0.5" />
      <path
        d="M31 46c4 4 13 6 21 6s17-2 21-6l1-8c-4 3-13 5-22 5s-18-2-22-5Z"
        fill="var(--paper-page)"
      />
      <path d="M31 46c4 4 13 6 21 6s17-2 21-6l1-8c-4 3-13 5-22 5s-18-2-22-5Z" />
      <path d="M82 64h14v15H82Z" fill="var(--paper-page)" />
      <path d="M96 64l5-5v15l-5 5Z" fill="currentColor" opacity="0.28" />
      <path d="M82 64h14v15H82ZM82 64l5-5h14l-5 5M96 64l5-5v15l-5 5" />
      <path d="M89 64l-2 5 3 4-2 6" strokeWidth="1" opacity="0.6" />
    </>
  ),

  ostwald_plant: (
    <>
      <ellipse cx="58" cy="82" rx="40" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M22 40h44v10H22Z" fill="var(--paper-page)" />
      <path d="M22 40h44v10H22Z" />
      <path d="M41 36h6v18h-6Z" fill="currentColor" opacity="0.3" />
      <path d="M41 36h6v18h-6ZM41 40h6M41 45h6M41 50h6M44 36v18" strokeWidth="1.2" />
      <path d="M44 31v-4M51 33l3-3M37 33l-3-3" strokeWidth="1.1" opacity="0.6" />
      <path d="M16 45h6M19 42l3 3-3 3" strokeWidth="1.3" />
      <path d="M44 52c3 2 4 4 4 6a4 4 0 0 1-8 0c0-2 1-4 4-6Z" fill="currentColor" opacity="0.2" />
      <path d="M44 52c3 2 4 4 4 6a4 4 0 0 1-8 0c0-2 1-4 4-6ZM41 62h6v14h-6ZM36 76h16v4H36Z" />
      <path d="M66 45h4V20h18v6" />
      <path d="M80 26h16v52a8 2.5 0 0 1-16 0Z" fill="var(--paper-page)" />
      <path d="M80 44h16v34a8 2.5 0 0 1-16 0Z" fill="currentColor" opacity="0.22" />
      <path d="M80 26h16v52a8 2.5 0 0 1-16 0ZM88 26v44" />
      <ellipse cx="88" cy="26" rx="8" ry="2.5" />
      <path d="M85 64h0M91 58h0M87 52h0M90 66h0" strokeWidth="2.2" opacity="0.6" />
    </>
  ),

  carbon_wire: (
    <>
      <ellipse cx="58" cy="82" rx="36" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M22 72c16 0 20-14 32-22s24-4 32-20" strokeWidth="11" />
      <path d="M22 72c16 0 20-14 32-22s24-4 32-20" strokeWidth="8" stroke="var(--paper-page)" />
      <path d="M22 72c16 0 20-14 32-22s24-4 32-20" strokeWidth="8" opacity="0.38" />
      <path
        d="M22 72c16 0 20-14 32-22s24-4 32-20"
        strokeWidth="8"
        strokeDasharray="1.3 3.7"
        strokeLinecap="butt"
        opacity="0.6"
      />
      <path
        d="M86 30l4-15M86 30l9-12M86 30l13-8M86 30l15-3M86 30l14 3"
        strokeWidth="1"
        opacity="0.7"
      />
      <path d="M17 66l4 12M20 66l4 12" strokeWidth="1.6" />
    </>
  ),

  dry_lubricant: (
    <>
      <ellipse cx="62" cy="82" rx="38" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M32 44V33a12 12 0 0 1 24 0v11M37 44V33a7 7 0 0 1 14 0v11" />
      <rect x="26" y="44" width="36" height="34" rx="4" fill="var(--paper-page)" />
      <rect x="26" y="44" width="36" height="34" rx="4" fill="currentColor" opacity="0.2" />
      <rect x="26" y="44" width="36" height="34" rx="4" />
      <path d="M44 54a3 3 0 0 0-1.6 5.5L41 68h6l-1.4-8.5A3 3 0 0 0 44 54Z" fill="currentColor" />
      <path d="M30 70h28" strokeWidth="1" opacity="0.45" />
      <g transform="rotate(-50 84 66)">
        <path d="M76 54h16v22a3 3 0 0 1-3 3H79a3 3 0 0 1-3-3Z" fill="var(--paper-page)" />
        <path d="M76 54h16v22a3 3 0 0 1-3 3H79a3 3 0 0 1-3-3Z" fill="currentColor" opacity="0.4" />
        <path d="M76 54h16v22a3 3 0 0 1-3 3H79a3 3 0 0 1-3-3ZM78 54l4-14h4l4 14" />
      </g>
      <path d="M60 50h0M56 52h0M57 47h0M52 49h0M53 54h0M49 52h0" strokeWidth="2.2" opacity="0.65" />
    </>
  ),

  zeolite: (
    <>
      <ellipse cx="56" cy="82" rx="30" ry="5" fill="currentColor" opacity="0.12" />
      <path
        d="M30 28c6-2 42-2 48 0 2 16 2 34 0 50-6 2-42 2-48 0-2-16-2-34 0-50Z"
        fill="currentColor"
        opacity="0.12"
      />
      <path d="M30 28c6-2 42-2 48 0 2 16 2 34 0 50-6 2-42 2-48 0-2-16-2-34 0-50Z" />
      <path d="M34 32h40v42H34Z" strokeWidth="1" strokeDasharray="2 2.5" opacity="0.6" />
      <path d="M54 43 61.8 47.5V56.5L54 61 46.2 56.5V47.5Z" strokeWidth="1.2" opacity="0.7" />
      <path d="M54 43 61.8 47.5V56.5L54 61 46.2 56.5V47.5Z" strokeWidth="5" strokeDasharray="0 9" />
      <path
        d="M92 14c-3 5-5 8-5 10.5a5 5 0 0 0 10 0c0-2.5-2-5.5-5-10.5Z"
        fill="currentColor"
        opacity="0.22"
      />
      <path d="M92 14c-3 5-5 8-5 10.5a5 5 0 0 0 10 0c0-2.5-2-5.5-5-10.5Z" />
      <path d="M88 34l-8 8M80 37v5h5" strokeWidth="1.3" />
    </>
  ),

  hygrometer: (
    <>
      <ellipse cx="60" cy="82" rx="30" ry="5" fill="currentColor" opacity="0.12" />
      <rect x="30" y="14" width="60" height="64" rx="8" fill="currentColor" opacity="0.16" />
      <rect x="30" y="14" width="60" height="64" rx="8" />
      <circle cx="60" cy="46" r="24" fill="var(--paper-page)" />
      <circle cx="60" cy="46" r="24" />
      <path
        d="M45.9 40.9L41.2 39.2M45.9 36.5L43.4 34.8M48.6 33.4L46.6 31.1M52 31L50.6 28.3M55.9 29.5L55.2 26.6M60 31V26M64.1 29.5L64.8 26.6M68 31L69.4 28.3M71.4 33.4L73.4 31.1M74.1 36.5L76.6 34.8M74.1 40.9L78.8 39.2"
        strokeWidth="1.1"
      />
      <path d="M60 46l12-14" strokeWidth="1.8" />
      <circle cx="60" cy="46" r="2.4" fill="currentColor" />
      <path
        d="M60 52c-2.5 3.5-4 6-4 8a4 4 0 0 0 8 0c0-2-1.5-4.5-4-8Z"
        fill="currentColor"
        opacity="0.3"
      />
      <path d="M60 52c-2.5 3.5-4 6-4 8a4 4 0 0 0 8 0c0-2-1.5-4.5-4-8Z" />
      <path d="M36 20h0M84 20h0M36 72h0M84 72h0" strokeWidth="2.4" />
    </>
  ),

  fireworks: (
    <>
      <ellipse cx="52" cy="82" rx="24" ry="4" fill="currentColor" opacity="0.12" />
      <circle cx="54" cy="32" r="21" fill="currentColor" opacity="0.07" stroke="none" />
      <path
        d="M54 27V15M56.5 27.7l6-10.4M58.3 29.5l10.4-6M59 32h12M58.3 34.5l10.4 6M56.5 36.3l6 10.4M54 37v12M51.5 36.3l-6 10.4M49.7 34.5l-10.4 6M49 32H37M49.7 29.5l-10.4-6M51.5 27.7l-6-10.4"
        strokeWidth="1.4"
      />
      <path
        d="M54 12h0M64 14.7h0M71.3 22h0M74 32h0M71.3 42h0M64 49.3h0M44 49.3h0M36.7 42h0M34 32h0M36.7 22h0M44 14.7h0"
        strokeWidth="3"
      />
      <path
        d="M88 19v-6M89.8 19.6l3.5-4.9M90.9 21.1l5.7-1.9M90.9 22.9l5.7 1.9M89.8 24.4l3.5 4.9M88 25v6M86.2 24.4l-3.5 4.9M85.1 22.9l-5.7 1.9M85.1 21.1l-5.7-1.9M86.2 19.6l-3.5-4.9"
        strokeWidth="1.1"
        opacity="0.75"
      />
      <path
        d="M26 56v-5M26 61v5M21 58.5h-5M31 58.5h5M22.5 55l-2-2M29.5 55l2-2M22.5 62l-2 2M29.5 62l2 2"
        strokeWidth="1.1"
        opacity="0.6"
      />
      <path d="M53 66c0-6 1-10 1-13" strokeWidth="1.2" strokeDasharray="2 3" />
      <path d="M47 66h12v14H47Z" fill="currentColor" opacity="0.3" />
      <path d="M47 66h12v14H47ZM45 66h16" />
    </>
  ),

  witherite: (
    <>
      <ellipse cx="58" cy="82" rx="40" ry="5" fill="currentColor" opacity="0.12" />
      <path
        d="M18 79c-2-9 3-15 9-14 0-9 9-13 15-8 5-6 15-3 15 6 6 2 7 10 3 16Z"
        fill="currentColor"
        opacity="0.3"
      />
      <path d="M18 79c-2-9 3-15 9-14 0-9 9-13 15-8 5-6 15-3 15 6 6 2 7 10 3 16Z" />
      <path
        d="M27 65c3 1 5 4 5 7M42 57c-2 3-2 7 0 10M57 63c-3 0-6 2-7 5M24 72l5 3M38 72l6-2M48 74l5 2"
        strokeWidth="1.1"
        opacity="0.6"
      />
      <path d="M68 40h26v36a3 3 0 0 1-3 3H71a3 3 0 0 1-3-3Z" fill="var(--paper-page)" />
      <path d="M68 52h26v24a3 3 0 0 1-3 3H71a3 3 0 0 1-3-3Z" fill="currentColor" opacity="0.12" />
      <path d="M68 72h26v4a3 3 0 0 1-3 3H71a3 3 0 0 1-3-3Z" fill="currentColor" opacity="0.4" />
      <path d="M68 40h26v36a3 3 0 0 1-3 3H71a3 3 0 0 1-3-3ZM68 40l-3-3M68 52h26" />
      <circle cx="78" cy="64" r="1.8" strokeWidth="1.1" />
      <circle cx="84" cy="58" r="1.4" strokeWidth="1.1" />
      <path d="M76 48v-3M82 46l1-3M88 48l1-3M80 32a4 4 0 0 1 4-4" strokeWidth="1.1" opacity="0.6" />
    </>
  ),

  calcium_carbide: (
    <>
      <ellipse cx="62" cy="82" rx="36" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M38 58h24v19a3 3 0 0 1-3 3H41a3 3 0 0 1-3-3Z" fill="currentColor" opacity="0.32" />
      <path d="M40 36h20v19H40Z" fill="currentColor" opacity="0.12" />
      <path d="M38 58h24v19a3 3 0 0 1-3 3H41a3 3 0 0 1-3-3ZM40 36h20v19H40ZM37 55h26v3H37ZM48 30h4v6h-4ZM44 30h12M50 30v-6c0-5-7-7-9-2" />
      <path d="M43 40v12M44 62v14" strokeWidth="1" opacity="0.5" />
      <path d="M60 45h4" strokeWidth="2.4" />
      <circle cx="76" cy="44" r="15" fill="var(--paper-page)" />
      <circle cx="76" cy="44" r="15" fill="currentColor" opacity="0.12" />
      <circle cx="76" cy="44" r="15" />
      <circle cx="76" cy="44" r="10" strokeWidth="1" opacity="0.5" />
      <path d="M76 46c-3-3-3-7 0-14 3 7 3 11 0 14Z" fill="var(--paper-page)" />
      <path d="M76 46c-3-3-3-7 0-14 3 7 3 11 0 14Z" />
      <path d="M82 80l2-6 6-1 3 6-2 1ZM94 80l1-4 5 0 1 4Z" fill="currentColor" opacity="0.4" />
    </>
  ),

  super_bubbles: (
    <>
      <ellipse cx="62" cy="82" rx="38" ry="5" fill="currentColor" opacity="0.1" />
      <path
        d="M46 46c6-16 24-26 40-21 14 5 18 22 12 35-7 14-25 19-39 13-6-3-9-7-11-10"
        fill="currentColor"
        opacity="0.06"
      />
      <path d="M46 46c6-16 24-26 40-21 14 5 18 22 12 35-7 14-25 19-39 13-6-3-9-7-11-10" />
      <path
        d="M64 30c7-4 17-4 23 0M91 37c3 4 4 9 3 13M62 64c6 3 14 3 20 0"
        strokeWidth="1.1"
        opacity="0.5"
      />
      <circle cx="43" cy="55" r="7" strokeWidth="1.4" />
      <path d="M38 61 24 82" strokeWidth="2.4" />
      <circle cx="30" cy="30" r="4.5" strokeWidth="1.2" />
      <circle cx="22" cy="42" r="2.6" strokeWidth="1.1" />
      <circle cx="38" cy="20" r="2" strokeWidth="1.1" />
      <path d="M28 28a2 2 0 0 1 2-2" strokeWidth="1" opacity="0.6" />
    </>
  ),

  rubber: (
    <>
      <ellipse cx="62" cy="82" rx="38" ry="5" fill="currentColor" opacity="0.12" />
      <circle cx="54" cy="46" r="32" fill="currentColor" opacity="0.4" />
      <circle
        cx="54"
        cy="46"
        r="31"
        strokeWidth="3.2"
        stroke="var(--paper-page)"
        strokeDasharray="2 5"
      />
      <circle cx="54" cy="46" r="32" />
      <circle cx="54" cy="46" r="21" fill="var(--paper-page)" />
      <circle cx="54" cy="46" r="21" fill="currentColor" opacity="0.14" />
      <circle cx="54" cy="46" r="21" />
      <circle cx="54" cy="46" r="15" />
      <circle cx="54" cy="46" r="9" strokeWidth="3" strokeDasharray="0 9.4" />
      <circle cx="54" cy="46" r="3.5" fill="currentColor" />
      <circle cx="92" cy="73" r="7" fill="currentColor" opacity="0.3" />
      <circle cx="92" cy="73" r="7" />
      <path d="M88 58c2-4 6-4 8 0M90 70a3 3 0 0 1 3-2" strokeWidth="1.1" opacity="0.55" />
    </>
  ),

  diamond: (
    <>
      <ellipse cx="60" cy="83" rx="22" ry="4" fill="currentColor" opacity="0.12" />
      <path d="M60 39h34L60 80Z" fill="currentColor" opacity="0.24" />
      <path d="M44 24h16l-20 15H26Z" fill="currentColor" opacity="0.12" />
      <path d="M44 24h32l18 15-34 41-34-41ZM26 39h68" />
      <path d="M44 24l-4 15 20-15 20 15-4-15M40 39l20 41 20-41M60 39v41" strokeWidth="1.2" />
      <path d="M50 28l-2 4M72 28l1 3" strokeWidth="1" opacity="0.5" />
      <path
        d="M98 14v10M93 19h10M22 20v8M18 24h8M94 52v6M91 55h6"
        strokeWidth="1.2"
        opacity="0.7"
      />
    </>
  ),

  air_separation: (
    <>
      <ellipse cx="62" cy="82" rx="36" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M52 18a8 6 0 0 1 16 0v56a8 6 0 0 1-16 0Z" fill="currentColor" opacity="0.12" />
      <path d="M52 66h16v8a8 6 0 0 1-16 0Z" fill="currentColor" opacity="0.32" />
      <path d="M52 18a8 6 0 0 1 16 0v56a8 6 0 0 1-16 0Z" />
      <path d="M52 26h16M52 34h16M52 42h16M52 50h16M52 58h16" strokeWidth="1" opacity="0.55" />
      <path
        d="M68 16h20M68 44h20M68 70h20M85 13l3 3-3 3M85 41l3 3-3 3M85 67l3 3-3 3"
        strokeWidth="1.4"
      />
      <circle cx="96" cy="16" r="3" strokeWidth="1.2" />
      <circle cx="96" cy="44" r="3" fill="currentColor" opacity="0.3" />
      <circle cx="96" cy="70" r="3" fill="currentColor" opacity="0.7" />
      <path d="M22 62h5l3-6 4 12 4-12 4 12 3-6h7" strokeWidth="1.3" />
      <path d="M34 20v18M26 24.5l16 9M26 33.5l16-9M31 21l3 3 3-3M31 37l3-3 3 3" strokeWidth="1.2" />
    </>
  ),

  argon: (
    <>
      <ellipse cx="62" cy="82" rx="34" ry="5" fill="currentColor" opacity="0.12" />
      <path
        d="M44 32c0-7 5-10 14-10s14 3 14 10v44a3 3 0 0 1-3 3H47a3 3 0 0 1-3-3Z"
        fill="currentColor"
        opacity="0.18"
      />
      <path d="M44 32c0-7 5-10 14-10s14 3 14 10v44a3 3 0 0 1-3 3H47a3 3 0 0 1-3-3ZM54 15h8v7h-8ZM50 12h16M62 18h6" />
      <rect x="44" y="40" width="28" height="13" fill="var(--paper-page)" />
      <rect x="44" y="40" width="28" height="13" />
      <text
        x="58"
        y="50.5"
        fontSize="10"
        fontWeight="700"
        textAnchor="middle"
        stroke="none"
        fill="currentColor"
      >
        Ar
      </text>
      <path d="M48 58v18" strokeWidth="1.1" opacity="0.5" />
      <rect x="84" y="30" width="8" height="46" rx="4" fill="currentColor" opacity="0.2" />
      <rect x="84" y="30" width="8" height="46" rx="4" />
      <path
        d="M88 30v-4M88 76v4M79 38h-3M79 53h-3M79 68h-3M97 38h3M97 53h3M97 68h3"
        strokeWidth="1.2"
        opacity="0.65"
      />
    </>
  ),

  selenium: (
    <>
      <ellipse cx="62" cy="82" rx="30" ry="5" fill="currentColor" opacity="0.12" />
      <circle cx="62" cy="48" r="23" fill="currentColor" opacity="0.14" />
      <circle cx="62" cy="48" r="23" />
      <circle cx="62" cy="48" r="17" fill="currentColor" opacity="0.38" />
      <circle cx="62" cy="48" r="17" />
      <path d="M50 37h24v6H50v6h24v6H50v6h24" stroke="var(--paper-page)" strokeWidth="1.6" />
      <path d="M56 71v9M68 71v9" strokeWidth="1.8" />
      <circle cx="24" cy="20" r="5" fill="currentColor" opacity="0.2" />
      <circle cx="24" cy="20" r="5" />
      <path d="M24 10v3M14 20h3M17 13l2 2M31 13l-2 2M17 27l2-2" strokeWidth="1.1" opacity="0.7" />
      <path d="M31 27l9 7M28 33l10 4M36 23l7 8" strokeWidth="1.2" strokeDasharray="2 2.5" />
    </>
  ),

  arsenic_tellurium: (
    <>
      <ellipse cx="60" cy="82" rx="40" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M20 79l4-14 10-8 12 2 6 10-2 10Z" fill="currentColor" opacity="0.45" />
      <path d="M20 79l4-14 10-8 12 2 6 10-2 10ZM34 57l2 12 14 0M36 69l-12-4M36 69l-4 10" />
      <path d="M64 79l-2-22 4-3 4 3 1 22Z" fill="currentColor" opacity="0.1" />
      <path d="M64 79l-2-22 4-3 4 3 1 22ZM66 54v25" />
      <path d="M85 79l4-26 5-2 4 5-5 23Z" fill="currentColor" opacity="0.18" />
      <path d="M85 79l4-26 5-2 4 5-5 23ZM94 51l-1 28" />
      <path d="M72 79V42l5-4 5 4v37Z" fill="var(--paper-page)" />
      <path d="M72 79V42l5-4 5 4v37Z" fill="currentColor" opacity="0.14" />
      <path d="M72 79V42l5-4 5 4v37ZM77 38v41" />
      <path d="M36 57l-1-8M77 38v-6" strokeWidth="1" opacity="0.6" />
      <rect x="27" y="37" width="16" height="11" rx="2" fill="var(--paper-page)" />
      <rect x="69" y="20" width="16" height="11" rx="2" fill="var(--paper-page)" />
      <path d="M27 37h16v11H27ZM69 20h16v11H69Z" strokeWidth="1.2" />
      <text
        x="35"
        y="45.5"
        fontSize="7.5"
        fontWeight="700"
        textAnchor="middle"
        stroke="none"
        fill="currentColor"
      >
        As
      </text>
      <text
        x="77"
        y="28.5"
        fontSize="7.5"
        fontWeight="700"
        textAnchor="middle"
        stroke="none"
        fill="currentColor"
      >
        Te
      </text>
    </>
  ),

  silicone_rubber: (
    <>
      <ellipse cx="62" cy="82" rx="38" ry="4.5" fill="currentColor" opacity="0.12" />
      <path d="M18 24l4-4 30 30-4 4Z" fill="currentColor" opacity="0.18" />
      <path d="M18 24l4-4 30 30-4 4Z" />
      <circle cx="23.5" cy="24.5" r="1.4" strokeWidth="1.1" />
      <path
        d="M53 44c10 14 24 22 44 24a5 5 0 0 1-1 10c-24-1-42-10-52-24Z"
        fill="currentColor"
        opacity="0.32"
      />
      <path d="M53 44c10 14 24 22 44 24a5 5 0 0 1-1 10c-24-1-42-10-52-24Z" />
      <path d="M52 52c9 11 22 18 38 20" strokeWidth="1.1" opacity="0.55" />
      <path
        d="M90 14c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11Z"
        fill="currentColor"
        opacity="0.18"
      />
      <path d="M90 14c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11Z" />
      <path d="M68 16v16M61 20l14 8M61 28l14-8" strokeWidth="1.2" />
    </>
  ),

  lighter: (
    <>
      <ellipse cx="62" cy="82" rx="30" ry="5" fill="currentColor" opacity="0.12" />
      <path
        d="M55 8c5 6 8 11 8 15a8 8 0 0 1-16 0c0-4 3-9 8-15Z"
        fill="currentColor"
        opacity="0.12"
      />
      <path d="M55 8c5 6 8 11 8 15a8 8 0 0 1-16 0c0-4 3-9 8-15ZM55 18c2 3 3 5 3 7a3 3 0 0 1-6 0c0-2 1-4 3-7Z" />
      <path d="M46 32h20v16H46Z" fill="var(--paper-page)" />
      <path d="M46 32h20v16H46Z" />
      <path d="M50 37h0M56 37h0M62 37h0M50 43h0M56 43h0M62 43h0" strokeWidth="2.8" />
      <circle cx="68" cy="30" r="3.6" fill="var(--paper-page)" />
      <circle cx="68" cy="30" r="3.6" strokeDasharray="1.4 1.4" />
      <path d="M73 48V30a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v18Z" fill="currentColor" opacity="0.22" />
      <path d="M73 48V30a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v18" />
      <path d="M42 48h32v28a4 4 0 0 1-4 4H46a4 4 0 0 1-4-4Z" fill="currentColor" opacity="0.26" />
      <path d="M42 48h32v28a4 4 0 0 1-4 4H46a4 4 0 0 1-4-4ZM42 54h32" />
      <path d="M48 58v18M70 46h6" strokeWidth="1.1" opacity="0.55" />
    </>
  ),

  pvc: (
    <>
      <ellipse cx="58" cy="82" rx="40" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M22 55h34v14H22ZM69 16h14v26H69Z" fill="currentColor" opacity="0.14" />
      <path d="M22 55h34v14H22ZM69 16h14v26H69Z" />
      <ellipse cx="22" cy="62" rx="3" ry="7" fill="currentColor" opacity="0.5" />
      <ellipse cx="22" cy="62" rx="3" ry="7" />
      <ellipse cx="76" cy="16" rx="7" ry="2.6" fill="currentColor" opacity="0.5" />
      <ellipse cx="76" cy="16" rx="7" ry="2.6" />
      <path d="M56 53v18h4A25 25 0 0 0 85 46v-4H67v4A7 7 0 0 1 60 53Z" fill="var(--paper-page)" />
      <path
        d="M56 53v18h4A25 25 0 0 0 85 46v-4H67v4A7 7 0 0 1 60 53Z"
        fill="currentColor"
        opacity="0.26"
      />
      <path d="M56 53v18h4A25 25 0 0 0 85 46v-4H67v4A7 7 0 0 1 60 53ZM60 53v18M67 46h18" />
      <path d="M27 58.5h26M72.5 20v20M64 60c4 0 8-4 8-8" strokeWidth="1" opacity="0.55" />
    </>
  ),

  plastic_wrap: (
    <>
      <ellipse cx="60" cy="83" rx="42" ry="4.5" fill="currentColor" opacity="0.12" />
      <path
        d="M28 60c-1-10 1-24-2-36 12-3 30 2 46-2 2 12 0 26 4 38Z"
        fill="currentColor"
        opacity="0.07"
      />
      <path d="M28 60c-1-10 1-24-2-36 12-3 30 2 46-2 2 12 0 26 4 38" strokeWidth="1.3" />
      <path d="M34 30l10 12M33 37l5 6M58 30l10 12M62 44l5 6" strokeWidth="1.1" opacity="0.55" />
      <path d="M18 62l12-10h68l-12 10Z" fill="currentColor" opacity="0.3" />
      <path d="M86 62l12-10v16l-12 10Z" fill="currentColor" opacity="0.18" />
      <path d="M18 62h68v16H18Z" fill="var(--paper-page)" />
      <path d="M18 62h68v16H18Z" fill="currentColor" opacity="0.1" />
      <path d="M18 62h68v16H18ZM18 62l12-10h68l-12 10M86 62l12-10v16l-12 10" />
      <ellipse cx="92" cy="65" rx="2.5" ry="4" strokeWidth="1.2" />
      <path
        d="M19 63.5h66"
        strokeWidth="2.4"
        strokeDasharray="1.2 1.8"
        strokeLinecap="butt"
        opacity="0.7"
      />
    </>
  ),

  balloons: (
    <>
      <ellipse cx="60" cy="83" rx="18" ry="3.5" fill="currentColor" opacity="0.12" />
      <path
        d="M40 51c3 10 10 14 16 20s3 9 3 9M78 44c-1 12-8 18-14 24s-5 12-5 12M60 58c-2 8 0 14-1 22"
        strokeWidth="1.1"
        opacity="0.7"
      />
      <ellipse cx="40" cy="32" rx="13" ry="16" fill="currentColor" opacity="0.14" />
      <ellipse cx="40" cy="32" rx="13" ry="16" />
      <ellipse cx="80" cy="27" rx="13" ry="16" fill="currentColor" opacity="0.34" />
      <ellipse cx="80" cy="27" rx="13" ry="16" />
      <ellipse cx="60" cy="40" rx="14" ry="17" fill="var(--paper-page)" />
      <ellipse cx="60" cy="40" rx="14" ry="17" fill="currentColor" opacity="0.22" />
      <ellipse cx="60" cy="40" rx="14" ry="17" />
      <path d="M38 51h4l-2-3ZM78 46h4l-2-3ZM58 60h4l-2-3Z" fill="currentColor" />
      <path
        d="M32 26a8 9 0 0 1 5-7M52 34a8 9 0 0 1 5-7M72 21a8 9 0 0 1 5-7"
        strokeWidth="1.2"
        opacity="0.6"
      />
    </>
  ),

  haber_bosch: (
    <>
      <ellipse cx="60" cy="82" rx="42" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M18 66h12M27 63l3 3-3 3M54 46h10M59 46v-8" strokeWidth="1.6" />
      <path d="M30 26a12 9 0 0 1 24 0v46a12 7 0 0 1-24 0Z" fill="currentColor" opacity="0.22" />
      <path d="M30 26a12 9 0 0 1 24 0v46a12 7 0 0 1-24 0Z" />
      <path d="M29 34h26M29 62h26" strokeWidth="3.4" />
      <path
        d="M31 34h24M31 62h24"
        strokeWidth="2.6"
        stroke="var(--paper-page)"
        strokeDasharray="0 4"
      />
      <path d="M36 40v18" strokeWidth="1" opacity="0.5" />
      <circle cx="59" cy="32" r="6" fill="var(--paper-page)" />
      <circle cx="59" cy="32" r="6" />
      <path d="M59 32l3-3" strokeWidth="1.3" />
      <path d="M72 64l-4 16M92 64l4 16M82 68v12" />
      <circle cx="82" cy="50" r="16" fill="var(--paper-page)" />
      <circle cx="82" cy="50" r="16" fill="currentColor" opacity="0.14" />
      <circle cx="82" cy="50" r="16" />
      <path d="M66 50c6 3 26 3 32 0M74 38c-3 4-4 10-3 15" strokeWidth="1.1" opacity="0.55" />
    </>
  ),

  phosphorescent_paint: (
    <>
      <ellipse cx="54" cy="82" rx="30" ry="4.5" fill="currentColor" opacity="0.12" />
      <path d="M34 54v22a18 5 0 0 0 36 0V54Z" fill="currentColor" opacity="0.28" />
      <path d="M34 54v22a18 5 0 0 0 36 0V54" />
      <ellipse cx="52" cy="54" rx="18" ry="5" fill="var(--paper-page)" />
      <ellipse cx="52" cy="54" rx="18" ry="5" />
      <ellipse cx="52" cy="54.5" rx="14" ry="3.4" strokeWidth="1" opacity="0.5" />
      <path d="M38 46l-2-4M52 44v-5M66 46l2-4" strokeWidth="1.2" strokeDasharray="1.5 2" />
      <path d="M60 52l26-30" strokeWidth="3.6" />
      <path d="M60 52l26-30" strokeWidth="1.4" stroke="var(--paper-page)" />
      <path d="M56 56l3-6 5 4Z" fill="currentColor" />
      <path
        d="M30 17L32.1 23.1L38.6 23.2L33.4 27.1L35.3 33.3L30 29.6L24.7 33.3L26.6 27.1L21.4 23.2L27.9 23.1Z"
        fill="currentColor"
        opacity="0.14"
      />
      <path d="M30 17L32.1 23.1L38.6 23.2L33.4 27.1L35.3 33.3L30 29.6L24.7 33.3L26.6 27.1L21.4 23.2L27.9 23.1Z" />
      <path
        d="M30 13v-3M41 19l3-2M41 32l3 2M19 19l-3-2M19 32l-3 2"
        strokeWidth="1.2"
        opacity="0.65"
      />
    </>
  ),
};
