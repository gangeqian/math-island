import { animalSvg, coinSvg } from '../art/svg';
import { trackEvent, trackPage } from '../services/analytics';
import { generatePracticeQuestions, generateQuestions } from '../math/question-generator';
import { LEVELS_PER_DIFFICULTY } from '../math/difficulty';
import { defaultRandom } from '../math/random';
import type {
  AnimalId,
  ChestOption,
  DifficultyLevel,
  FruitId,
  KnowledgePoint,
  LearningRecord,
  Question,
  QuestionAttempt,
  RabbitStyle,
} from './types';
import { EventBus } from './event-bus';
import { StateMachine } from './state-machine';
import { createScene, type SceneController, type SceneId } from '../games/types';
import { generateBeachQuestions } from '../games/beach-treasure/questionGenerator';
import { beachLevel, regionOfLevel } from '../games/beach-treasure/beachLevels';
import {
  ensureBeachProgress,
  regionUnlocked,
} from '../games/beach-treasure/progress';
import {
  beachStarCap,
  commitBeachLevelCompletion,
  type BeachCompletionResult,
} from '../games/beach-treasure/rewardEngine';
import { commitDig, pendingTreasureRoll, reserveDig } from '../games/beach-treasure/diggingEngine';
import { renderBeachHub, renderBeachLevels } from '../ui/beach-hub';
import { renderBeachMap, renderTreasureReveal } from '../ui/beach-map';
import { renderBeachCollection } from '../ui/beach-collection';
// —— 丛林探险 ——
import { generateJungleQuestions } from '../games/jungle-adventure/questionGenerator';
import { jungleLevel, regionOfLevel as jungleRegionOfLevel } from '../games/jungle-adventure/jungleLevels';
import { ensureJungleProgress, regionUnlocked as jungleRegionUnlocked } from '../games/jungle-adventure/progress';
import { commitJungleLevelCompletion, jungleStarCap } from '../games/jungle-adventure/rewardEngine';
import { starCap } from '../services/star-reward';
import type { JungleCompletionResult } from '../games/jungle-adventure/types';
import { commitExploration, exchangeMythicBeast, exchangeSuperSurprise, pendingExplorationResult, reserveExploration } from '../games/jungle-adventure/explorationEngine';
import { renderJungleHub, renderJungleLevels } from '../ui/jungle-hub';
import { renderJungleExplore, renderJungleReveal, renderJungleCollection, renderJungleJournal } from '../ui/jungle-explore';
// —— 海底探险 ——
import { generateOceanQuestions } from '../games/ocean-adventure/questionGenerator';
import { oceanLevel, regionOfLevel as oceanRegionOfLevel } from '../games/ocean-adventure/oceanLevels';
import { ensureOceanProgress, regionUnlocked as oceanRegionUnlocked } from '../games/ocean-adventure/progress';
import { commitOceanLevelCompletion, oceanStarCap } from '../games/ocean-adventure/rewardEngine';
import type { OceanCompletionResult, OceanExplorationResult } from '../games/ocean-adventure/types';
import {
  commitDive, exchangeWithShells, pendingDiveResult, reserveDive,
} from '../games/ocean-adventure/explorationEngine';
import { renderOceanHub, renderOceanLevels } from '../ui/ocean-hub';
import { renderOceanDive, renderOceanReveal, renderOceanCollection, renderOceanExchange } from '../ui/ocean-explore';
import { renderMainMenu, updateMenuCarrots, updateMenuCoins } from '../ui/main-menu';
import { renderLevelSelect } from '../ui/level-select';
import { QuestionPanel } from '../ui/question-panel';
import { renderResultPanel } from '../ui/result-panel';
import { renderChestPanel } from '../ui/chest-panel';
import { renderWardrobe } from '../ui/wardrobe';
import { renderStylePanel } from '../ui/style-panel';
import { renderFruitShop } from '../ui/fruit-shop';
import { renderFruitEating } from '../ui/fruit-eating';
import { renderLearningReport, renderPracticeSelect } from '../ui/learning-report';
import { COINS_PER_QUESTION, questionTimeLimit } from '../services/question-timer';
import type { PurchaseCurrency } from './types';
import { AudioSystem } from '../services/audio';
import {
  cloudPull,
  cloudSignIn,
  cloudSignOut,
  currentProfile,
  decideMerge,
  isCloudAvailable,
  isSignedIn,
  registerCloudAdapter,
  scheduleCloudPush,
  type CloudAdapter,
} from '../services/cloud-sync';
import { askMergeChoice, friendlyStudyDate, type AuthChipOptions } from '../ui/auth-ui';
import {
  clearLearningProgress,
  clearRecord,
  createEmptyRecord,
  decodeSaveCode,
  encodeSaveCode,
  loadRecord,
  saveRecord,
} from '../services/storage';
import { downloadSaveFile, readSaveCodeFile, todayStamp } from '../services/save-file';
import { markBackedUp, shouldRemindBackup, snoozeBackupReminder } from '../services/backup-reminder';
import {
  applyAttempt,
  applyLevelCompletion,
  calculateCarrotReward,
  createChallengeId,
  summarizeLevel,
  type LevelSummary,
} from '../services/rewards';
import {
  CARROTS_PER_CHEST,
  equipOption,
  generateChestOptions,
  ownedKey,
  pendingChestCount,
  treasureChestCount,
  unequipOption,
} from '../services/chest';
import {
  animalById,
  breakStreak,
  buyAndEatFruit,
  buyStyle,
  registerCorrectStreak,
  restoreNaturalTint,
  streakThresholdFor,
  visibleCheeringAnimals,
} from '../services/customization';

type GameEvents = {
  coinsChanged: number;
  carrotsChanged: number;
};

const ENCOURAGEMENTS = ['再想一想，你可以的！', '差一点点，换个方法试试！', '别着急，慢慢数一数！'];

export class GameManager {
  private readonly root: HTMLElement;
  private readonly machine = new StateMachine();
  private readonly bus = new EventBus<GameEvents>();
  private readonly audio = new AudioSystem();
  private record: LearningRecord = loadRecord();
  private selectedLevel: DifficultyLevel;
  private stage = 1;
  private practicePoint: KnowledgePoint | null = null;
  private questions: Question[] = [];
  private questionIndex = 0;
  private attempts: QuestionAttempt[] = [];
  private wrongCountCurrent = 0;
  private usedHintCurrent = false;
  private levelWrongTotal = 0;
  private roundCoinsEarned = 0;
  private newChestsThisLevel = 0;
  /** 宝箱面板返回目标：从主页进入返回主页，从结算页进入返回结算页 */
  private chestReturn: 'menu' | 'result' = 'menu';
  private lastSummary: LevelSummary | null = null;
  private lastDurationMs = 0;
  /** 本关新认识的动物朋友，结算页展示 */
  private newAnimalThisLevel: AnimalId | null = null;
  /** 本关超时题数与因此少得的金币 */
  private timeoutCount = 0;
  private coinsLostToTimeout = 0;
  /** 本关因答错两次被跳过的题数，仅用于结算展示 */
  private wrongSkipped = 0;
  /** 本关答错过的题数，每题只计一次，是金币与胡萝卜惩罚的基数 */
  private wrongAnswered = 0;
  /** 本题是否已扣过超时金币，避免超时后继续作答重复扣款 */
  private currentQuestionTimedOut = false;

  // —— 有效答题计时（单调时钟，只在题目可交互时走表）——
  private challengeId = '';
  private sessionActiveAnswerMs = 0;
  private sessionSubmissionCount = 0;
  private sessionCorrectSubmissions = 0;
  private answerClockStart: number | null = null;
  private levelStartTime = 0;

  private scene: SceneController | null = null;
  private sceneId: SceneId = 'river';
  private beachLevelId: number | null = null;
  private beachRegion = 1;
  private selectedPit: string | null = null;
  private digging = false;
  private beachCompletion: BeachCompletionResult | null = null;
  // —— 丛林探险状态 ——
  private jungleLevelId: number | null = null;
  private jungleRegion = 1;
  private selectedSpot: string | null = null;
  private exploring = false;
  private jungleCompletion: JungleCompletionResult | null = null;
  // —— 海底探险状态 ——
  private oceanLevelId: number | null = null;
  private oceanRegion = 1;
  private oceanCompletion: OceanCompletionResult | null = null;
  private panel: QuestionPanel | null = null;
  private gameView: HTMLElement | null = null;
  private pauseOverlay: HTMLElement | null = null;
  private readonly reducedMotion: boolean;

  constructor(root: HTMLElement) {
    this.root = root;
    this.selectedLevel = this.record.currentDifficulty;
    this.audio.setEnabled(this.record.soundEnabled);
    this.reducedMotion = this.record.reducedMotion ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.bus.on('coinsChanged', (coins) => {
      for (const element of document.querySelectorAll('[data-coin-count]')) {
        element.textContent = String(coins);
      }
      updateMenuCoins(this.root, coins);
    });

    this.bus.on('carrotsChanged', () => {
      updateMenuCarrots(this.root, this.record);
    });

    document.addEventListener('visibilitychange', () => {
      document.body.classList.toggle('page-hidden', document.hidden);
      if (document.hidden) {
        this.panel?.pauseTimer();
        this.suspendAnswerClock();
      } else {
        this.resumeAnswerClock();
        this.panel?.resumeTimer();
      }
    });

    this.showMenu();
  }

