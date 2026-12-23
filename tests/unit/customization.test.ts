import { describe, expect, it } from 'vitest';
import type { DifficultyLevel } from '../../src/core/types';
import { rabbitSvg, animalSvg, fruitSvg, rabbitEatingSvg } from '../../src/art/svg';
import { createEmptyRecord } from '../../src/services/storage';
import { SeededRandom } from '../../src/math/random';
import {
  ANIMALS,
  FRUITS,
  MAX_CHEERING_ANIMALS,
  MIN_FRUIT_PRICE,
  RABBIT_STYLES,
  buyAndEatFruit,
  collectedFruitKinds,
  fruitPrice,
  fruitsToNextTitle,
  gainAnimal,
  pickCheeringAnimals,
  pickNewAnimal,
  smartTitle,
  visibleCheeringAnimals,
  breakStreak,
  registerCorrectStreak,
  streakThresholdFor,
  streaksToAnimal,
  STREAK_THRESHOLDS,
  styleById,
  unlockAnimalOnLevel,
  BASIC_STYLE_IDS,
  isBasicStyle,
  isStyleUnlocked,
  buyStyle,
} from '../../src/services/customization';

const rng = () => new SeededRandom(20261127);

describe('兔子造型', () => {
  it('五款基本造型开局全解锁，九款小动物造型需购买', () => {
    expect(RABBIT_STYLES).toHaveLength(14);
    expect(BASIC_STYLE_IDS).toEqual(['snow', 'cream', 'tea', 'gray', 'milk']);
    expect(RABBIT_STYLES.filter((style) => style.basic)).toHaveLength(5);
    expect(RABBIT_STYLES.filter((style) => !style.basic)).toHaveLength(9);
    const names = BASIC_STYLE_IDS.map((id) => styleById(id).name);
    expect(names).toEqual(['白雪垂耳', '奶油圆耳', '茶色长耳', '灰色小绒', '奶茶斑点']);
  });

  it('购买造型价格阶梯递增，小恐龙为最高档位', () => {
    const paid = RABBIT_STYLES.filter((style) => !style.basic);
    const coins = paid.map((style) => style.priceCoins);
    const carrots = paid.map((style) => style.priceCarrots);
    expect(coins).toEqual([400, 750, 1250, 1750, 2500, 4000, 4000, 4000, 5000]);
    expect(carrots).toEqual([80, 130, 220, 300, 440, 750, 750, 750, 900]);
    for (let i = 1; i < 6; i += 1) {
      expect(coins[i]).toBeGreaterThan(coins[i - 1]);
      expect(carrots[i]).toBeGreaterThan(carrots[i - 1]);
    }
    expect(styleById('labubu').priceCoins).toBe(4000);
    expect(styleById('labubu').priceCarrots).toBe(750);
    expect(styleById('mengke').priceCoins).toBe(4000);
    expect(styleById('mengke').priceCarrots).toBe(750);
    expect(styleById('dino').priceCoins).toBe(5000);
    expect(styleById('dino').priceCarrots).toBe(900);
  });

  it('拉布布渲染长尖耳、大牙与标志性大头', () => {
    const labubu = rabbitSvg('idle', {}, 'labubu');
    const snow = rabbitSvg('idle', {}, 'snow');
    expect(labubu).toContain('class="labubu-ear"');
    expect(labubu).toContain('class="face-feature labubu-face"');
    expect(labubu).toContain('#B9C9A6');
    expect(labubu).toContain('r="44"');
    expect(labubu).not.toContain('M63 80 Q70 86'); // 跳过默认小鼻子
    expect(snow).not.toContain('class="labubu-ear"');
    expect(snow).not.toContain('r="44"');
  });

  it('爱心萌可渲染长发、刘海与额头爱心', () => {
    const mengke = rabbitSvg('idle', {}, 'mengke');
    const snow = rabbitSvg('idle', {}, 'snow');
    expect(mengke).toContain('class="mengke-hair mengke-hair-back"');
    expect(mengke).toContain('class="mengke-hair mengke-hair-front"');
    expect(mengke).toContain('class="face-feature mengke-face"');
    expect(mengke).toContain('#FF5C8A'); // 额头爱心
    expect(mengke).toContain('#FFC9DD'); // 粉色发色
    expect(snow).not.toContain('mengke-hair');
  });

  it('小恐龙渲染背鳍骨板、尖牙与绿色本体', () => {
    const dino = rabbitSvg('idle', {}, 'dino');
    const snow = rabbitSvg('idle', {}, 'snow');
    expect(dino).toContain('class="dino-back"');
    expect(dino).toContain('class="face-feature dino-face"');
    expect(dino).toContain('#7CC86B'); // 绿色本体
    expect(dino).not.toContain('M63 80 Q70 86'); // 跳过默认小鼻子
    expect(snow).not.toContain('dino-back');
    expect(snow).not.toContain('dino-face');
  });

  it('基本款恒可用，购买款买前锁定、买后解锁', () => {
    const record = createEmptyRecord();
    expect(isBasicStyle('snow')).toBe(true);
    expect(isBasicStyle('panda')).toBe(false);
    expect(isStyleUnlocked(record, 'snow')).toBe(true);
    expect(isStyleUnlocked(record, 'panda')).toBe(false);
    record.totalCoins = 1250;
    expect(buyStyle(record, 'panda', 'coins').ok).toBe(true);
    expect(record.totalCoins).toBe(0);
    expect(isStyleUnlocked(record, 'panda')).toBe(true);
  });

  it('金币不够或重复购买都不会再扣款', () => {
    const record = createEmptyRecord();
    record.totalCarrots = 79;
    expect(buyStyle(record, 'bear', 'carrots').ok).toBe(false);
    expect(record.totalCarrots).toBe(79);
    record.totalCarrots = 80;
    expect(buyStyle(record, 'bear', 'carrots').ok).toBe(true);
    expect(record.totalCarrots).toBe(0);
    expect(buyStyle(record, 'bear', 'carrots').ok).toBe(false);
    expect(record.totalCarrots).toBe(0);
  });

  it('基本款无需购买，付不起时返回失败', () => {
    const record = createEmptyRecord();
    expect(buyStyle(record, 'snow', 'coins').ok).toBe(false);
    expect(buyStyle(record, 'snow', 'carrots').ok).toBe(false);
  });

  it('默认 snow 造型与旧调用兼容', () => {
    // SVG 渐变 id 每次生成都唯一，避免同页多只兔子互相串色，比较时统一抹掉序号
    const normalize = (svg: string) => svg.replace(/rb(Body|Shadow)\d+/g, 'rb$1');
    const oldWay = rabbitSvg('happy', {});
    const explicit = rabbitSvg('happy', {}, 'snow');
    expect(normalize(oldWay)).toBe(normalize(explicit));
  });

  it('不同造型渲染不同毛色', () => {
    const snow = rabbitSvg('idle', {}, 'snow');
    const tea = rabbitSvg('idle', {}, 'tea');
    const gray = rabbitSvg('idle', {}, 'gray');
    expect(snow).toContain('#FFFFFF');
    expect(tea).toContain('#D8B894');
    expect(gray).toContain('#D8DDE2');
  });

  it('斑点造型额外渲染斑点层', () => {
    const milk = rabbitSvg('idle', {}, 'milk');
    const snow = rabbitSvg('idle', {}, 'snow');
    expect(milk).toContain('class="acc-spots"');
    expect(snow).not.toContain('class="acc-spots"');
  });

  it('造型与饰品可叠加', () => {
    const svg = rabbitSvg('happy', {
      hat: { slot: 'hat', colorName: '蜜桃粉', label: '蜜桃粉帽子' },
    }, 'tea');
    expect(svg).toContain('#D8B894');
    expect(svg).toContain('class="acc acc-hat"');
  });

  it('造型找不到时回落到第一种，不报错', () => {
    expect(styleById('unknown' as never).id).toBe('snow');
  });
});

