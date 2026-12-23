import type {
  JungleAnimalDef, JungleAnimalId, JungleRarity, JungleRegionDef,
  JungleRewardType, JungleSpotDef, JungleTreasureArt, JungleTreasureDef,
} from './types';

/** 5 大丛林区域 */
export const JUNGLE_REGIONS: JungleRegionDef[] = [
  {
    id: 1, name: '神秘森林', subtitle: '第一区域 · 第 1～10 关', coinsPerLevel: 6,
    rewardId: 'jungle:forest', rewardLabel: '森林守护者勋章', medal: '森林守护者',
    sky: '#bfe6a8', leaf: '#2f9e5c', ground: '#7cc36b',
    image: './jungle/region1-forest.webp',
  },
  {
    id: 2, name: '瀑布峡谷', subtitle: '第二区域 · 第 11～20 关', coinsPerLevel: 7,
    rewardId: 'jungle:waterfall', rewardLabel: '瀑布探险家勋章', medal: '瀑布探险家',
    sky: '#a9dcf0', leaf: '#3a8f7a', ground: '#69b79a',
    image: './jungle/region2-waterfall.webp',
  },
  {
    id: 3, name: '萤火沼泽', subtitle: '第三区域 · 第 21～30 关', coinsPerLevel: 8,
    rewardId: 'jungle:swamp', rewardLabel: '萤火收藏家勋章', medal: '萤火收藏家',
    sky: '#b9c7e8', leaf: '#4a8f5e', ground: '#7fa86a',
    image: './jungle/region3-swamp.webp',
  },
  {
    id: 4, name: '远古遗迹', subtitle: '第四区域 · 第 31～40 关', coinsPerLevel: 9,
    rewardId: 'jungle:ruins', rewardLabel: '远古文明勋章', medal: '远古文明',
    sky: '#dcc9a6', leaf: '#6f8b52', ground: '#b39a6a',
    image: './jungle/region4-ruins.webp',
  },
  {
    id: 5, name: '黄金神殿', subtitle: '第五区域 · 第 41～50 关', coinsPerLevel: 11,
    rewardId: 'jungle:temple', rewardLabel: '黄金探险家勋章', medal: '黄金探险家',
    sky: '#f6dda0', leaf: '#8a7434', ground: '#d8b45c',
    image: './jungle/region5-temple.webp',
  },
];

export function regionConfig(region: number): JungleRegionDef {
  return JUNGLE_REGIONS[Math.max(0, Math.min(JUNGLE_REGIONS.length - 1, region - 1))];
}

/** 42 件独立宝物：24 件自然收藏品 + 18 件远古文明宝物，每件独立图标 */
export const JUNGLE_TREASURES: Record<string, JungleTreasureDef> = {};
function addTreasure(
  id: string, name: string, category: JungleTreasureDef['category'], rarity: JungleRarity,
  region: number, duplicateCoins: number, firstBonus: number, art: JungleTreasureArt, intro: string,
): void {
  JUNGLE_TREASURES[id] = { id, name, category, rarity, region, duplicateCoins, firstBonus, art, intro };
}

