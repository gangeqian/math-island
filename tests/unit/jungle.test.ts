import { describe, expect, it } from 'vitest';
import { createEmptyRecord, encodeSaveCode, decodeSaveCode, migrateRecord } from '../../src/services/storage';
import { SeededRandom } from '../../src/math/random';
import { JUNGLE_LEVELS, QUESTIONS_PER_JUNGLE_LEVEL } from '../../src/games/jungle-adventure/jungleLevels';
import { generateJungleQuestions, validateJungleQuestion } from '../../src/games/jungle-adventure/questionGenerator';
import { commitJungleLevelCompletion, jungleStars } from '../../src/games/jungle-adventure/rewardEngine';
import {
  ensureJungleProgress, evalAchievements, applyAchievementRewards,
  regionLevelsComplete, sanitizeJungleProgress, discoveredAnimalCount,
} from '../../src/games/jungle-adventure/progress';
import {
  JUNGLE_ANIMALS, JUNGLE_SPOTS, JUNGLE_TREASURES, TOTAL_JUNGLE_TREASURES,
  TOTAL_JUNGLE_ANIMALS, EPIC_PITY_THRESHOLD, LEGENDARY_PITY_THRESHOLD,
  regionTreasurePool, spotsOfRegion,
} from '../../src/games/jungle-adventure/jungleConfig';
import { pickTreasure, reserveExploration, commitExploration, canExplore } from '../../src/games/jungle-adventure/explorationEngine';
import { jungleTreasureArtSvg, jungleAnimalArtSvg, jungleSpotArtSvg } from '../../src/art/jungle-art';

function grantTokens(count: number) {
  const record = createEmptyRecord();
  const progress = ensureJungleProgress(record);
  // 先造一条通关记录，避免存档校验把券清零
  progress.completedLevels.push('j-1');
  progress.explorationTokens = count;
  return record;
}

describe('丛林探险 - 50 关配置与出题', () => {
  it('恰好 50 关，每关 5 个蓝图，分 5 大区域', () => {
    expect(JUNGLE_LEVELS).toHaveLength(50);
    for (const level of JUNGLE_LEVELS) {
      expect(level.blueprints).toHaveLength(QUESTIONS_PER_JUNGLE_LEVEL);
      expect(level.region).toBe(Math.floor((level.id - 1) / 10) + 1);
      expect(level.mappedDifficulty).toBeGreaterThanOrEqual(1);
      expect(level.mappedDifficulty).toBeLessThanOrEqual(20);
    }
  });

  it('每关生成 5 道题，答案、选项与提示均合法', () => {
    for (const level of JUNGLE_LEVELS) {
      const questions = generateJungleQuestions(level.id, new SeededRandom(level.id * 7919));
      expect(questions).toHaveLength(5);
      expect(new Set(questions.map((item) => item.id)).size).toBe(5);
      for (const question of questions) {
        expect(validateJungleQuestion(question)).toBe(true);
        expect(question.scene).toBe('jungle');
      }
    }
  });

  it('低龄模式默认开启，所有关卡都不出现乘除', () => {
    for (const level of JUNGLE_LEVELS) {
      const questions = generateJungleQuestions(level.id, new SeededRandom(level.id * 104729), true);
      for (const question of questions) {
        expect(question.operator).not.toBe('×');
        expect(question.operator).not.toBe('÷');
        expect(question.expression).not.toMatch(/[×÷]/);
      }
    }
  });

  it('低龄模式每一关加减法都大致各半，不再明显偏加法', () => {
    // 逐关检查：每关两数运算题里，减法占比需落在 30%~70%，避免某些关清一色加法
    for (let levelId = 1; levelId <= 30; levelId += 1) {
      const questions = generateJungleQuestions(levelId, new SeededRandom(levelId * 7717), true);
      let add = 0;
      let sub = 0;
      for (const q of questions) {
        const ops = q.expression.match(/[+\-]/g) ?? [];
        // 只统计两数运算题（单运算符），三数混合不计入
        if (ops.length === 1) {
          if (ops[0] === '+') add += 1;
          else sub += 1;
        }
      }
      const total = add + sub;
      if (total === 0) continue;
      expect(sub / total, `第 ${levelId} 关减法占比过低`).toBeGreaterThanOrEqual(0.3);
      expect(sub / total, `第 ${levelId} 关减法占比过高`).toBeLessThanOrEqual(0.7);
    }
    // 整体也保持均衡
    let add = 0;
    let sub = 0;
    for (let levelId = 1; levelId <= 30; levelId += 1) {
      for (const seed of [1, 2, 3, 4, 5]) {
        const questions = generateJungleQuestions(levelId, new SeededRandom(levelId * 7717 + seed), true);
        for (const q of questions) {
          const ops = q.expression.match(/[+\-]/g) ?? [];
          if (ops.length === 1) {
            if (ops[0] === '+') add += 1;
            else sub += 1;
          }
        }
      }
    }
    const total = add + sub;
    expect(sub / total).toBeGreaterThan(0.4);
    expect(sub / total).toBeLessThan(0.6);
  });

  it('高关卡低龄模式含三个数加减混合', () => {
    let found = false;
    for (let levelId = 31; levelId <= 50 && !found; levelId += 1) {
      for (let seed = 1; seed <= 40 && !found; seed += 1) {
        const questions = generateJungleQuestions(levelId, new SeededRandom(seed * 91), true);
        if (questions.some((q) => (q.expression.match(/[+\-]/g) ?? []).length === 2)) found = true;
      }
    }
    expect(found).toBe(true);
  });

  it('评星规则：5 题三星，3-4 二星，其余一星', () => {
    expect(jungleStars(5)).toBe(3);
    expect(jungleStars(3)).toBe(2);
    expect(jungleStars(1)).toBe(1);
  });
});

