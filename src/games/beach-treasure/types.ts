import type { DifficultyLevel, KnowledgePoint } from '../../core/types';

/** 游戏场景标识：数字过河 / 沙滩挖宝 / 丛林探险 / 海底探险 */
export type SceneId = 'river' | 'beach' | 'jungle' | 'ocean';

/** 沙坑状态：已选只存在 UI 瞬时态，落盘时只有 available/digging/dug/reward-revealed */
export type PitState = 'available' | 'selected' | 'digging' | 'dug' | 'reward-revealed';

export type Rarity = 'common' | 'rare' | 'epic' | 'legendary';

/** 每件宝物的独立图标标识，一一对应，杜绝共用 */
export type TreasureArt =
  | 'shell' | 'coin' | 'smallPearl' | 'starfish' | 'seaGlass' | 'crab' | 'turtle'
  | 'silverCoin' | 'colorfulPearl' | 'pirateCoin' | 'dolphin' | 'jellyfish' | 'magicPearl'
  | 'compass' | 'oldKey' | 'rainbowGem' | 'oceanBadge' | 'octopus' | 'seahorse' | 'mysteriousKey'
  | 'legendaryGem' | 'goldenCrown' | 'pirateKingTreasure' | 'whale';

export interface TreasureDef {
  id: string;
  name: string;
  rarity: Rarity;
  /** 挖到后折算的金币区间；特殊收藏品可为 [0,0] */
  coins: [number, number];
  /** 图鉴首次发现奖励金币 */
  firstBonus: number;
  art: TreasureArt;
  special?: boolean;
}

export interface TreasureRoll {
  def: TreasureDef;
  rarity: Rarity;
  coins: number;
  pityTriggered: boolean;
}

export interface TreasureRecord {
  count: number;
  firstFoundAt: number;
}

export interface PendingDig {
  tokenId: string;
  pitId: string;
  treasureId: string;
  rarity: Rarity;
  coins: number;
  pityTriggered: boolean;
  createdAt: number;
  committed: boolean;
}

export interface BeachProgress {
  version: number;
  /** 沙滩关卡键：b-1 ... b-50，与数字过河的 level-stage 键完全隔离 */
  completedLevels: string[];
  bestStars: Record<string, number>;
  /** 未使用的挖宝机会 */
  digTokens: number;
  /** A1..A10、B1..E10 */
  pits: Record<string, PitState>;
  treasureCollection: Record<string, TreasureRecord>;
  /** 已发放的区域奖励 id，保证幂等 */
  regionRewards: string[];
  /** 连续未出稀有及以上宝物的次数 */
  noRareStreak: number;
  /**
   * 宝物轮转袋：键为 `${region}:${rarity}`，值为该池尚未抽出的宝物 id 队列。
   * 抽空后重新洗牌，保证同一稀有度内短期不重复、长期概率不变。
   */
  treasureBags: Record<string, string[]>;
  /** 挖掘中断恢复用；提交后立即清空 */
  pendingDig: PendingDig | null;
  /** 沙滩侧幂等快照，带 beach: 前缀，只保留最近 30 条 */
  challengeIds: string[];
  /** 低龄模式：出题时把乘除降级为加减。默认 true，旧档缺失时按 true 处理 */
  lowAgeMode: boolean;
}

export type BlueprintType =
  | 'calc' | 'compare' | 'sequence' | 'word' | 'fill'
  | 'mulConcept' | 'average' | 'division' | 'logic' | 'multiStep'
  | 'chainMix' | 'lowAgeCalc';

export interface BeachBlueprint {
  type: BlueprintType;
  knowledgePoint: KnowledgePoint;
  /** calc/除法题的模板提示，如 'add20Carry'、'5x' */
  op?: string;
  max?: number;
  /** 应用题/规律题的情境标签 */
  theme?: 'shell' | 'pearl' | 'pirate' | 'coral' | 'treasure';
}

export interface BeachLevelConfig {
  id: number;
  region: number;
  name: string;
  effortTier: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  /** 供限时、连对、胡萝卜奖励矩阵使用的既有难度映射 */
  mappedDifficulty: DifficultyLevel;
  blueprints: [BeachBlueprint, BeachBlueprint, BeachBlueprint, BeachBlueprint, BeachBlueprint];
}

export interface RegionConfig {
  id: number;
  name: string;
  subtitle: string;
  coinsPerLevel: number;
  treasures: string[];
  rewardId: string;
  rewardLabel: string;
  sky: string;
  sand: string;
  sea: string;
}

export interface DigCommitResult {
  committed: boolean;
  pitId: string;
  treasureId: string;
  rarity: Rarity;
  coins: number;
  firstDiscovery: boolean;
  convertedCoins: number;
  /** 本坑挖完后刚好完成区域时发放的奖励 id */
  regionReward?: string;
}
