export type GameState =
  | 'MENU'
  | 'LEVEL_SELECT'
  | 'QUESTION'
  | 'WRONG_FEEDBACK'
  | 'QUESTION_SKIPPED'
  | 'TIMEOUT_FEEDBACK'
  | 'HINT'
  | 'CORRECT_ANIMATION'
  | 'PAUSED'
  | 'REWARD_COMMIT'
  | 'RESULT'
  | 'CHEST_OPEN'
  | 'WARDROBE'
  | 'STYLE_SELECT'
  | 'FRUIT_SHOP'
  | 'FRUIT_EATING'
  | 'REPORT';

const ALLOWED: Record<GameState, GameState[]> = {
  MENU: ['LEVEL_SELECT', 'REPORT', 'CHEST_OPEN', 'WARDROBE', 'STYLE_SELECT', 'FRUIT_SHOP'],
  LEVEL_SELECT: ['MENU', 'QUESTION', 'REPORT'],
  QUESTION: ['WRONG_FEEDBACK', 'TIMEOUT_FEEDBACK', 'HINT', 'CORRECT_ANIMATION', 'PAUSED', 'MENU', 'LEVEL_SELECT', 'RESULT'],
  WRONG_FEEDBACK: ['QUESTION', 'HINT', 'QUESTION_SKIPPED', 'MENU', 'LEVEL_SELECT', 'PAUSED'],
  QUESTION_SKIPPED: ['QUESTION', 'REWARD_COMMIT', 'MENU', 'LEVEL_SELECT'],
  TIMEOUT_FEEDBACK: ['QUESTION', 'REWARD_COMMIT', 'MENU', 'LEVEL_SELECT'],
  HINT: ['QUESTION', 'CORRECT_ANIMATION', 'QUESTION_SKIPPED', 'MENU', 'LEVEL_SELECT', 'PAUSED'],
  CORRECT_ANIMATION: ['QUESTION', 'REWARD_COMMIT', 'MENU'],
  PAUSED: ['QUESTION', 'MENU'],
  REWARD_COMMIT: ['RESULT', 'MENU'],
  RESULT: ['QUESTION', 'LEVEL_SELECT', 'MENU', 'REPORT', 'CHEST_OPEN'],
  CHEST_OPEN: ['RESULT', 'MENU'],
  WARDROBE: ['MENU'],
  STYLE_SELECT: ['MENU'],
  FRUIT_SHOP: ['FRUIT_EATING', 'MENU'],
  FRUIT_EATING: ['FRUIT_SHOP', 'MENU'],
  REPORT: ['MENU', 'LEVEL_SELECT', 'QUESTION'],
};

type Listener = (next: GameState, previous: GameState) => void;

export class StateMachine {
  private current: GameState;
  private listeners = new Set<Listener>();
  private timers = new Set<number>();

  constructor(initial: GameState = 'MENU') {
    this.current = initial;
  }

  get state(): GameState {
    return this.current;
  }

  canTransition(next: GameState): boolean {
    return ALLOWED[this.current].includes(next);
  }

  transition(next: GameState): boolean {
    if (next === this.current) return true;
    if (!this.canTransition(next)) return false;
    const previous = this.current;
    this.clearTimers();
    this.current = next;
    for (const listener of this.listeners) listener(next, previous);
    return true;
  }

  onTransition(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  schedule(callback: () => void, delay: number): number {
    const id = window.setTimeout(() => {
      this.timers.delete(id);
      callback();
    }, delay);
    this.timers.add(id);
    return id;
  }

  cancel(id: number): void {
    window.clearTimeout(id);
    this.timers.delete(id);
  }

  clearTimers(): void {
    for (const id of this.timers) window.clearTimeout(id);
    this.timers.clear();
  }

  dispose(): void {
    this.clearTimers();
    this.listeners.clear();
  }
}
