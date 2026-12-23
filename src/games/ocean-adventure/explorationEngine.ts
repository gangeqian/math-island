import type { LearningRecord, RandomSource } from '../../core/types';
import { defaultRandom, randomInt, shuffle } from '../../math/random';
import {
  COIN_REWARD, CREATURE_MILESTONES, DUPLICATE_CREATURE_COINS, FIRST_CREATURE_BONUS,
  LEGENDARY_PITY_THRESHOLD, EPIC_PITY_THRESHOLD, OCEAN_CREATURES, OCEAN_TREASURES,
  RARITY_FALLBACK, RARITY_ORDER, REWARD_TYPE_ORDER, REWARD_TYPE_PROBABILITIES,
  SHELL_COIN_REWARD, SHELL_EXCHANGE_COST, TREASURE_RARITY_PROBABILITIES,
  ULTIMATE_REQUIREMENTS, regionTreasurePool, spotById,
} from './oceanConfig';
import {
  applyAchievementRewards, ensureOceanProgress, evalAchievements,
} from './progress';
import type {
  OceanCreatureId, OceanExplorationResult, OceanPendingDive,
  OceanRarity, OceanRewardType,
} from './types';

/** 阶段一：抽奖励大类。概率集中配置，总和 100% */
export function pickRewardType(rng: RandomSource): { type: OceanRewardType; pity: false } {
  let roll = rng.next();
  for (const type of REWARD_TYPE_ORDER) {
    roll -= REWARD_TYPE_PROBABILITIES[type];
    if (roll <= 0) return { type, pity: false };
  }
  return { type: 'treasure', pity: false };
}

/** 把稀有度权重按最小值截断后重新归一抽取 */
export function pickRarity(rng: RandomSource, minIndex: number): OceanRarity {
  const weights = RARITY_ORDER.map((rarity, index) => index >= minIndex ? TREASURE_RARITY_PROBABILITIES[rarity] : 0);
  const total = weights.reduce((sum, value) => sum + value, 0);
  let roll = rng.next() * total;
  for (let index = 0; index < RARITY_ORDER.length; index += 1) {
    roll -= weights[index];
    if (roll <= 0) return RARITY_ORDER[index];
  }
  return RARITY_ORDER[Math.max(minIndex, 0)];
}

export interface OceanTreasurePick {
  treasureId: string;
  rarity: OceanRarity;
  pity: 'epic' | 'legendary' | null;
}

/**
 * 阶段二：宝物稀有度 + 洗牌袋抽取。
 * 双保底：连续 8 次未出史诗及以上 → 第 9 次至少史诗；连续 20 次未出传说 → 第 21 次必传说。
 * 保底计数只在真正抽宝物时更新，生物/金币奖励不触碰。
 * rewardType 为 rareTreasure 时抬高稀有度下限，保留大类语义。
 */
export function pickTreasure(
  record: LearningRecord,
  region: number,
  rewardType: OceanRewardType,
  rng: RandomSource,
): OceanTreasurePick {
  const progress = ensureOceanProgress(record);
  const legendaryDue = progress.noLegendaryStreak >= LEGENDARY_PITY_THRESHOLD;
  const epicDue = progress.noEpicStreak >= EPIC_PITY_THRESHOLD;

  // 大类型对应的稀有度下限
  let minIndex = 0;
  if (rewardType === 'rareTreasure') minIndex = 1;

  let rarity: OceanRarity;
  let pity: 'epic' | 'legendary' | null = null;
  if (legendaryDue) {
    rarity = 'legendary';
    pity = 'legendary';
  } else if (epicDue) {
    rarity = pickRarity(rng, Math.max(2, minIndex));
    pity = 'epic';
  } else {
    rarity = pickRarity(rng, minIndex);
  }

  // 洗牌袋：同一区域+稀有度为一袋，抽空重新洗牌，周期内地不重复
  const pool = regionTreasurePool(region, rarity);
  const key = `${region}:${rarity}`;
  const stored = Array.isArray(progress.treasureBags[key])
    ? progress.treasureBags[key].filter((id) => pool.includes(id))
    : [];
  const bag = stored.length > 0 ? stored : shuffle(rng, pool);
  const treasureId = bag.shift() ?? pool[0] ?? RARITY_FALLBACK[rarity][0];
  progress.treasureBags[key] = bag;

  // 更新双保底：传说清空两者；史诗清空史诗保底但传说保底继续累加；其余两者都累加
  if (rarity === 'legendary') {
    progress.noEpicStreak = 0;
    progress.noLegendaryStreak = 0;
  } else if (rarity === 'epic') {
    progress.noEpicStreak = 0;
    progress.noLegendaryStreak += 1;
  } else {
    progress.noEpicStreak += 1;
    progress.noLegendaryStreak += 1;
  }
  return { treasureId, rarity, pity };
}

