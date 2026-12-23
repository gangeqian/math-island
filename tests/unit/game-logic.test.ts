import { beforeAll, describe, expect, it, vi } from 'vitest';
import { StateMachine } from '../../src/core/state-machine';
import type { DifficultyLevel, QuestionAttempt } from '../../src/core/types';
import {
  applyLevelCompletion,
  averageActiveSeconds,
  calculateCarrotReward,
  createChallengeId,
  REWARD_ALGORITHM_VERSION,
  REWARD_MATRIX,
  speedTierFor,
  summarizeLevel,
  validateRewardMatrix,
  COIN_PENALTY_PER_WRONG,
  CARROT_PENALTY_PER_WRONG,
} from '../../src/services/rewards';
import { SeededRandom } from '../../src/math/random';
import { effortTierFor } from '../../src/math/difficulty';
import { buyStyle } from '../../src/services/customization';
import { clearRecord, createEmptyRecord, loadRecord, migrateRecord, saveRecord, SAVE_VERSION } from '../../src/services/storage';
import {
  ACCESSORY_COLORS,
  ACCESSORY_SLOTS,
  CARROTS_PER_CHEST,
  carrotsToNextChest,
  chestProgressPercent,
  CORE_SLOTS,
  EXTRA_SLOTS,
  equipOption,
  generateChestOptions,
  ownedKey,
  pendingChestCount,
  treasureChestCount,
} from '../../src/services/chest';

const store = new Map<string, string>();

beforeAll(() => {
  vi.stubGlobal('window', {
    setTimeout: (handler: () => void, delay: number) => setTimeout(handler, delay) as unknown as number,
    clearTimeout: (id: number) => clearTimeout(id),
  });
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => { store.set(key, value); },
    removeItem: (key: string) => { store.delete(key); },
  });
});

function makeAttempt(firstTryCorrect: boolean, wrongCount = 0): QuestionAttempt {
  return {
    questionId: 'q1',
    knowledgePoint: 'add20Carry',
    firstTryCorrect,
    wrongCount,
    usedHint: wrongCount >= 2,
    difficulty: 4,
    expression: '8 + 7',
    answer: 15,
    timestamp: Date.now(),
  };
}

describe('游戏状态机', () => {
  it('只允许规定的状态转换', () => {
    const machine = new StateMachine();
    expect(machine.state).toBe('MENU');
    expect(machine.canTransition('QUESTION')).toBe(false);
    expect(machine.transition('LEVEL_SELECT')).toBe(true);
    expect(machine.transition('QUESTION')).toBe(true);
    expect(machine.transition('WRONG_FEEDBACK')).toBe(true);
    expect(machine.transition('HINT')).toBe(true);
    expect(machine.transition('QUESTION')).toBe(true);
    expect(machine.transition('TIMEOUT_FEEDBACK')).toBe(true);
    expect(machine.transition('QUESTION')).toBe(true);
    expect(machine.transition('CORRECT_ANIMATION')).toBe(true);
    expect(machine.transition('REWARD_COMMIT')).toBe(true);
    expect(machine.transition('RESULT')).toBe(true);
  });

  it('答错后经提示回到原题：WRONG_FEEDBACK → HINT → QUESTION', () => {
    const machine = new StateMachine();
    machine.transition('LEVEL_SELECT');
    machine.transition('QUESTION');
    machine.transition('WRONG_FEEDBACK');
    expect(machine.transition('HINT')).toBe(true);
    expect(machine.transition('QUESTION')).toBe(true);
  });

  it('超时后回到原题继续作答：TIMEOUT_FEEDBACK → QUESTION', () => {
    const machine = new StateMachine();
    machine.transition('LEVEL_SELECT');
    machine.transition('QUESTION');
    machine.transition('TIMEOUT_FEEDBACK');
    expect(machine.transition('QUESTION')).toBe(true);
    expect(machine.transition('WRONG_FEEDBACK')).toBe(true);
    expect(machine.transition('QUESTION')).toBe(true);
  });

  it('状态切换会取消未完成的动画回调', () => {
    vi.useFakeTimers();
    const machine = new StateMachine();
    machine.transition('LEVEL_SELECT');
    machine.transition('QUESTION');
    let fired = false;
    machine.schedule(() => { fired = true; }, 500);
    machine.transition('MENU');
    vi.advanceTimersByTime(800);
    expect(fired).toBe(false);
    vi.useRealTimers();
  });

  it('监听器可取消订阅', () => {
    const machine = new StateMachine();
    let calls = 0;
    const unsubscribe = machine.onTransition(() => { calls += 1; });
    machine.transition('LEVEL_SELECT');
    unsubscribe();
    machine.transition('MENU');
    expect(calls).toBe(1);
  });
});

