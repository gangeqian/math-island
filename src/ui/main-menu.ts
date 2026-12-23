import { carrotSvg, chestSvg, coinSvg, flowerSvg, rabbitSvg, starSvg, treeSvg } from '../art/svg';
import type { LearningRecord } from '../core/types';
import { carrotsToNextChest, pendingChestCount } from '../services/chest';
import { collectedFruitKinds, smartTitle, streakThresholdFor } from '../services/customization';
import { ensureJungleProgress } from '../games/jungle-adventure/progress';
import { beastExchangeCost, starExchangeCost } from '../games/jungle-adventure/explorationEngine';
import { renderAuthChip, type AuthChipOptions } from './auth-ui';

/** 应用版本号，首页右下角展示，便于确认是否已更新到最新版 */
export const APP_VERSION = 'V1.29.0';

/** 数字过河入口卡片插画：小兔子在水面石头上过河 */
function riverCardSvg(): string {
  return `<svg viewBox="0 0 120 80" role="img" aria-hidden="true">
    <defs><linearGradient id="rvWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd8f5"/><stop offset="1" stop-color="#4fb0e0"/></linearGradient></defs>
    <rect x="0" y="44" width="120" height="36" rx="14" fill="url(#rvWater)"/>
    <path d="M0 52 q12 -6 24 0 t24 0 t24 0 t24 0 t24 0" fill="none" stroke="#fff" stroke-width="2.5" opacity=".7"/>
    <ellipse cx="30" cy="60" rx="12" ry="6" fill="#c9a36b"/><ellipse cx="62" cy="60" rx="12" ry="6" fill="#c9a36b"/><ellipse cx="94" cy="60" rx="12" ry="6" fill="#c9a36b"/>
    <g transform="translate(50 30)"><ellipse cx="12" cy="24" rx="12" ry="14" fill="#fff" stroke="#f0c9d6" stroke-width="2"/>
      <ellipse cx="6" cy="8" rx="4" ry="10" fill="#fff" stroke="#f0c9d6" stroke-width="2"/><ellipse cx="18" cy="8" rx="4" ry="10" fill="#fff" stroke="#f0c9d6" stroke-width="2"/>
      <circle cx="8" cy="22" r="1.6" fill="#444"/><circle cx="17" cy="22" r="1.6" fill="#444"/><circle cx="12.5" cy="26" r="1.6" fill="#ff8fa3"/></g>
  </svg>`;
}

/** 沙滩挖宝入口卡片插画：沙滩、沙坑与闪亮宝箱 */
function beachCardSvg(): string {
  return `<svg viewBox="0 0 120 80" role="img" aria-hidden="true">
    <defs><linearGradient id="bcSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfeaf7"/><stop offset="1" stop-color="#e9f7d9"/></linearGradient></defs>
    <rect x="0" y="0" width="120" height="80" rx="14" fill="url(#bcSky)"/>
    <path d="M0 46 q30 -8 60 0 t60 0 V80 H0 Z" fill="#f5d98f"/>
    <path d="M0 46 q30 -8 60 0 t60 0" fill="none" stroke="#4fb8e8" stroke-width="4"/>
    <ellipse cx="34" cy="62" rx="13" ry="5" fill="#dcb06a"/><path d="M24 62 q10 7 20 0" fill="none" stroke="#b98b45" stroke-width="2"/>
    <g transform="translate(70 40)"><rect x="0" y="14" width="30" height="20" rx="3" fill="#b5763a" stroke="#8a5324" stroke-width="2"/>
      <path d="M0 14 q15 -14 30 0 Z" fill="#c98a49" stroke="#8a5324" stroke-width="2"/><rect x="12" y="18" width="6" height="9" rx="2" fill="#ffd35c"/>
      <path d="M15 2 l2 4 4 1 -4 1 -2 4 -2 -4 -4 -1 4 -1 Z" fill="#fff3a8"/></g>
  </svg>`;
}

