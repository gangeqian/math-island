import { describe, expect, it } from 'vitest';
import { createEmptyRecord } from '../../src/services/storage';
import { SeededRandom } from '../../src/math/random';
import { BEACH_LEVELS, QUESTIONS_PER_BEACH_LEVEL } from '../../src/games/beach-treasure/beachLevels';
import { generateBeachQuestions, validateBeachQuestion } from '../../src/games/beach-treasure/questionGenerator';
import { commitBeachLevelCompletion, beachStars } from '../../src/games/beach-treasure/rewardEngine';
import {
  createEmptyBeachProgress,
  ensureBeachProgress,
  grantRegionReward,
  regionComplete,
  regionUnlocked,
  sanitizeBeachProgress,
} from '../../src/games/beach-treasure/progress';
import { commitDig, reserveDig } from '../../src/games/beach-treasure/diggingEngine';
import { collectTreasure } from '../../src/games/beach-treasure/collectionEngine';
import { BEACH_REGIONS, RARITY_FALLBACK, TREASURES, regionConfig } from '../../src/games/beach-treasure/beachConfig';
import { treasureArtSvg } from '../../src/art/treasure-art';
import { rollTreasure } from '../../src/games/beach-treasure/treasureGenerator';

describe('沙滩挖宝 - 50 关配置', () => {
  it('恰好 50 关，每关 5 个蓝图且结构为 2 基础 + 1 进阶 + 1 应用 + 1 综合', () => {
    expect(BEACH_LEVELS).toHaveLength(50);
    for (const level of BEACH_LEVELS) {
      expect(level.blueprints).toHaveLength(QUESTIONS_PER_BEACH_LEVEL);
      expect(level.region).toBe(Math.floor((level.id - 1) / 10) + 1);
      expect(level.effortTier).toBeGreaterThanOrEqual(1);
      expect(level.effortTier).toBeLessThanOrEqual(8);
      expect(level.mappedDifficulty).toBeGreaterThanOrEqual(1);
      expect(level.mappedDifficulty).toBeLessThanOrEqual(20);
    }
  });

  it('每关生成 5 道题，答案、选项与提示均合法', () => {
    for (const level of BEACH_LEVELS) {
      const questions = generateBeachQuestions(level.id, new SeededRandom(level.id * 7919));
      expect(questions).toHaveLength(5);
      expect(new Set(questions.map((item) => item.id)).size).toBe(5);
      for (const question of questions) {
        expect(validateBeachQuestion(question)).toBe(true);
        expect(question.scene).toBe('beach');
        expect(question.knowledgePoint).toBeTruthy();
      }
    }
  });

  it('重复种子生成结果一致', () => {
    const a = generateBeachQuestions(7, new SeededRandom(12345));
    const b = generateBeachQuestions(7, new SeededRandom(12345));
    expect(a.map((q) => q.expression + (q.prompt ?? ''))).toEqual(b.map((q) => q.expression + (q.prompt ?? '')));
  });
});

describe('沙滩挖宝 - 通关与挖宝券', () => {
  it('首次通关发放金币与券，重复通关只补券不重复给金币', () => {
    const record = createEmptyRecord();
    const before = record.totalCoins;
    const first = commitBeachLevelCompletion(record, 1, 'beach:one', 5, 2, 1000, 5);
    expect(first.applied).toBe(true);
    expect(first.coins).toBe(regionConfig(1).coinsPerLevel + 5);
    expect(ensureBeachProgress(record).digTokens).toBe(1);

    const second = commitBeachLevelCompletion(record, 1, 'beach:two', 5, 2, 1000, 5);
    expect(second.applied).toBe(false);
    expect(second.coins).toBe(0);
    expect(second.digTokenGranted).toBe(true);
    expect(record.totalCoins).toBe(before + first.coins);
    expect(ensureBeachProgress(record).digTokens).toBe(2);
  });

  it('多关积累多张挖宝券', () => {
    const record = createEmptyRecord();
    for (let id = 1; id <= 5; id += 1) {
      commitBeachLevelCompletion(record, id, `beach:${id}`, 3, 1, 800, 5);
    }
    expect(ensureBeachProgress(record).digTokens).toBe(5);
  });

  it('星级按首次答对题数计算', () => {
    expect(beachStars(0)).toBe(1);
    expect(beachStars(2)).toBe(1);
    expect(beachStars(3)).toBe(2);
    expect(beachStars(4)).toBe(2);
    expect(beachStars(5)).toBe(3);
  });

  it('重复挑战已通关关卡也会发挖宝券，但金币和星星不重复', () => {
    const record = createEmptyRecord();
    const first = commitBeachLevelCompletion(record, 1, 'beach:run-1', 5, 3, 1000, 5);
    expect(first.applied).toBe(true);
    expect(first.digTokenGranted).toBe(true);
    const coinsAfterFirst = record.totalCoins;

    const second = commitBeachLevelCompletion(record, 1, 'beach:run-2', 3, 3, 1000, 5);
    expect(second.applied).toBe(false);
    expect(second.digTokenGranted).toBe(true);
    expect(second.coins).toBe(0);
    expect(record.totalCoins).toBe(coinsAfterFirst);
    expect(ensureBeachProgress(record).digTokens).toBe(2);
    expect(ensureBeachProgress(record).bestStars['b-1']).toBe(3);

    // 同一局重复提交仍然幂等
    const duplicate = commitBeachLevelCompletion(record, 1, 'beach:run-2', 3, 3, 1000, 5);
    expect(duplicate.digTokenGranted).toBe(false);
    expect(ensureBeachProgress(record).digTokens).toBe(2);
  });
});

