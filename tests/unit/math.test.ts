import { describe, expect, it } from 'vitest';
import type { DifficultyLevel, Question } from '../../src/core/types';
import { generateOptions, maxValueForDifficulty } from '../../src/math/answer-generator';
import { DIFFICULTIES } from '../../src/math/difficulty';
import { generateHint } from '../../src/math/hint-generator';
import { generateQuestions, createQuestion } from '../../src/math/question-generator';
import { SeededRandom } from '../../src/math/random';
import { accuracyPercent, evaluateStars } from '../../src/math/statistics';

const LEVELS: DifficultyLevel[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];

import { applyOperator, evaluateTwoSteps } from '../../src/math/evaluate';

const CHAIN_POINTS = ['chain10', 'chain20', 'chain40', 'chain100'];
const TWO_STEP_POINTS = ['mulAddSub100', 'mulDiv', 'mixSimple', 'mix200'];

function checkLevelRule(question: Question): void {
  const {
    operandA: a,
    operandB: b,
    operandC: c,
    operator,
    operator2,
    answer,
    knowledgePoint,
    intermediate,
  } = question;
  expect(a).toBeGreaterThanOrEqual(1);
  expect(b).toBeGreaterThanOrEqual(1);
  expect(answer).toBeGreaterThanOrEqual(1);

  // 三数题：连加减或两步混合，按优先级求值
  if (c !== undefined && operator2) {
    expect(operator2).toBeDefined();
    const ev = evaluateTwoSteps(a, operator, b, operator2, c);
    expect(answer).toBe(ev.answer);
    expect(intermediate).toBe(ev.firstResult);
    expect(question.expression).toBe(`${a} ${operator} ${b} ${operator2} ${c}`);
    if (CHAIN_POINTS.includes(knowledgePoint) || TWO_STEP_POINTS.includes(knowledgePoint)) {
      expect(question.hint.visual.type).toBe('chain');
      expect(question.hint.visual.chain?.steps).toHaveLength(2);
    }
    return;
  }

  // 两数题：按运算符求值
  expect(answer).toBe(applyOperator(a, operator, b));

  if (knowledgePoint === 'add10' || knowledgePoint === 'sub10') {
    expect(a).toBeLessThanOrEqual(10);
    if (operator === '+') expect(answer).toBeLessThanOrEqual(10);
  }
  if (knowledgePoint === 'add20NoCarry') {
    expect(a).toBeGreaterThanOrEqual(10);
    expect(a + b).toBeLessThanOrEqual(20);
    expect((a % 10) + b).toBeLessThanOrEqual(9);
  }
  if (knowledgePoint === 'sub20NoBorrow') {
    expect(a).toBeGreaterThanOrEqual(10);
    expect(b).toBeLessThanOrEqual(a % 10);
  }
  if (knowledgePoint === 'add20Carry') {
    expect(operator).toBe('+');
    expect(a + b).toBeLessThanOrEqual(20);
    expect((a % 10) + (b % 10)).toBeGreaterThanOrEqual(10);
  }
  if (knowledgePoint === 'sub20Borrow') {
    expect(operator).toBe('-');
    expect(a).toBeGreaterThan(b);
    expect(a % 10).toBeLessThan(b % 10);
  }
  if (knowledgePoint === 'mul6') {
    expect(operator).toBe('×');
    expect(a).toBeLessThanOrEqual(6);
    expect(b).toBeLessThanOrEqual(6);
  }
  if (knowledgePoint === 'mul10') {
    expect(operator).toBe('×');
    expect(a).toBeLessThanOrEqual(9);
    expect(b).toBeLessThanOrEqual(9);
  }
  if (knowledgePoint === 'div100') {
    expect(operator).toBe('÷');
    expect(a).toBeLessThanOrEqual(100);
    expect(a % b).toBe(0);
  }
}