describe('水果与聪明值', () => {
  it('六种水果齐全，图标都是可用 SVG', () => {
    expect(FRUITS).toHaveLength(6);
    for (const fruit of FRUITS) {
      const svg = fruitSvg(fruit.id);
      expect(svg.startsWith('<svg')).toBe(true);
      expect(svg).toContain('class="fruit-svg"');
    }
  });

  it('六种水果各有自己的价格，最低 250 金币起步', () => {
    expect(MIN_FRUIT_PRICE).toBe(250);
    const prices = FRUITS.map((fruit) => fruitPrice(fruit.id));
    expect(new Set(prices).size).toBe(FRUITS.length);
    expect(Math.min(...prices)).toBe(250);
    expect(fruitPrice('watermelon')).toBe(500);
  });

  it('金币不够时买不了水果，不扣钱不改图鉴', () => {
    const record = createEmptyRecord();
    record.totalCoins = fruitPrice('apple') - 1;
    const result = buyAndEatFruit(record, 'apple', rng());
    expect(result.ok).toBe(false);
    expect(record.totalCoins).toBe(fruitPrice('apple') - 1);
    expect(record.eatenFruitCount).toBe(0);
    expect(record.rabbitTint).toBeNull();
  });

  it('金币够时按对应价格扣款，点亮图鉴并把兔子染成水果色', () => {
    const record = createEmptyRecord();
    record.totalCoins = 300;
    const result = buyAndEatFruit(record, 'apple', rng());
    expect(result.ok).toBe(true);
    expect(result.price).toBe(250);
    expect(record.totalCoins).toBe(50);
    expect(record.fruitCollection.apple).toBe(1);
    expect(record.eatenFruitCount).toBe(1);
    expect(record.rabbitTint).toBe('apple');
    expect(collectedFruitKinds(record)).toBe(1);
  });

  it('染色后的兔子 SVG 用水果主色替换本体毛色', () => {
    const plain = rabbitSvg('idle', {}, 'snow');
    const tinted = rabbitSvg('idle', {}, 'snow', 'apple');
    expect(plain).toContain('#FFFFFF');
    expect(tinted).toContain('#F2635F');
    expect(tinted).toContain('#C93E3B');
    expect(tinted).not.toContain('#FFFFFF');
  });

  it('重复吃同一种水果累加次数但图鉴种类不重复', () => {
    const record = createEmptyRecord();
    record.totalCoins = 1100;
    buyAndEatFruit(record, 'apple', rng());
    buyAndEatFruit(record, 'apple', rng());
    expect(record.fruitCollection.apple).toBe(2);
    expect(collectedFruitKinds(record)).toBe(1);
  });

  it('聪明称号随水果数升级，满级后不再升', () => {
    expect(smartTitle(0)).toBe('小小好奇宝');
    expect(smartTitle(2)).toBe('爱思考');
    expect(smartTitle(4)).toBe('小机灵');
    expect(smartTitle(6)).toBe('聪明豆');
    expect(smartTitle(9)).toBe('智慧星');
    expect(smartTitle(12)).toBe('超级小博士');
    expect(smartTitle(999)).toBe('超级小博士');
  });

  it('距下一称号的水果数正确，满级为 0', () => {
    expect(fruitsToNextTitle(0)).toBe(2);
    expect(fruitsToNextTitle(1)).toBe(1);
    expect(fruitsToNextTitle(2)).toBe(2);
    expect(fruitsToNextTitle(12)).toBe(0);
  });

  it('每吃 2 个水果额外解锁 1 只动物', () => {
    const record = createEmptyRecord();
    record.totalCoins = 1200;
    const first = buyAndEatFruit(record, 'apple', rng());
    expect(first.animalUnlocked).toBeNull();
    const second = buyAndEatFruit(record, 'banana', rng());
    expect(second.animalUnlocked).not.toBeNull();
    expect(record.unlockedAnimals).toHaveLength(1);
  });

  it('吃水果动图是完整 SVG，兔子张嘴且不被水果覆盖', () => {
    const svg = rabbitEatingSvg('snow', 'apple');
    expect(svg.startsWith('<svg')).toBe(true);
    expect(svg).toContain('class="rabbit-eating-svg"');
    expect(svg).toContain('class="eat-mouth"');
    expect(svg).toContain('class="eat-rabbit"');
    // 兔子 SVG 内不再内嵌铺满画布的水果，由页面外层动画层绘制
    expect(svg).not.toContain('class="fruit-svg"');
  });
});

