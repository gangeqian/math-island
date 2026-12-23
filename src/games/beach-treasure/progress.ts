import type { AccessorySlot, LearningRecord } from '../../core/types';
import { REGION_REWARD_COLORS, TREASURES } from './beachConfig';
import type { BeachProgress, PitState, Rarity } from './types';

export const BEACH_REGION_COUNT = 5;
export const LEVELS_PER_REGION = 10;
export const PITS_PER_REGION = 10;
export const REGION_PREFIXES = ['A', 'B', 'C', 'D', 'E'] as const;

export function pitId(region: number, index: number): string {
  return `${REGION_PREFIXES[region - 1] ?? 'A'}${index}`;
}

export function createEmptyBeachProgress(): BeachProgress {
  const pits: Record<string, PitState> = {};
  for (let region = 1; region <= BEACH_REGION_COUNT; region += 1) {
    for (let index = 1; index <= PITS_PER_REGION; index += 1) {
      pits[pitId(region, index)] = 'available';
    }
  }
  return {
    version: 1,
    completedLevels: [],
    bestStars: {},
    digTokens: 0,
    pits,
    treasureCollection: {},
    regionRewards: [],
    noRareStreak: 0,
    treasureBags: {},
    pendingDig: null,
    challengeIds: [],
    lowAgeMode: true,
  };
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function nonNegativeInt(value: unknown, fallback = 0): number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0
    ? Math.floor(value)
    : fallback;
}

/** 旧档没有 beachProgress 时创建默认结构；非法字段逐项回落，不抛错 */
export function sanitizeBeachProgress(value: unknown): BeachProgress {
  const empty = createEmptyBeachProgress();
  if (!isObject(value)) return empty;

  const pits = { ...empty.pits };
  if (isObject(value.pits)) {
    for (const id of Object.keys(empty.pits)) {
      const state = value.pits[id];
      if (state === 'digging' || state === 'dug' || state === 'reward-revealed') pits[id] = state;
    }
  }

  const completedLevels = Array.isArray(value.completedLevels)
    ? value.completedLevels.filter((item): item is string =>
      typeof item === 'string' && /^b-\d+$/.test(item))
    : [];

  const bestStars: Record<string, number> = {};
  if (isObject(value.bestStars)) {
    for (const [key, val] of Object.entries(value.bestStars)) {
      if (/^b-\d+$/.test(key) && typeof val === 'number') bestStars[key] = Math.max(1, Math.min(12, Math.floor(val)));
    }
  }

  const treasureCollection: BeachProgress['treasureCollection'] = {};
  if (isObject(value.treasureCollection)) {
    for (const [id, entry] of Object.entries(value.treasureCollection)) {
      if (isObject(entry) && typeof entry.count === 'number' && entry.count > 0) {
        treasureCollection[id] = {
          count: Math.floor(entry.count),
          firstFoundAt: typeof entry.firstFoundAt === 'number' ? entry.firstFoundAt : Date.now(),
        };
      }
    }
  }

  const pendingRaw = value.pendingDig;
  const pendingDig = isObject(pendingRaw)
    && typeof pendingRaw.tokenId === 'string'
    && typeof pendingRaw.pitId === 'string'
    && typeof pendingRaw.treasureId === 'string'
    && typeof pendingRaw.createdAt === 'number'
    ? {
        tokenId: pendingRaw.tokenId,
        pitId: pendingRaw.pitId,
        treasureId: pendingRaw.treasureId,
        rarity: (pendingRaw.rarity === 'rare' || pendingRaw.rarity === 'epic' || pendingRaw.rarity === 'legendary'
          ? pendingRaw.rarity : 'common') as Rarity,
        coins: nonNegativeInt(pendingRaw.coins),
        pityTriggered: pendingRaw.pityTriggered === true,
        createdAt: pendingRaw.createdAt,
        committed: pendingRaw.committed === true,
      }
    : null;

  const treasureBags: BeachProgress['treasureBags'] = {};
  if (isObject(value.treasureBags)) {
    for (const [key, ids] of Object.entries(value.treasureBags)) {
      if (!/^[1-5]:(common|rare|epic|legendary)$/.test(key) || !Array.isArray(ids)) continue;
      const cleaned = Array.from(new Set(
        ids.filter((id): id is string => typeof id === 'string' && TREASURES[id] !== undefined),
      )).slice(0, 32);
      if (cleaned.length > 0) treasureBags[key] = cleaned;
    }
  }

  return {
    version: 1,
    completedLevels,
    bestStars,
    pits,
    treasureCollection,
    regionRewards: Array.isArray(value.regionRewards)
      ? value.regionRewards.filter((item): item is string => typeof item === 'string')
      : [],
    noRareStreak: nonNegativeInt(value.noRareStreak),
    treasureBags,
    // 没有任何通关记录时不允许残留挖宝券；有通关记录后允许重复挑战累积券
    digTokens: completedLevels.length > 0 ? nonNegativeInt(value.digTokens) : 0,
    pendingDig,
    challengeIds: Array.isArray(value.challengeIds)
      ? value.challengeIds.filter((item): item is string => typeof item === 'string').slice(0, 30)
      : [],
    // 旧档没有该字段时默认开启低龄模式；只有显式 false 才关闭
    lowAgeMode: value.lowAgeMode !== false,
  };
}

