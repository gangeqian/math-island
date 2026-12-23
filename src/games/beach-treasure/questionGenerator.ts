import type { KnowledgePoint, Operator, Question, QuestionHint, RandomSource } from '../../core/types';
import { generateOptions } from '../../math/answer-generator';
import { createQuestion } from '../../math/question-generator';
import { defaultRandom, pickOne, randomInt } from '../../math/random';
import { QUESTIONS_PER_BEACH_LEVEL, beachLevel } from './beachLevels';
import type { BeachBlueprint } from './types';

const THEME_WORDS: Record<string, { people: string[]; item: string }> = {
  shell: { people: ['小兔子', '小螃蟹', '海鸥姐姐', '贝壳小精灵'], item: '贝壳' },
  pearl: { people: ['小兔子', '珍珠贝', '海豚哥哥', '小海龟'], item: '珍珠' },
  pirate: { people: ['小海盗', '小兔子船长', '鹦鹉伙伴', '海盗厨师'], item: '金币' },
  coral: { people: ['小兔子', '珊瑚虫', '小丑鱼', '海星朋友'], item: '珊瑚宝石' },
  treasure: { people: ['小兔子', '探险家伙伴', '小螃蟹', '鹦鹉'], item: '宝物' },
};

function hint(title: string, steps: string[], expression: string, answer: number): QuestionHint {
  return {
    title,
    steps,
    visual: {
      type: 'chain',
      chain: { steps: [{ expression, result: answer }] },
    },
  };
}

function makeQuestion(
  levelId: number,
  index: number,
  blueprint: BeachBlueprint,
  prompt: string,
  expression: string,
  answer: number,
  steps: string[],
  operandA: number,
  operandB: number,
  rng: RandomSource,
): Question {
  const level = beachLevel(levelId);
  // 选项池必须足够大，才能保证四选一且只有一个正确答案
  const maxValue = Math.max(blueprint.max ?? 0, answer + 5, 10);
  // 从表达式推断真实运算符（题干/选项展示用），避免减法题被错误标成加法
  const firstOp = expression.match(/\d+\s*([+\-×÷])/);
  const operator = (firstOp?.[1] as Operator | undefined) ?? '+';
  return {
    id: `beach-${levelId}-${index + 1}`,
    operandA,
    operandB,
    operator,
    expression,
    answer,
    options: generateOptions(answer, rng, maxValue),
    difficulty: level.mappedDifficulty,
    knowledgePoint: blueprint.knowledgePoint,
    hint: hint('跟着小兔子想一想', steps, expression, answer),
    prompt,
    blueprintId: `${blueprint.type}:${blueprint.knowledgePoint}`,
    scene: 'beach',
  };
}

function calcQuestion(levelId: number, index: number, bp: BeachBlueprint, rng: RandomSource): Question | null {
  // 同一档位可能对应多个知识点，重试到蓝图指定的知识点；兜底时接受同档题目
  let fallback: Question | null = null;
  for (let attempt = 0; attempt < 200; attempt += 1) {
    const candidate = createQuestion(bp.max && bp.max <= 5 ? 1 : beachLevel(levelId).mappedDifficulty, rng);
    if (candidate.knowledgePoint === bp.knowledgePoint) {
      return { ...candidate, id: `beach-${levelId}-${index + 1}`, prompt: undefined, blueprintId: bp.knowledgePoint, scene: 'beach' };
    }
    if (!fallback) fallback = candidate;
  }
  return fallback ? { ...fallback, id: `beach-${levelId}-${index + 1}`, blueprintId: bp.knowledgePoint, scene: 'beach' } : null;
}

function compareQuestion(levelId: number, index: number, bp: BeachBlueprint, rng: RandomSource): Question {
  const max = bp.max ?? 20;
  let a = randomInt(rng, 1, max);
  let b = randomInt(rng, 1, max);
  while (a === b) b = randomInt(rng, 1, max);
  const larger = Math.max(a, b);
  const smaller = Math.min(a, b);
  const expression = `${larger} > ${smaller}`;
  return makeQuestion(levelId, index, bp, `比一比：${a} 和 ${b}，哪个数更大？`,
    expression, larger, [`先看十位，再看个位`, `${larger} 比 ${smaller} 大，选它`], a, b, rng);
}

