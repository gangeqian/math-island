import { coinSvg, starSvg } from '../art/svg';
import { jungleBackgroundSvg, jungleMarkerSvg } from '../art/jungle-art';
import type { LearningRecord } from '../core/types';
import {
  JUNGLE_REGIONS, TOTAL_JUNGLE_ANIMALS, TOTAL_JUNGLE_TREASURES,
} from '../games/jungle-adventure/jungleConfig';
import {
  completedLevelCount, discoveredAnimalCount, discoveredTreasureCount,
  ensureJungleProgress, regionUnlocked,
} from '../games/jungle-adventure/progress';
import { beastExchangeCost, starExchangeCost } from '../games/jungle-adventure/explorationEngine';

export interface JungleHubHandlers {
  onLevels: (region: number) => void;
  onExplore: (region: number) => void;
  onQuickExplore: () => void;
  onCollection: () => void;
  onJournal: () => void;
  onHome: () => void;
  onToggleLowAge: () => void;
  onStarExchange: () => void;
  onBeastExchange: () => void;
}

export interface JungleLevelHandlers {
  onPick: (levelId: number) => void;
  onBack: () => void;
  onQuestionCount: (count: 10 | 20) => void;
}

export function renderJungleHub(record: LearningRecord, handlers: JungleHubHandlers): HTMLElement {
  const progress = ensureJungleProgress(record);
  const section = document.createElement('section');
  section.className = 'page page-jungle-hub';
  section.innerHTML = `
    <div class="jungle-hub-head">
      <button class="back-btn" type="button" data-action="home">← 主页</button>
      <h1>🌴 丛林探险</h1>
      <button class="jungle-token-chip" type="button" data-action="quick-explore">${coinSvg()} 探险机会 <strong>${progress.explorationTokens}</strong></button>
    </div>
    <div class="jungle-hub-banner">
      <div class="jungle-hub-banner-fallback">${jungleBackgroundSvg('#bfe6a8', '#2f9e5c', '#7cc36b')}</div>
      <img class="jungle-hub-banner-img" src="./jungle/region1-forest.webp" alt="丛林探险" onerror="this.style.display='none'">
      <div class="jungle-hub-banner-text">穿越神秘丛林，探索远古遗迹，结识动物朋友！</div>
    </div>
    <p class="jungle-hub-intro">完成数学挑战，每关获得一次探险机会。五大区域自由探索！</p>
    <div class="jungle-mode-row">
      <span class="jungle-mode-label">低龄模式 ${progress.lowAgeMode ? '（已开启 · 不出乘除）' : '（已关闭 · 含乘除）'}</span>
      <button class="btn btn-secondary btn-mini" type="button" data-action="toggle-low-age">${progress.lowAgeMode ? '关闭低龄模式' : '开启低龄模式'}</button>
    </div>
    <div class="jungle-stats-row">
      <span>🗺️ 通关 ${progress.completedLevels.length}/50</span>
      <span>💎 宝物 ${discoveredTreasureCount(progress)}/${TOTAL_JUNGLE_TREASURES}</span>
      <span>🐾 动物 ${discoveredAnimalCount(progress)}/${TOTAL_JUNGLE_ANIMALS}</span>
      <span class="jungle-star-stat">${starSvg(true)} 星星 <strong>${record.starBalance}</strong></span>
    </div>
    <div class="jungle-star-shop">
      <div class="jungle-star-shop-text">
        <strong>⭐ 星星商店 · 超级惊喜</strong>
        <span>通关攒星星，兑换一次超级惊喜：必得史诗及以上宝物，还有大额金币！</span>
      </div>
      <button class="btn btn-primary btn-mini" type="button" data-action="star-exchange" ${record.starBalance >= starExchangeCost(progress.superSurpriseCount ?? 0) ? '' : 'disabled'}>
        兑换 · ${starExchangeCost(progress.superSurpriseCount ?? 0)} 星
      </button>
    </div>
    <div class="jungle-star-shop jungle-beast-shop">
      <div class="jungle-star-shop-text">
        <strong>🐉 星星商店 · 上古神兽</strong>
        <span>攒更多星星，请来一只上古神兽：麒麟、神龙、玄武、凤凰，比传说更稀有，还带超大额金币！</span>
      </div>
      <button class="btn btn-primary btn-mini" type="button" data-action="beast-exchange" ${record.starBalance >= beastExchangeCost(progress.beastExchangeCount ?? 0) ? '' : 'disabled'}>
        兑换 · ${beastExchangeCost(progress.beastExchangeCount ?? 0)} 星
      </button>
    </div>
    <div class="jungle-region-list">
      ${JUNGLE_REGIONS.map((region) => {
        const unlocked = regionUnlocked(progress, region.id);
        const levels = completedLevelCount(progress, region.id);
        const medals = progress.medals.includes(region.medal);
        return `
          <article class="jungle-region-card ${unlocked ? '' : 'is-locked'}" style="--jg-sky:${region.sky};--jg-leaf:${region.leaf};--jg-ground:${region.ground}">
            <div class="jungle-region-thumb">
              <div class="jungle-region-thumb-fallback">${jungleBackgroundSvg(region.sky, region.leaf, region.ground)}</div>
              <img src="${region.image}" alt="${region.name}" loading="lazy" onerror="this.style.display='none'">
            </div>
            <h2>${region.name}</h2>
            <p>${region.subtitle}</p>
            <p>关卡 ${levels}/10 · ${medals ? `🏅 ${region.medal}` : `完成奖励：${region.rewardLabel}`}</p>
            <div class="jungle-region-progress"><span style="width:${levels * 10}%"></span></div>
            <div class="jungle-region-actions">
              <button class="btn btn-primary btn-mini" type="button" data-region-levels="${region.id}" ${unlocked ? '' : 'disabled'}>挑战关卡</button>
              <button class="btn btn-secondary btn-mini" type="button" data-region-explore="${region.id}" ${unlocked ? '' : 'disabled'}>${progress.explorationTokens > 0 || progress.pendingExploration ? '去探险' : '先挑战关卡'}</button>
            </div>
          </article>`;
      }).join('')}
    </div>
    <div class="jungle-hub-actions">
      <button class="btn btn-secondary" type="button" data-action="collection">宝物图鉴</button>
      <button class="btn btn-ghost" type="button" data-action="journal">探险日记</button>
    </div>
  `;
  section.querySelector('[data-action="home"]')?.addEventListener('click', handlers.onHome);
  section.querySelector('[data-action="quick-explore"]')?.addEventListener('click', handlers.onQuickExplore);
  section.querySelector('[data-action="collection"]')?.addEventListener('click', handlers.onCollection);
  section.querySelector('[data-action="journal"]')?.addEventListener('click', handlers.onJournal);
  section.querySelector('[data-action="toggle-low-age"]')?.addEventListener('click', handlers.onToggleLowAge);
  section.querySelector('[data-action="star-exchange"]')?.addEventListener('click', handlers.onStarExchange);
  section.querySelector('[data-action="beast-exchange"]')?.addEventListener('click', handlers.onBeastExchange);
  section.querySelectorAll<HTMLButtonElement>('[data-region-levels]').forEach((button) => {
    button.addEventListener('click', () => handlers.onLevels(Number(button.dataset.regionLevels)));
  });
  section.querySelectorAll<HTMLButtonElement>('[data-region-explore]').forEach((button) => {
    button.addEventListener('click', () => handlers.onExplore(Number(button.dataset.regionExplore)));
  });
  return section;
}

