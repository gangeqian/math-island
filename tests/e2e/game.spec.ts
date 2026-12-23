import { expect, test, type Page } from '@playwright/test';
import { mkdirSync } from 'node:fs';

const SHOTS = 'docs/screenshots';

function answerFor(text: string): number {
  // 题面形如 "3 + 4 × 5 = ?"，与游戏一致按先乘除后加减计算
  const tokens = text.split('=')[0].match(/\d+|[+\-×÷]/g);
  if (!tokens || tokens.length < 3) throw new Error(`无法解析题目: ${text}`);
  const apply = (a: number, op: string, b: number): number => {
    if (op === '+') return a + b;
    if (op === '-') return a - b;
    if (op === '×') return a * b;
    return a / b;
  };
  const priority = (op: string): number => (op === '×' || op === '÷' ? 2 : 1);
  // 先处理乘除，再处理加减
  const numbers = [Number(tokens[0])];
  const ops: string[] = [];
  for (let i = 1; i < tokens.length; i += 2) {
    ops.push(tokens[i]);
    numbers.push(Number(tokens[i + 1]));
  }
  while (ops.some((op) => priority(op) === 2)) {
    const idx = ops.findIndex((op) => priority(op) === 2);
    numbers[idx] = apply(numbers[idx], ops[idx], numbers[idx + 1]);
    numbers.splice(idx + 1, 1);
    ops.splice(idx, 1);
  }
  let result = numbers[0];
  for (let i = 0; i < ops.length; i += 1) {
    result = apply(result, ops[i], numbers[i + 1]);
  }
  return result;
}

async function waitForFreshAnswers(page: Page): Promise<void> {
  // 等反馈清空且按钮解锁，确保已回到可作答的 QUESTION 态。
  // 不再以倒计时运行作为信号：倒计时默认关闭，此时计时条根本不显示。
  await expect(page.locator('.feedback-line.is-correct')).toHaveCount(0, { timeout: 12_000 });
  await expect(page.locator('.answer-btn:not([disabled])')).toHaveCount(4, { timeout: 12_000 });
  // 若当前关卡开启了倒计时，再额外等计时条重新运行，避开超时反馈窗口内的误点
  if (await page.locator('.question-timer').isVisible()) {
    await expect(page.locator('.question-timer.is-running')).toBeVisible({ timeout: 12_000 });
  }
}

async function clickCorrectAnswer(page: Page): Promise<void> {
  await waitForFreshAnswers(page);
  const expression = await page.locator('.question-expression').innerText();
  const answer = answerFor(expression);
  await page.locator(`.answer-btn[data-value="${answer}"]`).click();
  await expect(page.locator('.feedback-line.is-correct')).toBeVisible();
}

async function clickWrongAnswer(page: Page): Promise<void> {
  await waitForFreshAnswers(page);
  const expression = await page.locator('.question-expression').innerText();
  const answer = answerFor(expression);
  const wrong = page.locator(`.answer-btn:not([data-value="${answer}"])`).first();
  await wrong.click();
  await expect(page.locator('.feedback-line.is-wrong')).toBeVisible();
}

test.beforeAll(() => {
  mkdirSync(SHOTS, { recursive: true });
});

