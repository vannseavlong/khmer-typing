'use client';
import { useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { splitKhmerUnits, COENG } from '@/lib/utils/khmerUtils';

interface Props {
  onChar: (char: string) => void;
  onSkip: () => void;
  onBackspace: () => void;
  enabled: boolean;
  lastCorrect: boolean | null; // null = no input yet
}

/**
 * A hidden <input> that captures Khmer Unicode keystrokes.
 * We track the *difference* on each `input` event so we extract
 * exactly the character(s) the IME/keyboard produced.
 */
export function InputField({ onChar, onSkip, onBackspace, enabled, lastCorrect }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const prevValueRef = useRef('');
  // Buffer a coeng marker (U+17D2) until the following consonant arrives so
  // the two characters are dispatched together as a single "coeng cluster" unit.
  const pendingCoengRef = useRef('');

  // Keep focus on the hidden input whenever the session is active, and
  // recover focus when it drifts away.
  useEffect(() => {
    if (!enabled) return;
    inputRef.current?.focus();

    const el = inputRef.current;

    const isInteractive = (node: Element | null) =>
      !!node?.closest('button, a[href], select, textarea, [role="button"], input:not([aria-hidden])');

    // Instant recovery when focus moves to a non-interactive element
    const onBlur = (e: FocusEvent) => {
      if (isInteractive(e.relatedTarget as Element | null)) return;
      requestAnimationFrame(() => {
        if (enabled) inputRef.current?.focus();
      });
    };

    // Recovery when a focused element is removed from the DOM (e.g. modal/drawer
    // closing), which causes the browser to silently drop focus to document.body.
    const onFocusIn = (e: FocusEvent) => {
      if (e.target === document.body) inputRef.current?.focus();
    };

    el?.addEventListener('blur', onBlur);
    document.addEventListener('focusin', onFocusIn);
    return () => {
      el?.removeEventListener('blur', onBlur);
      document.removeEventListener('focusin', onFocusIn);
    };
  }, [enabled]);

  const handleInput = useCallback(() => {
    const el = inputRef.current;
    if (!el) return;
    const newValue = el.value;
    const prev = prevValueRef.current;

    // Extract the newly appended text
    let added = '';
    if (newValue.length > prev.length) {
      added = newValue.slice(prev.length);
    } else if (newValue.length < prev.length) {
      // Backspace — ignore for typing logic (handled separately if needed)
      prevValueRef.current = newValue;
      return;
    }

    prevValueRef.current = newValue;

    // Split added text into Khmer units and dispatch each
    if (added) {
      // Prepend any buffered coeng so it pairs with the incoming consonant
      const toProcess = pendingCoengRef.current + added;
      pendingCoengRef.current = '';

      const units = splitKhmerUnits(toProcess);
      for (const unit of units) {
        if (unit === COENG) {
          // Standalone coeng (next consonant not yet received) — buffer it
          pendingCoengRef.current = COENG;
          continue;
        }
        if (unit.trim() !== '' || unit === ' ') {
          onChar(unit);
        }
      }
    }

    // Clear input buffer to prevent accumulation
    el.value = '';
    prevValueRef.current = '';
  }, [onChar]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        onSkip();
      }
      if (e.key === 'Backspace') {
        e.preventDefault();
        pendingCoengRef.current = '';
        onBackspace();
      }
    },
    [onSkip, onBackspace]
  );

  return (
    <div className="relative flex flex-col items-center gap-3">
      {/* Visible typing indicator */}
      <motion.div
        className={`
          w-full max-w-md h-12 rounded-xl border-2 flex items-center justify-center
          text-sm font-mono transition-colors duration-150 cursor-text
          ${
            lastCorrect === null
              ? 'border-slate-600 bg-slate-800/50 text-slate-400'
              : lastCorrect
              ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400'
              : 'border-rose-500 bg-rose-500/10 text-rose-400'
          }
        `}
        animate={lastCorrect === false ? { x: [0, -6, 6, -4, 4, 0] } : {}}
        transition={{ duration: 0.3 }}
        onClick={() => inputRef.current?.focus()}
      >
        {lastCorrect === null && '▸ Start typing in Khmer...'}
        {lastCorrect === true && '✓ Correct!'}
        {lastCorrect === false && '✗ Incorrect — try again'}
      </motion.div>

      <p className="text-slate-600 text-xs">Press Tab to skip word</p>

      {/* Hidden input — actual keystroke capture */}
      <input
        ref={inputRef}
        type="text"
        onInput={handleInput}
        onKeyDown={handleKeyDown}
        disabled={!enabled}
        tabIndex={-1}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        className="sr-only"
        aria-hidden="true"
      />
    </div>
  );
}