describe('金币与星星奖励', () => {
  it('首次答对五题的奖励为 20 金币和 4 星（难度 4 满星 4）', () => {
    const record = createEmptyRecord();
    const attempts = Array.from({ length: 5 }, () => makeAttempt(true));
    const summary = summarizeLevel(record, 4, 1, attempts, 'c1', 0, 5);
    expect(summary.firstCompletion).toBe(true);
    expect(summary.coinsEarned).toBe(20);
    expect(summary.stars).toBe(4);
    expect(summary.accuracy).toBe(100);
  });

  it('重复通关不再发放首次奖励', () => {
    const record = createEmptyRecord();
    const attempts = Array.from({ length: 5 }, () => makeAttempt(true));
    const first = summarizeLevel(record, 4, 1, attempts, 'c1', 0, 5);
    applyLevelCompletion(record, 4, 1, first, 0, 5);
    const again = summarizeLevel(record, 4, 1, attempts, 'c2', 0, 5);
    expect(again.firstCompletion).toBe(false);
    expect(again.coinsEarned).toBe(15);
    expect(record.totalCoins).toBe(5);
  });

  it('星星按 90% 满星、70% 七成星、其余一星', () => {
    const record = createEmptyRecord();
    // 难度 4、5 题满星 4
    const five = Array.from({ length: 5 }, () => makeAttempt(true));
    expect(summarizeLevel(record, 4, 1, five, 's3', 0, 5).stars).toBe(4);
    const fourOfFive = [...Array.from({ length: 4 }, () => makeAttempt(true)), makeAttempt(false, 1)];
    expect(summarizeLevel(record, 4, 1, fourOfFive, 's2', 0, 5).stars).toBe(3);
    const twoOfFive = [...Array.from({ length: 2 }, () => makeAttempt(true)), ...Array.from({ length: 3 }, () => makeAttempt(false, 1))];
    expect(summarizeLevel(record, 4, 1, twoOfFive, 's1', 0, 5).stars).toBe(1);
  });

  it('同一难度下题量越多满星越多', () => {
    const record = createEmptyRecord();
    const five = Array.from({ length: 5 }, () => makeAttempt(true));
    const ten = Array.from({ length: 10 }, () => makeAttempt(true));
    expect(summarizeLevel(record, 4, 1, five, 't5', 0, 5).stars).toBe(4);
    expect(summarizeLevel(record, 4, 1, ten, 't10', 0, 10).stars).toBe(5);
  });
});

