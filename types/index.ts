// ─── Word Bank ────────────────────────────────────────────────────────────────
export type KhmerKeystrokeType =
  | 'consonant'
  | 'vowel'
  | 'coeng_marker'
  | 'coeng_consonant'
  | 'diacritic'
  | 'number';

export interface KhmerKeystroke {
  char: string;
  unicode: string;
  type: KhmerKeystrokeType;
  keyLabel: string;
  fingerZone: FingerName;
  description: string;
}

export interface WordItem {
  khmer: string;
  romanization: string;
  level: 1 | 2 | 3 | 4 | 5;
  hint?: string;
  breakdown?: KhmerKeystroke[];
}

// ─── Keyboard Maps ────────────────────────────────────────────────────────────
export type FingerName =
  | 'left-pinky'
  | 'left-ring'
  | 'left-middle'
  | 'left-index'
  | 'left-thumb'
  | 'right-thumb'
  | 'right-index'
  | 'right-middle'
  | 'right-ring'
  | 'right-pinky';

export interface KeyData {
  /** Physical key code, e.g. "KeyA" */
  code: string;
  /** Latin label shown small on key */
  latin: string;
  /** Khmer character produced */
  khmer: string;
  /** With Shift key */
  khmerShift?: string;
  /** Finger responsible for this key */
  finger: FingerName;
  /** Row: 0 = number row, 1 = QWERTY, 2 = ASDF, 3 = ZXCV, 4 = space */
  row: number;
  /** Column position (0-based from left) */
  col: number;
  /** Key width multiplier (default 1) */
  width?: number;
}

export type KeyMap = Record<string, KeyData>; // keyed by KeyData.code

// ─── Typing Session ───────────────────────────────────────────────────────────
export type CharState = 'pending' | 'correct' | 'incorrect' | 'current';

export interface CharResult {
  target: string;
  typed: string | null;
  state: CharState;
}

export type PracticeMode = 'guided' | 'speedrun' | 'custom';
export type TimerMode = 'countup' | 'countdown';
export type OS = 'windows' | 'mac';

export interface SessionSettings {
  mode: PracticeMode;
  level: 1 | 2 | 3 | 4 | 5;
  timerMode: TimerMode;
  countdownSeconds: number;
  os: OS;
  showRomanization: boolean;
  darkMode: boolean;
}

export interface SessionStats {
  wpm: number;
  accuracy: number;
  streak: number;
  errorCount: number;
  elapsedSeconds: number;
  totalCharsTyped: number;
  correctCharsTyped: number;
  missedChars: Record<string, number>; // khmer char → miss count
}

export interface SessionResult extends SessionStats {
  level: 1 | 2 | 3 | 4 | 5;
  mode: PracticeMode;
  wordsCompleted: number;
  completedAt: string; // ISO string
}

// ─── Personal Bests ───────────────────────────────────────────────────────────
export interface LevelBest {
  wpm: number;
  accuracy: number;
  completedAt: string;
}

export type PersonalBests = Partial<Record<1 | 2 | 3 | 4 | 5, LevelBest>>;
