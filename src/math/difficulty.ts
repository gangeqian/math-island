import type {
  DifficultyLevel,
  KnowledgePoint,
  LevelConfig,
  Operator,
  RandomSource,
} from '../core/types';
import { pickOne, randomInt } from './random';

export interface OperandPlan {
  a: number;
  b: number;
  operator: Operator;
  knowledgePoint: KnowledgePoint;
  /** 第三个操作数，仅三数连加减使用 */
  operandC?: number;
  /** 第二个运算符，仅三数连加减使用 */
  operator2?: Operator;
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
];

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
  };
  return labels[point];
}

/**
 * 题目中不出现 0：操作数从 1 起，减法结果至少为 1。
 * 这样题面、答案和干扰项都不会出现 0，符合低龄儿童练习习惯。
 */
function planWithin(max: number, rng: RandomSource): OperandPlan {
  const operator: Operator = pickOne(rng, ['+', '-'] as const);
  if (operator === '+') {
    const a = randomInt(rng, 1, max - 1);
    const b = randomInt(rng, 1, max - a);
    return { a, b, operator, knowledgePoint: 'add10' };
  }
  const a = randomInt(rng, 2, max);
  const b = randomInt(rng, 1, a - 1);
  return { a, b, operator, knowledgePoint: 'sub10' };
}

function planNoCarry(rng: RandomSource): OperandPlan {
  const operator: Operator = pickOne(rng, ['+', '-'] as const);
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
function planChain(max: number, knowledgePoint: KnowledgePoint, rng: RandomSource): OperandPlan {
  for (let attempt = 0; attempt < 600; attempt += 1) {
    const operator: Operator = pickOne(rng, ['+', '-'] as const);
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

export function planOperands(level: DifficultyLevel, rng: RandomSource): OperandPlan {
  switch (level) {
    case 1:
      return planWithin(5, rng);
    case 2:
      return planWithin(10, rng);
    case 3:
      return planNoCarry(rng);
    case 4:
      return planCarryAddition(rng);
    case 5:
      return planBorrowSubtraction(rng);
    case 6: {
      const sourceLevel = pickOne(rng, [2, 3, 4, 5] as const);
      return planOperands(sourceLevel, rng);
    }
    case 7:
      return planChain(10, 'chain10', rng);
    case 8:
      return planChain(20, 'chain20', rng);
  }
}
