import type {
  OceanCreatureDef, OceanCreatureId, OceanRarity, OceanRegionDef,
  OceanRewardType, OceanSpotDef, OceanTreasureArt, OceanTreasureDef,
} from './types';

/** 5 大海底区域：浅海湾 / 珊瑚礁 / 沉船谷 / 幽蓝深海 / 万丈海沟 */
export const OCEAN_REGIONS: OceanRegionDef[] = [
  {
    id: 1, name: '浅海湾', subtitle: '第一区域 · 第 1～10 关', coinsPerLevel: 6,
    rewardId: 'ocean:bay', rewardLabel: '海湾潜水员勋章', medal: '海湾潜水员',
    sky: '#bfeef5', leaf: '#4fb3d9', ground: '#8ad8e8',
  },
  {
    id: 2, name: '珊瑚礁', subtitle: '第二区域 · 第 11～20 关', coinsPerLevel: 7,
    rewardId: 'ocean:reef', rewardLabel: '珊瑚探险家勋章', medal: '珊瑚探险家',
    sky: '#a8e6e0', leaf: '#f07a8c', ground: '#7fd1c5',
  },
  {
    id: 3, name: '沉船谷', subtitle: '第三区域 · 第 21～30 关', coinsPerLevel: 8,
    rewardId: 'ocean:wreck', rewardLabel: '沉船寻宝家勋章', medal: '沉船寻宝家',
    sky: '#9fc5d8', leaf: '#6d8ba0', ground: '#5a8fa8',
  },
  {
    id: 4, name: '幽蓝深海', subtitle: '第四区域 · 第 31～40 关', coinsPerLevel: 9,
    rewardId: 'ocean:deep', rewardLabel: '深海探索者勋章', medal: '深海探索者',
    sky: '#6a9fd4', leaf: '#2f5f9e', ground: '#3f7ab5',
  },
  {
    id: 5, name: '万丈海沟', subtitle: '第五区域 · 第 41～50 关', coinsPerLevel: 11,
    rewardId: 'ocean:trench', rewardLabel: '海沟传奇勋章', medal: '海沟传奇',
    sky: '#2b4a7a', leaf: '#152a52', ground: '#1d3a68',
  },
];

export function regionConfig(region: number): OceanRegionDef {
  return OCEAN_REGIONS[Math.max(0, Math.min(OCEAN_REGIONS.length - 1, region - 1))];
}

/** 20 件独立宝物：每件独立图标，覆盖 4 档稀有度与 5 个区域 */
export const OCEAN_TREASURES: Record<string, OceanTreasureDef> = {};
function addTreasure(
  id: string, name: string, category: OceanTreasureDef['category'], rarity: OceanRarity,
  region: number, duplicateCoins: number, firstBonus: number, art: OceanTreasureArt, intro: string,
): void {
  OCEAN_TREASURES[id] = { id, name, category, rarity, region, duplicateCoins, firstBonus, art, intro };
}

// —— 海洋收藏品 12 件 ——
addTreasure('pearl', '闪亮珍珠', 'nature', 'common', 1, 20, 4, 'pearl', '圆滚滚的珍珠，闪着柔柔的光。');
addTreasure('shell', '彩虹贝壳', 'nature', 'common', 1, 20, 4, 'shell', '贴在耳边能听到海浪声的贝壳。');
addTreasure('starfish', '五角海星', 'nature', 'common', 1, 20, 4, 'starfish', '五个角的海星，慢悠悠地爬。');
addTreasure('seaglass', '海玻璃', 'nature', 'common', 2, 20, 4, 'seaglass', '被海浪磨得圆润透亮的玻璃片。');
addTreasure('coral', '粉红珊瑚', 'nature', 'common', 2, 20, 4, 'coral', '像小树一样生长的珊瑚枝。');
addTreasure('driftwood', '浮木', 'nature', 'common', 4, 20, 4, 'driftwood', '漂了很远才靠岸的古老木头。');
addTreasure('conch', '大海螺', 'nature', 'rare', 2, 50, 8, 'conch', '吹起来呜呜响的大海螺。');
addTreasure('goldenSeahorse', '金色海马', 'nature', 'rare', 2, 50, 8, 'goldenSeahorse', '金光闪闪的小海马，尾巴卷卷的。');
addTreasure('compass', '旧罗盘', 'nature', 'rare', 3, 50, 8, 'compass', '沉船上找到的旧罗盘，指针还会转。');
addTreasure('bottle', '漂流瓶', 'nature', 'rare', 3, 50, 8, 'bottle', '装着秘密纸条的玻璃瓶。');
addTreasure('amber', '琥珀', 'nature', 'rare', 4, 50, 8, 'amber', '金黄色琥珀里封着一只小虫。');
addTreasure('moonPearl', '月华珠', 'nature', 'rare', 5, 50, 8, 'moonPearl', '像月亮一样泛着银光的珍珠。');

