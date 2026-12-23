/**
 * 三个游戏场景共用的星级引擎。
 * 满星由「关卡难度」与「每关题量」共同决定：难度越高、题量越多，满星越多，封顶 12 颗。
 * 具体规则见 questionCountStarBonus、difficultyStarBase、starCap。
 */

/** 题量加成：5 题加 0 颗，10 题加 1 颗，20 题加 2 颗 */
export function questionCountStarBonus(questionCount: number): number {
  if (questionCount >= 20) return 2;
  if (questionCount >= 10) return 1;
  return 0;
}

/** 难度基础满星：难度 1~2 给 3 颗，之后每 2 级加 1 颗，难度 20 可达 12 颗 */
export function difficultyStarBase(difficulty: number): number {
  return 3 + Math.floor((Math.max(1, difficulty) - 1) / 2);
}

/** 满星上限：难度基础 + 题量加成，封顶 12 颗 */
export function starCap(difficulty: number, questionCount: number): number {
  return Math.min(12, difficultyStarBase(difficulty) + questionCountStarBonus(questionCount));
}

/** 按正确比例评星（沙滩、丛林）：全对拿满星，六成及以上约六成星，其余一星 */
export function rateStars(correct: number, total: number, cap: number): number {
  const ratio = correct / Math.max(1, total);
  if (ratio >= 1) return cap;
  if (ratio >= 0.6) return Math.max(2, Math.round(cap * 0.6));
  return 1;
}
