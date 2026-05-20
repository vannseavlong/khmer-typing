'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { khmerDecompose } from '@/lib/utils/khmerDecompose';
import { macKhmerToKey } from '@/lib/keyboards/mac';
import { windowsKhmerToKey } from '@/lib/keyboards/windows';
import { useSettingsStore } from '@/store/settingsStore';
import { KhmerCharTypeBadge } from './KhmerCharTypeBadge';
import type { KeyData } from '@/types';

const RULES = [
  {
    title: 'ព្យញ្ជនៈ (Consonants) come first',
    body: 'Type the base consonant before anything else — it anchors every syllable.',
  },
  {
    title: 'ស្រៈ (Vowels) follow the consonant',
    body: 'Even if a vowel visually appears left of the consonant (e.g. ឯ), you still type it after the base. Screen position ≠ typing order.',
  },
  {
    title: 'Coeng clusters: base → ្ → subscript',
    body: 'For subscript consonants press: base key → J (coeng ្) → subscript consonant key. Example: ក + ្ + រ = ក្រ.',
  },
  {
    title: 'Diacritics are always last',
    body: 'Signs like ំ ះ ៍ ់ come after the vowel, at the very end of the syllable.',
  },
  {
    title: 'Visual position ≠ typing order',
    body: 'Khmer renders phonetically but types logically. Always follow the decomposition sequence, not the visual layout.',
  },
];

const EXAMPLES: { label: string; word: string; description: string }[] = [
  { label: 'ស',         word: 'ស',         description: 'Single consonant' },
  { label: 'ា',         word: 'ា',         description: 'Dependent vowel' },
  { label: 'ក្រ',       word: 'ក្រ',       description: 'Coeng cluster (2 keystrokes)' },
  { label: 'ព្រះ',      word: 'ព្រះ',      description: 'Holy — with diacritic' },
  { label: 'ផ្ទះ',      word: 'ផ្ទះ',      description: 'House — double coeng' },
  { label: 'ខ្ញុំ',     word: 'ខ្ញុំ',     description: 'I / me — coeng + diacritic' },
];

function MiniExample({
  word,
  description,
  khmerToKey,
}: {
  word: string;
  description: string;
  khmerToKey: Record<string, KeyData>;
}) {
  const [step, setStep] = useState(0);
  const keystrokes = khmerDecompose(word, khmerToKey);
  const total = keystrokes.length;
  const current = keystrokes[step];

  return (
    <div className="bg-slate-900/70 rounded-xl border border-slate-800 p-3 space-y-3">
      {/* Header row */}
      <div className="flex items-baseline justify-between">
        <div className="flex items-center gap-2">
          <span
            className="text-3xl font-bold text-white"
            style={{ fontFamily: "'Noto Sans Khmer', sans-serif" }}
          >
            {word}
          </span>
          <span className="text-slate-500 text-[10px]">{description}</span>
        </div>
        <span className="text-slate-600 text-[10px] tabular-nums">
          {step + 1} / {total}
        </span>
      </div>

      {/* Mini card strip */}
      <div className="flex gap-1.5 flex-wrap">
        {keystrokes.map((ks, i) => (
          <button
            key={i}
            onClick={() => setStep(i)}
            className={`
              flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-lg border text-center
              transition-all duration-150 min-w-10
              ${i < step
                ? 'border-emerald-600/40 bg-emerald-900/20 opacity-50'
                : i === step
                ? 'border-indigo-400/70 bg-indigo-900/40 shadow-sm shadow-indigo-500/20 scale-105'
                : 'border-slate-700/60 bg-slate-800/40 opacity-40'}
            `}
          >
            <span
              className="text-sm font-bold text-white leading-none"
              style={{ fontFamily: "'Noto Sans Khmer', sans-serif" }}
            >
              {ks.char === ' ' ? '␣' : ks.char}
            </span>
            <span className="text-[9px] font-mono text-slate-400 leading-none">
              {ks.keyLabel}
            </span>
          </button>
        ))}
      </div>

      {/* Current keystroke detail */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.13 }}
          className="flex items-center gap-3 bg-slate-800/60 rounded-lg px-3 py-2"
        >
          <span
            className="text-2xl font-bold text-indigo-300"
            style={{ fontFamily: "'Noto Sans Khmer', sans-serif" }}
          >
            {current?.char === ' ' ? '␣' : current?.char}
          </span>
          <div className="flex flex-col gap-1">
            <KhmerCharTypeBadge type={current?.type ?? 'consonant'} />
            <p className="text-slate-400 text-[10px]">{current?.description}</p>
          </div>
          <div className="ml-auto text-right">
            <p className="text-[10px] text-slate-500 mb-0.5">Press</p>
            <kbd className="px-2 py-1 rounded bg-slate-700 border border-slate-600 text-slate-200 text-xs font-mono font-bold">
              {current?.keyLabel}
            </kbd>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex gap-1.5">
        <button
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          className="px-3 py-1 rounded text-xs bg-slate-800 border border-slate-700 text-slate-400 hover:text-white disabled:opacity-25 transition-colors"
        >
          ← Prev
        </button>
        <button
          onClick={() => setStep((s) => Math.min(total - 1, s + 1))}
          disabled={step === total - 1}
          className="px-3 py-1 rounded text-xs bg-slate-800 border border-slate-700 text-slate-400 hover:text-white disabled:opacity-25 transition-colors"
        >
          Next →
        </button>
        <button
          onClick={() => setStep(0)}
          className="px-3 py-1 rounded text-xs bg-slate-800 border border-slate-700 text-slate-500 hover:text-slate-300 transition-colors ml-auto"
        >
          ↺ Reset
        </button>
      </div>
    </div>
  );
}