export function ensureBeachProgress(record: LearningRecord): BeachProgress {
  if (!record.beachProgress) record.beachProgress = createEmptyBeachProgress();
  return record.beachProgress;
}

export function levelComplete(progress: BeachProgress, levelId: number): boolean {
  return progress.completedLevels.includes(`b-${levelId}`);
}

export function regionLevelsComplete(progress: BeachProgress, region: number): boolean {
  const first = (region - 1) * LEVELS_PER_REGION + 1;
  for (let level = first; level < first + LEVELS_PER_REGION; level += 1) {
    if (!levelComplete(progress, level)) return false;
  }
  return true;
}

export function regionPitsComplete(progress: BeachProgress, region: number): boolean {
  for (let index = 1; index <= PITS_PER_REGION; index += 1) {
    const state = progress.pits[pitId(region, index)];
    if (state !== 'dug' && state !== 'reward-revealed') return false;
  }
  return true;
}

export function regionComplete(progress: BeachProgress, region: number): boolean {
  return regionLevelsComplete(progress, region) && regionPitsComplete(progress, region);
}

export function regionUnlocked(_progress: BeachProgress, _region: number): boolean {
  // 自由选关：所有区域从一开始就开放，对齐数字过河"不需要从第一级开始"的体验。
  // 保留参数以兼容现有调用点；区域完成度仍独立用于区域奖励判定。
  void _progress;
  void _region;
  return true;
}

export function dugPitCount(progress: BeachProgress, region: number): number {
  let count = 0;
  for (let index = 1; index <= PITS_PER_REGION; index += 1) {
    const state = progress.pits[pitId(region, index)];
    if (state === 'dug' || state === 'reward-revealed') count += 1;
  }
  return count;
}

export function completedLevelCount(progress: BeachProgress, region: number): number {
  const first = (region - 1) * LEVELS_PER_REGION + 1;
  let count = 0;
  for (let level = first; level < first + LEVELS_PER_REGION; level += 1) {
    if (levelComplete(progress, level)) count += 1;
  }
  return count;
}

export function grantRegionReward(record: LearningRecord, region: number, rewardId: string, label: string): boolean {
  const progress = ensureBeachProgress(record);
  if (!regionComplete(progress, region) || progress.regionRewards.includes(rewardId)) return false;
  progress.regionRewards.push(rewardId);
  if (rewardId === 'legendary-explorer') {
    if (!record.unlockedStyles.includes('explorer')) record.unlockedStyles.push('explorer');
    record.rabbitStyle = 'explorer';
  } else {
    const slot = rewardId.split(':')[0] as AccessorySlot;
    const existing = record.ownedAccessories.some((item) => `${item.slot}:${item.colorName}` === rewardId);
    if (!existing) {
      record.ownedAccessories.push({ slot, colorName: REGION_REWARD_COLORS[rewardId] ?? '阳光金', label });
    }
  }
  return true;
}
