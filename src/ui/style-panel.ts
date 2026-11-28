import { rabbitSvg } from '../art/svg';
import type { LearningRecord, RabbitStyle } from '../core/types';
import { RABBIT_STYLES, styleById } from '../services/customization';

export interface StylePanelHandlers {
  onBack: () => void;
  onSelect: (style: RabbitStyle) => void;
}

/** 换造型：五款兔子开局全解锁，点击即换，与饰品叠加 */
export function renderStylePanel(record: LearningRecord, handlers: StylePanelHandlers): HTMLElement {
  const section = document.createElement('section');
  section.className = 'page page-style';
  const cards = RABBIT_STYLES.map((style) => `
    <button class="style-card ${style.id === record.rabbitStyle ? 'is-active' : ''}"
      type="button" data-style="${style.id}" aria-pressed="${style.id === record.rabbitStyle}">
      <span class="style-card-art">${rabbitSvg('happy', {}, style.id)}</span>
      <span class="style-card-name">${style.name}</span>
      <span class="style-card-desc">${style.description}</span>
      <span class="style-card-state">${style.id === record.rabbitStyle ? '正在使用' : '点我换上'}</span>
    </button>`).join('');

  section.innerHTML = `
    <header class="page-header">
      <button class="back-btn" type="button" data-action="back">← 返回主页</button>
      <h2>换造型</h2>
      <div class="header-coins">5 款随便选</div>
    </header>
    <div class="style-body">
      <div class="style-preview">
        <div class="style-preview-rabbit">${rabbitSvg('happy', record.outfit, record.rabbitStyle, record.rabbitTint)}</div>
        <p>这是现在的${styleById(record.rabbitStyle).name}</p>
      </div>
      <div class="style-list">
        <h3>挑一只喜欢的小兔子</h3>
        <div class="style-grid">${cards}</div>
      </div>
    </div>
  `;

  section.querySelector('[data-action="back"]')?.addEventListener('click', handlers.onBack);
  section.querySelectorAll<HTMLButtonElement>('.style-card').forEach((button) => {
    button.addEventListener('click', () => handlers.onSelect(button.dataset.style as RabbitStyle));
  });
  return section;
}