describe('动物朋友', () => {
  it('八种动物齐全，图标都是可用 SVG', () => {
    expect(ANIMALS).toHaveLength(8);
    for (const animal of ANIMALS) {
      const svg = animalSvg(animal.id);
      expect(svg.startsWith('<svg')).toBe(true);
      expect(svg).toContain('class="animal-svg"');
    }
  });

  it('底层解锁逐个认领未解锁动物，全解锁后返回 null', () => {
    const record = createEmptyRecord();
    const ids = ANIMALS.map((animal) => animal.id);
    for (let i = 0; i < ids.length; i += 1) {
      const got = unlockAnimalOnLevel(record, rng());
      expect(got).not.toBeNull();
      expect(record.unlockedAnimals).toHaveLength(i + 1);
    }
    expect(new Set(record.unlockedAnimals).size).toBe(ids.length);
    expect(unlockAnimalOnLevel(record, rng())).toBeNull();
  });

  it('门槛按认知档位递减：档 1 连对 15 题，档 8 连对 8 题', () => {
    // 认知档 1 需 15 连对、档 8 需 8 连对，中间线性递减
    const tierRepresentatives: Record<number, DifficultyLevel> = {
      1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 13, 8: 20,
    };
    expect(STREAK_THRESHOLDS[1]).toBe(15);
    expect(streakThresholdFor(1)).toBe(15);
    expect(STREAK_THRESHOLDS[20]).toBe(8);
    expect(streakThresholdFor(20)).toBe(8);
    for (let tier = 2; tier <= 8; tier += 1) {
      expect(streakThresholdFor(tierRepresentatives[tier]))
        .toBeLessThan(streakThresholdFor(tierRepresentatives[tier - 1]));
    }
    // 同认知档位的关卡门槛一致：10 以内乘法（档 3）与 20 以内不进位（档 3）相同
    expect(streakThresholdFor(15)).toBe(streakThresholdFor(3));
  });

  it('连续答对攒够门槛才认识新动物，并清零连对重新累计', () => {
    const record = createEmptyRecord();
    const target = streakThresholdFor(1);
    for (let i = 1; i < target; i += 1) {
      expect(registerCorrectStreak(record, 1, rng())).toBeNull();
      expect(record.correctStreak).toBe(i);
      expect(record.unlockedAnimals).toHaveLength(0);
    }
    const got = registerCorrectStreak(record, 1, rng());
    expect(got).not.toBeNull();
    expect(record.correctStreak).toBe(0);
    expect(record.unlockedAnimals).toEqual([got]);
    expect(record.cheeringAnimals).toEqual([got]);
    expect(streaksToAnimal(record)).toBe(target);
  });

  it('答错清零连对，认识动物的进度从头开始', () => {
    const record = createEmptyRecord();
    for (let i = 0; i < 6; i += 1) registerCorrectStreak(record, 1, rng());
    expect(record.correctStreak).toBe(6);
    breakStreak(record);
    expect(record.correctStreak).toBe(0);
    expect(streaksToAnimal(record)).toBe(15);
    expect(registerCorrectStreak(record, 1, rng())).toBeNull();
    expect(record.correctStreak).toBe(1);
  });

  it('难题门槛更低，8 连对就能认识新动物', () => {
    const record = createEmptyRecord();
    // 第 20 关是认知档 8，门槛 8 连对；第 8 关如今是认知档 6，门槛 10
    record.currentDifficulty = 20;
    for (let i = 1; i < 8; i += 1) expect(registerCorrectStreak(record, 20, rng())).toBeNull();
    expect(registerCorrectStreak(record, 20, rng())).not.toBeNull();
    expect(record.unlockedAnimals).toHaveLength(1);
  });

  it('图鉴全满后仍认识新朋友并清零连对，河边继续增加', () => {
    const record = createEmptyRecord();
    record.unlockedAnimals = ANIMALS.map((animal) => animal.id);
    for (let i = 1; i < 8; i += 1) expect(registerCorrectStreak(record, 20, rng())).toBeNull();
    const got = registerCorrectStreak(record, 20, rng());
    expect(got).not.toBeNull();
    expect(record.correctStreak).toBe(0);
    expect(record.unlockedAnimals).toHaveLength(ANIMALS.length);
    expect(record.cheeringAnimals).toEqual([got]);
  });

  it('河边动物最多 20 只，超出淘汰最早的一只', () => {
    const record = createEmptyRecord();
    const ids = ANIMALS.map((animal) => animal.id);
    for (let i = 0; i < MAX_CHEERING_ANIMALS + 5; i += 1) {
      gainAnimal(record, ids[i % ids.length]);
    }
    expect(record.cheeringAnimals).toHaveLength(MAX_CHEERING_ANIMALS);
    expect(record.cheeringAnimals[0]).toBe(ids[5]);
    expect(visibleCheeringAnimals(record)).toHaveLength(MAX_CHEERING_ANIMALS);
  });

  it('挑新动物不会重复已解锁的', () => {
    const unlocked = [ANIMALS[0].id, ANIMALS[1].id];
    const picked = pickNewAnimal(unlocked, rng());
    expect(picked).not.toBeNull();
    expect(unlocked).not.toContain(picked);
  });

  it('河边登场动物数量受已解锁数限制且不重复', () => {
    const unlocked = ANIMALS.slice(0, 5).map((animal) => animal.id);
    const picked = pickCheeringAnimals(unlocked, 3, rng());
    expect(picked).toHaveLength(3);
    expect(new Set(picked).size).toBe(3);
    for (const id of picked) expect(unlocked).toContain(id);
  });

  it('没有解锁动物时登场列表为空', () => {
    expect(pickCheeringAnimals([], 3, rng())).toEqual([]);
  });

  it('登场顺序随种子变化，做到每次不一样', () => {
    const unlocked = ANIMALS.map((animal) => animal.id);
    const a = pickCheeringAnimals(unlocked, 3, new SeededRandom(1)).join(',');
    const b = pickCheeringAnimals(unlocked, 3, new SeededRandom(999)).join(',');
    expect(a).not.toBe(b);
  });
});

describe('探险小女孩造型与三场景主角', () => {
  it('探险小女孩是第 14 款免费造型，开局即解锁', () => {
    const girl = styleById('girl');
    expect(girl.id).toBe('girl');
    expect(girl.basic).toBe(true);
    expect(isBasicStyle('girl')).toBe(true);
    const record = createEmptyRecord();
    expect(isStyleUnlocked(record, 'girl')).toBe(true);
  });

  it('rabbitSvg 在 girl 造型下渲染小女孩 SVG', () => {
    const svg = rabbitSvg('happy', {}, 'girl', null);
    expect(svg).toContain('<svg');
    expect(svg).toContain('girl-svg');
  });
});