describe('数学引擎 - 出题规则', () => {
  for (const level of LEVELS) {
    it(`等级 ${level} 随机生成 1000 道题全部符合难度定义`, () => {
      const rng = new SeededRandom(level * 1000 + 7);
      const questions = generateQuestions(level, { count: 1000, rng });
      expect(questions).toHaveLength(1000);

      const positions = [0, 0, 0, 0];
      const keys = new Set<string>();

      for (const question of questions) {
        checkLevelRule(question);
        expect(question.difficulty).toBe(level);
        expect(question.options).toHaveLength(4);
        expect(new Set(question.options).size).toBe(4);
        expect(question.options.filter((value) => value === question.answer)).toHaveLength(1);
        expect(Math.min(...question.options)).toBeGreaterThanOrEqual(1);
        // 干扰项上限是 maxValue 与答案的较大者，再最多偏移 6
        expect(Math.max(...question.options)).toBeLessThanOrEqual(Math.max(20, maxValueForDifficulty(level), question.answer) + 6);
        expect(question.hint.steps.length).toBeGreaterThanOrEqual(2);
        positions[question.options.indexOf(question.answer)] += 1;
        keys.add(question.expression);
      }

      for (const count of positions) {
        expect(count).toBeGreaterThan(100);
      }
      expect(keys.size).toBeGreaterThan(10);
    });
  }

  it('L1 与 L2 的题目不超过对应上限', () => {
    const rng = new SeededRandom(42);
    for (let i = 0; i < 1000; i += 1) {
      const q1 = createQuestion(1, rng);
      expect(Math.max(q1.operandA, q1.operandB, q1.answer)).toBeLessThanOrEqual(5);
      const q2 = createQuestion(2, rng);
      expect(Math.max(q2.operandA, q2.operandB, q2.answer)).toBeLessThanOrEqual(10);
    }
  });

  it('减法结果不为负数，且中间结果至少为 1', () => {
    const rng = new SeededRandom(99);
    for (const level of LEVELS) {
      for (let i = 0; i < 1000; i += 1) {
        const question = createQuestion(level, rng);
        // 纯两数减法题：被减数必须大于减数
        if (question.operator === '-' && question.operandC === undefined) {
          expect(question.answer).toBeGreaterThanOrEqual(1);
          expect(question.operandA).toBeGreaterThan(question.operandB);
        }
        // 连加减题第二步是减法时，中间结果必须大于第三个操作数
        if (question.operator2 === '-' && (question.knowledgePoint === 'chain10' || question.knowledgePoint === 'chain20' || question.knowledgePoint === 'chain40' || question.knowledgePoint === 'chain100')) {
          expect(question.intermediate!).toBeGreaterThan(question.operandC!);
        }
      }
    }
  });

  it('同一关卡内避免完全相同的题目和交换加数的重复', () => {
    const rng = new SeededRandom(2024);
    const questions = generateQuestions(1, { count: 15, rng });
    const keys = questions.map((q) =>
      q.operator === '+'
        ? `+${Math.min(q.operandA, q.operandB)}-${Math.max(q.operandA, q.operandB)}`
        : `-${q.operandA}-${q.operandB}`,
    );
    expect(new Set(keys).size).toBe(questions.length);
  });

  it('题库不足时允许重复但不会死循环', () => {
    const rng = new SeededRandom(3);
    const questions = generateQuestions(1, { count: 100, rng });
    expect(questions).toHaveLength(100);
  });

  it('所有题目都不出现 0：操作数、中间结果与答案', () => {
    for (const level of LEVELS) {
      const rng = new SeededRandom(level * 31 + 5);
      const questions = generateQuestions(level, { count: 1000, rng });
      for (const q of questions) {
        const values = [q.operandA, q.operandB, q.answer, ...q.options];
        if (q.operandC !== undefined) values.push(q.operandC);
        if (q.intermediate !== undefined) values.push(q.intermediate);
        expect(values.every((value) => value >= 1), `等级 ${level} 出现 0：${q.expression}`).toBe(true);
        expect(q.expression).not.toMatch(/(^|[^\d])0([^\d]|$)/);
        expect(q.hint.steps.join('')).not.toMatch(/(^|[^\d])0([^\d]|$)/);
      }
    }
  });

  it('三数题目覆盖连加、连减、加后减、减后加四种形式', () => {
    const rng = new SeededRandom(2026);
    const patterns = new Set<string>();
    for (const level of [7, 8] as const) {
      for (let i = 0; i < 1000; i += 1) {
        const q = createQuestion(level, rng);
        patterns.add(`${q.operator}${q.operator2}`);
      }
    }
    expect([...patterns].sort()).toEqual(['++', '+-', '-+', '--']);
  });

  it('注入相同随机种子可复现相同题目', () => {
    for (const level of LEVELS) {
      const a = generateQuestions(level, { count: 20, rng: new SeededRandom(123) });
      const b = generateQuestions(level, { count: 20, rng: new SeededRandom(123) });
      expect(a.map((q) => q.expression)).toEqual(b.map((q) => q.expression));
    }
  });

  it('不同难度的配置完整', () => {
    expect(DIFFICULTIES).toHaveLength(20);
    for (const difficulty of DIFFICULTIES) {
      expect(difficulty.name.length).toBeGreaterThan(0);
      expect(difficulty.example.length).toBeGreaterThan(0);
    }
  });
});

