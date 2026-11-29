import { beforeAll, describe, expect, it, vi } from 'vitest';
import {
  createEmptyRecord,
  decodeSaveCode,
  encodeSaveCode,
  loadRecord,
  migrateRecord,
  saveRecord,
} from '../../src/services/storage';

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

describe('存档码搬迁', () => {
  it('导出的存档码为纯 ASCII，可完整还原金币胡萝卜与学习记录', () => {
    const record = createEmptyRecord();
    record.totalCoins = 1234;
    record.totalCarrots = 204;
    record.lifetimeCarrots = 305;
    record.totalQuestions = 88;
    record.rabbitStyle = 'labubu';
    record.outfit = {
      hat: { slot: 'hat', colorName: '蜜桃粉', label: '蜜桃粉帽子' },
    };
    const code = encodeSaveCode(record);
    expect(/^[\x20-\x7E]+$/.test(code)).toBe(true);
    const result = decodeSaveCode(code);
    expect(result.record).not.toBeNull();
    expect(result.record?.totalCoins).toBe(1234);
    expect(result.record?.totalCarrots).toBe(204);
    expect(result.record?.lifetimeCarrots).toBe(305);
    expect(result.record?.totalQuestions).toBe(88);
    expect(result.record?.rabbitStyle).toBe('labubu');
    expect(result.record?.outfit.hat?.colorName).toBe('蜜桃粉');
  });

  it('存档码含中文标签也能正确还原', () => {
    const record = createEmptyRecord();
    record.ownedAccessories = [
      { slot: 'crown', colorName: '阳光金', label: '阳光金王冠' },
    ];
    const result = decodeSaveCode(encodeSaveCode(record));
    expect(result.record?.ownedAccessories[0].label).toBe('阳光金王冠');
  });

  it('空码与格式错误的码返回明确错误', () => {
    expect(decodeSaveCode('').error).toBeTruthy();
    expect(decodeSaveCode('   ').error).toBeTruthy();
    expect(decodeSaveCode('随便一段文字').error).toContain('格式');
    expect(decodeSaveCode('XX1.abc.def').record).toBeNull();
  });

  it('校验和被破坏的码被拒绝', () => {
    const code = encodeSaveCode(createEmptyRecord());
    const parts = code.split('.');
    parts[1] = 'zzz';
    const result = decodeSaveCode(parts.join('.'));
    expect(result.record).toBeNull();
    expect(result.error).toContain('校验');
  });

  it('负载被篡改导致校验失败时被拒绝', () => {
    const code = encodeSaveCode(createEmptyRecord());
    const parts = code.split('.');
    const changed = parts[2].slice(0, -2) + (parts[2].endsWith('AA') ? 'BB' : 'AA');
    const result = decodeSaveCode([parts[0], parts[1], changed].join('.'));
    expect(result.record).toBeNull();
  });

  it('不支持的码格式版本被拒绝', () => {
    const code = encodeSaveCode(createEmptyRecord());
    const parts = code.split('.');
    parts[0] = 'SM9';
    const result = decodeSaveCode(parts.join('.'));
    expect(result.record).toBeNull();
    expect(result.error).toContain('版本');
  });

  it('解码复用迁移规则，缺失字段回落安全默认值', () => {
    const record = createEmptyRecord();
    record.totalCarrots = 50;
    const code = encodeSaveCode(record);
    const result = decodeSaveCode(code);
    // 解码结果字段完整，可直接用于存档
    expect(result.record?.version).toBe(12);
    expect(result.record?.questionCount).toBe(10);
    expect(result.record?.timerEnabled).toBe(false);
    expect(Array.isArray(result.record?.wrongBook)).toBe(true);
  });

  it('解码失败时返回空结果且不抛异常', () => {
    // 各种损坏输入都不应抛错，始终返回结构完整的结果
    for (const bad of ['', 'x', 'SM1..', 'SM1.a.!', 'SMZ.1.abc']) {
      expect(() => decodeSaveCode(bad)).not.toThrow();
      expect(decodeSaveCode(bad).record).toBeNull();
    }
  });

  it('旧版存档迁移后自动补齐 12 个新关卡知识点统计', () => {
    const legacy = createEmptyRecord();
    // 模拟旧存档：只有 8 个知识点，版本为 10
    legacy.version = 10;
    (legacy.knowledgeStats as Record<string, { total: number; firstTryCorrect: number }>) =
      Object.fromEntries(
        ['add10', 'sub10', 'add20NoCarry', 'sub20NoBorrow', 'add20Carry', 'sub20Borrow', 'chain10', 'chain20']
          .map((point) => [point, { total: 3, firstTryCorrect: 2 }]),
      );
    const migrated = migrateRecord(legacy as unknown as Record<string, unknown>);
    const newPoints = ['add30', 'sub30', 'add50', 'sub50', 'add100', 'sub100', 'chain40', 'chain100', 'mul6', 'mul10', 'mulAddSub100', 'div100', 'mulDiv', 'mixSimple', 'mix200'];
    for (const point of newPoints) {
      expect(migrated.knowledgeStats[point as keyof typeof migrated.knowledgeStats]).toEqual({ total: 0, firstTryCorrect: 0 });
    }
    // 旧知识点数据保留
    expect(migrated.knowledgeStats.add10).toEqual({ total: 3, firstTryCorrect: 2 });
    expect(migrated.version).toBe(12);
  });
});
