'use client';
import { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { CharResult, CharState, WordItem } from '@/types';
import { splitKhmerSyllables } from '@/lib/utils/khmerUtils';
import { useSettingsStore } from '@/store/settingsStore';

interface Props {
  word: WordItem | null;
  charResults: CharResult[];
  currentCharIndex: number;
  wordIndex: number;
  totalWords: number;
}

const stateColors: Record<CharState, string> = {
  correct:   'text-emerald-400',
  incorrect: 'text-rose-400',
  current:   'text-white',
  pending:   'text-slate-500',
};

/**
 * Maps each visual syllable cluster to the range of charResult units it contains.
 * Both sequences are derived from the same string, so we match by summing char lengths.
 */
function buildSyllableRanges(
  syllables: string[],
  units: string[]
): { start: number; end: number }[] {
  const ranges: { start: number; end: number }[] = [];
  let unitIdx = 0;

  for (const syllable of syllables) {
    let remaining = syllable.length;
    const start = unitIdx;
    while (remaining > 0 && unitIdx < units.length) {
      remaining -= units[unitIdx].length;
      unitIdx++;
    }
    ranges.push({ start, end: unitIdx });
  }

  return ranges;
}

function getSyllableState(
  range: { start: number; end: number },
  charResults: CharResult[],
  currentCharIndex: number
): CharState {
  const { start, end } = range;

  // Syllable contains the current (active) unit
  if (currentCharIndex >= start && currentCharIndex < end) return 'current';

  // Syllable is fully behind the cursor — look for any error
  if (end <= currentCharIndex) {
    for (let i = start; i < end; i++) {
      if (charResults[i]?.state === 'incorrect') return 'incorrect';
    }
    return 'correct';
  }

  return 'pending';
}

export function TargetTextDisplay({
  word,
  charResults,
  currentCharIndex,
  wordIndex,
  totalWords,
}: Props) {
  const { showRomanization } = useSettingsStore();

  const { syllables, syllableRanges } = useMemo(() => {
    if (!word) return { syllables: [], syllableRanges: [] };
    const units = charResults.map((r) => r.target);
    const syls = splitKhmerSyllables(word.khmer);
    const ranges = buildSyllableRanges(syls, units);
    return { syllables: syls, syllableRanges: ranges };
  }, [word, charResults]);

  if (!word) return null;

  const progress = totalWords > 0 ? (wordIndex / totalWords) * 100 : 0;

  return (
    <div className="flex flex-col items-center gap-6 w-full">
      {/* Progress bar */}
      <div className="w-full max-w-2xl h-1.5 bg-slate-700 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full"
          initial={false}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        />
      </div>

      {/* Word counter */}
      <p className="text-slate-500 text-sm font-mono">
        {wordIndex + 1} / {totalWords}
      </p>

      {/* Target text — rendered as syllable clusters so Khmer glyphs compose correctly */}
      <AnimatePresence mode="wait">
        <motion.div
          key={wordIndex}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.2 }}
          className="flex flex-wrap justify-center gap-1 min-h-20 items-center"
        >
          {syllables.map((syllable, si) => {
            const range = syllableRanges[si];
            if (!range) return null;
            const state = getSyllableState(range, charResults, currentCharIndex);
            const isCurrent = state === 'current';
            const colorClass = stateColors[state];

            return (
              <SyllableUnit
                key={si}
                syllable={syllable}
                colorClass={colorClass}
                isCurrent={isCurrent}
                hasError={state === 'incorrect'}
              />
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* Romanization */}
      <AnimatePresence>
        {showRomanization && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="text-slate-400 text-lg font-mono tracking-wider"
          >
            {word.romanization}
          </motion.p>
        )}
      </AnimatePresence>

      {/* Hint */}
      {word.hint && (
        <p className="text-slate-600 text-sm italic">{word.hint}</p>
      )}
    </div>
  );
}

function SyllableUnit({
  syllable,
  colorClass,
  isCurrent,
  hasError,
}: {
  syllable: string;
  colorClass: string;
  isCurrent: boolean;
  hasError: boolean;
}) {
  return (
    <motion.span
      className={`text-5xl font-bold relative select-none leading-tight ${colorClass}`}
      style={{ fontFamily: "'Noto Sans Khmer', sans-serif" }}
      animate={hasError ? { x: [0, -5, 5, -4, 4, 0] } : {}}
      transition={{ duration: 0.3 }}
    >
      {/* All characters of the syllable in one text node so the font composes them */}
      {syllable}

      {/* Cursor underline on active syllable */}
      {isCurrent && (
        <motion.span
          className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-400 rounded-full"
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.8, repeat: Infinity }}
        />
      )}
    </motion.span>
  );
}
