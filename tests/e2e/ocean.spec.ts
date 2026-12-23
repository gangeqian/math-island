import { expect, test, type Page } from '@playwright/test';
import { createEmptyRecord } from '../../src/services/storage';

function createEmptyRecordWith(mutate: (record: ReturnType<typeof createEmptyRecord>) => void) {
  const record = createEmptyRecord();
  mutate(record);
  return record;
}

async function seedRecord(page: Page, mutate: (record: ReturnType<typeof createEmptyRecord>) => void): Promise<void> {
  await page.goto('/');
  await page.evaluate((record) => {
    localStorage.setItem('number-adventure-save', JSON.stringify(record));
  }, createEmptyRecordWith(mutate));
  await page.reload();
}

function evaluateExpression(expression: string): number {
  const comparison = expression.match(/(\d+)\s*([><])\s*(\d+)/);
  if (comparison) {
    const a = Number(comparison[1]);
    const b = Number(comparison[3]);
    return comparison[2] === '>' ? Math.max(a, b) : Math.min(a, b);
  }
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

test.describe('海底探险', () => {
  test('主页四个入口，海底入口可进入', async ({ page }) => {
    await seedRecord(page, () => {});
    await expect(page.locator('[data-action="ocean"]')).toBeVisible();
    await page.locator('[data-action="ocean"]').click();
    await expect(page.locator('.page-ocean-hub')).toBeVisible();
    await expect(page.locator('.ocean-region-card')).toHaveCount(5);
  });

  test('完成一关数学题获得潜水机会并可前往潜水', async ({ page }) => {
    await seedRecord(page, () => {});
    await page.locator('[data-action="ocean"]').click();
    await expect(page.locator('.page-ocean-hub')).toBeVisible();
    await page.locator('[data-region-levels="1"]').click();
    await expect(page.locator('.ocean-level-grid')).toBeVisible();
    await page.locator('[data-level="1"]').click();
    await expect(page.locator('.page-game')).toBeVisible();
    await answerAll(page);
    await expect(page.locator('[data-action="beach-dig"]')).toContainText('海底');
    await page.locator('[data-action="beach-dig"]').click();
    await expect(page.locator('.ocean-dive')).toBeVisible();
    await expect(page.locator('.ocean-token-chip')).toContainText('1');
  });

  test('选择潜水地点必得奖励，机会扣减', async ({ page }) => {
    await seedRecord(page, (record) => {
      record.oceanProgress!.completedLevels = ['o-1'];
      record.oceanProgress!.diveTokens = 2;
    });
    await page.locator('[data-action="ocean"]').click();
    await page.locator('[data-region-dive="1"]').click();
    await expect(page.locator('.ocean-dive')).toBeVisible();
    await expect(page.locator('.ocean-spot')).toHaveCount(5);
    await page.locator('[data-spot="r1s1"]').click();
    await expect(page.locator('.ocean-reveal-card')).toBeVisible({ timeout: 6000 });
    const text = await page.locator('.ocean-reveal-card').innerText();
    expect(text.length).toBeGreaterThan(0);
    await page.locator('.ocean-reveal [data-action="continue"]').dispatchEvent('click');
    await expect(page.locator('.ocean-token-chip')).toContainText('1');
  });

  test('潜水中断刷新后恢复奖励弹层，不重复抽奖', async ({ page }) => {
    await seedRecord(page, (record) => {
      record.oceanProgress!.completedLevels = ['o-1'];
      record.oceanProgress!.diveTokens = 1;
      record.oceanProgress!.pendingDive = {
        diveId: 'ocean:restore', spotId: 'r1s1', region: 1, rewardType: 'treasure',
        treasureId: 'pearl', rarity: 'common', creatureId: null, coins: 4,
        pity: null, createdAt: Date.now(), committed: false,
      };
    });
    await page.locator('[data-action="ocean"]').click();
    await page.locator('[data-region-dive="1"]').click();
    await expect(page.locator('.ocean-reveal-card')).toBeVisible({ timeout: 6000 });
    await expect(page.locator('.ocean-reveal-card')).toContainText('珍珠');
  });

  test('没有潜水机会时引导先挑战关卡', async ({ page }) => {
    await seedRecord(page, () => {});
    await page.locator('[data-action="ocean"]').click();
    await page.locator('[data-region-dive="1"]').click();
    await expect(page.locator('.ocean-level-grid')).toBeVisible();
  });

  test('贝壳币兑换页可打开，攒够可兑换宝物', async ({ page }) => {
    await seedRecord(page, (record) => {
      record.oceanProgress!.completedLevels = ['o-1'];
      record.oceanProgress!.shellCoins = 100;
    });
    await page.locator('[data-action="ocean"]').click();
    await page.locator('[data-action="shell-exchange"]').click();
    await expect(page.locator('.ocean-exchange')).toBeVisible();
    await page.locator('[data-treasure]').first().click();
    await expect(page.locator('.ocean-reveal-card.is-exchange')).toBeVisible({ timeout: 6000 });
  });

  test('图鉴可打开', async ({ page }) => {
    await seedRecord(page, (record) => {
      record.oceanProgress!.completedLevels = ['o-1'];
    });
    await page.locator('[data-action="ocean"]').click();
    await page.locator('[data-action="collection"]').click();
    await expect(page.locator('.page-ocean-collection')).toBeVisible();
  });

  test('低龄模式默认开启，题面无乘除', async ({ page }) => {
    await seedRecord(page, () => {});
    await page.locator('[data-action="ocean"]').click();
    await expect(page.locator('.ocean-mode-label')).toContainText('已开启');
    await page.locator('[data-region-levels="4"]').click();
    await page.locator('[data-level="35"]').click();
    const total = Number((await page.locator('.progress-text').innerText()).split('/')[1]) || 10;
    for (let index = 0; index < total; index += 1) {
      const expression = await page.locator('.question-expression').innerText();
      expect(expression).not.toMatch(/[×÷]/);
      const answer = evaluateExpression(expression.replace('= ?', '').trim());
      await page.locator(`.answer-btn[data-value="${answer}"]`).first().click();
      if (index < total - 1) await expect(page.locator('.progress-text')).toHaveText(`${index + 1}/${total}`, { timeout: 6000 });
    }
    await expect(page.locator('.page-result')).toBeVisible({ timeout: 10000 });
  });
});
