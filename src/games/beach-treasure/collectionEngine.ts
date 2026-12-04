import type { LearningRecord, RandomSource } from '../../core/types';
import { DUPLICATE_COIN_RATIO, TREASURES } from './beachConfig';
import { ensureBeachProgress } from './progress';
import type { TreasureRoll } from './types';

export interface CollectionResult {
  firstDiscovery: boolean;
  convertedCoins: number;
  bonusCoins: number;
}

/** 首次发现给图鉴奖励；重复宝物按稀有度折算金币，不让奖励落空 */
export function collectTreasure(record: LearningRecord, roll: TreasureRoll, _rng: RandomSource): CollectionResult {
  const progress = ensureBeachProgress(record);
  const id = roll.def.id;
  const existing = progress.treasureCollection[id];
  if (existing) {
    existing.count += 1;
    const converted = Math.max(1, Math.round(roll.coins * DUPLICATE_COIN_RATIO[roll.rarity]));
    record.totalCoins += converted;
    return { firstDiscovery: false, convertedCoins: converted, bonusCoins: 0 };
  }
  progress.treasureCollection[id] = { count: 1, firstFoundAt: Date.now() };
  const bonus = TREASURES[id]?.firstBonus ?? 2;
  record.totalCoins += bonus;
  return { firstDiscovery: true, convertedCoins: 0, bonusCoins: bonus };
}

export function discoveredCount(record: LearningRecord): number {
  return Object.keys(ensureBeachProgress(record).treasureCollection).length;
}

export const TOTAL_TREASURE_KINDS = Object.keys(TREASURES).length;