describe('V1.3 胡萝卜奖励矩阵（难度优先 + 速度加成）', () => {
  it('矩阵配置合法：区间 1～15、有序，跨认知档位与跨速度期望不下降', () => {
    expect(validateRewardMatrix()).toBe(true);
    expect(REWARD_ALGORITHM_VERSION).toBe(7);
  });

  it('速度档阈值按认知难度档位分组', () => {
    // 第 1 关是认知档 1，阈值 2.5/5
    expect(speedTierFor(1, 2.4)).toBe('fast');
    expect(speedTierFor(1, 2.5)).toBe('normal');
    expect(speedTierFor(1, 5)).toBe('relaxed');
    // 第 9 关是认知档 4，阈值 3.5/7
    expect(speedTierFor(9, 3.4)).toBe('fast');
    expect(speedTierFor(9, 3.5)).toBe('normal');
    expect(speedTierFor(9, 7)).toBe('relaxed');
    // 第 5 关是认知档 5，阈值 5/10
    expect(speedTierFor(5, 4.9)).toBe('fast');
    expect(speedTierFor(5, 5)).toBe('normal');
    expect(speedTierFor(5, 10)).toBe('relaxed');
    // 第 20 关是认知档 8，阈值 9/16
    expect(speedTierFor(20, 8.9)).toBe('fast');
    expect(speedTierFor(20, 9)).toBe('normal');
    expect(speedTierFor(20, 16)).toBe('relaxed');
  });

  it('奖励按认知档位标定：乘法口诀关降档，多步难题保持高档，最高 15 根', () => {
    // 10 以内乘法（第 15 关，认知档 3）奖励远低于 100 以内除法（第 17 关，认知档 7）
    const mul10 = REWARD_MATRIX[15];
    const div100 = REWARD_MATRIX[17];
    for (const tier of ['relaxed', 'normal', 'fast'] as const) {
      expect(mul10[tier].max).toBeLessThan(div100[tier].min);
      expect(mul10[tier].max).toBeLessThanOrEqual(5);
      expect(div100[tier].max).toBeLessThanOrEqual(15);
    }
    // 6 以内乘法（第 14 关，认知档 2）是奖励最低的一批关卡之一
    expect(REWARD_MATRIX[14].fast.max).toBeLessThanOrEqual(3);
    // 同认知档位的关卡奖励必须一致，不随关卡编号递增
    expect(effortTierFor(15)).toBe(effortTierFor(3));
    expect(REWARD_MATRIX[15]).toEqual(REWARD_MATRIX[3]);
    // 简单三数四则（第 19 关，认知档 7）奖励低于四则混合挑战（第 20 关，认知档 8）
    expect(effortTierFor(19)).toBe(7);
    expect(REWARD_MATRIX[19].fast.max).toBeLessThan(REWARD_MATRIX[20].fast.min);
    // 四则混合挑战（第 20 关，认知档 8）快速档仍是最高 15 根
    const rng = new SeededRandom(999);
    const reward = calculateCarrotReward(20, 0, 5, rng);
    expect(reward.count).toBeGreaterThanOrEqual(14);
    expect(reward.count).toBeLessThanOrEqual(15);
  });

  it('覆盖 8 个认知档位 × 3 速度档的全部 24 个区间，结果落在矩阵内', () => {
    // 每个认知档位取一个代表关卡，秒数按该档位阈值分组（2.5/5、3.5/7、5/10、9/16）
    const representatives: { level: DifficultyLevel; seconds: [number, number, number] }[] = [
      { level: 1, seconds: [1, 3, 8] },   // 档 1
      { level: 2, seconds: [1, 3, 8] },   // 档 2
      { level: 3, seconds: [2, 4, 9] },   // 档 3
      { level: 4, seconds: [2, 4, 9] },   // 档 4
      { level: 5, seconds: [3, 6, 13] },  // 档 5
      { level: 6, seconds: [3, 6, 13] },  // 档 6
      { level: 13, seconds: [6, 12, 20] }, // 档 7
      { level: 20, seconds: [6, 12, 20] }, // 档 8
    ];
    const tiers = ['fast', 'normal', 'relaxed'] as const;
    for (const { level, seconds } of representatives) {
      for (let i = 0; i < 3; i += 1) {
        const expected = REWARD_MATRIX[level][tiers[i]];
        const rng = new SeededRandom(level * 10 + i);
        for (let k = 0; k < 50; k += 1) {
          const reward = calculateCarrotReward(level, seconds[i] * 1000 * 5, 5, rng);
          expect(reward.speedTier).toBe(tiers[i]);
          expect(reward.count).toBeGreaterThanOrEqual(expected.min);
          expect(reward.count).toBeLessThanOrEqual(expected.max);
        }
      }
    }
  });

  it('认知档位越高区间不降低，同一关卡速度越快区间不降低', () => {
    // 档位内部：从容 ≤ 普通 ≤ 快速
    for (let level = 1; level <= 20; level += 1) {
      const m = REWARD_MATRIX[level as DifficultyLevel];
      expect(m.normal.min).toBeGreaterThanOrEqual(m.relaxed.min);
      expect(m.fast.min).toBeGreaterThanOrEqual(m.normal.min);
      expect(m.normal.max).toBeGreaterThanOrEqual(m.relaxed.max);
      expect(m.fast.max).toBeGreaterThanOrEqual(m.normal.max);
    }
    // 相邻认知档位之间：低档各速度区间不低于更高档
    const tierRepresentatives: Record<number, DifficultyLevel> = {
      1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 13, 8: 20,
    };
    for (let tier = 2; tier <= 8; tier += 1) {
      const prev = REWARD_MATRIX[tierRepresentatives[tier - 1]];
      const curr = REWARD_MATRIX[tierRepresentatives[tier]];
      for (const speed of ['relaxed', 'normal', 'fast'] as const) {
        expect(curr[speed].min).toBeGreaterThanOrEqual(prev[speed].min);
        expect(curr[speed].max).toBeGreaterThanOrEqual(prev[speed].max);
      }
    }
  });

  it('认知档 1 上限 2、档 8 从容下限 10、全局上限 15', () => {
    expect(REWARD_MATRIX[1].fast.max).toBe(2);
    expect(REWARD_MATRIX[20].relaxed.min).toBe(10);
    for (let level = 1; level <= 20; level += 1) {
      for (const tier of ['relaxed', 'normal', 'fast'] as const) {
        expect(REWARD_MATRIX[level as DifficultyLevel][tier].max).toBeLessThanOrEqual(15);
      }
    }
  });

  it('rewardSeconds 分母固定为必答题数，重试提交次数不稀释用时', () => {
    // 5 题关卡，全部重试累计有效答题 45 秒 => 9 秒/题
    const reward = calculateCarrotReward(8, 45_000, 5, new SeededRandom(1));
    expect(reward.rewardSeconds).toBe(9);
    expect(reward.totalActiveAnswerSeconds).toBe(45);
    expect(reward.questionCount).toBe(5);
  });

  it('随机数取 0 拿到区间下限，接近 1 拿到上限', () => {
    const min = calculateCarrotReward(4, 40_000, 5, { next: () => 0 });
    const max = calculateCarrotReward(4, 40_000, 5, { next: () => 0.999999 });
    expect(min.count).toBe(min.range.min);
    expect(max.count).toBe(max.range.max);
  });

  it('所有奖励都是 1～15 的整数，准确率不参与限档', () => {
    const rng = new SeededRandom(99);
    for (let i = 0; i < 500; i += 1) {
      const level = ((i % 20) + 1) as DifficultyLevel;
      const count = calculateCarrotReward(level, (i % 30) * 1000, 5, rng).count;
      expect(Number.isInteger(count)).toBe(true);
      expect(count).toBeGreaterThanOrEqual(1);
      expect(count).toBeLessThanOrEqual(15);
    }
  });
});

