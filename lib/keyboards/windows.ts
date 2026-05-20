import type { KeyData } from '@/types';

/**
 * Windows Khmer Unicode keyboard layout.
 * Layout follows the standard NiDA / Khmer Unicode keyboard for Windows.
 * Row 0 = number row, Row 1 = QWERTY, Row 2 = ASDF, Row 3 = ZXCV
 */
export const windowsKeyMap: KeyData[] = [
  // ── Row 0: Number row ───────────────────────────────────────────────────────
  { code: 'Backquote',  latin: '`',  khmer: '​',    khmerShift: '',    finger: 'left-pinky',  row: 0, col: 0 },
  { code: 'Digit1',     latin: '1',  khmer: '១',    khmerShift: '!',   finger: 'left-pinky',  row: 0, col: 1 },
  { code: 'Digit2',     latin: '2',  khmer: '២',    khmerShift: 'ៗ',   finger: 'left-ring',   row: 0, col: 2 },
  { code: 'Digit3',     latin: '3',  khmer: '៣',    khmerShift: '"',   finger: 'left-middle', row: 0, col: 3 },
  { code: 'Digit4',     latin: '4',  khmer: '៤',    khmerShift: '៍',   finger: 'left-index',  row: 0, col: 4 },
  { code: 'Digit5',     latin: '5',  khmer: '៥',    khmerShift: '%',   finger: 'left-index',  row: 0, col: 5 },
  { code: 'Digit6',     latin: '6',  khmer: '៦',    khmerShift: '​',    finger: 'right-index', row: 0, col: 6 },
  { code: 'Digit7',     latin: '7',  khmer: '៧',    khmerShift: 'វ',   finger: 'right-index', row: 0, col: 7 },
  { code: 'Digit8',     latin: '8',  khmer: '៨',    khmerShift: 'ៈ',   finger: 'right-middle',row: 0, col: 8 },
  { code: 'Digit9',     latin: '9',  khmer: '៩',    khmerShift: '(',   finger: 'right-ring',  row: 0, col: 9 },
  { code: 'Digit0',     latin: '0',  khmer: '០',    khmerShift: ')',   finger: 'right-pinky', row: 0, col: 10 },
  { code: 'Minus',      latin: '-',  khmer: 'ឥ',    khmerShift: 'ឦ',   finger: 'right-pinky', row: 0, col: 11 },
  { code: 'Equal',      latin: '=',  khmer: 'ឧ',    khmerShift: 'ឩ',   finger: 'right-pinky', row: 0, col: 12 },

  // ── Row 1: QWERTY row ────────────────────────────────────────────────────────
  { code: 'KeyQ',       latin: 'q',  khmer: 'ឆ',    khmerShift: 'ឈ',   finger: 'left-pinky',  row: 1, col: 0 },
  { code: 'KeyW',       latin: 'w',  khmer: 'វ',    khmerShift: 'ន',   finger: 'left-ring',   row: 1, col: 1 },
  { code: 'KeyE',       latin: 'e',  khmer: 'េ',    khmerShift: 'ែ',   finger: 'left-middle', row: 1, col: 2 },
  { code: 'KeyR',       latin: 'r',  khmer: 'រ',    khmerShift: 'ឬ',   finger: 'left-index',  row: 1, col: 3 },
  { code: 'KeyT',       latin: 't',  khmer: 'ត',    khmerShift: 'ថ',   finger: 'left-index',  row: 1, col: 4 },
  { code: 'KeyY',       latin: 'y',  khmer: 'យ',    khmerShift: 'ួ',   finger: 'right-index', row: 1, col: 5 },
  { code: 'KeyU',       latin: 'u',  khmer: 'ូ',    khmerShift: 'ួ',   finger: 'right-index', row: 1, col: 6 },
  { code: 'KeyI',       latin: 'i',  khmer: 'ិ',    khmerShift: 'ី',   finger: 'right-middle',row: 1, col: 7 },
  { code: 'KeyO',       latin: 'o',  khmer: 'ោ',    khmerShift: 'ៅ',   finger: 'right-ring',  row: 1, col: 8 },
  { code: 'KeyP',       latin: 'p',  khmer: 'ផ',    khmerShift: 'ព',   finger: 'right-pinky', row: 1, col: 9 },
  { code: 'BracketLeft',latin: '[',  khmer: 'ឪ',    khmerShift: 'ឫ',   finger: 'right-pinky', row: 1, col: 10 },
  { code: 'BracketRight',latin:']',  khmer: '​',    khmerShift: '​',    finger: 'right-pinky', row: 1, col: 11 },
  { code: 'Backslash',  latin: '\\', khmer: '​',    khmerShift: '​',    finger: 'right-pinky', row: 1, col: 12 },

  // ── Row 2: ASDF row ──────────────────────────────────────────────────────────
  { code: 'KeyA',       latin: 'a',  khmer: 'ា',    khmerShift: 'ាំ',  finger: 'left-pinky',  row: 2, col: 0 },
  { code: 'KeyS',       latin: 's',  khmer: 'ស',    khmerShift: 'ශ',   finger: 'left-ring',   row: 2, col: 1 },
  { code: 'KeyD',       latin: 'd',  khmer: 'ដ',    khmerShift: 'ឍ',   finger: 'left-middle', row: 2, col: 2 },
  { code: 'KeyF',       latin: 'f',  khmer: 'េ',    khmerShift: 'ế',   finger: 'left-index',  row: 2, col: 3 },
  { code: 'KeyG',       latin: 'g',  khmer: 'ង',    khmerShift: 'ញ',   finger: 'left-index',  row: 2, col: 4 },
  { code: 'KeyH',       latin: 'h',  khmer: 'ហ',    khmerShift: 'ះ',   finger: 'right-index', row: 2, col: 5 },
  { code: 'KeyJ',       latin: 'j',  khmer: '្',    khmerShift: '​',    finger: 'right-index', row: 2, col: 6 },
  { code: 'KeyK',       latin: 'k',  khmer: 'ក',    khmerShift: 'ខ',   finger: 'right-middle',row: 2, col: 7 },
  { code: 'KeyL',       latin: 'l',  khmer: 'ល',    khmerShift: 'ឡ',   finger: 'right-ring',  row: 2, col: 8 },
  { code: 'Semicolon',  latin: ';',  khmer: '់',    khmerShift: ':',   finger: 'right-pinky', row: 2, col: 9 },
  { code: 'Quote',      latin: "'",  khmer: '​',    khmerShift: '​',    finger: 'right-pinky', row: 2, col: 10 },

  // ── Row 3: ZXCV row ──────────────────────────────────────────────────────────
  { code: 'KeyZ',       latin: 'z',  khmer: 'ឋ',    khmerShift: 'ឌ',   finger: 'left-pinky',  row: 3, col: 0 },
  { code: 'KeyX',       latin: 'x',  khmer: 'ខ',    khmerShift: '​',    finger: 'left-ring',   row: 3, col: 1 },
  { code: 'KeyC',       latin: 'c',  khmer: 'ច',    khmerShift: 'ឆ',   finger: 'left-middle', row: 3, col: 2 },
  { code: 'KeyV',       latin: 'v',  khmer: 'ី',    khmerShift: '​',    finger: 'left-index',  row: 3, col: 3 },
  { code: 'KeyB',       latin: 'b',  khmer: 'ប',    khmerShift: 'ភ',   finger: 'left-index',  row: 3, col: 4 },
  { code: 'KeyN',       latin: 'n',  khmer: 'ន',    khmerShift: 'ណ',   finger: 'right-index', row: 3, col: 5 },
  { code: 'KeyM',       latin: 'm',  khmer: 'ម',    khmerShift: 'ំ',   finger: 'right-index', row: 3, col: 6 },
  { code: 'Comma',      latin: ',',  khmer: 'ង',    khmerShift: '​',    finger: 'right-middle',row: 3, col: 7 },
  { code: 'Period',     latin: '.',  khmer: '។',    khmerShift: '​',    finger: 'right-ring',  row: 3, col: 8 },
  { code: 'Slash',      latin: '/',  khmer: '​',    khmerShift: '​',    finger: 'right-pinky', row: 3, col: 9 },

  // ── Row 4: Space ─────────────────────────────────────────────────────────────
  { code: 'Space',      latin: ' ',  khmer: ' ',    finger: 'right-thumb', row: 4, col: 5, width: 5 },
];

export const windowsKeyMapByCode: Record<string, KeyData> = Object.fromEntries(
  windowsKeyMap.map((k) => [k.code, k])
);

/** Lookup Khmer character → KeyData (unshifted only, first match) */
export const windowsKhmerToKey: Record<string, KeyData> = {};
for (const k of windowsKeyMap) {
  if (k.khmer && !windowsKhmerToKey[k.khmer]) windowsKhmerToKey[k.khmer] = k;
  if (k.khmerShift && !windowsKhmerToKey[k.khmerShift]) windowsKhmerToKey[k.khmerShift] = k;
}
