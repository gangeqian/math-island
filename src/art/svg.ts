import type { AccessoryColor, AccessorySlot, FruitId, Outfit, RabbitStyle } from '../core/types';
import type { TreasureArt } from '../games/beach-treasure/types';
import { treasureArtSvg } from './treasure-art';
import { colorByName } from '../services/chest';
import { fruitById, styleById } from '../services/customization';

const NS = 'http://www.w3.org/2000/svg';

let svgIdSeed = 0;
function uniqueId(prefix: string): string {
  svgIdSeed += 1;
  return `${prefix}${svgIdSeed}`;
}

function wrap(viewBox: string, content: string, className = ''): string {
  return `<svg xmlns="${NS}" viewBox="${viewBox}" class="${className}" aria-hidden="true">${content}</svg>`;
}

/** 上装：圆领短袖上衣，覆盖身体上半部 */
function clothesLayer(color: AccessoryColor): string {
  return `<g class="acc acc-clothes">
    <path d="M50 100 Q70 96 90 100 Q102 104 101 118 L97 139 Q70 147 43 139 L39 118 Q38 104 50 100 Z" fill="${color.main}" stroke="${color.dark}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M58 100 Q70 113 82 100" fill="none" stroke="${color.dark}" stroke-width="2"/>
    <path d="M46 108 Q40 112 42 122 M94 108 Q100 112 98 122" fill="none" stroke="${color.dark}" stroke-width="2" stroke-linecap="round"/>
    <path d="M52 128 Q70 134 88 128" fill="none" stroke="${color.light}" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
  </g>`;
}

/** 下装：短裤，两条裤腿分开 */
function pantsLayer(color: AccessoryColor): string {
  return `<g class="acc acc-pants">
    <path d="M44 126 Q70 134 96 126 L95 153 Q84 157 73 148 L70 143 L67 148 Q56 157 45 153 Z" fill="${color.main}" stroke="${color.dark}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M70 134 L70 143" fill="none" stroke="${color.dark}" stroke-width="2"/>
    <path d="M50 134 Q58 138 64 138 M76 138 Q82 138 90 134" fill="none" stroke="${color.light}" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>
  </g>`;
}

/** 下装：展开的裙摆，裤装与裙装同时存在时画在外层 */
function skirtLayer(color: AccessoryColor): string {
  return `<g class="acc acc-skirt">
    <path d="M48 122 Q70 130 92 122 L107 156 Q70 164 33 156 Z" fill="${color.main}" stroke="${color.dark}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M55 128 L48 156 M70 130 L70 160 M85 128 L92 156" fill="none" stroke="${color.dark}" stroke-width="1.6" opacity="0.5"/>
    <path d="M42 150 Q70 158 98 150" fill="none" stroke="${color.light}" stroke-width="3" stroke-linecap="round" opacity="0.75"/>
  </g>`;
}

/** 鞋子：覆盖两只脚 */
function shoesLayer(color: AccessoryColor): string {
  return `<g class="acc acc-shoes">
    <ellipse cx="49" cy="155" rx="19.5" ry="11.5" fill="${color.main}" stroke="${color.dark}" stroke-width="2"/>
    <ellipse cx="91" cy="155" rx="19.5" ry="11.5" fill="${color.main}" stroke="${color.dark}" stroke-width="2"/>
    <path d="M36 153 Q49 148 62 153 M78 153 Q91 148 104 153" fill="none" stroke="${color.light}" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
  </g>`;
}

/** 帽子：戴在两耳之间的头顶 */
function hatLayer(color: AccessoryColor): string {
  return `<g class="acc acc-hat">
    <path d="M51 57 Q49 32 70 32 Q91 32 89 57 Z" fill="${color.main}" stroke="${color.dark}" stroke-width="2" stroke-linejoin="round"/>
    <ellipse cx="70" cy="58" rx="33" ry="7.5" fill="${color.main}" stroke="${color.dark}" stroke-width="2"/>
    <circle cx="70" cy="33" r="5.5" fill="${color.light}" stroke="${color.dark}" stroke-width="1.5"/>
    <path d="M58 44 Q70 40 82 44" fill="none" stroke="${color.light}" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>
  </g>`;
}

/** 领结：戴在胸前 */
function bowtieLayer(color: AccessoryColor): string {
  return `<g class="acc acc-bowtie">
    <path d="M70 108 L54 100 L54 116 Z" fill="${color.main}" stroke="${color.dark}" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M70 108 L86 100 L86 116 Z" fill="${color.main}" stroke="${color.dark}" stroke-width="1.8" stroke-linejoin="round"/>
    <circle cx="70" cy="108" r="5" fill="${color.light}" stroke="${color.dark}" stroke-width="1.6"/>
  </g>`;
}

/** 眼镜：架在眼睛上 */
function glassesLayer(color: AccessoryColor): string {
  return `<g class="acc acc-glasses">
    <circle cx="56" cy="68" r="12" fill="#FFFFFF" fill-opacity="0.25" stroke="${color.dark}" stroke-width="2.6"/>
    <circle cx="84" cy="68" r="12" fill="#FFFFFF" fill-opacity="0.25" stroke="${color.dark}" stroke-width="2.6"/>
    <path d="M68 68 Q70 65 72 68" fill="none" stroke="${color.dark}" stroke-width="2.6"/>
    <path d="M44 66 L36 62 M96 66 L104 62" fill="none" stroke="${color.dark}" stroke-width="2.6" stroke-linecap="round"/>
  </g>`;
}

/** 背包：背在身侧 */
function backpackLayer(color: AccessoryColor): string {
  return `<g class="acc acc-backpack">
    <path d="M104 100 Q122 100 122 120 L122 140 Q122 148 113 148 L104 148 Z" fill="${color.main}" stroke="${color.dark}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M104 112 Q122 112 122 116" fill="none" stroke="${color.dark}" stroke-width="1.8"/>
    <rect x="107" y="124" width="11" height="12" rx="3" fill="${color.light}" stroke="${color.dark}" stroke-width="1.4"/>
    <path d="M108 100 Q108 90 116 92" fill="none" stroke="${color.dark}" stroke-width="2.4"/>
  </g>`;
}

/** 王冠：戴在头顶的金色尖齿皇冠 */
function crownLayer(color: AccessoryColor): string {
  return `<g class="acc acc-crown">
    <path d="M50 42 L50 22 L58 31 L66 17 L74 31 L82 17 L90 31 L90 42 Z" fill="${color.main}" stroke="${color.dark}" stroke-width="2" stroke-linejoin="round"/>
    <rect x="49" y="40" width="42" height="9" rx="3" fill="${color.main}" stroke="${color.dark}" stroke-width="2"/>
    <circle cx="66" cy="27" r="3.4" fill="${color.light}" stroke="${color.dark}" stroke-width="1.2"/>
    <circle cx="74" cy="27" r="3.4" fill="${color.light}" stroke="${color.dark}" stroke-width="1.2"/>
    <circle cx="70" cy="36" r="3" fill="${color.light}" stroke="${color.dark}" stroke-width="1.2"/>
  </g>`;
}

/** 长项链：从领口垂到胸前的长链与吊坠 */
function necklaceLayer(color: AccessoryColor): string {
  return `<g class="acc acc-necklace">
    <path d="M52 100 Q70 148 88 100" fill="none" stroke="${color.dark}" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="70" cy="141" r="5" fill="${color.light}" stroke="${color.dark}" stroke-width="1.6"/>
    <path d="M70 146 L64 153 L70 162 L76 153 Z" fill="${color.main}" stroke="${color.dark}" stroke-width="1.6" stroke-linejoin="round"/>
  </g>`;
}

/** 发卡：别在头侧的蝴蝶结发夹 */
function hairpinLayer(color: AccessoryColor): string {
  return `<g class="acc acc-hairpin">
    <path d="M100 50 L86 44 L86 58 Z" fill="${color.main}" stroke="${color.dark}" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M100 50 L114 44 L114 58 Z" fill="${color.main}" stroke="${color.dark}" stroke-width="1.8" stroke-linejoin="round"/>
    <circle cx="100" cy="51" r="4.2" fill="${color.light}" stroke="${color.dark}" stroke-width="1.6"/>
    <path d="M96 56 L92 64 M104 56 L108 64" fill="none" stroke="${color.dark}" stroke-width="1.8" stroke-linecap="round"/>
  </g>`;
}

/** 手提包：拎在手边的小手提包 */
function handbagLayer(color: AccessoryColor): string {
  return `<g class="acc acc-handbag">
    <path d="M106 126 Q108 115 115 115 Q122 115 124 126" fill="none" stroke="${color.dark}" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M101 128 Q101 124 105 124 L125 124 Q129 124 129 128 L129 151 Q129 155 125 155 L105 155 Q101 155 101 151 Z" fill="${color.main}" stroke="${color.dark}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M101 133 L129 133" fill="none" stroke="${color.dark}" stroke-width="1.6"/>
    <rect x="110" y="138" width="10" height="9" rx="2.5" fill="${color.light}" stroke="${color.dark}" stroke-width="1.5"/>
  </g>`;
}