describe('沙滩挖宝 - 沙坑与宝物', () => {
  it('没有券不能挖，有券时同一个坑可以反复挖', () => {
    const record = createEmptyRecord();
    expect(reserveDig(record, 'A1', new SeededRandom(1))).toBeNull();
    const progress = ensureBeachProgress(record);
    progress.completedLevels = ['b-1', 'b-2'];
    progress.digTokens = 2;
    const pending = reserveDig(record, 'A1', new SeededRandom(2));
    expect(pending).not.toBeNull();
    expect(ensureBeachProgress(record).digTokens).toBe(1);
    expect(ensureBeachProgress(record).pits.A1).toBe('digging');
    expect(reserveDig(record, 'A1', new SeededRandom(3))).toBeNull();

    const result = commitDig(record, new SeededRandom(4));
    expect(result?.committed).toBe(true);
    expect(ensureBeachProgress(record).pits.A1).toBe('reward-revealed');
    expect(commitDig(record, new SeededRandom(5))).toBeNull();

    // 挖过的坑仍可再挖，直到券用完
    const again = reserveDig(record, 'A1', new SeededRandom(6));
    expect(again).not.toBeNull();
    expect(ensureBeachProgress(record).digTokens).toBe(0);
    expect(ensureBeachProgress(record).pits.A1).toBe('digging');
  });

  it('未完成任何关卡时，即使存档残留挖宝券也不能挖', () => {
    const record = createEmptyRecord();
    ensureBeachProgress(record).digTokens = 3;
    expect(reserveDig(record, 'A1', new SeededRandom(9))).toBeNull();
    // 有通关记录后，重复挑战累积的券应保留；没有通关记录则清零
    const sanitized = sanitizeBeachProgress({ digTokens: 3, completedLevels: ['b-1'] });
    expect(sanitized.digTokens).toBe(3);
    expect(sanitizeBeachProgress({ digTokens: 3, completedLevels: [] }).digTokens).toBe(0);
  });

  it('每次挖宝必有奖励，重复宝物折算金币', () => {
    const record = createEmptyRecord();
    const def = TREASURES.shell;
    const first = collectTreasure(record, { def, rarity: 'common', coins: 3, pityTriggered: false }, new SeededRandom(1));
    const second = collectTreasure(record, { def, rarity: 'common', coins: 3, pityTriggered: false }, new SeededRandom(2));
    expect(first.firstDiscovery).toBe(true);
    expect(second.firstDiscovery).toBe(false);
    expect(second.convertedCoins).toBeGreaterThan(0);
  });

  it('连续 8 次普通后第 9 次保底稀有及以上', () => {
    for (let seed = 1; seed <= 20; seed += 1) {
      const roll = rollTreasure(1, new SeededRandom(seed), 8);
      expect(roll.rarity).not.toBe('common');
      expect(roll.pityTriggered).toBe(true);
    }
  });

  it('普通宝物按洗牌袋轮转，不会长期集中在某一件', () => {
    const progress = createEmptyBeachProgress();
    const commonPool = regionConfig(1).treasures.filter((id) => TREASURES[id]?.rarity === 'common');
    expect(commonPool.length).toBeGreaterThan(1);
    // 固定返回 0.01：pickRarity 恒出 common，便于单独观察普通宝物分布
    const alwaysCommon = { next: () => 0.01 };
    const ids: string[] = [];
    for (let i = 0; i < commonPool.length * 3; i += 1) {
      const roll = rollTreasure(1, alwaysCommon, 0, progress);
      expect(roll.rarity).toBe('common');
      ids.push(roll.def.id);
    }
    // 每个洗牌周期内，池内每件宝物恰好出现一次
    for (let start = 0; start + commonPool.length <= ids.length; start += commonPool.length) {
      const cycle = ids.slice(start, start + commonPool.length);
      expect(new Set(cycle).size).toBe(commonPool.length);
      for (const id of commonPool) expect(cycle).toContain(id);
    }
    const counts = commonPool.map((id) => ids.filter((item) => item === id).length);
    expect(Math.max(...counts) - Math.min(...counts)).toBeLessThanOrEqual(1);
  });

  it('轮转袋可持久化恢复，旧档与脏字段自动回落', () => {
    expect(sanitizeBeachProgress({ digTokens: 1 }).treasureBags).toEqual({});
    const restored = sanitizeBeachProgress({
      treasureBags: {
        '1:common': ['crab', 'shell', 'invalid', 'crab'],
        '9:common': ['coin'],
        broken: ['shell'],
      },
    });
    expect(restored.treasureBags).toEqual({ '1:common': ['crab', 'shell'] });
  });

  it('海洋动物宝物：图鉴配置合法且每张地图都能挖到动物', () => {
    const animals = ['crab', 'turtle', 'dolphinCharm', 'jellyfish', 'octopus', 'seahorse', 'whale'];
    for (const id of animals) {
      expect(TREASURES[id], `缺少动物宝物定义 ${id}`).toBeDefined();
      const def = TREASURES[id];
      expect(def.coins[1]).toBeGreaterThanOrEqual(def.coins[0]);
      expect(def.firstBonus).toBeGreaterThan(0);
    }
    const animalArt = new Set(animals.map((id) => TREASURES[id].art));
    expect(animalArt.size).toBe(animals.length); // 每种动物都有独立图标
    // 每个区域的宝物池都至少包含一种动物
    for (const region of BEACH_REGIONS) {
      const hasAnimal = region.treasures.some((id) => animals.includes(id));
      expect(hasAnimal, `${region.name} 没有动物宝物`).toBe(true);
      // 池内每个 id 都必须有定义（防止 colorPearl 这类笔误）
      for (const id of region.treasures) expect(TREASURES[id], `${region.name} 宝物 ${id} 未定义`).toBeDefined();
    }
    // 兜底池全部有效
    for (const ids of Object.values(RARITY_FALLBACK)) {
      for (const id of ids) expect(TREASURES[id], `兜底宝物 ${id} 未定义`).toBeDefined();
    }
  });

  it('全部宝物图标一一对应，不共用且都能渲染', () => {
    const defs = Object.values(TREASURES);
    const arts = defs.map((def) => def.art);
    expect(new Set(arts).size).toBe(defs.length); // 24 件宝物 24 个独立图标
    for (const def of defs) {
      const svg = treasureArtSvg(def.art);
      expect(svg.startsWith('<svg')).toBe(true);
      expect(svg).toContain('<defs>'); // 立体图标应包含渐变定义
      expect(svg.length).toBeGreaterThan(150);
    }
  });

  it('自由选关：所有区域从一开始就开放，完成条件独立统计', () => {
    const progress = createEmptyBeachProgress();
    for (let region = 1; region <= 5; region += 1) expect(regionUnlocked(progress, region)).toBe(true);
    expect(regionComplete(progress, 1)).toBe(false);
    for (let id = 1; id <= 10; id += 1) progress.completedLevels.push(`b-${id}`);
    for (let index = 1; index <= 10; index += 1) progress.pits[`A${index}`] = 'reward-revealed';
    expect(regionComplete(progress, 1)).toBe(true);
  });

  it('区域奖励幂等', () => {
    const record = createEmptyRecord();
    const progress = ensureBeachProgress(record);
    for (let id = 1; id <= 10; id += 1) progress.completedLevels.push(`b-${id}`);
    for (let index = 1; index <= 10; index += 1) progress.pits[`A${index}`] = 'reward-revealed';
    expect(grantRegionReward(record, 1, 'hat:shell', '贝壳帽子')).toBe(true);
    expect(grantRegionReward(record, 1, 'hat:shell', '贝壳帽子')).toBe(false);
    expect(record.ownedAccessories.filter((item) => item.slot === 'hat')).toHaveLength(1);
  });
});