test('主页、答题、提示、结算与存档完整闭环', async ({ page }) => {
  const consoleErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => consoleErrors.push(error.message));

  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('number-adventure-save', JSON.stringify({ version: 6, questionCount: 5 })));
  await page.reload();
  await expect(page.locator('.game-logo')).toHaveText('数字探险岛');
  await expect(page.locator('.menu-actions .btn')).toHaveCount(7);
  await expect(page.locator('#menu-version')).toHaveText('V1.29.0');
  await page.screenshot({ path: `${SHOTS}/01-home.png`, fullPage: true });

  await page.locator('[data-action="start"]').click();
  await expect(page.locator('.difficulty-tabs')).toBeVisible();
  await expect(page.locator('.stage-card')).toHaveCount(10);
  await expect(page.locator('.difficulty-reward')).toHaveCount(20);
  await expect(page.locator('.reward-pill')).toBeVisible();
  await page.screenshot({ path: `${SHOTS}/02-levels.png`, fullPage: true });

  await page.locator('[data-level="4"]').click();
  await page.locator('[data-stage="1"]').click();
  await expect(page.locator('.question-expression')).toBeVisible();
  await expect(page.locator('.answer-btn')).toHaveCount(4);
  await page.screenshot({ path: `${SHOTS}/03-question.png`, fullPage: true });

  // 答对一题后兔子前进一步
  await clickCorrectAnswer(page);
  await expect(page.locator('.progress-text')).toHaveText('1/5', { timeout: 10_000 });
  const rabbitAdvanced = await page.locator('.scene-rabbit').boundingBox();

  // 第一次答错：给教学提示并停留原题，进度保持 1/5，可继续作答
  await clickWrongAnswer(page);
  await expect(page.locator('.hint-card')).toBeVisible({ timeout: 10_000 });
  await page.screenshot({ path: `${SHOTS}/04-hint.png`, fullPage: true });
  await expect(page.locator('.progress-text')).toHaveText('1/5', { timeout: 10_000 });
  await expect(page.locator('.answer-btn:not([disabled])')).toHaveCount(4, { timeout: 10_000 });
  await expect(page.locator('#game-coins [data-coin-count]')).toHaveText('3');

  // 答错期间兔子停留原地：位置与答对第 1 题后保持一致，不再跳回起点
  const rabbitWhileWrong = await page.locator('.scene-rabbit').boundingBox();
  if (rabbitAdvanced && rabbitWhileWrong) {
    expect(Math.abs(rabbitWhileWrong.x - rabbitAdvanced.x)).toBeLessThan(20);
  }

  // 改正答对后兔子从原地前进一格，题目进度继续前进到 2/5
  await clickCorrectAnswer(page);
  await expect(page.locator('.progress-text')).toHaveText('2/5', { timeout: 10_000 });
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${SHOTS}/29-wrong-fix-rabbit-stay.png`, fullPage: true });
  const rabbitAfterFix = await page.locator('.scene-rabbit').boundingBox();
  if (rabbitAdvanced && rabbitAfterFix) {
    expect(rabbitAfterFix.x).toBeGreaterThan(rabbitAdvanced.x + 20);
  }

  // 全部答对通关（前面已完成 2 题）
  for (let index = 0; index < 3; index += 1) {
    await clickCorrectAnswer(page);
  }

  await expect(page.locator('.page-result')).toBeVisible({ timeout: 15_000 });
  await expect(page.locator('.result-stars .is-earned')).toHaveCount(3);
  await expect(page.locator('.result-stars .result-star')).toHaveCount(4);
  await expect(page.locator('.reward-coins strong')).toHaveText('+18');
  await expect(page.locator('.carrot-reward')).toBeVisible();
  const carrotCount = await page.locator('.reward-carrot').count();
  expect(carrotCount).toBeGreaterThanOrEqual(1);
  expect(carrotCount).toBeLessThanOrEqual(10);
  await page.screenshot({ path: `${SHOTS}/05-result.png`, fullPage: true });

  await page.locator('[data-action="home"]').click();
  await expect(page.locator('#menu-coins')).toHaveText('18');
  await expect(page.locator('#menu-carrots')).toHaveText(String(carrotCount));
  await page.reload();
  await expect(page.locator('#menu-coins')).toHaveText('18');
  await expect(page.locator('#menu-carrots')).toHaveText(String(carrotCount));

  await page.locator('[data-action="report"]').click();
  await expect(page.locator('.report-summary')).toBeVisible();
  await expect(page.locator('.knowledge-row')).toHaveCount(43);
  // 错题本排在知识点掌握之前
  await expect(page.locator('.report-section h3').first()).toContainText('错题本');
  await page.screenshot({ path: `${SHOTS}/06-report.png`, fullPage: true });

  expect(consoleErrors).toEqual([]);
});

test('平板横屏与手机竖屏布局无横向滚动', async ({ page }) => {
  for (const viewport of [
    { width: 1280, height: 800, name: '1280x800' },
    { width: 1920, height: 1200, name: '1920x1200' },
    { width: 1920, height: 1080, name: '1920x1080' },
    { width: 2560, height: 1600, name: '2560x1600' },
    { width: 1024, height: 768, name: '1024x768' },
    { width: 412, height: 915, name: '412x915' },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto('/');
    const width = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(width, `${viewport.name} 出现横向滚动`).toBeLessThanOrEqual(viewport.width + 1);
  }

  await page.setViewportSize({ width: 1024, height: 768 });
  await page.goto('/');
  await page.locator('[data-action="start"]').click();
  await page.locator('[data-stage="1"]').click();
  await page.screenshot({ path: `${SHOTS}/07-tablet-game.png`, fullPage: true });

  await page.setViewportSize({ width: 412, height: 915 });
  await page.goto('/');
  await page.locator('[data-action="start"]').click();
  await page.locator('[data-stage="1"]').click();
  await page.screenshot({ path: `${SHOTS}/08-portrait-game.png`, fullPage: true });
});

test('选关页切换难度/题量不跳顶，进入关卡仍回顶部', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('number-adventure-save', JSON.stringify({ version: 12, questionCount: 5 })));
  await page.reload();
  await page.locator('[data-action="start"]').click();
  await expect(page.locator('.difficulty-tab')).toHaveCount(20);

  // 滚到页面底部，切换题量后滚动位置应保留，不回到顶部
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  const before = await page.evaluate(() => window.scrollY);
  expect(before).toBeGreaterThan(0);
  await page.locator('.count-option[data-count="10"]').click();
  const afterCount = await page.evaluate(() => window.scrollY);
  expect(afterCount).toBeGreaterThan(0);
  expect(Math.abs(afterCount - before)).toBeLessThan(80);

  // 切换难度同样保留滚动位置
  await page.locator('.difficulty-tab[data-level="20"]').click();
  const afterLevel = await page.evaluate(() => window.scrollY);
  expect(afterLevel).toBeGreaterThan(0);

  // 真正进入某关属于新场景，应回到顶部
  await page.locator('[data-stage="1"]').click();
  await expect(page.locator('.question-expression')).toBeVisible();
  const inGame = await page.evaluate(() => window.scrollY);
  expect(inGame).toBeLessThan(40);
});

test('三数连加减关卡的题面与分步提示正常', async ({ page }) => {
  const consoleErrors: string[] = [];
  page.on('pageerror', (error) => consoleErrors.push(error.message));

  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('number-adventure-save', JSON.stringify({ version: 6, questionCount: 5 })));
  await page.reload();
  await page.locator('[data-action="start"]').click();
  await expect(page.locator('.difficulty-tab')).toHaveCount(20);
  await page.screenshot({ path: `${SHOTS}/02-levels.png`, fullPage: true });

  await page.locator('[data-level="8"]').click();
  await page.locator('[data-stage="1"]').click();
  const expression = await page.locator('.question-expression').innerText();
  expect(expression.match(/\d+/g)?.length).toBeGreaterThanOrEqual(3);
  expect(expression).not.toMatch(/(^|[^\d])0([^\d]|$)/);
  await page.screenshot({ path: `${SHOTS}/09-chain-question.png`, fullPage: true });

  await clickWrongAnswer(page);
  await clickWrongAnswer(page);
  await expect(page.locator('.hint-chain-step')).toHaveCount(2);
  await page.screenshot({ path: `${SHOTS}/10-chain-hint.png`, fullPage: true });

  await clickCorrectAnswer(page);
  await expect(page.locator('.progress-text')).toHaveText('1/5', { timeout: 10_000 });
  expect(consoleErrors).toEqual([]);
});

test('皮肤宝箱六选一穿戴到兔子对应部位，替换与存档都正常', async ({ page }) => {
  const consoleErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => consoleErrors.push(error.message));

  await page.goto('/');
  // 预置 299 根胡萝卜：余额兑换制下主页可开 2 个宝箱
  await page.evaluate(() => {
    localStorage.setItem('number-adventure-save', JSON.stringify({
      version: 3, questionCount: 5, totalCarrots: 299, openedChests: 0, outfit: {}, ownedAccessories: [], rewardSnapshots: [],
    }));
  });
  await page.reload();

  await expect(page.locator('#menu-carrots')).toHaveText('299');
  await expect(page.locator('#menu-chest-count')).toHaveText('2');
  await expect(page.locator('#menu-chest.is-ready')).toBeVisible();
  await page.screenshot({ path: `${SHOTS}/11-chest-home.png`, fullPage: true });

  // 主页直接开宝箱，先选一顶帽子
  await page.locator('#menu-chest').click();
  await expect(page.locator('.page-chest')).toBeVisible();
  await expect(page.locator('.chest-option')).toHaveCount(6);
  const hatCard = page.locator('.chest-option[data-slot="hat"]').first();
  await expect(hatCard).toHaveCount(1);
  await page.screenshot({ path: `${SHOTS}/12-chest-options.png`, fullPage: true });
  await hatCard.click();

  // 连续兑换 2 个宝箱，每次扣 100 根余额，穿上一件衣服后回到主页
  await expect(page.locator('.chest-option')).toHaveCount(6);
  await page.locator('.chest-option[data-slot="clothes"]').first().click();
  await expect(page.locator('.menu-mascot')).toBeVisible();
  await expect(page.locator('.menu-mascot .acc-hat')).toHaveCount(1);
  await expect(page.locator('.menu-mascot .acc-clothes')).toHaveCount(1);
  // 299 根兑换 2 个宝箱后余额剩 99，可开数归零
  await expect(page.locator('#menu-carrots')).toHaveText('99');
  await expect(page.locator('#menu-chest-count')).toHaveText('0');
  await expect(page.locator('#menu-chest')).toBeDisabled();
  await page.screenshot({ path: `${SHOTS}/13-outfit-home.png`, fullPage: true });

  // 已穿戴饰品随存档保存
  await page.reload();
  await expect(page.locator('.menu-mascot .acc-hat')).toHaveCount(1);
  await expect(page.locator('.menu-mascot .acc-clothes')).toHaveCount(1);

  // 进入关卡，饰品跟随兔子；答错不回退题目，饰品始终保留
  await page.locator('[data-action="start"]').click();
  await page.locator('[data-stage="1"]').click();
  await expect(page.locator('.scene-rabbit .acc-clothes')).toHaveCount(1);
  await clickCorrectAnswer(page);
  await expect(page.locator('.progress-text')).toHaveText('1/5', { timeout: 10_000 });
  await clickWrongAnswer(page);
  await expect(page.locator('.progress-text')).toHaveText('1/5', { timeout: 10_000 });
  await expect(page.locator('.scene-rabbit .acc-clothes')).toHaveCount(1);
  // 改正答对兔子停留原地后正常前进，饰品仍跟随
  await clickCorrectAnswer(page);
  await expect(page.locator('.progress-text')).toHaveText('2/5', { timeout: 10_000 });
  await expect(page.locator('.scene-rabbit .acc-clothes')).toHaveCount(1);

  // 通关后新宝箱来自结算页入口，结算页出现待开启提醒（前面已完成 2 题）
  for (let index = 0; index < 3; index += 1) {
    await clickCorrectAnswer(page);
  }
  await expect(page.locator('.page-result')).toBeVisible({ timeout: 15_000 });
  await expect(page.locator('.chest-reward.is-ready')).toBeVisible();
  await expect(page.locator('.chest-reward strong')).toBeVisible();
  await page.screenshot({ path: `${SHOTS}/14-chest-result.png`, fullPage: true });

  await page.locator('[data-action="open-chest"]').click();
  await expect(page.locator('.chest-option')).toHaveCount(6);
  await page.locator('.chest-option[data-slot="shoes"]').first().click();
  await expect(page.locator('.page-result')).toBeVisible();

  expect(consoleErrors).toEqual([]);
});

test('衣橱展示已拥有饰品并可换装', async ({ page }) => {
  const consoleErrors: string[] = [];
  page.on('pageerror', (error) => consoleErrors.push(error.message));

  await page.goto('/');
  await page.evaluate(() => {
    localStorage.setItem('number-adventure-save', JSON.stringify({
      version: 3,
      questionCount: 5,
      totalCarrots: 100,
      openedChests: 1,
      outfit: { hat: { slot: 'hat', colorName: '蜜桃粉', label: '蜜桃粉帽子' } },
      ownedAccessories: [
        { slot: 'hat', colorName: '蜜桃粉', label: '蜜桃粉帽子' },
        { slot: 'hat', colorName: '晴空蓝', label: '晴空蓝帽子' },
        { slot: 'shoes', colorName: '薄荷绿', label: '薄荷绿鞋子' },
      ],
      rewardSnapshots: [],
    }));
  });
  await page.reload();

  await page.locator('[data-action="wardrobe"]').click();
  await expect(page.locator('.page-wardrobe')).toBeVisible();
  await expect(page.locator('.wardrobe-item')).toHaveCount(3);
  await expect(page.locator('.wardrobe-item.is-wearing')).toHaveCount(1);
  await expect(page.locator('.wardrobe-rabbit .acc-hat')).toHaveCount(1);
  await page.screenshot({ path: `${SHOTS}/15-wardrobe.png`, fullPage: true });

  // 点击另一顶帽子，同部位替换，穿着标记更新
  await page.locator('.wardrobe-item[data-key="hat:晴空蓝"]').click();
  await expect(page.locator('.wardrobe-item.is-wearing')).toHaveCount(1);
  await expect(page.locator('.wardrobe-item[data-key="hat:晴空蓝"].is-wearing')).toHaveCount(1);
  await expect(page.locator('.wardrobe-rabbit .acc-hat')).toHaveCount(1);

  expect(consoleErrors).toEqual([]);
});

test('触屏点击可以完成答题', async ({ browser }) => {
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    hasTouch: true,
    isMobile: false,
  });
  const touchPage = await context.newPage();
  await touchPage.goto('/');
  await touchPage.locator('[data-action="start"]').tap();
  await touchPage.locator('[data-stage="1"]').tap();
  await expect(touchPage.locator('.answer-btn')).toHaveCount(4);
  const expression = await touchPage.locator('.question-expression').innerText();
  const answer = answerFor(expression);
  await touchPage.locator(`.answer-btn[data-value="${answer}"]`).tap();
  await expect(touchPage.locator('.feedback-line.is-correct')).toBeVisible();
  await context.close();
});

test('Service Worker 使用版本化缓存，页面导航不被旧缓存拦截', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await page.waitForTimeout(800);
  const keys = await page.evaluate(() => caches.keys());
  expect(keys.some((key) => key.startsWith('number-adventure-') && key !== 'number-adventure-v2')).toBe(true);

  // 即使缓存被旧 HTML 污染，导航也必须从网络取回真实页面
  await page.evaluate(async () => {
    const key = (await caches.keys()).find((item) => item.startsWith('number-adventure-'));
    if (!key) return;
    const cache = await caches.open(key);
    await cache.put('./index.html', new Response('<html><body>STALE-MARKER</body></html>', {
      headers: { 'Content-Type': 'text/html' },
    }));
  });
  await page.goto('/');
  await expect(page.locator('.game-logo')).toHaveText('数字探险岛');
  expect(await page.locator('body').innerText()).not.toContain('STALE-MARKER');
});

test('Service Worker 缓存后离线仍可打开主页', async ({ browser }) => {
  const context = await browser.newContext();
  const offlinePage = await context.newPage();
  await offlinePage.goto('/');
  await expect(offlinePage.locator('.game-logo')).toHaveText('数字探险岛');
  // 等待 Service Worker 安装并激活，预缓存包含带哈希的 JS/CSS
  await offlinePage.evaluate(async () => {
    if ('serviceWorker' in navigator) {
      const registration = await navigator.serviceWorker.ready;
      if (!registration.active) {
        await new Promise<void>((resolve) => {
          registration.addEventListener('updatefound', () => resolve());
        });
      }
    }
  });
  await offlinePage.waitForTimeout(1000);
  // 再在线加载一次，让 SW 完全接管页面资源
  await offlinePage.reload();
  await expect(offlinePage.locator('.game-logo')).toHaveText('数字探险岛');
  await context.setOffline(true);
  await offlinePage.reload();
  await expect(offlinePage.locator('.game-logo')).toHaveText('数字探险岛');
  await context.close();
});

test('换造型：五款基本款开局全解锁，选中即换并存档', async ({ page }) => {
  const consoleErrors: string[] = [];
  page.on('pageerror', (error) => consoleErrors.push(error.message));
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('number-adventure-save', JSON.stringify({ version: 6, questionCount: 5 })));
  await page.reload();

  await page.locator('[data-action="style"]').click();
  await expect(page.locator('.page-style')).toBeVisible();
  await expect(page.locator('.style-card')).toHaveCount(15);
  await expect(page.locator('.style-card.is-active')).toHaveCount(1);
  await expect(page.locator('.style-card.is-locked')).toHaveCount(9);
  await expect(page.locator('.style-card[data-style="milk"]')).toContainText('奶茶斑点');
  await page.screenshot({ path: `${SHOTS}/17-style-panel.png`, fullPage: true });

  // 换成奶茶斑点，斑点层出现，预览跟随
  await page.locator('.style-card[data-style="milk"]').click();
  await expect(page.locator('.style-card[data-style="milk"].is-active')).toHaveCount(1);
  await expect(page.locator('.style-preview-rabbit .acc-spots')).toHaveCount(1);

  await page.locator('[data-action="back"]').click();
  await expect(page.locator('.menu-mascot .acc-spots')).toHaveCount(1);
  await page.screenshot({ path: `${SHOTS}/18-style-home.png`, fullPage: true });

  // 刷新后造型保留
  await page.reload();
  await expect(page.locator('.menu-mascot .acc-spots')).toHaveCount(1);

  // 进入关卡兔子仍是该造型
  await page.locator('[data-action="start"]').click();
  await page.locator('[data-stage="1"]').click();
  await expect(page.locator('.scene-rabbit .acc-spots')).toHaveCount(1);

  expect(consoleErrors).toEqual([]);
});

test('水果铺：花金币买水果吃动图，涨聪明值并联动解锁动物', async ({ page }) => {
  const consoleErrors: string[] = [];
  page.on('pageerror', (error) => consoleErrors.push(error.message));
  await page.goto('/');
  // 预置 550 金币，苹果 250 加香蕉 300 刚好买两次
  await page.evaluate(() => {
    localStorage.setItem('number-adventure-save', JSON.stringify({
      version: 6, questionCount: 5, totalCoins: 550, rabbitStyle: 'snow', unlockedAnimals: [], cheeringAnimals: [], fruitCollection: {}, eatenFruitCount: 0,
    }));
  });
  await page.reload();

  await page.locator('[data-action="fruit-shop"]').click();
  await expect(page.locator('.page-fruit-shop')).toBeVisible();
  await expect(page.locator('.fruit-card')).toHaveCount(6);
  await expect(page.locator('#shop-coins')).toHaveText('550');
  await expect(page.locator('.smart-title')).toContainText('聪明值 0');
  await expect(page.locator('.fruit-card[data-fruit="apple"] .fruit-card-price')).toContainText('250');
  await expect(page.locator('.fruit-card[data-fruit="watermelon"] .fruit-card-price')).toContainText('500');
  await page.screenshot({ path: `${SHOTS}/19-fruit-shop.png`, fullPage: true });

  // 买红苹果：扣 250，聪明值 +1，兔子染成红色，还没解锁动物
  await page.locator('.fruit-card[data-fruit="apple"]').click();
  await expect(page.locator('.page-fruit-eating')).toBeVisible();
  await expect(page.locator('.rabbit-eating-svg')).toHaveCount(1);
  await expect(page.locator('.eat-smart')).toContainText('聪明值 1');
  await expect(page.locator('.eat-subtitle')).toContainText('变成红苹果的颜色');
  await expect(page.locator('.eat-unlock')).toHaveCount(0);
  await page.waitForTimeout(1300);
  await page.screenshot({ path: `${SHOTS}/20-fruit-eating.png`, fullPage: true });

  await page.locator('[data-action="done"]').click();
  await expect(page.locator('.page-fruit-shop')).toBeVisible();
  await expect(page.locator('#shop-coins')).toHaveText('300');
  await expect(page.locator('.smart-title')).toContainText('聪明值 1');

  // 买香蕉：扣到 0，聪明值 +2，解锁 1 只动物
  await page.locator('.fruit-card[data-fruit="banana"]').click();
  await expect(page.locator('.eat-unlock')).toBeVisible();
  await expect(page.locator('.eat-smart')).toContainText('聪明值 2');
  await page.waitForTimeout(1300);
  await page.screenshot({ path: `${SHOTS}/21-fruit-unlock-animal.png`, fullPage: true });
  await page.locator('[data-action="done"]').click();

  // 金币花光后所有卡片禁用
  await expect(page.locator('#shop-coins')).toHaveText('0');
  await expect(page.locator('.fruit-card[data-fruit="apple"]')).toBeDisabled();

  await page.locator('[data-action="back"]').click();
  await expect(page.locator('.menu-smart-chip')).toContainText('聪明值 2');
  await expect(page.locator('.menu-smart-chip')).toContainText('动物朋友 1/8');
  // 最后吃的香蕉把兔子染成黄色，毛色随存档持续显示
  expect(await page.locator('.menu-mascot').innerHTML()).toContain('#FFD447');

  // 进入关卡，登场的动物站在河边，手里带礼物
  await page.locator('[data-action="start"]').click();
  await page.locator('[data-stage="1"]').click();
  await expect(page.locator('.scene-animal')).toHaveCount(1);
  await expect(page.locator('.scene-animal .animal-svg')).toHaveCount(1);
  await page.screenshot({ path: `${SHOTS}/22-river-animal.png`, fullPage: true });

  expect(consoleErrors).toEqual([]);
});

test('连对达到难度门槛认识新朋友，答错清零连对进度', async ({ page }) => {
  const consoleErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => consoleErrors.push(error.message));

  await page.goto('/');
  await page.evaluate(() => {
    localStorage.setItem('number-adventure-save', JSON.stringify({
      version: 6, questionCount: 5, currentDifficulty: 1, correctStreak: 14,
      unlockedAnimals: [], cheeringAnimals: [],
      totalCoins: 0, fruitCollection: {}, eatenFruitCount: 0,
    }));
  });
  await page.reload();
  await expect(page.locator('#menu-version')).toHaveText('V1.29.0');
  await expect(page.locator('.streak-chip')).toContainText('连对 14/15');

  // 各难度的连对门槛按认知档位标定：第 1 级 15 题、第 8 级 10 题
  await page.locator('[data-action="level"]').click();
  await expect(page.locator('.difficulty-tab[data-level="1"] .difficulty-streak')).toContainText('连对 15 题');
  await page.locator('[data-level="8"]').click();
  await expect(page.locator('.difficulty-tab[data-level="8"] .difficulty-streak')).toContainText('连对 10 题');
  await page.locator('[data-action="back"]').click();

  // 再答对一题凑满 15 连对，认识第一只新动物并把连对清零
  await page.locator('[data-action="start"]').click();
  await page.locator('[data-level="1"]').click();
  await page.locator('[data-stage="1"]').click();
  await clickCorrectAnswer(page);
  await expect(page.locator('#game-streak [data-streak-count]')).toHaveText('0');
  for (let index = 0; index < 4; index += 1) await clickCorrectAnswer(page);
  await expect(page.locator('.page-result')).toBeVisible({ timeout: 15_000 });
  await expect(page.locator('.new-friend-banner')).toBeVisible();
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${SHOTS}/24-fast-new-animal.png`, fullPage: true });

  await page.locator('[data-action="home"]').click();
  await expect(page.locator('.menu-smart-chip')).toContainText('动物朋友 1/8');
  await expect(page.locator('.streak-chip')).toContainText('连对 4/15');

  // 答错一题连对清零，但不回退题目；改正答对也不算连对，未达门槛只给鼓励提示
  await page.locator('[data-action="start"]').click();
  await page.locator('[data-level="1"]').click();
  await page.locator('[data-stage="2"]').click();
  await clickCorrectAnswer(page);
  await expect(page.locator('#game-streak [data-streak-count]')).toHaveText('5');
  await clickWrongAnswer(page);
  await expect(page.locator('#game-streak [data-streak-count]')).toHaveText('0');
  await expect(page.locator('.progress-text')).toHaveText('1/5', { timeout: 10_000 });
  // 改正本题 + 后续 3 题共 4 次答对，改正那题不计连对，最终连对 3
  for (let index = 0; index < 4; index += 1) await clickCorrectAnswer(page);
  await expect(page.locator('.page-result')).toBeVisible({ timeout: 15_000 });
  await expect(page.locator('.new-friend-banner')).toHaveCount(0);
  await expect(page.locator('.friend-hint')).toBeVisible();
  await expect(page.locator('.friend-hint')).toContainText('连对 3/15');
  await page.screenshot({ path: `${SHOTS}/23-slow-no-animal.png`, fullPage: true });

  expect(consoleErrors).toEqual([]);
});

