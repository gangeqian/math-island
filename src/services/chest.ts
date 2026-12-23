/**
 * 皮肤宝箱：当前胡萝卜余额每满 100 根可兑换一个宝箱，打开时扣除 100 根，从 6 件饰品里选 1 件。
 * 饰品按部位穿戴到小兔子身上，同一部位再选会替换旧的。
 */

import type {
  AccessoryColor,
  AccessorySlot,
  ChestOption,
  Outfit,
  RandomSource,
} from '../core/types';
import { defaultRandom } from '../math/random';

/** 每个宝箱需要的胡萝卜数，也是开箱时扣除的余额 */
export const CARROTS_PER_CHEST = 100;

/** 五个核心部位，第一版必须完整支持穿戴与替换 */
export const CORE_SLOTS: AccessorySlot[] = ['hat', 'clothes', 'pants', 'skirt', 'shoes'];

/** 第 6 个候选项的扩展部位池：原有领结眼镜背包，加上新增的王冠项链发卡手提包长辫，以及发箍围巾手套 */
export const EXTRA_SLOTS: AccessorySlot[] = [
  'bowtie', 'glasses', 'backpack', 'crown', 'necklace', 'hairpin', 'handbag', 'braid',
  'headband', 'scarf', 'gloves',
];

/** 部位及其中文名，顺序固定，便于稳定生成与展示 */
export const ACCESSORY_SLOTS: { id: AccessorySlot; name: string }[] = [
  { id: 'hat', name: '帽子' },
  { id: 'clothes', name: '上衣' },
  { id: 'pants', name: '裤子' },
  { id: 'skirt', name: '裙子' },
  { id: 'shoes', name: '鞋子' },
  { id: 'bowtie', name: '领结' },
  { id: 'glasses', name: '眼镜' },
  { id: 'backpack', name: '书包' },
  { id: 'crown', name: '王冠' },
  { id: 'necklace', name: '长项链' },
  { id: 'hairpin', name: '发卡' },
  { id: 'handbag', name: '手提包' },
  { id: 'braid', name: '长辫' },
  { id: 'headband', name: '发箍' },
  { id: 'scarf', name: '围巾' },
  { id: 'gloves', name: '手套' },
];

/** 儿童友好的鲜亮配色，按解锁顺序循环取用 */
export const ACCESSORY_COLORS: AccessoryColor[] = [
  { name: '蜜桃粉', main: '#FF8FA3', dark: '#C4647B', light: '#FFD1DC' },
  { name: '晴空蓝', main: '#63B8F0', dark: '#3B7FAB', light: '#C4E8FF' },
  { name: '阳光金', main: '#FFD166', dark: '#C99A22', light: '#FFEBAE' },
  { name: '葡萄紫', main: '#B388FF', dark: '#7B54B8', light: '#DFC9FF' },
  { name: '薄荷绿', main: '#6FD08C', dark: '#3F9B5C', light: '#C4F0D0' },
  { name: '珊瑚橙', main: '#FF9F6B', dark: '#C96A3B', light: '#FFD9C0' },
  { name: '樱花粉', main: '#FFA8C5', dark: '#C4648A', light: '#FFD8E6' },
  { name: '湖水青', main: '#5AC8C8', dark: '#338C8C', light: '#BCECEC' },
  { name: '柠檬黄', main: '#F4E04D', dark: '#B8A321', light: '#FFF3A6' },
  { name: '天空蓝', main: '#8EC5FF', dark: '#5A8FC7', light: '#D6EBFF' },
];

/** 部位中文名 */
export function slotName(slot: AccessorySlot): string {
  return ACCESSORY_SLOTS.find((item) => item.id === slot)?.name ?? '饰品';
}

/** 按颜色名取配色，找不到时回落到第一种，保证旧存档也安全 */
export function colorByName(name: string): AccessoryColor {
  return ACCESSORY_COLORS.find((color) => color.name === name) ?? ACCESSORY_COLORS[0];
}

/** 根据累计胡萝卜计算宝箱总数，向下取整 */
export function treasureChestCount(totalCarrots: number): number {
  if (!Number.isFinite(totalCarrots) || totalCarrots <= 0) return 0;
  return Math.floor(totalCarrots / CARROTS_PER_CHEST);
}

