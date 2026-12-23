import type { LearningRecord } from '../../core/types';
import { rateStars, starCap } from '../../services/star-reward';
import { regionConfig } from './beachConfig';
import { beachLevel, regionOfLevel } from './beachLevels';
import { ensureBeachProgress } from './progress';

export interface BeachCompletionResult {
  applied: boolean;
  coins: number;
  stars: number;
  digTokenGranted: boolean;
  carrots: number;
}

/** 沙滩满星数：难度越高、题量越多星越多，封顶 12 颗 */
export function beachStarCap(difficulty: number, questionCount = 5): number {
  return starCap(difficulty, questionCount);
}

/** 沙滩按首次答对比例在满星内评星 */
export function beachStars(firstTryCorrect: number, questionCount = 5, difficulty = 1): number {
  return rateStars(firstTryCorrect, questionCount, beachStarCap(difficulty, questionCount));
}

const STAR_BONUS: Record<number, number> = { 1: 0, 2: 3, 3: 5, 4: 8, 5: 12, 6: 17, 7: 23, 8: 30, 9: 40, 10: 52, 11: 66, 12: 82 };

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
  questionCount = 5,
): BeachCompletionResult {
  const progress = ensureBeachProgress(record);
  const key = `b-${levelId}`;
  const difficulty = beachLevel(levelId).mappedDifficulty;
  const stars = beachStars(firstTryCorrect, questionCount, difficulty);
  const alreadyDone = progress.completedLevels.includes(key);
  // 同一局重复提交仍然幂等；但再次挑战已通关关卡（新 challengeId）也发一次挖宝券。
  // 题目每次都是随机生成的，重复玩是真实的新挑战。金币与星星仍只按首通发放。
  if (progress.challengeIds.includes(challengeId)) {
    return { applied: false, coins: 0, stars: progress.bestStars[key] ?? stars, digTokenGranted: false, carrots: 0 };
  }

  const region = regionOfLevel(levelId);
  const starBonus = STAR_BONUS[stars] ?? 0;
  const coins = alreadyDone ? 0 : regionConfig(region).coinsPerLevel + starBonus;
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
