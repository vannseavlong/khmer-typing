# ការវាយអក្សរខ្មែរ — Khmer Typing Practice

A production-quality Khmer Unicode typing practice web application built with **Next.js 14+ (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Zustand**.

---

## Features

- **5 Practice Levels** — consonants, basic words, sentences, coeng clusters, speed mix
- **Real-time character-by-character feedback** — green/red/pending states with animations
- **Coeng cluster support** — treats ្ + consonant as an atomic typeable unit
- **Visual keyboard** — color-coded by finger, real-time key highlights, Windows/Mac toggle
- **Finger indicator** — animated SVG hand diagram shows which finger to use
- **Live stats** — WPM, accuracy, streak, timer, error count
- **Three modes** — Guided, Speed Run, Custom
- **Count-up or countdown timer**
- **Personal best tracking** — stored in localStorage, compared on results page
- **Confetti on new personal best** via canvas-confetti
- **Audio feedback** — Web Audio API tones for correct/incorrect/milestone
- **Fully dark-themed**, smooth Framer Motion transitions throughout

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Project Structure

```
/app
  page.tsx                → Landing / mode selector
  /practice/page.tsx      → Main practice session
  /results/page.tsx       → End-of-session results + confetti

/components/practice/
  TargetTextDisplay.tsx   → Animated Khmer text with per-char coloring
  InputField.tsx          → Hidden input capturing Khmer keystrokes
  KeyboardVisualizer.tsx  → Visual keyboard with finger color zones
  FingerIndicator.tsx     → SVG hand diagram with animated fingertip
  StatsBar.tsx            → Live WPM / accuracy / streak / timer
  LevelSelector.tsx       → Level picker with personal best display
  OSToggle.tsx            → Windows / Mac keyboard layout switcher
  TimerControl.tsx        → Count-up / countdown selector
  ResultsCard.tsx         → Session summary with missed chars heatmap
  StreakCounter.tsx       → Animated streak badge + milestone toast

/lib/keyboards/
  windows.ts              → Windows Khmer Unicode key map
  mac.ts                  → macOS Khmer key map

/lib/wordbanks/
  level1.ts               → 38 consonants & vowel forms
  level2.ts               → 42 common 1–2 syllable words
  level3.ts               → 30 short sentences
  level4.ts               → 40 coeng cluster words
  level5.ts               → Speed mix (all levels combined)

/lib/hooks/
  useTypingSession.ts     → Core typing logic hook
  useKeyboardEvents.ts    → keydown/keyup global listener
  useTimer.ts             → Count-up/countdown timer
  useLocalStorage.ts      → Persisted state helper
  useSound.ts             → Web Audio API tones

/lib/utils/
  khmerUtils.ts           → Coeng detection, unit splitting, char types
  scoring.ts              → WPM, accuracy, personal best comparison

/store/
  sessionStore.ts         → Zustand: live session state
  settingsStore.ts        → Zustand (persisted): OS, level, timer, dark mode

/types/index.ts           → Shared TypeScript interfaces
```

---

## Keyboard Layouts

The app supports both **Windows NiDA Khmer** and **macOS Apple Khmer** keyboard layouts. Switch with the OS toggle on any page. Key maps are in `lib/keyboards/`.

### Typing Khmer

Enable the **Khmer Unicode** keyboard in your OS:
- **Windows:** Settings → Time & Language → Language → Add Khmer → Keyboard → Khmer Unicode
- **macOS:** System Settings → Keyboard → Input Sources → Add Khmer

---

## Khmer-Specific Notes

- All text uses the **Unicode Khmer block** (U+1780–U+17FF)
- `khmerUtils.ts` splits text into typeable units — coeng sequences (`្` + consonant) are treated as a single atomic unit for comparison
- Characters are never split mid-cluster
- The coeng key is mapped to **J** on both Windows and Mac layouts

---

## Deployment (Vercel)

```bash
# Production build
npm run build

# Deploy via Vercel CLI
npx vercel
```

For a fully static deployment (no server), uncomment `output: 'export'` in `next.config.ts`.

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| Next.js 14+ | Framework (App Router) |
| TypeScript | Type safety |
| Tailwind CSS v4 | Styling |
| Framer Motion | Animations |
| Zustand | State management |
| canvas-confetti | Celebration effect |
| Web Audio API | Typing sound feedback |

---

## License

MIT — free to use, modify, and deploy.
