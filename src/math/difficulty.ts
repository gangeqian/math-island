import type {
  DifficultyLevel,
  KnowledgePoint,
  LevelConfig,
  Operator,
  RandomSource,
} from '../core/types';
import { pickOne, randomInt } from './random';
import { evaluateTwoSteps, isHighPriority } from './evaluate';

export interface OperandPlan {
  a: number;
  b: number;
  operator: Operator;
  knowledgePoint: KnowledgePoint;
  /** 第三个操作数，仅三数题目使用 */
  operandC?: number;
  /** 第二个运算符，仅三数题目使用 */
  operator2?: Operator;
  /** 由规划器精确算出的最终答案，乘法/除法/混合运算必须提供 */
  answer?: number;
  /** 由规划器精确算出的中间结果，混合运算提示使用 */
  intermediate?: number;
  /** 混合运算提示中「先算那一步」的表达式，如 4 × 5 */
  firstStepExpression?: string;
  /** 混合运算提示中「第二步」的表达式，如 3 + 20 */
  secondStepExpression?: string;
}

export const DIFFICULTIES: LevelConfig[] = [
  {
    level: 1,
    name: '5以内加减法',
    shortName: '5以内',
    description: '从最小的数字开始，认识加减法',
    example: '2 + 3 或 5 - 2',
  },
  {
    level: 2,
    name: '10以内加减法',
    shortName: '10以内',
    description: '熟练十以内的计算',
    example: '4 + 5 或 9 - 6',
  },
  {
    level: 3,
    name: '20以内不进位加法和不退位减法',
    shortName: '不进位不退位',
    description: '认识十几，计算不跨十',
    example: '12 + 5 或 18 - 4',
  },
  {
    level: 4,
    name: '20以内进位加法',
    shortName: '进位加法',
    description: '练习凑十法，跨过十这个关口',
    example: '8 + 7 或 9 + 6',
  },
  {
    level: 5,
    name: '20以内退位减法',
    shortName: '退位减法',
    description: '从十位借一，再减个位',
    example: '13 - 8 或 16 - 9',
  },
  {
    level: 6,
    name: '20以内混合加减法',
    shortName: '混合练习',
    description: '加减法混合，综合练一练',
    example: '7 + 8 或 15 - 7',
  },
  {
    level: 7,
    name: '10以内三数连加减',
    shortName: '三数10以内',
    description: '三个数连着算，一步一步来',
    example: '2 + 3 + 4 或 9 - 2 - 3',
  },
  {
    level: 8,
    name: '20以内三数连加减',
    shortName: '三数20以内',
    description: '二十以内三个数连加减',
    example: '5 + 6 + 7 或 15 - 7 + 9',
  },
  {
    level: 9,
    name: '30以内加减法',
    shortName: '30以内',
    description: '数字变大啦，三十以内加减法',
    example: '23 + 6 或 28 - 9',
  },
  {
    level: 10,
    name: '50以内加减法',
    shortName: '50以内',
    description: '五十以内加减法，试试两位数',
    example: '36 + 12 或 47 - 18',
  },
  {
    level: 11,
    name: '100以内加减法',
    shortName: '100以内',
    description: '两位数加减，跨过新的关口',
    example: '58 + 27 或 82 - 35',
  },
  {
    level: 12,
    name: '40以内三数连加减',
    shortName: '三数40以内',
    description: '四十以内三个数连加减',
    example: '12 + 8 + 15 或 30 - 11 + 9',
  },
  {
    level: 13,
    name: '100以内三数连加减',
    shortName: '三数100以内',
    description: '一百以内三个数连加减',
    example: '25 + 30 + 18 或 90 - 25 - 30',
  },
  {
    level: 14,
    name: '6以内乘法',
    shortName: '乘法6以内',
    description: '认识乘法，从 6 以内开始',
    example: '3 × 4 或 5 × 2',
  },
  {
    level: 15,
    name: '10以内乘法',
    shortName: '乘法10以内',
    description: '背乘法口诀，十以内乘法',
    example: '6 × 7 或 8 × 9',
  },
  {
    level: 16,
    name: '乘法加减混合',
    shortName: '乘加乘减',
    description: '先算乘法，再加减一个数',
    example: '6 × 7 + 8 或 9 × 5 - 12',
  },
  {
    level: 17,
    name: '100以内除法',
    shortName: '除法100以内',
    description: '学除法，正好分完没有余数',
    example: '24 ÷ 6 或 72 ÷ 8',
  },
  {
    level: 18,
    name: '乘除混合',
    shortName: '乘除混合',
    description: '先乘起来，再平均分',
    example: '3 × 8 ÷ 4 或 6 × 6 ÷ 9',
  },
  {
    level: 19,
    name: '简单三数四则',
    shortName: '简单四则',
    description: '三个数加减乘除混合，乘数除数都不超过 10',
    example: '3 + 4 × 5 或 24 ÷ 6 + 8',
  },
  {
    level: 20,
    name: '四则混合挑战',
    shortName: '四则混合',
    description: '加减乘除混合，数字更大，先算乘除',
    example: '8 × 6 - 12 或 7 + 9 × 4',
  },
];

