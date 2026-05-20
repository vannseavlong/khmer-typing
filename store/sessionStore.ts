import { create } from 'zustand';
import type { CharResult, SessionStats, WordItem } from '@/types';

interface SessionState {
  // Current word queue
  wordQueue: WordItem[];
  currentWordIndex: number;
  // Character-level tracking for the current word
  charResults: CharResult[];
  currentCharIndex: number;
  // Live stats
  stats: SessionStats;
  // Session lifecycle
  isActive: boolean;
  isFinished: boolean;
  startedAt: number | null; // Date.now()

  // Actions
  initSession: (words: WordItem[]) => void;
  recordKeyPress: (typedChar: string, targetUnit: string) => void;
  advanceWord: () => void;
  skipWord: () => void;
  finishSession: () => void;
  resetSession: () => void;
  setCharResults: (results: CharResult[]) => void;
  undoLastKeyPress: () => void;
  incrementStreak: () => void;
  resetStreak: () => void;
  updateWPM: (wpm: number) => void;
  updateElapsed: (seconds: number) => void;
}

const defaultStats = (): SessionStats => ({
  wpm: 0,
  accuracy: 100,
  streak: 0,
  errorCount: 0,
  elapsedSeconds: 0,
  totalCharsTyped: 0,
  correctCharsTyped: 0,
  missedChars: {},
});

export const useSessionStore = create<SessionState>((set, get) => ({
  wordQueue: [],
  currentWordIndex: 0,
  charResults: [],
  currentCharIndex: 0,
  stats: defaultStats(),
  isActive: false,
  isFinished: false,
  startedAt: null,

  initSession: (words) =>
    set({
      wordQueue: words,
      currentWordIndex: 0,
      charResults: [],
      currentCharIndex: 0,
      stats: defaultStats(),
      isActive: true,
      isFinished: false,
      startedAt: Date.now(),
    }),

  setCharResults: (charResults) => set({ charResults, currentCharIndex: 0 }),

  recordKeyPress: (typedChar, targetUnit) => {
    const { charResults, currentCharIndex, stats } = get();
    const isCorrect = typedChar === targetUnit;
    const updated = charResults.map((cr, i) => {
      if (i === currentCharIndex) {
        return {
          ...cr,
          typed: typedChar,
          state: isCorrect ? ('correct' as const) : ('incorrect' as const),
        };
      }
      if (i === currentCharIndex + 1) return { ...cr, state: 'current' as const };
      return cr;
    });

    const totalCharsTyped = stats.totalCharsTyped + 1;
    const correctCharsTyped = stats.correctCharsTyped + (isCorrect ? 1 : 0);
    const accuracy = Math.round((correctCharsTyped / totalCharsTyped) * 100);

    const missedChars = { ...stats.missedChars };
    if (!isCorrect) {
      missedChars[targetUnit] = (missedChars[targetUnit] ?? 0) + 1;
    }

    set({
      charResults: updated,
      currentCharIndex: currentCharIndex + 1,
      stats: {
        ...stats,
        totalCharsTyped,
        correctCharsTyped,
        accuracy,
        errorCount: stats.errorCount + (isCorrect ? 0 : 1),
        missedChars,
        streak: isCorrect ? stats.streak + 1 : 0,
      },
    });
  },

  advanceWord: () => {
    const { currentWordIndex, wordQueue } = get();
    if (currentWordIndex + 1 >= wordQueue.length) {
      set({ isFinished: true, isActive: false });
    } else {
      set({ currentWordIndex: currentWordIndex + 1, charResults: [], currentCharIndex: 0 });
    }
  },

  skipWord: () => {
    const { stats } = get();
    set((s) => ({
      currentWordIndex: s.currentWordIndex + 1,
      charResults: [],
      currentCharIndex: 0,
      stats: { ...stats, errorCount: stats.errorCount + 1, streak: 0 },
      isFinished: s.currentWordIndex + 1 >= s.wordQueue.length,
      isActive: s.currentWordIndex + 1 < s.wordQueue.length,
    }));
  },

  finishSession: () => set({ isFinished: true, isActive: false }),

  resetSession: () =>
    set({
      wordQueue: [],
      currentWordIndex: 0,
      charResults: [],
      currentCharIndex: 0,
      stats: defaultStats(),
      isActive: false,
      isFinished: false,
      startedAt: null,
    }),

  undoLastKeyPress: () => {
    const { currentCharIndex, charResults } = get();
    if (currentCharIndex === 0) return;
    const prev = currentCharIndex - 1;
    const updated = charResults.map((cr, i) => {
      if (i === prev) return { ...cr, typed: null, state: 'current' as const };
      if (i === currentCharIndex) return { ...cr, state: 'pending' as const };
      return cr;
    });
    set({ charResults: updated, currentCharIndex: prev });
  },

  incrementStreak: () =>
    set((s) => ({ stats: { ...s.stats, streak: s.stats.streak + 1 } })),

  resetStreak: () => set((s) => ({ stats: { ...s.stats, streak: 0 } })),

  updateWPM: (wpm) => set((s) => ({ stats: { ...s.stats, wpm } })),

  updateElapsed: (elapsedSeconds) =>
    set((s) => ({ stats: { ...s.stats, elapsedSeconds } })),
}));
