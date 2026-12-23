import type {
  AnimalId,
  DifficultyLevel,
  FruitId,
  LearningRecord,
  RabbitStyle,
  RewardSnapshot,
} from '../core/types';
import { ALL_KNOWLEDGE_POINTS } from '../math/statistics';
import { CARROTS_PER_CHEST } from './chest';
import { ALL_STYLES, ANIMALS, FRUITS, MAX_CHEERING_ANIMALS, isBasicStyle } from './customization';
import { createEmptyBeachProgress, sanitizeBeachProgress } from '../games/beach-treasure/progress';
import { createEmptyJungleProgress, sanitizeJungleProgress } from '../games/jungle-adventure/progress';
import { createEmptyOceanProgress, sanitizeOceanProgress } from '../games/ocean-adventure/progress';

const STORAGE_KEY = 'number-adventure-save';
/** V1.29.0 存档版本。新增海底探险场景、题量与进度，迁移时补默认值。 */
export const SAVE_VERSION = 14;

export function createEmptyRecord(): LearningRecord {
  const knowledgeStats = {} as LearningRecord['knowledgeStats'];
  for (const point of ALL_KNOWLEDGE_POINTS) {
    knowledgeStats[point] = { total: 0, firstTryCorrect: 0 };
  }
  return {
    version: SAVE_VERSION,
    totalCoins: 0,
    totalCarrots: 0,
    lifetimeCarrots: 0,
    openedChests: 0,
    rabbitStyle: 'snow',
    unlockedStyles: [],
    outfit: {},
    ownedAccessories: [],
    unlockedAnimals: [],
    cheeringAnimals: [],
    correctStreak: 0,
    rabbitTint: null,
    fruitCollection: {},
    eatenFruitCount: 0,
    rewardSnapshots: [],
    lastChallengeId: '',
    totalActiveAnswerMs: 0,
    validSubmissionCount: 0,
    levelRestarts: 0,
    completedLevels: [],
    bestStars: {},
    currentDifficulty: 1 as DifficultyLevel,
    questionCount: 10,
    beachQuestionCount: 10,
    jungleQuestionCount: 10,
    oceanQuestionCount: 10,
    starBalance: 0,
    // 倒计时默认关闭，家长可在选关页开启
    timerEnabled: false,
    soundEnabled: true,
    reducedMotion: false,
    totalQuestions: 0,
    totalFirstTryCorrect: 0,
    totalWrong: 0,
    totalDurationMs: 0,
    knowledgeStats,
    wrongBook: [],
    lastStudyDate: '',
    beachProgress: createEmptyBeachProgress(),
    jungleProgress: createEmptyJungleProgress(),
    oceanProgress: createEmptyOceanProgress(),
  };
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function safeNumber(value: unknown, fallback = 0): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

function safeSnapshots(value: unknown): RewardSnapshot[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is RewardSnapshot =>
    isPlainObject(item) && typeof item.challengeId === 'string' && typeof item.carrots === 'number',
  ).slice(0, 20);
}

function safeStyle(value: unknown): RabbitStyle {
  return typeof value === 'string' && ALL_STYLES.some((style) => style.id === value)
    ? value as RabbitStyle
    : 'snow';
}

/**
 * 已解锁造型只保留合法的非基本款；基本款恒可用无需入库。
 * 当前正在使用的造型若指向购买款，即使解锁列表缺失也要补齐，避免出现看得见用不了的状态。
 */
function safeUnlockedStyles(value: unknown, currentStyle: RabbitStyle): RabbitStyle[] {
  const list: RabbitStyle[] = [];
  if (Array.isArray(value)) {
    for (const id of value) {
      if (typeof id !== 'string') continue;
      if (!ALL_STYLES.some((style) => style.id === id)) continue;
      if (isBasicStyle(id as RabbitStyle)) continue;
      if (!list.includes(id as RabbitStyle)) list.push(id as RabbitStyle);
    }
  }
  if (!isBasicStyle(currentStyle) && !list.includes(currentStyle)) list.push(currentStyle);
  return list;
}