describe('候选答案生成器', () => {
  it('始终生成四个互不重复的答案且包含正确答案', () => {
    const rng = new SeededRandom(77);
    for (let answer = 1; answer <= 20; answer += 1) {
      for (let i = 0; i < 100; i += 1) {
        const options = generateOptions(answer, rng, 20);
        expect(options).toHaveLength(4);
        expect(new Set(options).size).toBe(4);
        expect(options).toContain(answer);
        expect(options.every((value) => value >= 1 && value <= 20)).toBe(true);
      }
    }
  });

  it('低难度的干扰项不超出对应上限', () => {
    const rng = new SeededRandom(88);
    for (let i = 0; i < 500; i += 1) {
      const answer = 1 + Math.floor(rng.next() * 5);
      const options = generateOptions(answer, rng, 5);
      expect(Math.max(...options)).toBeLessThanOrEqual(5);
    }
  });
});

describe('教学提示', () => {
  it('凑十法提示的步骤计算正确', () => {
    const hint = generateHint({
      operandA: 8,
      operandB: 7,
      operator: '+',
      answer: 15,
      knowledgePoint: 'add20Carry',
    });
    expect(hint.title).toContain('凑十');
    expect(hint.steps.join('')).toContain('10');
    expect(hint.visual.type).toBe('tenFrame');
  });

  it('退位减法提示的步骤计算正确', () => {
    const hint = generateHint({
      operandA: 13,
      operandB: 8,
      operator: '-',
      answer: 5,
      knowledgePoint: 'sub20Borrow',
    });
    expect(hint.title).toContain('退位');
    expect(hint.steps.join('')).toContain('10');
    expect(hint.visual.type).toBe('tenFrame');
  });

  it('所有退位减法题目的提示不出现负数', () => {
    const rng = new SeededRandom(555);
    for (let i = 0; i < 1000; i += 1) {
      const q = createQuestion(5, rng);
      expect(q.hint.steps.join('')).not.toMatch(/-\d/);
      expect(q.operandB).toBeGreaterThanOrEqual(1);
      expect(q.operandB).toBeLessThanOrEqual(9);
      expect(q.answer).toBe(q.operandA - q.operandB);
    }
  });

  it('三数连加减提示的两步结果正确', () => {
    const rng = new SeededRandom(777);
    for (const level of [7, 8] as const) {
      for (let i = 0; i < 1000; i += 1) {
        const q = createQuestion(level, rng);
        const steps = q.hint.visual.chain!.steps;
        expect(steps[0].result).toBe(q.intermediate);
        expect(steps[1].result).toBe(q.answer);
        expect(steps[0].expression).toBe(`${q.operandA} ${q.operator} ${q.operandB}`);
        expect(steps[1].expression).toBe(`${q.intermediate} ${q.operator2} ${q.operandC}`);
      }
    }
  });

  it('基础加减提示包含可视化物体', () => {
    const hint = generateHint({
      operandA: 3,
      operandB: 4,
      operator: '+',
      answer: 7,
      knowledgePoint: 'add10',
    });
    expect(hint.visual.type).toBe('objects');
    expect(hint.visual.groups).toHaveLength(2);
  });
});

