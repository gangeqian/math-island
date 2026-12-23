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

test.describe('V1.23 新功能', () => {
  test('沙滩题量可切换 10/20 题并持久化', async ({ page }) => {
    await seedRecord(page, () => undefined);
    await page.getByRole('button', { name: /沙滩挖宝/ }).click();
    await page.locator('[data-region-levels="1"]').click();
    await expect(page.locator('.question-count-picker')).toContainText('10 题');
    await expect(page.locator('.question-count-picker')).toContainText('20 题');
    await page.locator('[data-count="20"]').click();
    await expect(page.locator('[data-count="20"]')).toHaveClass(/is-active/);
    await expect(page.locator('[data-count="20"]')).toHaveAttribute('aria-pressed', 'true');
    const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('number-adventure-save') || '{}'));
    expect(stored.beachQuestionCount).toBe(20);
    // 进入关卡应生成 20 题
    await page.locator('[data-level="1"]').click();
    await expect(page.locator('.page-game')).toBeVisible();
    await expect(page.locator('.progress-text')).toHaveText('0/20');
  });

  test('丛林题量可切换 10/20 题并持久化', async ({ page }) => {
    await seedRecord(page, () => undefined);
    await page.getByRole('button', { name: /丛林探险/ }).click();
    await page.locator('[data-region-levels="1"]').click();
    await page.locator('[data-count="20"]').click();
    await expect(page.locator('[data-count="20"]')).toHaveClass(/is-active/);
    const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('number-adventure-save') || '{}'));
    expect(stored.jungleQuestionCount).toBe(20);
    await page.locator('[data-level="1"]').click();
    await expect(page.locator('.progress-text')).toHaveText('0/20');
  });

  test('通关按评星累积星星，星星商店可兑换超级惊喜', async ({ page }) => {
    await seedRecord(page, (record) => {
      record.starBalance = 100;
      record.jungleProgress!.completedLevels = ['j-1'];
    });
    await page.getByRole('button', { name: /丛林探险/ }).click();
    await expect(page.locator('.jungle-star-stat')).toContainText('100');
    await expect(page.locator('[data-action="star-exchange"]')).toBeEnabled();
    const readCoins = () => page.evaluate(() => JSON.parse(localStorage.getItem('number-adventure-save') || '{}').totalCoins);
    const coinsBefore = await readCoins();
    await page.locator('[data-action="star-exchange"]').click();
    await expect(page.locator('.jungle-reveal-card.is-super')).toBeVisible();
    await expect(page.locator('.jungle-reveal-card')).toContainText('超级惊喜');
    const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('number-adventure-save') || '{}'));
    expect(stored.starBalance).toBeLessThan(100);
    expect(await readCoins()).toBeGreaterThan(coinsBefore);
  });

  test('星星不足时兑换按钮禁用', async ({ page }) => {
    await seedRecord(page, () => undefined);
    await page.getByRole('button', { name: /丛林探险/ }).click();
    await expect(page.locator('[data-action="star-exchange"]')).toBeDisabled();
  });

  test('选择探险小女孩后，丛林场景主角渲染小女孩 SVG', async ({ page }) => {
    await seedRecord(page, (record) => {
      record.rabbitStyle = 'girl';
    });
    // 换造型页能看到并选中免费的小女孩
    await page.locator('[data-action="style"]').click();
    const girl = page.locator('.style-card[data-style="girl"]');
    await expect(girl).toBeVisible();
    await expect(girl).not.toHaveClass(/is-locked/);
    await girl.click();
    await expect(girl).toHaveClass(/is-active/);
    // 进入丛林关卡，主角是 SVG 小女孩
    await page.goto('/');
    await page.getByRole('button', { name: /丛林探险/ }).click();
    await page.locator('[data-region-levels="1"]').click();
    await page.locator('[data-level="1"]').click();
    await expect(page.locator('.page-game')).toBeVisible();
    await expect(page.locator('.jungle-explorer-girl svg.girl-svg')).toBeVisible();
  });

  test('选择兔子造型后，丛林场景主角也用兔子 SVG', async ({ page }) => {
    await seedRecord(page, (record) => {
      record.rabbitStyle = 'tea';
    });
    await page.getByRole('button', { name: /丛林探险/ }).click();
    await page.locator('[data-region-levels="1"]').click();
    await page.locator('[data-level="1"]').click();
    await expect(page.locator('.page-game')).toBeVisible();
    await expect(page.locator('.jungle-explorer-girl svg.rabbit-svg')).toBeVisible();
  });

  test('星星商店第二档上古神兽：星星足够可兑换并弹出神兽', async ({ page }) => {
    await seedRecord(page, (record) => {
      record.starBalance = 300;
    });
    await page.getByRole('button', { name: /丛林探险/ }).click();
    await expect(page.locator('.jungle-beast-shop')).toBeVisible();
    await expect(page.locator('[data-action="beast-exchange"]')).toBeEnabled();
    const readCoins = () => page.evaluate(() => JSON.parse(localStorage.getItem('number-adventure-save') || '{}').totalCoins);
    const coinsBefore = await readCoins();
    await page.locator('[data-action="beast-exchange"]').click();
    await expect(page.locator('.jungle-reveal-card.is-mythic')).toBeVisible();
    await expect(page.locator('.jungle-reveal-card')).toContainText('上古神兽');
    const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('number-adventure-save') || '{}'));
    expect(stored.starBalance).toBeLessThan(300);
    expect(stored.jungleProgress.beastExchangeCount).toBe(1);
    expect(await readCoins()).toBeGreaterThan(coinsBefore);
  });

  test('星星不足时上古神兽兑换按钮禁用', async ({ page }) => {
    await seedRecord(page, () => undefined);
    await page.getByRole('button', { name: /丛林探险/ }).click();
    await expect(page.locator('[data-action="beast-exchange"]')).toBeDisabled();
  });
});

