'use client';
import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useTypingSession } from '@/lib/hooks/useTypingSession';
import { useTimer } from '@/lib/hooks/useTimer';
import { useKeyboardEvents } from '@/lib/hooks/useKeyboardEvents';
import { useSound } from '@/lib/hooks/useSound';
import { useLocalStorage } from '@/lib/hooks/useLocalStorage';
import { useSettingsStore } from '@/store/settingsStore';
import { getWordBank, shuffleWords } from '@/lib/wordbanks';
import { windowsKeyMapByCode, windowsKhmerToKey } from '@/lib/keyboards/windows';
import { macKeyMapByCode, macKhmerToKey } from '@/lib/keyboards/mac';
import { TargetTextDisplay } from '@/components/practice/TargetTextDisplay';
import { InputField } from '@/components/practice/InputField';
import { StatsBar } from '@/components/practice/StatsBar';
import { KeyboardVisualizer, FingerLegend } from '@/components/practice/KeyboardVisualizer';
import { FingerIndicator } from '@/components/practice/FingerIndicator';
import { StreakCounter } from '@/components/practice/StreakCounter';
import { OSToggle } from '@/components/practice/OSToggle';
import { KeystrokeBreakdownPanel } from '@/components/practice/KeystrokeBreakdownPanel';
import { TypingGuidelineSidebar } from '@/components/practice/TypingGuidelineSidebar';
import { khmerDecompose, resolveBreakdownRange } from '@/lib/utils/khmerDecompose';
import { isPersonalBest } from '@/lib/utils/scoring';
import type { PersonalBests, SessionResult, FingerName, KhmerKeystroke } from '@/types';