function sequenceQuestion(levelId: number, index: number, bp: BeachBlueprint, rng: RandomSource): Question {
  const max = bp.max ?? 20;
  const descending = bp.op === '-';
  const step = randomInt(rng, 1, Math.min(5, Math.max(1, Math.floor(max / 4))));
  if (descending) {
    // 递减规律：从一个足够大的数开始，保证每项及答案都是正整数
    const first = randomInt(rng, step * 4 + 1, Math.max(step * 4 + 1, max));
    const values = [first, first - step, first - step * 2, first - step * 3];
    const answer = values[3] - step;
    const expression = `${values[3]} - ${step}`;
    return makeQuestion(levelId, index, bp, `找规律：${values.join('、')}、（ ）`, expression, answer,
      [`每次少 ${step}`, `${values[3]} 再减 ${step} 就是 ${answer}`], values[3], step, rng);
  }
  const first = randomInt(rng, 1, Math.max(1, max - step * 3));
  const values = [first, first + step, first + step * 2, first + step * 3];
  const answer = values[3] + step;
  const expression = `${values[3]} + ${step}`;
  return makeQuestion(levelId, index, bp, `找规律：${values.join('、')}、（ ）`, expression, answer,
    [`每次多 ${step}`, `${values[3]} 再加 ${step} 就是 ${answer}`], values[3], step, rng);
}

