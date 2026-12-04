import { animalSvg, chestSvg, cloudSvg, flowerSvg, rabbitSvg, stoneSvg, starSvg, treeSvg } from '../../art/svg';
import type { AnimalId, FruitId, Outfit, RabbitStyle } from '../../core/types';
import { MAX_CHEERING_ANIMALS } from '../../services/customization';
import type { RabbitMood, SceneController, SceneOptions } from '../types';

export class RiverScene implements SceneController {
  private readonly container: HTMLElement;
  private readonly stoneCount: number;
  private readonly reducedMotion: boolean;
  private readonly outfit: Outfit;
  private readonly style: RabbitStyle;
  private readonly tint: FruitId | null;
  private readonly cheeringAnimals: AnimalId[];
  private rabbitEl: HTMLElement | null = null;
  private chestEl: HTMLElement | null = null;
  private animalsEl: HTMLElement | null = null;
  private particles: HTMLElement[] = [];
  private currentStep = 0;

  constructor(container: HTMLElement, stoneCount: number, options: SceneOptions) {
    this.container = container;
    this.stoneCount = stoneCount;
    this.reducedMotion = options.reducedMotion;
    this.outfit = options.outfit;
    this.style = options.style;
    this.tint = options.tint;
    this.cheeringAnimals = options.cheeringAnimals;
    this.render();
  }

  /** 按登场数量排版：三只以内保持大个子，多只时缩小分两排站满河岸 */
  private layoutAnimals(): void {
    if (!this.animalsEl) return;
    const nodes = Array.from(this.animalsEl.querySelectorAll<HTMLElement>('.scene-animal'));
    const crowded = nodes.length > 3;
    nodes.forEach((node, index) => {
      if (crowded) {
        // 两排错位站立，避免上下两排叠在一起看不清
        node.style.left = `${2 + (index % 10) * 9.4 + (index >= 10 ? 4.7 : 0)}%`;
        node.style.right = 'auto';
        node.style.bottom = `${index < 10 ? 3 : 16}%`;
        node.style.width = 'clamp(24px, 2.8vw, 38px)';
        node.style.animationDelay = `${(index % 5) * 0.2}s`;
      } else {
        node.style.left = '';
        node.style.right = '';
        node.style.bottom = '';
        node.style.width = '';
        node.style.animationDelay = '';
      }
    });
  }

  private stoneLeft(index: number): number {
    return 18 + (index / (this.stoneCount + 1)) * 64;
  }