/** 双麻花辫：从头部两侧自然垂到肩头，末端系蝴蝶结（不再竖在头顶） */
function braidLayer(color: AccessoryColor): string {
  const side = (rootX: number, dir: number): string => {
    const a = rootX + dir * 3; // 上节
    const b = rootX + dir * 6; // 中节
    const c = rootX + dir * 8; // 末节
    return `
      <path d="M${rootX} 58 Q${a} 84 ${c} 106" fill="none" stroke="${color.dark}" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="${a}" cy="70" rx="7.6" ry="9" fill="${color.main}" stroke="${color.dark}" stroke-width="2"/>
      <ellipse cx="${b}" cy="84" rx="6.8" ry="8" fill="${color.main}" stroke="${color.dark}" stroke-width="2"/>
      <ellipse cx="${c}" cy="97" rx="6" ry="7.2" fill="${color.main}" stroke="${color.dark}" stroke-width="2"/>
      <path d="M${a - 4} 66 Q${a} 71 ${a + 4} 66 M${a - 4} 75 Q${a} 71 ${a + 4} 75" fill="none" stroke="${color.dark}" stroke-width="1.3" opacity="0.55" stroke-linecap="round"/>
      <path d="M${b - 4} 80 Q${b} 85 ${b + 4} 80 M${b - 4} 89 Q${b} 85 ${b + 4} 89" fill="none" stroke="${color.dark}" stroke-width="1.3" opacity="0.55" stroke-linecap="round"/>
      <path d="M${c - 3.5} 93 Q${c} 98 ${c + 3.5} 93 M${c - 3.5} 102 Q${c} 98 ${c + 3.5} 102" fill="none" stroke="${color.dark}" stroke-width="1.2" opacity="0.55" stroke-linecap="round"/>
      <circle cx="${c}" cy="107" r="3.2" fill="${color.light}" stroke="${color.dark}" stroke-width="1.3"/>
      <path d="M${c} 107 L${c - 9} 102 L${c - 9} 113 Z M${c} 107 L${c + 9} 102 L${c + 9} 113 Z" fill="${color.light}" stroke="${color.dark}" stroke-width="1.4" stroke-linejoin="round"/>
      <circle cx="${c}" cy="107" r="2.6" fill="${color.main}" stroke="${color.dark}" stroke-width="1.1"/>`;
  };
  return `<g class="acc acc-braid">${side(40, -1)}${side(100, 1)}</g>`;
}

/** 按造型绘制两只耳朵：垂耳圆润下垂、圆耳短小、长耳挺拔、尖耳与无耳 */
function earsLayer(fur: string, furShade: string, inner: string, earType: 'flop' | 'round' | 'long' | 'pointy' | 'none'): string {
  if (earType === 'none') return '';
  if (earType === 'pointy') {
    return `<path d="M50 58 L40 12 Q49 20 58 52 Z" fill="${fur}" stroke="${furShade}" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M50 52 L45 24 Q51 30 55 49 Z" fill="${inner}"/>
      <path d="M90 58 L100 12 Q91 20 82 52 Z" fill="${fur}" stroke="${furShade}" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M90 52 L95 24 Q89 30 85 49 Z" fill="${inner}"/>`;
  }
  if (earType === 'flop') {
    return `<path d="M52 56 C30 50 20 70 26 92 C31 106 45 100 52 82 Z" fill="${fur}" stroke="${furShade}" stroke-width="1.5"/>
      <path d="M49 62 C33 60 28 74 33 88 C37 96 45 90 49 78 Z" fill="${inner}"/>
      <path d="M88 56 C110 50 120 70 114 92 C109 106 95 100 88 82 Z" fill="${fur}" stroke="${furShade}" stroke-width="1.5"/>
      <path d="M91 62 C107 60 112 74 107 88 C103 96 95 90 91 78 Z" fill="${inner}"/>`;
  }
  if (earType === 'round') {
    return `<circle cx="49" cy="40" r="19" fill="${fur}" stroke="${furShade}" stroke-width="1.5"/>
      <circle cx="49" cy="40" r="11" fill="${inner}"/>
      <circle cx="91" cy="40" r="19" fill="${fur}" stroke="${furShade}" stroke-width="1.5"/>
      <circle cx="91" cy="40" r="11" fill="${inner}"/>`;
  }
  return `<path d="M50 56 C40 18 43 -2 55 -2 C66 -2 65 28 62 56 Z" fill="${fur}" stroke="${furShade}" stroke-width="1.5"/>
    <path d="M54 50 C48 20 50 6 56 6 C61 6 60 28 58 50 Z" fill="${inner}"/>
    <path d="M90 56 C100 18 97 -2 85 -2 C74 -2 75 28 78 56 Z" fill="${fur}" stroke="${furShade}" stroke-width="1.5"/>
    <path d="M86 50 C92 20 90 6 84 6 C79 6 80 28 82 50 Z" fill="${inner}"/>`;
}

/** 奶茶斑点的脸上的小斑点 */
function spotsLayer(shade: string): string {
  return `<g class="acc-spots"><ellipse cx="50" cy="60" rx="4.5" ry="3.2" transform="rotate(-25 50 60)" fill="${shade}" opacity="0.7"/>
    <ellipse cx="92" cy="55" rx="3.6" ry="2.6" transform="rotate(20 92 55)" fill="${shade}" opacity="0.7"/>
    <ellipse cx="47" cy="93" rx="3" ry="2.2" fill="${shade}" opacity="0.55"/></g>`;
}

/**
 * 拉布布的专属长尖耳：向外上方高高竖起，内耳带标志性锯齿纹。
 * 比普通尖耳更长更张扬，是它最好认的轮廓。
 */
function labubuEarsLayer(fur: string, furShade: string, inner: string): string {
  return `<g class="labubu-ear">
    <path d="M49 54 C32 44 18 16 26 4 C29 -1 43 12 58 48 Z" fill="${fur}" stroke="${furShade}" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M49 49 C38 38 29 18 31 11 L35 21 L40 14 L44 25 L49 18 L51 45 Z" fill="${inner}"/>
    <path d="M91 54 C108 44 122 16 114 4 C111 -1 97 12 82 48 Z" fill="${fur}" stroke="${furShade}" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M91 49 C102 38 111 18 109 11 L105 21 L100 14 L96 25 L91 18 L89 45 Z" fill="${inner}"/>
  </g>`;
}

/** 爱心萌可的粉色长发：后发从头部两侧披到肩头，画在身体与耳朵之后 */
function mengkeBackHairLayer(hair: string, hairShade: string): string {
  return `<g class="mengke-hair mengke-hair-back">
    <path d="M42 58 C26 66 22 108 32 136 C38 145 54 141 55 126 L55 58 Z" fill="${hair}" stroke="${hairShade}" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M98 58 C114 66 118 108 108 136 C102 145 86 141 85 126 L85 58 Z" fill="${hair}" stroke="${hairShade}" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M34 104 Q40 112 45 108 M106 104 Q100 112 95 108" fill="none" stroke="${hairShade}" stroke-width="1.6" stroke-linecap="round" opacity="0.6"/>
  </g>`;
}

/** 爱心萌可的蓬松刘海：从头顶垂下、中间微分，画在头部之上、眼睛之上 */
function mengkeFrontHairLayer(hair: string, hairShade: string): string {
  return `<g class="mengke-hair mengke-hair-front">
    <path d="M33 66 C29 30 48 22 70 22 C92 22 111 30 107 66 C99 50 90 44 82 51 C76 40 64 40 58 51 C50 44 41 50 33 66 Z" fill="${hair}" stroke="${hairShade}" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M40 52 Q47 40 56 44 M100 52 Q93 40 84 44" fill="none" stroke="${hairShade}" stroke-width="1.6" stroke-linecap="round" opacity="0.6"/>
    <path d="M70 30 C66 22 54 26 56 35 C58 42 70 48 70 48 C70 48 82 42 84 35 C86 26 74 22 70 30 Z" fill="#FF5C8A" stroke="#E23D70" stroke-width="1.2" stroke-linejoin="round"/>
  </g>`;
}

/**
 * 小动物的脸部专属特征，叠在眼睛与鼻子之上，让每款一眼可辨。
 * 兔子本体返回空串，不影响原有五款造型。
 */
function faceFeaturesLayer(kind: string): string {
  if (kind === 'panda') {
    return `<g class="face-feature"><ellipse cx="56" cy="69" rx="11" ry="13" fill="#3D3230" transform="rotate(-18 56 69)"/>
      <ellipse cx="84" cy="69" rx="11" ry="13" fill="#3D3230" transform="rotate(18 84 69)"/>
      <circle cx="59" cy="66" r="2" fill="#fff"/><circle cx="87" cy="66" r="2" fill="#fff"/>
      <ellipse cx="70" cy="85" rx="5" ry="3.6" fill="#3D3230"/></g>`;
  }
  if (kind === 'tiger') {
    return `<g class="face-feature" fill="#5A3B12">
      <path d="M66 44 L68 58 L72 58 L74 44 L70 49 Z"/>
      <path d="M48 58 Q44 66 48 74 L53 70 Q51 64 53 60 Z"/>
      <path d="M92 58 Q96 66 92 74 L87 70 Q89 64 87 60 Z"/>
      <ellipse cx="70" cy="84" rx="5" ry="3.6" fill="#5A3B12"/></g>`;
  }
  if (kind === 'bear') {
    return `<g class="face-feature"><ellipse cx="70" cy="86" rx="12" ry="9" fill="#EBC6A0"/>
      <ellipse cx="70" cy="82" rx="5" ry="3.6" fill="#6B4B35"/></g>`;
  }
  if (kind === 'fox') {
    return `<g class="face-feature"><path d="M42 76 Q52 74 56 88 Q46 90 42 76 Z" fill="#FFF0D9"/>
      <path d="M98 76 Q88 74 84 88 Q94 90 98 76 Z" fill="#FFF0D9"/>
      <ellipse cx="70" cy="85" rx="5" ry="3.6" fill="#5A3020"/></g>`;
  }
  if (kind === 'penguin') {
    return `<g class="face-feature"><path d="M60 82 L80 82 L70 94 Z" fill="#FFB52E" stroke="#D8891A" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M46 100 Q70 140 94 100 Q92 142 70 146 Q48 142 46 100 Z" fill="#FFFFFF" opacity="0.92"/></g>`;
  }
  if (kind === 'unicorn') {
    return `<g class="face-feature"><path d="M70 8 L62 40 Q70 34 78 40 Z" fill="#FFD447" stroke="#E0A93B" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M64 24 L76 24 M66 32 L74 32" stroke="#E0A93B" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="46" cy="52" r="3" fill="#FF8FA3"/><circle cx="94" cy="50" r="2.6" fill="#B388FF"/></g>`;
  }
  if (kind === 'labubu') {
    // 标志性的咧嘴大笑：深色口腔里露出一整排锯齿尖牙
    return `<g class="face-feature labubu-face">
      <path d="M52 84 Q70 81 88 84 Q86 101 70 101 Q54 101 52 84 Z" fill="#7A3B33" stroke="#4E2A24" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M55 85 L58 92 L61 86 L64 93 L67 87 L70 94 L73 87 L76 93 L79 86 L82 92 L85 85 Q70 89 55 85 Z" fill="#FFFFFF"/>
      <ellipse cx="43" cy="83" rx="6" ry="3.4" fill="#E8897E" opacity="0.75"/><ellipse cx="97" cy="83" rx="6" ry="3.4" fill="#E8897E" opacity="0.75"/>
      <path d="M40 74 L46 77 M100 74 L94 77" stroke="#8FA270" stroke-width="1.6" stroke-linecap="round" opacity="0.7"/></g>`;
  }
  if (kind === 'mengke') {
    // 大眼睛高光配额头爱心，凸显软萌的卡通感，长发由专属发层绘制
    return `<g class="face-feature mengke-face">
      <circle cx="49" cy="66" r="2.8" fill="#FFFFFF"/><circle cx="91" cy="66" r="2.8" fill="#FFFFFF"/>
      <circle cx="53" cy="72" r="1.4" fill="#FFFFFF" opacity="0.8"/><circle cx="95" cy="72" r="1.4" fill="#FFFFFF" opacity="0.8"/>
      <ellipse cx="70" cy="84" rx="4.5" ry="3" fill="#C24B6E"/></g>`;
  }
  return '';
}

