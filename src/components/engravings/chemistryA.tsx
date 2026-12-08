import type { ReactNode } from 'react';

export const ENGRAVINGS: Record<string, ReactNode> = {
  salt: (
    <>
      <ellipse cx="60" cy="82" rx="38" ry="5.5" fill="currentColor" opacity="0.12" />
      {/* Sea horizon behind the salt pan */}
      <path
        d="M18 44c5-3 9-3 14 0s9 3 14 0 9-3 14 0 9 3 14 0 9-3 14 0 9 3 14 0"
        strokeWidth="1.2"
        opacity="0.5"
      />
      <path d="M18 66h84l-7 12H25Z" fill="currentColor" opacity="0.2" />
      <path d="M18 66h84l-7 12H25Z" />
      <path d="M27 72h66" strokeWidth="1" opacity="0.5" />
      {/* Heap of salt */}
      <path d="M34 66c6-14 14-28 26-34 12 6 20 20 26 34Z" fill="var(--paper-page)" />
      <path d="M34 66c6-14 14-28 26-34 12 6 20 20 26 34Z" fill="currentColor" opacity="0.07" />
      <path d="M34 66c6-14 14-28 26-34 12 6 20 20 26 34Z" />
      <path
        d="M56 40h2M50 50h2M62 48h2M44 59h2M56 58h2M68 56h2M76 61h2"
        strokeWidth="1.3"
        opacity="0.6"
      />
      {/* Cubic crystals */}
      <path
        d="M89 59h7v7h-7ZM89 59l3-3h7l-3 3M96 66l3-3v-7M23 61h5v5h-5ZM23 61l2-2h5l-2 2M28 66l2-2v-5"
        fill="var(--paper-page)"
      />
    </>
  ),

  sodium_carbonate: (
    <>
      <ellipse cx="60" cy="82" rx="40" ry="5.5" fill="currentColor" opacity="0.12" />
      {/* Smouldering heap of seaweed ash */}
      <path d="M20 79c6-14 20-22 40-22s34 8 40 22Z" fill="currentColor" opacity="0.24" />
      <path d="M20 79c6-14 20-22 40-22s34 8 40 22Z" />
      <path
        d="M34 70h3M48 64h3M70 65h3M84 72h3M58 73h3M42 76h3M74 76h2"
        strokeWidth="1.4"
        opacity="0.6"
      />
      {/* Kelp frond with blades & air bladders */}
      <path d="M58 58c-5-12 3-22-3-38" strokeWidth="1.9" />
      <path
        d="M57 44c-9-6-19-5-26 1 9 3 18 3 26-1ZM56 32c8-7 19-8 26-4-8 5-18 6-26 4Z"
        fill="currentColor"
        opacity="0.16"
      />
      <path d="M57 44c-9-6-19-5-26 1 9 3 18 3 26-1ZM56 32c8-7 19-8 26-4-8 5-18 6-26 4Z" />
      <path d="M35 45c7-1 14-1 21-1M60 31c7-2 13-3 20-3" strokeWidth="1" opacity="0.5" />
      <circle cx="55" cy="17" r="3.2" fill="var(--paper-page)" />
      <circle cx="62" cy="52" r="2.6" fill="var(--paper-page)" />
      <path d="M80 56c-3-5 3-8 0-13s3-8 0-12M90 62c-2-4 2-7 0-11" strokeWidth="1.2" opacity="0.5" />
    </>
  ),

  potassium_nitrate: (
    <>
      <ellipse cx="60" cy="82" rx="36" ry="5.5" fill="currentColor" opacity="0.12" />
      <ellipse cx="60" cy="62" rx="36" ry="6" fill="currentColor" opacity="0.18" />
      <ellipse cx="60" cy="62" rx="36" ry="6" />
      {/* Radiating needle crystals of saltpetre */}
      <path
        d="M55 64 40 26l3-2 15 39ZM59 64l1-50 3 2-1 48ZM64 64l16-42 3 2-15 40ZM52 65 28 40l2-3 25 26ZM67 65l27-23 1 3-25 21Z"
        fill="var(--paper-page)"
      />
      <path
        d="M55 64 40 26l3-2 15 39ZM59 64l1-50 3 2-1 48ZM64 64l16-42 3 2-15 40ZM52 65 28 40l2-3 25 26ZM67 65l27-23 1 3-25 21Z"
        fill="currentColor"
        opacity="0.14"
      />
      <path d="M55 64 40 26l3-2 15 39ZM59 64l1-50 3 2-1 48ZM64 64l16-42 3 2-15 40ZM52 65 28 40l2-3 25 26ZM67 65l27-23 1 3-25 21Z" />
      {/* Front wall of crystallising dish */}
      <path
        d="M24 62c0 4 16 7 36 7s36-3 36-7v8c0 5-16 9-36 9s-36-4-36-9Z"
        fill="var(--paper-page)"
      />
      <path
        d="M24 62c0 4 16 7 36 7s36-3 36-7v8c0 5-16 9-36 9s-36-4-36-9Z"
        fill="currentColor"
        opacity="0.1"
      />
      <path d="M24 62c0 4 16 7 36 7s36-3 36-7v8c0 5-16 9-36 9s-36-4-36-9Z" />
    </>
  ),

  glucose: (
    <>
      <ellipse cx="60" cy="82" rx="38" ry="5.5" fill="currentColor" opacity="0.12" />
      {/* Grape bunch */}
      <path d="M37 23c0-5 2-9 6-11M41 15c4-4 10-4 13-1-4 4-9 4-13 1Z" />
      <g fill="var(--paper-page)">
        <circle cx="31" cy="28" r="5.5" />
        <circle cx="42" cy="28" r="5.5" />
        <circle cx="26" cy="37" r="5.5" />
        <circle cx="37" cy="37" r="5.5" />
        <circle cx="48" cy="37" r="5.5" />
        <circle cx="31" cy="46" r="5.5" />
        <circle cx="42" cy="46" r="5.5" />
        <circle cx="36" cy="55" r="5.5" />
      </g>
      <path
        d="M33 33a4 4 0 0 0 2-4M44 42a4 4 0 0 0 2-4M38 51a4 4 0 0 0 2-4M33 51a4 4 0 0 0 2-4M38 60a4 4 0 0 0 2-4"
        strokeWidth="1.1"
        opacity="0.55"
      />
      {/* Stacked sugar cubes */}
      <path d="M60 60h18v18H60ZM60 60l8-6h18l-8 6ZM78 60l8-6v18l-8 6Z" fill="var(--paper-page)" />
      <path d="M78 60l8-6v18l-8 6Z" fill="currentColor" opacity="0.2" />
      <path d="M60 60h18v18H60ZM60 60l8-6h18l-8 6ZM78 60l8-6v18l-8 6Z" />
      <path d="M64 42h18v18H64ZM64 42l8-6h18l-8 6ZM82 42l8-6v18l-8 6Z" fill="var(--paper-page)" />
      <path d="M82 42l8-6v18l-8 6Z" fill="currentColor" opacity="0.2" />
      <path d="M64 42h18v18H64ZM64 42l8-6h18l-8 6ZM82 42l8-6v18l-8 6Z" />
      <path d="M64 66h1M70 72h1M72 64h1M68 48h1M76 54h1M70 56h1" strokeWidth="1.5" opacity="0.5" />
    </>
  ),

  soap_bubbles: (
    <>
      <ellipse cx="60" cy="83" rx="30" ry="5" fill="currentColor" opacity="0.1" />
      {/* Bubble wand with soap film */}
      <path d="M24 80 43 55" strokeWidth="3" />
      <circle cx="48" cy="47" r="9" fill="currentColor" opacity="0.1" />
      <circle cx="48" cy="47" r="9" strokeWidth="2.2" />
      {/* Floating bubbles with swirling interference bands */}
      <circle cx="78" cy="32" r="17" fill="currentColor" opacity="0.07" />
      <circle cx="78" cy="32" r="17" />
      <path d="M64 34c6-4 14 2 24-4M66 41c6 2 12-2 20 2" strokeWidth="1" opacity="0.4" />
      <path d="M69 22a12 12 0 0 1 8-4" strokeWidth="1.6" opacity="0.7" />
      <circle cx="52" cy="22" r="7" />
      <circle cx="98" cy="60" r="5" />
      <circle cx="72" cy="64" r="4" />
      <path d="M49 19a4 4 0 0 1 3-1.5M96 58a2.5 2.5 0 0 1 2-1" strokeWidth="1.2" opacity="0.7" />
    </>
  ),

  sodium_hydroxide: (
    <>
      <ellipse cx="62" cy="82" rx="36" ry="5.5" fill="currentColor" opacity="0.12" />
      {/* Wide-mouth reagent jar of lye pellets */}
      <path
        d="M34 36c0-4 4-6 8-6h28c4 0 8 2 8 6v38c0 3-3 5-6 5H40c-3 0-6-2-6-5Z"
        fill="currentColor"
        opacity="0.06"
      />
      <path
        d="M34 52c8-3 14 2 22-1s14 2 22-1v24c0 3-3 5-6 5H40c-3 0-6-2-6-5Z"
        fill="currentColor"
        opacity="0.16"
      />
      <path d="M34 36c0-4 4-6 8-6h28c4 0 8 2 8 6v38c0 3-3 5-6 5H40c-3 0-6-2-6-5Z" />
      <path d="M42 30v-5h28v5" />
      <rect x="40" y="17" width="32" height="8" rx="3" fill="var(--paper-page)" />
      <path
        d="M40 58c1.5-2 4-2 5 0M50 56c1.5-2 4-2 5 0M62 57c1.5-2 4-2 5 0M44 66c1.5-2 4-2 5 0M56 64c1.5-2 4-2 5 0M68 66c1.5-2 4-2 5 0M40 73c1.5-2 4-2 5 0M52 72c1.5-2 4-2 5 0M64 74c1.5-2 4-2 5 0"
        strokeWidth="1.1"
        opacity="0.6"
      />
      {/* Corrosive hazard diamond */}
      <path d="M56 34l6 6-6 6-6-6Z" fill="var(--paper-page)" strokeWidth="1.3" />
      <path d="M56 37.5v4M56 43.5v.1" strokeWidth="1.3" />
      {/* Spilled pellets */}
      <path
        d="M84 78a3 2 0 1 0 6 0a3 2 0 1 0-6 0M92 74.5a2.5 1.7 0 1 0 5 0a2.5 1.7 0 1 0-5 0M86 71a2.5 1.7 0 1 0 5 0a2.5 1.7 0 1 0-5 0"
        fill="var(--paper-page)"
      />
    </>
  ),

  potassium_carbonate: (
    <>
      <ellipse cx="60" cy="82" rx="34" ry="5.5" fill="currentColor" opacity="0.12" />
      {/* Iron pot boiling down ash-lye to pot-ash */}
      <path d="M42 66l-5 14M78 66l5 14M60 72v9" strokeWidth="2.2" />
      <path d="M34 38c0 22 10 34 26 34s26-12 26-34Z" fill="var(--paper-page)" />
      <path d="M34 38c0 22 10 34 26 34s26-12 26-34Z" fill="currentColor" opacity="0.26" />
      <path d="M34 38c0 22 10 34 26 34s26-12 26-34Z" />
      <path d="M34 42c-6 0-7 8-1 9M86 42c6 0 7 8 1 9" />
      <path d="M74 46c0 10-4 18-10 22M80 44c-1 10-5 18-10 22" strokeWidth="1" opacity="0.45" />
      <ellipse cx="60" cy="38" rx="26" ry="5.5" fill="var(--paper-page)" />
      <ellipse cx="60" cy="38.5" rx="20" ry="3.4" fill="currentColor" opacity="0.2" />
      <ellipse cx="60" cy="38" rx="26" ry="5.5" />
      {/* White salt crust ring */}
      <ellipse cx="60" cy="38.5" rx="22.5" ry="4.2" strokeWidth="1.2" strokeDasharray="2 2" />
      <path
        d="M50 30c-3-4 2-7-1-11s2-7 0-10M62 28c-3-4 2-7-1-11M72 31c-2-3 2-6 0-9"
        strokeWidth="1.2"
        opacity="0.5"
      />
      <path
        d="M52 81c-2-4 2-6 1-10 3 2 5 6 3 10M66 81c-2-3 1-5 1-8 2 2 4 5 2 8"
        strokeWidth="1.2"
      />
    </>
  ),

  lacquer: (
    <>
      <ellipse cx="62" cy="82" rx="40" ry="5.5" fill="currentColor" opacity="0.12" />
      {/* Lacquer tree trunk scored to bleed sap */}
      <path d="M28 10h18c-1 24 0 48 4 70H24c4-22 5-46 4-70Z" fill="currentColor" opacity="0.12" />
      <path d="M28 10c1 24 0 48-4 70M46 10c-1 24 0 48 4 70" />
      <path d="M33 14v8M42 62v8M30 68v8" strokeWidth="1" opacity="0.45" />
      <path d="M31 30l6 4 6-4M31 40l6 4 6-4M31 50l6 4 6-4" strokeWidth="1.4" />
      <path d="M37 55c0 4 1 6 1 8a1.5 1.5 0 0 1-3 0c0-2 2-4 2-8Z" fill="currentColor" />
      {/* Glossy black-lacquered bowl */}
      <path d="M72 70l-2 8h20l-2-8" fill="var(--paper-page)" />
      <path d="M58 50c0 13 9 22 22 22s22-9 22-22Z" fill="var(--paper-page)" />
      <path d="M58 50c0 13 9 22 22 22s22-9 22-22Z" fill="currentColor" opacity="0.42" />
      <path d="M58 50c0 13 9 22 22 22s22-9 22-22Z" />
      <ellipse cx="80" cy="50" rx="22" ry="5" fill="var(--paper-page)" />
      <ellipse cx="80" cy="50.5" rx="18" ry="3.2" fill="currentColor" opacity="0.32" />
      <ellipse cx="80" cy="50" rx="22" ry="5" />
      <path d="M64 57c2 6 6 9 11 11" stroke="var(--paper-page)" strokeWidth="2.2" />
    </>
  ),

  silver_spear: (
    <>
      <ellipse cx="56" cy="82" rx="32" ry="5" fill="currentColor" opacity="0.12" />
      {/* Wooden shaft & socket */}
      <path d="M17 79 65 31l4 4-48 48Z" fill="currentColor" opacity="0.16" />
      <path d="M17 79 65 31l4 4-48 48Z" />
      <path d="M25 77l36-36" strokeWidth="1" opacity="0.45" />
      <path d="M60 30l10 10" strokeWidth="2.6" />
      <path d="M65 31l4 4 4-4-4-4Z" fill="var(--paper-page)" />
      {/* Silver blade, one face blackened by H₂S tarnish */}
      <path d="M71 29 72 18 94 6 82 28Z" fill="var(--paper-page)" />
      <path d="M71 29 72 18 94 6Z" fill="currentColor" opacity="0.55" />
      <path d="M71 29 72 18 94 6 82 28Z" />
      <path d="M72 28 92 8" strokeWidth="1.1" />
      {/* Drifting sulfide gas */}
      <path
        d="M26 30c4-3 8 3 12 0s8 3 12 0 4-3 8 0M36 18c4-3 8 3 12 0s8 3 12 0"
        strokeWidth="1.2"
        opacity="0.5"
        strokeDasharray="3 3"
      />
    </>
  ),

  activated_charcoal: (
    <>
      <ellipse cx="60" cy="83" rx="30" ry="5" fill="currentColor" opacity="0.12" />
      {/* Glass filter column packed with porous charcoal: murky water in, clear water out */}
      <path d="M44 14h32v42l-10 10H54L44 56V14Z" fill="var(--paper-page)" />
      <path d="M45 30h30v26l-9 9H54l-9-9V30Z" fill="currentColor" opacity="0.32" />
      <path d="M44 14h32v42l-10 10H54L44 56V14Z" />
      <path d="M45 30h30" strokeWidth="1.2" />
      <path
        d="M50 36l3 2-2 3-3-2ZM60 35l3 1-1 3-3-1ZM69 37l2 3-3 1-1-3ZM54 46l3 1-1 3-3-1ZM65 47l3 2-2 2-2-2ZM58 56l3 1-1 3-3-1Z"
        fill="var(--paper-page)"
        strokeWidth="1"
      />
      <path d="M57 66v6M63 66v6" />
      <path d="M50 22c3-2 5 2 8 0s5 2 8 0 5 2 8 0" strokeWidth="1.2" opacity="0.6" />
      <path d="M60 4c-3 4-3 6 0 7 3-1 3-3 0-7Z" fill="currentColor" opacity="0.45" />
      <path d="M60 74c-3 4-3 6 0 7 3-1 3-3 0-7Z" fill="var(--paper-page)" />
      <path d="M60 74c-3 4-3 6 0 7 3-1 3-3 0-7Z" />
      <path d="M38 40l-6 2M38 50l-7 3M82 40l6 2M82 50l7 3" strokeWidth="1.1" opacity="0.5" />
    </>
  ),

  water_condenser: (
    <>
      <ellipse cx="66" cy="82" rx="32" ry="5" fill="currentColor" opacity="0.12" />
      {/* Liebig condenser: cooling jacket around the vapour tube */}
      <path d="M31 18 83 46 77 58 25 30Z" fill="currentColor" opacity="0.16" />
      <path d="M16 17 92 58" strokeWidth="2.6" />
      <path d="M16 17 92 58" stroke="var(--paper-page)" strokeWidth="0.9" />
      <path d="M31 18 83 46 77 58 25 30Z" />
      <path d="M39 22l2-8h6M69 54l-2 8h-6" strokeWidth="2.2" />
      <path d="M50 14l-3-2.5v5ZM60 62l-3-2.5v5Z" fill="currentColor" strokeWidth="1" />
      {/* Receiving flask with condensed drop */}
      <circle cx="92" cy="72" r="10" fill="var(--paper-page)" />
      <path d="M82 73a10 10 0 0 0 20 0Z" fill="currentColor" opacity="0.2" />
      <circle cx="92" cy="72" r="10" />
      <path d="M88 63v-6h8v6" fill="var(--paper-page)" />
      <path d="M92 59c-1 2-1.5 3-1.5 4a1.5 1.5 0 0 0 3 0c0-1-.5-2-1.5-4Z" fill="currentColor" />
    </>
  ),

  hydrochloric_acid: (
    <>
      <ellipse cx="60" cy="82" rx="30" ry="5" fill="currentColor" opacity="0.12" />
      {/* Beaker of acid dissolving a metal strip */}
      <path d="M38 44h44v30c0 4-2 6-6 6H44c-4 0-6-2-6-6Z" fill="currentColor" opacity="0.16" />
      <path d="M36 24l2 2v48c0 4 2 6 6 6h32c4 0 6-2 6-6V26l2-2" />
      <path d="M38 44h44" strokeWidth="1" opacity="0.55" />
      <path d="M38 34h5M38 54h5M38 64h7" strokeWidth="1" opacity="0.5" />
      <path d="M66 14l7 2-7 58-6-1Z" fill="var(--paper-page)" />
      <path d="M62.5 56 69 57l-2 17-6-1Z" fill="currentColor" opacity="0.3" />
      <path d="M66 14l7 2-7 58-6-1Z" />
      <circle cx="72" cy="62" r="1.8" />
      <circle cx="73" cy="51" r="1.4" />
      <circle cx="57" cy="58" r="1.5" />
      <circle cx="58" cy="49" r="1.1" />
      {/* Choking fumes */}
      <path
        d="M46 20c-3-4 2-7-1-11M54 18c-3-4 2-6-1-10M84 18c-3-3 1-6-1-9"
        strokeWidth="1.2"
        opacity="0.5"
      />
    </>
  ),

  flowers_of_sulfur: (
    <>
      <ellipse cx="60" cy="82" rx="30" ry="5" fill="currentColor" opacity="0.12" />
      {/* Cold dome collecting sublimed sulfur "flowers" */}
      <path d="M28 38c0-16 14-26 32-26s32 10 32 26Z" fill="currentColor" opacity="0.1" />
      <path d="M28 38c0-16 14-26 32-26s32 10 32 26" />
      <path d="M25 38h70" strokeWidth="2.2" />
      <path
        d="M32 38c1 3 3 3 4 0s3 3 4 0 3 3 4 0 3 3 4 0 3 3 4 0 3 3 4 0 3 3 4 0 3 3 4 0 3 3 4 0 3 3 4 0 3 3 4 0 3 3 4 0 3 3 4 0 3 3 4 0"
        strokeWidth="1.1"
      />
      <path
        d="M44 22v6M41 23.5l6 3M41 26.5l6-3M60 18v6M57 19.5l6 3M57 22.5l6-3M76 22v6M73 23.5l6 3M73 26.5l6-3"
        strokeWidth="1.1"
        opacity="0.7"
      />
      <path
        d="M54 51c-2-3 2-5 0-8M60 50c-2-3 2-5 0-8M66 51c-2-3 2-5 0-8"
        strokeWidth="1.2"
        opacity="0.55"
      />
      {/* Heated crucible on a tripod */}
      <path d="M47 54h26l-4 16H51Z" fill="currentColor" opacity="0.2" />
      <path d="M47 54h26l-4 16H51Z" />
      <ellipse cx="60" cy="54" rx="13" ry="2.5" fill="var(--paper-page)" />
      <path d="M42 72h36M47 72l-4 9M73 72l4 9" />
      <path d="M60 81c-4-2-5-5-1-9 1 2 3 2 3 0 3 3 2 7-2 9Z" strokeWidth="1.2" />
    </>
  ),

  condensing_column: (
    <>
      <ellipse cx="60" cy="83" rx="26" ry="5" fill="currentColor" opacity="0.12" />
      {/* Boiling flask */}
      <circle cx="60" cy="67" r="14" fill="var(--paper-page)" />
      <path d="M46 69a14 14 0 0 0 28 0Z" fill="currentColor" opacity="0.2" />
      <circle cx="60" cy="67" r="14" />
      {/* Tall bulbed fractionating column */}
      <ellipse cx="60" cy="43" rx="6.5" ry="4.5" fill="currentColor" opacity="0.12" />
      <ellipse cx="60" cy="32" rx="6.5" ry="4.5" fill="currentColor" opacity="0.12" />
      <ellipse cx="60" cy="21" rx="6.5" ry="4.5" fill="currentColor" opacity="0.12" />
      <path d="M56 53v-5c-5-1-7-3-7-5s2-4 7-5v-1c-5-1-7-3-7-5s2-4 7-5v-1c-5-1-7-3-7-5s2-4 7-5v-5M64 53v-5c5-1 7-3 7-5s-2-4-7-5v-1c5-1 7-3 7-5s-2-4-7-5v-1c5-1 7-3 7-5s-2-4-7-5v-5" />
      <path d="M58 45v2M62 34v2M58 23v2" strokeWidth="1.3" opacity="0.6" />
      {/* Stopper, thermometer & take-off arm */}
      <rect x="55" y="7" width="10" height="4" rx="1" fill="var(--paper-page)" />
      <path d="M64 15h18l8 10" />
      <path d="M90 25v6" strokeWidth="1.2" opacity="0.6" />
    </>
  ),

  chlorosulfuric_acid: (
    <>
      <ellipse cx="60" cy="83" rx="34" ry="5" fill="currentColor" opacity="0.12" />
      {/* Dropping funnel */}
      <rect x="56" y="6" width="8" height="5" rx="1" fill="var(--paper-page)" />
      <path d="M56 11c-8 6-9 18 1 25h6c10-7 9-19 1-25Z" fill="var(--paper-page)" />
      <path d="M49 26c1 4 3 7 8 10h6c5-3 7-6 8-10Z" fill="currentColor" opacity="0.3" />
      <path d="M56 11c-8 6-9 18 1 25h6c10-7 9-19 1-25Z" />
      <path d="M60 36v12M54 42h12" />
      <circle cx="60" cy="42" r="2.4" fill="var(--paper-page)" />
      <path d="M60 51c-1.5 2.5-2 4-2 5a2 2 0 0 0 4 0c0-1-.5-2.5-2-5Z" fill="currentColor" />
      {/* Dish of water erupting violently */}
      <path d="M28 66c0 8 14 13 32 13s32-5 32-13Z" fill="currentColor" opacity="0.14" />
      <path d="M28 66c0 8 14 13 32 13s32-5 32-13" />
      <ellipse cx="60" cy="66" rx="32" ry="4" fill="var(--paper-page)" />
      <path d="M53 63l-5-4M67 63l5-4M47 65l-7-2M73 65l7-2" strokeWidth="1.5" />
      <path
        d="M30 56c-4 0-5-6 0-7 0-5 7-6 9-2 4-2 8 2 5 6M80 52c-2-4 3-7 6-4 2-4 9-3 8 2 4 1 3 6-1 6"
        strokeWidth="1.2"
        opacity="0.55"
      />
      <circle cx="44" cy="55" r="1.2" fill="currentColor" />
      <circle cx="77" cy="58" r="1.2" fill="currentColor" />
    </>
  ),

  ammonia: (
    <>
      <ellipse cx="60" cy="82" rx="34" ry="5" fill="currentColor" opacity="0.12" />
      {/* Retort stand & clamp */}
      <path d="M30 80V16M22 80h18" strokeWidth="2.2" />
      <path d="M30 50h31" />
      {/* Inverted flask with ammonia fountain */}
      <circle cx="66" cy="30" r="18" fill="var(--paper-page)" />
      <path d="M51 40a18 18 0 0 0 30 0Z" fill="currentColor" opacity="0.2" />
      <circle cx="66" cy="30" r="18" />
      <path d="M62 47v8h8v-8" fill="var(--paper-page)" />
      <path d="M66 74V24" strokeWidth="1.3" />
      <path d="M66 24c-3-5-9-6-12-2M66 24c3-5 9-6 12-2M66 24c-1-4-1-7 0-9" strokeWidth="1.2" />
      <path d="M53 27h.1M79 27h.1M58 17h.1M74 17h.1" strokeWidth="2.2" />
      {/* Beaker of water drawn upward */}
      <path d="M48 66h36v9c0 3-2 5-5 5H53c-3 0-5-2-5-5Z" fill="currentColor" opacity="0.18" />
      <path d="M46 59l2 1v15c0 3 2 5 5 5h26c3 0 5-2 5-5V60l2-1" />
    </>
  ),

  acetic_acid: (
    <>
      <ellipse cx="62" cy="82" rx="38" ry="5" fill="currentColor" opacity="0.12" />
      {/* Cradle */}
      <path d="M36 66l-5 14M46 66l5 14M68 66l-5 14M78 66l5 14" strokeWidth="2" />
      {/* Vinegar cask on its side */}
      <rect x="52" y="27" width="8" height="5" rx="1" fill="var(--paper-page)" />
      <path d="M30 32h52c3 10 3 26 0 36H30c-3-10-3-26 0-36Z" fill="var(--paper-page)" />
      <path d="M30 32h52c3 10 3 26 0 36H30c-3-10-3-26 0-36Z" fill="currentColor" opacity="0.14" />
      <path d="M30 32h52c3 10 3 26 0 36H30c-3-10-3-26 0-36Z" />
      <path d="M30 41h48M28 50h50M30 59h48" strokeWidth="1" opacity="0.45" />
      <path d="M42 32c-2 12-2 24 0 36M64 32c-2 12-2 24 0 36" strokeWidth="2.2" />
      <ellipse cx="82" cy="50" rx="6" ry="18" fill="var(--paper-page)" />
      <ellipse cx="82" cy="50" rx="6" ry="18" fill="currentColor" opacity="0.2" />
      <ellipse cx="82" cy="50" rx="6" ry="18" />
      {/* Spigot dripping into a cup */}
      <path d="M85 58h9v4M91 58v-4h4" strokeWidth="2" />
      <path
        d="M94 65c-1 1.6-1.4 2.6-1.4 3.4a1.4 1.4 0 0 0 2.8 0c0-.8-.4-1.8-1.4-3.4Z"
        fill="currentColor"
      />
      <path d="M88 72h12l-2 8h-8Z" fill="currentColor" opacity="0.16" />
      <path d="M88 72h12l-2 8h-8Z" />
    </>
  ),

  water_carbonator: (
    <>
      <ellipse cx="60" cy="82" rx="42" ry="5" fill="currentColor" opacity="0.12" />
      {/* Fermentation vat */}
      <path d="M18 42h34l-3 36H21Z" fill="currentColor" opacity="0.16" />
      <path d="M18 42h34l-3 36H21Z" />
      <path d="M19 52h32M20 68h30" strokeWidth="1.4" />
      <path d="M16 38h38v4H16Z" fill="var(--paper-page)" />
      {/* CO₂ pipe with valve */}
      <path d="M35 38V18h47v14" strokeWidth="4" />
      <path d="M35 38V18h47v14" stroke="var(--paper-page)" strokeWidth="1.6" />
      <circle cx="58" cy="18" r="4.5" fill="var(--paper-page)" />
      <path d="M55 15l6 6M61 15l-6 6" strokeWidth="1.1" />
      {/* Water carboy with sparging tube & rising bubbles */}
      <path
        d="M78 36c-10 2-14 10-14 22v14c0 4 3 7 7 7h22c4 0 7-3 7-7V58c0-12-4-20-14-22Z"
        fill="var(--paper-page)"
      />
      <path d="M65 50h34v22c0 4-3 7-7 7H72c-4 0-7-3-7-7Z" fill="currentColor" opacity="0.15" />
      <path d="M78 36c-10 2-14 10-14 22v14c0 4 3 7 7 7h22c4 0 7-3 7-7V58c0-12-4-20-14-22Z" />
      <path d="M78 36v-6h8v6" fill="var(--paper-page)" />
      <path d="M82 32v42" strokeWidth="1.3" />
      <circle cx="86" cy="68" r="1.8" />
      <circle cx="78" cy="61" r="1.5" />
      <circle cx="89" cy="55" r="1.3" />
      <path d="M68 50h28" strokeWidth="1" opacity="0.5" />
    </>
  ),

  tar: (
    <>
      <ellipse cx="58" cy="82" rx="36" ry="4.5" fill="currentColor" opacity="0.1" />
      {/* Pine log sweating tar */}
      <path d="M26 34h54c5 0 8 6 8 14s-3 14-8 14H26Z" fill="currentColor" opacity="0.16" />
      <path d="M26 34h54c5 0 8 6 8 14s-3 14-8 14H26" />
      <path d="M38 41h30M44 48h34M36 55h28" strokeWidth="1" opacity="0.45" />
      <path d="M30 60h52" strokeWidth="3" opacity="0.5" />
      <ellipse cx="26" cy="48" rx="8" ry="14" fill="var(--paper-page)" />
      <ellipse cx="26" cy="48" rx="8" ry="14" />
      <ellipse cx="26" cy="48" rx="5" ry="9" strokeWidth="1" opacity="0.55" />
      <ellipse cx="26" cy="48" rx="2" ry="4" strokeWidth="1" opacity="0.55" />
      {/* Thick black drips & pool */}
      <path
        d="M46 62c0 5 2 7 2 10a2 2 0 0 1-4 0c0-3 2-5 2-10ZM66 62c0 3 1 5 1 7a1.6 1.6 0 0 1-3 0c0-2 2-4 2-7Z"
        fill="currentColor"
        opacity="0.7"
      />
      <ellipse cx="56" cy="79" rx="24" ry="3.5" fill="currentColor" opacity="0.55" />
      <path d="M44 78.5h8" stroke="var(--paper-page)" strokeWidth="1.2" />
      <path d="M48 28c-2-3 2-5 0-8s2-5 0-8M64 28c-2-3 2-5 0-8" strokeWidth="1.2" opacity="0.5" />
    </>
  ),

  ethyl_acetate: (
    <>
      <ellipse cx="58" cy="82" rx="38" ry="5" fill="currentColor" opacity="0.12" />
      {/* Pear – the ester's fruity scent */}
      <path
        d="M40 28c-5 0-6 6-6 12 0 6-12 12-12 24 0 10 8 16 18 16s18-6 18-16c0-12-12-18-12-24 0-6-1-12-6-12Z"
        fill="currentColor"
        opacity="0.16"
      />
      <path d="M40 28c-5 0-6 6-6 12 0 6-12 12-12 24 0 10 8 16 18 16s18-6 18-16c0-12-12-18-12-24 0-6-1-12-6-12Z" />
      <path d="M40 28c0-4 1-7 3-9M43 21c4-4 10-4 13-1-4 4-9 4-13 1Z" />
      <path d="M28 62c0-6 4-10 8-12" strokeWidth="1.2" opacity="0.5" />
      <path d="M46 60h.1M50 68h.1M42 72h.1" strokeWidth="1.8" opacity="0.5" />
      {/* Open bottle of volatile solvent */}
      <rect x="70" y="56" width="22" height="24" rx="3" fill="currentColor" opacity="0.16" />
      <path d="M76 36v8h-3c-2 0-3 1-3 3v30c0 2 1 3 3 3h16c2 0 3-1 3-3V47c0-2-1-3-3-3h-3v-8" />
      <path d="M70 56h22" strokeWidth="1" opacity="0.55" />
      <path
        d="M81 32c-3-4 3-6 0-10s3-6 0-10M88 30c-2-3 2-5 0-8M74 30c-2-3 2-5 0-8"
        strokeWidth="1.2"
        opacity="0.5"
      />
    </>
  ),

  aniline: (
    <>
      <ellipse cx="58" cy="82" rx="36" ry="5" fill="currentColor" opacity="0.12" />
      {/* Benzene ring bearing the amine group */}
      <path d="M54 14 70 23v18L54 50 38 41V23Z" fill="currentColor" opacity="0.12" />
      <path d="M54 14 70 23v18L54 50 38 41V23Z" strokeWidth="2" />
      <circle cx="54" cy="32" r="10" strokeWidth="1.3" />
      <path d="M70 23l9-5" strokeWidth="2" />
      <text x="80" y="20" fontSize="10" stroke="none" fill="currentColor">
        NH₂
      </text>
      {/* Oily drop staining cloth with dye */}
      <path d="M54 55c-2 3-3 5-3 6a3 3 0 0 0 6 0c0-1-1-3-3-6Z" fill="currentColor" opacity="0.45" />
      <path
        d="M22 70c10-3 22 3 32 0s22 3 32 0v9c-10 3-22-3-32 0s-22-3-32 0Z"
        fill="var(--paper-page)"
      />
      <path d="M22 70c10-3 22 3 32 0s22 3 32 0v9c-10 3-22-3-32 0s-22-3-32 0Z" />
      <ellipse cx="54" cy="74" rx="13" ry="3.5" fill="currentColor" opacity="0.4" />
    </>
  ),

  carbonated_water: (
    <>
      <ellipse cx="60" cy="83" rx="26" ry="4.5" fill="currentColor" opacity="0.12" />
      {/* Bendy straw */}
      <path d="M64 76 72 14l4-6h8" strokeWidth="3.4" />
      <path d="M64 76 72 14l4-6h8" stroke="var(--paper-page)" strokeWidth="1.2" />
      {/* Fizzing tumbler */}
      <path d="M39 30h42l-4 48c0 2-2 3-4 3H47c-2 0-4-1-4-3Z" fill="currentColor" opacity="0.12" />
      <path d="M38 22h44l-5 56c0 2-2 3-4 3H47c-2 0-4-1-4-3Z" />
      <path d="M39 30h42" strokeWidth="1" opacity="0.55" />
      <circle cx="50" cy="68" r="2" />
      <circle cx="56" cy="56" r="1.6" />
      <circle cx="48" cy="45" r="1.4" />
      <circle cx="58" cy="38" r="1.2" />
      <circle cx="72" cy="66" r="1.8" />
      <circle cx="76" cy="48" r="1.3" />
      <path d="M46 16h.1M54 12h.1M60 18h.1M42 10h.1M88 18h.1" strokeWidth="2" />
      <path d="M50 8l-2-2M86 13l2-2" strokeWidth="1.1" opacity="0.6" />
    </>
  ),

  acetic_anhydride: (
    <>
      <ellipse cx="58" cy="82" rx="38" ry="5" fill="currentColor" opacity="0.12" />
      {/* Brick furnace cracking acid vapour to ketene */}
      <rect x="32" y="30" width="48" height="48" rx="2" fill="currentColor" opacity="0.14" />
      <rect x="32" y="30" width="48" height="48" rx="2" />
      <path d="M32 54h48M32 66h48M44 54v12M68 54v12M56 66v12" strokeWidth="1" opacity="0.5" />
      <path d="M46 78v-6a10 8 0 0 1 20 0v6" fill="currentColor" opacity="0.35" />
      <path d="M56 77c-4-2-4-5 0-9 4 4 4 7 0 9Z" fill="var(--paper-page)" strokeWidth="1.1" />
      {/* Red-hot reaction tube */}
      <rect x="14" y="36" width="82" height="7" rx="3.5" fill="var(--paper-page)" />
      <path d="M40 39.5h6M53 39.5h6M66 39.5h6" strokeWidth="1.6" opacity="0.6" />
      <path d="M44 30v-4M56 30v-6M68 30v-4" strokeWidth="1.1" opacity="0.55" />
      <path d="M19 36V26M12 18h14l-5 7h-4Z" />
      <path d="M90 43v14" />
      {/* Receiver */}
      <circle cx="90" cy="68" r="9" fill="var(--paper-page)" />
      <path d="M81 69a9 9 0 0 0 18 0Z" fill="currentColor" opacity="0.22" />
      <circle cx="90" cy="68" r="9" />
    </>
  ),

  sodium_bicarbonate: (
    <>
      <ellipse cx="60" cy="82" rx="38" ry="5" fill="currentColor" opacity="0.12" />
      {/* Paper cupcake case */}
      <path d="M30 50h40l-5 30H35Z" fill="currentColor" opacity="0.18" />
      <path d="M30 50h40l-5 30H35Z" />
      <path
        d="M37 52l2 26M44 52l1 26M50 52v26M56 52l-1 26M63 52l-2 26"
        strokeWidth="1"
        opacity="0.55"
      />
      {/* Risen, airy dome */}
      <path
        d="M26 52c0-16 10-26 24-26s24 10 24 26c-4 2-8 2-12 0-4 2-8 2-12 0-4 2-8 2-12 0-4 2-8 2-12 0Z"
        fill="var(--paper-page)"
      />
      <path
        d="M26 52c0-16 10-26 24-26s24 10 24 26c-4 2-8 2-12 0-4 2-8 2-12 0-4 2-8 2-12 0-4 2-8 2-12 0Z"
        fill="currentColor"
        opacity="0.08"
      />
      <path d="M26 52c0-16 10-26 24-26s24 10 24 26c-4 2-8 2-12 0-4 2-8 2-12 0-4 2-8 2-12 0-4 2-8 2-12 0Z" />
      <path
        d="M38 42c0-2 3-2 3 0M48 36c0-2 3-2 3 0M58 42c0-2 3-2 3 0M44 47c0-2 3-2 3 0M54 31c0-2 3-2 3 0M64 47c0-2 3-2 3 0"
        strokeWidth="1.1"
        opacity="0.6"
      />
      {/* Escaping CO₂ */}
      <circle cx="60" cy="18" r="2" />
      <circle cx="67" cy="11" r="1.4" />
      <circle cx="52" cy="14" r="1.2" />
      {/* Spoon of white powder */}
      <ellipse cx="86" cy="76" rx="9" ry="4" fill="var(--paper-page)" />
      <path d="M79 75c2-4 4-6 7-6s5 2 7 6" fill="currentColor" opacity="0.12" />
      <path d="M95 74l8-8" strokeWidth="2.4" />
    </>
  ),

  magnesium: (
    <>
      <ellipse cx="54" cy="82" rx="32" ry="5" fill="currentColor" opacity="0.12" />
      {/* Tongs gripping a magnesium ribbon */}
      <path d="M18 78 56 50M26 84l33-29" strokeWidth="2.6" />
      <path d="M58 52l6-8-4-3 7-7-4-3 7-6" strokeWidth="2.6" />
      {/* Dazzling white flare */}
      <circle cx="74" cy="21" r="5" fill="var(--paper-page)" />
      <path
        d="M74 5v7M74 30v6M58 21h7M83 21h7M63 10l5 5M85 10l-5 5M63 32l5-5M85 32l-5-5"
        strokeWidth="1.6"
      />
      <circle cx="74" cy="21" r="10" strokeWidth="1" opacity="0.35" strokeDasharray="2 3" />
      {/* Falling white oxide ash & smoke */}
      <path d="M80 42h.1M84 50h.1M78 56h.1" strokeWidth="2.2" opacity="0.5" />
      <path d="M90 34c4-2 6 2 10 0" strokeWidth="1.2" opacity="0.4" />
    </>
  ),

  manganese_dioxide: (
    <>
      <ellipse cx="62" cy="82" rx="38" ry="5" fill="currentColor" opacity="0.12" />
      {/* Dry cell built around an MnO₂ cathode */}
      <path d="M30 28v46c0 3 6 5 14 5s14-2 14-5V28" fill="currentColor" opacity="0.1" />
      <path
        d="M30 40c0 3 6 5 14 5s14-2 14-5v24c0 3-6 5-14 5s-14-2-14-5Z"
        fill="currentColor"
        opacity="0.32"
      />
      <path d="M30 28v46c0 3 6 5 14 5s14-2 14-5V28M30 40c0 3 6 5 14 5s14-2 14-5M30 64c0 3 6 5 14 5s14-2 14-5" />
      <ellipse cx="44" cy="28" rx="14" ry="4" fill="var(--paper-page)" />
      <rect x="40" y="19" width="8" height="8" rx="1.5" fill="var(--paper-page)" />
      <path d="M40 56h8M44 52v8" stroke="var(--paper-page)" strokeWidth="2" />
      <path d="M34 32v40" strokeWidth="1.2" opacity="0.4" />
      {/* Black lump of pyrolusite ore */}
      <path d="M64 66l8-12 12-2 10 8 2 12-8 8H70Z" fill="var(--paper-page)" />
      <path d="M64 66l8-12 12-2 10 8 2 12-8 8H70Z" fill="currentColor" opacity="0.5" />
      <path d="M64 66l8-12 12-2 10 8 2 12-8 8H70Z" />
      <path
        d="M72 54l6 10 16-4M78 64l-4 16M78 64l10 16"
        stroke="var(--paper-page)"
        strokeWidth="1.1"
        opacity="0.7"
      />
    </>
  ),

  tungsten_paste: (
    <>
      <ellipse cx="60" cy="82" rx="40" ry="5" fill="currentColor" opacity="0.12" />
      {/* Glass mixing slab */}
      <path d="M18 60l14-14h70L88 60Z" fill="currentColor" opacity="0.08" />
      <path d="M18 60l14-14h70L88 60ZM18 60v5h70v-5M88 65l14-14v-5" />
      {/* Blob of oxide paste & palette knife */}
      <path
        d="M38 55c-2-5 4-8 9-6 2-5 11-5 13 0 5 0 6 6 1 7H42c-3 0-5 0-4-1Z"
        fill="currentColor"
        opacity="0.3"
      />
      <path d="M38 55c-2-5 4-8 9-6 2-5 11-5 13 0 5 0 6 6 1 7H42c-3 0-5 0-4-1Z" />
      <path d="M62 56c6-1 12-1 18-3" strokeWidth="1.4" opacity="0.5" />
      <path d="M64 52l18-24 3 2-18 23Z" fill="var(--paper-page)" />
      <path d="M84 29l8-11 4 3-8 11Z" fill="currentColor" opacity="0.4" />
      <path d="M84 29l8-11 4 3-8 11Z" />
      {/* Filament coil drawn from the paste */}
      <path d="M26 76h6l3-6 3 8 3-8 3 8 3-8 3 8 3-8 3 8 3-8 3 8 3-8 3 6h6" strokeWidth="1.4" />
    </>
  ),

  methanol: (
    <>
      <ellipse cx="62" cy="82" rx="38" ry="5" fill="currentColor" opacity="0.12" />
      {/* Spirit lamp burning wood alcohol */}
      <path
        d="M32 70c-3-8 1-18 12-20h20c11 2 15 12 12 20-2 6-10 9-22 9s-20-3-22-9Z"
        fill="currentColor"
        opacity="0.08"
      />
      <path
        d="M33 64c4 2 38 2 42 0 1 2 1 4 0 6-2 6-10 9-21 9s-19-3-21-9c-1-2-1-4 0-6Z"
        fill="currentColor"
        opacity="0.2"
      />
      <path d="M32 70c-3-8 1-18 12-20h20c11 2 15 12 12 20-2 6-10 9-22 9s-20-3-22-9Z" />
      <rect x="47" y="42" width="14" height="9" rx="1.5" fill="var(--paper-page)" />
      <path d="M54 42v-4" strokeWidth="2" />
      {/* Faint, nearly invisible flame */}
      <path d="M54 38c-7-5-7-14 0-26 7 12 7 21 0 26Z" strokeDasharray="3 2" />
      <path d="M54 36c-3-3-3-7 0-12 3 5 3 9 0 12Z" strokeWidth="1" opacity="0.6" />
      {/* Split log – the wood it is distilled from */}
      <path d="M82 68h14c2 0 3 3 3 6s-1 6-3 6H82" fill="currentColor" opacity="0.16" />
      <path d="M82 68h14c2 0 3 3 3 6s-1 6-3 6H82" />
      <ellipse cx="82" cy="74" rx="4" ry="6" fill="var(--paper-page)" />
      <ellipse cx="82" cy="74" rx="1.6" ry="2.6" strokeWidth="1" opacity="0.6" />
    </>
  ),

  formalin: (
    <>
      <ellipse cx="60" cy="82" rx="28" ry="5" fill="currentColor" opacity="0.12" />
      {/* Specimen jar */}
      <path d="M38 30h44v45c0 3-3 5-6 5H44c-3 0-6-2-6-5Z" fill="currentColor" opacity="0.13" />
      <path d="M38 23h44v52c0 3-3 5-6 5H44c-3 0-6-2-6-5Z" />
      <path d="M38 30h44" strokeWidth="1" opacity="0.55" />
      <rect x="34" y="14" width="52" height="9" rx="2" fill="currentColor" opacity="0.3" />
      <rect x="34" y="14" width="52" height="9" rx="2" />
      <path d="M42 15v7M50 15v7M58 15v7M66 15v7M74 15v7" strokeWidth="1" opacity="0.5" />
      {/* Preserved fish */}
      <path d="M46 48c8-9 22-9 28 0-6 9-20 9-28 0ZM73 48l7-6v12Z" fill="var(--paper-page)" />
      <path d="M46 48c8-9 22-9 28 0-6 9-20 9-28 0ZM73 48l7-6v12Z" />
      <path d="M56 43c-2 3-2 7 0 10M60 46l3 2-3 2M64 46l3 2-3 2" strokeWidth="1" opacity="0.6" />
      <circle cx="51" cy="47" r="1.3" fill="currentColor" />
      <rect x="46" y="62" width="28" height="10" rx="1" fill="var(--paper-page)" />
      <path d="M50 66h20M50 69h12" strokeWidth="1" opacity="0.5" />
      <path d="M42 34v24" strokeWidth="1.2" opacity="0.4" />
    </>
  ),

  phenolic_resin: (
    <>
      <ellipse cx="60" cy="83" rx="38" ry="5" fill="currentColor" opacity="0.12" />
      {/* Moulded Bakelite switch plate */}
      <rect x="26" y="32" width="68" height="46" rx="7" fill="currentColor" opacity="0.3" />
      <rect x="26" y="32" width="68" height="46" rx="7" />
      <circle cx="34" cy="40" r="2.6" fill="var(--paper-page)" />
      <circle cx="86" cy="70" r="2.6" fill="var(--paper-page)" />
      <path d="M32.5 41.5l3-3M84.5 71.5l3-3" strokeWidth="1" />
      {/* Glossy domed housing & toggle */}
      <circle cx="60" cy="55" r="17" fill="var(--paper-page)" />
      <circle cx="60" cy="55" r="17" fill="currentColor" opacity="0.4" />
      <circle cx="60" cy="55" r="17" />
      <path d="M48 49a13 13 0 0 1 9-8" stroke="var(--paper-page)" strokeWidth="2.2" />
      <path d="M60 55l11-26" strokeWidth="4" />
      <circle cx="71" cy="28" r="3.2" fill="var(--paper-page)" />
      <circle cx="60" cy="55" r="4" fill="var(--paper-page)" />
    </>
  ),

  rochelle_salt: (
    <>
      <ellipse cx="60" cy="83" rx="32" ry="5" fill="currentColor" opacity="0.12" />
      {/* Press squeezing the crystal */}
      <path d="M60 20V9M52 9h16" strokeWidth="2.4" />
      <rect x="34" y="20" width="52" height="6" rx="1" fill="currentColor" opacity="0.3" />
      <rect x="34" y="20" width="52" height="6" rx="1" />
      <rect x="34" y="70" width="52" height="6" rx="1" fill="currentColor" opacity="0.3" />
      <rect x="34" y="70" width="52" height="6" rx="1" />
      {/* Prismatic Rochelle-salt crystal */}
      <path d="M44 34l8-8h16l8 8v28l-8 8H52l-8-8Z" fill="var(--paper-page)" />
      <path d="M44 34l8-8v44l-8-8ZM76 34l-8-8v44l8-8Z" fill="currentColor" opacity="0.22" />
      <path d="M44 34l8-8h16l8 8v28l-8 8H52l-8-8ZM52 26v44M68 26v44" />
      <path d="M58 34v28M62 36v24" strokeWidth="1" opacity="0.45" />
      {/* Leads & spark of piezo voltage */}
      <path d="M86 23h8v14M86 73h8V57" strokeWidth="1.3" />
      <path d="M95 37l-5 9h7l-4 10" strokeWidth="1.6" />
    </>
  ),

  paper: (
    <>
      <ellipse cx="60" cy="82" rx="40" ry="5" fill="currentColor" opacity="0.12" />
      {/* Papermaking mould: framed screen */}
      <path d="M16 66l20-28h70L86 66Z" fill="currentColor" opacity="0.14" />
      <path d="M16 66l20-28h70L86 66ZM16 66v5h70v-5M86 71l20-28v-5" />
      <path d="M24 63l15-21h58L82 63Z" fill="currentColor" opacity="0.14" />
      <path d="M24 63l15-21h58L82 63Z" strokeWidth="1.2" />
      <path
        d="M40 63l15-21M54 63l15-21M68 63l15-21M28 57h58M33 50h58"
        strokeWidth="1"
        opacity="0.45"
      />
      {/* Fresh sheet peeling up at one corner */}
      <path d="M30 60l12-16h46l-6 9c-3 4-6 6-10 7Z" fill="var(--paper-page)" />
      <path d="M30 60l12-16h46l-6 9c-3 4-6 6-10 7Z" />
      <path d="M82 53c-1 4-4 6-10 7 2-3 5-6 10-7Z" fill="currentColor" opacity="0.25" />
      <path d="M40 54l6-1M52 49l7 1M60 55l6-1M48 58h5M66 48l6 1" strokeWidth="1" opacity="0.4" />
    </>
  ),

  sodium_hypochlorite: (
    <>
      <ellipse cx="58" cy="82" rx="40" ry="5" fill="currentColor" opacity="0.12" />
      {/* Bleach jug with moulded handle */}
      <path
        d="M46 40c0-6 4-10 10-10h24c6 0 10 4 10 10v36c0 2-2 4-4 4H50c-2 0-4-2-4-4Z"
        fill="currentColor"
        opacity="0.12"
      />
      <path d="M46 40c0-6 4-10 10-10h24c6 0 10 4 10 10v36c0 2-2 4-4 4H50c-2 0-4-2-4-4Z" />
      <path d="M54 30v-8h10v8" />
      <rect x="52" y="15" width="14" height="7" rx="1.5" fill="currentColor" opacity="0.3" />
      <rect x="52" y="15" width="14" height="7" rx="1.5" />
      <path d="M70 34h10c2 0 4 2 4 4v8c0 2-2 3-4 3H70Z" fill="var(--paper-page)" />
      <rect x="52" y="53" width="32" height="18" rx="2" fill="var(--paper-page)" />
      <path d="M68 56v12M62 62h12M64 58l8 8M72 58l-8 8" strokeWidth="1.1" />
      {/* Half-bleached cloth */}
      <path d="M18 60c6-2 10 2 16 0v20c-6 2-10-2-16 0Z" fill="var(--paper-page)" />
      <path d="M18 60c6-2 10 2 16 0v9c-6 2-10-2-16 0Z" fill="currentColor" opacity="0.4" />
      <path d="M18 60c6-2 10 2 16 0v20c-6 2-10-2-16 0Z" />
    </>
  ),

  glue: (
    <>
      <ellipse cx="62" cy="82" rx="40" ry="5" fill="currentColor" opacity="0.12" />
      {/* Glue pot of simmered hide glue */}
      <path d="M24 46h44v24c0 5-5 9-10 9H34c-5 0-10-4-10-9Z" fill="currentColor" opacity="0.16" />
      <path d="M24 46h44v24c0 5-5 9-10 9H34c-5 0-10-4-10-9Z" />
      <path d="M24 52h-5c-2 0-3 2-3 4s1 4 3 4h5" />
      <ellipse cx="46" cy="46" rx="22" ry="4.5" fill="var(--paper-page)" />
      <ellipse cx="46" cy="46.5" rx="18" ry="3" fill="currentColor" opacity="0.4" />
      <ellipse cx="46" cy="46" rx="22" ry="4.5" />
      <path
        d="M64 47c0 6 2 9 2 13a2 2 0 0 1-4 0c0-4 2-7 2-13Z"
        fill="currentColor"
        opacity="0.45"
      />
      <path d="M48 46 70 14" strokeWidth="3" />
      <path d="M36 38c-2-3 2-5 0-8M54 36c-2-3 2-5 0-8" strokeWidth="1.2" opacity="0.5" />
      {/* Two wood blocks bonded with a glue bead */}
      <path d="M76 70h22v10H76ZM80 60h20v10H80Z" fill="currentColor" opacity="0.14" />
      <path d="M76 70h22v10H76ZM80 60h20v10H80Z" />
      <path d="M80 70c2 2 4-1 6 1s4-1 6 1 4-1 6 1" strokeWidth="1.4" />
      <path d="M80 76h14M84 64h12" strokeWidth="1" opacity="0.45" />
    </>
  ),
};
