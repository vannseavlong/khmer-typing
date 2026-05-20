'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { ResultsCard } from '@/components/practice/ResultsCard';
import { useLocalStorage } from '@/lib/hooks/useLocalStorage';
import { useSettingsStore } from '@/store/settingsStore';
import { isPersonalBest } from '@/lib/utils/scoring';
import type { SessionResult, PersonalBests } from '@/types';

export default function ResultsPage() {
  const router = useRouter();
  const { level, setLevel } = useSettingsStore();
  const [result, setResult] = useState<SessionResult | null>(null);
  const { value: bests } = useLocalStorage<PersonalBests>('khmer-personal-bests', {});
  const [isNewBest, setIsNewBest] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const raw = window.sessionStorage.getItem('last-result');
    if (!raw) {
      router.replace('/');
      return;
    }
    const parsed = JSON.parse(raw) as SessionResult;
    setResult(parsed);

    // Check if this was a personal best
    const existing = bests[parsed.level as 1 | 2 | 3 | 4 | 5];
    const newBest = isPersonalBest(parsed.wpm, parsed.accuracy, existing);
    setIsNewBest(newBest);

    // Confetti on new personal best
    if (newBest) {
      setTimeout(() => {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.5 },
          colors: ['#6366f1', '#8b5cf6', '#d946ef', '#f59e0b', '#10b981'],
        });
      }, 400);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const nextLevel = result ? Math.min(5, result.level + 1) as 1 | 2 | 3 | 4 | 5 : null;

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950 px-4 py-12 gap-8">
      {/* Results card */}
      <ResultsCard
        result={result}
        personalBest={bests[result.level as 1 | 2 | 3 | 4 | 5]}
        isNewBest={isNewBest}
      />

      {/* CTA buttons */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex flex-wrap justify-center gap-3"
      >
        <button
          onClick={() => router.push('/practice')}
          className="
            px-6 py-3 rounded-xl font-bold text-sm
            bg-gradient-to-r from-indigo-600 to-violet-600
            hover:from-indigo-500 hover:to-violet-500
            transition-all hover:scale-105 active:scale-95
          "
        >
          ↻ Try Again
        </button>

        {nextLevel && nextLevel !== result.level && (
          <button
            onClick={() => {
              setLevel(nextLevel);
              router.push('/practice');
            }}
            className="
              px-6 py-3 rounded-xl font-bold text-sm
              bg-slate-800 border border-slate-600
              hover:border-indigo-500 hover:text-indigo-300
              transition-all hover:scale-105 active:scale-95
            "
          >
            Next Level →
          </button>
        )}

        <button
          onClick={() => router.push('/')}
          className="
            px-6 py-3 rounded-xl font-bold text-sm
            bg-slate-800 border border-slate-700
            text-slate-400 hover:text-white hover:border-slate-500
            transition-all hover:scale-105 active:scale-95
          "
        >
          ⚙ Change Mode
        </button>
      </motion.div>

      {/* Motivation quote */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-slate-600 text-sm text-center max-w-sm"
        style={{ fontFamily: "'Noto Sans Khmer', sans-serif" }}
      >
        {result.accuracy >= 95
          ? '🌟 ពូកែណាស់! Excellent accuracy!'
          : result.wpm >= 20
          ? '🚀 អស្ចារ្យ! Great speed!'
          : '💪 Keep practicing — you\'re improving!'}
      </motion.p>
    </div>
  );
}
