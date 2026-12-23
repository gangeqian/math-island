import type {
  DifficultyLevel,
  LearningRecord,
  QuestionAttempt,
  RandomSource,
  RewardSnapshot,
  SpeedTier,
} from '../core/types';
import { defaultRandom } from '../math/random';
import { evaluateStars } from '../math/statistics';
import { starCap } from './star-reward';
import { effortTierFor, EFFORT_TIERS, type EffortTier } from '../math/difficulty';

export function levelKey(level: number, stage: number): string {
  return `${level}-${stage}`;
}

export function isFirstCompletion(record: LearningRecord, level: number, stage: number): boolean {
  return !record.completedLevels.includes(levelKey(level, stage));
}

export const FIRST_COMPLETION_BONUS = 5;
/** 答对一题的金币，与计时器里的常量保持一致 */
export const COINS_PER_QUESTION = 3;

export function calculateCoins(totalQuestions: number, firstCompletion: boolean): number {
  return totalQuestions * COINS_PER_QUESTION + (firstCompletion ? FIRST_COMPLETION_BONUS : 0);
}

/** 奖励算法版本，写入快照，便于以后调整矩阵时区分历史奖励。V7 起按认知难度档位标定 */
export const REWARD_ALGORITHM_VERSION = 7;

/** 温和惩罚：每跳过一题额外扣 2 枚金币，胡萝卜每跳过一题扣 1 根 */
export const COIN_PENALTY_PER_WRONG = 2;
export const CARROT_PENALTY_PER_WRONG = 1;

/** 每题有效通关平均耗时的速度档阈值，按认知难度档位分组（秒）。越简单要求越快 */
export interface SpeedThreshold {
  fastMax: number;
  normalMax: number;
}

export const SPEED_THRESHOLDS: Record<string, SpeedThreshold> = {
  '1-2': { fastMax: 2.5, normalMax: 5 },
  '3-4': { fastMax: 3.5, normalMax: 7 },
  '5-6': { fastMax: 5, normalMax: 10 },
  '7-8': { fastMax: 9, normalMax: 16 },
};

/** 奖励矩阵：[min, max] 闭区间，从容/普通/快速三档 */
export interface CarrotRange {
  min: number;
  max: number;
}

/**
 * 按认知难度档位标定的奖励矩阵。第 1 档最难拿 1～2 根，第 8 档最快能拿 15 根。
 * 乘法这类机械记忆题落在低档，除法、乘除混合、四则混合这类多步题落在高档。
 */
export const EFFORT_REWARD_MATRIX: Record<EffortTier, Record<SpeedTier, CarrotRange>> = {
  1: { relaxed: { min: 1, max: 1 }, normal: { min: 1, max: 2 }, fast: { min: 2, max: 2 } },
  2: { relaxed: { min: 1, max: 2 }, normal: { min: 2, max: 2 }, fast: { min: 2, max: 3 } },
  3: { relaxed: { min: 2, max: 3 }, normal: { min: 3, max: 3 }, fast: { min: 3, max: 4 } },
  4: { relaxed: { min: 3, max: 4 }, normal: { min: 4, max: 5 }, fast: { min: 5, max: 6 } },
  5: { relaxed: { min: 4, max: 5 }, normal: { min: 5, max: 6 }, fast: { min: 6, max: 7 } },
  6: { relaxed: { min: 5, max: 7 }, normal: { min: 7, max: 9 }, fast: { min: 9, max: 10 } },
  7: { relaxed: { min: 8, max: 10 }, normal: { min: 10, max: 12 }, fast: { min: 12, max: 13 } },
  8: { relaxed: { min: 10, max: 12 }, normal: { min: 12, max: 14 }, fast: { min: 14, max: 15 } },
};

/** 关卡实际使用的奖励矩阵，按关卡的认知档位查表；对外接口保持 level 索引不变 */
export const REWARD_MATRIX: Record<DifficultyLevel, Record<SpeedTier, CarrotRange>> =
  Object.fromEntries(
    ([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20] as DifficultyLevel[])
      .map((level) => [level, EFFORT_REWARD_MATRIX[effortTierFor(level)]]),
  ) as Record<DifficultyLevel, Record<SpeedTier, CarrotRange>>;