// —— 自然收藏品 24 件 ——
addTreasure('magicLeaf', '神奇树叶', 'nature', 'common', 1, 20, 4, 'magicLeaf', '一片会发亮的树叶，摸起来暖暖的。');
addTreasure('glowMushroom', '发光蘑菇', 'nature', 'common', 1, 20, 4, 'glowMushroom', '夜里会发光的小蘑菇，像一盏小灯。');
addTreasure('goldFlower', '黄金花朵', 'nature', 'rare', 1, 50, 8, 'goldFlower', '花瓣金灿灿的，永远不凋谢。');
addTreasure('butterfly', '彩蝶标本', 'nature', 'rare', 1, 50, 8, 'butterfly', '翅膀色彩斑斓，像会飞的小彩虹。');
addTreasure('forestCrystal', '森林水晶', 'nature', 'epic', 1, 120, 15, 'forestCrystal', '森林深处的绿水晶，透着神秘的光。');
addTreasure('goldenAcorn', '黄金橡果', 'nature', 'rare', 1, 50, 8, 'goldenAcorn', '小松鼠最爱的金色橡果。');
addTreasure('dewDrop', '清晨露珠', 'nature', 'common', 2, 20, 4, 'dewDrop', '挂在叶尖的露珠，圆滚滚的。');
addTreasure('luckyFourLeaf', '幸运四叶草', 'nature', 'rare', 2, 50, 8, 'luckyFourLeaf', '找到它就会有好运哦。');
addTreasure('sunOrchid', '阳光兰花', 'nature', 'rare', 2, 50, 8, 'sunOrchid', '迎着瀑布水雾开放的兰花。');
addTreasure('fireflyJar', '萤火小灯', 'nature', 'epic', 3, 120, 15, 'fireflyJar', '装着萤火虫的小玻璃瓶。');
addTreasure('rainbowFeather', '彩虹羽毛', 'nature', 'rare', 2, 50, 8, 'rainbowFeather', '巨嘴鸟掉落的彩色羽毛。');
addTreasure('ancientNut', '千年坚果', 'nature', 'common', 3, 20, 4, 'ancientNut', '硬硬的古老坚果，藏着森林的秘密。');
addTreasure('vineBracelet', '藤蔓手环', 'nature', 'common', 3, 20, 4, 'vineBracelet', '用柔韧藤蔓编成的手环。');
addTreasure('mossGem', '苔藓宝石', 'nature', 'rare', 3, 50, 8, 'mossGem', '长着青苔的宝石，摸起来凉凉的。');
addTreasure('silverPetal', '银色花瓣', 'nature', 'common', 4, 20, 4, 'silverPetal', '遗迹里飘落的银色花瓣。');
addTreasure('tigerEye', '虎眼石', 'nature', 'epic', 4, 120, 15, 'tigerEye', '像老虎眼睛一样的条纹宝石。');
addTreasure('waterDropGem', '水滴宝石', 'nature', 'rare', 2, 50, 8, 'waterDropGem', '瀑布冲刷出的蓝色宝石。');
addTreasure('jadeLotus', '翡翠莲花', 'nature', 'legendary', 5, 300, 30, 'jadeLotus', '传说中神殿里的翡翠莲花。');
addTreasure('phoenixFeather', '凤凰羽毛', 'nature', 'legendary', 5, 300, 30, 'phoenixFeather', '金光闪闪的神鸟羽毛。');
addTreasure('goldenSun', '黄金太阳花', 'nature', 'epic', 5, 120, 15, 'goldenSun', '向着太阳转动的金色花朵。');
addTreasure('crystalSkull', '水晶头饰', 'nature', 'rare', 4, 50, 8, 'crystalSkull', '古老部落的水晶头饰。');
addTreasure('sacredFigurine', '神圣小像', 'nature', 'epic', 4, 120, 15, 'sacredFigurine', '雕工精细的古代小雕像。');
addTreasure('eternalFlame', '不灭火种', 'nature', 'legendary', 5, 300, 30, 'eternalFlame', '永远不会熄灭的神奇火种。');
addTreasure('auroraFeather', '极光羽毛', 'nature', 'epic', 3, 120, 15, 'auroraFeather', '闪烁着极光色彩的羽毛。');

// —— 远古文明宝物 18 件 ——
addTreasure('ancientMask', '远古面具', 'ancient', 'epic', 4, 120, 15, 'ancientMask', '雕刻着神秘花纹的古老面具。');
addTreasure('templeKey', '神殿钥匙', 'ancient', 'rare', 4, 50, 8, 'templeKey', '能打开神殿大门的铜钥匙。');
addTreasure('forestCrown', '森林皇冠', 'ancient', 'legendary', 4, 300, 30, 'forestCrown', '森林之王戴过的皇冠。');
addTreasure('runeTablet', '符文石板', 'ancient', 'rare', 4, 50, 8, 'runeTablet', '刻着古老文字的石板。');
addTreasure('goldChalice', '黄金圣杯', 'ancient', 'legendary', 5, 300, 30, 'goldChalice', '传说中的黄金圣杯。');
addTreasure('jadeIdol', '翡翠神像', 'ancient', 'legendary', 5, 300, 30, 'jadeIdol', '用整块翡翠雕成的神像。');
addTreasure('stoneTotem', '石雕图腾', 'ancient', 'rare', 4, 50, 8, 'stoneTotem', '刻满故事的石雕图腾柱。');
addTreasure('sunDisc', '太阳神盘', 'ancient', 'epic', 5, 120, 15, 'sunDisc', '闪耀着阳光的金色圆盘。');
addTreasure('serpentRing', '灵蛇之戒', 'ancient', 'rare', 5, 50, 8, 'serpentRing', '盘着小蛇的古老戒指。');
addTreasure('goldenBell', '黄金铃铛', 'ancient', 'common', 5, 20, 4, 'goldenBell', '摇起来叮当作响的金铃。');
addTreasure('scarab', '圣甲虫', 'ancient', 'rare', 4, 50, 8, 'scarab', '闪着蓝绿光泽的圣甲虫。');
addTreasure('moonStone', '月亮宝石', 'ancient', 'epic', 3, 120, 15, 'moonStone', '像月亮一样泛着银光的宝石。');
addTreasure('obsidianBlade', '黑曜石刃', 'ancient', 'rare', 4, 50, 8, 'obsidianBlade', '黑亮锋利的古老石刃。');
addTreasure('emeraldEye', '祖母绿之眼', 'ancient', 'legendary', 5, 300, 30, 'emeraldEye', '散发着绿光的神秘宝石。');
addTreasure('lostCompass', '失落罗盘', 'ancient', 'epic', 2, 120, 15, 'lostCompass', '指向宝藏的古老罗盘。');
addTreasure('sphinxAmulet', '狮身护符', 'ancient', 'epic', 5, 120, 15, 'sphinxAmulet', '守护神殿的神秘护符。');
addTreasure('royalScepter', '君王权杖', 'ancient', 'legendary', 5, 300, 30, 'royalScepter', '古代君王持有的权杖。');
addTreasure('templeCoin', '神殿古币', 'ancient', 'common', 4, 20, 4, 'templeCoin', '刻着神殿图案的古老钱币。');

