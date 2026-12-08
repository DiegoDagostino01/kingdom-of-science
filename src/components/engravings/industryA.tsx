import type { ReactNode } from 'react';

export const ENGRAVINGS: Record<string, ReactNode> = {
  wire_centrifuge: (
    <>
      <ellipse cx="60" cy="82" rx="30" ry="5" fill="currentColor" opacity="0.12" />
      {/* Spindle & base */}
      <path d="M60 62v16M46 79h28M52 79l8-6 8 6" />
      {/* Perforated drum */}
      <path d="M38 32v24c0 4 10 7 22 7s22-3 22-7V32" fill="currentColor" opacity="0.14" />
      <path d="M38 32v24c0 4 10 7 22 7s22-3 22-7V32" />
      <ellipse cx="60" cy="32" rx="22" ry="6" fill="var(--paper-page)" />
      <ellipse cx="60" cy="32" rx="22" ry="6" />
      <ellipse cx="60" cy="32" rx="15" ry="3.6" fill="currentColor" opacity="0.25" />
      <path
        d="M44 44h.1M52 45h.1M60 45.5h.1M68 45h.1M76 44h.1M44 52h.1M52 53h.1M60 53.5h.1M68 53h.1M76 52h.1"
        strokeWidth="2.4"
      />
      {/* Flung threads */}
      <path
        d="M38 44c-7 1-12 5-19 4M38 52c-6 3-10 8-17 10M82 44c7 1 12 5 19 4M82 52c6 3 10 8 17 10"
        strokeWidth="1.1"
        opacity="0.6"
      />
      {/* Spin arrow */}
      <path d="M46 19c8-4 20-4 28 0M74 19l-5-3M74 19l-5 2" strokeWidth="1.3" />
    </>
  ),

  cotton_candy_machine: (
    <>
      <ellipse cx="60" cy="82" rx="30" ry="5" fill="currentColor" opacity="0.12" />
      {/* Pedestal */}
      <path d="M52 66h16l5 13H47Z" fill="currentColor" opacity="0.2" />
      <path d="M52 66h16l5 13H47Z" />
      {/* Catch bowl */}
      <path d="M24 52c2 10 14 15 36 15s34-5 36-15" fill="currentColor" opacity="0.12" />
      <path d="M24 52c2 10 14 15 36 15s34-5 36-15" />
      <ellipse cx="60" cy="52" rx="36" ry="6" fill="var(--paper-page)" />
      <ellipse cx="60" cy="52" rx="36" ry="6" />
      <path d="M54 52v-4h12v4" />
      <path d="M32 52c7-3 12 2 18-1M70 51c6 3 11-2 18 1" strokeWidth="1" opacity="0.55" />
      {/* Fluffy floss cloud on a stick */}
      <path d="M66 36l6 12" strokeWidth="2" />
      <path
        d="M45 36c-6 0-8-7-3-10-1-7 7-10 11-6 2-6 12-7 15-1 6-2 12 3 10 8 6 2 4 10-2 10-2 4-9 5-12 2-4 3-11 3-13-1-2 1-5 0-6-2Z"
        fill="var(--paper-page)"
      />
      <path
        d="M45 36c-6 0-8-7-3-10-1-7 7-10 11-6 2-6 12-7 15-1 6-2 12 3 10 8 6 2 4 10-2 10-2 4-9 5-12 2-4 3-11 3-13-1-2 1-5 0-6-2Z"
        fill="currentColor"
        opacity="0.1"
      />
      <path d="M45 36c-6 0-8-7-3-10-1-7 7-10 11-6 2-6 12-7 15-1 6-2 12 3 10 8 6 2 4 10-2 10-2 4-9 5-12 2-4 3-11 3-13-1-2 1-5 0-6-2Z" />
      <path d="M50 30c4-3 8 1 12-2M56 37c4-2 9 1 13-2" strokeWidth="1" opacity="0.5" />
    </>
  ),

  rack_pinion: (
    <>
      <ellipse cx="60" cy="82" rx="40" ry="4.5" fill="currentColor" opacity="0.12" />
      {/* Toothed rack */}
      <path
        d="M20 58h2l2-5h4l2 5h2l2-5h4l2 5h2l2-5h4l2 5h2l2-5h4l2 5h2l2-5h4l2 5h2l2-5h4l2 5h2l2-5h4l2 5h2l2-5h4l2 5V68H20Z"
        fill="currentColor"
        opacity="0.18"
      />
      <path d="M20 58h2l2-5h4l2 5h2l2-5h4l2 5h2l2-5h4l2 5h2l2-5h4l2 5h2l2-5h4l2 5h2l2-5h4l2 5h2l2-5h4l2 5h2l2-5h4l2 5V68H20Z" />
      <path d="M22 63h76" strokeWidth="1" opacity="0.45" />
      {/* Pinion gear */}
      <circle
        cx="60"
        cy="36"
        r="17"
        strokeWidth="5"
        strokeDasharray="3.4 3.276"
        strokeLinecap="butt"
      />
      <circle cx="60" cy="36" r="14.5" fill="var(--paper-page)" />
      <circle cx="60" cy="36" r="14.5" fill="currentColor" opacity="0.14" />
      <circle cx="60" cy="36" r="14.5" />
      <circle cx="60" cy="36" r="4" />
      <path d="M60 23v9M60 40v9M47 36h9M64 36h9" strokeWidth="1.2" opacity="0.6" />
      {/* Back-and-forth arrow */}
      <path d="M30 76h60M30 76l5-3M30 76l5 3M90 76l-5-3M90 76l-5 3" strokeWidth="1.3" />
    </>
  ),

  siphon: (
    <>
      <ellipse cx="62" cy="82" rx="40" ry="4.5" fill="currentColor" opacity="0.12" />
      {/* Raised block */}
      <rect x="18" y="60" width="32" height="20" rx="1" fill="currentColor" opacity="0.1" />
      <rect x="18" y="60" width="32" height="20" rx="1" />
      <path d="M22 66h24M22 73h24" strokeWidth="1" opacity="0.45" />
      {/* Upper and lower buckets with water */}
      <path d="M21 40h26l-2 20H23Z" fill="currentColor" opacity="0.22" />
      <path d="M19 32h30l-4 28H23Z" />
      <path d="M74 60h26l-2 20H76Z" fill="currentColor" opacity="0.22" />
      <path d="M72 50h30l-4 30H76Z" />
      {/* Hollow bent tube */}
      <path d="M38 54V22c0-5 4-8 9-8h32c5 0 9 3 9 8v50" strokeWidth="5" />
      <path
        d="M38 54V22c0-5 4-8 9-8h32c5 0 9 3 9 8v50"
        stroke="var(--paper-page)"
        strokeWidth="2.2"
      />
      {/* Flow direction */}
      <path d="M58 14h10M68 14l-3-2M68 14l-3 2" strokeWidth="1.1" opacity="0.7" />
      <path d="M88 74v3M85 76l-1 3M91 76l1 3" strokeWidth="1" opacity="0.6" />
    </>
  ),

  heating_set: (
    <>
      <ellipse cx="60" cy="82" rx="36" ry="5" fill="currentColor" opacity="0.12" />
      {/* Insulated chamber with flue */}
      <path d="M74 24V12h8v12" />
      <rect x="32" y="24" width="56" height="38" rx="3" fill="currentColor" opacity="0.18" />
      <rect x="32" y="24" width="56" height="38" rx="3" />
      <path d="M36 32h8M76 32h8M36 54h8M76 54h8" strokeWidth="1" opacity="0.5" />
      {/* Window with resistance coil around crucible */}
      <rect x="46" y="32" width="28" height="22" rx="2" fill="var(--paper-page)" />
      <rect x="46" y="32" width="28" height="22" rx="2" />
      <path d="M55 40h10l-2 9h-6Z" fill="currentColor" opacity="0.35" />
      <path d="M48 51c2-3 3 3 5 0s3 3 5 0 3 3 5 0 3 3 5 0 3 3 5 0" strokeWidth="1.1" />
      <path d="M60 36v-2M53 38l-2-2M67 38l2-2" strokeWidth="1" opacity="0.65" />
      {/* Fire grate & flames below */}
      <path d="M36 62v16M84 62v16M36 78h48" />
      <path d="M46 76c-2-5 3-7 3-11 3 3 5 6 3 11M58 76c-2-6 3-8 3-13 3 4 5 8 3 13M70 76c-2-5 3-7 3-11 3 3 5 6 3 11" />
      {/* Electric leads */}
      <path d="M32 36c-6 0-8-6-12-6M32 48c-6 0-8 6-12 6M22 24l-4 7h5l-3 7" strokeWidth="1.2" />
    </>
  ),

  stove: (
    <>
      <ellipse cx="58" cy="82" rx="34" ry="5" fill="currentColor" opacity="0.12" />
      {/* Stovepipe */}
      <path d="M74 40V14h8v26" fill="currentColor" opacity="0.15" />
      <path d="M74 40V14h8v26M74 22h8M74 31h8" />
      <path d="M78 10c-2-3 2-4 0-7M83 11c-1-2 2-3 1-5" strokeWidth="1.1" opacity="0.5" />
      {/* Cast-iron body on legs */}
      <rect x="28" y="40" width="56" height="30" rx="2" fill="currentColor" opacity="0.22" />
      <rect x="28" y="40" width="56" height="30" rx="2" />
      <path d="M24 40h64M32 70l-2 10M80 70l2 10" strokeWidth="2.2" />
      {/* Firebox door with draught slots & oven door */}
      <rect x="34" y="47" width="22" height="17" rx="1.5" fill="var(--paper-page)" />
      <rect x="34" y="47" width="22" height="17" rx="1.5" />
      <path d="M38 53h14M38 58h14" strokeWidth="1.6" />
      <rect x="62" y="47" width="16" height="17" rx="1.5" />
      <path d="M66 52h8" />
      {/* Kettle on hob */}
      <path d="M38 40c0-8 4-11 11-11s11 3 11 11" fill="var(--paper-page)" />
      <path d="M38 40c0-8 4-11 11-11s11 3 11 11M59 35l6-5M43 30c0-6 12-6 12 0" />
    </>
  ),

  lathe: (
    <>
      <ellipse cx="60" cy="82" rx="42" ry="4.5" fill="currentColor" opacity="0.12" />
      {/* Bed on open legs */}
      <rect x="18" y="56" width="84" height="7" fill="currentColor" opacity="0.18" />
      <rect x="18" y="56" width="84" height="7" />
      <path d="M26 63v16M94 63v16M21 79h10M89 79h10" />
      <path d="M28 68h64" strokeWidth="1" opacity="0.5" />
      {/* Headstock & chuck */}
      <rect x="20" y="30" width="20" height="26" rx="1.5" fill="currentColor" opacity="0.24" />
      <rect x="20" y="30" width="20" height="26" rx="1.5" />
      <rect x="40" y="35" width="6" height="18" rx="1" fill="var(--paper-page)" />
      <rect x="40" y="35" width="6" height="18" rx="1" />
      {/* Workpiece between centres */}
      <rect x="46" y="40" width="38" height="8" fill="currentColor" opacity="0.1" />
      <rect x="46" y="40" width="38" height="8" />
      <path d="M56 40v8M64 40v8" strokeWidth="1" opacity="0.5" />
      {/* Tailstock */}
      <path d="M88 32h10v24H86l2-12ZM84 42h4v4h-4l-2-2Z" />
      {/* Tool post, cutter & curling chip */}
      <path d="M58 56v-5h14v5Z" fill="currentColor" opacity="0.3" />
      <path d="M58 56v-5h14v5M62 51l4-3 4 3" />
      <path d="M52 34c4-3 10-3 14 0M66 34l-4-2M66 34l-4 1" strokeWidth="1.2" />
    </>
  ),

  steam_furnace: (
    <>
      <ellipse cx="60" cy="82" rx="30" ry="5" fill="currentColor" opacity="0.12" />
      {/* Plinth */}
      <path d="M36 76h48v5H36Z" fill="currentColor" opacity="0.2" />
      <path d="M36 76h48v5H36Z" />
      {/* Riveted vertical boiler shell */}
      <path d="M42 30c0-11 36-11 36 0v46H42Z" fill="currentColor" opacity="0.15" />
      <path d="M42 30c0-11 36-11 36 0v46H42Z" />
      <path d="M42 46h36M42 60h36" />
      <path d="M44 49h33M44 63h33" strokeWidth="2" strokeDasharray="0.1 4" />
      {/* Pressure gauge */}
      <circle cx="60" cy="36" r="6" fill="var(--paper-page)" />
      <circle cx="60" cy="36" r="6" />
      <path d="M60 36l3.5-3.5" strokeWidth="1.3" />
      {/* Firedoor with glow */}
      <rect x="51" y="64" width="18" height="12" rx="2" fill="currentColor" opacity="0.32" />
      <rect x="51" y="64" width="18" height="12" rx="2" />
      {/* Safety valve, steam pipe & plume */}
      <path d="M60 22v-6M56 16h8M78 40h10V28" />
      <path
        d="M86 25c-4-1-4-7 1-7 1-5 8-5 9 0 5 0 5 7 0 8M55 12c-2-3 1-5 0-8"
        strokeWidth="1.2"
        opacity="0.6"
      />
    </>
  ),

  casted_parts: (
    <>
      <ellipse cx="60" cy="82" rx="40" ry="5" fill="currentColor" opacity="0.12" />
      {/* Flanged engine cylinder casting */}
      <path d="M28 30v40c0 3 6 5 14 5s14-2 14-5V30" fill="currentColor" opacity="0.2" />
      <path d="M28 30v40c0 3 6 5 14 5s14-2 14-5V30" />
      <path d="M24 66c0 4 8 7 18 7s18-3 18-7" />
      <ellipse cx="42" cy="30" rx="18" ry="6" fill="var(--paper-page)" />
      <ellipse cx="42" cy="30" rx="18" ry="6" />
      <ellipse cx="42" cy="30" rx="11" ry="3.5" fill="currentColor" opacity="0.4" />
      <path d="M33 40v28M38 42v28" strokeWidth="1" opacity="0.45" />
      {/* Piston & connecting rod */}
      <path d="M68 48v16c0 2.5 5 4 12 4s12-1.5 12-4V48" fill="currentColor" opacity="0.14" />
      <path d="M68 48v16c0 2.5 5 4 12 4s12-1.5 12-4V48" />
      <path
        d="M68 53c0 2.5 5 4 12 4s12-1.5 12-4M68 57c0 2.5 5 4 12 4s12-1.5 12-4"
        strokeWidth="1.1"
        opacity="0.7"
      />
      <ellipse cx="80" cy="48" rx="12" ry="4" fill="var(--paper-page)" />
      <ellipse cx="80" cy="48" rx="12" ry="4" />
      <path d="M78 47V25M82 47V25" />
      <circle cx="80" cy="20" r="5.5" />
    </>
  ),

  carbon_fiber_shield: (
    <>
      <ellipse cx="60" cy="84" rx="26" ry="4" fill="currentColor" opacity="0.12" />
      {/* Laminated heater shield */}
      <path
        d="M60 12c11 6 21 8 33 7v24c0 20-14 32-33 41-19-9-33-21-33-41V19c12 1 22-1 33-7Z"
        fill="currentColor"
        opacity="0.16"
      />
      <path d="M60 12c11 6 21 8 33 7v24c0 20-14 32-33 41-19-9-33-21-33-41V19c12 1 22-1 33-7Z" />
      <path d="M60 20c9 5 17 6 26 6v18c0 15-10 26-26 33-16-7-26-18-26-33V26c9 0 17-1 26-6Z" />
      {/* Cross-ply fibre weave */}
      <path
        d="M77 25L86 34M63 21L86 44M54 22L84 53M46 24L81 59M38 26L77 65M34 32L72 70M34 42L66 74M36 54L58 76M34 34L43 25M34 44L57 21M36 53L66 22M39 59L74 24M43 65L82 26M48 70L86 32M54 74L86 42M62 76L84 54"
        strokeWidth="1"
        opacity="0.5"
      />
      {/* Layer edges */}
      <path d="M30 23c10 0 20-2 30-7M90 23c-10 0-20-2-30-7" strokeWidth="1" opacity="0.6" />
    </>
  ),

  rupture_disk_cannon: (
    <>
      <ellipse cx="56" cy="82" rx="36" ry="4.5" fill="currentColor" opacity="0.12" />
      {/* Tripod mount */}
      <path d="M54 52 40 80M58 52l12 28M56 52v28" />
      {/* Pressure tank with gauge */}
      <circle cx="32" cy="46" r="13" fill="currentColor" opacity="0.22" />
      <circle cx="32" cy="46" r="13" />
      <path d="M32 33v-5" />
      <circle cx="32" cy="24" r="4" fill="var(--paper-page)" />
      <path d="M32 24l2-2" strokeWidth="1.2" />
      {/* Burst-disk flange */}
      <ellipse cx="48" cy="44" rx="3" ry="10" fill="var(--paper-page)" />
      <ellipse cx="48" cy="44" rx="3" ry="10" />
      <path d="M48 30l-1-4M44 31l-3-3M52 31l2-4" strokeWidth="1.1" opacity="0.7" />
      {/* Barrel */}
      <path d="M51 39 90 31l2 9-41 9Z" fill="currentColor" opacity="0.14" />
      <path d="M51 39 90 31l2 9-41 9Z" />
      <path d="M88 31.5l2 9" strokeWidth="2.6" />
      {/* Launched shot */}
      <circle cx="102" cy="32" r="3.5" fill="currentColor" opacity="0.4" />
      <path d="M96 28h-3M97 36h-3" strokeWidth="1.1" opacity="0.6" />
    </>
  ),

  refrigerator: (
    <>
      <ellipse cx="58" cy="83" rx="38" ry="4.5" fill="currentColor" opacity="0.12" />
      {/* Insulated cold cabinet */}
      <rect x="24" y="34" width="42" height="46" rx="3" fill="currentColor" opacity="0.12" />
      <rect x="24" y="34" width="42" height="46" rx="3" />
      <rect x="29" y="39" width="32" height="36" rx="1.5" />
      <path d="M57 52v10" strokeWidth="2.2" />
      {/* Frost crystal */}
      <path d="M43 48v18M35 52l16 10M35 62l16-10M41 49l2 2 2-2M41 65l2-2 2 2" strokeWidth="1.2" />
      {/* Finned Stirling cylinder on top */}
      <rect x="32" y="20" width="16" height="14" rx="1" fill="currentColor" opacity="0.22" />
      <rect x="32" y="20" width="16" height="14" rx="1" />
      <path d="M29 24h22M29 28h22" strokeWidth="1.1" />
      {/* Crank rod to water wheel */}
      <path d="M40 20v-6h28l18 26" />
      <circle cx="86" cy="54" r="14" />
      <circle cx="86" cy="54" r="2.5" />
      <path d="M86 40v28M72 54h28M76 44l20 20M96 44 76 64" strokeWidth="1.1" opacity="0.6" />
      <path d="M70 72c4 3 8 3 12 0s8-3 12 0" strokeWidth="1.2" opacity="0.6" />
    </>
  ),

  printing_stamp: (
    <>
      <ellipse cx="60" cy="82" rx="40" ry="4.5" fill="currentColor" opacity="0.1" />
      {/* Paper sheet with fresh impression */}
      <path d="M18 78l18-14h66l-18 14Z" fill="var(--paper-page)" />
      <path d="M18 78l18-14h66l-18 14Z" />
      <path d="M38 75l10-8h34l-10 8Z" fill="currentColor" opacity="0.25" />
      <ellipse cx="60" cy="71" rx="6" ry="2.6" strokeWidth="1" />
      {/* Stamp block with engraved plate */}
      <path d="M42 34l6-5h32l-6 5Z" fill="currentColor" opacity="0.25" />
      <path d="M74 34l6-5v12l-6 5Z" fill="currentColor" opacity="0.35" />
      <path d="M42 34h32v12H42ZM42 34l6-5h32l-6 5M74 46l6-5V29" />
      <path d="M43 46h30v4H43Z" fill="currentColor" opacity="0.45" />
      <path d="M45 40c3-3 5 3 8 0s5 3 8 0 5 3 8 0" strokeWidth="1" opacity="0.6" />
      {/* Turned handle & knob */}
      <path d="M58 31V19h6v10" fill="var(--paper-page)" />
      <path d="M58 31V19h6v10" />
      <ellipse cx="61" cy="15" rx="7" ry="5" fill="currentColor" opacity="0.2" />
      <ellipse cx="61" cy="15" rx="7" ry="5" />
      <path d="M44 56v4M60 54v6M76 56v4" strokeWidth="1.1" opacity="0.55" />
    </>
  ),

  paper_currency: (
    <>
      <ellipse cx="60" cy="83" rx="40" ry="4.5" fill="currentColor" opacity="0.12" />
      {/* Notes fanned behind */}
      <path d="M24 30l68-10 6 42-68 10Z" fill="currentColor" opacity="0.14" />
      <path d="M24 30l68-10 6 42-68 10Z" />
      {/* Front banknote */}
      <rect x="20" y="36" width="80" height="42" rx="2" fill="var(--paper-page)" />
      <rect x="20" y="36" width="80" height="42" rx="2" />
      <rect x="24" y="40" width="72" height="34" rx="1" strokeWidth="1.1" opacity="0.6" />
      {/* Portrait medallion */}
      <ellipse cx="60" cy="57" rx="10" ry="13" fill="currentColor" opacity="0.14" />
      <ellipse cx="60" cy="57" rx="10" ry="13" />
      <path d="M54 68c0-5 2-7 5-8-3-2-3-8 1-9 4 0 5 4 3 8 3 1 4 4 4 9" strokeWidth="1.2" />
      {/* Corner rosettes & lettering */}
      <circle cx="33" cy="49" r="5" />
      <circle cx="87" cy="65" r="5" />
      <path d="M33 44v10M28 49h10M87 60v10M82 65h10" strokeWidth="1" opacity="0.6" />
      <path d="M28 66h16M28 70h12M76 46h16M80 50h12" strokeWidth="1.1" opacity="0.5" />
    </>
  ),

  woven_cloth: (
    <>
      <ellipse cx="60" cy="82" rx="38" ry="4.5" fill="currentColor" opacity="0.12" />
      {/* Unrolled plain-weave length */}
      <path d="M28 44h62l6 34H32Z" fill="var(--paper-page)" />
      <path
        d="M30 52h61M30 60h62M31 68h63M32 75h63"
        strokeWidth="5"
        strokeDasharray="5 5"
        strokeLinecap="butt"
        opacity="0.18"
      />
      <path
        d="M30 52h61M30 60h62M31 68h63M32 75h63"
        strokeWidth="5"
        strokeDasharray="5 5"
        strokeDashoffset="5"
        strokeLinecap="butt"
        opacity="0.08"
      />
      <path d="M28 44h62l6 34H32Z" />
      <path
        d="M38 44l2 34M48 44l2 34M58 44l2 34M68 44l2 34M78 44l2 34M88 50l2 28"
        strokeWidth="0.9"
        opacity="0.5"
      />
      {/* Cloth bolt */}
      <path d="M30 22h58v24H30Z" fill="currentColor" opacity="0.2" />
      <path d="M30 22h58M30 46h58" />
      <ellipse cx="30" cy="34" rx="6" ry="12" fill="var(--paper-page)" />
      <ellipse cx="30" cy="34" rx="6" ry="12" />
      <ellipse cx="30" cy="34" rx="3.5" ry="7.5" strokeWidth="1" opacity="0.6" />
      <circle cx="30" cy="34" r="1.6" fill="currentColor" />
      <path d="M88 22c4 0 6 5 6 12s-2 12-6 12" />
      <path d="M40 28h44M40 34h44M40 40h44" strokeWidth="1" opacity="0.45" />
    </>
  ),

  woven_clothing: (
    <>
      <ellipse cx="60" cy="84" rx="30" ry="3.5" fill="currentColor" opacity="0.1" />
      {/* Hanger */}
      <path d="M60 22v-4c0-3 5-3 5-6s-4-4-6-2" strokeWidth="1.5" />
      <path d="M60 22 34 31M60 22l26 9" />
      {/* Hemp tunic */}
      <path
        d="M46 26 30 31l-12 17 9 6 9-10v36h48V44l9 10 9-6-12-17-16-5c-3 6-8 8-14 8s-11-2-14-8Z"
        fill="currentColor"
        opacity="0.16"
      />
      <path d="M46 26 30 31l-12 17 9 6 9-10v36h48V44l9 10 9-6-12-17-16-5c-3 6-8 8-14 8s-11-2-14-8Z" />
      {/* Stitched seams & hems */}
      <path
        d="M39 76h42M36 44v-3M84 44v-3M24 50l8 5M96 50l-8 5M60 34v38"
        strokeWidth="1.1"
        strokeDasharray="2 2.4"
        opacity="0.7"
      />
      {/* Weave texture & folds */}
      <path d="M44 48v24M76 48v24M50 56l-2 14M70 56l2 14" strokeWidth="1" opacity="0.4" />
      <circle cx="60" cy="40" r="1.2" fill="currentColor" />
      <circle cx="60" cy="48" r="1.2" fill="currentColor" />
    </>
  ),

  playing_cards: (
    <>
      <ellipse cx="60" cy="82" rx="36" ry="4.5" fill="currentColor" opacity="0.12" />
      {/* Fanned deck */}
      <g transform="rotate(-24 60 78)">
        <rect x="44" y="22" width="32" height="46" rx="3" fill="var(--paper-page)" />
        <rect x="44" y="22" width="32" height="46" rx="3" />
        <rect x="48" y="26" width="24" height="38" rx="1.5" fill="currentColor" opacity="0.18" />
        <path
          d="M48 36l10-10M48 50l24-24M52 64l20-20M66 64l6-6M48 26l24 24M48 40l24 24M58 64l-10-10M62 26l10 10"
          strokeWidth="0.9"
          opacity="0.5"
        />
      </g>
      <g transform="rotate(-6 60 78)">
        <rect x="44" y="20" width="32" height="46" rx="3" fill="var(--paper-page)" />
        <rect x="44" y="20" width="32" height="46" rx="3" />
        <path d="M60 37l5 6-5 6-5-6Z" fill="currentColor" opacity="0.3" />
      </g>
      <g transform="rotate(14 60 78)">
        <rect x="44" y="20" width="32" height="46" rx="3" fill="var(--paper-page)" />
        <rect x="44" y="20" width="32" height="46" rx="3" />
        <path
          d="M60 34c-6 6-9 8-9 12 0 3 4 5 8 2l-2 6h6l-2-6c4 3 8 1 8-2 0-4-3-6-9-12Z"
          fill="currentColor"
          opacity="0.55"
        />
        <path d="M48 26v5M71 55v5" strokeWidth="1.4" />
      </g>
    </>
  ),

  crude_oil: (
    <>
      <ellipse cx="56" cy="82" rx="36" ry="5" fill="currentColor" opacity="0.18" />
      {/* Steel oil drum with rolling hoops */}
      <path d="M32 24v52c0 3 9 5 20 5s20-2 20-5V24" fill="currentColor" opacity="0.2" />
      <path d="M32 24v52c0 3 9 5 20 5s20-2 20-5V24" />
      <path d="M32 41c0 3 9 5 20 5s20-2 20-5M32 59c0 3 9 5 20 5s20-2 20-5" />
      <ellipse cx="52" cy="24" rx="20" ry="5.5" fill="var(--paper-page)" />
      <ellipse cx="52" cy="24" rx="20" ry="5.5" />
      <circle cx="60" cy="24" r="2" fill="currentColor" opacity="0.5" />
      <path d="M38 30v8M40 48v8M40 66v8" strokeWidth="1.2" opacity="0.5" />
      {/* Oil oozing over the rim */}
      <path d="M40 28c0 6 2 9 3 14s-2 6-2 2l-1-10" fill="currentColor" opacity="0.55" />
      {/* Big dark droplet & pool */}
      <path
        d="M90 34c-6 9-9 13-9 18a9 9 0 0 0 18 0c0-5-3-9-9-18Z"
        fill="currentColor"
        opacity="0.45"
      />
      <path d="M90 34c-6 9-9 13-9 18a9 9 0 0 0 18 0c0-5-3-9-9-18Z" />
      <path d="M86 52c0-3 1-5 3-7" strokeWidth="1.2" stroke="var(--paper-page)" />
      <ellipse cx="82" cy="78" rx="14" ry="3" fill="currentColor" opacity="0.45" />
    </>
  ),

  oil_pump: (
    <>
      <ellipse cx="60" cy="82" rx="42" ry="4" fill="currentColor" opacity="0.12" />
      <path d="M18 79h84" />
      {/* Samson post */}
      <path d="M50 79 59 36l9 43M53 65h12" />
      {/* Walking beam & horsehead */}
      <path d="M26 40l58-10 1 6-58 10Z" fill="currentColor" opacity="0.2" />
      <path d="M26 40l58-10 1 6-58 10Z" />
      <path d="M84 29c7-1 12 4 12 12 0 5-2 8-6 8l-5-13" fill="currentColor" opacity="0.28" />
      <path d="M84 29c7-1 12 4 12 12 0 5-2 8-6 8l-5-13" />
      <circle cx="59" cy="36" r="2.2" fill="var(--paper-page)" />
      {/* Polished rod & wellhead */}
      <path d="M94 47v24M90 71h8v8h-8Z" />
      {/* Pitman arm, crank & counterweight */}
      <path d="M30 44l6 22" />
      <path d="M36 66l-10-6a12 12 0 0 0 4 16Z" fill="currentColor" opacity="0.35" />
      <path d="M36 66l-10-6a12 12 0 0 0 4 16Z" />
      <path d="M32 66h12v13M24 79V68" />
    </>
  ),

  stirling_engine: (
    <>
      <ellipse cx="60" cy="82" rx="40" ry="4.5" fill="currentColor" opacity="0.12" />
      <rect x="18" y="74" width="84" height="6" rx="1" fill="currentColor" opacity="0.18" />
      <rect x="18" y="74" width="84" height="6" rx="1" />
      {/* Displacer cylinder: finned cold top, hot bottom */}
      <rect x="28" y="30" width="18" height="28" rx="1.5" fill="currentColor" opacity="0.12" />
      <rect x="28" y="30" width="18" height="28" rx="1.5" />
      <path d="M24 34h26M24 38h26M24 42h26" strokeWidth="1.2" />
      <path d="M28 50h18v8H28Z" fill="currentColor" opacity="0.35" />
      {/* Spirit burner flame */}
      <path d="M33 74v-6h8v6M37 68c-3-3 0-5 0-8 2 3 3 5 0 8" />
      {/* Linkage to flywheel */}
      <path d="M37 30V22l42 10" />
      <circle cx="80" cy="38" r="20" />
      <circle cx="80" cy="38" r="16.5" strokeWidth="1" opacity="0.5" />
      <circle cx="80" cy="38" r="3" fill="currentColor" opacity="0.5" />
      <path d="M80 22v32M64 38h32M69 27l22 22M91 27 69 49" strokeWidth="1.2" opacity="0.6" />
      <path d="M74 74l6-36 6 36" />
    </>
  ),

  gasoline: (
    <>
      <ellipse cx="58" cy="82" rx="32" ry="4.5" fill="currentColor" opacity="0.12" />
      {/* Jerry can body */}
      <path d="M32 26h36l12 12v42H32Z" fill="currentColor" opacity="0.2" />
      <path d="M32 26h36l12 12v42H32Z" />
      {/* Triple handle */}
      <path d="M36 26v-8h26v8M42 18v8M48 18v8M55 18v8" />
      {/* Embossed X panel */}
      <rect x="38" y="42" width="36" height="32" rx="2" strokeWidth="1.2" />
      <path d="M40 44l32 28M72 44 40 72" strokeWidth="2.4" opacity="0.3" />
      <path d="M40 44l32 28M72 44 40 72" strokeWidth="1" />
      {/* Spout cap & falling drop */}
      <path d="M70 28l7-8 6 5-7 8" fill="var(--paper-page)" />
      <path d="M70 28l7-8 6 5-7 8" />
      <path d="M92 30c-3 5-4 7-4 9a4 4 0 0 0 8 0c0-2-1-4-4-9Z" fill="currentColor" opacity="0.3" />
      <path d="M92 30c-3 5-4 7-4 9a4 4 0 0 0 8 0c0-2-1-4-4-9Z" />
    </>
  ),

  digging_rig: (
    <>
      {/* Earth cut-away with shaft */}
      <path d="M18 54h32v28H18ZM70 54h32v28H70Z" fill="currentColor" opacity="0.18" />
      <path d="M18 54h32v28M70 82V54h32" />
      <path
        d="M22 62h8M36 70h10M24 76h12M74 64h12M88 72h10M78 78h8"
        strokeWidth="1.1"
        opacity="0.55"
      />
      {/* Headframe */}
      <path d="M46 54 56 18M74 54 64 18M49 42h22M52 30h16" />
      <circle cx="60" cy="16" r="7" fill="var(--paper-page)" />
      <circle cx="60" cy="16" r="7" />
      <circle cx="60" cy="16" r="1.8" fill="currentColor" />
      {/* Hoist cable, winch & bucket */}
      <path d="M67 16v48M53 16 30 46" strokeWidth="1.2" />
      <ellipse cx="28" cy="48" rx="6" ry="4" fill="currentColor" opacity="0.3" />
      <path d="M22 48v4M34 48v4M22 52c0 2 3 3 6 3s6-1 6-3" />
      <path d="M61 64h12l-2 10h-8Z" fill="currentColor" opacity="0.3" />
      <path d="M61 64h12l-2 10h-8ZM62 64l5-4 5 4" />
    </>
  ),

  hardhat: (
    <>
      <ellipse cx="60" cy="80" rx="40" ry="5" fill="currentColor" opacity="0.12" />
      {/* Domed shell with ridge */}
      <path d="M26 62c0-24 15-38 34-38s34 14 34 38Z" fill="currentColor" opacity="0.18" />
      <path d="M26 62c0-24 15-38 34-38s34 14 34 38Z" />
      <path d="M52 62c-1-16 2-30 8-38 6 8 9 22 8 38" />
      <path d="M34 50c2-10 8-17 16-20" strokeWidth="2" stroke="var(--paper-page)" opacity="0.8" />
      {/* Brim */}
      <path d="M18 62h86c0 5-4 8-10 8H26c-5 0-8-3-8-8Z" fill="var(--paper-page)" />
      <path d="M18 62h86c0 5-4 8-10 8H26c-5 0-8-3-8-8Z" fill="currentColor" opacity="0.25" />
      <path d="M18 62h86c0 5-4 8-10 8H26c-5 0-8-3-8-8Z" />
      {/* Inner suspension */}
      <path d="M34 70l6 6h40l6-6" strokeWidth="1.1" strokeDasharray="2 2" opacity="0.6" />
      {/* Miner's lamp & beam */}
      <circle cx="36" cy="46" r="6" fill="var(--paper-page)" />
      <circle cx="36" cy="46" r="6" />
      <circle cx="36" cy="46" r="2.5" fill="currentColor" opacity="0.35" />
      <path d="M28 40l-8-5M27 46h-8M28 52l-8 5" strokeWidth="1.2" opacity="0.6" />
    </>
  ),

  distillation_tower: (
    <>
      <ellipse cx="60" cy="82" rx="38" ry="4.5" fill="currentColor" opacity="0.12" />
      {/* Fractionating column */}
      <path d="M48 78V18c0-7 20-7 20 0v60Z" fill="currentColor" opacity="0.14" />
      <path d="M48 78V18c0-7 20-7 20 0v60Z" />
      <path d="M58 11V6M54 6h8" />
      <path
        d="M50 28h16M50 42h16M50 56h16M50 68h16"
        strokeWidth="1.1"
        strokeDasharray="3 2"
        opacity="0.7"
      />
      {/* Side draw-offs with condensing drips */}
      <path d="M68 24h18v6M68 40h18v6M68 56h18v6" />
      <path d="M86 34v2M86 50v2M86 66v2" strokeWidth="1.6" opacity="0.7" />
      <rect x="80" y="70" width="12" height="9" rx="1" fill="currentColor" opacity="0.3" />
      <rect x="80" y="70" width="12" height="9" rx="1" />
      {/* Crude heater & feed line */}
      <rect x="22" y="58" width="16" height="20" rx="1.5" fill="currentColor" opacity="0.22" />
      <rect x="22" y="58" width="16" height="20" rx="1.5" />
      <path d="M38 66h10M30 58v-8" />
      <path d="M27 76c-1-3 2-4 2-7 2 2 3 4 2 7M32 76c-1-2 1-3 1-5 2 2 2 3 1 5" strokeWidth="1.1" />
    </>
  ),

  pantograph: (
    <>
      <ellipse cx="60" cy="82" rx="42" ry="4" fill="currentColor" opacity="0.1" />
      {/* Weighted anchor */}
      <path d="M14 80h14v-4H14Z" fill="currentColor" opacity="0.3" />
      {/* Parallelogram linkage */}
      <path d="M20 76 54 18l44 46M37 47l22 23 17-29" strokeWidth="3.2" opacity="0.18" />
      <path d="M20 76 54 18l44 46M37 47l22 23 17-29" />
      <g fill="var(--paper-page)">
        <circle cx="20" cy="76" r="2.4" />
        <circle cx="54" cy="18" r="2.4" />
        <circle cx="37" cy="47" r="2.2" />
        <circle cx="76" cy="41" r="2.2" />
      </g>
      {/* Tracer on small figure, pencil drawing large copy */}
      <circle cx="55" cy="70" r="4" strokeWidth="1.1" strokeDasharray="2 1.6" />
      <circle cx="59" cy="70" r="1.6" fill="currentColor" />
      <path d="M98 64v-8" strokeWidth="2.6" />
      <circle cx="90" cy="64" r="8" strokeWidth="1.2" opacity="0.7" />
    </>
  ),

  snowboard: (
    <>
      {/* Snow slope & spray */}
      <path d="M14 78c30-4 60-12 92-24v30H14Z" fill="currentColor" opacity="0.08" />
      <path d="M14 78c30-4 60-12 92-24" />
      <path
        d="M20 64c-4-4-2-8 2-8M26 60c-3-5 0-8 4-8M18 56h.1M24 50h.1M14 62h.1"
        strokeWidth="1.6"
        opacity="0.6"
      />
      <g transform="rotate(-20 62 48)">
        {/* Carbon board */}
        <rect x="22" y="42" width="82" height="14" rx="7" fill="currentColor" opacity="0.24" />
        <rect x="22" y="42" width="82" height="14" rx="7" />
        <path
          d="M34 44l4 5-4 5M44 44l4 5-4 5M54 44l4 5-4 5M64 44l4 5-4 5M74 44l4 5-4 5M84 44l4 5-4 5M94 44l4 5-4 5"
          strokeWidth="0.9"
          opacity="0.55"
        />
        {/* Bindings */}
        <path d="M42 42v-8h10v8M74 42v-8h10v8" fill="var(--paper-page)" />
        <path d="M42 42v-8h10v8M74 42v-8h10v8M42 38h10M74 38h10" />
      </g>
    </>
  ),

  lathe_2: (
    <>
      <ellipse cx="60" cy="82" rx="42" ry="4.5" fill="currentColor" opacity="0.14" />
      {/* Belt rising to line shaft */}
      <path d="M27 26 25 8M37 26l2-18" strokeWidth="1.3" />
      {/* Cabinet pedestals & heavy bed */}
      <path d="M20 60h22v20H20ZM80 60h20v20H80Z" fill="currentColor" opacity="0.25" />
      <path d="M20 60h22v20H20ZM80 60h20v20H80Z" />
      <rect x="18" y="52" width="84" height="8" fill="currentColor" opacity="0.15" />
      <rect x="18" y="52" width="84" height="8" />
      {/* Geared headstock with stepped cone pulley */}
      <path d="M20 52V34h24v18Z" fill="currentColor" opacity="0.2" />
      <path d="M20 52V34h24v18M22 34v-4h20v4M26 30v-4h12v4" />
      <circle cx="32" cy="43" r="5" fill="var(--paper-page)" />
      <path d="M32 38v10M27 43h10" strokeWidth="1.1" /> {/* Screw thread being cut */}
      <path d="M44 38h42v10H44Z" fill="var(--paper-page)" />
      <path d="M44 38h42v10H44ZM50 38l-2 10M56 38l-2 10M62 38l-2 10M68 38l-2 10" />
      <path d="M86 36h12v16H86Z" fill="currentColor" opacity="0.3" />
      <path d="M86 36h12v16H86ZM72 52v-2h10v2M76 50l-2-2" />
      <text x="56" y="73" fontSize="13" fontWeight="700" stroke="none" fill="currentColor">
        II
      </text>
    </>
  ),
};
