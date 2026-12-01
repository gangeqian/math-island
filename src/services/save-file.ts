/**
 * 存档文件读写：把存档码写成 .txt 文件下载，以及从 .txt 文件读回存档码。
 * 文件存在设备里，不受浏览器清缓存影响，比存档码手动复制更可靠。
 */

/** 取本地日期 YYYY-MM-DD，用作文件名，避免用 UTC 导致跨天显示错日期 */
export function todayStamp(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/** 文件内容：一段人话说明加纯存档码，恢复时由 readSaveCodeFile 自动提取码 */
export function buildSaveFileContent(code: string, date: string): string {
  return [
    '数字探险岛 存档',
    `保存日期：${date}`,
    '',
    '把这份文件存到安全的地方（文件 App、微信文件传输助手或网盘都行）。',
    '清了缓存、换了设备或删了快捷方式后，在游戏里点「从文件恢复」选中它，进度就回来了。',
    '',
    '存档码：',
    code,
    '',
  ].join('\n');
}

/**
 * 触发浏览器下载存档文件。微信内置浏览器对 a[download] 支持有限，
 * 点按后若没弹出保存，可改用学习记录页的「复制存档码」。
 */
export function downloadSaveFile(code: string, date: string): void {
  const blob = new Blob([buildSaveFileContent(code, date)], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `数字探险岛存档-${date}.txt`;
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  // 立刻回收 URL 会中断部分浏览器的下载，延迟释放
  window.setTimeout(() => URL.revokeObjectURL(url), 2000);
}

/**
 * 从用户选中的 .txt 文件里读出存档码。
 * 兼容两种内容：纯存档码，或带说明文字的文件（用正则抠出 SM1. 开头那段）。
 */
export function readSaveCodeFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const finish = (text: string): void => {
      const trimmed = text.trim();
      if (/^SM\d+\./.test(trimmed)) {
        resolve(trimmed);
        return;
      }
      const match = trimmed.match(/SM\d+\.[0-9a-z]+\.[A-Za-z0-9+/=]+/);
      resolve(match ? match[0] : trimmed);
    };
    if (typeof file.text === 'function') {
      file.text().then(finish).catch(() => reject(new Error('读取文件失败')));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => finish(String(reader.result ?? ''));
    reader.onerror = () => reject(new Error('读取文件失败'));
    reader.readAsText(file, 'utf-8');
  });
}