/**
 * 认知难度档位：1 最易、8 最难。关卡编号是学习路径顺序，不等于认知难度，
 * 激励参数（胡萝卜、连对门槛、限时）一律按本档位标定，与编号解耦。
 * 典型例子：10 以内乘法（第 15 关）靠九九口诀记忆，档位只有 3，奖励明显偏低；
 * 100 以内除法、乘除混合、四则混合要逆向思考与多步运算，档位最高。
 */
export type EffortTier = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export const EFFORT_TIERS: EffortTier[] = [1, 2, 3, 4, 5, 6, 7, 8];

/** 每个关卡的认知难度档位 */
export const EFFORT_TIER_BY_LEVEL: Record<DifficultyLevel, EffortTier> = {
  1: 1,   // 5 以内加减
  2: 2,   // 10 以内加减
  3: 3,   // 20 以内不进位加法和不退位减法
  4: 4,   // 20 以内进位加法
  5: 5,   // 20 以内退位减法
  6: 6,   // 20 以内混合加减
  7: 3,   // 10 以内三数连加减，数字小、步数少
  8: 6,   // 20 以内三数连加减，步数多
  9: 4,   // 30 以内加减
  10: 5,  // 50 以内加减
  11: 6,  // 100 以内加减
  12: 6,  // 40 以内三数连加减
  13: 7,  // 100 以内三数连加减
  14: 2,  // 6 以内乘法，口诀入门
  15: 3,  // 10 以内乘法，九九口诀机械记忆，认知难度低
  16: 6,  // 乘法加减混合
  17: 7,  // 100 以内除法，逆向思考
  18: 7,  // 乘除混合，两步运算
  19: 7,  // 简单三数四则，乘数除数不超过 10，先乘除后加减
  20: 8,  // 四则混合挑战，数字更大
};

export function effortTierFor(level: DifficultyLevel): EffortTier {
  return EFFORT_TIER_BY_LEVEL[level] ?? 1;
}

export const LEVELS_PER_DIFFICULTY = 10;

export function getDifficultyConfig(level: DifficultyLevel): LevelConfig {
  return DIFFICULTIES[level - 1];
}

