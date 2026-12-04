import type { Rarity, RegionConfig, TreasureDef } from './types';

export const BEACH_REGIONS: RegionConfig[] = [
  {
    id: 1, name: '贝壳浅滩', subtitle: '第一岛 · 第 1～10 关',
    coinsPerLevel: 5, treasures: ['shell', 'coin', 'smallPearl', 'crab', 'turtle'],
    rewardId: 'hat:shell', rewardLabel: '贝壳帽子',
    sky: '#8bd8f7', sand: '#f6db94', sea: '#4fb8e8',
  },
  {
    id: 2, name: '珍珠海湾', subtitle: '第二岛 · 第 11～20 关',
    coinsPerLevel: 6, treasures: ['colorfulPearl', 'starfish', 'silverCoin', 'turtle', 'jellyfish'],
    rewardId: 'crown:pearl', rewardLabel: '珍珠皇冠',
    sky: '#9ee6e0', sand: '#f3d99b', sea: '#39b4c8',
  },
  {
    id: 3, name: '海盗沙丘', subtitle: '第三岛 · 第 21～30 关',
    coinsPerLevel: 7, treasures: ['pirateCoin', 'compass', 'oldKey', 'dolphinCharm', 'seahorse'],
    rewardId: 'clothes:pirate', rewardLabel: '海盗服装',
    sky: '#ffd7a1', sand: '#e8c37c', sea: '#3d9fd1',
  },
  {
    id: 4, name: '神秘珊瑚礁', subtitle: '第四岛 · 第 31～40 关',
    coinsPerLevel: 8, treasures: ['rainbowGem', 'magicPearl', 'oceanBadge', 'octopus', 'jellyfish'],
    rewardId: 'backpack:shovel', rewardLabel: '魔法铲子外观',
    sky: '#c4b8ff', sand: '#f0d6a0', sea: '#4aaec2',
  },
  {
    id: 5, name: '海盗藏宝岛', subtitle: '第五岛 · 第 41～50 关',
    coinsPerLevel: 10, treasures: ['goldenCrown', 'legendaryGem', 'pirateKingTreasure', 'whale', 'octopus'],
    rewardId: 'legendary-explorer', rewardLabel: '传奇探险家兔子皮肤',
    sky: '#ffcf8a', sand: '#e9c47d', sea: '#2e9fc7',
  },
];

export function regionConfig(region: number): RegionConfig {
  return BEACH_REGIONS[Math.max(0, Math.min(BEACH_REGIONS.length - 1, region - 1))];
}

/** 稀有度与概率：全部配置化，后续可按区域覆盖 */
export const RARITY_PROBABILITIES: Record<Rarity, number> = {
  common: 0.60,
  rare: 0.25,
  epic: 0.12,
  legendary: 0.03,
};

export const RARITY_ORDER: Rarity[] = ['common', 'rare', 'epic', 'legendary'];

/** 连续 8 次没有稀有及以上，第 9 次保底 */
export const PITY_THRESHOLD = 8;

