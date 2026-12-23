import { coinSvg, starSvg } from '../art/svg';
import { oceanCreatureArtSvg, oceanSpotArtSvg, oceanTreasureArtSvg } from '../art/ocean-art';
import type { LearningRecord } from '../core/types';
import {
  OCEAN_CREATURES, OCEAN_REGIONS, OCEAN_TREASURES,
  TOTAL_OCEAN_CREATURES, TOTAL_OCEAN_TREASURES, spotsOfRegion,
} from '../games/ocean-adventure/oceanConfig';
import {
  discoveredCreatureCount, discoveredTreasureCount, ensureOceanProgress,
} from '../games/ocean-adventure/progress';
import { shellExchangeCost } from '../games/ocean-adventure/explorationEngine';
import type { OceanExplorationResult, OceanRarity } from '../games/ocean-adventure/types';

export interface OceanDiveHandlers {
  onSpot: (spotId: string) => void;
  onBack: () => void;
  onCollection: () => void;
  onHome: () => void;
}

/** 潜水地点选择页：每区域 5 个地点，选一个开始潜水 */
export function renderOceanDive(
  record: LearningRecord, region: number, handlers: OceanDiveHandlers,
): HTMLElement {
  const progress = ensureOceanProgress(record);
  const section = document.createElement('section');
  section.className = 'page ocean-dive';
  const canInteract = progress.diveTokens > 0 && !progress.pendingDive;
  const spots = spotsOfRegion(region);
  const regionDef = OCEAN_REGIONS[region - 1];
  section.innerHTML = `
    <div class="ocean-hub-head">
      <button class="back-btn" type="button" data-action="back">← 返回海底</button>
      <h1>${regionDef.name} · 潜水</h1>
      <button class="ocean-token-chip" type="button" data-action="home">${coinSvg()} 潜水机会 <strong>${progress.diveTokens}</strong></button>
    </div>
    <div class="ocean-dive-banner">
      <div class="ocean-dive-banner-fallback">${oceanSpotArtSvg('coralGarden')}</div>
      <span>${regionDef.name}</span>
    </div>
    <p class="ocean-dive-tip">选一个地点潜水，每次消耗 1 次机会，必得奖励！</p>
    <div class="ocean-spot-grid">
      ${spots.map((spot) => {
        const count = progress.spots[spot.id] ?? 0;
        return `<button class="ocean-spot ${count > 0 ? 'is-visited' : ''}"
          type="button" data-spot="${spot.id}" ${canInteract ? '' : 'disabled'}>
          <span class="ocean-spot-art">${oceanSpotArtSvg(spot.art)}</span>
          <span class="ocean-spot-name">${spot.name}</span>
          <span class="ocean-spot-count">${count > 0 ? `已潜水 ${count} 次` : '未潜水'}</span>
        </button>`;
      }).join('')}
    </div>
    ${progress.diveTokens <= 0 ? '<div class="ocean-dive-hint">完成数学挑战，就能继续潜水啦！</div>' : ''}
    ${progress.pendingDive ? '<div class="ocean-dive-hint">上一次潜水还没结算，返回首页继续看看吧！</div>' : ''}
    <div class="ocean-hub-actions">
      <button class="btn btn-secondary" type="button" data-action="collection">宝物图鉴</button>
    </div>
  `;
  section.querySelector('[data-action="back"]')?.addEventListener('click', handlers.onBack);
  section.querySelector('[data-action="home"]')?.addEventListener('click', handlers.onHome);
  section.querySelector('[data-action="collection"]')?.addEventListener('click', handlers.onCollection);
  section.querySelectorAll<HTMLButtonElement>('[data-spot]').forEach((button) => {
    button.addEventListener('click', () => {
      const id = button.dataset.spot;
      if (!id || !canInteract) return;
      handlers.onSpot(id);
    });
  });
  return section;
}

const RARITY_LABEL: Record<OceanRarity, string> = {
  common: '普通', rare: '稀有', epic: '史诗', legendary: '传说',
};

export interface OceanRevealHandlers {
  onContinue: () => void;
  onHome: () => void;
}