export default function PracticePage() {
  const router = useRouter();
  const { level, timerMode, countdownSeconds, os, showRomanization, setShowRomanization, mode } =
    useSettingsStore();
  const { value: bests, setValue: setBests } = useLocalStorage<PersonalBests>(
    'khmer-personal-bests',
    {}
  );

  const {
    currentWord,
    charResults,
    currentCharIndex,
    wordQueue,
    currentWordIndex,
    stats,
    isActive,
    isFinished,
    handleTypedChar,
    handleBackspace,
    startSession,
    skipWord,
    resetSession,
  } = useTypingSession();

  const { playCorrect, playError, playMilestone } = useSound();

  // Timer
  const onTimerExpire = useCallback(() => {
    router.push('/results');
  }, [router]);

  const { display: timerDisplay, start: startTimer, reset: resetTimer } = useTimer({
    mode: timerMode,
    initialSeconds: countdownSeconds,
    onExpire: onTimerExpire,
  });

  // Keyboard state
  const [pressedKeys, setPressedKeys] = useState<Set<string>>(new Set());
  const [lastCorrect, setLastCorrect] = useState<boolean | null>(null);
  const [activeFinger, setActiveFinger] = useState<FingerName | null>(null);

  // Breakdown panel — recompute whenever the current word changes
  const [currentBreakdown, setCurrentBreakdown] = useState<KhmerKeystroke[]>([]);
  useEffect(() => {
    if (!currentWord) { setCurrentBreakdown([]); return; }
    const map = os === 'mac' ? macKhmerToKey : windowsKhmerToKey;
    setCurrentBreakdown(
      currentWord.breakdown ?? khmerDecompose(currentWord.khmer, map)
    );
  }, [currentWord, os]);

  // Key maps for current OS
  const keyMapByCode = os === 'mac' ? macKeyMapByCode : windowsKeyMapByCode;
  const khmerToKey = os === 'mac' ? macKhmerToKey : windowsKhmerToKey;

  // Init session on mount
  useEffect(() => {
    const words = shuffleWords(getWordBank(level));
    startSession(words);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Redirect on finish
  useEffect(() => {
    if (!isFinished) return;

    // Save result and personal best
    const result: SessionResult = {
      ...stats,
      level,
      mode,
      wordsCompleted: currentWordIndex,
      completedAt: new Date().toISOString(),
    };

    const existingBest = bests[level];
    if (isPersonalBest(stats.wpm, stats.accuracy, existingBest)) {
      setBests((prev) => ({
        ...prev,
        [level]: { wpm: stats.wpm, accuracy: stats.accuracy, completedAt: new Date().toISOString() },
      }));
    }

    // Store result for results page
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem('last-result', JSON.stringify(result));
    }
    router.push('/results');
  }, [isFinished]);

  // Handle keydown for keyboard highlight + typing
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      // Prevent browser shortcuts from interfering
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'Tab') return; // handled in InputField

      setPressedKeys((prev) => new Set([...prev, e.code]));

      // Determine finger for indicator
      const keyData = keyMapByCode[e.code];
      if (keyData) setActiveFinger(keyData.finger);

      // If not active yet, start timer on first real key press
      if (!isActive && e.key.length === 1) {
        startTimer();
      }
    },
    [keyMapByCode, isActive, startTimer]
  );

  const handleKeyUp = useCallback((e: KeyboardEvent) => {
    setPressedKeys((prev) => {
      const next = new Set(prev);
      next.delete(e.code);
      return next;
    });
    setActiveFinger(null);
  }, []);

  useKeyboardEvents({ onKeyDown: handleKeyDown, onKeyUp: handleKeyUp, enabled: true });

  // Handle typed character from InputField
  const onChar = useCallback(
    (char: string) => {
      if (!isActive) startTimer();
      const targetUnit = charResults[currentCharIndex]?.target;
      const correct = char === targetUnit;
      setLastCorrect(correct);
      if (correct) playCorrect();
      else playError();
      handleTypedChar(char);
    },
    [isActive, startTimer, charResults, currentCharIndex, handleTypedChar, playCorrect, playError]
  );

  const onBackspace = useCallback(() => {
    handleBackspace();
    setLastCorrect(null);
  }, [handleBackspace]);

  // Milestone celebration
  useEffect(() => {
    if (stats.streak > 0 && stats.streak % 10 === 0) {
      playMilestone();
    }
  }, [stats.streak, playMilestone]);

  // Next target char for keyboard hint.
  // For coeng clusters ("្X"), highlight the coeng marker key first so the user
  // knows to press J before the subscript consonant.
  const rawTargetUnit = charResults[currentCharIndex]?.target ?? '';
  const nextTargetChar = rawTargetUnit.length === 2 && rawTargetUnit[0] === '្'
    ? '្'
    : rawTargetUnit;
  const nextKeyHint = khmerToKey[nextTargetChar]?.code;

  return (
    <div className="min-h-screen flex flex-col bg-slate-950">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
        <button
          onClick={() => router.push('/')}
          className="text-slate-400 hover:text-white text-sm transition-colors"
        >
          ← Back
        </button>
        <h1
          className="text-lg font-bold text-slate-200"
          style={{ fontFamily: "'Noto Sans Khmer', sans-serif" }}
        >
          ការវាយអក្សរ
        </h1>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowRomanization(!showRomanization)}
            className={`text-xs px-3 py-1 rounded-md border transition-colors ${
              showRomanization
                ? 'border-indigo-500 text-indigo-400 bg-indigo-500/10'
                : 'border-slate-700 text-slate-500 hover:text-slate-300'
            }`}
          >
            ROM
          </button>
          <OSToggle />
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center gap-8 px-4 py-8 max-w-4xl mx-auto w-full">
        {/* Stats */}
        <StatsBar stats={stats} timerDisplay={timerDisplay} timerMode={timerMode} />

        {/* Streak */}
        <StreakCounter streak={stats.streak} />

        {/* Target text */}
        <AnimatePresence mode="wait">
          {currentWord && (
            <TargetTextDisplay
              word={currentWord}
              charResults={charResults}
              currentCharIndex={currentCharIndex}
              wordIndex={currentWordIndex}
              totalWords={wordQueue.length}
            />
          )}
        </AnimatePresence>

        {/* Keystroke breakdown */}
        {currentBreakdown.length > 0 && (() => {
          const charTargets = charResults.map((r) => r.target);
          const { completedCount, activeCount } = resolveBreakdownRange(charTargets, currentCharIndex);
          return (
            <KeystrokeBreakdownPanel
              keystrokes={currentBreakdown}
              completedCount={completedCount}
              activeCount={activeCount}
              defaultOpen={level <= 2}
            />
          );
        })()}

        {/* Input */}
        <InputField
          onChar={onChar}
          onSkip={skipWord}
          onBackspace={onBackspace}
          enabled={!isFinished}
          lastCorrect={lastCorrect}
        />

        {/* Finger indicator */}
        <div className="w-full max-w-xs">
          <FingerIndicator activeFinger={activeFinger} />
        </div>

        {/* Keyboard visualizer */}
        <div className="w-full space-y-3">
          <KeyboardVisualizer pressedKeys={pressedKeys} targetChar={nextTargetChar} />
          <FingerLegend />
        </div>

        {/* Session controls */}
        <div className="flex gap-3 flex-wrap justify-center">
          <button
            onClick={() => {
              resetSession();
              resetTimer();
              const words = shuffleWords(getWordBank(level));
              startSession(words);
            }}
            className="px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-colors"
          >
            ↺ Restart
          </button>
          <button
            onClick={() => router.push('/')}
            className="px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 text-sm transition-colors"
          >
            ⚙ Settings
          </button>
          <TypingGuidelineSidebar />
        </div>
      </main>
    </div>
  );
}
