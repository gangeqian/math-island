import { appleSvg, ballSvg, carrotSvg, coinSvg, tenFrameSvg } from '../art/svg';
import type { Question, QuestionHint } from '../core/types';

export interface QuestionPanelHandlers {
  onAnswer: (value: number, button: HTMLButtonElement) => void;
  onTimeout: () => void;
  /** 是否启用本题倒计时，缺省为 true 保持旧行为 */
  timerEnabled?: boolean;
}

const OBJECT_ART: Record<string, () => string> = {
  apple: appleSvg,
  ball: ballSvg,
  carrot: carrotSvg,
};

function renderHintVisual(hint: QuestionHint): string {
  const visual = hint.visual;
  if (visual.type === 'chain' && visual.chain) {
    return `<div class="hint-chain">${visual.chain.steps.map((step, index) => `
      <div class="hint-chain-step">
        <span class="hint-chain-label">第 ${index + 1} 步</span>
        <span class="hint-chain-expression">${step.expression} =</span>
        <strong class="hint-chain-result">${step.result}</strong>
      </div>`).join('<div class="hint-chain-arrow">↓</div>')}</div>`;
  }

  if (visual.type === 'objects' && visual.groups) {
    return visual.groups.map((group) => {
      const art = OBJECT_ART[group.tone] ?? appleSvg;
      const items = Array.from({ length: Math.min(group.count, 20) }, () => `<span class="hint-object">${art()}</span>`).join('');
      return `<div class="hint-group"><div class="hint-objects">${items || '<span class="hint-empty">0 个</span>'}</div><div class="hint-group-label">${group.label}</div></div>`;
    }).join('<div class="hint-group-divider">+</div>');
  }

  if (visual.type === 'tenFrame' && visual.frames) {
    const frames = visual.frames;
    return `<div class="hint-ten-frame">${tenFrameSvg(frames.first, frames.second, frames.takeAway ?? 0, frames.label)}</div>`;
  }

  if (visual.type === 'decompose' && visual.parts) {
    return `<div class="hint-parts">${visual.parts.map((part, index) => `
      <div class="hint-part">
        <div class="hint-part-value">${part.value}</div>
        <div class="hint-part-label">${part.label}</div>
      </div>${index < visual.parts!.length - 1 ? `<div class="hint-part-op">${index === 0 ? '−' : '='}</div>` : ''}`).join('')}</div>`;
  }

  return '';
}

export class QuestionPanel {
  readonly element: HTMLElement;
  private readonly buttons: HTMLButtonElement[] = [];
  private readonly feedbackEl: HTMLElement;
  private readonly hintEl: HTMLElement;
  private readonly timerEl: HTMLElement;
  private readonly timerFill: HTMLElement;
  private readonly timerText: HTMLElement;
  private readonly onTimeout: () => void;
  private timerId: number | null = null;
  private timerRemaining = 0;
  private timerStartedAt = 0;
  private locked = false;
  private timerEnabled = true;

  constructor(question: Question, handlers: QuestionPanelHandlers) {
    this.element = document.createElement('div');
    this.element.className = 'question-panel';
    this.onTimeout = handlers.onTimeout;
    this.timerEnabled = handlers.timerEnabled !== false;
    this.element.innerHTML = `
      ${question.prompt ? `<div class="question-prompt">${question.prompt}</div>` : ''}
      <div class="question-timer" aria-label="本题倒计时">
        <span class="timer-label">时间</span>
        <span class="timer-track"><span class="timer-fill"></span></span>
        <span class="timer-text"></span>
      </div>
      <div class="question-expression" aria-live="polite">${question.expression} ${question.prompt && /[><]/.test(question.expression) ? '' : '<span class="question-equal">= ?</span>'}</div>
      <div class="answer-grid" role="group" aria-label="候选答案">
        ${question.options.map((option, index) => `
          <button class="answer-btn" type="button" data-value="${option}" data-index="${index}" aria-label="答案 ${option}">
            <span class="answer-number">${option}</span>
          </button>`).join('')}
      </div>
      <div class="feedback-line" aria-live="polite"></div>
      <div class="hint-area" hidden></div>
    `;

    const feedback = this.element.querySelector('.feedback-line');
    const hint = this.element.querySelector('.hint-area');
    const timer = this.element.querySelector('.question-timer');
    const fill = this.element.querySelector('.timer-fill');
    const text = this.element.querySelector('.timer-text');
    if (!feedback || !hint || !timer || !fill || !text) throw new Error('答题面板初始化失败');
    this.feedbackEl = feedback as HTMLElement;
    this.hintEl = hint as HTMLElement;
    this.timerEl = timer as HTMLElement;
    this.timerFill = fill as HTMLElement;
    this.timerText = text as HTMLElement;
    // 倒计时关闭时整条隐藏，给孩子一个完全不限时的作答环境
    this.timerEl.hidden = !this.timerEnabled;

    this.buttons.push(...Array.from(this.element.querySelectorAll<HTMLButtonElement>('.answer-btn')));
    for (const button of this.buttons) {
      button.addEventListener('click', () => {
        if (this.locked) return;
        handlers.onAnswer(Number(button.dataset.value), button);
      });
    }
  }

