import { accessoryIconSvg, chestSvg, starSvg } from '../art/svg';
import type { ChestOption } from '../core/types';
import { slotName } from '../services/chest';

export interface ChestPanelHandlers {
  onChoose: (option: ChestOption) => void;
  onBack: () => void;
}

/**
 * 皮肤宝箱开启面板：一次展示 6 件随机饰品，点击任意一件即穿戴到对应部位。
 * 同一部位已有的饰品会被自动替换。
 */
export function renderChestPanel(
  options: ChestOption[],
  pendingAfterThis: number,
  handlers: ChestPanelHandlers,
): HTMLElement {
  const section = document.createElement('section');
  section.className = 'page page-chest';
  const cards = options.map((option, index) => `
    <button class="chest-option chest-option-${option.slot}" type="button" data-index="${index}" data-slot="${option.slot}">
      <span class="chest-option-glow"></span>
      <span class="chest-option-art">${accessoryIconSvg(option.slot, option.colorName)}</span>
      <span class="chest-option-name">${option.label}</span>
      <span class="chest-option-slot">${slotName(option.slot)}</span>
    </button>
  `).join('');

  section.innerHTML = `
    <div class="chest-sky" aria-hidden="true">
      <div class="chest-spark chest-spark-1">${starSvg(true)}</div>
      <div class="chest-spark chest-spark-2">${starSvg(true)}</div>
      <div class="chest-spark chest-spark-3">${starSvg(true)}</div>
    </div>
    <header class="chest-header safe-top">
      <button class="back-btn" type="button" data-action="back">← 稍后再选</button>
      <div class="chest-title">皮肤宝箱</div>
      <div class="chest-count">剩余 ${pendingAfterThis} 个</div>
    </header>
    <div class="chest-content">
      <div class="chest-hero">
        <div class="chest-hero-art">${chestSvg(true)}</div>
        <h2>挑一件喜欢的饰品！</h2>
        <p>点一点，饰品就会戴到小兔子身上。选过的部位会自动换新哦。</p>
      </div>
      <div class="chest-options" role="list">${cards}</div>
    </div>
  `;

  section.querySelectorAll<HTMLButtonElement>('.chest-option').forEach((card) => {
    card.addEventListener('click', () => {
      const index = Number(card.getAttribute('data-index'));
      const option = options[index];
      if (option) handlers.onChoose(option);
    });
  });
  section.querySelector('[data-action="back"]')?.addEventListener('click', handlers.onBack);
  return section;
}
