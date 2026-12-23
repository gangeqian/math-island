import type { LearningRecord, RandomSource } from '../../core/types';
import { defaultRandom, randomInt, shuffle } from '../../math/random';
import {
  ANIMAL_MILESTONES, COIN_REWARD, DUPLICATE_ANIMAL_COINS, FIRST_ANIMAL_BONUS,
  JUNGLE_ANIMALS, JUNGLE_TREASURES, LEGENDARY_PITY_THRESHOLD, EPIC_PITY_THRESHOLD,
  RARITY_FALLBACK, RARITY_ORDER, REWARD_TYPE_ORDER, REWARD_TYPE_PROBABILITIES,
  TREASURE_RARITY_PROBABILITIES, ULTIMATE_REQUIREMENTS, regionTreasurePool, spotById,
  STAR_EXCHANGE_COST, SUPER_SURPRISE_COINS, SUPER_SURPRISE_MIN_RARITY_INDEX,
  BEAST_EXCHANGE_COST, BEAST_EXCHANGE_COINS, MYTHIC_BEAST_IDS,
} from './jungleConfig';
import {
  applyAchievementRewards, ensureJungleProgress, evalAchievements,
} from './progress';
import type {
  JungleAnimalId, JungleExplorationResult, JunglePendingExploration,
  JungleRarity, JungleRewardType,
} from './types';

/** 阶段一：抽奖励大类。概率集中配置，总和 100% */
function pickRewardType(rng: RandomSource): { type: JungleRewardType; pity: false } {
  let roll = rng.next();
  for (const type of REWARD_TYPE_ORDER) {
    roll -= REWARD_TYPE_PROBABILITIES[type];
    if (roll <= 0) return { type, pity: false };
  }
  return { type: 'treasure', pity: false };
}

/** 把稀有度权重按最小值截断后重新归一抽取 */
function pickRarity(rng: RandomSource, minIndex: number): JungleRarity {
  const weights = RARITY_ORDER.map((rarity, index) => index >= minIndex ? TREASURE_RARITY_PROBABILITIES[rarity] : 0);
  const total = weights.reduce((sum, value) => sum + value, 0);
  let roll = rng.next() * total;
  for (let index = 0; index < RARITY_ORDER.length; index += 1) {
    roll -= weights[index];
    if (roll <= 0) return RARITY_ORDER[index];
  }
  return RARITY_ORDER[Math.max(minIndex, 0)];
}

export interface TreasurePick {
  treasureId: string;
  rarity: JungleRarity;
  pity: 'epic' | 'legendary' | null;
}

/**
 * 阶段二：宝物稀有度 + 洗牌袋抽取。
 * 双保底：连续 10 次未出史诗及以上 → 第 11 次至少史诗；连续 25 次未出传说 → 第 26 次必传说。
 * 保底计数只在本函数（真正抽宝物）时更新，动物/金币奖励不触碰。
 * rewardType 为 rareTreasure / specialTreasure 时抬高稀有度下限，保留大类语义。
 */
export function pickTreasure(
  record: LearningRecord,
  region: number,
  rewardType: JungleRewardType,
  rng: RandomSource,
): TreasurePick {
  const progress = ensureJungleProgress(record);
  const legendaryDue = progress.noLegendaryStreak >= LEGENDARY_PITY_THRESHOLD;
  const epicDue = progress.noEpicStreak >= EPIC_PITY_THRESHOLD;

  // 大类型对应的稀有度下限
  let minIndex = 0;
  if (rewardType === 'rareTreasure') minIndex = 1;
  if (rewardType === 'specialTreasure') minIndex = 2;

  let rarity: JungleRarity;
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
  const rarityIndex = RARITY_ORDER.indexOf(rarity);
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
  void rarityIndex;
  return { treasureId, rarity, pity };
}

/** 从地点允许的动物中随机选一只（动物有区域限制 + 地点限制） */
function pickAnimal(
  spotId: string, region: number, rng: RandomSource,
): JungleAnimalId | null {
  const spot = spotById(spotId);
  const allowed = (spot?.animals ?? []).filter((id) => {
    const animal = JUNGLE_ANIMALS[id];
    return animal && animal.allowedRegions.includes(region);
  });
  if (allowed.length === 0) return null;
  return allowed[Math.floor(rng.next() * allowed.length) % allowed.length];
}

export function canExplore(record: LearningRecord): boolean {
  const progress = ensureJungleProgress(record);
  return progress.explorationTokens > 0 && !progress.pendingExploration;
}

/** 星星商店兑换价格固定 30 星，不随兑换次数变化 */
export function starExchangeCost(timesExchanged = 0): number {
  void timesExchanged;
  return STAR_EXCHANGE_COST;
}

export function canExchangeStars(record: LearningRecord): boolean {
  const progress = ensureJungleProgress(record);
  return record.starBalance >= starExchangeCost(progress.superSurpriseCount ?? 0);
}

/** 上古神兽兑换价格固定 80 星，不随兑换次数变化 */
export function beastExchangeCost(timesExchanged = 0): number {
  void timesExchanged;
  return BEAST_EXCHANGE_COST;
}