  /**
   * 渲染视图。默认回到页面顶部；局部刷新（如选关页切换难度、题量、倒计时）
   * 传 preserveScroll=true 保留当前滚动位置，避免用户又滚回顶部。
   */
  private render(view: HTMLElement, preserveScroll = false): void {
    const scrollY = preserveScroll ? window.scrollY : 0;
    this.root.replaceChildren(view);
    window.scrollTo(0, scrollY);
  }

  private disposeScene(): void {
    this.scene?.dispose();
    this.scene = null;
    this.panel?.dispose();
    this.panel = null;
    this.pauseOverlay?.remove();
    this.pauseOverlay = null;
    this.gameView = null;
    this.answerClockStart = null;
  }

  /**
   * 统一存档入口：本地写入永远同步完成，保证离线可玩、不丢进度；
   * 登录态下再登记一次防抖的云端推送，云失败也不影响本地。
   */
  private persistRecord(): void {
    const ok = saveRecord(this.record);
    if (ok) scheduleCloudPush(this.record);
  }

  /** 首页账号入口的展示状态 */
  private authOptions(): AuthChipOptions {
    return {
      available: isCloudAvailable(),
      signedIn: isSignedIn(),
      profile: currentProfile(),
    };
  }

  /** 云平台在网站应用就绪后注入适配器并回调这里，启动时对齐一次云端进度 */
  attachCloud(adapter: CloudAdapter): void {
    registerCloudAdapter(adapter);
    void this.bootstrapCloud();
  }

  /** 启动或刚登录时：云端有进度就以云端为准恢复，云端为空则把本地进度传上去 */
  private async bootstrapCloud(): Promise<void> {
    if (!isCloudAvailable() || !isSignedIn()) {
      this.showMenu();
      return;
    }
    const cloudRecord = await cloudPull();
    if (!cloudRecord) {
      // 云端还没有存档，把设备上的进度作为第一份同步上去
      scheduleCloudPush(this.record);
      this.showMenu();
      return;
    }
    const decision = decideMerge(this.record, cloudRecord);
    if (decision === 'download') {
      this.applyImportedRecord(cloudRecord);
    } else if (decision === 'ask') {
      const choice = askMergeChoice(
        friendlyStudyDate(cloudRecord.lastStudyDate),
        friendlyStudyDate(this.record.lastStudyDate),
      );
      if (choice === 'use-cloud') this.applyImportedRecord(cloudRecord);
      // 用本地则把这份推上去覆盖云端，cancel 保持现状
      if (choice === 'use-local') scheduleCloudPush(this.record);
    }
    this.showMenu();
  }

  /** 微信扫码登录：成功后走一次存档对齐 */
  private async signIn(): Promise<void> {
    const profile = await cloudSignIn();
    if (!profile) return;
    this.audio.play('click');
    await this.bootstrapCloud();
  }

  /** 已登录时点账号牌：弹出退出确认，退出后本地进度保留 */
  private accountMenu(): void {
    const profile = currentProfile();
    const name = profile?.nickname ?? '玩家';
    if (!window.confirm(`当前以 ${name} 登录，进度会自动存到云端。要退出登录吗？退出后本机进度仍保留。`)) return;
    void cloudSignOut().then(() => {
      this.audio.play('click');
      this.showMenu();
    });
  }

  private updateCoins(): void {
    this.bus.emit('coinsChanged', this.record.totalCoins);
  }

  /** 暂停走表：把当前题目已用时间并入本次挑战累计 */
  private suspendAnswerClock(): void {
    if (this.answerClockStart === null) return;
    const now = performance.now();
    this.sessionActiveAnswerMs += Math.max(0, now - this.answerClockStart);
    this.answerClockStart = null;
  }

  /** 恢复走表：仅在答题态且无暂停遮罩、页面可见时启动 */
  private resumeAnswerClock(): void {
    if (this.machine.state !== 'QUESTION') return;
    if (this.answerClockStart !== null || this.pauseOverlay || document.hidden) return;
    this.answerClockStart = performance.now();
  }

  private toggleSound(): void {
    this.record.soundEnabled = !this.record.soundEnabled;
    this.audio.setEnabled(this.record.soundEnabled);
    this.persistRecord();
    if (this.record.soundEnabled) this.audio.play('click');
    for (const button of document.querySelectorAll<HTMLButtonElement>('.sound-toggle')) {
      const icon = button.querySelector('.sound-icon');
      const label = button.querySelector('.sound-label');
      if (icon) icon.textContent = this.record.soundEnabled ? '♪' : '×';
      if (label) label.textContent = this.record.soundEnabled ? '音效开' : '音效关';
    }
  }

  showMenu(): void {
    this.machine.transition('MENU');
    trackPage('/menu');
    this.disposeScene();
    const view = renderMainMenu(this.record, {
      onStart: () => this.showLevelSelect(),
      onLevelSelect: () => this.showLevelSelect(),
      onBeach: () => this.showBeachHub(),
      onJungle: () => this.showJungleHub(),
      onOcean: () => this.showOceanHub(),
      onStarExchange: () => this.handleStarExchange('menu'),
      onBeastExchange: () => this.handleBeastExchange('menu'),
      onPractice: () => this.showPracticeSelect(),
      onReport: () => this.showReport(),
      onToggleSound: () => this.toggleSound(),
      onOpenChest: () => this.openChest('menu'),
      onOpenWardrobe: () => this.showWardrobe(),
      onOpenStyle: () => this.showStyle(),
      onOpenFruitShop: () => this.showFruitShop(),
      onBackupFile: () => this.backupToFile(),
      onRestoreFile: () => this.restoreFromFile(),
      onSnoozeBackup: () => this.snoozeBackup(),
      onSignIn: () => void this.signIn(),
      onAccount: () => this.accountMenu(),
    }, { backupReminder: shouldRemindBackup(this.record), auth: this.authOptions() });
    this.render(view);
  }

  // ——————————————— 沙滩挖宝 ———————————————

  showBeachHub(): void {
    if (!this.machine.transition('BEACH_HUB')) return;
    trackPage('/beach');
    this.disposeScene();
    const view = renderBeachHub(this.record, {
      onLevels: (region) => this.showBeachLevels(region),
      onDig: (region) => this.handleBeachDig(region),
      onQuickDig: () => this.handleBeachDig(this.beachRegion),
      onCollection: () => this.showBeachCollection(),
      onHome: () => this.showMenu(),
      onToggleLowAge: () => this.toggleLowAgeMode(),
    });
    this.render(view);
  }

  private handleBeachDig(region: number): void {
    // 没有挖宝券时先去做 5 题关卡，杜绝「不做任务直接挖宝」
    // 但挖掘中断待恢复的存档要允许进地图展示奖励
    const progress = ensureBeachProgress(this.record);
    if (progress.digTokens <= 0 && !progress.pendingDig) {
      this.showBeachLevels(region);
      return;
    }
    this.showBeachDig(region);
  }

  private toggleLowAgeMode(): void {
    const progress = ensureBeachProgress(this.record);
    progress.lowAgeMode = !progress.lowAgeMode;
    this.persistRecord();
    // 重渲染 hub 以反映开关状态；transition 到同一状态恒为 true
    this.showBeachHub();
  }

  private showBeachLevels(region: number): void {
    if (!this.machine.transition('BEACH_LEVELS')) return;
    this.beachRegion = region;
    this.render(renderBeachLevels(this.record, region, {
      onPick: (levelId) => this.startBeachLevel(levelId),
      onBack: () => this.showBeachHub(),
      onQuestionCount: (count) => {
        this.record.beachQuestionCount = count;
        this.persistRecord();
        this.showBeachLevels(region);
      },
    }));
  }

  private startBeachLevel(levelId: number): void {
    const config = beachLevel(levelId);
    if (!regionUnlocked(ensureBeachProgress(this.record), config.region)) return;
    this.audio.play('click');
    this.startSession(config.mappedDifficulty, levelId, 5, null, 'beach', levelId);
  }

  private showBeachDig(region: number): void {
    if (!this.machine.transition('BEACH_DIG')) return;
    this.disposeScene();
    this.beachRegion = region;
    this.selectedPit = null;
    this.digging = false;
    this.renderBeachMapView();
    if (ensureBeachProgress(this.record).pendingDig) {
      this.machine.schedule(() => this.revealPendingDig(), this.reducedMotion ? 80 : 400);
    }
  }

  private renderBeachMapView(): void {
    this.render(renderBeachMap(this.record, this.beachRegion, {
      selectedPit: this.selectedPit,
      digging: this.digging,
    }, {
      onRegion: (region) => {
        if (!regionUnlocked(ensureBeachProgress(this.record), region)) return;
        this.audio.play('click');
        this.showBeachDig(region);
      },
      onPick: (pit) => {
        this.audio.play('click');
        this.selectedPit = pit;
        this.digging = false;
        this.renderBeachMapView();
      },
      onConfirm: () => this.confirmDig(),
      onCancel: () => {
        this.selectedPit = null;
        this.renderBeachMapView();
      },
      onHome: () => this.showMenu(),
      onLevels: () => this.showBeachLevels(this.beachRegion),
      onCollection: () => this.showBeachCollection(),
    }));
  }