export function getKnowledgeLabel(point: KnowledgePoint): string {
  const labels: Record<KnowledgePoint, string> = {
    add10: '10以内加法',
    sub10: '10以内减法',
    add20NoCarry: '20以内不进位加法',
    sub20NoBorrow: '20以内不退位减法',
    add20Carry: '20以内进位加法',
    sub20Borrow: '20以内退位减法',
    chain10: '10以内三数连加减',
    chain20: '20以内三数连加减',
    add30: '30以内加法',
    sub30: '30以内减法',
    add50: '50以内加法',
    sub50: '50以内减法',
    add100: '100以内加法',
    sub100: '100以内减法',
    chain40: '40以内三数连加减',
    chain100: '100以内三数连加减',
    mul6: '6以内乘法',
    mul10: '10以内乘法',
    mulAddSub100: '乘法加减混合',
    div100: '100以内除法',
    mulDiv: '乘除混合',
    mixSimple: '简单三数四则',
    mix200: '四则混合运算',
    beachCompare: '数字比大小',
    beachSequence: '数字规律',
    beachWord: '情境应用题',
    beachFill: '算式填空',
    beachMulConcept: '乘法概念',
    beachAverage: '平均分',
    beachDivision: '除法入门',
    beachLogic: '逻辑推理',
    beachMultiStep: '多步综合',
    beachChainMix: '三数加减混合',
    jungleCompare: '丛林数字比大小',
    jungleSequence: '丛林数字规律',
    jungleWord: '丛林情境应用题',
    jungleFill: '丛林算式填空',
    jungleLogic: '丛林逻辑推理',
    jungleMultiStep: '丛林多步综合',
    jungleChainMix: '丛林三数加减混合',
    jungleMulConcept: '丛林乘法概念',
    jungleAverage: '丛林平均分',
    jungleDivision: '丛林除法入门',
    oceanCompare: '海底数字比大小',
    oceanSequence: '海底数字规律',
    oceanWord: '海底情境应用题',
    oceanFill: '海底算式填空',
    oceanLogic: '海底逻辑推理',
    oceanMultiStep: '海底多步综合',
    oceanChainMix: '海底三数加减混合',
    oceanMulConcept: '海底乘法概念',
    oceanAverage: '海底平均分',
    oceanDivision: '海底除法入门',
  };
  return labels[point];
}

/**
 * 题目中不出现 0：操作数从 1 起，减法结果至少为 1。
 * 这样题面、答案和干扰项都不会出现 0，符合低龄儿童练习习惯。
 */
function planWithin(max: number, rng: RandomSource, desired?: '+' | '-'): OperandPlan {
  const operator: Operator = desired ?? pickOne(rng, ['+', '-'] as const);
  if (operator === '+') {
    const a = randomInt(rng, 1, max - 1);
    const b = randomInt(rng, 1, max - a);
    return { a, b, operator, knowledgePoint: 'add10' };
  }
  const a = randomInt(rng, 2, max);
  const b = randomInt(rng, 1, a - 1);
  return { a, b, operator, knowledgePoint: 'sub10' };
}

function planNoCarry(rng: RandomSource, desired?: '+' | '-'): OperandPlan {
  const operator: Operator = desired ?? pickOne(rng, ['+', '-'] as const);
  if (operator === '+') {
    // 19 在不进位加法里只能配 0，这里上限收到 18，个位也最小留 1
    const a = randomInt(rng, 10, 18);
    const upper = Math.min(20 - a, 9 - (a % 10));
    const b = randomInt(rng, 1, upper);
    return { a, b, operator, knowledgePoint: 'add20NoCarry' };
  }
  // a 的个位至少是 1，减数取 1 到个位，既不退位也不出现 0
  const a = randomInt(rng, 11, 19);
  const b = randomInt(rng, 1, a % 10);
  return { a, b, operator, knowledgePoint: 'sub20NoBorrow' };
}

function planCarryAddition(rng: RandomSource): OperandPlan {
  for (let attempt = 0; attempt < 400; attempt += 1) {
    const a = randomInt(rng, 1, 19);
    const b = randomInt(rng, 1, 20 - a);
    if ((a % 10) + (b % 10) >= 10) {
      return { a, b, operator: '+', knowledgePoint: 'add20Carry' };
    }
  }
  return { a: 8, b: 7, operator: '+', knowledgePoint: 'add20Carry' };
}

function planBorrowSubtraction(rng: RandomSource): OperandPlan {
  // 退位减法的减数取一位数，保证「从 10 借位」的教学提示始终正确
  for (let attempt = 0; attempt < 400; attempt += 1) {
    const a = randomInt(rng, 11, 20);
    const b = randomInt(rng, 1, 9);
    if (a % 10 < b) {
      return { a, b, operator: '-', knowledgePoint: 'sub20Borrow' };
    }
  }
  return { a: 13, b: 8, operator: '-', knowledgePoint: 'sub20Borrow' };
}