// —— 上古神兽 4 件（神话档，仅星星商店兑换产出，不进普通探险池）——
addTreasure('qilin', '祥瑞麒麟', 'ancient', 'mythic', 5, 800, 120, 'beastQilin', '踏火而来的瑞兽，浑身金光闪闪。');
addTreasure('dragon', '腾云神龙', 'ancient', 'mythic', 5, 800, 120, 'beastDragon', '在云里翻腾的东方神龙，威风极了。');
addTreasure('turtle', '玄武神龟', 'ancient', 'mythic', 5, 800, 120, 'beastTurtle', '背着一座小山的古老神龟，最会守宝物。');
addTreasure('phoenix', '不死凤凰', 'ancient', 'mythic', 5, 800, 120, 'beastPhoenix', '浴火重生的神鸟，羽毛比彩虹还亮。');
export const MYTHIC_BEAST_IDS = ['qilin', 'dragon', 'turtle', 'phoenix'];

export const TREASURE_IDS = Object.keys(JUNGLE_TREASURES);
export const TOTAL_JUNGLE_TREASURES = TREASURE_IDS.length;

/** 按稀有度的全局兜底池 */
export const RARITY_FALLBACK: Record<JungleRarity, string[]> = {
  common: TREASURE_IDS.filter((id) => JUNGLE_TREASURES[id].rarity === 'common'),
  rare: TREASURE_IDS.filter((id) => JUNGLE_TREASURES[id].rarity === 'rare'),
  epic: TREASURE_IDS.filter((id) => JUNGLE_TREASURES[id].rarity === 'epic'),
  legendary: TREASURE_IDS.filter((id) => JUNGLE_TREASURES[id].rarity === 'legendary'),
  mythic: MYTHIC_BEAST_IDS,
};

/** 每个区域的宝物池：本区域宝物 + 全域高稀有兜底，保证每区域每稀有度都有货 */
export function regionTreasurePool(region: number, rarity: JungleRarity): string[] {
  const local = TREASURE_IDS.filter((id) => {
    const def = JUNGLE_TREASURES[id];
    return def.rarity === rarity && (def.region === region || def.region === 5);
  });
  return local.length > 0 ? local : RARITY_FALLBACK[rarity];
}

// —— 奖励大类概率（总 100%）——
export const REWARD_TYPE_PROBABILITIES: Record<JungleRewardType, number> = {
  treasure: 0.55,
  rareTreasure: 0.25,
  animal: 0.10,
  specialTreasure: 0.05,
  coins: 0.05,
};
export const REWARD_TYPE_ORDER: JungleRewardType[] = [
  'treasure', 'rareTreasure', 'animal', 'specialTreasure', 'coins',
];

/** 宝物内部稀有度概率（宝物奖励阶段二次抽取）。mythic 概率为 0，只能靠星星商店兑换。 */
export const TREASURE_RARITY_PROBABILITIES: Record<JungleRarity, number> = {
  common: 0.48, rare: 0.26, epic: 0.17, legendary: 0.09, mythic: 0,
};
export const RARITY_ORDER: JungleRarity[] = ['common', 'rare', 'epic', 'legendary', 'mythic'];