export function TypingGuidelineSidebar() {
  const [open, setOpen] = useState(false);
  const { os } = useSettingsStore();
  const khmerToKey = os === 'mac' ? macKhmerToKey : windowsKhmerToKey;

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-indigo-400 border border-slate-700 hover:border-indigo-500/50 px-3 py-1.5 rounded-lg transition-colors"
      >
        <span style={{ fontSize: 13 }}>📖</span>
        <span>Typing Rules</span>
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-40"
              onClick={() => setOpen(false)}
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed right-0 top-0 h-full w-88 bg-slate-950 border-l border-slate-800 z-50 flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-4 border-b border-slate-800 shrink-0">
                <div>
                  <h2
                    className="text-sm font-semibold text-slate-200"
                    style={{ fontFamily: "'Noto Sans Khmer', sans-serif" }}
                  >
                    គោលការណ៍វាយអក្សរ
                  </h2>
                  <p className="text-[10px] text-slate-500 mt-0.5">Khmer Typing Rules</p>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="w-7 h-7 flex items-center justify-center rounded-md text-slate-500 hover:text-white hover:bg-slate-800 transition-colors text-lg leading-none"
                >
                  ×
                </button>
              </div>

              {/* Scrollable body */}
              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-5">
                {/* Rules */}
                <section>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 mb-3">
                    Rules
                  </p>
                  <div className="space-y-3">
                    {RULES.map((rule, i) => (
                      <div key={i} className="flex gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-indigo-600/30 border border-indigo-500/40 text-indigo-400 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        <div>
                          <p className="text-xs font-semibold text-slate-300 leading-tight"
                             style={{ fontFamily: "'Noto Sans Khmer', sans-serif" }}>
                            {rule.title}
                          </p>
                          <p className="text-[11px] text-slate-500 leading-relaxed mt-0.5">
                            {rule.body}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <div className="border-t border-slate-800" />

                {/* Interactive examples */}
                <section>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 mb-3">
                    Interactive Examples
                  </p>
                  <p className="text-[11px] text-slate-500 mb-3 leading-relaxed">
                    Click any card or use Next/Prev to step through each keystroke.
                  </p>
                  <div className="space-y-3">
                    {EXAMPLES.map((ex) => (
                      <MiniExample
                        key={ex.word}
                        word={ex.word}
                        description={ex.description}
                        khmerToKey={khmerToKey}
                      />
                    ))}
                  </div>
                </section>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
