'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  streak: number;
  milestoneEvery?: number;
}

export function StreakCounter({ streak, milestoneEvery = 10 }: Props) {
  const [showMilestone, setShowMilestone] = useState(false);

  useEffect(() => {
    if (streak > 0 && streak % milestoneEvery === 0) {
      setShowMilestone(true);
      const t = setTimeout(() => setShowMilestone(false), 2000);
      return () => clearTimeout(t);
    }
  }, [streak, milestoneEvery]);

  if (streak < 3) return null;

  return (
    <div className="relative flex flex-col items-center">
      <motion.div
        key={streak}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="flex items-center gap-1.5 bg-orange-500/15 border border-orange-500/30 rounded-full px-4 py-1.5"
      >
        <span className="text-lg">🔥</span>
        <span className="text-orange-400 font-bold font-mono text-sm">{streak} streak</span>
      </motion.div>

      <AnimatePresence>
        {showMilestone && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.8 }}
            animate={{ opacity: 1, y: -40, scale: 1 }}
            exit={{ opacity: 0, y: -60 }}
            className="absolute pointer-events-none text-center"
          >
            <span className="bg-gradient-to-r from-orange-400 to-amber-400 text-transparent bg-clip-text font-black text-xl">
              🎉 {streak} Streak!
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
