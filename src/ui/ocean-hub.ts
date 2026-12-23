import { coinSvg, starSvg } from '../art/svg';
import { oceanBackgroundSvg, oceanMarkerSvg } from '../art/ocean-art';
import type { LearningRecord } from '../core/types';
import {
  OCEAN_REGIONS, TOTAL_OCEAN_CREATURES, TOTAL_OCEAN_TREASURES,
} from '../games/ocean-adventure/oceanConfig';
import {
  completedLevelCount, discoveredCreatureCount, discoveredTreasureCount,
  ensureOceanProgress, regionUnlocked,
} from '../games/ocean-adventure/progress';
import { canShellExchange, shellExchangeCost } from '../games/ocean-adventure/explorationEngine';

export interface OceanHubHandlers {
  onLevels: (region: number) => void;
  onDive: (region: number) => void;
  onQuickDive: () => void;
  onCollection: () => void;
  onExchange: () => void;
  onHome: () => void;
  onToggleLowAge: () => void;
}

export interface OceanLevelHandlers {
  onPick: (levelId: number) => void;
  onBack: () => void;
  onQuestionCount: (count: 10 | 20) => void;
}

/** 海底探险主页：区域地图、潜水机会与贝壳币兑换入口 */
export function renderOceanHub(record: LearningRecord, handlers: OceanHubHandlers): HTMLElement {
  const progress = ensureOceanProgress(record);
  const section = document.createElement('section');
  section.className = 'page page-ocean-hub';
  section.innerHTML = `
    <div class="ocean-hub-head">
      <button class="back-btn" type="button" data-action="home">← 主页</button>
      <h1>🌊 海底探险</h1>
      <button class="ocean-token-chip" type="button" data-action="quick-dive">${coinSvg()} 潜水机会 <strong>${progress.diveTokens}</strong></button>
    </div>
    <div class="ocean-hub-banner">
      <div class="ocean-hub-banner-fallback">${oceanBackgroundSvg('#bfeef5', '#4fb3d9', '#8ad8e8')}</div>
      <img class="ocean-hub-banner-img" src="./ocean/region1-bay.webp" alt="海底探险" onerror="this.style.display='none'">
      <div class="ocean-hub-banner-text">潜入神秘海底，探访沉船遗迹，结识海洋朋友！</div>
    </div>
    <p class="ocean-hub-intro">完成数学挑战，每关获得一次潜水机会。五大海域自由探索！</p>
    <div class="ocean-mode-row">
      <span class="ocean-mode-label">低龄模式 ${progress.lowAgeMode ? '（已开启 · 不出乘除）' : '（已关闭 · 含乘除）'}</span>
      <button class="btn btn-secondary btn-mini" type="button" data-action="toggle-low-age">${progress.lowAgeMode ? '关闭低龄模式' : '开启低龄模式'}</button>
    </div>
    <div class="ocean-stats-row">
      <span>🗺️ 通关 ${progress.completedLevels.length}/50</span>
      <span>💎 宝物 ${discoveredTreasureCount(progress)}/${TOTAL_OCEAN_TREASURES}</span>
      <span>🐬 生物 ${discoveredCreatureCount(progress)}/${TOTAL_OCEAN_CREATURES}</span>
      <span class="ocean-star-stat">${starSvg(true)} 星星 <strong>${record.starBalance}</strong></span>
    </div>
    <div class="ocean-star-shop ocean-shell-shop">
      <div class="ocean-star-shop-text">
        <strong>🐚 贝壳币 · 兜底兑换</strong>
        <span>每次潜水都能捡到贝壳币，攒够就能兑换一件海洋宝物，再也不怕空手而归！</span>
      </div>
      <button class="btn btn-primary btn-mini" type="button" data-action="shell-exchange" ${canShellExchange(record) ? '' : 'disabled'}>
        兑换 · ${shellExchangeCost()} 贝壳币（余额 ${progress.shellCoins}）
      </button>
    </div>
    <div class="ocean-region-list">
      ${OCEAN_REGIONS.map((region) => {
        const unlocked = regionUnlocked(progress, region.id);
        const levels = completedLevelCount(progress, region.id);
        const medals = progress.medals.includes(region.medal);
        return `
          <article class="ocean-region-card ${unlocked ? '' : 'is-locked'}" style="--oc-sky:${region.sky};--oc-leaf:${region.leaf};--oc-ground:${region.ground}">
            <div class="ocean-region-thumb">
              <div class="ocean-region-thumb-fallback">${oceanBackgroundSvg(region.sky, region.leaf, region.ground)}</div>
            </div>
            <h2>${region.name}</h2>
            <p>${region.subtitle}</p>
            <p>关卡 ${levels}/10 · ${medals ? `🏅 ${region.medal}` : `完成奖励：${region.rewardLabel}`}</p>
            <div class="ocean-region-progress"><span style="width:${levels * 10}%"></span></div>
            <div class="ocean-region-actions">
              <button class="btn btn-primary btn-mini" type="button" data-region-levels="${region.id}" ${unlocked ? '' : 'disabled'}>挑战关卡</button>
              <button class="btn btn-secondary btn-mini" type="button" data-region-dive="${region.id}" ${unlocked ? '' : 'disabled'}>${progress.diveTokens > 0 || progress.pendingDive ? '去潜水' : '先挑战关卡'}</button>
            </div>
          </article>`;
      }).join('')}
    </div>
    <div class="ocean-hub-actions">
      <button class="btn btn-secondary" type="button" data-action="collection">宝物图鉴</button>
    </div>
  `;
  section.querySelector('[data-action="home"]')?.addEventListener('click', handlers.onHome);
  section.querySelector('[data-action="quick-dive"]')?.addEventListener('click', handlers.onQuickDive);
  section.querySelector('[data-action="collection"]')?.addEventListener('click', handlers.onCollection);
  section.querySelector('[data-action="shell-exchange"]')?.addEventListener('click', handlers.onExchange);
  section.querySelector('[data-action="toggle-low-age"]')?.addEventListener('click', handlers.onToggleLowAge);
  section.querySelectorAll<HTMLButtonElement>('[data-region-levels]').forEach((button) => {
    button.addEventListener('click', () => handlers.onLevels(Number(button.dataset.regionLevels)));
  });
  section.querySelectorAll<HTMLButtonElement>('[data-region-dive]').forEach((button) => {
    button.addEventListener('click', () => handlers.onDive(Number(button.dataset.regionDive)));
  });
  return section;
}