export function canExchangeBeast(record: LearningRecord): boolean {
  const progress = ensureJungleProgress(record);
  return record.starBalance >= beastExchangeCost(progress.beastExchangeCount ?? 0);
}

/**
 * 星星兑换超级惊喜：扣星星，必出史诗及以上宝物，附大额金币并写入图鉴。
 * 不消耗探险机会，也不影响宝物保底计数；结果直接落盘，刷新不重复。
 */
export function exchangeSuperSurprise(
  record: LearningRecord,
  region: number,
  rng: RandomSource = defaultRandom,
): JungleExplorationResult | null {
  const progress = ensureJungleProgress(record);
  const cost = starExchangeCost(progress.superSurpriseCount ?? 0);
  if (record.starBalance < cost) return null;
  record.starBalance -= cost;
  progress.superSurpriseCount = (progress.superSurpriseCount ?? 0) + 1;

  const rarity = pickRarity(rng, SUPER_SURPRISE_MIN_RARITY_INDEX);
  const pool = regionTreasurePool(region, rarity);
  const def = JUNGLE_TREASURES[pool[Math.floor(rng.next() * pool.length) % pool.length]] ?? RARITY_FALLBACK[rarity][0];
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
  const coins = randomInt(rng, SUPER_SURPRISE_COINS[0], SUPER_SURPRISE_COINS[1]) + (firstDiscovery ? def.firstBonus : 0);
  record.totalCoins += coins + convertedCoins;

  progress.totalExplorations += 1;
  progress.log.unshift({
    time: Date.now(),
    region,
    spotId: 'starExchange',
    rewardType: 'treasure',
    treasureId: def.id,
    animalId: null,
    coins: coins + convertedCoins,
  });
  progress.log = progress.log.slice(0, 50);
  const unlocked = evalAchievements(record);
  applyAchievementRewards(record, unlocked);

  return {
    explorationId: `jungle:star:${Date.now().toString(36)}`,
    spotId: 'starExchange',
    region,
    rewardType: 'treasure',
    treasureId: def.id,
    treasureName: def.name,
    rarity,
    animalId: null,
    animalFirst: false,
    coins: coins + convertedCoins,
    pity: null,
    firstDiscovery,
    convertedCoins,
    unlockedRewards: unlocked,
    superSurprise: true,
  };
}

/**
 * 星星兑换上古神兽：扣更多星星，必得一只神话档神兽宝物，附超大额金币。
 * 优先给还没收集过的神兽，集齐后重复兑换折算金币。不消耗探险机会，不影响保底计数。
 */
export function exchangeMythicBeast(
  record: LearningRecord,
  rng: RandomSource = defaultRandom,
): JungleExplorationResult | null {
  const progress = ensureJungleProgress(record);
  const cost = beastExchangeCost(progress.beastExchangeCount ?? 0);
  if (record.starBalance < cost) return null;
  record.starBalance -= cost;
  progress.beastExchangeCount = (progress.beastExchangeCount ?? 0) + 1;

  // 优先未拥有的神兽，避免重复；全部拥有后随机一只折算金币
  const missing = MYTHIC_BEAST_IDS.filter((id) => !progress.treasureCollection[id]);
  const pool = missing.length > 0 ? missing : MYTHIC_BEAST_IDS;
  const id = pool[Math.floor(rng.next() * pool.length) % pool.length];
  const def = JUNGLE_TREASURES[id];
  const existing = progress.treasureCollection[id];
  let firstDiscovery = false;
  let convertedCoins = 0;
  if (existing) {
    existing.count += 1;
    convertedCoins = def.duplicateCoins;
  } else {
    progress.treasureCollection[id] = { count: 1, firstFoundAt: Date.now() };
    firstDiscovery = true;
  }
  const coins = randomInt(rng, BEAST_EXCHANGE_COINS[0], BEAST_EXCHANGE_COINS[1]) + (firstDiscovery ? def.firstBonus : 0);
  record.totalCoins += coins + convertedCoins;

  progress.totalExplorations += 1;
  progress.log.unshift({
    time: Date.now(),
    region: 5,
    spotId: 'starBeast',
    rewardType: 'specialTreasure',
    treasureId: id,
    animalId: null,
    coins: coins + convertedCoins,
  });
  progress.log = progress.log.slice(0, 50);
  const unlocked = evalAchievements(record);
  applyAchievementRewards(record, unlocked);

  return {
    explorationId: `jungle:beast:${Date.now().toString(36)}`,
    spotId: 'starBeast',
    region: 5,
    rewardType: 'specialTreasure',
    treasureId: id,
    treasureName: def.name,
    rarity: 'mythic',
    animalId: null,
    animalFirst: false,
    coins: coins + convertedCoins,
    pity: null,
    firstDiscovery,
    convertedCoins,
    unlockedRewards: unlocked,
    mythicBeast: true,
  };
}

/**
 * 预扣一次探险机会并写入 pendingExploration。奖励在此时确定并立即落盘，
 * 之后动画无论刷新还是中断，都不会改变奖励或重复发放。
 */
