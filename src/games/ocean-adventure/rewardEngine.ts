import type { LearningRecord } from '../../core/types';
import { rateStars, starCap } from '../../services/star-reward';
import { regionConfig } from './oceanConfig';
import { oceanLevel, regionOfLevel } from './oceanLevels';
import { ensureOceanProgress } from './progress';
import type { OceanCompletionResult } from './types';

/**
 * 关卡满星数：难度越高、题量越多星越多，封顶 12 颗。
 * 难度 1~2 给 3 星，每 2 级加 1 星；5 题不加、10 题加 1、20 题加 2。
 */
export function oceanStarCap(difficulty: number, questionCount = 5): number {
  return starCap(difficulty, questionCount);
}

/** 按首次答对比例在满星内评星：全对拿满星，答对六成及以上约六成星，其余一星 */
export function oceanStars(firstTryCorrect: number, questionCount = 5, difficulty = 1): number {
  return rateStars(firstTryCorrect, questionCount, oceanStarCap(difficulty, questionCount));
}

/** 星级对应的额外金币奖励 */
export const STAR_BONUS: Record<number, number> = {
  1: 0, 2: 3, 3: 5, 4: 8, 5: 12, 6: 17, 7: 23, 8: 30, 9: 40, 10: 52, 11: 66, 12: 82,
};

/**
 * 海底通关事务：challengeId 幂等。
 * 金币、星星按首通发放；潜水机会每次完整通关（含重复挑战）都发 1 次；
 * 胡萝卜与学习统计每次挑战都计入。贝壳币只在潜水时发放，通关不发。
 */
export function commitOceanLevelCompletion(
  record: LearningRecord,
  levelId: number,
  challengeId: string,
  firstTryCorrect: number,
  carrotCount: number,
  activeAnswerMs: number,
  submissionCount: number,
  questionCount = 5,
): OceanCompletionResult {
  const progress = ensureOceanProgress(record);
  const key = `o-${levelId}`;
  const difficulty = oceanLevel(levelId).mappedDifficulty;
  const stars = oceanStars(firstTryCorrect, questionCount, difficulty);
  const alreadyDone = progress.completedLevels.includes(key);

  // 同一局重复提交幂等：不重复发券、金币、胡萝卜
  if (progress.challengeIds.includes(challengeId)) {
    return { applied: false, coins: 0, stars: progress.bestStars[key] ?? stars, tokenGranted: false, carrots: 0 };
  }

  const region = regionOfLevel(levelId);
  const starBonus = STAR_BONUS[stars] ?? 0;
  const coins = alreadyDone ? 0 : regionConfig(region).coinsPerLevel + starBonus;
  record.totalCoins += coins;
  record.totalCarrots += carrotCount;
  record.lifetimeCarrots += carrotCount;
  record.totalActiveAnswerMs += Math.max(0, activeAnswerMs);
  record.validSubmissionCount += Math.max(0, submissionCount);

  if (!alreadyDone) {
    progress.completedLevels.push(key);
    progress.bestStars[key] = Math.max(progress.bestStars[key] ?? 0, stars);
  }
  progress.diveTokens += 1;
  progress.challengeIds.unshift(challengeId);
  progress.challengeIds = progress.challengeIds.slice(0, 30);

  return { applied: !alreadyDone, coins, stars, tokenGranted: true, carrots: carrotCount };
}