/**
 * 小兔子 SVG。outfit 为当前穿戴的饰品，按部位绘制，替换时只改变对应部位。
 * style 为兔子本体造型（默认 snow 保持旧调用与 logo 不变），可与饰品叠加。
 */
export function rabbitSvg(
  mood: 'idle' | 'jump' | 'happy' = 'idle',
  outfit: Outfit = {},
  style: RabbitStyle = 'snow',
  tint: FruitId | null = null,
): string {
  const def = styleById(style);
  // 吃过水果后本体毛色换成水果色，耳朵内侧与阴影用同色系浅深两档
  const fruit = tint ? fruitById(tint) : null;
  const fur = fruit?.color ?? def.fur;
  const furShade = fruit?.dark ?? def.furShade;
  const earInner = fruit?.light ?? def.earInner;
  const shadowId = uniqueId('rbShadow');
  const bodyId = uniqueId('rbBody');
  const tilt = mood === 'jump' ? 'rotate(-10 70 100)' : mood === 'happy' ? 'rotate(3 70 100)' : '';
  const eye = mood === 'happy'
    ? '<path d="M50 68 Q56 61 62 68 M78 68 Q84 61 90 68" fill="none" stroke="#3D3230" stroke-width="3.2" stroke-linecap="round"/>'
    : '<ellipse cx="56" cy="68" rx="5" ry="6" fill="#3D3230"/><circle cx="57.6" cy="66" r="1.8" fill="#fff"/><ellipse cx="84" cy="68" rx="5" ry="6" fill="#3D3230"/><circle cx="85.6" cy="66" r="1.8" fill="#fff"/>';
  // 饰品按从里到外顺序绘制：裤子、裙子、上衣、身体、鞋子、帽子、领结、眼镜、背包，
  // 以及新增的长辫、发卡、王冠、项链、手提包。
  const pants = outfit.pants ? pantsLayer(colorByName(outfit.pants.colorName)) : '';
  const skirt = outfit.skirt ? skirtLayer(colorByName(outfit.skirt.colorName)) : '';
  const clothes = outfit.clothes ? clothesLayer(colorByName(outfit.clothes.colorName)) : '';
  const shoes = outfit.shoes ? shoesLayer(colorByName(outfit.shoes.colorName)) : '';
  const hat = outfit.hat ? hatLayer(colorByName(outfit.hat.colorName)) : '';
  const bowtie = outfit.bowtie ? bowtieLayer(colorByName(outfit.bowtie.colorName)) : '';
  const glasses = outfit.glasses ? glassesLayer(colorByName(outfit.glasses.colorName)) : '';
  const backpack = outfit.backpack ? backpackLayer(colorByName(outfit.backpack.colorName)) : '';
  const crown = outfit.crown ? crownLayer(colorByName(outfit.crown.colorName)) : '';
  const necklace = outfit.necklace ? necklaceLayer(colorByName(outfit.necklace.colorName)) : '';
  const hairpin = outfit.hairpin ? hairpinLayer(colorByName(outfit.hairpin.colorName)) : '';
  const handbag = outfit.handbag ? handbagLayer(colorByName(outfit.handbag.colorName)) : '';
  const braid = outfit.braid ? braidLayer(colorByName(outfit.braid.colorName)) : '';
  const explorerGear = style === 'explorer' ? `
      <path d="M34 58 Q70 18 106 58 L104 64 Q70 46 36 64 Z" fill="#C9952F" stroke="#8A6418" stroke-width="2"/>
      <path d="M28 60 Q70 34 112 60 L108 68 Q70 48 32 68 Z" fill="#F2C75C" stroke="#A97B1E" stroke-width="2"/>
      <circle cx="70" cy="42" r="7" fill="#FFE9A8" stroke="#A97B1E" stroke-width="2"/>
      <circle cx="111" cy="126" r="9" fill="#FFF0C2" stroke="#A97B1E" stroke-width="2"/>
      <path d="M111 121 L111 126 L115 129" fill="none" stroke="#B23A2B" stroke-width="2" stroke-linecap="round"/>` : '';
  // 拉布布用专属长尖耳与普通造型区分，其余沿用 earsLayer
  const ears = def.kind === 'labubu'
    ? labubuEarsLayer(fur, furShade, earInner)
    : earsLayer(fur, furShade, earInner, def.earType);
  const spots = def.spots ? spotsLayer(furShade) : '';
  const features = faceFeaturesLayer(def.kind);
  // 萌可的长发分后发与刘海两层：后发披在身后，刘海盖在额头且位于眼睛之上
  const isMengke = def.kind === 'mengke';
  const isLabubu = def.kind === 'labubu';
  const backHair = isMengke ? mengkeBackHairLayer(fur, furShade) : '';
  const frontHair = isMengke ? mengkeFrontHairLayer(fur, furShade) : '';
  // 拉布布有专属大牙，跳过默认的小鼻子小嘴，避免与咧嘴笑重叠
  const defaultMouth = isLabubu ? '' : `
      <path d="M63 80 Q70 86 77 80 Q70 78 63 80 Z" fill="#F27A8D"/>
      <path d="M70 85 Q64 92 58 86 M70 85 Q76 92 82 86" fill="none" stroke="#B77C7C" stroke-width="2.2" stroke-linecap="round"/>`;
  return wrap('0 0 140 175', `
    <defs>
      <filter id="${shadowId}" x="-30%" y="-30%" width="160%" height="170%">
        <feDropShadow dx="0" dy="5" stdDeviation="4" flood-color="#6B4B35" flood-opacity="0.25"/>
      </filter>
      <linearGradient id="${bodyId}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${fur}"/><stop offset="100%" stop-color="${furShade}"/>
      </linearGradient>
    </defs>
    <ellipse cx="70" cy="165" rx="38" ry="7" fill="#3D6B4A" opacity="0.18"/>
    <g transform="${tilt}" filter="url(#${shadowId})">
      <circle cx="114" cy="122" r="13" fill="${fur}"/>
      <ellipse cx="49" cy="153" rx="18" ry="10" fill="${fur}"/>
      <ellipse cx="91" cy="153" rx="18" ry="10" fill="${fur}"/>
      ${shoes}
      <ellipse cx="70" cy="122" rx="34" ry="37" fill="url(#${bodyId})"/>
      ${backHair}
      ${pants}
      ${skirt}
      ${ears}
      ${clothes}
      <circle cx="70" cy="75" r="${isLabubu ? 44 : 38}" fill="url(#${bodyId})"/>
      ${spots}
      ${frontHair}
      ${hairpin}
      ${braid}
      ${necklace}
      ${eye}
      ${features}
      <ellipse cx="45" cy="84" rx="7.5" ry="4.5" fill="#FF9BB0" opacity="0.7"/>
      <ellipse cx="95" cy="84" rx="7.5" ry="4.5" fill="#FF9BB0" opacity="0.7"/>
      ${defaultMouth}
      ${glasses}
      <ellipse cx="52" cy="119" rx="8" ry="14" transform="rotate(12 52 119)" fill="${fur}"/>
      <ellipse cx="88" cy="119" rx="8" ry="14" transform="rotate(-12 88 119)" fill="${fur}"/>
      <path d="M48 101 Q70 112 92 101 L90 110 Q70 119 50 110 Z" fill="#FFB84D"/>
      <circle cx="70" cy="110" r="4.5" fill="#FFD97A" stroke="#E99A28" stroke-width="1"/>
      ${bowtie}
      ${backpack}
      ${handbag}
      ${hat}
      ${crown}
      ${explorerGear}
    </g>
  `, 'rabbit-svg');
}

