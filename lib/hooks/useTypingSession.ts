'use client';
import { useEffect, useCallback, useRef } from 'react';
import { useSessionStore } from '@/store/sessionStore';
import { useSettingsStore } from '@/store/settingsStore';
import { splitKhmerUnits } from '@/lib/utils/khmerUtils';
import { calculateWPM } from '@/lib/utils/scoring';
import type { CharResult, WordItem } from '@/types';

/**
 * Core typing session logic.
 * Wires up the current word → charResults,
 * handles input comparison, word advancement, and live WPM.
 */
export function useTypingSession() {
  const {
    wordQueue,
    currentWordIndex,
    charResults,
    currentCharIndex,
    stats,
    isActive,
    isFinished,
    startedAt,
    initSession,
    setCharResults,
    recordKeyPress,
    advanceWord,
    skipWord,
    finishSession,
    resetSession,
    undoLastKeyPress,
    updateWPM,
    updateElapsed,
  } = useSessionStore();

  const { level } = useSettingsStore();

  // Keep a ref to the latest currentCharIndex to avoid stale closures in handlers
  const charIndexRef = useRef(currentCharIndex);
  charIndexRef.current = currentCharIndex;

  // When the current word changes, rebuild charResults from its units
  useEffect(() => {
    if (!wordQueue[currentWordIndex]) return;
    const word = wordQueue[currentWordIndex];
    const units = splitKhmerUnits(word.khmer);
    const results: CharResult[] = units.map((u, i) => ({
      target: u,
      typed: null,
      state: i === 0 ? 'current' : 'pending',
    }));
    setCharResults(results);
  }, [currentWordIndex, wordQueue, setCharResults]);

  // Live WPM update every second while active
  useEffect(() => {
    if (!isActive || !startedAt) return;
    const id = setInterval(() => {
      const elapsed = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
      updateElapsed(elapsed);
      updateWPM(calculateWPM(stats.correctCharsTyped, elapsed));
    }, 1000);
    return () => clearInterval(id);
  }, [isActive, startedAt, stats.correctCharsTyped, updateWPM, updateElapsed]);

  /** Handle a typed Khmer character */
  const handleTypedChar = useCallback(
    (typedChar: string) => {
      if (!isActive || isFinished) return;
      const idx = charIndexRef.current;
      if (idx >= charResults.length) return;

      const targetUnit = charResults[idx].target;
      recordKeyPress(typedChar, targetUnit);

      // If this was the last character in the word, auto-advance
      if (idx + 1 >= charResults.length) {
        setTimeout(() => advanceWord(), 300);
      }
    },
    [isActive, isFinished, charResults, recordKeyPress, advanceWord]
  );

  const handleBackspace = useCallback(() => {
    if (!isActive || isFinished) return;
    undoLastKeyPress();
  }, [isActive, isFinished, undoLastKeyPress]);

  const startSession = useCallback(
    (words: WordItem[]) => {
      initSession(words);
    },
    [initSession]
  );

  return {
    wordQueue,
    currentWordIndex,
    currentWord: wordQueue[currentWordIndex] ?? null,
    charResults,
    currentCharIndex,
    stats,
    isActive,
    isFinished,
    handleTypedChar,
    handleBackspace,
    startSession,
    skipWord,
    finishSession,
    resetSession,
  };
}
