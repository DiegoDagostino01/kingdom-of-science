import type { ReactNode } from 'react';

export const ENGRAVINGS: Record<string, ReactNode> = {
  grass_skirt: (
    <>
      <ellipse cx="60" cy="83" rx="32" ry="5" fill="currentColor" opacity="0.12" />
      <path
        d="M35 25c9 6 41 6 50 0l9 49-5-4-3 7-4-6-4 7-5-6-4 7-4-7-4 7-4-7-4 6-5-7-4 6-3-7-5 4Z"
        fill="currentColor"
        opacity="0.16"
      />
      <path d="M35 25c9 6 41 6 50 0l9 49-5-4-3 7-4-6-4 7-5-6-4 7-4-7-4 7-4-7-4 6-5-7-4 6-3-7-5 4Z" />
      <path
        d="M41 30 34 77M47 31l-4 47M54 32l-2 47M60 32v48M66 32l2 47M73 31l4 47M79 30l7 47"
        strokeWidth="1.1"
        opacity="0.6"
      />
      <path d="M33 22c9-5 45-5 54 0" strokeWidth="1.2" opacity="0.5" />
      <path d="M33 22c9 7 45 7 54 0M35 27c9 6 41 6 50 0" strokeWidth="2" />
      <circle cx="40" cy="27" r="3" fill="var(--paper-page)" />
      <path d="M39 30c-3 6-5 11-4 17M42 30c0 6 1 10 3 14" strokeWidth="1.3" />
    </>
  ),

  bow_drill: (
    <>
      <ellipse cx="60" cy="82" rx="38" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M20 70 92 65l8 6-72 6-8-7Z" fill="currentColor" opacity="0.18" />
      <path d="M20 70 92 65l8 6-72 6-8-7Z" />
      <path d="M30 73l20-1.5M72 70l18-1.5" strokeWidth="1" opacity="0.5" />
      <rect x="57" y="24" width="6" height="44" rx="1.5" fill="var(--paper-page)" />
      <path d="M58 30v32" strokeWidth="1" opacity="0.5" />
      <path d="M47 24c0-6 26-6 26 0v2c0 3-26 3-26 0Z" fill="currentColor" opacity="0.28" />
      <path
        d="M22 51C40 36 80 36 100 45l-1 3C80 40 41 40 24 54Z"
        fill="currentColor"
        opacity="0.2"
      />
      <path d="M22 51C40 36 80 36 100 45l-1 3C80 40 41 40 24 54Z" />
      <path d="M24 53 57 44M63 48l36-1M57 44l6 4" strokeWidth="1.1" />
      <circle cx="60" cy="69.5" r="2.2" fill="currentColor" opacity="0.6" />
      <path d="M66 63c4-3 0-6 4-9s0-6 3-8M71 66c3-2 2-5 5-7" strokeWidth="1.1" opacity="0.55" />
    </>
  ),

  traps: (
    <>
      <ellipse cx="60" cy="82" rx="36" ry="5" fill="currentColor" opacity="0.12" />
      <path
        d="M24 81c-2-23 2-49 14-59 13-10 32-9 46 0l-2 3c-12-8-29-6-40 2-10 9-12 31-11 54Z"
        fill="currentColor"
        opacity="0.18"
      />
      <path d="M24 81c-2-23 2-49 14-59 13-10 32-9 46 0l-2 3c-12-8-29-6-40 2-10 9-12 31-11 54Z" />
      <path
        d="M58 16c-3-5 1-9 6-9 0 5-2 8-6 9ZM70 17c1-5 6-7 10-5-2 4-5 6-10 5Z"
        fill="currentColor"
        opacity="0.25"
      />
      <path d="M83 24v31" strokeWidth="1.2" />
      <rect x="86" y="50" width="4.5" height="32" rx="1" fill="var(--paper-page)" />
      <rect x="70" y="55" width="22" height="3.5" rx="1.5" fill="var(--paper-page)" />
      <circle cx="74" cy="68" r="8" strokeWidth="1.3" />
      <path d="M74 58.5v1.5" strokeWidth="1.3" />
      <path
        d="M44 82l-2-6M47 82l1-7M50 82l3-5M98 82l-2-5M101 82l1-6"
        strokeWidth="1"
        opacity="0.6"
      />
    </>
  ),

  leather_hide: (
    <>
      <ellipse cx="60" cy="83" rx="38" ry="4.5" fill="currentColor" opacity="0.12" />
      <path d="M21 16h78M20 76h80M25 11v72M95 11v72" strokeWidth="2.6" />
      <path
        d="M44 25c6 3 10 2 16 0s10-3 16 0l9-5-3 10c4 6 4 13 2 19l4 9-10-3c-5 5-12 6-18 6s-13-1-18-6l-10 3 4-9c-2-6-2-13 2-19l-3-10Z"
        fill="currentColor"
        opacity="0.2"
      />
      <path d="M44 25c6 3 10 2 16 0s10-3 16 0l9-5-3 10c4 6 4 13 2 19l4 9-10-3c-5 5-12 6-18 6s-13-1-18-6l-10 3 4-9c-2-6-2-13 2-19l-3-10Z" />
      <path
        d="M35 20l-10-4M85 20l10-4M34 58l-9 18M86 58l9 18M38 40H25M82 40h13M60 25v-9M60 61v15"
        strokeWidth="1"
        opacity="0.6"
      />
      <path
        d="M48 34c8 3 16 3 24 0M46 44c9 3 19 3 28 0M50 53c7 2 13 2 20 0"
        strokeWidth="1"
        opacity="0.45"
      />
    </>
  ),

  clothing: (
    <>
      <ellipse cx="60" cy="83" rx="30" ry="4.5" fill="currentColor" opacity="0.12" />
      <path
        d="M44 17l8-2c4 6 12 6 16 0l8 2 20 12-6 14-10-6 2 40H38l2-40-10 6-6-14Z"
        fill="currentColor"
        opacity="0.16"
      />
      <path d="M44 17l8-2c4 6 12 6 16 0l8 2 20 12-6 14-10-6 2 40H38l2-40-10 6-6-14Z" />
      <path d="M52 15c2 8 14 8 16 0" />
      <path
        d="M41 40l-1.5 36M79 40l1.5 36M30 33l-4 8M90 33l4 8"
        strokeWidth="1.1"
        strokeDasharray="2 2.5"
      />
      <path d="M57 24l6 4M63 24l-6 4M57 30l6 4M63 30l-6 4" strokeWidth="1.1" />
      <path d="M40 53h40v5H40Z" fill="currentColor" opacity="0.32" />
      <path
        d="M41 77v5M46 77v5M51 77v5M56 77v5M61 77v5M66 77v5M71 77v5M76 77v5"
        strokeWidth="1.1"
        opacity="0.7"
      />
    </>
  ),

  wicker_basket: (
    <>
      <ellipse cx="60" cy="82" rx="32" ry="5" fill="currentColor" opacity="0.12" />
      <path d="M34 40C34 8 86 8 86 40M39 40c1-25 41-25 42 0" />
      <path d="M30 40l6 34c8 5 40 5 48 0l6-34Z" fill="currentColor" opacity="0.16" />
      <path d="M30 40l6 34c8 5 40 5 48 0l6-34Z" />
      <ellipse cx="60" cy="40" rx="30" ry="7" fill="var(--paper-page)" />
      <ellipse cx="60" cy="40" rx="30" ry="7" />
      <ellipse cx="60" cy="41" rx="25" ry="4.5" fill="currentColor" opacity="0.28" />
      <path d="M31 49c10 7 48 7 58 0M33 58c10 7 44 7 54 0M35 67c10 6 40 6 50 0" />
      <path
        d="M41 47l2 29M50 48l1 30M60 48v30M70 48l-1 30M79 47l-2 29"
        strokeWidth="1.1"
        opacity="0.55"
      />
    </>
  ),

  fur_clothing: (
    <>
      <ellipse cx="60" cy="82" rx="32" ry="4.5" fill="currentColor" opacity="0.12" />
      <path
        d="M46 30Q60 24 74 30L90 74q-3 4-6 0q-3 4-6 0q-3 4-6 0q-3 4-6 0q-3 4-6 0q-3 4-6 0q-3 4-6 0q-3 4-6 0q-3 4-6 0q-3 4-6 0Z"
        fill="currentColor"
        opacity="0.18"
      />
      <path d="M46 30Q60 24 74 30L90 74q-3 4-6 0q-3 4-6 0q-3 4-6 0q-3 4-6 0q-3 4-6 0q-3 4-6 0q-3 4-6 0q-3 4-6 0q-3 4-6 0q-3 4-6 0Z" />
      <ellipse cx="60" cy="27" rx="16" ry="15" fill="var(--paper-page)" />
      <ellipse cx="60" cy="27" rx="16" ry="15" />
      <path
        d="M71 28A3 3 0 0 1 69.5 33.5A3 3 0 0 1 65.5 37.5A3 3 0 0 1 60 39A3 3 0 0 1 54.5 37.5A3 3 0 0 1 50.5 33.5A3 3 0 0 1 49 28A3 3 0 0 1 50.5 22.5A3 3 0 0 1 54.5 18.5A3 3 0 0 1 60 17A3 3 0 0 1 65.5 18.5A3 3 0 0 1 69.5 22.5A3 3 0 0 1 71 28Z"
        fill="var(--paper-page)"
      />
      <ellipse cx="60" cy="28" rx="7" ry="8" fill="currentColor" opacity="0.32" />
      <path d="M60 44v30M56 50h8M56 60h8" strokeWidth="1.3" />
      <path
        d="M44 46l-2 5M50 56l-2 5M42 64l-2 5M76 46l2 5M70 56l2 5M78 64l2 5M48 70l-1 4M72 70l1 4"
        strokeWidth="1.1"
        opacity="0.55"
      />
    </>
  ),

  crossbow: (
    <>
      <ellipse cx="58" cy="83" rx="36" ry="4.5" fill="currentColor" opacity="0.12" />
      <path
        d="M72 16c13 8 18 22 18 34s-5 26-18 34l-2-3c11-7 15-19 15-31s-4-24-15-31Z"
        fill="currentColor"
        opacity="0.22"
      />
      <path d="M72 16c13 8 18 22 18 34s-5 26-18 34l-2-3c11-7 15-19 15-31s-4-24-15-31Z" />
      <path d="M71 18 46 50l25 32" strokeWidth="1.2" />
      <path d="M18 46h76l3 4-3 4H42l-10 8-14-3Z" fill="var(--paper-page)" />
      <path d="M18 46h76l3 4-3 4H42l-10 8-14-3Z" fill="currentColor" opacity="0.16" />
      <path d="M18 46h76l3 4-3 4H42l-10 8-14-3Z" />
      <path d="M46 50h50M96 47.5l6 2.5-6 2.5Z" fill="currentColor" />
      <path d="M48 50l-3-3M52 50l-3-3M48 50l-3 3M52 50l-3 3" strokeWidth="1.1" opacity="0.7" />
      <path d="M44 54c-2 5-1 9 2 12" strokeWidth="1.6" />
      <path d="M24 52h14M60 52h28" strokeWidth="1" opacity="0.45" />
    </>
  ),

  pulley: (
    <>
      <ellipse cx="58" cy="83" rx="26" ry="4" fill="currentColor" opacity="0.12" />
      <rect x="28" y="10" width="68" height="6" rx="1" fill="currentColor" opacity="0.25" />
      <rect x="28" y="10" width="68" height="6" rx="1" />
      <path d="M72 16v10" strokeWidth="2" />
      <circle cx="72" cy="26" r="9" fill="currentColor" opacity="0.16" />
      <circle cx="72" cy="26" r="9" />
      <circle cx="55" cy="50" r="8" fill="currentColor" opacity="0.16" />
      <circle cx="55" cy="50" r="8" />
      <circle cx="72" cy="26" r="2" fill="currentColor" />
      <circle cx="55" cy="50" r="2" fill="currentColor" />
      <path d="M47 16v34a8 8 0 0 0 16 0V26a9 9 0 0 1 18 0v46" strokeWidth="1.9" />
      <path d="M55 58v4l-11 5M55 62l11 5M81 72l-2 4M81 72l2 4" strokeWidth="1.2" />
      <path d="M41 67h28l3 14H38Z" fill="currentColor" opacity="0.26" />
      <path d="M41 67h28l3 14H38Z" />
    </>
  ),

  scale: (
    <>
      <ellipse cx="60" cy="83" rx="30" ry="4.5" fill="currentColor" opacity="0.12" />
      <path d="M42 81h36l-5-7H47Z" fill="currentColor" opacity="0.22" />
      <path d="M42 81h36l-5-7H47Z" />
      <rect x="58" y="22" width="4" height="52" fill="var(--paper-page)" />
      <path d="M60 14l-5 8h10Z" fill="currentColor" opacity="0.3" />
      <rect x="24" y="21" width="72" height="3.5" rx="1.5" fill="var(--paper-page)" />
      <circle cx="60" cy="22.8" r="2.4" fill="currentColor" />
      <path
        d="M30 24.5 19 54M30 24.5 41 54M90 24.5 79 54M90 24.5 101 54"
        strokeWidth="1.1"
        opacity="0.7"
      />
      <path
        d="M19 54h22c0 7-5 10-11 10s-11-3-11-10ZM79 54h22c0 7-5 10-11 10s-11-3-11-10Z"
        fill="currentColor"
        opacity="0.18"
      />
      <path d="M19 54h22c0 7-5 10-11 10s-11-3-11-10ZM79 54h22c0 7-5 10-11 10s-11-3-11-10Z" />
      <path d="M23 54q7-8 14 0Z" fill="currentColor" opacity="0.35" />
      <path d="M83 47h6v7h-6ZM91 50h5v4h-5Z" fill="currentColor" opacity="0.4" />
    </>
  ),

  candle: (
    <>
      <ellipse cx="60" cy="82" rx="34" ry="4.5" fill="currentColor" opacity="0.12" />
      <path d="M28 58c2 12 14 18 32 18s30-6 32-18Z" fill="currentColor" opacity="0.18" />
      <path d="M28 58c2 12 14 18 32 18s30-6 32-18" />
      <ellipse cx="60" cy="58" rx="32" ry="8" />
      <ellipse cx="60" cy="58.5" rx="26" ry="5.2" fill="currentColor" opacity="0.25" />
      <path d="M60 58c-1.5-4 1.5-6 0-10" strokeWidth="2" />
      <path
        d="M60 14c6 12 8 20 8 25a8 8 0 0 1-16 0c0-5 2-13 8-25Z"
        fill="currentColor"
        opacity="0.1"
      />
      <path d="M60 14c6 12 8 20 8 25a8 8 0 0 1-16 0c0-5 2-13 8-25Z" />
      <path d="M60 30c3 4 4 7 4 10a4 4 0 0 1-8 0c0-3 1-6 4-10Z" fill="currentColor" opacity="0.2" />
      <path d="M43 22l4 4M77 22l-4 4M38 40h6M82 40h-6" strokeWidth="1.2" opacity="0.55" />
      <path d="M38 64c2 3 4 5 8 6M86 63c-1 2-3 4-6 5" strokeWidth="1" opacity="0.5" />
    </>
  ),

  teeth_twig: (
    <>
      <ellipse cx="60" cy="83" rx="36" ry="4.5" fill="currentColor" opacity="0.12" />
      <path d="M20 74 72 30l6 6-52 44Z" fill="currentColor" opacity="0.2" />
      <path d="M20 74 72 30l6 6-52 44Z" />
      <path d="M32 68l5-4M44 58l5-4M56 48l5-4" strokeWidth="1.1" opacity="0.55" />
      <path
        d="M72 30l1-14M74 31l7-13M76 33l10-9M78 35l12-5M78 36l12 1M73 29l-4-12"
        strokeWidth="1.1"
      />
      <path
        d="M80 54c4-3 7-1 9 0 2-1 6-3 9 0 3 3 1 10-1 14l-2 10c-1 2-3 2-3 0l-2-8c-1-2-2-2-3 0l-2 8c0 2-2 2-3 0l-2-10c-2-4-4-11 0-14Z"
        fill="var(--paper-page)"
      />
      <path
        d="M80 54c4-3 7-1 9 0 2-1 6-3 9 0 3 3 1 10-1 14l-2 10c-1 2-3 2-3 0l-2-8c-1-2-2-2-3 0l-2 8c0 2-2 2-3 0l-2-10c-2-4-4-11 0-14Z"
        fill="currentColor"
        opacity="0.1"
      />
      <path d="M83 58c1-1 3-1 4 0" strokeWidth="1.1" opacity="0.6" />
      <path d="M102 44v6M99 47h6" strokeWidth="1.1" />
    </>
  ),

  eye_chart: (
    <>
      <ellipse cx="60" cy="83" rx="30" ry="4.5" fill="currentColor" opacity="0.12" />
      <path d="M40 74l-6 9M80 74l6 9" />
      <rect x="32" y="10" width="56" height="66" rx="2" fill="currentColor" opacity="0.1" />
      <rect x="32" y="10" width="56" height="66" rx="2" />
      <path d="M53 17h14M53 17v16M53 25h11M53 33h14" strokeWidth="3.4" strokeLinecap="square" />
      <path
        d="M43 40h8M43 40v8M43 44h6M43 48h8M69 40h8M69 40v8M73 40v6M77 40v8"
        strokeWidth="2"
        strokeLinecap="square"
      />
      <path
        d="M42 54v4h4v-4M52 54h4M52 54v4M52 58h4M66 54v4h4v-4M76 54h4M80 54v4M76 58h4"
        strokeWidth="1.3"
      />
      <path d="M41 65h3M48 65h3M55 65h3M62 65h3M69 65h3M76 65h3" strokeWidth="1.2" opacity="0.7" />
      <path d="M41 70h38" strokeWidth="1" opacity="0.4" />
    </>
  ),

  gas_mask: (
    <>
      <ellipse cx="60" cy="83" rx="28" ry="4.5" fill="currentColor" opacity="0.12" />
      <path d="M32 36 20 30M32 50l-12 6M88 36l12-6M88 50l12 6" strokeWidth="2.2" />
      <path
        d="M60 14c20 0 28 14 28 30s-10 28-28 30c-18-2-28-14-28-30s8-30 28-30Z"
        fill="currentColor"
        opacity="0.18"
      />
      <path d="M60 14c20 0 28 14 28 30s-10 28-28 30c-18-2-28-14-28-30s8-30 28-30Z" />
      <circle cx="47" cy="38" r="8.5" fill="var(--paper-page)" />
      <circle cx="73" cy="38" r="8.5" fill="var(--paper-page)" />
      <circle cx="47" cy="38" r="8.5" strokeWidth="2.2" />
      <circle cx="73" cy="38" r="8.5" strokeWidth="2.2" />
      <path d="M43 35c1-2 3-3 5-3M69 35c1-2 3-3 5-3" strokeWidth="1.1" opacity="0.6" />
      <rect x="50" y="56" width="20" height="24" rx="3" fill="var(--paper-page)" />
      <rect x="50" y="56" width="20" height="24" rx="3" fill="currentColor" opacity="0.26" />
      <path d="M50 64h20M50 72h20" strokeWidth="1.1" opacity="0.6" />
      <path d="M55 77h.5M60 77h.5M65 77h.5M55 68h.5M60 68h.5M65 68h.5" strokeWidth="1.8" />
    </>
  ),

  science_drink: (
    <>
      <ellipse cx="60" cy="82" rx="28" ry="4.5" fill="currentColor" opacity="0.12" />
      <path d="M63 50 75 12h10" strokeWidth="3" />
      <path d="M38 24l6 54h32l6-54Z" fill="var(--paper-page)" />
      <path d="M40 38l4 40h32l4-40c-6 3-34 3-40 0Z" fill="currentColor" opacity="0.26" />
      <path d="M38 24l6 54h32l6-54" />
      <ellipse cx="60" cy="24" rx="22" ry="4" />
      <path d="M40 38c6 3 34 3 40 0" strokeWidth="1.2" />
      <circle cx="50" cy="60" r="1.6" />
      <circle cx="56" cy="50" r="1.3" />
      <circle cx="68" cy="66" r="1.8" />
      <circle cx="56" cy="70" r="1.2" />
      <path d="M97 26l-6 11h7l-7 12" strokeWidth="1.4" />
      <path
        d="M20 62c2-10 10-14 16-14-1 8-6 14-16 14ZM21 61l13-11"
        fill="currentColor"
        opacity="0.25"
      />
    </>
  ),

  acetanilide: (
    <>
      <ellipse cx="60" cy="81" rx="38" ry="4.5" fill="currentColor" opacity="0.12" />
      <path d="M22 60c4 10 18 16 38 16s34-6 38-16" fill="currentColor" opacity="0.14" />
      <path d="M22 60c4 10 18 16 38 16s34-6 38-16" />
      <ellipse cx="60" cy="60" rx="38" ry="8" />
      <path
        d="M36 61l6-9 8 4-4 6ZM42 60l8-15 10 4-5 12ZM56 61l7-22 10 6-6 17ZM67 61l11-14 7 8-8 7Z"
        fill="var(--paper-page)"
      />
      <path
        d="M36 61l6-9 8 4-4 6ZM42 60l8-15 10 4-5 12ZM56 61l7-22 10 6-6 17ZM67 61l11-14 7 8-8 7Z"
        fill="currentColor"
        opacity="0.1"
      />
      <path d="M36 61l6-9 8 4-4 6ZM42 60l8-15 10 4-5 12ZM56 61l7-22 10 6-6 17ZM67 61l11-14 7 8-8 7Z" />
      <path d="M50 45l-3 14M63 39l3 21M78 47l1 13" strokeWidth="1" opacity="0.5" />
      <path d="M78 32l22-12M78 32l-6 2 3 5Z" strokeWidth="1.4" />
      <path d="M30 34v7M26.5 37.5h7M88 42v5M85.5 44.5h5" strokeWidth="1.1" opacity="0.7" />
    </>
  ),

  sulfonyl_chloride: (
    <>
      <ellipse cx="60" cy="82" rx="36" ry="4.5" fill="currentColor" opacity="0.12" />
      <path d="M44 34l12 7v14l-12 7-12-7V41Z" fill="currentColor" opacity="0.16" />
      <path d="M44 34l12 7v14l-12 7-12-7V41Z" />
      <circle cx="44" cy="48" r="7" strokeWidth="1.2" />
      <path d="M32 41l-8-5M24 36v-9M24 36l-6 4M56 48h10" />
      <circle cx="72" cy="48" r="6" fill="currentColor" opacity="0.28" />
      <circle cx="72" cy="48" r="6" />
      <path d="M70 42v-8M74 42v-8M70 54v8M74 54v8M78 48h8" />
      <circle cx="72" cy="30" r="3" />
      <circle cx="72" cy="66" r="3" />
      <circle cx="92" cy="48" r="5.5" fill="currentColor" opacity="0.4" />
      <circle cx="92" cy="48" r="5.5" />
      <text
        x="72"
        y="50.5"
        fontSize="7"
        fontWeight="700"
        textAnchor="middle"
        stroke="none"
        fill="currentColor"
      >
        S
      </text>
      <path d="M86 36c-2-3 2-5 0-8s2-5 0-8M96 36c-2-3 2-5 0-8" strokeWidth="1.1" opacity="0.55" />
    </>
  ),

  bone_needle: (
    <>
      <ellipse cx="60" cy="83" rx="36" ry="4.5" fill="currentColor" opacity="0.12" />
      <path
        d="M32 26h18a3.5 3.5 0 1 1 3.2 3 3.5 3.5 0 1 1-3.2 3H32a3.5 3.5 0 1 1-3.2-3 3.5 3.5 0 1 1 3.2-3Z"
        fill="currentColor"
        opacity="0.14"
      />
      <path d="M32 26h18a3.5 3.5 0 1 1 3.2 3 3.5 3.5 0 1 1-3.2 3H32a3.5 3.5 0 1 1-3.2-3 3.5 3.5 0 1 1 3.2-3Z" />
      <path d="M22 80 89 19c4-3 10 1 8 6Z" fill="currentColor" opacity="0.18" />
      <path d="M22 80 89 19c4-3 10 1 8 6Z" />
      <ellipse
        cx="92.5"
        cy="22.5"
        rx="2.6"
        ry="1.1"
        transform="rotate(-42 92.5 22.5)"
        fill="var(--paper-page)"
      />
      <path d="M48 60l6-4M62 47l5-3M74 36l4-3" strokeWidth="1" opacity="0.5" />
      <path d="M93 23c6 4 6 12-2 16-10 5-8 16 2 20 6 3 6 10 0 14" strokeWidth="1.2" />
    </>
  ),

  medical_adhesive: (
    <>
      <ellipse cx="60" cy="82" rx="40" ry="4.5" fill="currentColor" opacity="0.12" />
      <path
        d="M18 32h5l50-5c5 0 8 4 8 8v14c0 4-3 8-8 8l-50-5h-5Z"
        fill="currentColor"
        opacity="0.16"
      />
      <path d="M18 32h5l50-5c5 0 8 4 8 8v14c0 4-3 8-8 8l-50-5h-5Z" />
      <path d="M23 32v20M18 36h5M18 40h5M18 44h5M18 48h5" strokeWidth="1.1" />
      <path d="M40 30.3v23.4M60 28.3v27.4" strokeWidth="1.2" opacity="0.6" />
      <path d="M44 38h12M44 42h12M44 46h8" strokeWidth="1" opacity="0.5" />
      <path d="M81 37l18 4.5v2L81 47Z" fill="currentColor" opacity="0.3" />
      <path d="M81 37l18 4.5v2L81 47Z" />
      <path
        d="M100 50c2 3 3 5 3 6.5a3 3 0 0 1-6 0c0-1.5 1-3.5 3-6.5Z"
        fill="currentColor"
        opacity="0.4"
      />
      <path d="M26 75c18-4 56-4 78 0" />
      <path d="M86 72.5l3-2 3 2 3-2 3 2" strokeWidth="1.3" />
    </>
  ),
  medical_needle: (
    <>
      <ellipse cx="60" cy="83" rx="34" ry="4.5" fill="currentColor" opacity="0.12" />
      <path d="M32 58A27 27 0 1 1 85.6 62.7" strokeWidth="2.6" />
      <path d="M85.6 62.7l-1 6" strokeWidth="1.3" />
      <path d="M40 46a21 21 0 0 1 24-14" strokeWidth="1" opacity="0.5" />
      <path d="M30 56h4v5h-4Z" fill="currentColor" />
      <path d="M32 61c-2 8-8 10-12 6s2-10 6-6 0 12-4 14" strokeWidth="1.2" />
      <path d="M42 78h44" strokeWidth="1.2" opacity="0.6" />
      <path
        d="M46 75l4 6M50 75l-4 6M58 75l4 6M62 75l-4 6M70 75l4 6M74 75l-4 6M82 75l4 6M86 75l-4 6"
        strokeWidth="1.2"
      />
    </>
  ),

  blood_bag: (
    <>
      <ellipse cx="60" cy="83" rx="24" ry="4" fill="currentColor" opacity="0.12" />
      <path d="M60 8v8" strokeWidth="1.6" />
      <path
        d="M40 16h40c3 0 4 2 4 5v38c0 8-8 12-16 14H52c-8-2-16-6-16-14V21c0-3 1-5 4-5Z"
        fill="var(--paper-page)"
      />
      <path
        d="M36 34h48v25c0 8-8 12-16 14H52c-8-2-16-6-16-14Z"
        fill="currentColor"
        opacity="0.32"
      />
      <path d="M40 16h40c3 0 4 2 4 5v38c0 8-8 12-16 14H52c-8-2-16-6-16-14V21c0-3 1-5 4-5Z" />
      <circle cx="60" cy="22" r="2.5" />
      <path d="M36 34c16 3 32 3 48 0" strokeWidth="1.2" />
      <path d="M60 42c3 4 5 7 5 9a5 5 0 0 1-10 0c0-2 2-5 5-9Z" fill="var(--paper-page)" />
      <path d="M84 40h-4M84 48h-4M84 56h-4" strokeWidth="1.1" opacity="0.6" />
      <path d="M58 73h4v5h-4Z" fill="currentColor" opacity="0.4" />
      <path d="M60 78c1 4 10 4 18 1s16-2 20 2" strokeWidth="1.4" />
    </>
  ),

  spindle: (
    <>
      <ellipse cx="60" cy="83" rx="24" ry="4" fill="currentColor" opacity="0.12" />
      <path
        d="M50 21c-8-12-20-14-25-8-4 5 0 16 8 18 8 1 12-4 17-10Z"
        fill="currentColor"
        opacity="0.12"
      />
      <path
        d="M50 21c-6-2-14-2-22 2M50 21c-6-4-12-8-20-8M50 21c-4-6-8-10-15-11M50 22c-8 1-14 4-19 9"
        strokeWidth="1.1"
        opacity="0.7"
      />
      <path d="M50 21c6 1 9-2 12 1" strokeWidth="1.3" />

      <path d="M60 24v56" strokeWidth="2.2" />
      <path d="M60 24c0-4 4-4 4-1" strokeWidth="1.4" />
      <path
        d="M60 38c8 0 9 7 9 13s-4 11-9 11-9-5-9-11 1-13 9-13Z"
        fill="currentColor"
        opacity="0.24"
      />
      <path d="M60 38c8 0 9 7 9 13s-4 11-9 11-9-5-9-11 1-13 9-13Z" />
      <path d="M53 44l13 4M52 50l16 4M53 56l14 3" strokeWidth="1" opacity="0.55" />
      <path d="M42 66v3c0 3 8 5 18 5s18-2 18-5v-3" fill="currentColor" opacity="0.3" />
      <ellipse cx="60" cy="66" rx="18" ry="5" fill="var(--paper-page)" />
      <path d="M42 66v3c0 3 8 5 18 5s18-2 18-5v-3" />
      <ellipse cx="60" cy="66" rx="18" ry="5" />
      <path d="M60 61v5" strokeWidth="2.2" />
      <path d="M84 58c5 2 5 6 0 8M36 58c-5 2-5 6 0 8" strokeWidth="1.1" opacity="0.5" />
    </>
  ),

  hemp_thread: (
    <>
      <ellipse cx="60" cy="83" rx="34" ry="4.5" fill="currentColor" opacity="0.12" />
      <g transform="rotate(-14 32 48)" fill="currentColor" fillOpacity="0.22" strokeWidth="1.2">
        <path d="M32 48Q28 33 32 18Q36 33 32 48Z" />
        <path d="M32 48Q29 36 32 24Q35 36 32 48Z" transform="rotate(-30 32 48)" />
        <path d="M32 48Q29 36 32 24Q35 36 32 48Z" transform="rotate(30 32 48)" />
        <path d="M32 48Q30 39 32 31Q34 39 32 48Z" transform="rotate(-62 32 48)" />
        <path d="M32 48Q30 39 32 31Q34 39 32 48Z" transform="rotate(62 32 48)" />
      </g>
      <path d="M32 48l-5 16" strokeWidth="1.3" />
      <path d="M22.9 74.7 82.9 18.7l6.2 6.6-60 56Z" fill="currentColor" opacity="0.16" />
      <path d="M22.9 74.7 82.9 18.7M89.1 25.3l-60 56" />
      <path
        d="M25.1 72.7q4.2 2.9 9.8 3.1m-5-7.6q4.1 3 9.8 3.2m-5.1-7.6q4.2 3 9.8 3.2m-5-7.6q4.1 2.9 9.8 3.1m-5.1-7.6q4.2 3 9.8 3.2m-5-7.6q4.1 3 9.8 3.2m-5.1-7.6q4.2 2.9 9.8 3.1m-5-7.6q4.1 3 9.8 3.2m-5.1-7.6q4.2 3 9.8 3.2m-5-7.5q4.1 3 9.8 3.2m-5.1-7.6q4.2 3 9.8 3.2m-5-7.6q4.1 3 9.8 3.1"
        strokeWidth="1.2"
      />
      <path
        d="M86 22l5-8M87 23l9-5M85 20l1-8M26 78l-5 6M24 77l-6 2M28 79l-2 5"
        strokeWidth="1"
        opacity="0.65"
      />
    </>
  ),

  bola: (
    <>
      <ellipse cx="60" cy="83" rx="36" ry="4.5" fill="currentColor" opacity="0.12" />
      <path
        d="M58 42c-8 7-16 13-22 19M58 42c10 5 18 10 25 16M58 42c3-6 6-11 9-15"
        strokeWidth="1.3"
      />
      <circle cx="58" cy="42" r="2.6" fill="currentColor" />
      <circle cx="30" cy="67" r="9" fill="currentColor" opacity="0.22" />
      <circle cx="30" cy="67" r="9" />
      <circle cx="89" cy="63" r="9" fill="currentColor" opacity="0.22" />
      <circle cx="89" cy="63" r="9" />
      <circle cx="71" cy="20" r="8" fill="currentColor" opacity="0.22" />
      <circle cx="71" cy="20" r="8" />
      <path
        d="M22 64c5 4 11 4 16 0M24 72c4-3 9-3 13 0M81 60c5 4 11 4 16 0M82 68c4-3 10-3 14 0M64 17c4 3 9 3 14 0M65 24c4-2 8-2 12 0"
        strokeWidth="1"
        opacity="0.6"
      />
      <path
        d="M20 46c2-14 14-26 32-30M102 46c2-10-2-20-10-25"
        strokeWidth="1.1"
        strokeDasharray="3 3"
        opacity="0.5"
      />
    </>
  ),

  scopolamine: (
    <>
      <ellipse cx="60" cy="83" rx="34" ry="4.5" fill="currentColor" opacity="0.12" />
      <path d="M40 76c-8-3-14 0-17 5 6 3 13 1 17-5Z" fill="currentColor" opacity="0.25" />
      <path d="M43 72 36 83" />
      <path d="M61 18c-3 18-9 34-15 44l4 3c8-10 20-20 37-27Z" fill="currentColor" opacity="0.12" />
      <path d="M61 18c-3 18-9 34-15 44l4 3c8-10 20-20 37-27Z" />
      <path d="M46 62l-5 10 3 2 6-9Z" fill="currentColor" opacity="0.35" />
      <path d="M63 30c-4 12-9 22-15 32M72 34c-7 9-14 18-21 28" strokeWidth="1" opacity="0.5" />
      <ellipse
        cx="74"
        cy="28"
        rx="16"
        ry="8"
        transform="rotate(37 74 28)"
        fill="var(--paper-page)"
      />
      <ellipse cx="74" cy="28" rx="16" ry="8" transform="rotate(37 74 28)" />
      <ellipse
        cx="73"
        cy="29"
        rx="6"
        ry="3"
        transform="rotate(37 73 29)"
        fill="currentColor"
        opacity="0.4"
      />
      <circle cx="90" cy="68" r="8" fill="currentColor" opacity="0.2" />
      <circle cx="90" cy="68" r="8" />
      <path
        d="M90 60v-4M90 76v4M82 68h-4M98 68h4M84 62l-3-3M96 62l3-3M84 74l-3 3M96 74l3 3"
        strokeWidth="1.2"
      />
    </>
  ),

  stethoscope: (
    <>
      <ellipse cx="62" cy="83" rx="32" ry="4.5" fill="currentColor" opacity="0.12" />
      <path d="M42 16c-2 12 6 22 14 26M78 16c2 12-6 22-14 26" strokeWidth="2.2" />
      <circle cx="42" cy="14" r="3.2" fill="currentColor" />
      <circle cx="78" cy="14" r="3.2" fill="currentColor" />
      <path d="M48 32h24" strokeWidth="1.2" opacity="0.6" />
      <path d="M56 42l4 4 4-4" strokeWidth="2" />
      <path d="M60 46c0 18-12 30-22 26s-8-16 8-16 26 6 34 10" strokeWidth="3.2" />
      <path d="M80 66l2 1" strokeWidth="4" />
      <circle cx="89" cy="70" r="10" fill="currentColor" opacity="0.22" />
      <circle cx="89" cy="70" r="10" />
      <circle cx="89" cy="70" r="6.5" fill="var(--paper-page)" />
      <circle cx="89" cy="70" r="6.5" />
      <path d="M86 67a4 4 0 0 1 4-1.5" strokeWidth="1" opacity="0.6" />
    </>
  ),

  syringe: (
    <>
      <ellipse cx="60" cy="83" rx="36" ry="4.5" fill="currentColor" opacity="0.12" />
      <g transform="rotate(-30 60 48)">
        <rect x="20" y="46" width="32" height="4" fill="currentColor" opacity="0.2" />
        <rect x="20" y="46" width="32" height="4" />
        <path d="M18 38v20M34 36v24" strokeWidth="2.6" />
        <rect x="34" y="40" width="40" height="16" rx="2" fill="var(--paper-page)" />
        <rect x="53" y="41" width="21" height="14" fill="currentColor" opacity="0.26" />
        <rect x="34" y="40" width="40" height="16" rx="2" />
        <rect x="50" y="41" width="3.5" height="14" fill="currentColor" opacity="0.6" />
        <path d="M40 40v5M46 40v3M52 40v5M58 40v3M64 40v5M70 40v3" strokeWidth="1" opacity="0.6" />
        <path d="M74 44l8 2v4l-8 2Z" fill="currentColor" opacity="0.3" />
        <path d="M74 44l8 2v4l-8 2ZM82 48h24" />
      </g>
      <path
        d="M100 26c1.5 2 2.5 3.5 2.5 4.5a2.5 2.5 0 0 1-5 0c0-1 1-2.5 2.5-4.5Z"
        fill="currentColor"
        opacity="0.35"
      />
    </>
  ),

  wheelbarrow: (
    <>
      <ellipse cx="62" cy="82" rx="40" ry="4.5" fill="currentColor" opacity="0.12" />
      <path d="M30 66l12-6 62-20M80 50l2 30M78 80h8" />
      <path
        d="M32 40c2-8 10-10 14-6 3-6 12-6 14 0 4-4 12-2 12 6Z"
        fill="currentColor"
        opacity="0.32"
      />
      <path d="M32 40c2-8 10-10 14-6 3-6 12-6 14 0 4-4 12-2 12 6" />
      <path d="M26 40h60l-8 20H42Z" fill="var(--paper-page)" />
      <path d="M26 40h60l-8 20H42Z" fill="currentColor" opacity="0.16" />
      <path d="M26 40h60l-8 20H42Z" />
      <path d="M34 46h46M38 52h38" strokeWidth="1" opacity="0.45" />
      <circle cx="30" cy="66" r="13" fill="var(--paper-page)" />
      <circle cx="30" cy="66" r="13" strokeWidth="2.2" />
      <path d="M30 53v26M17 66h26M21 57l18 18M39 57 21 75" strokeWidth="1.1" opacity="0.6" />
      <circle cx="30" cy="66" r="2.5" fill="currentColor" />
    </>
  ),

  animal_repellent: (
    <>
      <ellipse cx="62" cy="82" rx="38" ry="4.5" fill="currentColor" opacity="0.12" />
      <path
        d="M42 18c-3-3 3-5 0-8M50 18c-3-3 3-5 0-8M58 18c-3-3 3-5 0-8"
        strokeWidth="1.2"
        opacity="0.6"
      />
      <rect x="40" y="22" width="16" height="9" rx="1.5" fill="currentColor" opacity="0.3" />
      <rect x="40" y="22" width="16" height="9" rx="1.5" />
      <path
        d="M28 46c6 3 34 3 40 0v24c0 6-8 9-20 9s-20-3-20-9Z"
        fill="currentColor"
        opacity="0.22"
      />
      <path d="M28 37c0-4 3-6 7-6h26c4 0 7 2 7 6v33c0 6-8 9-20 9s-20-3-20-9Z" />
      <path d="M28 46c6 3 34 3 40 0M60 54v18" strokeWidth="1.1" opacity="0.6" />
      <path d="M82 62l-6 13M87 61v14M91 61l5 13M98 55l4-7 3 1M97 54l6-3" strokeWidth="1.3" />
      <ellipse cx="79" cy="62" rx="7" ry="5" fill="currentColor" />
      <ellipse cx="89" cy="59" rx="4" ry="2.6" fill="currentColor" />
      <circle cx="96" cy="56" r="3.4" fill="currentColor" />
    </>
  ),

  fish_trap: (
    <>
      <ellipse cx="62" cy="82" rx="38" ry="4" fill="currentColor" opacity="0.12" />
      <path d="M28 30c30-2 58 6 72 18-14 12-42 20-72 18Z" fill="currentColor" opacity="0.14" />
      <path d="M28 30c30-2 58 6 72 18-14 12-42 20-72 18Z" />
      <path d="M58 48c4-4 10-4 14 0-4 4-10 4-14 0Zm0 0-4-3v6Z" fill="currentColor" opacity="0.4" />
      <path
        d="M44 30c5 6 5 30 0 36M60 31c4 6 4 28 0 34M76 35c3 5 3 21 0 26M89 40c2 4 2 12 0 16"
        strokeWidth="1.2"
      />
      <path d="M30 38q36 2 70 10M30 58q36-2 70-10" strokeWidth="1" opacity="0.5" />
      <ellipse cx="28" cy="48" rx="8" ry="18" fill="var(--paper-page)" />
      <ellipse cx="28" cy="48" rx="8" ry="18" />
      <ellipse cx="29" cy="48" rx="3.5" ry="8" fill="currentColor" opacity="0.32" />
      <path d="M22 36l5 8M22 60l5-8M34 36l-3 8M34 60l-3-8" strokeWidth="1" opacity="0.55" />
      <path d="M100 48l4-3M100 48l4 3" strokeWidth="1.3" />
      <path d="M18 76q5-3 10 0t10 0 10 0M76 76q5-3 10 0t10 0" strokeWidth="1.1" opacity="0.55" />
    </>
  ),

  polygraph: (
    <>
      <ellipse cx="60" cy="83" rx="40" ry="4.5" fill="currentColor" opacity="0.12" />
      <rect x="26" y="18" width="56" height="34" fill="var(--paper-page)" />
      <rect x="26" y="18" width="56" height="34" />
      <path d="M28 26h5l2-4 2 8 2-4h6l2-4 2 8 2-4h6l2-4 2 8 2-4h6" strokeWidth="1.2" />
      <path d="M28 36q4-4 8 0t8 0 8 0 8 0 8 0 8 0" strokeWidth="1.2" />
      <path d="M28 45c6 0 8-3 14-3s8 5 14 4 8-4 14-3 6 2 8 2" strokeWidth="1.2" />
      <path d="M78 26l16 2M78 36h16M78 46l16-2M94 22v28" strokeWidth="1.3" />
      <rect x="20" y="50" width="80" height="28" rx="3" fill="currentColor" opacity="0.16" />
      <rect x="20" y="50" width="80" height="28" rx="3" />
      <circle cx="34" cy="64" r="5" fill="var(--paper-page)" />
      <circle cx="50" cy="64" r="5" fill="var(--paper-page)" />
      <path d="M34 64l2-3M50 64l-2-3M66 60h26M66 66h26M66 72h18" strokeWidth="1.1" opacity="0.6" />
    </>
  ),

  hanging_shelter: (
    <>
      <ellipse cx="60" cy="86" rx="24" ry="3.5" fill="currentColor" opacity="0.12" />
      <path d="M16 16c24-6 58-6 88 2" strokeWidth="3" />
      <path
        d="M88 16c2-6 8-8 12-6-2 5-6 7-12 6ZM26 14c-4-5-2-10 2-11 2 4 2 8-2 11Z"
        fill="currentColor"
        opacity="0.25"
      />
      <path d="M48 12l8 18M72 12l-8 18" strokeWidth="1.3" />
      <path
        d="M60 28c6 0 8 3 8 9s16 9 16 25c0 12-11 18-24 18s-24-6-24-18c0-16 16-19 16-25s2-9 8-9Z"
        fill="currentColor"
        opacity="0.18"
      />
      <path d="M60 28c6 0 8 3 8 9s16 9 16 25c0 12-11 18-24 18s-24-6-24-18c0-16 16-19 16-25s2-9 8-9Z" />
      <path d="M52 33h16" strokeWidth="1.8" />
      <ellipse cx="60" cy="62" rx="8" ry="9" fill="currentColor" opacity="0.45" />
      <ellipse cx="60" cy="62" rx="8" ry="9" />
      <path d="M46 48c-7 9-7 22 1 30M74 48c7 9 7 22-1 30M53 72h14" strokeWidth="1" opacity="0.5" />
    </>
  ),
  kickball: (
    <>
      <ellipse cx="60" cy="82" rx="28" ry="4.5" fill="currentColor" opacity="0.14" />
      <circle cx="60" cy="46" r="30" fill="currentColor" opacity="0.12" />
      <path d="M84 28a30 30 0 0 1-36 46c18 2 34-14 36-46Z" fill="currentColor" opacity="0.18" />
      <circle cx="60" cy="46" r="30" />
      <path d="M32 36c16 6 40 6 56 0M32 56c16-6 40-6 56 0M60 16c-7 10-7 50 0 60" />
      <path
        d="M33 39.5c16 6 38 6 54 0M33 59.5c16-6 38-6 54 0M63.5 17c-6 10-6 48 0 58"
        strokeWidth="1.1"
        strokeDasharray="1.5 2.5"
        opacity="0.7"
      />
      <path d="M44 26c4-4 10-6 14-6" strokeWidth="1.3" opacity="0.5" />
    </>
  ),
};
