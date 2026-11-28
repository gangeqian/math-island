import type { DifficultyLevel, KnowledgePoint, Question, RandomSource } from '../core/types';
import { generateOptions, maxValueForDifficulty } from './answer-generator';
import { planOperands } from './difficulty';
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
  if (question.operator === '+') {
    const pair = [question.operandA, question.operandB].sort((a, b) => a - b);
    return `+${pair[0]}-${pair[1]}`;
  }
  return `-${question.operandA}-${question.operandB}`;
}

export function createQuestion(
  level: DifficultyLevel,
  rng: RandomSource = defaultRandom,
): Question {
  const plan = planOperands(level, rng);
  const intermediate = plan.operator === '+' ? plan.a + plan.b : plan.a - plan.b;
  const isChain = plan.operandC !== undefined && plan.operator2 !== undefined;
  const answer = isChain
    ? (plan.operator2 === '+' ? intermediate + plan.operandC! : intermediate - plan.operandC!)
    : intermediate;
  const options = generateOptions(answer, rng, maxValueForDifficulty(level));
  const hint = generateHint({
    operandA: plan.a,
    operandB: plan.b,
    operator: plan.operator,
    operandC: plan.operandC,
    operator2: plan.operator2,
    intermediate,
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
    for (let attempt = 0; attempt < 300; attempt += 1) {
      const candidate = createQuestion(level, rng);
      const key = questionKey(candidate);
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