/** 区域关卡页：题量选择 + 10 个关卡按钮（关卡键前缀 o-） */
export function renderOceanLevels(
  record: LearningRecord, region: number, handlers: OceanLevelHandlers,
): HTMLElement {
  const progress = ensureOceanProgress(record);
  const section = document.createElement('section');
  section.className = 'page page-levels';
  const first = (region - 1) * 10 + 1;
  section.innerHTML = `
    <div class="ocean-hub-head">
      <button class="back-btn" type="button" data-action="back">← 返回海底</button>
      <h1>${OCEAN_REGIONS[region - 1].name}</h1>
    </div>
    <p>每关 ${record.oceanQuestionCount} 道题，通关获得 1 次潜水机会。答得越好，星星越多。</p>
    <div class="question-count-picker" role="group" aria-label="每关题量">
      <span class="question-count-label">每关题量</span>
      <button class="count-option ${record.oceanQuestionCount === 10 ? 'is-active' : ''}" type="button" data-count="10" aria-pressed="${record.oceanQuestionCount === 10}">10 题</button>
      <button class="count-option ${record.oceanQuestionCount === 20 ? 'is-active' : ''}" type="button" data-count="20" aria-pressed="${record.oceanQuestionCount === 20}">20 题</button>
    </div>
    <div class="ocean-level-grid">
      ${Array.from({ length: 10 }, (_, index) => {
        const id = first + index;
        const key = `o-${id}`;
        const done = progress.completedLevels.includes(key);
        const stars = progress.bestStars[key] ?? 0;
        return `<button class="ocean-level-btn ${done ? 'is-done' : ''}" type="button" data-level="${id}">
          <span class="ocean-level-art">${oceanMarkerSvg()}</span>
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
