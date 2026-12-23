import { fruitSvg, rabbitEatingSvg, starSvg } from '../art/svg';
import type { AnimalId, FruitId, LearningRecord } from '../core/types';
import { animalById, fruitById } from '../services/customization';
import type { EatFruitResult } from '../services/customization';

export interface FruitEatingHandlers {
  onDone: () => void;
  onRestore: () => void;
}

/**
 * 吃水果动图页：兔子张嘴吃下水果、星星闪光，展示聪明值提升与新朋友解锁。
 * animation 由 CSS 驱动，reduced-motion 下静态呈现。
 */
export function renderFruitEating(
  record: LearningRecord,
  fruit: FruitId,
  result: EatFruitResult,
  handlers: FruitEatingHandlers,
): HTMLElement {
  const section = document.createElement('section');
  section.className = 'page page-fruit-eating';
  const def = fruitById(fruit);
  const animal: AnimalId | null = result.animalUnlocked;
  const unlockLine = animal
    ? `<div class="eat-unlock">还认识了新朋友 ${animalById(animal).name}！</div>`
    : '';
  const titleLine = result.titleChanged
    ? `<div class="eat-title-up">聪明称号升级啦：${result.title}</div>`
    : '';
  // 被水果染过色才给"变回原来的样子"的入口
  const restoreLine = record.rabbitTint
    ? '<button class="btn btn-secondary eat-restore" type="button" data-action="restore">变回原来的样子</button>'
    : '';

  section.innerHTML = `
    <div class="eat-card">
      <h2>啊呜，真好吃！</h2>
      <p class="eat-subtitle">小兔子吃了${def.name}，身上变成${def.name}的颜色，更聪明啦</p>
      <div class="eat-stage">
        <div class="eat-rabbit-wrap">${rabbitEatingSvg(record.rabbitStyle, fruit)}</div>
        <div class="eat-fruit-float">${fruitSvg(fruit)}</div>
        <div class="eat-stars">${starSvg(true)}${starSvg(true)}${starSvg(true)}</div>
      </div>
      <div class="eat-smart">
        <span>现在聪明值 <strong>${record.eatenFruitCount}</strong></span>
        <span class="eat-title-badge">${result.title}</span>
      </div>
      ${titleLine}
      ${unlockLine}
      ${restoreLine}
      <button class="btn btn-primary eat-done" type="button" data-action="done">好耶！</button>
    </div>
  `;

  section.querySelector('[data-action="done"]')?.addEventListener('click', handlers.onDone);
  section.querySelector('[data-action="restore"]')?.addEventListener('click', handlers.onRestore);
  return section;
}
