import { accessoryIconSvg, rabbitSvg } from '../art/svg';
import type { EquippedAccessory, LearningRecord } from '../core/types';
import { ownedKey, slotName } from '../services/chest';

export interface WardrobeHandlers {
  onBack: () => void;
  onWear: (item: EquippedAccessory) => void;
}

/** 我的装扮/衣橱：查看已拥有饰品、当前穿戴，点击饰品即可换上 */
export function renderWardrobe(record: LearningRecord, handlers: WardrobeHandlers): HTMLElement {
  const section = document.createElement('section');
  section.className = 'page page-wardrobe';
  const wornKeys = new Set(Object.values(record.outfit).filter(Boolean).map((item) => ownedKey(item!)));

  const items = record.ownedAccessories.map((item) => {
    const wearing = wornKeys.has(ownedKey(item));
    return `
      <button class="wardrobe-item ${wearing ? 'is-wearing' : ''}" type="button" data-key="${ownedKey(item)}">
        <span class="wardrobe-item-art">${accessoryIconSvg(item.slot, item.colorName)}</span>
        <span class="wardrobe-item-name">${item.label}</span>
        <span class="wardrobe-item-slot">${slotName(item.slot)}</span>
        <span class="wardrobe-item-state">${wearing ? '穿着中' : '点我穿上'}</span>
      </button>`;
  }).join('');

  section.innerHTML = `
    <header class="page-header">
      <button class="back-btn" type="button" data-action="back">← 返回主页</button>
      <h2>我的装扮</h2>
      <div class="header-coins">${record.ownedAccessories.length} 件饰品</div>
    </header>
    <div class="wardrobe-body">
      <div class="wardrobe-preview">
        <div class="wardrobe-rabbit">${rabbitSvg('happy', record.outfit, record.rabbitStyle, record.rabbitTint)}</div>
        <p>这是小兔子现在的样子</p>
      </div>
      <div class="wardrobe-items">
        <h3>已拥有的饰品</h3>
        ${record.ownedAccessories.length > 0
          ? `<div class="wardrobe-grid">${items}</div>`
          : '<p class="wardrobe-empty">还没有饰品哦，攒满 100 根胡萝卜开皮肤宝箱吧！</p>'}
      </div>
    </div>
  `;

  section.querySelector('[data-action="back"]')?.addEventListener('click', handlers.onBack);
  section.querySelectorAll<HTMLButtonElement>('.wardrobe-item').forEach((button) => {
    button.addEventListener('click', () => {
      const key = button.getAttribute('data-key');
      const item = record.ownedAccessories.find((candidate) => ownedKey(candidate) === key);
      if (item) handlers.onWear(item);
    });
  });
  return section;
}
