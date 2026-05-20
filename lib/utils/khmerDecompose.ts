import type { KeyData, KhmerKeystroke, KhmerKeystrokeType, FingerName } from '@/types';
import { isKhmerConsonant } from './khmerUtils';

function toUnicode(char: string): string {
  return 'U+' + (char.codePointAt(0) ?? 0).toString(16).toUpperCase().padStart(4, '0');
}

function getCharType(char: string, prevWasCoeng: boolean): KhmerKeystrokeType {
  const cp = char.codePointAt(0) ?? 0;
  if (cp === 0x17d2) return 'coeng_marker';
  if (prevWasCoeng && isKhmerConsonant(char)) return 'coeng_consonant';
  if (cp >= 0x1780 && cp <= 0x17a2) return 'consonant';
  if (cp >= 0x17b6 && cp <= 0x17c5) return 'vowel';
  if (cp >= 0x17c6 && cp <= 0x17d1) return 'diacritic';
  if (cp >= 0x17e0 && cp <= 0x17e9) return 'number';
  // Space, punctuation, Latin, etc.
  return 'consonant';
}

function getDescription(char: string, type: KhmerKeystrokeType): string {
  if (char === ' ') return 'Space';
  switch (type) {
    case 'consonant':       return `ព្យញ្ជនៈ ${char}`;
    case 'vowel':           return `ស្រៈ ${char}`;
    case 'coeng_marker':    return 'coeng ្';
    case 'coeng_consonant': return `ព្យញ្ជនៈ coeng ${char}`;
    case 'diacritic':       return `វណ្ណយុត្តិ ${char}`;
    case 'number':          return `លេខ ${char}`;
  }
}

/**
 * Decomposes a Khmer word/sentence into an ordered array of individual keystroke descriptors.
 * Coeng clusters (e.g. "្ក") are split into two separate entries: the marker + the consonant.
 * The khmerToKey map must match the current OS layout.
 */
export function khmerDecompose(
  word: string,
  khmerToKey: Record<string, KeyData>
): KhmerKeystroke[] {
  const keystrokes: KhmerKeystroke[] = [];
  let prevWasCoeng = false;

  for (let i = 0; i < word.length; i++) {
    const char = word[i];
    const type = getCharType(char, prevWasCoeng);
    const keyData = khmerToKey[char];

    let keyLabel = char === ' ' ? 'SPACE' : '?';
    let fingerZone: FingerName = 'right-thumb';

    if (keyData) {
      fingerZone = keyData.finger;
      const needsShift = keyData.khmerShift === char && keyData.khmer !== char;
      keyLabel = needsShift
        ? `⇧${keyData.latin.toUpperCase()}`
        : keyData.latin.toUpperCase();
    }

    keystrokes.push({
      char,
      unicode: toUnicode(char),
      type,
      keyLabel,
      fingerZone,
      description: getDescription(char, type),
    });

    prevWasCoeng = type === 'coeng_marker';
  }

  return keystrokes;
}

/**
 * Maps a charResults cursor position (from splitKhmerUnits) to the corresponding
 * range in the khmerDecompose keystroke array.
 *
 * splitKhmerUnits groups "\_X" as ONE unit (length 2 string), while khmerDecompose
 * emits TWO consecutive entries. So "completed chars count" = sum of target.length
 * for all completed units.
 */
export function resolveBreakdownRange(
  charTargets: string[],
  currentCharIndex: number
): { completedCount: number; activeCount: number } {
  let completedCount = 0;
  for (let i = 0; i < currentCharIndex; i++) {
    completedCount += charTargets[i]?.length ?? 1;
  }
  const activeCount = charTargets[currentCharIndex]?.length ?? 1;
  return { completedCount, activeCount };
}
