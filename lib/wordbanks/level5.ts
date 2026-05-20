import type { WordItem } from '@/types';
import { level1Words } from './level1';
import { level2Words } from './level2';
import { level3Words } from './level3';
import { level4Words } from './level4';

/**
 * Level 5: Speed mix — randomly combines all previous levels.
 * The array is pre-shuffled at module load time for variety.
 */
const allWords: WordItem[] = [
  ...level1Words,
  ...level2Words,
  ...level3Words,
  ...level4Words,
].map((w) => ({ ...w, level: 5 as const }));

/** Fisher-Yates shuffle (deterministic seed not required — just mix on load) */
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const level5Words: WordItem[] = shuffle(allWords);

/** Return a fresh shuffled mix every call (for re-start) */
export function getLevel5Words(): WordItem[] {
  return shuffle(allWords);
}
