import type { DifficultyLevel, KnowledgePoint } from '../../core/types';
import { JUNGLE_REGIONS } from './jungleConfig';
import type { JungleBlueprint, JungleLevelConfig, JungleBlueprintType } from './types';

type Row = [
  JungleBlueprintType, KnowledgePoint, string | undefined, number | undefined,
  JungleBlueprintType, KnowledgePoint, string | undefined, number | undefined,
  JungleBlueprintType, KnowledgePoint, string | undefined, number | undefined,
  JungleBlueprintType, KnowledgePoint, string | undefined, number | undefined,
  JungleBlueprintType, KnowledgePoint, string | undefined, number | undefined,
];

function bpFor(region: number, type: JungleBlueprintType, kp: KnowledgePoint, op?: string, max?: number): JungleBlueprint {
  const themes = ['forest', 'waterfall', 'swamp', 'ruins', 'temple'] as const;
  return { type, knowledgePoint: kp, op, max, theme: themes[region - 1] };
}

/** 50 关 × 5 题蓝图；知识点梯度按需求：10以内→20以内→50以内→两步→100以内→三数混合→乘→除→四则→综合 */
const ROWS: Row[] = [
  // 神秘森林 1-10：10 以内加减
  ['calc', 'add10', '+', 5, 'calc', 'add10', '+', 5, 'calc', 'add10', '+', 10, 'word', 'jungleWord', '+', 10, 'compare', 'jungleCompare', undefined, 10],
  ['calc', 'sub10', '-', 5, 'calc', 'sub10', '-', 5, 'calc', 'sub10', '-', 10, 'word', 'jungleWord', '-', 10, 'fill', 'jungleFill', '-', 10],
  ['calc', 'add10', '+', 10, 'calc', 'add10', '+', 10, 'calc', 'add10', '+', 10, 'word', 'jungleWord', '+', 10, 'sequence', 'jungleSequence', undefined, 10],
  ['calc', 'sub10', '-', 10, 'calc', 'sub10', '-', 10, 'calc', 'sub10', '-', 10, 'word', 'jungleWord', '-', 10, 'logic', 'jungleLogic', undefined, 10],
  ['calc', 'add10', '+', 10, 'calc', 'sub10', '-', 10, 'fill', 'jungleFill', undefined, 10, 'word', 'jungleWord', undefined, 10, 'compare', 'jungleCompare', undefined, 10],
  ['calc', 'add10', '+', 10, 'calc', 'add10', '+', 10, 'calc', 'add10', '+', 10, 'word', 'jungleWord', '+', 10, 'sequence', 'jungleSequence', undefined, 10],
  ['calc', 'sub10', '-', 10, 'calc', 'sub10', '-', 10, 'fill', 'jungleFill', '-', 10, 'word', 'jungleWord', '-', 10, 'logic', 'jungleLogic', undefined, 10],
  ['compare', 'jungleCompare', undefined, 10, 'compare', 'jungleCompare', undefined, 10, 'fill', 'jungleFill', undefined, 10, 'word', 'jungleWord', undefined, 10, 'chainMix', 'jungleChainMix', undefined, 10],
  ['sequence', 'jungleSequence', undefined, 10, 'sequence', 'jungleSequence', undefined, 10, 'fill', 'jungleFill', undefined, 10, 'word', 'jungleWord', undefined, 10, 'logic', 'jungleLogic', undefined, 10],
  ['calc', 'add10', '+', 10, 'calc', 'sub10', '-', 10, 'chainMix', 'jungleChainMix', undefined, 10, 'word', 'jungleWord', undefined, 10, 'logic', 'jungleLogic', undefined, 10],

  // 瀑布峡谷 11-20：20 以内 + 两步
  ['calc', 'add20NoCarry', '+', 20, 'calc', 'add20NoCarry', '+', 20, 'calc', 'add20NoCarry', '+', 20, 'word', 'jungleWord', '+', 20, 'fill', 'jungleFill', '+', 20],
  ['calc', 'sub20NoBorrow', '-', 20, 'calc', 'sub20NoBorrow', '-', 20, 'calc', 'sub20NoBorrow', '-', 20, 'word', 'jungleWord', '-', 20, 'sequence', 'jungleSequence', undefined, 20],
  ['calc', 'add20Carry', '+', 20, 'calc', 'add20Carry', '+', 20, 'calc', 'add20Carry', '+', 20, 'word', 'jungleWord', '+', 20, 'fill', 'jungleFill', '+', 20],
  ['calc', 'sub20Borrow', '-', 20, 'calc', 'sub20Borrow', '-', 20, 'calc', 'sub20Borrow', '-', 20, 'word', 'jungleWord', '-', 20, 'logic', 'jungleLogic', undefined, 20],
  ['calc', 'chain20', undefined, 20, 'calc', 'chain20', undefined, 20, 'multiStep', 'jungleMultiStep', undefined, 20, 'word', 'jungleWord', undefined, 20, 'fill', 'jungleFill', undefined, 20],
  ['calc', 'chain20', undefined, 20, 'calc', 'chain20', undefined, 20, 'chainMix', 'jungleChainMix', undefined, 20, 'word', 'jungleWord', undefined, 20, 'logic', 'jungleLogic', undefined, 20],
  ['calc', 'add20Carry', '+', 20, 'calc', 'sub20Borrow', '-', 20, 'multiStep', 'jungleMultiStep', undefined, 20, 'word', 'jungleWord', undefined, 20, 'sequence', 'jungleSequence', undefined, 20],
  ['compare', 'jungleCompare', undefined, 20, 'fill', 'jungleFill', undefined, 20, 'multiStep', 'jungleMultiStep', undefined, 20, 'word', 'jungleWord', undefined, 20, 'logic', 'jungleLogic', undefined, 20],
  ['chainMix', 'jungleChainMix', undefined, 20, 'chainMix', 'jungleChainMix', undefined, 20, 'fill', 'jungleFill', undefined, 20, 'word', 'jungleWord', undefined, 20, 'logic', 'jungleLogic', undefined, 20],
  ['calc', 'chain20', undefined, 20, 'multiStep', 'jungleMultiStep', undefined, 20, 'chainMix', 'jungleChainMix', undefined, 20, 'word', 'jungleWord', undefined, 20, 'logic', 'jungleLogic', undefined, 20],

  // 萤火沼泽 21-30：50 以内 + 100 以内 + 三数混合
  ['calc', 'add50', '+', 50, 'calc', 'add50', '+', 50, 'calc', 'add50', '+', 50, 'word', 'jungleWord', '+', 50, 'fill', 'jungleFill', '+', 50],
  ['calc', 'sub50', '-', 50, 'calc', 'sub50', '-', 50, 'calc', 'sub50', '-', 50, 'word', 'jungleWord', '-', 50, 'sequence', 'jungleSequence', undefined, 50],
  ['calc', 'add50', '+', 50, 'calc', 'sub50', '-', 50, 'chainMix', 'jungleChainMix', undefined, 50, 'word', 'jungleWord', undefined, 50, 'logic', 'jungleLogic', undefined, 50],
  ['calc', 'add100', '+', 100, 'calc', 'add100', '+', 100, 'calc', 'add100', '+', 100, 'word', 'jungleWord', '+', 100, 'fill', 'jungleFill', '+', 100],
  ['calc', 'sub100', '-', 100, 'calc', 'sub100', '-', 100, 'calc', 'sub100', '-', 100, 'word', 'jungleWord', '-', 100, 'fill', 'jungleFill', '-', 100],
  ['calc', 'chain100', '+', 100, 'calc', 'chain100', '-', 100, 'chainMix', 'jungleChainMix', undefined, 100, 'word', 'jungleWord', undefined, 100, 'logic', 'jungleLogic', undefined, 100],
  ['chainMix', 'jungleChainMix', undefined, 100, 'chainMix', 'jungleChainMix', undefined, 100, 'multiStep', 'jungleMultiStep', undefined, 100, 'word', 'jungleWord', undefined, 100, 'fill', 'jungleFill', undefined, 100],
  ['sequence', 'jungleSequence', undefined, 100, 'logic', 'jungleLogic', undefined, 100, 'multiStep', 'jungleMultiStep', undefined, 100, 'word', 'jungleWord', undefined, 100, 'chainMix', 'jungleChainMix', undefined, 100],
  ['calc', 'add100', '+', 100, 'calc', 'sub100', '-', 100, 'chainMix', 'jungleChainMix', undefined, 100, 'word', 'jungleWord', undefined, 100, 'logic', 'jungleLogic', undefined, 100],
  ['chainMix', 'jungleChainMix', undefined, 100, 'multiStep', 'jungleMultiStep', undefined, 100, 'chainMix', 'jungleChainMix', undefined, 100, 'word', 'jungleWord', undefined, 100, 'logic', 'jungleLogic', undefined, 100],

  // 远古遗迹 31-40：乘法基础 + 除法 + 乘除混合
  ['mulConcept', 'jungleMulConcept', '×', 6, 'mulConcept', 'jungleMulConcept', '×', 6, 'calc', 'mul6', '×', 6, 'word', 'jungleWord', '×', 6, 'sequence', 'jungleSequence', undefined, 6],
  ['calc', 'mul6', '×', 6, 'calc', 'mul6', '×', 6, 'calc', 'mul10', '×', 9, 'word', 'jungleWord', '×', 9, 'fill', 'jungleFill', '×', 9],
  ['calc', 'mul10', '×', 9, 'calc', 'mul10', '×', 9, 'mulConcept', 'jungleMulConcept', '×', 9, 'word', 'jungleWord', '×', 9, 'logic', 'jungleLogic', undefined, 9],
  ['average', 'jungleAverage', '÷', 6, 'average', 'jungleAverage', '÷', 6, 'division', 'jungleDivision', '÷', 100, 'word', 'jungleWord', '÷', 100, 'fill', 'jungleFill', '÷', 100],
  ['division', 'jungleDivision', '÷', 100, 'division', 'jungleDivision', '÷', 100, 'division', 'jungleDivision', '÷', 100, 'word', 'jungleWord', '÷', 100, 'fill', 'jungleFill', '÷', 100],
  ['calc', 'mulDiv', '×', 9, 'calc', 'mulDiv', '÷', 100, 'division', 'jungleDivision', '÷', 100, 'word', 'jungleWord', undefined, 100, 'logic', 'jungleLogic', undefined, 100],
  ['division', 'jungleDivision', '÷', 100, 'calc', 'mul6', '×', 9, 'word', 'jungleWord', '÷', 100, 'word', 'jungleWord', '×', 9, 'fill', 'jungleFill', '÷', 100],
  ['calc', 'mulDiv', '×', 9, 'division', 'jungleDivision', '÷', 100, 'multiStep', 'jungleMultiStep', undefined, 100, 'word', 'jungleWord', undefined, 100, 'logic', 'jungleLogic', undefined, 100],
  ['mulConcept', 'jungleMulConcept', '×', 9, 'division', 'jungleDivision', '÷', 100, 'calc', 'mulDiv', undefined, 100, 'word', 'jungleWord', undefined, 100, 'logic', 'jungleLogic', undefined, 100],
  ['calc', 'mulDiv', '×', 9, 'division', 'jungleDivision', '÷', 100, 'multiStep', 'jungleMultiStep', undefined, 100, 'word', 'jungleWord', undefined, 100, 'logic', 'jungleLogic', undefined, 100],

  // 黄金神殿 41-50：三数四则 + 综合
  ['calc', 'mixSimple', undefined, 100, 'calc', 'mixSimple', undefined, 100, 'multiStep', 'jungleMultiStep', undefined, 100, 'word', 'jungleWord', undefined, 100, 'fill', 'jungleFill', undefined, 100],
  ['calc', 'mixSimple', undefined, 100, 'calc', 'add100', '+', 100, 'calc', 'mul6', '×', 9, 'word', 'jungleWord', undefined, 100, 'logic', 'jungleLogic', undefined, 100],
  ['division', 'jungleDivision', '÷', 100, 'calc', 'mul10', '×', 9, 'multiStep', 'jungleMultiStep', undefined, 100, 'word', 'jungleWord', undefined, 100, 'fill', 'jungleFill', undefined, 100],
  ['calc', 'mixSimple', undefined, 100, 'division', 'jungleDivision', '÷', 100, 'multiStep', 'jungleMultiStep', undefined, 100, 'word', 'jungleWord', undefined, 100, 'logic', 'jungleLogic', undefined, 100],
  ['calc', 'mix200', undefined, 200, 'calc', 'mulDiv', undefined, 100, 'multiStep', 'jungleMultiStep', undefined, 200, 'word', 'jungleWord', undefined, 200, 'fill', 'jungleFill', undefined, 200],
  ['calc', 'mix200', undefined, 200, 'division', 'jungleDivision', '÷', 100, 'calc', 'mul10', '×', 9, 'word', 'jungleWord', undefined, 200, 'logic', 'jungleLogic', undefined, 200],
  ['sequence', 'jungleSequence', undefined, 100, 'logic', 'jungleLogic', undefined, 100, 'multiStep', 'jungleMultiStep', undefined, 200, 'word', 'jungleWord', undefined, 200, 'logic', 'jungleLogic', undefined, 200],
  ['calc', 'mix200', undefined, 200, 'calc', 'mixSimple', undefined, 100, 'multiStep', 'jungleMultiStep', undefined, 200, 'word', 'jungleWord', undefined, 200, 'logic', 'jungleLogic', undefined, 200],
  ['calc', 'mix200', undefined, 200, 'division', 'jungleDivision', '÷', 100, 'multiStep', 'jungleMultiStep', undefined, 200, 'word', 'jungleWord', undefined, 200, 'logic', 'jungleLogic', undefined, 200],
  ['calc', 'mix200', undefined, 200, 'calc', 'mulDiv', undefined, 100, 'multiStep', 'jungleMultiStep', undefined, 200, 'word', 'jungleWord', undefined, 200, 'logic', 'jungleLogic', undefined, 200],
];