// —— 沉船遗物 8 件 ——
addTreasure('treasureChest', '沉船宝箱', 'ancient', 'epic', 3, 120, 15, 'treasureChest', '沉在海底的旧宝箱，装满了惊喜。');
addTreasure('anchor', '古老铁锚', 'ancient', 'epic', 3, 120, 15, 'anchor', '生了锈的大铁锚，沉甸甸的。');
addTreasure('abyssCrystal', '深海晶石', 'ancient', 'epic', 4, 120, 15, 'abyssCrystal', '深海里发着蓝光的神秘晶石。');
addTreasure('coralCrown', '珊瑚王冠', 'ancient', 'epic', 4, 120, 15, 'coralCrown', '用红珊瑚编成的漂亮王冠。');
addTreasure('trident', '海神叉', 'ancient', 'epic', 5, 120, 15, 'trident', '传说中海神用过的三叉戟。');
addTreasure('mermaidGem', '人鱼宝石', 'ancient', 'legendary', 5, 300, 30, 'mermaidGem', '人鱼公主保存在深海的宝石。');
addTreasure('krakenEye', '海怪之眼', 'ancient', 'legendary', 5, 300, 30, 'krakenEye', '散发着幽光的神秘大眼睛。');
addTreasure('abyssScepter', '深渊权杖', 'ancient', 'legendary', 5, 300, 30, 'abyssScepter', '海沟最深处的古老权杖。');

export const TREASURE_IDS = Object.keys(OCEAN_TREASURES);
export const TOTAL_OCEAN_TREASURES = TREASURE_IDS.length;

/** 按稀有度的全局兜底池 */
export const RARITY_FALLBACK: Record<OceanRarity, string[]> = {
  common: TREASURE_IDS.filter((id) => OCEAN_TREASURES[id].rarity === 'common'),
  rare: TREASURE_IDS.filter((id) => OCEAN_TREASURES[id].rarity === 'rare'),
  epic: TREASURE_IDS.filter((id) => OCEAN_TREASURES[id].rarity === 'epic'),
  legendary: TREASURE_IDS.filter((id) => OCEAN_TREASURES[id].rarity === 'legendary'),
};

/** 每个区域的宝物池：本区域宝物 + 全域高稀有兜底，保证每区域每稀有度都有货 */
export function regionTreasurePool(region: number, rarity: OceanRarity): string[] {
  const local = TREASURE_IDS.filter((id) => {
    const def = OCEAN_TREASURES[id];
    return def.rarity === rarity && (def.region === region || def.region === 5);
  });
  return local.length > 0 ? local : RARITY_FALLBACK[rarity];
}

// —— 奖励大类概率（总 100%）——
export const REWARD_TYPE_PROBABILITIES: Record<OceanRewardType, number> = {
  creature: 0.45,
  treasure: 0.40,
  rareTreasure: 0.10,
  coins: 0.05,
};
export const REWARD_TYPE_ORDER: OceanRewardType[] = [
  'creature', 'treasure', 'rareTreasure', 'coins',
];

/** 宝物内部稀有度概率（宝物奖励阶段二次抽取） */
export const TREASURE_RARITY_PROBABILITIES: Record<OceanRarity, number> = {
  common: 0.48, rare: 0.26, epic: 0.17, legendary: 0.09,
};
export const RARITY_ORDER: OceanRarity[] = ['common', 'rare', 'epic', 'legendary'];

/** 保底阈值：连续 8 次未出史诗及以上，第 9 次至少史诗；连续 20 次未出传说，第 21 次必传说 */
export const EPIC_PITY_THRESHOLD = 8;
export const LEGENDARY_PITY_THRESHOLD = 20;

