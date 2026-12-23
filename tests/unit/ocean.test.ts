import { describe, expect, it } from 'vitest';
import { createEmptyRecord, encodeSaveCode, decodeSaveCode, migrateRecord } from '../../src/services/storage';
import { SeededRandom } from '../../src/math/random';
import { OCEAN_LEVELS } from '../../src/games/ocean-adventure/oceanLevels';
import { generateOceanQuestions, validateOceanQuestion } from '../../src/games/ocean-adventure/questionGenerator';
import { commitOceanLevelCompletion, oceanStars, oceanStarCap } from '../../src/games/ocean-adventure/rewardEngine';
import {
  ensureOceanProgress, sanitizeOceanProgress, discoveredCreatureCount,
} from '../../src/games/ocean-adventure/progress';
import {
  OCEAN_CREATURES, OCEAN_SPOTS, OCEAN_TREASURES, TOTAL_OCEAN_TREASURES,
  TOTAL_OCEAN_CREATURES, EPIC_PITY_THRESHOLD, LEGENDARY_PITY_THRESHOLD,
  regionTreasurePool, spotsOfRegion, SHELL_EXCHANGE_COST,
} from '../../src/games/ocean-adventure/oceanConfig';
import {
  reserveDive, commitDive, canDive, exchangeWithShells, shellExchangeCost,
  canShellExchange,
} from '../../src/games/ocean-adventure/explorationEngine';
import { oceanTreasureArtSvg, oceanCreatureArtSvg, oceanSpotArtSvg } from '../../src/art/ocean-art';

function grantTokens(count: number): ReturnType<typeof createEmptyRecord> {
  const record = createEmptyRecord();
  const progress = ensureOceanProgress(record);
  progress.completedLevels.push('o-1');
  progress.diveTokens = count;
  return record;
}

describe('海底探险 - 50 关配置与出题', () => {
  it('恰好 50 关，每关 5 个蓝图，分 5 大区域', () => {
    expect(OCEAN_LEVELS).toHaveLength(50);
    for (const level of OCEAN_LEVELS) {
      expect(level.blueprints).toHaveLength(5);
      expect(level.region).toBeGreaterThanOrEqual(1);
      expect(level.region).toBeLessThanOrEqual(5);
    }
    expect(new Set(OCEAN_LEVELS.map((l) => l.region)).size).toBe(5);
  });

  it('生成题量可配置为 10 或 20，题目合法且场景为 ocean', () => {
    for (const count of [5, 10, 20]) {
      const questions = generateOceanQuestions(30, new SeededRandom(7), false, count);
      expect(questions).toHaveLength(count);
      for (const q of questions) {
        expect(q.scene).toBe('ocean');
        expect(validateOceanQuestion(q)).toBe(true);
        expect(q.options).toContain(q.answer);
        expect(q.answer).toBeGreaterThanOrEqual(0);
      }
    }
  });

  it('低龄模式不出乘除', () => {
    const questions = generateOceanQuestions(48, new SeededRandom(3), true, 20);
    for (const q of questions) {
      expect(['+', '-']).toContain(q.operator);
      expect(q.expression).not.toMatch(/[×÷]/);
    }
  });
});

describe('海底探险 - 通关奖励与幂等', () => {
  it('首次通关给潜水机会与金币，重复提交幂等', () => {
    const record = createEmptyRecord();
    const first = commitOceanLevelCompletion(record, 1, 'ocean:c1', 5, 3, 1000, 5, 5);
    expect(first.applied).toBe(true);
    expect(first.tokenGranted).toBe(true);
    expect(ensureOceanProgress(record).diveTokens).toBe(1);
    const coinsAfterFirst = record.totalCoins;
    const again = commitOceanLevelCompletion(record, 1, 'ocean:c2', 5, 3, 1000, 5, 5);
    expect(again.applied).toBe(false);
    expect(again.coins).toBe(0);
    expect(record.totalCoins).toBe(coinsAfterFirst);
    expect(ensureOceanProgress(record).diveTokens).toBe(2);
    const duplicate = commitOceanLevelCompletion(record, 1, 'ocean:c2', 5, 3, 1000, 5, 5);
    expect(duplicate.tokenGranted).toBe(false);
    expect(ensureOceanProgress(record).diveTokens).toBe(2);
  });

  it('评星按难度与题量：难度 1 满星 3，最难题满星 12', () => {
    expect(oceanStarCap(1, 5)).toBe(3);
    expect(oceanStarCap(1, 20)).toBe(5);
    expect(oceanStarCap(20, 5)).toBe(12);
    expect(oceanStarCap(99, 20)).toBe(12);
    expect(oceanStars(5, 5, 1)).toBe(3);
    expect(oceanStars(5, 5, 20)).toBe(12);
    expect(oceanStars(3, 5, 20)).toBe(7);
    expect(oceanStars(1, 5, 20)).toBe(1);
  });

  it('通关结算按关卡难度发放对应满星', () => {
    const record = createEmptyRecord();
    const result = commitOceanLevelCompletion(record, 50, 'ocean:h', 5, 3, 1000, 5, 5);
    expect(result.stars).toBe(12);
    expect(ensureOceanProgress(record).bestStars['o-50']).toBe(12);
  });
});

