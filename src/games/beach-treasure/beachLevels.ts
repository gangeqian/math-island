import type { DifficultyLevel, KnowledgePoint } from '../../core/types';
import { BEACH_REGIONS } from './beachConfig';
import type { BeachBlueprint, BeachLevelConfig, BlueprintType } from './types';

type Row = [
  BlueprintType, KnowledgePoint, string | undefined, number | undefined,
  BlueprintType, KnowledgePoint, string | undefined, number | undefined,
  BlueprintType, KnowledgePoint, string | undefined, number | undefined,
  BlueprintType, KnowledgePoint, string | undefined, number | undefined,
  BlueprintType, KnowledgePoint, string | undefined, number | undefined,
];

function bp(type: BlueprintType, kp: KnowledgePoint, op?: string, max?: number): BeachBlueprint {
  return { type, knowledgePoint: kp, op, max, theme: 'treasure' };
}

/** 50 关 × 5 题蓝图：第 1、2 题基础，第 3 题进阶，第 4 题应用，第 5 题综合 */
const ROWS: Row[] = [
  // 第一岛：贝壳浅滩
  ['calc', 'add10', '+', 5, 'calc', 'add10', '+', 5, 'calc', 'add10', '+', 5, 'word', 'beachWord', '+', 5, 'compare', 'beachCompare', undefined, 5],
  ['calc', 'sub10', '-', 5, 'calc', 'sub10', '-', 5, 'calc', 'sub10', '-', 5, 'word', 'beachWord', '-', 5, 'sequence', 'beachSequence', undefined, 5],
  ['calc', 'add10', '+', 10, 'calc', 'add10', '+', 10, 'calc', 'add10', '+', 10, 'word', 'beachWord', '+', 10, 'fill', 'beachFill', '+', 10],
  ['calc', 'sub10', '-', 10, 'calc', 'sub10', '-', 10, 'calc', 'sub10', '-', 10, 'word', 'beachWord', '-', 10, 'sequence', 'beachSequence', undefined, 10],
  ['calc', 'add10', '+', 10, 'calc', 'sub10', '-', 10, 'fill', 'beachFill', undefined, 10, 'word', 'beachWord', undefined, 10, 'compare', 'beachCompare', undefined, 10],
  ['calc', 'add20NoCarry', '+', 20, 'calc', 'add20NoCarry', '+', 20, 'calc', 'add20NoCarry', '+', 20, 'word', 'beachWord', '+', 20, 'fill', 'beachFill', '+', 20],
  ['calc', 'sub20NoBorrow', '-', 20, 'calc', 'sub20NoBorrow', '-', 20, 'calc', 'sub20NoBorrow', '-', 20, 'word', 'beachWord', '-', 20, 'sequence', 'beachSequence', undefined, 20],
  ['compare', 'beachCompare', undefined, 10, 'compare', 'beachCompare', undefined, 20, 'fill', 'beachFill', undefined, 20, 'word', 'beachWord', undefined, 20, 'logic', 'beachLogic', undefined, 20],
  ['sequence', 'beachSequence', undefined, 20, 'sequence', 'beachSequence', undefined, 20, 'fill', 'beachFill', undefined, 20, 'word', 'beachWord', undefined, 20, 'logic', 'beachLogic', undefined, 20],
  ['calc', 'add10', '+', 10, 'calc', 'sub10', '-', 10, 'calc', 'add20NoCarry', '+', 20, 'word', 'beachWord', undefined, 20, 'logic', 'beachLogic', undefined, 20],

  // 第二岛：珍珠海湾
  ['calc', 'add20Carry', '+', 20, 'calc', 'add20Carry', '+', 20, 'calc', 'add20Carry', '+', 20, 'word', 'beachWord', '+', 20, 'fill', 'beachFill', '+', 20],
  ['calc', 'sub20Borrow', '-', 20, 'calc', 'sub20Borrow', '-', 20, 'calc', 'sub20Borrow', '-', 20, 'word', 'beachWord', '-', 20, 'sequence', 'beachSequence', undefined, 20],
  ['calc', 'add20Carry', '+', 20, 'calc', 'sub20Borrow', '-', 20, 'fill', 'beachFill', undefined, 20, 'word', 'beachWord', undefined, 20, 'logic', 'beachLogic', undefined, 20],
  ['calc', 'add50', '+', 50, 'calc', 'sub50', '-', 50, 'calc', 'add50', '+', 50, 'word', 'beachWord', undefined, 50, 'fill', 'beachFill', undefined, 50],
  ['calc', 'add50', '+', 50, 'calc', 'add50', '+', 50, 'fill', 'beachFill', '+', 50, 'word', 'beachWord', '+', 50, 'compare', 'beachCompare', undefined, 50],
  ['calc', 'sub50', '-', 50, 'calc', 'sub50', '-', 50, 'fill', 'beachFill', '-', 50, 'word', 'beachWord', '-', 50, 'sequence', 'beachSequence', undefined, 50],
  ['calc', 'add50', '+', 50, 'calc', 'add50', '+', 50, 'calc', 'add50', '+', 50, 'word', 'beachWord', '+', 50, 'fill', 'beachFill', '+', 50],
  ['calc', 'sub50', '-', 50, 'calc', 'sub50', '-', 50, 'calc', 'sub50', '-', 50, 'word', 'beachWord', '-', 50, 'logic', 'beachLogic', undefined, 50],
  ['compare', 'beachCompare', undefined, 50, 'fill', 'beachFill', undefined, 50, 'fill', 'beachFill', undefined, 50, 'word', 'beachWord', undefined, 50, 'logic', 'beachLogic', undefined, 50],
  ['calc', 'add50', '+', 50, 'calc', 'sub50', '-', 50, 'word', 'beachWord', undefined, 50, 'word', 'beachWord', undefined, 50, 'logic', 'beachLogic', undefined, 50],

  // 第三岛：海盗沙丘
  ['calc', 'add100', '+', 100, 'calc', 'add100', '+', 100, 'calc', 'add100', '+', 100, 'word', 'beachWord', '+', 100, 'fill', 'beachFill', '+', 100],
  ['calc', 'sub100', '-', 100, 'calc', 'sub100', '-', 100, 'calc', 'sub100', '-', 100, 'word', 'beachWord', '-', 100, 'fill', 'beachFill', '-', 100],
  ['calc', 'chain100', '+', 100, 'calc', 'chain100', '+', 100, 'calc', 'chain100', '+', 100, 'word', 'beachWord', undefined, 100, 'logic', 'beachLogic', undefined, 100],
  ['calc', 'chain100', '-', 100, 'calc', 'chain100', '-', 100, 'calc', 'chain100', '-', 100, 'word', 'beachWord', undefined, 100, 'fill', 'beachFill', undefined, 100],
  ['calc', 'add100', '+', 100, 'calc', 'sub100', '-', 100, 'fill', 'beachFill', undefined, 100, 'word', 'beachWord', undefined, 100, 'logic', 'beachLogic', undefined, 100],
  ['sequence', 'beachSequence', undefined, 100, 'sequence', 'beachSequence', undefined, 100, 'fill', 'beachFill', undefined, 100, 'word', 'beachWord', undefined, 100, 'logic', 'beachLogic', undefined, 100],
  ['mulConcept', 'beachMulConcept', '×', 6, 'mulConcept', 'beachMulConcept', '×', 6, 'calc', 'mul6', '×', 6, 'word', 'beachWord', '×', 6, 'sequence', 'beachSequence', undefined, 6],
  ['calc', 'mul6', '×', 6, 'calc', 'mul6', '×', 6, 'calc', 'mul10', '×', 9, 'word', 'beachWord', '×', 9, 'fill', 'beachFill', '×', 9],
  ['calc', 'mul10', '×', 9, 'calc', 'mul10', '×', 9, 'fill', 'beachFill', '×', 9, 'word', 'beachWord', '×', 9, 'logic', 'beachLogic', undefined, 9],
  ['calc', 'add100', '+', 100, 'calc', 'mul10', '×', 9, 'word', 'beachWord', undefined, 100, 'word', 'beachWord', undefined, 100, 'logic', 'beachLogic', undefined, 100],

  // 第四岛：神秘珊瑚礁
  ['calc', 'mul6', '×', 2, 'calc', 'mul6', '×', 2, 'mulConcept', 'beachMulConcept', '×', 2, 'word', 'beachWord', '×', 2, 'fill', 'beachFill', '×', 2],
  ['calc', 'mul6', '×', 4, 'calc', 'mul6', '×', 3, 'fill', 'beachFill', '×', 4, 'word', 'beachWord', '×', 4, 'sequence', 'beachSequence', undefined, 4],
  ['calc', 'mul6', '×', 5, 'calc', 'mul6', '×', 5, 'mulConcept', 'beachMulConcept', '×', 5, 'word', 'beachWord', '×', 5, 'fill', 'beachFill', '×', 5],
  ['calc', 'mul10', '×', 9, 'calc', 'mul10', '×', 9, 'calc', 'mul6', '×', 5, 'word', 'beachWord', '×', 9, 'logic', 'beachLogic', undefined, 9],
  ['average', 'beachAverage', '÷', 5, 'average', 'beachAverage', '÷', 5, 'mulConcept', 'beachMulConcept', '×', 5, 'word', 'beachWord', '÷', 5, 'fill', 'beachFill', '÷', 5],
  ['division', 'beachDivision', '÷', 100, 'division', 'beachDivision', '÷', 100, 'division', 'beachDivision', '÷', 100, 'word', 'beachWord', '÷', 100, 'fill', 'beachFill', '÷', 100],
  ['calc', 'mulDiv', '×', 9, 'calc', 'mulDiv', '÷', 100, 'division', 'beachDivision', '÷', 100, 'word', 'beachWord', undefined, 100, 'logic', 'beachLogic', undefined, 100],
  ['division', 'beachDivision', '÷', 100, 'calc', 'mul6', '×', 9, 'word', 'beachWord', '÷', 100, 'word', 'beachWord', '×', 9, 'fill', 'beachFill', '÷', 100],
  ['calc', 'mulDiv', '×', 9, 'division', 'beachDivision', '÷', 100, 'fill', 'beachFill', undefined, 100, 'word', 'beachWord', undefined, 100, 'logic', 'beachLogic', undefined, 100],
  ['calc', 'mul10', '×', 9, 'division', 'beachDivision', '÷', 100, 'word', 'beachWord', undefined, 100, 'word', 'beachWord', undefined, 100, 'logic', 'beachLogic', undefined, 100],

  // 第五岛：海盗藏宝岛
  ['calc', 'add100', '+', 100, 'calc', 'mul10', '×', 9, 'calc', 'mixSimple', undefined, 100, 'word', 'beachWord', undefined, 100, 'fill', 'beachFill', undefined, 100],
  ['calc', 'add100', '+', 100, 'calc', 'sub100', '-', 100, 'multiStep', 'beachMultiStep', undefined, 100, 'word', 'beachWord', undefined, 100, 'logic', 'beachLogic', undefined, 100],
  ['calc', 'mul10', '×', 9, 'calc', 'mul10', '×', 9, 'word', 'beachWord', '×', 9, 'multiStep', 'beachMultiStep', '×', 9, 'fill', 'beachFill', '×', 9],
  ['division', 'beachDivision', '÷', 100, 'division', 'beachDivision', '÷', 100, 'word', 'beachWord', '÷', 100, 'multiStep', 'beachMultiStep', '÷', 100, 'fill', 'beachFill', '÷', 100],
  ['calc', 'mulDiv', '×', 9, 'division', 'beachDivision', '÷', 100, 'fill', 'beachFill', undefined, 100, 'multiStep', 'beachMultiStep', undefined, 100, 'logic', 'beachLogic', undefined, 100],
  ['sequence', 'beachSequence', undefined, 100, 'logic', 'beachLogic', undefined, 100, 'fill', 'beachFill', undefined, 100, 'word', 'beachWord', undefined, 100, 'logic', 'beachLogic', undefined, 100],
  ['calc', 'mixSimple', undefined, 100, 'calc', 'add100', '+', 100, 'multiStep', 'beachMultiStep', undefined, 100, 'word', 'beachWord', undefined, 100, 'logic', 'beachLogic', undefined, 100],
  ['calc', 'mix200', undefined, 200, 'calc', 'mulDiv', undefined, 100, 'multiStep', 'beachMultiStep', undefined, 200, 'word', 'beachWord', undefined, 200, 'logic', 'beachLogic', undefined, 200],
  ['logic', 'beachLogic', undefined, 100, 'sequence', 'beachSequence', undefined, 100, 'multiStep', 'beachMultiStep', undefined, 100, 'word', 'beachWord', undefined, 100, 'logic', 'beachLogic', undefined, 100],
  ['calc', 'mix200', undefined, 200, 'division', 'beachDivision', '÷', 100, 'multiStep', 'beachMultiStep', undefined, 200, 'word', 'beachWord', undefined, 200, 'logic', 'beachLogic', undefined, 200],
];

