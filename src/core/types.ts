export type DifficultyLevel =
  | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8
  | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20;

/** 加减乘除四种运算符，低难度只用加减，高难度逐步引入乘除 */
export type Operator = '+' | '-' | '×' | '÷';

/** 小兔子造型：前五款是免费基本款，后八款是需用金币或胡萝卜购买的小动物造型 */
export type RabbitStyle =
  | 'snow' | 'cream' | 'tea' | 'gray' | 'milk'
  | 'bear' | 'fox' | 'panda' | 'tiger' | 'penguin' | 'unicorn'
  | 'labubu' | 'mengke' | 'dino' | 'explorer' | 'girl';

/** 购买造型时使用的货币 */
export type PurchaseCurrency = 'coins' | 'carrots';

/** 六种水果，花金币购买后吃掉点亮图鉴 */
export type FruitId = 'apple' | 'banana' | 'grape' | 'strawberry' | 'orange' | 'watermelon';

/** 河边加油的小动物朋友 */
export type AnimalId = 'bear' | 'fox' | 'deer' | 'squirrel' | 'rabbit' | 'frog' | 'duck' | 'owl';

/** 饰品可穿戴的部位。同一部位只保留一件，新选中的会替换旧的。 */
export type AccessorySlot =
  | 'hat' | 'clothes' | 'pants' | 'skirt' | 'shoes'
  | 'bowtie' | 'glasses' | 'backpack'
  | 'crown' | 'necklace' | 'hairpin' | 'handbag' | 'braid'
  | 'headband' | 'scarf' | 'gloves';

/** 速度档：相对本难度阈值分为从容、普通、快速三档 */
export type SpeedTier = 'relaxed' | 'normal' | 'fast';

/** 一次通关的胡萝卜奖励快照，用于幂等与追溯 */
export interface RewardSnapshot {
  challengeId: string;
  algorithmVersion: number;
  level: DifficultyLevel;
  totalActiveAnswerSeconds: number;
  questionCount: number;
  rewardSeconds: number;
  speedTier: SpeedTier;
  rangeMin: number;
  rangeMax: number;
  carrots: number;
  /** 本次因答错跳题扣掉的胡萝卜数，旧快照没有该字段 */
  wrongPenalty?: number;
  /** 本次因答错跳题扣掉的金币数，旧快照没有该字段 */
  coinPenalty?: number;
}

/** 饰品配色：main 主色、dark 描边色、light 高光色 */
export interface AccessoryColor {
  name: string;
  main: string;
  dark: string;
  light: string;
}

/** 已穿戴在兔子身上的一件饰品 */
export interface EquippedAccessory {
  slot: AccessorySlot;
  colorName: string;
  label: string;
}

/** 宝箱开出的一件可选饰品 */
export interface ChestOption {
  slot: AccessorySlot;
  colorName: string;
  label: string;
}

/** 各部位当前穿戴情况，未穿戴的部位缺省 */
export type Outfit = Partial<Record<AccessorySlot, EquippedAccessory>>;

