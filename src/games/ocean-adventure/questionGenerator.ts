import type { KnowledgePoint, Operator, Question, QuestionHint, RandomSource } from '../../core/types';
import { generateOptions } from '../../math/answer-generator';
import { createQuestion } from '../../math/question-generator';
import { defaultRandom, pickOne, randomInt } from '../../math/random';
import { QUESTIONS_PER_OCEAN_LEVEL, oceanLevel } from './oceanLevels';
import type { OceanBlueprint } from './types';

/** 海底场景专属知识点 */
export const OCEAN_KNOWLEDGE_POINTS: KnowledgePoint[] = [
  'oceanCompare', 'oceanSequence', 'oceanWord', 'oceanFill',
  'oceanLogic', 'oceanMultiStep', 'oceanChainMix', 'oceanMulConcept',
  'oceanAverage', 'oceanDivision',
];

/** 海洋主题词：按 5 个区域分别设置小伙伴与道具 */
const THEME_WORDS: Record<string, { people: string[]; item: string }> = {
  bay: { people: ['小兔子', '小丑鱼', '小海龟', '寄居蟹'], item: '贝壳' },
  reef: { people: ['小兔子', '小章鱼', '海马', '海豚'], item: '珍珠' },
  wreck: { people: ['小兔子', '小章鱼', '寄居蟹', '水母'], item: '海螺' },
  deep: { people: ['小兔子', '水母', '鲸鱼', '海马'], item: '晶石' },
  trench: { people: ['小兔子', '鲸鱼', '海豚', '水母'], item: '海星' },
};

function hint(title: string, steps: string[], expression: string, answer: number): QuestionHint {
  return {
    title,
    steps,
    visual: { type: 'chain', chain: { steps: [{ expression, result: answer }] } },
  };
}

function makeQuestion(
  levelId: number, index: number, blueprint: OceanBlueprint,
  prompt: string, expression: string, answer: number, steps: string[],
  operandA: number, operandB: number, rng: RandomSource,
): Question {
  const level = oceanLevel(levelId);
  const maxValue = Math.max(blueprint.max ?? 0, answer + 5, 10);
  // 从表达式推断真实运算符（题干/选项展示用），避免减法题被错误标成加法
  const firstOp = expression.match(/\d+\s*([+\-×÷])/);
  const operator = (firstOp?.[1] as Operator | undefined) ?? '+';
  return {
    id: `ocean-${levelId}-${index + 1}`,
    operandA,
    operandB,
    operator,
    expression,
    answer,
    options: generateOptions(answer, rng, maxValue),
    difficulty: level.mappedDifficulty,
    knowledgePoint: blueprint.knowledgePoint,
    hint: hint('跟着小丑鱼想一想', steps, expression, answer),
    prompt,
    blueprintId: `${blueprint.type}:${blueprint.knowledgePoint}`,
    scene: 'ocean',
  };
}

/** 复用共享难度引擎生成 calc 题，重试匹配蓝图知识点，失败时兜底 */
function calcQuestion(levelId: number, index: number, bp: OceanBlueprint, rng: RandomSource): Question | null {
  let fallback: Question | null = null;
  for (let attempt = 0; attempt < 200; attempt += 1) {
    const candidate = createQuestion(bp.max && bp.max <= 5 ? 1 : oceanLevel(levelId).mappedDifficulty, rng);
    if (candidate.knowledgePoint === bp.knowledgePoint) {
      return { ...candidate, id: `ocean-${levelId}-${index + 1}`, prompt: undefined, blueprintId: bp.knowledgePoint, scene: 'ocean' };
    }
    if (!fallback) fallback = candidate;
  }
  return fallback
    ? { ...fallback, id: `ocean-${levelId}-${index + 1}`, blueprintId: bp.knowledgePoint, scene: 'ocean' }
    : null;
}

function compareQuestion(levelId: number, index: number, bp: OceanBlueprint, rng: RandomSource): Question {
  const max = bp.max ?? 20;
  let a = randomInt(rng, 1, max);
  let b = randomInt(rng, 1, max);
  while (a === b) b = randomInt(rng, 1, max);
  const larger = Math.max(a, b);
  const smaller = Math.min(a, b);
  return makeQuestion(levelId, index, bp, `比一比：${a} 和 ${b}，哪个数更大？`,
    `${larger} > ${smaller}`, larger, ['先看十位，再看个位', `${larger} 比 ${smaller} 大，选它`], a, b, rng);
}

