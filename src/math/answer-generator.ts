import type { RandomSource } from '../core/types';
import { shuffle } from './random';

export function maxValueForDifficulty(level: number): number {
  if (level === 1) return 5;
  if (level === 2 || level === 7) return 10;
  return 20;
}

export function generateOptions(
  answer: number,
  rng: RandomSource,
  maxValue: number = 20,
): number[] {
  const upper = Math.max(maxValue, answer);
  const nearby: number[] = [];
  const offsets = [1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, -6];

  for (const offset of offsets) {
    const value = answer + offset;
    if (value >= 1 && value <= upper && !nearby.includes(value)) {
      nearby.push(value);
    }
  }

  const distractors = shuffle(rng, nearby).slice(0, 3);
  // 干扰项从 1 开始，选项里不出现 0
  for (let value = 1; value <= upper && distractors.length < 3; value += 1) {
    if (value !== answer && !distractors.includes(value)) {
      distractors.push(value);
    }
  }

  return shuffle(rng, [answer, ...distractors.slice(0, 3)]);
}