describe('丛林探险 - 通关机会与幂等', () => {
  it('首次通关发放 1 次机会和金币', () => {
    const record = createEmptyRecord();
    const before = record.totalCoins;
    const first = commitJungleLevelCompletion(record, 1, 'jungle:a', 5, 3, 1000, 5);
    expect(first.applied).toBe(true);
    expect(first.tokenGranted).toBe(true);
    expect(first.coins).toBeGreaterThan(0);
    expect(ensureJungleProgress(record).explorationTokens).toBe(1);
    expect(record.totalCoins).toBeGreaterThan(before);
  });

  it('重复挑战已通关关卡再次获得 1 次机会，但金币不重复', () => {
    const record = createEmptyRecord();
    commitJungleLevelCompletion(record, 1, 'jungle:a', 5, 3, 1000, 5);
    const coinsAfterFirst = record.totalCoins;
    const second = commitJungleLevelCompletion(record, 1, 'jungle:b', 5, 3, 1000, 5);
    expect(second.applied).toBe(false);
    expect(second.tokenGranted).toBe(true);
    expect(ensureJungleProgress(record).explorationTokens).toBe(2);
    expect(record.totalCoins).toBe(coinsAfterFirst);
  });

  it('同一 challengeId 重复提交完全幂等', () => {
    const record = createEmptyRecord();
    commitJungleLevelCompletion(record, 1, 'jungle:same', 5, 3, 1000, 5);
    const coins = record.totalCoins;
    const again = commitJungleLevelCompletion(record, 1, 'jungle:same', 5, 3, 1000, 5);
    expect(again.applied).toBe(false);
    expect(again.tokenGranted).toBe(false);
    expect(again.carrots).toBe(0);
    expect(ensureJungleProgress(record).explorationTokens).toBe(1);
    expect(record.totalCoins).toBe(coins);
  });
});

