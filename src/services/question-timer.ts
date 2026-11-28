import type { DifficultyLevel } from '../core/types';

/** 每题作答限时，简单题 6 秒、难题 12 秒，中间按难度取整递增 */
export const QUESTION_TIME_LIMITS: Record<DifficultyLevel, number> = {
  1: 6,
  2: 6,
  3: 8,
  4: 8,
  5: 10,
  6: 10,
  7: 12,
  8: 12,
};

export function questionTimeLimit(level: DifficultyLevel): number {
  return QUESTION_TIME_LIMITS[level] ?? 5;
}

/** 答对一题的金币，超时或答错就少拿这一份 */
export const COINS_PER_QUESTION = 3;