  private confirmDig(): void {
    if (!this.selectedPit) return;
    const pending = reserveDig(this.record, this.selectedPit);
    if (!pending) {
      this.renderBeachMapView();
      return;
    }
    this.persistRecord();
    this.updateCoins();
    this.digging = true;
    this.audio.play('jump');
    if (!this.machine.transition('DIGGING')) return;
    this.renderBeachMapView();
    this.machine.schedule(() => this.finishDigAnimation(), this.reducedMotion ? 200 : 900);
  }

  private finishDigAnimation(): void {
    if (this.machine.state !== 'DIGGING') return;
    const result = commitDig(this.record);
    this.persistRecord();
    this.updateCoins();
    this.bus.emit('carrotsChanged', this.record.totalCarrots);
    if (!result) {
      this.digging = false;
      this.showBeachDig(this.beachRegion);
      return;
    }
    this.audio.play('chest');
    if (!this.machine.transition('TREASURE_REVEAL')) return;
    this.digging = false;
    this.renderBeachMapView();
    const overlay = renderTreasureReveal(result, {
      onContinue: () => this.continueDig(),
      onHome: () => this.showMenu(),
    });
    this.root.appendChild(overlay);
    if (result.regionReward) this.audio.play('win');
  }

  private revealPendingDig(): void {
    if (this.machine.state !== 'BEACH_DIG') return;
    const roll = pendingTreasureRoll(this.record);
    if (!roll) return;
    const result = commitDig(this.record);
    this.persistRecord();
    this.updateCoins();
    if (!result || !this.machine.transition('TREASURE_REVEAL')) return;
    this.renderBeachMapView();
    this.root.appendChild(renderTreasureReveal(result, {
      onContinue: () => this.continueDig(),
      onHome: () => this.showMenu(),
    }));
  }

  private continueDig(): void {
    this.root.querySelector('.beach-reveal')?.remove();
    this.selectedPit = null;
    this.showBeachDig(this.beachRegion);
  }

  private showBeachCollection(): void {
    if (!this.machine.transition('BEACH_COLLECTION')) return;
    this.render(renderBeachCollection(this.record, {
      onBack: () => {
        if (this.machine.state === 'BEACH_COLLECTION') this.showBeachHub();
      },
    }));
  }

  // ——————————————— 丛林探险 ———————————————

  showJungleHub(): void {
    if (!this.machine.transition('JUNGLE_HUB')) return;
    trackPage('/jungle');
    this.disposeScene();
    const view = renderJungleHub(this.record, {
      onLevels: (region) => this.showJungleLevels(region),
      onExplore: (region) => this.handleJungleExplore(region),
      onQuickExplore: () => this.handleJungleExplore(this.jungleRegion),
      onCollection: () => this.showJungleCollection(),
      onJournal: () => this.showJungleJournal(),
      onHome: () => this.showMenu(),
      onToggleLowAge: () => this.toggleJungleLowAge(),
      onStarExchange: () => this.handleStarExchange(),
      onBeastExchange: () => this.handleBeastExchange(),
    });
    this.render(view);
  }

  private handleStarExchange(from: 'menu' | 'jungle' = 'jungle'): void {
    const result = exchangeSuperSurprise(this.record, this.jungleRegion, defaultRandom);
    if (!result) return;
    this.persistRecord();
    this.updateCoins();
    this.audio.play('chest');
    const back = from === 'menu' ? () => this.showMenu() : () => this.showJungleHub();
    this.root.appendChild(renderJungleReveal(result, {
      onContinue: () => {
        this.root.querySelector('.jungle-reveal')?.remove();
        back();
      },
      onHome: () => this.showMenu(),
    }));
    if (result.unlockedRewards.length > 0) this.audio.play('win');
  }

  private handleBeastExchange(from: 'menu' | 'jungle' = 'jungle'): void {
    const result = exchangeMythicBeast(this.record, defaultRandom);
    if (!result) return;
    this.persistRecord();
    this.updateCoins();
    this.audio.play('chest');
    const back = from === 'menu' ? () => this.showMenu() : () => this.showJungleHub();
    this.root.appendChild(renderJungleReveal(result, {
      onContinue: () => {
        this.root.querySelector('.jungle-reveal')?.remove();
        back();
      },
      onHome: () => this.showMenu(),
    }));
    this.audio.play('win');
  }

  private toggleJungleLowAge(): void {
    const progress = ensureJungleProgress(this.record);
    progress.lowAgeMode = !progress.lowAgeMode;
    this.persistRecord();
    this.showJungleHub();
  }

  private handleJungleExplore(region: number): void {
    const progress = ensureJungleProgress(this.record);
    // 没有探险券时先做 5 题关卡；待恢复事务允许进地图展示奖励
    if (progress.explorationTokens <= 0 && !progress.pendingExploration) {
      this.showJungleLevels(region);
      return;
    }
    this.showJungleExplore(region);
  }

  private showJungleLevels(region: number): void {
    if (!this.machine.transition('JUNGLE_LEVELS')) return;
    this.jungleRegion = region;
    this.render(renderJungleLevels(this.record, region, {
      onPick: (levelId) => this.startJungleLevel(levelId),
      onBack: () => this.showJungleHub(),
      onQuestionCount: (count) => {
        this.record.jungleQuestionCount = count;
        this.persistRecord();
        this.showJungleLevels(region);
      },
    }));
  }

  private startJungleLevel(levelId: number): void {
    const config = jungleLevel(levelId);
    if (!jungleRegionUnlocked(ensureJungleProgress(this.record), config.region)) return;
    this.audio.play('click');
    this.startSession(config.mappedDifficulty, levelId, 5, null, 'jungle', levelId);
  }

  private showJungleExplore(region: number): void {
    if (!this.machine.transition('JUNGLE_EXPLORE')) return;
    this.disposeScene();
    this.jungleRegion = region;
    this.selectedSpot = null;
    this.exploring = false;
    this.renderJungleExploreView();
    if (ensureJungleProgress(this.record).pendingExploration) {
      this.machine.schedule(() => this.revealPendingExploration(), this.reducedMotion ? 80 : 400);
    }
  }

  private renderJungleExploreView(): void {
    this.render(renderJungleExplore(this.record, this.jungleRegion, {
      selectedSpot: this.selectedSpot,
      exploring: this.exploring,
    }, {
      onRegion: (region) => {
        if (!jungleRegionUnlocked(ensureJungleProgress(this.record), region)) return;
        this.audio.play('click');
        this.showJungleExplore(region);
      },
      onPick: (spot) => {
        this.audio.play('click');
        this.selectedSpot = spot;
        this.exploring = false;
        this.renderJungleExploreView();
      },
      onConfirm: () => this.confirmExploration(),
      onCancel: () => {
        this.selectedSpot = null;
        this.renderJungleExploreView();
      },
      onHome: () => this.showMenu(),
      onLevels: () => this.showJungleLevels(this.jungleRegion),
      onCollection: () => this.showJungleCollection(),
    }));
  }

  private confirmExploration(): void {
    if (!this.selectedSpot) return;
    const pending = reserveExploration(this.record, this.selectedSpot);
    if (!pending) {
      this.renderJungleExploreView();
      return;
    }
    this.persistRecord();
    this.updateCoins();
    this.exploring = true;
    this.audio.play('jump');
    if (!this.machine.transition('EXPLORING')) return;
    this.renderJungleExploreView();
    this.machine.schedule(() => this.finishExplorationAnimation(), this.reducedMotion ? 220 : 950);
  }

  private finishExplorationAnimation(): void {
    if (this.machine.state !== 'EXPLORING') return;
    const result = commitExploration(this.record);
    this.persistRecord();
    this.updateCoins();
    this.bus.emit('carrotsChanged', this.record.totalCarrots);
    if (!result) {
      this.exploring = false;
      this.showJungleExplore(this.jungleRegion);
      return;
    }
    this.audio.play('chest');
    if (!this.machine.transition('EXPLORE_REVEAL')) return;
    this.exploring = false;
    this.renderJungleExploreView();
    const overlay = renderJungleReveal(result, {
      onContinue: () => this.continueExploration(),
      onHome: () => this.showMenu(),
    });
    this.root.appendChild(overlay);
    if (result.unlockedRewards.length > 0) this.audio.play('win');
  }

  private revealPendingExploration(): void {
    if (this.machine.state !== 'JUNGLE_EXPLORE') return;
    if (!pendingExplorationResult(this.record)) return;
    const result = commitExploration(this.record);
    this.persistRecord();
    this.updateCoins();
    if (!result || !this.machine.transition('EXPLORE_REVEAL')) return;
    this.renderJungleExploreView();
    this.root.appendChild(renderJungleReveal(result, {
      onContinue: () => this.continueExploration(),
      onHome: () => this.showMenu(),
    }));
  }

  private continueExploration(): void {
    this.root.querySelector('.jungle-reveal')?.remove();
    this.selectedSpot = null;
    this.showJungleExplore(this.jungleRegion);
  }

  private showJungleCollection(): void {
    if (!this.machine.transition('JUNGLE_COLLECTION')) return;
    this.render(renderJungleCollection(this.record, {
      onBack: () => {
        if (this.machine.state === 'JUNGLE_COLLECTION') this.showJungleHub();
      },
    }));
  }

