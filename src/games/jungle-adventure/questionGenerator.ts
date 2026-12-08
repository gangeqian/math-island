import type { KnowledgePoint, Question, QuestionHint, RandomSource } from '../../core/types';
import { generateOptions } from '../../math/answer-generator';
import { createQuestion } from '../../math/question-generator';
import { defaultRandom, pickOne, randomInt } from '../../math/random';
import { QUESTIONS_PER_JUNGLE_LEVEL, jungleLevel } from './jungleLevels';
import type { JungleBlueprint } from './types';

const THEME_WORDS: Record<string, { people: string[]; item: string }> = {
  forest: { people: ['小兔子', '小猴子', '小熊猫', '小树懒'], item: '野果' },
  waterfall: { people: ['小兔子', '小象', '巨嘴鸟', '小鹦鹉'], item: '水桶' },
  swamp: { people: ['小兔子', '小青蛙', '小树懒', '萤火虫'], item: '荷叶' },
  ruins: { people: ['小兔子', '探险家伙伴', '小猴子', '守门石像'], item: '符文石' },
  temple: { people: ['小兔子', '小老虎', '巨嘴鸟', '神殿卫士'], item: '金苹果' },
};

function hint(title: string, steps: string[], expression: string, answer: number): QuestionHint {
  return {
    title,
    steps,
    visual: { type: 'chain', chain: { steps: [{ expression, result: answer }] } },
  };
}

function makeQuestion(
  levelId: number, index: number, blueprint: JungleBlueprint,
  prompt: string, expression: string, answer: number, steps: string[],
  operandA: number, operandB: number, rng: RandomSource,
): Question {
  const level = jungleLevel(levelId);
  const maxValue = Math.max(blueprint.max ?? 0, answer + 5, 10);
  return {
    id: `jungle-${levelId}-${index + 1}`,
    operandA,
    operandB,
    operator: '+',
    expression,
    answer,
    options: generateOptions(answer, rng, maxValue),
    difficulty: level.mappedDifficulty,
    knowledgePoint: blueprint.knowledgePoint,
    hint: hint('跟着小兔子想一想', steps, expression, answer),
    prompt,
    blueprintId: `${blueprint.type}:${blueprint.knowledgePoint}`,
    scene: 'jungle',
  };
}

/** 复用共享难度引擎生成 calc 题，重试匹配蓝图知识点，失败时兜底 */
function calcQuestion(levelId: number, index: number, bp: JungleBlueprint, rng: RandomSource): Question | null {
  let fallback: Question | null = null;
  for (let attempt = 0; attempt < 200; attempt += 1) {
    const candidate = createQuestion(bp.max && bp.max <= 5 ? 1 : jungleLevel(levelId).mappedDifficulty, rng);
    if (candidate.knowledgePoint === bp.knowledgePoint) {
      return { ...candidate, id: `jungle-${levelId}-${index + 1}`, prompt: undefined, blueprintId: bp.knowledgePoint, scene: 'jungle' };
    }
    if (!fallback) fallback = candidate;
  }
  return fallback
    ? { ...fallback, id: `jungle-${levelId}-${index + 1}`, blueprintId: bp.knowledgePoint, scene: 'jungle' }
    : null;
}

function compareQuestion(levelId: number, index: number, bp: JungleBlueprint, rng: RandomSource): Question {
  const max = bp.max ?? 20;
  let a = randomInt(rng, 1, max);
  let b = randomInt(rng, 1, max);
  while (a === b) b = randomInt(rng, 1, max);
  const larger = Math.max(a, b);
  const smaller = Math.min(a, b);
  return makeQuestion(levelId, index, bp, `比一比：${a} 和 ${b}，哪个数更大？`,
    `${larger} > ${smaller}`, larger, ['先看十位，再看个位', `${larger} 比 ${smaller} 大，选它`], a, b, rng);
}

function sequenceQuestion(levelId: number, index: number, bp: JungleBlueprint, rng: RandomSource): Question {
  const max = bp.max ?? 20;
  const step = randomInt(rng, 1, Math.min(5, Math.max(1, Math.floor(max / 4))));
  const first = randomInt(rng, 1, Math.max(1, max - step * 3));
  const values = [first, first + step, first + step * 2, first + step * 3];
  const answer = values[3] + step;
  return makeQuestion(levelId, index, bp, `找规律：${values.join('、')}、（ ）`, `${values[3]} + ${step}`, answer,
    [`每次多 ${step}`, `${values[3]} 再加 ${step} 就是 ${answer}`], values[3], step, rng);
}

