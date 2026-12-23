/**
 * 定制与激励系统：兔子造型、水果铺与聪明值、动物朋友。
 * 造型开局五款全解锁，其余八款小动物造型需金币或胡萝卜购买；水果按各自价格购买，最低 500 金币，吃掉点亮图鉴并把兔子染成水果色；
 * 每吃 2 个水果额外认识 1 只动物；连续答对达到难度门槛才认识 1 只动物。
 * 每次获得的动物都进入河边队列，最多 20 只，超出淘汰最早的一只。
 */

import type {
  AnimalId,
  DifficultyLevel,
  FruitId,
  LearningRecord,
  PurchaseCurrency,
  RabbitStyle,
  RandomSource,
} from '../core/types';
import { defaultRandom } from '../math/random';
import { effortTierFor, type EffortTier } from '../math/difficulty';

/** 造型类别：前五款是兔子本体，后九款是购买解锁的伙伴造型，末两款为特殊造型 */
export type StyleKind = 'rabbit' | 'bear' | 'fox' | 'panda' | 'tiger' | 'penguin' | 'unicorn' | 'labubu' | 'mengke' | 'dino' | 'explorer' | 'girl';

/** 兔子造型：毛色、耳内色、斑点、耳型，以及是否免费与购买价格 */
export interface RabbitStyleDef {
  id: RabbitStyle;
  name: string;
  description: string;
  fur: string;
  furShade: string;
  earInner: string;
  earType: 'flop' | 'round' | 'long' | 'pointy' | 'none';
  spots: boolean;
  kind: StyleKind;
  /** 基本款免费开局解锁；非基本款需用金币或胡萝卜购买 */
  basic: boolean;
  priceCoins: number;
  priceCarrots: number;
}

export const RABBIT_STYLES: RabbitStyleDef[] = [
  { id: 'snow', name: '白雪垂耳', description: '雪白蓬松，耳朵软软垂下来', fur: '#FFFFFF', furShade: '#F1E9DE', earInner: '#FFAEC2', earType: 'flop', spots: false, kind: 'rabbit', basic: true, priceCoins: 0, priceCarrots: 0 },
  { id: 'cream', name: '奶油圆耳', description: '奶油色短毛，圆圆耳朵真可爱', fur: '#FFF3D9', furShade: '#F2DFB8', earInner: '#FFC1C9', earType: 'round', spots: false, kind: 'rabbit', basic: true, priceCoins: 0, priceCarrots: 0 },
  { id: 'tea', name: '茶色长耳', description: '茶色长耳，站得高高真精神', fur: '#D8B894', furShade: '#C09C76', earInner: '#F0B4A8', earType: 'long', spots: false, kind: 'rabbit', basic: true, priceCoins: 0, priceCarrots: 0 },
  { id: 'gray', name: '灰色小绒', description: '灰灰绒毛，摸上去软乎乎', fur: '#D8DDE2', furShade: '#B9C1C9', earInner: '#EFB6C0', earType: 'round', spots: false, kind: 'rabbit', basic: true, priceCoins: 0, priceCarrots: 0 },
  { id: 'milk', name: '奶茶斑点', description: '奶茶色身上有可爱小斑点', fur: '#EBD6BA', furShade: '#D3B692', earInner: '#F3BDB4', earType: 'flop', spots: true, kind: 'rabbit', basic: true, priceCoins: 0, priceCarrots: 0 },
  { id: 'bear', name: '棕棕小熊', description: '毛茸茸的棕熊，抱抱真暖和', fur: '#C08A5A', furShade: '#9A6738', earInner: '#EBC6A0', earType: 'round', spots: false, kind: 'bear', basic: false, priceCoins: 400, priceCarrots: 80 },
  { id: 'fox', name: '火红小狐狸', description: '尖尖耳朵，尾巴蓬松又机灵', fur: '#F08A4B', furShade: '#C9632A', earInner: '#FFE0CE', earType: 'pointy', spots: false, kind: 'fox', basic: false, priceCoins: 750, priceCarrots: 130 },
  { id: 'panda', name: '黑白小熊猫', description: '黑眼圈一转，憨态可掬', fur: '#FFFFFF', furShade: '#E4E4E4', earInner: '#3D3230', earType: 'round', spots: false, kind: 'panda', basic: false, priceCoins: 1250, priceCarrots: 220 },
  { id: 'tiger', name: '威风小老虎', description: '身上带条纹，额头有个王字', fur: '#F5A623', furShade: '#D48806', earInner: '#FFE0B2', earType: 'round', spots: false, kind: 'tiger', basic: false, priceCoins: 1750, priceCarrots: 300 },
  { id: 'penguin', name: '呆萌小企鹅', description: '黑白小燕尾，走起路来摇摇摆', fur: '#4A5560', furShade: '#2D3742', earInner: '#FFFFFF', earType: 'none', spots: false, kind: 'penguin', basic: false, priceCoins: 2500, priceCarrots: 440 },
  { id: 'unicorn', name: '梦幻独角兽', description: '额头一只角，身上闪闪发光', fur: '#FDE6F5', furShade: '#EFC4E2', earInner: '#FFB6D9', earType: 'long', spots: false, kind: 'unicorn', basic: false, priceCoins: 4000, priceCarrots: 750 },
  { id: 'labubu', name: '尖牙拉布布', description: '毛茸茸的小怪兽，露出尖尖小牙', fur: '#B9C9A6', furShade: '#93A67C', earInner: '#E6B39C', earType: 'pointy', spots: false, kind: 'labubu', basic: false, priceCoins: 4000, priceCarrots: 750 },
  { id: 'mengke', name: '爱心萌可', description: '粉嘟嘟的小精灵，长发飘飘额头闪着爱心', fur: '#FFC9DD', furShade: '#F0A6C2', earInner: '#FFE3EE', earType: 'none', spots: false, kind: 'mengke', basic: false, priceCoins: 4000, priceCarrots: 750 },
  { id: 'dino', name: '呆萌小恐龙', description: '背上长着尖尖的骨板，露出软软的小尖牙', fur: '#7CC86B', furShade: '#4E9B45', earInner: '#C8E8A8', earType: 'none', spots: false, kind: 'dino', basic: false, priceCoins: 5000, priceCarrots: 900 },
];

