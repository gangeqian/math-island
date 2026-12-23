import type { DifficultyLevel, KnowledgePoint, Question, RandomSource } from '../core/types';
import { generateOptions, maxValueForDifficulty } from './answer-generator';
import { planOperands } from './difficulty';
import { evaluateTwoSteps } from './evaluate';
import { generateHint } from './hint-generator';
import { defaultRandom } from './random';

let questionCounter = 0;

function questionKey(question: Question): string {
  if (question.operandC !== undefined && question.operator2) {
    const parts = [question.operandA, question.operandB, question.operandC];
    // 连加的三个数可以交换顺序，视为同一道题
    if (question.operator === '+' && question.operator2 === '+') {
      return `++${parts.slice().sort((a, b) => a - b).join('-')}`;
    }
    return `${question.operator}${question.operator2}${parts.join('-')}`;
  }
  if (question.operator === '+' || question.operator === '×') {
    const pair = [question.operandA, question.operandB].sort((a, b) => a - b);
    return `${question.operator}${pair[0]}-${pair[1]}`;
  }
  return `${question.operator}${question.operandA}-${question.operandB}`;
}

export function createQuestion(
  level: DifficultyLevel,
  rng: RandomSource = defaultRandom,
  desiredOperator?: '+' | '-',
): Question {
  const plan = planOperands(level, rng, desiredOperator);
  const isChain = plan.operandC !== undefined && plan.operator2 !== undefined;
  const evaluation = isChain
    ? evaluateTwoSteps(plan.a, plan.operator, plan.b, plan.operator2!, plan.operandC!)
    : null;
  const intermediate = plan.intermediate ?? evaluation?.firstResult
    ?? (plan.operator === '+' ? plan.a + plan.b : plan.operator === '×' ? plan.a * plan.b : plan.a - plan.b);
  const answer = plan.answer ?? evaluation?.answer ?? intermediate;
  const options = generateOptions(answer, rng, maxValueForDifficulty(level));
  const hint = generateHint({
    operandA: plan.a,
    operandB: plan.b,
    operator: plan.operator,
    operandC: plan.operandC,
    operator2: plan.operator2,
    intermediate,
    firstStepExpression: plan.firstStepExpression ?? evaluation?.firstExpression,
    secondStepExpression: plan.secondStepExpression ?? evaluation?.secondExpression,
    knowledgePoint: plan.knowledgePoint,
    answer,
  });
  questionCounter += 1;

  const expression = isChain
    ? `${plan.a} ${plan.operator} ${plan.b} ${plan.operator2} ${plan.operandC}`
    : `${plan.a} ${plan.operator} ${plan.b}`;

  return {
    id: `q${questionCounter}`,
    operandA: plan.a,
    operandB: plan.b,
    operator: plan.operator,
    operandC: plan.operandC,
    operator2: plan.operator2,
    intermediate: isChain ? intermediate : undefined,
    expression,
    answer,
    options,
    difficulty: level,
    knowledgePoint: plan.knowledgePoint,
    hint,
  };
}

export interface GenerateQuestionsOptions {
  count?: number;
  rng?: RandomSource;
  /** 数字过河主流程开启：按题号交替加减，保证每关大致各半。练习模式等其它调用方不传，行为不变。 */
  alternateAddSub?: boolean;
}

export function generateQuestions(
  level: DifficultyLevel,
  options: GenerateQuestionsOptions = {},
): Question[] {
  const count = options.count ?? 5;
  const rng = options.rng ?? defaultRandom;
  const used = new Set<string>();
  const result: Question[] = [];

  for (let index = 0; index < count; index += 1) {
    let chosen: Question | undefined;
    // 交替模式：偶数位期望减、奇数位期望加，保证每关加减各半（与丛林/沙滩一致）
    const desired: '+' | '-' | undefined = options.alternateAddSub ? (index % 2 === 0 ? '-' : '+') : undefined;
    for (let attempt = 0; attempt < 300; attempt += 1) {
      const candidate = createQuestion(level, rng, desired);
      const key = questionKey(candidate);
      if (desired && candidate.operator !== desired) {
        // 某些难度无法产出期望运算符（如乘除/三数），接受其实际运算符即可
        if (attempt === 299) {
          chosen = candidate;
          used.add(key);
        }
        continue;
      }
      if (!used.has(key)) {
        chosen = candidate;
        used.add(key);
        break;
      }
      if (attempt === 299) {
        chosen = candidate;
      }
    }
    if (chosen) result.push(chosen);
  }

  return result;
}

const PRACTICE_LEVEL: Record<KnowledgePoint, DifficultyLevel> = {
  add10: 2,
  sub10: 2,
  add20NoCarry: 3,
  sub20NoBorrow: 3,
  add20Carry: 4,
  sub20Borrow: 5,
  chain10: 7,
  chain20: 8,
  add30: 9,
  sub30: 9,
  add50: 10,
  sub50: 10,
  add100: 11,
  sub100: 11,
  chain40: 12,
  chain100: 13,
  mul6: 14,
  mul10: 15,
  mulAddSub100: 16,
  div100: 17,
  mulDiv: 18,
  mixSimple: 19,
  mix200: 20,
  // 沙滩新增知识点映射到最接近的既有难度，保证练习模式仍可用
  beachCompare: 2,
  beachSequence: 7,
  beachWord: 8,
  beachFill: 9,
  beachMulConcept: 14,
  beachAverage: 17,
  beachDivision: 17,
  beachLogic: 13,
  beachMultiStep: 20,
  beachChainMix: 20,
  // 丛林新增知识点映射到最接近的既有难度，保证练习模式仍可用
  jungleCompare: 2,
  jungleSequence: 7,
  jungleWord: 8,
  jungleFill: 9,
  jungleLogic: 13,
  jungleMultiStep: 20,
  jungleChainMix: 20,
  jungleMulConcept: 14,
  jungleAverage: 17,
  jungleDivision: 17,
  // 海底新增知识点映射到最接近的既有难度
  oceanCompare: 2,
  oceanSequence: 7,
  oceanWord: 8,
  oceanFill: 9,
  oceanLogic: 13,
  oceanMultiStep: 20,
  oceanChainMix: 20,
  oceanMulConcept: 14,
  oceanAverage: 17,
  oceanDivision: 17,
};

export function generatePracticeQuestions(point: KnowledgePoint, count: number): Question[] {
  const level = PRACTICE_LEVEL[point];
  const rng = defaultRandom;
  const result: Question[] = [];
  let guard = 0;

  while (result.length < count && guard < 4000) {
    guard += 1;
    const candidate = createQuestion(level, rng);
    if (candidate.knowledgePoint === point && !result.some((item) => item.expression === candidate.expression)) {
      result.push(candidate);
    }
  }
  while (result.length < count) {
    result.push(createQuestion(level, rng));
  }
  return result;
}
