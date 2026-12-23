import type { DifficultyLevel, KnowledgePoint } from '../../core/types';
import { OCEAN_REGIONS } from './oceanConfig';
import type { OceanBlueprint, OceanLevelConfig, OceanBlueprintType } from './types';

type Row = [
  OceanBlueprintType, KnowledgePoint, string | undefined, number | undefined,
  OceanBlueprintType, KnowledgePoint, string | undefined, number | undefined,
  OceanBlueprintType, KnowledgePoint, string | undefined, number | undefined,
  OceanBlueprintType, KnowledgePoint, string | undefined, number | undefined,
  OceanBlueprintType, KnowledgePoint, string | undefined, number | undefined,
];

function bpFor(region: number, type: OceanBlueprintType, kp: KnowledgePoint, op?: string, max?: number): OceanBlueprint {
  const themes = ['bay', 'reef', 'wreck', 'deep', 'trench'] as const;
  return { type, knowledgePoint: kp, op, max, theme: themes[region - 1] };
}

/** 50 关 × 5 题蓝图；知识点梯度与丛林一致，场景知识点改为 ocean 系列 */
const ROWS: Row[] = [
  // 浅海湾 1-10：10 以内加减
  ['calc', 'add10', '+', 5, 'calc', 'add10', '+', 5, 'calc', 'add10', '+', 10, 'word', 'oceanWord', '+', 10, 'compare', 'oceanCompare', undefined, 10],
  ['calc', 'sub10', '-', 5, 'calc', 'sub10', '-', 5, 'calc', 'sub10', '-', 10, 'word', 'oceanWord', '-', 10, 'fill', 'oceanFill', '-', 10],
  ['calc', 'add10', '+', 10, 'calc', 'add10', '+', 10, 'calc', 'add10', '+', 10, 'word', 'oceanWord', '+', 10, 'sequence', 'oceanSequence', undefined, 10],
  ['calc', 'sub10', '-', 10, 'calc', 'sub10', '-', 10, 'calc', 'sub10', '-', 10, 'word', 'oceanWord', '-', 10, 'logic', 'oceanLogic', undefined, 10],
  ['calc', 'add10', '+', 10, 'calc', 'sub10', '-', 10, 'fill', 'oceanFill', undefined, 10, 'word', 'oceanWord', undefined, 10, 'compare', 'oceanCompare', undefined, 10],
  ['calc', 'add10', '+', 10, 'calc', 'add10', '+', 10, 'calc', 'add10', '+', 10, 'word', 'oceanWord', '+', 10, 'sequence', 'oceanSequence', undefined, 10],
  ['calc', 'sub10', '-', 10, 'calc', 'sub10', '-', 10, 'fill', 'oceanFill', '-', 10, 'word', 'oceanWord', '-', 10, 'logic', 'oceanLogic', undefined, 10],
  ['compare', 'oceanCompare', undefined, 10, 'compare', 'oceanCompare', undefined, 10, 'fill', 'oceanFill', undefined, 10, 'word', 'oceanWord', undefined, 10, 'chainMix', 'oceanChainMix', undefined, 10],
  ['sequence', 'oceanSequence', undefined, 10, 'sequence', 'oceanSequence', undefined, 10, 'fill', 'oceanFill', undefined, 10, 'word', 'oceanWord', undefined, 10, 'logic', 'oceanLogic', undefined, 10],
  ['calc', 'add10', '+', 10, 'calc', 'sub10', '-', 10, 'chainMix', 'oceanChainMix', undefined, 10, 'word', 'oceanWord', undefined, 10, 'logic', 'oceanLogic', undefined, 10],

  // 珊瑚礁 11-20：20 以内 + 两步
  ['calc', 'add20NoCarry', '+', 20, 'calc', 'add20NoCarry', '+', 20, 'calc', 'add20NoCarry', '+', 20, 'word', 'oceanWord', '+', 20, 'fill', 'oceanFill', '+', 20],
  ['calc', 'sub20NoBorrow', '-', 20, 'calc', 'sub20NoBorrow', '-', 20, 'calc', 'sub20NoBorrow', '-', 20, 'word', 'oceanWord', '-', 20, 'sequence', 'oceanSequence', undefined, 20],
  ['calc', 'add20Carry', '+', 20, 'calc', 'add20Carry', '+', 20, 'calc', 'add20Carry', '+', 20, 'word', 'oceanWord', '+', 20, 'fill', 'oceanFill', '+', 20],
  ['calc', 'sub20Borrow', '-', 20, 'calc', 'sub20Borrow', '-', 20, 'calc', 'sub20Borrow', '-', 20, 'word', 'oceanWord', '-', 20, 'logic', 'oceanLogic', undefined, 20],
  ['calc', 'chain20', undefined, 20, 'calc', 'chain20', undefined, 20, 'multiStep', 'oceanMultiStep', undefined, 20, 'word', 'oceanWord', undefined, 20, 'fill', 'oceanFill', undefined, 20],
  ['calc', 'chain20', undefined, 20, 'calc', 'chain20', undefined, 20, 'chainMix', 'oceanChainMix', undefined, 20, 'word', 'oceanWord', undefined, 20, 'logic', 'oceanLogic', undefined, 20],
  ['calc', 'add20Carry', '+', 20, 'calc', 'sub20Borrow', '-', 20, 'multiStep', 'oceanMultiStep', undefined, 20, 'word', 'oceanWord', undefined, 20, 'sequence', 'oceanSequence', undefined, 20],
  ['compare', 'oceanCompare', undefined, 20, 'fill', 'oceanFill', undefined, 20, 'multiStep', 'oceanMultiStep', undefined, 20, 'word', 'oceanWord', undefined, 20, 'logic', 'oceanLogic', undefined, 20],
  ['chainMix', 'oceanChainMix', undefined, 20, 'chainMix', 'oceanChainMix', undefined, 20, 'fill', 'oceanFill', undefined, 20, 'word', 'oceanWord', undefined, 20, 'logic', 'oceanLogic', undefined, 20],
  ['calc', 'chain20', undefined, 20, 'multiStep', 'oceanMultiStep', undefined, 20, 'chainMix', 'oceanChainMix', undefined, 20, 'word', 'oceanWord', undefined, 20, 'logic', 'oceanLogic', undefined, 20],

  // 沉船谷 21-30：50 以内 + 100 以内 + 三数混合
  ['calc', 'add50', '+', 50, 'calc', 'add50', '+', 50, 'calc', 'add50', '+', 50, 'word', 'oceanWord', '+', 50, 'fill', 'oceanFill', '+', 50],
  ['calc', 'sub50', '-', 50, 'calc', 'sub50', '-', 50, 'calc', 'sub50', '-', 50, 'word', 'oceanWord', '-', 50, 'sequence', 'oceanSequence', undefined, 50],
  ['calc', 'add50', '+', 50, 'calc', 'sub50', '-', 50, 'chainMix', 'oceanChainMix', undefined, 50, 'word', 'oceanWord', undefined, 50, 'logic', 'oceanLogic', undefined, 50],
  ['calc', 'add100', '+', 100, 'calc', 'add100', '+', 100, 'calc', 'add100', '+', 100, 'word', 'oceanWord', '+', 100, 'fill', 'oceanFill', '+', 100],
  ['calc', 'sub100', '-', 100, 'calc', 'sub100', '-', 100, 'calc', 'sub100', '-', 100, 'word', 'oceanWord', '-', 100, 'fill', 'oceanFill', '-', 100],
  ['calc', 'chain100', '+', 100, 'calc', 'chain100', '-', 100, 'chainMix', 'oceanChainMix', undefined, 100, 'word', 'oceanWord', undefined, 100, 'logic', 'oceanLogic', undefined, 100],
  ['chainMix', 'oceanChainMix', undefined, 100, 'chainMix', 'oceanChainMix', undefined, 100, 'multiStep', 'oceanMultiStep', undefined, 100, 'word', 'oceanWord', undefined, 100, 'fill', 'oceanFill', undefined, 100],
  ['sequence', 'oceanSequence', undefined, 100, 'logic', 'oceanLogic', undefined, 100, 'multiStep', 'oceanMultiStep', undefined, 100, 'word', 'oceanWord', undefined, 100, 'chainMix', 'oceanChainMix', undefined, 100],
  ['calc', 'add100', '+', 100, 'calc', 'sub100', '-', 100, 'chainMix', 'oceanChainMix', undefined, 100, 'word', 'oceanWord', undefined, 100, 'logic', 'oceanLogic', undefined, 100],
  ['chainMix', 'oceanChainMix', undefined, 100, 'multiStep', 'oceanMultiStep', undefined, 100, 'chainMix', 'oceanChainMix', undefined, 100, 'word', 'oceanWord', undefined, 100, 'logic', 'oceanLogic', undefined, 100],

  // 幽蓝深海 31-40：乘法基础 + 除法 + 乘除混合
  ['mulConcept', 'oceanMulConcept', '×', 6, 'mulConcept', 'oceanMulConcept', '×', 6, 'calc', 'mul6', '×', 6, 'word', 'oceanWord', '×', 6, 'sequence', 'oceanSequence', undefined, 6],
  ['calc', 'mul6', '×', 6, 'calc', 'mul6', '×', 6, 'calc', 'mul10', '×', 9, 'word', 'oceanWord', '×', 9, 'fill', 'oceanFill', '×', 9],
  ['calc', 'mul10', '×', 9, 'calc', 'mul10', '×', 9, 'mulConcept', 'oceanMulConcept', '×', 9, 'word', 'oceanWord', '×', 9, 'logic', 'oceanLogic', undefined, 9],
  ['average', 'oceanAverage', '÷', 6, 'average', 'oceanAverage', '÷', 6, 'division', 'oceanDivision', '÷', 100, 'word', 'oceanWord', '÷', 100, 'fill', 'oceanFill', '÷', 100],
  ['division', 'oceanDivision', '÷', 100, 'division', 'oceanDivision', '÷', 100, 'division', 'oceanDivision', '÷', 100, 'word', 'oceanWord', '÷', 100, 'fill', 'oceanFill', '÷', 100],
  ['calc', 'mulDiv', '×', 9, 'calc', 'mulDiv', '÷', 100, 'division', 'oceanDivision', '÷', 100, 'word', 'oceanWord', undefined, 100, 'logic', 'oceanLogic', undefined, 100],
  ['division', 'oceanDivision', '÷', 100, 'calc', 'mul6', '×', 9, 'word', 'oceanWord', '÷', 100, 'word', 'oceanWord', '×', 9, 'fill', 'oceanFill', '÷', 100],
  ['calc', 'mulDiv', '×', 9, 'division', 'oceanDivision', '÷', 100, 'multiStep', 'oceanMultiStep', undefined, 100, 'word', 'oceanWord', undefined, 100, 'logic', 'oceanLogic', undefined, 100],
  ['mulConcept', 'oceanMulConcept', '×', 9, 'division', 'oceanDivision', '÷', 100, 'calc', 'mulDiv', undefined, 100, 'word', 'oceanWord', undefined, 100, 'logic', 'oceanLogic', undefined, 100],
  ['calc', 'mulDiv', '×', 9, 'division', 'oceanDivision', '÷', 100, 'multiStep', 'oceanMultiStep', undefined, 100, 'word', 'oceanWord', undefined, 100, 'logic', 'oceanLogic', undefined, 100],

  // 万丈海沟 41-50：三数四则 + 综合
  ['calc', 'mixSimple', undefined, 100, 'calc', 'mixSimple', undefined, 100, 'multiStep', 'oceanMultiStep', undefined, 100, 'word', 'oceanWord', undefined, 100, 'fill', 'oceanFill', undefined, 100],
  ['calc', 'mixSimple', undefined, 100, 'calc', 'add100', '+', 100, 'calc', 'mul6', '×', 9, 'word', 'oceanWord', undefined, 100, 'logic', 'oceanLogic', undefined, 100],
  ['division', 'oceanDivision', '÷', 100, 'calc', 'mul10', '×', 9, 'multiStep', 'oceanMultiStep', undefined, 100, 'word', 'oceanWord', undefined, 100, 'fill', 'oceanFill', undefined, 100],
  ['calc', 'mixSimple', undefined, 100, 'division', 'oceanDivision', '÷', 100, 'multiStep', 'oceanMultiStep', undefined, 100, 'word', 'oceanWord', undefined, 100, 'logic', 'oceanLogic', undefined, 100],
  ['calc', 'mix200', undefined, 200, 'calc', 'mulDiv', undefined, 100, 'multiStep', 'oceanMultiStep', undefined, 200, 'word', 'oceanWord', undefined, 200, 'fill', 'oceanFill', undefined, 200],
  ['calc', 'mix200', undefined, 200, 'division', 'oceanDivision', '÷', 100, 'calc', 'mul10', '×', 9, 'word', 'oceanWord', undefined, 200, 'logic', 'oceanLogic', undefined, 200],
  ['sequence', 'oceanSequence', undefined, 100, 'logic', 'oceanLogic', undefined, 100, 'multiStep', 'oceanMultiStep', undefined, 200, 'word', 'oceanWord', undefined, 200, 'logic', 'oceanLogic', undefined, 200],
  ['calc', 'mix200', undefined, 200, 'calc', 'mixSimple', undefined, 100, 'multiStep', 'oceanMultiStep', undefined, 200, 'word', 'oceanWord', undefined, 200, 'logic', 'oceanLogic', undefined, 200],
  ['calc', 'mix200', undefined, 200, 'division', 'oceanDivision', '÷', 100, 'multiStep', 'oceanMultiStep', undefined, 200, 'word', 'oceanWord', undefined, 200, 'logic', 'oceanLogic', undefined, 200],
  ['calc', 'mix200', undefined, 200, 'calc', 'mulDiv', undefined, 100, 'multiStep', 'oceanMultiStep', undefined, 200, 'word', 'oceanWord', undefined, 200, 'logic', 'oceanLogic', undefined, 200],
];