/** 单独展示的一件饰品图标，用于宝箱选项卡片 */
export function accessoryIconSvg(slot: AccessorySlot, colorName = '蜜桃粉'): string {
  const color = colorByName(colorName);
  let art = '';
  if (slot === 'hat') {
    art = `<path d="M8 32 Q8 10 24 10 Q40 10 40 32 Z" fill="${color.main}" stroke="${color.dark}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="4" y="31" width="40" height="8" rx="4" fill="${color.main}" stroke="${color.dark}" stroke-width="2"/>
      <circle cx="24" cy="9" r="4" fill="${color.light}" stroke="${color.dark}" stroke-width="1.5"/>`;
  } else if (slot === 'clothes') {
    art = `<path d="M16 8 L8 14 L13 22 L17 19 L17 40 L31 40 L31 19 L35 22 L40 14 L32 8 Q24 15 16 8 Z" fill="${color.main}" stroke="${color.dark}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M17 30 Q24 34 31 30" fill="none" stroke="${color.light}" stroke-width="2.5" stroke-linecap="round"/>`;
  } else if (slot === 'pants') {
    art = `<path d="M13 7 L35 7 L34 36 L26 36 L24 20 L22 36 L14 36 Z" fill="${color.main}" stroke="${color.dark}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M13 13 L35 13" stroke="${color.dark}" stroke-width="1.6"/>`;
  } else if (slot === 'skirt') {
    art = `<path d="M17 8 L31 8 L40 38 L8 38 Z" fill="${color.main}" stroke="${color.dark}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M16 14 L11 36 M24 14 L24 37 M32 14 L37 36" stroke="${color.light}" stroke-width="2" opacity="0.65"/>`;
  } else if (slot === 'shoes') {
    art = `<path d="M6 18 Q6 10 16 10 L20 24 Q26 28 26 34 L6 34 Q2 28 6 18 Z" fill="${color.main}" stroke="${color.dark}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M42 18 Q42 10 32 10 L28 24 Q22 28 22 34 L42 34 Q46 28 42 18 Z" fill="${color.main}" stroke="${color.dark}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M10 30 Q16 27 22 30 M26 30 Q32 27 38 30" fill="none" stroke="${color.light}" stroke-width="2" stroke-linecap="round"/>`;
  } else if (slot === 'bowtie') {
    art = `<path d="M24 22 L8 13 L8 31 Z" fill="${color.main}" stroke="${color.dark}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M24 22 L40 13 L40 31 Z" fill="${color.main}" stroke="${color.dark}" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="24" cy="22" r="6" fill="${color.light}" stroke="${color.dark}" stroke-width="2"/>`;
  } else if (slot === 'glasses') {
    art = `<circle cx="14" cy="22" r="10" fill="#FFFFFF" fill-opacity="0.3" stroke="${color.dark}" stroke-width="2.6"/>
      <circle cx="34" cy="22" r="10" fill="#FFFFFF" fill-opacity="0.3" stroke="${color.dark}" stroke-width="2.6"/>
      <path d="M24 22 Q24 19 26 22 M4 20 L0 17 M44 20 L48 17" fill="none" stroke="${color.dark}" stroke-width="2.6" stroke-linecap="round"/>`;
  } else if (slot === 'backpack') {
    art = `<path d="M12 10 Q24 8 36 10 Q40 10 40 18 L40 36 Q40 40 36 40 L12 40 Q8 40 8 36 L8 18 Q8 10 12 10 Z" fill="${color.main}" stroke="${color.dark}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M8 20 Q24 22 40 20" fill="none" stroke="${color.dark}" stroke-width="1.8"/>
      <rect x="17" y="26" width="14" height="12" rx="3" fill="${color.light}" stroke="${color.dark}" stroke-width="1.6"/>
      <path d="M17 10 Q17 3 24 4 Q31 3 31 10" fill="none" stroke="${color.dark}" stroke-width="2.4"/>`;
  } else if (slot === 'crown') {
    art = `<path d="M6 34 L6 14 L14 23 L24 8 L34 23 L42 14 L42 34 Z" fill="${color.main}" stroke="${color.dark}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="5" y="33" width="38" height="8" rx="2.5" fill="${color.main}" stroke="${color.dark}" stroke-width="2"/>
      <circle cx="20" cy="22" r="3" fill="${color.light}" stroke="${color.dark}" stroke-width="1.2"/>
      <circle cx="28" cy="22" r="3" fill="${color.light}" stroke="${color.dark}" stroke-width="1.2"/>
      <circle cx="24" cy="31" r="2.6" fill="${color.light}" stroke="${color.dark}" stroke-width="1.2"/>`;
  } else if (slot === 'necklace') {
    art = `<path d="M10 8 Q24 40 38 8" fill="none" stroke="${color.dark}" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="24" cy="34" r="4" fill="${color.light}" stroke="${color.dark}" stroke-width="1.6"/>
      <path d="M24 38 L18 44 L24 50 L30 44 Z" fill="${color.main}" stroke="${color.dark}" stroke-width="1.6" stroke-linejoin="round"/>`;
  } else if (slot === 'hairpin') {
    art = `<path d="M24 24 L8 14 L8 34 Z" fill="${color.main}" stroke="${color.dark}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M24 24 L40 14 L40 34 Z" fill="${color.main}" stroke="${color.dark}" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="24" cy="24" r="5" fill="${color.light}" stroke="${color.dark}" stroke-width="2"/>
      <path d="M18 34 L14 42 M30 34 L34 42" fill="none" stroke="${color.dark}" stroke-width="2" stroke-linecap="round"/>`;
  } else if (slot === 'handbag') {
    art = `<path d="M16 14 Q17 5 24 5 Q31 5 32 14" fill="none" stroke="${color.dark}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M10 15 Q10 12 13 12 L35 12 Q38 12 38 15 L38 38 Q38 41 35 41 L13 41 Q10 41 10 38 Z" fill="${color.main}" stroke="${color.dark}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M10 20 L38 20" fill="none" stroke="${color.dark}" stroke-width="1.6"/>
      <rect x="19" y="25" width="10" height="9" rx="2" fill="${color.light}" stroke="${color.dark}" stroke-width="1.5"/>`;
  } else {
    // braid 双麻花辫：两条从两侧垂下的小辫子
    art = `<path d="M14 8 Q9 24 11 36 M34 8 Q39 24 37 36" fill="none" stroke="${color.dark}" stroke-width="1.8" stroke-linecap="round"/>
      <ellipse cx="13" cy="15" rx="5.4" ry="6" fill="${color.main}" stroke="${color.dark}" stroke-width="1.8"/>
      <ellipse cx="11.5" cy="25" rx="4.8" ry="5.4" fill="${color.main}" stroke="${color.dark}" stroke-width="1.8"/>
      <ellipse cx="11" cy="34" rx="4.2" ry="4.6" fill="${color.main}" stroke="${color.dark}" stroke-width="1.8"/>
      <ellipse cx="35" cy="15" rx="5.4" ry="6" fill="${color.main}" stroke="${color.dark}" stroke-width="1.8"/>
      <ellipse cx="36.5" cy="25" rx="4.8" ry="5.4" fill="${color.main}" stroke="${color.dark}" stroke-width="1.8"/>
      <ellipse cx="37" cy="34" rx="4.2" ry="4.6" fill="${color.main}" stroke="${color.dark}" stroke-width="1.8"/>
      <path d="M11 38 L5 35 L5 42 Z M11 38 L17 35 L17 42 Z M37 38 L31 35 L31 42 Z M37 38 L43 35 L43 42 Z" fill="${color.light}" stroke="${color.dark}" stroke-width="1.2" stroke-linejoin="round"/>
      <circle cx="11" cy="38" r="2.2" fill="${color.main}" stroke="${color.dark}" stroke-width="1"/>
      <circle cx="37" cy="38" r="2.2" fill="${color.main}" stroke="${color.dark}" stroke-width="1"/>`;
  }
  return wrap('0 0 48 44', art, 'accessory-icon');
}

export function chestSvg(open: boolean): string {
  const lid = open
    ? '<g transform="rotate(-72 22 60)"><path d="M20 58 Q20 24 48 22 L112 22 Q140 24 140 58 Z" fill="#A9713F" stroke="#7A4B28" stroke-width="3"/><path d="M28 52 Q28 30 50 29 L110 29 Q132 30 132 52 Z" fill="#C68A50" opacity="0.7"/></g>'
    : '<path d="M20 58 Q20 24 48 22 L112 22 Q140 24 140 58 Z" fill="#A9713F" stroke="#7A4B28" stroke-width="3"/><path d="M28 52 Q28 30 50 29 L110 29 Q132 30 132 52 Z" fill="#C68A50" opacity="0.7"/>';
  const glow = open
    ? '<ellipse cx="80" cy="58" rx="58" ry="26" fill="#FFE07A" opacity="0.75"/><path d="M80 16 L86 31 L102 33 L90 44 L94 60 L80 52 L66 60 L70 44 L58 33 L74 31 Z" fill="#FFF0A8" opacity="0.9"/>'
    : '';
  return wrap('0 0 160 140', `
    <defs>
      <filter id="chShadow" x="-30%" y="-30%" width="160%" height="170%">
        <feDropShadow dx="0" dy="6" stdDeviation="4" flood-color="#5B3C22" flood-opacity="0.3"/>
      </filter>
    </defs>
    <ellipse cx="80" cy="132" rx="58" ry="8" fill="#356B3A" opacity="0.2"/>
    ${glow}
    <g filter="url(#chShadow)">
      ${lid}
      <rect x="20" y="58" width="120" height="64" rx="9" fill="#9A6234" stroke="#70401F" stroke-width="3"/>
      <rect x="28" y="66" width="104" height="48" rx="5" fill="#B87D45" opacity="0.75"/>
      <path d="M46 66 L46 114 M114 66 L114 114" stroke="#E5B65C" stroke-width="6" opacity="0.85"/>
      <rect x="68" y="52" width="24" height="26" rx="5" fill="#F6C343" stroke="#C88A16" stroke-width="2.5"/>
      <circle cx="80" cy="64" r="4" fill="#8A5A20"/>
    </g>
  `, 'chest-svg');
}

