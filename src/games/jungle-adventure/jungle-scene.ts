import { animalSvg, chestSvg, girlSvg, rabbitSvg, starSvg } from '../../art/svg';
import { jungleBackgroundSvg } from '../../art/jungle-art';
import type { AnimalId, FruitId, Outfit, RabbitStyle } from '../../core/types';
import { MAX_CHEERING_ANIMALS } from '../../services/customization';
import { JUNGLE_REGIONS } from './jungleConfig';
import type { RabbitMood, SceneController, SceneOptions } from '../types';

/** 丛林答题场景：探险小女孩穿过对应区域的丛林插画走向宝藏，答对时前进 */
export class JungleScene implements SceneController {
  private readonly container: HTMLElement;
  private readonly questionCount: number;
  private readonly reducedMotion: boolean;
  private readonly region: number;
  private readonly cheeringAnimals: AnimalId[];
  private readonly outfit: Outfit;
  private readonly style: RabbitStyle;
  private readonly tint: FruitId | null;
  private girlEl: HTMLElement | null = null;
  private chestEl: HTMLElement | null = null;
  private animalsEl: HTMLElement | null = null;
  private particles: HTMLElement[] = [];
  private currentStep = 0;

  constructor(container: HTMLElement, questionCount: number, options: SceneOptions) {
    this.container = container;
    this.questionCount = questionCount;
    this.reducedMotion = options.reducedMotion;
    this.region = Math.min(5, Math.max(1, options.jungleRegion ?? 1));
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
    this.container.classList.add('jungle-scene', 'jungle-scene-photo');
    this.container.classList.toggle('reduced-motion', this.reducedMotion);
    const regionDef = JUNGLE_REGIONS[this.region - 1];
    this.container.innerHTML = `
      <div class="jungle-scene-bg">
        <div class="jungle-scene-bg-fallback">${jungleBackgroundSvg(regionDef.sky, regionDef.leaf, regionDef.ground)}</div>
        <img src="${regionDef.image}" alt="${regionDef.name}" onerror="this.style.display='none'">
      </div>
      <div class="jungle-title-badge">🌴 丛林探险</div>
      <div class="jungle-animals"></div>
      <div class="jungle-explorer-girl">${this.heroSvg('idle')}</div>
      <div class="jungle-chest">${chestSvg(false)}</div>
      <div class="jungle-flag">宝藏就在前面！</div>
    `;
    this.girlEl = this.container.querySelector('.jungle-explorer-girl');
    this.chestEl = this.container.querySelector('.jungle-chest');
    this.animalsEl = this.container.querySelector('.jungle-animals');
    for (const animal of this.cheeringAnimals) this.appendAnimal(animal, false);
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
    if (!this.girlEl) return;
    const still = mood === 'idle' ? 'idle' : mood;
    this.girlEl.innerHTML = this.heroSvg(still);
  }

  async onCorrect(step: number): Promise<void> {
    const girl = this.girlEl;
    if (!girl) return;
    const target = this.targetLeft(step);
    const from = this.targetLeft(this.currentStep);
    const distance = ((target - from) / 100) * this.container.clientWidth;
    this.currentStep = step;
    girl.style.left = `${target}%`;
    if (this.reducedMotion || Math.abs(distance) < 2) return;
    this.setRabbitMood('jump');
    const animation = girl.animate([
      { transform: 'translateY(0) rotate(0deg)' },
      { transform: `translate(${distance * 0.4}px, -24px) rotate(-6deg)`, offset: 0.4 },
      { transform: `translate(${distance * 0.7}px, -32px) rotate(5deg)`, offset: 0.7 },
      { transform: `translate(${distance}px, 0) rotate(0deg)` },
    ], { duration: 620, easing: 'ease-in-out' });
    await animation.finished.catch(() => undefined);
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
      particle.className = 'jungle-particle';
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
    for (const particle of this.particles) particle.remove();
    this.particles = [];
    if (this.girlEl) this.girlEl.getAnimations().forEach((animation) => animation.cancel());
    this.girlEl = null;
    this.chestEl = null;
    this.animalsEl = null;
  }
}