/**
 * 距下一个宝箱的胡萝卜数 = 100 - (totalCarrots % 100)。
 * 刚好达到里程碑时也返回 100，表示距离再下一个宝箱还差一整轮。
 */
export function carrotsToNextChest(totalCarrots: number): number {
  if (!Number.isFinite(totalCarrots) || totalCarrots <= 0) return CARROTS_PER_CHEST;
  const remainder = totalCarrots % CARROTS_PER_CHEST;
  return remainder === 0 ? CARROTS_PER_CHEST : CARROTS_PER_CHEST - remainder;
}

/** 距下一个宝箱的进度百分比（0 到 100） */
export function chestProgressPercent(totalCarrots: number): number {
  if (!Number.isFinite(totalCarrots) || totalCarrots <= 0) return 0;
  const remainder = totalCarrots % CARROTS_PER_CHEST;
  if (remainder === 0 && totalCarrots > 0) return 100;
  return Math.round((remainder / CARROTS_PER_CHEST) * 100);
}

/**
 * 可兑换的宝箱数 = 当前胡萝卜余额每满 100 一个。
 * 按余额实时计算，开箱时会从余额扣除 100 根，因此不再用已开次数抵扣。
 * 保留 openedChests 参数仅为兼容旧调用点，判定不再依赖它。
 */
export function pendingChestCount(balance: number, _openedChests?: number): number {
  return treasureChestCount(balance);
}

function pickIndex(length: number, rng: RandomSource): number {
  const value = rng.next();
  const safe = Number.isFinite(value) ? Math.min(Math.max(value, 0), 0.999999) : 0;
  return Math.floor(safe * length);
}

/**
 * 生成一个宝箱的 6 个饰品选项：5 个核心部位（帽、衣、裤、裙、鞋）各 1 件，
 * 第 6 件从核心部位与扩展部位（领结、眼镜、背包）中随机取一种。
 * 颜色尽量不重复。
 */
export function generateChestOptions(rng: RandomSource = defaultRandom): ChestOption[] {
  const slots: AccessorySlot[] = [...CORE_SLOTS];
  const extraPool: AccessorySlot[] = [...CORE_SLOTS, ...EXTRA_SLOTS];
  slots.push(extraPool[pickIndex(extraPool.length, rng)]);

  const usedColors = new Set<string>();
  const options = slots.map((slot) => {
    let color = ACCESSORY_COLORS[pickIndex(ACCESSORY_COLORS.length, rng)];
    for (let guard = 0; guard < 20 && usedColors.has(color.name); guard += 1) {
      color = ACCESSORY_COLORS[pickIndex(ACCESSORY_COLORS.length, rng)];
    }
    usedColors.add(color.name);
    return {
      slot,
      colorName: color.name,
      label: `${color.name}${slotName(slot)}`,
    };
  });
  // 洗牌，避免最后一个扩展位总在末尾
  for (let i = options.length - 1; i > 0; i -= 1) {
    const j = pickIndex(i + 1, rng);
    [options[i], options[j]] = [options[j], options[i]];
  }
  return options;
}

/** 饰品唯一键，用于衣橱去重 */
export function ownedKey(item: { slot: AccessorySlot; colorName: string }): string {
  return `${item.slot}:${item.colorName}`;
}

/** 下装槽位：裤子与裙子共享，同一时间只能穿一件 */
function lowerSlotOf(slot: AccessorySlot): 'pants' | 'skirt' | null {
  if (slot === 'pants' || slot === 'skirt') return slot;
  return null;
}

/** 穿上某件饰品：同部位旧的被替换；选裤子时脱掉裙子，选裙子时脱掉裤子 */
export function equipOption(outfit: Outfit, option: ChestOption): Outfit {
  const next: Outfit = { ...outfit };
  const lower = lowerSlotOf(option.slot);
  if (lower) {
    const other = lower === 'pants' ? 'skirt' : 'pants';
    delete next[other];
  }
  next[option.slot] = {
    slot: option.slot,
    colorName: option.colorName,
    label: option.label,
  };
  return next;
}

/** 脱下某个部位的饰品，其余部位保持不变 */
export function unequipOption(outfit: Outfit, slot: AccessorySlot): Outfit {
  const next: Outfit = { ...outfit };
  delete next[slot];
  return next;
}
