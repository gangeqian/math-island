import { carrotSvg, chestSvg, coinSvg, flowerSvg, rabbitSvg, starSvg, treeSvg } from '../art/svg';
import type { LearningRecord } from '../core/types';
import { carrotsToNextChest, pendingChestCount } from '../services/chest';
import { collectedFruitKinds, smartTitle, streakThresholdFor } from '../services/customization';
import { renderAuthChip, type AuthChipOptions } from './auth-ui';

/** 应用版本号，首页右下角展示，便于确认是否已更新到最新版 */
export const APP_VERSION = 'V1.19.0';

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
        <p class="game-subtitle">数字过河</p>
        <p class="menu-desc">答对题目，帮小兔子跳过河流，找到对岸的宝箱！</p>
      </div>
      <div class="menu-mascot" id="menu-mascot">${rabbitSvg('happy', record.outfit, record.rabbitStyle, record.rabbitTint)}</div>
      <div class="menu-smart-chip">
        <span>聪明值 ${record.eatenFruitCount} · ${smartTitle(record.eatenFruitCount)}</span>
        <span>水果图鉴 ${collectedFruitKinds(record)}/6 · 动物朋友 ${record.unlockedAnimals.length}/8</span>
        <span class="streak-chip">连对 ${record.correctStreak}/${streakThresholdFor(record.currentDifficulty)} · 答对攒够就认识新朋友</span>
      </div>
      <button class="chest-badge ${pending > 0 ? 'is-ready' : ''}" id="menu-chest" type="button" data-action="open-chest" ${pending > 0 ? '' : 'disabled'}>
        <span class="chest-badge-icon">${chestSvg(pending > 0)}</span>
        <span class="chest-badge-text">
          <span class="chest-badge-title">皮肤宝箱 <strong id="menu-chest-count">${pending}</strong> 个</span>
          <small>${pending > 0 ? '点这里打开，挑一件饰品' : `再攒 ${carrotsLeft} 根胡萝卜得宝箱`}</small>
        </span>
      </button>
      <div class="menu-actions">
        <button class="btn btn-primary btn-start" type="button" data-action="start">开始游戏</button>
        <button class="btn btn-secondary" type="button" data-action="level">选择关卡</button>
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
