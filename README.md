# Khmer Typing Practice

**A Khmer Unicode typing tutor** — practice the Khmer keyboard layout with
real-time per-character feedback, a finger-guided visual keyboard, and a
step-by-step breakdown of how each syllable is actually typed.

- **Live app:** https://khmer-typing-lime.vercel.app
- **Repo:** https://github.com/vannseavlong/khmer-typing
- **Author:** Vann Seavlong (seavlongvann55@gmail.com)

> This README is written to brief a coding agent (or a human) writing a
> portfolio case-study entry for this project. It leads with the problem and
> the non-obvious technical work, not just a feature list.

---

## The problem

Khmer script is one of the harder Unicode scripts to type correctly. Two
things make it hard for a beginner:

1. **Visual order ≠ typing order.** Some vowels render to the *left* of the
   consonant they belong to (e.g. `ឯ`), but you still type the consonant
   first. Subscript consonants ("coeng" clusters, e.g. `ក្រ`) are typed as
   base consonant → coeng marker (`្`, U+17D2) → subscript consonant, even
   though they render as a single stacked glyph.
2. **Two incompatible keyboard layouts are in real-world use** — Windows'
   NiDA Khmer layout and macOS's Apple Khmer layout map the same physical
   keys to different Khmer characters.

Most typing tutors are built for Latin scripts and don't model any of this.
This project is a from-scratch tutor built specifically around Khmer's
input model, not a generic typing-test template with a Khmer word list
bolted on.

## Technical highlights

- **Syllable-aware diffing input.** The typing surface is a single hidden
  `<input>` (`components/practice/InputField.tsx`) that diffs each `input`
  event against the previous value to extract exactly what the OS IME
  produced, then splits it into Khmer "typing units" via
  `lib/utils/khmerUtils.ts`. A standalone coeng marker is buffered until its
  following consonant arrives so the two keystrokes are always evaluated as
  one atomic unit — never split mid-cluster.
- **Keystroke decomposition engine.** `lib/utils/khmerDecompose.ts` breaks
  any Khmer word down into an ordered list of physical keystrokes (with
  finger assignment and a plain-language description of each one), which
  powers both the live "how to type this" panel during practice
  (`KeystrokeBreakdownPanel`) and the interactive rule-by-rule tutorial
  (`TypingGuidelineSidebar`).
- **Two independently-maintained keyboard maps** (`lib/keyboards/windows.ts`,
  `lib/keyboards/mac.ts`) — one for the code→character direction (rendering
  the visual keyboard, driving the finger-color legend) and one for the
  character→code direction (used by the decomposition engine), switchable
  live via the OS toggle without losing session state.
- **Finger-guided visual keyboard.** An on-screen keyboard renders per-key
  finger assignment (`KeyboardVisualizer`) alongside an animated SVG hand
  diagram (`FingerIndicator`) that highlights which finger should move next,
  derived live from whatever character the user is about to type.
- **Client-only, static-friendly architecture.** No backend: Zustand stores
  session/settings state, `localStorage` persists personal bests, and the
  whole app is deployable as static output (`output: 'export'` is a one-line
  toggle in `next.config.ts`).
- **Server-rendered OG image** (`app/opengraph-image.tsx`) generated at
  request time with `next/og` — composites the brand logo, reads a Google
  Font as a binary buffer (working around the fact that `next/og`'s Satori
  renderer can't parse `woff2`), and needs no static image asset to maintain.

## Features

- 5 structured practice levels: consonants & vowels → basic words →
  sentences → coeng clusters → a full speed-mix review
- Real-time, per-character correctness feedback (color + shake-on-error)
- Coeng cluster keystroke breakdown, shown inline during practice
- Interactive "Typing Rules" tutorial with step-through worked examples
- Live WPM, accuracy, streak, timer, and error count
- Three modes: Guided, Speed Run, Custom (level + timer freely combined)
- Count-up or countdown timer, both configurable
- Personal-best tracking per level, persisted in `localStorage`
- Confetti + a dedicated results screen on a new personal best
- Web Audio API tones for correct/incorrect/streak-milestone feedback
- Full Windows (NiDA) / macOS (Apple Khmer) layout switch, mid-session

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router, React 19, Turbopack) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion |
| State | Zustand (+ `localStorage` persistence) |
| OG image | `next/og` (Satori, server-rendered per request) |
| Audio | Web Audio API |
| Celebration | canvas-confetti |
| Icons | Hugeicons |

## Project structure

```
app/
  page.tsx                    Landing page — mode/level/timer picker
  practice/page.tsx           Practice session — the core typing loop
  results/page.tsx            Post-session results + personal-best confetti
  opengraph-image.tsx         Server-rendered OG image (next/og)
  layout.tsx                  Root layout + SEO/OG/Twitter metadata

components/
  AppHeader.tsx                Shared header (logo, back nav, page actions)
  practice/
    TargetTextDisplay.tsx      Animated target word, syllable-cluster colored
    InputField.tsx             Hidden input; diffs IME keystrokes into units
    KeyboardVisualizer.tsx      On-screen keyboard, finger color zones
    FingerIndicator.tsx         Animated SVG hand, highlights next finger
    KeystrokeBreakdownPanel.tsx Live "how to type this word" strip
    TypingGuidelineSidebar.tsx  Typing-rules tutorial + worked examples
    StatsBar.tsx / ResultsCard.tsx / StreakCounter.tsx
    LevelSelector.tsx / OSToggle.tsx / TimerControl.tsx

lib/
  keyboards/{windows,mac}.ts   Physical-key ↔ Khmer-character maps
  wordbanks/level{1..5}.ts     Per-level word/sentence content
  utils/khmerUtils.ts          Unit splitting, coeng detection, char typing
  utils/khmerDecompose.ts      Word → ordered keystroke list
  utils/scoring.ts             WPM/accuracy/personal-best logic
  hooks/                       useTypingSession, useTimer, useKeyboardEvents,
                                useLocalStorage, useSound

store/
  sessionStore.ts              Zustand: live session state
  settingsStore.ts             Zustand (persisted): OS, level, timer, mode

types/index.ts                 Shared TypeScript interfaces
```

## Typing Khmer on your machine

Enable the Khmer Unicode keyboard in your OS first:

- **Windows:** Settings → Time & Language → Language → Add Khmer → Keyboard → Khmer Unicode
- **macOS:** System Settings → Keyboard → Input Sources → Add Khmer

The app's OS toggle must match whichever layout is active in your OS.

## Local development

```bash
pnpm install     # or npm install
pnpm dev         # or npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
pnpm build && pnpm start   # production build
```

For a fully static export, uncomment `output: 'export'` in `next.config.ts`.

## License

MIT — free to use, modify, and deploy.
