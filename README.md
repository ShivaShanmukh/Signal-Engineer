# Signal Shift

**An educational puzzle game that teaches logical thinking through signal networks.**

Built for neurodivergent learners aged 13+. Designed to be calm, clear, and rewarding.

> *"The network is broken. Signals can't reach their destination. Only you can restore the path."*

---

## The Story

Somewhere in a quiet digital world, a signal network has gone dark. Connections are severed. Relays are offline. Some paths are blocked. Others are hidden.

You are a **Signal Engineer**. Your job is to trace the broken paths, find the right routes, and restore the flow — one level at a time.

Each level teaches you something new. First, you learn to connect. Then to choose. Then to think in order. And finally, to see what others can't — by shifting between layers of reality.

There are no timers. No scores. No punishment. Just puzzles, patience, and the satisfaction of watching a signal light up green when you get it right.

---

## How It Works

The game is built around one core interaction: **connecting nodes to complete a signal path from START to END.**

Every level is a small network of nodes (circles) and connections (lines between them). Some connections are already active. Your job is to complete the missing ones.

### The Rules Are Simple

1. **Tap a node** to select it (it pulses to show it's selected)
2. **Tap another node** to try connecting them
3. If the connection is valid, the line lights up blue
4. If all required connections are made, the signal flows green from START to END
5. **"Signal Restored"** appears — you've completed the level

You can also **drag** from one node to another for a more tactile feel.

If you make a mistake, the feedback is gentle — a soft shake, a brief message, and a chance to try again. Nothing breaks. Nothing is lost.

---

## The Five Levels

The prototype contains five carefully designed levels. Each one introduces exactly one new idea, building on what came before.

---

### Level 1 — First Contact

**Mechanic:** Connect

> *"Connect A to END to complete the signal path"*

```
  [START] ———— [A] - - - [END]
     active       you complete this
```

This is the tutorial. Three nodes in a straight line. One connection is already active (START → A). You complete the second one (A → END).

**What it teaches:** How to interact. Tap, drag, connect. See the signal flow. Understand the visual language — blue means active, dashed means incomplete, green means success.

**Hint:** *"Tap A, then tap END — or drag from A to END"*

---

### Level 2 — Branch Signal

**Mechanic:** Connect (longer path)

> *"Route the signal through both branches to reach END"*

```
                  [B] - - - - -
                /                \
  [START] —— [A]                  [END]
                \                /
                  [C] - - - - -
```

Now the network branches. A splits into B and C, and both must reach END. You need to complete three connections instead of one.

**What it teaches:** Networks can branch. Multiple paths must be completed. The puzzle is bigger but the mechanic is the same.

**Hint:** *"A splits into two paths — connect both B and C, then link them to END"*

---

### Level 3 — Choose Your Path

**Mechanic:** Route (blocked connections)

> *"Find the safe route — some connections are blocked"*

```
               [A] - -x- - [B]
             /                 \  (blocked)
  [START]                       [END]
             \                 /
               [C] ———— [D]
                    (safe path)
```

This is the first real decision. Two routes exist, but the upper path (A → B → END) is blocked — shown with faint red dashed lines. You must read the visual cues and choose the lower path through C and D.

**What it teaches:** Not every path works. You need to observe before you act. Blocked connections give soft feedback — *"That path is blocked — try another route"* — then let you try again.

**Hint:** *"Red-tinted connections are blocked. Take the lower path through C and D."*

---

### Level 4 — Signal Order

**Mechanic:** Sequence (ordered activation)

> *"Activate the relays in order: 1 → 2 → 3 → END"*

```
               [1]
             /     \
  [START]           [3] ———— [END]
             \     /
               [2]
```

The nodes are numbered. You must activate them in the correct sequence: 1, then 2, then 3, then END. If you skip ahead or take a shortcut, your progress resets — but gently, with a message: *"Not quite — follow the numbered order."*

**What it teaches:** Order matters. Sequences require patience. Shortcuts don't work. The reset is soft — connections fade back to dashed, and you start the sequence over without losing the level.

**Hint:** *"Follow the numbered order — shortcuts will reset your progress"*

---

### Level 5 — Layer Shift

**Mechanic:** Layer (hidden information)

> *"The path is incomplete — switch layers to find the hidden relay"*

```
  Layer 1:
  [START] —— [A] - - - [B]           [END]
                                (gap — no path to END)

  Layer 2:
  [START] —— [A]       [B] - - - [R] - - - [END]
                           (hidden relay R appears)
```

The final level introduces the signature mechanic. In Layer 1, you can see START, A, B, and END — but there's no way to reach END from B. Something is missing.

Press the **Switch Layer** button. The view shifts to Layer 2. A hidden relay node **R** appears between B and END, along with new connections. Complete the path through R, and the signal is restored.

**What it teaches:** Not everything is visible at first glance. Some problems require changing your perspective. The layout stays stable so switching layers feels safe, not disorienting.

**Hint:** *"Connect A→B in Layer 1, then switch to Layer 2 to find R and reach END"*

---

## Screen Flow

The player moves through three screens:

```
┌─────────────┐      ┌──────────────────┐      ┌───────────────────┐
│             │      │                  │      │                   │
│  START      │ ──→  │  LEVEL SELECT    │ ──→  │   GAMEPLAY        │
│  SCREEN     │      │                  │      │                   │
│             │      │  ○ ○ ○ ○ ○       │      │   [puzzle area]   │
│  [ Start ]  │      │  1 2 3 4 5       │      │                   │
│             │      │                  │      │   Hint | Reset    │
└─────────────┘      └──────────────────┘      └───────────────────┘
                                                        │
                                                        ▼
                                               ┌───────────────────┐
                                               │  SUCCESS OVERLAY   │
                                               │                   │
                                               │  Signal Restored  │
                                               │  ● ● ● ○ ○       │
                                               │  [ Next Level ]   │
                                               └───────────────────┘
```

### Start Screen

A dark background with a glowing blue lightning bolt icon. The title **Signal Shift** appears with a soft text shadow. Below it: *"Restore the broken signal network."* One button: **Start** (or **Continue** if the player has unlocked levels beyond the first).

A small "Prototype" label sits at the bottom — this is a demo, and the UI is honest about it.

### Level Select Screen

Five circles in a row, each representing a level. Unlocked levels glow blue. Completed levels turn green with a checkmark. Locked levels are dimmed with a lock icon. The current level pulses with a soft ring animation.

Below each circle: the level title and its mechanic type (Connect, Route, Sequence, Layer).

### Gameplay Screen

The top bar shows the level title, a "Level X of 5" subtitle, and progress dots. The main area contains the SVG puzzle — nodes as glowing circles, connections as lines. An instruction banner sits above the puzzle.

The bottom bar has contextual buttons:
- **Switch Layer** (only appears on Layer levels, glows purple in Layer 2)
- **Hint** (opens a modal with the level hint)
- **Reset** (returns the puzzle to its starting state)

All buttons show keyboard shortcuts (H, R, L) for desktop players.

### Success Overlay

When the puzzle is complete, all nodes turn green and a particle animation flows along the connections. After 1.5 seconds, a full-screen overlay fades in:
- A green checkmark icon (or a trophy on the final level)
- **"Signal Restored"** (or **"All Systems Restored"** on Level 5)
- Progress dots showing how far the player has come
- **Next Level** and **Replay** buttons

---

## Visual Design

### Color Palette

| Color | Hex | Role |
|---|---|---|
| Deep Navy | `#0B0F1A` | Background |
| Surface | `#151a27` | Cards, UI surfaces |
| Blue | `#4DA6FF` | Primary accent, active connections, interactive elements |
| Green | `#4ADE80` | Success, completion, START nodes |
| Purple | `#9B8CFF` | Layer 2 accent, END nodes |
| Red | `#EF4444` | Blocked paths (subtle, never harsh) |
| Amber | `#FBB036` | Hints, warnings |

The entire palette is defined as CSS custom properties in `theme.css`, referenced across all components as `var(--game-primary)`, `var(--game-success)`, etc.

### Design Principles

- **Dark background, glowing elements.** The puzzle feels like a living circuit board — nodes glow, connections pulse, signals flow.
- **No harsh contrast.** Text uses muted tones (`#94a3b8`, `#64748b`), never pure white on pure black.
- **Animations are calm.** Spring physics for node entrances, 0.5s fades for connections, gentle shake for errors. Nothing flashes or demands attention.
- **SEND-friendly.** Large tap targets (24-30px radius nodes), clear labels, generous spacing. No time pressure. Errors are recoverable. The hint button is always visible.

---

## Architecture

The prototype is built as a **static frontend** — no backend, no database, no server.

```
src/
├── app/App.tsx              ← Root component, screen router with transitions
├── screens/
│   ├── StartScreen.tsx      ← Landing page
│   ├── LevelSelectScreen.tsx ← Level picker
│   └── GameplayScreen.tsx   ← Thin orchestrator: loads level, delegates to engine
├── components/
│   ├── PuzzleRenderer.tsx   ← Pure SVG renderer (nodes, connections, animations)
│   ├── SuccessOverlay.tsx   ← Level completion overlay
│   ├── ErrorToast.tsx       ← Soft error feedback
│   └── HintModal.tsx        ← Hint display
├── hooks/
│   └── usePuzzleInteraction.ts ← Drag/tap interaction logic (extracted from screen)
├── logic/
│   ├── levelEngine.ts       ← Facade: validates moves, delegates to modules
│   ├── pathValidation.ts    ← Find and activate connections
│   ├── sequenceValidation.ts ← Validate sequence order
│   ├── winConditions.ts     ← Check level completion for all types
│   └── layerSwitch.ts       ← Filter visible nodes/connections by layer
├── levels/
│   ├── schema.ts            ← TypeScript interfaces for level data
│   ├── index.ts             ← Level loader
│   └── level-1..5.json      ← Level definitions (data-driven)
├── state/
│   └── gameStore.tsx        ← React Context + useReducer (central state)
└── styles/
    ├── index.css            ← CSS entry point
    ├── fonts.css            ← Inter font import
    ├── tailwind.css         ← Tailwind config
    └── theme.css            ← Game color palette (CSS custom properties)
```

### Key Design Decisions

**Levels are data, not code.** Each level is a JSON file with nodes, connections, and rules. Adding a new level means adding a new JSON file — no code changes required.

**Game logic is separated from rendering.** `PuzzleRenderer` is a pure presentational component — it receives state via props and emits callbacks. It never decides whether a move is valid. That's the engine's job.

**The engine is a facade.** `levelEngine.ts` reads the level type, delegates to the right validator (`pathValidation`, `sequenceValidation`, `winConditions`), and returns a result. The screen never calls validators directly.

**State is centralized.** A single `useReducer` with semantic actions (`LOAD_LEVEL`, `COMPLETE_CONNECTION`, `SHOW_HINT`, etc.) manages the entire application state. No prop drilling beyond one level.

### Level Schema

Every level follows this structure:

```typescript
interface LevelData {
  id: number;
  type: 'connect' | 'route' | 'sequence' | 'layer';
  title: string;
  instruction: string;     // shown above the puzzle
  hint: string;            // shown in hint modal
  nodes: LevelNode[];      // positions + types
  connections: LevelConnection[];  // edges + state
  rules: LevelRules;       // win conditions per mechanic
}
```

This schema supports all four puzzle mechanics with optional fields — `blocked` for route puzzles, `layer` for layer puzzles, `sequenceOrder` for sequence puzzles. It's designed to extend without breaking existing levels.

---

## Tech Stack

| Layer | Technology | Why |
|---|---|---|
| Framework | React 18 | Component model, hooks, context |
| Language | TypeScript | Type safety for level schema and game state |
| Build | Vite 6 | Fast dev server, optimized static builds |
| Styling | Tailwind CSS 4 | Utility classes + CSS custom properties |
| Animation | Motion (Framer Motion) | Spring physics, AnimatePresence for transitions |
| Icons | Lucide React | Clean, consistent icon set |
| Hosting | Vercel | Static deployment, global CDN, zero config |

**Total production bundle:** ~306 KB gzipped (one JS file, one CSS file, one HTML file).

No Express. No database. No API. The entire game runs in the browser.

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install and Run

```bash
git clone https://github.com/ShivaShanmukh/Signal-Engineer.git
cd Signal-Engineer
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build

```bash
npm run build     # outputs to dist/
npm run preview   # serves the build locally at localhost:4173
```

### Deploy to Vercel

Push to GitHub, import in [Vercel](https://vercel.com/new), and deploy. Vercel auto-detects Vite. No configuration needed — `vercel.json` is already included.

---

## Accessibility & SEND Design

This game is designed for **neurodivergent learners aged 13+**, following these principles:

- **No time pressure.** Every level waits for the player. There are no countdowns, no scores, no rankings.
- **Soft failure.** Wrong moves produce a gentle shake and a helpful message. Nothing is lost. The hint button is always one tap away.
- **Clear visual language.** Blue = interactive. Green = success. Red = blocked. Purple = Layer 2. The player learns this language in Level 1 and it never changes.
- **Large interaction targets.** Nodes are 24-30px radius with 8px glow halos around them, making them easy to tap on touch devices.
- **Progressive complexity.** Each level adds exactly one new idea. The player is never overwhelmed with multiple new mechanics at once.
- **Calm aesthetic.** Dark background, soft glows, spring animations. The game feels quiet and focused, not loud or competitive.

---

## Future Roadmap

This is a 5-level prototype built to prove the core mechanics. Here's where it could go:

| Phase | What | Why |
|---|---|---|
| **More levels** | 15-20 levels with graduated difficulty | Deeper learning curve, more content |
| **Combination mechanics** | Levels that mix route + sequence, or sequence + layer | True puzzle depth |
| **Progress persistence** | Save unlocked levels to localStorage or a backend | Players can return and continue |
| **Sound design** | Subtle audio feedback for connections, success, errors | Multi-sensory learning |
| **AR mode** | Port the puzzle engine to an AR experience | Spatial reasoning, physical interaction |
| **Teacher dashboard** | Track student progress, assign levels | Classroom integration |

---

## License

This project is a prototype for educational purposes.

---

*Built with care for learners who think differently.*