  private showJungleJournal(): void {
    if (!this.machine.transition('JUNGLE_JOURNAL')) return;
    this.render(renderJungleJournal(this.record, () => this.showJungleHub()));
  }

  // ——————————————— 海底探险 ———————————————

  showOceanHub(): void {
    if (!this.machine.transition('OCEAN_HUB')) return;
    trackPage('/ocean');
    this.disposeScene();
    const view = renderOceanHub(this.record, {
      onLevels: (region) => this.showOceanLevels(region),
      onDive: (region) => this.handleOceanDive(region),
      onQuickDive: () => this.handleOceanDive(this.oceanRegion),
      onCollection: () => this.showOceanCollection(),
      onExchange: () => this.showOceanExchange(),
      onHome: () => this.showMenu(),
      onToggleLowAge: () => this.toggleOceanLowAge(),
    });
    this.render(view);
  }

  private toggleOceanLowAge(): void {
    const progress = ensureOceanProgress(this.record);
    progress.lowAgeMode = !progress.lowAgeMode;
    this.persistRecord();
    this.showOceanHub();
  }

  private handleOceanDive(region: number): void {
    const progress = ensureOceanProgress(this.record);
    if (progress.diveTokens <= 0 && !progress.pendingDive) {
      this.showOceanLevels(region);
      return;
    }
    this.showOceanDive(region);
  }

  private showOceanLevels(region: number): void {
    if (!this.machine.transition('OCEAN_LEVELS')) return;
    this.oceanRegion = region;
    this.render(renderOceanLevels(this.record, region, {
      onPick: (levelId) => this.startOceanLevel(levelId),
      onBack: () => this.showOceanHub(),
      onQuestionCount: (count) => {
        this.record.oceanQuestionCount = count;
        this.persistRecord();
        this.showOceanLevels(region);
      },
    }));
  }

  private startOceanLevel(levelId: number): void {
    const config = oceanLevel(levelId);
    if (!oceanRegionUnlocked(ensureOceanProgress(this.record), config.region)) return;
    this.audio.play('click');
    this.startSession(config.mappedDifficulty, levelId, 5, null, 'ocean', levelId);
  }

  private showOceanDive(region: number): void {
    if (!this.machine.transition('OCEAN_DIVE')) return;
    this.disposeScene();
    this.oceanRegion = region;
    this.renderOceanDiveView();
    if (ensureOceanProgress(this.record).pendingDive) {
      this.machine.schedule(() => this.revealPendingDive(), this.reducedMotion ? 80 : 400);
    }
  }

  private renderOceanDiveView(): void {
    this.render(renderOceanDive(this.record, this.oceanRegion, {
      onSpot: (spot) => this.confirmDive(spot),
      onBack: () => this.showOceanHub(),
      onCollection: () => this.showOceanCollection(),
      onHome: () => this.showMenu(),
    }));
  }

  private confirmDive(spotId: string): void {
    const pending = reserveDive(this.record, spotId);
    if (!pending) {
      this.renderOceanDiveView();
      return;
    }
    this.persistRecord();
    this.updateCoins();
    this.audio.play('jump');
    if (!this.machine.transition('DIVING')) return;
    this.renderOceanDiveView();
    this.machine.schedule(() => this.finishDiveAnimation(), this.reducedMotion ? 220 : 950);
  }

  private finishDiveAnimation(): void {
    if (this.machine.state !== 'DIVING') return;
    const result = commitDive(this.record);
    this.persistRecord();
    this.updateCoins();
    this.bus.emit('carrotsChanged', this.record.totalCarrots);
    if (!result) {
      this.showOceanDive(this.oceanRegion);
      return;
    }
    this.audio.play('chest');
    if (!this.machine.transition('DIVE_REVEAL')) return;
    this.renderOceanDiveView();
    this.root.appendChild(this.oceanRevealOverlay(result, () => this.continueDive()));
    if (result.unlockedRewards.length > 0) this.audio.play('win');
  }

  private revealPendingDive(): void {
    if (this.machine.state !== 'OCEAN_DIVE') return;
    if (!pendingDiveResult(this.record)) return;
    const result = commitDive(this.record);
    this.persistRecord();
    this.updateCoins();
    if (!result || !this.machine.transition('DIVE_REVEAL')) return;
    this.renderOceanDiveView();
    this.root.appendChild(this.oceanRevealOverlay(result, () => this.continueDive()));
  }

  private oceanRevealOverlay(result: OceanExplorationResult, onContinue: () => void): HTMLElement {
    return renderOceanReveal(result, {
      onContinue,
      onHome: () => this.showMenu(),
    });
  }

  private continueDive(): void {
    this.root.querySelector('.ocean-reveal')?.remove();
    this.showOceanDive(this.oceanRegion);
  }

  private showOceanCollection(): void {
    if (!this.machine.transition('OCEAN_COLLECTION')) return;
    this.render(renderOceanCollection(this.record, {
      onBack: () => this.showOceanHub(),
    }));
  }

  private showOceanExchange(): void {
    if (!this.machine.transition('OCEAN_EXCHANGE')) return;
    this.render(renderOceanExchange(this.record, {
      onExchange: (treasureId) => this.handleShellExchange(treasureId),
      onBack: () => this.showOceanHub(),
    }));
  }

  private handleShellExchange(treasureId: string): void {
    const result = exchangeWithShells(this.record, treasureId, defaultRandom);
    if (!result) return;
    this.persistRecord();
    this.updateCoins();
    this.audio.play('chest');
    this.showOceanExchange();
    this.root.appendChild(this.oceanRevealOverlay(result, () => {
      this.root.querySelector('.ocean-reveal')?.remove();
      this.showOceanHub();
    }));
    if (result.unlockedRewards.length > 0) this.audio.play('win');
  }

  /** 保存存档到文件：下载 txt 并记录备份指纹 */
  private backupToFile(): void {
    downloadSaveFile(encodeSaveCode(this.record), todayStamp());
    markBackedUp(this.record);
    this.audio.play('click');
    // 首页提醒条要立刻消失；报告页有自己的提示文案，不重渲染
    if (this.machine.state === 'MENU') this.showMenu();
  }

  /** 暂不提醒：推迟一天后再提示 */
  private snoozeBackup(): void {
    snoozeBackupReminder();
    this.audio.play('click');
    this.showMenu();
  }

