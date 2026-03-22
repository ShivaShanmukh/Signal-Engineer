/**
 * Timer configuration: returns the time limit in seconds for a given level.
 *
 * Levels 1–4:  5:00 (300s)
 * Levels 5–8:  4:30 (270s)
 * Levels 9–12: 4:00 (240s)
 * Levels 13–16: 3:30 (210s)
 * Levels 17–20: 3:00 (180s)
 */
export function getTimerForLevel(levelId: number): number {
  if (levelId <= 4) return 300;
  if (levelId <= 8) return 270;
  if (levelId <= 12) return 240;
  if (levelId <= 16) return 210;
  return 180;
}

/** Format seconds as M:SS for display. */
export function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}
