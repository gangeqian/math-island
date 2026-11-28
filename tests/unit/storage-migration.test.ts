import { beforeAll, describe, expect, it, vi } from 'vitest';
import { createEmptyRecord, loadRecord, saveRecord } from '../../src/services/storage';

describe('存档版本兼容', () => {
  const store = new Map<string, string>();

  beforeAll(() => {
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => { store.set(key, value); },
      removeItem: (key: string) => { store.delete(key); },
    });
  });

  it('新建存档默认每关 10 题', () => {
    expect(createEmptyRecord().questionCount).toBe(10);
  });

  it('旧存档缺少题量字段时回退为 10 题，明确选过 5 题的仍保留', () => {
    store.clear();
    const legacy = createEmptyRecord();
    delete (legacy as Partial<typeof legacy>).questionCount;
    store.set('number-adventure-save', JSON.stringify(legacy));
    expect(loadRecord().questionCount).toBe(10);

    store.clear();
    const five = createEmptyRecord();
    five.questionCount = 5;
    store.set('number-adventure-save', JSON.stringify(five));
    expect(loadRecord().questionCount).toBe(5);
  });

  it('旧存档缺少胡萝卜字段时回退为 0', () => {
    store.clear();
    const legacy = createEmptyRecord();
    delete (legacy as Partial<typeof legacy>).totalCarrots;
    store.set('number-adventure-save', JSON.stringify(legacy));
    expect(loadRecord().totalCarrots).toBe(0);
  });

  it('旧存档缺少连对字段时回退为 0，新存档可恢复连对', () => {
    store.clear();
    const legacy = createEmptyRecord();
    delete (legacy as Partial<typeof legacy>).correctStreak;
    store.set('number-adventure-save', JSON.stringify(legacy));
    expect(loadRecord().correctStreak).toBe(0);

    store.clear();
    const record = createEmptyRecord();
    record.correctStreak = 7;
    saveRecord(record);
    expect(loadRecord().correctStreak).toBe(7);
  });

  it('胡萝卜累计保存后可恢复', () => {
    store.clear();
    const record = createEmptyRecord();
    record.totalCarrots = 12;
    saveRecord(record);
    expect(loadRecord().totalCarrots).toBe(12);
  });

  it('题量配置保存后可恢复', () => {
    store.clear();
    const record = createEmptyRecord();
    record.questionCount = 5;
    saveRecord(record);
    expect(loadRecord().questionCount).toBe(5);
  });

  it('旧存档缺少河边队列时用已认识动物回填，新存档可恢复队列与染色', () => {
    store.clear();
    const legacy = createEmptyRecord();
    legacy.unlockedAnimals = ['bear', 'fox'];
    delete (legacy as Partial<typeof legacy>).cheeringAnimals;
    store.set('number-adventure-save', JSON.stringify(legacy));
    expect(loadRecord().cheeringAnimals).toEqual(['bear', 'fox']);
    expect(loadRecord().rabbitTint).toBeNull();

    store.clear();
    const record = createEmptyRecord();
    record.cheeringAnimals = ['deer', 'owl', 'deer'];
    record.rabbitTint = 'grape';
    saveRecord(record);
    const loaded = loadRecord();
    expect(loaded.cheeringAnimals).toEqual(['deer', 'owl', 'deer']);
    expect(loaded.rabbitTint).toBe('grape');
  });

  it('旧存档缺少宝箱与饰品字段时回退为空', () => {
    store.clear();
    const legacy = createEmptyRecord();
    delete (legacy as Partial<typeof legacy>).openedChests;
    delete (legacy as Partial<typeof legacy>).outfit;
    store.set('number-adventure-save', JSON.stringify(legacy));
    const loaded = loadRecord();
    expect(loaded.openedChests).toBe(0);
    expect(loaded.outfit).toEqual({});
  });

  it('宝箱数与穿戴饰品保存后可恢复', () => {
    store.clear();
    const record = createEmptyRecord();
    record.openedChests = 3;
    record.outfit = {
      hat: { slot: 'hat', colorName: '蜜桃粉', label: '蜜桃粉帽子' },
      shoes: { slot: 'shoes', colorName: '晴空蓝', label: '晴空蓝鞋子' },
    };
    saveRecord(record);
    const loaded = loadRecord();
    expect(loaded.openedChests).toBe(3);
    expect(loaded.outfit.hat?.colorName).toBe('蜜桃粉');
    expect(loaded.outfit.shoes?.colorName).toBe('晴空蓝');
  });
});