export type KnowledgePoint =
  | 'add10'
  | 'sub10'
  | 'add20NoCarry'
  | 'sub20NoBorrow'
  | 'add20Carry'
  | 'sub20Borrow'
  | 'chain10'
  | 'chain20'
  // 以下为进阶关卡知识点
  | 'add30' | 'sub30'          // 30 以内两数加减
  | 'add50' | 'sub50'          // 50 以内两数加减
  | 'add100' | 'sub100'        // 100 以内两数加减
  | 'chain40'                   // 40 以内三数连加减
  | 'chain100'                  // 100 以内三数连加减
  | 'mul6'                      // 6 以内两数乘法
  | 'mul10'                     // 10 以内两数乘法
  | 'mulAddSub100'              // 10 以内乘法结果加减一个 100 以内数
  | 'div100'                    // 100 以内整除
  | 'mulDiv'                    // 10 以内两数乘积再整除某数
  | 'mixSimple'                 // 简单三数四则混合（乘数、除数均不超过 10，先乘除后加减）
  | 'mix200'                    // 200 以内三数加减乘除混合（先乘除后加减）
  // 沙滩挖宝新增知识点：与数字过河的 22 项共存，旧档迁移时自动补 0
  | 'beachCompare'              // 数字大小比较
  | 'beachSequence'             // 数字顺序与规律
  | 'beachWord'                 // 情境应用题
  | 'beachFill'                 // 算式填空
  | 'beachMulConcept'           // 乘法概念（几个几相加）
  | 'beachAverage'              // 平均分概念
  | 'beachDivision'             // 整除入门
  | 'beachLogic'                // 规律与逻辑推理
  | 'beachMultiStep'            // 多步骤综合应用
  | 'beachChainMix'             // 低龄模式：三个数加减混合（两步）
  // 丛林探险新增知识点：与前面共存，旧档迁移时自动补 0
  | 'jungleCompare' | 'jungleSequence' | 'jungleWord' | 'jungleFill'
  | 'jungleLogic' | 'jungleMultiStep' | 'jungleChainMix' | 'jungleMulConcept'
  | 'jungleAverage' | 'jungleDivision'
  // 海底探险新增知识点：与前面共存，旧档迁移时自动补 0
  | 'oceanCompare' | 'oceanSequence' | 'oceanWord' | 'oceanFill'
  | 'oceanLogic' | 'oceanMultiStep' | 'oceanChainMix' | 'oceanMulConcept'
  | 'oceanAverage' | 'oceanDivision';

export type HintVisualType = 'objects' | 'tenFrame' | 'decompose' | 'chain';

export interface HintVisual {
  type: HintVisualType;
  groups?: { count: number; label: string; tone: 'apple' | 'ball' | 'carrot' }[];
  frames?: {
    first: number;
    second: number;
    takeAway?: number;
    label: string;
  };
  parts?: { value: number; label: string }[];
  chain?: { steps: { expression: string; result: number }[] };
}

export interface QuestionHint {
  title: string;
  steps: string[];
  visual: HintVisual;
}

export interface Question {
  id: string;
  operandA: number;
  operandB: number;
  operator: Operator;
  /** 第三个操作数，仅三数连加减题目使用。 */
  operandC?: number;
  /** 第二个运算符，仅三数连加减题目使用。 */
  operator2?: Operator;
  /** 前两步的中间结果，仅三数连加减题目使用。 */
  intermediate?: number;
  expression: string;
  answer: number;
  options: number[];
  difficulty: DifficultyLevel;
  knowledgePoint: KnowledgePoint;
  hint: QuestionHint;
  /** 沙滩应用题题干；数字过河题目没有该字段，面板会按需渲染 */
  prompt?: string;
  /** 题目蓝图标识，便于校验与去重 */
  blueprintId?: string;
  /** 题目所属场景，缺省为数字过河 */
  scene?: 'river' | 'beach' | 'jungle' | 'ocean';
}

export interface RandomSource {
  next(): number;
}

export interface LevelConfig {
  level: DifficultyLevel;
  name: string;
  shortName: string;
  description: string;
  example: string;
}

export interface QuestionAttempt {
  questionId: string;
  knowledgePoint: KnowledgePoint;
  firstTryCorrect: boolean;
  wrongCount: number;
  usedHint: boolean;
  /** 倒计时结束仍未作答，本题不发金币 */
  timedOut?: boolean;
  /** 同一题答错两次被跳过，本题不发金币 */
  skipped?: boolean;
  difficulty: DifficultyLevel;
  expression: string;
  answer: number;
  timestamp: number;
}

export interface LevelResult {
  level: DifficultyLevel;
  stage: number;
  totalQuestions: number;
  firstTryCorrect: number;
  wrongCount: number;
  stars: number;
  coinsEarned: number;
  firstCompletion: boolean;
  durationMs: number;
  attempts: QuestionAttempt[];
}

export interface KnowledgeStat {
  point: KnowledgePoint;
  label: string;
  total: number;
  firstTryCorrect: number;
  accuracy: number;
}

