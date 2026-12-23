import { coinSvg, starSvg, treasureSvg } from '../art/svg';
import type { LearningRecord } from '../core/types';
import { BEACH_REGIONS } from '../games/beach-treasure/beachConfig';
import {
  regionComplete,
  regionUnlocked,
  completedLevelCount,
  dugPitCount,
  ensureBeachProgress,
} from '../games/beach-treasure/progress';

export interface BeachHubHandlers {
  onLevels: (region: number) => void;
  onDig: (region: number) => void;
  onQuickDig: () => void;
  onCollection: () => void;
  onHome: () => void;
  onToggleLowAge: () => void;
}

export interface BeachLevelHandlers {
  onPick: (levelId: number) => void;
  onBack: () => void;
  onQuestionCount: (count: 10 | 20) => void;
}

export function renderBeachHub(record: LearningRecord, handlers: BeachHubHandlers): HTMLElement {
  const progress = ensureBeachProgress(record);
  const section = document.createElement('section');
  section.className = 'page page-beach-hub';
  section.innerHTML = `
    <div class="beach-hub-head">
      <button class="back-btn" type="button" data-action="home">← 主页</button>
      <h1>🏖️ 沙滩挖宝</h1>
      <button class="beach-token-chip" type="button" data-action="quick-dig">${coinSvg()} 挖宝机会 <strong>${progress.digTokens}</strong></button>
    </div>
    <p>完成数学挑战，每关获得一次挖宝机会。五个海滩等你来探索！</p>
    <div class="beach-mode-row">
      <span class="beach-mode-label">低龄模式 ${progress.lowAgeMode ? '（已开启 · 不出乘除）' : '（已关闭 · 含乘除）'}</span>
      <button class="btn btn-secondary btn-mini" type="button" data-action="toggle-low-age">${progress.lowAgeMode ? '关闭低龄模式' : '开启低龄模式'}</button>
    </div>
    <div class="beach-region-list">
      ${BEACH_REGIONS.map((region) => {
        const unlocked = regionUnlocked(progress, region.id);
        const levels = completedLevelCount(progress, region.id);
        const pits = dugPitCount(progress, region.id);
        const done = regionComplete(progress, region.id);
        return `
          <article class="beach-region-card ${unlocked ? '' : 'is-locked'}">
            <h2>${region.name}</h2>
            <p>${region.subtitle}</p>
            <p>关卡 ${levels}/10 · 沙坑 ${pits}/10 · 首通 ${region.coinsPerLevel} 金币</p>
            <div class="beach-region-progress"><span style="width:${(levels + pits) * 5}%"></span></div>
            <div class="beach-reward-note">${done ? '区域探索完成！' : `完成奖励：${region.rewardLabel}`}</div>
            <div class="beach-region-actions">
              <button class="btn btn-primary btn-mini" type="button" data-region-levels="${region.id}" ${unlocked ? '' : 'disabled'}>挑战关卡</button>
              <button class="btn btn-secondary btn-mini" type="button" data-region-dig="${region.id}" ${unlocked ? '' : 'disabled'}>${progress.digTokens > 0 || progress.pendingDig ? '去挖宝' : '先挑战关卡'}</button>
            </div>
          </article>`;
      }).join('')}
    </div>
    <div class="beach-hub-actions">
      <button class="btn btn-ghost" type="button" data-action="collection">宝物图鉴</button>
    </div>
  `;
  section.querySelector('[data-action="home"]')?.addEventListener('click', handlers.onHome);
  section.querySelector('[data-action="quick-dig"]')?.addEventListener('click', handlers.onQuickDig);
  section.querySelector('[data-action="collection"]')?.addEventListener('click', handlers.onCollection);
  section.querySelector('[data-action="toggle-low-age"]')?.addEventListener('click', handlers.onToggleLowAge);
  section.querySelectorAll<HTMLButtonElement>('[data-region-levels]').forEach((button) => {
    button.addEventListener('click', () => handlers.onLevels(Number(button.dataset.regionLevels)));
  });
  section.querySelectorAll<HTMLButtonElement>('[data-region-dig]').forEach((button) => {
    button.addEventListener('click', () => handlers.onDig(Number(button.dataset.regionDig)));
  });
  return section;
}

export function renderBeachLevels(
  record: LearningRecord,
  region: number,
  handlers: BeachLevelHandlers,
): HTMLElement {
  const progress = ensureBeachProgress(record);
  const section = document.createElement('section');
  section.className = 'page page-levels';
  const first = (region - 1) * 10 + 1;
  section.innerHTML = `
    <div class="beach-hub-head">
      <button class="back-btn" type="button" data-action="back">← 返回海滩</button>
      <h1>${BEACH_REGIONS[region - 1].name}</h1>
    </div>
    <p>每关 ${record.beachQuestionCount} 道题，通关获得 1 次挖宝机会。答得越好，星星越多。</p>
    <div class="question-count-picker" role="group" aria-label="每关题量">
      <span class="question-count-label">每关题量</span>
      <button class="count-option ${record.beachQuestionCount === 10 ? 'is-active' : ''}" type="button" data-count="10" aria-pressed="${record.beachQuestionCount === 10}">10 题</button>
      <button class="count-option ${record.beachQuestionCount === 20 ? 'is-active' : ''}" type="button" data-count="20" aria-pressed="${record.beachQuestionCount === 20}">20 题</button>
    </div>
    <div class="beach-level-grid">
      ${Array.from({ length: 10 }, (_, index) => {
        const id = first + index;
        const done = progress.completedLevels.includes(`b-${id}`);
        const stars = progress.bestStars[`b-${id}`] ?? 0;
        return `<button class="beach-level-btn ${done ? 'is-done' : ''}" type="button" data-level="${id}">
          第 ${id} 关<small>${done ? '★'.repeat(stars) : '未通关'}</small>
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

export function renderBeachTreasureBadge(art: Parameters<typeof treasureSvg>[0]): string {
  return treasureSvg(art);
}

export function beachStarSvg(): string {
  return starSvg(true);
}
