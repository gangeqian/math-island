/**
 * 宝物图标：24 件宝物各自的独立、立体矢量画法。
 * - 每件宝物单独绘制，杜绝共用图标。
 * - SVG 内含线性/径向渐变、高光与投影，呈现金属/宝石/珍珠/生物质感。
 * - 渐变 id 用 uniqueId 生成，避免同页多实例互相覆盖。
 */
import type { TreasureArt } from '../games/beach-treasure/types';

const NS = 'http://www.w3.org/2000/svg';
let seed = 0;
function uid(prefix: string): string {
  seed += 1;
  return `${prefix}${seed}`;
}

function wrap(content: string): string {
  return `<svg xmlns="${NS}" viewBox="0 0 80 80" class="treasure-svg" aria-hidden="true">${content}</svg>`;
}

/** 底部柔和投影 + 高光地面的组合，增强立体感 */
const GROUND = '<ellipse cx="40" cy="70" rx="24" ry="5" fill="#000" opacity=".08"/>';

/** 生成线性渐变 defs */
function linear(id: string, stops: Array<[number, string]>): string {
  return `<linearGradient id="${id}" x1="0" y1="0" x2="0.3" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
}
/** 生成径向渐变 defs（高光偏左上） */
function radial(id: string, stops: Array<[number, string]>): string {
  return `<radialGradient id="${id}" cx="34%" cy="28%" r="72%">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</radialGradient>`;
}
/** 白色椭圆高光（左上） */
const shine = (rx = 8, ry = 4, x = 30, y = 28, rotate = -32): string =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity=".75" transform="rotate(${rotate} ${x} ${y})"/>`;

/** 通用金属币：可被金币/银币/海盗金币复用「画法」但配色不同 */
function coinArt(gold: [string, string, string], edge: string, emblem: string): string {
  const g = uid('coinGrad');
  return wrap(`<defs>${linear(g, [[0, gold[0]], [0.5, gold[1]], [1, gold[2]]])}</defs>
    ${GROUND}
    <ellipse cx="40" cy="42" rx="29" ry="29" fill="${edge}"/>
    <circle cx="40" cy="40" r="28" fill="url(#${g})" stroke="${edge}" stroke-width="2"/>
    <circle cx="40" cy="40" r="23" fill="none" stroke="${gold[0]}" stroke-width="2.5" opacity=".85"/>
    <circle cx="40" cy="40" r="20" fill="none" stroke="${edge}" stroke-width="1" opacity=".35"/>
    ${emblem}
    ${shine(11, 5, 27, 24, -35)}
  `);
}

/** 通用宝石：多面切割 + 渐变 + 高光 */
function gemArt(stops: Array<[number, string]>, edge: string, facets: string): string {
  const g = uid('gemGrad');
  return wrap(`<defs>${linear(g, stops)}</defs>
    ${GROUND}
    <path d="M40 10 L68 34 L40 70 L12 34 Z" fill="url(#${g})" stroke="${edge}" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M12 34 L68 34 M40 10 L26 34 L40 70 L54 34 Z" fill="none" stroke="${edge}" stroke-width="1.4" opacity=".55"/>
    ${facets}
    ${shine(7, 3.5, 30, 26, -40)}
  `);
}

/** 通用钥匙：环形柄 + 杆 + 齿 */
function keyArt(stops: Array<[number, string]>, edge: string, glint: string): string {
  const g = uid('keyGrad');
  return wrap(`<defs>${linear(g, stops)}</defs>
    ${GROUND}
    <g transform="rotate(-42 40 40)">
      <circle cx="27" cy="27" r="14" fill="none" stroke="${edge}" stroke-width="11"/>
      <circle cx="27" cy="27" r="14" fill="none" stroke="url(#${g})" stroke-width="8"/>
      <circle cx="27" cy="27" r="5" fill="#fff" opacity=".35"/>
      <rect x="34" y="22" width="34" height="10" rx="3" fill="url(#${g})" stroke="${edge}" stroke-width="1.5"/>
      <path d="M60 32 L60 46 L53 46 L53 39 L46 39 L46 32 Z" fill="url(#${g})" stroke="${edge}" stroke-width="1.5" stroke-linejoin="round"/>
    </g>
    ${glint}
  `);
}

export function treasureArtSvg(art: TreasureArt): string {
  switch (art) {
    // —— 普通 ——
    case 'shell': {
      const g = uid('shellGrad');
      return wrap(`<defs>${linear(g, [[0, '#FFF6FA'], [0.5, '#FFD3E2'], [1, '#F4A9C4']])}</defs>
        ${GROUND}
        <path d="M40 68 Q14 62 12 40 Q11 24 40 18 Q69 24 68 40 Q66 62 40 68 Z" fill="url(#${g})" stroke="#D984A6" stroke-width="2.2" stroke-linejoin="round"/>
        <g stroke="#E79DBA" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8">
          <path d="M40 20 L40 66"/><path d="M40 21 L27 61"/><path d="M40 21 L53 61"/>
          <path d="M40 24 L16 50"/><path d="M40 24 L64 50"/>
        </g>
        <ellipse cx="40" cy="64" rx="7" ry="5" fill="#FFFDFB" stroke="#E7B4C8" stroke-width="1.5"/>
        ${shine(8, 3.5, 29, 30, -40)}
      `);
    }
    case 'coin':
      return coinArt(['#FFF4B8', '#FFD24A', '#E29A12'], '#B67A12',
        `<path d="M40 27 l3.4 7.2 7.9 1 -5.7 5.5 1.4 7.8 -7 -3.8 -7 3.8 1.4 -7.8 -5.7 -5.5 7.9 -1 Z" fill="#FFF9DE" stroke="#C99520" stroke-width="1.2" stroke-linejoin="round"/>`);
    case 'smallPearl': {
      const g = uid('pearlGrad');
      return wrap(`<defs>${radial(g, [[0, '#FFFFFF'], [0.55, '#FFF1F8'], [1, '#E7C9DA']])}</defs>
        ${GROUND}
        <circle cx="40" cy="41" r="27" fill="url(#${g})" stroke="#DBBFD0" stroke-width="2"/>
        <circle cx="40" cy="41" r="27" fill="none" stroke="#fff" stroke-width="2" opacity=".4"/>
        ${shine(10, 5, 29, 29, -35)}
        <circle cx="53" cy="53" r="3" fill="#fff" opacity=".55"/>
      `);
    }
    case 'starfish': {
      const g = uid('starGrad');
      return wrap(`<defs>${linear(g, [[0, '#FFD08A'], [0.5, '#FF9F63'], [1, '#F0763E']])}</defs>
        ${GROUND}
        <path d="M40 12 L48 32 L70 33 L53 47 L59 68 L40 56 L21 68 L27 47 L10 33 L32 32 Z" fill="url(#${g})" stroke="#D96632" stroke-width="2.2" stroke-linejoin="round"/>
        <g fill="#FFE4C4" opacity=".85">
          <circle cx="40" cy="36" r="2.4"/><circle cx="32" cy="42" r="1.7"/><circle cx="48" cy="42" r="1.7"/>
          <circle cx="40" cy="50" r="1.9"/><circle cx="34" cy="31" r="1.5"/><circle cx="46" cy="31" r="1.5"/>
        </g>
        <path d="M40 15 L44 30" stroke="#fff" stroke-width="3" opacity=".55" stroke-linecap="round"/>
      `);
    }
    case 'seaGlass': {
      const g = uid('glassGrad');
      return wrap(`<defs>${linear(g, [[0, '#DFFBF0'], [0.5, '#8FDCC6'], [1, '#4FB9A0']])}</defs>
        ${GROUND}
        <path d="M24 30 Q20 20 34 16 Q56 12 64 26 Q68 38 56 52 Q46 62 32 58 Q22 54 24 30 Z" fill="url(#${g})" stroke="#3FA88F" stroke-width="2"/>
        <path d="M30 28 Q38 20 52 24" fill="none" stroke="#fff" stroke-width="4" opacity=".7" stroke-linecap="round"/>
        <ellipse cx="50" cy="48" rx="5" ry="3" fill="#fff" opacity=".45"/>
      `);
    }
    case 'crab': {
      const g = uid('crabGrad');
      return wrap(`<defs>${linear(g, [[0, '#FF9B7A'], [0.5, '#FF7350'], [1, '#E04F2E']])}</defs>
        ${GROUND}
        <path d="M18 52 Q8 50 9 40 Q10 34 16 36" fill="url(#${g})" stroke="#C94627" stroke-width="2.5"/>
        <path d="M62 52 Q72 50 71 40 Q70 34 64 36" fill="url(#${g})" stroke="#C94627" stroke-width="2.5"/>
        <g stroke="#C94627" stroke-width="3" stroke-linecap="round"><path d="M28 60 L23 68"/><path d="M36 62 L34 70"/><path d="M44 62 L46 70"/><path d="M52 60 L57 68"/></g>
        <ellipse cx="40" cy="46" rx="25" ry="17" fill="url(#${g})" stroke="#C94627" stroke-width="2.2"/>
        <circle cx="32" cy="30" r="6.5" fill="#fff" stroke="#C94627" stroke-width="2"/><circle cx="48" cy="30" r="6.5" fill="#fff" stroke="#C94627" stroke-width="2"/>
        <circle cx="32" cy="30" r="2.5" fill="#333"/><circle cx="48" cy="30" r="2.5" fill="#333"/>
        <path d="M34 50 Q40 55 46 50" fill="none" stroke="#A83A1E" stroke-width="2.2" stroke-linecap="round"/>
        ${shine(6, 3, 30, 40, -30)}
      `);
    }
    case 'turtle': {
      const g = uid('turtleGrad');
      return wrap(`<defs>${radial(g, [[0, '#A7E483'], [0.6, '#6CC44E'], [1, '#3D8E2B']])}</defs>
        ${GROUND}
        <ellipse cx="16" cy="54" rx="8" ry="5" fill="#9AD97C" stroke="#4E9E3A" stroke-width="2"/>
        <ellipse cx="64" cy="54" rx="8" ry="5" fill="#9AD97C" stroke="#4E9E3A" stroke-width="2"/>
        <circle cx="40" cy="21" r="10" fill="#B4EC96" stroke="#4E9E3A" stroke-width="2.5"/>
        <circle cx="36" cy="20" r="2.2" fill="#333"/><circle cx="44" cy="20" r="2.2" fill="#333"/>
        <path d="M36 25 Q40 28 44 25" fill="none" stroke="#2F7A22" stroke-width="1.6"/>
        <ellipse cx="40" cy="48" rx="26" ry="21" fill="url(#${g})" stroke="#397F2A" stroke-width="2.5"/>
        <path d="M40 28 L40 68 M18 44 L62 44 M24 34 L56 62 M56 34 L24 62" stroke="#397F2A" stroke-width="2.2" opacity=".55"/>
        ${shine(8, 4, 28, 38, -35)}
      `);
    }

    // —— 稀有 ——
    case 'silverCoin':
      return coinArt(['#FFFFFF', '#DCE6EE', '#9FB2C2'], '#7C91A2',
        `<path d="M40 27 Q49 34 49 40 Q49 50 40 54 Q31 50 31 40 Q31 34 40 27 Z" fill="#F4F9FC" stroke="#9FB2C2" stroke-width="1.4"/>
         <path d="M40 31 L40 50" stroke="#C4D2DE" stroke-width="1.4"/>`);
    case 'colorfulPearl': {
      const g = uid('colorPearlGrad');
      return wrap(`<defs>${radial(g, [[0, '#FFFFFF'], [0.45, '#FFE3F3'], [0.75, '#D9C6F5'], [1, '#A8D8EE']])}</defs>
        ${GROUND}
        <circle cx="40" cy="41" r="27" fill="url(#${g})" stroke="#C6B6DE" stroke-width="2"/>
        <path d="M20 46 Q40 60 60 44" fill="none" stroke="#FFB6D9" stroke-width="4" opacity=".6" stroke-linecap="round"/>
        <path d="M22 38 Q40 26 58 38" fill="none" stroke="#A9DDF0" stroke-width="4" opacity=".6" stroke-linecap="round"/>
        ${shine(10, 5, 29, 29, -35)}
      `);
    }
    case 'pirateCoin':
      return coinArt(['#F7DB96', '#CE9C3E', '#8A5A16'], '#5E3F12',
        `<circle cx="40" cy="36" r="11" fill="#FBEBC4" opacity=".95"/>
         <circle cx="36" cy="35" r="2.6" fill="#3A2A12"/><circle cx="44" cy="35" r="2.6" fill="#3A2A12"/>
         <path d="M37 41 L40 44 L43 41" fill="none" stroke="#3A2A12" stroke-width="1.8"/>
         <path d="M29 50 L51 42 M29 42 L51 50" stroke="#FBEBC4" stroke-width="3.2" stroke-linecap="round"/>`);
    case 'dolphin': {
      const g = uid('dolphinGrad');
      return wrap(`<defs>${linear(g, [[0, '#BCEBFF'], [0.5, '#6FC8EF'], [1, '#3692C6']])}</defs>
        ${GROUND}
        <path d="M16 44 Q22 24 44 24 Q60 24 66 38 L74 30 L71 44 L74 56 Q62 60 50 54 Q28 60 16 44 Z" fill="url(#${g})" stroke="#2F80AC" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M46 25 L52 13 L57 27 Z" fill="#5CB6E2" stroke="#2F80AC" stroke-width="1.6"/>
        <path d="M18 42 L8 38 L14 50 Z" fill="#5CB6E2" stroke="#2F80AC" stroke-width="1.6"/>
        <circle cx="60" cy="34" r="2.6" fill="#233"/>
        <path d="M62 42 Q67 45 71 40" fill="none" stroke="#2F80AC" stroke-width="2" stroke-linecap="round"/>
        <path d="M27 34 Q38 27 49 30" fill="none" stroke="#fff" stroke-width="2.6" opacity=".55" stroke-linecap="round"/>
      `);
    }
    case 'jellyfish': {
      const g = uid('jellyGrad');
      return wrap(`<defs>${linear(g, [[0, '#F4CCFF'], [0.5, '#DA95EC'], [1, '#A75FC8']])}</defs>
        ${GROUND}
        <path d="M15 46 A25 23 0 0 1 65 46 Z" fill="url(#${g})" stroke="#9A55BD" stroke-width="2.4"/>
        <ellipse cx="29" cy="35" rx="7" ry="4" fill="#fff" opacity=".85"/>
        <circle cx="33" cy="42" r="2.3" fill="#333"/><circle cx="47" cy="42" r="2.3" fill="#333"/>
        <path d="M36 48 Q40 51 44 48" fill="none" stroke="#8C48B0" stroke-width="2"/>
        <g stroke="#C97BE8" stroke-width="3" fill="none" stroke-linecap="round">
          <path d="M23 48 Q19 60 23 68"/><path d="M34 50 Q31 62 36 68"/><path d="M46 50 Q49 62 44 68"/><path d="M57 48 Q61 60 57 68"/>
        </g>
      `);
    }
    case 'magicPearl': {
      const g = uid('magicPearlGrad');
      return wrap(`<defs>${radial(g, [[0, '#FFFFFF'], [0.45, '#E8CEFF'], [1, '#9A6FD4']])}</defs>
        ${GROUND}
        <g stroke="#EBCBFF" stroke-width="2" opacity=".85" stroke-linecap="round">
          <path d="M40 6 L40 14"/><path d="M40 66 L40 74"/><path d="M6 40 L14 40"/><path d="M66 40 L74 40"/>
          <path d="M16 16 L22 22"/><path d="M58 58 L64 64"/><path d="M64 16 L58 22"/><path d="M22 58 L16 64"/>
        </g>
        <circle cx="40" cy="40" r="23" fill="url(#${g})" stroke="#A97FD8" stroke-width="2"/>
        <path d="M40 28 l2.6 7 7 2.6 -7 2.6 -2.6 7 -2.6 -7 -7 -2.6 7 -2.6 Z" fill="#fff" opacity=".9"/>
        ${shine(7, 3.5, 30, 30, -35)}
      `);
    }

    // —— 史诗 ——
    case 'compass': {
      const g = uid('compassGrad');
      return wrap(`<defs>${linear(g, [[0, '#FFE9A0'], [0.5, '#E9BF5A'], [1, '#A87820']])}</defs>
        ${GROUND}
        <circle cx="40" cy="40" r="29" fill="url(#${g})" stroke="#8A5E18" stroke-width="2.5"/>
        <circle cx="40" cy="40" r="23" fill="#FFF8E6" stroke="#B98A34" stroke-width="2"/>
        <g stroke="#A97820" stroke-width="1.4"><path d="M40 19 L40 25"/><path d="M40 55 L40 61"/><path d="M19 40 L25 40"/><path d="M55 40 L61 40"/></g>
        <path d="M40 22 L47 40 L40 58 L33 40 Z" fill="#E0453A"/>
        <path d="M40 22 L33 40 L40 40 Z" fill="#7B9EC4"/>
        <circle cx="40" cy="40" r="4" fill="#FFF3C4" stroke="#A97820" stroke-width="1.5"/>
        ${shine(6, 3, 28, 28, -35)}
      `);
    }
    case 'oldKey':
      return keyArt([[0, '#F6D98A'], [0.5, '#C99A3F'], [1, '#8A611F']], '#6E4C18',
        `<circle cx="26" cy="28" r="2" fill="#fff" opacity=".55"/>`);
    case 'rainbowGem':
      return gemArt([[0, '#FF9EC4'], [0.4, '#FFD98A'], [0.7, '#9FE7C0'], [1, '#8FC9FF']], '#8E77B0',
        `<path d="M26 34 L40 18 L54 34 Z" fill="#fff" opacity=".28"/>`);
    case 'oceanBadge': {
      const g = uid('badgeGrad');
      return wrap(`<defs>${linear(g, [[0, '#FFE9A0'], [0.5, '#E0B34E'], [1, '#A2761D']])}</defs>
        ${GROUND}
        <path d="M40 10 Q60 16 64 22 L64 46 Q64 62 40 72 Q16 62 16 46 L16 22 Q20 16 40 10 Z" fill="url(#${g})" stroke="#8A5E18" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M40 18 Q54 22 57 26 L57 45 Q57 56 40 64 Q23 56 23 45 L23 26 Q26 22 40 18 Z" fill="#57B7E4" stroke="#FFF3C4" stroke-width="1.5"/>
        <path d="M26 42 q7 -5 14 0 t14 0 M26 50 q7 -5 14 0 t14 0" fill="none" stroke="#fff" stroke-width="2.6" opacity=".9" stroke-linecap="round"/>
        ${shine(6, 3, 30, 26, -35)}
      `);
    }
    case 'octopus': {
      const g = uid('octoGrad');
      return wrap(`<defs>${radial(g, [[0, '#F1B4E2'], [0.6, '#D67CC0'], [1, '#A64C94']])}</defs>
        ${GROUND}
        <g stroke="#B85CA6" stroke-width="5" fill="none" stroke-linecap="round">
          <path d="M24 54 Q18 66 22 72"/><path d="M34 58 Q31 70 34 74"/><path d="M46 58 Q49 70 46 74"/><path d="M56 54 Q62 66 58 72"/>
        </g>
        <ellipse cx="40" cy="40" rx="25" ry="23" fill="url(#${g})" stroke="#B85CA6" stroke-width="2.4"/>
        <circle cx="31" cy="38" r="4.2" fill="#fff"/><circle cx="49" cy="38" r="4.2" fill="#fff"/>
        <circle cx="31" cy="38" r="2.4" fill="#333"/><circle cx="49" cy="38" r="2.4" fill="#333"/>
        <path d="M35 48 Q40 53 45 48" fill="none" stroke="#983E80" stroke-width="2.4" stroke-linecap="round"/>
        ${shine(7, 3.5, 29, 28, -35)}
      `);
    }
    case 'seahorse': {
      const g = uid('seaHorseGrad');
      return wrap(`<defs>${linear(g, [[0, '#FFE08A'], [0.5, '#F2B344'], [1, '#C98A1E']])}</defs>
        ${GROUND}
        <path d="M46 14 Q58 18 58 30 Q58 40 48 44 Q34 50 34 62 Q34 70 44 70 Q50 70 52 64" fill="none" stroke="url(#${g})" stroke-width="12" stroke-linecap="round"/>
        <path d="M46 14 L38 8 M46 14 L50 6" fill="none" stroke="#F2B344" stroke-width="5" stroke-linecap="round"/>
        <circle cx="53" cy="23" r="2.4" fill="#333"/>
        <path d="M59 31 Q65 33 67 29" fill="none" stroke="#C98A1E" stroke-width="3" stroke-linecap="round"/>
        <circle cx="33" cy="26" r="2" fill="#fff" opacity=".6"/>
      `);
    }
    case 'mysteriousKey':
      return keyArt([[0, '#E6F8FF'], [0.5, '#84CDEB'], [1, '#3E76A8']], '#2F5F92',
        `<path d="M27 21 l3 4 4 2 -4 2 -3 4 -3 -4 -4 -2 4 -2 Z" fill="#E4F7FF" opacity=".95"/>`);

    // —— 传奇 ——
    case 'legendaryGem':
      return gemArt([[0, '#FFE9A8'], [0.45, '#C479E4'], [1, '#5B2A8C']], '#C79A3A',
        `<path d="M32 34 L40 20 L48 34 Z" fill="#fff" opacity=".3"/>
         <g stroke="#FFD97A" stroke-width="1.8" opacity=".8" stroke-linecap="round"><path d="M40 6 L40 12"/><path d="M12 20 L17 24"/><path d="M68 20 L63 24"/></g>`);
    case 'goldenCrown': {
      const g = uid('crownGrad');
      return wrap(`<defs>${linear(g, [[0, '#FFF3B0'], [0.45, '#FFD24A'], [1, '#C88908']])}</defs>
        ${GROUND}
        <path d="M12 56 L16 22 L30 38 L40 16 L50 38 L64 22 L68 56 Z" fill="url(#${g})" stroke="#A86A08" stroke-width="2.5" stroke-linejoin="round"/>
        <rect x="12" y="54" width="56" height="11" rx="4" fill="url(#${g})" stroke="#A86A08" stroke-width="2.5"/>
        <circle cx="16" cy="20" r="3.4" fill="#FFF0A0"/><circle cx="40" cy="14" r="3.8" fill="#FFF0A0"/><circle cx="64" cy="20" r="3.4" fill="#FFF0A0"/>
        <circle cx="40" cy="44" r="6" fill="#E8456B" stroke="#FFF3C4" stroke-width="2"/>
        <circle cx="25" cy="47" r="4" fill="#54B8E8" stroke="#FFF3C4" stroke-width="1.5"/>
        <circle cx="55" cy="47" r="4" fill="#54B8E8" stroke="#FFF3C4" stroke-width="1.5"/>
        <path d="M16 30 L16 52" stroke="#fff" stroke-width="2.4" opacity=".5" stroke-linecap="round"/>
      `);
    }
    case 'pirateKingTreasure': {
      const g = uid('chestGrad');
      return wrap(`<defs>${linear(g, [[0, '#C5884C'], [0.5, '#9A6234'], [1, '#6E401C']])}</defs>
        ${GROUND}
        <path d="M12 42 Q40 26 68 42 L68 48 L12 48 Z" fill="url(#${g})" stroke="#4E2C0E" stroke-width="2.2"/>
        <path d="M14 48 L66 48 L62 68 L18 68 Z" fill="url(#${g})" stroke="#4E2C0E" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M20 48 L20 66 M60 48 L60 66 M14 55 L66 55" stroke="#4E2C0E" stroke-width="2" opacity=".7"/>
        <rect x="34" y="50" width="12" height="14" rx="2" fill="#E8B93C" stroke="#8A5A16" stroke-width="1.5"/>
        <circle cx="40" cy="57" r="2.6" fill="#6E401C"/>
        <g fill="#FFD45C" stroke="#C98A1E" stroke-width="1"><circle cx="30" cy="36" r="5"/><circle cx="40" cy="32" r="6"/><circle cx="51" cy="36" r="5"/></g>
        <path d="M26 22 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 Z" fill="#FFF3B0"/>
      `);
    }
    case 'whale': {
      const g = uid('whaleGrad');
      return wrap(`<defs>${linear(g, [[0, '#B7DEF8'], [0.5, '#7FB5E4'], [1, '#3E7EAE']])}</defs>
        ${GROUND}
        <path d="M14 46 Q18 26 40 26 Q58 26 64 38 L74 30 L71 44 L74 56 Q62 62 50 55 Q28 62 14 46 Z" fill="url(#${g})" stroke="#2E6FA3" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M46 26 Q44 16 48 12 Q50 20 56 22" fill="none" stroke="#BFE6FF" stroke-width="3" stroke-linecap="round"/>
        <path d="M50 45 Q56 49 62 43" fill="none" stroke="#BFE6FF" stroke-width="3" opacity=".8" stroke-linecap="round"/>
        <circle cx="59" cy="38" r="2.6" fill="#233"/>
        <circle cx="66" cy="49" r="3" fill="#FFB3C6" opacity=".7"/>
        <path d="M24 36 Q34 30 44 33" fill="none" stroke="#fff" stroke-width="2.6" opacity=".45" stroke-linecap="round"/>
      `);
    }
    default:
      return treasureArtSvg('coin');
  }
}