/** 丛林探险入口卡片插画：丛林、树洞与神秘遗迹 */
function jungleCardSvg(): string {
  return `<svg viewBox="0 0 120 80" role="img" aria-hidden="true">
    <defs><linearGradient id="jgSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe6a8"/><stop offset="1" stop-color="#eaf6d8"/></linearGradient></defs>
    <rect x="0" y="0" width="120" height="80" rx="14" fill="url(#jgSky)"/>
    <path d="M0 60 Q30 36 60 60 Q90 36 120 60 V80 H0 Z" fill="#3E8A3E" opacity=".85"/>
    <path d="M14 58 Q16 26 40 26 Q64 26 66 58 Z" fill="#6E4A28" stroke="#4E3218" stroke-width="2"/>
    <path d="M28 58 Q30 40 40 40 Q50 40 52 58 Z" fill="#2A1A0E"/>
    <g fill="#2F9E5C"><path d="M78 30 Q82 12 90 30 Q98 12 102 30 Z"/><path d="M84 46 Q88 30 94 46 Q100 30 104 46 Z"/></g>
    <g fill="#FFD23F"><circle cx="24" cy="66" r="2.5"/><circle cx="56" cy="68" r="2"/><circle cx="98" cy="66" r="2.5"/></g>
  </svg>`;
}

/** 海底探险入口卡片插画：深蓝海水、珊瑚与潜水的小兔子 */
function oceanCardSvg(): string {
  return `<svg viewBox="0 0 120 80" role="img" aria-hidden="true">
    <defs><linearGradient id="ocSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fd8e8"/><stop offset="1" stop-color="#1b6fa8"/></linearGradient></defs>
    <rect x="0" y="0" width="120" height="80" rx="14" fill="url(#ocSea)"/>
    <g fill="#ffffff" opacity=".55"><circle cx="22" cy="20" r="3"/><circle cx="30" cy="12" r="2"/><circle cx="96" cy="26" r="2.6"/><circle cx="104" cy="16" r="1.8"/></g>
    <path d="M0 74 q20 -18 40 0 t40 0 t40 0 V80 H0 Z" fill="#0d5a86"/>
    <path d="M20 74 q4 -20 10 0 M30 74 q-2 -14 4 0 M92 74 q4 -22 11 0" fill="none" stroke="#e8798f" stroke-width="3" stroke-linecap="round"/>
    <g transform="translate(50 26)"><ellipse cx="12" cy="24" rx="12" ry="14" fill="#fff" stroke="#f0c9d6" stroke-width="2"/>
      <ellipse cx="6" cy="8" rx="4" ry="10" fill="#fff" stroke="#f0c9d6" stroke-width="2"/><ellipse cx="18" cy="8" rx="4" ry="10" fill="#fff" stroke="#f0c9d6" stroke-width="2"/>
      <circle cx="8" cy="22" r="1.6" fill="#444"/><circle cx="17" cy="22" r="1.6" fill="#444"/><circle cx="12.5" cy="26" r="1.6" fill="#ff8fa3"/>
      <ellipse cx="24" cy="30" rx="4" ry="2.4" fill="#ffd35c" opacity=".9"/></g>
    <path d="M96 50 q6 -5 12 0 q-6 5 -12 0 Z" fill="#ffb84d"/><path d="M108 50 l5 -4 v8 Z" fill="#ffb84d"/>
  </svg>`;
}

export interface MainMenuHandlers {
  onStart: () => void;
  onLevelSelect: () => void;
  onPractice: () => void;
  onReport: () => void;
  onToggleSound: () => void;
  onOpenChest: () => void;
  onOpenWardrobe: () => void;
  onOpenStyle: () => void;
  onOpenFruitShop: () => void;
  /** 把当前存档保存成 .txt 文件 */
  onBackupFile: () => void;
  /** 从 .txt 存档文件恢复进度 */
  onRestoreFile: () => void;
  /** 暂不提醒备份，推迟一天 */
  onSnoozeBackup: () => void;
  /** 微信扫码登录，进度存云端 */
  onSignIn: () => void;
  /** 打开账号菜单，展示退出登录 */
  onAccount: () => void;
  /** 进入第二场景沙滩挖宝 */
  onBeach: () => void;
  /** 进入第三场景丛林探险 */
  onJungle: () => void;
  /** 进入第四场景海底探险 */
  onOcean: () => void;
  /** 星星商店兑换超级惊喜 */
  onStarExchange: () => void;
  /** 星星商店兑换上古神兽 */
  onBeastExchange: () => void;
}