function wordQuestion(levelId: number, index: number, bp: BeachBlueprint, rng: RandomSource): Question {
  const max = bp.max ?? 20;
  const theme = THEME_WORDS[bp.theme ?? 'treasure'];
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
    answer = randomInt(rng, 2, Math.min(12, Math.floor(max / b)));
    a = b * answer;
    expression = `${a} ÷ ${b}`;
    story = `${who}把 ${a} 个${theme.item}平均分给 ${b} 个伙伴，每人分到几个？`;
  } else if (op === '-') {
    a = randomInt(rng, 2, max);
    b = randomInt(rng, 1, a - 1);
    answer = a - b;
    expression = `${a} - ${b}`;
    story = `${who}原来有 ${a} 个${theme.item}，送给朋友 ${b} 个，还剩几个？`;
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

function fillQuestion(levelId: number, index: number, bp: BeachBlueprint, rng: RandomSource): Question {
  const max = bp.max ?? 20;
  const op = bp.op && ['+', '-', '×', '÷'].includes(bp.op) ? bp.op : pickOne(rng, ['+', '-'] as const);
  let a: number;
  let b: number;
  let answer: number;
  let expression: string;
  let prompt: string;
  if (op === '×') {
    a = randomInt(rng, 2, Math.min(9, max));
    answer = randomInt(rng, 2, Math.min(9, max));
    b = a * answer;
    expression = `${b} ÷ ${a}`;
    prompt = `${a} × （ ）= ${b}，括号里是几？`;
  } else if (op === '÷') {
    b = randomInt(rng, 2, Math.min(9, max));
    answer = randomInt(rng, 2, Math.min(12, Math.floor(max / b)));
    a = b * answer;
    expression = `${a} ÷ ${b}`;
    prompt = `（ ）÷ ${b} = ${answer}，括号里是几？`;
  } else if (op === '-') {
    a = randomInt(rng, 2, max);
    answer = randomInt(rng, 1, a - 1);
    b = a - answer;
    expression = `${a} - ${b}`;
    prompt = `${a} - （ ）= ${answer}，括号里是几？`;
  } else {
    a = randomInt(rng, 1, Math.max(1, max - 1));
    b = randomInt(rng, 1, Math.max(1, max - a));
    answer = b;
    expression = `${a} + ${b}`;
    prompt = `${a} + （ ）= ${a + b}，括号里是几？`;
  }
  return makeQuestion(levelId, index, bp, prompt, expression, answer,
    [`把括号当成要找的数`, `用 ${expression} 算出 ${answer}`], a, b, rng);
}

function mulConceptQuestion(levelId: number, index: number, bp: BeachBlueprint, rng: RandomSource): Question {
  const max = bp.max ?? 9;
  const groups = randomInt(rng, 2, Math.min(9, max));
  const each = randomInt(rng, 2, Math.min(9, max));
  const answer = groups * each;
  return makeQuestion(levelId, index, bp, `${groups} 个 ${each} 相加是多少？也就是 ${groups} × ${each}`,
    `${each} × ${groups}`, answer, [`${groups} 个 ${each} 就是 ${each} × ${groups}`, `结果是 ${answer}`], groups, each, rng);
}

function averageQuestion(levelId: number, index: number, bp: BeachBlueprint, rng: RandomSource): Question {
  const groups = randomInt(rng, 2, Math.min(9, bp.max ?? 5));
  const each = randomInt(rng, 1, Math.max(1, Math.floor((bp.max ?? 5) * 3 / groups)));
  const total = groups * each;
  return makeQuestion(levelId, index, bp, `把 ${total} 个宝物平均分给 ${groups} 个伙伴，每人几个？`,
    `${total} ÷ ${groups}`, each, [`平均分就是除法：${total} ÷ ${groups}`, `每人 ${each} 个`], total, groups, rng);
}

function divisionQuestion(levelId: number, index: number, bp: BeachBlueprint, rng: RandomSource): Question {
  const max = bp.max ?? 100;
  const divisor = randomInt(rng, 2, Math.min(9, Math.max(2, Math.floor(Math.sqrt(max)))));
  const quotient = randomInt(rng, 2, Math.max(2, Math.min(12, Math.floor(max / divisor))));
  const dividend = divisor * quotient;
  return makeQuestion(levelId, index, bp, `${dividend} ÷ ${divisor} = ?`,
    `${dividend} ÷ ${divisor}`, quotient, [`想乘法：${divisor} × 几 = ${dividend}`, `答案是 ${quotient}`], dividend, divisor, rng);
}

function logicQuestion(levelId: number, index: number, bp: BeachBlueprint, rng: RandomSource): Question {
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

function multiStepQuestion(levelId: number, index: number, bp: BeachBlueprint, rng: RandomSource): Question {
  const max = bp.max ?? 100;
  const a = randomInt(rng, 2, Math.min(20, max));
  const b = randomInt(rng, 2, Math.min(9, max));
  const c = randomInt(rng, 1, Math.max(1, Math.min(9, max)));
  const answer = a + b * c;
  return makeQuestion(levelId, index, bp, `小兔子先捡到 ${a} 个宝物，又找到 ${c} 组、每组 ${b} 个，一共多少个？`,
    `${a} + ${b} × ${c}`, answer, [`先算乘法：${b} × ${c} = ${b * c}`, `再算加法：${a} + ${b * c} = ${answer}`], a, b, rng);
}

/**
 * 低龄模式专用：三个数加减混合（两步），例如 a + b - c。
 * 保证每一步的中间结果与目标答案都为正整数且不超过 max，避免出现负数。
 */
function chainMixQuestion(levelId: number, index: number, bp: BeachBlueprint, rng: RandomSource): Question {
  const max = Math.max(20, bp.max ?? 100);
  // 两种形态：a + b - c（先加后减）与 a - b + c（先减后加，保证 a > b）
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
    c = randomInt(rng, 1, Math.max(1, sum - 1)); // 保证 sum - c >= 1
    answer = sum - c;
    expression = `${a} + ${b} - ${c}`;
    steps = [`先算 ${a} + ${b} = ${sum}`, `再算 ${sum} - ${c} = ${answer}`];
  } else {
    a = randomInt(rng, Math.max(4, Math.floor(max / 4)), max);
    b = randomInt(rng, 1, a - 1); // 保证 a - b >= 1
    const diff = a - b;
    c = randomInt(rng, 1, Math.max(1, max - diff)); // 保证 diff + c <= max
    answer = diff + c;
    expression = `${a} - ${b} + ${c}`;
    steps = [`先算 ${a} - ${b} = ${diff}`, `再算 ${diff} + ${c} = ${answer}`];
  }
  return makeQuestion(levelId, index, bp, `${expression} = ?`, expression, answer, steps, a, b, rng);
}

/** 低龄模式专用：两数加减，直接生成，不经过共享难度引擎（避免其回退到乘法） */
function lowAgeCalcQuestion(levelId: number, index: number, bp: BeachBlueprint, rng: RandomSource): Question {
  const max = bp.max ?? 20;
  // 完全服从降级阶段按题号交替后的 op（不再看原始知识点），确保每关加减各半
  const useSub = bp.op === '-' || bp.op === '÷';
  let a: number;
  let b: number;
  let answer: number;
  let expression: string;
  let steps: string[];
  let kp: 'add100' | 'sub100';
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
  const degraded: BeachBlueprint = { ...bp, knowledgePoint: kp };
  return makeQuestion(levelId, index, degraded, `${expression} = ?`, expression, answer, steps, a, b, rng);
}

/**
 * 低龄模式蓝图降级：把乘除相关蓝图替换为纯加减蓝图。
 * - 高关卡（第四、五岛，原乘除关）：替换为三数加减混合 chainMix，保留难度梯度（用 max 上限）。
 * - 其余乘除蓝图：替换为 lowAgeCalc（两数加减，直接生成）。
 * - 非乘除知识点（比较、规律、逻辑等）：原样保留。
 */
function degradeBlueprint(bp: BeachBlueprint, highLevel: boolean, index: number): BeachBlueprint {
  const isMulDivOp = bp.op === '×' || bp.op === '÷';
  // 任何「算式型」蓝图（calc / word / fill / 乘除类型 / multiStep）在低龄模式下都必须走直连生成器，
  // 否则共享的难度引擎在匹配知识点失败时会回退到乘法题，造成乘除泄漏。
  const isArithmetic = bp.type === 'calc' || bp.type === 'word' || bp.type === 'fill' ||
    bp.type === 'mulConcept' || bp.type === 'average' || bp.type === 'division' || bp.type === 'multiStep';
  const isPattern = bp.type === 'sequence' || bp.type === 'logic';
  if (!isArithmetic && !isMulDivOp && !isPattern) return bp;
  // 低龄模式按题号交替：偶数位减、奇数位加。彻底忽略原始加减号，
  // 因为关卡蓝图里若干关原本清一色是加法，保留原始符号会导致整关全是加法。
  const altOp: '+' | '-' = index % 2 === 0 ? '-' : '+';
  // 高关卡统一用三数加减混合维持难度；低关卡用两数加减
  if (highLevel) {
    if (isArithmetic || isMulDivOp) {
      return { ...bp, type: 'chainMix', knowledgePoint: 'beachChainMix', op: undefined, max: Math.max(100, bp.max ?? 100) };
    }
    return bp;
  }
  if (isArithmetic || isMulDivOp) {
    // 低关卡（含第三岛乘法概念）：降级为两数加减 lowAgeCalc，保留原 max 上限
    return { ...bp, type: 'lowAgeCalc', op: altOp, max: bp.max ?? 20 };
  }
  // 规律题用 op 传递递增/递减方向，同样参与交替，避免固定贡献加号
  return { ...bp, op: altOp };
}

function generateOne(levelId: number, index: number, bp: BeachBlueprint, rng: RandomSource): Question | null {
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
export function generateBeachQuestions(
  levelId: number,
  rng: RandomSource = defaultRandom,
  lowAgeMode = true,
  questionCount = QUESTIONS_PER_BEACH_LEVEL,
): Question[] {
  const config = beachLevel(levelId);
  // 低龄模式（默认开启）：把乘除蓝图降级为加减，高关卡用三数加减混合维持难度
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

/** 供自动校验使用：题目答案必须落在 1..上限 且选项唯一 */
export function validateBeachQuestion(question: Question, max = 200): boolean {
  if (!Number.isInteger(question.answer) || question.answer < 1 || question.answer > max) return false;
  if (question.options.length !== 4) return false;
  if (new Set(question.options).size !== 4) return false;
  if (question.options.filter((option) => option === question.answer).length !== 1) return false;
  if (question.options.some((option) => option < 1)) return false;
  if (!question.expression || !question.hint.steps.length) return false;
  return true;
}

export const BEACH_KNOWLEDGE_POINTS: KnowledgePoint[] = configKnowledgePoints();

function configKnowledgePoints(): KnowledgePoint[] {
  const set = new Set<KnowledgePoint>();
  for (const level of Array.from({ length: 50 }, (_, i) => i + 1)) {
    for (const blueprint of beachLevel(level).blueprints) set.add(blueprint.knowledgePoint);
  }
  return Array.from(set);
}
