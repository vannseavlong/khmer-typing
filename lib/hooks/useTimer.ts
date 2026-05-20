'use client';
import { useState, useEffect, useRef, useCallback } from 'react';

interface UseTimerOptions {
  mode: 'countup' | 'countdown';
  initialSeconds?: number;
  onExpire?: () => void;
}

export function useTimer({ mode, initialSeconds = 60, onExpire }: UseTimerOptions) {
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clear = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const start = useCallback(() => {
    setRunning(true);
  }, []);

  const pause = useCallback(() => {
    setRunning(false);
  }, []);

  const reset = useCallback(() => {
    clear();
    setRunning(false);
    setElapsed(0);
  }, []);

  useEffect(() => {
    if (!running) {
      clear();
      return;
    }
    intervalRef.current = setInterval(() => {
      setElapsed((prev) => {
        const next = prev + 1;
        if (mode === 'countdown' && next >= initialSeconds) {
          clearInterval(intervalRef.current!);
          setRunning(false);
          onExpire?.();
          return initialSeconds;
        }
        return next;
      });
    }, 1000);
    return clear;
  }, [running, mode, initialSeconds, onExpire]);

  const display = mode === 'countdown' ? Math.max(0, initialSeconds - elapsed) : elapsed;

  return { elapsed, display, running, start, pause, reset };
}