describe('结算幂等与存档记录', () => {
  it('同一 challengeId 重复结算只发一次奖励', () => {
    const record = createEmptyRecord();
    const attempts = Array.from({ length: 5 }, () => makeAttempt(true));
    const summary = summarizeLevel(record, 4, 1, attempts, 'same-id', 10_000, 5, { next: () => 0 });
    const first = applyLevelCompletion(record, 4, 1, summary, 10_000, 5);
    const carrotsAfterFirst = record.totalCarrots;
    const coinsAfterFirst = record.totalCoins;
    const second = applyLevelCompletion(record, 4, 1, summary, 10_000, 5);
    expect(first.applied).toBe(true);
    expect(second.applied).toBe(false);
    expect(record.totalCarrots).toBe(carrotsAfterFirst);
    expect(record.totalCoins).toBe(coinsAfterFirst);
  });

  it('快照记录算法版本、难度、速度档与区间', () => {
    const record = createEmptyRecord();
    const attempts = Array.from({ length: 5 }, () => makeAttempt(true));
    const summary = summarizeLevel(record, 6, 2, attempts, 'snap-1', 20_000, 5, { next: () => 0 });
    applyLevelCompletion(record, 6, 2, summary, 20_000, 5);
    const snapshot = record.rewardSnapshots[0];
    expect(snapshot.algorithmVersion).toBe(REWARD_ALGORITHM_VERSION);
    expect(snapshot.level).toBe(6);
    expect(snapshot.rewardSeconds).toBe(4);
    // 第 6 关为认知档 6，阈值 5/10，4 秒/题落在快速档
    expect(snapshot.speedTier).toBe('fast');
    expect(snapshot.rangeMin).toBe(REWARD_MATRIX[6].fast.min);
    expect(snapshot.carrots).toBe(summary.carrots.count);
  });

  it('challengeId 可唯一生成', () => {
    const a = createChallengeId(new SeededRandom(1), 1000);
    const b = createChallengeId(new SeededRandom(2), 1000);
    expect(a).not.toBe(b);
  });

  it('平均有效提交耗时 = 累计有效时长 / 提交次数', () => {
    const record = createEmptyRecord();
    record.totalActiveAnswerMs = 45_000;
    record.validSubmissionCount = 9;
    expect(averageActiveSeconds(record)).toBe(5);
  });

  it('通关后有效时长与提交次数写入存档', () => {
    const record = createEmptyRecord();
    const attempts = Array.from({ length: 5 }, () => makeAttempt(true));
    const summary = summarizeLevel(record, 4, 1, attempts, 't-1', 30_000, 5, { next: () => 0 });
    applyLevelCompletion(record, 4, 1, summary, 30_000, 7);
    expect(record.totalActiveAnswerMs).toBe(30_000);
    expect(record.validSubmissionCount).toBe(7);
  });
});

describe('皮肤宝箱里程碑', () => {
  it('每满 100 根胡萝卜获得一个宝箱', () => {
    expect(treasureChestCount(0)).toBe(0);
    expect(treasureChestCount(99)).toBe(0);
    expect(treasureChestCount(100)).toBe(1);
    expect(treasureChestCount(200)).toBe(2);
    expect(treasureChestCount(108)).toBe(1);
  });

  it('模拟 99→100、98→108、199→209、100→108 的解锁与剩余进度', () => {
    expect(treasureChestCount(100) - treasureChestCount(99)).toBe(1);
    expect(carrotsToNextChest(100)).toBe(CARROTS_PER_CHEST); // 里程碑处提示距离下一个还差 100
    expect(treasureChestCount(108) - treasureChestCount(98)).toBe(1);
    expect(carrotsToNextChest(108)).toBe(92);
    expect(treasureChestCount(209) - treasureChestCount(199)).toBe(1);
    expect(treasureChestCount(108) - treasureChestCount(100)).toBe(0);
  });

  it('可兑换宝箱数按当前余额算，每满 100 一个', () => {
    expect(pendingChestCount(250)).toBe(2);
    expect(pendingChestCount(99)).toBe(0);
    expect(pendingChestCount(100)).toBe(1);
    expect(pendingChestCount(0)).toBe(0);
  });

  it('余额兑换制下已开次数不再抵扣，余额决定可开数', () => {
    // 余额 200 且已开 1 个，仍可开 2 个（因为开箱已扣过余额）
    expect(pendingChestCount(200, 1)).toBe(2);
    // 旧调用点传后代兼容参数不影响判定
    expect(pendingChestCount(200, 5)).toBe(2);
  });

  it('刷新后可兑换宝箱数仍随余额保持', () => {
    store.clear();
    const record = createEmptyRecord();
    record.totalCarrots = 200;
    record.openedChests = 1;
    saveRecord(record);
    const loaded = loadRecord();
    expect(pendingChestCount(loaded.totalCarrots)).toBe(2);
  });

  it('进度百分比在 0 到 100 之间', () => {
    expect(chestProgressPercent(0)).toBe(0);
    expect(chestProgressPercent(25)).toBe(25);
    expect(chestProgressPercent(100)).toBe(100);
    expect(chestProgressPercent(250)).toBe(50);
  });
});

