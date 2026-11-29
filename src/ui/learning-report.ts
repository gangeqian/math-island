import { starSvg } from '../art/svg';
import type { KnowledgePoint, LearningRecord } from '../core/types';
import { getKnowledgeLabel } from '../math/difficulty';
import { accuracyPercent, ALL_KNOWLEDGE_POINTS } from '../math/statistics';
import { averageActiveSeconds } from '../services/rewards';
import { treasureChestCount } from '../services/chest';

function formatSeconds(seconds: number): string {
  if (seconds <= 0) return '暂无';
  return `${seconds} 秒`;
}

export interface PracticeSelectHandlers {
  onBack: () => void;
  onPractice: (point: KnowledgePoint) => void;
}

export function renderPracticeSelect(record: LearningRecord, handlers: PracticeSelectHandlers): HTMLElement {
  const section = document.createElement('section');
  section.className = 'page page-levels';
  const cards = ALL_KNOWLEDGE_POINTS.map((point) => {
    const stat = record.knowledgeStats[point];
    const total = stat?.total ?? 0;
    const correct = stat?.firstTryCorrect ?? 0;
    const rate = accuracyPercent(correct, total);
    return `
      <button class="practice-card" type="button" data-practice="${point}">
        <span class="practice-name">${getKnowledgeLabel(point)}</span>
        <span class="practice-meta">${total === 0 ? '还没有练习过' : `已练 ${total} 题 · 正确率 ${rate}%`}</span>
        <span class="practice-go">开始练习 →</span>
      </button>`;
  }).join('');

  section.innerHTML = `
    <header class="page-header">
      <button class="back-btn" type="button" data-action="back">← 返回主页</button>
      <h2>专项练习</h2>
      <div class="header-coins">${starSvg(true)} 选一项</div>
    </header>
    <div class="level-body">
      <div class="practice-grid">${cards}</div>
      <p class="level-tip">选择一个知识点，生成 5 道对应的题目练一练</p>
    </div>
  `;
  section.querySelector('[data-action="back"]')?.addEventListener('click', handlers.onBack);
  for (const button of section.querySelectorAll<HTMLButtonElement>('[data-practice]')) {
    button.addEventListener('click', () => handlers.onPractice(button.dataset.practice as KnowledgePoint));
  }
  return section;
}

export interface ReportHandlers {
  onBack: () => void;
  onPractice: (point: KnowledgePoint) => void;
  onClearProgress: () => void;
  onResetAll: () => void;
  onExportSave: () => string;
  onImportSave: (code: string) => { ok: boolean; error?: string };
}

function formatDuration(ms: number): string {
  const minutes = Math.round(ms / 60000);
  if (minutes < 1) return '不足 1 分钟';
  return `${minutes} 分钟`;
}

