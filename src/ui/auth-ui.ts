import type { CloudProfile } from '../services/cloud-sync';

/**
 * 首页顶栏的账号入口。未登录时是一颗「微信登录」按钮，
 * 登录后变成带昵称的用户牌，点开可退出。云平台未接入时整个入口不显示。
 */
export interface AuthChipOptions {
  available: boolean;
  signedIn: boolean;
  profile: CloudProfile | null;
}

export function renderAuthChip(options: AuthChipOptions): string {
  if (!options.available) return '';
  if (options.signedIn) {
    const name = options.profile?.nickname ?? '玩家';
    const initial = name.trim().slice(0, 1) || '玩';
    const avatar = options.profile?.avatarUrl
      ? `<img class="auth-avatar" src="${options.profile.avatarUrl}" alt="" referrerpolicy="no-referrer">`
      : `<span class="auth-avatar auth-avatar-fallback">${initial}</span>`;
    return `
      <button class="auth-chip is-signed-in" type="button" data-action="account" title="家长账号">
        ${avatar}
        <span class="auth-name">${escapeHtml(name)}</span>
        <span class="auth-cloud" aria-label="进度已存云端">☁</span>
      </button>`;
  }
  return `
    <button class="auth-chip" type="button" data-action="sign-in" title="家长微信扫码登录，进度存云端">
      <span class="auth-wechat" aria-hidden="true">微</span>
      <span class="auth-name">微信登录</span>
    </button>`;
}

/** 顶栏文字统一走这里转义，避免昵称里的尖括号破坏结构 */
function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[char] ?? char));
}

export type MergeChoice = 'use-cloud' | 'use-local' | 'cancel';

/**
 * 首次登录时两边都有进度，请家长选择用哪一份。
 * 用 confirm 组合完成，避免引入额外弹窗框架；绝不静默覆盖。
 */
export function askMergeChoice(cloudDate: string, localDate: string): MergeChoice {
  const detail = `云端进度：${cloudDate || '时间未知'}\n本机进度：${localDate || '时间未知'}`;
  const useCloud = window.confirm(
    `检测到这台设备和云端都有学习进度，要用哪一份？\n\n${detail}\n\n点「确定」用云端进度覆盖本机，点「取消」进入下一步选择。`,
  );
  if (useCloud) return 'use-cloud';
  const useLocal = window.confirm('要用本机进度覆盖云端吗？\n\n点「确定」上传本机进度，点「取消」这次先不合并。');
  if (useLocal) return 'use-local';
  return 'cancel';
}

/** 把存档的最后学习日期整理成人能读的样子，仅用于合并提示 */
export function friendlyStudyDate(date: string): string {
  if (!date) return '';
  const parsed = new Date(`${date}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return date;
  return `${parsed.getFullYear()}年${parsed.getMonth() + 1}月${parsed.getDate()}日`;
}