export function stoneSvg(variant = 0): string {
  const tones = [
    ['#E1D0B6', '#BBA687'],
    ['#D6CBBE', '#A99A8A'],
    ['#E5D2B0', '#BCA57E'],
  ];
  const [light, dark] = tones[variant % tones.length];
  return wrap('0 0 120 76', `
    <defs>
      <linearGradient id="stG${variant}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${light}"/><stop offset="100%" stop-color="${dark}"/>
      </linearGradient>
      <filter id="stSh${variant}" x="-20%" y="-20%" width="140%" height="150%">
        <feDropShadow dx="0" dy="4" stdDeviation="3" flood-color="#1B5D80" flood-opacity="0.3"/>
      </filter>
    </defs>
    <ellipse cx="60" cy="68" rx="44" ry="6" fill="#1D6E9C" opacity="0.22"/>
    <g filter="url(#stSh${variant})">
      <path d="M12 54 Q8 30 34 20 Q56 10 82 18 Q108 24 110 48 Q112 64 88 66 L34 66 Q14 64 12 54 Z" fill="url(#stG${variant})" stroke="#9E8A6B" stroke-width="2.5"/>
      <path d="M24 36 Q44 22 70 26" fill="none" stroke="#FFF7E8" stroke-width="4" stroke-linecap="round" opacity="0.55"/>
      <ellipse cx="88" cy="46" rx="8" ry="4" fill="#9E8A6B" opacity="0.35"/>
    </g>
  `, 'stone-svg');
}

export function cloudSvg(): string {
  return wrap('0 0 180 80', `
    <g fill="#FFFFFF" opacity="0.95">
      <ellipse cx="54" cy="48" rx="42" ry="24"/>
      <ellipse cx="94" cy="36" rx="38" ry="30"/>
      <ellipse cx="132" cy="50" rx="36" ry="22"/>
      <rect x="44" y="48" width="98" height="20" rx="10"/>
    </g>
    <ellipse cx="92" cy="68" rx="62" ry="6" fill="#B8E4F7" opacity="0.45"/>
  `, 'cloud-svg');
}

export function treeSvg(variant = 0): string {
  const greens = [
    ['#7CC65A', '#4E9E3C'],
    ['#8FD36A', '#57A847'],
    ['#6FBB54', '#3F8E35'],
  ];
  const [light, dark] = greens[variant % greens.length];
  return wrap('0 0 120 170', `
    <defs>
      <linearGradient id="trG${variant}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${light}"/><stop offset="100%" stop-color="${dark}"/>
      </linearGradient>
    </defs>
    <ellipse cx="60" cy="162" rx="34" ry="6" fill="#3D7A37" opacity="0.2"/>
    <path d="M52 160 L52 96 L68 96 L68 160 Z" fill="#9A6B3F"/>
    <path d="M60 96 L60 152" stroke="#7A4F2C" stroke-width="3"/>
    <circle cx="60" cy="74" r="42" fill="url(#trG${variant})"/>
    <circle cx="32" cy="92" r="27" fill="url(#trG${variant})"/>
    <circle cx="88" cy="90" r="28" fill="url(#trG${variant})"/>
    <circle cx="48" cy="52" r="24" fill="${light}" opacity="0.55"/>
  `, 'tree-svg');
}

export function flowerSvg(color = '#FF8FA3'): string {
  return wrap('0 0 44 56', `
    <path d="M22 52 L22 28" stroke="#4E9E3C" stroke-width="3" stroke-linecap="round"/>
    <path d="M22 42 Q12 38 10 46 Q18 48 22 42 Z" fill="#69B84F"/>
    <g fill="${color}">
      <ellipse cx="22" cy="11" rx="7" ry="10"/>
      <ellipse cx="22" cy="29" rx="7" ry="10"/>
      <ellipse cx="13" cy="20" rx="10" ry="7"/>
      <ellipse cx="31" cy="20" rx="10" ry="7"/>
    </g>
    <circle cx="22" cy="20" r="6" fill="#FFD166" stroke="#E9A93B" stroke-width="1.5"/>
  `, 'flower-svg');
}

function fruitBase(body: string, className: string): string {
  return wrap('0 0 44 46', body, className);
}

export function appleSvg(): string {
  return fruitBase(`
    <path d="M22 13 C12 6 4 14 6 26 C8 38 17 43 22 39 C27 43 36 38 38 26 C40 14 32 6 22 13 Z" fill="#F2635F" stroke="#D44845" stroke-width="1.5"/>
    <path d="M22 13 Q22 6 28 4" stroke="#7A5230" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M24 9 Q31 3 36 8 Q30 14 24 9 Z" fill="#6DBE52"/>
    <ellipse cx="14" cy="20" rx="4" ry="6" fill="#FFFFFF" opacity="0.45" transform="rotate(-20 14 20)"/>
  `, 'apple-svg');
}

export function ballSvg(): string {
  return fruitBase(`
    <circle cx="22" cy="23" r="18" fill="#63B8F0" stroke="#3E95CE" stroke-width="1.5"/>
    <path d="M8 14 Q22 30 36 14 M8 32 Q22 16 36 32" fill="none" stroke="#DFF4FF" stroke-width="3" opacity="0.8"/>
    <circle cx="15" cy="15" r="5" fill="#FFFFFF" opacity="0.55"/>
  `, 'ball-svg');
}

export function carrotSvg(): string {
  return wrap('0 0 44 52', `
    <path d="M22 18 L10 46 Q22 52 34 46 Z" fill="#F59A3C" stroke="#DB7D24" stroke-width="1.5"/>
    <path d="M16 32 L14 44 M22 30 L22 48 M28 32 L30 44" stroke="#DB7D24" stroke-width="1.5" opacity="0.6"/>
    <path d="M22 20 Q14 8 8 10 Q14 20 22 20 Z M22 20 Q30 8 36 10 Q30 20 22 20 Z M22 20 Q22 6 22 4 Q18 12 22 20 Z" fill="#69B84F"/>
  `, 'carrot-svg');
}

export function starSvg(filled = true): string {
  return wrap('0 0 44 44', `
    <path d="M22 3 L28 15 L41 17 L31 26 L34 39 L22 33 L10 39 L13 26 L3 17 L16 15 Z"
      fill="${filled ? '#FFD447' : '#E8E4D8'}"
      stroke="${filled ? '#E9A825' : '#CFC9BA'}" stroke-width="2" stroke-linejoin="round"/>
    ${filled ? '<path d="M18 14 L22 9 L26 14" fill="none" stroke="#FFF3B0" stroke-width="2.5" stroke-linecap="round"/>' : ''}
  `, 'star-svg');
}

export function coinSvg(): string {
  return wrap('0 0 44 44', `
    <defs><linearGradient id="coinG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFE07A"/><stop offset="100%" stop-color="#E9A825"/></linearGradient></defs>
    <circle cx="22" cy="22" r="19" fill="url(#coinG)" stroke="#C88715" stroke-width="2"/>
    <circle cx="22" cy="22" r="13" fill="none" stroke="#FFF0B0" stroke-width="2.5" opacity="0.9"/>
    <path d="M22 13 L25 19 L32 20 L27 25 L28 32 L22 29 L16 32 L17 25 L12 20 L19 19 Z" fill="#FFF3B8"/>
  `, 'coin-svg');
}

export function tenFrameSvg(filled: number, total: number, takeAway = 0, label = ''): string {
  const slots = Array.from({ length: 10 }, (_, index) => {
    const count = Math.min(Math.max(filled - index, 0), 1);
    const removed = index >= filled - takeAway && takeAway > 0 && index < filled;
    return `<rect x="${8 + (index % 5) * 34}" y="${34 + Math.floor(index / 5) * 34}" width="28" height="28" rx="6" fill="${count ? (removed ? '#FFD9D9' : '#FFD166') : '#FFFFFF'}" stroke="#B7D8E8" stroke-width="2"/>${count ? `<circle cx="${22 + (index % 5) * 34}" cy="${48 + Math.floor(index / 5) * 34}" r="9" fill="${removed ? '#F29191' : '#F6A93B'}"/>` : ''}`;
  }).join('');
  const extra = Math.max(0, Math.min(total - 10, 10));
  const extraSlots = extra === 0 ? '' : Array.from({ length: extra }, (_, index) =>
    `<circle cx="${22 + index * 34}" cy="112" r="11" fill="#F6A93B" stroke="#D98B26" stroke-width="1.5"/>`,
  ).join('');
  return wrap('0 0 190 130', `
    <text x="95" y="20" text-anchor="middle" font-size="14" fill="#4A6B7C" font-family="sans-serif">${label}</text>
    ${slots}${extraSlots}
  `, 'ten-frame-svg');
}

export function logoRabbitSvg(): string {
  return wrap('0 0 260 240', `
    <defs>
      <radialGradient id="logoGlow"><stop offset="0%" stop-color="#FFF7C2" stop-opacity="0.9"/><stop offset="100%" stop-color="#FFF7C2" stop-opacity="0"/></radialGradient>
    </defs>
    <circle cx="130" cy="120" r="112" fill="url(#logoGlow)"/>
    <g transform="translate(60 34) scale(1.0)">${rabbitSvg('happy').replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</g>
  `, 'logo-rabbit-svg');
}