/** 场景内难度映射：不扩展数字过河的 DifficultyLevel 1~20 */
const MAPPED: { difficulty: DifficultyLevel; effortTier: BeachLevelConfig['effortTier'] }[] = [
  { difficulty: 1, effortTier: 1 }, { difficulty: 1, effortTier: 1 }, { difficulty: 2, effortTier: 1 },
  { difficulty: 2, effortTier: 1 }, { difficulty: 7, effortTier: 2 }, { difficulty: 3, effortTier: 2 },
  { difficulty: 3, effortTier: 2 }, { difficulty: 2, effortTier: 1 }, { difficulty: 7, effortTier: 2 },
  { difficulty: 8, effortTier: 3 },
  { difficulty: 4, effortTier: 3 }, { difficulty: 5, effortTier: 3 }, { difficulty: 8, effortTier: 3 },
  { difficulty: 10, effortTier: 4 }, { difficulty: 10, effortTier: 4 }, { difficulty: 10, effortTier: 4 },
  { difficulty: 9, effortTier: 4 }, { difficulty: 9, effortTier: 4 }, { difficulty: 11, effortTier: 5 },
  { difficulty: 11, effortTier: 5 },
  { difficulty: 11, effortTier: 5 }, { difficulty: 11, effortTier: 5 }, { difficulty: 13, effortTier: 6 },
  { difficulty: 13, effortTier: 6 }, { difficulty: 13, effortTier: 6 }, { difficulty: 12, effortTier: 5 },
  { difficulty: 14, effortTier: 5 }, { difficulty: 14, effortTier: 5 }, { difficulty: 15, effortTier: 5 },
  { difficulty: 16, effortTier: 6 },
  { difficulty: 14, effortTier: 5 }, { difficulty: 14, effortTier: 5 }, { difficulty: 15, effortTier: 5 },
  { difficulty: 15, effortTier: 6 }, { difficulty: 17, effortTier: 6 }, { difficulty: 17, effortTier: 6 },
  { difficulty: 18, effortTier: 6 }, { difficulty: 17, effortTier: 6 }, { difficulty: 18, effortTier: 7 },
  { difficulty: 18, effortTier: 7 },
  { difficulty: 19, effortTier: 7 }, { difficulty: 19, effortTier: 7 }, { difficulty: 16, effortTier: 6 },
  { difficulty: 17, effortTier: 6 }, { difficulty: 18, effortTier: 7 }, { difficulty: 13, effortTier: 6 },
  { difficulty: 20, effortTier: 8 }, { difficulty: 20, effortTier: 8 }, { difficulty: 20, effortTier: 8 },
  { difficulty: 20, effortTier: 8 },
];