describe('沙滩挖宝 - 存档兼容', () => {
  it('旧档缺 beachProgress 时自动创建默认值', () => {
    const record = createEmptyRecord();
    expect(record.beachProgress).toBeDefined();
    expect(record.beachProgress?.digTokens).toBe(0);
    expect(sanitizeBeachProgress(undefined).completedLevels).toEqual([]);
  });

  it('非法沙坑状态回落，不抛错', () => {
    const progress = sanitizeBeachProgress({ pits: { A1: 'not-a-state', A2: 'dug' }, digTokens: -5 });
    expect(progress.pits.A1).toBe('available');
    expect(progress.pits.A2).toBe('dug');
    expect(progress.digTokens).toBe(0);
  });

  it('低龄模式默认开启，旧档缺字段按开启处理', () => {
    expect(createEmptyBeachProgress().lowAgeMode).toBe(true);
    expect(sanitizeBeachProgress({}).lowAgeMode).toBe(true);
    expect(sanitizeBeachProgress({ lowAgeMode: false }).lowAgeMode).toBe(false);
  });
});

describe('沙滩挖宝 - 低龄模式出题', () => {
  const mulDivKP = ['mul6', 'mul10', 'mulDiv', 'mixSimple', 'mix200', 'beachMulConcept', 'beachAverage', 'beachDivision'];

  it('低龄模式下 50 关都不出现乘除号', () => {
    for (const level of BEACH_LEVELS) {
      const questions = generateBeachQuestions(level.id, new SeededRandom(level.id * 31), true);
      expect(questions).toHaveLength(5);
      for (const q of questions) {
        expect(validateBeachQuestion(q, 200)).toBe(true);
        expect(q.expression).not.toMatch(/[×÷]/);
        expect(mulDivKP).not.toContain(q.knowledgePoint);
      }
    }
  });

  it('高关卡的低龄模式用三数加减混合维持难度', () => {
    let chainMixCount = 0;
    for (let id = 31; id <= 50; id += 1) {
      const questions = generateBeachQuestions(id, new SeededRandom(id * 17), true);
      chainMixCount += questions.filter((q) => q.knowledgePoint === 'beachChainMix').length;
    }
    expect(chainMixCount).toBeGreaterThan(20);
  });

  it('关闭低龄模式时乘除题恢复', () => {
    let mulDivCount = 0;
    for (let id = 27; id <= 50; id += 1) {
      const questions = generateBeachQuestions(id, new SeededRandom(id * 13), false);
      mulDivCount += questions.filter((q) => q.expression.includes('×') || q.expression.includes('÷')).length;
    }
    expect(mulDivCount).toBeGreaterThan(20);
  });

  it('低龄模式每一关加减法都大致各半', () => {
    for (let id = 1; id <= 30; id += 1) {
      const questions = generateBeachQuestions(id, new SeededRandom(id * 7717), true);
      let add = 0;
      let sub = 0;
      for (const q of questions) {
        const ops = q.expression.match(/[+\-]/g) ?? [];
        if (ops.length === 1) {
          if (ops[0] === '+') add += 1;
          else sub += 1;
        }
      }
      const total = add + sub;
      if (total === 0) continue;
      expect(sub / total, `第 ${id} 关减法占比过低`).toBeGreaterThanOrEqual(0.3);
      expect(sub / total, `第 ${id} 关减法占比过高`).toBeLessThanOrEqual(0.7);
    }
  });
});