export const TREASURES: Record<string, TreasureDef> = {
  shell: { id: 'shell', name: '普通贝壳', rarity: 'common', coins: [2, 4], firstBonus: 2, art: 'shell' },
  coin: { id: 'coin', name: '金币', rarity: 'common', coins: [3, 5], firstBonus: 2, art: 'coin' },
  smallPearl: { id: 'smallPearl', name: '小珍珠', rarity: 'common', coins: [4, 6], firstBonus: 3, art: 'smallPearl' },
  starfish: { id: 'starfish', name: '海星', rarity: 'common', coins: [5, 8], firstBonus: 3, art: 'starfish' },
  silverCoin: { id: 'silverCoin', name: '银币', rarity: 'rare', coins: [10, 15], firstBonus: 5, art: 'silverCoin' },
  colorfulPearl: { id: 'colorfulPearl', name: '彩色珍珠', rarity: 'rare', coins: [8, 12], firstBonus: 5, art: 'colorfulPearl' },
  pirateCoin: { id: 'pirateCoin', name: '海盗金币', rarity: 'rare', coins: [12, 18], firstBonus: 6, art: 'pirateCoin' },
  compass: { id: 'compass', name: '海盗罗盘', rarity: 'epic', coins: [20, 30], firstBonus: 10, art: 'compass' },
  oldKey: { id: 'oldKey', name: '古老钥匙', rarity: 'rare', coins: [10, 14], firstBonus: 5, art: 'oldKey' },
  rainbowGem: { id: 'rainbowGem', name: '彩虹宝石', rarity: 'epic', coins: [18, 26], firstBonus: 10, art: 'rainbowGem' },
  magicPearl: { id: 'magicPearl', name: '魔法珍珠', rarity: 'rare', coins: [12, 18], firstBonus: 6, art: 'magicPearl' },
  oceanBadge: { id: 'oceanBadge', name: '海洋徽章', rarity: 'epic', coins: [20, 28], firstBonus: 10, art: 'oceanBadge' },
  legendaryGem: { id: 'legendaryGem', name: '传奇宝石', rarity: 'legendary', coins: [30, 50], firstBonus: 20, art: 'legendaryGem' },
  goldenCrown: { id: 'goldenCrown', name: '黄金皇冠', rarity: 'legendary', coins: [30, 44], firstBonus: 20, art: 'goldenCrown', special: true },
  pirateKingTreasure: { id: 'pirateKingTreasure', name: '海盗王宝藏', rarity: 'legendary', coins: [36, 50], firstBonus: 25, art: 'pirateKingTreasure', special: true },
  mysteriousKey: { id: 'mysteriousKey', name: '神秘钥匙', rarity: 'epic', coins: [16, 22], firstBonus: 10, art: 'mysteriousKey', special: true },
  seaGlass: { id: 'seaGlass', name: '海玻璃', rarity: 'common', coins: [3, 6], firstBonus: 2, art: 'seaGlass' },
  // —— 海洋动物朋友 ——
  crab: { id: 'crab', name: '小螃蟹', rarity: 'common', coins: [4, 7], firstBonus: 3, art: 'crab' },
  turtle: { id: 'turtle', name: '小海龟', rarity: 'common', coins: [5, 8], firstBonus: 3, art: 'turtle' },
  dolphinCharm: { id: 'dolphinCharm', name: '海豚', rarity: 'rare', coins: [9, 14], firstBonus: 5, art: 'dolphin' },
  jellyfish: { id: 'jellyfish', name: '小水母', rarity: 'rare', coins: [8, 12], firstBonus: 5, art: 'jellyfish' },
  octopus: { id: 'octopus', name: '小章鱼', rarity: 'epic', coins: [18, 26], firstBonus: 10, art: 'octopus' },
  seahorse: { id: 'seahorse', name: '小海马', rarity: 'epic', coins: [18, 24], firstBonus: 10, art: 'seahorse' },
  whale: { id: 'whale', name: '小鲸鱼', rarity: 'legendary', coins: [30, 46], firstBonus: 20, art: 'whale' },
};

/** 全局稀有度兜底池：区域池没有该稀有度宝物时使用 */
export const RARITY_FALLBACK: Record<Rarity, string[]> = {
  common: ['shell', 'coin', 'smallPearl', 'starfish', 'seaGlass', 'crab', 'turtle'],
  rare: ['colorfulPearl', 'silverCoin', 'oldKey', 'magicPearl', 'dolphinCharm', 'jellyfish'],
  epic: ['compass', 'rainbowGem', 'oceanBadge', 'mysteriousKey', 'octopus', 'seahorse'],
  legendary: ['legendaryGem', 'goldenCrown', 'pirateKingTreasure', 'whale'],
};

/** 重复宝物折算金币比例（按稀有度） */
export const DUPLICATE_COIN_RATIO: Record<Rarity, number> = {
  common: 1,
  rare: 1.5,
  epic: 2,
  legendary: 3,
};

/** 沙坑在地图上的自然分布，不是答题网格 */
export const PIT_POSITIONS: { left: number; top: number }[] = [
  { left: 12, top: 30 }, { left: 27, top: 52 }, { left: 19, top: 72 },
  { left: 38, top: 24 }, { left: 43, top: 66 }, { left: 55, top: 42 },
  { left: 66, top: 70 }, { left: 72, top: 28 }, { left: 84, top: 52 }, { left: 89, top: 76 },
];

/** 区域完成奖励的装扮颜色名，需与 chest.ts 的 ACCESSORY_COLORS 对齐 */
export const REGION_REWARD_COLORS: Record<string, string> = {
  'hat:shell': '珊瑚橙',
  'crown:pearl': '天空蓝',
  'clothes:pirate': '湖水青',
  'backpack:shovel': '阳光金',
};
