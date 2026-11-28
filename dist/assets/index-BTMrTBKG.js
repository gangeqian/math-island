var se=Object.defineProperty;var ie=(t,e,s)=>e in t?se(t,e,{enumerable:!0,configurable:!0,writable:!0,value:s}):t[e]=s;var c=(t,e,s)=>ie(t,typeof e!="symbol"?e+"":e,s);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const n of r)if(n.type==="childList")for(const a of n.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function s(r){const n={};return r.integrity&&(n.integrity=r.integrity),r.referrerPolicy&&(n.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?n.credentials="include":r.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function i(r){if(r.ep)return;r.ep=!0;const n=s(r);fetch(r.href,n)}})();const k={next:()=>Math.random()};function f(t,e,s){return s<e?e:e+Math.floor(t.next()*(s-e+1))}function V(t,e){return e[f(t,0,e.length-1)]}function wt(t,e){const s=e.slice();for(let i=s.length-1;i>0;i-=1){const r=f(t,0,i);[s[i],s[r]]=[s[r],s[i]]}return s}const H=100,xt=["hat","clothes","pants","skirt","shoes"],re=["bowtie","glasses","backpack"],ne=[{id:"hat",name:"帽子"},{id:"clothes",name:"上衣"},{id:"pants",name:"裤子"},{id:"skirt",name:"裙子"},{id:"shoes",name:"鞋子"},{id:"bowtie",name:"领结"},{id:"glasses",name:"眼镜"},{id:"backpack",name:"背包"}],N=[{name:"蜜桃粉",main:"#FF8FA3",dark:"#C4647B",light:"#FFD1DC"},{name:"晴空蓝",main:"#63B8F0",dark:"#3B7FAB",light:"#C4E8FF"},{name:"阳光金",main:"#FFD166",dark:"#C99A22",light:"#FFEBAE"},{name:"葡萄紫",main:"#B388FF",dark:"#7B54B8",light:"#DFC9FF"},{name:"薄荷绿",main:"#6FD08C",dark:"#3F9B5C",light:"#C4F0D0"},{name:"珊瑚橙",main:"#FF9F6B",dark:"#C96A3B",light:"#FFD9C0"},{name:"樱花粉",main:"#FFA8C5",dark:"#C4648A",light:"#FFD8E6"},{name:"湖水青",main:"#5AC8C8",dark:"#338C8C",light:"#BCECEC"},{name:"柠檬黄",main:"#F4E04D",dark:"#B8A321",light:"#FFF3A6"},{name:"天空蓝",main:"#8EC5FF",dark:"#5A8FC7",light:"#D6EBFF"}];function et(t){return ne.find(e=>e.id===t)?.name??"饰品"}function F(t){return N.find(e=>e.name===t)??N[0]}function Y(t){return!Number.isFinite(t)||t<=0?0:Math.floor(t/H)}function ft(t){if(!Number.isFinite(t)||t<=0)return H;const e=t%H;return e===0?H:H-e}function I(t,e){const s=Y(t),i=Number.isFinite(e)&&e>0?e:0;return Math.max(0,s-i)}function W(t,e){const s=e.next(),i=Number.isFinite(s)?Math.min(Math.max(s,0),.999999):0;return Math.floor(i*t)}function ae(t=k){const e=[...xt],s=[...xt,...re];e.push(s[W(s.length,t)]);const i=new Set,r=e.map(n=>{let a=N[W(N.length,t)];for(let o=0;o<20&&i.has(a.name);o+=1)a=N[W(N.length,t)];return i.add(a.name),{slot:n,colorName:a.name,label:`${a.name}${et(n)}`}});for(let n=r.length-1;n>0;n-=1){const a=W(n+1,t);[r[n],r[a]]=[r[a],r[n]]}return r}function R(t){return`${t.slot}:${t.colorName}`}function oe(t){return t==="pants"||t==="skirt"?t:null}function lt(t,e){const s={...t},i=oe(e.slot);if(i){const r=i==="pants"?"skirt":"pants";delete s[r]}return s[e.slot]={slot:e.slot,colorName:e.colorName,label:e.label},s}const z=[{id:"snow",name:"白雪垂耳",description:"雪白蓬松，耳朵软软垂下来",fur:"#FFFFFF",furShade:"#F1E9DE",earInner:"#FFAEC2",earType:"flop",spots:!1},{id:"cream",name:"奶油圆耳",description:"奶油色短毛，圆圆耳朵真可爱",fur:"#FFF3D9",furShade:"#F2DFB8",earInner:"#FFC1C9",earType:"round",spots:!1},{id:"tea",name:"茶色长耳",description:"茶色长耳，站得高高真精神",fur:"#D8B894",furShade:"#C09C76",earInner:"#F0B4A8",earType:"long",spots:!1},{id:"gray",name:"灰色小绒",description:"灰灰绒毛，摸上去软乎乎",fur:"#D8DDE2",furShade:"#B9C1C9",earInner:"#EFB6C0",earType:"round",spots:!1},{id:"milk",name:"奶茶斑点",description:"奶茶色身上有可爱小斑点",fur:"#EBD6BA",furShade:"#D3B692",earInner:"#F3BDB4",earType:"flop",spots:!0}];function mt(t){return z.find(e=>e.id===t)??z[0]}const E=[{id:"apple",name:"红苹果",color:"#F2635F",light:"#FFB3AD",dark:"#C93E3B",price:500},{id:"banana",name:"黄香蕉",color:"#FFD447",light:"#FFF0A0",dark:"#D3A417",price:600},{id:"strawberry",name:"草莓",color:"#FF6B81",light:"#FFB3BF",dark:"#C93E55",price:700},{id:"orange",name:"甜橙",color:"#FF9F45",light:"#FFD9A0",dark:"#CE7018",price:800},{id:"grape",name:"紫葡萄",color:"#B388FF",light:"#DFC9FF",dark:"#7B54B8",price:900},{id:"watermelon",name:"西瓜",color:"#5AC86E",light:"#B6EBBF",dark:"#2F9446",price:1e3}];function st(t){return E.find(e=>e.id===t)??E[0]}function le(t){return st(t).price}const Ft=Math.min(...E.map(t=>t.price)),O=20,B=[{id:"bear",name:"小熊",emoji:"🐻",body:"#B98A5E",belly:"#E7CDA8",dark:"#8A5F36"},{id:"fox",name:"小狐狸",emoji:"🦊",body:"#F08A4B",belly:"#FFF0D9",dark:"#B85C24"},{id:"deer",name:"小鹿",emoji:"🦌",body:"#C98A56",belly:"#F5DCC0",dark:"#8A5A30"},{id:"squirrel",name:"小松鼠",emoji:"🐿️",body:"#D98C50",belly:"#F7D9B5",dark:"#9B5D2C"},{id:"rabbit",name:"小兔友",emoji:"🐰",body:"#F2E9DC",belly:"#FFFFFF",dark:"#BCAE9C"},{id:"frog",name:"小青蛙",emoji:"🐸",body:"#7CC65A",belly:"#E6F6CE",dark:"#4E9E3C"},{id:"duck",name:"小鸭子",emoji:"🦆",body:"#FFD166",belly:"#FFF0B8",dark:"#D3A417"},{id:"owl",name:"小猫头鹰",emoji:"🦉",body:"#A98467",belly:"#EAD9C6",dark:"#6F5340"}];function yt(t){return B.find(e=>e.id===t)??B[0]}function Nt(t,e){const s=e.next(),i=Number.isFinite(s)?Math.min(Math.max(s,0),.999999):0;return Math.floor(i*t)}function It(t,e=k){const s=new Set(t),i=B.filter(r=>!s.has(r.id));return i.length===0?null:i[Nt(i.length,e)].id}const ht=[{min:0,title:"小小好奇宝"},{min:2,title:"爱思考"},{min:4,title:"小机灵"},{min:6,title:"聪明豆"},{min:9,title:"智慧星"},{min:12,title:"超级小博士"}];function J(t){const e=Number.isFinite(t)?Math.max(0,t):0;let s=ht[0].title;for(const i of ht)e>=i.min&&(s=i.title);return s}function ce(t){const e=Number.isFinite(t)?Math.max(0,t):0,s=ht.find(i=>i.min>e);return s?s.min-e:0}function Rt(t,e){return t.cheeringAnimals.push(e),t.cheeringAnimals.length>O&&(t.cheeringAnimals=t.cheeringAnimals.slice(-O)),t.unlockedAnimals.includes(e)||t.unlockedAnimals.push(e),e}function qt(t){return B[Nt(B.length,t)].id}function de(t){return t.cheeringAnimals.slice(0,O)}const he={1:15,2:14,3:13,4:12,5:11,6:10,7:9,8:8};function A(t){return he[t]??10}function ue(t,e,s=k){if(t.correctStreak=Math.max(0,Math.floor(t.correctStreak))+1,t.correctStreak<A(e))return null;t.correctStreak=0;const i=It(t.unlockedAnimals,s)??qt(s);return Rt(t,i)}function Ct(t){t.correctStreak=0}function pe(t,e,s=k){const i=J(t.eatenFruitCount),r=le(e);if(!Number.isFinite(t.totalCoins)||t.totalCoins<r)return{ok:!1,animalUnlocked:null,title:i,titleChanged:!1,price:r};t.totalCoins-=r,t.fruitCollection[e]=(t.fruitCollection[e]??0)+1,t.eatenFruitCount+=1,t.rabbitTint=e;let n=null;if(t.eatenFruitCount%2===0){const o=It(t.unlockedAnimals,s)??qt(s);n=Rt(t,o)}const a=J(t.eatenFruitCount);return{ok:!0,animalUnlocked:n,title:a,titleChanged:a!==i,price:r}}function Ot(t){return E.filter(e=>(t.fruitCollection[e.id]??0)>0).length}const fe="http://www.w3.org/2000/svg";let Et=0;function G(t){return Et+=1,`${t}${Et}`}function v(t,e,s=""){return`<svg xmlns="${fe}" viewBox="${t}" class="${s}" aria-hidden="true">${e}</svg>`}function me(t){return`<g class="acc acc-clothes">
    <path d="M50 100 Q70 96 90 100 Q102 104 101 118 L97 139 Q70 147 43 139 L39 118 Q38 104 50 100 Z" fill="${t.main}" stroke="${t.dark}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M58 100 Q70 113 82 100" fill="none" stroke="${t.dark}" stroke-width="2"/>
    <path d="M46 108 Q40 112 42 122 M94 108 Q100 112 98 122" fill="none" stroke="${t.dark}" stroke-width="2" stroke-linecap="round"/>
    <path d="M52 128 Q70 134 88 128" fill="none" stroke="${t.light}" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
  </g>`}function ye(t){return`<g class="acc acc-pants">
    <path d="M44 126 Q70 134 96 126 L95 153 Q84 157 73 148 L70 143 L67 148 Q56 157 45 153 Z" fill="${t.main}" stroke="${t.dark}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M70 134 L70 143" fill="none" stroke="${t.dark}" stroke-width="2"/>
    <path d="M50 134 Q58 138 64 138 M76 138 Q82 138 90 134" fill="none" stroke="${t.light}" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>
  </g>`}function ke(t){return`<g class="acc acc-skirt">
    <path d="M48 122 Q70 130 92 122 L107 156 Q70 164 33 156 Z" fill="${t.main}" stroke="${t.dark}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M55 128 L48 156 M70 130 L70 160 M85 128 L92 156" fill="none" stroke="${t.dark}" stroke-width="1.6" opacity="0.5"/>
    <path d="M42 150 Q70 158 98 150" fill="none" stroke="${t.light}" stroke-width="3" stroke-linecap="round" opacity="0.75"/>
  </g>`}function be(t){return`<g class="acc acc-shoes">
    <ellipse cx="49" cy="155" rx="19.5" ry="11.5" fill="${t.main}" stroke="${t.dark}" stroke-width="2"/>
    <ellipse cx="91" cy="155" rx="19.5" ry="11.5" fill="${t.main}" stroke="${t.dark}" stroke-width="2"/>
    <path d="M36 153 Q49 148 62 153 M78 153 Q91 148 104 153" fill="none" stroke="${t.light}" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
  </g>`}function ge(t){return`<g class="acc acc-hat">
    <path d="M51 57 Q49 32 70 32 Q91 32 89 57 Z" fill="${t.main}" stroke="${t.dark}" stroke-width="2" stroke-linejoin="round"/>
    <ellipse cx="70" cy="58" rx="33" ry="7.5" fill="${t.main}" stroke="${t.dark}" stroke-width="2"/>
    <circle cx="70" cy="33" r="5.5" fill="${t.light}" stroke="${t.dark}" stroke-width="1.5"/>
    <path d="M58 44 Q70 40 82 44" fill="none" stroke="${t.light}" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>
  </g>`}function $e(t){return`<g class="acc acc-bowtie">
    <path d="M70 108 L54 100 L54 116 Z" fill="${t.main}" stroke="${t.dark}" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M70 108 L86 100 L86 116 Z" fill="${t.main}" stroke="${t.dark}" stroke-width="1.8" stroke-linejoin="round"/>
    <circle cx="70" cy="108" r="5" fill="${t.light}" stroke="${t.dark}" stroke-width="1.6"/>
  </g>`}function ve(t){return`<g class="acc acc-glasses">
    <circle cx="56" cy="68" r="12" fill="#FFFFFF" fill-opacity="0.25" stroke="${t.dark}" stroke-width="2.6"/>
    <circle cx="84" cy="68" r="12" fill="#FFFFFF" fill-opacity="0.25" stroke="${t.dark}" stroke-width="2.6"/>
    <path d="M68 68 Q70 65 72 68" fill="none" stroke="${t.dark}" stroke-width="2.6"/>
    <path d="M44 66 L36 62 M96 66 L104 62" fill="none" stroke="${t.dark}" stroke-width="2.6" stroke-linecap="round"/>
  </g>`}function we(t){return`<g class="acc acc-backpack">
    <path d="M104 100 Q122 100 122 120 L122 140 Q122 148 113 148 L104 148 Z" fill="${t.main}" stroke="${t.dark}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M104 112 Q122 112 122 116" fill="none" stroke="${t.dark}" stroke-width="1.8"/>
    <rect x="107" y="124" width="11" height="12" rx="3" fill="${t.light}" stroke="${t.dark}" stroke-width="1.4"/>
    <path d="M108 100 Q108 90 116 92" fill="none" stroke="${t.dark}" stroke-width="2.4"/>
  </g>`}function xe(t,e,s,i){return i==="flop"?`<path d="M52 56 C30 50 20 70 26 92 C31 106 45 100 52 82 Z" fill="${t}" stroke="${e}" stroke-width="1.5"/>
      <path d="M49 62 C33 60 28 74 33 88 C37 96 45 90 49 78 Z" fill="${s}"/>
      <path d="M88 56 C110 50 120 70 114 92 C109 106 95 100 88 82 Z" fill="${t}" stroke="${e}" stroke-width="1.5"/>
      <path d="M91 62 C107 60 112 74 107 88 C103 96 95 90 91 78 Z" fill="${s}"/>`:i==="round"?`<circle cx="49" cy="40" r="19" fill="${t}" stroke="${e}" stroke-width="1.5"/>
      <circle cx="49" cy="40" r="11" fill="${s}"/>
      <circle cx="91" cy="40" r="19" fill="${t}" stroke="${e}" stroke-width="1.5"/>
      <circle cx="91" cy="40" r="11" fill="${s}"/>`:`<path d="M50 56 C40 18 43 -2 55 -2 C66 -2 65 28 62 56 Z" fill="${t}" stroke="${e}" stroke-width="1.5"/>
    <path d="M54 50 C48 20 50 6 56 6 C61 6 60 28 58 50 Z" fill="${s}"/>
    <path d="M90 56 C100 18 97 -2 85 -2 C74 -2 75 28 78 56 Z" fill="${t}" stroke="${e}" stroke-width="1.5"/>
    <path d="M86 50 C92 20 90 6 84 6 C79 6 80 28 82 50 Z" fill="${s}"/>`}function Pt(t){return`<g class="acc-spots"><ellipse cx="50" cy="60" rx="4.5" ry="3.2" transform="rotate(-25 50 60)" fill="${t}" opacity="0.7"/>
    <ellipse cx="92" cy="55" rx="3.6" ry="2.6" transform="rotate(20 92 55)" fill="${t}" opacity="0.7"/>
    <ellipse cx="47" cy="93" rx="3" ry="2.2" fill="${t}" opacity="0.55"/></g>`}function P(t="idle",e={},s="snow",i=null){const r=mt(s),n=i?st(i):null,a=n?.color??r.fur,o=n?.dark??r.furShade,l=n?.light??r.earInner,d=G("rbShadow"),h=G("rbBody"),u=t==="jump"?"rotate(-10 70 100)":t==="happy"?"rotate(3 70 100)":"",b=t==="happy"?'<path d="M50 68 Q56 61 62 68 M78 68 Q84 61 90 68" fill="none" stroke="#3D3230" stroke-width="3.2" stroke-linecap="round"/>':'<ellipse cx="56" cy="68" rx="5" ry="6" fill="#3D3230"/><circle cx="57.6" cy="66" r="1.8" fill="#fff"/><ellipse cx="84" cy="68" rx="5" ry="6" fill="#3D3230"/><circle cx="85.6" cy="66" r="1.8" fill="#fff"/>',w=e.pants?ye(F(e.pants.colorName)):"",Q=e.skirt?ke(F(e.skirt.colorName)):"",g=e.clothes?me(F(e.clothes.colorName)):"",S=e.shoes?be(F(e.shoes.colorName)):"",M=e.hat?ge(F(e.hat.colorName)):"",x=e.bowtie?$e(F(e.bowtie.colorName)):"",j=e.glasses?ve(F(e.glasses.colorName)):"",at=e.backpack?we(F(e.backpack.colorName)):"",$=xe(a,o,l,r.earType),ot=r.spots?Pt(o):"";return v("0 0 140 175",`
    <defs>
      <filter id="${d}" x="-30%" y="-30%" width="160%" height="170%">
        <feDropShadow dx="0" dy="5" stdDeviation="4" flood-color="#6B4B35" flood-opacity="0.25"/>
      </filter>
      <linearGradient id="${h}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${a}"/><stop offset="100%" stop-color="${o}"/>
      </linearGradient>
    </defs>
    <ellipse cx="70" cy="165" rx="38" ry="7" fill="#3D6B4A" opacity="0.18"/>
    <g transform="${u}" filter="url(#${d})">
      <circle cx="114" cy="122" r="13" fill="${a}"/>
      <ellipse cx="49" cy="153" rx="18" ry="10" fill="${a}"/>
      <ellipse cx="91" cy="153" rx="18" ry="10" fill="${a}"/>
      ${S}
      <ellipse cx="70" cy="122" rx="34" ry="37" fill="url(#${h})"/>
      ${w}
      ${Q}
      ${$}
      ${g}
      <circle cx="70" cy="75" r="38" fill="url(#${h})"/>
      ${ot}
      ${b}
      <ellipse cx="45" cy="84" rx="7.5" ry="4.5" fill="#FF9BB0" opacity="0.7"/>
      <ellipse cx="95" cy="84" rx="7.5" ry="4.5" fill="#FF9BB0" opacity="0.7"/>
      <path d="M63 80 Q70 86 77 80 Q70 78 63 80 Z" fill="#F27A8D"/>
      <path d="M70 85 Q64 92 58 86 M70 85 Q76 92 82 86" fill="none" stroke="#B77C7C" stroke-width="2.2" stroke-linecap="round"/>
      ${j}
      <ellipse cx="52" cy="119" rx="8" ry="14" transform="rotate(12 52 119)" fill="${a}"/>
      <ellipse cx="88" cy="119" rx="8" ry="14" transform="rotate(-12 88 119)" fill="${a}"/>
      <path d="M48 101 Q70 112 92 101 L90 110 Q70 119 50 110 Z" fill="#FFB84D"/>
      <circle cx="70" cy="110" r="4.5" fill="#FFD97A" stroke="#E99A28" stroke-width="1"/>
      ${x}
      ${at}
      ${M}
    </g>
  `,"rabbit-svg")}function _t(t,e="蜜桃粉"){const s=F(e);let i="";return t==="hat"?i=`<path d="M8 32 Q8 10 24 10 Q40 10 40 32 Z" fill="${s.main}" stroke="${s.dark}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="4" y="31" width="40" height="8" rx="4" fill="${s.main}" stroke="${s.dark}" stroke-width="2"/>
      <circle cx="24" cy="9" r="4" fill="${s.light}" stroke="${s.dark}" stroke-width="1.5"/>`:t==="clothes"?i=`<path d="M16 8 L8 14 L13 22 L17 19 L17 40 L31 40 L31 19 L35 22 L40 14 L32 8 Q24 15 16 8 Z" fill="${s.main}" stroke="${s.dark}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M17 30 Q24 34 31 30" fill="none" stroke="${s.light}" stroke-width="2.5" stroke-linecap="round"/>`:t==="pants"?i=`<path d="M13 7 L35 7 L34 36 L26 36 L24 20 L22 36 L14 36 Z" fill="${s.main}" stroke="${s.dark}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M13 13 L35 13" stroke="${s.dark}" stroke-width="1.6"/>`:t==="skirt"?i=`<path d="M17 8 L31 8 L40 38 L8 38 Z" fill="${s.main}" stroke="${s.dark}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M16 14 L11 36 M24 14 L24 37 M32 14 L37 36" stroke="${s.light}" stroke-width="2" opacity="0.65"/>`:t==="shoes"?i=`<path d="M6 18 Q6 10 16 10 L20 24 Q26 28 26 34 L6 34 Q2 28 6 18 Z" fill="${s.main}" stroke="${s.dark}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M42 18 Q42 10 32 10 L28 24 Q22 28 22 34 L42 34 Q46 28 42 18 Z" fill="${s.main}" stroke="${s.dark}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M10 30 Q16 27 22 30 M26 30 Q32 27 38 30" fill="none" stroke="${s.light}" stroke-width="2" stroke-linecap="round"/>`:t==="bowtie"?i=`<path d="M24 22 L8 13 L8 31 Z" fill="${s.main}" stroke="${s.dark}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M24 22 L40 13 L40 31 Z" fill="${s.main}" stroke="${s.dark}" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="24" cy="22" r="6" fill="${s.light}" stroke="${s.dark}" stroke-width="2"/>`:t==="glasses"?i=`<circle cx="14" cy="22" r="10" fill="#FFFFFF" fill-opacity="0.3" stroke="${s.dark}" stroke-width="2.6"/>
      <circle cx="34" cy="22" r="10" fill="#FFFFFF" fill-opacity="0.3" stroke="${s.dark}" stroke-width="2.6"/>
      <path d="M24 22 Q24 19 26 22 M4 20 L0 17 M44 20 L48 17" fill="none" stroke="${s.dark}" stroke-width="2.6" stroke-linecap="round"/>`:i=`<path d="M12 10 Q24 8 36 10 Q40 10 40 18 L40 36 Q40 40 36 40 L12 40 Q8 40 8 36 L8 18 Q8 10 12 10 Z" fill="${s.main}" stroke="${s.dark}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M8 20 Q24 22 40 20" fill="none" stroke="${s.dark}" stroke-width="1.8"/>
      <rect x="17" y="26" width="14" height="12" rx="3" fill="${s.light}" stroke="${s.dark}" stroke-width="1.6"/>
      <path d="M17 10 Q17 3 24 4 Q31 3 31 10" fill="none" stroke="${s.dark}" stroke-width="2.4"/>`,v("0 0 48 44",i,"accessory-icon")}function _(t){return v("0 0 160 140",`
    <defs>
      <filter id="chShadow" x="-30%" y="-30%" width="160%" height="170%">
        <feDropShadow dx="0" dy="6" stdDeviation="4" flood-color="#5B3C22" flood-opacity="0.3"/>
      </filter>
    </defs>
    <ellipse cx="80" cy="132" rx="58" ry="8" fill="#356B3A" opacity="0.2"/>
    ${t?'<ellipse cx="80" cy="58" rx="58" ry="26" fill="#FFE07A" opacity="0.75"/><path d="M80 16 L86 31 L102 33 L90 44 L94 60 L80 52 L66 60 L70 44 L58 33 L74 31 Z" fill="#FFF0A8" opacity="0.9"/>':""}
    <g filter="url(#chShadow)">
      ${t?'<g transform="rotate(-72 22 60)"><path d="M20 58 Q20 24 48 22 L112 22 Q140 24 140 58 Z" fill="#A9713F" stroke="#7A4B28" stroke-width="3"/><path d="M28 52 Q28 30 50 29 L110 29 Q132 30 132 52 Z" fill="#C68A50" opacity="0.7"/></g>':'<path d="M20 58 Q20 24 48 22 L112 22 Q140 24 140 58 Z" fill="#A9713F" stroke="#7A4B28" stroke-width="3"/><path d="M28 52 Q28 30 50 29 L110 29 Q132 30 132 52 Z" fill="#C68A50" opacity="0.7"/>'}
      <rect x="20" y="58" width="120" height="64" rx="9" fill="#9A6234" stroke="#70401F" stroke-width="3"/>
      <rect x="28" y="66" width="104" height="48" rx="5" fill="#B87D45" opacity="0.75"/>
      <path d="M46 66 L46 114 M114 66 L114 114" stroke="#E5B65C" stroke-width="6" opacity="0.85"/>
      <rect x="68" y="52" width="24" height="26" rx="5" fill="#F6C343" stroke="#C88A16" stroke-width="2.5"/>
      <circle cx="80" cy="64" r="4" fill="#8A5A20"/>
    </g>
  `,"chest-svg")}function Fe(t=0){const e=[["#E1D0B6","#BBA687"],["#D6CBBE","#A99A8A"],["#E5D2B0","#BCA57E"]],[s,i]=e[t%e.length];return v("0 0 120 76",`
    <defs>
      <linearGradient id="stG${t}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${s}"/><stop offset="100%" stop-color="${i}"/>
      </linearGradient>
      <filter id="stSh${t}" x="-20%" y="-20%" width="140%" height="150%">
        <feDropShadow dx="0" dy="4" stdDeviation="3" flood-color="#1B5D80" flood-opacity="0.3"/>
      </filter>
    </defs>
    <ellipse cx="60" cy="68" rx="44" ry="6" fill="#1D6E9C" opacity="0.22"/>
    <g filter="url(#stSh${t})">
      <path d="M12 54 Q8 30 34 20 Q56 10 82 18 Q108 24 110 48 Q112 64 88 66 L34 66 Q14 64 12 54 Z" fill="url(#stG${t})" stroke="#9E8A6B" stroke-width="2.5"/>
      <path d="M24 36 Q44 22 70 26" fill="none" stroke="#FFF7E8" stroke-width="4" stroke-linecap="round" opacity="0.55"/>
      <ellipse cx="88" cy="46" rx="8" ry="4" fill="#9E8A6B" opacity="0.35"/>
    </g>
  `,"stone-svg")}function q(t=0){const e=[["#7CC65A","#4E9E3C"],["#8FD36A","#57A847"],["#6FBB54","#3F8E35"]],[s,i]=e[t%e.length];return v("0 0 120 170",`
    <defs>
      <linearGradient id="trG${t}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${s}"/><stop offset="100%" stop-color="${i}"/>
      </linearGradient>
    </defs>
    <ellipse cx="60" cy="162" rx="34" ry="6" fill="#3D7A37" opacity="0.2"/>
    <path d="M52 160 L52 96 L68 96 L68 160 Z" fill="#9A6B3F"/>
    <path d="M60 96 L60 152" stroke="#7A4F2C" stroke-width="3"/>
    <circle cx="60" cy="74" r="42" fill="url(#trG${t})"/>
    <circle cx="32" cy="92" r="27" fill="url(#trG${t})"/>
    <circle cx="88" cy="90" r="28" fill="url(#trG${t})"/>
    <circle cx="48" cy="52" r="24" fill="${s}" opacity="0.55"/>
  `,"tree-svg")}function K(t="#FF8FA3"){return v("0 0 44 56",`
    <path d="M22 52 L22 28" stroke="#4E9E3C" stroke-width="3" stroke-linecap="round"/>
    <path d="M22 42 Q12 38 10 46 Q18 48 22 42 Z" fill="#69B84F"/>
    <g fill="${t}">
      <ellipse cx="22" cy="11" rx="7" ry="10"/>
      <ellipse cx="22" cy="29" rx="7" ry="10"/>
      <ellipse cx="13" cy="20" rx="10" ry="7"/>
      <ellipse cx="31" cy="20" rx="10" ry="7"/>
    </g>
    <circle cx="22" cy="20" r="6" fill="#FFD166" stroke="#E9A93B" stroke-width="1.5"/>
  `,"flower-svg")}function kt(t,e){return v("0 0 44 46",t,e)}function Zt(){return kt(`
    <path d="M22 13 C12 6 4 14 6 26 C8 38 17 43 22 39 C27 43 36 38 38 26 C40 14 32 6 22 13 Z" fill="#F2635F" stroke="#D44845" stroke-width="1.5"/>
    <path d="M22 13 Q22 6 28 4" stroke="#7A5230" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M24 9 Q31 3 36 8 Q30 14 24 9 Z" fill="#6DBE52"/>
    <ellipse cx="14" cy="20" rx="4" ry="6" fill="#FFFFFF" opacity="0.45" transform="rotate(-20 14 20)"/>
  `,"apple-svg")}function Ce(){return kt(`
    <circle cx="22" cy="23" r="18" fill="#63B8F0" stroke="#3E95CE" stroke-width="1.5"/>
    <path d="M8 14 Q22 30 36 14 M8 32 Q22 16 36 32" fill="none" stroke="#DFF4FF" stroke-width="3" opacity="0.8"/>
    <circle cx="15" cy="15" r="5" fill="#FFFFFF" opacity="0.55"/>
  `,"ball-svg")}function bt(){return v("0 0 44 52",`
    <path d="M22 18 L10 46 Q22 52 34 46 Z" fill="#F59A3C" stroke="#DB7D24" stroke-width="1.5"/>
    <path d="M16 32 L14 44 M22 30 L22 48 M28 32 L30 44" stroke="#DB7D24" stroke-width="1.5" opacity="0.6"/>
    <path d="M22 20 Q14 8 8 10 Q14 20 22 20 Z M22 20 Q30 8 36 10 Q30 20 22 20 Z M22 20 Q22 6 22 4 Q18 12 22 20 Z" fill="#69B84F"/>
  `,"carrot-svg")}function p(t=!0){return v("0 0 44 44",`
    <path d="M22 3 L28 15 L41 17 L31 26 L34 39 L22 33 L10 39 L13 26 L3 17 L16 15 Z"
      fill="${t?"#FFD447":"#E8E4D8"}"
      stroke="${t?"#E9A825":"#CFC9BA"}" stroke-width="2" stroke-linejoin="round"/>
    ${t?'<path d="M18 14 L22 9 L26 14" fill="none" stroke="#FFF3B0" stroke-width="2.5" stroke-linecap="round"/>':""}
  `,"star-svg")}function L(){return v("0 0 44 44",`
    <defs><linearGradient id="coinG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFE07A"/><stop offset="100%" stop-color="#E9A825"/></linearGradient></defs>
    <circle cx="22" cy="22" r="19" fill="url(#coinG)" stroke="#C88715" stroke-width="2"/>
    <circle cx="22" cy="22" r="13" fill="none" stroke="#FFF0B0" stroke-width="2.5" opacity="0.9"/>
    <path d="M22 13 L25 19 L32 20 L27 25 L28 32 L22 29 L16 32 L17 25 L12 20 L19 19 Z" fill="#FFF3B8"/>
  `,"coin-svg")}function Ee(t,e,s=0,i=""){const r=Array.from({length:10},(o,l)=>{const d=Math.min(Math.max(t-l,0),1),h=l>=t-s&&s>0&&l<t;return`<rect x="${8+l%5*34}" y="${34+Math.floor(l/5)*34}" width="28" height="28" rx="6" fill="${d?h?"#FFD9D9":"#FFD166":"#FFFFFF"}" stroke="#B7D8E8" stroke-width="2"/>${d?`<circle cx="${22+l%5*34}" cy="${48+Math.floor(l/5)*34}" r="9" fill="${h?"#F29191":"#F6A93B"}"/>`:""}`}).join(""),n=Math.max(0,Math.min(e-10,10)),a=n===0?"":Array.from({length:n},(o,l)=>`<circle cx="${22+l*34}" cy="112" r="11" fill="#F6A93B" stroke="#D98B26" stroke-width="1.5"/>`).join("");return v("0 0 190 130",`
    <text x="95" y="20" text-anchor="middle" font-size="14" fill="#4A6B7C" font-family="sans-serif">${i}</text>
    ${r}${a}
  `,"ten-frame-svg")}function jt(t){let e="";return t==="apple"?e=`<path d="M22 14 C12 6 4 14 6 26 C8 38 17 43 22 39 C27 43 36 38 38 26 C40 14 32 6 22 14 Z" fill="#F2635F" stroke="#C93E3B" stroke-width="1.6"/>
      <path d="M22 14 Q22 6 28 4" stroke="#7A5230" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <path d="M24 9 Q31 3 36 8 Q30 14 24 9 Z" fill="#6DBE52"/>
      <ellipse cx="14" cy="21" rx="4" ry="6" fill="#FFFFFF" opacity="0.45" transform="rotate(-20 14 21)"/>`:t==="banana"?e=`<path d="M8 12 Q12 40 34 40 Q26 46 16 40 Q6 33 8 12 Z" fill="#FFD447" stroke="#D3A417" stroke-width="1.6"/>
      <path d="M9 14 Q13 35 30 39" fill="none" stroke="#FFF0A0" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M8 12 L6 8 M34 40 L38 42" stroke="#8A6B3F" stroke-width="2.4" stroke-linecap="round"/>`:t==="grape"?e=`<path d="M22 12 Q22 6 28 5" stroke="#7A5230" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M24 8 Q32 3 36 9 Q29 15 24 8 Z" fill="#6DBE52"/>
      <g fill="#B388FF" stroke="#7B54B8" stroke-width="1.2">
        <circle cx="18" cy="20" r="6"/><circle cx="28" cy="20" r="6"/>
        <circle cx="23" cy="29" r="6"/><circle cx="33" cy="29" r="6"/>
        <circle cx="13" cy="29" r="6"/><circle cx="23" cy="38" r="6"/>
      </g>
      <circle cx="16" cy="18" r="2" fill="#FFFFFF" opacity="0.6"/>`:t==="strawberry"?e=`<path d="M22 14 C10 14 8 24 12 32 C16 41 22 44 22 44 C22 44 28 41 32 32 C36 24 34 14 22 14 Z" fill="#FF6B81" stroke="#C93E55" stroke-width="1.6"/>
      <path d="M13 15 Q22 10 31 15 Q28 20 22 17 Q16 20 13 15 Z" fill="#6DBE52"/>
      <g fill="#FFE07A"><circle cx="17" cy="25" r="1.5"/><circle cx="27" cy="25" r="1.5"/><circle cx="22" cy="32" r="1.5"/><circle cx="16" cy="35" r="1.2"/><circle cx="28" cy="35" r="1.2"/></g>`:t==="orange"?e=`<circle cx="22" cy="25" r="16" fill="#FF9F45" stroke="#CE7018" stroke-width="1.6"/>
      <path d="M22 9 Q22 5 26 4" stroke="#7A5230" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M24 7 Q31 3 34 9 Q28 13 24 7 Z" fill="#6DBE52"/>
      <ellipse cx="15" cy="19" rx="3.5" ry="5" fill="#FFFFFF" opacity="0.45" transform="rotate(-25 15 19)"/>
      <path d="M22 25 L22 40 M22 25 L9 18 M22 25 L35 18" stroke="#FFD9A0" stroke-width="1.4" opacity="0.7"/>`:e=`<path d="M8 12 Q22 6 36 12 Q34 40 22 44 Q10 40 8 12 Z" fill="#5AC86E" stroke="#2F9446" stroke-width="1.6"/>
      <path d="M8 12 Q22 6 36 12" fill="none" stroke="#2F9446" stroke-width="2"/>
      <g fill="#3B2B2B"><ellipse cx="17" cy="20" rx="1.6" ry="2.4"/><ellipse cx="27" cy="20" rx="1.6" ry="2.4"/><ellipse cx="22" cy="30" rx="1.6" ry="2.4"/><ellipse cx="16" cy="36" rx="1.4" ry="2"/><ellipse cx="28" cy="36" rx="1.4" ry="2"/></g>
      <path d="M13 14 Q22 18 31 14" fill="none" stroke="#B6EBBF" stroke-width="2" opacity="0.8"/>`,kt(e,"fruit-svg")}function X(t,e="flower"){const s={bear:{body:"#B98A5E",belly:"#E7CDA8",dark:"#8A5F36"},fox:{body:"#F08A4B",belly:"#FFF0D9",dark:"#B85C24"},deer:{body:"#C98A56",belly:"#F5DCC0",dark:"#8A5A30"},squirrel:{body:"#D98C50",belly:"#F7D9B5",dark:"#9B5D2C"},rabbit:{body:"#F2E9DC",belly:"#FFFFFF",dark:"#BCAE9C"},frog:{body:"#7CC65A",belly:"#E6F6CE",dark:"#4E9E3C"},duck:{body:"#FFD166",belly:"#FFF0B8",dark:"#D3A417"},owl:{body:"#A98467",belly:"#EAD9C6",dark:"#6F5340"}},i=s[t]??s.bear,r=G("anBody"),n=G("anShade");let a="";t==="bear"?a=`
      <circle cx="27" cy="25" r="11" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.5"/>
      <circle cx="27" cy="25" r="6" fill="#F3B9AF"/>
      <circle cx="65" cy="25" r="11" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.5"/>
      <circle cx="65" cy="25" r="6" fill="#F3B9AF"/>
      <ellipse cx="46" cy="69" rx="25" ry="24" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.6"/>
      <ellipse cx="46" cy="73" rx="15" ry="16" fill="${i.belly}" opacity="0.92"/>
      <ellipse cx="29" cy="87" rx="10" ry="7" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.4"/>
      <ellipse cx="63" cy="87" rx="10" ry="7" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.4"/>
      <circle cx="46" cy="43" r="22" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.6"/>
      <ellipse cx="38" cy="41" rx="3.2" ry="4" fill="#3D3230"/><circle cx="39" cy="39.5" r="1.2" fill="#fff"/>
      <ellipse cx="54" cy="41" rx="3.2" ry="4" fill="#3D3230"/><circle cx="55" cy="39.5" r="1.2" fill="#fff"/>
      <ellipse cx="46" cy="52" rx="9" ry="7" fill="${i.belly}"/>
      <ellipse cx="46" cy="49" rx="4.5" ry="3.2" fill="#4A3328"/>
      <path d="M46 52 L46 56 M46 56 Q42 59 39 55 M46 56 Q50 59 53 55" fill="none" stroke="#6B4A32" stroke-width="1.5" stroke-linecap="round"/>
      <ellipse cx="29" cy="51" rx="4" ry="2.6" fill="#FF9BB0" opacity="0.5"/>
      <ellipse cx="63" cy="51" rx="4" ry="2.6" fill="#FF9BB0" opacity="0.5"/>`:t==="fox"?a=`
      <path d="M66 79 Q93 78 88 48 Q84 30 70 38 Q82 48 76 64 Q72 75 62 73 Z" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.5"/>
      <path d="M86 42 Q88 32 78 34 Q84 40 82 50 Q86 48 86 42 Z" fill="#FFF3E2"/>
      <ellipse cx="46" cy="68" rx="22" ry="23" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.6"/>
      <ellipse cx="46" cy="72" rx="13" ry="15" fill="${i.belly}"/>
      <path d="M25 30 L23 8 L42 26 Z" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.5"/>
      <path d="M29 27 L27 15 L38 26 Z" fill="#F6BBA6"/>
      <path d="M67 30 L69 8 L50 26 Z" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.5"/>
      <path d="M63 27 L65 15 L54 26 Z" fill="#F6BBA6"/>
      <path d="M24 30 Q46 16 68 30 L62 53 Q46 65 30 53 Z" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.6"/>
      <path d="M30 42 Q38 55 46 56 Q54 55 62 42 Q58 60 46 63 Q34 60 30 42 Z" fill="${i.belly}"/>
      <path d="M35 39 Q38 35 41 39 M51 39 Q54 35 57 39" fill="none" stroke="#3D3230" stroke-width="2.4" stroke-linecap="round"/>
      <ellipse cx="46" cy="53" rx="4" ry="3" fill="#3D3230"/>
      <path d="M46 56 Q46 60 42 59 M46 56 Q46 60 50 59" fill="none" stroke="#8A5A3A" stroke-width="1.4" stroke-linecap="round"/>`:t==="deer"?a=`
      <path d="M33 25 Q27 12 19 8 M27 16 L31 10 M59 25 Q65 12 73 8 M69 16 L65 10" fill="none" stroke="#8A5A30" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="27" cy="30" rx="9" ry="5" transform="rotate(-25 27 30)" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.4"/>
      <ellipse cx="65" cy="30" rx="9" ry="5" transform="rotate(25 65 30)" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.4"/>
      <ellipse cx="46" cy="68" rx="22" ry="23" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.6"/>
      <ellipse cx="46" cy="72" rx="13" ry="15" fill="${i.belly}"/>
      <g fill="${i.belly}" opacity="0.9"><circle cx="34" cy="60" r="2.6"/><circle cx="56" cy="58" r="2.6"/><circle cx="38" cy="72" r="2.2"/><circle cx="58" cy="72" r="2.2"/></g>
      <ellipse cx="46" cy="42" rx="18" ry="20" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.6"/>
      <ellipse cx="46" cy="53" rx="8" ry="6" fill="${i.belly}"/>
      <ellipse cx="38" cy="40" rx="3" ry="3.6" fill="#3D3230"/><circle cx="39" cy="39" r="1.1" fill="#fff"/>
      <ellipse cx="54" cy="40" rx="3" ry="3.6" fill="#3D3230"/><circle cx="55" cy="39" r="1.1" fill="#fff"/>
      <ellipse cx="46" cy="50" rx="3.6" ry="2.6" fill="#4A3328"/>`:t==="squirrel"?a=`
      <path d="M64 80 Q95 78 89 48 Q84 28 68 36 Q82 46 76 63 Q72 76 60 74 Z" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.5"/>
      <path d="M83 42 Q86 32 75 34 Q82 42 79 52 Q84 49 83 42 Z" fill="${i.belly}" opacity="0.8"/>
      <path d="M31 28 L28 12 L43 25 Z" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.4"/>
      <path d="M61 28 L64 12 L49 25 Z" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.4"/>
      <ellipse cx="44" cy="68" rx="21" ry="22" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.6"/>
      <ellipse cx="44" cy="72" rx="12" ry="14" fill="${i.belly}"/>
      <circle cx="44" cy="42" r="19" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.6"/>
      <ellipse cx="37" cy="41" rx="3.2" ry="4" fill="#3D3230"/><circle cx="38" cy="39.5" r="1.2" fill="#fff"/>
      <ellipse cx="51" cy="41" rx="3.2" ry="4" fill="#3D3230"/><circle cx="52" cy="39.5" r="1.2" fill="#fff"/>
      <ellipse cx="44" cy="50" rx="4" ry="3" fill="${i.belly}"/>
      <ellipse cx="44" cy="48" rx="2.8" ry="2" fill="#4A3328"/>
      <ellipse cx="44" cy="72" rx="6" ry="8" fill="#B9864F" stroke="#8A5A30" stroke-width="1.2"/>
      <path d="M38 66 Q44 62 50 66 L49 69 Q44 66 39 69 Z" fill="#7A4F2C"/>
      <ellipse cx="30" cy="82" rx="7" ry="5" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.2"/>
      <ellipse cx="58" cy="82" rx="7" ry="5" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.2"/>`:t==="rabbit"?a=`
      <circle cx="70" cy="76" r="8" fill="#FFFFFF" stroke="${i.dark}" stroke-width="1.3"/>
      <ellipse cx="33" cy="20" rx="7" ry="17" transform="rotate(-12 33 20)" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.4"/>
      <ellipse cx="33" cy="20" rx="3.6" ry="12" transform="rotate(-12 33 20)" fill="#FFBECB"/>
      <ellipse cx="59" cy="20" rx="7" ry="17" transform="rotate(12 59 20)" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.4"/>
      <ellipse cx="59" cy="20" rx="3.6" ry="12" transform="rotate(12 59 20)" fill="#FFBECB"/>
      <ellipse cx="46" cy="68" rx="23" ry="23" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.6"/>
      <ellipse cx="46" cy="72" rx="13" ry="15" fill="${i.belly}"/>
      <circle cx="46" cy="42" r="20" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.6"/>
      <ellipse cx="38" cy="40" rx="3" ry="3.8" fill="#3D3230"/><circle cx="39" cy="38.5" r="1.1" fill="#fff"/>
      <ellipse cx="54" cy="40" rx="3" ry="3.8" fill="#3D3230"/><circle cx="55" cy="38.5" r="1.1" fill="#fff"/>
      <ellipse cx="46" cy="50" rx="4" ry="3" fill="#F27A8D"/>
      <path d="M46 50 L46 54 M46 54 Q42 58 39 54 M46 54 Q50 58 53 54" fill="none" stroke="#B77C7C" stroke-width="1.4" stroke-linecap="round"/>
      <ellipse cx="31" cy="49" rx="4" ry="2.6" fill="#FF9BB0" opacity="0.55"/>
      <ellipse cx="61" cy="49" rx="4" ry="2.6" fill="#FF9BB0" opacity="0.55"/>`:t==="frog"?a=`
      <ellipse cx="30" cy="88" rx="12" ry="6" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.3"/>
      <ellipse cx="62" cy="88" rx="12" ry="6" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.3"/>
      <ellipse cx="46" cy="66" rx="26" ry="23" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.6"/>
      <ellipse cx="46" cy="70" rx="17" ry="14" fill="${i.belly}"/>
      <circle cx="30" cy="30" r="11" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.4"/>
      <circle cx="62" cy="30" r="11" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.4"/>
      <circle cx="30" cy="30" r="6.5" fill="#FFFFFF"/><circle cx="30" cy="30" r="3.4" fill="#3D3230"/><circle cx="31" cy="29" r="1.2" fill="#fff"/>
      <circle cx="62" cy="30" r="6.5" fill="#FFFFFF"/><circle cx="62" cy="30" r="3.4" fill="#3D3230"/><circle cx="63" cy="29" r="1.2" fill="#fff"/>
      <path d="M28 49 Q46 63 64 49" fill="none" stroke="#3F7A32" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="33" cy="55" rx="3" ry="2" fill="#FF9BB0" opacity="0.45"/>
      <ellipse cx="59" cy="55" rx="3" ry="2" fill="#FF9BB0" opacity="0.45"/>`:t==="duck"?a=`
      <path d="M66 64 Q80 54 79 70 Z" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.3"/>
      <ellipse cx="44" cy="68" rx="26" ry="23" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.6"/>
      <path d="M26 60 Q42 56 56 68 Q42 77 28 71 Z" fill="${i.dark}" opacity="0.35"/>
      <ellipse cx="35" cy="88" rx="9" ry="5" fill="#F5A623" stroke="#CE7018" stroke-width="1.2"/>
      <ellipse cx="57" cy="88" rx="9" ry="5" fill="#F5A623" stroke="#CE7018" stroke-width="1.2"/>
      <circle cx="46" cy="38" r="19" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.6"/>
      <path d="M28 42 Q46 34 64 42 Q60 52 46 52 Q32 52 28 42 Z" fill="#FF9F45" stroke="#D97B1A" stroke-width="1.4"/>
      <path d="M32 46 Q46 42 60 46" fill="none" stroke="#E08B2E" stroke-width="1.3"/>
      <ellipse cx="39" cy="35" rx="2.8" ry="3.4" fill="#3D3230"/><circle cx="40" cy="34" r="1" fill="#fff"/>
      <ellipse cx="53" cy="35" rx="2.8" ry="3.4" fill="#3D3230"/><circle cx="54" cy="34" r="1" fill="#fff"/>`:a=`
      <path d="M12 92 L84 92" stroke="#9A6B3F" stroke-width="5" stroke-linecap="round"/>
      <path d="M26 28 L22 12 L40 24 Z" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.4"/>
      <path d="M66 28 L70 12 L52 24 Z" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.4"/>
      <ellipse cx="46" cy="66" rx="24" ry="24" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.6"/>
      <path d="M24 60 Q18 76 30 84 Q35 74 31 60 Z" fill="${i.dark}" opacity="0.65"/>
      <path d="M68 60 Q74 76 62 84 Q57 74 61 60 Z" fill="${i.dark}" opacity="0.65"/>
      <ellipse cx="46" cy="70" rx="13" ry="14" fill="${i.belly}" opacity="0.85"/>
      <circle cx="46" cy="42" r="21" fill="${i.belly}" stroke="${i.dark}" stroke-width="1.4"/>
      <circle cx="37" cy="41" r="9.5" fill="#FFF9EC"/><circle cx="55" cy="41" r="9.5" fill="#FFF9EC"/>
      <circle cx="37" cy="41" r="4.4" fill="#3D3230"/><circle cx="38" cy="39.5" r="1.4" fill="#fff"/>
      <circle cx="55" cy="41" r="4.4" fill="#3D3230"/><circle cx="56" cy="39.5" r="1.4" fill="#fff"/>
      <path d="M46 47 L41 54 L51 54 Z" fill="#F5A623" stroke="#CE7018" stroke-width="1.2"/>
      <path d="M40 88 L40 93 M52 88 L52 93" stroke="#F5A623" stroke-width="2.4" stroke-linecap="round"/>`;const o=e==="star"?`<path d="M82 8 L86 16 L95 17 L88 23 L90 32 L82 27 L74 32 L76 23 L69 17 L78 16 Z" fill="#FFD447" stroke="#E9A825" stroke-width="1.6" stroke-linejoin="round"/>
       <path d="M78 16 L82 12 L86 16" fill="none" stroke="#FFF3B0" stroke-width="2.2" stroke-linecap="round"/>`:`<path d="M82 52 L82 32" stroke="#4E9E3C" stroke-width="2.6" stroke-linecap="round"/>
       <path d="M82 44 Q74 40 72 46 Q78 49 82 44 Z" fill="#69B84F"/>
       <g fill="#FF8FA3"><ellipse cx="82" cy="24" rx="5" ry="8"/><ellipse cx="82" cy="36" rx="5" ry="8"/><ellipse cx="75" cy="30" rx="8" ry="5"/><ellipse cx="89" cy="30" rx="8" ry="5"/></g>
       <circle cx="82" cy="30" r="4" fill="#FFD166"/>`;return v("0 0 96 100",`
    <defs>
      <linearGradient id="${r}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${i.body}"/><stop offset="100%" stop-color="${i.dark}"/>
      </linearGradient>
      <filter id="${n}" x="-30%" y="-30%" width="160%" height="170%">
        <feDropShadow dx="0" dy="3" stdDeviation="2.4" flood-color="#2E6240" flood-opacity="0.25"/>
      </filter>
    </defs>
    <ellipse cx="46" cy="94" rx="27" ry="4" fill="#3D6B4A" opacity="0.18"/>
    <g filter="url(#${n})">${a}</g>
    ${o}
  `,"animal-svg")}function Le(t="snow",e=null){const s=mt(t),i=e?st(e):null,r=i?.color??s.fur,n=i?.dark??s.furShade,a=G("eatBody");return v("0 0 200 180",`
    <defs>
      <linearGradient id="${a}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${r}"/><stop offset="100%" stop-color="${n}"/>
      </linearGradient>
    </defs>
    <ellipse cx="100" cy="170" rx="52" ry="8" fill="#3D6B4A" opacity="0.18"/>
    <g class="eat-rabbit" transform="translate(30 6)">
      <ellipse cx="70" cy="128" rx="42" ry="40" fill="url(#${a})"/>
      <circle cx="70" cy="82" r="46" fill="url(#${a})"/>
      <g class="eat-ears">
        <ellipse cx="54" cy="24" rx="10" ry="27" transform="rotate(-16 54 24)" fill="${r}" stroke="${n}" stroke-width="2"/>
        <ellipse cx="54" cy="24" rx="4.5" ry="19" transform="rotate(-16 54 24)" fill="${i?.light??s.earInner}"/>
        <ellipse cx="86" cy="24" rx="10" ry="27" transform="rotate(16 86 24)" fill="${r}" stroke="${n}" stroke-width="2"/>
        <ellipse cx="86" cy="24" rx="4.5" ry="19" transform="rotate(16 86 24)" fill="${i?.light??s.earInner}"/>
      </g>
      ${s.spots?Pt(n):""}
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
  `,"rabbit-eating-svg")}const Se="https://hm.baidu.com/hm.js";let Z="",Lt=!1;function Me(t){const e="".trim();return/^[a-zA-Z0-9]{6,40}$/.test(e)?(Z=e,!0):(Z="",!1)}function gt(){if(typeof window>"u")return null;const t=window;return Array.isArray(t._hmt)||(t._hmt=[]),t._hmt}function Ae(){if(!Z||Lt||typeof document>"u")return;Lt=!0,gt();const t=document.createElement("script");t.async=!0,t.src=`${Se}?${Z}`,document.head.appendChild(t)}function C(t){Z&&gt()?.push(["_trackPageview",t])}function U(t,e,s,i){if(!Z)return;const r=gt();if(!r)return;const n=["_trackEvent",t,e];s!==void 0&&n.push(s),i!==void 0&&n.push(i),r.push(n)}function Te(t){return t===1?5:t===2||t===7?10:20}function Be(t,e,s=20){const i=Math.max(s,t),r=[],n=[1,-1,2,-2,3,-3,4,-4,5,-5,6,-6];for(const o of n){const l=t+o;l>=1&&l<=i&&!r.includes(l)&&r.push(l)}const a=wt(e,r).slice(0,3);for(let o=1;o<=i&&a.length<3;o+=1)o!==t&&!a.includes(o)&&a.push(o);return wt(e,[t,...a.slice(0,3)])}const Ut=[{level:1,name:"5以内加减法",shortName:"5以内",description:"从最小的数字开始，认识加减法",example:"2 + 3 或 5 - 2"},{level:2,name:"10以内加减法",shortName:"10以内",description:"熟练十以内的计算",example:"4 + 5 或 9 - 6"},{level:3,name:"20以内不进位加法和不退位减法",shortName:"不进位不退位",description:"认识十几，计算不跨十",example:"12 + 5 或 18 - 4"},{level:4,name:"20以内进位加法",shortName:"进位加法",description:"练习凑十法，跨过十这个关口",example:"8 + 7 或 9 + 6"},{level:5,name:"20以内退位减法",shortName:"退位减法",description:"从十位借一，再减个位",example:"13 - 8 或 16 - 9"},{level:6,name:"20以内混合加减法",shortName:"混合练习",description:"加减法混合，综合练一练",example:"7 + 8 或 15 - 7"},{level:7,name:"10以内三数连加减",shortName:"三数10以内",description:"三个数连着算，一步一步来",example:"2 + 3 + 4 或 9 - 2 - 3"},{level:8,name:"20以内三数连加减",shortName:"三数20以内",description:"二十以内三个数连加减",example:"5 + 6 + 7 或 15 - 7 + 9"}],Ht=10;function Vt(t){return Ut[t-1]}function ut(t){return{add10:"10以内加法",sub10:"10以内减法",add20NoCarry:"20以内不进位加法",sub20NoBorrow:"20以内不退位减法",add20Carry:"20以内进位加法",sub20Borrow:"20以内退位减法",chain10:"10以内三数连加减",chain20:"20以内三数连加减"}[t]}function St(t,e){const s=V(e,["+","-"]);if(s==="+"){const n=f(e,1,t-1),a=f(e,1,t-n);return{a:n,b:a,operator:s,knowledgePoint:"add10"}}const i=f(e,2,t),r=f(e,1,i-1);return{a:i,b:r,operator:s,knowledgePoint:"sub10"}}function Qe(t){const e=V(t,["+","-"]);if(e==="+"){const r=f(t,10,18),n=Math.min(20-r,9-r%10),a=f(t,1,n);return{a:r,b:a,operator:e,knowledgePoint:"add20NoCarry"}}const s=f(t,11,19),i=f(t,1,s%10);return{a:s,b:i,operator:e,knowledgePoint:"sub20NoBorrow"}}function De(t){for(let e=0;e<400;e+=1){const s=f(t,1,19),i=f(t,1,20-s);if(s%10+i%10>=10)return{a:s,b:i,operator:"+",knowledgePoint:"add20Carry"}}return{a:8,b:7,operator:"+",knowledgePoint:"add20Carry"}}function Ne(t){for(let e=0;e<400;e+=1){const s=f(t,11,20),i=f(t,1,9);if(s%10<i)return{a:s,b:i,operator:"-",knowledgePoint:"sub20Borrow"}}return{a:13,b:8,operator:"-",knowledgePoint:"sub20Borrow"}}function Mt(t,e,s){for(let r=0;r<600;r+=1){const n=V(s,["+","-"]),a=V(s,["+","-"]),o=f(s,1,t),l=f(s,1,t),d=f(s,1,t),h=n==="+"?o+l:o-l,u=a==="+"?h+d:h-d;if(h>=1&&h<=t&&u>=1&&u<=t)return{a:o,b:l,operandC:d,operator:n,operator2:a,knowledgePoint:e}}return{...t===10?{a:2,b:3,operandC:4}:{a:5,b:6,operandC:7},operator:"+",operator2:"+",knowledgePoint:e}}function Gt(t,e){switch(t){case 1:return St(5,e);case 2:return St(10,e);case 3:return Qe(e);case 4:return De(e);case 5:return Ne(e);case 6:{const s=V(e,[2,3,4,5]);return Gt(s,e)}case 7:return Mt(10,"chain10",e);case 8:return Mt(20,"chain20",e)}}function Ie(t){const{operandA:e,operandB:s,operator:i,operandC:r,operator2:n,intermediate:a,answer:o,knowledgePoint:l}=t;if(l==="chain10"||l==="chain20"){const d=a??(i==="+"?e+s:e-s),h=r??1,u=n??"+";return{title:"一步一步算小帮手",steps:[`先算前两个数：${e} ${i} ${s} = ${d}`,`再算 ${d} ${u} ${h} = ${o}`],visual:{type:"chain",chain:{steps:[{expression:`${e} ${i} ${s}`,result:d},{expression:`${d} ${u} ${h}`,result:o}]}}}}if(l==="add20Carry"){const d=e-e%10+10,h=d-e,u=s-h,b=u===0?`正好凑成 ${o}，答案就是 ${o}`:`${d} 再加剩下的 ${u}，就是 ${o}`;return{title:"凑十法小帮手",steps:[`先把 ${e} 凑成 ${d}，需要从 ${s} 里拿出 ${h} 个`,`${e} 加 ${h} 正好是 ${d}`,b],visual:{type:"tenFrame",frames:{first:e,second:s,label:"先看十位框，再从第二个框里挪一些过来"}}}}if(l==="sub20Borrow"){const d=e-10,h=10-s;return{title:"退位减法小帮手",steps:[`把 ${e} 分成 10 和 ${d}`,`先从 10 里拿走 ${s}，还剩 ${h}`,`${h} 再加 ${d}，就是 ${o}`],visual:{type:"tenFrame",frames:{first:10,second:d,takeAway:s,label:"从满的十格框里拿走要减的数"}}}}if(i==="+")return{title:"数一数小帮手",steps:[`左边有 ${e} 个，右边有 ${s} 个`,"把它们合在一起数一数",`一共是 ${o} 个`],visual:{type:"objects",groups:[{count:e,label:`第一部分 ${e} 个`,tone:"apple"},{count:s,label:`第二部分 ${s} 个`,tone:"ball"}]}};if(l==="sub20NoBorrow"){const d=e%10;return{title:"拆一拆小帮手",steps:[`${e} 的个位是 ${d}，${d} 够减 ${s}`,`十位保持不变，个位用 ${d} 减 ${s}`,`结果是 ${o}`],visual:{type:"decompose",parts:[{value:e,label:"原来的数"},{value:s,label:"拿走的数"},{value:o,label:"剩下的数"}]}}}return{title:"拿走小帮手",steps:[`原来有 ${e} 个`,`拿走 ${s} 个`,`还剩 ${o} 个`],visual:{type:"objects",groups:[{count:e,label:`原来有 ${e} 个`,tone:"carrot"},{count:s,label:`拿走 ${s} 个`,tone:"apple"}]}}}let At=0;function Re(t){if(t.operandC!==void 0&&t.operator2){const e=[t.operandA,t.operandB,t.operandC];return t.operator==="+"&&t.operator2==="+"?`++${e.slice().sort((s,i)=>s-i).join("-")}`:`${t.operator}${t.operator2}${e.join("-")}`}if(t.operator==="+"){const e=[t.operandA,t.operandB].sort((s,i)=>s-i);return`+${e[0]}-${e[1]}`}return`-${t.operandA}-${t.operandB}`}function pt(t,e=k){const s=Gt(t,e),i=s.operator==="+"?s.a+s.b:s.a-s.b,r=s.operandC!==void 0&&s.operator2!==void 0,n=r?s.operator2==="+"?i+s.operandC:i-s.operandC:i,a=Be(n,e,Te(t)),o=Ie({operandA:s.a,operandB:s.b,operator:s.operator,operandC:s.operandC,operator2:s.operator2,intermediate:i,knowledgePoint:s.knowledgePoint,answer:n});At+=1;const l=r?`${s.a} ${s.operator} ${s.b} ${s.operator2} ${s.operandC}`:`${s.a} ${s.operator} ${s.b}`;return{id:`q${At}`,operandA:s.a,operandB:s.b,operator:s.operator,operandC:s.operandC,operator2:s.operator2,intermediate:r?i:void 0,expression:l,answer:n,options:a,difficulty:t,knowledgePoint:s.knowledgePoint,hint:o}}function qe(t,e={}){const s=e.count??5,i=e.rng??k,r=new Set,n=[];for(let a=0;a<s;a+=1){let o;for(let l=0;l<300;l+=1){const d=pt(t,i),h=Re(d);if(!r.has(h)){o=d,r.add(h);break}l===299&&(o=d)}o&&n.push(o)}return n}const Oe={add10:2,sub10:2,add20NoCarry:3,sub20NoBorrow:3,add20Carry:4,sub20Borrow:5,chain10:7,chain20:8};function Pe(t,e){const s=Oe[t],i=k,r=[];let n=0;for(;r.length<e&&n<4e3;){n+=1;const a=pt(s,i);a.knowledgePoint===t&&!r.some(o=>o.expression===a.expression)&&r.push(a)}for(;r.length<e;)r.push(pt(s,i));return r}class _e{constructor(){c(this,"handlers",new Map)}on(e,s){const i=this.handlers.get(e)??new Set;return i.add(s),this.handlers.set(e,i),()=>{i.delete(s)}}emit(e,s){const i=this.handlers.get(e);if(i)for(const r of i)r(s)}clear(){this.handlers.clear()}}const Ze={MENU:["LEVEL_SELECT","REPORT","CHEST_OPEN","WARDROBE","STYLE_SELECT","FRUIT_SHOP"],LEVEL_SELECT:["MENU","QUESTION","REPORT"],QUESTION:["WRONG_FEEDBACK","TIMEOUT_FEEDBACK","HINT","CORRECT_ANIMATION","PAUSED","MENU","LEVEL_SELECT","RESULT"],WRONG_FEEDBACK:["QUESTION","HINT","MENU","LEVEL_SELECT","PAUSED"],TIMEOUT_FEEDBACK:["QUESTION","REWARD_COMMIT","MENU","LEVEL_SELECT"],HINT:["QUESTION","CORRECT_ANIMATION","MENU","LEVEL_SELECT","PAUSED"],CORRECT_ANIMATION:["QUESTION","REWARD_COMMIT","MENU"],PAUSED:["QUESTION","MENU"],REWARD_COMMIT:["RESULT","MENU"],RESULT:["QUESTION","LEVEL_SELECT","MENU","REPORT","CHEST_OPEN"],CHEST_OPEN:["RESULT","MENU"],WARDROBE:["MENU"],STYLE_SELECT:["MENU"],FRUIT_SHOP:["FRUIT_EATING","MENU"],FRUIT_EATING:["FRUIT_SHOP","MENU"],REPORT:["MENU","LEVEL_SELECT","QUESTION"]};class je{constructor(e="MENU"){c(this,"current");c(this,"listeners",new Set);c(this,"timers",new Set);this.current=e}get state(){return this.current}canTransition(e){return Ze[this.current].includes(e)}transition(e){if(e===this.current)return!0;if(!this.canTransition(e))return!1;const s=this.current;this.clearTimers(),this.current=e;for(const i of this.listeners)i(e,s);return!0}onTransition(e){return this.listeners.add(e),()=>this.listeners.delete(e)}schedule(e,s){const i=window.setTimeout(()=>{this.timers.delete(i),e()},s);return this.timers.add(i),i}cancel(e){window.clearTimeout(e),this.timers.delete(e)}clearTimers(){for(const e of this.timers)window.clearTimeout(e);this.timers.clear()}dispose(){this.clearTimers(),this.listeners.clear()}}class Ue{constructor(e,s,i){c(this,"container");c(this,"stoneCount");c(this,"reducedMotion");c(this,"outfit");c(this,"style");c(this,"tint");c(this,"cheeringAnimals");c(this,"rabbitEl",null);c(this,"chestEl",null);c(this,"animalsEl",null);c(this,"particles",[]);c(this,"currentStep",0);this.container=e,this.stoneCount=s,this.reducedMotion=i.reducedMotion,this.outfit=i.outfit,this.style=i.style,this.tint=i.tint,this.cheeringAnimals=i.cheeringAnimals,this.render()}layoutAnimals(){if(!this.animalsEl)return;const e=Array.from(this.animalsEl.querySelectorAll(".scene-animal")),s=e.length>3;e.forEach((i,r)=>{s?(i.style.left=`${2+r%10*9.4+(r>=10?4.7:0)}%`,i.style.right="auto",i.style.bottom=`${r<10?3:16}%`,i.style.width="clamp(24px, 2.8vw, 38px)",i.style.animationDelay=`${r%5*.2}s`):(i.style.left="",i.style.right="",i.style.bottom="",i.style.width="",i.style.animationDelay="")})}stoneLeft(e){return 18+e/(this.stoneCount+1)*64}background(){return`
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
    `}render(){const e=Array.from({length:this.stoneCount},(i,r)=>`<div class="scene-stone stone-${r}" style="left:${this.stoneLeft(r+1)}%">${Fe(r)}</div>`).join(""),s=this.cheeringAnimals.map((i,r)=>`
      <div class="scene-animal animal-slot-${r}">${X(i,r%2===0?"flower":"star")}</div>
    `).join("");this.container.innerHTML=`
      ${this.background()}
      <div class="scene-trees scene-trees-left">${["0","1","2"].map(i=>`<div class="tree-slot">${q(Number(i))}</div>`).join("")}</div>
      <div class="scene-trees scene-trees-right">${["1","0","2"].map(i=>`<div class="tree-slot">${q(Number(i))}</div>`).join("")}</div>
      <div class="scene-flowers">${["#FF8FA3","#FFD166","#B388FF","#FF8FA3"].map(i=>`<div class="flower-slot">${K(i)}</div>`).join("")}</div>
      <div class="scene-animals">${s}</div>
      ${e}
      <div class="scene-chest">${_(!1)}</div>
      <div class="scene-rabbit" style="left:7%">${P("idle",this.outfit,this.style,this.tint)}</div>
    `,this.rabbitEl=this.container.querySelector(".scene-rabbit"),this.chestEl=this.container.querySelector(".scene-chest"),this.animalsEl=this.container.querySelector(".scene-animals"),this.layoutAnimals(),this.container.classList.toggle("reduced-motion",this.reducedMotion)}setRabbitMood(e){this.rabbitEl&&(this.rabbitEl.innerHTML=P(e,this.outfit,this.style,this.tint))}addAnimal(e){if(!this.animalsEl)return;const s=Array.from(this.animalsEl.querySelectorAll(".scene-animal"));s.length>=O&&s[0].remove();const i=document.createElement("div");i.className="scene-animal is-entering",i.innerHTML=X(e,"star"),i.addEventListener("animationend",()=>i.classList.remove("is-entering"),{once:!0}),this.animalsEl.appendChild(i),this.layoutAnimals()}async jumpTo(e){const s=this.rabbitEl;if(!s)return;const i=e===this.stoneCount+1?88:this.stoneLeft(e),r=this.currentStep===0?7:this.currentStep===this.stoneCount+1?88:this.stoneLeft(this.currentStep),n=(i-r)/100*this.container.clientWidth;if(this.currentStep=e,this.reducedMotion||Math.abs(n)<2){s.style.left=`${i}%`;return}this.setRabbitMood("jump");const a=[{transform:"translate(0, 0) rotate(0deg)"},{transform:`translate(${n*.35}px, -72px) rotate(-8deg)`,offset:.3},{transform:`translate(${n*.55}px, -96px) rotate(0deg)`,offset:.52},{transform:`translate(${n*.8}px, -62px) rotate(8deg)`,offset:.78},{transform:`translate(${n}px, 0) rotate(0deg)`}];await s.animate(a,{duration:700,easing:"ease-in-out"}).finished.catch(()=>{}),s.style.left=`${i}%`,this.setRabbitMood("idle")}openChest(){this.chestEl&&(this.chestEl.innerHTML=_(!0),this.chestEl.classList.add("is-open"))}celebrate(){const e=this.reducedMotion?6:22;for(let s=0;s<e;s+=1){const i=document.createElement("div");i.className="celebration-particle",i.innerHTML=p(!0),i.style.left=`${60+Math.random()*32}%`,i.style.top=`${30+Math.random()*28}%`,i.style.setProperty("--dx",`${(Math.random()-.5)*320}px`),i.style.setProperty("--dy",`${-80-Math.random()*160}px`),i.style.animationDelay=`${Math.random()*.35}s`,this.container.appendChild(i),this.particles.push(i)}}dispose(){for(const e of this.particles)e.remove();this.particles=[],this.rabbitEl&&this.rabbitEl.getAnimations().forEach(e=>e.cancel()),this.rabbitEl=null,this.chestEl=null,this.animalsEl=null}}const He="V1.7.0";function Ve(t,e){const s=document.createElement("section");s.className="page page-menu";const i=t.completedLevels.length,r=I(t.totalCarrots,t.openedChests),n=ft(t.totalCarrots);return s.innerHTML=`
    <div class="menu-scene">
      <div class="menu-sky">
        <div class="menu-sun"></div>
        <div class="menu-cloud menu-cloud-one"></div>
        <div class="menu-cloud menu-cloud-two"></div>
      </div>
      <div class="menu-hills"></div>
      <div class="menu-ground"></div>
      <div class="menu-trees menu-trees-left">${q(0)}${q(2)}</div>
      <div class="menu-trees menu-trees-right">${q(1)}${q(0)}</div>
      <div class="menu-flowers">${K("#FF8FA3")}${K("#FFD166")}${K("#B388FF")}</div>
    </div>

    <header class="menu-topbar safe-top">
      <div class="menu-counters">
        <div class="coin-counter">${L()}<span id="menu-coins">${t.totalCoins}</span><span class="coin-label">金币</span></div>
        <div class="carrot-counter">${bt()}<span id="menu-carrots">${t.totalCarrots}</span><span class="coin-label">胡萝卜</span></div>
      </div>
      <button class="icon-btn sound-toggle" type="button" aria-label="切换音效" title="切换音效">
        <span class="sound-icon">${t.soundEnabled?"♪":"×"}</span>
        <span class="sound-label">${t.soundEnabled?"音效开":"音效关"}</span>
      </button>
    </header>
    <div class="menu-version" id="menu-version">${He}</div>

    <div class="menu-content">
      <div class="menu-hero">
        <div class="logo-badge">${p(!0)}<span>数学小游戏</span></div>
        <h1 class="game-logo">数字探险岛</h1>
        <p class="game-subtitle">数字过河</p>
        <p class="menu-desc">答对题目，帮小兔子跳过河流，找到对岸的宝箱！</p>
      </div>
      <div class="menu-mascot" id="menu-mascot">${P("happy",t.outfit,t.rabbitStyle,t.rabbitTint)}</div>
      <div class="menu-smart-chip">
        <span>聪明值 ${t.eatenFruitCount} · ${J(t.eatenFruitCount)}</span>
        <span>水果图鉴 ${Ot(t)}/6 · 动物朋友 ${t.unlockedAnimals.length}/8</span>
        <span class="streak-chip">连对 ${t.correctStreak}/${A(t.currentDifficulty)} · 答对攒够就认识新朋友</span>
      </div>
      <button class="chest-badge ${r>0?"is-ready":""}" id="menu-chest" type="button" data-action="open-chest" ${r>0?"":"disabled"}>
        <span class="chest-badge-icon">${_(r>0)}</span>
        <span class="chest-badge-text">
          <span class="chest-badge-title">皮肤宝箱 <strong id="menu-chest-count">${r}</strong> 个</span>
          <small>${r>0?"点这里打开，挑一件饰品":`再攒 ${n} 根胡萝卜得宝箱`}</small>
        </span>
      </button>
      <div class="menu-actions">
        <button class="btn btn-primary btn-start" type="button" data-action="start">开始游戏</button>
        <button class="btn btn-secondary" type="button" data-action="level">选择关卡</button>
        <button class="btn btn-secondary" type="button" data-action="practice">专项练习</button>
        <button class="btn btn-secondary" type="button" data-action="style">换造型</button>
        <button class="btn btn-secondary" type="button" data-action="wardrobe">我的装扮</button>
        <button class="btn btn-fruit" type="button" data-action="fruit-shop">水果铺 ${L()}</button>
        <button class="btn btn-ghost" type="button" data-action="report">学习记录</button>
      </div>
      <div class="menu-progress">已经完成 <strong>${i}</strong> 个关卡，继续加油！</div>
    </div>
  `,s.querySelector('[data-action="start"]')?.addEventListener("click",e.onStart),s.querySelector('[data-action="level"]')?.addEventListener("click",e.onLevelSelect),s.querySelector('[data-action="practice"]')?.addEventListener("click",e.onPractice),s.querySelector('[data-action="report"]')?.addEventListener("click",e.onReport),s.querySelector('[data-action="open-chest"]')?.addEventListener("click",e.onOpenChest),s.querySelector('[data-action="wardrobe"]')?.addEventListener("click",e.onOpenWardrobe),s.querySelector('[data-action="style"]')?.addEventListener("click",e.onOpenStyle),s.querySelector('[data-action="fruit-shop"]')?.addEventListener("click",e.onOpenFruitShop),s.querySelector(".sound-toggle")?.addEventListener("click",e.onToggleSound),s}function Ge(t,e){const s=t.querySelector("#menu-coins");s&&(s.textContent=String(e))}function We(t,e){const s=t.querySelector("#menu-carrots");s&&(s.textContent=String(e.totalCarrots));const i=I(e.totalCarrots,e.openedChests),r=t.querySelector("#menu-chest-count");r&&(r.textContent=String(i));const n=t.querySelector("#menu-chest");if(n){n.disabled=i<=0,n.classList.toggle("is-ready",i>0);const a=n.querySelector("small"),o=ft(e.totalCarrots);a&&(a.textContent=i>0?"点这里打开，挑一件饰品":`再攒 ${o} 根胡萝卜得宝箱`)}}function tt(t,e){return e<=0?0:Math.round(t/e*100)}function Ke(t,e){const s=tt(t,e);return s>=90?3:s>=70?2:1}const it=["add10","sub10","add20NoCarry","sub20NoBorrow","add20Carry","sub20Borrow","chain10","chain20"];function $t(t,e){return`${t}-${e}`}function Ye(t,e,s){return!t.completedLevels.includes($t(e,s))}const Wt=20;function ze(t,e){return t*10+(e?Wt:0)}const Je=3,ct={"1-2":{fastMax:2.5,normalMax:5},"3-6":{fastMax:3.5,normalMax:7},"7-8":{fastMax:5,normalMax:10}},Kt={1:{relaxed:{min:1,max:1},normal:{min:1,max:2},fast:{min:2,max:2}},2:{relaxed:{min:1,max:2},normal:{min:2,max:2},fast:{min:2,max:3}},3:{relaxed:{min:2,max:3},normal:{min:3,max:3},fast:{min:3,max:4}},4:{relaxed:{min:3,max:4},normal:{min:4,max:4},fast:{min:4,max:5}},5:{relaxed:{min:4,max:5},normal:{min:5,max:5},fast:{min:5,max:6}},6:{relaxed:{min:5,max:6},normal:{min:6,max:6},fast:{min:6,max:7}},7:{relaxed:{min:6,max:7},normal:{min:7,max:8},fast:{min:8,max:9}},8:{relaxed:{min:7,max:8},normal:{min:8,max:9},fast:{min:9,max:10}}},Xe={relaxed:"从容档",normal:"普通档",fast:"快速档"};function ts(t){return t<=2?ct["1-2"]:t<=6?ct["3-6"]:ct["7-8"]}function es(t,e){const s=ts(t),i=Number.isFinite(e)?Math.max(0,e):1/0;return i<s.fastMax?"fast":i<s.normalMax?"normal":"relaxed"}function ss(t,e,s,i=k){const r=Math.max(1,s),n=Math.max(0,e)/1e3,a=n/r,o=es(t,a),l=Kt[t][o],d=i.next(),h=Number.isFinite(d)?Math.min(Math.max(d,0),.999999):0,u=l.min+Math.floor(h*(l.max-l.min+1));return{count:Math.min(10,Math.max(1,u)),level:t,speedTier:o,rewardSeconds:Math.round(a*10)/10,totalActiveAnswerSeconds:Math.round(n*10)/10,questionCount:r,range:l}}function is(t=k,e=Date.now()){const s=Math.floor(t.next()*1e6).toString(36);return`${e.toString(36)}-${s}`}function rs(t,e,s,i,r,n,a,o=k,l,d){const h=i.filter(M=>M.firstTryCorrect).length,u=Ye(t,e,s),b=l??i.length,w=d??h,Q=b===0?0:Math.round(w/b*100),g=ss(e,n,a,o),S={challengeId:r,algorithmVersion:Je,level:e,totalActiveAnswerSeconds:g.totalActiveAnswerSeconds,questionCount:a,rewardSeconds:g.rewardSeconds,speedTier:g.speedTier,rangeMin:g.range.min,rangeMax:g.range.max,carrots:g.count};return{challengeId:r,stars:Ke(w,b),coinsEarned:ze(i.filter(M=>!M.timedOut).length,u),firstCompletion:u,accuracy:Q,carrots:g,snapshot:S}}function ns(t,e){t.totalQuestions+=1,e.firstTryCorrect?t.totalFirstTryCorrect+=1:(t.totalWrong+=Math.max(1,e.wrongCount),t.wrongBook.unshift({expression:e.expression,answer:e.answer,knowledgePoint:e.knowledgePoint,timestamp:e.timestamp}),t.wrongBook=t.wrongBook.slice(0,30));const s=t.knowledgeStats[e.knowledgePoint];s.total+=1,e.firstTryCorrect&&(s.firstTryCorrect+=1),t.lastStudyDate=new Date().toISOString().slice(0,10)}function as(t,e,s,i,r,n){const a=t.rewardSnapshots.find(l=>l.challengeId===i.challengeId);if(a)return{applied:!1,summary:{...i,snapshot:a,carrots:{...i.carrots,count:a.carrots}}};const o=$t(e,s);return t.completedLevels.includes(o)||t.completedLevels.push(o),t.bestStars[o]=Math.max(t.bestStars[o]??0,i.stars),t.totalCoins+=i.firstCompletion?Wt:0,t.totalCarrots+=i.carrots.count,t.totalActiveAnswerMs+=Math.max(0,r),t.validSubmissionCount+=Math.max(0,n),t.lastChallengeId=i.challengeId,t.rewardSnapshots.unshift(i.snapshot),t.rewardSnapshots=t.rewardSnapshots.slice(0,20),t.lastStudyDate=new Date().toISOString().slice(0,10),{applied:!0,summary:i}}function os(t){return t.validSubmissionCount<=0?0:Math.round(t.totalActiveAnswerMs/1e3/t.validSubmissionCount*10)/10}function dt(t){const e=Object.values(Kt[t]);return{min:Math.min(...e.map(s=>s.min)),max:Math.max(...e.map(s=>s.max))}}function ls(t){return[0,1,2].map(e=>p(e<t)).join("")}function cs(t,e,s){const i=document.createElement("section");i.className="page page-levels";const r=Vt(e),n=Array.from({length:Ht},(a,o)=>{const l=o+1,d=$t(e,l),h=t.bestStars[d]??0;return`
      <button class="stage-card ${h>0?"is-done":""}" type="button" data-stage="${l}" aria-label="${r.shortName}第 ${l} 关">
        <span class="stage-number">${l}</span>
        <span class="stage-stars">${ls(h)}</span>
      </button>`}).join("");i.innerHTML=`
    <header class="page-header">
      <button class="back-btn" type="button" data-action="back">← 返回主页</button>
      <h2>选择关卡</h2>
      <div class="header-coins">${r.shortName}</div>
    </header>
    <div class="level-body">
      <div class="difficulty-tabs" role="tablist" aria-label="难度等级">
        ${Ut.map(a=>`
          <button class="difficulty-tab ${a.level===e?"is-active":""}" type="button" role="tab" data-level="${a.level}" aria-selected="${a.level===e}">
            <span class="difficulty-badge">第 ${a.level} 级</span>
            <span class="difficulty-name">${a.shortName}</span>
            <span class="difficulty-reward">胡萝卜 ${dt(a.level).min}～${dt(a.level).max} 根</span>
            <span class="difficulty-streak">连对 ${A(a.level)} 题认识新朋友</span>
          </button>`).join("")}
      </div>
      <div class="difficulty-detail">
        <h3>${r.name}</h3>
        <p>${r.description}</p>
        <span class="example-pill">例如 ${r.example}</span>
        <span class="reward-pill">单关最高 ${dt(e).max} 根胡萝卜 · 越难奖励越多</span>
      </div>
      <div class="question-count-picker" role="group" aria-label="每关题量">
        <span class="question-count-label">每关题量</span>
        <button class="count-option ${t.questionCount===5?"is-active":""}" type="button" data-count="5" aria-pressed="${t.questionCount===5}">5 题</button>
        <button class="count-option ${t.questionCount===10?"is-active":""}" type="button" data-count="10" aria-pressed="${t.questionCount===10}">10 题</button>
      </div>
      <div class="stage-grid">${n}</div>
      <p class="level-tip">可以自由选择难度，不需要从第一级开始</p>
    </div>
  `,i.querySelector('[data-action="back"]')?.addEventListener("click",s.onBack);for(const a of i.querySelectorAll(".difficulty-tab"))a.addEventListener("click",()=>s.onDifficulty(Number(a.dataset.level)));for(const a of i.querySelectorAll(".stage-card"))a.addEventListener("click",()=>s.onStage(e,Number(a.dataset.stage)));for(const a of i.querySelectorAll(".count-option"))a.addEventListener("click",()=>s.onQuestionCount(Number(a.dataset.count)));return i}const ds={apple:Zt,ball:Ce,carrot:bt};function hs(t){const e=t.visual;if(e.type==="chain"&&e.chain)return`<div class="hint-chain">${e.chain.steps.map((s,i)=>`
      <div class="hint-chain-step">
        <span class="hint-chain-label">第 ${i+1} 步</span>
        <span class="hint-chain-expression">${s.expression} =</span>
        <strong class="hint-chain-result">${s.result}</strong>
      </div>`).join('<div class="hint-chain-arrow">↓</div>')}</div>`;if(e.type==="objects"&&e.groups)return e.groups.map(s=>{const i=ds[s.tone]??Zt;return`<div class="hint-group"><div class="hint-objects">${Array.from({length:Math.min(s.count,20)},()=>`<span class="hint-object">${i()}</span>`).join("")||'<span class="hint-empty">0 个</span>'}</div><div class="hint-group-label">${s.label}</div></div>`}).join('<div class="hint-group-divider">+</div>');if(e.type==="tenFrame"&&e.frames){const s=e.frames;return`<div class="hint-ten-frame">${Ee(s.first,s.second,s.takeAway??0,s.label)}</div>`}return e.type==="decompose"&&e.parts?`<div class="hint-parts">${e.parts.map((s,i)=>`
      <div class="hint-part">
        <div class="hint-part-value">${s.value}</div>
        <div class="hint-part-label">${s.label}</div>
      </div>${i<e.parts.length-1?`<div class="hint-part-op">${i===0?"−":"="}</div>`:""}`).join("")}</div>`:""}class us{constructor(e,s){c(this,"element");c(this,"buttons",[]);c(this,"feedbackEl");c(this,"hintEl");c(this,"timerEl");c(this,"timerFill");c(this,"timerText");c(this,"onTimeout");c(this,"timerId",null);c(this,"timerRemaining",0);c(this,"timerStartedAt",0);c(this,"locked",!1);this.element=document.createElement("div"),this.element.className="question-panel",this.onTimeout=s.onTimeout,this.element.innerHTML=`
      <div class="question-timer" aria-label="本题倒计时">
        <span class="timer-label">时间</span>
        <span class="timer-track"><span class="timer-fill"></span></span>
        <span class="timer-text"></span>
      </div>
      <div class="question-expression" aria-live="polite">${e.expression} <span class="question-equal">= ?</span></div>
      <div class="answer-grid" role="group" aria-label="候选答案">
        ${e.options.map((l,d)=>`
          <button class="answer-btn" type="button" data-value="${l}" data-index="${d}" aria-label="答案 ${l}">
            <span class="answer-number">${l}</span>
          </button>`).join("")}
      </div>
      <div class="feedback-line" aria-live="polite"></div>
      <div class="hint-area" hidden></div>
    `;const i=this.element.querySelector(".feedback-line"),r=this.element.querySelector(".hint-area"),n=this.element.querySelector(".question-timer"),a=this.element.querySelector(".timer-fill"),o=this.element.querySelector(".timer-text");if(!i||!r||!n||!a||!o)throw new Error("答题面板初始化失败");this.feedbackEl=i,this.hintEl=r,this.timerEl=n,this.timerFill=a,this.timerText=o,this.buttons.push(...Array.from(this.element.querySelectorAll(".answer-btn")));for(const l of this.buttons)l.addEventListener("click",()=>{this.locked||s.onAnswer(Number(l.dataset.value),l)})}startTimer(e){this.stopTimer();const s=Number.isFinite(e)?Math.max(1,Math.floor(e)):5;this.timerRemaining=s*1e3,this.timerStartedAt=performance.now(),this.timerFill.style.setProperty("--timer-duration",`${s}s`),this.timerText.textContent=`${s}s`,this.timerEl.classList.remove("is-timeout"),this.timerEl.classList.add("is-running"),this.timerFill.style.animationPlayState="running",this.timerId=window.setTimeout(()=>{this.timerId=null,this.timerEl.classList.remove("is-running"),this.onTimeout()},this.timerRemaining)}stopTimer(){this.timerId!==null&&window.clearTimeout(this.timerId),this.timerId=null,this.timerRemaining=0,this.timerEl.classList.remove("is-running"),this.timerFill.style.animationPlayState=""}resetTimerVisual(){this.timerEl.classList.remove("is-timeout"),this.timerFill.style.animationPlayState=""}pauseTimer(){this.timerId!==null&&(window.clearTimeout(this.timerId),this.timerId=null,this.timerRemaining=Math.max(0,this.timerRemaining-(performance.now()-this.timerStartedAt)),this.timerText.textContent=`${Math.ceil(this.timerRemaining/1e3)}s`,this.timerFill.style.animationPlayState="paused")}resumeTimer(){this.timerId!==null||this.timerRemaining<=0||(this.timerStartedAt=performance.now(),this.timerFill.style.animationPlayState="running",this.timerId=window.setTimeout(()=>{this.timerId=null,this.timerEl.classList.remove("is-running"),this.onTimeout()},this.timerRemaining))}markTimeout(){this.stopTimer(),this.timerFill.style.animationPlayState="",this.timerEl.classList.add("is-timeout"),this.timerText.textContent="0s",this.feedbackEl.className="feedback-line is-timeout",this.feedbackEl.textContent="时间到啦，这题答对也没有金币，可以继续作答哦"}setLocked(e){this.locked=e;for(const s of this.buttons)s.disabled=e}markCorrect(e){this.stopTimer(),this.timerText.textContent="答对";for(const s of this.buttons)Number(s.dataset.value)===e?s.classList.add("is-correct"):s.classList.add("is-dimmed");this.setLocked(!0),this.feedbackEl.className="feedback-line is-correct",this.feedbackEl.innerHTML=`${L()}<span>答对啦！小兔子向前跳一步</span>`}markWrong(e,s){e.classList.remove("is-shaking"),e.offsetWidth,e.classList.add("is-shaking"),this.feedbackEl.className="feedback-line is-wrong",this.feedbackEl.textContent=s}showHint(e){this.hintEl.hidden=!1,this.hintEl.innerHTML=`
      <div class="hint-card">
        <div class="hint-title">${e.title}</div>
        <div class="hint-visual">${hs(e)}</div>
        <ol class="hint-steps">${e.steps.map(s=>`<li>${s}</li>`).join("")}</ol>
      </div>
    `}clearFeedback(){this.feedbackEl.className="feedback-line",this.feedbackEl.textContent=""}dispose(){this.stopTimer(),this.element.remove()}}function ps(t){const e=Math.max(1,Math.round(t/1e3));return e<60?`${e} 秒`:`${Math.floor(e/60)} 分 ${e%60} 秒`}function fs(t,e,s,i,r,n,a,o,l,d=0,h=0,u=0,b={},w=null,Q=0,g=10,S=0,M=0){const x=document.createElement("section"),j=Object.values(b).filter(Boolean),at=j.length>0?j.map(D=>`${D?.label??""}${et(D?.slot??"hat")}`).join("、"):"",$=s.carrots,ot=Vt(t)?.shortName??`第 ${t} 级`,zt=Xe[$.speedTier],Jt=$.range.min===$.range.max?`${$.range.min} 根`:`${$.range.min}～${$.range.max} 根`,Xt=ft(d),te=t<8?"挑战更高难度，可获得更多胡萝卜":"你已经挑战最高难度啦，真棒！";return x.className="page page-result",x.innerHTML=`
    <div class="result-confetti" aria-hidden="true">
      ${p(!0)}${p(!0)}${p(!0)}${p(!0)}${p(!0)}${p(!0)}
    </div>
    <div class="result-card">
      <div class="result-chest">${_(h>0)}</div>
      <div class="result-heading">
        <h2>过关啦！</h2>
        <p>${e>0?`第 ${t} 级 · 第 ${e} 关`:"专项练习"} 完成</p>
      </div>
      <div class="result-stars" aria-label="获得 ${s.stars} 颗星">
        ${[0,1,2].map(D=>`<span class="result-star ${D<s.stars?"is-earned":""}">${p(D<s.stars)}</span>`).join("")}
      </div>
      <div class="result-reward">
        <span class="reward-coins">${L()}<strong>+${s.coinsEarned}</strong><small>金币</small></span>
        ${s.firstCompletion?'<span class="first-badge">首次通关奖励已发放</span>':""}
      </div>
      <div class="carrot-reward" aria-label="本关获得 ${$.count} 根胡萝卜">
        <div class="carrot-reward-title">本关获得 <strong>${$.count}</strong> 根胡萝卜</div>
        <div class="carrot-row">${Array.from({length:$.count},(D,ee)=>`<span class="reward-carrot" style="animation-delay:${(ee*.08).toFixed(2)}s">${bt()}</span>`).join("")}</div>
        <div class="carrot-reward-meta"><strong>+${$.count} 根</strong><span>已经攒了 ${d} 根</span></div>
        <div class="carrot-reward-detail">
          <span>本关难度：${ot}</span>
          <span>速度档：${zt}（每题约 ${$.rewardSeconds} 秒）</span>
          <span>本档奖励范围：${Jt}</span>
        </div>
        <div class="carrot-reward-guide">${te}</div>
        ${S>0?`<div class="timeout-note">有 ${S} 题时间到啦，少拿了 ${M} 枚金币，下次再快一点点</div>`:""}
      </div>
      ${w?`<div class="new-friend-banner">
        <span class="new-friend-art">${X(w,"star")}</span>
        <span class="new-friend-text">连对 ${g} 题，认识新朋友啦！<strong>${yt(w).name}</strong>已经站到河边给你加油啦</span>
      </div>`:`<div class="friend-hint">连对 <strong>${Q}/${g}</strong>，再连对 ${Math.max(0,g-Q)} 道题就能认识一只新朋友，来河边给你加油啦！</div>`}
      <div class="chest-reward ${u>0?"is-ready":""}" aria-label="皮肤宝箱 ${u} 个待开启">
        <div class="chest-reward-info">
          <span class="chest-reward-icon">${_(u>0)}</span>
          <span class="chest-reward-lines">
            <span class="chest-reward-title">皮肤宝箱 <strong>${u}</strong> 个待开启</span>
            <span class="chest-progress-note">${h>0?`本次攒够胡萝卜，得到 ${h} 个新宝箱！`:`距离下一个皮肤宝箱还差 ${Xt} 根`}${j.length>0?` · 已穿戴：${at}`:""}</span>
          </span>
        </div>
        ${u>0?'<button class="btn btn-chest" type="button" data-action="open-chest">打开宝箱挑饰品</button>':""}
      </div>
      <div class="result-stats">
        <div class="stat-item"><span class="stat-value">${i}</span><span class="stat-label">答题数量</span></div>
        <div class="stat-item"><span class="stat-value">${s.accuracy}%</span><span class="stat-label">首次正确率</span></div>
        <div class="stat-item"><span class="stat-value">${r}</span><span class="stat-label">答错次数</span></div>
        <div class="stat-item"><span class="stat-value">${S}</span><span class="stat-label">超时题数</span></div>
        <div class="stat-item"><span class="stat-value">${ps(n)}</span><span class="stat-label">学习时间</span></div>
      </div>
      <p class="result-encourage">真棒！休息一下，再玩一局也很好。</p>
      <div class="result-actions">
        <button class="btn btn-primary" type="button" data-action="next">${l??(a?"下一关":"返回关卡")}</button>
        <button class="btn btn-secondary" type="button" data-action="retry">再玩一次</button>
        <button class="btn btn-ghost" type="button" data-action="home">返回主页</button>
      </div>
    </div>
  `,x.querySelector('[data-action="next"]')?.addEventListener("click",o.onNext),x.querySelector('[data-action="retry"]')?.addEventListener("click",o.onRetry),x.querySelector('[data-action="home"]')?.addEventListener("click",o.onHome),x.querySelector('[data-action="open-chest"]')?.addEventListener("click",o.onOpenChest),x}function ms(t,e,s){const i=document.createElement("section");i.className="page page-chest";const r=t.map((n,a)=>`
    <button class="chest-option chest-option-${n.slot}" type="button" data-index="${a}" data-slot="${n.slot}">
      <span class="chest-option-glow"></span>
      <span class="chest-option-art">${_t(n.slot,n.colorName)}</span>
      <span class="chest-option-name">${n.label}</span>
      <span class="chest-option-slot">${et(n.slot)}</span>
    </button>
  `).join("");return i.innerHTML=`
    <div class="chest-sky" aria-hidden="true">
      <div class="chest-spark chest-spark-1">${p(!0)}</div>
      <div class="chest-spark chest-spark-2">${p(!0)}</div>
      <div class="chest-spark chest-spark-3">${p(!0)}</div>
    </div>
    <header class="chest-header safe-top">
      <button class="back-btn" type="button" data-action="back">← 稍后再选</button>
      <div class="chest-title">皮肤宝箱</div>
      <div class="chest-count">剩余 ${e} 个</div>
    </header>
    <div class="chest-content">
      <div class="chest-hero">
        <div class="chest-hero-art">${_(!0)}</div>
        <h2>挑一件喜欢的饰品！</h2>
        <p>点一点，饰品就会戴到小兔子身上。选过的部位会自动换新哦。</p>
      </div>
      <div class="chest-options" role="list">${r}</div>
    </div>
  `,i.querySelectorAll(".chest-option").forEach(n=>{n.addEventListener("click",()=>{const a=Number(n.getAttribute("data-index")),o=t[a];o&&s.onChoose(o)})}),i.querySelector('[data-action="back"]')?.addEventListener("click",s.onBack),i}function Tt(t,e){const s=document.createElement("section");s.className="page page-wardrobe";const i=new Set(Object.values(t.outfit).filter(Boolean).map(n=>R(n))),r=t.ownedAccessories.map(n=>{const a=i.has(R(n));return`
      <button class="wardrobe-item ${a?"is-wearing":""}" type="button" data-key="${R(n)}">
        <span class="wardrobe-item-art">${_t(n.slot,n.colorName)}</span>
        <span class="wardrobe-item-name">${n.label}</span>
        <span class="wardrobe-item-slot">${et(n.slot)}</span>
        <span class="wardrobe-item-state">${a?"穿着中":"点我穿上"}</span>
      </button>`}).join("");return s.innerHTML=`
    <header class="page-header">
      <button class="back-btn" type="button" data-action="back">← 返回主页</button>
      <h2>我的装扮</h2>
      <div class="header-coins">${t.ownedAccessories.length} 件饰品</div>
    </header>
    <div class="wardrobe-body">
      <div class="wardrobe-preview">
        <div class="wardrobe-rabbit">${P("happy",t.outfit,t.rabbitStyle,t.rabbitTint)}</div>
        <p>这是小兔子现在的样子</p>
      </div>
      <div class="wardrobe-items">
        <h3>已拥有的饰品</h3>
        ${t.ownedAccessories.length>0?`<div class="wardrobe-grid">${r}</div>`:'<p class="wardrobe-empty">还没有饰品哦，攒满 100 根胡萝卜开皮肤宝箱吧！</p>'}
      </div>
    </div>
  `,s.querySelector('[data-action="back"]')?.addEventListener("click",e.onBack),s.querySelectorAll(".wardrobe-item").forEach(n=>{n.addEventListener("click",()=>{const a=n.getAttribute("data-key"),o=t.ownedAccessories.find(l=>R(l)===a);o&&e.onWear(o)})}),s}function ys(t,e){const s=document.createElement("section");s.className="page page-style";const i=z.map(r=>`
    <button class="style-card ${r.id===t.rabbitStyle?"is-active":""}"
      type="button" data-style="${r.id}" aria-pressed="${r.id===t.rabbitStyle}">
      <span class="style-card-art">${P("happy",{},r.id)}</span>
      <span class="style-card-name">${r.name}</span>
      <span class="style-card-desc">${r.description}</span>
      <span class="style-card-state">${r.id===t.rabbitStyle?"正在使用":"点我换上"}</span>
    </button>`).join("");return s.innerHTML=`
    <header class="page-header">
      <button class="back-btn" type="button" data-action="back">← 返回主页</button>
      <h2>换造型</h2>
      <div class="header-coins">5 款随便选</div>
    </header>
    <div class="style-body">
      <div class="style-preview">
        <div class="style-preview-rabbit">${P("happy",t.outfit,t.rabbitStyle,t.rabbitTint)}</div>
        <p>这是现在的${mt(t.rabbitStyle).name}</p>
      </div>
      <div class="style-list">
        <h3>挑一只喜欢的小兔子</h3>
        <div class="style-grid">${i}</div>
      </div>
    </div>
  `,s.querySelector('[data-action="back"]')?.addEventListener("click",e.onBack),s.querySelectorAll(".style-card").forEach(r=>{r.addEventListener("click",()=>e.onSelect(r.dataset.style))}),s}function ks(t,e){const s=document.createElement("section");s.className="page page-fruit-shop";const i=Math.max(0,Ft-t.totalCoins),r=E.map(a=>{const o=t.fruitCollection[a.id]??0,l=t.totalCoins>=a.price;return`
      <button class="fruit-card ${o>0?"is-collected":""}" type="button"
        data-fruit="${a.id}" ${l?"":"disabled"}>
        <span class="fruit-card-art">${jt(a.id)}</span>
        <span class="fruit-card-name">${a.name}</span>
        <span class="fruit-card-count">${o>0?`吃过 ${o} 次`:"还没吃过"}</span>
        <span class="fruit-card-price">${L()}${a.price}</span>
      </button>`}).join(""),n=ce(t.eatenFruitCount);return s.innerHTML=`
    <header class="page-header">
      <button class="back-btn" type="button" data-action="back">← 返回主页</button>
      <h2>水果铺</h2>
      <div class="header-coins fruit-coins">${L()}<span id="shop-coins">${t.totalCoins}</span></div>
    </header>
    <div class="fruit-shop-body">
      <div class="fruit-shop-banner">
        <span class="smart-title">聪明值 ${t.eatenFruitCount} · ${J(t.eatenFruitCount)}</span>
        <span class="smart-hint">图鉴 ${Ot(t)}/${E.length} 种${n>0?` · 再吃 ${n} 个升级称号`:" · 已是最高称号"}</span>
        <span class="smart-rule">吃掉水果会变聪明，兔子毛色也会变成水果的颜色，每吃 2 个还能认识 1 只新动物朋友</span>
      </div>
      <p class="fruit-shop-tip">${i===0?"选一种水果，让小兔子尝尝吧！价格越高的水果越漂亮。":`最便宜的水果也要 ${Ft} 金币，还差 ${i} 个，通关答题就能攒金币哦。`}</p>
      <div class="fruit-grid">${r}</div>
    </div>
  `,s.querySelector('[data-action="back"]')?.addEventListener("click",e.onBack),s.querySelectorAll(".fruit-card").forEach(a=>{a.addEventListener("click",()=>e.onBuy(a.dataset.fruit))}),s}function bs(t,e,s,i){const r=document.createElement("section");r.className="page page-fruit-eating";const n=st(e),a=s.animalUnlocked,o=a?`<div class="eat-unlock">还认识了新朋友 ${yt(a).name}！</div>`:"",l=s.titleChanged?`<div class="eat-title-up">聪明称号升级啦：${s.title}</div>`:"";return r.innerHTML=`
    <div class="eat-card">
      <h2>啊呜，真好吃！</h2>
      <p class="eat-subtitle">小兔子吃了${n.name}，身上变成${n.name}的颜色，更聪明啦</p>
      <div class="eat-stage">
        <div class="eat-rabbit-wrap">${Le(t.rabbitStyle,e)}</div>
        <div class="eat-fruit-float">${jt(e)}</div>
        <div class="eat-stars">${p(!0)}${p(!0)}${p(!0)}</div>
      </div>
      <div class="eat-smart">
        <span>现在聪明值 <strong>${t.eatenFruitCount}</strong></span>
        <span class="eat-title-badge">${s.title}</span>
      </div>
      ${l}
      ${o}
      <button class="btn btn-primary eat-done" type="button" data-action="done">好耶！</button>
    </div>
  `,r.querySelector('[data-action="done"]')?.addEventListener("click",i.onDone),r}function gs(t){return t<=0?"暂无":`${t} 秒`}function $s(t,e){const s=document.createElement("section");s.className="page page-levels";const i=it.map(r=>{const n=t.knowledgeStats[r],a=n?.total??0,o=n?.firstTryCorrect??0,l=tt(o,a);return`
      <button class="practice-card" type="button" data-practice="${r}">
        <span class="practice-name">${ut(r)}</span>
        <span class="practice-meta">${a===0?"还没有练习过":`已练 ${a} 题 · 正确率 ${l}%`}</span>
        <span class="practice-go">开始练习 →</span>
      </button>`}).join("");s.innerHTML=`
    <header class="page-header">
      <button class="back-btn" type="button" data-action="back">← 返回主页</button>
      <h2>专项练习</h2>
      <div class="header-coins">${p(!0)} 选一项</div>
    </header>
    <div class="level-body">
      <div class="practice-grid">${i}</div>
      <p class="level-tip">选择一个知识点，生成 5 道对应的题目练一练</p>
    </div>
  `,s.querySelector('[data-action="back"]')?.addEventListener("click",e.onBack);for(const r of s.querySelectorAll("[data-practice]"))r.addEventListener("click",()=>e.onPractice(r.dataset.practice));return s}function vs(t){const e=Math.round(t/6e4);return e<1?"不足 1 分钟":`${e} 分钟`}function ws(t,e){const s=document.createElement("section");s.className="page page-report";const i=tt(t.totalFirstTryCorrect,t.totalQuestions),r=os(t),n=Y(t.totalCarrots),a=it.map(l=>{const d=t.knowledgeStats[l],h=d?.total??0,u=d?.firstTryCorrect??0,b=tt(u,h),w=h>0&&b<70;return`
      <div class="knowledge-row ${w?"is-weak":""}">
        <div class="knowledge-name">${ut(l)}</div>
        <div class="knowledge-bar"><span style="width:${b}%"></span></div>
        <div class="knowledge-rate">${h===0?"未练习":`${b}%`}</div>
        <div class="knowledge-count">${h} 题</div>
        <button class="btn btn-mini" type="button" data-practice="${l}">${h===0?"练一练":w?"加强练习":"再练练"}</button>
      </div>`}).join(""),o=t.wrongBook.slice(0,6).map(l=>`
    <li class="wrong-item">
      <span class="wrong-expression">${l.expression} = ${l.answer}</span>
      <span class="wrong-point">${ut(l.knowledgePoint)}</span>
    </li>`).join("");s.innerHTML=`
    <header class="page-header">
      <button class="back-btn" type="button" data-action="back">← 返回主页</button>
      <h2>学习记录</h2>
      <div class="header-coins">${p(!0)} ${t.completedLevels.length} 关</div>
    </header>
    <div class="report-body">
      <div class="report-summary">
        <div class="report-card"><span class="report-value">${t.totalQuestions}</span><span class="report-label">累计完成题目</span></div>
        <div class="report-card"><span class="report-value">${i}%</span><span class="report-label">首次作答正确率</span></div>
        <div class="report-card"><span class="report-value">${vs(t.totalDurationMs)}</span><span class="report-label">累计学习时间</span></div>
        <div class="report-card"><span class="report-value">${t.completedLevels.length}</span><span class="report-label">已完成关卡</span></div>
        <div class="report-card"><span class="report-value">${t.levelRestarts}</span><span class="report-label">关卡重来次数</span></div>
        <div class="report-card"><span class="report-value">${gs(r)}</span><span class="report-label">平均有效答题时间</span></div>
        <div class="report-card"><span class="report-value">${t.totalCarrots}</span><span class="report-label">累计胡萝卜</span></div>
        <div class="report-card"><span class="report-value">${n}</span><span class="report-label">已获得皮肤宝箱</span></div>
        <div class="report-card"><span class="report-value">${t.ownedAccessories.length}</span><span class="report-label">已拥有饰品</span></div>
        <div class="report-card"><span class="report-value">${t.correctStreak}</span><span class="report-label">当前连对题数</span></div>
      </div>
      <div class="report-section">
        <h3>知识点掌握情况</h3>
        <div class="knowledge-list">${a}</div>
      </div>
      <div class="report-section">
        <h3>最近答错的题目</h3>
        <ul class="wrong-list">${o||'<li class="wrong-empty">还没有错题记录，继续保持！</li>'}</ul>
      </div>
      <div class="report-footer">
        <p>学习记录只保存在这台设备的浏览器里，不会上传。清除学习记录会保留金币、胡萝卜、宝箱和饰品。</p>
        <div class="report-clear-actions">
          <button class="btn btn-secondary" type="button" data-action="clear-progress">清除学习记录</button>
          <button class="btn btn-danger" type="button" data-action="reset-all">重置全部存档</button>
        </div>
      </div>
    </div>
  `,s.querySelector('[data-action="back"]')?.addEventListener("click",e.onBack);for(const l of s.querySelectorAll("[data-practice]"))l.addEventListener("click",()=>e.onPractice(l.dataset.practice));return s.querySelector('[data-action="clear-progress"]')?.addEventListener("click",()=>{window.confirm("确定清除学习记录吗？金币、胡萝卜、宝箱和饰品会保留，此操作不能撤销。")&&e.onClearProgress()}),s.querySelector('[data-action="reset-all"]')?.addEventListener("click",e.onResetAll),s}const xs={1:6,2:6,3:8,4:8,5:10,6:10,7:12,8:12};function Bt(t){return xs[t]??5}const Fs=10,Cs={click:[{frequency:620,start:0,duration:.07,wave:"sine"}],correct:[{frequency:523,start:0,duration:.12,wave:"sine"},{frequency:659,start:.1,duration:.12,wave:"sine"},{frequency:784,start:.2,duration:.18,wave:"sine"}],wrong:[{frequency:330,start:0,duration:.14,wave:"sine"},{frequency:280,start:.13,duration:.18,wave:"sine"}],jump:[{frequency:320,start:0,duration:.22,wave:"sine",slideTo:660}],win:[{frequency:523,start:0,duration:.14,wave:"triangle"},{frequency:659,start:.13,duration:.14,wave:"triangle"},{frequency:784,start:.26,duration:.14,wave:"triangle"},{frequency:1047,start:.39,duration:.3,wave:"triangle"}],chest:[{frequency:440,start:0,duration:.35,wave:"triangle"},{frequency:554,start:.05,duration:.35,wave:"triangle"},{frequency:659,start:.1,duration:.4,wave:"triangle"}]};class Es{constructor(){c(this,"context",null);c(this,"enabled",!0)}setEnabled(e){this.enabled=e}isEnabled(){return this.enabled}unlock(){if(this.enabled)try{if(!this.context){const e=window.AudioContext??window.webkitAudioContext;if(!e)return;this.context=new e}this.context.state==="suspended"&&this.context.resume()}catch{this.context=null}}play(e){if(!this.enabled)return;this.unlock();const s=this.context;if(s)try{for(const i of Cs[e]){const r=s.createOscillator(),n=s.createGain();r.type=i.wave??"sine";const a=s.currentTime+i.start;r.frequency.setValueAtTime(i.frequency,a),i.slideTo&&r.frequency.linearRampToValueAtTime(i.slideTo,a+i.duration),n.gain.setValueAtTime(1e-4,a),n.gain.exponentialRampToValueAtTime(.14,a+.02),n.gain.exponentialRampToValueAtTime(1e-4,a+i.duration),r.connect(n).connect(s.destination),r.start(a),r.stop(a+i.duration+.02)}}catch{}}}const vt="number-adventure-save",rt=6;function nt(){const t={};for(const e of it)t[e]={total:0,firstTryCorrect:0};return{version:rt,totalCoins:0,totalCarrots:0,openedChests:0,rabbitStyle:"snow",outfit:{},ownedAccessories:[],unlockedAnimals:[],cheeringAnimals:[],correctStreak:0,rabbitTint:null,fruitCollection:{},eatenFruitCount:0,rewardSnapshots:[],lastChallengeId:"",totalActiveAnswerMs:0,validSubmissionCount:0,levelRestarts:0,completedLevels:[],bestStars:{},currentDifficulty:1,questionCount:10,soundEnabled:!0,reducedMotion:!1,totalQuestions:0,totalFirstTryCorrect:0,totalWrong:0,totalDurationMs:0,knowledgeStats:t,wrongBook:[],lastStudyDate:""}}function T(t){return typeof t=="object"&&t!==null&&!Array.isArray(t)}function m(t,e=0){return typeof t=="number"&&Number.isFinite(t)?t:e}function Ls(t){return Array.isArray(t)?t.filter(e=>T(e)&&typeof e.challengeId=="string"&&typeof e.carrots=="number").slice(0,20):[]}function Ss(t){return typeof t=="string"&&z.some(e=>e.id===t)?t:"snow"}function Qt(t){if(!Array.isArray(t))return[];const e=new Set(B.map(s=>s.id));return t.filter(s=>typeof s=="string"&&e.has(s))}function Ms(t,e){if(!Array.isArray(t))return e.slice(0,O);const s=new Set(B.map(i=>i.id));return t.filter(i=>typeof i=="string"&&s.has(i)).slice(0,O)}function As(t){return typeof t=="string"&&E.some(e=>e.id===t)?t:null}function Ts(t){if(!T(t))return{};const e={};for(const s of E){const i=t[s.id];typeof i=="number"&&Number.isFinite(i)&&i>0&&(e[s.id]=Math.floor(i))}return e}function Bs(t){const e=nt(),s="openedChests"in t||"outfit"in t||"ownedAccessories"in t||"rewardSnapshots"in t,i={...e.knowledgeStats};if(T(t.knowledgeStats))for(const r of it){const n=t.knowledgeStats[r];T(n)&&(i[r]={total:m(n.total),firstTryCorrect:m(n.firstTryCorrect)})}return{...e,version:rt,totalCoins:m(t.totalCoins),totalCarrots:m(t.totalCarrots),openedChests:s?Math.max(0,Math.floor(m(t.openedChests))):0,rabbitStyle:Ss(t.rabbitStyle),outfit:s&&T(t.outfit)?t.outfit:{},ownedAccessories:s&&Array.isArray(t.ownedAccessories)?t.ownedAccessories:[],unlockedAnimals:Qt(t.unlockedAnimals),cheeringAnimals:Ms(t.cheeringAnimals,Qt(t.unlockedAnimals)),correctStreak:Math.max(0,Math.floor(m(t.correctStreak))),rabbitTint:As(t.rabbitTint),fruitCollection:Ts(t.fruitCollection),eatenFruitCount:Math.max(0,Math.floor(m(t.eatenFruitCount))),rewardSnapshots:s?Ls(t.rewardSnapshots):[],lastChallengeId:typeof t.lastChallengeId=="string"?t.lastChallengeId:"",totalActiveAnswerMs:m(t.totalActiveAnswerMs),validSubmissionCount:Math.max(0,Math.floor(m(t.validSubmissionCount))),levelRestarts:Math.max(0,Math.floor(m(t.levelRestarts))),completedLevels:Array.isArray(t.completedLevels)?t.completedLevels.filter(r=>typeof r=="string"):[],bestStars:T(t.bestStars)?t.bestStars:{},currentDifficulty:Math.min(8,Math.max(1,Math.floor(m(t.currentDifficulty,1)))||1),questionCount:t.questionCount===5?5:10,soundEnabled:typeof t.soundEnabled=="boolean"?t.soundEnabled:!0,reducedMotion:typeof t.reducedMotion=="boolean"?t.reducedMotion:!1,totalQuestions:Math.max(0,Math.floor(m(t.totalQuestions))),totalFirstTryCorrect:Math.max(0,Math.floor(m(t.totalFirstTryCorrect))),totalWrong:Math.max(0,Math.floor(m(t.totalWrong))),totalDurationMs:Math.max(0,m(t.totalDurationMs)),knowledgeStats:i,wrongBook:Array.isArray(t.wrongBook)?t.wrongBook:[],lastStudyDate:typeof t.lastStudyDate=="string"?t.lastStudyDate:""}}function Qs(){const t=nt();try{const e=localStorage.getItem(vt);if(!e)return t;const s=JSON.parse(e);if(!T(s))return t;const i=m(s.version,0);return i<1||i>rt?t:Bs(s)}catch{return t}}function y(t){try{return localStorage.setItem(vt,JSON.stringify(t)),!0}catch{return!1}}function Ds(){try{localStorage.removeItem(vt)}catch{}}function Ns(t){const e=nt();return{...t,version:rt,completedLevels:[],bestStars:{},totalQuestions:0,totalFirstTryCorrect:0,totalWrong:0,totalDurationMs:0,totalActiveAnswerMs:0,validSubmissionCount:0,levelRestarts:0,correctStreak:0,knowledgeStats:e.knowledgeStats,wrongBook:[],rewardSnapshots:[],lastChallengeId:"",lastStudyDate:""}}const Dt=["再想一想，你可以的！","差一点点，换个方法试试！","别着急，慢慢数一数！"];class Is{constructor(e){c(this,"root");c(this,"machine",new je);c(this,"bus",new _e);c(this,"audio",new Es);c(this,"record",Qs());c(this,"selectedLevel");c(this,"stage",1);c(this,"practicePoint",null);c(this,"questions",[]);c(this,"questionIndex",0);c(this,"attempts",[]);c(this,"wrongCountCurrent",0);c(this,"usedHintCurrent",!1);c(this,"levelWrongTotal",0);c(this,"roundCoinsEarned",0);c(this,"newChestsThisLevel",0);c(this,"chestReturn","menu");c(this,"lastSummary",null);c(this,"lastDurationMs",0);c(this,"newAnimalThisLevel",null);c(this,"timeoutCount",0);c(this,"coinsLostToTimeout",0);c(this,"currentQuestionTimedOut",!1);c(this,"challengeId","");c(this,"sessionActiveAnswerMs",0);c(this,"sessionSubmissionCount",0);c(this,"sessionCorrectSubmissions",0);c(this,"answerClockStart",null);c(this,"levelStartTime",0);c(this,"scene",null);c(this,"panel",null);c(this,"gameView",null);c(this,"pauseOverlay",null);c(this,"reducedMotion");this.root=e,this.selectedLevel=this.record.currentDifficulty,this.audio.setEnabled(this.record.soundEnabled),this.reducedMotion=this.record.reducedMotion||window.matchMedia("(prefers-reduced-motion: reduce)").matches,this.bus.on("coinsChanged",s=>{for(const i of document.querySelectorAll("[data-coin-count]"))i.textContent=String(s);Ge(this.root,s)}),this.bus.on("carrotsChanged",()=>{We(this.root,this.record)}),document.addEventListener("visibilitychange",()=>{document.body.classList.toggle("page-hidden",document.hidden),document.hidden?(this.panel?.pauseTimer(),this.suspendAnswerClock()):(this.resumeAnswerClock(),this.panel?.resumeTimer())}),this.showMenu()}render(e){this.root.replaceChildren(e),window.scrollTo(0,0)}disposeScene(){this.scene?.dispose(),this.scene=null,this.panel?.dispose(),this.panel=null,this.pauseOverlay?.remove(),this.pauseOverlay=null,this.gameView=null,this.answerClockStart=null}updateCoins(){this.bus.emit("coinsChanged",this.record.totalCoins)}suspendAnswerClock(){if(this.answerClockStart===null)return;const e=performance.now();this.sessionActiveAnswerMs+=Math.max(0,e-this.answerClockStart),this.answerClockStart=null}resumeAnswerClock(){this.machine.state==="QUESTION"&&(this.answerClockStart!==null||this.pauseOverlay||document.hidden||(this.answerClockStart=performance.now()))}toggleSound(){this.record.soundEnabled=!this.record.soundEnabled,this.audio.setEnabled(this.record.soundEnabled),y(this.record),this.record.soundEnabled&&this.audio.play("click");for(const e of document.querySelectorAll(".sound-toggle")){const s=e.querySelector(".sound-icon"),i=e.querySelector(".sound-label");s&&(s.textContent=this.record.soundEnabled?"♪":"×"),i&&(i.textContent=this.record.soundEnabled?"音效开":"音效关")}}showMenu(){this.machine.transition("MENU"),C("/menu"),this.disposeScene();const e=Ve(this.record,{onStart:()=>this.showLevelSelect(),onLevelSelect:()=>this.showLevelSelect(),onPractice:()=>this.showPracticeSelect(),onReport:()=>this.showReport(),onToggleSound:()=>this.toggleSound(),onOpenChest:()=>this.openChest("menu"),onOpenWardrobe:()=>this.showWardrobe(),onOpenStyle:()=>this.showStyle(),onOpenFruitShop:()=>this.showFruitShop()});this.render(e)}showStyle(){this.machine.transition("STYLE_SELECT")&&(C("/style"),this.disposeScene(),this.render(this.buildStyle()))}buildStyle(){return ys(this.record,{onBack:()=>this.showMenu(),onSelect:e=>{this.record.rabbitStyle=e,y(this.record),this.audio.play("click"),this.render(this.buildStyle())}})}showFruitShop(){this.machine.transition("FRUIT_SHOP")&&(C("/fruit-shop"),this.disposeScene(),this.render(this.buildFruitShop()))}buildFruitShop(){return ks(this.record,{onBack:()=>this.showMenu(),onBuy:e=>this.buyFruit(e)})}buyFruit(e){const s=pe(this.record,e,k);s.ok&&(U("shop","buy_fruit",e),y(this.record),this.updateCoins(),this.audio.play("correct"),this.machine.transition("FRUIT_EATING")&&this.render(bs(this.record,e,s,{onDone:()=>{this.audio.play("click"),this.machine.transition("FRUIT_SHOP")&&this.render(this.buildFruitShop())}})))}showLevelSelect(){this.machine.transition("LEVEL_SELECT")&&(C("/levels"),this.disposeScene(),this.render(this.buildLevelSelect()))}buildLevelSelect(){return cs(this.record,this.selectedLevel,{onBack:()=>this.showMenu(),onDifficulty:e=>{this.selectedLevel=e,this.record.currentDifficulty=e,y(this.record),this.audio.play("click"),this.render(this.buildLevelSelect())},onStage:(e,s)=>{this.audio.play("click"),this.startLevel(e,s)},onQuestionCount:e=>{this.record.questionCount=e,y(this.record),this.audio.play("click"),this.render(this.buildLevelSelect())}})}showPracticeSelect(){this.machine.transition("LEVEL_SELECT")&&(C("/practice"),this.disposeScene(),this.render($s(this.record,{onBack:()=>this.showMenu(),onPractice:e=>this.startPractice(e)})))}showReport(){this.machine.transition("REPORT")&&(C("/report"),this.disposeScene(),this.render(ws(this.record,{onBack:()=>this.showMenu(),onPractice:e=>this.startPractice(e),onClearProgress:()=>{this.record=Ns(this.record),y(this.record),this.showReport()},onResetAll:()=>{window.confirm("这会删除全部金币、胡萝卜、宝箱和饰品，且无法恢复。确定要重置全部存档吗？")&&(Ds(),this.record=nt(),this.selectedLevel=1,this.audio.setEnabled(!0),this.updateCoins(),this.showMenu())}})))}showWardrobe(){this.machine.transition("WARDROBE")&&(C("/wardrobe"),this.disposeScene(),this.render(Tt(this.record,{onBack:()=>this.showMenu(),onWear:e=>{this.record.outfit=lt(this.record.outfit,{slot:e.slot,colorName:e.colorName,label:e.label}),y(this.record),this.audio.play("click"),this.render(this.buildWardrobe())}})))}buildWardrobe(){return Tt(this.record,{onBack:()=>this.showMenu(),onWear:e=>{this.record.outfit=lt(this.record.outfit,{slot:e.slot,colorName:e.colorName,label:e.label}),y(this.record),this.audio.play("click"),this.render(this.buildWardrobe())}})}startLevel(e,s){this.startSession(e,s,this.record.questionCount,null)}startPractice(e){this.audio.play("click"),this.startSession(this.selectedLevel,0,this.record.questionCount,e)}startSession(e,s,i,r){this.machine.transition("QUESTION")&&(C("/game"),U("game","start",`L${e}`,i),this.disposeScene(),this.selectedLevel=e,this.stage=s,this.practicePoint=r,this.record.currentDifficulty=e,y(this.record),this.questions=r?Pe(r,i):qe(e,{count:i}),this.questionIndex=0,this.attempts=[],this.wrongCountCurrent=0,this.usedHintCurrent=!1,this.levelWrongTotal=0,this.roundCoinsEarned=0,this.newAnimalThisLevel=null,this.timeoutCount=0,this.coinsLostToTimeout=0,this.currentQuestionTimedOut=!1,this.levelStartTime=performance.now(),this.challengeId=is(k),this.sessionActiveAnswerMs=0,this.sessionSubmissionCount=0,this.sessionCorrectSubmissions=0,this.answerClockStart=null,this.buildGameView(),this.showQuestion())}buildGameView(){const e=document.createElement("section");e.className="page page-game";const s=this.practicePoint?"专项练习":`第 ${this.selectedLevel} 级 · 第 ${this.stage} 关`;e.innerHTML=`
      <header class="game-header safe-top">
        <button class="back-btn" type="button" data-action="home">← 主页</button>
        <div class="header-level">${s}</div>
        <div class="header-progress">
          <span class="progress-label">进度</span>
          <div class="progress-track"><span class="progress-fill" style="width:0%"></span></div>
          <span class="progress-text">0/${this.questions.length}</span>
        </div>
        <div class="header-streak" id="game-streak">
          <span class="streak-label">连对</span>
          <span class="streak-value" data-streak-count>${this.record.correctStreak}</span>
          <span class="streak-target">/${A(this.selectedLevel)}</span>
        </div>
        <div class="header-coins" id="game-coins">${L()}<span data-coin-count>${this.record.totalCoins}</span></div>
        <button class="icon-btn pause-btn" type="button" aria-label="暂停">暂停</button>
        <button class="icon-btn fullscreen-btn" type="button" aria-label="切换全屏">全屏</button>
        <button class="icon-btn sound-toggle" type="button" aria-label="切换音效">
          <span class="sound-icon">${this.record.soundEnabled?"♪":"×"}</span>
        </button>
      </header>
      <div class="scene-wrap"></div>
      <div class="question-wrap"></div>
    `,this.render(e),this.gameView=e;const i=e.querySelector(".scene-wrap");i&&(this.scene=new Ue(i,this.questions.length,{reducedMotion:this.reducedMotion,outfit:this.record.outfit,style:this.record.rabbitStyle,tint:this.record.rabbitTint,cheeringAnimals:de(this.record)}),e.querySelector('[data-action="home"]')?.addEventListener("click",()=>this.showMenu()),e.querySelector(".pause-btn")?.addEventListener("click",()=>this.togglePause()),e.querySelector(".fullscreen-btn")?.addEventListener("click",()=>void this.toggleFullscreen()),e.querySelector(".sound-toggle")?.addEventListener("click",()=>this.toggleSound()))}async toggleFullscreen(){try{document.fullscreenElement?await document.exitFullscreen():await this.root.requestFullscreen()}catch{}}updateProgress(){if(!this.gameView)return;const e=this.gameView.querySelector(".progress-fill"),s=this.gameView.querySelector(".progress-text"),i=this.questionIndex/this.questions.length*100;e&&(e.style.width=`${i}%`),s&&(s.textContent=`${this.questionIndex}/${this.questions.length}`)}updateStreak(){if(!this.gameView)return;const e=this.gameView.querySelector("[data-streak-count]"),s=this.gameView.querySelector(".streak-target");e&&(e.textContent=String(this.record.correctStreak)),s&&(s.textContent=`/${A(this.selectedLevel)}`),this.gameView.querySelector("#game-streak")?.classList.toggle("is-close",this.record.correctStreak>0&&this.record.correctStreak>=A(this.selectedLevel)-2)}showAnimalToast(e){if(!this.gameView)return;const s=document.createElement("div");s.className="animal-toast",s.innerHTML=`
      <div class="animal-toast-art">${X(e,"star")}</div>
      <div class="animal-toast-text">
        <strong>连对达成，认识新朋友啦！</strong>
        <span>${yt(e).name}来河边给你加油</span>
      </div>
    `,s.addEventListener("animationend",i=>{i.target===s&&s.remove()}),this.gameView.appendChild(s)}showQuestion(){this.machine.state!=="QUESTION"&&this.machine.transition("QUESTION");const e=this.questions[this.questionIndex];if(!e||!this.gameView)return;const s=this.gameView.querySelector(".question-wrap");s&&(this.panel?.dispose(),this.panel=new us(e,{onAnswer:(i,r)=>this.handleAnswer(i,r),onTimeout:()=>this.handleTimeout()}),s.replaceChildren(this.panel.element),this.gameView.classList.remove("has-hint"),this.wrongCountCurrent=0,this.usedHintCurrent=!1,this.currentQuestionTimedOut=!1,this.answerClockStart=null,this.updateProgress(),this.resumeAnswerClock(),this.panel.startTimer(Bt(this.selectedLevel)))}handleAnswer(e,s){if(this.machine.state!=="QUESTION")return;const i=this.questions[this.questionIndex];if(!i)return;if(this.panel?.stopTimer(),this.suspendAnswerClock(),this.sessionSubmissionCount+=1,e===i.answer){this.sessionCorrectSubmissions+=1,this.handleCorrect(i,e,s);return}if(!this.machine.transition("WRONG_FEEDBACK"))return;this.wrongCountCurrent+=1,this.levelWrongTotal+=1,Ct(this.record),y(this.record),this.updateStreak(),this.panel?.setLocked(!0),this.panel?.markWrong(s,Dt[(this.levelWrongTotal-1)%Dt.length]),this.audio.play("wrong"),this.recordWrongAnswer(i);const r=this.levelWrongTotal>=2&&!this.usedHintCurrent;this.machine.clearTimers(),this.machine.schedule(()=>{if(this.machine.state==="WRONG_FEEDBACK"){if(r&&this.machine.transition("HINT")){this.usedHintCurrent=!0,this.gameView?.classList.add("has-hint"),this.panel?.showHint(this.questions[this.questionIndex].hint),this.machine.schedule(()=>this.resumeSameQuestion(),this.reducedMotion?300:1800);return}this.resumeSameQuestion()}},this.reducedMotion?80:480)}resumeSameQuestion(){this.machine.state!=="WRONG_FEEDBACK"&&this.machine.state!=="HINT"&&this.machine.state!=="TIMEOUT_FEEDBACK"||this.machine.transition("QUESTION")&&(this.gameView?.classList.remove("has-hint"),this.panel?.setLocked(!1),this.panel?.clearFeedback(),this.panel?.resetTimerVisual(),this.panel?.startTimer(Bt(this.selectedLevel)),this.resumeAnswerClock())}handleTimeout(){this.machine.state!=="QUESTION"||!this.questions[this.questionIndex]||!this.gameView||this.machine.transition("TIMEOUT_FEEDBACK")&&(this.suspendAnswerClock(),this.panel?.markTimeout(),this.audio.play("wrong"),Ct(this.record),this.currentQuestionTimedOut||(this.currentQuestionTimedOut=!0,this.timeoutCount+=1,this.coinsLostToTimeout+=Fs,U("game","timeout",`L${this.selectedLevel}`)),y(this.record),this.updateStreak(),this.machine.schedule(()=>this.resumeSameQuestion(),this.reducedMotion?120:450))}recordWrongAnswer(e){this.record.wrongBook=this.record.wrongBook.filter(s=>s.expression!==e.expression),this.record.wrongBook.unshift({expression:e.expression,answer:e.answer,knowledgePoint:e.knowledgePoint,timestamp:Date.now()}),this.record.wrongBook=this.record.wrongBook.slice(0,30),y(this.record)}handleCorrect(e,s,i){if(!this.machine.transition("CORRECT_ANIMATION"))return;this.panel?.markCorrect(s),this.audio.play("correct");const r=this.wrongCountCurrent===0&&!this.usedHintCurrent&&!this.currentQuestionTimedOut,n={questionId:e.id,knowledgePoint:e.knowledgePoint,firstTryCorrect:r,wrongCount:this.wrongCountCurrent,usedHint:this.usedHintCurrent,difficulty:e.difficulty,expression:e.expression,answer:e.answer,timestamp:Date.now()};if(this.attempts.push(n),ns(this.record,n),this.currentQuestionTimedOut||(this.record.totalCoins+=10,this.roundCoinsEarned+=10,this.flyCoin(i)),r){const o=ue(this.record,e.difficulty,k);o&&(this.newAnimalThisLevel=o,this.scene?.addAnimal(o),this.showAnimalToast(o),U("progress","animal_unlock",o))}y(this.record),this.updateCoins(),this.updateStreak(),this.audio.play("jump");const a=()=>{this.machine.state==="CORRECT_ANIMATION"&&(this.questionIndex+=1,this.questionIndex>=this.questions.length?this.finishLevel():this.showQuestion())};this.scene?.jumpTo(this.questionIndex+1).then(a)}flyCoin(e){if(this.reducedMotion)return;const s=this.gameView?.querySelector("#game-coins");if(!s)return;const i=e.getBoundingClientRect(),r=s.getBoundingClientRect(),n=document.createElement("div");n.className="flying-coin",n.innerHTML=L(),n.style.left=`${i.left+i.width/2-20}px`,n.style.top=`${i.top+i.height/2-20}px`,document.body.appendChild(n);const a=r.left+r.width/2-(i.left+i.width/2),o=r.top+r.height/2-(i.top+i.height/2);n.animate([{transform:"translate(0, 0) scale(1)",opacity:1},{transform:`translate(${a*.5}px, ${o*.5-70}px) scale(1.2)`,opacity:1,offset:.5},{transform:`translate(${a}px, ${o}px) scale(0.4)`,opacity:.2}],{duration:720,easing:"ease-in-out"}).finished.then(()=>n.remove()).catch(()=>n.remove())}async finishLevel(){if(!this.machine.transition("REWARD_COMMIT"))return;this.suspendAnswerClock();const e=Math.max(1,performance.now()-this.levelStartTime),s=rs(this.record,this.selectedLevel,this.stage,this.attempts,this.challengeId,this.sessionActiveAnswerMs,this.questions.length,k,this.sessionSubmissionCount,this.sessionCorrectSubmissions),i=Y(this.record.totalCarrots);as(this.record,this.selectedLevel,this.stage,s,this.sessionActiveAnswerMs,this.sessionSubmissionCount),this.newChestsThisLevel=Math.max(0,Y(this.record.totalCarrots)-i),U("game","finish",`L${this.selectedLevel}`,s.stars),y(this.record),this.updateCoins(),this.bus.emit("carrotsChanged",this.record.totalCarrots),this.machine.transition("RESULT")&&(this.scene?.setRabbitMood("happy"),await this.scene?.jumpTo(this.questions.length+1),this.machine.state==="RESULT"&&(this.scene?.openChest(),this.audio.play("chest"),this.scene?.celebrate(),this.audio.play("win"),this.machine.schedule(()=>{this.machine.state==="RESULT"&&this.showResult(s,e)},this.reducedMotion?300:1100)))}showResult(e,s){this.disposeScene(),this.lastSummary=e,this.lastDurationMs=s;const i=this.practicePoint!==null||this.stage>0&&this.stage<Ht,r=this.levelWrongTotal;this.render(fs(this.selectedLevel,this.stage,e,this.attempts.length,r,s,i,{onNext:()=>{this.audio.play("click"),this.practicePoint?this.startPractice(this.practicePoint):i?this.startLevel(this.selectedLevel,this.stage+1):this.showLevelSelect()},onRetry:()=>{this.audio.play("click"),this.practicePoint?this.startPractice(this.practicePoint):this.startLevel(this.selectedLevel,this.stage)},onHome:()=>this.showMenu(),onOpenChest:()=>this.openChest("result")},this.practicePoint?"再练一组":void 0,this.record.totalCarrots,this.newChestsThisLevel,I(this.record.totalCarrots,this.record.openedChests),this.record.outfit,this.newAnimalThisLevel,this.record.correctStreak,A(this.selectedLevel),this.timeoutCount,this.coinsLostToTimeout))}openChest(e){I(this.record.totalCarrots,this.record.openedChests)<=0||this.machine.transition("CHEST_OPEN")&&(this.chestReturn=e,this.audio.play("chest"),this.renderChestView())}renderChestView(){const e=ae(k),s=I(this.record.totalCarrots,this.record.openedChests);this.render(ms(e,s,{onChoose:i=>this.chooseChestOption(i),onBack:()=>this.closeChest()}))}chooseChestOption(e){this.record.outfit=lt(this.record.outfit,e);const s=R(e);if(this.record.ownedAccessories.some(i=>R(i)===s)||this.record.ownedAccessories.push({slot:e.slot,colorName:e.colorName,label:e.label}),this.record.openedChests+=1,y(this.record),this.audio.play("correct"),I(this.record.totalCarrots,this.record.openedChests)>0){this.renderChestView();return}this.closeChest()}closeChest(){this.chestReturn==="result"&&this.lastSummary?(this.machine.transition("RESULT"),this.showResult(this.lastSummary,this.lastDurationMs)):this.showMenu()}togglePause(){if(this.machine.state==="PAUSED"){this.machine.transition("QUESTION"),this.pauseOverlay?.remove(),this.pauseOverlay=null,this.resumeAnswerClock(),this.panel?.resumeTimer();return}if(this.machine.state!=="QUESTION")return;this.panel?.pauseTimer(),this.suspendAnswerClock(),this.machine.transition("PAUSED");const e=document.createElement("div");e.className="pause-overlay",e.innerHTML=`
      <div class="pause-card">
        <h3>休息一下</h3>
        <p>小兔子在石头上等你回来</p>
        <button class="btn btn-primary" type="button" data-action="resume">继续游戏</button>
        <button class="btn btn-ghost" type="button" data-action="home">返回主页</button>
      </div>
    `,e.querySelector('[data-action="resume"]')?.addEventListener("click",()=>this.togglePause()),e.querySelector('[data-action="home"]')?.addEventListener("click",()=>this.showMenu()),this.gameView?.appendChild(e),this.pauseOverlay=e}dispose(){this.disposeScene(),this.bus.clear(),this.machine.dispose()}}const Yt=document.getElementById("app");if(!Yt)throw new Error("页面缺少 #app 容器");Me()&&(Ae(),C("/menu"));const Rs=new Is(Yt);if("serviceWorker"in navigator){let t=!1;const e=()=>{t||(t=!0,window.location.reload())};navigator.serviceWorker.addEventListener("message",s=>{s.data&&s.data.type==="NEW_VERSION"&&e()}),window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})})}window.addEventListener("beforeunload",()=>Rs.dispose());