export function renderLearningReport(record: LearningRecord, handlers: ReportHandlers): HTMLElement {
  const section = document.createElement('section');
  section.className = 'page page-report';
  const accuracy = accuracyPercent(record.totalFirstTryCorrect, record.totalQuestions);
  const avgActive = averageActiveSeconds(record);
  // 余额兑换制：展示当前余额可兑换的宝箱数，与主页、结算页口径一致
  const chestCount = treasureChestCount(record.totalCarrots);

  const knowledgeRows = ALL_KNOWLEDGE_POINTS.map((point) => {
    const stat = record.knowledgeStats[point];
    const total = stat?.total ?? 0;
    const correct = stat?.firstTryCorrect ?? 0;
    const rate = accuracyPercent(correct, total);
    const weak = total > 0 && rate < 70;
    return `
      <div class="knowledge-row ${weak ? 'is-weak' : ''}">
        <div class="knowledge-name">${getKnowledgeLabel(point)}</div>
        <div class="knowledge-bar"><span style="width:${rate}%"></span></div>
        <div class="knowledge-rate">${total === 0 ? '未练习' : `${rate}%`}</div>
        <div class="knowledge-count">${total} 题</div>
        <button class="btn btn-mini" type="button" data-practice="${point}">${total === 0 ? '练一练' : weak ? '加强练习' : '再练练'}</button>
      </div>`;
  }).join('');

  const wrongRows = record.wrongBook.slice(0, 6).map((item) => `
    <li class="wrong-item">
      <span class="wrong-expression">${item.expression} = ${item.answer}</span>
      <span class="wrong-point">${getKnowledgeLabel(item.knowledgePoint)}</span>
    </li>`).join('');

  section.innerHTML = `
    <header class="page-header">
      <button class="back-btn" type="button" data-action="back">← 返回主页</button>
      <h2>学习记录</h2>
      <div class="header-coins">${starSvg(true)} ${record.completedLevels.length} 关</div>
    </header>
    <div class="report-body">
      <div class="report-summary">
        <div class="report-card"><span class="report-value">${record.totalQuestions}</span><span class="report-label">累计完成题目</span></div>
        <div class="report-card"><span class="report-value">${accuracy}%</span><span class="report-label">首次作答正确率</span></div>
        <div class="report-card"><span class="report-value">${formatDuration(record.totalDurationMs)}</span><span class="report-label">累计学习时间</span></div>
        <div class="report-card"><span class="report-value">${record.completedLevels.length}</span><span class="report-label">已完成关卡</span></div>
        <div class="report-card"><span class="report-value">${record.levelRestarts}</span><span class="report-label">关卡重来次数</span></div>
        <div class="report-card"><span class="report-value">${formatSeconds(avgActive)}</span><span class="report-label">平均有效答题时间</span></div>
        <div class="report-card"><span class="report-value">${record.totalCarrots}</span><span class="report-label">累计胡萝卜</span></div>
        <div class="report-card"><span class="report-value">${chestCount}</span><span class="report-label">已获得皮肤宝箱</span></div>
        <div class="report-card"><span class="report-value">${record.ownedAccessories.length}</span><span class="report-label">已拥有饰品</span></div>
        <div class="report-card"><span class="report-value">${record.correctStreak}</span><span class="report-label">当前连对题数</span></div>
      </div>
      <div class="report-section">
        <h3>知识点掌握情况</h3>
        <div class="knowledge-list">${knowledgeRows}</div>
      </div>
      <div class="report-section">
        <h3>最近答错的题目</h3>
        <ul class="wrong-list">${wrongRows || '<li class="wrong-empty">还没有错题记录，继续保持！</li>'}</ul>
      </div>
      <div class="report-section save-transfer">
        <h3>存档搬家（换设备或换浏览器用）</h3>
        <p class="save-transfer-tip">在旧的浏览器点导出，复制存档码；到新的浏览器打开同一个游戏链接，点导入粘贴进去，金币、胡萝卜、造型饰品和学习记录会全部带过去。</p>
        <div class="save-transfer-actions">
          <button class="btn btn-secondary" type="button" data-action="export-save">导出存档码</button>
          <button class="btn btn-secondary" type="button" data-action="import-save">导入存档码</button>
        </div>
        <div class="save-transfer-panel" data-transfer-panel hidden>
          <div class="save-transfer-export" data-transfer-export hidden>
            <label for="save-code-out">复制下面这段存档码，发给自己或存到备忘录：</label>
            <textarea id="save-code-out" class="save-code-box" data-code-out readonly spellcheck="false"></textarea>
            <button class="btn btn-primary btn-mini" type="button" data-action="copy-code">复制存档码</button>
            <span class="save-copy-hint" data-copy-hint></span>
          </div>
          <div class="save-transfer-import" data-transfer-import hidden>
            <label for="save-code-in">粘贴存档码，确认后会覆盖当前设备上的进度：</label>
            <textarea id="save-code-in" class="save-code-box" data-code-in spellcheck="false" placeholder="在这里粘贴存档码"></textarea>
            <div class="save-import-actions">
              <button class="btn btn-primary btn-mini" type="button" data-action="confirm-import">确认导入</button>
              <button class="btn btn-ghost btn-mini" type="button" data-action="cancel-transfer">取消</button>
            </div>
            <p class="save-import-msg" data-import-msg></p>
          </div>
        </div>
      </div>
      <div class="report-footer">
        <p>学习记录只保存在这台设备的浏览器里，不会上传。清除学习记录会保留金币、胡萝卜、宝箱和饰品。</p>
        <div class="report-clear-actions">
          <button class="btn btn-secondary" type="button" data-action="clear-progress">清除学习记录</button>
          <button class="btn btn-danger" type="button" data-action="reset-all">重置全部存档</button>
        </div>
      </div>
    </div>
  `;

  section.querySelector('[data-action="back"]')?.addEventListener('click', handlers.onBack);
  for (const button of section.querySelectorAll<HTMLButtonElement>('[data-practice]')) {
    button.addEventListener('click', () => handlers.onPractice(button.dataset.practice as KnowledgePoint));
  }
  section.querySelector('[data-action="clear-progress"]')?.addEventListener('click', () => {
    if (window.confirm('确定清除学习记录吗？金币、胡萝卜、宝箱和饰品会保留，此操作不能撤销。')) handlers.onClearProgress();
  });
  section.querySelector('[data-action="reset-all"]')?.addEventListener('click', handlers.onResetAll);

  const panel = section.querySelector<HTMLElement>('[data-transfer-panel]');
  const exportBox = section.querySelector<HTMLElement>('[data-transfer-export]');
  const importBox = section.querySelector<HTMLElement>('[data-transfer-import]');
  const codeOut = section.querySelector<HTMLTextAreaElement>('[data-code-out]');
  const codeIn = section.querySelector<HTMLTextAreaElement>('[data-code-in]');
  const copyHint = section.querySelector<HTMLElement>('[data-copy-hint]');
  const importMsg = section.querySelector<HTMLElement>('[data-import-msg]');
  const showTransfer = (mode: 'export' | 'import'): void => {
    if (!panel || !exportBox || !importBox || !importMsg) return;
    panel.hidden = false;
    exportBox.hidden = mode !== 'export';
    importBox.hidden = mode !== 'import';
    importMsg.textContent = '';
    if (copyHint) copyHint.textContent = '';
  };
  section.querySelector('[data-action="export-save"]')?.addEventListener('click', () => {
    showTransfer('export');
    if (codeOut && copyHint) {
      codeOut.value = handlers.onExportSave();
      copyHint.textContent = '';
      // 选中内容，方便长按复制
      codeOut.focus();
      codeOut.select();
    }
  });
  section.querySelector('[data-action="import-save"]')?.addEventListener('click', () => {
    showTransfer('import');
    codeIn?.focus();
  });
  section.querySelector('[data-action="copy-code"]')?.addEventListener('click', async () => {
    if (!codeOut || !copyHint) return;
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(codeOut.value);
        copied = true;
      }
    } catch {
      copied = false;
    }
    if (!copied) {
      codeOut.select();
      copied = document.execCommand('copy');
    }
    copyHint.textContent = copied ? '已复制，去新浏览器粘贴吧' : '复制失败，请长按选中文字手动复制';
  });
  section.querySelector('[data-action="cancel-transfer"]')?.addEventListener('click', () => {
    if (panel) panel.hidden = true;
  });
  section.querySelector('[data-action="confirm-import"]')?.addEventListener('click', () => {
    if (!codeIn || !importMsg) return;
    const code = codeIn.value.trim();
    if (!code) {
      importMsg.textContent = '请先粘贴存档码';
      return;
    }
    if (!window.confirm('导入会覆盖当前设备上的全部进度，确定继续吗？')) return;
    const result = handlers.onImportSave(code);
    if (result.ok) {
      importMsg.textContent = '导入成功，正在刷新页面';
      window.setTimeout(() => handlers.onBack(), 400);
    } else {
      importMsg.textContent = result.error ?? '导入失败，请检查存档码';
    }
  });
  return section;
}