test('每关题量默认 10 题，可切换为 5 题', async ({ page }) => {
  const consoleErrors: string[] = [];
  page.on('pageerror', (error) => consoleErrors.push(error.message));
  await page.goto('/');
  await page.evaluate(() => localStorage.clear());
  await page.reload();

  await page.locator('[data-action="level"]').click();
  await expect(page.locator('.count-option[data-count="10"]')).toHaveClass(/is-active/);
  await page.locator('[data-stage="1"]').click();
  await expect(page.locator('.progress-text')).toHaveText('0/10');
  await page.screenshot({ path: `${SHOTS}/27-question-count-10.png`, fullPage: true });

  await page.locator('[data-action="home"]').click();
  await page.locator('[data-action="level"]').click();
  await page.locator('.count-option[data-count="5"]').click();
  await expect(page.locator('.count-option[data-count="5"]')).toHaveClass(/is-active/);
  await page.locator('[data-stage="1"]').click();
  await expect(page.locator('.progress-text')).toHaveText('0/5');

  expect(consoleErrors).toEqual([]);
});

test('连对达标当场弹恭喜提醒，动物立刻站到河边', async ({ page }) => {
  const consoleErrors: string[] = [];
  page.on('pageerror', (error) => consoleErrors.push(error.message));
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('number-adventure-save', JSON.stringify({
    version: 6, questionCount: 5, correctStreak: 14, unlockedAnimals: [], cheeringAnimals: [],
  })));
  await page.reload();

  await page.locator('[data-action="start"]').click();
  await page.locator('[data-level="1"]').click();
  await page.locator('[data-stage="1"]').click();
  await expect(page.locator('.scene-animal')).toHaveCount(0);
  await clickCorrectAnswer(page);

  await expect(page.locator('.animal-toast')).toBeVisible();
  await expect(page.locator('.animal-toast')).toContainText('认识新朋友');
  await expect(page.locator('.scene-animal')).toHaveCount(1);
  await expect(page.locator('#game-streak [data-streak-count]')).toHaveText('0');
  await page.screenshot({ path: `${SHOTS}/25-animal-toast.png`, fullPage: true });

  // 恭喜动画结束自动消失，不留残留节点
  await expect(page.locator('.animal-toast')).toHaveCount(0, { timeout: 6000 });
  expect(consoleErrors).toEqual([]);
});

