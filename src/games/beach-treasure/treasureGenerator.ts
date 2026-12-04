import type { RandomSource } from '../../core/types';
import { randomInt, shuffle } from '../../math/random';
import {
  PITY_THRESHOLD,
  RARITY_FALLBACK,
  RARITY_ORDER,
  RARITY_PROBABILITIES,
  TREASURES,
  regionConfig,
} from './beachConfig';
import type { BeachProgress, Rarity, TreasureRoll } from './types';

function pickRarity(rng: RandomSource, noRareStreak: number): { rarity: Rarity; pity: boolean } {
  if (noRareStreak >= PITY_THRESHOLD) {
    // 第 9 次保底：在稀有及以上中按原概率比例重新归一
    const weights = RARITY_ORDER.slice(1).map((rarity) => RARITY_PROBABILITIES[rarity]);
    const total = weights.reduce((sum, value) => sum + value, 0);
    let roll = rng.next() * total;
    for (let index = 0; index < weights.length; index += 1) {
      roll -= weights[index];
      if (roll <= 0) return { rarity: RARITY_ORDER[index + 1], pity: true };
    }
    return { rarity: 'rare', pity: true };
  }
  let roll = rng.next();
  for (const rarity of RARITY_ORDER) {
    roll -= RARITY_PROBABILITIES[rarity];
    if (roll <= 0) return { rarity, pity: false };
  }
  return { rarity: 'common', pity: false };
}

/**
 * 每次挖宝必出一件宝物；区域池优先，不足时走全局兜底池。
 * 传入 progress 时启用「洗牌袋」：同一区域+稀有度的宝物在一个周期内各出一次，
 * 抽空后重新洗牌。这样普通宝物也不会长期集中在某一件上，而稀有度总概率保持不变。
 */
export function rollTreasure(
  region: number,
  rng: RandomSource,
  noRareStreak: number,
  progress?: BeachProgress,
): TreasureRoll {
  const { rarity, pity } = pickRarity(rng, noRareStreak);
  const regionTreasureIds = regionConfig(region).treasures.filter((id) => TREASURES[id]?.rarity === rarity);
  const pool = regionTreasureIds.length > 0 ? regionTreasureIds : RARITY_FALLBACK[rarity];

  let treasureId: string;
  if (progress) {
    const key = `${region}:${rarity}`;
    const stored = Array.isArray(progress.treasureBags[key])
      ? progress.treasureBags[key].filter((id) => pool.includes(id))
      : [];
    const bag = stored.length > 0 ? stored : shuffle(rng, pool);
    treasureId = bag.shift() ?? pool[0];
    progress.treasureBags[key] = bag;
  } else {
    // 兼容不传存档的旧调用：保持原先的独立随机行为
    treasureId = pool[Math.floor(rng.next() * pool.length) % pool.length];
  }

  const def = TREASURES[treasureId] ?? TREASURES[pool[0]];
  const coins = randomInt(rng, def.coins[0], def.coins[1]);
  return { def, rarity, coins, pityTriggered: pity };
}