describe('沙滩挖宝 - 可选题量与评星', () => {
  it('可生成 10 题和 20 题，题目合法且 id 唯一', () => {
    for (const count of [10, 20] as const) {
      const questions = generateBeachQuestions(5, new SeededRandom(777), true, count);
      expect(questions).toHaveLength(count);
      expect(new Set(questions.map((q) => q.id)).size).toBe(count);
      for (const q of questions) expect(validateBeachQuestion(q)).toBe(true);
    }
  });

  it('评星按答对比例与题量计算：难度 1 下 10 题满星 4、20 题满星 5', () => {
    expect(beachStars(10, 10)).toBe(4);
    expect(beachStars(7, 10)).toBe(2);
    expect(beachStars(5, 10)).toBe(1);
    expect(beachStars(20, 20)).toBe(5);
    expect(beachStars(12, 20)).toBe(3);
    expect(beachStars(11, 20)).toBe(1);
  });

  it('20 题首次通关仍只给 1 次挖宝机会', () => {
    const record = createEmptyRecord();
    const result = commitBeachLevelCompletion(record, 1, 'c1', 20, 30, 5000, 20, 20);
    expect(result.stars).toBe(5);
    expect(result.digTokenGranted).toBe(true);
    expect(ensureBeachProgress(record).digTokens).toBe(1);
  });
});