/**
 * 三数连加减：连加、连减、加后减、减后加四种形式。
 * 每一步的中间结果和最终结果都必须在 1 到 max 之间，且不能出现 0。
 */
function planChain(max: number, knowledgePoint: KnowledgePoint, rng: RandomSource, desired?: '+' | '-'): OperandPlan {
  for (let attempt = 0; attempt < 600; attempt += 1) {
    const operator: Operator = desired ?? pickOne(rng, ['+', '-'] as const);
    const operator2: Operator = pickOne(rng, ['+', '-'] as const);
    const a = randomInt(rng, 1, max);
    const b = randomInt(rng, 1, max);
    const operandC = randomInt(rng, 1, max);
    const mid = operator === '+' ? a + b : a - b;
    const answer = operator2 === '+' ? mid + operandC : mid - operandC;
    if (mid >= 1 && mid <= max && answer >= 1 && answer <= max) {
      return { a, b, operandC, operator, operator2, knowledgePoint };
    }
  }
  // 兜底：题库足够大，理论上不会走到这里，仍给出一个合法题目
  const fallback = max === 10
    ? { a: 2, b: 3, operandC: 4 }
    : { a: 5, b: 6, operandC: 7 };
  return {
    ...fallback,
    operator: '+',
    operator2: '+',
    knowledgePoint,
  };
}

/** 30/50/100 以内两数加减：操作数从 1 起，减法保证结果为正 */
function planWithinRange(
  max: number,
  addPoint: KnowledgePoint,
  subPoint: KnowledgePoint,
  rng: RandomSource,
  desired?: '+' | '-',
): OperandPlan {
  const operator: Operator = desired ?? pickOne(rng, ['+', '-'] as const);
  if (operator === '+') {
    const a = randomInt(rng, 1, max - 1);
    const b = randomInt(rng, 1, max - a);
    return { a, b, operator, knowledgePoint: addPoint, answer: a + b };
  }
  const a = randomInt(rng, 2, max);
  const b = randomInt(rng, 1, a - 1);
  return { a, b, operator, knowledgePoint: subPoint, answer: a - b };
}

/** 乘法：两个乘数都在 1 到 maxFactor 之间，积不超过 maxFactor² */
function planMultiply(maxFactor: number, point: KnowledgePoint, rng: RandomSource): OperandPlan {
  const a = randomInt(rng, 2, maxFactor);
  const b = randomInt(rng, 2, maxFactor);
  return { a, b, operator: '×', knowledgePoint: point, answer: a * b };
}

/** 100 以内整除：先定除数与商，再回推被除数，保证整除且被除数不超过 100 */
function planDivide(rng: RandomSource): OperandPlan {
  for (let attempt = 0; attempt < 400; attempt += 1) {
    const divisor = randomInt(rng, 2, 12);
    const quotient = randomInt(rng, 2, Math.floor(100 / divisor));
    const dividend = divisor * quotient;
    if (dividend >= 2 && dividend <= 100 && quotient >= 2) {
      return {
        a: dividend, b: divisor, operator: '÷', knowledgePoint: 'div100', answer: quotient,
      };
    }
  }
  return { a: 24, b: 6, operator: '÷', knowledgePoint: 'div100', answer: 4 };
}

/** 乘法加减混合：先算 a×b（10 以内），再加减一个 100 以内数，中间结果与答案都不为 0 */
function planMulAddSub(rng: RandomSource): OperandPlan {
  for (let attempt = 0; attempt < 600; attempt += 1) {
    const a = randomInt(rng, 2, 9);
    const b = randomInt(rng, 2, 9);
    const product = a * b;
    const operator2: Operator = pickOne(rng, ['+', '-'] as const);
    if (operator2 === '+') {
      const c = randomInt(rng, 2, 99);
      return {
        a, b, operator: '×', operandC: c, operator2, knowledgePoint: 'mulAddSub100',
        answer: product + c, intermediate: product, firstStepExpression: `${a} × ${b}`,
        secondStepExpression: `${product} + ${c}`,
      };
    }
    if (product >= 3) {
      const c = randomInt(rng, 1, product - 1);
      return {
        a, b, operator: '×', operandC: c, operator2, knowledgePoint: 'mulAddSub100',
        answer: product - c, intermediate: product, firstStepExpression: `${a} × ${b}`,
        secondStepExpression: `${product} - ${c}`,
      };
    }
  }
  return {
    a: 6, b: 7, operator: '×', operandC: 8, operator2: '+', knowledgePoint: 'mulAddSub100',
    answer: 50, intermediate: 42, firstStepExpression: '6 × 7', secondStepExpression: '42 + 8',
  };
}

