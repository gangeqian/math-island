import type { DifficultyLevel, KnowledgePoint } from '../../core/types';

/** 丛林探险场景标识。mythic 为上古神兽专属档，比传说更稀有，仅星星商店兑换产出。 */
export type JungleRarity = 'common' | 'rare' | 'epic' | 'legendary' | 'mythic';

/** 奖励大类：先抽大类，再抽宝物稀有度，两阶段互不干扰 */
export type JungleRewardType = 'treasure' | 'rareTreasure' | 'animal' | 'specialTreasure' | 'coins';

export type JungleTreasureCategory = 'nature' | 'ancient';

/** 首期 8 种丛林动物 */
export type JungleAnimalId =
  | 'monkey' | 'tiger' | 'elephant' | 'panda'
  | 'sloth' | 'toucan' | 'frog' | 'parrot';

/** 42 件宝物各自的独立图标标识 */
export type JungleTreasureArt =
  | 'magicLeaf' | 'glowMushroom' | 'goldFlower' | 'butterfly' | 'forestCrystal' | 'goldenAcorn'
  | 'dewDrop' | 'luckyFourLeaf' | 'sunOrchid' | 'fireflyJar' | 'rainbowFeather' | 'ancientNut'
  | 'vineBracelet' | 'mossGem' | 'silverPetal' | 'tigerEye' | 'waterDropGem' | 'jadeLotus'
  | 'ancientMask' | 'templeKey' | 'forestCrown' | 'runeTablet' | 'goldChalice' | 'jadeIdol'
  | 'stoneTotem' | 'sunDisc' | 'serpentRing' | 'goldenBell' | 'scarab' | 'moonStone'
  | 'obsidianBlade' | 'emeraldEye' | 'lostCompass' | 'phoenixFeather' | 'sphinxAmulet' | 'royalScepter'
  | 'goldenSun' | 'tribalDrum' | 'crystalSkull' | 'templeCoin' | 'sacredFigurine' | 'eternalFlame'
  | 'auroraFeather'
  // 上古神兽专属图标
  | 'beastQilin' | 'beastDragon' | 'beastTurtle' | 'beastPhoenix';

export type JungleAnimalArt = JungleAnimalId;

/** 探索地点场景元素画法 */
export type JungleSpotArt =
  | 'treeHollow' | 'cave' | 'stoneTablet' | 'glowFlowers' | 'hiddenChest'
  | 'waterfall' | 'riverBridge' | 'cliffNest' | 'lilyPond' | 'giantMushroom'
  | 'fireflySwarm' | 'stoneGate' | 'runePillar' | 'trapGround'
  | 'templeDoor' | 'goldenAltar' | 'vaultChest' | 'sunObelisk';

export interface JungleTreasureDef {
  id: string;
  name: string;
  category: JungleTreasureCategory;
  rarity: JungleRarity;
  /** 所属区域 1~5 */
  region: number;
  /** 重复获得时折算的金币 */
  duplicateCoins: number;
  /** 首次发现额外奖励金币 */
  firstBonus: number;
  art: JungleTreasureArt;
  intro: string;
}

export interface JungleAnimalDef {
  id: JungleAnimalId;
  name: string;
  /** 主要所属区域 */
  region: number;
  /** 允许出现的区域（地点限制的上层） */
  allowedRegions: number[];
  art: JungleAnimalArt;
  intro: string;
}

export interface JungleSpotDef {
  id: string;
  region: number;
  name: string;
  art: JungleSpotArt;
  intro: string;
  /** 该地点额外可能出现的动物（与动物 allowedRegions 取交集） */
  animals: JungleAnimalId[];
}

export interface JungleRegionDef {
  id: number;
  name: string;
  subtitle: string;
  /** 每关首通金币 */
  coinsPerLevel: number;
  rewardId: string;
  rewardLabel: string;
  medal: string;
  /** 区域地图配色（SVG 兜底背景） */
  sky: string;
  leaf: string;
  ground: string;
  /** 区域场景插画（探险小女孩主题，WebP） */
  image: string;
}

