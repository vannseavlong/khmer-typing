'use client';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react';
import { Target01Icon, ZapIcon, SlidersHorizontalIcon, ArrowRight01Icon } from '@hugeicons/core-free-icons';
import { LevelSelector } from '@/components/practice/LevelSelector';
import { TimerControl } from '@/components/practice/TimerControl';
import { OSToggle } from '@/components/practice/OSToggle';
import { useSettingsStore } from '@/store/settingsStore';
import { useLocalStorage } from '@/lib/hooks/useLocalStorage';
import type { PersonalBests, PracticeMode } from '@/types';

const MODES: { mode: PracticeMode; icon: IconSvgElement; title: string; desc: string }[] = [
  { mode: 'guided', icon: Target01Icon, title: 'Guided', desc: 'Level by level, step by step' },
  { mode: 'speedrun', icon: ZapIcon, title: 'Speed Run', desc: 'Race through all levels' },
  { mode: 'custom', icon: SlidersHorizontalIcon, title: 'Custom', desc: 'Choose level + timer freely' },
];

export default function LandingPage() {
  const { mode, setMode } = useSettingsStore();
  const { value: bests } = useLocalStorage<PersonalBests>('khmer-personal-bests', {});

  return (
    <div className="min-h-screen flex flex-col">
      {/* Site header */}
      <header className="flex items-center justify-between px-6 py-4 max-w-5xl mx-auto w-full">
        <div className="flex items-center gap-2.5">
          <Image src="/logo-128.png" alt="Vann Seavlong logo" width={30} height={30} className="rounded-md" priority />
          <span className="text-sm font-semibold text-slate-300">Vann Seavlong</span>
        </div>
        <a
          href="https://github.com/vannseavlong/khmer-typing"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-200 transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.53-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.59.24 2.76.12 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.2.67.8.56A10.99 10.99 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
          </svg>
          Source
        </a>
      </header>

      <main className="relative flex-1 flex flex-col items-center justify-start overflow-hidden px-4 pb-16 gap-14">
        {/* Soft brand glow, matches OG image treatment — no motion, no rainbow */}
        <div
          className="absolute -top-24 -left-24 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)' }}
          aria-hidden
        />

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="relative text-center z-10 max-w-xl pt-6"
        >
          <span className="inline-block text-xs font-semibold tracking-widest text-blue-400 uppercase mb-4">
            Khmer Unicode Trainer
          </span>
          <h1
            className="text-5xl font-extrabold text-slate-50 mb-3"
            style={{ fontFamily: "'Noto Sans Khmer', sans-serif" }}
          >
            {'ការវាយអក្សរខ្មែរ'}
          </h1>
          <p className="text-xl font-semibold text-slate-200">Khmer Typing Practice</p>
          <p className="text-slate-500 mt-2 text-sm leading-relaxed">
            Master the Khmer Unicode keyboard, one character at a time — with real-time
            feedback and a finger-guided visual keyboard.
          </p>
        </motion.div>

        {/* Mode selector */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4, ease: 'easeOut' }}
          className="relative z-10 w-full max-w-2xl"
        >
          <h2 className="text-center text-slate-500 text-xs font-semibold uppercase tracking-widest mb-4">
            Choose Mode
          </h2>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            {MODES.map((m) => (
              <button
                key={m.mode}
                onClick={() => setMode(m.mode)}
                className={[
                  'flex-1 flex flex-col items-center gap-1.5 py-5 px-4 rounded-xl border transition-colors',
                  mode === m.mode
                    ? 'border-blue-500 bg-blue-500/10 text-white'
                    : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-600 hover:bg-slate-900',
                ].join(' ')}
              >
                <HugeiconsIcon icon={m.icon} size={26} color="currentColor" strokeWidth={1.5} />
                <span className="font-semibold text-sm">{m.title}</span>
                <span className="text-xs opacity-60">{m.desc}</span>
              </button>
            ))}
          </div>
        </motion.section>

        {/* Level selector */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.4, ease: 'easeOut' }}
          className="relative z-10 w-full max-w-3xl"
        >
          <h2 className="text-center text-slate-500 text-xs font-semibold uppercase tracking-widest mb-4">
            Select Level
          </h2>
          <LevelSelector bests={bests} />
        </motion.section>

        {/* Settings row */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.24, duration: 0.4, ease: 'easeOut' }}
          className="relative z-10 flex flex-wrap justify-center gap-4 items-center"
        >
          <OSToggle />
          <TimerControl />
        </motion.section>

        {/* Start CTA */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4, ease: 'easeOut' }}
          className="relative z-10"
        >
          <Link
            href="/practice"
            className="inline-flex items-center gap-2.5 px-9 py-3.5 rounded-xl font-semibold text-base bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-950/40 transition-colors"
          >
            <span style={{ fontFamily: "'Noto Sans Khmer', sans-serif" }}>
              {'ចាប់ផ្ដើម'}
            </span>
            <span className="opacity-90">Start Practicing</span>
            <HugeiconsIcon icon={ArrowRight01Icon} size={18} />
          </Link>
        </motion.div>

        {/* Stats footer */}
        {Object.keys(bests).length > 0 && (
          <motion.footer
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="relative z-10 text-center text-slate-600 text-xs"
          >
            Best scores stored locally &middot; {Object.keys(bests).length} level(s) completed
          </motion.footer>
        )}
      </main>
    </div>
  );
}
