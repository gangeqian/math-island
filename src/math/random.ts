import type { RandomSource } from '../core/types';

export class SeededRandom implements RandomSource {
  private state: number;

  constructor(seed: number = Date.now()) {
    this.state = (seed >>> 0) || 1;
  }

  next(): number {
    this.state = (Math.imul(this.state, 1664525) + 1013904223) >>> 0;
    return this.state / 4294967296;
  }
}

export const defaultRandom: RandomSource = {
  next: () => Math.random(),
};

export function randomInt(rng: RandomSource, min: number, max: number): number {
  if (max < min) return min;
  return min + Math.floor(rng.next() * (max - min + 1));
}

export function pickOne<T>(rng: RandomSource, items: readonly T[]): T {
  return items[randomInt(rng, 0, items.length - 1)];
}

export function shuffle<T>(rng: RandomSource, items: readonly T[]): T[] {
  const result = items.slice();
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = randomInt(rng, 0, i);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