  private background(): string {
    return `
      <svg class="scene-bg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#8ED8F8"/><stop offset="100%" stop-color="#DCF4FF"/>
          </linearGradient>
          <linearGradient id="waterG" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#69C4EE"/><stop offset="100%" stop-color="#2B8CCB"/>
          </linearGradient>
          <linearGradient id="grassG" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#8BD66A"/><stop offset="100%" stop-color="#54A83F"/>
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="1200" height="520" fill="url(#skyG)"/>
        <circle cx="1050" cy="86" r="48" fill="#FFDE6B"/>
        <g stroke="#FFDE6B" stroke-width="6" stroke-linecap="round" opacity="0.7">
          <path d="M1050 20 L1050 4 M1050 168 L1050 152 M984 86 L968 86 M1132 86 L1116 86 M1004 40 L992 28 M1096 132 L1108 144 M1096 40 L1108 28 M1004 132 L992 144"/>
        </g>
        <g class="scene-clouds">
          <g class="cloud cloud-a"><ellipse cx="120" cy="96" rx="54" ry="26" fill="#FFF"/><ellipse cx="166" cy="82" rx="40" ry="32" fill="#FFF"/><ellipse cx="206" cy="100" rx="38" ry="22" fill="#FFF"/></g>
          <g class="cloud cloud-b"><ellipse cx="430" cy="66" rx="44" ry="22" fill="#FFF" opacity="0.9"/><ellipse cx="466" cy="56" rx="32" ry="26" fill="#FFF" opacity="0.9"/></g>
          <g class="cloud cloud-c"><ellipse cx="740" cy="104" rx="50" ry="24" fill="#FFF" opacity="0.85"/><ellipse cx="780" cy="90" rx="36" ry="28" fill="#FFF" opacity="0.85"/></g>
        </g>
        <path d="M0 250 Q160 180 320 244 Q480 300 640 234 Q820 166 1000 240 Q1100 280 1200 244 L1200 520 L0 520 Z" fill="#A7D98C" opacity="0.75"/>
        <path d="M0 292 Q200 250 420 292 Q640 330 860 286 Q1040 248 1200 290 L1200 520 L0 520 Z" fill="#7FC868"/>
        <path d="M0 330 Q220 300 440 332 Q660 364 880 326 Q1060 296 1200 330 L1200 520 L0 520 Z" fill="url(#grassG)"/>
        <rect x="0" y="352" width="1200" height="168" fill="url(#waterG)"/>
        <g class="scene-waves" fill="none" stroke="#B7EBFF" stroke-width="4" stroke-linecap="round" opacity="0.65">
          <path d="M40 390 q22 -12 44 0 q22 12 44 0 M260 430 q22 -12 44 0 q22 12 44 0 M540 380 q22 -12 44 0 q22 12 44 0 M820 440 q22 -12 44 0 q22 12 44 0 M1020 392 q22 -12 44 0 q22 12 44 0"/>
          <path d="M140 470 q22 -12 44 0 q22 12 44 0 M420 480 q22 -12 44 0 q22 12 44 0 M700 470 q22 -12 44 0 q22 12 44 0 M960 478 q22 -12 44 0 q22 12 44 0"/>
        </g>
        <path d="M0 352 Q120 338 210 366 L210 520 L0 520 Z" fill="url(#grassG)"/>
        <path d="M990 358 Q1090 334 1200 352 L1200 520 L990 520 Z" fill="url(#grassG)"/>
        <path d="M0 352 Q120 338 210 366" fill="none" stroke="#3F8E35" stroke-width="4" opacity="0.5"/>
        <path d="M990 358 Q1090 334 1200 352" fill="none" stroke="#3F8E35" stroke-width="4" opacity="0.5"/>
      </svg>
    `;
  }

  private render(): void {
    const stones = Array.from({ length: this.stoneCount }, (_, index) =>
      `<div class="scene-stone stone-${index}" style="left:${this.stoneLeft(index + 1)}%">${stoneSvg(index)}</div>`,
    ).join('');
    // 动物朋友随机分站河两岸加油，手里轮换拿着花朵或星星礼物
    const animals = this.cheeringAnimals.map((id, index) => `
      <div class="scene-animal animal-slot-${index}">${animalSvg(id, index % 2 === 0 ? 'flower' : 'star')}</div>
    `).join('');
    this.container.innerHTML = `
      ${this.background()}
      <div class="scene-trees scene-trees-left">${['0', '1', '2'].map((v) => `<div class="tree-slot">${treeSvg(Number(v))}</div>`).join('')}</div>
      <div class="scene-trees scene-trees-right">${['1', '0', '2'].map((v) => `<div class="tree-slot">${treeSvg(Number(v))}</div>`).join('')}</div>
      <div class="scene-flowers">${['#FF8FA3', '#FFD166', '#B388FF', '#FF8FA3'].map((color) => `<div class="flower-slot">${flowerSvg(color)}</div>`).join('')}</div>
      <div class="scene-animals">${animals}</div>
      ${stones}
      <div class="scene-chest">${chestSvg(false)}</div>
      <div class="scene-rabbit" style="left:7%">${rabbitSvg('idle', this.outfit, this.style, this.tint)}</div>
    `;
    this.rabbitEl = this.container.querySelector('.scene-rabbit');
    this.chestEl = this.container.querySelector('.scene-chest');
    this.animalsEl = this.container.querySelector('.scene-animals');
    this.layoutAnimals();
    this.container.classList.toggle('reduced-motion', this.reducedMotion);
  }