const SPEED_TIERS: SpeedTier[] = ['relaxed', 'normal', 'fast'];

export const SPEED_TIER_LABELS: Record<SpeedTier, string> = {
  relaxed: '从容档',
  normal: '普通档',
  fast: '快速档',
};

function thresholdFor(level: DifficultyLevel): SpeedThreshold {
  const tier = effortTierFor(level);
  if (tier <= 2) return SPEED_THRESHOLDS['1-2'];
  if (tier <= 4) return SPEED_THRESHOLDS['3-4'];
  if (tier <= 6) return SPEED_THRESHOLDS['5-6'];
  return SPEED_THRESHOLDS['7-8'];
}

/** 按难度阈值判定速度档：小于 fastMax 为快速，小于 normalMax 为普通，否则从容 */
export function speedTierFor(level: DifficultyLevel, rewardSeconds: number): SpeedTier {
  const threshold = thresholdFor(level);
  const seconds = Number.isFinite(rewardSeconds) ? Math.max(0, rewardSeconds) : Infinity;
  if (seconds < threshold.fastMax) return 'fast';
  if (seconds < threshold.normalMax) return 'normal';
  return 'relaxed';
}

/** 配置合法性校验：区间在 1～15、上下限有序、认知档位与速度升级不降低期望 */
export function validateRewardMatrix(): boolean {
  for (const effort of EFFORT_TIERS) {
    let prevMax = 0;
    for (const tier of SPEED_TIERS) {
      const range = EFFORT_REWARD_MATRIX[effort][tier];
      if (range.min < 1 || range.max > 15 || range.min > range.max) return false;
      if (range.min < prevMax) return false;
      prevMax = range.max;
    }
    if (effort > 1) {
      const prev = EFFORT_REWARD_MATRIX[(effort - 1) as EffortTier];
      for (const tier of SPEED_TIERS) {
        if (EFFORT_REWARD_MATRIX[effort][tier].min < prev[tier].min) return false;
        if (EFFORT_REWARD_MATRIX[effort][tier].max < prev[tier].max) return false;
      }
    }
  }
  // 关卡必须引用自身认知档位的区间
  const levels = Array.from({ length: 20 }, (_, i) => (i + 1) as DifficultyLevel);
  for (const level of levels) {
    const expected = EFFORT_REWARD_MATRIX[effortTierFor(level)];
    for (const tier of SPEED_TIERS) {
      if (REWARD_MATRIX[level][tier].min !== expected[tier].min) return false;
      if (REWARD_MATRIX[level][tier].max !== expected[tier].max) return false;
    }
  }
  return true;
}

export interface CarrotReward {
  count: number;
  level: DifficultyLevel;
  speedTier: SpeedTier;
  rewardSeconds: number;
  totalActiveAnswerSeconds: number;
  questionCount: number;
  range: CarrotRange;
  /** 惩罚前的原始胡萝卜数 */
  baseCount: number;
  /** 因答错跳题扣掉的胡萝卜数 */
  wrongPenalty: number;
}

/**
 * 奖励：先由实际数学难度与有效通关速度决定基础值，再扣错题惩罚。
 * rewardSeconds = totalActiveAnswerMs / 1000 / questionCount，分母固定为必答题数。
 * N = min + floor(rng() * (max - min + 1))，等概率取整。
 * 错题惩罚：每跳过一题扣 1 根，但无论如何至少保留 1 根。
 */
