import { animalSvg, rabbitSvg, starSvg } from '../../art/svg';
import { jungleBackgroundSvg } from '../../art/jungle-art';
import type { AnimalId } from '../../core/types';
import { MAX_CHEERING_ANIMALS } from '../../services/customization';
import type { RabbitMood, SceneController, SceneOptions } from '../types';

/** 丛林答题场景：兔子穿过丛林走向宝藏，答对时向前跳跃 */
export class JungleScene implements SceneController {
  private readonly container: HTMLElement;
  private readonly questionCount: number;
  private readonly reducedMotion: boolean;
  private readonly outfit: SceneOptions['outfit'];
  private readonly style: SceneOptions['style'];
  private readonly tint: SceneOptions['tint'];
  private readonly cheeringAnimals: AnimalId[];
  private rabbitEl: HTMLElement | null = null;
  private chestEl: HTMLElement | null = null;
  private animalsEl: HTMLElement | null = null;
  private particles: HTMLElement[] = [];
  private currentStep = 0;

  constructor(container: HTMLElement, questionCount: number, options: SceneOptions) {
    this.container = container;
    this.questionCount = questionCount;
    this.reducedMotion = options.reducedMotion;
    this.outfit = options.outfit;
    this.style = options.style;
    this.tint = options.tint;
    this.cheeringAnimals = options.cheeringAnimals;
    this.render();
  }

  private targetLeft(step: number): number {
    if (step > this.questionCount) return 82;
    return Math.min(78, 12 + step * (66 / Math.max(1, this.questionCount)));
  }

  private render(): void {
    this.container.classList.add('jungle-scene');
    this.container.classList.toggle('reduced-motion', this.reducedMotion);
    this.container.innerHTML = `
      ${jungleBackgroundSvg()}
      <div class="jungle-title-badge">🌴 丛林探险</div>
      <div class="jungle-animals"></div>
      <div class="jungle-rabbit scene-rabbit">${rabbitSvg('idle', this.outfit, this.style, this.tint)}</div>
      <div class="jungle-chest">🎁</div>
      <div class="jungle-flag">宝藏就在前面！</div>
    `;
    this.rabbitEl = this.container.querySelector('.jungle-rabbit');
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

  setRabbitMood(mood: RabbitMood): void {
    if (!this.rabbitEl) return;
    this.rabbitEl.innerHTML = rabbitSvg(mood, this.outfit, this.style, this.tint);
  }

  async onCorrect(step: number): Promise<void> {
    const rabbit = this.rabbitEl;
    if (!rabbit) return;
    const target = this.targetLeft(step);
    const from = this.targetLeft(this.currentStep);
    const distance = ((target - from) / 100) * this.container.clientWidth;
    this.currentStep = step;
    rabbit.style.left = `${target}%`;
    if (this.reducedMotion || Math.abs(distance) < 2) return;
    this.setRabbitMood('jump');
    const animation = rabbit.animate([
      { transform: 'translateY(0) rotate(0deg)' },
      { transform: `translate(${distance * 0.4}px, -32px) rotate(-8deg)`, offset: 0.4 },
      { transform: `translate(${distance * 0.7}px, -44px) rotate(6deg)`, offset: 0.7 },
      { transform: `translate(${distance}px, 0) rotate(0deg)` },
    ], { duration: 620, easing: 'ease-in-out' });
    await animation.finished.catch(() => undefined);
    this.setRabbitMood('idle');
  }

  async onFinish(total: number): Promise<void> {
    this.setRabbitMood('happy');
    await this.onCorrect(total + 1);
    if (this.chestEl) this.chestEl.classList.add('is-open');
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
    if (this.rabbitEl) this.rabbitEl.getAnimations().forEach((animation) => animation.cancel());
    this.rabbitEl = null;
    this.chestEl = null;
    this.animalsEl = null;
  }
}
