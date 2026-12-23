import { animalSvg, chestSvg, girlSvg, rabbitSvg, starSvg } from '../../art/svg';
import { oceanBackgroundSvg } from '../../art/ocean-art';
import type { AnimalId, FruitId, Outfit, RabbitStyle } from '../../core/types';
import { MAX_CHEERING_ANIMALS } from '../../services/customization';
import type { RabbitMood, SceneController, SceneOptions } from '../types';

/** 海底答题场景：小朋友潜入海底，答对一题就向前游，游到终点打开海底宝箱 */
export class OceanScene implements SceneController {
  private readonly container: HTMLElement;
  private readonly questionCount: number;
  private readonly reducedMotion: boolean;
  private readonly cheeringAnimals: AnimalId[];
  private readonly outfit: Outfit;
  private readonly style: RabbitStyle;
  private readonly tint: FruitId | null;
  private heroEl: HTMLElement | null = null;
  private chestEl: HTMLElement | null = null;
  private animalsEl: HTMLElement | null = null;
  private bubblesEl: HTMLElement | null = null;
  private bubbleTimer: ReturnType<typeof setInterval> | null = null;
  private particles: HTMLElement[] = [];
  private trailBubbles: HTMLElement[] = [];
  private swimAnimation: Animation | null = null;
  private currentStep = 0;

  constructor(container: HTMLElement, questionCount: number, options: SceneOptions) {
    this.container = container;
    this.questionCount = questionCount;
    this.reducedMotion = options.reducedMotion;
    this.cheeringAnimals = options.cheeringAnimals;
    this.outfit = options.outfit;
    this.style = options.style;
    this.tint = options.tint;
    this.render();
  }

  /** 主角按玩家选择的造型渲染：探险小女孩用专属画法，其余用兔子造型体系 */
  private heroSvg(mood: 'idle' | 'jump' | 'happy'): string {
    return this.style === 'girl'
      ? girlSvg(mood)
      : rabbitSvg(mood, this.outfit, this.style, this.tint);
  }

  private targetLeft(step: number): number {
    if (step > this.questionCount) return 80;
    return Math.min(76, 10 + step * (66 / Math.max(1, this.questionCount)));
  }

  private render(): void {
    this.container.classList.add('ocean-scene', 'ocean-scene-photo');
    this.container.classList.toggle('reduced-motion', this.reducedMotion);
    this.container.innerHTML = `
      <div class="ocean-scene-bg">
        <div class="ocean-scene-bg-fallback">${oceanBackgroundSvg('#bfeef5', '#4fb3d9', '#8ad8e8')}</div>
      </div>
      <div class="ocean-bubbles" aria-hidden="true"></div>
      <div class="ocean-title-badge">🌊 海底探险</div>
      <div class="ocean-animals"></div>
      <div class="ocean-diver">${this.heroSvg('idle')}</div>
      <div class="ocean-chest">${chestSvg(false)}</div>
      <div class="ocean-flag">宝藏就在前面！</div>
    `;
    this.heroEl = this.container.querySelector('.ocean-diver');
    this.chestEl = this.container.querySelector('.ocean-chest');
    this.animalsEl = this.container.querySelector('.ocean-animals');
    this.bubblesEl = this.container.querySelector('.ocean-bubbles');
    for (const animal of this.cheeringAnimals) this.appendAnimal(animal, false);
    if (!this.reducedMotion) this.startBubbles();
  }

  /** 气泡缓缓上浮，离开场景时连同定时器一起清理 */
  private startBubbles(): void {
    const spawn = (): void => {
      if (!this.bubblesEl) return;
      const bubble = document.createElement('span');
      bubble.className = 'ocean-bubble';
      bubble.style.left = `${4 + Math.random() * 92}%`;
      bubble.style.setProperty('--drift', `${(Math.random() - 0.5) * 40}px`);
      bubble.style.animationDuration = `${3.2 + Math.random() * 2.4}s`;
      bubble.style.width = bubble.style.height = `${6 + Math.random() * 10}px`;
      bubble.addEventListener('animationend', () => bubble.remove(), { once: true });
      this.bubblesEl.appendChild(bubble);
    };
    for (let i = 0; i < 8; i += 1) spawn();
    this.bubbleTimer = setInterval(spawn, 900);
  }

  private appendAnimal(id: AnimalId, entering: boolean): void {
    if (!this.animalsEl) return;
    if (this.animalsEl.children.length >= MAX_CHEERING_ANIMALS) this.animalsEl.firstElementChild?.remove();
    const element = document.createElement('div');
    element.className = `scene-animal${entering ? ' is-entering' : ''}`;
    element.style.left = `${8 + (this.animalsEl.children.length * 9) % 84}%`;
    element.innerHTML = animalSvg(id, 'star');
    if (entering) element.addEventListener('animationend', () => element.classList.remove('is-entering'), { once: true });
    this.animalsEl.appendChild(element);
  }

  addAnimal(id: AnimalId): void {
    this.appendAnimal(id, true);
  }

  /** 兼容统一场景协议：情绪变化通过主角的姿态表现 */
  setRabbitMood(mood: RabbitMood): void {
    if (!this.heroEl) return;
    const still = mood === 'idle' ? 'idle' : mood;
    this.heroEl.innerHTML = this.heroSvg(still);
  }

