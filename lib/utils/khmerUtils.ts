/**
 * Khmer Unicode utilities.
 * Khmer block: U+1780–U+17FF
 */

// Unicode code points
export const COENG = '\u17D2'; // ្ — subscript marker
export const ZWSP = '\u200B';  // zero-width space (sometimes used in Khmer text)

/** True if the code point is a Khmer base consonant (U+1780–U+17A2) */
export function isKhmerConsonant(char: string): boolean {
  const cp = char.codePointAt(0) ?? 0;
  return cp >= 0x1780 && cp <= 0x17a2;
}

/** True if char is the coeng (subscript) marker ្ */
export function isCoeng(char: string): boolean {
  return char === COENG;
}

/** True if char is a dependent vowel, diacritic, or special sign */
export function isKhmerDependent(char: string): boolean {
  const cp = char.codePointAt(0) ?? 0;
  // Dependent vowels: U+17B6–U+17C5, diacritics/signs: U+17C6–U+17D1, U+17DD
  return (cp >= 0x17b6 && cp <= 0x17d1) || cp === 0x17dd;
}

/** True if char is in the Khmer Unicode block */
export function isKhmerChar(char: string): boolean {
  const cp = char.codePointAt(0) ?? 0;
  return cp >= 0x1780 && cp <= 0x17ff;
}

/**
 * Split a Khmer string into typeable "units".
 * A unit is one of:
 *   • a coeng cluster: COENG + consonant (typed as two keystrokes but compared as one unit)
 *   • a single Khmer character (base consonant, vowel, diacritic, numeral, punctuation)
 *   • any non-Khmer character (space, Latin, etc.)
 *
 * This preserves coeng+consonant pairs as atomic units so the typing engine
 * can correctly gate advancement.
 */
export function splitKhmerUnits(text: string): string[] {
  const units: string[] = [];
  let i = 0;
  while (i < text.length) {
    const char = text[i];
    // Check for coeng: if current char is coeng AND next char is a consonant,
    // treat them as ONE unit
    if (isCoeng(char) && i + 1 < text.length && isKhmerConsonant(text[i + 1])) {
      units.push(char + text[i + 1]);
      i += 2;
    } else {
      units.push(char);
      i += 1;
    }
  }
  return units;
}

/**
 * Return an array of grapheme "syllable clusters" for display purposes.
 * A cluster is a base consonant + all following dependent marks (vowels,
 * diacritics, coeng+consonant sequences).
 */
export function splitKhmerClusters(text: string): string[] {
  const clusters: string[] = [];
  let current = '';
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (isKhmerConsonant(char) && current !== '') {
      clusters.push(current);
      current = char;
    } else if (!isKhmerChar(char) && char !== ' ') {
      if (current) clusters.push(current);
      current = char;
    } else {
      current += char;
    }
  }
  if (current) clusters.push(current);
  return clusters;
}

/**
 * Split a Khmer string into visual syllable clusters suitable for display.
 * Unlike splitKhmerClusters, this correctly keeps coeng+subscript consonants
 * attached to their base consonant so the font can compose them into one glyph.
 *
 * A syllable boundary occurs when a consonant is encountered that is NOT
 * the subscript of a coeng cluster (i.e. the previous char was not coeng ្).
 */
export function splitKhmerSyllables(text: string): string[] {
  const syllables: string[] = [];
  let current = '';

  for (let i = 0; i < text.length; i++) {
    const char = text[i];

    if (isKhmerConsonant(char)) {
      // If the current cluster ends with the coeng marker, this consonant is the
      // subscript — stay in the same cluster so the font can compose them.
      if (current !== '' && !current.endsWith(COENG)) {
        syllables.push(current);
        current = char;
      } else {
        current += char;
      }
    } else if (!isKhmerChar(char) && char !== ' ') {
      // Non-Khmer, non-space (Latin, digits, punctuation) → its own syllable
      if (current) syllables.push(current);
      current = char;
    } else {
      // Dependent vowels, diacritics, coeng marker, numerals, space — stay in cluster
      current += char;
    }
  }

  if (current) syllables.push(current);
  return syllables;
}

/** Get the Khmer character type label */
export type KhmerCharType =
  | 'consonant'
  | 'coeng'
  | 'coeng-cluster'
  | 'vowel'
  | 'diacritic'
  | 'numeral'
  | 'other';

export function getKhmerCharType(unit: string): KhmerCharType {
  if (unit.length === 0) return 'other';
  if (unit.startsWith(COENG) && unit.length === 2) return 'coeng-cluster';
  const cp = unit.codePointAt(0) ?? 0;
  if (cp === 0x17d2) return 'coeng';
  if (cp >= 0x1780 && cp <= 0x17a2) return 'consonant';
  if (cp >= 0x17b6 && cp <= 0x17d1) return 'vowel';
  if (cp >= 0x17e0 && cp <= 0x17e9) return 'numeral';
  return 'other';
}

/** Count how many typeable units a Khmer string has */
export function countUnits(text: string): number {
  return splitKhmerUnits(text).length;
}
