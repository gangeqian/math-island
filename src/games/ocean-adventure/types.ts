import type { DifficultyLevel, KnowledgePoint } from '../../core/types';

/** 海底探险场景标识。仅 4 档稀有度，无神话档（神话档只在丛林星星商店出现）。 */
export type OceanRarity = 'common' | 'rare' | 'epic' | 'legendary';

/** 奖励大类：先抽大类，再抽宝物稀有度，两阶段互不干扰 */
export type OceanRewardType = 'creature' | 'treasure' | 'rareTreasure' | 'coins';

/** 宝物分类：海洋收藏品 / 沉船遗物 */
export type OceanTreasureCategory = 'nature' | 'ancient';

/** 首期 8 种海洋生物 */
export type OceanCreatureId =
  | 'clownfish' | 'turtle' | 'octopus' | 'jellyfish'
  | 'dolphin' | 'seahorse' | 'hermit' | 'whale';

/** 约 20 件宝物各自的独立图标标识（海洋主题命名） */
export type OceanTreasureArt =
  | 'pearl' | 'shell' | 'starfish' | 'seaglass' | 'coral' | 'driftwood'
  | 'conch' | 'goldenSeahorse' | 'compass' | 'bottle' | 'amber' | 'moonPearl'
  | 'treasureChest' | 'anchor' | 'abyssCrystal' | 'coralCrown' | 'trident'
  | 'mermaidGem' | 'krakenEye' | 'abyssScepter';

export type OceanCreatureArt = OceanCreatureId;

/** 潜水地点场景元素画法 */
export type OceanSpotArt =
  | 'sandyBay' | 'coralGarden' | 'shipwreck' | 'deepCave' | 'trench'
  | 'kelpForest' | 'bubbleReef' | 'sunkenAnchor' | 'jellyGrove' | 'sunbeam'
  | 'seashellBed' | 'hiddenWreck' | 'abyssGate' | 'crystalCluster';

export interface OceanTreasureDef {
  id: string;
  name: string;
  category: OceanTreasureCategory;
  rarity: OceanRarity;
  /** 所属区域 1~5 */
  region: number;
  /** 重复获得时折算的金币 */
  duplicateCoins: number;
  /** 首次发现额外奖励金币 */
  firstBonus: number;
  art: OceanTreasureArt;
  intro: string;
}

export interface OceanCreatureDef {
  id: OceanCreatureId;
  name: string;
  /** 主要所属区域 */
  region: number;
  /** 允许出现的区域（地点限制的上层） */
  allowedRegions: number[];
  art: OceanCreatureArt;
  intro: string;
}

export interface OceanSpotDef {
  id: string;
  region: number;
  name: string;
  art: OceanSpotArt;
  intro: string;
  /** 该地点额外可能出现的生物（与生物 allowedRegions 取交集） */
  creatures: OceanCreatureId[];
}

export interface OceanRegionDef {
  id: number;
  name: string;
  subtitle: string;
  /** 每关首通金币 */
  coinsPerLevel: number;
  rewardId: string;
  rewardLabel: string;
  medal: string;
  /** 区域地图配色（海水配色，SVG 兜底背景） */
  sky: string;
  leaf: string;
  ground: string;
}

export interface OceanRecord {
  count: number;
  firstFoundAt: number;
}

/** 潜水待结算事务：先落盘，动画/刷新都不改变奖励 */
export interface OceanPendingDive {
  diveId: string;
  spotId: string;
  region: number;
  rewardType: OceanRewardType;
  treasureId: string | null;
  rarity: OceanRarity | null;
  creatureId: OceanCreatureId | null;
  coins: number;
  pity: 'epic' | 'legendary' | null;
  createdAt: number;
  committed: boolean;
}

export interface OceanLogEntry {
  time: number;
  region: number;
  spotId: string;
  rewardType: OceanRewardType;
  treasureId: string | null;
  creatureId: OceanCreatureId | null;
  coins: number;
}

export interface OceanProgress {
  version: number;
  /** 关卡键 o-1 ... o-50 */
  completedLevels: string[];
  bestStars: Record<string, number>;
  /** 未使用的潜水机会 */
  diveTokens: number;
  /** 总潜水次数 */
  totalDives: number;
  /** 地点潜水次数：地点可反复选，不永久关闭 */
  spots: Record<string, number>;
  treasureCollection: Record<string, OceanRecord>;
  creatures: Partial<Record<OceanCreatureId, OceanRecord>>;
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
  /** 潜水历史，保留最近 50 条 */
  log: OceanLogEntry[];
  pendingDive: OceanPendingDive | null;
  /** 通关幂等快照，带 ocean: 前缀，保留最近 30 条 */
  challengeIds: string[];
  /** 低龄模式：乘除降级为加减，默认 true */
  lowAgeMode: boolean;
  /** 贝壳币余额：潜水获得，用于兜底确定性兑换宝物 */
  shellCoins: number;
  /** 贝壳币兑换宝物的累计次数 */
  exchangeCount: number;
}

export type OceanBlueprintType =
  | 'calc' | 'compare' | 'sequence' | 'word' | 'fill'
  | 'mulConcept' | 'average' | 'division' | 'logic' | 'multiStep' | 'chainMix' | 'lowAgeCalc';

export interface OceanBlueprint {
  type: OceanBlueprintType;
  knowledgePoint: KnowledgePoint;
  op?: string;
  max?: number;
  theme?: 'bay' | 'reef' | 'wreck' | 'deep' | 'trench';
}

export interface OceanLevelConfig {
  id: number;
  region: number;
  name: string;
  effortTier: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  mappedDifficulty: DifficultyLevel;
  blueprints: [OceanBlueprint, OceanBlueprint, OceanBlueprint, OceanBlueprint, OceanBlueprint];
}

export interface OceanCompletionResult {
  applied: boolean;
  coins: number;
  stars: number;
  tokenGranted: boolean;
  carrots: number;
}

export interface OceanExplorationResult {
  diveId: string;
  spotId: string;
  region: number;
  rewardType: OceanRewardType;
  treasureId: string | null;
  treasureName: string;
  rarity: OceanRarity | null;
  creatureId: OceanCreatureId | null;
  creatureFirst: boolean;
  coins: number;
  /** 抽奖命中的保底类型 */
  pity: 'epic' | 'legendary' | null;
  firstDiscovery: boolean;
  convertedCoins: number;
  /** 本次新领取的成就 id */
  unlockedRewards: string[];
  /** 本次潜水获得的贝壳币 */
  shellCoins?: number;
  /** 是否为贝壳币兜底兑换：必得指定宝物 */
  shellExchange?: boolean;
}