describe('饰品选择与穿戴', () => {
  it('每次开出 6 件，覆盖 5 个核心部位，第 6 件来自扩展池', () => {
    for (let seed = 0; seed < 40; seed += 1) {
      const options = generateChestOptions(new SeededRandom(seed));
      expect(options).toHaveLength(6);
      const slots = new Set(options.map((option) => option.slot));
      for (const slot of CORE_SLOTS) expect(slots.has(slot)).toBe(true);
    }
  });

  it('饰品颜色都来自调色板，6 件颜色有明显差异', () => {
    const options = generateChestOptions(new SeededRandom(9));
    for (const option of options) {
      expect(ACCESSORY_COLORS.some((color) => color.name === option.colorName)).toBe(true);
    }
    expect(new Set(options.map((option) => option.colorName)).size).toBeGreaterThanOrEqual(5);
  });

  it('同部位再选替换旧的，其余部位保留', () => {
    const outfit = equipOption({}, { slot: 'hat', colorName: '蜜桃粉', label: '蜜桃粉帽子' });
    const next = equipOption(outfit, { slot: 'hat', colorName: '葡萄紫', label: '葡萄紫帽子' });
    expect(next.hat?.colorName).toBe('葡萄紫');
  });

  it('裙子与裤子共享下装槽位，同时只穿一件', () => {
    const pantsFirst = equipOption({}, { slot: 'pants', colorName: '阳光金', label: '阳光金裤子' });
    const withSkirt = equipOption(pantsFirst, { slot: 'skirt', colorName: '葡萄紫', label: '葡萄紫裙子' });
    expect(withSkirt.skirt?.colorName).toBe('葡萄紫');
    expect(withSkirt.pants).toBeUndefined();
    const withPantsAgain = equipOption(withSkirt, { slot: 'pants', colorName: '晴空蓝', label: '晴空蓝裤子' });
    expect(withPantsAgain.pants?.colorName).toBe('晴空蓝');
    expect(withPantsAgain.skirt).toBeUndefined();
  });

  it('扩展部位同样遵守同部位替换', () => {
    const first = equipOption({}, { slot: 'glasses', colorName: '晴空蓝', label: '晴空蓝眼镜' });
    const second = equipOption(first, { slot: 'glasses', colorName: '葡萄紫', label: '葡萄紫眼镜' });
    expect(second.glasses?.colorName).toBe('葡萄紫');
    expect(ACCESSORY_SLOTS.some((slot) => slot.id === 'glasses')).toBe(true);
  });

  it('新增五种饰品都有槽位、中文名并进入扩展池', () => {
    const newSlots = ['crown', 'necklace', 'hairpin', 'handbag', 'braid'] as const;
    const names: Record<string, string> = {
      crown: '王冠', necklace: '长项链', hairpin: '发卡', handbag: '手提包', braid: '长辫',
    };
    for (const slot of newSlots) {
      expect(ACCESSORY_SLOTS.some((item) => item.id === slot && item.name === names[slot])).toBe(true);
      expect(EXTRA_SLOTS).toContain(slot);
      const worn = equipOption({}, { slot, colorName: '阳光金', label: `阳光金${names[slot]}` });
      expect(worn[slot]?.colorName).toBe('阳光金');
    }
    // 书包沿用已有 backpack 槽位，中文名已统一为书包
    expect(ACCESSORY_SLOTS.some((item) => item.id === 'backpack' && item.name === '书包')).toBe(true);
  });

  it('饰品唯一键用于衣橱去重', () => {
    const a = { slot: 'hat' as const, colorName: '蜜桃粉' };
    const b = { slot: 'hat' as const, colorName: '蜜桃粉' };
    const c = { slot: 'hat' as const, colorName: '晴空蓝' };
    expect(ownedKey(a)).toBe(ownedKey(b));
    expect(ownedKey(a)).not.toBe(ownedKey(c));
  });
});