/** 难度 1~20 映射，与丛林保持一致 */
const MAPPED: { difficulty: DifficultyLevel; effortTier: OceanLevelConfig['effortTier'] }[] = [
  { difficulty: 1, effortTier: 1 }, { difficulty: 1, effortTier: 1 }, { difficulty: 2, effortTier: 1 },
  { difficulty: 2, effortTier: 1 }, { difficulty: 3, effortTier: 2 }, { difficulty: 3, effortTier: 2 },
  { difficulty: 3, effortTier: 2 }, { difficulty: 4, effortTier: 2 }, { difficulty: 5, effortTier: 2 },
  { difficulty: 6, effortTier: 3 },
  { difficulty: 3, effortTier: 2 }, { difficulty: 3, effortTier: 2 }, { difficulty: 4, effortTier: 3 },
  { difficulty: 5, effortTier: 3 }, { difficulty: 6, effortTier: 3 }, { difficulty: 7, effortTier: 3 },
  { difficulty: 7, effortTier: 4 }, { difficulty: 8, effortTier: 4 }, { difficulty: 8, effortTier: 4 },
  { difficulty: 9, effortTier: 4 },
  { difficulty: 8, effortTier: 4 }, { difficulty: 8, effortTier: 4 }, { difficulty: 9, effortTier: 4 },
  { difficulty: 10, effortTier: 5 }, { difficulty: 10, effortTier: 5 }, { difficulty: 11, effortTier: 5 },
  { difficulty: 11, effortTier: 5 }, { difficulty: 12, effortTier: 5 }, { difficulty: 12, effortTier: 6 },
  { difficulty: 13, effortTier: 6 }, { difficulty: 13, effortTier: 6 },
  { difficulty: 12, effortTier: 5 }, { difficulty: 13, effortTier: 6 }, { difficulty: 14, effortTier: 6 },
  { difficulty: 15, effortTier: 6 }, { difficulty: 15, effortTier: 6 }, { difficulty: 16, effortTier: 7 },
  { difficulty: 16, effortTier: 7 }, { difficulty: 16, effortTier: 7 }, { difficulty: 17, effortTier: 7 },
  { difficulty: 17, effortTier: 7 },
  { difficulty: 15, effortTier: 6 }, { difficulty: 16, effortTier: 7 }, { difficulty: 17, effortTier: 7 },
  { difficulty: 17, effortTier: 7 }, { difficulty: 18, effortTier: 7 }, { difficulty: 18, effortTier: 7 },
  { difficulty: 19, effortTier: 8 }, { difficulty: 19, effortTier: 8 }, { difficulty: 20, effortTier: 8 },
  { difficulty: 20, effortTier: 8 },
];