describe('海底探险 - 潜水探索与贝壳币兑换', () => {
  it('没有潜水机会不能潜水，有机会则必得奖励并扣机会', () => {
    const empty = createEmptyRecord();
    expect(canDive(empty)).toBe(false);
    expect(reserveDive(empty, 'r1s1', new SeededRandom(1))).toBeNull();
    const record = grantTokens(1);
    expect(canDive(record)).toBe(true);
    const pending = reserveDive(record, 'r1s1', new SeededRandom(1));
    expect(pending).not.toBeNull();
    expect(canDive(record)).toBe(false);
    const result = commitDive(record, new SeededRandom(1));
    expect(result).not.toBeNull();
    expect(ensureOceanProgress(record).shellCoins).toBeGreaterThanOrEqual(0);
  });

  it('潜水中断刷新后恢复奖励弹层，不重复抽奖', () => {
    const record = grantTokens(2);
    reserveDive(record, 'r1s2', new SeededRandom(5));
    expect(ensureOceanProgress(record).pendingDive).not.toBeNull();
    expect(commitDive(record, new SeededRandom(5))).not.toBeNull();
    expect(commitDive(record, new SeededRandom(5))).toBeNull();
  });

  it('贝壳币不足不能兑换，攒够必得指定宝物并扣贝壳币', () => {
    const record = createEmptyRecord();
    expect(shellExchangeCost()).toBe(SHELL_EXCHANGE_COST);
    const treasureId = Object.keys(OCEAN_TREASURES)[0];
    expect(canShellExchange(record)).toBe(false);
    expect(exchangeWithShells(record, treasureId, new SeededRandom(1))).toBeNull();
    const progress = ensureOceanProgress(record);
    progress.completedLevels.push('o-1');
    progress.shellCoins = SHELL_EXCHANGE_COST * 2;
    expect(canShellExchange(record)).toBe(true);
    const before = progress.shellCoins;
    const result = exchangeWithShells(record, treasureId, new SeededRandom(1));
    expect(result).not.toBeNull();
    expect(result?.shellExchange).toBe(true);
    expect(result?.treasureId).toBe(treasureId);
    expect(progress.shellCoins).toBe(before - SHELL_EXCHANGE_COST);
  });
});

describe('海底探险 - 配置完整性与美术', () => {
  it('20 件宝物独立图标，8 种生物，25 个潜水地点', () => {
    expect(TOTAL_OCEAN_TREASURES).toBe(20);
    expect(new Set(Object.values(OCEAN_TREASURES).map((t) => t.art)).size).toBe(20);
    expect(TOTAL_OCEAN_CREATURES).toBe(8);
    expect(Object.keys(OCEAN_CREATURES)).toHaveLength(8);
    expect(OCEAN_SPOTS).toHaveLength(25);
    for (let region = 1; region <= 5; region += 1) {
      expect(spotsOfRegion(region)).toHaveLength(5);
    }
  });

  it('每个区域每个稀有度都有宝物池', () => {
    for (let region = 1; region <= 5; region += 1) {
      for (const rarity of ['common', 'rare', 'epic', 'legendary'] as const) {
        expect(regionTreasurePool(region, rarity).length).toBeGreaterThan(0);
      }
    }
  });

  it('保底阈值合理', () => {
    expect(EPIC_PITY_THRESHOLD).toBeLessThan(LEGENDARY_PITY_THRESHOLD);
  });

  it('所有宝物、生物、地点图标都是 SVG', () => {
    for (const def of Object.values(OCEAN_TREASURES)) {
      expect(oceanTreasureArtSvg(def.art)).toContain('<svg');
    }
    for (const id of Object.keys(OCEAN_CREATURES)) {
      expect(oceanCreatureArtSvg(id)).toContain('<svg');
    }
    for (const spot of OCEAN_SPOTS) {
      expect(oceanSpotArtSvg(spot.art)).toContain('<svg');
    }
  });

  it('生物图鉴计数正确', () => {
    const record = createEmptyRecord();
    const progress = ensureOceanProgress(record);
    expect(discoveredCreatureCount(progress)).toBe(0);
    progress.creatures.clownfish = { count: 1, firstFoundAt: 1 };
    progress.creatures.turtle = { count: 2, firstFoundAt: 1 };
    expect(discoveredCreatureCount(progress)).toBe(2);
  });
});

describe('海底探险 - 存档兼容', () => {
  it('存档导出导入包含完整海底数据', () => {
    const record = createEmptyRecord();
    commitOceanLevelCompletion(record, 1, 'ocean:c1', 5, 3, 1000, 5, 5);
    const progress = ensureOceanProgress(record);
    progress.shellCoins = 42;
    const code = encodeSaveCode(record);
    const restored = decodeSaveCode(code);
    expect(restored.record).not.toBeNull();
    expect(restored.record!.oceanProgress?.completedLevels).toContain('o-1');
    expect(restored.record!.oceanProgress?.shellCoins).toBe(42);
  });

  it('脏档校验：12 星记录不被截断，题量缺失补默认', () => {
    const cleaned = sanitizeOceanProgress({
      bestStars: { 'o-1': 3, 'o-50': 12, 'o-99': 99 },
      oceanQuestionCount: 20,
    });
    expect(cleaned.bestStars['o-1']).toBe(3);
    expect(cleaned.bestStars['o-50']).toBe(12);
    expect(cleaned.bestStars['o-99']).toBe(12);
  });

  it('旧档迁移补齐海底字段，不影响旧资产', () => {
    const migrated = migrateRecord({
      totalCoins: 500,
      totalCarrots: 200,
      rabbitStyle: 'fox',
    });
    expect(migrated.totalCoins).toBe(500);
    expect(migrated.rabbitStyle).toBe('fox');
    expect(migrated.oceanProgress).toBeDefined();
    expect(migrated.oceanQuestionCount).toBe(10);
  });
});