/** 乘除混合：先算 a×b（10 以内），再整除 c，c 取乘积的因数保证整除 */
function planMulDiv(rng: RandomSource): OperandPlan {
  for (let attempt = 0; attempt < 600; attempt += 1) {
    const a = randomInt(rng, 2, 9);
    const b = randomInt(rng, 2, 9);
    const product = a * b;
    const factors: number[] = [];
    for (let f = 2; f <= product; f += 1) {
      if (product % f === 0 && product / f >= 1) factors.push(f);
    }
    if (factors.length === 0) continue;
    const c = pickOne(rng, factors);
    return {
      a, b, operator: '×', operandC: c, operator2: '÷', knowledgePoint: 'mulDiv',
      answer: product / c, intermediate: product, firstStepExpression: `${a} × ${b}`,
      secondStepExpression: `${product} ÷ ${c}`,
    };
  }
  return {
    a: 3, b: 8, operator: '×', operandC: 4, operator2: '÷', knowledgePoint: 'mulDiv',
    answer: 6, intermediate: 24, firstStepExpression: '3 × 8', secondStepExpression: '24 ÷ 4',
  };
}

/**
 * 为四则混合生成一个运算对：x op y = result，保证 result 为正整数且不超上限。
 * 除法通过「除数×商」回推被除数来保证整除。
 */
function planPair(op: Operator, rng: RandomSource, maxResult: number): { x: number; y: number; result: number } | null {
  if (op === '+') {
    if (maxResult < 2) return null;
    const x = randomInt(rng, 1, maxResult - 1);
    const y = randomInt(rng, 1, maxResult - x);
    return { x, y, result: x + y };
  }
  if (op === '-') {
    if (maxResult < 2) return null;
    const x = randomInt(rng, 2, maxResult);
    const y = randomInt(rng, 1, x - 1);
    return { x, y, result: x - y };
  }
  if (op === '×') {
    const x = randomInt(rng, 2, 12);
    const y = randomInt(rng, 2, 12);
    return { x, y, result: x * y };
  }
  const y = randomInt(rng, 2, 12);
  const result = randomInt(rng, 1, Math.max(1, Math.floor(maxResult / y)));
  return { x: y * result, y, result };
}

