import { describe, expect, it } from 'vitest';
import { SeededRandom } from '../../src/math/random';
import { buyAndEatFruit, restoreNaturalTint } from '../../src/services/customization';
import { createEmptyRecord } from '../../src/services/storage';

const rng = () => new SeededRandom(20261127);

describe('返回本真', () => {
  it('清除水果染色，兔子恢复原本造型的毛色标记', () => {
    const record = createEmptyRecord();
    record.totalCoins = 1200;
    expect(buyAndEatFruit(record, 'apple', rng()).ok).toBe(true);
    expect(record.rabbitTint).toBe('apple');
    restoreNaturalTint(record);
    expect(record.rabbitTint).toBeNull();
  });

  it('只清染色，金币、图鉴、聪明值、动物、装扮等进度都不受影响', () => {
    const record = createEmptyRecord();
    record.totalCoins = 1200;
    record.totalCarrots = 30;
    record.rabbitStyle = 'tea';
    buyAndEatFruit(record, 'apple', rng());
    buyAndEatFruit(record, 'banana', rng());
    // 记录恢复前的进度快照
    const before = {
      totalCoins: record.totalCoins,
      totalCarrots: record.totalCarrots,
      rabbitStyle: record.rabbitStyle,
      unlockedAnimals: [...record.unlockedAnimals],
      cheeringAnimals: [...record.cheeringAnimals],
      fruitCollection: { ...record.fruitCollection },
      eatenFruitCount: record.eatenFruitCount,
      unlockedStyles: [...record.unlockedStyles],
      outfit: JSON.parse(JSON.stringify(record.outfit)),
      correctStreak: record.correctStreak,
    };

    restoreNaturalTint(record);

    expect(record.rabbitTint).toBeNull();
    expect(record.totalCoins).toBe(before.totalCoins);
    expect(record.totalCarrots).toBe(before.totalCarrots);
    expect(record.rabbitStyle).toBe(before.rabbitStyle);
    expect(record.unlockedAnimals).toEqual(before.unlockedAnimals);
    expect(record.cheeringAnimals).toEqual(before.cheeringAnimals);
    expect(record.fruitCollection).toEqual(before.fruitCollection);
    expect(record.eatenFruitCount).toBe(before.eatenFruitCount);
    expect(record.unlockedStyles).toEqual(before.unlockedStyles);
    expect(record.outfit).toEqual(before.outfit);
    expect(record.correctStreak).toBe(before.correctStreak);
  });

  it('本来就没染色时调用也是安全的，保持 null', () => {
    const record = createEmptyRecord();
    expect(record.rabbitTint).toBeNull();
    restoreNaturalTint(record);
    expect(record.rabbitTint).toBeNull();
  });

  it('恢复后再次吃水果仍可重新染色', () => {
    const record = createEmptyRecord();
    record.totalCoins = 1200;
    buyAndEatFruit(record, 'apple', rng());
    restoreNaturalTint(record);
    expect(record.rabbitTint).toBeNull();
    expect(buyAndEatFruit(record, 'banana', rng()).ok).toBe(true);
    expect(record.rabbitTint).toBe('banana');
  });
});
