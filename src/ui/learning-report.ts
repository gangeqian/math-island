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
  return section;
}