function wordQuestion(levelId: number, index: number, bp: JungleBlueprint, rng: RandomSource): Question {
  const max = bp.max ?? 20;
  const theme = THEME_WORDS[bp.theme ?? 'forest'];
  const who = pickOne(rng, theme.people);
  const op = bp.op && ['+', '-', '×', '÷'].includes(bp.op) ? bp.op : pickOne(rng, ['+', '-'] as const);
  let a: number;
  let b: number;
  let answer: number;
  let expression: string;
  let story: string;
  if (op === '×') {
    a = randomInt(rng, 2, Math.min(9, max));
    b = randomInt(rng, 2, Math.min(9, max));
    answer = a * b;
    expression = `${a} × ${b}`;
    story = `${who}找到了 ${b} 组${theme.item}，每组 ${a} 个，一共有多少个？`;
  } else if (op === '÷') {
    b = randomInt(rng, 2, Math.min(9, max));
    answer = randomInt(rng, 2, Math.max(2, Math.floor(max / b)));
    a = b * answer;
    expression = `${a} ÷ ${b}`;
    story = `${who}把 ${a} 个${theme.item}平均分给 ${b} 个伙伴，每人分到几个？`;
  } else if (op === '-') {
    a = randomInt(rng, 2, max);
    b = randomInt(rng, 1, a - 1);
    answer = a - b;
    expression = `${a} - ${b}`;
    story = `${who}原来有 ${a} 个${theme.item}，分给朋友 ${b} 个，还剩几个？`;
  } else {
    a = randomInt(rng, 1, Math.max(1, max - 1));
    b = randomInt(rng, 1, Math.max(1, max - a));
    answer = a + b;
    expression = `${a} + ${b}`;
    story = `${who}上午采到 ${a} 个${theme.item}，下午又采到 ${b} 个，一共采到几个？`;
  }
  return makeQuestion(levelId, index, bp, story, expression, answer,
    [`先找出题里的两个数 ${a} 和 ${b}`, `用 ${expression} 算出 ${answer}`], a, b, rng);
}

function fillQuestion(levelId: number, index: number, bp: JungleBlueprint, rng: RandomSource): Question {
  const max = bp.max ?? 20;
  const op = bp.op && ['+', '-', '×', '÷'].includes(bp.op) ? bp.op : pickOne(rng, ['+', '-'] as const);
  let a: number;
  let answer: number;
  let expression: string;
  let prompt: string;
  if (op === '×') {
    a = randomInt(rng, 2, Math.min(9, max));
    answer = randomInt(rng, 2, Math.min(9, max));
    const product = a * answer;
    expression = `${product} ÷ ${a}`;
    prompt = `${a} × （ ）= ${product}，括号里是几？`;
  } else if (op === '÷') {
    const b = randomInt(rng, 2, Math.min(9, max));
    answer = randomInt(rng, 2, Math.max(2, Math.floor(max / b)));
    a = b * answer;
    expression = `${a} ÷ ${b}`;
    prompt = `（ ）÷ ${b} = ${answer}，括号里是几？`;
  } else if (op === '-') {
    a = randomInt(rng, 2, max);
    answer = randomInt(rng, 1, a - 1);
    const b = a - answer;
    expression = `${a} - ${b}`;
    prompt = `${a} - （ ）= ${answer}，括号里是几？`;
  } else {
    a = randomInt(rng, 1, Math.max(1, Math.floor(max * 0.6)));
    const b = randomInt(rng, 1, Math.max(1, max - a));
    answer = b;
    expression = `${a} + ${b}`;
    prompt = `${a} + （ ）= ${a + b}，括号里是几？`;
  }
  return makeQuestion(levelId, index, bp, prompt, expression, answer,
    ['把括号当成要找的数', `用 ${expression} 算出 ${answer}`], a, answer, rng);
}

function mulConceptQuestion(levelId: number, index: number, bp: JungleBlueprint, rng: RandomSource): Question {
  const max = bp.max ?? 9;
  const groups = randomInt(rng, 2, Math.min(9, max));
  const each = randomInt(rng, 2, Math.min(9, max));
  const answer = groups * each;
  return makeQuestion(levelId, index, bp, `${groups} 个 ${each} 相加是多少？也就是 ${groups} × ${each}`,
    `${each} × ${groups}`, answer, [`${groups} 个 ${each} 就是 ${each} × ${groups}`, `结果是 ${answer}`], groups, each, rng);
}