/** 六种水果图标：苹果、香蕉、葡萄、草莓、橙子、西瓜 */
export function fruitSvg(id: string): string {
  let art = '';
  if (id === 'apple') {
    art = `<path d="M22 14 C12 6 4 14 6 26 C8 38 17 43 22 39 C27 43 36 38 38 26 C40 14 32 6 22 14 Z" fill="#F2635F" stroke="#C93E3B" stroke-width="1.6"/>
      <path d="M22 14 Q22 6 28 4" stroke="#7A5230" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <path d="M24 9 Q31 3 36 8 Q30 14 24 9 Z" fill="#6DBE52"/>
      <ellipse cx="14" cy="21" rx="4" ry="6" fill="#FFFFFF" opacity="0.45" transform="rotate(-20 14 21)"/>`;
  } else if (id === 'banana') {
    art = `<path d="M8 12 Q12 40 34 40 Q26 46 16 40 Q6 33 8 12 Z" fill="#FFD447" stroke="#D3A417" stroke-width="1.6"/>
      <path d="M9 14 Q13 35 30 39" fill="none" stroke="#FFF0A0" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M8 12 L6 8 M34 40 L38 42" stroke="#8A6B3F" stroke-width="2.4" stroke-linecap="round"/>`;
  } else if (id === 'grape') {
    art = `<path d="M22 12 Q22 6 28 5" stroke="#7A5230" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M24 8 Q32 3 36 9 Q29 15 24 8 Z" fill="#6DBE52"/>
      <g fill="#B388FF" stroke="#7B54B8" stroke-width="1.2">
        <circle cx="18" cy="20" r="6"/><circle cx="28" cy="20" r="6"/>
        <circle cx="23" cy="29" r="6"/><circle cx="33" cy="29" r="6"/>
        <circle cx="13" cy="29" r="6"/><circle cx="23" cy="38" r="6"/>
      </g>
      <circle cx="16" cy="18" r="2" fill="#FFFFFF" opacity="0.6"/>`;
  } else if (id === 'strawberry') {
    art = `<path d="M22 14 C10 14 8 24 12 32 C16 41 22 44 22 44 C22 44 28 41 32 32 C36 24 34 14 22 14 Z" fill="#FF6B81" stroke="#C93E55" stroke-width="1.6"/>
      <path d="M13 15 Q22 10 31 15 Q28 20 22 17 Q16 20 13 15 Z" fill="#6DBE52"/>
      <g fill="#FFE07A"><circle cx="17" cy="25" r="1.5"/><circle cx="27" cy="25" r="1.5"/><circle cx="22" cy="32" r="1.5"/><circle cx="16" cy="35" r="1.2"/><circle cx="28" cy="35" r="1.2"/></g>`;
  } else if (id === 'orange') {
    art = `<circle cx="22" cy="25" r="16" fill="#FF9F45" stroke="#CE7018" stroke-width="1.6"/>
      <path d="M22 9 Q22 5 26 4" stroke="#7A5230" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M24 7 Q31 3 34 9 Q28 13 24 7 Z" fill="#6DBE52"/>
      <ellipse cx="15" cy="19" rx="3.5" ry="5" fill="#FFFFFF" opacity="0.45" transform="rotate(-25 15 19)"/>
      <path d="M22 25 L22 40 M22 25 L9 18 M22 25 L35 18" stroke="#FFD9A0" stroke-width="1.4" opacity="0.7"/>`;
  } else {
    art = `<path d="M8 12 Q22 6 36 12 Q34 40 22 44 Q10 40 8 12 Z" fill="#5AC86E" stroke="#2F9446" stroke-width="1.6"/>
      <path d="M8 12 Q22 6 36 12" fill="none" stroke="#2F9446" stroke-width="2"/>
      <g fill="#3B2B2B"><ellipse cx="17" cy="20" rx="1.6" ry="2.4"/><ellipse cx="27" cy="20" rx="1.6" ry="2.4"/><ellipse cx="22" cy="30" rx="1.6" ry="2.4"/><ellipse cx="16" cy="36" rx="1.4" ry="2"/><ellipse cx="28" cy="36" rx="1.4" ry="2"/></g>
      <path d="M13 14 Q22 18 31 14" fill="none" stroke="#B6EBBF" stroke-width="2" opacity="0.8"/>`;
  }
  return fruitBase(art, 'fruit-svg');
}

