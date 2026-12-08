# Kingdom of Science — Tech Tree

An interactive tech tree inspired by _Dr. Stone_. Start in a stone-age world and rebuild
civilisation one real invention at a time — from fire and pottery to radio, computers and a
moon rocket. Every node explains the real science behind it.

The tree covers every entry on the fan wiki's
[Inventions and Discoveries](https://dr-stone.fandom.com/wiki/Inventions_and_Discoveries) list
(except the non-canon _Reboot: Byakuya_ section): 445 nodes across 13 eras. The wiki was used only
as a checklist of _what_ gets built; all names, descriptions and science notes here are original.

## Setup

Requires Node.js 20+.

```bash
npm install
npm run dev      # http://localhost:5173
```

## Scripts

| Script            | What it does                                              |
| ----------------- | --------------------------------------------------------- |
| `npm run dev`     | Start the Vite dev server (validates the tree on startup) |
| `npm run build`   | Type-check (`tsc`) and build to `dist/`                   |
| `npm run preview` | Serve the production build                                |
| `npm run test`    | Run the Vitest suite                                      |
| `npm run lint`    | ESLint (zero warnings allowed) + Prettier check           |
| `npm run format`  | Format everything with Prettier                           |

## How to play

- **Click** a node to read about it. Glowing nodes are available. Press **Unlock** in the side panel (or **Enter**).
- Each unlock pops up a short card; the first invention of a new era gets a full-screen celebration,
  and milestones get a fun-fact card.
- **Hover** a locked node to highlight every missing prerequisite.
- **Arrow keys** move between nodes, **Esc** closes panels, **Tab** walks through nodes.
- **Free Mode** — unlock anything available. **Challenge Mode** — build the Radio in as few
  steps as possible (the optimum is the size of the Radio's prerequisite closure: 20).
- **Survival Mode** — unlocks cost resources you gather by hand (1.5 s cooldown per resource).
  Costs scale with how deep a node sits in the tree, so finishing everything is a long haul.
- Progress saves to `localStorage` automatically; **Export/Import** moves it between browsers as JSON.

## Adding a tech node

Edit **`src/data/techTree.ts` only** — append an entry to `TECH_TREE`:

```ts
{
  id: 'compass',                 // unique
  name: 'Compass',
  emoji: '🧭',
  era: 'metallurgy',             // one of the ids in src/data/eras.ts
  prerequisites: ['magnet'],     // ids of existing nodes
  description: 'What it is, in 1–2 sentences.',
  science: 'How it works / how it is made, in 1–3 sentences.',
  cost: { iron_ore: 10 },        // Survival Mode (optional)
  milestone: false,              // true = celebration pop-up (add a funFact too)
}
```

Nodes without a hand-drawn glyph in `src/components/Icons.tsx` show their `emoji`.

Layout, edges, progress, challenge stats and the info panel all derive from this list. In
dev mode `validateTree` throws at startup on duplicate ids, unknown prerequisites or cycles,
and `npm run test` checks the same.

## Project layout

```
src/data/        techTree.ts (single source of truth), eras.ts, resources.ts
src/logic/       graph.ts (availability, validation, column/era-band layout), progress.ts, resources.ts
src/store/       useGameStore.ts (Zustand + localStorage persistence)
src/components/  React Flow canvas, node, info panel, toolbar, modals, HUD
tests/           Vitest + React Testing Library
```

## Disclaimer

**Unofficial fan project.** Inspired by _Dr. Stone_, but not affiliated with, endorsed by or
connected to its creators, publishers or licensors. It contains no official artwork, logos,
screenshots, characters or dialogue. All descriptions are original explanations of real
science, and node icons are original line drawings or standard emoji. Fictional nodes (Revival
Fluid, the petrification device and its spin-offs) are flagged as such in the app.
