import type { AccessorySlot, LearningRecord } from '../../core/types';
import {
  ANIMAL_MILESTONES, JUNGLE_ANIMALS, JUNGLE_REGIONS, JUNGLE_TREASURES,
  ULTIMATE_REQUIREMENTS,
} from './jungleConfig';
import type {
  JungleAnimalId, JungleLogEntry, JunglePendingExploration, JungleProgress, JungleRarity,
} from './types';

export const JUNGLE_REGION_COUNT = 5;
export const JUNGLE_LEVELS_PER_REGION = 10;

export function createEmptyJungleProgress(): JungleProgress {
  return {
    version: 1,
    completedLevels: [],
    bestStars: {},
    explorationTokens: 0,
    totalExplorations: 0,
    spots: {},
    treasureCollection: {},
    animals: {},
    treasureBags: {},
    noEpicStreak: 0,
    noLegendaryStreak: 0,
    claimedRewards: [],
    medals: [],
    titles: [],
    log: [],
    pendingExploration: null,
    challengeIds: [],
    lowAgeMode: true,
    superSurpriseCount: 0,
    beastExchangeCount: 0,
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

/** 旧档没有 jungleProgress 时创建默认结构；非法字段逐项回落，不抛错 */
export function sanitizeJungleProgress(value: unknown): JungleProgress {
  const empty = createEmptyJungleProgress();
  if (!isObject(value)) return empty;

  const completedLevels = Array.isArray(value.completedLevels)
    ? value.completedLevels.filter((item): item is string =>
      typeof item === 'string' && /^j-\d+$/.test(item))
    : [];

  const bestStars: Record<string, number> = {};
  if (isObject(value.bestStars)) {
    for (const [key, val] of Object.entries(value.bestStars)) {
      if (/^j-\d+$/.test(key) && typeof val === 'number') {
        bestStars[key] = Math.max(1, Math.min(12, Math.floor(val)));
      }
    }
  }

  const spots: Record<string, number> = {};
  if (isObject(value.spots)) {
    for (const [id, count] of Object.entries(value.spots)) {
      if (typeof count === 'number' && count > 0) spots[id] = Math.floor(count);
    }
  }

  const treasureCollection: JungleProgress['treasureCollection'] = {};
  if (isObject(value.treasureCollection)) {
    for (const [id, entry] of Object.entries(value.treasureCollection)) {
      if (isObject(entry) && typeof entry.count === 'number' && entry.count > 0 && JUNGLE_TREASURES[id]) {
        treasureCollection[id] = {
          count: Math.floor(entry.count),
          firstFoundAt: typeof entry.firstFoundAt === 'number' ? entry.firstFoundAt : Date.now(),
        };
      }
    }
  }

  const animals: JungleProgress['animals'] = {};
  if (isObject(value.animals)) {
    for (const [id, entry] of Object.entries(value.animals)) {
      if (id in JUNGLE_ANIMALS && isObject(entry) && typeof entry.count === 'number' && entry.count > 0) {
        animals[id as JungleAnimalId] = {
          count: Math.floor(entry.count),
          firstFoundAt: typeof entry.firstFoundAt === 'number' ? entry.firstFoundAt : Date.now(),
        };
      }
    }
  }

  const treasureBags: JungleProgress['treasureBags'] = {};
  if (isObject(value.treasureBags)) {
    for (const [key, ids] of Object.entries(value.treasureBags)) {
      if (!/^[1-5]:(common|rare|epic|legendary)$/.test(key) || !Array.isArray(ids)) continue;
      const cleaned = Array.from(new Set(
        ids.filter((id): id is string => typeof id === 'string' && JUNGLE_TREASURES[id] !== undefined),
      )).slice(0, 64);
      if (cleaned.length > 0) treasureBags[key] = cleaned;
    }
  }

  const pendingExploration = sanitizePending(value.pendingExploration);

  const log: JungleLogEntry[] = Array.isArray(value.log)
    ? value.log.filter((item): item is JungleLogEntry => isObject(item)
      && typeof item.time === 'number' && typeof item.spotId === 'string')
      .slice(0, 50)
    : [];

  return {
    version: 1,
    completedLevels,
    bestStars,
    spots,
    treasureCollection,
    animals,
    treasureBags,
    medals: Array.isArray(value.medals)
      ? value.medals.filter((item): item is string => typeof item === 'string') : [],
    titles: Array.isArray(value.titles)
      ? value.titles.filter((item): item is string => typeof item === 'string') : [],
    claimedRewards: Array.isArray(value.claimedRewards)
      ? value.claimedRewards.filter((item): item is string => typeof item === 'string') : [],
    noEpicStreak: nonNegativeInt(value.noEpicStreak),
    noLegendaryStreak: nonNegativeInt(value.noLegendaryStreak),
    log,
    // 无通关记录时不允许残留探险券；有通关记录后允许重复挑战累积券
    explorationTokens: completedLevels.length > 0 ? nonNegativeInt(value.explorationTokens) : 0,
    totalExplorations: nonNegativeInt(value.totalExplorations),
    pendingExploration,
    challengeIds: Array.isArray(value.challengeIds)
      ? value.challengeIds.filter((item): item is string => typeof item === 'string').slice(0, 30)
      : [],
    lowAgeMode: value.lowAgeMode !== false,
    superSurpriseCount: nonNegativeInt(value.superSurpriseCount),
    beastExchangeCount: nonNegativeInt(value.beastExchangeCount),
  };
}

function sanitizePending(value: unknown): JunglePendingExploration | null {
  if (!isObject(value)) return null;
  if (typeof value.explorationId !== 'string' || typeof value.spotId !== 'string') return null;
  if (typeof value.createdAt !== 'number') return null;
  const validRarity = (r: unknown): r is JungleRarity =>
    r === 'common' || r === 'rare' || r === 'epic' || r === 'legendary';
  return {
    explorationId: value.explorationId,
    spotId: value.spotId,
    region: nonNegativeInt(value.region, 1) || 1,
    rewardType: typeof value.rewardType === 'string' ? value.rewardType as JunglePendingExploration['rewardType'] : 'treasure',
    treasureId: typeof value.treasureId === 'string' ? value.treasureId : null,
    rarity: validRarity(value.rarity) ? value.rarity : null,
    animalId: typeof value.animalId === 'string' ? value.animalId as JungleAnimalId : null,
    coins: nonNegativeInt(value.coins),
    pity: value.pity === 'epic' || value.pity === 'legendary' ? value.pity : null,
    createdAt: value.createdAt,
    committed: value.committed === true,
  };
}

export function ensureJungleProgress(record: LearningRecord): JungleProgress {
  if (!record.jungleProgress) record.jungleProgress = createEmptyJungleProgress();
  return record.jungleProgress;
}

export function levelComplete(progress: JungleProgress, levelId: number): boolean {
  return progress.completedLevels.includes(`j-${levelId}`);
}

export function regionLevelsComplete(progress: JungleProgress, region: number): boolean {
  const first = (region - 1) * JUNGLE_LEVELS_PER_REGION + 1;
  for (let level = first; level < first + JUNGLE_LEVELS_PER_REGION; level += 1) {
    if (!levelComplete(progress, level)) return false;
  }
  return true;
}

export function completedLevelCount(progress: JungleProgress, region: number): number {
  const first = (region - 1) * JUNGLE_LEVELS_PER_REGION + 1;
  let count = 0;
  for (let level = first; level < first + JUNGLE_LEVELS_PER_REGION; level += 1) {
    if (levelComplete(progress, level)) count += 1;
  }
  return count;
}

export function regionUnlocked(_progress: JungleProgress, _region: number): boolean {
  void _progress;
  void _region;
  return true;
}

export function regionComplete(progress: JungleProgress, region: number): boolean {
  return regionLevelsComplete(progress, region);
}

export function discoveredTreasureCount(progress: JungleProgress): number {
  return Object.keys(progress.treasureCollection).length;
}

export function discoveredAnimalCount(progress: JungleProgress): number {
  return Object.keys(progress.animals).length;
}

/** 一次性成就判定：返回本次新领取的成就 id 列表 */
export function evalAchievements(record: LearningRecord): string[] {
  const progress = ensureJungleProgress(record);
  const unlocked: string[] = [];
  const claim = (id: string): void => {
    if (!progress.claimedRewards.includes(id)) {
      progress.claimedRewards.push(id);
      unlocked.push(id);
    }
  };

  // 区域勋章：首次完成全部 10 关
  for (const region of JUNGLE_REGIONS) {
    if (regionLevelsComplete(progress, region.id)) {
      if (!progress.medals.includes(region.medal)) progress.medals.push(region.medal);
      claim(region.rewardId);
    }
  }

  // 动物收集阶段奖励
  const animalCount = discoveredAnimalCount(progress);
  for (const milestone of ANIMAL_MILESTONES) {
    if (animalCount >= milestone.count) claim(milestone.id);
  }

  // 终极成就：50 关 + 40 宝物 + 8 动物
  if (progress.completedLevels.length >= ULTIMATE_REQUIREMENTS.levels
    && discoveredTreasureCount(progress) >= ULTIMATE_REQUIREMENTS.treasures
    && animalCount >= ULTIMATE_REQUIREMENTS.animals) {
    claim(ULTIMATE_REQUIREMENTS.rewardId);
  }

  return unlocked;
}

/** 把已领取成就映射为实际装扮/称号，写入共享存档 */
export function applyAchievementRewards(record: LearningRecord, unlocked: string[]): void {
  const progress = ensureJungleProgress(record);
  for (const id of unlocked) {
    // 动物阶段奖励
    const milestone = ANIMAL_MILESTONES.find((item) => item.id === id);
    if (milestone) {
      if (milestone.rewardId.startsWith('title:')) {
        if (!progress.titles.includes('丛林动物收藏家')) progress.titles.push('丛林动物收藏家');
      } else {
        grantAccessory(record, milestone.rewardId, milestone.label);
      }
      continue;
    }
    // 区域勋章 → 装扮
    const region = JUNGLE_REGIONS.find((item) => item.rewardId === id);
    if (region) {
      grantAccessory(record, `hat:${region.medal}`, region.rewardLabel);
      continue;
    }
    // 终极成就
    if (id === ULTIMATE_REQUIREMENTS.rewardId) {
      if (!progress.titles.includes('丛林传奇探险家')) progress.titles.push('丛林传奇探险家');
      if (!record.unlockedStyles.includes('explorer')) record.unlockedStyles.push('explorer');
      record.rabbitStyle = 'explorer';
      grantAccessory(record, 'crown:jungle', '黄金探险家皇冠');
    }
  }
}

function grantAccessory(record: LearningRecord, rewardId: string, label: string): void {
  const slot = rewardId.split(':')[0] as AccessorySlot;
  const colorName = rewardId.split(':')[1] === 'jungle' ? '丛林绿' : '阳光金';
  const existing = record.ownedAccessories.some((item) => `${item.slot}:${item.colorName}` === rewardId);
  if (!existing) {
    record.ownedAccessories.push({ slot, colorName, label });
  }
}
