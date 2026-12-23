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
  | 'REPORT'
  // —— 沙滩挖宝 ——
  | 'BEACH_HUB'
  | 'BEACH_LEVELS'
  | 'BEACH_DIG'
  | 'PIT_CONFIRM'
  | 'DIGGING'
  | 'TREASURE_REVEAL'
  | 'REGION_COMPLETE'
  | 'BEACH_COLLECTION'
  // —— 丛林探险 ——
  | 'JUNGLE_HUB'
  | 'JUNGLE_LEVELS'
  | 'JUNGLE_EXPLORE'
  | 'SPOT_CONFIRM'
  | 'EXPLORING'
  | 'EXPLORE_REVEAL'
  | 'JUNGLE_COLLECTION'
  | 'JUNGLE_JOURNAL'
  // —— 海底探险 ——
  | 'OCEAN_HUB'
  | 'OCEAN_LEVELS'
  | 'OCEAN_DIVE'
  | 'DIVE_CONFIRM'
  | 'DIVING'
  | 'DIVE_REVEAL'
  | 'OCEAN_COLLECTION'
  | 'OCEAN_EXCHANGE';

const ALLOWED: Record<GameState, GameState[]> = {
  MENU: ['LEVEL_SELECT', 'REPORT', 'CHEST_OPEN', 'WARDROBE', 'STYLE_SELECT', 'FRUIT_SHOP', 'BEACH_HUB', 'JUNGLE_HUB', 'OCEAN_HUB'],
  LEVEL_SELECT: ['MENU', 'QUESTION', 'REPORT'],
  QUESTION: ['WRONG_FEEDBACK', 'TIMEOUT_FEEDBACK', 'HINT', 'CORRECT_ANIMATION', 'PAUSED', 'MENU', 'LEVEL_SELECT', 'RESULT'],
  WRONG_FEEDBACK: ['QUESTION', 'HINT', 'QUESTION_SKIPPED', 'MENU', 'LEVEL_SELECT', 'PAUSED'],
  QUESTION_SKIPPED: ['QUESTION', 'REWARD_COMMIT', 'MENU', 'LEVEL_SELECT'],
  TIMEOUT_FEEDBACK: ['QUESTION', 'REWARD_COMMIT', 'MENU', 'LEVEL_SELECT'],
  HINT: ['QUESTION', 'CORRECT_ANIMATION', 'QUESTION_SKIPPED', 'MENU', 'LEVEL_SELECT', 'PAUSED'],
  CORRECT_ANIMATION: ['QUESTION', 'REWARD_COMMIT', 'MENU'],
  PAUSED: ['QUESTION', 'MENU'],
  REWARD_COMMIT: ['RESULT', 'MENU'],
  RESULT: ['QUESTION', 'LEVEL_SELECT', 'MENU', 'REPORT', 'CHEST_OPEN', 'BEACH_DIG', 'BEACH_HUB', 'JUNGLE_EXPLORE', 'JUNGLE_HUB', 'JUNGLE_LEVELS', 'OCEAN_DIVE', 'OCEAN_HUB', 'OCEAN_LEVELS'],
  CHEST_OPEN: ['RESULT', 'MENU'],
  WARDROBE: ['MENU'],
  STYLE_SELECT: ['MENU'],
  FRUIT_SHOP: ['FRUIT_EATING', 'MENU'],
  FRUIT_EATING: ['FRUIT_SHOP', 'MENU'],
  REPORT: ['MENU', 'LEVEL_SELECT', 'QUESTION'],
  BEACH_HUB: ['MENU', 'BEACH_LEVELS', 'BEACH_DIG', 'BEACH_COLLECTION', 'QUESTION', 'REGION_COMPLETE'],
  BEACH_LEVELS: ['BEACH_HUB', 'QUESTION', 'MENU'],
  BEACH_DIG: ['BEACH_HUB', 'BEACH_LEVELS', 'BEACH_COLLECTION', 'PIT_CONFIRM', 'DIGGING', 'QUESTION', 'MENU', 'TREASURE_REVEAL'],
  PIT_CONFIRM: ['BEACH_DIG', 'DIGGING', 'BEACH_HUB'],
  DIGGING: ['TREASURE_REVEAL', 'BEACH_DIG', 'BEACH_HUB'],
  TREASURE_REVEAL: ['BEACH_DIG', 'BEACH_HUB', 'REGION_COMPLETE', 'MENU'],
  REGION_COMPLETE: ['BEACH_HUB', 'MENU'],
  BEACH_COLLECTION: ['BEACH_HUB', 'BEACH_DIG', 'MENU'],
  JUNGLE_HUB: ['MENU', 'JUNGLE_LEVELS', 'JUNGLE_EXPLORE', 'JUNGLE_COLLECTION', 'JUNGLE_JOURNAL', 'QUESTION'],
  JUNGLE_LEVELS: ['JUNGLE_HUB', 'QUESTION', 'MENU'],
  JUNGLE_EXPLORE: ['JUNGLE_HUB', 'JUNGLE_LEVELS', 'JUNGLE_COLLECTION', 'SPOT_CONFIRM', 'EXPLORING', 'QUESTION', 'MENU', 'EXPLORE_REVEAL'],
  SPOT_CONFIRM: ['JUNGLE_EXPLORE', 'EXPLORING', 'JUNGLE_HUB'],
  EXPLORING: ['EXPLORE_REVEAL', 'JUNGLE_EXPLORE', 'JUNGLE_HUB'],
  EXPLORE_REVEAL: ['JUNGLE_EXPLORE', 'JUNGLE_HUB', 'MENU'],
  JUNGLE_COLLECTION: ['JUNGLE_HUB', 'JUNGLE_EXPLORE', 'MENU'],
  JUNGLE_JOURNAL: ['JUNGLE_HUB', 'MENU'],
  OCEAN_HUB: ['MENU', 'OCEAN_LEVELS', 'OCEAN_DIVE', 'OCEAN_COLLECTION', 'OCEAN_EXCHANGE', 'QUESTION'],
  OCEAN_LEVELS: ['OCEAN_HUB', 'QUESTION', 'MENU'],
  OCEAN_DIVE: ['OCEAN_HUB', 'OCEAN_LEVELS', 'OCEAN_COLLECTION', 'DIVE_CONFIRM', 'DIVING', 'QUESTION', 'MENU', 'DIVE_REVEAL'],
  DIVE_CONFIRM: ['OCEAN_DIVE', 'DIVING', 'OCEAN_HUB'],
  DIVING: ['DIVE_REVEAL', 'OCEAN_DIVE', 'OCEAN_HUB'],
  DIVE_REVEAL: ['OCEAN_DIVE', 'OCEAN_HUB', 'MENU'],
  OCEAN_COLLECTION: ['OCEAN_HUB', 'OCEAN_DIVE', 'MENU'],
  OCEAN_EXCHANGE: ['OCEAN_HUB', 'MENU'],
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
