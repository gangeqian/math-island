import { coinSvg, starSvg } from '../art/svg';
import { jungleAnimalArtSvg, jungleSpotArtSvg, jungleTreasureArtSvg } from '../art/jungle-art';
import type { LearningRecord } from '../core/types';
import {
  JUNGLE_ANIMALS, JUNGLE_REGIONS, JUNGLE_SPOTS, JUNGLE_TREASURES,
  TOTAL_JUNGLE_ANIMALS, TOTAL_JUNGLE_TREASURES, spotsOfRegion,
} from '../games/jungle-adventure/jungleConfig';
import { animalMilestoneProgress, ultimateProgress } from '../games/jungle-adventure/explorationEngine';
import {
  discoveredAnimalCount, discoveredTreasureCount, ensureJungleProgress, regionUnlocked,
} from '../games/jungle-adventure/progress';
import type { JungleExplorationResult, JungleRarity } from '../games/jungle-adventure/types';

export interface JungleExploreHandlers {
  onRegion: (region: number) => void;
  onPick: (spotId: string) => void;
  onConfirm: () => void;
  onCancel: () => void;
  onHome: () => void;
  onLevels: () => void;
  onCollection: () => void;
}

export interface JungleExploreOptions {
  selectedSpot?: string | null;
  exploring?: boolean;
}