/** 潜水结果弹层：生物 / 宝物 / 金币三种表现，稀有度用不同色框 */
export function renderOceanReveal(result: OceanExplorationResult, handlers: OceanRevealHandlers): HTMLElement {
  const overlay = document.createElement('div');
  overlay.className = 'ocean-reveal dive-reveal';
  const treasure = result.treasureId ? OCEAN_TREASURES[result.treasureId] : null;
  const creature = result.creatureId ? OCEAN_CREATURES[result.creatureId] : null;
  const rarity = result.rarity ?? 'common';

  let art = '';
  let title = '';
  let rarityLine = '';
  let message = '';
  const isCreature = result.rewardType === 'creature' && creature;
  const isCoins = result.rewardType === 'coins';

  if (result.shellExchange) {
    art = treasure ? `<div class="ocean-reveal-art">${oceanTreasureArtSvg(treasure.art)}</div>` : '';
    title = '贝壳币兑换成功！';
    rarityLine = `${RARITY_LABEL[rarity]} · ${result.treasureName || treasure?.name || '海洋宝物'}`;
    message = result.firstDiscovery
      ? '用攒下的贝壳币换到了新宝物，图鉴又亮了一格！'
      : '这件宝物又来啦，已经帮你折算成金币，没有浪费～';
  } else if (isCreature && creature) {
    art = `<div class="ocean-reveal-art">${oceanCreatureArtSvg(creature.art)}</div>`;
    title = result.creatureFirst ? '发现新朋友！' : '又见到老朋友！';
    rarityLine = creature.name;
    message = result.creatureFirst
      ? `${creature.intro} 首次发现，额外奖励 ${result.coins} 金币！`
      : `重复朋友已折算 ${result.convertedCoins} 金币，没有浪费～`;
  } else if (isCoins) {
    art = `<div class="ocean-reveal-coin">${coinSvg()}</div>`;
    title = '捡到金币啦！';
    rarityLine = '金币奖励';
    message = `收获 ${result.coins} 金币，真棒！`;
  } else if (treasure) {
    art = `<div class="ocean-reveal-art">${oceanTreasureArtSvg(treasure.art)}</div>`;
    title = '发现宝物啦！';
    rarityLine = `${RARITY_LABEL[rarity]} · ${result.treasureName || treasure.name}`;
    message = result.firstDiscovery
      ? '图鉴首次发现，额外奖励已发放！'
      : `重复宝物已折算 ${result.convertedCoins} 金币，没有浪费～`;
  } else {
    art = `<div class="ocean-reveal-art">${oceanTreasureArtSvg('pearl')}</div>`;
    title = '发现宝物啦！';
    rarityLine = `${RARITY_LABEL[rarity]} · ${result.treasureName || '神秘宝物'}`;
    message = '海底送来了惊喜，快收好吧！';
  }

  // 稀有度越高，庆祝粒子越多
  const particleCount = rarity === 'legendary' ? 20 : rarity === 'epic' ? 16 : rarity === 'rare' ? 12 : 8;
  const particles = Array.from({ length: particleCount }, (_, i) => {
    const angle = (Math.PI * 2 * i) / particleCount + (i % 2 ? 0.2 : -0.2);
    const distance = 60 + (i % 4) * 16;
    const dx = Math.round(Math.cos(angle) * distance);
    const dy = Math.round(Math.sin(angle) * distance);
    return `<span class="ocean-burst-particle" style="--dx:${dx}px;--dy:${dy}px;animation-delay:${(i % 5) * 0.03}s">${i % 3 === 0 ? '✦' : i % 3 === 1 ? '✧' : '●'}</span>`;
  }).join('');

  overlay.innerHTML = `
    <div class="ocean-reveal-card ${isCreature ? 'is-creature' : ''} ${isCoins ? 'is-coins' : ''} ${result.shellExchange ? 'is-exchange' : ''}" data-rarity="${rarity}">
      <div class="ocean-reveal-burst" aria-hidden="true">
        <span class="ocean-burst-flash"></span><span class="ocean-burst-ring"></span>${particles}
      </div>
      <h2>${title}</h2>
      <div class="ocean-reveal-art-stage">${art}</div>
      <div class="ocean-reveal-rarity" data-rarity="${rarity}">${rarityLine}</div>
      ${result.coins > 0 ? `<div class="ocean-reveal-coins">${coinSvg()} +${result.coins}${(isCreature && result.creatureFirst) || result.firstDiscovery ? '（首次奖励）' : ''}</div>` : ''}
      ${result.shellCoins ? `<div class="ocean-reveal-shells">🐚 贝壳币 +${result.shellCoins}</div>` : ''}
      ${result.pity ? `<div class="ocean-reveal-pity">⭐ 保底触发，${result.pity === 'legendary' ? '传说' : '史诗'}宝物！</div>` : ''}
      <p>${message}</p>
      ${result.unlockedRewards.length > 0 ? `<p>${starSvg(true)} 解锁了新成就与奖励！</p>` : ''}
      <div class="ocean-reveal-actions">
        <button class="btn btn-primary" type="button" data-action="continue">继续潜水</button>
        <button class="btn btn-ghost" type="button" data-action="home">返回主页</button>
      </div>
    </div>
  `;
  overlay.querySelector('[data-action="continue"]')?.addEventListener('click', handlers.onContinue);
  overlay.querySelector('[data-action="home"]')?.addEventListener('click', handlers.onHome);
  return overlay;
}

export interface OceanCollectionHandlers {
  onBack: () => void;
}

