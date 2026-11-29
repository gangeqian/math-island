import { starSvg } from '../art/svg';
import type { DifficultyLevel, LearningRecord } from '../core/types';
import { DIFFICULTIES, LEVELS_PER_DIFFICULTY, getDifficultyConfig } from '../math/difficulty';
import { levelKey, REWARD_MATRIX } from '../services/rewards';
import { streakThresholdFor } from '../services/customization';

/** 某难度的胡萝卜奖励范围（三档合并）与单关最高 */
function rewardRange(level: DifficultyLevel): { min: number; max: number } {
  const tiers = Object.values(REWARD_MATRIX[level]);
  return {
    min: Math.min(...tiers.map((tier) => tier.min)),
    max: Math.max(...tiers.map((tier) => tier.max)),
  };
}

export interface LevelSelectHandlers {
  onBack: () => void;
  onDifficulty: (level: DifficultyLevel) => void;
  onStage: (level: DifficultyLevel, stage: number) => void;
  onQuestionCount: (count: 5 | 10) => void;
  onTimerToggle: (enabled: boolean) => void;
}

function stars(count: number): string {
  return [0, 1, 2].map((index) => starSvg(index < count)).join('');
}

export function renderLevelSelect(
  record: LearningRecord,
  selected: DifficultyLevel,
  handlers: LevelSelectHandlers,
): HTMLElement {
  const section = document.createElement('section');
  section.className = 'page page-levels';
  const config = getDifficultyConfig(selected);

  const stageButtons = Array.from({ length: LEVELS_PER_DIFFICULTY }, (_, index) => {
    const stage = index + 1;
    const key = levelKey(selected, stage);
    const best = record.bestStars[key] ?? 0;
    return `
      <button class="stage-card ${best > 0 ? 'is-done' : ''}" type="button" data-stage="${stage}" aria-label="${config.shortName}第 ${stage} 关">
        <span class="stage-number">${stage}</span>
        <span class="stage-stars">${stars(best)}</span>
      </button>`;
  }).join('');

  section.innerHTML = `
    <header class="page-header">
      <button class="back-btn" type="button" data-action="back">← 返回主页</button>
      <h2>选择关卡</h2>
      <div class="header-coins">${config.shortName}</div>
    </header>
    <div class="level-body">
      <div class="difficulty-tabs" role="tablist" aria-label="难度等级">
        ${DIFFICULTIES.map((item) => `
          <button class="difficulty-tab ${item.level === selected ? 'is-active' : ''}" type="button" role="tab" data-level="${item.level}" aria-selected="${item.level === selected}">
            <span class="difficulty-badge">第 ${item.level} 级</span>
            <span class="difficulty-name">${item.shortName}</span>
            <span class="difficulty-reward">胡萝卜 ${rewardRange(item.level).min}～${rewardRange(item.level).max} 根</span>
            <span class="difficulty-streak">连对 ${streakThresholdFor(item.level)} 题认识新朋友</span>
          </button>`).join('')}
      </div>
      <div class="difficulty-detail">
        <h3>${config.name}</h3>
        <p>${config.description}</p>
        <span class="example-pill">例如 ${config.example}</span>
        <span class="reward-pill">单关最高 ${rewardRange(selected).max} 根胡萝卜 · 题目越难奖励越多</span>
      </div>
      <div class="question-count-picker" role="group" aria-label="每关题量">
        <span class="question-count-label">每关题量</span>
        <button class="count-option ${record.questionCount === 5 ? 'is-active' : ''}" type="button" data-count="5" aria-pressed="${record.questionCount === 5}">5 题</button>
        <button class="count-option ${record.questionCount === 10 ? 'is-active' : ''}" type="button" data-count="10" aria-pressed="${record.questionCount === 10}">10 题</button>
      </div>
      <div class="question-count-picker timer-picker" role="group" aria-label="每题倒计时">
        <span class="question-count-label">答题倒计时</span>
        <button class="count-option ${record.timerEnabled ? '' : 'is-active'}" type="button" data-timer="off" aria-pressed="${!record.timerEnabled}">不限时</button>
        <button class="count-option ${record.timerEnabled ? 'is-active' : ''}" type="button" data-timer="on" aria-pressed="${record.timerEnabled}">开启</button>
      </div>
      <div class="stage-grid">${stageButtons}</div>
      <p class="level-tip">可以自由选择难度，不需要从第一级开始</p>
    </div>
  `;

  section.querySelector('[data-action="back"]')?.addEventListener('click', handlers.onBack);
  for (const tab of section.querySelectorAll<HTMLButtonElement>('.difficulty-tab')) {
    tab.addEventListener('click', () => handlers.onDifficulty(Number(tab.dataset.level) as DifficultyLevel));
  }
  for (const card of section.querySelectorAll<HTMLButtonElement>('.stage-card')) {
    card.addEventListener('click', () => handlers.onStage(selected, Number(card.dataset.stage)));
  }
  for (const option of section.querySelectorAll<HTMLButtonElement>('.count-option[data-count]')) {
    option.addEventListener('click', () => handlers.onQuestionCount(Number(option.dataset.count) as 5 | 10));
  }
  for (const option of section.querySelectorAll<HTMLButtonElement>('.count-option[data-timer]')) {
    option.addEventListener('click', () => handlers.onTimerToggle(option.dataset.timer === 'on'));
  }
  return section;
}