export function renderJungleLevels(
  record: LearningRecord, region: number, handlers: JungleLevelHandlers,
): HTMLElement {
  const progress = ensureJungleProgress(record);
  const section = document.createElement('section');
  section.className = 'page page-levels';
  const first = (region - 1) * 10 + 1;
  section.innerHTML = `
    <div class="jungle-hub-head">
      <button class="back-btn" type="button" data-action="back">← 返回丛林</button>
      <h1>${JUNGLE_REGIONS[region - 1].name}</h1>
    </div>
    <p>每关 ${record.jungleQuestionCount} 道题，通关获得 1 次探险机会。答得越好，星星越多。</p>
    <div class="question-count-picker" role="group" aria-label="每关题量">
      <span class="question-count-label">每关题量</span>
      <button class="count-option ${record.jungleQuestionCount === 10 ? 'is-active' : ''}" type="button" data-count="10" aria-pressed="${record.jungleQuestionCount === 10}">10 题</button>
      <button class="count-option ${record.jungleQuestionCount === 20 ? 'is-active' : ''}" type="button" data-count="20" aria-pressed="${record.jungleQuestionCount === 20}">20 题</button>
    </div>
    <div class="jungle-level-grid">
      ${Array.from({ length: 10 }, (_, index) => {
        const id = first + index;
        const done = progress.completedLevels.includes(`j-${id}`);
        const stars = progress.bestStars[`j-${id}`] ?? 0;
        return `<button class="jungle-level-btn ${done ? 'is-done' : ''}" type="button" data-level="${id}">
          <span class="jungle-level-art">${jungleMarkerSvg()}</span>
          <span>第 ${id} 关</span><small>${done ? `★${stars}` : '未通关'}</small>
        </button>`;
      }).join('')}
    </div>
  `;
  section.querySelector('[data-action="back"]')?.addEventListener('click', handlers.onBack);
  section.querySelectorAll<HTMLButtonElement>('[data-count]').forEach((button) => {
    button.addEventListener('click', () => handlers.onQuestionCount(Number(button.dataset.count) as 10 | 20));
  });
  section.querySelectorAll<HTMLButtonElement>('[data-level]').forEach((button) => {
    button.addEventListener('click', () => handlers.onPick(Number(button.dataset.level)));
  });
  return section;
}