test('河边最多站 20 只动物，超出淘汰最早的一只', async ({ page }) => {
  const consoleErrors: string[] = [];
  page.on('pageerror', (error) => consoleErrors.push(error.message));
  const ids = ['bear', 'fox', 'deer', 'squirrel', 'rabbit', 'frog', 'duck', 'owl'];
  const cheering = Array.from({ length: 20 }, (_, index) => ids[index % ids.length]);
  await page.goto('/');
  await page.evaluate(({ animals, known }) => localStorage.setItem('number-adventure-save', JSON.stringify({
    version: 6, questionCount: 5, correctStreak: 14, unlockedAnimals: known, cheeringAnimals: animals,
  })), { animals: cheering, known: ids });
  await page.reload();

  await page.locator('[data-action="start"]').click();
  await page.locator('[data-level="1"]').click();
  await page.locator('[data-stage="1"]').click();
  await expect(page.locator('.scene-animal')).toHaveCount(20);
  await page.screenshot({ path: `${SHOTS}/28-twenty-animals.png`, fullPage: true });

  await clickCorrectAnswer(page);
  await expect(page.locator('.scene-animal')).toHaveCount(20);
  expect(consoleErrors).toEqual([]);
});

test('每题倒计时翻倍，超时后可继续作答但该题无金币', async ({ page }) => {
  const consoleErrors: string[] = [];
  page.on('pageerror', (error) => consoleErrors.push(error.message));
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('number-adventure-save', JSON.stringify({
    version: 6, questionCount: 5, totalCoins: 0, timerEnabled: true,
  })));
  await page.reload();

  await page.locator('[data-action="start"]').click();
  await page.locator('[data-level="1"]').click();
  // 确认开关显示为开启态
  await expect(page.locator('.timer-picker .count-option[data-timer="on"]')).toHaveClass(/is-active/);
  await page.locator('[data-stage="1"]').click();
  await expect(page.locator('.question-timer.is-running')).toBeVisible();
  await expect(page.locator('.timer-text')).toHaveText('6s');
  await expect(page.locator('.feedback-line.is-timeout')).toBeVisible({ timeout: 10_000 });
  await expect(page.locator('#game-coins [data-coin-count]')).toHaveText('0');
  // 超时不跳题：进度仍在 0/5，且按钮恢复可点，可以继续作答
  await expect(page.locator('.progress-text')).toHaveText('0/5', { timeout: 10_000 });
  await expect(page.locator('.answer-btn:not([disabled])')).toHaveCount(4, { timeout: 10_000 });
  await page.screenshot({ path: `${SHOTS}/26-timeout.png`, fullPage: true });

  // 超时后答对本题：进度到 1/5，但这题没有金币
  await clickCorrectAnswer(page);
  await expect(page.locator('.progress-text')).toHaveText('1/5', { timeout: 10_000 });
  await expect(page.locator('#game-coins [data-coin-count]')).toHaveText('0');

  for (let index = 0; index < 4; index += 1) await clickCorrectAnswer(page);
  await expect(page.locator('.page-result')).toBeVisible({ timeout: 15_000 });
  await expect(page.locator('.timeout-note')).toContainText('少拿了 3 枚金币');
  await expect(page.locator('.stat-item').filter({ hasText: '超时题数' })).toContainText('1');

  expect(consoleErrors).toEqual([]);
});

