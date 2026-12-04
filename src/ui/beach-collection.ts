import { treasureSvg } from '../art/svg';
import type { LearningRecord } from '../core/types';
import { TREASURES } from '../games/beach-treasure/beachConfig';
import { ensureBeachProgress } from '../games/beach-treasure/progress';

export interface BeachCollectionHandlers {
  onBack: () => void;
}

export function renderBeachCollection(record: LearningRecord, handlers: BeachCollectionHandlers): HTMLElement {
  const progress = ensureBeachProgress(record);
  const section = document.createElement('section');
  section.className = 'page page-beach-collection';
  const total = Object.keys(TREASURES).length;
  const found = Object.keys(progress.treasureCollection).length;
  section.innerHTML = `
    <div class="beach-hub-head">
      <button class="back-btn" type="button" data-action="back">← 返回海滩</button>
      <h1>宝物图鉴 ${found}/${total}</h1>
    </div>
    <p>挖到新宝物会点亮图鉴；重复宝物会自动变成金币，不会浪费。</p>
    <div class="beach-collection-grid">
      ${Object.values(TREASURES).map((def) => {
        const owned = progress.treasureCollection[def.id];
        return `<div class="beach-collection-item ${owned ? '' : 'is-locked'}">
          ${treasureSvg(def.art)}
          <div><strong>${owned ? def.name : '？？？'}</strong></div>
          <small>${owned ? `已找到 ${owned.count} 个` : '还没发现'}</small>
        </div>`;
      }).join('')}
    </div>
  `;
  section.querySelector('[data-action="back"]')?.addEventListener('click', handlers.onBack);
  return section;
}