export function reserveExploration(
  record: LearningRecord,
  spotId: string,
  rng: RandomSource = defaultRandom,
): JunglePendingExploration | null {
  if (!canExplore(record)) return null;
  const spot = spotById(spotId);
  if (!spot) return null;
  const progress = ensureJungleProgress(record);
  const { type } = pickRewardType(rng);

  const pending: JunglePendingExploration = {
    explorationId: `jungle:${Date.now().toString(36)}-${Math.floor(rng.next() * 1e6).toString(36)}`,
    spotId,
    region: spot.region,
    rewardType: type,
    treasureId: null,
    rarity: null,
    animalId: null,
    coins: 0,
    pity: null,
    createdAt: Date.now(),
    committed: false,
  };

  if (type === 'coins') {
    pending.coins = randomInt(rng, COIN_REWARD[0], COIN_REWARD[1]);
  } else if (type === 'animal') {
    pending.animalId = pickAnimal(spotId, spot.region, rng);
    // 地点没有任何可用动物时，降级为宝物奖励，保证必有奖励
    if (!pending.animalId) {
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

  progress.explorationTokens -= 1;
  progress.pendingExploration = pending;
  return pending;
}

/** 探索动画结束后提交；幂等：committed 或没有 pending 时不重复发放 */
export function commitExploration(record: LearningRecord, rng: RandomSource = defaultRandom): JungleExplorationResult | null {
  const progress = ensureJungleProgress(record);
  const pending = progress.pendingExploration;
  if (!pending || pending.committed) return null;
  pending.committed = true;

  let coins = 0;
  let firstDiscovery = false;
  let convertedCoins = 0;
  let animalFirst = false;
  let treasureName = '';

  if (pending.rewardType === 'coins') {
    coins = pending.coins;
    record.totalCoins += coins;
  } else if (pending.rewardType === 'animal' && pending.animalId) {
    const id = pending.animalId;
    const existing = progress.animals[id];
    if (existing) {
      existing.count += 1;
      convertedCoins = DUPLICATE_ANIMAL_COINS;
      record.totalCoins += convertedCoins;
    } else {
      progress.animals[id] = { count: 1, firstFoundAt: Date.now() };
      animalFirst = true;
      coins = FIRST_ANIMAL_BONUS;
      record.totalCoins += coins;
    }
    treasureName = JUNGLE_ANIMALS[id].name;
  } else if (pending.treasureId) {
    const def = JUNGLE_TREASURES[pending.treasureId] ?? JUNGLE_TREASURES.magicLeaf;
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

  // 探索记录与地点次数
  progress.totalExplorations += 1;
  progress.spots[pending.spotId] = (progress.spots[pending.spotId] ?? 0) + 1;
  progress.log.unshift({
    time: pending.createdAt,
    region: pending.region,
    spotId: pending.spotId,
    rewardType: pending.rewardType,
    treasureId: pending.treasureId,
    animalId: pending.animalId,
    coins: coins + convertedCoins,
  });
  progress.log = progress.log.slice(0, 50);

  // 成就判定（区域勋章 / 动物阶段 / 终极成就）
  const unlocked = evalAchievements(record);
  applyAchievementRewards(record, unlocked);

  progress.pendingExploration = null;
  void rng;
  return {
    explorationId: pending.explorationId,
    spotId: pending.spotId,
    region: pending.region,
    rewardType: pending.rewardType,
    treasureId: pending.treasureId,
    treasureName,
    rarity: pending.rarity,
    animalId: pending.animalId,
    animalFirst,
    coins: coins + convertedCoins,
    pity: pending.pity,
    firstDiscovery,
    convertedCoins,
    unlockedRewards: unlocked,
  };
}

/** 刷新恢复：只要 pending 存在就能重建展示，不会再次随机 */
export function pendingExplorationResult(record: LearningRecord): JunglePendingExploration | null {
  return ensureJungleProgress(record).pendingExploration;
}

/** 供测试/展示：动物阶段奖励进度 */
export function animalMilestoneProgress(record: LearningRecord): { id: string; label: string; count: number; need: number; claimed: boolean }[] {
  const progress = ensureJungleProgress(record);
  const owned = Object.keys(progress.animals).length;
  return ANIMAL_MILESTONES.map((milestone) => ({
    id: milestone.id,
    label: milestone.label,
    count: owned,
    need: milestone.count,
    claimed: progress.claimedRewards.includes(milestone.id),
  }));
}

/** 终极成就进度 */
export function ultimateProgress(record: LearningRecord): { levels: number; treasures: number; animals: number; done: boolean } {
  const progress = ensureJungleProgress(record);
  const levels = progress.completedLevels.length;
  const treasures = Object.keys(progress.treasureCollection).length;
  const animals = Object.keys(progress.animals).length;
  return {
    levels, treasures, animals,
    done: levels >= ULTIMATE_REQUIREMENTS.levels
      && treasures >= ULTIMATE_REQUIREMENTS.treasures
      && animals >= ULTIMATE_REQUIREMENTS.animals,
  };
}