/** 一只站在河边加油的小动物，每种都有各自的脸型、耳朵、尾巴与专属细节 */
export function animalSvg(id: string, gift: 'flower' | 'star' = 'flower'): string {
  const tones: Record<string, { body: string; belly: string; dark: string }> = {
    bear: { body: '#B98A5E', belly: '#E7CDA8', dark: '#8A5F36' },
    fox: { body: '#F08A4B', belly: '#FFF0D9', dark: '#B85C24' },
    deer: { body: '#C98A56', belly: '#F5DCC0', dark: '#8A5A30' },
    squirrel: { body: '#D98C50', belly: '#F7D9B5', dark: '#9B5D2C' },
    rabbit: { body: '#F2E9DC', belly: '#FFFFFF', dark: '#BCAE9C' },
    frog: { body: '#7CC65A', belly: '#E6F6CE', dark: '#4E9E3C' },
    duck: { body: '#FFD166', belly: '#FFF0B8', dark: '#D3A417' },
    owl: { body: '#A98467', belly: '#EAD9C6', dark: '#6F5340' },
  };
  const t = tones[id] ?? tones.bear;
  const bodyId = uniqueId('anBody');
  const shadeId = uniqueId('anShade');
  let art = '';

  if (id === 'bear') {
    art = `
      <circle cx="27" cy="25" r="11" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.5"/>
      <circle cx="27" cy="25" r="6" fill="#F3B9AF"/>
      <circle cx="65" cy="25" r="11" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.5"/>
      <circle cx="65" cy="25" r="6" fill="#F3B9AF"/>
      <ellipse cx="46" cy="69" rx="25" ry="24" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.6"/>
      <ellipse cx="46" cy="73" rx="15" ry="16" fill="${t.belly}" opacity="0.92"/>
      <ellipse cx="29" cy="87" rx="10" ry="7" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.4"/>
      <ellipse cx="63" cy="87" rx="10" ry="7" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.4"/>
      <circle cx="46" cy="43" r="22" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.6"/>
      <ellipse cx="38" cy="41" rx="3.2" ry="4" fill="#3D3230"/><circle cx="39" cy="39.5" r="1.2" fill="#fff"/>
      <ellipse cx="54" cy="41" rx="3.2" ry="4" fill="#3D3230"/><circle cx="55" cy="39.5" r="1.2" fill="#fff"/>
      <ellipse cx="46" cy="52" rx="9" ry="7" fill="${t.belly}"/>
      <ellipse cx="46" cy="49" rx="4.5" ry="3.2" fill="#4A3328"/>
      <path d="M46 52 L46 56 M46 56 Q42 59 39 55 M46 56 Q50 59 53 55" fill="none" stroke="#6B4A32" stroke-width="1.5" stroke-linecap="round"/>
      <ellipse cx="29" cy="51" rx="4" ry="2.6" fill="#FF9BB0" opacity="0.5"/>
      <ellipse cx="63" cy="51" rx="4" ry="2.6" fill="#FF9BB0" opacity="0.5"/>`;
  } else if (id === 'fox') {
    art = `
      <path d="M66 79 Q93 78 88 48 Q84 30 70 38 Q82 48 76 64 Q72 75 62 73 Z" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.5"/>
      <path d="M86 42 Q88 32 78 34 Q84 40 82 50 Q86 48 86 42 Z" fill="#FFF3E2"/>
      <ellipse cx="46" cy="68" rx="22" ry="23" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.6"/>
      <ellipse cx="46" cy="72" rx="13" ry="15" fill="${t.belly}"/>
      <path d="M25 30 L23 8 L42 26 Z" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.5"/>
      <path d="M29 27 L27 15 L38 26 Z" fill="#F6BBA6"/>
      <path d="M67 30 L69 8 L50 26 Z" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.5"/>
      <path d="M63 27 L65 15 L54 26 Z" fill="#F6BBA6"/>
      <path d="M24 30 Q46 16 68 30 L62 53 Q46 65 30 53 Z" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.6"/>
      <path d="M30 42 Q38 55 46 56 Q54 55 62 42 Q58 60 46 63 Q34 60 30 42 Z" fill="${t.belly}"/>
      <path d="M35 39 Q38 35 41 39 M51 39 Q54 35 57 39" fill="none" stroke="#3D3230" stroke-width="2.4" stroke-linecap="round"/>
      <ellipse cx="46" cy="53" rx="4" ry="3" fill="#3D3230"/>
      <path d="M46 56 Q46 60 42 59 M46 56 Q46 60 50 59" fill="none" stroke="#8A5A3A" stroke-width="1.4" stroke-linecap="round"/>`;
  } else if (id === 'deer') {
    art = `
      <path d="M33 25 Q27 12 19 8 M27 16 L31 10 M59 25 Q65 12 73 8 M69 16 L65 10" fill="none" stroke="#8A5A30" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="27" cy="30" rx="9" ry="5" transform="rotate(-25 27 30)" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.4"/>
      <ellipse cx="65" cy="30" rx="9" ry="5" transform="rotate(25 65 30)" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.4"/>
      <ellipse cx="46" cy="68" rx="22" ry="23" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.6"/>
      <ellipse cx="46" cy="72" rx="13" ry="15" fill="${t.belly}"/>
      <g fill="${t.belly}" opacity="0.9"><circle cx="34" cy="60" r="2.6"/><circle cx="56" cy="58" r="2.6"/><circle cx="38" cy="72" r="2.2"/><circle cx="58" cy="72" r="2.2"/></g>
      <ellipse cx="46" cy="42" rx="18" ry="20" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.6"/>
      <ellipse cx="46" cy="53" rx="8" ry="6" fill="${t.belly}"/>
      <ellipse cx="38" cy="40" rx="3" ry="3.6" fill="#3D3230"/><circle cx="39" cy="39" r="1.1" fill="#fff"/>
      <ellipse cx="54" cy="40" rx="3" ry="3.6" fill="#3D3230"/><circle cx="55" cy="39" r="1.1" fill="#fff"/>
      <ellipse cx="46" cy="50" rx="3.6" ry="2.6" fill="#4A3328"/>`;
  } else if (id === 'squirrel') {
    art = `
      <path d="M64 80 Q95 78 89 48 Q84 28 68 36 Q82 46 76 63 Q72 76 60 74 Z" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.5"/>
      <path d="M83 42 Q86 32 75 34 Q82 42 79 52 Q84 49 83 42 Z" fill="${t.belly}" opacity="0.8"/>
      <path d="M31 28 L28 12 L43 25 Z" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.4"/>
      <path d="M61 28 L64 12 L49 25 Z" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.4"/>
      <ellipse cx="44" cy="68" rx="21" ry="22" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.6"/>
      <ellipse cx="44" cy="72" rx="12" ry="14" fill="${t.belly}"/>
      <circle cx="44" cy="42" r="19" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.6"/>
      <ellipse cx="37" cy="41" rx="3.2" ry="4" fill="#3D3230"/><circle cx="38" cy="39.5" r="1.2" fill="#fff"/>
      <ellipse cx="51" cy="41" rx="3.2" ry="4" fill="#3D3230"/><circle cx="52" cy="39.5" r="1.2" fill="#fff"/>
      <ellipse cx="44" cy="50" rx="4" ry="3" fill="${t.belly}"/>
      <ellipse cx="44" cy="48" rx="2.8" ry="2" fill="#4A3328"/>
      <ellipse cx="44" cy="72" rx="6" ry="8" fill="#B9864F" stroke="#8A5A30" stroke-width="1.2"/>
      <path d="M38 66 Q44 62 50 66 L49 69 Q44 66 39 69 Z" fill="#7A4F2C"/>
      <ellipse cx="30" cy="82" rx="7" ry="5" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.2"/>
      <ellipse cx="58" cy="82" rx="7" ry="5" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.2"/>`;
  } else if (id === 'rabbit') {
    art = `
      <circle cx="70" cy="76" r="8" fill="#FFFFFF" stroke="${t.dark}" stroke-width="1.3"/>
      <ellipse cx="33" cy="20" rx="7" ry="17" transform="rotate(-12 33 20)" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.4"/>
      <ellipse cx="33" cy="20" rx="3.6" ry="12" transform="rotate(-12 33 20)" fill="#FFBECB"/>
      <ellipse cx="59" cy="20" rx="7" ry="17" transform="rotate(12 59 20)" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.4"/>
      <ellipse cx="59" cy="20" rx="3.6" ry="12" transform="rotate(12 59 20)" fill="#FFBECB"/>
      <ellipse cx="46" cy="68" rx="23" ry="23" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.6"/>
      <ellipse cx="46" cy="72" rx="13" ry="15" fill="${t.belly}"/>
      <circle cx="46" cy="42" r="20" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.6"/>
      <ellipse cx="38" cy="40" rx="3" ry="3.8" fill="#3D3230"/><circle cx="39" cy="38.5" r="1.1" fill="#fff"/>
      <ellipse cx="54" cy="40" rx="3" ry="3.8" fill="#3D3230"/><circle cx="55" cy="38.5" r="1.1" fill="#fff"/>
      <ellipse cx="46" cy="50" rx="4" ry="3" fill="#F27A8D"/>
      <path d="M46 50 L46 54 M46 54 Q42 58 39 54 M46 54 Q50 58 53 54" fill="none" stroke="#B77C7C" stroke-width="1.4" stroke-linecap="round"/>
      <ellipse cx="31" cy="49" rx="4" ry="2.6" fill="#FF9BB0" opacity="0.55"/>
      <ellipse cx="61" cy="49" rx="4" ry="2.6" fill="#FF9BB0" opacity="0.55"/>`;
  } else if (id === 'frog') {
    art = `
      <ellipse cx="30" cy="88" rx="12" ry="6" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.3"/>
      <ellipse cx="62" cy="88" rx="12" ry="6" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.3"/>
      <ellipse cx="46" cy="66" rx="26" ry="23" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.6"/>
      <ellipse cx="46" cy="70" rx="17" ry="14" fill="${t.belly}"/>
      <circle cx="30" cy="30" r="11" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.4"/>
      <circle cx="62" cy="30" r="11" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.4"/>
      <circle cx="30" cy="30" r="6.5" fill="#FFFFFF"/><circle cx="30" cy="30" r="3.4" fill="#3D3230"/><circle cx="31" cy="29" r="1.2" fill="#fff"/>
      <circle cx="62" cy="30" r="6.5" fill="#FFFFFF"/><circle cx="62" cy="30" r="3.4" fill="#3D3230"/><circle cx="63" cy="29" r="1.2" fill="#fff"/>
      <path d="M28 49 Q46 63 64 49" fill="none" stroke="#3F7A32" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="33" cy="55" rx="3" ry="2" fill="#FF9BB0" opacity="0.45"/>
      <ellipse cx="59" cy="55" rx="3" ry="2" fill="#FF9BB0" opacity="0.45"/>`;
  } else if (id === 'duck') {
    art = `
      <path d="M66 64 Q80 54 79 70 Z" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.3"/>
      <ellipse cx="44" cy="68" rx="26" ry="23" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.6"/>
      <path d="M26 60 Q42 56 56 68 Q42 77 28 71 Z" fill="${t.dark}" opacity="0.35"/>
      <ellipse cx="35" cy="88" rx="9" ry="5" fill="#F5A623" stroke="#CE7018" stroke-width="1.2"/>
      <ellipse cx="57" cy="88" rx="9" ry="5" fill="#F5A623" stroke="#CE7018" stroke-width="1.2"/>
      <circle cx="46" cy="38" r="19" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.6"/>
      <path d="M28 42 Q46 34 64 42 Q60 52 46 52 Q32 52 28 42 Z" fill="#FF9F45" stroke="#D97B1A" stroke-width="1.4"/>
      <path d="M32 46 Q46 42 60 46" fill="none" stroke="#E08B2E" stroke-width="1.3"/>
      <ellipse cx="39" cy="35" rx="2.8" ry="3.4" fill="#3D3230"/><circle cx="40" cy="34" r="1" fill="#fff"/>
      <ellipse cx="53" cy="35" rx="2.8" ry="3.4" fill="#3D3230"/><circle cx="54" cy="34" r="1" fill="#fff"/>`;
  } else {
    art = `
      <path d="M12 92 L84 92" stroke="#9A6B3F" stroke-width="5" stroke-linecap="round"/>
      <path d="M26 28 L22 12 L40 24 Z" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.4"/>
      <path d="M66 28 L70 12 L52 24 Z" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.4"/>
      <ellipse cx="46" cy="66" rx="24" ry="24" fill="url(#${bodyId})" stroke="${t.dark}" stroke-width="1.6"/>
      <path d="M24 60 Q18 76 30 84 Q35 74 31 60 Z" fill="${t.dark}" opacity="0.65"/>
      <path d="M68 60 Q74 76 62 84 Q57 74 61 60 Z" fill="${t.dark}" opacity="0.65"/>
      <ellipse cx="46" cy="70" rx="13" ry="14" fill="${t.belly}" opacity="0.85"/>
      <circle cx="46" cy="42" r="21" fill="${t.belly}" stroke="${t.dark}" stroke-width="1.4"/>
      <circle cx="37" cy="41" r="9.5" fill="#FFF9EC"/><circle cx="55" cy="41" r="9.5" fill="#FFF9EC"/>
      <circle cx="37" cy="41" r="4.4" fill="#3D3230"/><circle cx="38" cy="39.5" r="1.4" fill="#fff"/>
      <circle cx="55" cy="41" r="4.4" fill="#3D3230"/><circle cx="56" cy="39.5" r="1.4" fill="#fff"/>
      <path d="M46 47 L41 54 L51 54 Z" fill="#F5A623" stroke="#CE7018" stroke-width="1.2"/>
      <path d="M40 88 L40 93 M52 88 L52 93" stroke="#F5A623" stroke-width="2.4" stroke-linecap="round"/>`;
  }

  // 礼物统一放在右上角，不遮挡任何动物的身体与尾巴
  const giftArt = gift === 'star'
    ? `<path d="M82 8 L86 16 L95 17 L88 23 L90 32 L82 27 L74 32 L76 23 L69 17 L78 16 Z" fill="#FFD447" stroke="#E9A825" stroke-width="1.6" stroke-linejoin="round"/>
       <path d="M78 16 L82 12 L86 16" fill="none" stroke="#FFF3B0" stroke-width="2.2" stroke-linecap="round"/>`
    : `<path d="M82 52 L82 32" stroke="#4E9E3C" stroke-width="2.6" stroke-linecap="round"/>
       <path d="M82 44 Q74 40 72 46 Q78 49 82 44 Z" fill="#69B84F"/>
       <g fill="#FF8FA3"><ellipse cx="82" cy="24" rx="5" ry="8"/><ellipse cx="82" cy="36" rx="5" ry="8"/><ellipse cx="75" cy="30" rx="8" ry="5"/><ellipse cx="89" cy="30" rx="8" ry="5"/></g>
       <circle cx="82" cy="30" r="4" fill="#FFD166"/>`;

  return wrap('0 0 96 100', `
    <defs>
      <linearGradient id="${bodyId}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${t.body}"/><stop offset="100%" stop-color="${t.dark}"/>
      </linearGradient>
      <filter id="${shadeId}" x="-30%" y="-30%" width="160%" height="170%">
        <feDropShadow dx="0" dy="3" stdDeviation="2.4" flood-color="#2E6240" flood-opacity="0.25"/>
      </filter>
    </defs>
    <ellipse cx="46" cy="94" rx="27" ry="4" fill="#3D6B4A" opacity="0.18"/>
    <g filter="url(#${shadeId})">${art}</g>
    ${giftArt}
  `, 'animal-svg');
}