  /** 启动本题倒计时，进度条与定时器同步；倒计时关闭时只重置表现、不设定时器 */
  startTimer(seconds: number): void {
    this.stopTimer();
    if (!this.timerEnabled) return;
    const safe = Number.isFinite(seconds) ? Math.max(1, Math.floor(seconds)) : 5;
    this.timerRemaining = safe * 1000;
    this.timerStartedAt = performance.now();
    this.timerFill.style.setProperty('--timer-duration', `${safe}s`);
    this.timerText.textContent = `${safe}s`;
    this.timerEl.classList.remove('is-timeout');
    this.timerEl.classList.add('is-running');
    this.timerFill.style.animationPlayState = 'running';
    this.timerId = window.setTimeout(() => {
      this.timerId = null;
      this.timerEl.classList.remove('is-running');
      this.onTimeout();
    }, this.timerRemaining);
  }

  stopTimer(): void {
    if (this.timerId !== null) window.clearTimeout(this.timerId);
    this.timerId = null;
    this.timerRemaining = 0;
    this.timerEl.classList.remove('is-running');
    this.timerFill.style.animationPlayState = '';
  }

  /** 继续作答时清除超时标记，让计时条恢复可重新启动的状态 */
  resetTimerVisual(): void {
    this.timerEl.classList.remove('is-timeout');
    this.timerFill.style.animationPlayState = '';
  }

  /** 暂停时冻结剩余时间，回来接着走 */
  pauseTimer(): void {
    if (this.timerId === null) return;
    window.clearTimeout(this.timerId);
    this.timerId = null;
    this.timerRemaining = Math.max(0, this.timerRemaining - (performance.now() - this.timerStartedAt));
    this.timerText.textContent = `${Math.ceil(this.timerRemaining / 1000)}s`;
    this.timerFill.style.animationPlayState = 'paused';
  }

  resumeTimer(): void {
    if (this.timerId !== null || this.timerRemaining <= 0) return;
    this.timerStartedAt = performance.now();
    this.timerFill.style.animationPlayState = 'running';
    this.timerId = window.setTimeout(() => {
      this.timerId = null;
      this.timerEl.classList.remove('is-running');
      this.onTimeout();
    }, this.timerRemaining);
  }

  /** 时间到：停表并提示，但不锁按钮，孩子仍可继续作答本题 */
  markTimeout(): void {
    this.stopTimer();
    this.timerFill.style.animationPlayState = '';
    this.timerEl.classList.add('is-timeout');
    this.timerText.textContent = '0s';
    this.feedbackEl.className = 'feedback-line is-timeout';
    this.feedbackEl.textContent = '时间到啦，这题答对也没有金币，可以继续作答哦';
  }

  setLocked(locked: boolean): void {
    this.locked = locked;
    for (const button of this.buttons) button.disabled = locked;
  }

  markCorrect(value: number): void {
    this.stopTimer();
    this.timerText.textContent = '答对';
    for (const button of this.buttons) {
      if (Number(button.dataset.value) === value) {
        button.classList.add('is-correct');
      } else {
        button.classList.add('is-dimmed');
      }
    }
    this.setLocked(true);
    this.feedbackEl.className = 'feedback-line is-correct';
    this.feedbackEl.innerHTML = `${coinSvg()}<span>答对啦！小兔子向前跳一步</span>`;
  }

  markWrong(button: HTMLButtonElement, message: string): void {
    button.classList.remove('is-shaking');
    void button.offsetWidth;
    button.classList.add('is-shaking');
    this.feedbackEl.className = 'feedback-line is-wrong';
    this.feedbackEl.textContent = message;
  }

  showHint(hint: QuestionHint): void {
    this.hintEl.hidden = false;
    this.hintEl.innerHTML = `
      <div class="hint-card">
        <div class="hint-title">${hint.title}</div>
        <div class="hint-visual">${renderHintVisual(hint)}</div>
        <ol class="hint-steps">${hint.steps.map((step) => `<li>${step}</li>`).join('')}</ol>
      </div>
    `;
  }

  clearFeedback(): void {
    this.feedbackEl.className = 'feedback-line';
    this.feedbackEl.textContent = '';
  }

  dispose(): void {
    this.stopTimer();
    this.element.remove();
  }
}