/** 四则混合：按先乘除后加减生成，结果 1～200，每步正整数且整除 */
function planMix200(rng: RandomSource): OperandPlan {
  const ops: Operator[] = ['+', '-', '×', '÷'];
  for (let attempt = 0; attempt < 2000; attempt += 1) {
    const op1 = pickOne(rng, ops);
    const op2 = pickOne(rng, ops);
    // 先算后两个数：第一个是低优先级、第二个是高优先级
    const firstPairOnRight = !isHighPriority(op1) && isHighPriority(op2);
    if (firstPairOnRight) {
      const pair = planPair(op2, rng, 60);
      if (!pair || pair.result < 1 || pair.result > 200) continue;
      const mid = pair.result;
      const b = pair.x;
      const c = pair.y;
      if (op1 === '+') {
        const a = randomInt(rng, 1, 200 - mid);
        if (a < 1) continue;
        const ev = evaluateTwoSteps(a, op1, b, op2, c);
        return { a, b, operandC: c, operator: op1, operator2: op2, knowledgePoint: 'mix200', ...pickEval(ev) };
      }
      // 减法：a 必须大于 mid，保证结果为正
      if (mid >= 200) continue;
      const a = randomInt(rng, mid + 1, 200);
      const ev = evaluateTwoSteps(a, op1, b, op2, c);
      return { a, b, operandC: c, operator: op1, operator2: op2, knowledgePoint: 'mix200', ...pickEval(ev) };
    }
    // 其余情况从左到右先算前两个数
    const pair = planPair(op1, rng, 60);
    if (!pair) continue;
    const a = pair.x;
    const b = pair.y;
    const mid = pair.result;
    let c: number;
    if (op2 === '+') {
      if (mid >= 200) continue;
      c = randomInt(rng, 1, 200 - mid);
    } else if (op2 === '-') {
      if (mid < 2) continue;
      c = randomInt(rng, 1, mid - 1);
    } else if (op2 === '×') {
      if (mid > 200) continue;
      c = randomInt(rng, 1, Math.max(1, Math.floor(200 / mid)));
    } else {
      const factors: number[] = [];
      for (let f = 2; f <= mid; f += 1) {
        if (mid % f === 0) factors.push(f);
      }
      if (factors.length === 0) continue;
      c = pickOne(rng, factors);
    }
    const ev = evaluateTwoSteps(a, op1, b, op2, c);
    if (!Number.isInteger(ev.answer) || ev.answer < 1 || ev.answer > 200 || ev.firstResult < 1) continue;
    return { a, b, operandC: c, operator: op1, operator2: op2, knowledgePoint: 'mix200', ...pickEval(ev) };
  }
  // 兜底：3 + 4 × 5 = 23
  return {
    a: 3, b: 4, operator: '+', operandC: 5, operator2: '×', knowledgePoint: 'mix200',
    answer: 23, intermediate: 20, firstStepExpression: '4 × 5', secondStepExpression: '3 + 20',
  };
}

/**
 * 简单四则的运算对：乘法的两个因子都不超过 10，除法的除数与商都不超过 10，
 * 加减数不超过 100。除法用「除数×商」回推被除数，保证整除。
 */
function planSimplePair(op: Operator, rng: RandomSource): { x: number; y: number; result: number } | null {
  if (op === '+') {
    const x = randomInt(rng, 1, 90);
    const y = randomInt(rng, 1, 100 - x);
    return { x, y, result: x + y };
  }
  if (op === '-') {
    const x = randomInt(rng, 2, 100);
    const y = randomInt(rng, 1, x - 1);
    return { x, y, result: x - y };
  }
  if (op === '×') {
    const x = randomInt(rng, 2, 10);
    const y = randomInt(rng, 2, 10);
    return { x, y, result: x * y };
  }
  const y = randomInt(rng, 2, 10);
  const result = randomInt(rng, 2, 10);
  const x = y * result;
  if (x > 100) return null;
  return { x, y, result };
}

/**
 * 简单三数四则混合：先乘除后加减，乘数不超过 10、除数不超过 10，结果 1～100。
 * 三数里至少含一个乘或除，避免退化成普通连加减。
 */
