import { coinSvg, fruitSvg } from '../art/svg';
import type { FruitId, LearningRecord } from '../core/types';
import {
  FRUITS,
  MIN_FRUIT_PRICE,
  collectedFruitKinds,
  fruitsToNextTitle,
  smartTitle,
} from '../services/customization';

export interface FruitShopHandlers {
  onBack: () => void;
  onBuy: (fruit: FruitId) => void;
  onRestore: () => void;
}

/** 水果铺：每种水果各自定价，最低 500 金币，吃掉点亮图鉴并把兔子染成水果色 */
export function renderFruitShop(record: LearningRecord, handlers: FruitShopHandlers): HTMLElement {
  const section = document.createElement('section');
  section.className = 'page page-fruit-shop';
  const shortfall = Math.max(0, MIN_FRUIT_PRICE - record.totalCoins);
  const cards = FRUITS.map((fruit) => {
    const count = record.fruitCollection[fruit.id] ?? 0;
    const affordable = record.totalCoins >= fruit.price;
    return `
      <button class="fruit-card ${count > 0 ? 'is-collected' : ''}" type="button"
        data-fruit="${fruit.id}" ${affordable ? '' : 'disabled'}>
        <span class="fruit-card-art">${fruitSvg(fruit.id)}</span>
        <span class="fruit-card-name">${fruit.name}</span>
        <span class="fruit-card-count">${count > 0 ? `吃过 ${count} 次` : '还没吃过'}</span>
        <span class="fruit-card-price">${coinSvg()}${fruit.price}</span>
      </button>`;
  }).join('');
  const nextNeed = fruitsToNextTitle(record.eatenFruitCount);
  // 兔子被染成水果色时，给一个恢复原本毛色的入口
  const restoreLine = record.rabbitTint
    ? '<button class="btn btn-secondary shop-restore" type="button" data-action="restore">变回原来的样子</button>'
    : '';

  section.innerHTML = `
    <header class="page-header">
      <button class="back-btn" type="button" data-action="back">← 返回主页</button>
      <h2>水果铺</h2>
      <div class="header-coins fruit-coins">${coinSvg()}<span id="shop-coins">${record.totalCoins}</span></div>
    </header>
    <div class="fruit-shop-body">
      <div class="fruit-shop-banner">
        <span class="smart-title">聪明值 ${record.eatenFruitCount} · ${smartTitle(record.eatenFruitCount)}</span>
        <span class="smart-hint">图鉴 ${collectedFruitKinds(record)}/${FRUITS.length} 种${nextNeed > 0 ? ` · 再吃 ${nextNeed} 个升级称号` : ' · 已是最高称号'}</span>
        <span class="smart-rule">吃掉水果会变聪明，兔子毛色也会变成水果的颜色，每吃 2 个还能认识 1 只新动物朋友</span>
      </div>
      <p class="fruit-shop-tip">${shortfall === 0 ? '选一种水果，让小兔子尝尝吧！价格越高的水果越漂亮。' : `最便宜的水果也要 ${MIN_FRUIT_PRICE} 金币，还差 ${shortfall} 个，通关答题就能攒金币哦。`}</p>
      <div class="fruit-grid">${cards}</div>
      ${restoreLine}
    </div>
  `;

  section.querySelector('[data-action="back"]')?.addEventListener('click', handlers.onBack);
  section.querySelector('[data-action="restore"]')?.addEventListener('click', handlers.onRestore);
  section.querySelectorAll<HTMLButtonElement>('.fruit-card').forEach((button) => {
    button.addEventListener('click', () => handlers.onBuy(button.dataset.fruit as FruitId));
  });
  return section;
}

/** 买不起时刷新提示文案，避免返回铺子后数字过期（由主流程重建页面调用） */
export function updateShopCoins(root: HTMLElement, coins: number): void {
  const element = root.querySelector('#shop-coins');
  if (element) element.textContent = String(coins);
}