function safeAnimals(value: unknown): AnimalId[] {
  if (!Array.isArray(value)) return [];
  const valid = new Set(ANIMALS.map((animal) => animal.id));
  return value.filter((id): id is AnimalId => typeof id === 'string' && valid.has(id as AnimalId));
}

/** 河边队列最多保留 20 只；旧档没有队列时用已认识动物回填 */
function safeCheeringAnimals(value: unknown, fallback: AnimalId[]): AnimalId[] {
  if (!Array.isArray(value)) return fallback.slice(0, MAX_CHEERING_ANIMALS);
  const valid = new Set(ANIMALS.map((animal) => animal.id));
  return value
    .filter((id): id is AnimalId => typeof id === 'string' && valid.has(id as AnimalId))
    .slice(0, MAX_CHEERING_ANIMALS);
}

function safeFruitId(value: unknown): FruitId | null {
  return typeof value === 'string' && FRUITS.some((fruit) => fruit.id === value)
    ? value as FruitId
    : null;
}

function safeFruitCollection(value: unknown): Partial<Record<FruitId, number>> {
  if (!isPlainObject(value)) return {};
  const collection: Partial<Record<FruitId, number>> = {};
  for (const fruit of FRUITS) {
    const count = value[fruit.id];
    if (typeof count === 'number' && Number.isFinite(count) && count > 0) {
      collection[fruit.id] = Math.floor(count);
    }
  }
  return collection;
}

/**
 * 迁移规则：
 * - 任何旧版本的胡萝卜、金币、已完成关卡都原样保留。
 * - V1.1 的蝴蝶皮肤数据不展示、不补发，饰品库存与穿戴从空开始。
 * - V1.2 的宝箱、已拥有饰品、穿戴、奖励快照全部保留。V1.2 存档版本号也是 1，
 *   因此用「是否含宝箱字段」判别，而不是单看版本号，避免误删历史资产。
 * - 新字段缺失一律回落安全默认值，不重算历史奖励。
 */