/** 50 个海洋主题关卡名 */
const LEVEL_NAMES = [
  '5以内加法', '5以内减法', '10以内加法', '10以内减法', '10以内混合',
  '海湾加法练习', '海湾减法练习', '比一比大小', '找数字规律', '海湾潜水挑战',
  '20以内不进位加法', '20以内不退位减法', '20以内进位加法', '20以内退位减法', '两步连加连减',
  '三个数加减混合', '珊瑚加减应用', '算式填空', '连对挑战', '珊瑚探险挑战',
  '50以内加法', '50以内减法', '沉船加减混合', '100以内加法', '100以内减法',
  '100以内连加减', '三个数加减混合', '海草找规律', '沉船加减应用', '沉船寻宝挑战',
  '乘法概念入门', '乘法口诀练习', '晶石乘法', '平均分概念', '除法入门',
  '乘除法基础混合', '乘除法应用题', '深海机关挑战', '幽蓝计算题', '深海探索挑战',
  '三数四则混合', '加减乘混合', '除法应用题', '海沟阶梯挑战', '200以内综合',
  '海沟计算谜题', '数字规律推理', '多步骤综合应用', '海沟终极谜题', '海底传奇挑战',
];

export const OCEAN_LEVELS: OceanLevelConfig[] = ROWS.map((row, index) => {
  const id = index + 1;
  const region = Math.floor(index / 10) + 1;
  const mapped = MAPPED[index];
  const make = (type: OceanBlueprintType, kp: KnowledgePoint, op?: string, max?: number): OceanBlueprint =>
    bpFor(region, type, kp, op, max);
  return {
    id,
    region,
    name: LEVEL_NAMES[index],
    effortTier: mapped.effortTier,
    mappedDifficulty: mapped.difficulty,
    blueprints: [
      make(row[0], row[1], row[2], row[3]),
      make(row[4], row[5], row[6], row[7]),
      make(row[8], row[9], row[10], row[11]),
      make(row[12], row[13], row[14], row[15]),
      make(row[16], row[17], row[18], row[19]),
    ],
  };
});

export function oceanLevel(id: number): OceanLevelConfig {
  return OCEAN_LEVELS[Math.max(0, Math.min(OCEAN_LEVELS.length - 1, id - 1))];
}

export function regionOfLevel(id: number): number {
  return Math.min(OCEAN_REGIONS.length, Math.max(1, Math.ceil(id / 10)));
}

export const QUESTIONS_PER_OCEAN_LEVEL = 5;