export function calculateCarrotReward(
  level: DifficultyLevel,
  totalActiveAnswerMs: number,
  questionCount: number,
  rng: RandomSource = defaultRandom,
  wrongCount = 0,
): CarrotReward {
  const safeCount = Math.max(1, questionCount);
  const totalSeconds = Math.max(0, totalActiveAnswerMs) / 1000;
  const rewardSeconds = totalSeconds / safeCount;
  const speedTier = speedTierFor(level, rewardSeconds);
  const range = REWARD_MATRIX[level][speedTier];
  const raw = rng.next();
  const roll = Number.isFinite(raw) ? Math.min(Math.max(raw, 0), 0.999999) : 0;
  const rolled = range.min + Math.floor(roll * (range.max - range.min + 1));
  const baseCount = Math.min(15, Math.max(1, rolled));
  const safeWrong = Math.max(0, Math.floor(wrongCount));
  // 惩罚不能超过 baseCount - 1，保证至少留一根
  const wrongPenalty = Math.min(safeWrong * CARROT_PENALTY_PER_WRONG, baseCount - 1);
  const count = baseCount - wrongPenalty;
  return {
    count,
    level,
    speedTier,
    rewardSeconds: Math.round(rewardSeconds * 10) / 10,
    totalActiveAnswerSeconds: Math.round(totalSeconds * 10) / 10,
    questionCount: safeCount,
    range,
    baseCount,
    wrongPenalty,
  };
}

export interface LevelSummary {
  challengeId: string;
  stars: number;
  coinsEarned: number;
  firstCompletion: boolean;
  accuracy: number;
  carrots: CarrotReward;
  snapshot: RewardSnapshot;
  /** 本关因答错扣掉的金币数 */
  coinPenalty: number;
  /** 本关答错跳过的题数，用于结算展示 */
  wrongSkipped: number;
  /** 本关答错过的题数，每题只计一次，是金币与胡萝卜惩罚的统一基数 */
  wrongAnswered: number;
}

/** 生成一个唯一挑战 id，用作奖励结算的幂等键 */
export function createChallengeId(rng: RandomSource = defaultRandom, now = Date.now()): string {
  const randomPart = Math.floor(rng.next() * 1_000_000).toString(36);
  return `${now.toString(36)}-${randomPart}`;
}

export function summarizeLevel(
  record: LearningRecord,
  level: DifficultyLevel,
  stage: number,
  attempts: QuestionAttempt[],
  challengeId: string,
  totalActiveAnswerMs: number,
  questionCount: number,
  rng: RandomSource = defaultRandom,
  submissionCount?: number,
  correctSubmissionCount?: number,
  wrongSkipped = 0,
  wrongAnswered = 0,
): LevelSummary {
  const firstTryCorrect = attempts.filter((attempt) => attempt.firstTryCorrect).length;
  const firstCompletion = isFirstCompletion(record, level, stage);
  // 星星用「全部有效提交准确率」（含重试），首次作答正确率另用于学习报告
  const totalSubmissions = submissionCount ?? attempts.length;
  const correctSubmissions = correctSubmissionCount ?? firstTryCorrect;
  const accuracy = totalSubmissions === 0 ? 0 : Math.round((correctSubmissions / totalSubmissions) * 100);
  const safeSkipped = Math.max(0, Math.floor(wrongSkipped));
  // 惩罚基数取答错过的题数，每题只扣一次；至少等于跳过数，兼容只传跳过数的旧调用
  const safeWrong = Math.max(safeSkipped, Math.max(0, Math.floor(wrongAnswered)));
  const carrots = calculateCarrotReward(level, totalActiveAnswerMs, questionCount, rng, safeWrong);
  // 金币惩罚：只冲抵本关答题所得，超时题与被跳过题不发金币，首次通关奖励不被扣，整关金币最低为 0
  const paidAttempts = attempts.filter((attempt) => !attempt.timedOut && !attempt.skipped);
  const answerCoins = paidAttempts.length * COINS_PER_QUESTION;
  const coinPenalty = Math.min(safeWrong * COIN_PENALTY_PER_WRONG, answerCoins);
  const snapshot: RewardSnapshot = {
    challengeId,
    algorithmVersion: REWARD_ALGORITHM_VERSION,
    level,
    totalActiveAnswerSeconds: carrots.totalActiveAnswerSeconds,
    questionCount,
    rewardSeconds: carrots.rewardSeconds,
    speedTier: carrots.speedTier,
    rangeMin: carrots.range.min,
    rangeMax: carrots.range.max,
    carrots: carrots.count,
    wrongPenalty: carrots.wrongPenalty,
    coinPenalty,
  };
  return {
    challengeId,
    stars: evaluateStars(correctSubmissions, totalSubmissions, starCap(level, questionCount)),
    // 超时题与跳过题不发金币，答错跳题另扣金币，首次通关奖励照常给
    coinsEarned: calculateCoins(paidAttempts.length, firstCompletion) - coinPenalty,
    firstCompletion,
    accuracy,
    carrots,
    snapshot,
    coinPenalty,
    wrongSkipped: safeSkipped,
    wrongAnswered: safeWrong,
  };
}