describe('本地存档与迁移', () => {
  it('新存档版本号为 V1.8', () => {
    expect(createEmptyRecord().version).toBe(SAVE_VERSION);
    expect(SAVE_VERSION).toBe(14);
  });

  it('倒计时默认关闭，开启状态可被存档持久化', () => {
    const record = createEmptyRecord();
    expect(record.timerEnabled).toBe(false);
    record.timerEnabled = true;
    saveRecord(record);
    expect(loadRecord().timerEnabled).toBe(true);
  });

  it('旧档没有倒计时字段时迁移后保持关闭', () => {
    const legacy = createEmptyRecord();
    delete (legacy as Partial<typeof legacy>).timerEnabled;
    const loaded = migrateRecord(legacy as unknown as Record<string, unknown>);
    expect(loaded.timerEnabled).toBe(false);
  });

  it('保存后重新读取可恢复学习记录', () => {
    store.clear();
    const record = createEmptyRecord();
    record.totalCoins = 130;
    record.totalCarrots = 250;
    record.completedLevels.push('4-1');
    expect(saveRecord(record)).toBe(true);
    const loaded = loadRecord();
    expect(loaded.totalCoins).toBe(130);
    expect(loaded.totalCarrots).toBe(250);
    expect(loaded.completedLevels).toEqual(['4-1']);
  });

  it('存档损坏时回退到空记录', () => {
    store.clear();
    store.set('number-adventure-save', '{bad json');
    expect(loadRecord().totalCoins).toBe(0);
  });

  it('V1.1 旧存档迁移：保留胡萝卜与关卡，不补发宝箱、饰品为空', () => {
    store.clear();
    const legacy = createEmptyRecord();
    legacy.version = 1;
    legacy.totalCarrots = 350;
    legacy.completedLevels = ['1-1', '2-1'];
    delete (legacy as Partial<typeof legacy>).openedChests;
    delete (legacy as Partial<typeof legacy>).outfit;
    const migrated = migrateRecord(legacy as unknown as Record<string, unknown>);
    expect(migrated.totalCarrots).toBe(350);
    expect(migrated.completedLevels).toEqual(['1-1', '2-1']);
    expect(migrated.openedChests).toBe(0);
    expect(migrated.outfit).toEqual({});
    expect(migrated.ownedAccessories).toEqual([]);
  });

  it('V1.2 旧存档迁移：完整保留宝箱、饰品、穿戴与奖励快照', () => {
    store.clear();
    const legacy = createEmptyRecord();
    legacy.version = 2;
    legacy.totalCarrots = 250;
    legacy.openedChests = 2;
    legacy.outfit = { hat: { slot: 'hat', colorName: '蜜桃粉', label: '蜜桃粉帽子' } };
    legacy.ownedAccessories = [{ slot: 'hat', colorName: '蜜桃粉', label: '蜜桃粉帽子' }];
    legacy.rewardSnapshots = [{
      challengeId: 'old-1', algorithmVersion: 2, level: 4, totalActiveAnswerSeconds: 20,
      questionCount: 5, rewardSeconds: 4, speedTier: 'normal', rangeMin: 4, rangeMax: 4, carrots: 4,
    }];
    store.set('number-adventure-save', JSON.stringify(legacy));
    const loaded = loadRecord();
    expect(loaded.version).toBe(14);
    expect(loaded.totalCarrots).toBe(250);
    expect(loaded.openedChests).toBe(2);
    expect(loaded.outfit.hat?.colorName).toBe('蜜桃粉');
    expect(loaded.ownedAccessories).toHaveLength(1);
    expect(loaded.rewardSnapshots).toHaveLength(1);
  });

  it('清除记录后重新读取为空', () => {
    store.clear();
    const record = createEmptyRecord();
    record.totalCoins = 50;
    saveRecord(record);
    clearRecord();
    expect(loadRecord().totalCoins).toBe(0);
  });

  it('V1.3 旧存档迁移：新字段取安全默认值，旧资产保留', () => {
    store.clear();
    const legacy = createEmptyRecord();
    legacy.version = 3;
    legacy.totalCoins = 320;
    legacy.totalCarrots = 180;
    delete (legacy as Partial<typeof legacy>).rabbitStyle;
    delete (legacy as Partial<typeof legacy>).unlockedAnimals;
    delete (legacy as Partial<typeof legacy>).fruitCollection;
    delete (legacy as Partial<typeof legacy>).eatenFruitCount;
    store.set('number-adventure-save', JSON.stringify(legacy));
    const loaded = loadRecord();
    expect(loaded.version).toBe(14);
    expect(loaded.totalCoins).toBe(320);
    expect(loaded.totalCarrots).toBe(180);
    expect(loaded.rabbitStyle).toBe('snow');
    expect(loaded.unlockedAnimals).toEqual([]);
    expect(loaded.fruitCollection).toEqual({});
    expect(loaded.eatenFruitCount).toBe(0);
  });
});