const MAPPED: { difficulty: DifficultyLevel; effortTier: JungleLevelConfig['effortTier'] }[] = [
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

const LEVEL_NAMES = [
  '5以内加法', '5以内减法', '10以内加法', '10以内减法', '10以内混合',
  '森林加法练习', '森林减法练习', '比一比大小', '找数字规律', '森林守护挑战',
  '20以内不进位加法', '20以内不退位减法', '20以内进位加法', '20以内退位减法', '两步连加连减',
  '三个数加减混合', '瀑布加减应用', '算式填空', '连对挑战', '瀑布探险挑战',
  '50以内加法', '50以内减法', '沼泽加减混合', '100以内加法', '100以内减法',
  '100以内连加减', '三个数加减混合', '荷叶找规律', '沼泽加减应用', '萤火收藏挑战',
  '乘法概念入门', '乘法口诀练习', '射线石碑乘法', '平均分概念', '除法入门',
  '乘除法基础混合', '乘除法应用题', '遗迹机关挑战', '符文计算题', '远古文明挑战',
  '三数四则混合', '加减乘混合', '除法应用题', '神殿阶梯挑战', '200以内综合',
  '黄金计算谜题', '数字规律推理', '多步骤综合应用', '神殿终极谜题', '丛林传奇挑战',
];

export const JUNGLE_LEVELS: JungleLevelConfig[] = ROWS.map((row, index) => {
  const id = index + 1;
  const region = Math.floor(index / 10) + 1;
  const mapped = MAPPED[index];
  const make = (type: JungleBlueprintType, kp: KnowledgePoint, op?: string, max?: number): JungleBlueprint =>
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

export function jungleLevel(id: number): JungleLevelConfig {
  return JUNGLE_LEVELS[Math.max(0, Math.min(JUNGLE_LEVELS.length - 1, id - 1))];
}

export function regionOfLevel(id: number): number {
  return Math.min(JUNGLE_REGIONS.length, Math.max(1, Math.ceil(id / 10)));
}

export const QUESTIONS_PER_JUNGLE_LEVEL = 5;