describe('丛林探险 - 奖励抽取与保底', () => {
  it('每次探索必得奖励', () => {
    for (let seed = 1; seed <= 40; seed += 1) {
      const record = grantTokens(1);
      const pending = reserveExploration(record, 'r1s1', new SeededRandom(seed));
      expect(pending).not.toBeNull();
      expect(canExplore(record)).toBe(false); // 已预扣
      const result = commitExploration(record, new SeededRandom(seed));
      expect(result).not.toBeNull();
      const hasReward = result!.coins > 0 || result!.treasureId !== null || result!.animalId !== null;
      expect(hasReward).toBe(true);
    }
  });

  it('没有机会时无法探索', () => {
    const record = createEmptyRecord();
    expect(reserveExploration(record, 'r1s1', new SeededRandom(1))).toBeNull();
  });

  it('连续点击（重复提交）不重复扣除机会或发奖', () => {
    const record = grantTokens(3);
    reserveExploration(record, 'r1s2', new SeededRandom(7));
    const first = commitExploration(record, new SeededRandom(7));
    const coins = record.totalCoins;
    const tokens = ensureJungleProgress(record).explorationTokens;
    const second = commitExploration(record, new SeededRandom(7));
    expect(second).toBeNull();
    expect(record.totalCoins).toBe(coins);
    expect(ensureJungleProgress(record).explorationTokens).toBe(tokens);
    expect(first).not.toBeNull();
  });

  it('史诗保底：连续 10 次未出史诗及以上，第 11 次至少史诗', () => {
    for (let seed = 1; seed <= 20; seed += 1) {
      const record = createEmptyRecord();
      ensureJungleProgress(record).noEpicStreak = EPIC_PITY_THRESHOLD;
      ensureJungleProgress(record).noLegendaryStreak = 0;
      const pick = pickTreasure(record, 1, 'treasure', new SeededRandom(seed));
      expect(['epic', 'legendary']).toContain(pick.rarity);
      expect(pick.pity).not.toBeNull();
    }
  });

  it('传说保底：连续 25 次未出传说，第 26 次必传说', () => {
    for (let seed = 1; seed <= 20; seed += 1) {
      const record = createEmptyRecord();
      ensureJungleProgress(record).noLegendaryStreak = LEGENDARY_PITY_THRESHOLD;
      const pick = pickTreasure(record, 1, 'treasure', new SeededRandom(seed));
      expect(pick.rarity).toBe('legendary');
      expect(pick.pity).toBe('legendary');
    }
  });

  it('动物与金币奖励不触碰宝物保底计数', () => {
    // 动物：直接构造 pending 验证 commit 不改保底计数
    const record = grantTokens(2);
    const progress = ensureJungleProgress(record);
    progress.noEpicStreak = 3;
    progress.noLegendaryStreak = 6;
    progress.pendingExploration = {
      explorationId: 'jungle:animal', spotId: 'r1s1', region: 1, rewardType: 'animal',
      treasureId: null, rarity: null, animalId: 'monkey', coins: 0, pity: null,
      createdAt: Date.now(), committed: false,
    };
    commitExploration(record);
    expect(progress.noEpicStreak).toBe(3);
    expect(progress.noLegendaryStreak).toBe(6);
    // 金币：同样不触碰
    progress.pendingExploration = {
      explorationId: 'jungle:coins', spotId: 'r1s2', region: 1, rewardType: 'coins',
      treasureId: null, rarity: null, animalId: null, coins: 25, pity: null,
      createdAt: Date.now(), committed: false,
    };
    commitExploration(record);
    expect(progress.noEpicStreak).toBe(3);
    expect(progress.noLegendaryStreak).toBe(6);
  });

  it('洗牌袋：同一区域稀有度一个周期内不重复，抽空后重洗', () => {
    const record = createEmptyRecord();
    const progress = ensureJungleProgress(record);
    const pool = regionTreasurePool(1, 'rare');
    const seen: string[] = [];
    for (let i = 0; i < pool.length; i += 1) {
      const pick = pickTreasure(record, 1, 'rareTreasure', new SeededRandom(i * 13 + 1));
      // rareTreasure 类型下限为 rare，可能出更高稀有度，这里只校验同稀有度袋的不重复
      if (pick.rarity === 'rare') seen.push(pick.treasureId);
    }
    expect(new Set(seen).size).toBe(seen.length);
    expect(Object.keys(progress.treasureBags).length).toBeGreaterThan(0);
  });
});