function sequenceQuestion(levelId: number, index: number, bp: OceanBlueprint, rng: RandomSource): Question {
  const max = bp.max ?? 20;
  const descending = bp.op === '-';
  const step = randomInt(rng, 1, Math.min(5, Math.max(1, Math.floor(max / 4))));
  if (descending) {
    // 递减规律：从一个足够大的数开始，保证每项及答案都是正整数
    const first = randomInt(rng, step * 4 + 1, Math.max(step * 4 + 1, max));
    const values = [first, first - step, first - step * 2, first - step * 3];
    const answer = values[3] - step;
    return makeQuestion(levelId, index, bp, `找规律：${values.join('、')}、（ ）`, `${values[3]} - ${step}`, answer,
      [`每次少 ${step}`, `${values[3]} 再减 ${step} 就是 ${answer}`], values[3], step, rng);
  }
  const first = randomInt(rng, 1, Math.max(1, max - step * 3));
  const values = [first, first + step, first + step * 2, first + step * 3];
  const answer = values[3] + step;
  return makeQuestion(levelId, index, bp, `找规律：${values.join('、')}、（ ）`, `${values[3]} + ${step}`, answer,
    [`每次多 ${step}`, `${values[3]} 再加 ${step} 就是 ${answer}`], values[3], step, rng);
}

function wordQuestion(levelId: number, index: number, bp: OceanBlueprint, rng: RandomSource): Question {
  const max = bp.max ?? 20;
  const theme = THEME_WORDS[bp.theme ?? 'bay'];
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
    story = `${who}上午捡到 ${a} 个${theme.item}，下午又捡到 ${b} 个，一共捡到几个？`;
  }
  return makeQuestion(levelId, index, bp, story, expression, answer,
    [`先找出题里的两个数 ${a} 和 ${b}`, `用 ${expression} 算出 ${answer}`], a, b, rng);
}