/** 从地点允许的生物中随机选一只（生物有区域限制 + 地点限制） */
export function pickCreature(
  spotId: string, region: number, rng: RandomSource,
): OceanCreatureId | null {
  const spot = spotById(spotId);
  const allowed = (spot?.creatures ?? []).filter((id) => {
    const creature = OCEAN_CREATURES[id];
    return creature && creature.allowedRegions.includes(region);
  });
  if (allowed.length === 0) return null;
  return allowed[Math.floor(rng.next() * allowed.length) % allowed.length];
}

export function canDive(record: LearningRecord): boolean {
  const progress = ensureOceanProgress(record);
  return progress.diveTokens > 0 && !progress.pendingDive;
}

/** 贝壳币兜底兑换价格固定，不随兑换次数变化 */
export function shellExchangeCost(timesExchanged = 0): number {
  void timesExchanged;
  return SHELL_EXCHANGE_COST;
}

export function canShellExchange(record: LearningRecord): boolean {
  const progress = ensureOceanProgress(record);
  return progress.shellCoins >= shellExchangeCost(progress.exchangeCount ?? 0);
}

/**
 * 贝壳币兜底兑换：扣贝壳币，必得指定宝物，写入图鉴并加金币。
 * 不消耗潜水机会，也不影响宝物保底计数；结果直接落盘，刷新不重复。
 * 贝壳币不足或宝物 id 非法时不做任何改动，返回 null。
 */
export function exchangeWithShells(
  record: LearningRecord,
  treasureId: string,
  rng: RandomSource = defaultRandom,
): OceanExplorationResult | null {
  const progress = ensureOceanProgress(record);
  const cost = shellExchangeCost();
  if (progress.shellCoins < cost) return null;
  const def = OCEAN_TREASURES[treasureId];
  if (!def) return null;

  progress.shellCoins -= cost;
  progress.exchangeCount += 1;

  const existing = progress.treasureCollection[def.id];
  let firstDiscovery = false;
  let convertedCoins = 0;
  if (existing) {
    existing.count += 1;
    convertedCoins = def.duplicateCoins;
  } else {
    progress.treasureCollection[def.id] = { count: 1, firstFoundAt: Date.now() };
    firstDiscovery = true;
  }
  const coins = firstDiscovery ? def.firstBonus : 0;
  record.totalCoins += coins + convertedCoins;

  progress.totalDives += 1;
  progress.log.unshift({
    time: Date.now(),
    region: def.region,
    spotId: 'shellExchange',
    rewardType: 'treasure',
    treasureId: def.id,
    creatureId: null,
    coins: coins + convertedCoins,
  });
  progress.log = progress.log.slice(0, 50);
  const unlocked = evalAchievements(record);
  applyAchievementRewards(record, unlocked);

  void rng;
  return {
    diveId: `ocean:shell:${Date.now().toString(36)}`,
    spotId: 'shellExchange',
    region: def.region,
    rewardType: 'treasure',
    treasureId: def.id,
    treasureName: def.name,
    rarity: def.rarity,
    creatureId: null,
    creatureFirst: false,
    coins: coins + convertedCoins,
    pity: null,
    firstDiscovery,
    convertedCoins,
    unlockedRewards: unlocked,
    shellCoins: 0,
    shellExchange: true,
  };
}

/**
 * 预扣一次潜水机会并写入 pendingDive。奖励在此时确定并立即落盘，
 * 之后动画无论刷新还是中断，都不会改变奖励或重复发放。
 */
export function reserveDive(
  record: LearningRecord,
  spotId: string,
  rng: RandomSource = defaultRandom,
): OceanPendingDive | null {
  if (!canDive(record)) return null;
  const spot = spotById(spotId);
  if (!spot) return null;
  const progress = ensureOceanProgress(record);
  const { type } = pickRewardType(rng);

  const pending: OceanPendingDive = {
    diveId: `ocean:${Date.now().toString(36)}-${Math.floor(rng.next() * 1e6).toString(36)}`,
    spotId,
    region: spot.region,
    rewardType: type,
    treasureId: null,
    rarity: null,
    creatureId: null,
    coins: 0,
    pity: null,
    createdAt: Date.now(),
    committed: false,
  };

  if (type === 'coins') {
    pending.coins = randomInt(rng, COIN_REWARD[0], COIN_REWARD[1]);
  } else if (type === 'creature') {
    pending.creatureId = pickCreature(spotId, spot.region, rng);
    // 地点没有任何可用生物时，降级为宝物奖励，保证必有奖励
    if (!pending.creatureId) {
      const pick = pickTreasure(record, spot.region, 'treasure', rng);
      pending.rewardType = 'treasure';
      pending.treasureId = pick.treasureId;
      pending.rarity = pick.rarity;
      pending.pity = pick.pity;
    }
  } else {
    const pick = pickTreasure(record, spot.region, type, rng);
    pending.treasureId = pick.treasureId;
    pending.rarity = pick.rarity;
    pending.pity = pick.pity;
  }

  progress.diveTokens -= 1;
  progress.pendingDive = pending;
  return pending;
}

