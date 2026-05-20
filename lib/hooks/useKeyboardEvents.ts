'use client';
import { useEffect, useRef, useState } from 'react';

interface UseKeyboardEventsOptions {
  onKeyDown?: (e: KeyboardEvent) => void;
  onKeyUp?: (e: KeyboardEvent) => void;
  enabled?: boolean;
}

/**
 * Attach global keydown/keyup listeners and track which keys are
 * currently pressed (by event.code).
 */
export function useKeyboardEvents({
  onKeyDown,
  onKeyUp,
  enabled = true,
}: UseKeyboardEventsOptions = {}) {
  const [pressedKeys, setPressedKeys] = useState<Set<string>>(new Set());
  const onKeyDownRef = useRef(onKeyDown);
  const onKeyUpRef = useRef(onKeyUp);

  useEffect(() => {
    onKeyDownRef.current = onKeyDown;
    onKeyUpRef.current = onKeyUp;
  });

  useEffect(() => {
    if (!enabled) return;

    const handleDown = (e: KeyboardEvent) => {
      setPressedKeys((prev) => new Set([...prev, e.code]));
      onKeyDownRef.current?.(e);
    };
    const handleUp = (e: KeyboardEvent) => {
      setPressedKeys((prev) => {
        const next = new Set(prev);
        next.delete(e.code);
        return next;
      });
      onKeyUpRef.current?.(e);
    };

    window.addEventListener('keydown', handleDown);
    window.addEventListener('keyup', handleUp);
    return () => {
      window.removeEventListener('keydown', handleDown);
      window.removeEventListener('keyup', handleUp);
    };
  }, [enabled]);

  return { pressedKeys };
}
