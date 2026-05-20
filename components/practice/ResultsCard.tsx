'use client';
import { motion } from 'framer-motion';
import { topMissedChars, formatTime } from '@/lib/utils/scoring';
import type { SessionResult, LevelBest } from '@/types';

interface Props {
  result: SessionResult;
  personalBest?: LevelBest;
  isNewBest: boolean;
}

export function ResultsCard({ result, personalBest, isNewBest }: Props) {
  const missed = topMissedChars(result.missedChars, 8);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-2xl bg-slate-800/80 backdrop-blur border border-slate-700 rounded-2xl p-8 flex flex-col gap-6"
    >
      {/* Header */}
      <div className="text-center">
        {isNewBest ? (
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', bounce: 0.5 }}
          >
            <p className="text-4xl mb-1">🏆</p>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-yellow-300 text-transparent bg-clip-text">
              New Personal Best!
            </h2>
          </motion.div>
        ) : (
          <h2 className="text-2xl font-bold text-white">Session Complete</h2>
        )}
        <p className="text-slate-400 text-sm mt-1 capitalize">
          Level {result.level} · {result.mode} mode
        </p>
      </div>

      {/* Main stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'WPM', value: result.wpm, color: 'text-indigo-400', suffix: '' },
          { label: 'Accuracy', value: result.accuracy, color: 'text-emerald-400', suffix: '%' },
          { label: 'Time', value: formatTime(result.elapsedSeconds), color: 'text-sky-400', suffix: '' },
          { label: 'Errors', value: result.errorCount, color: result.errorCount === 0 ? 'text-emerald-400' : 'text-rose-400', suffix: '' },
        ].map((s) => (
          <div key={s.label} className="flex flex-col items-center bg-slate-900/50 rounded-xl p-4 border border-slate-700">
            <span className={`text-3xl font-bold font-mono ${s.color}`}>
              {s.value}{s.suffix}
            </span>
            <span className="text-xs text-slate-500 mt-1 uppercase tracking-wider">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Personal best comparison */}
      {personalBest && !isNewBest && (
        <div className="flex items-center justify-center gap-2 text-sm text-slate-500">
          <span>Personal best:</span>
          <span className="text-indigo-400 font-mono font-bold">{personalBest.wpm} WPM</span>
          <span>·</span>
          <span className="text-emerald-400 font-mono">{personalBest.accuracy}%</span>
        </div>
      )}

      {/* Missed characters */}
      {missed.length > 0 && (
        <div>
          <p className="text-sm text-slate-400 mb-3 text-center">Most missed characters</p>
          <div className="flex flex-wrap justify-center gap-2">
            {missed.map(({ char, count }) => (
              <div
                key={char}
                className="flex flex-col items-center bg-rose-500/10 border border-rose-500/30 rounded-lg px-3 py-2 min-w-[50px]"
              >
                <span
                  className="text-2xl text-rose-300"
                  style={{ fontFamily: "'Noto Sans Khmer', sans-serif" }}
                >
                  {char}
                </span>
                <span className="text-xs text-rose-500 font-mono">{count}×</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