describe('答错惩罚（温和档）', () => {
  it('胡萝卜每错一题扣一根，但至少保留一根', () => {
    // 固定随机数取区间上限，第 8 关为认知档 6，60 秒 / 5 题 = 12 秒/题落在从容档，上限 7 根
    const clean = calculateCarrotReward(8, 60_000, 5, { next: () => 0.999999 });
    expect(clean.baseCount).toBe(7);
    expect(clean.wrongPenalty).toBe(0);
    const twoWrong = calculateCarrotReward(8, 60_000, 5, { next: () => 0.999999 }, 2);
    expect(twoWrong.count).toBe(5);
    expect(twoWrong.wrongPenalty).toBe(2 * CARROT_PENALTY_PER_WRONG);
    // 错 99 题也只扣到剩 1 根
    const manyWrong = calculateCarrotReward(8, 60_000, 5, { next: () => 0.999999 }, 99);
    expect(manyWrong.count).toBe(1);
    expect(manyWrong.wrongPenalty).toBe(6);
  });

  it('第 1 级本来只有 1 根，再怎么错也保留 1 根', () => {
    const reward = calculateCarrotReward(1, 60_000, 5, { next: () => 0 }, 5);
    expect(reward.baseCount).toBe(1);
    expect(reward.count).toBe(1);
    expect(reward.wrongPenalty).toBe(0);
  });

  it('金币每错一题扣 2 枚，扣减不超过本关答题所得', () => {
    const record = createEmptyRecord();
    const fiveClean = Array.from({ length: 5 }, () => makeAttempt(true));
    // 全对：5 题 15 + 首通 5，无惩罚
    const clean = summarizeLevel(record, 4, 1, fiveClean, 'p-clean', 0, 5, { next: () => 0 }, undefined, undefined, 0, 0);
    expect(clean.coinPenalty).toBe(0);
    expect(clean.coinsEarned).toBe(20);
    // 错 2 题（用 skipped 标记，这两题不发金币），再扣 4
    const attempts = [
      makeAttempt(true), makeAttempt(true), makeAttempt(true),
      { ...makeAttempt(false, 2), skipped: true },
      { ...makeAttempt(false, 2), skipped: true },
    ];
    const punished = summarizeLevel(record, 4, 1, attempts, 'p-bad', 0, 5, { next: () => 0 }, undefined, undefined, 2, 2);
    expect(punished.coinPenalty).toBe(2 * COIN_PENALTY_PER_WRONG);
    // 3 题答对 9 + 首通 5 - 惩罚 4
    expect(punished.coinsEarned).toBe(10);
    expect(punished.wrongSkipped).toBe(2);
    expect(punished.wrongAnswered).toBe(2);
  });

  it('第一次答错就扣金币，改正答对后错题只计一次', () => {
    const record = createEmptyRecord();
    // 一题错一次后改正答对（不跳过），其余四题全对：答错过的题数 1，跳题数 0
    const attempts = [
      { ...makeAttempt(false, 1) },
      makeAttempt(true), makeAttempt(true), makeAttempt(true), makeAttempt(true),
    ];
    const summary = summarizeLevel(record, 4, 1, attempts, 'p-once', 0, 5, { next: () => 0 }, undefined, undefined, 0, 1);
    // 惩罚基数取答错过的题数 1，而不是跳题数 0
    expect(summary.wrongSkipped).toBe(0);
    expect(summary.wrongAnswered).toBe(1);
    expect(summary.coinPenalty).toBe(COIN_PENALTY_PER_WRONG);
    expect(summary.carrots.wrongPenalty).toBe(CARROT_PENALTY_PER_WRONG);
    // 5 题都拿到金币 15 + 首通 5 - 惩罚 2
    expect(summary.coinsEarned).toBe(18);
  });

  it('全错跳过时金币最低不会到负数', () => {
    const record = createEmptyRecord();
    const attempts = Array.from({ length: 5 }, () => ({ ...makeAttempt(false, 2), skipped: true }));
    const summary = summarizeLevel(record, 4, 1, attempts, 'p-zero', 0, 5, { next: () => 0 }, undefined, undefined, 5, 5);
    expect(summary.coinPenalty).toBe(0);
    expect(summary.coinsEarned).toBe(5);
    expect(summary.carrots.count).toBeGreaterThanOrEqual(1);
  });

  it('惩罚写入快照并参与幂等结算', () => {
    const record = createEmptyRecord();
    const attempts = [
      makeAttempt(true), makeAttempt(true), makeAttempt(true), makeAttempt(true),
      { ...makeAttempt(false, 2), skipped: true },
    ];
    const summary = summarizeLevel(record, 4, 1, attempts, 'p-snap', 0, 5, { next: () => 0 }, undefined, undefined, 1, 1);
    expect(summary.snapshot.wrongPenalty).toBe(summary.carrots.wrongPenalty);
    expect(summary.snapshot.coinPenalty).toBe(summary.coinPenalty);
    const before = record.totalCoins;
    const first = applyLevelCompletion(record, 4, 1, summary, 0, 5);
    const afterFirst = record.totalCoins;
    applyLevelCompletion(record, 4, 1, summary, 0, 5);
    expect(first.applied).toBe(true);
    // 结算层只加首通 5 再扣惩罚 2 = 3（答题金币在游戏里实时发放，单测未模拟）；重复结算不再变化
    expect(afterFirst).toBe(before + 3);
    expect(record.totalCoins).toBe(afterFirst);
  });
});

