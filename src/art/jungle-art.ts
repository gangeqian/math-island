/**
 * 丛林探险美术：42 件独立宝物立体矢量图标 + 8 只动物 + 探索地点 + 丛林背景。
 * 与沙滩 treasure-art.ts 同风格：渐变 + 高光 + 投影，渐变 id 用 uid 避免同页冲突。
 */
import type {
  JungleAnimalArt, JungleSpotArt, JungleTreasureArt,
} from '../games/jungle-adventure/types';

const NS = 'http://www.w3.org/2000/svg';
let seed = 0;
function uid(prefix: string): string {
  seed += 1;
  return `${prefix}${seed}`;
}
function wrap(content: string, viewBox = '0 0 80 80'): string {
  return `<svg xmlns="${NS}" viewBox="${viewBox}" class="treasure-svg" aria-hidden="true">${content}</svg>`;
}
const GROUND = '<ellipse cx="40" cy="70" rx="24" ry="5" fill="#000" opacity=".08"/>';
function linear(id: string, stops: Array<[number, string]>): string {
  return `<linearGradient id="${id}" x1="0" y1="0" x2="0.3" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
}
function radial(id: string, stops: Array<[number, string]>): string {
  return `<radialGradient id="${id}" cx="34%" cy="28%" r="72%">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</radialGradient>`;
}
const shine = (rx = 8, ry = 4, x = 30, y = 28, rotate = -32): string =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity=".75" transform="rotate(${rotate} ${x} ${y})"/>`;

/** 宝石：多面切割 */
function gem(stops: Array<[number, string]>, edge: string): string {
  const g = uid('jg');
  return wrap(`<defs>${linear(g, stops)}</defs>${GROUND}
    <path d="M40 8 L70 34 L40 72 L10 34 Z" fill="url(#${g})" stroke="${edge}" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M10 34 L70 34 M40 8 L26 34 L40 72 L54 34 Z" fill="none" stroke="${edge}" stroke-width="1.4" opacity=".55"/>
    <path d="M26 34 L40 8 L54 34" fill="#fff" opacity=".12"/>
    ${shine(7, 3.5, 30, 26, -40)}`);
}
/** 圆润挂坠/果实 */
function orb(stops: Array<[number, string]>, edge: string, detail = ''): string {
  const g = uid('jo');
  return wrap(`<defs>${radial(g, stops)}</defs>${GROUND}
    <circle cx="40" cy="42" r="28" fill="url(#${g})" stroke="${edge}" stroke-width="2.2"/>
    <circle cx="40" cy="42" r="28" fill="none" stroke="#fff" stroke-width="2" opacity=".35"/>
    ${detail}${shine(10, 5, 29, 29, -35)}`);
}
/** 上古神兽：带金色光环的瑞兽头像底，细节由 detail 叠加 */
function beast(stops: Array<[number, string]>, edge: string, detail: string): string {
  const g = uid('jb');
  return wrap(`<defs>${radial(g, stops)}</defs>${GROUND}
    <g opacity=".85" fill="none" stroke="#FFD86B" stroke-width="2">
      <circle cx="40" cy="42" r="32" stroke-dasharray="4 5"/>
      <path d="M40 6 L44 14 L40 22 L36 14 Z M40 78 L44 70 L40 62 L36 70 Z"/>
    </g>
    <path d="M40 14 C22 14 14 30 18 48 Q20 68 40 70 Q60 68 62 48 C66 30 58 14 40 14 Z" fill="url(#${g})" stroke="${edge}" stroke-width="2.6"/>
    ${detail}${shine(9, 4.5, 28, 26, -35)}`);
}
/** 叶片 */
function leaf(stops: Array<[number, string]>, edge: string): string {
  const g = uid('jl');
  return wrap(`<defs>${linear(g, stops)}</defs>${GROUND}
    <path d="M40 12 C18 24 16 52 40 68 C64 52 62 24 40 12 Z" fill="url(#${g})" stroke="${edge}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M40 14 L40 66 M40 30 L28 40 M40 30 L52 40 M40 46 L30 54 M40 46 L50 54" fill="none" stroke="${edge}" stroke-width="1.6" opacity=".6"/>
    ${shine(6, 3, 32, 26, -45)}`);
}
/** 古典币/圆盘 */
function disc(stops: Array<[number, string]>, edge: string, emblem: string): string {
  const g = uid('jd');
  return wrap(`<defs>${linear(g, stops)}</defs>${GROUND}
    <circle cx="40" cy="40" r="30" fill="${edge}"/>
    <circle cx="40" cy="40" r="28" fill="url(#${g})" stroke="${edge}" stroke-width="2"/>
    <circle cx="40" cy="40" r="22" fill="none" stroke="${edge}" stroke-width="2.5" opacity=".7"/>
    ${emblem}${shine(11, 5, 28, 25, -35)}`);
}
/** 皇冠/器物轮廓 */
function crown(stops: Array<[number, string]>, edge: string): string {
  const g = uid('jc');
  return wrap(`<defs>${linear(g, stops)}</defs>${GROUND}
    <path d="M14 58 L12 24 L28 38 L40 16 L52 38 L68 24 L66 58 Z" fill="url(#${g})" stroke="${edge}" stroke-width="2.5" stroke-linejoin="round"/>
    <rect x="14" y="56" width="52" height="10" rx="3" fill="url(#${g})" stroke="${edge}" stroke-width="2"/>
    <circle cx="40" cy="34" r="4" fill="#fff" opacity=".5"/>
    <circle cx="20" cy="30" r="2.6" fill="#fff" opacity=".5"/><circle cx="60" cy="30" r="2.6" fill="#fff" opacity=".5"/>
    ${shine(7, 3, 30, 26, -40)}`);
}
/** 蘑菇伞盖 */
function mushroom(stops: Array<[number, string]>, edge: string, dots: string): string {
  const g = uid('jm');
  return wrap(`<defs>${linear(g, stops)}</defs>${GROUND}
    <rect x="33" y="42" width="14" height="24" rx="6" fill="#F3E3C8" stroke="#C9A878" stroke-width="2"/>
    <path d="M10 44 Q12 12 40 12 Q68 12 70 44 Z" fill="url(#${g})" stroke="${edge}" stroke-width="2.4" stroke-linejoin="round"/>
    ${dots}${shine(9, 4, 28, 24, -35)}`);
}
/** 羽/火焰 */
function plume(stops: Array<[number, string]>, edge: string): string {
  const g = uid('jf');
  return wrap(`<defs>${linear(g, stops)}</defs>${GROUND}
    <path d="M40 70 C18 54 22 24 44 8 C40 30 58 34 54 54 C52 62 46 66 40 70 Z" fill="url(#${g})" stroke="${edge}" stroke-width="2.3" stroke-linejoin="round"/>
    <path d="M40 66 C34 46 42 26 44 12" fill="none" stroke="${edge}" stroke-width="1.6" opacity=".55"/>
    ${shine(6, 3, 34, 24, -45)}`);
}
/** 面具/石板/图腾：矩形雕刻物 */
function tablet(stops: Array<[number, string]>, edge: string, glyph: string): string {
  const g = uid('jt');
  return wrap(`<defs>${linear(g, stops)}</defs>${GROUND}
    <path d="M18 16 L62 16 L66 62 L14 62 Z" fill="url(#${g})" stroke="${edge}" stroke-width="2.5" stroke-linejoin="round"/>
    ${glyph}${shine(7, 3, 28, 24, -40)}`);
}
/** 钥匙 */
function key(stops: Array<[number, string]>, edge: string): string {
  const g = uid('jk');
  return wrap(`<defs>${linear(g, stops)}</defs>${GROUND}
    <g transform="rotate(-42 40 40)">
      <circle cx="27" cy="27" r="14" fill="none" stroke="${edge}" stroke-width="11"/>
      <circle cx="27" cy="27" r="14" fill="none" stroke="url(#${g})" stroke-width="8"/>
      <circle cx="27" cy="27" r="5" fill="#fff" opacity=".4"/>
      <rect x="34" y="22" width="34" height="10" rx="3" fill="url(#${g})" stroke="${edge}" stroke-width="1.5"/>
      <path d="M60 32 L60 46 L53 46 L53 39 L46 39 L46 32 Z" fill="url(#${g})" stroke="${edge}" stroke-width="1.5" stroke-linejoin="round"/>
    </g>`);
}
/** 圣杯/铃铛：器物 */
function vessel(stops: Array<[number, string]>, edge: string, isBell: boolean): string {
  const g = uid('jv');
  const body = isBell
    ? `<path d="M40 12 Q42 20 44 24 Q62 34 62 54 Q62 62 40 62 Q18 62 18 54 Q18 34 36 24 Q38 20 40 12 Z" fill="url(#${g})" stroke="${edge}" stroke-width="2.4"/>`
    : `<path d="M22 18 L58 18 L54 46 Q52 60 40 60 Q28 60 26 46 Z" fill="url(#${g})" stroke="${edge}" stroke-width="2.4"/><rect x="36" y="60" width="8" height="6" fill="url(#${g})" stroke="${edge}" stroke-width="1.5"/><ellipse cx="40" cy="60" rx="16" ry="4" fill="url(#${g})" stroke="${edge}" stroke-width="1.5"/>`;
  return wrap(`<defs>${linear(g, stops)}</defs>${GROUND}${body}${shine(8, 4, 30, 30, -35)}`);
}

/** 42 件宝物：每件独立画法/配色，杜绝共用图标 */
export function jungleTreasureArtSvg(art: JungleTreasureArt): string {
  switch (art) {
    case 'magicLeaf': return leaf([[0, '#DFF7C4'], [0.5, '#8FD95E'], [1, '#3E9E3A']], '#2E7D32');
    case 'glowMushroom': return mushroom([[0, '#FFF3A6'], [0.5, '#F5C542'], [1, '#D98B1F']], '#B96E12', '<circle cx="30" cy="30" r="4" fill="#FFF9D8"/><circle cx="52" cy="28" r="3" fill="#FFF9D8"/><circle cx="42" cy="22" r="2.5" fill="#FFF9D8"/>');
    case 'goldFlower': return orb([[0, '#FFF6C0'], [0.6, '#FFD23F'], [1, '#E19A0C']], '#B87408', '<g fill="#FFE07A" stroke="#D89A12" stroke-width="1"><ellipse cx="40" cy="20" rx="7" ry="12"/><ellipse cx="40" cy="64" rx="7" ry="12"/><ellipse cx="20" cy="42" rx="12" ry="7"/><ellipse cx="60" cy="42" rx="12" ry="7"/></g>');
    case 'butterfly': {
      const g = uid('jbu');
      return wrap(`<defs>${linear(g, [[0, '#FFD9F2'], [0.5, '#C48AF0'], [1, '#7B4FC7']])}</defs>${GROUND}
        <path d="M40 40 Q10 8 18 34 Q8 54 38 44 Z" fill="url(#${g})" stroke="#7B4FC7" stroke-width="2"/>
        <path d="M40 40 Q70 8 62 34 Q72 54 42 44 Z" fill="url(#${g})" stroke="#7B4FC7" stroke-width="2"/>
        <ellipse cx="40" cy="42" rx="4" ry="16" fill="#5E3EA0"/><path d="M38 28 L28 16 M42 28 L52 16" stroke="#5E3EA0" stroke-width="2" stroke-linecap="round"/>
        ${shine(5, 3, 30, 30, -40)}`);
    }
    case 'forestCrystal': return gem([[0, '#C9FFD9'], [0.5, '#4FD18A'], [1, '#1E9E6B']], '#127A52');
    case 'goldenAcorn': return orb([[0, '#FFF0B8'], [0.6, '#F2B73C'], [1, '#C88115']], '#9B6210', '<path d="M20 32 Q40 18 60 32 L58 40 Q40 30 22 40 Z" fill="#8B5A2B" stroke="#6E421C" stroke-width="2"/>');
    case 'dewDrop': return orb([[0, '#FFFFFF'], [0.5, '#CDEEFF'], [1, '#7FC4E8']], '#4E9BC7', '<path d="M40 16 Q30 34 30 46 A10 10 0 0 0 50 46 Q50 34 40 16 Z" fill="#EAF8FF" opacity=".5"/>');
    case 'luckyFourLeaf': return wrap(`<defs>${linear(uid('j4'), [[0, '#D6F5B8'], [0.5, '#6FC63F'], [1, '#2E8B2E']])}</defs>${GROUND}
      <g fill="#63BE3C" stroke="#2E8B2E" stroke-width="2"><path d="M40 40 Q20 20 34 12 Q44 18 40 40"/><path d="M40 40 Q60 20 46 12 Q36 18 40 40"/><path d="M40 40 Q20 60 34 68 Q44 62 40 40"/><path d="M40 40 Q60 60 46 68 Q36 62 40 40"/></g>
      <circle cx="40" cy="40" r="4" fill="#FFE07A"/>${shine(6, 3, 32, 28, -45)}`);
    case 'sunOrchid': return orb([[0, '#FFE9F6'], [0.5, '#F7A7D8'], [1, '#D45EAC']], '#A83E86', '<g fill="#FFD9EF" stroke="#D45EAC" stroke-width="1"><ellipse cx="40" cy="18" rx="8" ry="13"/><ellipse cx="40" cy="66" rx="8" ry="13"/><ellipse cx="18" cy="42" rx="13" ry="8"/><ellipse cx="62" cy="42" rx="13" ry="8"/></g>');
    case 'fireflyJar': {
      const g = uid('jj');
      return wrap(`<defs>${linear(g, [[0, '#E8FFF0'], [0.5, '#A9E7C0'], [1, '#5FB98A']])}</defs>${GROUND}
        <rect x="22" y="24" width="36" height="42" rx="8" fill="url(#${g})" stroke="#3E8E68" stroke-width="2.4" opacity=".75"/>
        <rect x="26" y="16" width="28" height="9" rx="3" fill="#9C6B3F" stroke="#6E4522" stroke-width="2"/>
        <g fill="#FFF59A"><circle cx="34" cy="38" r="4"/><circle cx="48" cy="46" r="5"/><circle cx="38" cy="56" r="3.5"/></g>
        ${shine(7, 4, 30, 32, -35)}`);
    }
    case 'rainbowFeather': return plume([[0, '#FFD9E8'], [0.4, '#C9A0F0'], [0.7, '#8FD6F5'], [1, '#5AA0D8']], '#6A4FA8');
    case 'auroraFeather': return plume([[0, '#D9FFF4'], [0.4, '#7BF0D0'], [0.7, '#8FA8F5'], [1, '#5A6FD8']], '#3E7E9E');
    case 'ancientNut': return orb([[0, '#F0E0BE'], [0.6, '#C9A066'], [1, '#906A38']], '#6E4C25', '<path d="M40 20 Q34 40 40 62 M40 20 Q46 40 40 62" fill="none" stroke="#8B6234" stroke-width="2"/>');
    case 'vineBracelet': {
      const g = uid('jvb');
      return wrap(`<defs>${linear(g, [[0, '#D8F0B8'], [0.5, '#79B84A'], [1, '#3E7D2E']])}</defs>${GROUND}
        <circle cx="40" cy="42" r="24" fill="none" stroke="url(#${g})" stroke-width="10"/>
        <circle cx="40" cy="42" r="24" fill="none" stroke="#2E6B22" stroke-width="2" opacity=".5"/>
        <g fill="#FF9DC6"><circle cx="40" cy="18" r="4"/><circle cx="62" cy="42" r="4"/></g>${shine(6, 3, 30, 28, -40)}`);
    }
    case 'mossGem': return gem([[0, '#E6F5C9'], [0.5, '#9BC65E'], [1, '#4E7D3A']], '#3B6229');
    case 'silverPetal': return leaf([[0, '#FFFFFF'], [0.5, '#E3EAF2'], [1, '#AEBCCB']], '#8C9AAA');
    case 'tigerEye': return orb([[0, '#FFE9A8'], [0.5, '#D98B28'], [1, '#8A4A12']], '#6E3A0E', '<path d="M28 42 Q40 30 52 42 Q40 54 28 42 Z" fill="#3A2412" opacity=".7"/>');
    case 'waterDropGem': return gem([[0, '#D9F5FF'], [0.5, '#5FC4EE'], [1, '#1F7FB8']], '#146A9E');
    case 'jadeLotus': return wrap(`<defs>${linear(uid('jl1'), [[0, '#D8FFE8'], [0.5, '#66D6A0'], [1, '#1E9E6B']])}</defs>${GROUND}
      <g fill="#5FD09A" stroke="#1E8E5E" stroke-width="2"><path d="M40 60 Q22 46 30 26 Q40 34 40 60"/><path d="M40 60 Q58 46 50 26 Q40 34 40 60"/><path d="M40 58 Q40 30 40 22 Q50 40 40 58"/></g>
      <circle cx="40" cy="40" r="5" fill="#FFF4B8"/>${shine(6, 3, 32, 30, -45)}`);
    case 'phoenixFeather': return plume([[0, '#FFF3B0'], [0.45, '#FFB43F'], [0.75, '#F0662E'], [1, '#C73422']], '#A82818');
    case 'goldenSun': return disc([[0, '#FFF6BF'], [0.5, '#FFD23F'], [1, '#E59409']], '#B87508', '<g stroke="#FFF3B8" stroke-width="3" stroke-linecap="round"><path d="M40 26 L40 16 M40 64 L40 54 M26 40 L16 40 M64 40 L54 40 M30 30 L23 23 M50 50 L57 57 M50 30 L57 23 M30 50 L23 57"/></g>');
    case 'crystalSkull': return tablet([[0, '#F0F8FF'], [0.5, '#BFD8EE'], [1, '#7E9CBB']], '#5E7A99', '<circle cx="30" cy="36" r="5" fill="#5E7A99"/><circle cx="50" cy="36" r="5" fill="#5E7A99"/><path d="M32 50 L48 50 M40 44 L40 52" stroke="#5E7A99" stroke-width="2.5"/>');
    case 'sacredFigurine': return tablet([[0, '#F5E6C8'], [0.5, '#CBAE7A'], [1, '#8F6E42']], '#6E5230', '<circle cx="40" cy="30" r="8" fill="#B28F5C"/><path d="M30 56 Q40 40 50 56 Z" fill="#B28F5C"/>');
    case 'eternalFlame': return plume([[0, '#FFF6C0'], [0.4, '#FFB832'], [0.75, '#FF6A1E'], [1, '#D3331A']], '#A82810');
    case 'ancientMask': return tablet([[0, '#E8D6A8'], [0.5, '#B8955A'], [1, '#7A5A2E']], '#5E4322', '<path d="M26 32 L36 34 M54 32 L44 34" stroke="#4A3420" stroke-width="3" stroke-linecap="round"/><path d="M30 48 Q40 56 50 48" fill="none" stroke="#4A3420" stroke-width="2.5"/>');
    case 'templeKey': return key([[0, '#FFF0B8'], [0.5, '#D9A83C'], [1, '#9B6A18']], '#795212');
    case 'forestCrown': return crown([[0, '#D8FFD0'], [0.5, '#6FC649'], [1, '#2E8B2E']], '#1F6B1F');
    case 'runeTablet': return tablet([[0, '#E4D8B8'], [0.5, '#B8A272'], [1, '#827048']], '#61543A', '<path d="M30 28 L50 28 M40 28 L40 52 M30 52 L50 52 M30 40 L50 40" stroke="#6E5C3A" stroke-width="2.5"/>');
    case 'goldChalice': return vessel([[0, '#FFF4B8'], [0.5, '#F2C23F'], [1, '#C98612']], '#9B6510', false);
    case 'jadeIdol': return tablet([[0, '#D8FFE0'], [0.5, '#5FC98A'], [1, '#1E8E5A']], '#146B42', '<circle cx="40" cy="30" r="7" fill="#3EAE74"/><path d="M28 56 Q40 38 52 56 Z" fill="#3EAE74"/>');
    case 'stoneTotem': return tablet([[0, '#E0D6C0'], [0.5, '#A99A78'], [1, '#75674A']], '#574B34', '<circle cx="40" cy="28" r="6" fill="#7E6E4E"/><path d="M28 44 L52 44 M28 52 L52 52" stroke="#7E6E4E" stroke-width="3"/>');
    case 'sunDisc': return disc([[0, '#FFF3B0'], [0.5, '#F5C233'], [1, '#C1800C']], '#96600A', '<circle cx="40" cy="40" r="12" fill="#FFF0A8" opacity=".7"/><g stroke="#FFF0A8" stroke-width="2.5" stroke-linecap="round"><path d="M40 24 L40 18 M40 62 L40 56 M24 40 L18 40 M62 40 L56 40"/></g>');
    case 'serpentRing': {
      const g = uid('jsr');
      return wrap(`<defs>${linear(g, [[0, '#D8FFD0'], [0.5, '#63B84A'], [1, '#2E7D2E']])}</defs>${GROUND}
        <circle cx="40" cy="42" r="22" fill="none" stroke="url(#${g})" stroke-width="9"/>
        <path d="M40 20 Q50 26 44 34" fill="none" stroke="#2E7D2E" stroke-width="2"/><circle cx="44" cy="34" r="3" fill="#FFD23F"/>${shine(6, 3, 30, 28, -40)}`);
    }
    case 'goldenBell': return vessel([[0, '#FFF6C0'], [0.5, '#F2C23F'], [1, '#C1830F']], '#97600B', true);
    case 'scarab': return orb([[0, '#C8FFF0'], [0.5, '#3FC2A8'], [1, '#1E7A8E']], '#145C6E', '<path d="M40 20 L40 64 M28 34 Q40 26 52 34" fill="none" stroke="#0E4E5E" stroke-width="2.5"/>');
    case 'moonStone': return orb([[0, '#FFFFFF'], [0.5, '#D8DCF5'], [1, '#949CC8']], '#6E76A8', '<path d="M34 30 A14 14 0 0 0 34 54 A12 12 0 0 1 34 30 Z" fill="#fff" opacity=".6"/>');
    case 'obsidianBlade': return tablet([[0, '#5B6470'], [0.5, '#2E3540'], [1, '#12161E']], '#0A0D12', '<path d="M40 18 L46 54 L40 64 L34 54 Z" fill="#8A94A4" opacity=".5"/>');
    case 'emeraldEye': return orb([[0, '#D8FFE0'], [0.5, '#3FD68A'], [1, '#128A5A']], '#0A6E46', '<ellipse cx="40" cy="42" rx="10" ry="14" fill="#0E5E42" opacity=".6"/><circle cx="40" cy="42" r="4" fill="#0A3E2E"/>');
    case 'lostCompass': return disc([[0, '#F0E4C0'], [0.5, '#C4A15E'], [1, '#886A34']], '#63502A', '<path d="M40 24 L46 40 L40 56 L34 40 Z" fill="#C4412E"/><path d="M40 24 L34 40 L40 56" fill="#F5F0DC"/>');
    case 'sphinxAmulet': return tablet([[0, '#F5E2B0'], [0.5, '#D4A844'], [1, '#96701C']], '#6E5010', '<path d="M40 24 Q30 40 40 58 Q50 40 40 24 Z" fill="#B98C2E"/><circle cx="40" cy="38" r="4" fill="#FFF3B8"/>');
    case 'royalScepter': {
      const g = uid('jrs');
      return wrap(`<defs>${linear(g, [[0, '#FFF6C0'], [0.5, '#F2C23F'], [1, '#C1830F']])}</defs>${GROUND}
        <rect x="37" y="34" width="6" height="34" rx="2" fill="url(#${g})" stroke="#97600B" stroke-width="1.5"/>
        <path d="M40 8 L52 22 L40 36 L28 22 Z" fill="url(#${g})" stroke="#97600B" stroke-width="2"/>
        <circle cx="40" cy="22" r="4" fill="#FFF3B8"/>${shine(5, 3, 34, 18, -40)}`);
    }
    case 'templeCoin': return disc([[0, '#F0E0B0'], [0.5, '#C9A355'], [1, '#8E6A2E']], '#6E5020', '<path d="M40 28 L44 38 L54 38 L46 45 L49 55 L40 49 L31 55 L34 45 L26 38 L36 38 Z" fill="#F5E6B8"/>');
    // 上古神兽：金光环绕的神话瑞兽，配色比传说宝物更华丽
    case 'beastQilin': return beast([[0, '#FFF6C0'], [0.5, '#FFC93C'], [1, '#E08A12']], '#B46A08', '<path d="M26 30 L20 18 L34 26 M54 30 L60 18 L46 26" fill="#FFD86B" stroke="#C98A16" stroke-width="2"/><circle cx="40" cy="44" r="5" fill="#FF8A3D"/>');
    case 'beastDragon': return beast([[0, '#D8FFF0'], [0.5, '#4FD6A8'], [1, '#1E9E7E']], '#127A62', '<path d="M22 34 Q30 20 40 30 Q50 20 58 34" fill="none" stroke="#0E6E58" stroke-width="3"/><circle cx="32" cy="42" r="2.6" fill="#fff"/><circle cx="48" cy="42" r="2.6" fill="#fff"/>');
    case 'beastTurtle': return beast([[0, '#E8F6D0'], [0.5, '#8FBF5A'], [1, '#4E7D2E']], '#3B6229', '<path d="M24 42 Q40 20 56 42 Q40 62 24 42 Z" fill="#6FA83C" stroke="#3B6229" stroke-width="2"/><path d="M40 24 L40 58 M28 40 L52 40" stroke="#3B6229" stroke-width="1.6"/>');
    case 'beastPhoenix': return beast([[0, '#FFE1F0'], [0.5, '#FF7AB8'], [1, '#E0337F']], '#B02463', '<path d="M40 20 Q22 34 30 56 Q40 44 50 56 Q58 34 40 20 Z" fill="#FF9AC8" stroke="#B02463" stroke-width="2"/><circle cx="40" cy="42" r="4" fill="#FFF3B0"/>');
    default: return gem([[0, '#D8FFE0'], [0.5, '#66D6A0'], [1, '#1E9E6B']], '#127A52');
  }
}

/** 8 只丛林动物：可爱卡通脸，独立配色与特征 */
export function jungleAnimalArtSvg(art: JungleAnimalArt): string {
  const face = (fur: string, shade: string, ears: string, extra: string): string => {
    const g = uid('ja');
    return wrap(`<defs>${radial(g, [[0, '#FFFFFF'], [0.5, fur], [1, shade]])}</defs>${GROUND}
      ${ears}
      <ellipse cx="40" cy="44" rx="26" ry="25" fill="url(#${g})" stroke="${shade}" stroke-width="2.2"/>
      ${extra}
      <circle cx="31" cy="42" r="3.2" fill="#3A2E2A"/><circle cx="49" cy="42" r="3.2" fill="#3A2E2A"/>
      <circle cx="32" cy="41" r="1" fill="#fff"/><circle cx="50" cy="41" r="1" fill="#fff"/>
      <path d="M36 52 Q40 56 44 52" fill="none" stroke="#7A4A3A" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="26" cy="50" rx="4" ry="2.5" fill="#FF9EAE" opacity=".6"/><ellipse cx="54" cy="50" rx="4" ry="2.5" fill="#FF9EAE" opacity=".6"/>`);
  };
  switch (art) {
    case 'monkey': return face('#C68A5A', '#9A633A',
      '<circle cx="20" cy="30" r="10" fill="#B87C4C" stroke="#8A5733" stroke-width="2"/><circle cx="60" cy="30" r="10" fill="#B87C4C" stroke="#8A5733" stroke-width="2"/>',
      '<ellipse cx="40" cy="52" rx="15" ry="12" fill="#F0D2AC" stroke="#C9A878" stroke-width="1.5"/>');
    case 'tiger': return face('#F7B23C', '#D98B1E',
      '<circle cx="22" cy="24" r="9" fill="#F5A623" stroke="#C97A12" stroke-width="2"/><circle cx="58" cy="24" r="9" fill="#F5A623" stroke="#C97A12" stroke-width="2"/>',
      '<path d="M34 22 L32 30 M40 20 L40 28 M46 22 L48 30 M22 44 L28 46 M58 44 L52 46" stroke="#7A4A18" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="40" cy="52" rx="14" ry="11" fill="#FFF0D0"/>');
    case 'elephant': {
      const g = uid('je');
      return wrap(`<defs>${radial(g, [[0, '#FFFFFF'], [0.5, '#AEBCCB'], [1, '#7E90A2']])}</defs>${GROUND}
        <ellipse cx="18" cy="44" rx="14" ry="18" fill="#9CAEBC" stroke="#72879A" stroke-width="2"/>
        <ellipse cx="62" cy="44" rx="14" ry="18" fill="#9CAEBC" stroke="#72879A" stroke-width="2"/>
        <ellipse cx="40" cy="44" rx="26" ry="25" fill="url(#${g})" stroke="#72879A" stroke-width="2.2"/>
        <path d="M34 48 Q34 66 44 64 Q52 62 48 52" fill="none" stroke="#8EA2B3" stroke-width="9" stroke-linecap="round"/>
        <circle cx="31" cy="42" r="3" fill="#3A2E2A"/><circle cx="49" cy="42" r="3" fill="#3A2E2A"/><circle cx="32" cy="41" r="1" fill="#fff"/><circle cx="50" cy="41" r="1" fill="#fff"/>
        <ellipse cx="25" cy="50" rx="4" ry="2.5" fill="#FF9EAE" opacity=".5"/><ellipse cx="55" cy="50" rx="4" ry="2.5" fill="#FF9EAE" opacity=".5"/>`);
    }
    case 'panda': return face('#FFFFFF', '#E4E4E4',
      '<circle cx="22" cy="24" r="10" fill="#3D3230"/><circle cx="58" cy="24" r="10" fill="#3D3230"/>',
      '<ellipse cx="31" cy="42" rx="7" ry="9" fill="#3D3230" transform="rotate(-15 31 42)"/><ellipse cx="49" cy="42" rx="7" ry="9" fill="#3D3230" transform="rotate(15 49 42)"/><circle cx="32" cy="42" r="2" fill="#fff"/><circle cx="48" cy="42" r="2" fill="#fff"/><ellipse cx="40" cy="54" rx="4" ry="3" fill="#3D3230"/>');
    case 'sloth': return face('#B9A98C', '#8F8063',
      '<circle cx="22" cy="26" r="9" fill="#A8997C" stroke="#827355" stroke-width="2"/><circle cx="58" cy="26" r="9" fill="#A8997C" stroke="#827355" stroke-width="2"/>',
      '<ellipse cx="40" cy="48" rx="16" ry="13" fill="#E4D5B6"/><path d="M30 42 Q36 38 42 42 M46 42 Q52 38 58 42" fill="none" stroke="#6E5F45" stroke-width="2.4" stroke-linecap="round"/><path d="M36 54 Q40 57 44 54" fill="none" stroke="#6E5F45" stroke-width="2"/>');
    case 'toucan': {
      const g = uid('jt');
      return wrap(`<defs>${radial(g, [[0, '#FFFFFF'], [0.5, '#F5E6C8'], [1, '#C9A878']])}</defs>${GROUND}
        <ellipse cx="40" cy="44" rx="25" ry="24" fill="url(#${g})" stroke="#8A6E42" stroke-width="2"/>
        <path d="M42 38 L74 44 L42 52 Z" fill="#F5A623" stroke="#C97A12" stroke-width="2" stroke-linejoin="round"/>
        <path d="M42 38 L74 44 L42 44 Z" fill="#FFD23F"/>
        <circle cx="36" cy="40" r="3.2" fill="#3A2E2A"/><circle cx="36" cy="39" r="1" fill="#fff"/>
        <path d="M18 30 Q26 20 34 30" fill="none" stroke="#6E5230" stroke-width="3" stroke-linecap="round"/>`);
    }
    case 'frog': {
      const g = uid('jfr');
      return wrap(`<defs>${radial(g, [[0, '#E8FFD8'], [0.5, '#7BC84F'], [1, '#3E8A2E']])}</defs>${GROUND}
        <circle cx="22" cy="28" r="9" fill="#6FBC44" stroke="#3E8A2E" stroke-width="2"/><circle cx="58" cy="28" r="9" fill="#6FBC44" stroke="#3E8A2E" stroke-width="2"/>
        <circle cx="22" cy="28" r="4" fill="#fff"/><circle cx="58" cy="28" r="4" fill="#fff"/>
        <circle cx="22" cy="28" r="2" fill="#3A2E2A"/><circle cx="58" cy="28" r="2" fill="#3A2E2A"/>
        <ellipse cx="40" cy="46" rx="27" ry="23" fill="url(#${g})" stroke="#3E8A2E" stroke-width="2.2"/>
        <path d="M28 52 Q40 62 52 52" fill="none" stroke="#2E6B22" stroke-width="2.4" stroke-linecap="round"/>
        <ellipse cx="30" cy="44" rx="4" ry="3" fill="#FF9EAE" opacity=".5"/><ellipse cx="50" cy="44" rx="4" ry="3" fill="#FF9EAE" opacity=".5"/>`);
    }
    case 'parrot': {
      const g = uid('jpa');
      return wrap(`<defs>${radial(g, [[0, '#D9FFF0'], [0.5, '#3FC98A'], [1, '#1E8A72']])}</defs>${GROUND}
        <path d="M22 60 Q16 40 30 30" fill="none" stroke="#1E8A72" stroke-width="8" stroke-linecap="round"/>
        <ellipse cx="40" cy="42" rx="24" ry="25" fill="url(#${g})" stroke="#1E8A72" stroke-width="2"/>
        <path d="M40 40 Q56 36 58 48 Q46 52 40 46 Z" fill="#F5A623" stroke="#C97A12" stroke-width="1.8"/>
        <circle cx="33" cy="40" r="3" fill="#3A2E2A"/><circle cx="33" cy="39" r="1" fill="#fff"/>
        <path d="M30 20 Q36 10 44 18" fill="none" stroke="#F5A623" stroke-width="3" stroke-linecap="round"/>`);
    }
    default: return face('#F0D0A8', '#C9A878', '', '');
  }
}

/** 探索地点场景元素 */
export function jungleSpotArtSvg(art: JungleSpotArt): string {
  switch (art) {
    case 'treeHollow': return wrap(`<defs>${linear(uid('jh'), [[0, '#B98A5A'], [1, '#6E4A28']])}</defs>${GROUND}
      <rect x="34" y="46" width="12" height="24" fill="#8B5E34"/><circle cx="40" cy="34" r="22" fill="#3E8A3E" stroke="#2E6B2E" stroke-width="2"/>
      <circle cx="40" cy="34" r="12" fill="#5A3A1E"/><circle cx="40" cy="34" r="8" fill="#2A1A0E"/><circle cx="38" cy="32" r="2" fill="#FFF3B8"/>`, '0 0 80 80');
    case 'cave': {
      const g = uid('jca');
      return wrap(`<defs>${linear(g, [[0, '#9AA0A8'], [1, '#5A6068']])}</defs>${GROUND}
        <path d="M12 66 Q14 20 40 18 Q66 20 68 66 Z" fill="url(#${g})" stroke="#4A5058" stroke-width="2"/>
        <path d="M28 66 Q30 34 40 34 Q50 34 52 66 Z" fill="#241E1A"/>`, '0 0 80 80');
    }
    case 'stoneTablet': case 'runePillar': return tablet([[0, '#E0D6B8'], [0.5, '#AC9C74'], [1, '#76674A']], '#574B34', '<path d="M30 30 L50 30 M40 30 L40 52 M30 44 L50 44" stroke="#6E5C3A" stroke-width="2.5"/>');
    case 'glowFlowers': {
      const g = uid('jgf');
      return wrap(`<defs>${radial(g, [[0, '#FFF9C0'], [0.5, '#FFD166'], [1, '#F5A623']])}</defs>${GROUND}
        <g stroke="#3E8A3E" stroke-width="3"><path d="M40 66 L40 40 M26 66 L26 46 M54 66 L54 46"/></g>
        <circle cx="40" cy="36" r="8" fill="url(#${g})"/><circle cx="26" cy="42" r="6" fill="#FFE08A"/><circle cx="54" cy="42" r="6" fill="#FFE08A"/>
        <g fill="#FFF9C0"><circle cx="18" cy="30" r="2"/><circle cx="62" cy="32" r="2"/><circle cx="50" cy="20" r="2"/></g>`, '0 0 80 80');
    }
    case 'hiddenChest': case 'vaultChest': {
      const g = uid('jch');
      return wrap(`<defs>${linear(g, [[0, '#D9A860'], [1, '#8A5A2A']])}</defs>${GROUND}
        <rect x="16" y="38" width="48" height="28" rx="3" fill="url(#${g})" stroke="#6E4520" stroke-width="2.4"/>
        <path d="M16 38 Q40 18 64 38 Z" fill="#B67C3E" stroke="#6E4520" stroke-width="2.4"/>
        <rect x="35" y="44" width="10" height="14" rx="2" fill="#FFD23F" stroke="#9B6510" stroke-width="1.5"/>`, '0 0 80 80');
    }
    case 'waterfall': {
      const g = uid('jw');
      return wrap(`<defs>${linear(g, [[0, '#D9F5FF'], [1, '#6FC4E8']])}</defs>${GROUND}
        <rect x="20" y="10" width="40" height="50" rx="6" fill="url(#${g})" stroke="#4E9BC7" stroke-width="2"/>
        <path d="M26 56 L26 18 M40 56 L40 16 M54 56 L54 18" stroke="#fff" stroke-width="3" opacity=".6"/>
        <ellipse cx="40" cy="62" rx="26" ry="6" fill="#BEEAF7"/>`, '0 0 80 80');
    }
    case 'riverBridge': return wrap(`${GROUND}
      <path d="M8 50 Q40 26 72 50" fill="none" stroke="#8B5E34" stroke-width="8"/>
      <path d="M8 50 Q40 26 72 50" fill="none" stroke="#B98A5A" stroke-width="4"/>
      <path d="M20 44 L20 58 M40 36 L40 54 M60 44 L60 58" stroke="#6E4520" stroke-width="3"/>
      <path d="M8 66 Q40 60 72 66" fill="none" stroke="#6FC4E8" stroke-width="4"/>`, '0 0 80 80');
    case 'cliffNest': return wrap(`${GROUND}
      <path d="M20 66 L26 30 L54 30 L60 66 Z" fill="#9AA0A8" stroke="#5A6068" stroke-width="2"/>
      <ellipse cx="40" cy="34" rx="18" ry="7" fill="#8B5E34" stroke="#6E4520" stroke-width="2"/>
      <circle cx="34" cy="30" r="4" fill="#FFF3C0"/><circle cx="44" cy="30" r="4" fill="#FFF3C0"/>`, '0 0 80 80');
    case 'lilyPond': return wrap(`${GROUND}
      <ellipse cx="40" cy="56" rx="34" ry="12" fill="#7FC4E8" opacity=".8"/>
      <ellipse cx="30" cy="46" rx="16" ry="7" fill="#5FBF5A" stroke="#3E8A3E" stroke-width="2"/>
      <path d="M30 46 L14 40" stroke="#3E8A3E" stroke-width="2"/>
      <circle cx="42" cy="42" r="6" fill="#FFB3D9"/><circle cx="52" cy="52" r="4" fill="#FFD166"/>`, '0 0 80 80');
    case 'giantMushroom': return mushroom([[0, '#FFE0E8'], [0.5, '#F08FA8'], [1, '#C94F72']], '#A83657', '<circle cx="30" cy="30" r="4" fill="#FFF3F7"/><circle cx="52" cy="28" r="3.5" fill="#FFF3F7"/>');
    case 'fireflySwarm': {
      const g = uid('jff');
      return wrap(`<defs>${radial(g, [[0, '#FFFFFF'], [0.5, '#FFF59A'], [1, '#E8C83C']])}</defs>${GROUND}
        <g fill="url(#${g})"><circle cx="30" cy="34" r="6"/><circle cx="50" cy="28" r="5"/><circle cx="44" cy="48" r="7"/><circle cx="24" cy="52" r="4"/><circle cx="60" cy="46" r="4"/></g>`, '0 0 80 80');
    }
    case 'stoneGate': {
      const g = uid('jsg');
      return wrap(`<defs>${linear(g, [[0, '#D0C4A4'], [1, '#827452']])}</defs>${GROUND}
        <rect x="14" y="20" width="14" height="46" fill="url(#${g})" stroke="#61543A" stroke-width="2"/>
        <rect x="52" y="20" width="14" height="46" fill="url(#${g})" stroke="#61543A" stroke-width="2"/>
        <rect x="14" y="14" width="52" height="12" fill="url(#${g})" stroke="#61543A" stroke-width="2"/>
        <path d="M28 66 L28 32 Q40 24 52 32 L52 66 Z" fill="#2E2820"/>`, '0 0 80 80');
    }
    case 'trapGround': return tablet([[0, '#D8CDB0'], [0.5, '#A8997A'], [1, '#76684A']], '#574B34', '<path d="M24 32 L34 42 L24 52 M56 32 L46 42 L56 52" stroke="#6E5C3A" stroke-width="3" fill="none"/>');
    case 'templeDoor': {
      const g = uid('jtd');
      return wrap(`<defs>${linear(g, [[0, '#FFF0A8'], [1, '#D9A83C']])}</defs>${GROUND}
        <rect x="16" y="14" width="48" height="52" rx="4" fill="url(#${g})" stroke="#9B6A18" stroke-width="2.5"/>
        <path d="M24 66 L24 34 Q40 22 56 34 L56 66 Z" fill="#8A5A1E" stroke="#6E4520" stroke-width="2"/>
        <circle cx="40" cy="44" r="5" fill="#FFF3B8"/>`, '0 0 80 80');
    }
    case 'goldenAltar': {
      const g = uid('jga');
      return wrap(`<defs>${linear(g, [[0, '#FFF3B0'], [1, '#D9A83C']])}</defs>${GROUND}
        <rect x="18" y="48" width="44" height="18" rx="3" fill="url(#${g})" stroke="#9B6A18" stroke-width="2"/>
        <rect x="26" y="38" width="28" height="10" rx="2" fill="#F2C23F" stroke="#9B6A18" stroke-width="2"/>
        <circle cx="40" cy="30" r="7" fill="#FFF3B8"/>${shine(6, 3, 34, 26, -40)}`, '0 0 80 80');
    }
    case 'sunObelisk': {
      const g = uid('jso');
      return wrap(`<defs>${linear(g, [[0, '#FFE9A8'], [1, '#C99A3C']])}</defs>${GROUND}
        <path d="M32 66 L34 16 L40 6 L46 16 L48 66 Z" fill="url(#${g})" stroke="#9B6A18" stroke-width="2"/>
        <path d="M40 22 L40 58 M35 34 L45 34 M35 46 L45 46" stroke="#9B6A18" stroke-width="2" opacity=".7"/>`, '0 0 80 80');
    }
    default: return tablet([[0, '#D8CDB0'], [1, '#8A7C5A']], '#61543A', '');
  }
}

/** 丛林场景背景：按区域配色 */
export function jungleBackgroundSvg(sky = '#bfe6a8', leaf = '#2f9e5c', ground = '#7cc36b'): string {
  const g = uid('jbg');
  return `<svg xmlns="${NS}" viewBox="0 0 400 220" preserveAspectRatio="none" class="jungle-bg" aria-hidden="true">
    <defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky}"/><stop offset="1" stop-color="#eaf6d8"/></linearGradient></defs>
    <rect width="400" height="220" fill="url(#${g})"/>
    <circle cx="330" cy="44" r="30" fill="#FFF3B8" opacity=".85"/>
    <g fill="${leaf}" opacity=".85">
      <path d="M0 150 Q40 90 80 150 Q120 80 170 150 Q220 90 270 150 Q330 80 400 150 V220 H0 Z"/>
    </g>
    <g fill="${leaf}" opacity=".55">
      <path d="M0 180 Q50 120 100 180 Q160 120 220 180 Q290 120 350 180 Q380 150 400 180 V220 H0 Z"/>
    </g>
    <rect x="0" y="196" width="400" height="24" fill="${ground}" opacity=".9"/>
  </svg>`;
}

/** 地图上的兔子探险头像（小尺寸剪影） */
export function jungleMarkerSvg(): string {
  return `<svg xmlns="${NS}" viewBox="0 0 60 60" class="jungle-marker" aria-hidden="true">
    <ellipse cx="30" cy="52" rx="18" ry="4" fill="#000" opacity=".1"/>
    <ellipse cx="22" cy="18" rx="5" ry="12" fill="#fff" stroke="#E7B95F" stroke-width="2"/>
    <ellipse cx="38" cy="18" rx="5" ry="12" fill="#fff" stroke="#E7B95F" stroke-width="2"/>
    <circle cx="30" cy="36" r="18" fill="#FFE0A3" stroke="#E7B95F" stroke-width="2"/>
    <circle cx="24" cy="34" r="2.4" fill="#444"/><circle cx="36" cy="34" r="2.4" fill="#444"/>
    <path d="M27 42 Q30 45 33 42" fill="none" stroke="#B57A4A" stroke-width="2" stroke-linecap="round"/>
    <path d="M14 24 Q30 14 46 24" fill="none" stroke="#7FA84E" stroke-width="5" stroke-linecap="round"/>
  </svg>`;
}