export interface JungleRecord {
  count: number;
  firstFoundAt: number;
}

/** 探索待结算事务：先落盘，动画/刷新都不改变奖励 */
export interface JunglePendingExploration {
  explorationId: string;
  spotId: string;
  region: number;
  rewardType: JungleRewardType;
  treasureId: string | null;
  rarity: JungleRarity | null;
  animalId: JungleAnimalId | null;
  coins: number;
  pity: 'epic' | 'legendary' | null;
  createdAt: number;
  committed: boolean;
}

export interface JungleLogEntry {
  time: number;
  region: number;
  spotId: string;
  rewardType: JungleRewardType;
  treasureId: string | null;
  animalId: JungleAnimalId | null;
  coins: number;
}

export interface JungleProgress {
  version: number;
  /** 关卡键 j-1 ... j-50 */
  completedLevels: string[];
  bestStars: Record<string, number>;
  /** 未使用的探险机会 */
  explorationTokens: number;
  /** 总探索次数 */
  totalExplorations: number;
  /** 地点探索次数：地点可反复选，不永久关闭 */
  spots: Record<string, number>;
  treasureCollection: Record<string, JungleRecord>;
  animals: Partial<Record<JungleAnimalId, JungleRecord>>;
  /** 洗牌袋：键 `${region}:${rarity}` */
  treasureBags: Record<string, string[]>;
  /** 连续未出史诗及以上的次数（仅抽宝物时更新） */
  noEpicStreak: number;
  /** 连续未出传说的次数（仅抽宝物时更新） */
  noLegendaryStreak: number;
  /** 已领取的成就/阶段奖励一次性标记 */
  claimedRewards: string[];
  /** 区域勋章 */
  medals: string[];
  /** 已获得的称号 */
  titles: string[];
  /** 探险历史，保留最近 50 条 */
  log: JungleLogEntry[];
  pendingExploration: JunglePendingExploration | null;
  /** 通关幂等快照，带 jungle: 前缀，保留最近 30 条 */
  challengeIds: string[];
  /** 低龄模式：乘除降级为加减，默认 true */
  lowAgeMode: boolean;
  /** 星星兑换超级惊喜的累计次数，用于递增兑换价格 */
  superSurpriseCount: number;
  /** 星星兑换上古神兽的累计次数，用于递增兑换价格 */
  beastExchangeCount: number;
}

export type JungleBlueprintType =
  | 'calc' | 'compare' | 'sequence' | 'word' | 'fill'
  | 'mulConcept' | 'average' | 'division' | 'logic' | 'multiStep' | 'chainMix' | 'lowAgeCalc';

export interface JungleBlueprint {
  type: JungleBlueprintType;
  knowledgePoint: KnowledgePoint;
  op?: string;
  max?: number;
  theme?: 'forest' | 'waterfall' | 'swamp' | 'ruins' | 'temple';
}

export interface JungleLevelConfig {
  id: number;
  region: number;
  name: string;
  effortTier: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  mappedDifficulty: DifficultyLevel;
  blueprints: [JungleBlueprint, JungleBlueprint, JungleBlueprint, JungleBlueprint, JungleBlueprint];
}

export interface JungleCompletionResult {
  applied: boolean;
  coins: number;
  stars: number;
  tokenGranted: boolean;
  carrots: number;
}

export interface JungleExplorationResult {
  explorationId: string;
  spotId: string;
  region: number;
  rewardType: JungleRewardType;
  treasureId: string | null;
  treasureName: string;
  rarity: JungleRarity | null;
  animalId: JungleAnimalId | null;
  animalFirst: boolean;
  coins: number;
  /** 抽奖命中的保底类型 */
  pity: 'epic' | 'legendary' | null;
  firstDiscovery: boolean;
  convertedCoins: number;
  /** 本次新领取的成就 id */
  unlockedRewards: string[];
  /** 是否为星星兑换的超级惊喜：必出史诗及以上并附大额金币 */
  superSurprise?: boolean;
  /** 是否为星星兑换的上古神兽：必出神兽宝物并附超大额金币 */
  mythicBeast?: boolean;
}