/** 潜水动画结束后提交；幂等：committed 或没有 pending 时不重复发放 */
export function commitDive(record: LearningRecord, rng: RandomSource = defaultRandom): OceanExplorationResult | null {
  const progress = ensureOceanProgress(record);
  const pending = progress.pendingDive;
  if (!pending || pending.committed) return null;
  pending.committed = true;

  let coins = 0;
  let firstDiscovery = false;
  let convertedCoins = 0;
  let creatureFirst = false;
  let treasureName = '';

  if (pending.rewardType === 'coins') {
    coins = pending.coins;
    record.totalCoins += coins;
  } else if (pending.rewardType === 'creature' && pending.creatureId) {
    const id = pending.creatureId;
    const existing = progress.creatures[id];
    if (existing) {
      existing.count += 1;
      convertedCoins = DUPLICATE_CREATURE_COINS;
      record.totalCoins += convertedCoins;
    } else {
      progress.creatures[id] = { count: 1, firstFoundAt: Date.now() };
      creatureFirst = true;
      coins = FIRST_CREATURE_BONUS;
      record.totalCoins += coins;
    }
    treasureName = OCEAN_CREATURES[id].name;
  } else if (pending.treasureId) {
    const def = OCEAN_TREASURES[pending.treasureId] ?? OCEAN_TREASURES.pearl;
    treasureName = def.name;
    const existing = progress.treasureCollection[def.id];
    if (existing) {
      existing.count += 1;
      convertedCoins = def.duplicateCoins;
      record.totalCoins += convertedCoins;
    } else {
      progress.treasureCollection[def.id] = { count: 1, firstFoundAt: Date.now() };
      firstDiscovery = true;
      coins = def.firstBonus;
      record.totalCoins += coins;
    }
  }

  // 每次潜水都获得贝壳币，可用于兜底确定性兑换宝物
  const shellGain = randomInt(rng, SHELL_COIN_REWARD[0], SHELL_COIN_REWARD[1]);
  progress.shellCoins += shellGain;

  // 潜水记录与地点次数
  progress.totalDives += 1;
  progress.spots[pending.spotId] = (progress.spots[pending.spotId] ?? 0) + 1;
  progress.log.unshift({
    time: pending.createdAt,
    region: pending.region,
    spotId: pending.spotId,
    rewardType: pending.rewardType,
    treasureId: pending.treasureId,
    creatureId: pending.creatureId,
    coins: coins + convertedCoins,
  });
  progress.log = progress.log.slice(0, 50);

  // 成就判定（区域勋章 / 生物阶段 / 终极成就）
  const unlocked = evalAchievements(record);
  applyAchievementRewards(record, unlocked);

  progress.pendingDive = null;
  return {
    diveId: pending.diveId,
    spotId: pending.spotId,
    region: pending.region,
    rewardType: pending.rewardType,
    treasureId: pending.treasureId,
    treasureName,
    rarity: pending.rarity,
    creatureId: pending.creatureId,
    creatureFirst,
    coins: coins + convertedCoins,
    pity: pending.pity,
    firstDiscovery,
    convertedCoins,
    unlockedRewards: unlocked,
    shellCoins: shellGain,
  };
}

/** 刷新恢复：只要 pending 存在就能重建展示，不会再次随机 */
export function pendingDiveResult(record: LearningRecord): OceanPendingDive | null {
  return ensureOceanProgress(record).pendingDive;
}

/** 供测试/展示：生物阶段奖励进度 */
export function creatureMilestoneProgress(record: LearningRecord): { id: string; label: string; count: number; need: number; claimed: boolean }[] {
  const progress = ensureOceanProgress(record);
  const owned = Object.keys(progress.creatures).length;
  return CREATURE_MILESTONES.map((milestone) => ({
    id: milestone.id,
    label: milestone.label,
    count: owned,
    need: milestone.count,
    claimed: progress.claimedRewards.includes(milestone.id),
  }));
}

/** 终极成就进度 */
export function ultimateProgress(record: LearningRecord): { levels: number; treasures: number; creatures: number; done: boolean } {
  const progress = ensureOceanProgress(record);
  const levels = progress.completedLevels.length;
  const treasures = Object.keys(progress.treasureCollection).length;
  const creatures = Object.keys(progress.creatures).length;
  return {
    levels, treasures, creatures,
    done: levels >= ULTIMATE_REQUIREMENTS.levels
      && treasures >= ULTIMATE_REQUIREMENTS.treasures
      && creatures >= ULTIMATE_REQUIREMENTS.creatures,
  };
}