/** 金币奖励区间 */
export const COIN_REWARD: [number, number] = [20, 40];
/** 重复生物兑换金币 */
export const DUPLICATE_CREATURE_COINS = 50;
/** 首次发现生物额外金币 */
export const FIRST_CREATURE_BONUS = 50;

/** 贝壳币：潜水获得区间 */
export const SHELL_COIN_REWARD: [number, number] = [2, 6];
/** 贝壳币兜底兑换宝物的固定价格 */
export const SHELL_EXCHANGE_COST = 30;

/** 8 种海洋生物：名称、所属区域、允许出现的区域（地点限制上层） */
export const OCEAN_CREATURES: Record<OceanCreatureId, OceanCreatureDef> = {
  clownfish: { id: 'clownfish', name: '小丑鱼', region: 1, allowedRegions: [1, 2], art: 'clownfish', intro: '身上条纹像小丑，爱躲在海葵里。' },
  turtle: { id: 'turtle', name: '小海龟', region: 1, allowedRegions: [1, 3], art: 'turtle', intro: '背着硬硬的壳，慢悠悠地划水。' },
  octopus: { id: 'octopus', name: '小章鱼', region: 2, allowedRegions: [2, 3], art: 'octopus', intro: '八条腕足灵活极了，还会变色。' },
  jellyfish: { id: 'jellyfish', name: '水母', region: 4, allowedRegions: [3, 4], art: 'jellyfish', intro: '透明的身体一收一放，像小伞。' },
  dolphin: { id: 'dolphin', name: '海豚', region: 1, allowedRegions: [1, 2, 5], art: 'dolphin', intro: '最爱跳跃玩耍，还会发出喀喀声。' },
  seahorse: { id: 'seahorse', name: '海马', region: 2, allowedRegions: [2, 4], art: 'seahorse', intro: '尾巴卷住海草，站得稳稳的。' },
  hermit: { id: 'hermit', name: '寄居蟹', region: 3, allowedRegions: [1, 3], art: 'hermit', intro: '背着借来的小螺壳到处走。' },
  whale: { id: 'whale', name: '鲸鱼', region: 5, allowedRegions: [4, 5], art: 'whale', intro: '海里最大的伙伴，唱歌最好听。' },
};
export const OCEAN_CREATURE_IDS = Object.keys(OCEAN_CREATURES) as OceanCreatureId[];
export const TOTAL_OCEAN_CREATURES = OCEAN_CREATURE_IDS.length;

