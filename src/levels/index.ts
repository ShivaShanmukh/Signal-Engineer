import type { LevelData } from './schema';

import level1 from './level-1.json';
import level2 from './level-2.json';
import level3 from './level-3.json';
import level4 from './level-4.json';
import level5 from './level-5.json';
import level6 from './level-6.json';
import level7 from './level-7.json';
import level8 from './level-8.json';
import level9 from './level-9.json';
import level10 from './level-10.json';
import level11 from './level-11.json';
import level12 from './level-12.json';
import level13 from './level-13.json';
import level14 from './level-14.json';
import level15 from './level-15.json';
import level16 from './level-16.json';
import level17 from './level-17.json';
import level18 from './level-18.json';
import level19 from './level-19.json';
import level20 from './level-20.json';

export const ALL_LEVELS: LevelData[] = [
  level1 as LevelData,
  level2 as LevelData,
  level3 as LevelData,
  level4 as LevelData,
  level5 as LevelData,
  level6 as LevelData,
  level7 as LevelData,
  level8 as LevelData,
  level9 as LevelData,
  level10 as LevelData,
  level11 as LevelData,
  level12 as LevelData,
  level13 as LevelData,
  level14 as LevelData,
  level15 as LevelData,
  level16 as LevelData,
  level17 as LevelData,
  level18 as LevelData,
  level19 as LevelData,
  level20 as LevelData,
];

export const TOTAL_LEVELS = ALL_LEVELS.length;

export function getLevelById(id: number): LevelData | undefined {
  return ALL_LEVELS.find(level => level.id === id);
}
