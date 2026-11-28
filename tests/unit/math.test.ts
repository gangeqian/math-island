import { describe, expect, it } from 'vitest';
import type { DifficultyLevel, Question } from '../../src/core/types';
import { generateOptions } from '../../src/math/answer-generator';
import { DIFFICULTIES } from '../../src/math/difficulty';
import { generateHint } from '../../src/math/hint-generator';
import { generateQuestions, createQuestion } from '../../src/math/question-generator';
import { SeededRandom } from '../../src/math/random';
import { accuracyPercent, evaluateStars } from '../../src/math/statistics';

const LEVELS: DifficultyLevel[] = [1, 2, 3, 4, 5, 6, 7, 8];

function checkLevelRule(question: Question): void {
  const {
    operandA: a,
    operandB: b,
    operandC: c,
    operator,
    operator2,
    answer,
    knowledgePoint,
  } = question;
  expect(a).toBeGreaterThanOrEqual(1);
  expect(b).toBeGreaterThanOrEqual(1);
  expect(a).toBeLessThanOrEqual(20);
  expect(b).toBeLessThanOrEqual(20);
  expect(answer).toBeGreaterThanOrEqual(1);
  expect(answer).toBeLessThanOrEqual(20);

  const isChain = knowledgePoint === 'chain10' || knowledgePoint === 'chain20';
  if (isChain) {
    expect(c).toBeGreaterThanOrEqual(1);
    expect(c!).toBeLessThanOrEqual(20);
    expect(operator2).toBeDefined();
    const mid = operator === '+' ? a + b : a - b;
    const expected = operator2 === '+' ? mid + c! : mid - c!;
    expect(mid).toBeGreaterThanOrEqual(1);
    expect(answer).toBe(expected);
    const max = knowledgePoint === 'chain10' ? 10 : 20;
    expect(Math.max(a, b, c!, mid, answer)).toBeLessThanOrEqual(max);
    expect(question.expression).toBe(`${a} ${operator} ${b} ${operator2} ${c}`);
    expect(question.hint.visual.type).toBe('chain');
    expect(question.hint.visual.chain?.steps).toHaveLength(2);
    return;
  }

  expect(answer).toBe(operator === '+' ? a + b : a - b);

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
        expect(Math.max(...question.options)).toBeLessThanOrEqual(20);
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
        if (question.operator === '-') {
          expect(question.answer).toBeGreaterThanOrEqual(1);
          expect(question.operandA).toBeGreaterThan(question.operandB);
        }
        if (question.operator2 === '-') {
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
    expect(DIFFICULTIES).toHaveLength(8);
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
