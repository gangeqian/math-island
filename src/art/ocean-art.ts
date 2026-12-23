/**
 * 海底探险美术：海底背景、关卡标记、潜水地点、8 种海洋生物与 20 件宝物。
 * 与丛林探险同风格：渐变 + 高光 + 投影，渐变 id 用 uid 避免同页冲突。
 * 全部为原创 SVG，禁止外链图片。
 */
const NS = 'http://www.w3.org/2000/svg';
let seed = 0;
function uid(prefix: string): string {
  seed += 1;
  return `${prefix}${seed}`;
}
function wrap(content: string, viewBox = '0 0 80 80'): string {
  return `<svg xmlns="${NS}" viewBox="${viewBox}" class="treasure-svg" aria-hidden="true">${content}</svg>`;
}
/** 海底沙地投影 */
const SEABED = '<ellipse cx="40" cy="70" rx="24" ry="5" fill="#000" opacity=".08"/>';
function linear(id: string, stops: Array<[number, string]>): string {
  return `<linearGradient id="${id}" x1="0" y1="0" x2="0.3" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
}
function radial(id: string, stops: Array<[number, string]>): string {
  return `<radialGradient id="${id}" cx="34%" cy="28%" r="72%">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</radialGradient>`;
}
const shine = (rx = 8, ry = 4, x = 30, y = 28, rotate = -32): string =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity=".75" transform="rotate(${rotate} ${x} ${y})"/>`;
/** 圆润的珠 / 贝 / 果实类底形 */
function orb(stops: Array<[number, string]>, edge: string, detail = ''): string {
  const g = uid('oo');
  return wrap(`<defs>${radial(g, stops)}</defs>${SEABED}
    <circle cx="40" cy="42" r="28" fill="url(#${g})" stroke="${edge}" stroke-width="2.2"/>
    <circle cx="40" cy="42" r="28" fill="none" stroke="#fff" stroke-width="2" opacity=".35"/>
    ${detail}${shine(10, 5, 29, 29, -35)}`);
}
/** 多面切割宝石 */
function gem(stops: Array<[number, string]>, edge: string): string {
  const g = uid('og');
  return wrap(`<defs>${linear(g, stops)}</defs>${SEABED}
    <path d="M40 8 L70 34 L40 72 L10 34 Z" fill="url(#${g})" stroke="${edge}" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M10 34 L70 34 M40 8 L26 34 L40 72 L54 34 Z" fill="none" stroke="${edge}" stroke-width="1.4" opacity=".55"/>
    <path d="M26 34 L40 8 L54 34" fill="#fff" opacity=".12"/>
    ${shine(7, 3.5, 30, 26, -40)}`);
}
/** 海草/珊瑚/枝状 */
function branch(stops: Array<[number, string]>, edge: string, detail = ''): string {
  const g = uid('ob');
  return wrap(`<defs>${linear(g, stops)}</defs>${SEABED}
    <path d="M40 70 Q36 48 40 26 Q44 48 40 70 Z" fill="url(#${g})" stroke="${edge}" stroke-width="2"/>
    <path d="M40 56 Q24 44 22 26 M40 50 Q56 40 58 24 M40 64 Q28 58 20 48 M40 62 Q54 58 62 48" fill="none" stroke="url(#${g})" stroke-width="7" stroke-linecap="round"/>
    ${detail}${shine(6, 3, 34, 30, -45)}`);
}
/** 圆盘/罗盘/金币 */
function disc(stops: Array<[number, string]>, edge: string, emblem: string): string {
  const g = uid('od');
  return wrap(`<defs>${linear(g, stops)}</defs>${SEABED}
    <circle cx="40" cy="42" r="30" fill="${edge}"/>
    <circle cx="40" cy="42" r="28" fill="url(#${g})" stroke="${edge}" stroke-width="2"/>
    <circle cx="40" cy="42" r="22" fill="none" stroke="${edge}" stroke-width="2.5" opacity=".7"/>
    ${emblem}${shine(11, 5, 28, 30, -35)}`);
}

/** 20 件宝物：每件独立画法/配色，杜绝共用图标 */
export function oceanTreasureArtSvg(art: string): string {
  switch (art) {
    case 'pearl': return orb([[0, '#FFFFFF'], [0.6, '#F2F6FA'], [1, '#C7D6E2']], '#9BB3C4');
    case 'moonPearl': return orb([[0, '#FFFFFF'], [0.5, '#E6EAFF'], [1, '#A9B6D8']], '#7788B8', '<path d="M46 26 A14 14 0 0 0 46 54 A12 12 0 0 1 46 26 Z" fill="#fff" opacity=".6"/>');
    case 'shell': {
      const g = uid('osh');
      return wrap(`<defs>${linear(g, [[0, '#FFE3EC'], [0.5, '#FFB3C6'], [1, '#E8789B']])}</defs>${SEABED}
        <path d="M8 58 Q12 14 40 12 Q68 14 72 58 Z" fill="url(#${g})" stroke="#C8718B" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M40 14 Q32 36 22 56 M40 14 L40 56 M40 14 Q48 36 58 56" fill="none" stroke="#FFF4F7" stroke-width="3" stroke-linecap="round" opacity=".9"/>
        <path d="M6 58 Q40 68 74 58" fill="none" stroke="#C8718B" stroke-width="3" stroke-linecap="round"/>${shine(7, 3.5, 30, 28, -40)}`);
    }
    case 'conch': {
      const g = uid('oco');
      return wrap(`<defs>${linear(g, [[0, '#FFF0DC'], [0.5, '#F3C89A'], [1, '#C88F63']])}</defs>${SEABED}
        <path d="M24 60 Q14 40 26 28 Q40 14 54 28 Q64 40 56 58 Q48 70 24 60 Z" fill="url(#${g})" stroke="#A97452" stroke-width="2.4"/>
        <path d="M26 56 Q34 30 52 30 M30 60 Q38 40 52 38" fill="none" stroke="#E0B48C" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M22 30 Q30 16 44 18" fill="none" stroke="#FFF0DC" stroke-width="3" stroke-linecap="round" opacity=".7"/>${shine(7, 3, 32, 32, -35)}`);
    }
    case 'starfish': {
      const g = uid('ost');
      const pts = Array.from({ length: 10 }, (_, i) => {
        const r = i % 2 === 0 ? 30 : 13;
        const a = -Math.PI / 2 + (i * Math.PI) / 5;
        return `${(40 + Math.cos(a) * r).toFixed(1)} ${(42 + Math.sin(a) * r).toFixed(1)}`;
      }).join(' ');
      return wrap(`<defs>${radial(g, [[0, '#FFD98A'], [0.6, '#F5A623'], [1, '#D97B1A']])}</defs>${SEABED}
        <polygon points="${pts}" fill="url(#${g})" stroke="#B86210" stroke-width="2" stroke-linejoin="round"/>
        <g fill="#FFE0A0" opacity=".7"><circle cx="34" cy="38" r="2"/><circle cx="46" cy="38" r="2"/><circle cx="40" cy="50" r="2"/><circle cx="40" cy="32" r="1.6"/></g>${shine(6, 3, 32, 34, -35)}`);
    }
    case 'seaglass': return gem([[0, '#E8FFF6'], [0.5, '#7FE0C4'], [1, '#2FA98C']], '#1E8168');
    case 'coral': return branch([[0, '#FFD9E8'], [0.5, '#F08FA8'], [1, '#C94F72']], '#A83657', '<circle cx="22" cy="26" r="3" fill="#FFE3EC"/><circle cx="58" cy="24" r="3" fill="#FFE3EC"/>');
    case 'driftwood': {
      const g = uid('odw');
      return wrap(`<defs>${linear(g, [[0, '#D9C3A0'], [1, '#9E7E58']])}</defs>${SEABED}
        <path d="M12 54 Q34 46 66 32 Q70 40 60 48 Q40 60 16 62 Z" fill="url(#${g})" stroke="#7E6240" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M22 56 L28 44 M40 52 L46 42 M54 44 L58 36" stroke="#7E6240" stroke-width="2" opacity=".6"/>
        <path d="M14 54 Q40 42 64 32" fill="none" stroke="#F0DFC4" stroke-width="2.5" opacity=".7"/>${shine(6, 2.5, 30, 48, -20)}`);
    }
    case 'goldenSeahorse': {
      const g = uid('ogs');
      return wrap(`<defs>${linear(g, [[0, '#FFF3B8'], [0.5, '#F2C23F'], [1, '#C1830F']])}</defs>${SEABED}
        <path d="M44 16 Q56 16 56 30 Q56 40 48 44 Q56 52 48 62 Q40 70 32 62" fill="none" stroke="url(#${g})" stroke-width="11" stroke-linecap="round"/>
        <path d="M44 16 L36 10 M56 30 L66 26" stroke="#C1830F" stroke-width="3" stroke-linecap="round"/>
        <circle cx="50" cy="24" r="2.6" fill="#5A3A12"/>${shine(5, 2.5, 44, 34, -45)}`);
    }
    case 'compass': return disc([[0, '#F0E4C0'], [0.5, '#C4A15E'], [1, '#886A34']], '#63502A', '<path d="M40 22 L47 42 L40 62 L33 42 Z" fill="#C4412E"/><path d="M40 22 L33 42 L40 62" fill="#F5F0DC"/><circle cx="40" cy="42" r="3" fill="#63502A"/>');
    case 'bottle': {
      const g = uid('obo');
      return wrap(`<defs>${linear(g, [[0, '#E8FFF6'], [0.5, '#A9E4D2'], [1, '#5FB79C']])}</defs>${SEABED}
        <rect x="30" y="30" width="20" height="34" rx="8" fill="url(#${g})" stroke="#3E8E78" stroke-width="2.4" opacity=".85"/>
        <rect x="34" y="20" width="12" height="10" rx="2" fill="#9C6B3F" stroke="#6E4522" stroke-width="2"/>
        <path d="M34 58 L46 44" stroke="#E8D6A8" stroke-width="4" stroke-linecap="round"/>
        <circle cx="38" cy="52" r="2" fill="#8A5A2A"/>${shine(5, 8, 35, 38, -20)}`);
    }
    case 'amber': return orb([[0, '#FFF3B0'], [0.5, '#F2B73C'], [1, '#C88115']], '#9B6210', '<g stroke="#7A4A12" stroke-width="1.4" fill="none"><path d="M38 32 L38 52 M38 34 L30 28 M38 34 L46 28 M38 44 L30 50 M38 44 L46 50"/><circle cx="38" cy="30" r="3" fill="#7A4A12"/></g>');
    case 'treasureChest': {
      const g = uid('otc');
      return wrap(`<defs>${linear(g, [[0, '#D9A860'], [1, '#8A5A2A']])}</defs>${SEABED}
        <rect x="14" y="38" width="52" height="28" rx="3" fill="url(#${g})" stroke="#6E4520" stroke-width="2.6"/>
        <path d="M14 38 Q40 16 66 38 Z" fill="#B67C3E" stroke="#6E4520" stroke-width="2.6"/>
        <rect x="34" y="42" width="12" height="16" rx="2" fill="#FFD23F" stroke="#9B6510" stroke-width="1.6"/>
        <path d="M20 46 L20 60 M60 46 L60 60" stroke="#E5B65C" stroke-width="3"/>${shine(6, 3, 28, 30, -40)}`);
    }
    case 'anchor': {
      const g = uid('oan');
      return wrap(`<defs>${linear(g, [[0, '#C8D2DC'], [0.5, '#8FA0B0'], [1, '#5A6A7A']])}</defs>${SEABED}
        <g transform="rotate(-20 40 40)">
          <circle cx="40" cy="16" r="8" fill="none" stroke="url(#${g})" stroke-width="6"/>
          <rect x="37" y="22" width="6" height="40" fill="url(#${g})" stroke="#5A6A7A" stroke-width="1.5"/>
          <rect x="24" y="32" width="32" height="6" fill="url(#${g})" stroke="#5A6A7A" stroke-width="1.5"/>
          <path d="M18 48 Q18 68 40 68 Q62 68 62 48" fill="none" stroke="url(#${g})" stroke-width="7" stroke-linecap="round"/>
          <path d="M18 48 L12 42 M62 48 L68 42" stroke="url(#${g})" stroke-width="6" stroke-linecap="round"/>
        </g>${shine(5, 2.5, 32, 30, -40)}`);
    }
    case 'abyssCrystal': return gem([[0, '#DFF6FF'], [0.5, '#4FC4EE'], [1, '#1E6FB8']], '#14558C');
    case 'coralCrown': {
      const g = uid('occ');
      return wrap(`<defs>${linear(g, [[0, '#FFD9E8'], [0.5, '#F08FA8'], [1, '#C94F72']])}</defs>${SEABED}
        <path d="M14 58 L12 22 L28 38 L40 14 L52 38 L68 22 L66 58 Z" fill="url(#${g})" stroke="#A83657" stroke-width="2.5" stroke-linejoin="round"/>
        <rect x="14" y="56" width="52" height="10" rx="3" fill="url(#${g})" stroke="#A83657" stroke-width="2"/>
        <circle cx="40" cy="34" r="4" fill="#FFF0A8"/><circle cx="22" cy="30" r="3" fill="#FFF0A8"/><circle cx="58" cy="30" r="3" fill="#FFF0A8"/>${shine(6, 3, 30, 26, -40)}`);
    }
    case 'trident': {
      const g = uid('otr');
      return wrap(`<defs>${linear(g, [[0, '#FFF6C0'], [0.5, '#F2C23F'], [1, '#C1830F']])}</defs>${SEABED}
        <g transform="rotate(12 40 40)">
          <rect x="37" y="34" width="6" height="36" rx="2" fill="url(#${g})" stroke="#97600B" stroke-width="1.6"/>
          <path d="M24 14 L24 30 Q24 36 30 36 L30 14 M40 10 L40 36 M56 14 L56 30 Q56 36 50 36 L50 14" fill="none" stroke="url(#${g})" stroke-width="5" stroke-linecap="round"/>
          <path d="M24 14 L22 8 M40 10 L40 4 M56 14 L58 8" stroke="url(#${g})" stroke-width="4" stroke-linecap="round"/>
        </g>${shine(5, 2.5, 34, 44, -40)}`);
    }
    case 'mermaidGem': return gem([[0, '#E6FBFF'], [0.5, '#5FE0E8'], [1, '#1E9FB8']], '#147C96');
    case 'krakenEye': return orb([[0, '#E0FFEA'], [0.5, '#5FD68A'], [1, '#1E8A6E']], '#127A62', '<ellipse cx="40" cy="42" rx="12" ry="16" fill="#0E4E42" opacity=".65"/><ellipse cx="40" cy="42" rx="5" ry="9" fill="#081E1A"/><circle cx="36" cy="36" r="3" fill="#fff" opacity=".8"/>');
    case 'abyssScepter': {
      const g = uid('oas');
      return wrap(`<defs>${linear(g, [[0, '#E0D8FF'], [0.5, '#8B7BD8'], [1, '#4A3F9E']])}</defs>${SEABED}
        <rect x="37" y="34" width="6" height="36" rx="2" fill="url(#${g})" stroke="#3A2F86" stroke-width="1.6"/>
        <path d="M40 6 L54 22 L40 38 L26 22 Z" fill="url(#${g})" stroke="#3A2F86" stroke-width="2"/>
        <circle cx="40" cy="22" r="5" fill="#E8DEFF" opacity=".8"/>
        <path d="M40 10 L40 34 M30 22 L50 22" stroke="#E8DEFF" stroke-width="1.6" opacity=".7"/>${shine(5, 2.5, 34, 18, -40)}`);
    }
    default: return orb([[0, '#D9F5FF'], [0.5, '#5FC4EE'], [1, '#1F7FB8']], '#146A9E');
  }
}

/** 8 种海洋生物：可爱卡通造型，各有独立画法与特征 */
export function oceanCreatureArtSvg(id: string): string {
  const eye = (x: number, y: number): string =>
    `<circle cx="${x}" cy="${y}" r="2.6" fill="#3A2E2A"/><circle cx="${x + 0.8}" cy="${y - 0.8}" r="0.9" fill="#fff"/>`;
  if (id === 'clownfish') {
    const g = uid('ocf');
    return wrap(`<defs>${linear(g, [[0, '#FFE0A8'], [0.5, '#F5912B'], [1, '#D96A15']])}</defs>${SEABED}
      <path d="M18 44 L4 32 L6 44 L4 56 Z" fill="url(#${g})" stroke="#B8550E" stroke-width="2"/>
      <ellipse cx="42" cy="44" rx="30" ry="20" fill="url(#${g})" stroke="#B8550E" stroke-width="2.2"/>
      <path d="M30 26 Q26 44 30 62 M46 25 Q42 44 46 63" fill="none" stroke="#FFF4E4" stroke-width="7" opacity=".95"/>
      <path d="M28 26 Q24 44 28 62 M44 25 Q40 44 44 63" fill="none" stroke="#5A3418" stroke-width="1" opacity=".6"/>
      <path d="M42 26 Q56 12 60 30 Q52 34 46 34 Z" fill="#F5A623" stroke="#B8550E" stroke-width="1.6"/>
      ${eye(56, 42)}<path d="M58 50 Q62 53 66 50" fill="none" stroke="#8A4A12" stroke-width="1.8" stroke-linecap="round"/>${shine(5, 2.5, 34, 36, -35)}`);
  }
  if (id === 'turtle') {
    const g = uid('oct');
    return wrap(`<defs>${linear(g, [[0, '#C8F0A8'], [0.5, '#6FC65A'], [1, '#3E8A3A']])}</defs>${SEABED}
      <ellipse cx="22" cy="32" rx="9" ry="7" fill="#8FD96A" stroke="#3E8A3A" stroke-width="1.8"/>
      <ellipse cx="22" cy="32" rx="3" ry="2" fill="#3A2E2A"/>
      <ellipse cx="16" cy="60" rx="8" ry="6" fill="#8FD96A" stroke="#3E8A3A" stroke-width="1.8"/>
      <ellipse cx="60" cy="60" rx="8" ry="6" fill="#8FD96A" stroke="#3E8A3A" stroke-width="1.8"/>
      <ellipse cx="40" cy="44" rx="28" ry="22" fill="url(#${g})" stroke="#2E6B2E" stroke-width="2.4"/>
      <path d="M40 24 L40 64 M16 40 L64 40 M22 30 L58 56 M58 30 L22 56" stroke="#2E6B2E" stroke-width="1.6" opacity=".6" fill="none"/>
      <ellipse cx="58" cy="34" rx="11" ry="9" fill="#9FE07C" stroke="#3E8A3A" stroke-width="1.8"/>${eye(60, 33)}<path d="M62 39 Q66 42 70 39" fill="none" stroke="#3E6B2E" stroke-width="1.6" stroke-linecap="round"/>${shine(6, 3, 30, 34, -35)}`);
  }
  if (id === 'octopus') {
    const g = uid('ooo');
    const arms = Array.from({ length: 8 }, (_, i) => {
      const x = 16 + i * 7;
      return `<path d="M40 50 Q${x} 62 ${x + (i % 2 ? 4 : -4)} 70" fill="none" stroke="url(#${g})" stroke-width="6" stroke-linecap="round"/>`;
    }).join('');
    return wrap(`<defs>${linear(g, [[0, '#F0C4FF'], [0.5, '#B878E0'], [1, '#7B4FC7']])}</defs>${SEABED}
      ${arms}<ellipse cx="40" cy="38" rx="26" ry="24" fill="url(#${g})" stroke="#6E42A8" stroke-width="2.2"/>
      ${eye(31, 38)}${eye(49, 38)}<ellipse cx="26" cy="46" rx="4" ry="2.5" fill="#FF9EAE" opacity=".6"/><ellipse cx="54" cy="46" rx="4" ry="2.5" fill="#FF9EAE" opacity=".6"/>
      <path d="M36 48 Q40 52 44 48" fill="none" stroke="#6E42A8" stroke-width="1.8" stroke-linecap="round"/>${shine(7, 3.5, 30, 28, -35)}`);
  }
  if (id === 'jellyfish') {
    const g = uid('ojf');
    const tentacles = Array.from({ length: 6 }, (_, i) => {
      const x = 20 + i * 8;
      return `<path d="M${x} 44 Q${x + (i % 2 ? 5 : -5)} 56 ${x} 68" fill="none" stroke="#C9A0F0" stroke-width="2.6" stroke-linecap="round" opacity=".9"/>`;
    }).join('');
    return wrap(`<defs>${linear(g, [[0, '#E8F6FF'], [0.5, '#C9A0F0'], [1, '#9B72D8']])}</defs>${SEABED}
      ${tentacles}<path d="M12 42 Q12 12 40 12 Q68 12 68 42 Q56 38 48 44 Q40 38 32 44 Q24 38 12 42 Z" fill="url(#${g})" stroke="#8B62C4" stroke-width="2.2" opacity=".92"/>
      <path d="M22 26 Q40 16 58 26" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/>
      ${eye(33, 34)}${eye(47, 34)}<path d="M36 40 Q40 44 44 40" fill="none" stroke="#8B62C4" stroke-width="1.6" stroke-linecap="round"/>${shine(6, 3, 28, 24, -35)}`);
  }
  if (id === 'dolphin') {
    const g = uid('odp');
    return wrap(`<defs>${linear(g, [[0, '#D9F0FF'], [0.5, '#6FB8E8'], [1, '#3E86BC']])}</defs>${SEABED}
      <path d="M60 40 L76 26 L72 44 L76 60 Z" fill="url(#${g})" stroke="#2E6E9E" stroke-width="2"/>
      <path d="M40 22 Q50 10 54 24 Q48 28 42 28 Z" fill="#3E86BC" stroke="#2E6E9E" stroke-width="1.6"/>
      <path d="M16 48 Q14 28 34 28 Q58 28 62 44 Q64 60 44 62 Q24 64 16 48 Z" fill="url(#${g})" stroke="#2E6E9E" stroke-width="2.2"/>
      <path d="M20 54 Q36 66 58 54 Q44 64 22 60 Z" fill="#EAF8FF" opacity=".7"/>
      <path d="M14 42 L4 38 L14 48 Z" fill="url(#${g})" stroke="#2E6E9E" stroke-width="1.6"/>
      ${eye(52, 40)}<path d="M52 48 Q58 54 64 48" fill="none" stroke="#2E6E9E" stroke-width="2" stroke-linecap="round"/>${shine(6, 3, 34, 34, -30)}`);
  }
  if (id === 'seahorse') {
    const g = uid('ose');
    return wrap(`<defs>${linear(g, [[0, '#FFF0B8'], [0.5, '#F2C23F'], [1, '#C88A16']])}</defs>${SEABED}
      <path d="M44 16 Q58 16 58 32 Q58 42 48 48 Q54 58 44 66 Q34 72 28 60" fill="none" stroke="url(#${g})" stroke-width="12" stroke-linecap="round"/>
      <path d="M58 30 L70 26 M56 34 L68 36" stroke="#C88A16" stroke-width="3" stroke-linecap="round"/>
      <path d="M44 18 L34 12 M50 24 L56 14" stroke="#C88A16" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="50" cy="26" r="2.6" fill="#5A3A12"/>
      <path d="M30 60 Q24 52 30 48" fill="none" stroke="#C88A16" stroke-width="3" stroke-linecap="round"/>${shine(4, 2.5, 44, 36, -45)}`);
  }
  if (id === 'hermit') {
    const g = uid('ohr');
    return wrap(`<defs>${linear(g, [[0, '#FFE0C0'], [0.5, '#F0A860'], [1, '#C87838']])}</defs>${SEABED}
      <path d="M24 62 L16 70 M34 64 L30 72 M50 64 L54 72 M58 60 L66 68" stroke="#D98C50" stroke-width="4" stroke-linecap="round"/>
      <path d="M20 56 Q10 40 24 28 Q40 16 52 30 Q60 42 50 56 Z" fill="url(#${g})" stroke="#A97452" stroke-width="2.2"/>
      <path d="M24 54 Q30 30 48 32 M28 56 Q36 38 50 38" fill="none" stroke="#E0B48C" stroke-width="2.4" stroke-linecap="round"/>
      <ellipse cx="62" cy="52" rx="10" ry="9" fill="#F5B878" stroke="#C87838" stroke-width="2"/>
      <path d="M60 44 L58 34 M66 44 L70 34" stroke="#C87838" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="58" cy="34" r="2.4" fill="#3A2E2A"/><circle cx="70" cy="34" r="2.4" fill="#3A2E2A"/>
      <path d="M60 56 Q64 60 68 56" fill="none" stroke="#8A4A12" stroke-width="1.6" stroke-linecap="round"/>${shine(6, 3, 30, 34, -35)}`);
  }
  if (id === 'whale') {
    const g = uid('owh');
    return wrap(`<defs>${linear(g, [[0, '#CFE8FA'], [0.5, '#6FA8D8'], [1, '#3E6FA8']])}</defs>${SEABED}
      <path d="M62 40 L78 24 L74 44 L78 62 Z" fill="url(#${g})" stroke="#2E5A8E" stroke-width="2"/>
      <path d="M14 46 Q12 28 34 28 Q58 28 62 44 Q62 58 42 60 Q22 62 14 46 Z" fill="url(#${g})" stroke="#2E5A8E" stroke-width="2.2"/>
      <path d="M18 54 Q38 66 58 52 Q46 64 22 60 Z" fill="#EAF6FF" opacity=".8"/>
      <path d="M36 30 Q40 18 44 30" fill="none" stroke="#2E5A8E" stroke-width="2"/>
      <circle cx="50" cy="20" r="3" fill="#CFE8FA" opacity=".9"/><circle cx="44" cy="14" r="2.2" fill="#CFE8FA" opacity=".8"/><circle cx="52" cy="12" r="1.8" fill="#CFE8FA" opacity=".7"/>
      ${eye(52, 42)}<path d="M50 50 Q56 54 62 50" fill="none" stroke="#2E5A8E" stroke-width="2" stroke-linecap="round"/>${shine(7, 3, 32, 36, -30)}`);
  }
  return orb([[0, '#D9F5FF'], [0.5, '#5FC4EE'], [1, '#1F7FB8']], '#146A9E', `${eye(34, 40)}${eye(46, 40)}`);
}

/** 潜水地点场景插画：覆盖全部地点 art id，用 if 分支，最后兜底 */
export function oceanSpotArtSvg(art: string): string {
  const sand = '<ellipse cx="40" cy="64" rx="38" ry="9" fill="#F0DCA8"/>';
  const bubbles = `<g fill="#EAF8FF" opacity=".85"><circle cx="20" cy="24" r="3"/><circle cx="26" cy="16" r="2"/><circle cx="60" cy="28" r="2.5"/><circle cx="66" cy="18" r="1.6"/></g>`;
  if (art === 'sandyBay' || art === 'seashellBed') {
    return wrap(`${sand}<path d="M8 40 Q40 18 72 40" fill="none" stroke="#7FC4E8" stroke-width="3" opacity=".6"/>
      <path d="M12 60 Q12 46 24 46 Q36 46 36 60 Z" fill="#FFB3C6" stroke="#C8718B" stroke-width="2"/>
      <circle cx="50" cy="54" r="6" fill="#FFF0DC" stroke="#C88F63" stroke-width="2"/>
      <path d="M50 48 Q44 54 50 60 M50 48 Q56 54 50 60" fill="none" stroke="#E0B48C" stroke-width="1.6"/>
      ${bubbles}`, '0 0 80 80');
  }
  if (art === 'coralGarden' || art === 'bubbleReef') {
    return wrap(`${sand}
      <path d="M20 64 Q20 42 14 30 M20 64 Q28 44 34 32 M56 64 Q56 44 64 34 M56 64 Q48 48 42 38" fill="none" stroke="#F08FA8" stroke-width="7" stroke-linecap="round"/>
      <path d="M14 30 L10 22 M34 32 L38 24 M64 34 L68 26 M42 38 L38 30" stroke="#F08FA8" stroke-width="5" stroke-linecap="round"/>
      <path d="M30 64 Q30 50 40 46 Q50 50 50 64 Z" fill="#F5C542" stroke="#C98A16" stroke-width="2"/>
      ${bubbles}`, '0 0 80 80');
  }
  if (art === 'kelpForest') {
    const kelp = [14, 28, 42, 56, 68].map((x, i) =>
      `<path d="M${x} 66 Q${x + (i % 2 ? 8 : -8)} 44 ${x} 18" fill="none" stroke="#3E9E6B" stroke-width="5" stroke-linecap="round"/>`).join('');
    return wrap(`${sand}${kelp}
      <ellipse cx="40" cy="40" rx="8" ry="5" fill="#F5912B"/><path d="M32 40 L24 34 L24 46 Z" fill="#F5912B"/>${bubbles}`, '0 0 80 80');
  }
  if (art === 'shipwreck' || art === 'hiddenWreck' || art === 'sunkenAnchor') {
    return wrap(`<defs>${linear(uid('osw'), [[0, '#B98A5A'], [1, '#6E4A28']])}</defs>${sand}
      <path d="M14 56 L66 48 L60 62 L20 68 Z" fill="#8B5E34" stroke="#6E4520" stroke-width="2.4"/>
      <path d="M30 50 L34 26 L48 26 L50 46 Z" fill="#A97442" stroke="#6E4520" stroke-width="2"/>
      <path d="M38 26 L38 14" stroke="#6E4520" stroke-width="3"/><path d="M38 14 L54 20 L38 24 Z" fill="#F5C542" stroke="#C98A16" stroke-width="1.6"/>
      <circle cx="34" cy="36" r="4" fill="#CFE8FA" stroke="#6E4520" stroke-width="1.6"/>
      ${art === 'sunkenAnchor' ? '<path d="M62 40 L62 60 M56 48 L68 48" fill="none" stroke="#8FA0B0" stroke-width="4" stroke-linecap="round"/>' : ''}
      ${bubbles}`, '0 0 80 80');
  }
  if (art === 'jellyGrove') {
    const js = [22, 42, 62].map((x) => {
      const g = uid('ojg');
      return `<g opacity=".92"><path d="M${x - 10} 40 Q${x - 10} 22 ${x} 22 Q${x + 10} 22 ${x + 10} 40 Z" fill="url(#${g})" stroke="#8B62C4" stroke-width="1.6"/>
        <path d="M${x - 6} 40 Q${x - 8} 54 ${x - 6} 62 M${x} 40 L${x} 64 M${x + 6} 40 Q${x + 8} 54 ${x + 6} 62" fill="none" stroke="#C9A0F0" stroke-width="2" stroke-linecap="round"/>
        <defs>${linear(g, [[0, '#E8F6FF'], [1, '#B878E0']])}</defs></g>`;
    }).join('');
    return wrap(`${js}${bubbles}`, '0 0 80 80');
  }
  if (art === 'sunbeam') {
    const g = uid('osb');
    return wrap(`<defs>${linear(g, [[0, '#FFF6C0'], [1, 'rgba(255,246,192,0)']])}</defs>
      <path d="M20 0 L36 0 L56 70 L34 70 Z" fill="url(#${g})" opacity=".6"/>
      <path d="M46 0 L56 0 L70 70 L56 70 Z" fill="url(#${g})" opacity=".45"/>
      ${sand}<path d="M28 64 Q28 50 40 46 Q52 50 52 64 Z" fill="#F08FA8" stroke="#A83657" stroke-width="2"/>
      ${bubbles}`, '0 0 80 80');
  }
  if (art === 'deepCave' || art === 'trench' || art === 'abyssGate') {
    const g = uid('odc');
    return wrap(`<defs>${linear(g, [[0, '#5A8FA8'], [1, '#152A52']])}</defs>
      <path d="M6 70 Q6 22 40 18 Q74 22 74 70 Z" fill="url(#${g})" stroke="#0E2040" stroke-width="2"/>
      <path d="M26 70 Q28 40 40 40 Q52 40 54 70 Z" fill="#0A1428"/>
      <path d="M30 70 Q32 52 40 52 Q48 52 50 70 Z" fill="#050A16"/>
      ${art === 'abyssGate' ? '<circle cx="40" cy="40" r="10" fill="none" stroke="#7F6BD8" stroke-width="3" opacity=".8"/><circle cx="40" cy="40" r="5" fill="#B7A0FF" opacity=".6"/>' : ''}
      ${bubbles}`, '0 0 80 80');
  }
  if (art === 'crystalCluster') {
    const g = uid('ocr');
    return wrap(`<defs>${linear(g, [[0, '#E0F6FF'], [0.5, '#5FC4EE'], [1, '#1E6FB8']])}</defs>${sand}
      <path d="M22 64 L26 30 L34 64 Z" fill="url(#${g})" stroke="#14558C" stroke-width="1.6"/>
      <path d="M34 64 L42 18 L50 64 Z" fill="url(#${g})" stroke="#14558C" stroke-width="1.6"/>
      <path d="M48 64 L54 34 L60 64 Z" fill="url(#${g})" stroke="#14558C" stroke-width="1.6"/>
      <circle cx="40" cy="46" r="3" fill="#fff" opacity=".6"/>${bubbles}`, '0 0 80 80');
  }
  return wrap(`${sand}<path d="M20 64 Q20 46 32 46 Q44 46 44 64 Z" fill="#5FB79C" stroke="#3E8E78" stroke-width="2"/>${bubbles}`, '0 0 80 80');
}

/** 海底场景背景：渐变海水、阳光、气泡、水草、珊瑚与小鱼剪影 */
export function oceanBackgroundSvg(sky = '#bfeef5', leaf = '#4fb3d9', ground = '#8ad8e8'): string {
  const g = uid('obg');
  const deep = uid('obd');
  const fish = Array.from({ length: 5 }, (_, i) => {
    const x = 40 + i * 80;
    const y = 70 + (i % 3) * 26;
    return `<g opacity=".55"><ellipse cx="${x}" cy="${y}" rx="11" ry="6" fill="#2E6E9E"/>
      <path d="M${x + 11} ${y} L${x + 22} ${y - 6} L${x + 22} ${y + 6} Z" fill="#2E6E9E"/><circle cx="${x - 5}" cy="${y - 1}" r="1" fill="#fff"/></g>`;
  }).join('');
  const bubbles = [30, 90, 150, 210, 270, 330, 380].map((x, i) =>
    `<g opacity=".7"><circle cx="${x}" cy="${180 - (i % 4) * 30}" r="${3 + (i % 3)}" fill="#EAF8FF"/><circle cx="${x - 1}" cy="${179 - (i % 4) * 30}" r="1" fill="#fff"/></g>`).join('');
  return `<svg xmlns="${NS}" viewBox="0 0 400 220" preserveAspectRatio="none" class="ocean-bg" aria-hidden="true">
    <defs>
      <linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky}"/><stop offset="1" stop-color="${ground}"/></linearGradient>
      <linearGradient id="${deep}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${leaf}" stop-opacity=".25"/><stop offset="1" stop-color="#0E2A52" stop-opacity=".65"/></linearGradient>
    </defs>
    <rect width="400" height="220" fill="url(#${g})"/>
    <path d="M40 0 L70 0 L130 220 L80 220 Z M200 0 L220 0 L280 220 L240 220 Z" fill="#FFF6C0" opacity=".22"/>
    <rect y="130" width="400" height="90" fill="url(#${deep})"/>
    ${fish}
    <g fill="${leaf}" opacity=".6">
      <path d="M0 220 Q20 160 40 220 Q60 150 80 220 Z M120 220 Q140 170 160 220 Z M300 220 Q320 150 340 220 Q360 170 380 220 Z"/>
    </g>
    <path d="M24 220 Q30 180 26 150 M32 220 Q40 186 44 160" fill="none" stroke="#3E9E6B" stroke-width="6" stroke-linecap="round" opacity=".8"/>
    <path d="M210 220 Q216 184 212 156" fill="none" stroke="#3E9E6B" stroke-width="6" stroke-linecap="round" opacity=".8"/>
    <path d="M60 220 Q56 196 50 184 M70 220 Q76 196 84 186" fill="none" stroke="#F08FA8" stroke-width="7" stroke-linecap="round" opacity=".85"/>
    <rect y="204" width="400" height="16" fill="#E8DAAA" opacity=".85"/>
    ${bubbles}
  </svg>`;
}

/** 关卡标记：小海螺 / 贝壳 */
export function oceanMarkerSvg(): string {
  return `<svg xmlns="${NS}" viewBox="0 0 60 60" class="ocean-marker" aria-hidden="true">
    <ellipse cx="30" cy="52" rx="18" ry="4" fill="#000" opacity=".1"/>
    <path d="M10 46 Q10 18 30 16 Q50 18 50 46 Z" fill="#FFB3C6" stroke="#C8718B" stroke-width="2.4"/>
    <path d="M30 18 Q22 34 18 44 M30 18 L30 44 M30 18 Q38 34 42 44" fill="none" stroke="#FFF4F7" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M8 46 Q30 56 52 46" fill="none" stroke="#C8718B" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="24" cy="30" r="2" fill="#fff" opacity=".8"/>
  </svg>`;
}