/** 传奇探险家只由沙滩区域奖励解锁，不进入可购买列表，保持原有 13 款造型契约不变 */
export const SPECIAL_STYLES: RabbitStyleDef[] = [
  { id: 'explorer', name: '传奇探险家', description: '戴探险帽、挂罗盘的金色小兔子，沙滩终极荣誉', fur: '#FFE0A3', furShade: '#E7B95F', earInner: '#FFB9C6', earType: 'long', spots: false, kind: 'explorer', basic: false, priceCoins: 0, priceCarrots: 0 },
  { id: 'girl', name: '探险小女孩', description: '背着小背包、戴着探险帽的小女孩，三个场景一起探险', fur: '#F6C9A0', furShade: '#E0A878', earInner: '#FFD9B8', earType: 'none', spots: false, kind: 'girl', basic: true, priceCoins: 0, priceCarrots: 0 },
];

export const ALL_STYLES: RabbitStyleDef[] = [...RABBIT_STYLES, ...SPECIAL_STYLES];

export function styleById(id: RabbitStyle): RabbitStyleDef {
  return ALL_STYLES.find((style) => style.id === id) ?? RABBIT_STYLES[0];
}

/** 五款基本造型，开局全部免费解锁 */
export const BASIC_STYLE_IDS: RabbitStyle[] = RABBIT_STYLES.filter((style) => style.basic).map((style) => style.id);

export function isBasicStyle(id: RabbitStyle): boolean {
  return styleById(id).basic;
}

/** 造型是否已可用：基本款恒可用，购买款看存档解锁列表 */
export function isStyleUnlocked(record: LearningRecord, id: RabbitStyle): boolean {
  return isBasicStyle(id) || record.unlockedStyles.includes(id);
}

export interface BuyStyleResult {
  ok: boolean;
  price: number;
  currency: PurchaseCurrency;
}