export function migrateRecord(parsed: Record<string, unknown>): LearningRecord {
  const empty = createEmptyRecord();
  const hasChestData = 'openedChests' in parsed || 'outfit' in parsed ||
    'ownedAccessories' in parsed || 'rewardSnapshots' in parsed;
  const knowledgeStats = { ...empty.knowledgeStats };
  if (isPlainObject(parsed.knowledgeStats)) {
    for (const point of ALL_KNOWLEDGE_POINTS) {
      const stat = parsed.knowledgeStats[point];
      if (isPlainObject(stat)) {
        knowledgeStats[point] = {
          total: safeNumber(stat.total),
          firstTryCorrect: safeNumber(stat.firstTryCorrect),
        };
      }
    }
  }
  const totalCarrots = safeNumber(parsed.totalCarrots);
  // V1.2 及以后才有宝箱概念；旧版本没有字段时保持 0，不按历史胡萝卜补发
  const openedChests = hasChestData ? Math.max(0, Math.floor(safeNumber(parsed.openedChests))) : 0;
  /*
   * 宝箱自 V1.12.0 起按当前余额 totalCarrots 兑换，lifetimeCarrots 只作为「历史累计获得」统计保留，
   * 不再参与宝箱判定。迁移仍给它设两条下界（不低于余额、不低于已开箱数 × 每箱数量），
   * 让旧档的累计统计保持合理，同时不误伤正常存档。
   */
  const savedLifetime = typeof parsed.lifetimeCarrots === 'number' && Number.isFinite(parsed.lifetimeCarrots)
    ? Math.max(0, parsed.lifetimeCarrots)
    : totalCarrots;
  const lifetimeCarrots = Math.max(savedLifetime, totalCarrots, openedChests * CARROTS_PER_CHEST);
  return {
    ...empty,
    version: SAVE_VERSION,
    totalCoins: safeNumber(parsed.totalCoins),
    totalCarrots,
    lifetimeCarrots,
    openedChests,
    rabbitStyle: safeStyle(parsed.rabbitStyle),
    unlockedStyles: safeUnlockedStyles(parsed.unlockedStyles, safeStyle(parsed.rabbitStyle)),
    outfit: hasChestData && isPlainObject(parsed.outfit) ? (parsed.outfit as LearningRecord['outfit']) : {},
    ownedAccessories: hasChestData && Array.isArray(parsed.ownedAccessories)
      ? (parsed.ownedAccessories as LearningRecord['ownedAccessories'])
      : [],
    unlockedAnimals: safeAnimals(parsed.unlockedAnimals),
    cheeringAnimals: safeCheeringAnimals(parsed.cheeringAnimals, safeAnimals(parsed.unlockedAnimals)),
    correctStreak: Math.max(0, Math.floor(safeNumber(parsed.correctStreak))),
    rabbitTint: safeFruitId(parsed.rabbitTint),
    fruitCollection: safeFruitCollection(parsed.fruitCollection),
    eatenFruitCount: Math.max(0, Math.floor(safeNumber(parsed.eatenFruitCount))),
    rewardSnapshots: hasChestData ? safeSnapshots(parsed.rewardSnapshots) : [],
    lastChallengeId: typeof parsed.lastChallengeId === 'string' ? parsed.lastChallengeId : '',
    totalActiveAnswerMs: safeNumber(parsed.totalActiveAnswerMs),
    validSubmissionCount: Math.max(0, Math.floor(safeNumber(parsed.validSubmissionCount))),
    levelRestarts: Math.max(0, Math.floor(safeNumber(parsed.levelRestarts))),
    completedLevels: Array.isArray(parsed.completedLevels)
      ? parsed.completedLevels.filter((item): item is string => typeof item === 'string')
      : [],
    bestStars: isPlainObject(parsed.bestStars)
      ? (parsed.bestStars as LearningRecord['bestStars'])
      : {},
    currentDifficulty: (Math.min(8, Math.max(1, Math.floor(safeNumber(parsed.currentDifficulty, 1))) || 1)) as DifficultyLevel,
    questionCount: parsed.questionCount === 5 ? 5 : 10,
    beachQuestionCount: parsed.beachQuestionCount === 20 ? 20 : 10,
    jungleQuestionCount: parsed.jungleQuestionCount === 20 ? 20 : 10,
    oceanQuestionCount: parsed.oceanQuestionCount === 20 ? 20 : 10,
    starBalance: Math.max(0, Math.floor(safeNumber(parsed.starBalance))),
    // 旧档没有倒计时字段，迁移后保持默认关闭，不突然给孩子加限时
    timerEnabled: typeof parsed.timerEnabled === 'boolean' ? parsed.timerEnabled : false,
    soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
    reducedMotion: typeof parsed.reducedMotion === 'boolean' ? parsed.reducedMotion : false,
    totalQuestions: Math.max(0, Math.floor(safeNumber(parsed.totalQuestions))),
    totalFirstTryCorrect: Math.max(0, Math.floor(safeNumber(parsed.totalFirstTryCorrect))),
    totalWrong: Math.max(0, Math.floor(safeNumber(parsed.totalWrong))),
    totalDurationMs: Math.max(0, safeNumber(parsed.totalDurationMs)),
    knowledgeStats,
    wrongBook: Array.isArray(parsed.wrongBook)
      ? (parsed.wrongBook as LearningRecord['wrongBook'])
      : [],
    lastStudyDate: typeof parsed.lastStudyDate === 'string' ? parsed.lastStudyDate : '',
    beachProgress: sanitizeBeachProgress(parsed.beachProgress),
    jungleProgress: sanitizeJungleProgress(parsed.jungleProgress),
    oceanProgress: sanitizeOceanProgress(parsed.oceanProgress),
  };
}

export function loadRecord(): LearningRecord {
  const empty = createEmptyRecord();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return empty;
    const parsed: unknown = JSON.parse(raw);
    if (!isPlainObject(parsed)) return empty;
    const version = safeNumber(parsed.version, 0);
    // 版本号必须有意义，且不能来自未来版本
    if (version < 1 || version > SAVE_VERSION) return empty;
    return migrateRecord(parsed);
  } catch {
    return empty;
  }
}

export function saveRecord(record: LearningRecord): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    return true;
  } catch {
    return false;
  }
}

