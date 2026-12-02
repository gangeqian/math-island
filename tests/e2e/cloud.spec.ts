import { expect, test } from '@playwright/test';

declare global {
  interface Window {
    __cloudStore?: {
      record: { totalQuestions: number } | null;
      pushes: number;
      signedIn: boolean;
    };
  }
}

/**
 * 用模拟的云适配器验证双模式：未注入时无登录入口，注入后出现微信登录，
 * 登录后进度变化会触发 push，退出后恢复本地模式。真实微信登录在 WorkBuddy 云服务里接。
 */

const MOCK_ADAPTER = `
  window.__cloudStore = window.__cloudStore || { record: null, pushes: 0 };
  window.__mathIslandCloud = {
    isSignedIn: () => Boolean(window.__cloudStore.signedIn),
    profile: () => window.__cloudStore.signedIn ? { id: 'u1', nickname: '测试家长' } : null,
    signIn: async () => { window.__cloudStore.signedIn = true; return { id: 'u1', nickname: '测试家长' }; },
    signOut: async () => { window.__cloudStore.signedIn = false; },
    pull: async () => window.__cloudStore.record,
    push: async (record) => { window.__cloudStore.record = record; window.__cloudStore.pushes += 1; return true; },
  };
`;

test('未接入云服务时不显示登录入口', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.auth-chip')).toHaveCount(0);
  await expect(page.getByRole('button', { name: '开始游戏' })).toBeVisible();
});

test('注入云适配器后出现微信登录，登录与退出走通', async ({ page }) => {
  await page.addInitScript(MOCK_ADAPTER);
  await page.goto('/');

  // 未登录显示微信登录按钮
  const login = page.locator('[data-action="sign-in"]');
  await expect(login).toBeVisible();
  await expect(login).toContainText('微信登录');

  // 登录成功后变成带昵称的用户牌
  await login.click();
  const chip = page.locator('.auth-chip.is-signed-in');
  await expect(chip).toBeVisible();
  await expect(chip).toContainText('测试家长');

  // 退出登录回到微信登录按钮
  page.once('dialog', (dialog) => void dialog.accept());
  await chip.click();
  await expect(login).toBeVisible();
});

test('云登录时进度变化会推送到云端', async ({ page }) => {
  await page.addInitScript(MOCK_ADAPTER);
  await page.goto('/');
  await page.locator('[data-action="sign-in"]').click();
  await expect(page.locator('.auth-chip.is-signed-in')).toBeVisible();

  // 触发一次本地存档写入：切换音效开关
  const sound = page.locator('.sound-toggle');
  await sound.click();

  // 防抖约 1.5 秒后应至少推送一次，且云端拿到完整存档
  await expect.poll(async () => page.evaluate(() => window.__cloudStore?.pushes ?? 0), { timeout: 8000 }).toBeGreaterThan(0);
  const saved = await page.evaluate(() => window.__cloudStore?.record);
  expect(saved).toBeTruthy();
  expect(typeof saved?.totalQuestions).toBe('number');
});