describe('New Styles 存档迁移', () => {
  it('旧档缺少 unlockedStyles 时补空列表，当前购买款造型自动回填', () => {
    const legacy = createEmptyRecord();
    delete (legacy as Partial<typeof legacy>).unlockedStyles;
    legacy.rabbitStyle = 'panda';
    const loaded = migrateRecord(legacy as unknown as Record<string, unknown>);
    expect(loaded.unlockedStyles).toEqual(['panda']);
    expect(loaded.rabbitStyle).toBe('panda');
  });

  it('迁移时剔除基本款与非法造型，保留已购购买款', () => {
    const legacy = createEmptyRecord();
    legacy.unlockedStyles = ['snow', 'fox', 'not-a-style', 'fox', 'tiger'] as never;
    const loaded = migrateRecord(legacy as unknown as Record<string, unknown>);
    expect(loaded.unlockedStyles).toEqual(['fox', 'tiger']);
  });
});

describe('宝箱按余额兑换（回归）', () => {
  it('通关累加余额与累计值，可开宝箱数与当前余额一致', () => {
    const record = createEmptyRecord();
    // 模拟两次通关各得 100 根胡萝卜
    for (let i = 0; i < 2; i += 1) {
      record.totalCarrots += 100;
      record.lifetimeCarrots += 100;
    }
    expect(record.totalCarrots).toBe(200);
    expect(record.lifetimeCarrots).toBe(200);
    expect(pendingChestCount(record.totalCarrots)).toBe(2);

    // 用胡萝卜买小熊（80 根），余额降到 120，只能开 1 个宝箱
    expect(buyStyle(record, 'bear', 'carrots').ok).toBe(true);
    expect(record.totalCarrots).toBe(120);
    expect(record.lifetimeCarrots).toBe(200);
    expect(pendingChestCount(record.totalCarrots)).toBe(1);
  });

  it('余额被扣到 100 以下时可开宝箱归零', () => {
    const record = createEmptyRecord();
    record.totalCarrots = 100;
    record.lifetimeCarrots = 100;
    // 买造型花掉 80，余额只剩 20
    expect(buyStyle(record, 'bear', 'carrots').ok).toBe(true);
    expect(record.totalCarrots).toBe(20);
    // 余额兑换制：余额不足 100 就没有宝箱，距离下一个还差 80
    expect(pendingChestCount(record.totalCarrots)).toBe(0);
    expect(carrotsToNextChest(record.totalCarrots)).toBe(80);
  });

  it('applyLevelCompletion 只增累计值，重复结算不重复累加', () => {
    const record = createEmptyRecord();
    const attempts = Array.from({ length: 5 }, () => makeAttempt(true));
    const summary = summarizeLevel(record, 4, 1, attempts, 'life-1', 0, 5, { next: () => 0.999999 });
    const carrots = summary.carrots.count;
    applyLevelCompletion(record, 4, 1, summary, 0, 5);
    expect(record.totalCarrots).toBe(carrots);
    expect(record.lifetimeCarrots).toBe(carrots);
    // 重复结算幂等，两个字段都不再变化
    applyLevelCompletion(record, 4, 1, summary, 0, 5);
    expect(record.totalCarrots).toBe(carrots);
    expect(record.lifetimeCarrots).toBe(carrots);
  });

  it('旧档迁移用当前余额回填累计值，宝箱进度不在升级后归零', () => {
    const legacy = createEmptyRecord();
    delete (legacy as Partial<typeof legacy>).lifetimeCarrots;
    legacy.totalCarrots = 150;
    const loaded = migrateRecord(legacy as unknown as Record<string, unknown>);
    expect(loaded.lifetimeCarrots).toBe(150);
    expect(treasureChestCount(loaded.lifetimeCarrots)).toBe(1);
  });
});
