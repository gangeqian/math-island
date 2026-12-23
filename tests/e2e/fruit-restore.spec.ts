import { expect, test, type Page } from '@playwright/test';
import { createEmptyRecord } from '../../src/services/storage';

type Record = ReturnType<typeof createEmptyRecord>;

async function seedRecord(page: Page, mutate: (record: Record) => void): Promise<void> {
  await page.goto('/');
  const record = createEmptyRecord();
  mutate(record);
  await page.evaluate((r) => localStorage.setItem('number-adventure-save', JSON.stringify(r)), record);
  await page.reload();
}

test.describe('返回本真', () => {
  test('吃水果后点"变回原来的样子"，染色被清除', async ({ page }) => {
    await seedRecord(page, (record) => {
      record.totalCoins = 1000;
    });
    await page.locator('[data-action="fruit-shop"]').click();
    await expect(page.locator('.page-fruit-shop')).toBeVisible();
    await page.locator('.fruit-card[data-fruit="apple"]').click();
    await expect(page.locator('.page-fruit-eating')).toBeVisible();
    await expect(page.locator('.page-fruit-eating [data-action="restore"]')).toBeVisible();
    // 刚吃完水果，存档里已染色
    const tinted = await page.evaluate(() => JSON.parse(localStorage.getItem('number-adventure-save') || '{}'));
    expect(tinted.rabbitTint).toBe('apple');
    await page.locator('.page-fruit-eating [data-action="restore"]').click();
    await expect(page.locator('.page-fruit-shop')).toBeVisible();
    const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('number-adventure-save') || '{}'));
    expect(stored.rabbitTint).toBeNull();
  });

  test('水果铺的恢复入口仅在兔子被染色时出现', async ({ page }) => {
    await seedRecord(page, (record) => {
      record.totalCoins = 1000;
      record.rabbitTint = 'banana';
    });
    await page.locator('[data-action="fruit-shop"]').click();
    await expect(page.locator('.page-fruit-shop [data-action="restore"]')).toBeVisible();
    await page.locator('.page-fruit-shop [data-action="restore"]').click();
    await expect(page.locator('.page-fruit-shop [data-action="restore"]')).toHaveCount(0);
    const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('number-adventure-save') || '{}'));
    expect(stored.rabbitTint).toBeNull();
  });
});