/** 每个区域 5 个潜水地点（共 25 个） */
export const OCEAN_SPOTS: OceanSpotDef[] = [
  // 浅海湾
  { id: 'r1s1', region: 1, name: '金色沙滩', art: 'sandyBay', intro: '阳光照在浅浅的沙滩上。', creatures: ['clownfish', 'turtle', 'hermit'] },
  { id: 'r1s2', region: 1, name: '海草摇曳', art: 'kelpForest', intro: '海草随着水流轻轻摇摆。', creatures: ['clownfish', 'turtle'] },
  { id: 'r1s3', region: 1, name: '贝壳浅滩', art: 'seashellBed', intro: '沙滩上散落着好多小贝壳。', creatures: ['hermit', 'clownfish'] },
  { id: 'r1s4', region: 1, name: '海豚跃湾', art: 'sunbeam', intro: '海豚在这里跳出水面。', creatures: ['dolphin', 'clownfish'] },
  { id: 'r1s5', region: 1, name: '泡泡暗礁', art: 'bubbleReef', intro: '礁石边冒出一串串小泡泡。', creatures: ['turtle', 'dolphin'] },
  // 珊瑚礁
  { id: 'r2s1', region: 2, name: '珊瑚花园', art: 'coralGarden', intro: '五颜六色的珊瑚像小花园。', creatures: ['octopus', 'seahorse'] },
  { id: 'r2s2', region: 2, name: '海马草丛', art: 'kelpForest', intro: '海马把尾巴卷在海草上。', creatures: ['seahorse', 'clownfish'] },
  { id: 'r2s3', region: 2, name: '章鱼石缝', art: 'bubbleReef', intro: '石缝里藏着会变色的章鱼。', creatures: ['octopus', 'hermit'] },
  { id: 'r2s4', region: 2, name: '阳光珊瑚', art: 'sunbeam', intro: '一束束阳光穿过珊瑚。', creatures: ['clownfish', 'dolphin'] },
  { id: 'r2s5', region: 2, name: '海龟歇脚处', art: 'coralGarden', intro: '海龟最爱在这里歇脚。', creatures: ['turtle', 'octopus'] },
  // 沉船谷
  { id: 'r3s1', region: 3, name: '沉船残骸', art: 'shipwreck', intro: '一艘大船静静躺在海底。', creatures: ['octopus', 'hermit'] },
  { id: 'r3s2', region: 3, name: '生锈铁锚', art: 'sunkenAnchor', intro: '大铁锚上长满了小海藻。', creatures: ['hermit', 'jellyfish'] },
  { id: 'r3s3', region: 3, name: '幽暗船舱', art: 'hiddenWreck', intro: '船舱里黑漆漆的，好神秘。', creatures: ['octopus', 'jellyfish'] },
  { id: 'r3s4', region: 3, name: '水母幽谷', art: 'jellyGrove', intro: '成群水母在谷里飘来飘去。', creatures: ['jellyfish', 'turtle'] },
  { id: 'r3s5', region: 3, name: '藏宝船角', art: 'shipwreck', intro: '船角边好像藏着宝贝。', creatures: ['hermit', 'octopus'] },
  // 幽蓝深海
  { id: 'r4s1', region: 4, name: '深海洞窟', art: 'deepCave', intro: '洞口幽幽发着蓝光。', creatures: ['jellyfish', 'seahorse'] },
  { id: 'r4s2', region: 4, name: '晶石丛', art: 'crystalCluster', intro: '发光的晶石长满了海底。', creatures: ['jellyfish', 'whale'] },
  { id: 'r4s3', region: 4, name: '鲸鱼歌场', art: 'sunbeam', intro: '鲸鱼在这里唱长长的歌。', creatures: ['whale', 'jellyfish'] },
  { id: 'r4s4', region: 4, name: '深海平原', art: 'deepCave', intro: '一望无际的幽蓝海底。', creatures: ['whale', 'seahorse'] },
  { id: 'r4s5', region: 4, name: '微光水母林', art: 'jellyGrove', intro: '水母像小灯一样一闪一闪。', creatures: ['jellyfish', 'octopus'] },
  // 万丈海沟
  { id: 'r5s1', region: 5, name: '海沟入口', art: 'trench', intro: '海沟深得望不到底。', creatures: ['whale', 'dolphin'] },
  { id: 'r5s2', region: 5, name: '深渊之门', art: 'abyssGate', intro: '传说中通往最深处的门。', creatures: ['whale', 'jellyfish'] },
  { id: 'r5s3', region: 5, name: '幽光晶洞', art: 'crystalCluster', intro: '晶石发出神秘的幽光。', creatures: ['jellyfish', 'whale'] },
  { id: 'r5s4', region: 5, name: '鲸落之地', art: 'trench', intro: '巨大的鲸鱼在这里安睡。', creatures: ['whale', 'dolphin'] },
  { id: 'r5s5', region: 5, name: '海沟之底', art: 'abyssGate', intro: '最最深处的神秘宝藏。', creatures: ['whale', 'jellyfish'] },
];

export function spotsOfRegion(region: number): OceanSpotDef[] {
  return OCEAN_SPOTS.filter((spot) => spot.region === region);
}

export function spotById(id: string): OceanSpotDef | undefined {
  return OCEAN_SPOTS.find((spot) => spot.id === id);
}

/** 生物收集阶段奖励（一次性）：潜水头带、海洋围巾、8 种称号 */
export const CREATURE_MILESTONES: { count: number; id: string; label: string; rewardId: string }[] = [
  { count: 3, id: 'creature-3', label: '潜水帽', rewardId: 'hat:ocean' },
  { count: 5, id: 'creature-5', label: '海洋背包', rewardId: 'backpack:ocean' },
  { count: 8, id: 'creature-8', label: '海洋生物收藏家称号', rewardId: 'title:creatureMaster' },
];

/** 终极成就条件 */
export const ULTIMATE_REQUIREMENTS = {
  levels: 50,
  treasures: 20,
  creatures: 8,
  rewardId: 'ocean:legend',
};