  /** 弹出系统文件选择器，返回用户选中的文件；取消返回 null */
  private pickSaveFile(): Promise<File | null> {
    return new Promise((resolve) => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = '.txt,text/plain';
      input.style.display = 'none';
      let settled = false;
      const finish = (file: File | null): void => {
        if (settled) return;
        settled = true;
        input.remove();
        resolve(file);
      };
      input.addEventListener('change', () => finish(input.files?.[0] ?? null));
      // 部分浏览器在取消选择时不触发 change，用 cancel 事件与窗口重新聚焦兜底
      input.addEventListener('cancel', () => finish(null));
      window.addEventListener('focus', () => {
        window.setTimeout(() => {
          if (settled) return;
          if (!input.files?.length) finish(null);
        }, 600);
      }, { once: true });
      document.body.appendChild(input);
      input.click();
    });
  }

  /** 从文件恢复存档：读取文件里的存档码，校验后覆盖当前进度 */
  private async restoreFromFile(): Promise<{ ok: boolean; error?: string }> {
    const file = await this.pickSaveFile();
    if (!file) return { ok: false, error: '没有选中文件' };
    let code: string;
    try {
      code = await readSaveCodeFile(file);
    } catch {
      return { ok: false, error: '读取文件失败，请重新选择' };
    }
    const result = decodeSaveCode(code);
    if (!result.record) return { ok: false, error: result.error };
    this.applyImportedRecord(result.record);
    return { ok: true };
  }

  /** 应用一份导入的存档，覆盖当前进度并同步界面状态 */
  private applyImportedRecord(record: LearningRecord): void {
    this.record = record;
    this.persistRecord();
    markBackedUp(this.record);
    this.selectedLevel = 1;
    this.audio.setEnabled(this.record.soundEnabled);
    this.updateCoins();
  }

  /** 换造型：五款基本款免费切换，八款小动物造型购买解锁后可选 */
  private showStyle(): void {
    if (!this.machine.transition('STYLE_SELECT')) return;
    trackPage('/style');
    this.disposeScene();
    this.render(this.buildStyle());
  }

  private buildStyle(): HTMLElement {
    return renderStylePanel(this.record, {
      onBack: () => this.showMenu(),
      onSelect: (style: RabbitStyle) => {
        this.record.rabbitStyle = style;
        this.persistRecord();
        this.audio.play('click');
        this.render(this.buildStyle());
      },
      onBuy: (style: RabbitStyle, currency: PurchaseCurrency) => {
        const result = buyStyle(this.record, style, currency);
        if (!result.ok) {
          this.audio.play('wrong');
          this.render(this.buildStyle());
          return;
        }
        // 买下即穿上，金币或胡萝卜在 buyStyle 内已扣除
        this.record.rabbitStyle = style;
        this.persistRecord();
        this.updateCoins();
        this.bus.emit('carrotsChanged', this.record.totalCarrots);
        this.audio.play('chest');
        trackEvent('progress', 'style_unlock', style);
        this.render(this.buildStyle());
      },
    });
  }

  /** 水果铺：花金币买水果，进入吃水果动图 */
  private showFruitShop(): void {
    if (!this.machine.transition('FRUIT_SHOP')) return;
    trackPage('/fruit-shop');
    this.disposeScene();
    this.render(this.buildFruitShop());
  }

  private buildFruitShop(): HTMLElement {
    return renderFruitShop(this.record, {
      onBack: () => this.showMenu(),
      onBuy: (fruit: FruitId) => this.buyFruit(fruit),
      onRestore: () => this.restoreNatural(),
    });
  }

  private buyFruit(fruit: FruitId): void {
    const result = buyAndEatFruit(this.record, fruit, defaultRandom);
    if (!result.ok) return;
    trackEvent('shop', 'buy_fruit', fruit);
    this.persistRecord();
    this.updateCoins();
    this.audio.play('correct');
    if (!this.machine.transition('FRUIT_EATING')) return;
    this.render(renderFruitEating(this.record, fruit, result, {
      onDone: () => {
        this.audio.play('click');
        if (!this.machine.transition('FRUIT_SHOP')) return;
        this.render(this.buildFruitShop());
      },
      onRestore: () => this.restoreNatural(),
    }));
  }

  /** 返回本真：清除水果染色，让兔子恢复原本毛色，金币与图鉴等进度保留 */
  private restoreNatural(): void {
    if (this.record.rabbitTint === null) return;
    restoreNaturalTint(this.record);
    this.persistRecord();
    this.audio.play('click');
    trackEvent('shop', 'restore_tint');
    // 吃水果页与水果铺都回到铺子；transition 对同状态会自动放行
    if (!this.machine.transition('FRUIT_SHOP')) return;
    this.render(this.buildFruitShop());
  }

  showLevelSelect(): void {
    if (!this.machine.transition('LEVEL_SELECT')) return;
    trackPage('/levels');
    this.disposeScene();
    this.render(this.buildLevelSelect());
  }

  private buildLevelSelect(): HTMLElement {
    return renderLevelSelect(this.record, this.selectedLevel, {
      onBack: () => this.showMenu(),
      onDifficulty: (level) => {
        this.selectedLevel = level;
        this.record.currentDifficulty = level;
        this.persistRecord();
        this.audio.play('click');
        this.render(this.buildLevelSelect(), true);
      },
      onStage: (level, stage) => {
        this.audio.play('click');
        this.startLevel(level, stage);
      },
      onQuestionCount: (count) => {
        this.record.questionCount = count;
        this.persistRecord();
        this.audio.play('click');
        this.render(this.buildLevelSelect(), true);
      },
      onTimerToggle: (enabled) => {
        this.record.timerEnabled = enabled;
        this.persistRecord();
        this.audio.play('click');
        this.render(this.buildLevelSelect(), true);
      },
    });
  }

  private showPracticeSelect(): void {
    if (!this.machine.transition('LEVEL_SELECT')) return;
    trackPage('/practice');
    this.disposeScene();
    this.render(renderPracticeSelect(this.record, {
      onBack: () => this.showMenu(),
      onPractice: (point) => this.startPractice(point),
    }));
  }

  showReport(): void {
    if (!this.machine.transition('REPORT')) return;
    trackPage('/report');
    this.disposeScene();
    this.render(renderLearningReport(this.record, {
      onBack: () => this.showMenu(),
      onPractice: (point) => this.startPractice(point),
      onClearProgress: () => {
        this.record = clearLearningProgress(this.record);
        this.persistRecord();
        this.showReport();
      },
      onResetAll: () => {
        if (!window.confirm('这会删除全部金币、胡萝卜、宝箱和饰品，且无法恢复。确定要重置全部存档吗？')) return;
        clearRecord();
        this.record = createEmptyRecord();
        this.selectedLevel = 1;
        this.audio.setEnabled(true);
        this.updateCoins();
        this.showMenu();
      },
      onExportSave: () => {
        const code = encodeSaveCode(this.record);
        markBackedUp(this.record);
        return code;
      },
      onImportSave: (code) => {
        const result = decodeSaveCode(code);
        if (!result.record) return { ok: false, error: result.error };
        this.applyImportedRecord(result.record);
        return { ok: true };
      },
      onBackupFile: () => this.backupToFile(),
      onRestoreFile: () => this.restoreFromFile(),
    }));
  }

  /** 衣橱：查看已拥有饰品与当前穿戴 */
  private showWardrobe(): void {
    if (!this.machine.transition('WARDROBE')) return;
    trackPage('/wardrobe');
    this.disposeScene();
    this.render(this.buildWardrobe());
  }

  private buildWardrobe(): HTMLElement {
    return renderWardrobe(this.record, {
      onBack: () => this.showMenu(),
      onToggle: (item, wearing) => {
        if (wearing) {
          this.record.outfit = unequipOption(this.record.outfit, item.slot);
        } else {
          this.record.outfit = equipOption(this.record.outfit, {
            slot: item.slot,
            colorName: item.colorName,
            label: item.label,
          });
        }
        this.persistRecord();
        this.audio.play('click');
        this.render(this.buildWardrobe());
      },
    });
  }

  startLevel(level: DifficultyLevel, stage: number): void {
    this.startSession(level, stage, this.record.questionCount, null, 'river');
  }

  private startPractice(point: KnowledgePoint): void {
    this.audio.play('click');
    this.startSession(this.selectedLevel, 0, this.record.questionCount, point, 'river');
  }

  private startSession(
    level: DifficultyLevel,
    stage: number,
    count: number,
    practicePoint: KnowledgePoint | null,
    scene: SceneId = 'river',
    beachLevelId: number | null = null,
  ): void {
    if (!this.machine.transition('QUESTION')) return;
    trackPage('/game');
    trackEvent('game', 'start', `L${level}`, count);
    this.disposeScene();
    this.sceneId = scene;
    this.beachLevelId = scene === 'beach' ? beachLevelId : null;
    this.jungleLevelId = scene === 'jungle' ? beachLevelId : null;
    this.oceanLevelId = scene === 'ocean' ? beachLevelId : null;
    this.beachCompletion = null;
    this.jungleCompletion = null;
    this.oceanCompletion = null;
    this.selectedLevel = level;
    this.stage = stage;
    this.practicePoint = practicePoint;
    // 数字过河的难度记忆不受沙滩关卡影响
    if (scene === 'river') this.record.currentDifficulty = level;
    this.persistRecord();

    this.questions = scene === 'jungle' && this.jungleLevelId
      ? generateJungleQuestions(this.jungleLevelId, defaultRandom, ensureJungleProgress(this.record).lowAgeMode, this.record.jungleQuestionCount)
      : scene === 'ocean' && this.oceanLevelId
        ? generateOceanQuestions(this.oceanLevelId, defaultRandom, ensureOceanProgress(this.record).lowAgeMode, this.record.oceanQuestionCount)
        : scene === 'beach' && beachLevelId
          ? generateBeachQuestions(beachLevelId, defaultRandom, ensureBeachProgress(this.record).lowAgeMode, this.record.beachQuestionCount)
          : practicePoint
            ? generatePracticeQuestions(practicePoint, count)
            : generateQuestions(level, { count, alternateAddSub: true });
    this.questionIndex = 0;
    this.attempts = [];
    this.wrongCountCurrent = 0;
    this.usedHintCurrent = false;
    this.levelWrongTotal = 0;
    this.roundCoinsEarned = 0;
    this.newAnimalThisLevel = null;
    this.timeoutCount = 0;
    this.coinsLostToTimeout = 0;
    this.wrongSkipped = 0;
    this.wrongAnswered = 0;
    this.currentQuestionTimedOut = false;
    this.levelStartTime = performance.now();
    this.challengeId = createChallengeId(defaultRandom);
    this.sessionActiveAnswerMs = 0;
    this.sessionSubmissionCount = 0;
    this.sessionCorrectSubmissions = 0;
    this.answerClockStart = null;

    this.buildGameView();
    this.showQuestion();
  }

  private buildGameView(): void {
    const view = document.createElement('section');
    view.className = 'page page-game';
    const label = this.sceneId === 'jungle'
      ? `丛林探险 · 第 ${this.jungleLevelId} 关`
      : this.sceneId === 'ocean'
        ? `海底探险 · 第 ${this.oceanLevelId} 关`
        : this.sceneId === 'beach'
          ? `沙滩挖宝 · 第 ${this.beachLevelId} 关`
          : this.practicePoint ? '专项练习' : `第 ${this.selectedLevel} 级 · 第 ${this.stage} 关`;
    view.innerHTML = `
      <header class="game-header safe-top">
        <button class="back-btn" type="button" data-action="home">← 主页</button>
        <div class="header-level">${label}</div>
        <div class="header-progress">
          <span class="progress-label">进度</span>
          <div class="progress-track"><span class="progress-fill" style="width:0%"></span></div>
          <span class="progress-text">0/${this.questions.length}</span>
        </div>
        <div class="header-streak" id="game-streak">
          <span class="streak-label">连对</span>
          <span class="streak-value" data-streak-count>${this.record.correctStreak}</span>
          <span class="streak-target">/${streakThresholdFor(this.selectedLevel)}</span>
        </div>
        <div class="header-coins" id="game-coins">${coinSvg()}<span data-coin-count>${this.record.totalCoins}</span></div>
        <button class="icon-btn pause-btn" type="button" aria-label="暂停">暂停</button>
        <button class="icon-btn fullscreen-btn" type="button" aria-label="切换全屏">全屏</button>
        <button class="icon-btn sound-toggle" type="button" aria-label="切换音效">
          <span class="sound-icon">${this.record.soundEnabled ? '♪' : '×'}</span>
        </button>
      </header>
      <div class="scene-wrap"></div>
      <div class="question-wrap"></div>
    `;
    this.render(view);
    this.gameView = view;

    const sceneWrap = view.querySelector('.scene-wrap');
    if (!sceneWrap) return;
    this.scene = createScene(this.sceneId, sceneWrap as HTMLElement, this.questions.length, {
      reducedMotion: this.reducedMotion,
      outfit: this.record.outfit,
      style: this.record.rabbitStyle,
      tint: this.record.rabbitTint,
      cheeringAnimals: visibleCheeringAnimals(this.record),
      jungleRegion: this.sceneId === 'jungle' && this.jungleLevelId
        ? jungleRegionOfLevel(this.jungleLevelId)
        : undefined,
    });

    view.querySelector('[data-action="home"]')?.addEventListener('click', () => this.showMenu());
    view.querySelector('.pause-btn')?.addEventListener('click', () => this.togglePause());
    view.querySelector('.fullscreen-btn')?.addEventListener('click', () => void this.toggleFullscreen());
    view.querySelector('.sound-toggle')?.addEventListener('click', () => this.toggleSound());
  }

  private async toggleFullscreen(): Promise<void> {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await this.root.requestFullscreen();
      }
    } catch {
      // 浏览器不支持或用户拒绝时忽略
    }
  }

  private updateProgress(): void {
    if (!this.gameView) return;
    const fill = this.gameView.querySelector<HTMLElement>('.progress-fill');
    const text = this.gameView.querySelector<HTMLElement>('.progress-text');
    const percent = (this.questionIndex / this.questions.length) * 100;
    if (fill) fill.style.width = `${percent}%`;
    if (text) text.textContent = `${this.questionIndex}/${this.questions.length}`;
  }

  private updateStreak(): void {
    if (!this.gameView) return;
    const value = this.gameView.querySelector<HTMLElement>('[data-streak-count]');
    const target = this.gameView.querySelector<HTMLElement>('.streak-target');
    if (value) value.textContent = String(this.record.correctStreak);
    if (target) target.textContent = `/${streakThresholdFor(this.selectedLevel)}`;
    const chip = this.gameView.querySelector<HTMLElement>('#game-streak');
    chip?.classList.toggle('is-close', this.record.correctStreak > 0 &&
      this.record.correctStreak >= streakThresholdFor(this.selectedLevel) - 2);
  }

  /** 连对达标当场弹恭喜提醒，动物同时站到河边；动画结束自动移除，不留定时器 */
  private showAnimalToast(id: AnimalId): void {
    if (!this.gameView) return;
    const toast = document.createElement('div');
    toast.className = 'animal-toast';
    toast.innerHTML = `
      <div class="animal-toast-art">${animalSvg(id, 'star')}</div>
      <div class="animal-toast-text">
        <strong>连对达成，认识新朋友啦！</strong>
        <span>${animalById(id).name}来河边给你加油</span>
      </div>
    `;
    toast.addEventListener('animationend', (event) => {
      if (event.target === toast) toast.remove();
    });
    this.gameView.appendChild(toast);
  }

  private showQuestion(): void {
    if (this.machine.state !== 'QUESTION') this.machine.transition('QUESTION');
    const question = this.questions[this.questionIndex];
    if (!question || !this.gameView) return;
    const wrap = this.gameView.querySelector('.question-wrap');
    if (!wrap) return;

    this.panel?.dispose();
    this.panel = new QuestionPanel(question, {
      onAnswer: (value, button) => this.handleAnswer(value, button),
      onTimeout: () => this.handleTimeout(),
      timerEnabled: this.record.timerEnabled,
    });
    wrap.replaceChildren(this.panel.element);
    this.gameView.classList.remove('has-hint');
    this.wrongCountCurrent = 0;
    this.usedHintCurrent = false;
    this.currentQuestionTimedOut = false;
    this.answerClockStart = null;
    this.updateProgress();
    this.resumeAnswerClock();
    this.panel.startTimer(questionTimeLimit(this.selectedLevel));
  }

  private handleAnswer(value: number, button: HTMLButtonElement): void {
    // 仅在等待答题态接受有效提交；动画与反馈期间一律忽略
    if (this.machine.state !== 'QUESTION') return;
    const question = this.questions[this.questionIndex];
    if (!question) return;

    this.panel?.stopTimer();
    this.suspendAnswerClock();
    this.sessionSubmissionCount += 1;

    if (value === question.answer) {
      this.sessionCorrectSubmissions += 1;
      this.handleCorrect(question, value, button);
      return;
    }

    if (!this.machine.transition('WRONG_FEEDBACK')) return;
    this.wrongCountCurrent += 1;
    this.levelWrongTotal += 1;
    // 第一次答错就计入惩罚基数，同一题第二次错不再重复计
    if (this.wrongCountCurrent === 1) this.wrongAnswered += 1;
    breakStreak(this.record);
    this.persistRecord();
    this.updateStreak();
    // 反馈动画期间短暂锁按钮，结束后第一次错停留本题、第二次错跳下一题
    this.panel?.setLocked(true);
    this.panel?.markWrong(button, ENCOURAGEMENTS[(this.levelWrongTotal - 1) % ENCOURAGEMENTS.length]);
    this.audio.play('wrong');
    this.recordWrongAnswer(question, value);

    // 每题只允许错一次：第一次错给出教学提示并留在原题，第二次错直接跳过
    const isSecondWrong = this.wrongCountCurrent >= 2;
    // 先清旧定时器，避免上一次反馈的回调抢先切走本次状态
    this.machine.clearTimers();
    this.machine.schedule(() => {
      if (this.machine.state !== 'WRONG_FEEDBACK') return;
      if (isSecondWrong) {
        this.skipCurrentQuestion();
        return;
      }
      // 第一次错：展示教学提示后仍回到本题继续作答
      if (this.machine.transition('HINT')) {
        this.usedHintCurrent = true;
        this.gameView?.classList.add('has-hint');
        this.panel?.showHint(this.questions[this.questionIndex].hint);
        this.machine.schedule(() => this.resumeSameQuestion(), this.reducedMotion ? 300 : 1800);
        return;
      }
      this.resumeSameQuestion();
    }, this.reducedMotion ? 80 : 480);
  }

  /**
   * 同一题第二次答错：本题记为未答对并计入错题本，跳到下一题。
   * 兔子停留在原地不前进；跳题数进入结算，按温和档扣减金币与胡萝卜。
   */
  private skipCurrentQuestion(): void {
    if (!this.machine.transition('QUESTION_SKIPPED')) return;
    const question = this.questions[this.questionIndex];
    this.wrongSkipped += 1;
    if (question) {
      const attempt: QuestionAttempt = {
        questionId: question.id,
        knowledgePoint: question.knowledgePoint,
        firstTryCorrect: false,
        wrongCount: this.wrongCountCurrent,
        usedHint: this.usedHintCurrent,
        difficulty: question.difficulty,
        expression: question.expression,
        answer: question.answer,
        skipped: true,
        timestamp: Date.now(),
      };
      this.attempts.push(attempt);
      applyAttempt(this.record, attempt);
    }
    this.persistRecord();
    this.updateStreak();
    trackEvent('game', 'wrong_skip', `L${this.selectedLevel}`);

    const advance = (): void => {
      if (this.machine.state !== 'QUESTION_SKIPPED') return;
      this.questionIndex += 1;
      if (this.questionIndex >= this.questions.length) {
        void this.finishLevel();
      } else {
        this.showQuestion();
      }
    };
    this.machine.schedule(advance, this.reducedMotion ? 60 : 420);
  }

  /**
   * 答错或超时后回到同一道题继续作答：解除锁定、恢复计时、重新给满倒计时。
   * 题目进度不回退，兔子也停留在原地，答对后才从当前位置向前跳一格。
   */
  private resumeSameQuestion(): void {
    if (this.machine.state !== 'WRONG_FEEDBACK' && this.machine.state !== 'HINT' && this.machine.state !== 'TIMEOUT_FEEDBACK') return;
    if (!this.machine.transition('QUESTION')) return;
    this.gameView?.classList.remove('has-hint');
    this.panel?.setLocked(false);
    this.panel?.clearFeedback();
    this.panel?.resetTimerVisual();
    this.panel?.startTimer(questionTimeLimit(this.selectedLevel));
    this.resumeAnswerClock();
  }

  /**
   * 倒计时结束仍未作答：连对清零、这道题的金币拿不到，但题目不跳过。
   * 孩子可以继续作答同一题，答对后照常前进，只是这一次没有金币收益。
   */
  private handleTimeout(): void {
    if (this.machine.state !== 'QUESTION') return;
    const question = this.questions[this.questionIndex];
    if (!question || !this.gameView) return;
    if (!this.machine.transition('TIMEOUT_FEEDBACK')) return;

    this.suspendAnswerClock();
    this.panel?.markTimeout();
    this.audio.play('wrong');
    breakStreak(this.record);
    // 本题金币只扣一次，超时后继续作答也不重复扣
    if (!this.currentQuestionTimedOut) {
      this.currentQuestionTimedOut = true;
      this.timeoutCount += 1;
      this.coinsLostToTimeout += COINS_PER_QUESTION;
      trackEvent('game', 'timeout', `L${this.selectedLevel}`);
    }
    this.persistRecord();
    this.updateStreak();

    this.machine.schedule(() => this.resumeSameQuestion(), this.reducedMotion ? 120 : 450);
  }

  /** 记录错题用于学习报告，同题只保留最新一条，并记下用户答错的那个数 */
  private recordWrongAnswer(question: Question, wrongValue: number): void {
    this.record.wrongBook = this.record.wrongBook.filter((item) => item.expression !== question.expression);
    this.record.wrongBook.unshift({
      expression: question.expression,
      answer: question.answer,
      wrongAnswer: wrongValue,
      knowledgePoint: question.knowledgePoint,
      timestamp: Date.now(),
    });
    this.record.wrongBook = this.record.wrongBook.slice(0, 30);
    this.persistRecord();
  }

  private handleCorrect(question: Question, value: number, button: HTMLButtonElement): void {
    if (!this.machine.transition('CORRECT_ANIMATION')) return;
    this.panel?.markCorrect(value);
    this.audio.play('correct');

    // 一次答对、没用提示、也没超时才算首次答对；曾答错或超时的题不再累计连对
    const firstTry = this.wrongCountCurrent === 0 && !this.usedHintCurrent && !this.currentQuestionTimedOut;
    const attempt: QuestionAttempt = {
      questionId: question.id,
      knowledgePoint: question.knowledgePoint,
      firstTryCorrect: firstTry,
      wrongCount: this.wrongCountCurrent,
      usedHint: this.usedHintCurrent,
      difficulty: question.difficulty,
      expression: question.expression,
      answer: question.answer,
      timestamp: Date.now(),
    };
    this.attempts.push(attempt);
    applyAttempt(this.record, attempt);
    // 三个场景统一：答对一题就发 3 枚金币，超时题不发。
    // 沙滩与丛林此前一个在通关时一次性发、一个按题发，导致结算页显示 0 或金额对不上，这里统一为按题发放。
    if (!this.currentQuestionTimedOut) {
      this.record.totalCoins += COINS_PER_QUESTION;
      this.roundCoinsEarned += COINS_PER_QUESTION;
      this.flyCoin(button);
    }
    // 只有不靠提示、一次答对的题才累计连对；攒够门槛认识一只新动物
    if (firstTry) {
      const unlocked = registerCorrectStreak(this.record, question.difficulty, defaultRandom);
      if (unlocked) {
        this.newAnimalThisLevel = unlocked;
        this.scene?.addAnimal(unlocked);
        this.showAnimalToast(unlocked);
        trackEvent('progress', 'animal_unlock', unlocked);
      }
    }
    this.persistRecord();
    this.updateCoins();
    this.updateStreak();

    this.audio.play('jump');
    const advance = (): void => {
      if (this.machine.state !== 'CORRECT_ANIMATION') return;
      this.questionIndex += 1;
      if (this.questionIndex >= this.questions.length) {
        void this.finishLevel();
      } else {
        this.showQuestion();
      }
    };
    // 本题无论是否答错过，兔子都从当前停留处向前跳一格，不再退回起点
    void this.scene?.onCorrect(this.questionIndex + 1).then(advance);
  }

  private flyCoin(from: HTMLElement): void {
    if (this.reducedMotion) return;
    const target = this.gameView?.querySelector('#game-coins');
    if (!target) return;
    const fromRect = from.getBoundingClientRect();
    const toRect = target.getBoundingClientRect();
    const coin = document.createElement('div');
    coin.className = 'flying-coin';
    coin.innerHTML = coinSvg();
    coin.style.left = `${fromRect.left + fromRect.width / 2 - 20}px`;
    coin.style.top = `${fromRect.top + fromRect.height / 2 - 20}px`;
    document.body.appendChild(coin);
    const dx = toRect.left + toRect.width / 2 - (fromRect.left + fromRect.width / 2);
    const dy = toRect.top + toRect.height / 2 - (fromRect.top + fromRect.height / 2);
    const animation = coin.animate([
      { transform: 'translate(0, 0) scale(1)', opacity: 1 },
      { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 70}px) scale(1.2)`, opacity: 1, offset: 0.5 },
      { transform: `translate(${dx}px, ${dy}px) scale(0.4)`, opacity: 0.2 },
    ], { duration: 720, easing: 'ease-in-out' });
    void animation.finished.then(() => coin.remove()).catch(() => coin.remove());
  }

  private async finishLevel(): Promise<void> {
    if (!this.machine.transition('REWARD_COMMIT')) return;
    this.suspendAnswerClock();
    const wallMs = Math.max(1, performance.now() - this.levelStartTime);
    const summary = summarizeLevel(
      this.record,
      this.selectedLevel,
      this.stage,
      this.attempts,
      this.challengeId,
      this.sessionActiveAnswerMs,
      this.questions.length,
      defaultRandom,
      this.sessionSubmissionCount,
      this.sessionCorrectSubmissions,
      this.wrongSkipped,
      this.wrongAnswered,
    );
    const chestsBefore = treasureChestCount(this.record.totalCarrots);
    const sceneFirstTry = this.attempts.filter((attempt) => attempt.firstTryCorrect).length;
    const sceneCarrots = calculateCarrotReward(
      this.selectedLevel,
      this.sessionActiveAnswerMs,
      this.questions.length,
      defaultRandom,
      0, // 沙滩/丛林不因答错扣金币或胡萝卜
    ).count;
    if (this.sceneId === 'ocean' && this.oceanLevelId !== null) {
      this.oceanCompletion = commitOceanLevelCompletion(
        this.record,
        this.oceanLevelId,
        this.challengeId,
        sceneFirstTry,
        sceneCarrots,
        this.sessionActiveAnswerMs,
        this.sessionSubmissionCount,
        this.questions.length,
      );
      if (this.oceanCompletion.tokenGranted) this.record.starBalance += this.oceanCompletion.stars;
      summary.stars = this.oceanCompletion.stars;
      summary.coinsEarned = this.roundCoinsEarned + (this.oceanCompletion.applied ? this.oceanCompletion.coins : 0);
      summary.firstCompletion = this.oceanCompletion.applied;
      summary.coinPenalty = 0;
      summary.carrots.wrongPenalty = 0;
    } else if (this.sceneId === 'jungle' && this.jungleLevelId !== null) {
      this.jungleCompletion = commitJungleLevelCompletion(
        this.record,
        this.jungleLevelId,
        this.challengeId,
        sceneFirstTry,
        sceneCarrots,
        this.sessionActiveAnswerMs,
        this.sessionSubmissionCount,
        this.questions.length,
      );
      if (this.jungleCompletion.tokenGranted) this.record.starBalance += this.jungleCompletion.stars;
      summary.stars = this.jungleCompletion.stars;
      // 答题金币每题实时发放并计入 roundCoinsEarned，通关奖励 coins 只在首通发放。
      // 结算页显示本关真实入账总额，重复挑战也有答题金币，不再显示 0。
      summary.coinsEarned = this.roundCoinsEarned + (this.jungleCompletion.applied ? this.jungleCompletion.coins : 0);
      summary.firstCompletion = this.jungleCompletion.applied;
      summary.coinPenalty = 0;
      summary.carrots.wrongPenalty = 0;
    } else if (this.sceneId === 'beach' && this.beachLevelId !== null) {
      this.beachCompletion = commitBeachLevelCompletion(
        this.record,
        this.beachLevelId,
        this.challengeId,
        sceneFirstTry,
        sceneCarrots,
        this.sessionActiveAnswerMs,
        this.sessionSubmissionCount,
        this.questions.length,
      );
      if (this.beachCompletion.digTokenGranted) this.record.starBalance += this.beachCompletion.stars;
      summary.stars = this.beachCompletion.stars;
      // 与丛林一致：答题金币 + 首通奖励，重复挑战不再显示 0
      summary.coinsEarned = this.roundCoinsEarned + (this.beachCompletion.applied ? this.beachCompletion.coins : 0);
      summary.firstCompletion = this.beachCompletion.applied;
      summary.coinPenalty = 0;
      summary.carrots.wrongPenalty = 0;
    } else {
      applyLevelCompletion(
        this.record,
        this.selectedLevel,
        this.stage,
        summary,
        this.sessionActiveAnswerMs,
        this.sessionSubmissionCount,
      );
    }
    this.newChestsThisLevel = Math.max(0, treasureChestCount(this.record.totalCarrots) - chestsBefore);
    trackEvent('game', 'finish', `L${this.selectedLevel}`, summary.stars);
    this.persistRecord();
    this.updateCoins();
    this.bus.emit('carrotsChanged', this.record.totalCarrots);

    if (!this.machine.transition('RESULT')) return;
    await this.scene?.onFinish(this.questions.length);
    if (this.machine.state !== 'RESULT') return;
    this.audio.play('chest');
    this.audio.play('win');

    this.machine.schedule(() => {
      if (this.machine.state !== 'RESULT') return;
      this.showResult(summary, wallMs);
    }, this.reducedMotion ? 300 : 1100);
  }

  private showResult(summary: LevelSummary, durationMs: number): void {
    this.disposeScene();
    this.lastSummary = summary;
    this.lastDurationMs = durationMs;
    const canNext = this.practicePoint !== null || (this.stage > 0 && this.stage < LEVELS_PER_DIFFICULTY);
    const wrongCount = this.levelWrongTotal;

    if (this.sceneId === 'ocean' && this.oceanLevelId !== null) {
      const levelId = this.oceanLevelId;
      const region = oceanRegionOfLevel(levelId);
      const nextLevel = levelId < 50 ? levelId + 1 : null;
      this.render(renderResultPanel(
        this.selectedLevel,
        this.stage,
        summary,
        this.attempts.length,
        wrongCount,
        durationMs,
        nextLevel !== null,
        {
          onNext: () => {
            this.audio.play('click');
            if (nextLevel !== null) this.startOceanLevel(nextLevel);
            else this.showOceanHub();
          },
          onRetry: () => {
            this.audio.play('click');
            this.startOceanLevel(levelId);
          },
          onHome: () => this.showMenu(),
          onOpenChest: () => this.openChest('result'),
          onBeachDig: () => this.handleOceanDive(region),
        },
        undefined,
        this.record.totalCarrots,
        this.newChestsThisLevel,
        pendingChestCount(this.record.totalCarrots),
        this.record.outfit,
        this.newAnimalThisLevel,
        this.record.correctStreak,
        streakThresholdFor(this.selectedLevel),
        this.timeoutCount,
        this.coinsLostToTimeout,
        summary.wrongAnswered,
        0,
        0,
        true,
        '🌊 去海底探险',
        oceanStarCap(oceanLevel(levelId).mappedDifficulty, this.questions.length),
      ));
      return;
    }

    if (this.sceneId === 'jungle' && this.jungleLevelId !== null) {
      const levelId = this.jungleLevelId;
      const region = jungleRegionOfLevel(levelId);
      const nextLevel = levelId < 50 ? levelId + 1 : null;
      this.render(renderResultPanel(
        this.selectedLevel,
        this.stage,
        summary,
        this.attempts.length,
        wrongCount,
        durationMs,
        nextLevel !== null,
        {
          onNext: () => {
            this.audio.play('click');
            if (nextLevel !== null) this.startJungleLevel(nextLevel);
            else this.showJungleHub();
          },
          onRetry: () => {
            this.audio.play('click');
            this.startJungleLevel(levelId);
          },
          onHome: () => this.showMenu(),
          onOpenChest: () => this.openChest('result'),
          onBeachDig: () => this.handleJungleExplore(region),
        },
        undefined,
        this.record.totalCarrots,
        this.newChestsThisLevel,
        pendingChestCount(this.record.totalCarrots),
        this.record.outfit,
        this.newAnimalThisLevel,
        this.record.correctStreak,
        streakThresholdFor(this.selectedLevel),
        this.timeoutCount,
        this.coinsLostToTimeout,
        summary.wrongAnswered,
        0,
        0,
        true,
        '🌴 去丛林探险',
        jungleStarCap(jungleLevel(levelId).mappedDifficulty, this.questions.length),
      ));
      return;
    }

    if (this.sceneId === 'beach' && this.beachLevelId !== null) {
      const levelId = this.beachLevelId;
      const region = regionOfLevel(levelId);
      const nextLevel = levelId < 50 ? levelId + 1 : null;
      this.render(renderResultPanel(
        this.selectedLevel,
        this.stage,
        summary,
        this.attempts.length,
        wrongCount,
        durationMs,
        nextLevel !== null,
        {
          onNext: () => {
            this.audio.play('click');
            if (nextLevel !== null) this.startBeachLevel(nextLevel);
            else this.showBeachHub();
          },
          onRetry: () => {
            this.audio.play('click');
            this.startBeachLevel(levelId);
          },
          onHome: () => this.showMenu(),
          onOpenChest: () => this.openChest('result'),
          onBeachDig: () => this.showBeachDig(region),
        },
        undefined,
        this.record.totalCarrots,
        this.newChestsThisLevel,
        pendingChestCount(this.record.totalCarrots),
        this.record.outfit,
        this.newAnimalThisLevel,
        this.record.correctStreak,
        streakThresholdFor(this.selectedLevel),
        this.timeoutCount,
        this.coinsLostToTimeout,
        summary.wrongAnswered,
        0,
        0,
        true,
        '🏖️ 去沙滩挖宝',
        beachStarCap(beachLevel(levelId).mappedDifficulty, this.questions.length),
      ));
      return;
    }

    this.render(renderResultPanel(
      this.selectedLevel,
      this.stage,
      summary,
      this.attempts.length,
      wrongCount,
      durationMs,
      canNext,
      {
        onNext: () => {
          this.audio.play('click');
          if (this.practicePoint) {
            this.startPractice(this.practicePoint);
          } else if (canNext) {
            this.startLevel(this.selectedLevel, this.stage + 1);
          } else {
            this.showLevelSelect();
          }
        },
        onRetry: () => {
          this.audio.play('click');
          if (this.practicePoint) {
            this.startPractice(this.practicePoint);
          } else {
            this.startLevel(this.selectedLevel, this.stage);
          }
        },
        onHome: () => this.showMenu(),
        onOpenChest: () => this.openChest('result'),
      },
      this.practicePoint ? '再练一组' : undefined,
      this.record.totalCarrots,
      this.newChestsThisLevel,
      pendingChestCount(this.record.totalCarrots),
      this.record.outfit,
      this.newAnimalThisLevel,
      this.record.correctStreak,
      streakThresholdFor(this.selectedLevel),
      this.timeoutCount,
      this.coinsLostToTimeout,
      summary.wrongAnswered,
      summary.coinPenalty,
      summary.carrots.wrongPenalty,
      false,
      '🏖️ 去沙滩挖宝',
      starCap(this.selectedLevel, this.questions.length),
    ));
  }

  /** 打开皮肤宝箱：记录来源，生成 6 件随机饰品，进入宝箱状态 */
  private openChest(from: 'menu' | 'result'): void {
    if (pendingChestCount(this.record.totalCarrots) <= 0) return;
    if (!this.machine.transition('CHEST_OPEN')) return;
    this.chestReturn = from;
    this.audio.play('chest');
    this.renderChestView();
  }

  private renderChestView(): void {
    const options = generateChestOptions(defaultRandom);
    const pendingAfter = pendingChestCount(this.record.totalCarrots);
    this.render(renderChestPanel(options, pendingAfter, {
      onChoose: (option: ChestOption) => this.chooseChestOption(option),
      onBack: () => this.closeChest(),
    }));
  }

  /** 选中一件饰品：穿戴到对应部位（同部位自动替换），记入衣橱，扣 100 根胡萝卜兑换一个宝箱 */
  private chooseChestOption(option: ChestOption): void {
    this.record.outfit = equipOption(this.record.outfit, option);
    const key = ownedKey(option);
    if (!this.record.ownedAccessories.some((item) => ownedKey(item) === key)) {
      this.record.ownedAccessories.push({
        slot: option.slot,
        colorName: option.colorName,
        label: option.label,
      });
    }
    // 余额兑换制：开一个宝箱扣 100 根胡萝卜，已开次数仅作统计
    this.record.totalCarrots = Math.max(0, this.record.totalCarrots - CARROTS_PER_CHEST);
    this.record.openedChests += 1;
    this.persistRecord();
    this.audio.play('correct');
    this.bus.emit('carrotsChanged', this.record.totalCarrots);

    if (pendingChestCount(this.record.totalCarrots) > 0) {
      this.renderChestView();
      return;
    }
    this.closeChest();
  }

  /** 关闭宝箱面板，回到来源页面 */
  private closeChest(): void {
    if (this.chestReturn === 'result' && this.lastSummary) {
      this.machine.transition('RESULT');
      this.showResult(this.lastSummary, this.lastDurationMs);
    } else {
      this.showMenu();
    }
  }

  private togglePause(): void {
    if (this.machine.state === 'PAUSED') {
      this.machine.transition('QUESTION');
      this.pauseOverlay?.remove();
      this.pauseOverlay = null;
      this.resumeAnswerClock();
      this.panel?.resumeTimer();
      return;
    }
    if (this.machine.state !== 'QUESTION') return;
    this.panel?.pauseTimer();
    this.suspendAnswerClock();
    this.machine.transition('PAUSED');
    const overlay = document.createElement('div');
    overlay.className = 'pause-overlay';
    overlay.innerHTML = `
      <div class="pause-card">
        <h3>休息一下</h3>
        <p>小兔子在石头上等你回来</p>
        <button class="btn btn-primary" type="button" data-action="resume">继续游戏</button>
        <button class="btn btn-ghost" type="button" data-action="home">返回主页</button>
      </div>
    `;
    overlay.querySelector('[data-action="resume"]')?.addEventListener('click', () => this.togglePause());
    overlay.querySelector('[data-action="home"]')?.addEventListener('click', () => this.showMenu());
    this.gameView?.appendChild(overlay);
    this.pauseOverlay = overlay;
  }

  dispose(): void {
    this.disposeScene();
    this.bus.clear();
    this.machine.dispose();
  }
}