  setRabbitMood(mood: RabbitMood): void {
    if (!this.rabbitEl) return;
    this.rabbitEl.innerHTML = rabbitSvg(mood, this.outfit, this.style, this.tint);
  }

  /** 答题中认识新朋友：立刻站到河边，超过 20 只时最早的一只离开 */
  addAnimal(id: AnimalId): void {
    if (!this.animalsEl) return;
    const existing = Array.from(this.animalsEl.querySelectorAll<HTMLElement>('.scene-animal'));
    if (existing.length >= MAX_CHEERING_ANIMALS) existing[0].remove();
    const element = document.createElement('div');
    element.className = 'scene-animal is-entering';
    element.innerHTML = animalSvg(id, 'star');
    element.addEventListener('animationend', () => element.classList.remove('is-entering'), { once: true });
    this.animalsEl.appendChild(element);
    this.layoutAnimals();
  }

  async jumpTo(step: number): Promise<void> {
    const rabbit = this.rabbitEl;
    if (!rabbit) return;
    const target = step === this.stoneCount + 1 ? 88 : this.stoneLeft(step);
    const from = this.currentStep === 0 ? 7 : this.currentStep === this.stoneCount + 1 ? 88 : this.stoneLeft(this.currentStep);
    const distance = ((target - from) / 100) * this.container.clientWidth;
    this.currentStep = step;

    if (this.reducedMotion || Math.abs(distance) < 2) {
      rabbit.style.left = `${target}%`;
      return;
    }

    this.setRabbitMood('jump');
    const frames = [
      { transform: 'translate(0, 0) rotate(0deg)' },
      { transform: `translate(${distance * 0.35}px, -72px) rotate(-8deg)`, offset: 0.3 },
      { transform: `translate(${distance * 0.55}px, -96px) rotate(0deg)`, offset: 0.52 },
      { transform: `translate(${distance * 0.8}px, -62px) rotate(8deg)`, offset: 0.78 },
      { transform: `translate(${distance}px, 0) rotate(0deg)` },
    ];
    const animation = rabbit.animate(frames, { duration: 700, easing: 'ease-in-out' });
    await animation.finished.catch(() => undefined);
    rabbit.style.left = `${target}%`;
    this.setRabbitMood('idle');
  }

  openChest(): void {
    if (!this.chestEl) return;
    this.chestEl.innerHTML = chestSvg(true);
    this.chestEl.classList.add('is-open');
  }

  celebrate(): void {
    const count = this.reducedMotion ? 6 : 22;
    for (let index = 0; index < count; index += 1) {
      const particle = document.createElement('div');
      particle.className = 'celebration-particle';
      particle.innerHTML = starSvg(true);
      particle.style.left = `${60 + Math.random() * 32}%`;
      particle.style.top = `${30 + Math.random() * 28}%`;
      particle.style.setProperty('--dx', `${(Math.random() - 0.5) * 320}px`);
      particle.style.setProperty('--dy', `${-80 - Math.random() * 160}px`);
      particle.style.animationDelay = `${Math.random() * 0.35}s`;
      this.container.appendChild(particle);
      this.particles.push(particle);
    }
  }

  /** 场景协议：答对一题，兔子向前跳一格 */
  async onCorrect(step: number): Promise<void> {
    await this.jumpTo(step);
  }

  /** 场景协议：通关时兔子到达对岸、打开宝箱并庆祝 */
  async onFinish(total: number): Promise<void> {
    this.setRabbitMood('happy');
    await this.jumpTo(total + 1);
    this.openChest();
    this.celebrate();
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

export function cloudDecorations(): string {
  return `<div class="floating-cloud">${cloudSvg()}</div>`;
}