/** 保底阈值：连续 8 次未出史诗及以上，第 9 次至少史诗；连续 20 次未出传说，第 21 次必传说 */
export const EPIC_PITY_THRESHOLD = 8;
export const LEGENDARY_PITY_THRESHOLD = 20;

/** 星星商店：攒够星星兑换一次超级惊喜，必出史诗及以上宝物并附大额金币 */
export const STAR_EXCHANGE_COST = 30;
export const SUPER_SURPRISE_COINS: [number, number] = [200, 320];
/** 超级惊喜抽取时的稀有度下限：史诗及以上 */
export const SUPER_SURPRISE_MIN_RARITY_INDEX = 2;

/** 星星商店第二档：上古神兽，价格更高，必得一只神兽并附超大额金币 */
export const BEAST_EXCHANGE_COST = 80;
export const BEAST_EXCHANGE_COINS: [number, number] = [800, 1200];

/** 金币奖励区间 */
export const COIN_REWARD: [number, number] = [20, 40];
/** 重复动物兑换金币 */
export const DUPLICATE_ANIMAL_COINS = 50;
/** 首次发现动物额外金币 */
export const FIRST_ANIMAL_BONUS = 50;

/** 8 种丛林动物：名称、所属区域、允许出现的区域（地点限制上层） */
export const JUNGLE_ANIMALS: Record<JungleAnimalId, JungleAnimalDef> = {
  monkey: { id: 'monkey', name: '小猴子', region: 1, allowedRegions: [1, 4], art: 'monkey', intro: '调皮捣蛋，最爱在树间荡来荡去。' },
  tiger: { id: 'tiger', name: '小老虎', region: 1, allowedRegions: [1, 5], art: 'tiger', intro: '看起来威风，其实很温柔。' },
  elephant: { id: 'elephant', name: '小象', region: 2, allowedRegions: [2], art: 'elephant', intro: '用长鼻子给花花草草浇水。' },
  panda: { id: 'panda', name: '小熊猫', region: 1, allowedRegions: [1], art: 'panda', intro: '抱着竹子，慢悠悠地啃呀啃。' },
  sloth: { id: 'sloth', name: '小树懒', region: 3, allowedRegions: [1, 3], art: 'sloth', intro: '挂在树上一动不动，最爱睡懒觉。' },
  toucan: { id: 'toucan', name: '巨嘴鸟', region: 2, allowedRegions: [2, 5], art: 'toucan', intro: '大嘴巴五颜六色，唱歌最响亮。' },
  frog: { id: 'frog', name: '小青蛙', region: 3, allowedRegions: [3], art: 'frog', intro: '蹲在荷叶上，呱呱呱地唱歌。' },
  parrot: { id: 'parrot', name: '小鹦鹉', region: 5, allowedRegions: [1, 2, 3, 4, 5], art: 'parrot', intro: '会学人说话，每个区域都能见到它。' },
};
export const JUNGLE_ANIMAL_IDS = Object.keys(JUNGLE_ANIMALS) as JungleAnimalId[];
export const TOTAL_JUNGLE_ANIMALS = JUNGLE_ANIMAL_IDS.length;