export function applyAttempt(record: LearningRecord, attempt: QuestionAttempt): void {
  record.totalQuestions += 1;
  if (attempt.firstTryCorrect) {
    record.totalFirstTryCorrect += 1;
  } else {
    record.totalWrong += Math.max(1, attempt.wrongCount);
    // 同一道题若已由 recordWrongAnswer 记下答错的具体数值，这里要沿用最近一次的那个。
    // 否则这条结算记录会把答错值顶掉，错题本就只剩「当时答错了」而看不到数字。
    const existing = record.wrongBook.find((item) => item.expression === attempt.expression);
    record.wrongBook = record.wrongBook.filter((item) => item.expression !== attempt.expression);
    record.wrongBook.unshift({
      expression: attempt.expression,
      answer: attempt.answer,
      ...(typeof existing?.wrongAnswer === 'number' && Number.isFinite(existing.wrongAnswer)
        ? { wrongAnswer: existing.wrongAnswer }
        : {}),
      knowledgePoint: attempt.knowledgePoint,
      timestamp: attempt.timestamp,
    });
    record.wrongBook = record.wrongBook.slice(0, 30);
  }
  const stat = record.knowledgeStats[attempt.knowledgePoint];
  stat.total += 1;
  if (attempt.firstTryCorrect) stat.firstTryCorrect += 1;
  record.lastStudyDate = new Date().toISOString().slice(0, 10);
}

export interface CompletionResult {
  applied: boolean;
  summary: LevelSummary;
}

/**
 * 结算事务：以 challengeId 幂等。重复调用返回已有快照，不再发金币或胡萝卜。
 * 有效答题时长与提交次数在这里一次性写入，答错重来时不清零。
 */
export function applyLevelCompletion(
  record: LearningRecord,
  level: number,
  stage: number,
  summary: LevelSummary,
  activeAnswerMs: number,
  submissionCount: number,
): CompletionResult {
  const existing = record.rewardSnapshots.find((item) => item.challengeId === summary.challengeId);
  if (existing) {
    return { applied: false, summary: { ...summary, snapshot: existing, carrots: { ...summary.carrots, count: existing.carrots } } };
  }
  const key = levelKey(level, stage);
  if (!record.completedLevels.includes(key)) {
    record.completedLevels.push(key);
  }
  record.bestStars[key] = Math.max(record.bestStars[key] ?? 0, summary.stars);
  record.starBalance += summary.stars;
  record.totalCoins += summary.firstCompletion ? FIRST_COMPLETION_BONUS : 0;
  // 答题金币已实时发放，这里只扣回答错惩罚；惩罚上限是本关答题所得，不伤历史金币
  record.totalCoins = Math.max(0, record.totalCoins - summary.coinPenalty);
  record.totalCarrots += summary.carrots.count;
  // 累计值只增不减，即使余额被购买扣低，宝箱里程碑也不会倒退
  record.lifetimeCarrots += summary.carrots.count;
  record.totalActiveAnswerMs += Math.max(0, activeAnswerMs);
  record.validSubmissionCount += Math.max(0, submissionCount);
  record.lastChallengeId = summary.challengeId;
  record.rewardSnapshots.unshift(summary.snapshot);
  record.rewardSnapshots = record.rewardSnapshots.slice(0, 20);
  record.lastStudyDate = new Date().toISOString().slice(0, 10);
  return { applied: true, summary };
}

/** 学习报告：平均有效提交耗时 = 累计有效答题时长 / 有效提交次数 */
export function averageActiveSeconds(record: LearningRecord): number {
  if (record.validSubmissionCount <= 0) return 0;
  return Math.round((record.totalActiveAnswerMs / 1000 / record.validSubmissionCount) * 10) / 10;
}
