import type { KnowledgePoint, KnowledgeStat, QuestionAttempt } from '../core/types';
import { getKnowledgeLabel } from './difficulty';

export function accuracyPercent(correct: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((correct / total) * 100);
}

export function evaluateStars(firstTryCorrect: number, total: number): number {
  const accuracy = accuracyPercent(firstTryCorrect, total);
  if (accuracy >= 90) return 3;
  if (accuracy >= 70) return 2;
  return 1;
}

export const ALL_KNOWLEDGE_POINTS: KnowledgePoint[] = [
  'add10',
  'sub10',
  'add20NoCarry',
  'sub20NoBorrow',
  'add20Carry',
  'sub20Borrow',
  'chain10',
  'chain20',
  'add30', 'sub30',
  'add50', 'sub50',
  'add100', 'sub100',
  'chain40', 'chain100',
  'mul6', 'mul10',
  'mulAddSub100',
  'div100', 'mulDiv',
  'mixSimple', 'mix200',
  'beachCompare', 'beachSequence', 'beachWord', 'beachFill',
  'beachMulConcept', 'beachAverage', 'beachDivision', 'beachLogic',   'beachMultiStep',
  'beachChainMix',
  'jungleCompare', 'jungleSequence', 'jungleWord', 'jungleFill',
  'jungleLogic', 'jungleMultiStep', 'jungleChainMix', 'jungleMulConcept',
  'jungleAverage', 'jungleDivision',
];

export function summarizeKnowledge(attempts: QuestionAttempt[]): KnowledgeStat[] {
  return ALL_KNOWLEDGE_POINTS.map((point) => {
    const related = attempts.filter((attempt) => attempt.knowledgePoint === point);
    const firstTryCorrect = related.filter((attempt) => attempt.firstTryCorrect).length;
    return {
      point,
      label: getKnowledgeLabel(point),
      total: related.length,
      firstTryCorrect,
      accuracy: accuracyPercent(firstTryCorrect, related.length),
    };
  }).filter((stat) => stat.total > 0);
}