test('每题答错两次直接跳过，兔子停留原地并扣金币与胡萝卜', async ({ page }) => {
  const consoleErrors: string[] = [];
  page.on('pageerror', (error) => consoleErrors.push(error.message));
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('number-adventure-save', JSON.stringify({ version: 7, questionCount: 5 })));
  await page.reload();

  await page.locator('[data-action="start"]').click();
  await page.locator('[data-stage="1"]').click();
  await expect(page.locator('.progress-text')).toHaveText('0/5');

  const rabbitBefore = await page.locator('.scene-rabbit').boundingBox();
  // 第一题第一次错：出提示，停留 0/5
  await clickWrongAnswer(page);
  await expect(page.locator('.hint-card')).toBeVisible({ timeout: 10_000 });
  await expect(page.locator('.progress-text')).toHaveText('0/5', { timeout: 10_000 });
  // 第二次错：直接跳到第二题，进度 1/5
  await clickWrongAnswer(page);
  await expect(page.locator('.progress-text')).toHaveText('1/5', { timeout: 10_000 });
  // 兔子停留原地，没有前进
  await page.waitForTimeout(600);
  const rabbitAfterSkip = await page.locator('.scene-rabbit').boundingBox();
  if (rabbitBefore && rabbitAfterSkip) {
    expect(Math.abs(rabbitAfterSkip.x - rabbitBefore.x)).toBeLessThan(20);
  }
  await page.screenshot({ path: `${SHOTS}/30-second-wrong-skip.png`, fullPage: true });

  // 剩下 4 题全答对通关，结算页给出答错惩罚说明
  for (let index = 0; index < 4; index += 1) await clickCorrectAnswer(page);
  await expect(page.locator('.page-result')).toBeVisible({ timeout: 15_000 });
  await expect(page.locator('.wrong-penalty-note')).toContainText('1 题答错了');
  await expect(page.locator('.wrong-penalty-note')).toContainText('2 枚金币');
  await expect(page.locator('.stat-item').filter({ hasText: '答错次数' })).toContainText('2');

  expect(consoleErrors).toEqual([]);
});