export function renderJungleExplore(
  record: LearningRecord, region: number, options: JungleExploreOptions, handlers: JungleExploreHandlers,
): HTMLElement {
  const progress = ensureJungleProgress(record);
  const section = document.createElement('section');
  section.className = 'page page-jungle-explore';
  const canInteract = progress.explorationTokens > 0 && !options.exploring && !progress.pendingExploration;
  const spots = spotsOfRegion(region);
  const selected = spots.find((spot) => spot.id === options.selectedSpot);
  section.innerHTML = `
    <div class="jungle-explore-head">
      <button class="back-btn" type="button" data-action="home">← 主页</button>
      <h1>${JUNGLE_REGIONS[region - 1].name} · 探险</h1>
      <div class="jungle-token-chip">${coinSvg()} 探险机会 <strong>${progress.explorationTokens}</strong></div>
    </div>
    <div class="jungle-region-tabs">
      ${JUNGLE_REGIONS.map((item) => `<button class="jungle-region-tab ${item.id === region ? 'is-active' : ''}" type="button" data-region="${item.id}" ${regionUnlocked(progress, item.id) ? '' : 'disabled'}>${item.name}</button>`).join('')}
    </div>
    <div class="jungle-explore-banner">
      <img src="${JUNGLE_REGIONS[region - 1].image}" alt="${JUNGLE_REGIONS[region - 1].name}" onerror="this.style.display='none'">
      <span>${JUNGLE_REGIONS[region - 1].name}</span>
    </div>
    <p class="jungle-explore-tip">选一个地点探索，每次消耗 1 次机会，必得奖励！</p>
    <div class="jungle-spot-grid">
      ${spots.map((spot) => {
        const count = progress.spots[spot.id] ?? 0;
        return `<button class="jungle-spot ${options.selectedSpot === spot.id ? 'is-selected' : ''} ${count > 0 ? 'is-visited' : ''}"
          type="button" data-spot="${spot.id}" ${!canInteract || options.exploring ? 'disabled' : ''}>
          <span class="jungle-spot-art">${jungleSpotArtSvg(spot.art)}</span>
          <span class="jungle-spot-name">${spot.name}</span>
          <span class="jungle-spot-count">${count > 0 ? `已探索 ${count} 次` : '未探索'}</span>
        </button>`;
      }).join('')}
    </div>
    ${progress.explorationTokens <= 0 ? '<div class="jungle-explore-hint">完成数学挑战，就能继续探险啦！</div>' : ''}
    ${selected && canInteract ? `<div class="jungle-explore-confirm">
      <div class="jungle-confirm-art">${jungleSpotArtSvg(selected.art)}</div>
      <div class="jungle-confirm-text">
        <strong>探索「${selected.name}」</strong>
        <span>${selected.intro}</span>
        <span>可能发现：宝物、金币或动物朋友 · 当前机会 ${progress.explorationTokens}</span>
      </div>
      <div class="jungle-confirm-actions">
        <button class="btn btn-primary" type="button" data-action="confirm">开始探索</button>
        <button class="btn btn-ghost" type="button" data-action="cancel">再选一个</button>
      </div>
    </div>` : ''}
    <div class="jungle-hub-actions">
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
  section.querySelectorAll<HTMLButtonElement>('[data-spot]').forEach((button) => {
    button.addEventListener('click', () => {
      const id = button.dataset.spot;
      if (!id || !canInteract) return;
      handlers.onPick(id);
    });
  });
  return section;
}

const RARITY_LABEL: Record<JungleRarity, string> = {
  common: '普通', rare: '稀有', epic: '史诗', legendary: '传说', mythic: '上古神兽',
};

export interface JungleRevealHandlers {
  onContinue: () => void;
  onHome: () => void;
}

/** 探险结果弹层：宝物 / 金币 / 动物朋友三种表现 */
export function renderJungleReveal(result: JungleExplorationResult, handlers: JungleRevealHandlers): HTMLElement {
  const overlay = document.createElement('div');
  overlay.className = 'jungle-reveal';
  const def = result.treasureId ? JUNGLE_TREASURES[result.treasureId] : null;
  const animal = result.animalId ? JUNGLE_ANIMALS[result.animalId] : null;

  let art = '';
  let title = '';
  let rarityLine = '';
  let message = '';
  const isAnimal = result.rewardType === 'animal' && animal;
  const isCoins = result.rewardType === 'coins';
  const superSurprise = result.superSurprise === true;
  const mythicBeast = result.mythicBeast === true;

  if (mythicBeast) {
    title = '上古神兽降临！';
    rarityLine = `${RARITY_LABEL[result.rarity ?? 'mythic']} · ${result.treasureName ?? '神秘神兽'}`;
    message = `你用星星请来了神秘的上古神兽！${result.firstDiscovery ? '首次收服，' : ''}还收获 ${result.coins} 金币，太厉害啦！`;
    art = def ? `<div class="jungle-reveal-art">${jungleTreasureArtSvg(def.art)}</div>` : '';
  } else if (superSurprise) {
    title = '超级惊喜！';
    rarityLine = `${RARITY_LABEL[result.rarity ?? 'epic']} · ${result.treasureName ?? '神秘宝物'}`;
    message = `用星星兑换的超级惊喜，${result.firstDiscovery ? '首次发现' : '又收集到'}这件宝物，还收获 ${result.coins} 金币！`;
    art = def ? `<div class="jungle-reveal-art">${jungleTreasureArtSvg(def.art)}</div>` : '';
  } else if (isAnimal && animal) {
    art = `<div class="jungle-reveal-animal">${jungleAnimalArtSvg(animal.art)}</div>`;
    title = result.animalFirst ? '发现新朋友！' : '又见到老朋友！';
    rarityLine = animal.name;
    message = result.animalFirst
      ? `${animal.intro} 首次发现，额外奖励 ${result.coins} 金币！`
      : `重复朋友已折算 ${result.convertedCoins} 金币，没有浪费～`;
  } else if (isCoins) {
    art = `<div class="jungle-reveal-coin">${coinSvg()}</div>`;
    title = '挖到金币啦！';
    rarityLine = '金币奖励';
    message = `收获 ${result.coins} 金币，真棒！`;
  } else if (def) {
    art = `<div class="jungle-reveal-art">${jungleTreasureArtSvg(def.art)}</div>`;
    title = '发现宝物啦！';
    rarityLine = `${RARITY_LABEL[result.rarity ?? 'common']} · ${result.treasureName}`;
    message = result.firstDiscovery
      ? '图鉴首次发现，额外奖励已发放！'
      : `重复宝物已折算 ${result.convertedCoins} 金币，没有浪费～`;
  }

  // 爆炸粒子：稀有度越高越热闹，从宝物中心向外迸射
  const rarity = result.rarity ?? 'common';
  const particleCount = mythicBeast ? 44 : superSurprise ? 30 : rarity === 'legendary' ? 22 : rarity === 'epic' ? 18 : rarity === 'rare' ? 14 : 10;
  const particles = Array.from({ length: particleCount }, (_, i) => {
    const angle = (Math.PI * 2 * i) / particleCount + (i % 2 ? 0.2 : -0.2);
    const distance = 70 + (i % 4) * 18;
    const dx = Math.round(Math.cos(angle) * distance);
    const dy = Math.round(Math.sin(angle) * distance);
    const delay = (i % 5) * 0.03;
    const kind = i % 3;
    const glyph = kind === 0 ? '✦' : kind === 1 ? '✧' : '●';
    return `<span class="jungle-burst-particle" style="--dx:${dx}px;--dy:${dy}px;animation-delay:${delay}s">${glyph}</span>`;
  }).join('');

  overlay.innerHTML = `
    <div class="jungle-reveal-card ${isAnimal ? 'is-animal' : ''} ${isCoins ? 'is-coins' : ''} ${superSurprise ? 'is-super' : ''} ${mythicBeast ? 'is-mythic' : ''}" data-rarity="${rarity}">
      <div class="jungle-reveal-burst" aria-hidden="true">
        <span class="jungle-burst-flash"></span>
        <span class="jungle-burst-ring"></span>
        ${particles}
      </div>
      <h2>${title}</h2>
      <div class="jungle-reveal-art-stage">${art}</div>
      <div class="jungle-reveal-rarity" data-rarity="${rarity}">${rarityLine}</div>
      ${result.coins > 0 ? `<div class="jungle-reveal-coins">${coinSvg()} +${result.coins}${(isAnimal && result.animalFirst) || result.firstDiscovery ? '（首次奖励）' : ''}</div>` : ''}
      ${result.pity ? `<div class="jungle-reveal-pity">⭐ 保底触发，${result.pity === 'legendary' ? '传说' : '史诗'}宝物！</div>` : ''}
      <p>${message}</p>
      ${result.unlockedRewards.length > 0 ? `<p>${starSvg(true)} 解锁了新成就与奖励！</p>` : ''}
      <div class="jungle-reveal-actions">
        <button class="btn btn-primary" type="button" data-action="continue">继续探险</button>
        <button class="btn btn-ghost" type="button" data-action="home">返回主页</button>
      </div>
    </div>
  `;
  overlay.querySelector('[data-action="continue"]')?.addEventListener('click', handlers.onContinue);
  overlay.querySelector('[data-action="home"]')?.addEventListener('click', handlers.onHome);
  return overlay;
}

export interface JungleCollectionHandlers {
  onBack: () => void;
}

/** 宝物图鉴 + 动物朋友：未获得显示灰色剪影 */
export function renderJungleCollection(record: LearningRecord, handlers: JungleCollectionHandlers): HTMLElement {
  const progress = ensureJungleProgress(record);
  const section = document.createElement('section');
  section.className = 'page page-jungle-collection';
  const allTreasures = Object.values(JUNGLE_TREASURES);
  const allAnimals = Object.values(JUNGLE_ANIMALS);
  section.innerHTML = `
    <div class="jungle-hub-head">
      <button class="back-btn" type="button" data-action="back">← 返回</button>
      <h1>📖 丛林图鉴</h1>
    </div>
    <p>宝物 ${discoveredTreasureCount(progress)}/${TOTAL_JUNGLE_TREASURES} · 动物 ${discoveredAnimalCount(progress)}/${TOTAL_JUNGLE_ANIMALS}</p>
    <h2 class="jungle-collection-title">🌿 自然收藏品</h2>
    <div class="jungle-collection-grid">
      ${allTreasures.filter((item) => item.category === 'nature').map((item) => {
        const owned = progress.treasureCollection[item.id];
        return `<div class="jungle-collection-item ${owned ? 'is-owned' : 'is-locked'}" title="${item.name}">
          <div class="jungle-collection-art">${jungleTreasureArtSvg(item.art)}</div>
          <span>${owned ? item.name : '？？？'}</span>
          <small>${owned ? `稀有度 ${RARITY_LABEL[item.rarity]}` : '未发现'}</small>
        </div>`;
      }).join('')}
    </div>
    <h2 class="jungle-collection-title">🏛️ 远古文明宝物</h2>
    <div class="jungle-collection-grid">
      ${allTreasures.filter((item) => item.category === 'ancient').map((item) => {
        const owned = progress.treasureCollection[item.id];
        return `<div class="jungle-collection-item ${owned ? 'is-owned' : 'is-locked'}" title="${item.name}">
          <div class="jungle-collection-art">${jungleTreasureArtSvg(item.art)}</div>
          <span>${owned ? item.name : '？？？'}</span>
          <small>${owned ? `稀有度 ${RARITY_LABEL[item.rarity]}` : '未发现'}</small>
        </div>`;
      }).join('')}
    </div>
    <h2 class="jungle-collection-title">🐾 动物朋友</h2>
    <div class="jungle-collection-grid">
      ${allAnimals.map((animal) => {
        const owned = progress.animals[animal.id];
        return `<div class="jungle-collection-item ${owned ? 'is-owned' : 'is-locked'}" title="${animal.name}">
          <div class="jungle-collection-art">${jungleAnimalArtSvg(animal.art)}</div>
          <span>${owned ? animal.name : '？？？'}</span>
          <small>${owned ? animal.intro.slice(0, 8) + '…' : '未发现'}</small>
        </div>`;
      }).join('')}
    </div>
  `;
  section.querySelector('[data-action="back"]')?.addEventListener('click', handlers.onBack);
  return section;
}

/** 探险日记：进度、成就、探索历史 */
export function renderJungleJournal(record: LearningRecord, onBack: () => void): HTMLElement {
  const progress = ensureJungleProgress(record);
  const section = document.createElement('section');
  section.className = 'page page-jungle-journal';
  const ultimate = ultimateProgress(record);
  const milestones = animalMilestoneProgress(record);
  section.innerHTML = `
    <div class="jungle-hub-head">
      <button class="back-btn" type="button" data-action="back">← 返回</button>
      <h1>📔 探险日记</h1>
    </div>
    <div class="jungle-journal-stats">
      <div>🗺️ 已完成关卡 <strong>${progress.completedLevels.length}/50</strong></div>
      <div>🧭 探险总次数 <strong>${progress.totalExplorations}</strong></div>
      <div>💎 宝物收藏 <strong>${discoveredTreasureCount(progress)}/${TOTAL_JUNGLE_TREASURES}</strong></div>
      <div>🐾 动物朋友 <strong>${discoveredAnimalCount(progress)}/${TOTAL_JUNGLE_ANIMALS}</strong></div>
    </div>
    <h2 class="jungle-collection-title">🏅 区域勋章</h2>
    <div class="jungle-journal-badges">
      ${JUNGLE_REGIONS.map((region) => `<span class="jungle-badge ${progress.medals.includes(region.medal) ? 'is-owned' : ''}">${progress.medals.includes(region.medal) ? '🏅' : '🔒'} ${region.medal}</span>`).join('')}
    </div>
    <h2 class="jungle-collection-title">🎁 动物收集奖励</h2>
    <div class="jungle-journal-badges">
      ${milestones.map((item) => `<span class="jungle-badge ${item.claimed ? 'is-owned' : ''}">${item.claimed ? '✅' : '🔒'} 收集 ${item.need} 种：${item.label} (${Math.min(item.count, item.need)}/${item.need})</span>`).join('')}
    </div>
    <h2 class="jungle-collection-title">👑 终极成就 · 丛林传奇探险家</h2>
    <div class="jungle-journal-ultimate ${ultimate.done ? 'is-done' : ''}">
      <span>50 关 ${ultimate.levels}/50</span>
      <span>40 宝物 ${ultimate.treasures}/40</span>
      <span>8 动物 ${ultimate.animals}/8</span>
      <strong>${ultimate.done ? '🏆 已解锁：传奇称号 + 黄金皇冠 + 探险造型！' : '全部达成即可解锁传奇奖励'}</strong>
    </div>
    ${progress.titles.length > 0 ? `<p class="jungle-journal-titles">称号：${progress.titles.join(' · ')}</p>` : ''}
    <h2 class="jungle-collection-title">🧭 最近探险</h2>
    <div class="jungle-journal-log">
      ${progress.log.length === 0 ? '<p>还没有探险记录，快去挑战关卡吧！</p>' : progress.log.slice(0, 12).map((entry) => {
        const spot = JUNGLE_SPOTS.find((item) => item.id === entry.spotId);
        const label = entry.rewardType === 'animal'
          ? `发现 ${entry.animalId ? JUNGLE_ANIMALS[entry.animalId].name : '动物朋友'}`
          : entry.rewardType === 'coins' ? `金币 +${entry.coins}`
            : `宝物 ${entry.treasureId ? JUNGLE_TREASURES[entry.treasureId]?.name ?? '' : ''}`;
        return `<div class="jungle-log-row"><span>${spot?.name ?? entry.spotId}</span><span>${label}</span></div>`;
      }).join('')}
    </div>
  `;
  section.querySelector('[data-action="back"]')?.addEventListener('click', onBack);
  return section;
}