  /** 游动时从主角尾部冒出小气泡，动画结束自动移除 */
  private spawnTrailBubbles(diver: HTMLElement, distance: number): void {
    if (this.reducedMotion || !this.container.isConnected) return;
    const sceneRect = this.container.getBoundingClientRect();
    const diverRect = diver.getBoundingClientRect();
    const backward = distance >= 0 ? -1 : 1;
    const count = 4;
    for (let i = 0; i < count; i += 1) {
      const progress = (i + 0.4) / count;
      const bubble = document.createElement('span');
      bubble.className = 'ocean-trail-bubble';
      const size = 5 + Math.random() * 7;
      bubble.style.width = bubble.style.height = `${size}px`;
      // 沿游动路线在主角尾部错开生成，看起来像一路吐出的小泡泡
      const tailX = diverRect.left - sceneRect.left + distance * progress - 6 + (Math.random() - 0.5) * 12;
      const tailY = diverRect.top - sceneRect.top + diverRect.height * (0.3 + Math.random() * 0.35);
      bubble.style.left = `${tailX}px`;
      bubble.style.top = `${tailY}px`;
      bubble.style.setProperty('--trail-x', `${backward * (28 + Math.random() * 32)}px`);
      bubble.style.setProperty('--trail-y', `${-16 - Math.random() * 24}px`);
      bubble.style.animationDelay = `${Math.round(progress * 620)}ms`;
      bubble.style.animationDuration = `${0.55 + Math.random() * 0.25}s`;
      bubble.addEventListener('animationend', () => this.removeTrailBubble(bubble), { once: true });
      this.container.appendChild(bubble);
      this.trailBubbles.push(bubble);
    }
  }

  private removeTrailBubble(bubble: HTMLElement): void {
    bubble.remove();
    const index = this.trailBubbles.indexOf(bubble);
    if (index >= 0) this.trailBubbles.splice(index, 1);
  }

  async onCorrect(step: number): Promise<void> {
    const diver = this.heroEl;
    if (!diver) return;
    const target = this.targetLeft(step);
    const from = this.targetLeft(this.currentStep);
    const distance = ((target - from) / 100) * this.container.clientWidth;
    this.currentStep = step;
    if (this.reducedMotion || Math.abs(distance) < 2) {
      diver.style.left = `${target}%`;
      return;
    }
    // 从当前位置平滑游向下一题，不再瞬间跳位或上下蹦跳
    diver.style.left = `${from}%`;
    this.swimAnimation?.cancel();
    this.setRabbitMood('jump');
    this.spawnTrailBubbles(diver, distance);
    const tilt = distance >= 0 ? -15 : 15;
    const animation = diver.animate([
      { transform: 'translate(0, 0) rotate(-14deg)', offset: 0 },
      { transform: `translate(${distance * 0.25}px, -11px) rotate(${tilt * 0.7}deg)`, offset: 0.25 },
      { transform: `translate(${distance * 0.5}px, 5px) rotate(${tilt}deg)`, offset: 0.5 },
      { transform: `translate(${distance * 0.75}px, -13px) rotate(${tilt * 0.75}deg)`, offset: 0.75 },
      { transform: `translate(${distance}px, 0) rotate(-14deg)`, offset: 1 },
    ], { duration: 760, easing: 'ease-in-out' });
    this.swimAnimation = animation;
    await animation.finished.catch(() => undefined);
    if (this.heroEl !== diver) return;
    // 游到位后落回目标位置，交还给 CSS 的持续游动动画
    diver.style.left = `${target}%`;
    animation.cancel();
    if (this.swimAnimation === animation) this.swimAnimation = null;
    this.setRabbitMood('idle');
  }

  async onFinish(total: number): Promise<void> {
    this.setRabbitMood('happy');
    await this.onCorrect(total + 1);
    if (this.chestEl) {
      this.chestEl.innerHTML = chestSvg(true);
      this.chestEl.classList.add('is-open');
    }
    this.celebrate();
  }

  celebrate(): void {
    const count = this.reducedMotion ? 6 : 18;
    for (let index = 0; index < count; index += 1) {
      const particle = document.createElement('div');
      particle.className = 'ocean-particle';
      particle.innerHTML = starSvg(true);
      particle.style.left = `${50 + Math.random() * 40}%`;
      particle.style.top = `${30 + Math.random() * 25}%`;
      particle.style.setProperty('--dx', `${(Math.random() - 0.5) * 260}px`);
      particle.style.setProperty('--dy', `${-70 - Math.random() * 140}px`);
      particle.style.animationDelay = `${Math.random() * 0.3}s`;
      particle.addEventListener('animationend', () => particle.remove(), { once: true });
      this.container.appendChild(particle);
      this.particles.push(particle);
    }
  }

  dispose(): void {
    if (this.bubbleTimer !== null) {
      clearInterval(this.bubbleTimer);
      this.bubbleTimer = null;
    }
    for (const particle of this.particles) particle.remove();
    this.particles = [];
    for (const bubble of this.trailBubbles) bubble.remove();
    this.trailBubbles = [];
    if (this.bubblesEl) this.bubblesEl.innerHTML = '';
    if (this.swimAnimation) {
      this.swimAnimation.cancel();
      this.swimAnimation = null;
    }
    if (this.heroEl) this.heroEl.getAnimations().forEach((animation) => animation.cancel());
    this.heroEl = null;
    this.chestEl = null;
    this.animalsEl = null;
    this.bubblesEl = null;
  }
}
