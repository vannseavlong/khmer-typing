'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react';
import { Target01Icon, ZapIcon, SlidersHorizontalIcon } from '@hugeicons/core-free-icons';
import { LevelSelector } from '@/components/practice/LevelSelector';
import { TimerControl } from '@/components/practice/TimerControl';
import { OSToggle } from '@/components/practice/OSToggle';
import { useSettingsStore } from '@/store/settingsStore';
import { useLocalStorage } from '@/lib/hooks/useLocalStorage';
import type { PersonalBests, PracticeMode } from '@/types';

const BG_CHARS = [
  '\u1780', '\u1781', '\u1782', '\u1783', '\u1784', '\u1785', '\u1786', '\u1787',
  '\u1789', '\u178A', '\u178F', '\u1793', '\u1794', '\u1798', '\u1799', '\u179A',
  '\u179B', '\u179C', '\u179F', '\u17A0', '\u17A1', '\u17B6', '\u17B7', '\u17B8',
  '\u17BB', '\u17BC', '\u17C1', '\u17C2', '\u17C4',
];

const MODES: { mode: PracticeMode; icon: IconSvgElement; title: string; desc: string }[] = [
  { mode: 'guided', icon: Target01Icon, title: 'Guided', desc: 'Level by level, step by step' },
  { mode: 'speedrun', icon: ZapIcon, title: 'Speed Run', desc: 'Race through all levels' },
  { mode: 'custom', icon: SlidersHorizontalIcon, title: 'Custom', desc: 'Choose level + timer freely' },
];

export default function LandingPage() {
  const { mode, setMode } = useSettingsStore();
  const { value: bests } = useLocalStorage<PersonalBests>('khmer-personal-bests', {});

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-start overflow-hidden px-4 py-12 gap-12">

      {/* Animated Khmer character background */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden>
        {BG_CHARS.map((ch, i) => (
          <motion.span
            key={i}
            className="absolute text-slate-800 font-bold"
            style={{
              fontFamily: "'Noto Sans Khmer', sans-serif",
              fontSize: `${(i % 3) * 12 + 16}px`,
              left: `${(i * 7.3) % 100}%`,
              top: `${(i * 13.7) % 100}%`,
            }}
            animate={{ opacity: [0.06, 0.12, 0.06], y: [0, -12, 0] }}
            transition={{ duration: 4 + (i % 4), repeat: Infinity, delay: i * 0.15 }}
          >
            {ch}
          </motion.span>
        ))}
      </div>

      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative text-center z-10"
      >
        <h1
          className="text-6xl font-black bg-linear-to-r from-indigo-400 via-violet-400 to-pink-400 text-transparent bg-clip-text mb-2"
          style={{ fontFamily: "'Noto Sans Khmer', sans-serif" }}
        >
          {'\u1780\u17B6\u179A\u179C\u17B6\u1799\u17A2\u1780\u17D2\u179F\u179A\u1781\u17D2\u1798\u17C2\u179A'}
        </h1>
        <p className="text-2xl font-semibold text-slate-300">Khmer Typing Practice</p>
        <p className="text-slate-500 mt-2 text-sm">Master the Khmer Unicode keyboard &mdash; one character at a time</p>
      </motion.div>

      {/* Mode selector */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="relative z-10 w-full max-w-2xl"
      >
        <h2 className="text-center text-slate-400 text-xs uppercase tracking-widest mb-4">Choose Mode</h2>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          {MODES.map((m) => (
            <motion.button
              key={m.mode}
              onClick={() => setMode(m.mode)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className={[
                'flex-1 flex flex-col items-center gap-1 py-5 px-4 rounded-2xl border-2 transition-all',
                mode === m.mode
                  ? 'border-indigo-500 bg-indigo-500/15 text-white'
                  : 'border-slate-700 bg-slate-800/60 text-slate-400 hover:border-slate-500',
              ].join(' ')}
            >
              <HugeiconsIcon icon={m.icon} size={28} color="currentColor" strokeWidth={1.5} />
              <span className="font-bold text-sm">{m.title}</span>
              <span className="text-xs opacity-60">{m.desc}</span>
            </motion.button>
          ))}
        </div>
      </motion.section>

      {/* Level selector */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="relative z-10 w-full max-w-3xl"
      >
        <h2 className="text-center text-slate-400 text-xs uppercase tracking-widest mb-4">Select Level</h2>
        <LevelSelector bests={bests} />
      </motion.section>

      {/* Settings row */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="relative z-10 flex flex-wrap justify-center gap-4 items-center"
      >
        <OSToggle />
        <TimerControl />
      </motion.section>

      {/* Start CTA */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.45, type: 'spring', bounce: 0.35 }}
        className="relative z-10"
      >
        <Link
          href="/practice"
          className="inline-flex items-center gap-3 px-10 py-4 rounded-2xl font-bold text-lg bg-linear-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-lg shadow-indigo-900/40 transition-all hover:scale-105 active:scale-95"
        >
          <span style={{ fontFamily: "'Noto Sans Khmer', sans-serif" }}>
            {'ចាប់ផ្ដើម'}
          </span>
          {/* <span className="opacity-80">&mdash; Start Practicing &rarr;</span> */}
        </Link>
      </motion.div>

      {/* Stats footer */}
      {Object.keys(bests).length > 0 && (
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="relative z-10 text-center text-slate-600 text-xs"
        >
          Best scores stored locally &middot; {Object.keys(bests).length} level(s) completed
        </motion.footer>
      )}
    </main>
  );
}