describe('丛林探险 - 动物地点限制与图鉴', () => {
  it('动物只在允许的区域与地点出现', () => {
    for (let seed = 1; seed <= 300; seed += 1) {
      const record = grantTokens(1);
      const pending = reserveExploration(record, 'r3s1', new SeededRandom(seed));
      if (pending!.rewardType === 'animal' && pending!.animalId) {
        const animal = JUNGLE_ANIMALS[pending!.animalId];
        expect(animal.allowedRegions).toContain(3);
        const spot = JUNGLE_SPOTS.find((s) => s.id === 'r3s1')!;
        expect(spot.animals).toContain(pending!.animalId);
      }
    }
  });

  it('首次发现动物加入图鉴并给额外金币；重复动物折算金币', () => {
    const record = grantTokens(2);
    const progress = ensureJungleProgress(record);
    // 手动注入 pending 模拟抽到 monkey
    progress.pendingExploration = {
      explorationId: 'jungle:test1', spotId: 'r1s1', region: 1, rewardType: 'animal',
      treasureId: null, rarity: null, animalId: 'monkey', coins: 0, pity: null,
      createdAt: Date.now(), committed: false,
    };
    const first = commitExploration(record);
    expect(first!.animalFirst).toBe(true);
    expect(progress.animals.monkey?.count).toBe(1);
    expect(discoveredAnimalCount(progress)).toBe(1);
    const coinsAfterFirst = record.totalCoins;
    progress.pendingExploration = {
      explorationId: 'jungle:test2', spotId: 'r1s1', region: 1, rewardType: 'animal',
      treasureId: null, rarity: null, animalId: 'monkey', coins: 0, pity: null,
      createdAt: Date.now(), committed: false,
    };
    const second = commitExploration(record);
    expect(second!.animalFirst).toBe(false);
    expect(second!.convertedCoins).toBe(50);
    expect(progress.animals.monkey?.count).toBe(2);
    expect(discoveredAnimalCount(progress)).toBe(1);
    expect(record.totalCoins).toBeGreaterThan(coinsAfterFirst);
  });

  it('首次获得宝物加入图鉴；重复宝物折算金币', () => {
    const record = grantTokens(2);
    const progress = ensureJungleProgress(record);
    progress.pendingExploration = {
      explorationId: 'jungle:t1', spotId: 'r1s1', region: 1, rewardType: 'treasure',
      treasureId: 'magicLeaf', rarity: 'common', coins: 0, animalId: null, pity: null,
      createdAt: Date.now(), committed: false,
    };
    const first = commitExploration(record);
    expect(first!.firstDiscovery).toBe(true);
    expect(progress.treasureCollection.magicLeaf.count).toBe(1);
    const coins = record.totalCoins;
    progress.pendingExploration = {
      explorationId: 'jungle:t2', spotId: 'r1s1', region: 1, rewardType: 'treasure',
      treasureId: 'magicLeaf', rarity: 'common', coins: 0, animalId: null, pity: null,
      createdAt: Date.now(), committed: false,
    };
    const second = commitExploration(record);
    expect(second!.firstDiscovery).toBe(false);
    expect(second!.convertedCoins).toBe(JUNGLE_TREASURES.magicLeaf.duplicateCoins);
    expect(progress.treasureCollection.magicLeaf.count).toBe(2);
    expect(record.totalCoins).toBeGreaterThan(coins);
  });
});

