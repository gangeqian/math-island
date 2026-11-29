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

  it('累计值被余额低估的存量档，迁移后按余额与已开宝箱数补齐', () => {
    // 买过造型的孩子余额被扣低：余额 204，但旧档累计值只有 4、已开 0 箱
    store.clear();
    const legacy = createEmptyRecord();
    legacy.totalCarrots = 204;
    (legacy as Partial<typeof legacy>).lifetimeCarrots = 4;
    legacy.openedChests = 0;
    store.set('number-adventure-save', JSON.stringify(legacy));
    let loaded = loadRecord();
    expect(loaded.totalCarrots).toBe(204);
    expect(loaded.lifetimeCarrots).toBe(204);
    expect(loaded.openedChests).toBe(0);

    // 已开过 2 箱是累计曾达到 200 的铁证，即便余额和累计值都更低也要补到 200
    store.clear();
    const opened = createEmptyRecord();
    opened.totalCarrots = 60;
    (opened as Partial<typeof opened>).lifetimeCarrots = 60;
    opened.openedChests = 2;
    store.set('number-adventure-save', JSON.stringify(opened));
    loaded = loadRecord();
    expect(loaded.lifetimeCarrots).toBe(200);
    expect(loaded.openedChests).toBe(2);

    // 正常存档的累计值远高于余额与已开箱里程碑，迁移不改变它
    store.clear();
    const healthy = createEmptyRecord();
    healthy.totalCarrots = 200;
    (healthy as Partial<typeof healthy>).lifetimeCarrots = 500;
    healthy.openedChests = 4;
    store.set('number-adventure-save', JSON.stringify(healthy));
    expect(loadRecord().lifetimeCarrots).toBe(500);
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
