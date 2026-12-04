import { coinSvg, sandPitSvg, starSvg, treasureSvg } from '../art/svg';
import type { LearningRecord } from '../core/types';
import { BEACH_REGIONS, PIT_POSITIONS, TREASURES } from '../games/beach-treasure/beachConfig';
import type { DigCommitResult, Rarity } from '../games/beach-treasure/types';
import { ensureBeachProgress, pitId, regionUnlocked } from '../games/beach-treasure/progress';

export interface BeachMapHandlers {
  onRegion: (region: number) => void;
  onPick: (pit: string) => void;
  onConfirm: () => void;
  onCancel: () => void;
  onHome: () => void;
  onLevels: () => void;
  onCollection: () => void;
}

export interface BeachMapOptions {
  selectedPit?: string | null;
  digging?: boolean;
}

export function renderBeachMap(
  record: LearningRecord,
  region: number,
  options: BeachMapOptions,
  handlers: BeachMapHandlers,
): HTMLElement {
  const progress = ensureBeachProgress(record);
  const section = document.createElement('section');
  section.className = 'page page-beach-dig';
  const canInteract = progress.digTokens > 0 && !options.digging && !progress.pendingDig;
  section.innerHTML = `
    <div class="beach-map-head">
      <button class="back-btn" type="button" data-action="home">← 主页</button>
      <h1>${BEACH_REGIONS[region - 1].name} · 挖宝</h1>
      <div class="beach-token-chip">${coinSvg()} 挖宝机会 <strong>${progress.digTokens}</strong></div>
    </div>
    <div class="beach-region-tabs">
      ${BEACH_REGIONS.map((item) => `<button class="beach-region-tab ${item.id === region ? 'is-active' : ''}" type="button" data-region="${item.id}" ${regionUnlocked(progress, item.id) ? '' : 'disabled'}>${item.name}</button>`).join('')}
    </div>
    <div class="beach-map" data-map>
      ${Array.from({ length: 10 }, (_, index) => {
        const id = pitId(region, index + 1);
        const state = progress.pits[id] ?? 'available';
        const pos = PIT_POSITIONS[index];
        const dug = state === 'dug' || state === 'reward-revealed';
        return `<button class="beach-pit ${options.selectedPit === id ? 'is-selected' : ''} ${dug ? 'is-dug' : ''} ${state === 'digging' ? 'is-digging' : ''}"
          type="button" data-pit="${id}" style="left:${pos.left}%;top:${pos.top}%" title="${dug ? '这个沙坑可以再次挖掘' : '在这里挖一挖'}" ${state === 'digging' || !canInteract ? 'disabled' : ''}>
          ${sandPitSvg(dug)}<span class="beach-pit-label">${id}${dug ? ' ✓' : ''}</span>
        </button>`;
      }).join('')}
    </div>
    ${progress.digTokens <= 0 ? '<div class="beach-dig-hint">完成数学挑战，就能继续寻宝啦！</div>' : ''}
    ${options.selectedPit && canInteract ? `<div class="beach-dig-confirm">
      <span>要在这里挖一挖吗？选中的沙坑：<strong>${options.selectedPit}</strong></span>
      <button class="btn btn-primary btn-mini" type="button" data-action="confirm">开始挖宝</button>
      <button class="btn btn-ghost btn-mini" type="button" data-action="cancel">再选一个</button>
    </div>` : ''}
    <div class="beach-hub-actions">
      <button class="btn btn-secondary" type="button" data-action="levels">去挑战关卡</button>
      <button class="btn btn-ghost" type="button" data-action="collection">宝物图鉴</button>
    </div>
  `;
  section.querySelector('[data-action="home"]')?.addEventListener('click', handlers.onHome);
  section.querySelector('[data-action="levels"]')?.addEventListener('click', handlers.onLevels);
  section.querySelector('[data-action="collection"]')?.addEventListener('click', handlers.onCollection);
  section.querySelector('[data-action="confirm"]')?.addEventListener('click', handlers.onConfirm);
  section.querySelector('[data-action="cancel"]')?.addEventListener('click', handlers.onCancel);
  section.querySelectorAll<HTMLButtonElement>('[data-region]').forEach((button) => {
    button.addEventListener('click', () => handlers.onRegion(Number(button.dataset.region)));
  });
  section.querySelectorAll<HTMLButtonElement>('[data-pit]').forEach((button) => {
    button.addEventListener('click', () => {
      const id = button.dataset.pit;
      if (!id) return;
      const state = progress.pits[id];
      // 挖过的坑可以反复挖，只有正在挖掘中的坑不可重复点
      if (state === 'digging' || progress.digTokens <= 0) return;
      handlers.onPick(id);
    });
  });
  return section;
}

const RARITY_LABEL: Record<Rarity, string> = {
  common: '普通', rare: '稀有', epic: '史诗', legendary: '传奇',
};

export interface RevealHandlers {
  onContinue: () => void;
  onHome: () => void;
}

/** 挖宝奖励弹层：动画结束后展示宝物、金币与图鉴状态 */
export function renderTreasureReveal(result: DigCommitResult, handlers: RevealHandlers): HTMLElement {
  const def = TREASURES[result.treasureId];
  const overlay = document.createElement('div');
  overlay.className = 'beach-reveal';
  overlay.innerHTML = `
    <div class="beach-reveal-card">
      <h2>挖到宝物啦！</h2>
      <div class="beach-reveal-art">${treasureSvg(def?.art ?? 'shell')}</div>
      <div class="beach-reveal-rarity" data-rarity="${result.rarity}">${RARITY_LABEL[result.rarity]} · ${def?.name ?? '神秘宝物'}</div>
      <div class="beach-reveal-coins">${coinSvg()} +${result.coins} 金币</div>
      <p>${result.firstDiscovery ? '✨ 图鉴首次发现，额外奖励已发放！' : `重复宝物已折算 ${result.convertedCoins} 金币，没有浪费～`}</p>
      ${result.regionReward ? `<p>${starSvg(true)} 区域探索完成，获得神秘奖励！</p>` : ''}
      <div class="beach-reveal-actions">
        <button class="btn btn-primary" type="button" data-action="continue">继续挖宝</button>
        <button class="btn btn-ghost" type="button" data-action="home">返回主页</button>
      </div>
    </div>
  `;
  overlay.querySelector('[data-action="continue"]')?.addEventListener('click', handlers.onContinue);
  overlay.querySelector('[data-action="home"]')?.addEventListener('click', handlers.onHome);
  return overlay;
}