function fillQuestion(levelId: number, index: number, bp: OceanBlueprint, rng: RandomSource): Question {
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

function mulConceptQuestion(levelId: number, index: number, bp: OceanBlueprint, rng: RandomSource): Question {
  const max = bp.max ?? 9;
  const groups = randomInt(rng, 2, Math.min(9, max));
  const each = randomInt(rng, 2, Math.min(9, max));
  const answer = groups * each;
  return makeQuestion(levelId, index, bp, `${groups} 个 ${each} 相加是多少？也就是 ${groups} × ${each}`,
    `${each} × ${groups}`, answer, [`${groups} 个 ${each} 就是 ${each} × ${groups}`, `结果是 ${answer}`], groups, each, rng);
}

function averageQuestion(levelId: number, index: number, bp: OceanBlueprint, rng: RandomSource): Question {
  const groups = randomInt(rng, 2, Math.min(9, bp.max ?? 5));
  const each = randomInt(rng, 1, Math.max(1, Math.floor((bp.max ?? 5) * 3 / groups)));
  const total = groups * each;
  return makeQuestion(levelId, index, bp, `把 ${total} 个贝壳平均分给 ${groups} 个伙伴，每人几个？`,
    `${total} ÷ ${groups}`, each, [`平均分就是除法：${total} ÷ ${groups}`, `每人 ${each} 个`], total, groups, rng);
}

function divisionQuestion(levelId: number, index: number, bp: OceanBlueprint, rng: RandomSource): Question {
  const max = bp.max ?? 100;
  const divisor = randomInt(rng, 2, Math.min(9, Math.max(2, Math.floor(Math.sqrt(max)))));
  const quotient = randomInt(rng, 2, Math.max(2, Math.min(12, Math.floor(max / divisor))));
  const dividend = divisor * quotient;
  return makeQuestion(levelId, index, bp, `${dividend} ÷ ${divisor} = ?`,
    `${dividend} ÷ ${divisor}`, quotient, [`想乘法：${divisor} × 几 = ${dividend}`, `答案是 ${quotient}`], dividend, divisor, rng);
}

function logicQuestion(levelId: number, index: number, bp: OceanBlueprint, rng: RandomSource): Question {
  const max = bp.max ?? 100;
  const descending = bp.op === '-';
  const step = randomInt(rng, 2, Math.min(9, Math.max(2, Math.floor(max / 6))));
  if (descending) {
    const first = randomInt(rng, step * 4 + 1, Math.max(step * 4 + 1, max));
    const values = [first, first - step, first - step * 2];
    const answer = values[2] - step;
    return makeQuestion(levelId, index, bp, `规律推理：${values.join('、')}、（ ）`,
      `${values[2]} - ${step}`, answer, [`相邻两个数相差 ${step}`, `所以括号里是 ${answer}`], values[2], step, rng);
  }
  const first = randomInt(rng, 1, Math.max(1, max - step * 3));
  const values = [first, first + step, first + step * 2];
  const answer = values[2] + step;
  return makeQuestion(levelId, index, bp, `规律推理：${values.join('、')}、（ ）`,
    `${values[2]} + ${step}`, answer, [`相邻两个数相差 ${step}`, `所以括号里是 ${answer}`], values[2], step, rng);
}

function multiStepQuestion(levelId: number, index: number, bp: OceanBlueprint, rng: RandomSource): Question {
  const max = bp.max ?? 100;
  const a = randomInt(rng, 2, Math.min(20, max));
  const b = randomInt(rng, 2, Math.min(9, max));
  const c = randomInt(rng, 1, Math.max(1, Math.min(9, max)));
  const answer = a + b * c;
  return makeQuestion(levelId, index, bp, `小丑鱼先找到 ${a} 个贝壳，又找到 ${c} 组、每组 ${b} 个，一共多少个？`,
    `${a} + ${b} × ${c}`, answer, [`先算乘法：${b} × ${c} = ${b * c}`, `再算加法：${a} + ${b * c} = ${answer}`], a, b, rng);
}

/** 三数加减混合（两步），保证中间结果与答案都为正整数 */
function chainMixQuestion(levelId: number, index: number, bp: OceanBlueprint, rng: RandomSource): Question {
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
function lowAgeCalcQuestion(levelId: number, index: number, bp: OceanBlueprint, rng: RandomSource): Question {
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
  const degraded: OceanBlueprint = { ...bp, knowledgePoint: kp };
  return makeQuestion(levelId, index, degraded, `${expression} = ?`, expression, answer, steps, a, b, rng);
}

/** 低龄模式蓝图降级：乘除/算术关改为两数加减直连，按题号强制交替，保证每关加减一比一 */
function degradeBlueprint(bp: OceanBlueprint, highLevel: boolean, index: number): OceanBlueprint {
  const isMulDivOp = bp.op === '×' || bp.op === '÷';
  const isArithmetic = bp.type === 'calc' || bp.type === 'word' || bp.type === 'fill' ||
    bp.type === 'mulConcept' || bp.type === 'average' || bp.type === 'division' || bp.type === 'multiStep';
  const isPattern = bp.type === 'sequence' || bp.type === 'logic';
  if (!isArithmetic && !isMulDivOp && !isPattern) return bp;
  // 低龄模式按题号交替：偶数位减、奇数位加。彻底忽略原始加减号，
  // 因为关卡蓝图里若干关原本清一色是加法，保留原始符号会导致整关全是加法。
  const altOp: '+' | '-' = index % 2 === 0 ? '-' : '+';
  if (highLevel) {
    if (isArithmetic || isMulDivOp) {
      return { ...bp, type: 'chainMix', knowledgePoint: 'oceanChainMix', op: undefined, max: Math.max(100, bp.max ?? 100) };
    }
    return bp;
  }
  if (isArithmetic || isMulDivOp) {
    return { ...bp, type: 'lowAgeCalc', op: altOp, max: bp.max ?? 20 };
  }
  // 规律题用 op 传递递增/递减方向，同样参与交替，避免固定贡献加号
  return { ...bp, op: altOp };
}

function generateOne(levelId: number, index: number, bp: OceanBlueprint, rng: RandomSource): Question | null {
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
export function generateOceanQuestions(
  levelId: number,
  rng: RandomSource = defaultRandom,
  lowAgeMode = true,
  questionCount = QUESTIONS_PER_OCEAN_LEVEL,
): Question[] {
  const config = oceanLevel(levelId);
  const highLevel = levelId >= 31;
  const blueprints = config.blueprints.map((bp, index) => lowAgeMode ? degradeBlueprint(bp, highLevel, index) : bp);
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
  while (result.length < questionCount) {
    const index = result.length;
    const candidate = generateOne(levelId, index, blueprints[index % blueprints.length] ?? config.blueprints[index % config.blueprints.length], rng);
    if (candidate) result.push(candidate);
  }
  return result;
}

export function validateOceanQuestion(question: Question, max = 200): boolean {
  if (!Number.isInteger(question.answer) || question.answer < 1 || question.answer > max) return false;
  if (question.options.length !== 4) return false;
  if (new Set(question.options).size !== 4) return false;
  if (question.options.filter((option) => option === question.answer).length !== 1) return false;
  if (question.options.some((option) => option < 1)) return false;
  if (!question.expression || !question.hint.steps.length) return false;
  return true;
}
