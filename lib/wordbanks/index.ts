import { level1Words } from './level1';
import { level2Words } from './level2';
import { level3Words } from './level3';
import { level4Words } from './level4';
import { getLevel5Words } from './level5';
import type { WordItem } from '@/types';

export { level1Words, level2Words, level3Words, level4Words, getLevel5Words };

export function getWordBank(level: 1 | 2 | 3 | 4 | 5): WordItem[] {
  switch (level) {
    case 1: return [...level1Words];
    case 2: return [...level2Words];
    case 3: return [...level3Words];
    case 4: return [...level4Words];
    case 5: return getLevel5Words();
  }
}

/** Shuffle an array (returns a new array) */
export function shuffleWords(words: WordItem[]): WordItem[] {
  const a = [...words];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