/** 用金币或胡萝卜购买一款造型，成功后扣款并写入解锁列表 */
export function buyStyle(
  record: LearningRecord,
  id: RabbitStyle,
  currency: PurchaseCurrency,
): BuyStyleResult {
  const def = styleById(id);
  const price = currency === 'carrots' ? def.priceCarrots : def.priceCoins;
  // 传奇探险家是区域奖励专属造型，不能购买
  if (id === 'explorer' || def.basic || record.unlockedStyles.includes(id) || price <= 0) {
    return { ok: false, price, currency };
  }
  const balance = currency === 'carrots' ? record.totalCarrots : record.totalCoins;
  if (!Number.isFinite(balance) || balance < price) {
    return { ok: false, price, currency };
  }
  if (currency === 'carrots') record.totalCarrots -= price;
  else record.totalCoins -= price;
  record.unlockedStyles.push(id);
  return { ok: true, price, currency };
}

/** 六种水果：名字、颜色、图标用色与金币价格 */
export interface FruitDef {
  id: FruitId;
  name: string;
  color: string;
  light: string;
  dark: string;
  price: number;
}

export const FRUITS: FruitDef[] = [
  { id: 'apple', name: '红苹果', color: '#F2635F', light: '#FFB3AD', dark: '#C93E3B', price: 250 },
  { id: 'banana', name: '黄香蕉', color: '#FFD447', light: '#FFF0A0', dark: '#D3A417', price: 300 },
  { id: 'strawberry', name: '草莓', color: '#FF6B81', light: '#FFB3BF', dark: '#C93E55', price: 350 },
  { id: 'orange', name: '甜橙', color: '#FF9F45', light: '#FFD9A0', dark: '#CE7018', price: 400 },
  { id: 'grape', name: '紫葡萄', color: '#B388FF', light: '#DFC9FF', dark: '#7B54B8', price: 450 },
  { id: 'watermelon', name: '西瓜', color: '#5AC86E', light: '#B6EBBF', dark: '#2F9446', price: 500 },
];

export function fruitById(id: FruitId): FruitDef {
  return FRUITS.find((fruit) => fruit.id === id) ?? FRUITS[0];
}

/** 单个水果的价格，最低 250 金币起步 */
export function fruitPrice(id: FruitId): number {
  return fruitById(id).price;
}

export const MIN_FRUIT_PRICE = Math.min(...FRUITS.map((fruit) => fruit.price));

/** 河边动物显示上限，超过就淘汰最早的一只 */
export const MAX_CHEERING_ANIMALS = 20;

/** 八种动物朋友：名字与配色 */
export interface AnimalDef {
  id: AnimalId;
  name: string;
  emoji: string;
  body: string;
  belly: string;
  dark: string;
}

export const ANIMALS: AnimalDef[] = [
  { id: 'bear', name: '小熊', emoji: '🐻', body: '#B98A5E', belly: '#E7CDA8', dark: '#8A5F36' },
  { id: 'fox', name: '小狐狸', emoji: '🦊', body: '#F08A4B', belly: '#FFF0D9', dark: '#B85C24' },
  { id: 'deer', name: '小鹿', emoji: '🦌', body: '#C98A56', belly: '#F5DCC0', dark: '#8A5A30' },
  { id: 'squirrel', name: '小松鼠', emoji: '🐿️', body: '#D98C50', belly: '#F7D9B5', dark: '#9B5D2C' },
  { id: 'rabbit', name: '小兔友', emoji: '🐰', body: '#F2E9DC', belly: '#FFFFFF', dark: '#BCAE9C' },
  { id: 'frog', name: '小青蛙', emoji: '🐸', body: '#7CC65A', belly: '#E6F6CE', dark: '#4E9E3C' },
  { id: 'duck', name: '小鸭子', emoji: '🦆', body: '#FFD166', belly: '#FFF0B8', dark: '#D3A417' },
  { id: 'owl', name: '小猫头鹰', emoji: '🦉', body: '#A98467', belly: '#EAD9C6', dark: '#6F5340' },
];