export interface MainMenuOptions {
  /** 是否有未备份的新进度，为真时显示备份提醒条 */
  backupReminder?: boolean;
  /** 账号入口状态，云平台未接入时不传 */
  auth?: AuthChipOptions;
}

export function renderMainMenu(record: LearningRecord, handlers: MainMenuHandlers, options: MainMenuOptions = {}): HTMLElement {
  const section = document.createElement('section');
  section.className = 'page page-menu';
  const completed = record.completedLevels.length;
  const pending = pendingChestCount(record.totalCarrots);
  const carrotsLeft = carrotsToNextChest(record.totalCarrots);
  const jungleProgress = ensureJungleProgress(record);
  const starCost = starExchangeCost(jungleProgress.superSurpriseCount ?? 0);
  const beastCost = beastExchangeCost(jungleProgress.beastExchangeCount ?? 0);
  section.innerHTML = `
    <div class="menu-scene">
      <div class="menu-sky">
        <div class="menu-sun"></div>
        <div class="menu-cloud menu-cloud-one"></div>
        <div class="menu-cloud menu-cloud-two"></div>
      </div>
      <div class="menu-hills"></div>
      <div class="menu-ground"></div>
      <div class="menu-trees menu-trees-left">${treeSvg(0)}${treeSvg(2)}</div>
      <div class="menu-trees menu-trees-right">${treeSvg(1)}${treeSvg(0)}</div>
      <div class="menu-flowers">${flowerSvg('#FF8FA3')}${flowerSvg('#FFD166')}${flowerSvg('#B388FF')}</div>
    </div>

    <header class="menu-topbar safe-top">
      <div class="menu-counters">
        <div class="coin-counter">${coinSvg()}<span id="menu-coins">${record.totalCoins}</span><span class="coin-label">金币</span></div>
        <div class="carrot-counter">${carrotSvg()}<span id="menu-carrots">${record.totalCarrots}</span><span class="coin-label">胡萝卜</span></div>
      </div>
      <div class="menu-topbar-right">
        ${options.auth ? renderAuthChip(options.auth) : ''}
        <button class="icon-btn sound-toggle" type="button" aria-label="切换音效" title="切换音效">
          <span class="sound-icon">${record.soundEnabled ? '♪' : '×'}</span>
          <span class="sound-label">${record.soundEnabled ? '音效开' : '音效关'}</span>
        </button>
      </div>
    </header>
    <div class="menu-version" id="menu-version">${APP_VERSION}</div>

    <div class="menu-content">
      ${options.backupReminder ? `
      <div class="backup-reminder" data-backup-reminder>
        <div class="backup-reminder-icon">💾</div>
        <div class="backup-reminder-text">
          <strong>把进度存一份到文件吧</strong>
          <span>浏览器清缓存会弄丢金币和胡萝卜，存成文件最保险</span>
        </div>
        <div class="backup-reminder-actions">
          <button class="btn btn-primary btn-mini" type="button" data-action="backup-file">立即保存</button>
          <button class="btn btn-ghost btn-mini" type="button" data-action="snooze-backup">以后再说</button>
        </div>
      </div>` : ''}
      <div class="menu-hero">
        <div class="logo-badge">${starSvg(true)}<span>数学小游戏</span></div>
        <h1 class="game-logo">数字探险岛</h1>
        <p class="game-subtitle">四个游戏，一起探险</p>
        <p class="menu-desc">选一个开始吧！</p>
        <div class="menu-game-picker">
          <button class="game-card game-card-river" type="button" data-action="start" aria-label="数字过河">
            <span class="game-card-art">${riverCardSvg()}</span>
            <span class="game-card-title">数字过河</span>
            <span class="game-card-desc">答对题目，帮小兔子跳过河流</span>
          </button>
          <button class="game-card game-card-beach" type="button" data-action="beach" aria-label="沙滩挖宝">
            <span class="game-card-art">${beachCardSvg()}</span>
            <span class="game-card-title">沙滩挖宝</span>
            <span class="game-card-desc">闯关挖宝，认识海洋小伙伴</span>
          </button>
          <button class="game-card game-card-jungle" type="button" data-action="jungle" aria-label="丛林探险">
            <span class="game-card-art jungle-card-art">
              <span class="jungle-card-fallback">${jungleCardSvg()}</span>
              <img src="./jungle/region1-forest.webp" alt="丛林探险" onerror="this.style.display='none'">
            </span>
            <span class="game-card-title">丛林探险</span>
            <span class="game-card-desc">穿越丛林遗迹，结识动物朋友</span>
          </button>
          <button class="game-card game-card-ocean" type="button" data-action="ocean" aria-label="海底探险">
            <span class="game-card-art">${oceanCardSvg()}</span>
            <span class="game-card-title">海底探险</span>
            <span class="game-card-desc">潜入大海深处，认识海洋伙伴</span>
          </button>
        </div>
      </div>
      <div class="menu-mascot" id="menu-mascot">${rabbitSvg('happy', record.outfit, record.rabbitStyle, record.rabbitTint)}</div>
      <div class="menu-smart-chip">
        <span>聪明值 ${record.eatenFruitCount} · ${smartTitle(record.eatenFruitCount)}</span>
        <span>水果图鉴 ${collectedFruitKinds(record)}/6 · 动物朋友 ${record.unlockedAnimals.length}/8</span>
        <span class="streak-chip">连对 ${record.correctStreak}/${streakThresholdFor(record.currentDifficulty)} · 答对攒够就认识新朋友</span>
      </div>
      <div class="menu-star-zone">
        <div class="menu-star-balance">${starSvg(true)} 我的星星 <strong id="menu-star-balance">${record.starBalance}</strong><small>四个游戏通关都能攒星星</small></div>
        <div class="menu-star-shop">
          <div class="menu-star-shop-text">
            <strong>⭐ 星星商店 · 超级惊喜</strong>
            <span>${starCost} 星兑换一次，必得史诗及以上宝物，还有大额金币</span>
          </div>
          <button class="btn btn-primary btn-mini" type="button" data-action="star-exchange" ${record.starBalance >= starCost ? '' : 'disabled'}>兑换 · ${starCost} 星</button>
        </div>
        <div class="menu-star-shop menu-beast-shop">
          <div class="menu-star-shop-text">
            <strong>🐉 星星商店 · 上古神兽</strong>
            <span>${beastCost} 星请来麒麟、神龙、玄武或凤凰，比传说更稀有</span>
          </div>
          <button class="btn btn-primary btn-mini" type="button" data-action="beast-exchange" ${record.starBalance >= beastCost ? '' : 'disabled'}>兑换 · ${beastCost} 星</button>
        </div>
      </div>
      <button class="chest-badge ${pending > 0 ? 'is-ready' : ''}" id="menu-chest" type="button" data-action="open-chest" ${pending > 0 ? '' : 'disabled'}>
        <span class="chest-badge-icon">${chestSvg(pending > 0)}</span>
        <span class="chest-badge-text">
          <span class="chest-badge-title">皮肤宝箱 <strong id="menu-chest-count">${pending}</strong> 个</span>
          <small>${pending > 0 ? '点这里打开，挑一件饰品' : `再攒 ${carrotsLeft} 根胡萝卜得宝箱`}</small>
        </span>
      </button>
      <div class="menu-actions">
        <button class="btn btn-secondary" type="button" data-action="level">过河选关</button>
        <button class="btn btn-secondary" type="button" data-action="practice">专项练习</button>
        <button class="btn btn-secondary" type="button" data-action="style">换造型</button>
        <button class="btn btn-secondary" type="button" data-action="wardrobe">我的装扮</button>
        <button class="btn btn-fruit" type="button" data-action="fruit-shop">水果铺 ${coinSvg()}</button>
        <button class="btn btn-ghost" type="button" data-action="report">学习记录</button>
        <button class="btn btn-file" type="button" data-action="restore-file">从文件恢复存档</button>
      </div>
      <div class="menu-progress">已经完成 <strong>${completed}</strong> 个关卡，继续加油！</div>
    </div>
  `;

  section.querySelector('[data-action="start"]')?.addEventListener('click', handlers.onStart);
  section.querySelector('[data-action="beach"]')?.addEventListener('click', handlers.onBeach);
  section.querySelector('[data-action="jungle"]')?.addEventListener('click', handlers.onJungle);
  section.querySelector('[data-action="ocean"]')?.addEventListener('click', handlers.onOcean);
  section.querySelector('[data-action="star-exchange"]')?.addEventListener('click', handlers.onStarExchange);
  section.querySelector('[data-action="beast-exchange"]')?.addEventListener('click', handlers.onBeastExchange);
  section.querySelector('[data-action="level"]')?.addEventListener('click', handlers.onLevelSelect);
  section.querySelector('[data-action="practice"]')?.addEventListener('click', handlers.onPractice);
  section.querySelector('[data-action="report"]')?.addEventListener('click', handlers.onReport);
  section.querySelector('[data-action="open-chest"]')?.addEventListener('click', handlers.onOpenChest);
  section.querySelector('[data-action="wardrobe"]')?.addEventListener('click', handlers.onOpenWardrobe);
  section.querySelector('[data-action="style"]')?.addEventListener('click', handlers.onOpenStyle);
  section.querySelector('[data-action="fruit-shop"]')?.addEventListener('click', handlers.onOpenFruitShop);
  section.querySelector('[data-action="restore-file"]')?.addEventListener('click', handlers.onRestoreFile);
  section.querySelector('[data-action="backup-file"]')?.addEventListener('click', handlers.onBackupFile);
  section.querySelector('[data-action="snooze-backup"]')?.addEventListener('click', handlers.onSnoozeBackup);
  section.querySelector('[data-action="sign-in"]')?.addEventListener('click', handlers.onSignIn);
  section.querySelector('[data-action="account"]')?.addEventListener('click', handlers.onAccount);
  section.querySelector('.sound-toggle')?.addEventListener('click', handlers.onToggleSound);
  return section;
}

export function updateMenuCoins(root: HTMLElement, coins: number): void {
  const element = root.querySelector('#menu-coins');
  if (element) element.textContent = String(coins);
}

/** 通关后同步主页的胡萝卜计数与可开启宝箱数 */
export function updateMenuCarrots(root: HTMLElement, record: LearningRecord): void {
  const element = root.querySelector('#menu-carrots');
  if (element) element.textContent = String(record.totalCarrots);
  const pending = pendingChestCount(record.totalCarrots);
  const chestEl = root.querySelector('#menu-chest-count');
  if (chestEl) chestEl.textContent = String(pending);
  const badge = root.querySelector<HTMLButtonElement>('#menu-chest');
  if (badge) {
    badge.disabled = pending <= 0;
    badge.classList.toggle('is-ready', pending > 0);
    const note = badge.querySelector('small');
    const carrotsLeft = carrotsToNextChest(record.totalCarrots);
    if (note) {
      note.textContent = pending > 0
        ? '点这里打开，挑一件饰品'
        : `再攒 ${carrotsLeft} 根胡萝卜得宝箱`;
    }
  }
}