test('我的装扮里每件饰品可穿可脱', async ({ page }) => {
  const consoleErrors: string[] = [];
  page.on('pageerror', (error) => consoleErrors.push(error.message));
  await page.goto('/');
  await page.evaluate(() => {
    const outfit = {
      hat: { slot: 'hat', colorName: '蜜桃粉', label: '蜜桃粉帽子' },
      clothes: { slot: 'clothes', colorName: '晴空蓝', label: '晴空蓝上衣' },
    };
    localStorage.setItem('number-adventure-save', JSON.stringify({
      version: 7,
      openedChests: 1,
      totalCarrots: 100,
      outfit,
      ownedAccessories: [outfit.hat, outfit.clothes],
    }));
  });
  await page.reload();

  await page.locator('[data-action="wardrobe"]').click();
  await expect(page.locator('.page-wardrobe')).toBeVisible();
  await expect(page.locator('.wardrobe-item')).toHaveCount(2);
  await expect(page.locator('.wardrobe-item.is-wearing')).toHaveCount(2);

  // 点击穿着中的帽子脱下：穿着数变 1，兔子身上不再有帽子
  await page.locator('.wardrobe-item.is-wearing').first().click();
  await expect(page.locator('.wardrobe-item.is-wearing')).toHaveCount(1);
  await expect(page.locator('.wardrobe-rabbit .acc-hat')).toHaveCount(0);
  // 再点击脱下的那件穿上：恢复 2 件
  await page.locator('.wardrobe-item:not(.is-wearing)').first().click();
  await expect(page.locator('.wardrobe-item.is-wearing')).toHaveCount(2);
  await expect(page.locator('.wardrobe-rabbit .acc-hat')).toHaveCount(1);
  await page.screenshot({ path: `${SHOTS}/31-wardrobe-toggle.png`, fullPage: true });

  expect(consoleErrors).toEqual([]);
});