const LEVEL_NAMES = [
  '5以内加法', '5以内减法', '10以内加法', '10以内减法', '10以内混合加减',
  '20以内不进位加法', '20以内不退位减法', '数字大小比较', '数字顺序与规律', '贝壳应用题',
  '20以内进位加法', '20以内退位减法', '20以内混合运算', '50以内整十数加减', '两位数加一位数',
  '两位数减一位数', '两位数不进位加法', '两位数不退位减法', '算式填空', '珍珠收集应用题',
  '两位数进位加法', '两位数退位减法', '100以内连续加法', '100以内连续减法', '加减混合运算',
  '数字规律填空', '简单乘法概念', '乘法口诀入门', '乘法口诀练习', '海盗藏宝综合挑战',
  '2的乘法口诀', '3、4的乘法口诀', '5的乘法口诀', '乘法混合练习', '平均分概念',
  '除法入门', '乘除法基础混合', '乘除法应用题', '乘除法综合练习', '珊瑚礁神秘宝藏挑战',
  '加减乘混合基础', '两步加减应用题', '乘法应用题', '除法应用题', '乘除混合运算',
  '数字规律与逻辑推理', '多步骤综合应用题', '综合运算挑战', '海盗藏宝终极谜题', '数字探险家终极挑战',
];

export const BEACH_LEVELS: BeachLevelConfig[] = ROWS.map((row, index) => {
  const id = index + 1;
  const region = Math.floor(index / 10) + 1;
  const mapped = MAPPED[index];
  return {
    id,
    region,
    name: LEVEL_NAMES[index],
    effortTier: mapped.effortTier,
    mappedDifficulty: mapped.difficulty,
    blueprints: [
      bp(row[0], row[1], row[2], row[3]),
      bp(row[4], row[5], row[6], row[7]),
      bp(row[8], row[9], row[10], row[11]),
      bp(row[12], row[13], row[14], row[15]),
      bp(row[16], row[17], row[18], row[19]),
    ],
  };
});

export function beachLevel(id: number): BeachLevelConfig {
  return BEACH_LEVELS[Math.max(0, Math.min(BEACH_LEVELS.length - 1, id - 1))];
}

export function regionOfLevel(id: number): number {
  return Math.min(BEACH_REGIONS.length, Math.max(1, Math.ceil(id / 10)));
}

export const QUESTIONS_PER_BEACH_LEVEL = 5;