export interface LearningRecord {
  version: number;
  totalCoins: number;
  /** 当前胡萝卜余额，买造型会扣减；宝箱进度不看这个字段 */
  totalCarrots: number;
  /** 累计获得的胡萝卜总量，只增不减，专用于宝箱里程碑判定 */
  lifetimeCarrots: number;
  /** 已开启的宝箱数，累计胡萝卜每满 100 根可开一个 */
  openedChests: number;
  /** 兔子当前造型，五款基本款全解锁，购买款需先解锁 */
  rabbitStyle: RabbitStyle;
  /** 已购买解锁的非基本款造型，基本款不存入此列表 */
  unlockedStyles: RabbitStyle[];
  /** 兔子当前穿戴的饰品，按部位保存 */
  outfit: Outfit;
  /** 已拥有的饰品列表（衣橱），按部位+颜色去重；当前穿戴是其中一部分 */
  ownedAccessories: EquippedAccessory[];
  /** 已认识动物的种类图鉴，去重，用于主页里 8 种的收集进度 */
  unlockedAnimals: AnimalId[];
  /** 站在河边的动物队列，可重复，最多 20 只，超出淘汰最早的一只 */
  cheeringAnimals: AnimalId[];
  /** 当前连续答对题数，答错清零；达到难度门槛时认识一只新动物并清零 */
  correctStreak: number;
  /** 最近吃下的水果，兔子本体毛色随它改变；null 为原本造型色 */
  rabbitTint: FruitId | null;
  /** 已吃过水果的图鉴，按水果种类累计次数 */
  fruitCollection: Partial<Record<FruitId, number>>;
  /** 累计吃掉的水果数，决定聪明值与称号 */
  eatenFruitCount: number;
  /** 已发放奖励快照，challengeId 幂等；仅保留最近若干条 */
  rewardSnapshots: RewardSnapshot[];
  /** 最近一次通关的 challengeId，用于重复结算幂等判断 */
  lastChallengeId: string;
  /** 累计有效答题时长（毫秒），只统计可交互提交，排除动画/提示/暂停/后台 */
  totalActiveAnswerMs: number;
  /** 累计有效提交次数，用于学习报告的平均有效提交耗时 */
  validSubmissionCount: number;
  /** 累计关卡重来次数（答错回退次数） */
  levelRestarts: number;
  completedLevels: string[];
  bestStars: Record<string, number>;
  currentDifficulty: DifficultyLevel;
  /** 数字过河每关题量，5 或 10 */
  questionCount: 5 | 10;
  /** 沙滩挖宝每关题量，10 或 20；旧档缺失按 10 处理 */
  beachQuestionCount: 10 | 20;
  /** 丛林探险每关题量，10 或 20；旧档缺失按 10 处理 */
  jungleQuestionCount: 10 | 20;
  /** 海底探险每关题量，10 或 20；旧档缺失按 10 处理 */
  oceanQuestionCount: 10 | 20;
  /** 星星余额：通关按评星累积，可在星星商店兑换超级惊喜 */
  starBalance: number;
  /** 是否开启每题倒计时，默认关闭；关闭后不限时也不会触发超时惩罚 */
  timerEnabled: boolean;
  soundEnabled: boolean;
  reducedMotion: boolean;
  totalQuestions: number;
  totalFirstTryCorrect: number;
  totalWrong: number;
  totalDurationMs: number;
  knowledgeStats: Record<KnowledgePoint, { total: number; firstTryCorrect: number }>;
  wrongBook: {
    expression: string;
    answer: number;
    /** 用户当时答错的那个数；旧存档没有该字段，展示时优雅降级 */
    wrongAnswer?: number;
    knowledgePoint: KnowledgePoint;
    timestamp: number;
  }[];
  lastStudyDate: string;
  /** 沙滩挖宝进度：第二场景独立命名空间，旧存档缺字段时自动补默认值 */
  beachProgress?: import('../games/beach-treasure/types').BeachProgress;
  /** 丛林探险进度：第三场景独立命名空间，旧存档缺字段时自动补默认值 */
  jungleProgress?: import('../games/jungle-adventure/types').JungleProgress;
  /** 海底探险进度：第四场景独立命名空间，旧存档缺字段时自动补默认值 */
  oceanProgress?: import('../games/ocean-adventure/types').OceanProgress;
}