function averageQuestion(levelId: number, index: number, bp: JungleBlueprint, rng: RandomSource): Question {
  const groups = randomInt(rng, 2, Math.min(9, bp.max ?? 5));
  const each = randomInt(rng, 1, Math.max(1, Math.floor((bp.max ?? 5) * 3 / groups)));
  const total = groups * each;
  return makeQuestion(levelId, index, bp, `把 ${total} 个野果平均分给 ${groups} 个伙伴，每人几个？`,
    `${total} ÷ ${groups}`, each, [`平均分就是除法：${total} ÷ ${groups}`, `每人 ${each} 个`], total, groups, rng);
}

function divisionQuestion(levelId: number, index: number, bp: JungleBlueprint, rng: RandomSource): Question {
  const max = bp.max ?? 100;
  const divisor = randomInt(rng, 2, Math.min(9, Math.max(2, Math.floor(Math.sqrt(max)))));
  const quotient = randomInt(rng, 2, Math.max(2, Math.min(12, Math.floor(max / divisor))));
  const dividend = divisor * quotient;
  return makeQuestion(levelId, index, bp, `${dividend} ÷ ${divisor} = ?`,
    `${dividend} ÷ ${divisor}`, quotient, [`想乘法：${divisor} × 几 = ${dividend}`, `答案是 ${quotient}`], dividend, divisor, rng);
}

function logicQuestion(levelId: number, index: number, bp: JungleBlueprint, rng: RandomSource): Question {
  const max = bp.max ?? 100;
  const step = randomInt(rng, 2, Math.min(9, Math.max(2, Math.floor(max / 6))));
  const first = randomInt(rng, 1, Math.max(1, max - step * 3));
  const values = [first, first + step, first + step * 2];
  const answer = values[2] + step;
  return makeQuestion(levelId, index, bp, `规律推理：${values.join('、')}、（ ）`,
    `${values[2]} + ${step}`, answer, [`相邻两个数相差 ${step}`, `所以括号里是 ${answer}`], values[2], step, rng);
}

function multiStepQuestion(levelId: number, index: number, bp: JungleBlueprint, rng: RandomSource): Question {
  const max = bp.max ?? 100;
  const a = randomInt(rng, 2, Math.min(20, max));
  const b = randomInt(rng, 2, Math.min(9, max));
  const c = randomInt(rng, 1, Math.max(1, Math.min(9, max)));
  const answer = a + b * c;
  return makeQuestion(levelId, index, bp, `小兔子先采到 ${a} 个野果，又找到 ${c} 组、每组 ${b} 个，一共多少个？`,
    `${a} + ${b} × ${c}`, answer, [`先算乘法：${b} × ${c} = ${b * c}`, `再算加法：${a} + ${b * c} = ${answer}`], a, b, rng);
}

/** 三数加减混合（两步），保证中间结果与答案都为正整数 */
function chainMixQuestion(levelId: number, index: number, bp: JungleBlueprint, rng: RandomSource): Question {
  const max = Math.max(20, bp.max ?? 100);
  const plusFirst = rng.next() < 0.5;
  let a: number;
  let b: number;
  let c: number;
  let answer: number;
  let expression: string;
  let steps: string[];
  if (plusFirst) {
    a = randomInt(rng, 2, Math.max(2, Math.floor(max / 2)));
    b = randomInt(rng, 1, Math.max(1, Math.floor(max / 3)));
    const sum = a + b;
    c = randomInt(rng, 1, Math.max(1, sum - 1));
    answer = sum - c;
    expression = `${a} + ${b} - ${c}`;
    steps = [`先算 ${a} + ${b} = ${sum}`, `再算 ${sum} - ${c} = ${answer}`];
  } else {
    a = randomInt(rng, Math.max(4, Math.floor(max / 4)), max);
    b = randomInt(rng, 1, a - 1);
    const diff = a - b;
    c = randomInt(rng, 1, Math.max(1, max - diff));
    answer = diff + c;
    expression = `${a} - ${b} + ${c}`;
    steps = [`先算 ${a} - ${b} = ${diff}`, `再算 ${diff} + ${c} = ${answer}`];
  }
  return makeQuestion(levelId, index, bp, `${expression} = ?`, expression, answer, steps, a, b, rng);
}

