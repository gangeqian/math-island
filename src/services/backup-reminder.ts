import type { LearningRecord } from '../core/types';

/** 备份提醒状态的本地存储键，与存档主数据分开，清主存档不影响提醒节流记录 */
const BACKUP_STATE_KEY = 'number-adventure-backup';
/** 两次提醒之间至少间隔 24 小时，避免回到主页就反复打扰 */
const REMIND_INTERVAL_MS = 24 * 60 * 60 * 1000;

export interface BackupState {
  /** 上次备份（导出文件或存档码、或从文件导入）时的进度指纹 */
  fingerprint: string;
  /** 上次弹出提醒的时间戳 */
  lastReminderAt: number;
}

/**
 * 用关键资产与进度字段拼一个指纹，判断存档自上次备份后是否有实质变化。
 * 只挑会让人心疼的字段（金币、胡萝卜、饰品、关卡、答题数），设置类开关不算。
 */
export function progressFingerprint(record: LearningRecord): string {
  return [
    record.totalCoins,
    record.totalCarrots,
    record.openedChests,
    record.ownedAccessories.length,
    record.unlockedAnimals.length,
    record.eatenFruitCount,
    record.completedLevels.length,
    record.totalQuestions,
    record.totalFirstTryCorrect,
    record.beachProgress?.completedLevels.length ?? 0,
    record.beachProgress?.digTokens ?? 0,
    Object.values(record.beachProgress?.pits ?? {}).filter((state) => state === 'dug' || state === 'reward-revealed').length,
    record.jungleProgress?.completedLevels.length ?? 0,
    record.jungleProgress?.explorationTokens ?? 0,
    record.jungleProgress?.totalExplorations ?? 0,
    Object.keys(record.jungleProgress?.treasureCollection ?? {}).length,
    Object.keys(record.jungleProgress?.animals ?? {}).length,
  ].join('|');
}

export function loadBackupState(): BackupState {
  try {
    const raw = localStorage.getItem(BACKUP_STATE_KEY);
    if (!raw) return { fingerprint: '', lastReminderAt: 0 };
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return { fingerprint: '', lastReminderAt: 0 };
    const obj = parsed as Record<string, unknown>;
    return {
      fingerprint: typeof obj.fingerprint === 'string' ? obj.fingerprint : '',
      lastReminderAt: typeof obj.lastReminderAt === 'number' && Number.isFinite(obj.lastReminderAt)
        ? obj.lastReminderAt
        : 0,
    };
  } catch {
    return { fingerprint: '', lastReminderAt: 0 };
  }
}

function persistBackupState(state: BackupState): void {
  try {
    localStorage.setItem(BACKUP_STATE_KEY, JSON.stringify(state));
  } catch {
    // 存储不可用时静默失败，不影响游戏
  }
}

/** 备份成功后调用，把当前进度记为已保存，清掉提醒 */
export function markBackedUp(record: LearningRecord): void {
  persistBackupState({ fingerprint: progressFingerprint(record), lastReminderAt: loadBackupState().lastReminderAt });
}

/** 空存档没有可备份的内容，不提醒 */
function hasProgress(record: LearningRecord): boolean {
  return record.totalCoins > 0 || record.totalCarrots > 0 || record.totalQuestions > 0 ||
    record.completedLevels.length > 0 || record.ownedAccessories.length > 0;
}

/** 判断当前是否该提醒备份：有实质进度且相对上次备份有变化，并距上次提醒超过 24 小时 */
export function shouldRemindBackup(record: LearningRecord, now = Date.now()): boolean {
  if (!hasProgress(record)) return false;
  const state = loadBackupState();
  if (state.fingerprint === progressFingerprint(record)) return false;
  return now - state.lastReminderAt >= REMIND_INTERVAL_MS;
}

/** 用户选择暂不提醒，推迟 24 小时后再说 */
export function snoozeBackupReminder(now = Date.now()): void {
  const state = loadBackupState();
  persistBackupState({ fingerprint: state.fingerprint, lastReminderAt: now });
}
