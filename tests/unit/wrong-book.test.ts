import { describe, expect, it } from 'vitest';
import { dedupeWrongBook } from '../../src/ui/learning-report';
import { createEmptyRecord } from '../../src/services/storage';

const item = (expression: string, answer: number, wrongAnswer: number | undefined, timestamp: number) =>
  ({ expression, answer, wrongAnswer, knowledgePoint: 'add10' as const, timestamp });

describe('错题本去重与答错值', () => {
  it('同一道题只保留最新一条', () => {
    const book = [
      item('7 + 1', 8, 6, 300),
      item('2 - 1', 1, 3, 290),
      item('7 + 1', 8, 9, 280),
      item('5 + 2', 7, 6, 270),
    ];
    const result = dedupeWrongBook(book);
    expect(result).toHaveLength(3);
    // 保留的是先出现（最新）的那条，而不是被旧条目覆盖
    expect(result[0].wrongAnswer).toBe(6);
    expect(result.map((r) => r.expression)).toEqual(['7 + 1', '2 - 1', '5 + 2']);
  });

  it('最多返回指定条数，默认 10 条', () => {
    const book = Array.from({ length: 25 }, (_, i) => item(`${i} + 1`, i + 1, i, 1000 - i));
    expect(dedupeWrongBook(book)).toHaveLength(10);
    expect(dedupeWrongBook(book, 5)).toHaveLength(5);
  });

  it('空错题本返回空数组', () => {
    expect(dedupeWrongBook([])).toEqual([]);
  });

  it('旧存档没有答错值时字段为 undefined，展示层可优雅降级', () => {
    const record = createEmptyRecord();
    record.wrongBook = [{ expression: '2 - 1', answer: 1, knowledgePoint: 'sub10', timestamp: 1 }];
    expect(record.wrongBook[0].wrongAnswer).toBeUndefined();
    expect(dedupeWrongBook(record.wrongBook)[0].wrongAnswer).toBeUndefined();
  });
});