describe('丛林探险 - 成就与存档', () => {
  it('区域勋章首次通关全部 10 关发放一次', () => {
    const record = createEmptyRecord();
    const progress = ensureJungleProgress(record);
    for (let i = 1; i <= 10; i += 1) progress.completedLevels.push(`j-${i}`);
    expect(regionLevelsComplete(progress, 1)).toBe(true);
    const unlocked = evalAchievements(record);
    expect(unlocked).toContain('jungle:forest');
    expect(progress.medals).toContain('森林守护者');
    expect(evalAchievements(record)).not.toContain('jungle:forest');
  });

  it('终极成就：50 关 + 40 宝物 + 8 动物', () => {
    const record = createEmptyRecord();
    const progress = ensureJungleProgress(record);
    for (let i = 1; i <= 50; i += 1) progress.completedLevels.push(`j-${i}`);
    for (const id of Object.keys(JUNGLE_TREASURES).slice(0, 40)) {
      progress.treasureCollection[id] = { count: 1, firstFoundAt: Date.now() };
    }
    for (const id of Object.keys(JUNGLE_ANIMALS)) {
      progress.animals[id as keyof typeof progress.animals] = { count: 1, firstFoundAt: Date.now() };
    }
    const unlocked = evalAchievements(record);
    applyAchievementRewards(record, unlocked);
    expect(unlocked).toContain('jungle:legend');
    expect(progress.titles).toContain('丛林传奇探险家');
  });

  it('旧档缺少 jungleProgress 自动补空档', () => {
    const migrated = migrateRecord({ totalCoins: 100, completedLevels: ['1-1'] });
    expect(migrated.jungleProgress).toBeDefined();
    expect(migrated.jungleProgress!.explorationTokens).toBe(0);
    expect(migrated.jungleProgress!.lowAgeMode).toBe(true);
  });

  it('脏档校验：无通关记录时探险券清零，非法宝物 id 被过滤', () => {
    const cleaned = sanitizeJungleProgress({
      explorationTokens: 5,
      completedLevels: [],
      treasureCollection: { fake: { count: 1 } },
      treasureBags: { '1:common': ['fake', 'magicLeaf'] },
    });
    expect(cleaned.explorationTokens).toBe(0);
    expect(cleaned.treasureCollection.fake).toBeUndefined();
    expect(cleaned.treasureBags['1:common']).toEqual(['magicLeaf']);
  });

  it('存档导出导入包含完整丛林数据', () => {
    const record = createEmptyRecord();
    const progress = ensureJungleProgress(record);
    progress.completedLevels.push('j-1', 'j-2');
    progress.explorationTokens = 3;
    progress.treasureCollection.magicLeaf = { count: 1, firstFoundAt: 123 };
    progress.animals.monkey = { count: 1, firstFoundAt: 123 };
    const code = encodeSaveCode(record);
    const decoded = decodeSaveCode(code);
    expect(decoded.record).not.toBeNull();
    expect(decoded.record!.jungleProgress!.explorationTokens).toBe(3);
    expect(decoded.record!.jungleProgress!.treasureCollection.magicLeaf.count).toBe(1);
    expect(decoded.record!.jungleProgress!.animals.monkey?.count).toBe(1);
  });
});

describe('丛林探险 - 美术资源', () => {
  it('42 件宝物各有独立图标且可渲染', () => {
    const ids = Object.keys(JUNGLE_TREASURES);
    expect(ids).toHaveLength(TOTAL_JUNGLE_TREASURES);
    const arts = ids.map((id) => JUNGLE_TREASURES[id].art);
    expect(new Set(arts).size).toBe(arts.length);
    for (const art of arts) {
      const svg = jungleTreasureArtSvg(art);
      expect(svg).toContain('<svg');
      expect(svg.length).toBeGreaterThan(100);
    }
  });

  it('8 只动物与探索地点均可渲染', () => {
    expect(TOTAL_JUNGLE_ANIMALS).toBe(8);
    for (const id of Object.keys(JUNGLE_ANIMALS)) {
      expect(jungleAnimalArtSvg(id as keyof typeof JUNGLE_ANIMALS)).toContain('<svg');
    }
    for (const spot of JUNGLE_SPOTS) {
      expect(jungleSpotArtSvg(spot.art)).toContain('<svg');
    }
  });

  it('每个区域都有 5 个以上探索地点', () => {
    for (let region = 1; region <= 5; region += 1) {
      expect(spotsOfRegion(region).length).toBeGreaterThanOrEqual(5);
    }
  });
});