/** 每个区域 5～6 个探索地点 */
export const JUNGLE_SPOTS: JungleSpotDef[] = [
  // 神秘森林
  { id: 'r1s1', region: 1, name: '大树树洞', art: 'treeHollow', intro: '树洞里会不会住着小精灵？', animals: ['monkey', 'panda', 'sloth'] },
  { id: 'r1s2', region: 1, name: '神秘山洞', art: 'cave', intro: '山洞深处黑漆漆的，好神秘！', animals: ['tiger', 'monkey'] },
  { id: 'r1s3', region: 1, name: '古老石碑', art: 'stoneTablet', intro: '石碑上刻着看不懂的符号。', animals: ['monkey', 'parrot'] },
  { id: 'r1s4', region: 1, name: '荧光花丛', art: 'glowFlowers', intro: '花丛一闪一闪地发着光。', animals: ['panda', 'parrot'] },
  { id: 'r1s5', region: 1, name: '隐藏宝箱', art: 'hiddenChest', intro: '半埋在树叶下的旧宝箱。', animals: ['tiger', 'sloth'] },
  // 瀑布峡谷
  { id: 'r2s1', region: 2, name: '彩虹瀑布', art: 'waterfall', intro: '水雾里挂着一道小彩虹。', animals: ['elephant', 'toucan'] },
  { id: 'r2s2', region: 2, name: '摇晃吊桥', art: 'riverBridge', intro: '走上去晃晃悠悠的木桥。', animals: ['elephant', 'parrot'] },
  { id: 'r2s3', region: 2, name: '悬崖鸟巢', art: 'cliffNest', intro: '悬崖边上的大鸟巢。', animals: ['toucan', 'parrot'] },
  { id: 'r2s4', region: 2, name: '水潭浅滩', art: 'lilyPond', intro: '清澈水潭里的浅浅滩。', animals: ['elephant', 'frog', 'parrot'] },
  { id: 'r2s5', region: 2, name: '溪边巨石', art: 'stoneTablet', intro: '被溪水冲得圆滚滚的大石头。', animals: ['toucan', 'monkey'] },
  // 萤火沼泽
  { id: 'r3s1', region: 3, name: '荷叶池塘', art: 'lilyPond', intro: '一片片大荷叶漂在水面。', animals: ['frog', 'sloth'] },
  { id: 'r3s2', region: 3, name: '巨型蘑菇', art: 'giantMushroom', intro: '大到能躲雨的大蘑菇。', animals: ['sloth', 'frog'] },
  { id: 'r3s3', region: 3, name: '萤火虫群', art: 'fireflySwarm', intro: '成群的萤火虫在飞舞。', animals: ['frog', 'parrot'] },
  { id: 'r3s4', region: 3, name: '沼泽老树', art: 'treeHollow', intro: '泡在水里的老树洞。', animals: ['sloth', 'monkey'] },
  { id: 'r3s5', region: 3, name: '漂浮木屋', art: 'hiddenChest', intro: '芦苇丛中的小木屋。', animals: ['frog', 'parrot'] },
  // 远古遗迹
  { id: 'r4s1', region: 4, name: '古代石门', art: 'stoneGate', intro: '布满青苔的古老石门。', animals: ['monkey', 'parrot'] },
  { id: 'r4s2', region: 4, name: '符文石柱', art: 'runePillar', intro: '刻着发光符文的石柱。', animals: ['monkey', 'tiger'] },
  { id: 'r4s3', region: 4, name: '机关地面', art: 'trapGround', intro: '踩上去会咔咔响的石板。', animals: ['parrot', 'sloth'] },
  { id: 'r4s4', region: 4, name: '破碎石碑', art: 'stoneTablet', intro: '断成两半的古老石碑。', animals: ['monkey', 'parrot'] },
  { id: 'r4s5', region: 4, name: '遗迹宝库', art: 'vaultChest', intro: '藏满宝贝的地下宝库。', animals: ['tiger', 'parrot'] },
  // 黄金神殿
  { id: 'r5s1', region: 5, name: '神殿大门', art: 'templeDoor', intro: '金光闪闪的神殿大门。', animals: ['tiger', 'toucan'] },
  { id: 'r5s2', region: 5, name: '黄金祭坛', art: 'goldenAltar', intro: '摆着金器的古老祭坛。', animals: ['toucan', 'parrot'] },
  { id: 'r5s3', region: 5, name: '太阳方尖碑', art: 'sunObelisk', intro: '高高的刻字方尖碑。', animals: ['parrot', 'tiger'] },
  { id: 'r5s4', region: 5, name: '黄金宝箱', art: 'vaultChest', intro: '传说中的黄金宝箱。', animals: ['toucan', 'parrot'] },
  { id: 'r5s5', region: 5, name: '终极宝藏室', art: 'goldenAltar', intro: '神殿最深处的宝藏室。', animals: ['tiger', 'parrot'] },
];

export function spotsOfRegion(region: number): JungleSpotDef[] {
  return JUNGLE_SPOTS.filter((spot) => spot.region === region);
}

export function spotById(id: string): JungleSpotDef | undefined {
  return JUNGLE_SPOTS.find((spot) => spot.id === id);
}

/** 动物收集阶段奖励（一次性）：3 种探险帽、5 种专属背包、8 种称号 */
export const ANIMAL_MILESTONES: { count: number; id: string; label: string; rewardId: string }[] = [
  { count: 3, id: 'animal-3', label: '探险帽', rewardId: 'hat:jungle' },
  { count: 5, id: 'animal-5', label: '专属背包', rewardId: 'backpack:jungle' },
  { count: 8, id: 'animal-8', label: '丛林动物收藏家称号', rewardId: 'title:animalMaster' },
];

/** 终极成就条件 */
export const ULTIMATE_REQUIREMENTS = {
  levels: 50,
  treasures: 40,
  animals: 8,
  rewardId: 'jungle:legend',
};
