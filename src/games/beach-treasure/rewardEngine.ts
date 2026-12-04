import type { LearningRecord } from '../../core/types';
import { regionConfig } from './beachConfig';
import { regionOfLevel } from './beachLevels';
import { ensureBeachProgress } from './progress';

export interface BeachCompletionResult {
  applied: boolean;
  coins: number;
  stars: number;
  digTokenGranted: boolean;
  carrots: number;
}

/** 沙滩按首次答对题数评星：5 题三星，3～4 题二星，其余一星 */
export function beachStars(firstTryCorrect: number): number {
  if (firstTryCorrect >= 5) return 3;
  if (firstTryCorrect >= 3) return 2;
  return 1;
}

const STAR_BONUS: Record<number, number> = { 1: 0, 2: 3, 3: 5 };

/**
 * 沙滩通关事务：challengeId 与已完成关卡双重幂等。
 * 金币、挖宝券、星星、胡萝卜一次性写入，重复通关不再发放。
 */
export function commitBeachLevelCompletion(
  record: LearningRecord,
  levelId: number,
  challengeId: string,
  firstTryCorrect: number,
  carrotCount: number,
  activeAnswerMs: number,
  submissionCount: number,
): BeachCompletionResult {
  const progress = ensureBeachProgress(record);
  const key = `b-${levelId}`;
  const stars = beachStars(firstTryCorrect);
  const alreadyDone = progress.completedLevels.includes(key);
  // 同一局重复提交仍然幂等；但再次挑战已通关关卡（新 challengeId）也发一次挖宝券。
  // 题目每次都是随机生成的，重复玩是真实的新挑战。金币与星星仍只按首通发放。
  if (progress.challengeIds.includes(challengeId)) {
    return { applied: false, coins: 0, stars: progress.bestStars[key] ?? stars, digTokenGranted: false, carrots: 0 };
  }

  const region = regionOfLevel(levelId);
  const coins = alreadyDone ? 0 : regionConfig(region).coinsPerLevel + STAR_BONUS[stars];
  record.totalCoins += coins;
  // 胡萝卜与学习统计每次挑战都计入，和数字过河重复玩的体验一致
  record.totalCarrots += carrotCount;
  record.lifetimeCarrots += carrotCount;
  record.totalActiveAnswerMs += Math.max(0, activeAnswerMs);
  record.validSubmissionCount += Math.max(0, submissionCount);

  if (!alreadyDone) {
    progress.completedLevels.push(key);
    progress.bestStars[key] = Math.max(progress.bestStars[key] ?? 0, stars);
  }
  progress.digTokens += 1;
  progress.challengeIds.unshift(challengeId);
  progress.challengeIds = progress.challengeIds.slice(0, 30);

  return { applied: !alreadyDone, coins, stars, digTokenGranted: true, carrots: carrotCount };
}