/** 兔子张大嘴吃水果的动态造型，配星星粒子；飞入的水果由页面外层动画层绘制 */
export function rabbitEatingSvg(style: RabbitStyle = 'snow', tint: FruitId | null = null): string {
  const def = styleById(style);
  const fruit = tint ? fruitById(tint) : null;
  const fur = fruit?.color ?? def.fur;
  const furShade = fruit?.dark ?? def.furShade;
  const bodyId = uniqueId('eatBody');
  return wrap('0 0 200 180', `
    <defs>
      <linearGradient id="${bodyId}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${fur}"/><stop offset="100%" stop-color="${furShade}"/>
      </linearGradient>
    </defs>
    <ellipse cx="100" cy="170" rx="52" ry="8" fill="#3D6B4A" opacity="0.18"/>
    <g class="eat-rabbit" transform="translate(30 6)">
      <ellipse cx="70" cy="128" rx="42" ry="40" fill="url(#${bodyId})"/>
      <circle cx="70" cy="82" r="46" fill="url(#${bodyId})"/>
      <g class="eat-ears">
        <ellipse cx="54" cy="24" rx="10" ry="27" transform="rotate(-16 54 24)" fill="${fur}" stroke="${furShade}" stroke-width="2"/>
        <ellipse cx="54" cy="24" rx="4.5" ry="19" transform="rotate(-16 54 24)" fill="${fruit?.light ?? def.earInner}"/>
        <ellipse cx="86" cy="24" rx="10" ry="27" transform="rotate(16 86 24)" fill="${fur}" stroke="${furShade}" stroke-width="2"/>
        <ellipse cx="86" cy="24" rx="4.5" ry="19" transform="rotate(16 86 24)" fill="${fruit?.light ?? def.earInner}"/>
      </g>
      ${def.spots ? spotsLayer(furShade) : ''}
      <path d="M50 72 Q56 66 62 72 M78 72 Q84 66 90 72" fill="none" stroke="#3D3230" stroke-width="3.4" stroke-linecap="round"/>
      <ellipse cx="44" cy="88" rx="7.5" ry="4.5" fill="#FF9BB0" opacity="0.7"/>
      <ellipse cx="96" cy="88" rx="7.5" ry="4.5" fill="#FF9BB0" opacity="0.7"/>
      <ellipse class="eat-mouth" cx="70" cy="100" rx="10" ry="12" fill="#C05060" stroke="#A63E50" stroke-width="1.6"/>
      <path d="M63 95 Q70 100 77 95" fill="none" stroke="#FF9BB0" stroke-width="2.4" stroke-linecap="round"/>
    </g>
    <g class="eat-sparkles">
      <path d="M40 50 L44 60 L54 64 L44 68 L40 78 L36 68 L26 64 L36 60 Z" fill="#FFD447"/>
      <path d="M160 40 L163 48 L171 51 L163 54 L160 62 L157 54 L149 51 L157 48 Z" fill="#FF8FA3"/>
    </g>
  `, 'rabbit-eating-svg');
}

/** 沙滩背景：天空、海浪、金沙滩与远处小岛，尺寸与过河场景保持一致 */
export function beachBackgroundSvg(sky = '#8bd8f7', sea = '#4fb8e8', sand = '#f6db94'): string {
  const skyId = uniqueId('beachSky');
  const seaId = uniqueId('beachSea');
  const sandId = uniqueId('beachSand');
  return wrap('0 0 1200 520', `
    <defs>
      <linearGradient id="${skyId}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${sky}"/><stop offset="100%" stop-color="#FFF6DC"/>
      </linearGradient>
      <linearGradient id="${seaId}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${sea}"/><stop offset="100%" stop-color="#2C8FC0"/>
      </linearGradient>
      <linearGradient id="${sandId}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${sand}"/><stop offset="100%" stop-color="#E4BE73"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="520" fill="url(#${skyId})"/>
    <circle cx="1010" cy="82" r="48" fill="#FFE486" opacity="0.95"/>
    <circle cx="1010" cy="82" r="66" fill="#FFE486" opacity="0.18"/>
    <g class="beach-clouds" fill="#fff" opacity="0.82">
      <ellipse cx="170" cy="76" rx="56" ry="20"/><ellipse cx="214" cy="66" rx="38" ry="24"/><ellipse cx="252" cy="78" rx="44" ry="17"/>
      <ellipse cx="680" cy="54" rx="44" ry="16"/><ellipse cx="716" cy="46" rx="30" ry="19"/><ellipse cx="748" cy="56" rx="34" ry="14"/>
    </g>
    <path d="M0 210 Q300 188 600 212 T1200 206 L1200 520 L0 520 Z" fill="url(#${seaId})"/>
    <g class="beach-waves" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="0.62">
      <path d="M-40 268 Q40 250 120 268 T280 268 T440 268 T600 268 T760 268 T920 268 T1080 268 T1240 268"/>
      <path d="M-40 312 Q40 294 120 312 T280 312 T440 312 T600 312 T760 312 T920 312 T1080 312 T1240 312" opacity="0.45"/>
    </g>
    <path d="M0 330 Q300 304 600 336 T1200 326 L1200 520 L0 520 Z" fill="url(#${sandId})"/>
    <path d="M0 342 Q300 318 600 348 T1200 338" fill="none" stroke="#FFF3CE" stroke-width="7" opacity="0.8"/>
    <g fill="#D9AE63" opacity="0.42">
      <circle cx="90" cy="430" r="3"/><circle cx="310" cy="470" r="2.5"/><circle cx="520" cy="410" r="3"/>
      <circle cx="760" cy="455" r="2.5"/><circle cx="980" cy="420" r="3"/><circle cx="1120" cy="476" r="2.5"/>
    </g>
  `, 'beach-bg-svg');
}

/** 椰子树 */
export function palmTreeSvg(variant = 0): string {
  const lean = variant % 2 === 0 ? -1 : 1;
  return wrap('0 0 120 200', `
    <path d="M54 196 Q60 120 ${68 + lean * 12} 58" fill="none" stroke="#9B6B3F" stroke-width="12" stroke-linecap="round"/>
    <path d="M54 196 Q60 120 ${68 + lean * 12} 58" fill="none" stroke="#C79560" stroke-width="6" stroke-linecap="round"/>
    <g fill="#3EA66B">
      <path d="M${68 + lean * 12} 58 Q${20 + lean * 12} 20 ${4 + lean * 12} 60 Q${34 + lean * 12} 44 ${68 + lean * 12} 58 Z"/>
      <path d="M${68 + lean * 12} 58 Q${118 + lean * 12} 20 ${116 + lean * 12} 66 Q${92 + lean * 12} 44 ${68 + lean * 12} 58 Z"/>
      <path d="M${68 + lean * 12} 58 Q${40 + lean * 12} 4 ${30 + lean * 12} 18 Q${54 + lean * 12} 36 ${68 + lean * 12} 58 Z"/>
      <path d="M${68 + lean * 12} 58 Q${100 + lean * 12} 4 ${108 + lean * 12} 20 Q${86 + lean * 12} 38 ${68 + lean * 12} 58 Z"/>
    </g>
    <circle cx="${66 + lean * 12}" cy="64" r="6" fill="#8B5E34"/>
    <circle cx="${78 + lean * 12}" cy="68" r="5" fill="#A97442"/>
  `, 'palm-tree-svg');
}

/** 贝壳 */
export function shellSvg(color = '#FFB3C6'): string {
  return wrap('0 0 80 70', `
    <path d="M8 58 Q16 12 40 10 Q64 12 72 58 Z" fill="${color}" stroke="#C8718B" stroke-width="3"/>
    <path d="M40 12 Q34 34 24 56 M40 12 Q40 34 40 56 M40 12 Q46 34 56 56" fill="none" stroke="#FFF4F7" stroke-width="3" stroke-linecap="round" opacity="0.9"/>
    <path d="M6 58 Q40 68 74 58" fill="none" stroke="#C8718B" stroke-width="3" stroke-linecap="round"/>
  `, 'shell-svg');
}

/** 铲子 */
export function shovelSvg(): string {
  return wrap('0 0 80 120', `
    <rect x="34" y="6" width="12" height="62" rx="6" fill="#B5793F" stroke="#8A592D" stroke-width="2"/>
    <path d="M24 66 Q40 58 56 66 L62 100 Q40 116 18 100 Z" fill="#D9E3E8" stroke="#8FA3AE" stroke-width="3"/>
    <path d="M40 62 L40 104" stroke="#AEBFC8" stroke-width="2"/>
  `, 'shovel-svg');
}

/** 沙坑：dug=true 显示挖开的坑与铲痕 */
export function sandPitSvg(dug = false): string {
  return wrap('0 0 100 60', `
    <ellipse cx="50" cy="34" rx="42" ry="20" fill="${dug ? '#C79A55' : '#F0D08A'}" stroke="#D8B26B" stroke-width="3"/>
    ${dug
      ? `<ellipse cx="50" cy="36" rx="27" ry="12" fill="#A97B45"/>
         <path d="M24 40 Q50 54 76 40" fill="none" stroke="#8B6234" stroke-width="3" stroke-linecap="round"/>
         <circle cx="32" cy="26" r="2.5" fill="#EBC985"/><circle cx="68" cy="26" r="2.5" fill="#EBC985"/>`
      : `<path d="M34 30 Q50 24 66 30" fill="none" stroke="#FFF0C8" stroke-width="3" stroke-linecap="round"/>`}
  `, 'sand-pit-svg');
}

/**
 * 宝物图标：委托给独立的 treasure-art 模块。
 * 24 件宝物各有独立、带渐变/高光/阴影的立体图标，不再共用。
 */
export function treasureSvg(art: TreasureArt): string {
  return treasureArtSvg(art);
}
