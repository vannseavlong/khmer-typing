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
    {
      label: 'WPM',
      value: stats.wpm.toString(),
      color: 'text-indigo-400',
      bg: 'bg-indigo-500/10 border-indigo-500/30',
    },
    {
      label: 'Accuracy',
      value: `${stats.accuracy}%`,
      color: stats.accuracy >= 90 ? 'text-emerald-400' : stats.accuracy >= 70 ? 'text-amber-400' : 'text-rose-400',
      bg: 'bg-emerald-500/10 border-emerald-500/30',
    },
    {
      label: 'Streak',
      value: `${stats.streak} 🔥`,
      color: 'text-orange-400',
      bg: 'bg-orange-500/10 border-orange-500/30',
    },
    {
      label: timerMode === 'countdown' ? 'Remaining' : 'Time',
      value: formatTime(timerDisplay),
      color: timerMode === 'countdown' && timerDisplay < 10 ? 'text-rose-400' : 'text-sky-400',
      bg: 'bg-sky-500/10 border-sky-500/30',
    },
    {
      label: 'Errors',
      value: stats.errorCount.toString(),
      color: stats.errorCount === 0 ? 'text-emerald-400' : 'text-rose-400',
      bg: 'bg-rose-500/10 border-rose-500/30',
    },
  ];

  return (
    <div className="flex flex-wrap justify-center gap-3 w-full">
      {items.map((item) => (
        <motion.div
          key={item.label}
          className={`flex flex-col items-center px-5 py-3 rounded-xl border ${item.bg} min-w-[90px]`}
          whileHover={{ scale: 1.03 }}
        >
          <motion.span
            key={item.value}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className={`text-2xl font-bold font-mono ${item.color}`}
          >
            {item.value}
          </motion.span>
          <span className="text-xs text-slate-500 mt-0.5 uppercase tracking-wider">{item.label}</span>
        </motion.div>
      ))}
    </div>
  );
}