export function animalById(id: AnimalId): AnimalDef {
  return ANIMALS.find((animal) => animal.id === id) ?? ANIMALS[0];
}

function pickIndex(length: number, rng: RandomSource): number {
  const value = rng.next();
  const safe = Number.isFinite(value) ? Math.min(Math.max(value, 0), 0.999999) : 0;
  return Math.floor(safe * length);
}

/** 从全池里挑一只尚未解锁的动物；全解锁时返回 null */
export function pickNewAnimal(unlocked: AnimalId[], rng: RandomSource = defaultRandom): AnimalId | null {
  const owned = new Set(unlocked);
  const candidates = ANIMALS.filter((animal) => !owned.has(animal.id));
  if (candidates.length === 0) return null;
  return candidates[pickIndex(candidates.length, rng)].id;
}

/** 通用去重追加，返回新数组与是否新增 */
export function appendUnique<T>(list: T[], value: T): { list: T[]; added: boolean } {
  if (list.includes(value)) return { list, added: false };
  return { list: [...list, value], added: true };
}

/** 聪明值分段称号 */
export const SMART_TITLES = [
  { min: 0, title: '小小好奇宝' },
  { min: 2, title: '爱思考' },
  { min: 4, title: '小机灵' },
  { min: 6, title: '聪明豆' },
  { min: 9, title: '智慧星' },
  { min: 12, title: '超级小博士' },
];

export function smartTitle(eatenFruitCount: number): string {
  const count = Number.isFinite(eatenFruitCount) ? Math.max(0, eatenFruitCount) : 0;
  let title = SMART_TITLES[0].title;
  for (const tier of SMART_TITLES) {
    if (count >= tier.min) title = tier.title;
  }
  return title;
}

/** 距离下一称号还差几个水果，已满级返回 0 */
export function fruitsToNextTitle(eatenFruitCount: number): number {
  const count = Number.isFinite(eatenFruitCount) ? Math.max(0, eatenFruitCount) : 0;
  const next = SMART_TITLES.find((tier) => tier.min > count);
  return next ? next.min - count : 0;
}

/** 底层解锁：从全池里认领 1 只未解锁动物，不附带条件判断 */
export function unlockAnimalOnLevel(record: LearningRecord, rng: RandomSource = defaultRandom): AnimalId | null {
  const id = pickNewAnimal(record.unlockedAnimals, rng);
  if (!id) return null;
  record.unlockedAnimals.push(id);
  return id;
}

/**
 * 把一只动物放进河边队列：最多 20 只，超出淘汰最早的一只。
 * 图鉴仍按种类去重，河边允许同一种动物再次出现，代表又认识了一位新朋友。
 */
export function gainAnimal(record: LearningRecord, id: AnimalId): AnimalId {
  record.cheeringAnimals.push(id);
  if (record.cheeringAnimals.length > MAX_CHEERING_ANIMALS) {
    record.cheeringAnimals = record.cheeringAnimals.slice(-MAX_CHEERING_ANIMALS);
  }
  if (!record.unlockedAnimals.includes(id)) record.unlockedAnimals.push(id);
  return id;
}

/** 图鉴全满后仍可认识新朋友：从全池随机挑一只再次登场 */
function pickAnyAnimal(rng: RandomSource): AnimalId {
  return ANIMALS[pickIndex(ANIMALS.length, rng)].id;
}

/** 河边当前展示的动物，直接取队列，不足 20 只时有几只显示几只 */
export function visibleCheeringAnimals(record: LearningRecord): AnimalId[] {
  return record.cheeringAnimals.slice(0, MAX_CHEERING_ANIMALS);
}

/**
 * 认识新动物的门槛：连续答对题数，认知难度越低的题要求越高。
 * 机械记忆的口诀题要连对更多才认识新朋友，多步难题连对少数即可。
 * 按认知档位标定，档 1 需 15 连对、档 8 需 8 连对。
 */
const STREAK_BY_TIER: Record<EffortTier, number> = {
  1: 15,
  2: 14,
  3: 13,
  4: 12,
  5: 11,
  6: 10,
  7: 9,
  8: 8,
};

