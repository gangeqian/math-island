import { expect, test, type Page } from '@playwright/test';
import { createEmptyRecord } from '../../src/services/storage';

async function seedRecord(page: Page, mutate: (record: ReturnType<typeof createEmptyRecord>) => void): Promise<void> {
  await page.goto('/');
  await page.evaluate((record) => {
    localStorage.setItem('number-adventure-save', JSON.stringify(record));
  }, createEmptyRecordWith(mutate));
  await page.reload();
}

function createEmptyRecordWith(mutate: (record: ReturnType<typeof createEmptyRecord>) => void) {
  const record = createEmptyRecord();
  mutate(record);
  return record;
}

function evaluateExpression(expression: string): number {
  const comparison = expression.match(/(\d+)\s*([><])\s*(\d+)/);
  if (comparison) {
    const a = Number(comparison[1]);
    const b = Number(comparison[3]);
    return comparison[2] === '>' ? Math.max(a, b) : Math.min(a, b);
  }
  // 支持两数与三数链式，先乘除后加减
  const tokens = expression.match(/(\d+|[+\-×÷])/g);
  expect(tokens, `题面应可解析: ${expression}`).not.toBeNull();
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
  // 题量可配置（10 或 20），从进度条读总数，逐题作答直到结算页
  const total = Number((await page.locator('.progress-text').innerText()).split('/')[1]) || 10;
  for (let index = 0; index < total; index += 1) {
    await expect(page.locator('.question-expression')).toBeVisible();
    const expression = (await page.locator('.question-expression').innerText()).replace('= ?', '').trim();
    const answer = evaluateExpression(expression);
    await page.locator(`.answer-btn[data-value="${answer}"]`).first().click();
    if (index < total - 1) {
      await expect(page.locator('.progress-text')).toHaveText(`${index + 1}/${total}`, { timeout: 6000 });
    } else {
      await expect(page.locator('.page-result')).toBeVisible({ timeout: 10000 });
    }
  }
}