describe('统计与评级', () => {
  it('首次作答正确率计算正确', () => {
    expect(accuracyPercent(9, 10)).toBe(90);
    expect(accuracyPercent(0, 0)).toBe(0);
  });

  it('星星按正确率分档', () => {
    expect(evaluateStars(10, 10)).toBe(3);
    expect(evaluateStars(9, 10)).toBe(3);
    expect(evaluateStars(7, 10)).toBe(2);
    expect(evaluateStars(6, 10)).toBe(1);
  });
});

describe('通用四则求值', () => {
  it('两数四则运算正确', () => {
    expect(applyOperator(7, '+', 5)).toBe(12);
    expect(applyOperator(7, '-', 5)).toBe(2);
    expect(applyOperator(7, '×', 5)).toBe(35);
    expect(applyOperator(24, '÷', 6)).toBe(4);
  });

  it('三数按先乘除后加减求值', () => {
    // 3 + 4 × 5 = 23，先算乘法
    const a = evaluateTwoSteps(3, '+', 4, '×', 5);
    expect(a.firstExpression).toBe('4 × 5');
    expect(a.firstResult).toBe(20);
    expect(a.answer).toBe(23);
    // 8 × 6 - 12 = 36，从左到右先算乘法
    const b = evaluateTwoSteps(8, '×', 6, '-', 12);
    expect(b.firstExpression).toBe('8 × 6');
    expect(b.firstResult).toBe(48);
    expect(b.answer).toBe(36);
    // 20 - 12 ÷ 3 = 16，先算除法
    const c = evaluateTwoSteps(20, '-', 12, '÷', 3);
    expect(c.firstExpression).toBe('12 ÷ 3');
    expect(c.firstResult).toBe(4);
    expect(c.answer).toBe(16);
    // 纯加减从左到右
    const d = evaluateTwoSteps(10, '+', 5, '-', 3);
    expect(d.firstExpression).toBe('10 + 5');
    expect(d.answer).toBe(12);
  });
});

