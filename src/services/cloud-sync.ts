import type { LearningRecord } from '../core/types';

/**
 * 云平台注入的用户资料。微信扫码登录后，昵称与头像由平台给出，
 * 游戏只做展示，不采集手机号等与学习无关的个人信息。
 */
export interface CloudProfile {
  /** 平台内的唯一用户标识，仅用于区分账号，不参与游戏逻辑 */
  id: string;
  /** 家长在微信里设置的昵称，登录后展示在首页 */
  nickname: string;
  /** 头像链接，可缺省 */
  avatarUrl?: string;
}

/**
 * 云同步适配器契约。
 *
 * 在 WorkBuddy 工作台里把本项目升级为网站应用并开启云服务后，
 * 由平台实现下面六个方法，并调用 registerCloudAdapter 注入。
 * 未注入实现时，所有云端能力关闭，游戏退回纯本地模式，功能不缺。
 *
 * 数学出题与判题始终留在前端，这个适配器只负责账号身份与存档搬运。
 */
export interface CloudAdapter {
  /** 当前是否已登录 */
  isSignedIn(): boolean;
  /** 已登录时取用户资料，未登录返回 null */
  profile(): CloudProfile | null;
  /** 触发微信扫码登录，成功返回用户资料，取消或失败返回 null */
  signIn(): Promise<CloudProfile | null>;
  /** 退出登录 */
  signOut(): Promise<void>;
  /** 从云端拉取当前账号的存档，未登录或无存档返回 null */
  pull(): Promise<LearningRecord | null>;
  /** 把存档推到云端，返回是否成功 */
  push(record: LearningRecord): Promise<boolean>;
}

let adapter: CloudAdapter | null = null;
let localProfile: CloudProfile | null = null;
let pushTimer: number | null = null;
let pendingRecord: LearningRecord | null = null;

/** 连续存档操作的合并推送延时，避免每答一题都请求一次云端 */
export const CLOUD_PUSH_DELAY_MS = 1500;

/** 注入云平台实现。传 null 可退回纯本地模式，便于测试与关闭云服务。 */
export function registerCloudAdapter(next: CloudAdapter | null): void {
  adapter = next;
  localProfile = next?.profile() ?? null;
  if (!next) {
    pendingRecord = null;
    if (pushTimer !== null) {
      window.clearTimeout(pushTimer);
      pushTimer = null;
    }
  }
}

/** 云平台是否已注入实现。未注入时界面不显示任何登录入口。 */
export function isCloudAvailable(): boolean {
  return adapter !== null;
}

export function isSignedIn(): boolean {
  return adapter?.isSignedIn() ?? false;
}

export function currentProfile(): CloudProfile | null {
  if (!isSignedIn()) return null;
  return localProfile ?? adapter?.profile() ?? null;
}

/** 触发微信登录。未注入云端时返回 null，调用方据此隐藏入口或提示。 */
export async function cloudSignIn(): Promise<CloudProfile | null> {
  if (!adapter) return null;
  const result = await adapter.signIn();
  if (result) {
    localProfile = result;
    // 登录成功后立刻把当前本地进度推上去，避免首次拉取覆盖前的窗口期丢档
    if (pendingRecord) void flushCloudPush();
  }
  return result;
}

/** 退出登录前先把待推送的存档写完，避免最后一段进度留在本地。 */
export async function cloudSignOut(): Promise<void> {
  if (!adapter) return;
  await flushCloudPush();
  await adapter.signOut();
  localProfile = null;
}

export async function cloudPull(): Promise<LearningRecord | null> {
  if (!adapter || !adapter.isSignedIn()) return null;
  return adapter.pull();
}

/**
 * 登记一次待推送的存档。采用防抖：连续操作只推最后一次，
 * 且本地存档已由调用方同步写入，推送失败也不会丢进度。
 */
export function scheduleCloudPush(record: LearningRecord): void {
  if (!adapter || !adapter.isSignedIn()) return;
  pendingRecord = record;
  if (pushTimer !== null) window.clearTimeout(pushTimer);
  pushTimer = window.setTimeout(() => {
    pushTimer = null;
    void flushCloudPush();
  }, CLOUD_PUSH_DELAY_MS);
}

/** 立即把待推送的存档写向云端。返回是否成功，无待推内容时返回 true。 */
export async function flushCloudPush(): Promise<boolean> {
  if (pushTimer !== null) {
    window.clearTimeout(pushTimer);
    pushTimer = null;
  }
  const record = pendingRecord;
  if (!record || !adapter || !adapter.isSignedIn()) return true;
  pendingRecord = null;
  try {
    return await adapter.push(record);
  } catch {
    // 云同步失败不影响本地进度，等下一次存档操作重试
    return false;
  }
}

/** 这款游戏里怎样才算一份真正开始过的存档 */
export function isFreshRecord(record: LearningRecord | null): boolean {
  if (!record) return true;
  return record.totalQuestions === 0 &&
    record.completedLevels.length === 0 &&
    record.totalCoins === 0 &&
    record.totalCarrots === 0 &&
    (record.beachProgress?.completedLevels.length ?? 0) === 0 &&
    (record.beachProgress?.digTokens ?? 0) === 0 &&
    (record.jungleProgress?.completedLevels.length ?? 0) === 0 &&
    (record.jungleProgress?.explorationTokens ?? 0) === 0 &&
    (record.jungleProgress?.totalExplorations ?? 0) === 0;
}

export type MergeDecision = 'upload' | 'download' | 'ask';

/**
 * 首次登录时的合并决策：
 * 云端没有进度则用本地覆盖云端，本地是空档则拉取云端，
 * 两边都有进度时交给用户选择，绝不静默覆盖任何一方。
 */
export function decideMerge(local: LearningRecord | null, cloud: LearningRecord | null): MergeDecision {
  const cloudFresh = isFreshRecord(cloud);
  const localFresh = isFreshRecord(local);
  if (cloudFresh) return 'upload';
  if (localFresh) return 'download';
  return 'ask';
}
