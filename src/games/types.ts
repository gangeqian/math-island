import type { AnimalId, FruitId, Outfit, RabbitStyle } from '../core/types';
import type { SceneId } from './beach-treasure/types';
import { RiverScene } from './river-crossing/river-scene';
import { BeachScene } from './beach-treasure/beach-scene';
import { JungleScene } from './jungle-adventure/jungle-scene';
import { OceanScene } from './ocean-adventure/ocean-scene';

export type { SceneId };

export type RabbitMood = 'idle' | 'jump' | 'happy';

export interface SceneOptions {
  reducedMotion: boolean;
  outfit: Outfit;
  style: RabbitStyle;
  tint: FruitId | null;
  cheeringAnimals: AnimalId[];
  /** 丛林答题场景所属区域（1~5），决定背景插画 */
  jungleRegion?: number;
}


/**
 * 所有游戏场景的统一协议。GameManager 只依赖这个接口，
 * 数字过河与沙滩挖宝各自实现，答题/奖励/存档流程不感知具体场景。
 */
export interface SceneController {
  /** 答对一题后的前进表现 */
  onCorrect(step: number): Promise<void>;
  /** 通关庆祝表现 */
  onFinish(total: number): Promise<void>;
  addAnimal(id: AnimalId): void;
  setRabbitMood(mood: RabbitMood): void;
  celebrate(): void;
  dispose(): void;
}

export function createScene(
  sceneId: SceneId,
  container: HTMLElement,
  questionCount: number,
  options: SceneOptions,
): SceneController {
  if (sceneId === 'jungle') return new JungleScene(container, questionCount, options);
  if (sceneId === 'ocean') return new OceanScene(container, questionCount, options);
  return sceneId === 'beach'
    ? new BeachScene(container, questionCount, options)
    : new RiverScene(container, questionCount, options);
}