test.describe('金币显示修复', () => {
  function evaluateExpression(expression: string): number {
    const tokens = expression.replace('= ?', '').match(/(\d+|[+\-×÷])/g);
    const numbers = tokens!.filter((t) => /^\d+$/.test(t)).map(Number);
    const ops = tokens!.filter((t) => /^[+\-×÷]$/.test(t));
    let answer = numbers[0];
    for (let i = 0; i < ops.length; i += 1) {
      const op = ops[i];
      const next = numbers[i + 1];
      answer = op === '+' ? answer + next : op === '-' ? answer - next : op === '×' ? answer * next : answer / next;
    }
    return answer;
  }
  async function answerAll(page: Page): Promise<void> {
    const total = Number((await page.locator('.progress-text').innerText()).split('/')[1]) || 10;
    for (let i = 0; i < total; i += 1) {
      const expression = await page.locator('.question-expression').innerText();
      const answer = evaluateExpression(expression);
      await page.locator(`.answer-btn[data-value="${answer}"]`).first().click();
      if (i < total - 1) await expect(page.locator('.progress-text')).toHaveText(`${i + 1}/${total}`, { timeout: 6000 });
    }
    await expect(page.locator('.page-result')).toBeVisible({ timeout: 10000 });
  }

  test('沙滩重复挑战结算金币不为 0，答题金币真实入账', async ({ page }) => {
    await seedRecord(page, (record) => {
      record.beachProgress!.completedLevels = ['b-1'];
    });
    await page.getByRole('button', { name: /沙滩挖宝/ }).click();
    await page.locator('[data-region-levels="1"]').click();
    await page.locator('[data-level="1"]').click();
    await answerAll(page);
    const settleText = await page.locator('.reward-coins strong').innerText();
    expect(settleText).toMatch(/\+\d+/);
    const earned = Number(settleText.replace('+', ''));
    expect(earned).toBeGreaterThan(0);
    const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('number-adventure-save') || '{}'));
    expect(stored.totalCoins).toBeGreaterThanOrEqual(earned);
  });

  test('丛林重复挑战结算金币不为 0', async ({ page }) => {
    await seedRecord(page, (record) => {
      record.jungleProgress!.completedLevels = ['j-1'];
    });
    await page.getByRole('button', { name: /丛林探险/ }).click();
    await page.locator('[data-region-levels="1"]').click();
    await page.locator('[data-level="1"]').click();
    await answerAll(page);
    const settleText = await page.locator('.reward-coins strong').innerText();
    expect(settleText).toMatch(/\+\d+/);
    expect(Number(settleText.replace('+', ''))).toBeGreaterThan(0);
  });

  test('V1.27 难度越高星星越多：第 50 关满星 12 颗', async ({ page }) => {
    await seedRecord(page, () => undefined);
    await page.getByRole('button', { name: /丛林探险/ }).click();
    await page.locator('[data-region-levels="5"]').click();
    await page.locator('[data-level="50"]').click();
    await answerAll(page);
    await expect(page.locator('.result-stars .result-star')).toHaveCount(12);
    await expect(page.locator('.result-stars .is-earned')).toHaveCount(12);
    const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('number-adventure-save') || '{}'));
    expect(stored.jungleProgress.bestStars['j-50']).toBe(12);
    expect(stored.starBalance).toBe(12);
  });

  test('V1.26 星星商店在主菜单外层可见，可直接兑换', async ({ page }) => {
    await seedRecord(page, (record) => {
      record.starBalance = 100;
    });
    await expect(page.locator('.menu-star-zone')).toBeVisible();
    await expect(page.locator('#menu-star-balance')).toHaveText('100');
    await expect(page.locator('.menu-star-zone [data-action="star-exchange"]')).toBeEnabled();
    await expect(page.locator('.menu-star-zone [data-action="beast-exchange"]')).toBeEnabled();
    const coinsBefore = await page.evaluate(() => JSON.parse(localStorage.getItem('number-adventure-save') || '{}').totalCoins);
    await page.locator('.menu-star-zone [data-action="star-exchange"]').click();
    await expect(page.locator('.jungle-reveal-card.is-super')).toBeVisible();
    const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('number-adventure-save') || '{}'));
    expect(stored.starBalance).toBeLessThan(100);
    expect(stored.totalCoins).toBeGreaterThan(coinsBefore);
  });

  test('V1.26 数字过河通关也累积星星到余额', async ({ page }) => {
    await seedRecord(page, () => undefined);
    await page.locator('[data-action="start"]').click();
    await page.locator('[data-level="1"]').first().click();
    await page.locator('[data-stage="1"]').click();
    await answerAll(page);
    const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('number-adventure-save') || '{}'));
    expect(stored.starBalance).toBeGreaterThan(0);
    expect(stored.bestStars['1-1']).toBeGreaterThan(0);
  });

  test('V1.26 题量越多满星越多：10 题与 20 题结算星位不同', async ({ page }) => {
    await seedRecord(page, () => undefined);
    // 沙滩 10 题
    await page.getByRole('button', { name: /沙滩挖宝/ }).click();
    await page.locator('[data-region-levels="1"]').click();
    await page.locator('[data-count="10"]').click();
    await page.locator('[data-level="1"]').click();
    await answerAll(page);
    await expect(page.locator('.result-stars .result-star')).toHaveCount(4);
    await expect(page.locator('.result-stars .is-earned')).toHaveCount(4);
  });

  test('V1.26 同一关 20 题满星高于 10 题', async ({ page }) => {
    await seedRecord(page, () => undefined);
    await page.getByRole('button', { name: /沙滩挖宝/ }).click();
    await page.locator('[data-region-levels="1"]').click();
    await page.locator('[data-count="20"]').click();
    await page.locator('[data-level="1"]').click();
    const total = Number((await page.locator('.progress-text').innerText()).split('/')[1]);
    expect(total).toBe(20);
    await answerAll(page);
    await expect(page.locator('.result-stars .result-star')).toHaveCount(5);
    await expect(page.locator('.result-stars .is-earned')).toHaveCount(5);
  });
});
