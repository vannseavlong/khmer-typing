'use client';
import { motion } from 'framer-motion';
import { formatTime } from '@/lib/utils/scoring';
import type { SessionStats } from '@/types';

interface Props {
  stats: SessionStats;
  timerDisplay: number;
  timerMode: 'countup' | 'countdown';
}

export function StatsBar({ stats, timerDisplay, timerMode }: Props) {
  const items = [
    { label: 'WPM', value: stats.wpm.toString(), color: 'text-slate-100' },
    {
      label: 'Accuracy',
      value: `${stats.accuracy}%`,
      color: stats.accuracy >= 90 ? 'text-emerald-400' : stats.accuracy >= 70 ? 'text-amber-400' : 'text-rose-400',
    },
    { label: 'Streak', value: `${stats.streak}`, color: 'text-slate-100' },
    {
      label: timerMode === 'countdown' ? 'Remaining' : 'Time',
      value: formatTime(timerDisplay),
      color: timerMode === 'countdown' && timerDisplay < 10 ? 'text-rose-400' : 'text-slate-100',
    },
    {
      label: 'Errors',
      value: stats.errorCount.toString(),
      color: stats.errorCount === 0 ? 'text-emerald-400' : 'text-rose-400',
    },
  ];

  return (
    <div className="flex flex-wrap justify-center gap-3 w-full">
      {items.map((item) => (
        <div
          key={item.label}
          className="flex flex-col items-center px-5 py-3 rounded-xl border border-slate-800 bg-slate-900/60 min-w-[90px]"
        >
          <motion.span
            key={item.value}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.15 }}
            className={`text-2xl font-bold font-mono ${item.color}`}
          >
            {item.value}
          </motion.span>
          <span className="text-xs text-slate-500 mt-0.5 uppercase tracking-wider">{item.label}</span>
        </div>
      ))}
    </div>
  );
}
