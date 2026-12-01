import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { createEmptyRecord } from '../../src/services/storage';
import { buildSaveFileContent, todayStamp } from '../../src/services/save-file';
import { progressFingerprint } from '../../src/services/backup-reminder';

describe('存档文件纯逻辑', () => {
  it('todayStamp 用本地日期补零，不出现 UTC 跨天', () => {
    expect(todayStamp(new Date(2026, 0, 2))).toBe('2026-01-02');
    expect(todayStamp(new Date(2026, 11, 31))).toBe('2026-12-31');
  });

  it('存档文件内容含说明与完整存档码，码独占一段便于提取', () => {
    const code = 'SM1.abc.eyJ2ZXJzaW9uIjoxMn0=';
    const content = buildSaveFileContent(code, '2026-12-01');
    expect(content).toContain('2026-12-01');
    expect(content).toContain(code);
    // 存档码所在行就是纯码，没有前后缀
    const codeLine = content.split('\n').find((line) => line.includes('SM1.'));
    expect(codeLine).toBe(code);
    // 用与 readSaveCodeFile 相同的正则应能抠出整段码
    const match = content.match(/SM\d+\.[0-9a-z]+\.[A-Za-z0-9+/=]+/);
    expect(match?.[0]).toBe(code);
  });

  it('指纹随关键资产变化，设置开关不影响', () => {
    const base = createEmptyRecord();
    const fp = progressFingerprint(base);
    expect(progressFingerprint(base)).toBe(fp);

    const moreCoins = { ...base, totalCoins: 100 };
    expect(progressFingerprint(moreCoins)).not.toBe(fp);

    const moreCarrots = { ...base, totalCarrots: 50 };
    expect(progressFingerprint(moreCarrots)).not.toBe(fp);

    const toggled = { ...base, soundEnabled: false, timerEnabled: true };
    expect(progressFingerprint(toggled)).toBe(fp);
  });
});

describe('备份提醒节流（用内存 localStorage 模拟）', () => {
  const store = new Map<string, string>();
  beforeEach(() => {
    store.clear();
    vi.stubGlobal('localStorage', {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => { store.set(k, v); },
      removeItem: (k: string) => { store.delete(k); },
    });
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it('空存档不提醒', async () => {
    const { shouldRemindBackup } = await import('../../src/services/backup-reminder');
    expect(shouldRemindBackup(createEmptyRecord(), Date.now())).toBe(false);
  });

  it('有新进度且从未提醒时提醒', async () => {
    const { shouldRemindBackup } = await import('../../src/services/backup-reminder');
    const now = Date.now();
    const record = { ...createEmptyRecord(), totalCoins: 200 };
    expect(shouldRemindBackup(record, now)).toBe(true);
  });

  it('备份后指纹一致不再提醒，进度变化后重新提醒', async () => {
    const { shouldRemindBackup, markBackedUp } = await import('../../src/services/backup-reminder');
    const now = Date.now();
    const record = { ...createEmptyRecord(), totalCoins: 200 };
    markBackedUp(record);
    expect(shouldRemindBackup(record, now)).toBe(false);
    const changed = { ...record, totalCarrots: 33 };
    expect(shouldRemindBackup(changed, now)).toBe(true);
  });

  it('暂不提醒后 24 小时内不打扰，超过后恢复提醒', async () => {
    const { shouldRemindBackup, snoozeBackupReminder } = await import('../../src/services/backup-reminder');
    const now = Date.now();
    const record = { ...createEmptyRecord(), totalCoins: 200 };
    snoozeBackupReminder(now);
    expect(shouldRemindBackup(record, now + 23 * 3600 * 1000)).toBe(false);
    expect(shouldRemindBackup(record, now + 25 * 3600 * 1000)).toBe(true);
  });
});