test('换造型：五款基本款免费，小动物造型用金币或胡萝卜购买解锁', async ({ page }) => {
  const consoleErrors: string[] = [];
  page.on('pageerror', (error) => consoleErrors.push(error.message));
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('number-adventure-save', JSON.stringify({
    version: 7, totalCoins: 900, totalCarrots: 70,
  })));
  await page.reload();

  await page.locator('[data-action="style"]').click();
  await expect(page.locator('.page-style')).toBeVisible();
  // 14 款造型：5 基本 + 9 购买款
  await expect(page.locator('.style-card')).toHaveCount(15);
  await expect(page.locator('.style-card.is-locked')).toHaveCount(9);
  // 基本款可直接换
  await page.locator('.style-card[data-style="tea"]').click();
  await expect(page.locator('.style-card[data-style="tea"]')).toHaveClass(/is-active/);

  // 用 400 金币买小熊：扣款后解锁并自动穿上
  const bear = page.locator('.style-card[data-style="bear"]');
  await expect(bear).toContainText('400');
  await bear.locator('[data-buy="coins"]').click();
  await expect(bear).toHaveClass(/is-active/);
  await expect(bear).not.toHaveClass(/is-locked/);
  await expect(page.locator('.style-card.is-locked')).toHaveCount(8);
  await page.screenshot({ path: `${SHOTS}/32-style-unlock.png`, fullPage: true });

  // 返回主页看金币被扣：900 - 400 = 500
  await page.locator('.page-style [data-action="back"]').click();
  await expect(page.locator('#menu-coins')).toHaveText('500');
  // 再次进入，小熊仍是解锁可选
  await page.locator('[data-action="style"]').click();
  await expect(page.locator('.style-card[data-style="bear"]')).not.toHaveClass(/is-locked/);

  expect(consoleErrors).toEqual([]);
});

test('新增的王冠、长项链、发卡、手提包、长辫可穿戴并正确渲染', async ({ page }) => {
  const consoleErrors: string[] = [];
  page.on('pageerror', (error) => consoleErrors.push(error.message));
  await page.goto('/');
  const newItems = [
    { slot: 'crown', colorName: '阳光金', label: '阳光金王冠' },
    { slot: 'necklace', colorName: '蜜桃粉', label: '蜜桃粉长项链' },
    { slot: 'hairpin', colorName: '葡萄紫', label: '葡萄紫发卡' },
    { slot: 'handbag', colorName: '珊瑚橙', label: '珊瑚橙手提包' },
    { slot: 'braid', colorName: '晴空蓝', label: '晴空蓝长辫' },
  ];
  await page.evaluate((items) => {
    const outfit: Record<string, unknown> = {};
    for (const item of items) outfit[item.slot] = item;
    localStorage.setItem('number-adventure-save', JSON.stringify({
      version: 7, openedChests: 1, totalCarrots: 100, outfit, ownedAccessories: items,
    }));
  }, newItems);
  await page.reload();

  await page.locator('[data-action="wardrobe"]').click();
  await expect(page.locator('.page-wardrobe')).toBeVisible();
  await expect(page.locator('.wardrobe-item')).toHaveCount(5);
  await expect(page.locator('.wardrobe-item.is-wearing')).toHaveCount(5);
  // 兔子上五层新饰品全部渲染
  for (const slot of ['crown', 'necklace', 'hairpin', 'handbag', 'braid']) {
    await expect(page.locator(`.wardrobe-rabbit .acc-${slot}`)).toHaveCount(1);
  }
  await page.screenshot({ path: `${SHOTS}/33-new-accessories.png`, fullPage: true });

  // 新饰品同样可脱下再穿上
  await page.locator('.wardrobe-item.is-wearing').first().click();
  await expect(page.locator('.wardrobe-item.is-wearing')).toHaveCount(4);
  await page.locator('.wardrobe-item:not(.is-wearing)').first().click();
  await expect(page.locator('.wardrobe-item.is-wearing')).toHaveCount(5);

  expect(consoleErrors).toEqual([]);
});

test('答题倒计时默认关闭，可在选关页开启并持久化', async ({ page }) => {
  const consoleErrors: string[] = [];
  page.on('pageerror', (error) => consoleErrors.push(error.message));
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('number-adventure-save', JSON.stringify({ version: 7, questionCount: 5 })));
  await page.reload();

  await page.locator('[data-action="start"]').click();
  await page.locator('[data-level="1"]').click();
  // 默认关闭：不限时按钮高亮，计时条选项存在
  await expect(page.locator('.timer-picker .count-option[data-timer="off"]')).toHaveClass(/is-active/);
  await expect(page.locator('.timer-picker .count-option[data-timer="on"]')).not.toHaveClass(/is-active/);
  await page.screenshot({ path: `${SHOTS}/34-timer-off.png`, fullPage: true });

  // 关闭状态下进入答题：计时条不显示，可正常作答
  await page.locator('[data-stage="1"]').click();
  await expect(page.locator('.question-timer')).toBeHidden();
  await clickCorrectAnswer(page);
  await expect(page.locator('.progress-text')).toHaveText('1/5', { timeout: 10_000 });

  // 回主页再进选关页开启倒计时
  await page.locator('[data-action="home"]').click();
  await page.locator('[data-action="start"]').click();
  await page.locator('[data-level="1"]').click();
  await page.locator('.timer-picker .count-option[data-timer="on"]').click();
  await expect(page.locator('.timer-picker .count-option[data-timer="on"]')).toHaveClass(/is-active/);
  // 刷新后仍保持开启
  await page.reload();
  await page.locator('[data-action="start"]').click();
  await page.locator('[data-level="1"]').click();
  await expect(page.locator('.timer-picker .count-option[data-timer="on"]')).toHaveClass(/is-active/);
  await page.screenshot({ path: `${SHOTS}/35-timer-on.png`, fullPage: true });

  // 开启状态下进入答题：计时条显示并运行
  await page.locator('[data-stage="1"]').click();
  await expect(page.locator('.question-timer')).toBeVisible();
  await expect(page.locator('.question-timer.is-running')).toBeVisible();

  expect(consoleErrors).toEqual([]);
});