/** 低龄模式：两数加减直连生成，不走共享难度引擎，避免回退到乘除 */
function lowAgeCalcQuestion(levelId: number, index: number, bp: JungleBlueprint, rng: RandomSource): Question {
  const max = bp.max ?? 20;
  const useSub = bp.op === '-' || bp.op === '÷';
  let a: number;
  let b: number;
  let answer: number;
  let expression: string;
  let steps: string[];
  let kp: KnowledgePoint;
  if (useSub) {
    a = randomInt(rng, 2, max);
    b = randomInt(rng, 1, a - 1);
    answer = a - b;
    expression = `${a} - ${b}`;
    steps = [`从 ${a} 里拿走 ${b}`, `剩下 ${answer}`];
    kp = 'sub100';
  } else {
    a = randomInt(rng, 1, Math.max(1, Math.floor(max * 0.6)));
    b = randomInt(rng, 1, Math.max(1, max - a));
    answer = a + b;
    expression = `${a} + ${b}`;
    steps = [`把 ${a} 和 ${b} 合起来`, `一共 ${answer}`];
    kp = 'add100';
  }
  const degraded: JungleBlueprint = { ...bp, knowledgePoint: kp };
  return makeQuestion(levelId, index, degraded, `${expression} = ?`, expression, answer, steps, a, b, rng);
}

/** 低龄模式蓝图降级：乘除关用三数加减混合维持难度，其余算式型用两数加减直连 */
function degradeBlueprint(bp: JungleBlueprint, highLevel: boolean): JungleBlueprint {
  const isMulDivOp = bp.op === '×' || bp.op === '÷';
  const isArithmetic = bp.type === 'calc' || bp.type === 'word' || bp.type === 'fill' ||
    bp.type === 'mulConcept' || bp.type === 'average' || bp.type === 'division' || bp.type === 'multiStep';
  if (!isArithmetic && !isMulDivOp) return bp;
  if (highLevel) {
    return { ...bp, type: 'chainMix', knowledgePoint: 'jungleChainMix', op: undefined, max: Math.max(100, bp.max ?? 100) };
  }
  return { ...bp, type: 'lowAgeCalc', op: bp.op === '÷' ? '-' : '+', max: bp.max ?? 20 };
}

function generateOne(levelId: number, index: number, bp: JungleBlueprint, rng: RandomSource): Question | null {
  switch (bp.type) {
    case 'calc': return calcQuestion(levelId, index, bp, rng);
    case 'compare': return compareQuestion(levelId, index, bp, rng);
    case 'sequence': return sequenceQuestion(levelId, index, bp, rng);
    case 'word': return wordQuestion(levelId, index, bp, rng);
    case 'fill': return fillQuestion(levelId, index, bp, rng);
    case 'mulConcept': return mulConceptQuestion(levelId, index, bp, rng);
    case 'average': return averageQuestion(levelId, index, bp, rng);
    case 'division': return divisionQuestion(levelId, index, bp, rng);
    case 'logic': return logicQuestion(levelId, index, bp, rng);
    case 'multiStep': return multiStepQuestion(levelId, index, bp, rng);
    case 'chainMix': return chainMixQuestion(levelId, index, bp, rng);
    case 'lowAgeCalc': return lowAgeCalcQuestion(levelId, index, bp, rng);
    default: return null;
  }
}

/** 按蓝图生成一关 5 道题；同关内表达式+题干去重，失败时兜底补齐 */
export function generateJungleQuestions(
  levelId: number,
  rng: RandomSource = defaultRandom,
  lowAgeMode = true,
): Question[] {
  const config = jungleLevel(levelId);
  const highLevel = levelId >= 31;
  const blueprints = config.blueprints.map((bp) => lowAgeMode ? degradeBlueprint(bp, highLevel) : bp);
  const result: Question[] = [];
  const used = new Set<string>();
  blueprints.forEach((blueprint, index) => {
    let chosen: Question | null = null;
    for (let attempt = 0; attempt < 300; attempt += 1) {
      const candidate = generateOne(levelId, index, blueprint, rng);
      if (!candidate) break;
      const key = `${candidate.expression}|${candidate.prompt ?? ''}`;
      if (!used.has(key)) {
        used.add(key);
        chosen = candidate;
        break;
      }
      if (attempt === 299) chosen = candidate;
    }
    if (chosen) result.push(chosen);
  });
  while (result.length < QUESTIONS_PER_JUNGLE_LEVEL) {
    const index = result.length;
    const candidate = generateOne(levelId, index, blueprints[index] ?? config.blueprints[index], rng);
    if (candidate) result.push(candidate);
  }
  return result;
}

export function validateJungleQuestion(question: Question, max = 200): boolean {
  if (!Number.isInteger(question.answer) || question.answer < 1 || question.answer > max) return false;
  if (question.options.length !== 4) return false;
  if (new Set(question.options).size !== 4) return false;
  if (question.options.filter((option) => option === question.answer).length !== 1) return false;
  if (question.options.some((option) => option < 1)) return false;
  if (!question.expression || !question.hint.steps.length) return false;
  return true;
}
