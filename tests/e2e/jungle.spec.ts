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

test.describe('丛林探险', () => {
  test('主页三个入口，丛林入口可进入', async ({ page }) => {
    await seedRecord(page, () => {});
    await expect(page.locator('[data-action="jungle"]')).toBeVisible();
    await page.locator('[data-action="jungle"]').click();
    await expect(page.locator('.page-jungle-hub')).toBeVisible();
    await expect(page.locator('.jungle-region-card')).toHaveCount(5);
  });

  test('完成一关数学题获得探险机会并可前往探索', async ({ page }) => {
    await seedRecord(page, () => {});
    await page.locator('[data-action="jungle"]').click();
    await expect(page.locator('.page-jungle-hub')).toBeVisible();
    // 点第一个区域的挑战关卡
    await page.locator('[data-region-levels="1"]').click();
    await expect(page.locator('.jungle-level-grid')).toBeVisible();
    await page.locator('[data-level="1"]').click();
    await expect(page.locator('.page-game')).toBeVisible();
    await answerAll(page);
    // 结算页出现「去丛林探险」
    await expect(page.locator('[data-action="beach-dig"]')).toContainText('丛林探险');
    await page.locator('[data-action="beach-dig"]').click();
    await expect(page.locator('.page-jungle-explore')).toBeVisible();
    await expect(page.locator('.jungle-token-chip')).toContainText('1');
  });

  test('选择探索地点必得奖励，机会扣减', async ({ page }) => {
    await seedRecord(page, (record) => {
      record.jungleProgress!.completedLevels = ['j-1'];
      record.jungleProgress!.explorationTokens = 2;
    });
    await page.locator('[data-action="jungle"]').click();
    await page.locator('[data-region-explore="1"]').click();
    await expect(page.locator('.page-jungle-explore')).toBeVisible();
    await expect(page.locator('.jungle-spot')).toHaveCount(5);
    await page.locator('[data-spot="r1s1"]').click();
    await expect(page.locator('.jungle-explore-confirm')).toBeVisible();
    await page.locator('[data-action="confirm"]').click();
    await expect(page.locator('.jungle-reveal-card')).toBeVisible({ timeout: 6000 });
    const text = await page.locator('.jungle-reveal-card').innerText();
    expect(text.length).toBeGreaterThan(0);
    // 关闭弹层，机会应扣到 1
    await page.locator('.jungle-reveal [data-action="continue"]').dispatchEvent('click');
    await expect(page.locator('.jungle-token-chip')).toContainText('1');
  });

  test('探索中断刷新后恢复奖励弹层，不重复抽奖', async ({ page }) => {
    await seedRecord(page, (record) => {
      record.jungleProgress!.completedLevels = ['j-1'];
      record.jungleProgress!.explorationTokens = 1;
      record.jungleProgress!.pendingExploration = {
        explorationId: 'jungle:restore', spotId: 'r1s1', region: 1, rewardType: 'treasure',
        treasureId: 'magicLeaf', rarity: 'common', coins: 4, animalId: null, pity: null,
        createdAt: Date.now(), committed: false,
      };
    });
    await page.locator('[data-action="jungle"]').click();
    await page.locator('[data-region-explore="1"]').click();
    await expect(page.locator('.jungle-reveal-card')).toBeVisible({ timeout: 6000 });
    await expect(page.locator('.jungle-reveal-card')).toContainText('神奇树叶');
  });

  test('没有机会时引导先挑战关卡', async ({ page }) => {
    await seedRecord(page, () => {});
    await page.locator('[data-action="jungle"]').click();
    await page.locator('[data-region-explore="1"]').click();
    await expect(page.locator('.jungle-level-grid')).toBeVisible();
  });

  test('图鉴与探险日记可打开', async ({ page }) => {
    await seedRecord(page, (record) => {
      record.jungleProgress!.completedLevels = ['j-1'];
      record.jungleProgress!.explorationTokens = 1;
    });
    await page.locator('[data-action="jungle"]').click();
    await page.locator('[data-action="collection"]').click();
    await expect(page.locator('.page-jungle-collection')).toBeVisible();
    await page.locator('[data-action="back"]').click();
    await page.locator('[data-action="journal"]').click();
    await expect(page.locator('.page-jungle-journal')).toBeVisible();
    await expect(page.locator('.jungle-journal-ultimate')).toBeVisible();
  });

  test('低龄模式默认开启，题面无乘除', async ({ page }) => {
    await seedRecord(page, () => {});
    await page.locator('[data-action="jungle"]').click();
    await expect(page.locator('.jungle-mode-label')).toContainText('已开启');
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
