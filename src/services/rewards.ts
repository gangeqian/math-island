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

export function levelKey(level: number, stage: number): string {
  return `${level}-${stage}`;
}

export function isFirstCompletion(record: LearningRecord, level: number, stage: number): boolean {
  return !record.completedLevels.includes(levelKey(level, stage));
}

export const FIRST_COMPLETION_BONUS = 20;

export function calculateCoins(totalQuestions: number, firstCompletion: boolean): number {
  return totalQuestions * 10 + (firstCompletion ? FIRST_COMPLETION_BONUS : 0);
}

/** 奖励算法版本，写入快照，便于以后调整矩阵时区分历史奖励 */
export const REWARD_ALGORITHM_VERSION = 3;

/** 每题有效通关平均耗时的速度档阈值，按难度分组（秒） */
export interface SpeedThreshold {
  fastMax: number;
  normalMax: number;
}

export const SPEED_THRESHOLDS: Record<string, SpeedThreshold> = {
  '1-2': { fastMax: 2.5, normalMax: 5 },
  '3-6': { fastMax: 3.5, normalMax: 7 },
  '7-8': { fastMax: 5, normalMax: 10 },
};

/** 奖励矩阵：[min, max] 闭区间，从容/普通/快速三档 */
export interface CarrotRange {
  min: number;
  max: number;
}

export const REWARD_MATRIX: Record<DifficultyLevel, Record<SpeedTier, CarrotRange>> = {
  1: { relaxed: { min: 1, max: 1 }, normal: { min: 1, max: 2 }, fast: { min: 2, max: 2 } },
  2: { relaxed: { min: 1, max: 2 }, normal: { min: 2, max: 2 }, fast: { min: 2, max: 3 } },
  3: { relaxed: { min: 2, max: 3 }, normal: { min: 3, max: 3 }, fast: { min: 3, max: 4 } },
  4: { relaxed: { min: 3, max: 4 }, normal: { min: 4, max: 4 }, fast: { min: 4, max: 5 } },
  5: { relaxed: { min: 4, max: 5 }, normal: { min: 5, max: 5 }, fast: { min: 5, max: 6 } },
  6: { relaxed: { min: 5, max: 6 }, normal: { min: 6, max: 6 }, fast: { min: 6, max: 7 } },
  7: { relaxed: { min: 6, max: 7 }, normal: { min: 7, max: 8 }, fast: { min: 8, max: 9 } },
  8: { relaxed: { min: 7, max: 8 }, normal: { min: 8, max: 9 }, fast: { min: 9, max: 10 } },
};

const SPEED_TIERS: SpeedTier[] = ['relaxed', 'normal', 'fast'];

export const SPEED_TIER_LABELS: Record<SpeedTier, string> = {
  relaxed: '从容档',
  normal: '普通档',
  fast: '快速档',
};

function thresholdFor(level: DifficultyLevel): SpeedThreshold {
  if (level <= 2) return SPEED_THRESHOLDS['1-2'];
  if (level <= 6) return SPEED_THRESHOLDS['3-6'];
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

/** 配置合法性校验：区间在 1～10、上下限有序、难度与速度升级不降低期望 */
export function validateRewardMatrix(): boolean {
  for (const level of [1, 2, 3, 4, 5, 6, 7, 8] as DifficultyLevel[]) {
    let prevMax = 0;
    for (const tier of SPEED_TIERS) {
      const range = REWARD_MATRIX[level][tier];
      if (range.min < 1 || range.max > 10 || range.min > range.max) return false;
      if (range.min < prevMax) return false;
      prevMax = range.max;
    }
    if (level > 1) {
      const prev = REWARD_MATRIX[(level - 1) as DifficultyLevel];
      for (const tier of SPEED_TIERS) {
        if (REWARD_MATRIX[level][tier].min < prev[tier].min) return false;
        if (REWARD_MATRIX[level][tier].max < prev[tier].max) return false;
      }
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
}

/**
 * V1.3 奖励：只由实际数学难度与有效通关速度决定。
 * rewardSeconds = totalActiveAnswerMs / 1000 / questionCount，分母固定为必答题数。
 * N = min + floor(rng() * (max - min + 1))，等概率取整。
 */
export function calculateCarrotReward(
  level: DifficultyLevel,
  totalActiveAnswerMs: number,
  questionCount: number,
  rng: RandomSource = defaultRandom,
): CarrotReward {
  const safeCount = Math.max(1, questionCount);
  const totalSeconds = Math.max(0, totalActiveAnswerMs) / 1000;
  const rewardSeconds = totalSeconds / safeCount;
  const speedTier = speedTierFor(level, rewardSeconds);
  const range = REWARD_MATRIX[level][speedTier];
  const raw = rng.next();
  const roll = Number.isFinite(raw) ? Math.min(Math.max(raw, 0), 0.999999) : 0;
  const count = range.min + Math.floor(roll * (range.max - range.min + 1));
  return {
    count: Math.min(10, Math.max(1, count)),
    level,
    speedTier,
    rewardSeconds: Math.round(rewardSeconds * 10) / 10,
    totalActiveAnswerSeconds: Math.round(totalSeconds * 10) / 10,
    questionCount: safeCount,
    range,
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
): LevelSummary {
  const firstTryCorrect = attempts.filter((attempt) => attempt.firstTryCorrect).length;
  const firstCompletion = isFirstCompletion(record, level, stage);
  // 星星用「全部有效提交准确率」（含重试），首次作答正确率另用于学习报告
  const totalSubmissions = submissionCount ?? attempts.length;
  const correctSubmissions = correctSubmissionCount ?? firstTryCorrect;
  const accuracy = totalSubmissions === 0 ? 0 : Math.round((correctSubmissions / totalSubmissions) * 100);
  const carrots = calculateCarrotReward(level, totalActiveAnswerMs, questionCount, rng);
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
  };
  return {
    challengeId,
    stars: evaluateStars(correctSubmissions, totalSubmissions),
    // 超时题不发金币，首次通关奖励照常给
    coinsEarned: calculateCoins(attempts.filter((attempt) => !attempt.timedOut).length, firstCompletion),
    firstCompletion,
    accuracy,
    carrots,
    snapshot,
  };
}

export function applyAttempt(record: LearningRecord, attempt: QuestionAttempt): void {
  record.totalQuestions += 1;
  if (attempt.firstTryCorrect) {
    record.totalFirstTryCorrect += 1;
  } else {
    record.totalWrong += Math.max(1, attempt.wrongCount);
    record.wrongBook.unshift({
      expression: attempt.expression,
      answer: attempt.answer,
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
  record.totalCoins += summary.firstCompletion ? FIRST_COMPLETION_BONUS : 0;
  record.totalCarrots += summary.carrots.count;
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
