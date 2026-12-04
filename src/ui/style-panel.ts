import { rabbitSvg } from '../art/svg';
import type { LearningRecord, PurchaseCurrency, RabbitStyle } from '../core/types';
import { ALL_STYLES, RABBIT_STYLES, SPECIAL_STYLES, isStyleUnlocked, styleById } from '../services/customization';
import { coinSvg, carrotSvg } from '../art/svg';

export interface StylePanelHandlers {
  onBack: () => void;
  onSelect: (style: RabbitStyle) => void;
  onBuy: (style: RabbitStyle, currency: PurchaseCurrency) => void;
}

/** 换造型：五款兔子基本款免费切换，八款小动物造型需用金币或胡萝卜购买解锁 */
export function renderStylePanel(record: LearningRecord, handlers: StylePanelHandlers): HTMLElement {
  const section = document.createElement('section');
  section.className = 'page page-style';
  const unlockedCount = ALL_STYLES.filter((style) => isStyleUnlocked(record, style.id)).length;

  // 传奇探险家是隐藏奖励：解锁前不出现在 13 款商店列表里
  const visibleStyles = [
    ...RABBIT_STYLES,
    ...SPECIAL_STYLES.filter((style) => isStyleUnlocked(record, style.id)),
  ];
  const cards = visibleStyles.map((style) => {
    const unlocked = isStyleUnlocked(record, style.id);
    const active = style.id === record.rabbitStyle;
    const canAffordCoins = record.totalCoins >= style.priceCoins;
    const canAffordCarrots = record.totalCarrots >= style.priceCarrots;
    let foot: string;
    if (active) {
      foot = '<span class="style-card-state is-active">正在使用</span>';
    } else if (unlocked) {
      foot = '<span class="style-card-state">点我换上</span>';
    } else if (style.id === 'explorer') {
      foot = '<span class="style-card-state">沙滩终极奖励 · 不可购买</span>';
    } else {
      foot = `<span class="style-card-price">
        <button type="button" class="style-buy-btn ${canAffordCoins ? '' : 'is-poor'}" data-buy="coins" data-style="${style.id}">${coinSvg()}${style.priceCoins}</button>
        <button type="button" class="style-buy-btn ${canAffordCarrots ? '' : 'is-poor'}" data-buy="carrots" data-style="${style.id}">${carrotSvg()}${style.priceCarrots}</button>
      </span>`;
    }
    const badge = style.basic ? '' : style.id === 'explorer' ? '<span class="style-card-badge">传奇奖励</span>' : `<span class="style-card-badge">购买款</span>`;
    return `
      <div class="style-card ${active ? 'is-active' : ''} ${unlocked ? '' : 'is-locked'}"
        data-style="${style.id}">
        ${badge}
        <div class="style-card-art">${rabbitSvg('happy', {}, style.id)}</div>
        <div class="style-card-name">${style.name}</div>
        <div class="style-card-desc">${style.description}</div>
        ${foot}
      </div>`;
  }).join('');

  section.innerHTML = `
    <header class="page-header">
      <button class="back-btn" type="button" data-action="back">← 返回主页</button>
      <h2>换造型</h2>
      <div class="header-coins">已解锁 ${unlockedCount}/${ALL_STYLES.length}</div>
    </header>
    <div class="style-body">
      <div class="style-preview">
        <div class="style-preview-rabbit">${rabbitSvg('happy', record.outfit, record.rabbitStyle, record.rabbitTint)}</div>
        <p>这是现在的${styleById(record.rabbitStyle).name}</p>
      </div>
      <div class="style-list">
        <h3>基本款免费换，小动物造型买来玩</h3>
        <p class="style-tip">买来的造型会一直保留，随时换回来</p>
        <div class="style-grid">${cards}</div>
      </div>
    </div>
  `;

  section.querySelector('[data-action="back"]')?.addEventListener('click', handlers.onBack);
  section.querySelectorAll<HTMLElement>('.style-card').forEach((card) => {
    const id = card.dataset.style as RabbitStyle;
    card.addEventListener('click', () => {
      if (isStyleUnlocked(record, id)) handlers.onSelect(id);
    });
  });
  section.querySelectorAll<HTMLButtonElement>('.style-buy-btn').forEach((button) => {
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      const id = button.dataset.style as RabbitStyle;
      const currency = button.dataset.buy as PurchaseCurrency;
      handlers.onBuy(id, currency);
    });
  });
  return section;
}
