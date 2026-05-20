import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { OS, PracticeMode, TimerMode } from '@/types';

interface SettingsState {
  os: OS;
  darkMode: boolean;
  level: 1 | 2 | 3 | 4 | 5;
  mode: PracticeMode;
  timerMode: TimerMode;
  countdownSeconds: number;
  showRomanization: boolean;
  setOS: (os: OS) => void;
  setDarkMode: (v: boolean) => void;
  toggleDarkMode: () => void;
  setLevel: (level: 1 | 2 | 3 | 4 | 5) => void;
  setMode: (mode: PracticeMode) => void;
  setTimerMode: (mode: TimerMode) => void;
  setCountdownSeconds: (s: number) => void;
  setShowRomanization: (v: boolean) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      os: 'windows',
      darkMode: true,
      level: 1,
      mode: 'guided',
      timerMode: 'countup',
      countdownSeconds: 60,
      showRomanization: false,
      setOS: (os) => set({ os }),
      setDarkMode: (darkMode) => set({ darkMode }),
      toggleDarkMode: () => set((s) => ({ darkMode: !s.darkMode })),
      setLevel: (level) => set({ level }),
      setMode: (mode) => set({ mode }),
      setTimerMode: (timerMode) => set({ timerMode }),
      setCountdownSeconds: (countdownSeconds) => set({ countdownSeconds }),
      setShowRomanization: (showRomanization) => set({ showRomanization }),
    }),
    { name: 'khmer-settings' }
  )
);