/** 宝物图鉴 + 海洋朋友：未获得显示问号剪影 */
export function renderOceanCollection(record: LearningRecord, handlers: OceanCollectionHandlers): HTMLElement {
  const progress = ensureOceanProgress(record);
  const section = document.createElement('section');
  section.className = 'page page-ocean-collection';
  const allTreasures = Object.values(OCEAN_TREASURES);
  const allCreatures = Object.values(OCEAN_CREATURES);
  const question = '<span class="ocean-question-mark">?</span>';
  section.innerHTML = `
    <div class="ocean-hub-head">
      <button class="back-btn" type="button" data-action="back">← 返回</button>
      <h1>📖 海底图鉴</h1>
    </div>
    <p>宝物 ${discoveredTreasureCount(progress)}/${TOTAL_OCEAN_TREASURES} · 生物 ${discoveredCreatureCount(progress)}/${TOTAL_OCEAN_CREATURES}</p>
    <h2 class="ocean-collection-title">🐚 海洋收藏品</h2>
    <div class="ocean-collection-grid">
      ${allTreasures.filter((item) => item.category === 'nature').map((item) => {
        const owned = progress.treasureCollection[item.id];
        return `<div class="ocean-collection-item ${owned ? 'is-owned' : 'is-locked'}" title="${item.name}">
          <div class="ocean-collection-art">${owned ? oceanTreasureArtSvg(item.art) : question}</div>
          <span>${owned ? item.name : '？？？'}</span>
          <small>${owned ? `稀有度 ${RARITY_LABEL[item.rarity]}` : '未发现'}</small>
        </div>`;
      }).join('')}
    </div>
    <h2 class="ocean-collection-title">⚓ 沉船遗物</h2>
    <div class="ocean-collection-grid">
      ${allTreasures.filter((item) => item.category === 'ancient').map((item) => {
        const owned = progress.treasureCollection[item.id];
        return `<div class="ocean-collection-item ${owned ? 'is-owned' : 'is-locked'}" title="${item.name}">
          <div class="ocean-collection-art">${owned ? oceanTreasureArtSvg(item.art) : question}</div>
          <span>${owned ? item.name : '？？？'}</span>
          <small>${owned ? `稀有度 ${RARITY_LABEL[item.rarity]}` : '未发现'}</small>
        </div>`;
      }).join('')}
    </div>
    <h2 class="ocean-collection-title">🐬 海洋朋友</h2>
    <div class="ocean-collection-grid">
      ${allCreatures.map((creature) => {
        const owned = progress.creatures[creature.id];
        return `<div class="ocean-collection-item ${owned ? 'is-owned' : 'is-locked'}" title="${creature.name}">
          <div class="ocean-collection-art">${owned ? oceanCreatureArtSvg(creature.art) : question}</div>
          <span>${owned ? creature.name : '？？？'}</span>
          <small>${owned ? creature.intro.slice(0, 8) + '…' : '未发现'}</small>
        </div>`;
      }).join('')}
    </div>
  `;
  section.querySelector('[data-action="back"]')?.addEventListener('click', handlers.onBack);
  return section;
}

export interface OceanExchangeHandlers {
  onBack: () => void;
  onExchange: (treasureId: string) => void;
}

/** 贝壳币兑换页：列出可兑换宝物，贝壳币够才能兑换 */
export function renderOceanExchange(record: LearningRecord, handlers: OceanExchangeHandlers): HTMLElement {
  const progress = ensureOceanProgress(record);
  const section = document.createElement('section');
  section.className = 'page ocean-exchange';
  const cost = shellExchangeCost();
  section.innerHTML = `
    <div class="ocean-hub-head">
      <button class="back-btn" type="button" data-action="back">← 返回海底</button>
      <h1>🐚 贝壳币兑换</h1>
    </div>
    <p>当前贝壳币 <strong>${progress.shellCoins}</strong> 枚，每次潜水都能捡到贝壳币。攒够 ${cost} 枚就能兑换一件海洋宝物！</p>
    <div class="ocean-exchange-grid">
      ${Object.values(OCEAN_TREASURES).map((item) => {
        const owned = progress.treasureCollection[item.id];
        const enough = progress.shellCoins >= cost;
        return `<div class="ocean-exchange-item ${owned ? 'is-owned' : ''} ${enough ? '' : 'is-poor'}">
          <div class="ocean-exchange-art">${oceanTreasureArtSvg(item.art)}</div>
          <strong>${item.name}</strong>
          <small>${RARITY_LABEL[item.rarity]} · ${owned ? '已有，可重复兑换' : item.intro.slice(0, 10) + '…'}</small>
          <button class="btn btn-primary btn-mini" type="button" data-treasure="${item.id}" ${enough ? '' : 'disabled'}>兑换 · ${cost} 贝壳币</button>
        </div>`;
      }).join('')}
    </div>
  `;
  section.querySelector('[data-action="back"]')?.addEventListener('click', handlers.onBack);
  section.querySelectorAll<HTMLButtonElement>('[data-treasure]').forEach((button) => {
    button.addEventListener('click', () => {
      const id = button.dataset.treasure;
      if (!id || progress.shellCoins < cost) return;
      handlers.onExchange(id);
    });
  });
  return section;
}
