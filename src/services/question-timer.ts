import type { DifficultyLevel } from '../core/types';
import { effortTierFor, type EffortTier } from '../math/difficulty';

/** 每题作答限时，按认知难度档位标定：口诀等简单题限时短，多步难题限时长 */
const TIME_BY_TIER: Record<EffortTier, number> = {
  1: 6,
  2: 6,
  3: 8,
  4: 9,
  5: 10,
  6: 12,
  7: 15,
  8: 18,
};

export const QUESTION_TIME_LIMITS: Record<DifficultyLevel, number> = Object.fromEntries(
  ([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20] as DifficultyLevel[])
    .map((level) => [level, TIME_BY_TIER[effortTierFor(level)]]),
) as Record<DifficultyLevel, number>;

export function questionTimeLimit(level: DifficultyLevel): number {
  return QUESTION_TIME_LIMITS[level] ?? 5;
}

/** 答对一题的金币，超时或答错就少拿这一份 */
export const COINS_PER_QUESTION = 3;