test.describe('沙滩挖宝', () => {
  test('入口、地图与挖宝完整流程', async ({ page }) => {
    await seedRecord(page, (record) => {
      record.beachProgress!.digTokens = 1;
      record.beachProgress!.completedLevels = ['b-1'];
    });
    await expect(page.getByRole('button', { name: /沙滩挖宝/ })).toBeVisible();
    await page.getByRole('button', { name: /沙滩挖宝/ }).click();
    await expect(page.locator('.page-beach-hub')).toBeVisible();

    // 顶部「挖宝机会」可直接点进去挖宝
    await page.locator('[data-action="quick-dig"]').click();
    await expect(page.locator('.page-beach-dig')).toBeVisible();
    await page.locator('[data-pit="A1"]').click();
    await expect(page.locator('[data-action="confirm"]')).toBeVisible();
    await page.locator('[data-action="confirm"]').click();

    await expect(page.locator('.beach-reveal-card')).toBeVisible({ timeout: 5000 });
    await expect(page.locator('.beach-reveal-coins')).toContainText('金币');
    await expect(page.getByRole('button', { name: '返回主页' })).toBeVisible();
    await page.locator('[data-action="continue"]').dispatchEvent('click');
    await expect(page.locator('[data-pit="A1"]')).toBeDisabled();
  });

  test('挖宝结算后可直接返回主页', async ({ page }) => {
    await seedRecord(page, (record) => {
      record.beachProgress!.digTokens = 1;
      record.beachProgress!.completedLevels = ['b-1'];
    });
    await page.getByRole('button', { name: /沙滩挖宝/ }).click();
    await page.locator('[data-region-dig="1"]').click();
    await page.locator('[data-pit="A1"]').click();
    await page.locator('[data-action="confirm"]').click();
    await expect(page.locator('.beach-reveal-card')).toBeVisible({ timeout: 5000 });
    await page.locator('.beach-reveal [data-action="home"]').dispatchEvent('click');
    await expect(page.locator('.page-menu')).toBeVisible();
    await expect(page.locator('.menu-game-picker')).toBeVisible();
  });

  test('主页两个游戏入口卡片都能点击进入', async ({ page }) => {
    await seedRecord(page, () => undefined);
    await expect(page.getByRole('button', { name: '数字过河' })).toBeVisible();
    await expect(page.getByRole('button', { name: '沙滩挖宝' })).toBeVisible();
    await page.getByRole('button', { name: '沙滩挖宝' }).click();
    await expect(page.locator('.page-beach-hub')).toBeVisible();
  });

  test('已挖沙坑有券时可以再挖', async ({ page }) => {
    await seedRecord(page, (record) => {
      record.beachProgress!.completedLevels = ['b-1'];
      record.beachProgress!.digTokens = 1;
      record.beachProgress!.pits.A1 = 'dug';
    });
    await page.getByRole('button', { name: /沙滩挖宝/ }).click();
    await page.locator('[data-region-dig="1"]').click();
    await expect(page.locator('.page-beach-dig')).toBeVisible();
    await expect(page.locator('[data-pit="A1"]')).toBeEnabled();
    await page.locator('[data-pit="A1"]').click();
    await expect(page.locator('[data-action="confirm"]')).toBeVisible();
    await page.locator('[data-action="confirm"]').click();
    await expect(page.locator('.beach-reveal-card')).toBeVisible({ timeout: 5000 });
  });

  test('无券时先引导挑战关卡，不能直接挖宝', async ({ page }) => {
    await seedRecord(page, () => undefined);
    await page.getByRole('button', { name: /沙滩挖宝/ }).click();
    await expect(page.locator('[data-region-dig="1"]')).toHaveText('先挑战关卡');
    // 顶部「挖宝机会」按钮无券时同样引导去做题
    await page.locator('[data-action="quick-dig"]').click();
    await expect(page.locator('.page-levels')).toBeVisible();
    await page.locator('[data-action="back"]').click();
    await expect(page.locator('.page-beach-hub')).toBeVisible();
    // 区域卡片的按钮也引导去做题
    await page.locator('[data-region-dig="1"]').click();
    await expect(page.locator('.page-levels')).toBeVisible();
    await expect(page.locator('.beach-dig-hint')).toHaveCount(0);
  });

  test('刷新时挖掘中的沙坑能恢复奖励展示', async ({ page }) => {
    await seedRecord(page, (record) => {
      const progress = record.beachProgress!;
      progress.digTokens = 0;
      progress.pits.A3 = 'digging';
      progress.pendingDig = {
        tokenId: 'beach:test',
        pitId: 'A3',
        treasureId: 'shell',
        rarity: 'common',
        coins: 3,
        pityTriggered: false,
        createdAt: Date.now(),
        committed: false,
      };
    });
    await page.getByRole('button', { name: /沙滩挖宝/ }).click();
    await page.locator('[data-region-dig="1"]').click();
    await expect(page.locator('.beach-reveal-card')).toBeVisible({ timeout: 5000 });
    await page.locator('[data-action="continue"]').dispatchEvent('click');
    await expect(page.locator('[data-pit="A3"]')).toBeDisabled();
  });

  test('完成一关数学题后获得挖宝机会并可前往沙滩', async ({ page }) => {
    await seedRecord(page, () => undefined);
    await page.getByRole('button', { name: /沙滩挖宝/ }).click();
    await page.locator('[data-region-levels="1"]').click();
    await page.locator('[data-level="1"]').click();
    await expect(page.locator('.page-game')).toBeVisible();
    await answerAll(page);
    await expect(page.locator('.page-result')).toBeVisible({ timeout: 10000 });
    await expect(page.getByRole('button', { name: /去沙滩挖宝/ })).toBeVisible();
    await page.getByRole('button', { name: /去沙滩挖宝/ }).click();
    await expect(page.locator('.page-beach-dig')).toBeVisible();
    await expect(page.locator('.beach-token-chip')).toContainText('1');
    // 拿到券后必须真的能挖：点沙坑、确认、出宝物
    await page.locator('[data-pit="A1"]').click();
    await expect(page.locator('[data-action="confirm"]')).toBeVisible();
    await page.locator('[data-action="confirm"]').click();
    await expect(page.locator('.beach-reveal-card')).toBeVisible({ timeout: 5000 });
  });

  test('重复挑战已通关关卡也能拿到挖宝券并挖宝', async ({ page }) => {
    await seedRecord(page, (record) => {
      record.beachProgress!.completedLevels = ['b-1'];
      record.beachProgress!.digTokens = 0;
    });
    await page.getByRole('button', { name: /沙滩挖宝/ }).click();
    await page.locator('[data-region-levels="1"]').click();
    await page.locator('[data-level="1"]').click();
    await expect(page.locator('.page-game')).toBeVisible();
    await answerAll(page);
    await expect(page.locator('.page-result')).toBeVisible({ timeout: 10000 });
    await page.getByRole('button', { name: /去沙滩挖宝/ }).click();
    await expect(page.locator('.beach-token-chip')).toContainText('1');
    await page.locator('[data-pit="A1"]').click();
    await expect(page.locator('[data-action="confirm"]')).toBeVisible();
    await page.locator('[data-action="confirm"]').click();
    await expect(page.locator('.beach-reveal-card')).toBeVisible({ timeout: 5000 });
  });

  test('同一个沙坑挖完后有券还可以继续挖', async ({ page }) => {
    await seedRecord(page, (record) => {
      record.beachProgress!.completedLevels = ['b-1'];
      record.beachProgress!.digTokens = 2;
    });
    await page.getByRole('button', { name: /沙滩挖宝/ }).click();
    await page.locator('[data-action="quick-dig"]').click();
    await page.locator('[data-pit="A1"]').click();
    await page.locator('[data-action="confirm"]').click();
    await expect(page.locator('.beach-reveal-card')).toBeVisible({ timeout: 5000 });
    await page.locator('[data-action="continue"]').dispatchEvent('click');

    await expect(page.locator('.beach-token-chip')).toContainText('1');
    await page.locator('[data-pit="A1"]').click();
    await expect(page.locator('[data-action="confirm"]')).toBeVisible();
    await page.locator('[data-action="confirm"]').click();
    await expect(page.locator('.beach-reveal-card')).toBeVisible({ timeout: 5000 });
  });
});
