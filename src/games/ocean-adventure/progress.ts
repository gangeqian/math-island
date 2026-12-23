import type { AccessorySlot, LearningRecord } from '../../core/types';
import {
  CREATURE_MILESTONES, OCEAN_CREATURES, OCEAN_REGIONS, OCEAN_TREASURES,
  ULTIMATE_REQUIREMENTS,
} from './oceanConfig';
import type {
  OceanCreatureId, OceanLogEntry, OceanPendingDive, OceanProgress, OceanRarity,
} from './types';

export const OCEAN_REGION_COUNT = 5;
export const OCEAN_LEVELS_PER_REGION = 10;

/** 海洋主题装扮配色，全部取自 chest.ts 的合法颜色名。发箍/围巾/手套只进皮肤宝箱，不作为区域奖励 */
const REGION_REWARD_SLOTS: AccessorySlot[] = ['hat', 'backpack', 'crown', 'necklace', 'bowtie'];
const REGION_REWARD_COLORS = ['湖水青', '晴空蓝', '天空蓝', '薄荷绿', '蜜桃粉'];
/** 生物阶段奖励默认配色 */
const CREATURE_REWARD_COLOR = '湖水青';

export function createEmptyOceanProgress(): OceanProgress {
  return {
    version: 1,
    completedLevels: [],
    bestStars: {},
    diveTokens: 0,
    totalDives: 0,
    spots: {},
    treasureCollection: {},
    creatures: {},
    treasureBags: {},
    noEpicStreak: 0,
    noLegendaryStreak: 0,
    claimedRewards: [],
    medals: [],
    titles: [],
    log: [],
    pendingDive: null,
    challengeIds: [],
    lowAgeMode: true,
    shellCoins: 0,
    exchangeCount: 0,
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

/** 旧档没有 oceanProgress 时创建默认结构；非法字段逐项回落，不抛错 */
export function sanitizeOceanProgress(value: unknown): OceanProgress {
  const empty = createEmptyOceanProgress();
  if (!isObject(value)) return empty;

  const completedLevels = Array.isArray(value.completedLevels)
    ? value.completedLevels.filter((item): item is string =>
      typeof item === 'string' && /^o-\d+$/.test(item))
    : [];

  const bestStars: Record<string, number> = {};
  if (isObject(value.bestStars)) {
    for (const [key, val] of Object.entries(value.bestStars)) {
      if (/^o-\d+$/.test(key) && typeof val === 'number') {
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

  const treasureCollection: OceanProgress['treasureCollection'] = {};
  if (isObject(value.treasureCollection)) {
    for (const [id, entry] of Object.entries(value.treasureCollection)) {
      if (isObject(entry) && typeof entry.count === 'number' && entry.count > 0 && OCEAN_TREASURES[id]) {
        treasureCollection[id] = {
          count: Math.floor(entry.count),
          firstFoundAt: typeof entry.firstFoundAt === 'number' ? entry.firstFoundAt : Date.now(),
        };
      }
    }
  }

  const creatures: OceanProgress['creatures'] = {};
  if (isObject(value.creatures)) {
    for (const [id, entry] of Object.entries(value.creatures)) {
      if (id in OCEAN_CREATURES && isObject(entry) && typeof entry.count === 'number' && entry.count > 0) {
        creatures[id as OceanCreatureId] = {
          count: Math.floor(entry.count),
          firstFoundAt: typeof entry.firstFoundAt === 'number' ? entry.firstFoundAt : Date.now(),
        };
      }
    }
  }

  const treasureBags: OceanProgress['treasureBags'] = {};
  if (isObject(value.treasureBags)) {
    for (const [key, ids] of Object.entries(value.treasureBags)) {
      if (!/^[1-5]:(common|rare|epic|legendary)$/.test(key) || !Array.isArray(ids)) continue;
      const cleaned = Array.from(new Set(
        ids.filter((id): id is string => typeof id === 'string' && OCEAN_TREASURES[id] !== undefined),
      )).slice(0, 64);
      if (cleaned.length > 0) treasureBags[key] = cleaned;
    }
  }

  const pendingDive = sanitizePending(value.pendingDive);

  const log: OceanLogEntry[] = Array.isArray(value.log)
    ? value.log.filter((item): item is OceanLogEntry => isObject(item)
      && typeof item.time === 'number' && typeof item.spotId === 'string')
      .slice(0, 50)
    : [];

  return {
    version: 1,
    completedLevels,
    bestStars,
    spots,
    treasureCollection,
    creatures,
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
    // 无通关记录时不允许残留潜水券；有通关记录后允许重复挑战累积券
    diveTokens: completedLevels.length > 0 ? nonNegativeInt(value.diveTokens) : 0,
    totalDives: nonNegativeInt(value.totalDives),
    pendingDive,
    challengeIds: Array.isArray(value.challengeIds)
      ? value.challengeIds.filter((item): item is string => typeof item === 'string').slice(0, 30)
      : [],
    lowAgeMode: value.lowAgeMode !== false,
    shellCoins: nonNegativeInt(value.shellCoins),
    exchangeCount: nonNegativeInt(value.exchangeCount),
  };
}

function sanitizePending(value: unknown): OceanPendingDive | null {
  if (!isObject(value)) return null;
  if (typeof value.diveId !== 'string' || typeof value.spotId !== 'string') return null;
  if (typeof value.createdAt !== 'number') return null;
  const validRarity = (r: unknown): r is OceanRarity =>
    r === 'common' || r === 'rare' || r === 'epic' || r === 'legendary';
  return {
    diveId: value.diveId,
    spotId: value.spotId,
    region: nonNegativeInt(value.region, 1) || 1,
    rewardType: typeof value.rewardType === 'string' ? value.rewardType as OceanPendingDive['rewardType'] : 'treasure',
    treasureId: typeof value.treasureId === 'string' ? value.treasureId : null,
    rarity: validRarity(value.rarity) ? value.rarity : null,
    creatureId: typeof value.creatureId === 'string' ? value.creatureId as OceanCreatureId : null,
    coins: nonNegativeInt(value.coins),
    pity: value.pity === 'epic' || value.pity === 'legendary' ? value.pity : null,
    createdAt: value.createdAt,
    committed: value.committed === true,
  };
}

export function ensureOceanProgress(record: LearningRecord): OceanProgress {
  if (!record.oceanProgress) record.oceanProgress = createEmptyOceanProgress();
  return record.oceanProgress;
}

export function levelComplete(progress: OceanProgress, levelId: number): boolean {
  return progress.completedLevels.includes(`o-${levelId}`);
}

export function regionLevelsComplete(progress: OceanProgress, region: number): boolean {
  const first = (region - 1) * OCEAN_LEVELS_PER_REGION + 1;
  for (let level = first; level < first + OCEAN_LEVELS_PER_REGION; level += 1) {
    if (!levelComplete(progress, level)) return false;
  }
  return true;
}

export function completedLevelCount(progress: OceanProgress, region: number): number {
  const first = (region - 1) * OCEAN_LEVELS_PER_REGION + 1;
  let count = 0;
  for (let level = first; level < first + OCEAN_LEVELS_PER_REGION; level += 1) {
    if (levelComplete(progress, level)) count += 1;
  }
  return count;
}

/** 海底全区域自由选关，恒返回 true */
export function regionUnlocked(_progress: OceanProgress, _region: number): boolean {
  void _progress;
  void _region;
  return true;
}

export function regionComplete(progress: OceanProgress, region: number): boolean {
  return regionLevelsComplete(progress, region);
}

export function discoveredTreasureCount(progress: OceanProgress): number {
  return Object.keys(progress.treasureCollection).length;
}

export function discoveredCreatureCount(progress: OceanProgress): number {
  return Object.keys(progress.creatures).length;
}

/** 一次性成就判定：返回本次新领取的成就 id 列表 */
export function evalAchievements(record: LearningRecord): string[] {
  const progress = ensureOceanProgress(record);
  const unlocked: string[] = [];
  const claim = (id: string): void => {
    if (!progress.claimedRewards.includes(id)) {
      progress.claimedRewards.push(id);
      unlocked.push(id);
    }
  };

  // 区域勋章：首次完成全部 10 关
  for (const region of OCEAN_REGIONS) {
    if (regionLevelsComplete(progress, region.id)) {
      if (!progress.medals.includes(region.medal)) progress.medals.push(region.medal);
      claim(region.rewardId);
    }
  }

  // 生物收集阶段奖励
  const creatureCount = discoveredCreatureCount(progress);
  for (const milestone of CREATURE_MILESTONES) {
    if (creatureCount >= milestone.count) claim(milestone.id);
  }

  // 终极成就：50 关 + 20 宝物 + 8 生物
  if (progress.completedLevels.length >= ULTIMATE_REQUIREMENTS.levels
    && discoveredTreasureCount(progress) >= ULTIMATE_REQUIREMENTS.treasures
    && creatureCount >= ULTIMATE_REQUIREMENTS.creatures) {
    claim(ULTIMATE_REQUIREMENTS.rewardId);
  }

  return unlocked;
}

/** 把已领取成就映射为实际装扮/造型，写入共享存档 */
export function applyAchievementRewards(record: LearningRecord, unlocked: string[]): void {
  const progress = ensureOceanProgress(record);
  for (const id of unlocked) {
    // 生物阶段奖励
    const milestone = CREATURE_MILESTONES.find((item) => item.id === id);
    if (milestone) {
      if (milestone.rewardId.startsWith('title:')) {
        if (!progress.titles.includes('海洋生物收藏家')) progress.titles.push('海洋生物收藏家');
      } else {
        grantAccessory(record, milestone.rewardId, milestone.label, CREATURE_REWARD_COLOR);
      }
      continue;
    }
    // 区域勋章 → 装扮
    const region = OCEAN_REGIONS.find((item) => item.rewardId === id);
    if (region) {
      grantRegionReward(record, region.id);
      continue;
    }
    // 终极成就
    if (id === ULTIMATE_REQUIREMENTS.rewardId) {
      if (!progress.titles.includes('海底传奇探险家')) progress.titles.push('海底传奇探险家');
      if (!record.unlockedStyles.includes('dino')) record.unlockedStyles.push('dino');
      record.rabbitStyle = 'dino';
      grantAccessory(record, 'crown:ocean', '深渊皇冠', '葡萄紫');
    }
  }
}

/** 区域奖励：加入勋章，并按区域发放不同部位/配色的海洋装扮 */
export function grantRegionReward(record: LearningRecord, region: number): void {
  const progress = ensureOceanProgress(record);
  const index = Math.max(0, Math.min(OCEAN_REGIONS.length - 1, region - 1));
  const config = OCEAN_REGIONS[index];
  if (!config) return;
  if (!progress.medals.includes(config.medal)) progress.medals.push(config.medal);
  const slot = REGION_REWARD_SLOTS[index] ?? 'headband';
  const color = REGION_REWARD_COLORS[index] ?? '湖水青';
  grantAccessory(record, `${slot}:ocean`, config.rewardLabel, color);
}

/** 把一件饰品写入衣橱，按部位+配色去重（配色均为 chest.ts 合法颜色名） */
export function grantAccessory(
  record: LearningRecord, rewardId: string, label: string, colorName = CREATURE_REWARD_COLOR,
): void {
  const slot = rewardId.split(':')[0] as AccessorySlot;
  const existing = record.ownedAccessories.some((item) => item.slot === slot && item.colorName === colorName);
  if (!existing) {
    record.ownedAccessories.push({ slot, colorName, label });
  }
}