describe('进阶关卡 9～20', () => {
  const RANGES: Record<number, { maxOperand: number; maxAnswer: number }> = {
    9: { maxOperand: 30, maxAnswer: 30 },
    10: { maxOperand: 50, maxAnswer: 50 },
    11: { maxOperand: 100, maxAnswer: 100 },
  };

  it('30/50/100 以内两数加减：范围正确、无 0', () => {
    for (const level of [9, 10, 11]) {
      const rng = new SeededRandom(level * 77 + 3);
      for (let i = 0; i < 2000; i += 1) {
        const q = createQuestion(level as DifficultyLevel, rng);
        expect(q.operandA).toBeGreaterThanOrEqual(1);
        expect(q.operandB).toBeGreaterThanOrEqual(1);
        expect(q.answer).toBeGreaterThanOrEqual(1);
        expect(Math.max(q.operandA, q.operandB, q.answer)).toBeLessThanOrEqual(RANGES[level].maxAnswer);
      }
    }
  });

  it('40/100 以内三数连加减：每步都在范围内且为正', () => {
    for (const level of [12, 13] as const) {
      const max = level === 12 ? 40 : 100;
      const rng = new SeededRandom(level * 88 + 5);
      for (let i = 0; i < 2000; i += 1) {
        const q = createQuestion(level, rng);
        expect(q.operandC).toBeGreaterThanOrEqual(1);
        expect(q.intermediate!).toBeGreaterThanOrEqual(1);
        expect(q.answer).toBeGreaterThanOrEqual(1);
        expect(Math.max(q.operandA, q.operandB, q.operandC!, q.intermediate!, q.answer)).toBeLessThanOrEqual(max);
      }
    }
  });

  it('6 以内、10 以内乘法：乘数与积都在范围', () => {
    const rng = new SeededRandom(20261129);
    for (let i = 0; i < 2000; i += 1) {
      const q6 = createQuestion(14, rng);
      expect(q6.operator).toBe('×');
      expect(q6.operandA).toBeLessThanOrEqual(6);
      expect(q6.operandB).toBeLessThanOrEqual(6);
      expect(q6.answer).toBe(q6.operandA * q6.operandB);
      const q10 = createQuestion(15, rng);
      expect(q10.operandA).toBeLessThanOrEqual(9);
      expect(q10.operandB).toBeLessThanOrEqual(9);
      expect(q10.answer).toBe(q10.operandA * q10.operandB);
    }
  });

  it('100 以内除法：必定整除且被除数不超 100', () => {
    const rng = new SeededRandom(4321);
    for (let i = 0; i < 2000; i += 1) {
      const q = createQuestion(17, rng);
      expect(q.operator).toBe('÷');
      expect(q.operandA).toBeLessThanOrEqual(100);
      expect(q.operandA % q.operandB).toBe(0);
      expect(q.answer).toBe(q.operandA / q.operandB);
    }
  });

  it('乘法加减混合：先乘后加减，中间乘积正确', () => {
    const rng = new SeededRandom(5555);
    for (let i = 0; i < 2000; i += 1) {
      const q = createQuestion(16, rng);
      expect(q.operator).toBe('×');
      expect(['+', '-']).toContain(q.operator2);
      expect(q.intermediate).toBe(q.operandA * q.operandB);
      const ev = evaluateTwoSteps(q.operandA, q.operator, q.operandB, q.operator2!, q.operandC!);
      expect(q.answer).toBe(ev.answer);
      expect(q.answer).toBeGreaterThanOrEqual(1);
    }
  });

  it('乘除混合：先乘后整除，每步为正', () => {
    const rng = new SeededRandom(6666);
    for (let i = 0; i < 2000; i += 1) {
      const q = createQuestion(18, rng);
      expect(q.operator).toBe('×');
      expect(q.operator2).toBe('÷');
      expect(q.intermediate).toBe(q.operandA * q.operandB);
      expect(q.intermediate! % q.operandC!).toBe(0);
      expect(q.answer).toBe(q.intermediate! / q.operandC!);
      expect(q.answer).toBeGreaterThanOrEqual(1);
    }
  });

  it('简单三数四则（第 19 关）：先乘除后加减，乘数除数不超过 10，答案 1～100', () => {
    const rng = new SeededRandom(7777);
    for (let i = 0; i < 3000; i += 1) {
      const q = createQuestion(19, rng);
      expect(q.knowledgePoint).toBe('mixSimple');
      expect(['×', '÷']).toContain(q.operator === '×' || q.operator === '÷' ? q.operator : q.operator2);
      const ev = evaluateTwoSteps(q.operandA, q.operator, q.operandB, q.operator2!, q.operandC!);
      expect(q.answer).toBe(ev.answer);
      expect(Number.isInteger(q.answer)).toBe(true);
      expect(q.answer).toBeGreaterThanOrEqual(1);
      expect(q.answer).toBeLessThanOrEqual(100);
      expect(q.intermediate).toBeGreaterThanOrEqual(1);
      expect(q.operandC).toBeGreaterThanOrEqual(1);
      const op1Low = q.operator === '+' || q.operator === '-';
      // 乘法因子不超过 10（注意 intermediate 可能是乘积，不是因子）
      if (q.operator === '×') {
        expect(q.operandA).toBeLessThanOrEqual(10);
        expect(q.operandB).toBeLessThanOrEqual(10);
      }
      if (q.operator2 === '×') {
        if (op1Low) {
          // 先算后两个数：b、c 是乘数
          expect(q.operandB).toBeLessThanOrEqual(10);
          expect(q.operandC!).toBeLessThanOrEqual(10);
        } else {
          // 从左到右：intermediate、c 是乘数
          expect(q.intermediate!).toBeLessThanOrEqual(10);
          expect(q.operandC!).toBeLessThanOrEqual(10);
        }
      }
      // 除法除数不超过 10
      if (q.operator === '÷') expect(q.operandB).toBeLessThanOrEqual(10);
      if (q.operator2 === '÷') expect(q.operandC!).toBeLessThanOrEqual(10);
    }
  });

  it('四则混合（第 20 关）：先乘除后加减，答案 1～200，全部为正整数', () => {
    const rng = new SeededRandom(8888);
    for (let i = 0; i < 3000; i += 1) {
      const q = createQuestion(20, rng);
      expect(q.knowledgePoint).toBe('mix200');
      const ev = evaluateTwoSteps(q.operandA, q.operator, q.operandB, q.operator2!, q.operandC!);
      expect(q.answer).toBe(ev.answer);
      expect(Number.isInteger(q.answer)).toBe(true);
      expect(q.answer).toBeGreaterThanOrEqual(1);
      expect(q.answer).toBeLessThanOrEqual(200);
      expect(q.intermediate).toBeGreaterThanOrEqual(1);
      expect(q.operandC).toBeGreaterThanOrEqual(1);
    }
  });

  it('进阶关卡不出现 0，且两级混合题提示为两步链条', () => {
    for (const level of [16, 18, 19, 20]) {
      const rng = new SeededRandom(level * 999 + 1);
      for (let i = 0; i < 1000; i += 1) {
        const q = createQuestion(level as DifficultyLevel, rng);
        const values = [q.operandA, q.operandB, q.answer, ...q.options, q.operandC!, q.intermediate!];
        expect(values.every((v) => v >= 1), `等级 ${level} 出现 0`).toBe(true);
        expect(q.hint.visual.type).toBe('chain');
        expect(q.hint.visual.chain?.steps).toHaveLength(2);
      }
    }
  });

  it('简单四则与四则混合提示的两步表达式与真实计算顺序一致', () => {
    for (const level of [19, 20] as const) {
      const rng = new SeededRandom(level * 31 + 9);
      // 找到一道「先算后两个数」的题（第一个是加减、第二个是乘除）
      let checked = 0;
      for (let i = 0; i < 5000 && checked < 50; i += 1) {
        const q = createQuestion(level, rng);
        const rightFirst = !['×', '÷'].includes(q.operator) && ['×', '÷'].includes(q.operator2!);
        if (!rightFirst) continue;
        checked += 1;
        const steps = q.hint.visual.chain!.steps;
        expect(steps[0].expression).toBe(`${q.operandB} ${q.operator2} ${q.operandC}`);
        expect(steps[1].expression).toBe(`${q.operandA} ${q.operator} ${q.intermediate}`);
        expect(steps[0].result).toBe(q.intermediate);
        expect(steps[1].result).toBe(q.answer);
        // 提示文字里的第二步也必须是正确表达式，不能是中间结果重复乘除
        expect(q.hint.steps[1]).toContain(`${q.operandA} ${q.operator} ${q.intermediate}`);
      }
      expect(checked).toBeGreaterThan(0);
    }
  });

  it('数字过河交替模式：两数加减关每关加减大致各半', () => {
    // 仅检查两数加减难度（1/2/3/4/5/6/9/10/11）；三数连加减与乘除关不适用此规则
    const twoTermLevels = [1, 2, 3, 4, 5, 6, 9, 10, 11];
    for (const level of twoTermLevels) {
      for (const seed of [1, 2, 3, 4, 5, 6, 7, 8]) {
        const questions = generateQuestions(level as never, { count: 5, rng: new SeededRandom(level * 1000 + seed), alternateAddSub: true });
        let add = 0;
        let sub = 0;
        for (const q of questions) {
          if (q.operandC !== undefined) continue; // 跳过三数题
          if (q.operator === '+') add += 1;
          else if (q.operator === '-') sub += 1;
        }
        const total = add + sub;
        if (total === 0) continue;
        expect(sub / total, `难度 ${level} 种子 ${seed} 减法占比异常`).toBeGreaterThanOrEqual(0.3);
        expect(sub / total, `难度 ${level} 种子 ${seed} 减法占比异常`).toBeLessThanOrEqual(0.7);
      }
    }
  });
});
