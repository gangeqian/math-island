import { animalSvg, carrotSvg, chestSvg, coinSvg, starSvg } from '../art/svg';
import type { AnimalId, DifficultyLevel, Outfit } from '../core/types';
import { getDifficultyConfig } from '../math/difficulty';
import { SPEED_TIER_LABELS, type LevelSummary } from '../services/rewards';
import { carrotsToNextChest, slotName } from '../services/chest';
import { animalById } from '../services/customization';

export interface ResultHandlers {
  onNext: () => void;
  onRetry: () => void;
  onHome: () => void;
  onOpenChest: () => void;
  onBeachDig?: () => void;
}

function formatDuration(ms: number): string {
  const seconds = Math.max(1, Math.round(ms / 1000));
  if (seconds < 60) return `${seconds} 秒`;
  return `${Math.floor(seconds / 60)} 分 ${seconds % 60} 秒`;
}

export function renderResultPanel(
  level: number,
  stage: number,
  summary: LevelSummary,
  totalQuestions: number,
  wrongCount: number,
  durationMs: number,
  canNext: boolean,
  handlers: ResultHandlers,
  nextLabel?: string,
  balanceCarrots = 0,
  newChests = 0,
  pendingChests = 0,
  outfit: Outfit = {},
  newAnimal: AnimalId | null = null,
  streak = 0,
  streakTarget = 10,
  timeoutCount = 0,
  coinsLostToTimeout = 0,
  wrongAnswered = 0,
  coinPenalty = 0,
  carrotPenalty = 0,
  beachMode = false,
  sceneActionLabel = '🏖️ 去沙滩挖宝',
  starCap = 3,
): HTMLElement {
  const section = document.createElement('section');
  const worn = Object.values(outfit).filter(Boolean);
  const wornLine = worn.length > 0
    ? worn.map((item) => `${item?.label ?? ''}${slotName(item?.slot ?? 'hat')}`).join('、')
    : '';
  const reward = summary.carrots;
  const difficultyName = getDifficultyConfig(level as DifficultyLevel)?.shortName ?? `第 ${level} 级`;
  const tierLabel = SPEED_TIER_LABELS[reward.speedTier];
  const rangeText = reward.range.min === reward.range.max
    ? `${reward.range.min} 根`
    : `${reward.range.min}～${reward.range.max} 根`;
  const nextChestCarrots = carrotsToNextChest(balanceCarrots);
  const encourage = level < 8
    ? '挑战更高难度，可获得更多胡萝卜'
    : '你已经挑战最高难度啦，真棒！';
  section.className = 'page page-result';
  section.innerHTML = `
    <div class="result-confetti" aria-hidden="true">
      ${starSvg(true)}${starSvg(true)}${starSvg(true)}${starSvg(true)}${starSvg(true)}${starSvg(true)}
    </div>
    <div class="result-card">
      <div class="result-chest">${chestSvg(newChests > 0)}</div>
      <div class="result-heading">
        <h2>过关啦！</h2>
        <p>${stage > 0 ? `第 ${level} 级 · 第 ${stage} 关` : '专项练习'} 完成</p>
      </div>
      <div class="result-stars ${Math.max(starCap, summary.stars) > 3 ? 'is-many' : ''}" aria-label="获得 ${summary.stars} 颗星">
        ${Array.from({ length: Math.max(starCap, summary.stars) }, (_, index) => `<span class="result-star ${index < summary.stars ? 'is-earned' : ''}" style="animation-delay:${(index * 0.08).toFixed(2)}s">${starSvg(index < summary.stars)}</span>`).join('')}
      </div>
      <div class="result-reward">
        <span class="reward-coins">${coinSvg()}<strong>+${summary.coinsEarned}</strong><small>金币</small></span>
        ${summary.firstCompletion ? '<span class="first-badge">首次通关奖励已发放</span>' : ''}
      </div>
      ${beachMode && sceneActionLabel.includes('丛林') ? `
      <button class="btn btn-explore-hero" type="button" data-action="jungle-explore">
        <span class="explore-hero-spark explore-hero-spark-left">${starSvg(true)}</span> 开始探险 <span class="explore-hero-spark explore-hero-spark-right">${starSvg(true)}</span>
        <small>通关获得 1 次机会，去看看发现了什么宝物</small>
      </button>` : ''}
      <div class="carrot-reward" aria-label="本关获得 ${reward.count} 根胡萝卜">
        <div class="carrot-reward-title">本关获得 <strong>${reward.count}</strong> 根胡萝卜</div>
        <div class="carrot-row">${Array.from({ length: reward.count }, (_, i) => `<span class="reward-carrot" style="animation-delay:${(i * 0.08).toFixed(2)}s">${carrotSvg()}</span>`).join('')}</div>
        <div class="carrot-reward-meta"><strong>+${reward.count} 根</strong><span>现在有 ${balanceCarrots} 根</span></div>
        <div class="carrot-reward-detail">
          <span>本关难度：${difficultyName}</span>
          <span>速度档：${tierLabel}（每题约 ${reward.rewardSeconds} 秒）</span>
          <span>本档奖励范围：${rangeText}</span>
        </div>
        <div class="carrot-reward-guide">${encourage}</div>
        ${timeoutCount > 0 ? `<div class="timeout-note">有 ${timeoutCount} 题时间到啦，少拿了 ${coinsLostToTimeout} 枚金币，下次再快一点点</div>` : ''}
        ${wrongAnswered > 0 ? `<div class="wrong-penalty-note">有 ${wrongAnswered} 题答错了，少拿 ${coinPenalty} 枚金币和 ${carrotPenalty} 根胡萝卜。下次认真想一想，奖励就更多啦</div>` : ''}
      </div>
      ${newAnimal ? `<div class="new-friend-banner">
        <span class="new-friend-art">${animalSvg(newAnimal, 'star')}</span>
        <span class="new-friend-text">连对 ${streakTarget} 题，认识新朋友啦！<strong>${animalById(newAnimal).name}</strong>已经站到河边给你加油啦</span>
      </div>` : `<div class="friend-hint">连对 <strong>${streak}/${streakTarget}</strong>，再连对 ${Math.max(0, streakTarget - streak)} 道题就能认识一只新朋友，来河边给你加油啦！</div>`}
      <div class="chest-reward ${pendingChests > 0 ? 'is-ready' : ''}" aria-label="皮肤宝箱 ${pendingChests} 个待开启">
        <div class="chest-reward-info">
          <span class="chest-reward-icon">${chestSvg(pendingChests > 0)}</span>
          <span class="chest-reward-lines">
            <span class="chest-reward-title">皮肤宝箱 <strong>${pendingChests}</strong> 个待开启</span>
            <span class="chest-progress-note">${newChests > 0 ? `本次攒够胡萝卜，得到 ${newChests} 个新宝箱！` : `距离下一个皮肤宝箱还差 ${nextChestCarrots} 根`}${worn.length > 0 ? ` · 已穿戴：${wornLine}` : ''}</span>
          </span>
        </div>
        ${pendingChests > 0 ? '<button class="btn btn-chest" type="button" data-action="open-chest">打开宝箱挑饰品</button>' : ''}
      </div>
      <div class="result-stats">
        <div class="stat-item"><span class="stat-value">${totalQuestions}</span><span class="stat-label">答题数量</span></div>
        <div class="stat-item"><span class="stat-value">${summary.accuracy}%</span><span class="stat-label">首次正确率</span></div>
        <div class="stat-item"><span class="stat-value">${wrongCount}</span><span class="stat-label">答错次数</span></div>
        <div class="stat-item"><span class="stat-value">${timeoutCount}</span><span class="stat-label">超时题数</span></div>
        <div class="stat-item"><span class="stat-value">${formatDuration(durationMs)}</span><span class="stat-label">学习时间</span></div>
      </div>
      <p class="result-encourage">真棒！休息一下，再玩一局也很好。</p>
      <div class="result-actions">
        ${beachMode ? `<button class="btn btn-fruit" type="button" data-action="beach-dig">${sceneActionLabel}</button>` : `<button class="btn btn-primary" type="button" data-action="next">${nextLabel ?? (canNext ? '下一关' : '返回关卡')}</button>`}
        <button class="btn btn-secondary" type="button" data-action="retry">再玩一次</button>
        <button class="btn btn-ghost" type="button" data-action="home">返回主页</button>
      </div>
    </div>
  `;
  section.querySelector('[data-action="next"]')?.addEventListener('click', handlers.onNext);
  section.querySelector('[data-action="retry"]')?.addEventListener('click', handlers.onRetry);
  section.querySelector('[data-action="home"]')?.addEventListener('click', handlers.onHome);
  section.querySelector('[data-action="open-chest"]')?.addEventListener('click', handlers.onOpenChest);
  section.querySelector('[data-action="beach-dig"]')?.addEventListener('click', () => handlers.onBeachDig?.());
  section.querySelector('[data-action="jungle-explore"]')?.addEventListener('click', () => handlers.onBeachDig?.());
  return section;
}