test('余额兑换制下花掉胡萝卜会按当前余额重新计算宝箱', async ({ page }) => {
  const consoleErrors: string[] = [];
  page.on('pageerror', (error) => consoleErrors.push(error.message));
  await page.goto('/');
  // 当前余额 150，按余额兑换制可开 1 个宝箱
  await page.evaluate(() => localStorage.setItem('number-adventure-save', JSON.stringify({
    version: 10, totalCarrots: 150, lifetimeCarrots: 150, openedChests: 0,
    outfit: {}, ownedAccessories: [], rewardSnapshots: [],
  })));
  await page.reload();

  await expect(page.locator('#menu-chest-count')).toHaveText('1');
  await expect(page.locator('#menu-chest')).toBeEnabled();

  // 花 80 根胡萝卜买小熊，余额骤降到 70
  await page.locator('[data-action="style"]').click();
  await page.locator('.style-card[data-style="bear"] [data-buy="carrots"]').click();
  await expect(page.locator('.style-card[data-style="bear"]')).not.toHaveClass(/is-locked/);
  await page.locator('.page-style [data-action="back"]').click();

  // 余额 70 不足 100，宝箱归零；攒回 100 才能再开
  await expect(page.locator('#menu-carrots')).toHaveText('70');
  await expect(page.locator('#menu-chest-count')).toHaveText('0');
  await expect(page.locator('#menu-chest')).toBeDisabled();
  await page.screenshot({ path: `${SHOTS}/36-chest-after-spend.png`, fullPage: true });

  // 再攒 30 根到 100，宝箱重新出现且可开
  await page.evaluate(() => {
    const raw = localStorage.getItem('number-adventure-save');
    if (!raw) return;
    const record = JSON.parse(raw);
    record.totalCarrots = 100;
    localStorage.setItem('number-adventure-save', JSON.stringify(record));
  });
  await page.reload();
  await expect(page.locator('#menu-chest-count')).toHaveText('1');
  await expect(page.locator('#menu-chest')).toBeEnabled();
  await page.locator('#menu-chest').click();
  await expect(page.locator('.page-chest')).toBeVisible();
  await expect(page.locator('.chest-option')).toHaveCount(6);

  expect(consoleErrors).toEqual([]);
});

test('存档码导出后可在清空的浏览器里导入还原', async ({ page }) => {
  const consoleErrors: string[] = [];
  page.on('pageerror', (error) => consoleErrors.push(error.message));
  page.on('dialog', (dialog) => dialog.accept());
  await page.goto('/');

  // 预置一份有资产的存档
  await page.evaluate(() => localStorage.setItem('number-adventure-save', JSON.stringify({
    version: 10, totalCoins: 567, totalCarrots: 234, lifetimeCarrots: 340,
    unlockedStyles: ['bear'], rabbitStyle: 'bear', totalQuestions: 42,
    outfit: {}, ownedAccessories: [], rewardSnapshots: [],
  })));
  await page.reload();
  await expect(page.locator('#menu-version')).toHaveText('V1.29.0');

  // 进入学习记录页导出存档码
  await page.locator('[data-action="report"]').click();
  await page.locator('[data-action="export-save"]').click();
  const code = await page.locator('[data-code-out]').inputValue();
  expect(code).toMatch(/^SM1\./);
  expect(code.length).toBeGreaterThan(50);

  // 模拟换浏览器：清空本地存档并刷新
  await page.evaluate(() => localStorage.removeItem('number-adventure-save'));
  await page.reload();
  await expect(page.locator('#menu-carrots')).toHaveText('0');

  // 导入存档码
  await page.locator('[data-action="report"]').click();
  await page.locator('[data-action="import-save"]').click();
  await page.locator('[data-code-in]').fill(code);
  await page.locator('[data-action="confirm-import"]').click();
  // 导入成功后 400ms 自动回主页
  await expect(page.locator('.page-menu')).toBeVisible({ timeout: 5000 });
  await expect(page.locator('#menu-carrots')).toHaveText('234');
  await expect(page.locator('#menu-coins')).toContainText('567');

  // 造型与学习记录也带回来了
  await page.locator('[data-action="style"]').click();
  await expect(page.locator('.style-card[data-style="bear"]')).not.toHaveClass(/is-locked/);
  await page.screenshot({ path: `${SHOTS}/37-save-import.png`, fullPage: true });

  expect(consoleErrors).toEqual([]);
});

test('新增进阶关卡：乘法、除法与四则混合可正常出题作答', async ({ page }) => {
  const consoleErrors: string[] = [];
  page.on('pageerror', (error) => consoleErrors.push(error.message));
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('number-adventure-save', JSON.stringify({ version: 11, questionCount: 5 })));
  await page.reload();

  // 20 个难度标签齐全
  await page.locator('[data-action="start"]').click();
  await expect(page.locator('.difficulty-tab')).toHaveCount(20);
  await expect(page.locator('.difficulty-tab[data-level="19"]')).toBeVisible();
  await expect(page.locator('.difficulty-tab[data-level="20"]')).toBeVisible();

  // 逐关验证：乘法、除法、简单四则、四则混合
  for (const level of [15, 17, 19, 20]) {
    await page.locator(`[data-level="${level}"]`).click();
    await page.locator('[data-stage="1"]').click();
    const expression = await page.locator('.question-expression').innerText();
    expect(expression).not.toMatch(/(^|[^\d])0([^\d]|$)/);
    if (level === 15) expect(expression).toContain('×');
    if (level === 17) expect(expression).toContain('÷');
    // mixSimple（19）必含乘除；mix200（20）是四则混合，随机可能出纯加减，单题不保证含乘除
    if (level === 19) expect(/[×÷]/.test(expression)).toBe(true);
    // 用测试辅助函数按先乘除后加减算出答案，点击后能判定正确
    await clickCorrectAnswer(page);
    await expect(page.locator('.progress-text')).toHaveText('1/5', { timeout: 10_000 });
    // 暂停后返回主页，再进入下一关
    await page.locator('.pause-btn').click();
    await page.locator('.pause-overlay [data-action="home"]').click();
    await page.locator('[data-action="start"]').click();
  }

  await page.screenshot({ path: `${SHOTS}/38-advanced-levels.png`, fullPage: true });
  expect(consoleErrors).toEqual([]);
});
