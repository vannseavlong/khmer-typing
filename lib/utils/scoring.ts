/**
 * Scoring utilities: WPM, accuracy, missed character ranking.
 * WPM definition: 1 "word" = 5 characters (standard gross WPM).
 */

/**
 * Calculate gross WPM.
 * @param correctChars - number of correctly typed characters
 * @param elapsedSeconds - elapsed time in seconds (must be > 0)
 */
export function calculateWPM(correctChars: number, elapsedSeconds: number): number {
  if (elapsedSeconds <= 0) return 0;
  const minutes = elapsedSeconds / 60;
  return Math.round(correctChars / 5 / minutes);
}

/**
 * Calculate accuracy percentage.
 * @param correctChars
 * @param totalChars
 */
export function calculateAccuracy(correctChars: number, totalChars: number): number {
  if (totalChars === 0) return 100;
  return Math.round((correctChars / totalChars) * 100);
}

/**
 * Return top N missed characters sorted by miss count descending.
 */
export function topMissedChars(
  missedChars: Record<string, number>,
  n = 10
): Array<{ char: string; count: number }> {
  return Object.entries(missedChars)
    .map(([char, count]) => ({ char, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, n);
}

/**
 * Determine if a new result is a personal best for a given level.
 */
export function isPersonalBest(
  newWPM: number,
  newAccuracy: number,
  existing?: { wpm: number; accuracy: number }
): boolean {
  if (!existing) return true;
  // New PB if WPM is higher, or WPM is equal and accuracy is higher
  if (newWPM > existing.wpm) return true;
  if (newWPM === existing.wpm && newAccuracy > existing.accuracy) return true;
  return false;
}

/** Format seconds as MM:SS */
export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
