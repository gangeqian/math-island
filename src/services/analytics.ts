/**
 * 匿名统计：仅在配置了统计 ID 时才加载第三方脚本并上报。
 * 只上报离散的行为事件（页面浏览、开始关卡、通关、认识动物等），
 * 不收集昵称、微信名、题面、答案、精确时间戳等任何个人信息。
 * 未配置 ID 时整个模块静默，游戏行为与没有统计时完全一致。
 */

const BAIDU_SCRIPT_SRC = 'https://hm.baidu.com/hm.js';
type HmtCommand = unknown[];

let siteId = '';
let started = false;

/** 站点 ID 合法（纯字母数字）才视为启用，避免拼接进脚本地址 */
export function initAnalytics(idFromEnv?: string): boolean {
  const id = (idFromEnv ?? '').trim();
  if (!/^[a-zA-Z0-9]{6,40}$/.test(id)) {
    siteId = '';
    return false;
  }
  siteId = id;
  return true;
}

export function isAnalyticsEnabled(): boolean {
  return siteId !== '';
}

/** 百度统计把命令放进 window._hmt 队列，脚本加载后自行消费 */
function hmtQueue(): HmtCommand[] | null {
  if (typeof window === 'undefined') return null;
  const scope = window as unknown as { _hmt?: HmtCommand[] };
  if (!Array.isArray(scope._hmt)) scope._hmt = [];
  return scope._hmt;
}

/** 注入统计脚本。队列必须先于脚本建立，否则最早的事件会丢失 */
export function loadAnalyticsScript(): void {
  if (!siteId || started || typeof document === 'undefined') return;
  started = true;
  hmtQueue();
  const script = document.createElement('script');
  script.async = true;
  script.src = `${BAIDU_SCRIPT_SRC}?${siteId}`;
  document.head.appendChild(script);
}

/** 虚拟页面浏览，路径为固定枚举，不含用户数据 */
export function trackPage(path: string): void {
  if (!siteId) return;
  hmtQueue()?.push(['_trackPageview', path]);
}

/**
 * 行为事件：category / action / label 均为固定枚举，value 为离散数字。
 * 调用方不得传入题面、答案、昵称或时间戳。
 */
export function trackEvent(
  category: string,
  action: string,
  label?: string,
  value?: number,
): void {
  if (!siteId) return;
  const queue = hmtQueue();
  if (!queue) return;
  const command: HmtCommand = ['_trackEvent', category, action];
  if (label !== undefined) command.push(label);
  if (value !== undefined) command.push(value);
  queue.push(command);
}
