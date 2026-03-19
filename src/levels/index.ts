import type { LevelData } from './schema';

import level1 from './level-1.json';
import level2 from './level-2.json';
import level3 from './level-3.json';
import level4 from './level-4.json';
import level5 from './level-5.json';

export const ALL_LEVELS: LevelData[] = [
  level1 as LevelData,
  level2 as LevelData,
  level3 as LevelData,
  level4 as LevelData,
  level5 as LevelData,
];

export const TOTAL_LEVELS = ALL_LEVELS.length;

export function getLevelById(id: number): LevelData | undefined {
  return ALL_LEVELS.find(level => level.id === id);
}