function planMixSimple(rng: RandomSource): OperandPlan {
  const ops: Operator[] = ['+', '-', '×', '÷'];
  for (let attempt = 0; attempt < 2000; attempt += 1) {
    const op1 = pickOne(rng, ops);
    const op2 = pickOne(rng, ops);
    // 必须含乘法或除法，否则退化为普通连加减，交给更低关卡
    if (!isHighPriority(op1) && !isHighPriority(op2)) continue;
    // 先算后两个数：第一个是低优先级、第二个是高优先级
    const firstPairOnRight = !isHighPriority(op1) && isHighPriority(op2);
    if (firstPairOnRight) {
      const pair = planSimplePair(op2, rng);
      if (!pair) continue;
      const mid = pair.result;
      const b = pair.x;
      const c = pair.y;
      if (mid >= 100) continue;
      if (op1 === '-' && mid >= 100) continue;
      const a = op1 === '+'
        ? randomInt(rng, 1, 100 - mid)
        : randomInt(rng, mid + 1, 100);
      const ev = evaluateTwoSteps(a, op1, b, op2, c);
      if (!Number.isInteger(ev.answer) || ev.answer < 1 || ev.answer > 100 || ev.firstResult < 1) continue;
      return { a, b, operandC: c, operator: op1, operator2: op2, knowledgePoint: 'mixSimple', ...pickEval(ev) };
    }
    // 其余情况从左到右先算前两个数
    const pair = planSimplePair(op1, rng);
    if (!pair) continue;
    const a = pair.x;
    const b = pair.y;
    const mid = pair.result;
    let c: number;
    if (op2 === '+') {
      if (mid >= 100) continue;
      c = randomInt(rng, 1, 100 - mid);
    } else if (op2 === '-') {
      if (mid < 2) continue;
      c = randomInt(rng, 1, mid - 1);
    } else if (op2 === '×') {
      // mid 也是乘数，必须不超过 10
      if (mid > 10) continue;
      c = randomInt(rng, 2, 10);
    } else {
      // 除数不超过 10，从 mid 的不超过 10 的因数里挑
      const factors: number[] = [];
      for (let f = 2; f <= 10; f += 1) {
        if (mid % f === 0) factors.push(f);
      }
      if (factors.length === 0) continue;
      c = pickOne(rng, factors);
    }
    const ev = evaluateTwoSteps(a, op1, b, op2, c);
    if (!Number.isInteger(ev.answer) || ev.answer < 1 || ev.answer > 100 || ev.firstResult < 1) continue;
    return { a, b, operandC: c, operator: op1, operator2: op2, knowledgePoint: 'mixSimple', ...pickEval(ev) };
  }
  // 兜底：3 + 4 × 5 = 23，乘数都不超过 10
  return {
    a: 3, b: 4, operator: '+', operandC: 5, operator2: '×', knowledgePoint: 'mixSimple',
    answer: 23, intermediate: 20, firstStepExpression: '4 × 5', secondStepExpression: '3 + 20',
  };
}

function pickEval(ev: { answer: number; firstResult: number; firstExpression: string; secondExpression: string }) {
  return {
    answer: ev.answer,
    intermediate: ev.firstResult,
    firstStepExpression: ev.firstExpression,
    secondStepExpression: ev.secondExpression,
  };
}

/**
 * desired 为交替模式下期望的运算符（'+'/'-'）。仅影响支持加减切换的关卡，
 * 传 undefined 时行为与原来完全一致，保证难度定义测试不受影响。
 */
export function planOperands(level: DifficultyLevel, rng: RandomSource, desired?: '+' | '-'): OperandPlan {
  switch (level) {
    case 1:
      return planWithin(5, rng, desired);
    case 2:
      return planWithin(10, rng, desired);
    case 3:
      return planNoCarry(rng, desired);
    case 4:
      // 专项进位加关：交替模式下用 20 以内两数加减按期望运算符出题，保持知识点与运算符一致
      return desired ? planWithin(20, rng, desired) : planCarryAddition(rng);
    case 5:
      // 专项退位减关：同上
      return desired ? planWithin(20, rng, desired) : planBorrowSubtraction(rng);
    case 6: {
      // 20 以内混合关：交替模式下直接用两数加减按期望运算符出题，保证整关加减均衡
      if (desired) return planWithin(20, rng, desired);
      const sourceLevel = pickOne(rng, [2, 3, 4, 5] as const);
      return planOperands(sourceLevel, rng);
    }
    case 7:
      return planChain(10, 'chain10', rng, desired);
    case 8:
      return planChain(20, 'chain20', rng, desired);
    case 9:
      return planWithinRange(30, 'add30', 'sub30', rng, desired);
    case 10:
      return planWithinRange(50, 'add50', 'sub50', rng, desired);
    case 11:
      return planWithinRange(100, 'add100', 'sub100', rng, desired);
    case 12:
      return planChain(40, 'chain40', rng, desired);
    case 13:
      return planChain(100, 'chain100', rng, desired);
    case 14:
      return planMultiply(6, 'mul6', rng);
    case 15:
      return planMultiply(9, 'mul10', rng);
    case 16:
      return planMulAddSub(rng);
    case 17:
      return planDivide(rng);
    case 18:
      return planMulDiv(rng);
    case 19:
      return planMixSimple(rng);
    case 20:
      return planMix200(rng);
  }
}
