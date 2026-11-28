import type { QuestionHint } from '../core/types';

interface HintInput {
  operandA: number;
  operandB: number;
  operator: '+' | '-';
  operandC?: number;
  operator2?: '+' | '-';
  intermediate?: number;
  answer: number;
  knowledgePoint: string;
}

export function generateHint(input: HintInput): QuestionHint {
  const {
    operandA: a,
    operandB: b,
    operator,
    operandC: c,
    operator2,
    intermediate,
    answer,
    knowledgePoint,
  } = input;

  if (knowledgePoint === 'chain10' || knowledgePoint === 'chain20') {
    const mid = intermediate ?? (operator === '+' ? a + b : a - b);
    const third = c ?? 1;
    const secondOperator = operator2 ?? '+';
    return {
      title: '一步一步算小帮手',
      steps: [
        `先算前两个数：${a} ${operator} ${b} = ${mid}`,
        `再算 ${mid} ${secondOperator} ${third} = ${answer}`,
      ],
      visual: {
        type: 'chain',
        chain: {
          steps: [
            { expression: `${a} ${operator} ${b}`, result: mid },
            { expression: `${mid} ${secondOperator} ${third}`, result: answer },
          ],
        },
      },
    };
  }

  if (knowledgePoint === 'add20Carry') {
    // 凑到的整十数随 a 的十位变化：8 凑成 10，11 凑成 20
    const targetTen = a - (a % 10) + 10;
    const take = targetTen - a;
    const rest = b - take;
    const lastStep = rest === 0
      ? `正好凑成 ${answer}，答案就是 ${answer}`
      : `${targetTen} 再加剩下的 ${rest}，就是 ${answer}`;
    return {
      title: '凑十法小帮手',
      steps: [
        `先把 ${a} 凑成 ${targetTen}，需要从 ${b} 里拿出 ${take} 个`,
        `${a} 加 ${take} 正好是 ${targetTen}`,
        lastStep,
      ],
      visual: {
        type: 'tenFrame',
        frames: { first: a, second: b, label: '先看十位框，再从第二个框里挪一些过来' },
      },
    };
  }

  if (knowledgePoint === 'sub20Borrow') {
    // 按 a = 10 + (a - 10) 拆分，20 会拆成 10 和 10，避免拆出 0
    const ones = a - 10;
    const remainFromTen = 10 - b;
    return {
      title: '退位减法小帮手',
      steps: [
        `把 ${a} 分成 10 和 ${ones}`,
        `先从 10 里拿走 ${b}，还剩 ${remainFromTen}`,
        `${remainFromTen} 再加 ${ones}，就是 ${answer}`,
      ],
      visual: {
        type: 'tenFrame',
        frames: { first: 10, second: ones, takeAway: b, label: '从满的十格框里拿走要减的数' },
      },
    };
  }

  if (operator === '+') {
    return {
      title: '数一数小帮手',
      steps: [
        `左边有 ${a} 个，右边有 ${b} 个`,
        `把它们合在一起数一数`,
        `一共是 ${answer} 个`,
      ],
      visual: {
        type: 'objects',
        groups: [
          { count: a, label: `第一部分 ${a} 个`, tone: 'apple' },
          { count: b, label: `第二部分 ${b} 个`, tone: 'ball' },
        ],
      },
    };
  }

  if (knowledgePoint === 'sub20NoBorrow') {
    const ones = a % 10;
    return {
      title: '拆一拆小帮手',
      steps: [
        `${a} 的个位是 ${ones}，${ones} 够减 ${b}`,
        `十位保持不变，个位用 ${ones} 减 ${b}`,
        `结果是 ${answer}`,
      ],
      visual: {
        type: 'decompose',
        parts: [
          { value: a, label: '原来的数' },
          { value: b, label: '拿走的数' },
          { value: answer, label: '剩下的数' },
        ],
      },
    };
  }

  return {
    title: '拿走小帮手',
    steps: [
      `原来有 ${a} 个`,
      `拿走 ${b} 个`,
      `还剩 ${answer} 个`,
    ],
    visual: {
      type: 'objects',
      groups: [
        { count: a, label: `原来有 ${a} 个`, tone: 'carrot' },
        { count: b, label: `拿走 ${b} 个`, tone: 'apple' },
      ],
    },
  };
}