/** 存档码前缀，便于识别与版本兼容 */
const SAVE_CODE_PREFIX = 'SM';
/** 存档码格式版本，独立于存档结构版本 */
const SAVE_CODE_FORMAT = 1;

/**
 * 把存档编码成可复制的文本码，用于在不同浏览器间搬迁。
 * 结构：前缀 + 格式版本 + 校验和 + base64 负载，全部为 ASCII，方便微信转发与粘贴。
 * 用 encodeURIComponent 处理中文后再 btoa，兼容任意 Unicode 字段。
 */
export function encodeSaveCode(record: LearningRecord): string {
  const payload = JSON.stringify(record);
  // 逐字节做简单求和校验，防止粘贴时漏字符或篡改
  let checksum = 0;
  for (let i = 0; i < payload.length; i += 1) {
    checksum = (checksum * 31 + payload.charCodeAt(i)) >>> 0;
  }
  const encoded = btoa(unescape(encodeURIComponent(payload)));
  return `${SAVE_CODE_PREFIX}${SAVE_CODE_FORMAT}.${checksum.toString(36)}.${encoded}`;
}

export interface DecodeSaveCodeResult {
  record: LearningRecord | null;
  error?: string;
}

/**
 * 解析存档码。校验格式、校验和与内容结构，最后复用 migrateRecord 兜底。
 * 任何异常都返回带错误说明的空结果，不抛错、不写入本地存档。
 */
export function decodeSaveCode(code: string): DecodeSaveCodeResult {
  const trimmed = code.trim();
  if (!trimmed) return { record: null, error: '存档码是空的' };
  const parts = trimmed.split('.');
  if (parts.length !== 3 || !parts[0].startsWith(SAVE_CODE_PREFIX)) {
    return { record: null, error: '存档码格式不对，请复制完整的一段' };
  }
  const format = Number(parts[0].slice(SAVE_CODE_PREFIX.length));
  if (!Number.isFinite(format) || format !== SAVE_CODE_FORMAT) {
    return { record: null, error: '存档码版本不支持，请从最新版游戏导出' };
  }
  let payload: string;
  try {
    payload = decodeURIComponent(escape(atob(parts[2])));
  } catch {
    return { record: null, error: '存档码内容损坏，请检查是否复制完整' };
  }
  let checksum = 0;
  for (let i = 0; i < payload.length; i += 1) {
    checksum = (checksum * 31 + payload.charCodeAt(i)) >>> 0;
  }
  if (checksum.toString(36) !== parts[1]) {
    return { record: null, error: '存档码校验失败，可能少了字符或多了空格' };
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(payload);
  } catch {
    return { record: null, error: '存档码内容无法解析' };
  }
  if (!isPlainObject(parsed)) {
    return { record: null, error: '存档码内容不是有效存档' };
  }
  const version = safeNumber(parsed.version, 0);
  if (version < 1 || version > SAVE_VERSION) {
    return { record: null, error: '存档码来自不兼容的游戏版本' };
  }
  return { record: migrateRecord(parsed) };
}

/** 彻底清空存档 */
export function clearRecord(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // 存储不可用时无需处理
  }
}

/**
 * 清除学习记录但保留资产：金币、胡萝卜、宝箱、饰品与当前穿戴。
 * 学习进度、统计、错题与奖励快照清空。
 */
export function clearLearningProgress(record: LearningRecord): LearningRecord {
  const fresh = createEmptyRecord();
  return {
    ...record,
    version: SAVE_VERSION,
    completedLevels: [],
    bestStars: {},
    totalQuestions: 0,
    totalFirstTryCorrect: 0,
    totalWrong: 0,
    totalDurationMs: 0,
    totalActiveAnswerMs: 0,
    validSubmissionCount: 0,
    levelRestarts: 0,
    correctStreak: 0,
    knowledgeStats: fresh.knowledgeStats,
    wrongBook: [],
    rewardSnapshots: [],
    lastChallengeId: '',
    lastStudyDate: '',
    // 沙滩/丛林/海底进度属于学习记录，清空；金币/胡萝卜/装扮等共享资产保留
    beachProgress: fresh.beachProgress,
    jungleProgress: fresh.jungleProgress,
    oceanProgress: fresh.oceanProgress,
  };
}
