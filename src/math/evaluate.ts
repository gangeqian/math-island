import type { Operator } from '../core/types';

/** 对两个数执行四则运算。调用方需保证除法能整除。 */
export function applyOperator(a: number, operator: Operator, b: number): number {
  switch (operator) {
    case '+': return a + b;
    case '-': return a - b;
    case '×': return a * b;
    case '÷': return a / b;
  }
}

export function isHighPriority(operator: Operator): boolean {
  return operator === '×' || operator === '÷';
}

export interface TwoStepEvaluation {
  /** 按运算优先级应先算的那一步表达式，如 "4 × 5" */
  firstExpression: string;
  firstResult: number;
  /** 第二步表达式，如 "3 + 20" */
  secondExpression: string;
  answer: number;
}

/**
 * 按「先乘除后加减、同级从左到右」计算三数两运算符的结果与步骤。
 * 表达式对外始终按输入顺序 a op1 b op2 c 展示，求值顺序由本函数决定。
 */
export function evaluateTwoSteps(
  a: number,
  op1: Operator,
  b: number,
  op2: Operator,
  c: number,
): TwoStepEvaluation {
  // 只有第一个是低优先级、第二个是高优先级时，才需要先算后两个数
  if (!isHighPriority(op1) && isHighPriority(op2)) {
    const firstResult = applyOperator(b, op2, c);
    const answer = applyOperator(a, op1, firstResult);
    return {
      firstExpression: `${b} ${op2} ${c}`,
      firstResult,
      secondExpression: `${a} ${op1} ${firstResult}`,
      answer,
    };
  }
  // 其余情况都从左到右：先算前两个数
  const firstResult = applyOperator(a, op1, b);
  const answer = applyOperator(firstResult, op2, c);
  return {
    firstExpression: `${a} ${op1} ${b}`,
    firstResult,
    secondExpression: `${firstResult} ${op2} ${c}`,
    answer,
  };
}