export const STREAK_THRESHOLDS: Record<DifficultyLevel, number> = Object.fromEntries(
  ([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20] as DifficultyLevel[])
    .map((level) => [level, STREAK_BY_TIER[effortTierFor(level)]]),
) as Record<DifficultyLevel, number>;

export function streakThresholdFor(level: DifficultyLevel): number {
  return STREAK_THRESHOLDS[level] ?? 10;
}

/** 距离认识新朋友还差几道连对 */
export function streaksToAnimal(record: LearningRecord): number {
  const target = streakThresholdFor(record.currentDifficulty);
  return Math.max(0, target - Math.max(0, record.correctStreak));
}

/**
 * 答对一题后累计连对；达到门槛立刻认识一只新动物并清零连对。
 * 图鉴全满后仍会从全池挑一只朋友来到河边，让连对一直有价值。
 */
export function registerCorrectStreak(
  record: LearningRecord,
  level: DifficultyLevel,
  rng: RandomSource = defaultRandom,
): AnimalId | null {
  record.correctStreak = Math.max(0, Math.floor(record.correctStreak)) + 1;
  if (record.correctStreak < streakThresholdFor(level)) return null;
  record.correctStreak = 0;
  const id = pickNewAnimal(record.unlockedAnimals, rng) ?? pickAnyAnimal(rng);
  return gainAnimal(record, id);
}

/** 答错一题，连对清零 */
export function breakStreak(record: LearningRecord): void {
  record.correctStreak = 0;
}

/**
 * 吃掉一个水果：按该水果的价格扣金币、点亮图鉴、累计聪明值，并把兔子染成水果色。
 * 每吃 2 个水果额外认识 1 只动物，返回本次新认识的动物。
 */
export interface EatFruitResult {
  ok: boolean;
  animalUnlocked: AnimalId | null;
  title: string;
  titleChanged: boolean;
  price: number;
}

export function buyAndEatFruit(
  record: LearningRecord,
  fruit: FruitId,
  rng: RandomSource = defaultRandom,
): EatFruitResult {
  const titleBefore = smartTitle(record.eatenFruitCount);
  const price = fruitPrice(fruit);
  if (!Number.isFinite(record.totalCoins) || record.totalCoins < price) {
    return { ok: false, animalUnlocked: null, title: titleBefore, titleChanged: false, price };
  }
  record.totalCoins -= price;
  record.fruitCollection[fruit] = (record.fruitCollection[fruit] ?? 0) + 1;
  record.eatenFruitCount += 1;
  record.rabbitTint = fruit;

  let animalUnlocked: AnimalId | null = null;
  if (record.eatenFruitCount % 2 === 0) {
    const id = pickNewAnimal(record.unlockedAnimals, rng) ?? pickAnyAnimal(rng);
    animalUnlocked = gainAnimal(record, id);
  }
  const title = smartTitle(record.eatenFruitCount);
  return { ok: true, animalUnlocked, title, titleChanged: title !== titleBefore, price };
}

/**
 * 返回本真：清除最近吃掉的水果染色，让兔子恢复原本造型的毛色。
 * 只动 rabbitTint，金币、图鉴、聪明值与装扮等其它进度都原样保留。
 */
export function restoreNaturalTint(record: LearningRecord): void {
  record.rabbitTint = null;
}

/** 从已解锁的动物里随机挑若干只登场，保证数量与顺序每次可能不同 */
export function pickCheeringAnimals(
  unlocked: AnimalId[],
  count: number,
  rng: RandomSource = defaultRandom,
): AnimalId[] {
  const pool = [...unlocked];
  if (pool.length === 0) return [];
  // Fisher-Yates 洗牌，随机取前 count 只
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = pickIndex(i + 1, rng);
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.min(Math.max(0, count), pool.length));
}

/** 已点亮的图鉴种类数 */
export function collectedFruitKinds(record: LearningRecord): number {
  return FRUITS.filter((fruit) => (record.fruitCollection[fruit.id] ?? 0) > 0).length;
}
