import type { LearningRecord } from '../../core/types';
import { regionConfig } from './jungleConfig';
import { regionOfLevel } from './jungleLevels';
import { ensureJungleProgress } from './progress';
import type { JungleCompletionResult } from './types';

/** 按首次答对题数评星：5 题三星，3～4 题二星，其余一星 */
export function jungleStars(firstTryCorrect: number): number {
  if (firstTryCorrect >= 5) return 3;
  if (firstTryCorrect >= 3) return 2;
  return 1;
}

const STAR_BONUS: Record<number, number> = { 1: 0, 2: 3, 3: 5 };

/**
 * 丛林通关事务：challengeId 幂等。
 * 金币、星星按首通发放；探险机会每次完整通关（含重复挑战）都发 1 次；
 * 胡萝卜与学习统计每次挑战都计入，和数字过河/沙滩一致。
 */
export function commitJungleLevelCompletion(
  record: LearningRecord,
  levelId: number,
  challengeId: string,
  firstTryCorrect: number,
  carrotCount: number,
  activeAnswerMs: number,
  submissionCount: number,
): JungleCompletionResult {
  const progress = ensureJungleProgress(record);
  const key = `j-${levelId}`;
  const stars = jungleStars(firstTryCorrect);
  const alreadyDone = progress.completedLevels.includes(key);

  // 同一局重复提交幂等：不重复发券、金币、胡萝卜
  if (progress.challengeIds.includes(challengeId)) {
    return { applied: false, coins: 0, stars: progress.bestStars[key] ?? stars, tokenGranted: false, carrots: 0 };
  }

  const region = regionOfLevel(levelId);
  const coins = alreadyDone ? 0 : regionConfig(region).coinsPerLevel + STAR_BONUS[stars];
  record.totalCoins += coins;
  record.totalCarrots += carrotCount;
  record.lifetimeCarrots += carrotCount;
  record.totalActiveAnswerMs += Math.max(0, activeAnswerMs);
  record.validSubmissionCount += Math.max(0, submissionCount);

  if (!alreadyDone) {
    progress.completedLevels.push(key);
    progress.bestStars[key] = Math.max(progress.bestStars[key] ?? 0, stars);
  }
  progress.explorationTokens += 1;
  progress.challengeIds.unshift(challengeId);
  progress.challengeIds = progress.challengeIds.slice(0, 30);

  return { applied: !alreadyDone, coins, stars, tokenGranted: true, carrots: carrotCount };
}
