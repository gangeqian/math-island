import type { LearningRecord, RandomSource } from '../../core/types';
import { defaultRandom } from '../../math/random';
import { TREASURES, regionConfig } from './beachConfig';
import { collectTreasure } from './collectionEngine';
import {
  BEACH_REGION_COUNT,
  ensureBeachProgress,
  grantRegionReward,
  regionComplete,
} from './progress';
import { rollTreasure } from './treasureGenerator';
import type { DigCommitResult, PendingDig, Rarity, TreasureRoll } from './types';

export function pitRegion(pitId: string): number {
  const letter = pitId.charAt(0).toUpperCase();
  return Math.max(1, Math.min(BEACH_REGION_COUNT, letter.charCodeAt(0) - 64));
}

export function canDig(record: LearningRecord, pitId: string): boolean {
  const progress = ensureBeachProgress(record);
  const state = progress.pits[pitId];
  // 必须至少完成一关 5 题才能挖宝；挖过的坑可以反复挖，只限制挖掘中的坑
  return progress.completedLevels.length > 0
    && progress.digTokens > 0
    && (state === 'available' || state === 'dug' || state === 'reward-revealed')
    && !progress.pendingDig;
}

/**
 * 预扣一张挖宝券并写入 pendingDig。宝物在此时确定并立即落盘，
 * 之后动画无论刷新还是中断，都不会改变奖励或重复发放。
 */
export function reserveDig(
  record: LearningRecord,
  pitId: string,
  rng: RandomSource = defaultRandom,
): PendingDig | null {
  if (!canDig(record, pitId)) return null;
  const progress = ensureBeachProgress(record);
  const region = pitRegion(pitId);
  const roll = rollTreasure(region, rng, progress.noRareStreak, progress);
  const pending: PendingDig = {
    tokenId: `beach:${Date.now().toString(36)}-${Math.floor(rng.next() * 1e6).toString(36)}`,
    pitId,
    treasureId: roll.def.id,
    rarity: roll.rarity,
    coins: roll.coins,
    pityTriggered: roll.pityTriggered,
    createdAt: Date.now(),
    committed: false,
  };
  progress.noRareStreak = roll.rarity === 'common' && !roll.pityTriggered ? progress.noRareStreak + 1 : 0;
  progress.digTokens -= 1;
  progress.pits[pitId] = 'digging';
  progress.pendingDig = pending;
  return pending;
}

/** 挖掘动画结束后提交；幂等：committed 或没有 pending 时不重复发放 */
export function commitDig(record: LearningRecord, rng: RandomSource = defaultRandom): DigCommitResult | null {
  const progress = ensureBeachProgress(record);
  const pending = progress.pendingDig;
  if (!pending || pending.committed) return null;
  pending.committed = true;

  const def = TREASURES[pending.treasureId] ?? TREASURES.shell;
  const roll: TreasureRoll = {
    def,
    rarity: pending.rarity as Rarity,
    coins: pending.coins,
    pityTriggered: pending.pityTriggered,
  };
  record.totalCoins += pending.coins;
  const collection = collectTreasure(record, roll, rng);
  progress.pits[pending.pitId] = 'reward-revealed';

  const region = pitRegion(pending.pitId);
  let regionReward: string | undefined;
  if (regionComplete(progress, region)) {
    const config = regionConfig(region);
    if (grantRegionReward(record, region, config.rewardId, config.rewardLabel)) regionReward = config.rewardId;
  }

  progress.pendingDig = null;
  return {
    committed: true,
    pitId: pending.pitId,
    treasureId: roll.def.id,
    rarity: roll.rarity,
    coins: pending.coins + collection.convertedCoins + collection.bonusCoins,
    firstDiscovery: collection.firstDiscovery,
    convertedCoins: collection.convertedCoins,
    regionReward,
  };
}

/** 刷新恢复：只要 pendingDig 存在就能重建奖励展示，不会再次随机 */
export function pendingTreasureRoll(record: LearningRecord): TreasureRoll | null {
  const pending = ensureBeachProgress(record).pendingDig;
  if (!pending) return null;
  const def = TREASURES[pending.treasureId] ?? TREASURES.shell;
  return {
    def,
    rarity: pending.rarity,
    coins: pending.coins,
    pityTriggered: pending.pityTriggered,
  };
}
