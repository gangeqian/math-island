import { animalSvg, beachBackgroundSvg, chestSvg, palmTreeSvg, rabbitSvg, starSvg } from '../../art/svg';
import type { AnimalId } from '../../core/types';
import { MAX_CHEERING_ANIMALS } from '../../services/customization';
import type { RabbitMood, SceneController, SceneOptions } from '../types';

/** 沙滩答题场景：兔子沿着海岸走向宝箱，答对时挥动小铲子前进 */
export class BeachScene implements SceneController {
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
    this.container.classList.add('beach-scene');
    this.container.classList.toggle('reduced-motion', this.reducedMotion);
    this.container.innerHTML = `
      ${beachBackgroundSvg()}
      <div class="beach-palm beach-palm-left">${palmTreeSvg(0)}</div>
      <div class="beach-palm beach-palm-right">${palmTreeSvg(1)}</div>
      <div class="beach-title-badge">🏖️ 沙滩挖宝</div>
      <div class="beach-animals"></div>
      <div class="beach-rabbit scene-rabbit">${rabbitSvg('idle', this.outfit, this.style, this.tint)}</div>
      <div class="beach-rabbit-shovel">🪏</div>
      <div class="beach-chest">${chestSvg(false)}</div>
      <div class="beach-flag">宝藏就在前面！</div>
    `;
    this.rabbitEl = this.container.querySelector('.beach-rabbit');
    this.chestEl = this.container.querySelector('.beach-chest');
    this.animalsEl = this.container.querySelector('.beach-animals');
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
    const shovel = this.container.querySelector<HTMLElement>('.beach-rabbit-shovel');
    shovel?.classList.add('is-digging');
    const animation = rabbit.animate([
      { transform: 'translateY(0) rotate(0deg)' },
      { transform: `translate(${distance * 0.4}px, -34px) rotate(-8deg)`, offset: 0.4 },
      { transform: `translate(${distance * 0.7}px, -48px) rotate(6deg)`, offset: 0.7 },
      { transform: `translate(${distance}px, 0) rotate(0deg)` },
    ], { duration: 620, easing: 'ease-in-out' });
    await animation.finished.catch(() => undefined);
    shovel?.classList.remove('is-digging');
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
      particle.className = 'beach-particle';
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
