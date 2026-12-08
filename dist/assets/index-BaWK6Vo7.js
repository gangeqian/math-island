var Br=Object.defineProperty;var Tr=(e,t,i)=>t in e?Br(e,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[t]=i;var p=(e,t,i)=>Tr(e,typeof t!="symbol"?t+"":t,i);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const n of o.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&r(n)}).observe(document,{childList:!0,subtree:!0});function i(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function r(s){if(s.ep)return;s.ep=!0;const o=i(s);fetch(s.href,o)}})();const jr="http://www.w3.org/2000/svg";let ai=0;function A(e){return ai+=1,`${e}${ai}`}function S(e){return`<svg xmlns="${jr}" viewBox="0 0 80 80" class="treasure-svg" aria-hidden="true">${e}</svg>`}const B='<ellipse cx="40" cy="70" rx="24" ry="5" fill="#000" opacity=".08"/>';function G(e,t){return`<linearGradient id="${e}" x1="0" y1="0" x2="0.3" y2="1">${t.map(([i,r])=>`<stop offset="${i}" stop-color="${r}"/>`).join("")}</linearGradient>`}function Be(e,t){return`<radialGradient id="${e}" cx="34%" cy="28%" r="72%">${t.map(([i,r])=>`<stop offset="${i}" stop-color="${r}"/>`).join("")}</radialGradient>`}const ee=(e=8,t=4,i=30,r=28,s=-32)=>`<ellipse cx="${i}" cy="${r}" rx="${e}" ry="${t}" fill="#fff" opacity=".75" transform="rotate(${s} ${i} ${r})"/>`;function Et(e,t,i){const r=A("coinGrad");return S(`<defs>${G(r,[[0,e[0]],[.5,e[1]],[1,e[2]]])}</defs>
    ${B}
    <ellipse cx="40" cy="42" rx="29" ry="29" fill="${t}"/>
    <circle cx="40" cy="40" r="28" fill="url(#${r})" stroke="${t}" stroke-width="2"/>
    <circle cx="40" cy="40" r="23" fill="none" stroke="${e[0]}" stroke-width="2.5" opacity=".85"/>
    <circle cx="40" cy="40" r="20" fill="none" stroke="${t}" stroke-width="1" opacity=".35"/>
    ${i}
    ${ee(11,5,27,24,-35)}
  `)}function li(e,t,i){const r=A("gemGrad");return S(`<defs>${G(r,e)}</defs>
    ${B}
    <path d="M40 10 L68 34 L40 70 L12 34 Z" fill="url(#${r})" stroke="${t}" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M12 34 L68 34 M40 10 L26 34 L40 70 L54 34 Z" fill="none" stroke="${t}" stroke-width="1.4" opacity=".55"/>
    ${i}
    ${ee(7,3.5,30,26,-40)}
  `)}function ci(e,t,i){const r=A("keyGrad");return S(`<defs>${G(r,e)}</defs>
    ${B}
    <g transform="rotate(-42 40 40)">
      <circle cx="27" cy="27" r="14" fill="none" stroke="${t}" stroke-width="11"/>
      <circle cx="27" cy="27" r="14" fill="none" stroke="url(#${r})" stroke-width="8"/>
      <circle cx="27" cy="27" r="5" fill="#fff" opacity=".35"/>
      <rect x="34" y="22" width="34" height="10" rx="3" fill="url(#${r})" stroke="${t}" stroke-width="1.5"/>
      <path d="M60 32 L60 46 L53 46 L53 39 L46 39 L46 32 Z" fill="url(#${r})" stroke="${t}" stroke-width="1.5" stroke-linejoin="round"/>
    </g>
    ${i}
  `)}function Ji(e){switch(e){case"shell":{const t=A("shellGrad");return S(`<defs>${G(t,[[0,"#FFF6FA"],[.5,"#FFD3E2"],[1,"#F4A9C4"]])}</defs>
        ${B}
        <path d="M40 68 Q14 62 12 40 Q11 24 40 18 Q69 24 68 40 Q66 62 40 68 Z" fill="url(#${t})" stroke="#D984A6" stroke-width="2.2" stroke-linejoin="round"/>
        <g stroke="#E79DBA" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8">
          <path d="M40 20 L40 66"/><path d="M40 21 L27 61"/><path d="M40 21 L53 61"/>
          <path d="M40 24 L16 50"/><path d="M40 24 L64 50"/>
        </g>
        <ellipse cx="40" cy="64" rx="7" ry="5" fill="#FFFDFB" stroke="#E7B4C8" stroke-width="1.5"/>
        ${ee(8,3.5,29,30,-40)}
      `)}case"coin":return Et(["#FFF4B8","#FFD24A","#E29A12"],"#B67A12",'<path d="M40 27 l3.4 7.2 7.9 1 -5.7 5.5 1.4 7.8 -7 -3.8 -7 3.8 1.4 -7.8 -5.7 -5.5 7.9 -1 Z" fill="#FFF9DE" stroke="#C99520" stroke-width="1.2" stroke-linejoin="round"/>');case"smallPearl":{const t=A("pearlGrad");return S(`<defs>${Be(t,[[0,"#FFFFFF"],[.55,"#FFF1F8"],[1,"#E7C9DA"]])}</defs>
        ${B}
        <circle cx="40" cy="41" r="27" fill="url(#${t})" stroke="#DBBFD0" stroke-width="2"/>
        <circle cx="40" cy="41" r="27" fill="none" stroke="#fff" stroke-width="2" opacity=".4"/>
        ${ee(10,5,29,29,-35)}
        <circle cx="53" cy="53" r="3" fill="#fff" opacity=".55"/>
      `)}case"starfish":{const t=A("starGrad");return S(`<defs>${G(t,[[0,"#FFD08A"],[.5,"#FF9F63"],[1,"#F0763E"]])}</defs>
        ${B}
        <path d="M40 12 L48 32 L70 33 L53 47 L59 68 L40 56 L21 68 L27 47 L10 33 L32 32 Z" fill="url(#${t})" stroke="#D96632" stroke-width="2.2" stroke-linejoin="round"/>
        <g fill="#FFE4C4" opacity=".85">
          <circle cx="40" cy="36" r="2.4"/><circle cx="32" cy="42" r="1.7"/><circle cx="48" cy="42" r="1.7"/>
          <circle cx="40" cy="50" r="1.9"/><circle cx="34" cy="31" r="1.5"/><circle cx="46" cy="31" r="1.5"/>
        </g>
        <path d="M40 15 L44 30" stroke="#fff" stroke-width="3" opacity=".55" stroke-linecap="round"/>
      `)}case"seaGlass":{const t=A("glassGrad");return S(`<defs>${G(t,[[0,"#DFFBF0"],[.5,"#8FDCC6"],[1,"#4FB9A0"]])}</defs>
        ${B}
        <path d="M24 30 Q20 20 34 16 Q56 12 64 26 Q68 38 56 52 Q46 62 32 58 Q22 54 24 30 Z" fill="url(#${t})" stroke="#3FA88F" stroke-width="2"/>
        <path d="M30 28 Q38 20 52 24" fill="none" stroke="#fff" stroke-width="4" opacity=".7" stroke-linecap="round"/>
        <ellipse cx="50" cy="48" rx="5" ry="3" fill="#fff" opacity=".45"/>
      `)}case"crab":{const t=A("crabGrad");return S(`<defs>${G(t,[[0,"#FF9B7A"],[.5,"#FF7350"],[1,"#E04F2E"]])}</defs>
        ${B}
        <path d="M18 52 Q8 50 9 40 Q10 34 16 36" fill="url(#${t})" stroke="#C94627" stroke-width="2.5"/>
        <path d="M62 52 Q72 50 71 40 Q70 34 64 36" fill="url(#${t})" stroke="#C94627" stroke-width="2.5"/>
        <g stroke="#C94627" stroke-width="3" stroke-linecap="round"><path d="M28 60 L23 68"/><path d="M36 62 L34 70"/><path d="M44 62 L46 70"/><path d="M52 60 L57 68"/></g>
        <ellipse cx="40" cy="46" rx="25" ry="17" fill="url(#${t})" stroke="#C94627" stroke-width="2.2"/>
        <circle cx="32" cy="30" r="6.5" fill="#fff" stroke="#C94627" stroke-width="2"/><circle cx="48" cy="30" r="6.5" fill="#fff" stroke="#C94627" stroke-width="2"/>
        <circle cx="32" cy="30" r="2.5" fill="#333"/><circle cx="48" cy="30" r="2.5" fill="#333"/>
        <path d="M34 50 Q40 55 46 50" fill="none" stroke="#A83A1E" stroke-width="2.2" stroke-linecap="round"/>
        ${ee(6,3,30,40,-30)}
      `)}case"turtle":{const t=A("turtleGrad");return S(`<defs>${Be(t,[[0,"#A7E483"],[.6,"#6CC44E"],[1,"#3D8E2B"]])}</defs>
        ${B}
        <ellipse cx="16" cy="54" rx="8" ry="5" fill="#9AD97C" stroke="#4E9E3A" stroke-width="2"/>
        <ellipse cx="64" cy="54" rx="8" ry="5" fill="#9AD97C" stroke="#4E9E3A" stroke-width="2"/>
        <circle cx="40" cy="21" r="10" fill="#B4EC96" stroke="#4E9E3A" stroke-width="2.5"/>
        <circle cx="36" cy="20" r="2.2" fill="#333"/><circle cx="44" cy="20" r="2.2" fill="#333"/>
        <path d="M36 25 Q40 28 44 25" fill="none" stroke="#2F7A22" stroke-width="1.6"/>
        <ellipse cx="40" cy="48" rx="26" ry="21" fill="url(#${t})" stroke="#397F2A" stroke-width="2.5"/>
        <path d="M40 28 L40 68 M18 44 L62 44 M24 34 L56 62 M56 34 L24 62" stroke="#397F2A" stroke-width="2.2" opacity=".55"/>
        ${ee(8,4,28,38,-35)}
      `)}case"silverCoin":return Et(["#FFFFFF","#DCE6EE","#9FB2C2"],"#7C91A2",`<path d="M40 27 Q49 34 49 40 Q49 50 40 54 Q31 50 31 40 Q31 34 40 27 Z" fill="#F4F9FC" stroke="#9FB2C2" stroke-width="1.4"/>
         <path d="M40 31 L40 50" stroke="#C4D2DE" stroke-width="1.4"/>`);case"colorfulPearl":{const t=A("colorPearlGrad");return S(`<defs>${Be(t,[[0,"#FFFFFF"],[.45,"#FFE3F3"],[.75,"#D9C6F5"],[1,"#A8D8EE"]])}</defs>
        ${B}
        <circle cx="40" cy="41" r="27" fill="url(#${t})" stroke="#C6B6DE" stroke-width="2"/>
        <path d="M20 46 Q40 60 60 44" fill="none" stroke="#FFB6D9" stroke-width="4" opacity=".6" stroke-linecap="round"/>
        <path d="M22 38 Q40 26 58 38" fill="none" stroke="#A9DDF0" stroke-width="4" opacity=".6" stroke-linecap="round"/>
        ${ee(10,5,29,29,-35)}
      `)}case"pirateCoin":return Et(["#F7DB96","#CE9C3E","#8A5A16"],"#5E3F12",`<circle cx="40" cy="36" r="11" fill="#FBEBC4" opacity=".95"/>
         <circle cx="36" cy="35" r="2.6" fill="#3A2A12"/><circle cx="44" cy="35" r="2.6" fill="#3A2A12"/>
         <path d="M37 41 L40 44 L43 41" fill="none" stroke="#3A2A12" stroke-width="1.8"/>
         <path d="M29 50 L51 42 M29 42 L51 50" stroke="#FBEBC4" stroke-width="3.2" stroke-linecap="round"/>`);case"dolphin":{const t=A("dolphinGrad");return S(`<defs>${G(t,[[0,"#BCEBFF"],[.5,"#6FC8EF"],[1,"#3692C6"]])}</defs>
        ${B}
        <path d="M16 44 Q22 24 44 24 Q60 24 66 38 L74 30 L71 44 L74 56 Q62 60 50 54 Q28 60 16 44 Z" fill="url(#${t})" stroke="#2F80AC" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M46 25 L52 13 L57 27 Z" fill="#5CB6E2" stroke="#2F80AC" stroke-width="1.6"/>
        <path d="M18 42 L8 38 L14 50 Z" fill="#5CB6E2" stroke="#2F80AC" stroke-width="1.6"/>
        <circle cx="60" cy="34" r="2.6" fill="#233"/>
        <path d="M62 42 Q67 45 71 40" fill="none" stroke="#2F80AC" stroke-width="2" stroke-linecap="round"/>
        <path d="M27 34 Q38 27 49 30" fill="none" stroke="#fff" stroke-width="2.6" opacity=".55" stroke-linecap="round"/>
      `)}case"jellyfish":{const t=A("jellyGrad");return S(`<defs>${G(t,[[0,"#F4CCFF"],[.5,"#DA95EC"],[1,"#A75FC8"]])}</defs>
        ${B}
        <path d="M15 46 A25 23 0 0 1 65 46 Z" fill="url(#${t})" stroke="#9A55BD" stroke-width="2.4"/>
        <ellipse cx="29" cy="35" rx="7" ry="4" fill="#fff" opacity=".85"/>
        <circle cx="33" cy="42" r="2.3" fill="#333"/><circle cx="47" cy="42" r="2.3" fill="#333"/>
        <path d="M36 48 Q40 51 44 48" fill="none" stroke="#8C48B0" stroke-width="2"/>
        <g stroke="#C97BE8" stroke-width="3" fill="none" stroke-linecap="round">
          <path d="M23 48 Q19 60 23 68"/><path d="M34 50 Q31 62 36 68"/><path d="M46 50 Q49 62 44 68"/><path d="M57 48 Q61 60 57 68"/>
        </g>
      `)}case"magicPearl":{const t=A("magicPearlGrad");return S(`<defs>${Be(t,[[0,"#FFFFFF"],[.45,"#E8CEFF"],[1,"#9A6FD4"]])}</defs>
        ${B}
        <g stroke="#EBCBFF" stroke-width="2" opacity=".85" stroke-linecap="round">
          <path d="M40 6 L40 14"/><path d="M40 66 L40 74"/><path d="M6 40 L14 40"/><path d="M66 40 L74 40"/>
          <path d="M16 16 L22 22"/><path d="M58 58 L64 64"/><path d="M64 16 L58 22"/><path d="M22 58 L16 64"/>
        </g>
        <circle cx="40" cy="40" r="23" fill="url(#${t})" stroke="#A97FD8" stroke-width="2"/>
        <path d="M40 28 l2.6 7 7 2.6 -7 2.6 -2.6 7 -2.6 -7 -7 -2.6 7 -2.6 Z" fill="#fff" opacity=".9"/>
        ${ee(7,3.5,30,30,-35)}
      `)}case"compass":{const t=A("compassGrad");return S(`<defs>${G(t,[[0,"#FFE9A0"],[.5,"#E9BF5A"],[1,"#A87820"]])}</defs>
        ${B}
        <circle cx="40" cy="40" r="29" fill="url(#${t})" stroke="#8A5E18" stroke-width="2.5"/>
        <circle cx="40" cy="40" r="23" fill="#FFF8E6" stroke="#B98A34" stroke-width="2"/>
        <g stroke="#A97820" stroke-width="1.4"><path d="M40 19 L40 25"/><path d="M40 55 L40 61"/><path d="M19 40 L25 40"/><path d="M55 40 L61 40"/></g>
        <path d="M40 22 L47 40 L40 58 L33 40 Z" fill="#E0453A"/>
        <path d="M40 22 L33 40 L40 40 Z" fill="#7B9EC4"/>
        <circle cx="40" cy="40" r="4" fill="#FFF3C4" stroke="#A97820" stroke-width="1.5"/>
        ${ee(6,3,28,28,-35)}
      `)}case"oldKey":return ci([[0,"#F6D98A"],[.5,"#C99A3F"],[1,"#8A611F"]],"#6E4C18",'<circle cx="26" cy="28" r="2" fill="#fff" opacity=".55"/>');case"rainbowGem":return li([[0,"#FF9EC4"],[.4,"#FFD98A"],[.7,"#9FE7C0"],[1,"#8FC9FF"]],"#8E77B0",'<path d="M26 34 L40 18 L54 34 Z" fill="#fff" opacity=".28"/>');case"oceanBadge":{const t=A("badgeGrad");return S(`<defs>${G(t,[[0,"#FFE9A0"],[.5,"#E0B34E"],[1,"#A2761D"]])}</defs>
        ${B}
        <path d="M40 10 Q60 16 64 22 L64 46 Q64 62 40 72 Q16 62 16 46 L16 22 Q20 16 40 10 Z" fill="url(#${t})" stroke="#8A5E18" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M40 18 Q54 22 57 26 L57 45 Q57 56 40 64 Q23 56 23 45 L23 26 Q26 22 40 18 Z" fill="#57B7E4" stroke="#FFF3C4" stroke-width="1.5"/>
        <path d="M26 42 q7 -5 14 0 t14 0 M26 50 q7 -5 14 0 t14 0" fill="none" stroke="#fff" stroke-width="2.6" opacity=".9" stroke-linecap="round"/>
        ${ee(6,3,30,26,-35)}
      `)}case"octopus":{const t=A("octoGrad");return S(`<defs>${Be(t,[[0,"#F1B4E2"],[.6,"#D67CC0"],[1,"#A64C94"]])}</defs>
        ${B}
        <g stroke="#B85CA6" stroke-width="5" fill="none" stroke-linecap="round">
          <path d="M24 54 Q18 66 22 72"/><path d="M34 58 Q31 70 34 74"/><path d="M46 58 Q49 70 46 74"/><path d="M56 54 Q62 66 58 72"/>
        </g>
        <ellipse cx="40" cy="40" rx="25" ry="23" fill="url(#${t})" stroke="#B85CA6" stroke-width="2.4"/>
        <circle cx="31" cy="38" r="4.2" fill="#fff"/><circle cx="49" cy="38" r="4.2" fill="#fff"/>
        <circle cx="31" cy="38" r="2.4" fill="#333"/><circle cx="49" cy="38" r="2.4" fill="#333"/>
        <path d="M35 48 Q40 53 45 48" fill="none" stroke="#983E80" stroke-width="2.4" stroke-linecap="round"/>
        ${ee(7,3.5,29,28,-35)}
      `)}case"seahorse":{const t=A("seaHorseGrad");return S(`<defs>${G(t,[[0,"#FFE08A"],[.5,"#F2B344"],[1,"#C98A1E"]])}</defs>
        ${B}
        <path d="M46 14 Q58 18 58 30 Q58 40 48 44 Q34 50 34 62 Q34 70 44 70 Q50 70 52 64" fill="none" stroke="url(#${t})" stroke-width="12" stroke-linecap="round"/>
        <path d="M46 14 L38 8 M46 14 L50 6" fill="none" stroke="#F2B344" stroke-width="5" stroke-linecap="round"/>
        <circle cx="53" cy="23" r="2.4" fill="#333"/>
        <path d="M59 31 Q65 33 67 29" fill="none" stroke="#C98A1E" stroke-width="3" stroke-linecap="round"/>
        <circle cx="33" cy="26" r="2" fill="#fff" opacity=".6"/>
      `)}case"mysteriousKey":return ci([[0,"#E6F8FF"],[.5,"#84CDEB"],[1,"#3E76A8"]],"#2F5F92",'<path d="M27 21 l3 4 4 2 -4 2 -3 4 -3 -4 -4 -2 4 -2 Z" fill="#E4F7FF" opacity=".95"/>');case"legendaryGem":return li([[0,"#FFE9A8"],[.45,"#C479E4"],[1,"#5B2A8C"]],"#C79A3A",`<path d="M32 34 L40 20 L48 34 Z" fill="#fff" opacity=".3"/>
         <g stroke="#FFD97A" stroke-width="1.8" opacity=".8" stroke-linecap="round"><path d="M40 6 L40 12"/><path d="M12 20 L17 24"/><path d="M68 20 L63 24"/></g>`);case"goldenCrown":{const t=A("crownGrad");return S(`<defs>${G(t,[[0,"#FFF3B0"],[.45,"#FFD24A"],[1,"#C88908"]])}</defs>
        ${B}
        <path d="M12 56 L16 22 L30 38 L40 16 L50 38 L64 22 L68 56 Z" fill="url(#${t})" stroke="#A86A08" stroke-width="2.5" stroke-linejoin="round"/>
        <rect x="12" y="54" width="56" height="11" rx="4" fill="url(#${t})" stroke="#A86A08" stroke-width="2.5"/>
        <circle cx="16" cy="20" r="3.4" fill="#FFF0A0"/><circle cx="40" cy="14" r="3.8" fill="#FFF0A0"/><circle cx="64" cy="20" r="3.4" fill="#FFF0A0"/>
        <circle cx="40" cy="44" r="6" fill="#E8456B" stroke="#FFF3C4" stroke-width="2"/>
        <circle cx="25" cy="47" r="4" fill="#54B8E8" stroke="#FFF3C4" stroke-width="1.5"/>
        <circle cx="55" cy="47" r="4" fill="#54B8E8" stroke="#FFF3C4" stroke-width="1.5"/>
        <path d="M16 30 L16 52" stroke="#fff" stroke-width="2.4" opacity=".5" stroke-linecap="round"/>
      `)}case"pirateKingTreasure":{const t=A("chestGrad");return S(`<defs>${G(t,[[0,"#C5884C"],[.5,"#9A6234"],[1,"#6E401C"]])}</defs>
        ${B}
        <path d="M12 42 Q40 26 68 42 L68 48 L12 48 Z" fill="url(#${t})" stroke="#4E2C0E" stroke-width="2.2"/>
        <path d="M14 48 L66 48 L62 68 L18 68 Z" fill="url(#${t})" stroke="#4E2C0E" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M20 48 L20 66 M60 48 L60 66 M14 55 L66 55" stroke="#4E2C0E" stroke-width="2" opacity=".7"/>
        <rect x="34" y="50" width="12" height="14" rx="2" fill="#E8B93C" stroke="#8A5A16" stroke-width="1.5"/>
        <circle cx="40" cy="57" r="2.6" fill="#6E401C"/>
        <g fill="#FFD45C" stroke="#C98A1E" stroke-width="1"><circle cx="30" cy="36" r="5"/><circle cx="40" cy="32" r="6"/><circle cx="51" cy="36" r="5"/></g>
        <path d="M26 22 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 Z" fill="#FFF3B0"/>
      `)}case"whale":{const t=A("whaleGrad");return S(`<defs>${G(t,[[0,"#B7DEF8"],[.5,"#7FB5E4"],[1,"#3E7EAE"]])}</defs>
        ${B}
        <path d="M14 46 Q18 26 40 26 Q58 26 64 38 L74 30 L71 44 L74 56 Q62 62 50 55 Q28 62 14 46 Z" fill="url(#${t})" stroke="#2E6FA3" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M46 26 Q44 16 48 12 Q50 20 56 22" fill="none" stroke="#BFE6FF" stroke-width="3" stroke-linecap="round"/>
        <path d="M50 45 Q56 49 62 43" fill="none" stroke="#BFE6FF" stroke-width="3" opacity=".8" stroke-linecap="round"/>
        <circle cx="59" cy="38" r="2.6" fill="#233"/>
        <circle cx="66" cy="49" r="3" fill="#FFB3C6" opacity=".7"/>
        <path d="M24 36 Q34 30 44 33" fill="none" stroke="#fff" stroke-width="2.6" opacity=".45" stroke-linecap="round"/>
      `)}default:return Ji("coin")}}const L={next:()=>Math.random()};function h(e,t,i){return i<t?t:t+Math.floor(e.next()*(i-t+1))}function T(e,t){return t[h(e,0,t.length-1)]}function ze(e,t){const i=t.slice();for(let r=i.length-1;r>0;r-=1){const s=h(e,0,r);[i[r],i[s]]=[i[s],i[r]]}return i}const be=100,di=["hat","clothes","pants","skirt","shoes"],Dr=["bowtie","glasses","backpack","crown","necklace","hairpin","handbag","braid"],Qr=[{id:"hat",name:"帽子"},{id:"clothes",name:"上衣"},{id:"pants",name:"裤子"},{id:"skirt",name:"裙子"},{id:"shoes",name:"鞋子"},{id:"bowtie",name:"领结"},{id:"glasses",name:"眼镜"},{id:"backpack",name:"书包"},{id:"crown",name:"王冠"},{id:"necklace",name:"长项链"},{id:"hairpin",name:"发卡"},{id:"handbag",name:"手提包"},{id:"braid",name:"长辫"}],Ee=[{name:"蜜桃粉",main:"#FF8FA3",dark:"#C4647B",light:"#FFD1DC"},{name:"晴空蓝",main:"#63B8F0",dark:"#3B7FAB",light:"#C4E8FF"},{name:"阳光金",main:"#FFD166",dark:"#C99A22",light:"#FFEBAE"},{name:"葡萄紫",main:"#B388FF",dark:"#7B54B8",light:"#DFC9FF"},{name:"薄荷绿",main:"#6FD08C",dark:"#3F9B5C",light:"#C4F0D0"},{name:"珊瑚橙",main:"#FF9F6B",dark:"#C96A3B",light:"#FFD9C0"},{name:"樱花粉",main:"#FFA8C5",dark:"#C4648A",light:"#FFD8E6"},{name:"湖水青",main:"#5AC8C8",dark:"#338C8C",light:"#BCECEC"},{name:"柠檬黄",main:"#F4E04D",dark:"#B8A321",light:"#FFF3A6"},{name:"天空蓝",main:"#8EC5FF",dark:"#5A8FC7",light:"#D6EBFF"}];function at(e){return Qr.find(t=>t.id===e)?.name??"饰品"}function U(e){return Ee.find(t=>t.name===e)??Ee[0]}function et(e){return!Number.isFinite(e)||e<=0?0:Math.floor(e/be)}function _t(e){if(!Number.isFinite(e)||e<=0)return be;const t=e%be;return t===0?be:be-t}function le(e,t){return et(e)}function Ge(e,t){const i=t.next(),r=Number.isFinite(i)?Math.min(Math.max(i,0),.999999):0;return Math.floor(r*e)}function Rr(e=L){const t=[...di],i=[...di,...Dr];t.push(i[Ge(i.length,e)]);const r=new Set,s=t.map(o=>{let n=Ee[Ge(Ee.length,e)];for(let a=0;a<20&&r.has(n.name);a+=1)n=Ee[Ge(Ee.length,e)];return r.add(n.name),{slot:o,colorName:n.name,label:`${n.name}${at(o)}`}});for(let o=s.length-1;o>0;o-=1){const n=Ge(o+1,e);[s[o],s[n]]=[s[n],s[o]]}return s}function $e(e){return`${e.slot}:${e.colorName}`}function Ir(e){return e==="pants"||e==="skirt"?e:null}function ui(e,t){const i={...e},r=Ir(t.slot);if(r){const s=r==="pants"?"skirt":"pants";delete i[s]}return i[t.slot]={slot:t.slot,colorName:t.colorName,label:t.label},i}function Nr(e,t){const i={...e};return delete i[t],i}function Ue(e,t,i){switch(t){case"+":return e+i;case"-":return e-i;case"×":return e*i;case"÷":return e/i}}function de(e){return e==="×"||e==="÷"}function Me(e,t,i,r,s){if(!de(t)&&de(r)){const a=Ue(i,r,s),l=Ue(e,t,a);return{firstExpression:`${i} ${r} ${s}`,firstResult:a,secondExpression:`${e} ${t} ${a}`,answer:l}}const o=Ue(e,t,i),n=Ue(o,r,s);return{firstExpression:`${e} ${t} ${i}`,firstResult:o,secondExpression:`${o} ${r} ${s}`,answer:n}}const Vi=[{level:1,name:"5以内加减法",shortName:"5以内",description:"从最小的数字开始，认识加减法",example:"2 + 3 或 5 - 2"},{level:2,name:"10以内加减法",shortName:"10以内",description:"熟练十以内的计算",example:"4 + 5 或 9 - 6"},{level:3,name:"20以内不进位加法和不退位减法",shortName:"不进位不退位",description:"认识十几，计算不跨十",example:"12 + 5 或 18 - 4"},{level:4,name:"20以内进位加法",shortName:"进位加法",description:"练习凑十法，跨过十这个关口",example:"8 + 7 或 9 + 6"},{level:5,name:"20以内退位减法",shortName:"退位减法",description:"从十位借一，再减个位",example:"13 - 8 或 16 - 9"},{level:6,name:"20以内混合加减法",shortName:"混合练习",description:"加减法混合，综合练一练",example:"7 + 8 或 15 - 7"},{level:7,name:"10以内三数连加减",shortName:"三数10以内",description:"三个数连着算，一步一步来",example:"2 + 3 + 4 或 9 - 2 - 3"},{level:8,name:"20以内三数连加减",shortName:"三数20以内",description:"二十以内三个数连加减",example:"5 + 6 + 7 或 15 - 7 + 9"},{level:9,name:"30以内加减法",shortName:"30以内",description:"数字变大啦，三十以内加减法",example:"23 + 6 或 28 - 9"},{level:10,name:"50以内加减法",shortName:"50以内",description:"五十以内加减法，试试两位数",example:"36 + 12 或 47 - 18"},{level:11,name:"100以内加减法",shortName:"100以内",description:"两位数加减，跨过新的关口",example:"58 + 27 或 82 - 35"},{level:12,name:"40以内三数连加减",shortName:"三数40以内",description:"四十以内三个数连加减",example:"12 + 8 + 15 或 30 - 11 + 9"},{level:13,name:"100以内三数连加减",shortName:"三数100以内",description:"一百以内三个数连加减",example:"25 + 30 + 18 或 90 - 25 - 30"},{level:14,name:"6以内乘法",shortName:"乘法6以内",description:"认识乘法，从 6 以内开始",example:"3 × 4 或 5 × 2"},{level:15,name:"10以内乘法",shortName:"乘法10以内",description:"背乘法口诀，十以内乘法",example:"6 × 7 或 8 × 9"},{level:16,name:"乘法加减混合",shortName:"乘加乘减",description:"先算乘法，再加减一个数",example:"6 × 7 + 8 或 9 × 5 - 12"},{level:17,name:"100以内除法",shortName:"除法100以内",description:"学除法，正好分完没有余数",example:"24 ÷ 6 或 72 ÷ 8"},{level:18,name:"乘除混合",shortName:"乘除混合",description:"先乘起来，再平均分",example:"3 × 8 ÷ 4 或 6 × 6 ÷ 9"},{level:19,name:"简单三数四则",shortName:"简单四则",description:"三个数加减乘除混合，乘数除数都不超过 10",example:"3 + 4 × 5 或 24 ÷ 6 + 8"},{level:20,name:"四则混合挑战",shortName:"四则混合",description:"加减乘除混合，数字更大，先算乘除",example:"8 × 6 - 12 或 7 + 9 × 4"}],Pr={1:1,2:2,3:3,4:4,5:5,6:6,7:3,8:6,9:4,10:5,11:6,12:6,13:7,14:2,15:3,16:6,17:7,18:7,19:7,20:8};function lt(e){return Pr[e]??1}const Ki=10;function Yi(e){return Vi[e-1]}function Xi(e){return{add10:"10以内加法",sub10:"10以内减法",add20NoCarry:"20以内不进位加法",sub20NoBorrow:"20以内不退位减法",add20Carry:"20以内进位加法",sub20Borrow:"20以内退位减法",chain10:"10以内三数连加减",chain20:"20以内三数连加减",add30:"30以内加法",sub30:"30以内减法",add50:"50以内加法",sub50:"50以内减法",add100:"100以内加法",sub100:"100以内减法",chain40:"40以内三数连加减",chain100:"100以内三数连加减",mul6:"6以内乘法",mul10:"10以内乘法",mulAddSub100:"乘法加减混合",div100:"100以内除法",mulDiv:"乘除混合",mixSimple:"简单三数四则",mix200:"四则混合运算",beachCompare:"数字比大小",beachSequence:"数字规律",beachWord:"情境应用题",beachFill:"算式填空",beachMulConcept:"乘法概念",beachAverage:"平均分",beachDivision:"除法入门",beachLogic:"逻辑推理",beachMultiStep:"多步综合",beachChainMix:"三数加减混合",jungleCompare:"丛林数字比大小",jungleSequence:"丛林数字规律",jungleWord:"丛林情境应用题",jungleFill:"丛林算式填空",jungleLogic:"丛林逻辑推理",jungleMultiStep:"丛林多步综合",jungleChainMix:"丛林三数加减混合",jungleMulConcept:"丛林乘法概念",jungleAverage:"丛林平均分",jungleDivision:"丛林除法入门"}[e]}function Te(e,t,i){const r=i??T(t,["+","-"]);if(r==="+"){const n=h(t,1,e-1),a=h(t,1,e-n);return{a:n,b:a,operator:r,knowledgePoint:"add10"}}const s=h(t,2,e),o=h(t,1,s-1);return{a:s,b:o,operator:r,knowledgePoint:"sub10"}}function Or(e,t){const i=t??T(e,["+","-"]);if(i==="+"){const o=h(e,10,18),n=Math.min(20-o,9-o%10),a=h(e,1,n);return{a:o,b:a,operator:i,knowledgePoint:"add20NoCarry"}}const r=h(e,11,19),s=h(e,1,r%10);return{a:r,b:s,operator:i,knowledgePoint:"sub20NoBorrow"}}function qr(e){for(let t=0;t<400;t+=1){const i=h(e,1,19),r=h(e,1,20-i);if(i%10+r%10>=10)return{a:i,b:r,operator:"+",knowledgePoint:"add20Carry"}}return{a:8,b:7,operator:"+",knowledgePoint:"add20Carry"}}function _r(e){for(let t=0;t<400;t+=1){const i=h(e,11,20),r=h(e,1,9);if(i%10<r)return{a:i,b:r,operator:"-",knowledgePoint:"sub20Borrow"}}return{a:13,b:8,operator:"-",knowledgePoint:"sub20Borrow"}}function Ze(e,t,i,r){for(let o=0;o<600;o+=1){const n=r??T(i,["+","-"]),a=T(i,["+","-"]),l=h(i,1,e),c=h(i,1,e),d=h(i,1,e),u=n==="+"?l+c:l-c,f=a==="+"?u+d:u-d;if(u>=1&&u<=e&&f>=1&&f<=e)return{a:l,b:c,operandC:d,operator:n,operator2:a,knowledgePoint:t}}return{...e===10?{a:2,b:3,operandC:4}:{a:5,b:6,operandC:7},operator:"+",operator2:"+",knowledgePoint:t}}function Ft(e,t,i,r,s){const o=s??T(r,["+","-"]);if(o==="+"){const l=h(r,1,e-1),c=h(r,1,e-l);return{a:l,b:c,operator:o,knowledgePoint:t,answer:l+c}}const n=h(r,2,e),a=h(r,1,n-1);return{a:n,b:a,operator:o,knowledgePoint:i,answer:n-a}}function hi(e,t,i){const r=h(i,2,e),s=h(i,2,e);return{a:r,b:s,operator:"×",knowledgePoint:t,answer:r*s}}function Gr(e){for(let t=0;t<400;t+=1){const i=h(e,2,12),r=h(e,2,Math.floor(100/i)),s=i*r;if(s>=2&&s<=100&&r>=2)return{a:s,b:i,operator:"÷",knowledgePoint:"div100",answer:r}}return{a:24,b:6,operator:"÷",knowledgePoint:"div100",answer:4}}function Ur(e){for(let t=0;t<600;t+=1){const i=h(e,2,9),r=h(e,2,9),s=i*r,o=T(e,["+","-"]);if(o==="+"){const n=h(e,2,99);return{a:i,b:r,operator:"×",operandC:n,operator2:o,knowledgePoint:"mulAddSub100",answer:s+n,intermediate:s,firstStepExpression:`${i} × ${r}`,secondStepExpression:`${s} + ${n}`}}if(s>=3){const n=h(e,1,s-1);return{a:i,b:r,operator:"×",operandC:n,operator2:o,knowledgePoint:"mulAddSub100",answer:s-n,intermediate:s,firstStepExpression:`${i} × ${r}`,secondStepExpression:`${s} - ${n}`}}}return{a:6,b:7,operator:"×",operandC:8,operator2:"+",knowledgePoint:"mulAddSub100",answer:50,intermediate:42,firstStepExpression:"6 × 7",secondStepExpression:"42 + 8"}}function Zr(e){for(let t=0;t<600;t+=1){const i=h(e,2,9),r=h(e,2,9),s=i*r,o=[];for(let a=2;a<=s;a+=1)s%a===0&&s/a>=1&&o.push(a);if(o.length===0)continue;const n=T(e,o);return{a:i,b:r,operator:"×",operandC:n,operator2:"÷",knowledgePoint:"mulDiv",answer:s/n,intermediate:s,firstStepExpression:`${i} × ${r}`,secondStepExpression:`${s} ÷ ${n}`}}return{a:3,b:8,operator:"×",operandC:4,operator2:"÷",knowledgePoint:"mulDiv",answer:6,intermediate:24,firstStepExpression:"3 × 8",secondStepExpression:"24 ÷ 4"}}function fi(e,t,i){if(e==="+"){const o=h(t,1,i-1),n=h(t,1,i-o);return{x:o,y:n,result:o+n}}if(e==="-"){const o=h(t,2,i),n=h(t,1,o-1);return{x:o,y:n,result:o-n}}if(e==="×"){const o=h(t,2,12),n=h(t,2,12);return{x:o,y:n,result:o*n}}const r=h(t,2,12),s=h(t,1,Math.max(1,Math.floor(i/r)));return{x:r*s,y:r,result:s}}function Hr(e){const t=["+","-","×","÷"];for(let i=0;i<2e3;i+=1){const r=T(e,t),s=T(e,t);if(!de(r)&&de(s)){const f=fi(s,e,60);if(!f||f.result<1||f.result>200)continue;const m=f.result,v=f.x,b=f.y;if(r==="+"){const j=h(e,1,200-m);if(j<1)continue;const g=Me(j,r,v,s,b);return{a:j,b:v,operandC:b,operator:r,operator2:s,knowledgePoint:"mix200",...De(g)}}if(m>=200)continue;const E=h(e,m+1,200),x=Me(E,r,v,s,b);return{a:E,b:v,operandC:b,operator:r,operator2:s,knowledgePoint:"mix200",...De(x)}}const n=fi(r,e,60);if(!n)continue;const a=n.x,l=n.y,c=n.result;let d;if(s==="+"){if(c>=200)continue;d=h(e,1,200-c)}else if(s==="-"){if(c<2)continue;d=h(e,1,c-1)}else if(s==="×"){if(c>200)continue;d=h(e,1,Math.max(1,Math.floor(200/c)))}else{const f=[];for(let m=2;m<=c;m+=1)c%m===0&&f.push(m);if(f.length===0)continue;d=T(e,f)}const u=Me(a,r,l,s,d);if(!(!Number.isInteger(u.answer)||u.answer<1||u.answer>200||u.firstResult<1))return{a,b:l,operandC:d,operator:r,operator2:s,knowledgePoint:"mix200",...De(u)}}return{a:3,b:4,operator:"+",operandC:5,operator2:"×",knowledgePoint:"mix200",answer:23,intermediate:20,firstStepExpression:"4 × 5",secondStepExpression:"3 + 20"}}function pi(e,t){if(e==="+"){const o=h(t,1,90),n=h(t,1,100-o);return{x:o,y:n,result:o+n}}if(e==="-"){const o=h(t,2,100),n=h(t,1,o-1);return{x:o,y:n,result:o-n}}if(e==="×"){const o=h(t,2,10),n=h(t,2,10);return{x:o,y:n,result:o*n}}const i=h(t,2,10),r=h(t,2,10),s=i*r;return s>100?null:{x:s,y:i,result:r}}function Wr(e){const t=["+","-","×","÷"];for(let i=0;i<2e3;i+=1){const r=T(e,t),s=T(e,t);if(!de(r)&&!de(s))continue;if(!de(r)&&de(s)){const f=pi(s,e);if(!f)continue;const m=f.result,v=f.x,b=f.y;if(m>=100||r==="-"&&m>=100)continue;const E=r==="+"?h(e,1,100-m):h(e,m+1,100),x=Me(E,r,v,s,b);if(!Number.isInteger(x.answer)||x.answer<1||x.answer>100||x.firstResult<1)continue;return{a:E,b:v,operandC:b,operator:r,operator2:s,knowledgePoint:"mixSimple",...De(x)}}const n=pi(r,e);if(!n)continue;const a=n.x,l=n.y,c=n.result;let d;if(s==="+"){if(c>=100)continue;d=h(e,1,100-c)}else if(s==="-"){if(c<2)continue;d=h(e,1,c-1)}else if(s==="×"){if(c>10)continue;d=h(e,2,10)}else{const f=[];for(let m=2;m<=10;m+=1)c%m===0&&f.push(m);if(f.length===0)continue;d=T(e,f)}const u=Me(a,r,l,s,d);if(!(!Number.isInteger(u.answer)||u.answer<1||u.answer>100||u.firstResult<1))return{a,b:l,operandC:d,operator:r,operator2:s,knowledgePoint:"mixSimple",...De(u)}}return{a:3,b:4,operator:"+",operandC:5,operator2:"×",knowledgePoint:"mixSimple",answer:23,intermediate:20,firstStepExpression:"4 × 5",secondStepExpression:"3 + 20"}}function De(e){return{answer:e.answer,intermediate:e.firstResult,firstStepExpression:e.firstExpression,secondStepExpression:e.secondExpression}}function zi(e,t,i){switch(e){case 1:return Te(5,t,i);case 2:return Te(10,t,i);case 3:return Or(t,i);case 4:return i?Te(20,t,i):qr(t);case 5:return i?Te(20,t,i):_r(t);case 6:{if(i)return Te(20,t,i);const r=T(t,[2,3,4,5]);return zi(r,t)}case 7:return Ze(10,"chain10",t,i);case 8:return Ze(20,"chain20",t,i);case 9:return Ft(30,"add30","sub30",t,i);case 10:return Ft(50,"add50","sub50",t,i);case 11:return Ft(100,"add100","sub100",t,i);case 12:return Ze(40,"chain40",t,i);case 13:return Ze(100,"chain100",t,i);case 14:return hi(6,"mul6",t);case 15:return hi(9,"mul10",t);case 16:return Ur(t);case 17:return Gr(t);case 18:return Zr(t);case 19:return Wr(t);case 20:return Hr(t)}}const ct=[{id:"snow",name:"白雪垂耳",description:"雪白蓬松，耳朵软软垂下来",fur:"#FFFFFF",furShade:"#F1E9DE",earInner:"#FFAEC2",earType:"flop",spots:!1,kind:"rabbit",basic:!0,priceCoins:0,priceCarrots:0},{id:"cream",name:"奶油圆耳",description:"奶油色短毛，圆圆耳朵真可爱",fur:"#FFF3D9",furShade:"#F2DFB8",earInner:"#FFC1C9",earType:"round",spots:!1,kind:"rabbit",basic:!0,priceCoins:0,priceCarrots:0},{id:"tea",name:"茶色长耳",description:"茶色长耳，站得高高真精神",fur:"#D8B894",furShade:"#C09C76",earInner:"#F0B4A8",earType:"long",spots:!1,kind:"rabbit",basic:!0,priceCoins:0,priceCarrots:0},{id:"gray",name:"灰色小绒",description:"灰灰绒毛，摸上去软乎乎",fur:"#D8DDE2",furShade:"#B9C1C9",earInner:"#EFB6C0",earType:"round",spots:!1,kind:"rabbit",basic:!0,priceCoins:0,priceCarrots:0},{id:"milk",name:"奶茶斑点",description:"奶茶色身上有可爱小斑点",fur:"#EBD6BA",furShade:"#D3B692",earInner:"#F3BDB4",earType:"flop",spots:!0,kind:"rabbit",basic:!0,priceCoins:0,priceCarrots:0},{id:"bear",name:"棕棕小熊",description:"毛茸茸的棕熊，抱抱真暖和",fur:"#C08A5A",furShade:"#9A6738",earInner:"#EBC6A0",earType:"round",spots:!1,kind:"bear",basic:!1,priceCoins:400,priceCarrots:80},{id:"fox",name:"火红小狐狸",description:"尖尖耳朵，尾巴蓬松又机灵",fur:"#F08A4B",furShade:"#C9632A",earInner:"#FFE0CE",earType:"pointy",spots:!1,kind:"fox",basic:!1,priceCoins:750,priceCarrots:130},{id:"panda",name:"黑白小熊猫",description:"黑眼圈一转，憨态可掬",fur:"#FFFFFF",furShade:"#E4E4E4",earInner:"#3D3230",earType:"round",spots:!1,kind:"panda",basic:!1,priceCoins:1250,priceCarrots:220},{id:"tiger",name:"威风小老虎",description:"身上带条纹，额头有个王字",fur:"#F5A623",furShade:"#D48806",earInner:"#FFE0B2",earType:"round",spots:!1,kind:"tiger",basic:!1,priceCoins:1750,priceCarrots:300},{id:"penguin",name:"呆萌小企鹅",description:"黑白小燕尾，走起路来摇摇摆",fur:"#4A5560",furShade:"#2D3742",earInner:"#FFFFFF",earType:"none",spots:!1,kind:"penguin",basic:!1,priceCoins:2500,priceCarrots:440},{id:"unicorn",name:"梦幻独角兽",description:"额头一只角，身上闪闪发光",fur:"#FDE6F5",furShade:"#EFC4E2",earInner:"#FFB6D9",earType:"long",spots:!1,kind:"unicorn",basic:!1,priceCoins:4e3,priceCarrots:750},{id:"labubu",name:"尖牙拉布布",description:"毛茸茸的小怪兽，露出尖尖小牙",fur:"#B9C9A6",furShade:"#93A67C",earInner:"#E6B39C",earType:"pointy",spots:!1,kind:"labubu",basic:!1,priceCoins:4e3,priceCarrots:750},{id:"mengke",name:"爱心萌可",description:"粉嘟嘟的小精灵，长发飘飘额头闪着爱心",fur:"#FFC9DD",furShade:"#F0A6C2",earInner:"#FFE3EE",earType:"none",spots:!1,kind:"mengke",basic:!1,priceCoins:4e3,priceCarrots:750}],er=[{id:"explorer",name:"传奇探险家",description:"戴探险帽、挂罗盘的金色小兔子，沙滩终极荣誉",fur:"#FFE0A3",furShade:"#E7B95F",earInner:"#FFB9C6",earType:"long",spots:!1,kind:"explorer",basic:!1,priceCoins:0,priceCarrots:0}],Qe=[...ct,...er];function Ne(e){return Qe.find(t=>t.id===e)??ct[0]}ct.filter(e=>e.basic).map(e=>e.id);function Dt(e){return Ne(e).basic}function He(e,t){return Dt(t)||e.unlockedStyles.includes(t)}function Jr(e,t,i){const r=Ne(t),s=i==="carrots"?r.priceCarrots:r.priceCoins;if(t==="explorer"||r.basic||e.unlockedStyles.includes(t)||s<=0)return{ok:!1,price:s,currency:i};const o=i==="carrots"?e.totalCarrots:e.totalCoins;return!Number.isFinite(o)||o<s?{ok:!1,price:s,currency:i}:(i==="carrots"?e.totalCarrots-=s:e.totalCoins-=s,e.unlockedStyles.push(t),{ok:!0,price:s,currency:i})}const pe=[{id:"apple",name:"红苹果",color:"#F2635F",light:"#FFB3AD",dark:"#C93E3B",price:250},{id:"banana",name:"黄香蕉",color:"#FFD447",light:"#FFF0A0",dark:"#D3A417",price:300},{id:"strawberry",name:"草莓",color:"#FF6B81",light:"#FFB3BF",dark:"#C93E55",price:350},{id:"orange",name:"甜橙",color:"#FF9F45",light:"#FFD9A0",dark:"#CE7018",price:400},{id:"grape",name:"紫葡萄",color:"#B388FF",light:"#DFC9FF",dark:"#7B54B8",price:450},{id:"watermelon",name:"西瓜",color:"#5AC86E",light:"#B6EBBF",dark:"#2F9446",price:500}];function dt(e){return pe.find(t=>t.id===e)??pe[0]}function Vr(e){return dt(e).price}const mi=Math.min(...pe.map(e=>e.price)),me=20,we=[{id:"bear",name:"小熊",emoji:"🐻",body:"#B98A5E",belly:"#E7CDA8",dark:"#8A5F36"},{id:"fox",name:"小狐狸",emoji:"🦊",body:"#F08A4B",belly:"#FFF0D9",dark:"#B85C24"},{id:"deer",name:"小鹿",emoji:"🦌",body:"#C98A56",belly:"#F5DCC0",dark:"#8A5A30"},{id:"squirrel",name:"小松鼠",emoji:"🐿️",body:"#D98C50",belly:"#F7D9B5",dark:"#9B5D2C"},{id:"rabbit",name:"小兔友",emoji:"🐰",body:"#F2E9DC",belly:"#FFFFFF",dark:"#BCAE9C"},{id:"frog",name:"小青蛙",emoji:"🐸",body:"#7CC65A",belly:"#E6F6CE",dark:"#4E9E3C"},{id:"duck",name:"小鸭子",emoji:"🦆",body:"#FFD166",belly:"#FFF0B8",dark:"#D3A417"},{id:"owl",name:"小猫头鹰",emoji:"🦉",body:"#A98467",belly:"#EAD9C6",dark:"#6F5340"}];function Gt(e){return we.find(t=>t.id===e)??we[0]}function tr(e,t){const i=t.next(),r=Number.isFinite(i)?Math.min(Math.max(i,0),.999999):0;return Math.floor(r*e)}function ir(e,t=L){const i=new Set(e),r=we.filter(s=>!i.has(s.id));return r.length===0?null:r[tr(r.length,t)].id}const Qt=[{min:0,title:"小小好奇宝"},{min:2,title:"爱思考"},{min:4,title:"小机灵"},{min:6,title:"聪明豆"},{min:9,title:"智慧星"},{min:12,title:"超级小博士"}];function tt(e){const t=Number.isFinite(e)?Math.max(0,e):0;let i=Qt[0].title;for(const r of Qt)t>=r.min&&(i=r.title);return i}function Kr(e){const t=Number.isFinite(e)?Math.max(0,e):0,i=Qt.find(r=>r.min>t);return i?i.min-t:0}function rr(e,t){return e.cheeringAnimals.push(t),e.cheeringAnimals.length>me&&(e.cheeringAnimals=e.cheeringAnimals.slice(-me)),e.unlockedAnimals.includes(t)||e.unlockedAnimals.push(t),t}function nr(e){return we[tr(we.length,e)].id}function Yr(e){return e.cheeringAnimals.slice(0,me)}const Xr={1:15,2:14,3:13,4:12,5:11,6:10,7:9,8:8},zr=Object.fromEntries([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20].map(e=>[e,Xr[lt(e)]]));function oe(e){return zr[e]??10}function en(e,t,i=L){if(e.correctStreak=Math.max(0,Math.floor(e.correctStreak))+1,e.correctStreak<oe(t))return null;e.correctStreak=0;const r=ir(e.unlockedAnimals,i)??nr(i);return rr(e,r)}function gi(e){e.correctStreak=0}function tn(e,t,i=L){const r=tt(e.eatenFruitCount),s=Vr(t);if(!Number.isFinite(e.totalCoins)||e.totalCoins<s)return{ok:!1,animalUnlocked:null,title:r,titleChanged:!1,price:s};e.totalCoins-=s,e.fruitCollection[t]=(e.fruitCollection[t]??0)+1,e.eatenFruitCount+=1,e.rabbitTint=t;let o=null;if(e.eatenFruitCount%2===0){const a=ir(e.unlockedAnimals,i)??nr(i);o=rr(e,a)}const n=tt(e.eatenFruitCount);return{ok:!0,animalUnlocked:o,title:n,titleChanged:n!==r,price:s}}function sr(e){return pe.filter(t=>(e.fruitCollection[t.id]??0)>0).length}const rn="http://www.w3.org/2000/svg";let yi=0;function fe(e){return yi+=1,`${e}${yi}`}function q(e,t,i=""){return`<svg xmlns="${rn}" viewBox="${e}" class="${i}" aria-hidden="true">${t}</svg>`}function nn(e){return`<g class="acc acc-clothes">
    <path d="M50 100 Q70 96 90 100 Q102 104 101 118 L97 139 Q70 147 43 139 L39 118 Q38 104 50 100 Z" fill="${e.main}" stroke="${e.dark}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M58 100 Q70 113 82 100" fill="none" stroke="${e.dark}" stroke-width="2"/>
    <path d="M46 108 Q40 112 42 122 M94 108 Q100 112 98 122" fill="none" stroke="${e.dark}" stroke-width="2" stroke-linecap="round"/>
    <path d="M52 128 Q70 134 88 128" fill="none" stroke="${e.light}" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
  </g>`}function sn(e){return`<g class="acc acc-pants">
    <path d="M44 126 Q70 134 96 126 L95 153 Q84 157 73 148 L70 143 L67 148 Q56 157 45 153 Z" fill="${e.main}" stroke="${e.dark}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M70 134 L70 143" fill="none" stroke="${e.dark}" stroke-width="2"/>
    <path d="M50 134 Q58 138 64 138 M76 138 Q82 138 90 134" fill="none" stroke="${e.light}" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>
  </g>`}function on(e){return`<g class="acc acc-skirt">
    <path d="M48 122 Q70 130 92 122 L107 156 Q70 164 33 156 Z" fill="${e.main}" stroke="${e.dark}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M55 128 L48 156 M70 130 L70 160 M85 128 L92 156" fill="none" stroke="${e.dark}" stroke-width="1.6" opacity="0.5"/>
    <path d="M42 150 Q70 158 98 150" fill="none" stroke="${e.light}" stroke-width="3" stroke-linecap="round" opacity="0.75"/>
  </g>`}function an(e){return`<g class="acc acc-shoes">
    <ellipse cx="49" cy="155" rx="19.5" ry="11.5" fill="${e.main}" stroke="${e.dark}" stroke-width="2"/>
    <ellipse cx="91" cy="155" rx="19.5" ry="11.5" fill="${e.main}" stroke="${e.dark}" stroke-width="2"/>
    <path d="M36 153 Q49 148 62 153 M78 153 Q91 148 104 153" fill="none" stroke="${e.light}" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
  </g>`}function ln(e){return`<g class="acc acc-hat">
    <path d="M51 57 Q49 32 70 32 Q91 32 89 57 Z" fill="${e.main}" stroke="${e.dark}" stroke-width="2" stroke-linejoin="round"/>
    <ellipse cx="70" cy="58" rx="33" ry="7.5" fill="${e.main}" stroke="${e.dark}" stroke-width="2"/>
    <circle cx="70" cy="33" r="5.5" fill="${e.light}" stroke="${e.dark}" stroke-width="1.5"/>
    <path d="M58 44 Q70 40 82 44" fill="none" stroke="${e.light}" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>
  </g>`}function cn(e){return`<g class="acc acc-bowtie">
    <path d="M70 108 L54 100 L54 116 Z" fill="${e.main}" stroke="${e.dark}" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M70 108 L86 100 L86 116 Z" fill="${e.main}" stroke="${e.dark}" stroke-width="1.8" stroke-linejoin="round"/>
    <circle cx="70" cy="108" r="5" fill="${e.light}" stroke="${e.dark}" stroke-width="1.6"/>
  </g>`}function dn(e){return`<g class="acc acc-glasses">
    <circle cx="56" cy="68" r="12" fill="#FFFFFF" fill-opacity="0.25" stroke="${e.dark}" stroke-width="2.6"/>
    <circle cx="84" cy="68" r="12" fill="#FFFFFF" fill-opacity="0.25" stroke="${e.dark}" stroke-width="2.6"/>
    <path d="M68 68 Q70 65 72 68" fill="none" stroke="${e.dark}" stroke-width="2.6"/>
    <path d="M44 66 L36 62 M96 66 L104 62" fill="none" stroke="${e.dark}" stroke-width="2.6" stroke-linecap="round"/>
  </g>`}function un(e){return`<g class="acc acc-backpack">
    <path d="M104 100 Q122 100 122 120 L122 140 Q122 148 113 148 L104 148 Z" fill="${e.main}" stroke="${e.dark}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M104 112 Q122 112 122 116" fill="none" stroke="${e.dark}" stroke-width="1.8"/>
    <rect x="107" y="124" width="11" height="12" rx="3" fill="${e.light}" stroke="${e.dark}" stroke-width="1.4"/>
    <path d="M108 100 Q108 90 116 92" fill="none" stroke="${e.dark}" stroke-width="2.4"/>
  </g>`}function hn(e){return`<g class="acc acc-crown">
    <path d="M50 42 L50 22 L58 31 L66 17 L74 31 L82 17 L90 31 L90 42 Z" fill="${e.main}" stroke="${e.dark}" stroke-width="2" stroke-linejoin="round"/>
    <rect x="49" y="40" width="42" height="9" rx="3" fill="${e.main}" stroke="${e.dark}" stroke-width="2"/>
    <circle cx="66" cy="27" r="3.4" fill="${e.light}" stroke="${e.dark}" stroke-width="1.2"/>
    <circle cx="74" cy="27" r="3.4" fill="${e.light}" stroke="${e.dark}" stroke-width="1.2"/>
    <circle cx="70" cy="36" r="3" fill="${e.light}" stroke="${e.dark}" stroke-width="1.2"/>
  </g>`}function fn(e){return`<g class="acc acc-necklace">
    <path d="M52 100 Q70 148 88 100" fill="none" stroke="${e.dark}" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="70" cy="141" r="5" fill="${e.light}" stroke="${e.dark}" stroke-width="1.6"/>
    <path d="M70 146 L64 153 L70 162 L76 153 Z" fill="${e.main}" stroke="${e.dark}" stroke-width="1.6" stroke-linejoin="round"/>
  </g>`}function pn(e){return`<g class="acc acc-hairpin">
    <path d="M100 50 L86 44 L86 58 Z" fill="${e.main}" stroke="${e.dark}" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M100 50 L114 44 L114 58 Z" fill="${e.main}" stroke="${e.dark}" stroke-width="1.8" stroke-linejoin="round"/>
    <circle cx="100" cy="51" r="4.2" fill="${e.light}" stroke="${e.dark}" stroke-width="1.6"/>
    <path d="M96 56 L92 64 M104 56 L108 64" fill="none" stroke="${e.dark}" stroke-width="1.8" stroke-linecap="round"/>
  </g>`}function mn(e){return`<g class="acc acc-handbag">
    <path d="M106 126 Q108 115 115 115 Q122 115 124 126" fill="none" stroke="${e.dark}" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M101 128 Q101 124 105 124 L125 124 Q129 124 129 128 L129 151 Q129 155 125 155 L105 155 Q101 155 101 151 Z" fill="${e.main}" stroke="${e.dark}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M101 133 L129 133" fill="none" stroke="${e.dark}" stroke-width="1.6"/>
    <rect x="110" y="138" width="10" height="9" rx="2.5" fill="${e.light}" stroke="${e.dark}" stroke-width="1.5"/>
  </g>`}function gn(e){const t=(i,r)=>{const s=i+r*3,o=i+r*6,n=i+r*8;return`
      <path d="M${i} 58 Q${s} 84 ${n} 106" fill="none" stroke="${e.dark}" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="${s}" cy="70" rx="7.6" ry="9" fill="${e.main}" stroke="${e.dark}" stroke-width="2"/>
      <ellipse cx="${o}" cy="84" rx="6.8" ry="8" fill="${e.main}" stroke="${e.dark}" stroke-width="2"/>
      <ellipse cx="${n}" cy="97" rx="6" ry="7.2" fill="${e.main}" stroke="${e.dark}" stroke-width="2"/>
      <path d="M${s-4} 66 Q${s} 71 ${s+4} 66 M${s-4} 75 Q${s} 71 ${s+4} 75" fill="none" stroke="${e.dark}" stroke-width="1.3" opacity="0.55" stroke-linecap="round"/>
      <path d="M${o-4} 80 Q${o} 85 ${o+4} 80 M${o-4} 89 Q${o} 85 ${o+4} 89" fill="none" stroke="${e.dark}" stroke-width="1.3" opacity="0.55" stroke-linecap="round"/>
      <path d="M${n-3.5} 93 Q${n} 98 ${n+3.5} 93 M${n-3.5} 102 Q${n} 98 ${n+3.5} 102" fill="none" stroke="${e.dark}" stroke-width="1.2" opacity="0.55" stroke-linecap="round"/>
      <circle cx="${n}" cy="107" r="3.2" fill="${e.light}" stroke="${e.dark}" stroke-width="1.3"/>
      <path d="M${n} 107 L${n-9} 102 L${n-9} 113 Z M${n} 107 L${n+9} 102 L${n+9} 113 Z" fill="${e.light}" stroke="${e.dark}" stroke-width="1.4" stroke-linejoin="round"/>
      <circle cx="${n}" cy="107" r="2.6" fill="${e.main}" stroke="${e.dark}" stroke-width="1.1"/>`};return`<g class="acc acc-braid">${t(40,-1)}${t(100,1)}</g>`}function yn(e,t,i,r){return r==="none"?"":r==="pointy"?`<path d="M50 58 L40 12 Q49 20 58 52 Z" fill="${e}" stroke="${t}" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M50 52 L45 24 Q51 30 55 49 Z" fill="${i}"/>
      <path d="M90 58 L100 12 Q91 20 82 52 Z" fill="${e}" stroke="${t}" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M90 52 L95 24 Q89 30 85 49 Z" fill="${i}"/>`:r==="flop"?`<path d="M52 56 C30 50 20 70 26 92 C31 106 45 100 52 82 Z" fill="${e}" stroke="${t}" stroke-width="1.5"/>
      <path d="M49 62 C33 60 28 74 33 88 C37 96 45 90 49 78 Z" fill="${i}"/>
      <path d="M88 56 C110 50 120 70 114 92 C109 106 95 100 88 82 Z" fill="${e}" stroke="${t}" stroke-width="1.5"/>
      <path d="M91 62 C107 60 112 74 107 88 C103 96 95 90 91 78 Z" fill="${i}"/>`:r==="round"?`<circle cx="49" cy="40" r="19" fill="${e}" stroke="${t}" stroke-width="1.5"/>
      <circle cx="49" cy="40" r="11" fill="${i}"/>
      <circle cx="91" cy="40" r="19" fill="${e}" stroke="${t}" stroke-width="1.5"/>
      <circle cx="91" cy="40" r="11" fill="${i}"/>`:`<path d="M50 56 C40 18 43 -2 55 -2 C66 -2 65 28 62 56 Z" fill="${e}" stroke="${t}" stroke-width="1.5"/>
    <path d="M54 50 C48 20 50 6 56 6 C61 6 60 28 58 50 Z" fill="${i}"/>
    <path d="M90 56 C100 18 97 -2 85 -2 C74 -2 75 28 78 56 Z" fill="${e}" stroke="${t}" stroke-width="1.5"/>
    <path d="M86 50 C92 20 90 6 84 6 C79 6 80 28 82 50 Z" fill="${i}"/>`}function or(e){return`<g class="acc-spots"><ellipse cx="50" cy="60" rx="4.5" ry="3.2" transform="rotate(-25 50 60)" fill="${e}" opacity="0.7"/>
    <ellipse cx="92" cy="55" rx="3.6" ry="2.6" transform="rotate(20 92 55)" fill="${e}" opacity="0.7"/>
    <ellipse cx="47" cy="93" rx="3" ry="2.2" fill="${e}" opacity="0.55"/></g>`}function kn(e,t,i){return`<g class="labubu-ear">
    <path d="M49 54 C32 44 18 16 26 4 C29 -1 43 12 58 48 Z" fill="${e}" stroke="${t}" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M49 49 C38 38 29 18 31 11 L35 21 L40 14 L44 25 L49 18 L51 45 Z" fill="${i}"/>
    <path d="M91 54 C108 44 122 16 114 4 C111 -1 97 12 82 48 Z" fill="${e}" stroke="${t}" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M91 49 C102 38 111 18 109 11 L105 21 L100 14 L96 25 L91 18 L89 45 Z" fill="${i}"/>
  </g>`}function $n(e,t){return`<g class="mengke-hair mengke-hair-back">
    <path d="M42 58 C26 66 22 108 32 136 C38 145 54 141 55 126 L55 58 Z" fill="${e}" stroke="${t}" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M98 58 C114 66 118 108 108 136 C102 145 86 141 85 126 L85 58 Z" fill="${e}" stroke="${t}" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M34 104 Q40 112 45 108 M106 104 Q100 112 95 108" fill="none" stroke="${t}" stroke-width="1.6" stroke-linecap="round" opacity="0.6"/>
  </g>`}function bn(e,t){return`<g class="mengke-hair mengke-hair-front">
    <path d="M33 66 C29 30 48 22 70 22 C92 22 111 30 107 66 C99 50 90 44 82 51 C76 40 64 40 58 51 C50 44 41 50 33 66 Z" fill="${e}" stroke="${t}" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M40 52 Q47 40 56 44 M100 52 Q93 40 84 44" fill="none" stroke="${t}" stroke-width="1.6" stroke-linecap="round" opacity="0.6"/>
    <path d="M70 30 C66 22 54 26 56 35 C58 42 70 48 70 48 C70 48 82 42 84 35 C86 26 74 22 70 30 Z" fill="#FF5C8A" stroke="#E23D70" stroke-width="1.2" stroke-linejoin="round"/>
  </g>`}function wn(e){return e==="panda"?`<g class="face-feature"><ellipse cx="56" cy="69" rx="11" ry="13" fill="#3D3230" transform="rotate(-18 56 69)"/>
      <ellipse cx="84" cy="69" rx="11" ry="13" fill="#3D3230" transform="rotate(18 84 69)"/>
      <circle cx="59" cy="66" r="2" fill="#fff"/><circle cx="87" cy="66" r="2" fill="#fff"/>
      <ellipse cx="70" cy="85" rx="5" ry="3.6" fill="#3D3230"/></g>`:e==="tiger"?`<g class="face-feature" fill="#5A3B12">
      <path d="M66 44 L68 58 L72 58 L74 44 L70 49 Z"/>
      <path d="M48 58 Q44 66 48 74 L53 70 Q51 64 53 60 Z"/>
      <path d="M92 58 Q96 66 92 74 L87 70 Q89 64 87 60 Z"/>
      <ellipse cx="70" cy="84" rx="5" ry="3.6" fill="#5A3B12"/></g>`:e==="bear"?`<g class="face-feature"><ellipse cx="70" cy="86" rx="12" ry="9" fill="#EBC6A0"/>
      <ellipse cx="70" cy="82" rx="5" ry="3.6" fill="#6B4B35"/></g>`:e==="fox"?`<g class="face-feature"><path d="M42 76 Q52 74 56 88 Q46 90 42 76 Z" fill="#FFF0D9"/>
      <path d="M98 76 Q88 74 84 88 Q94 90 98 76 Z" fill="#FFF0D9"/>
      <ellipse cx="70" cy="85" rx="5" ry="3.6" fill="#5A3020"/></g>`:e==="penguin"?`<g class="face-feature"><path d="M60 82 L80 82 L70 94 Z" fill="#FFB52E" stroke="#D8891A" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M46 100 Q70 140 94 100 Q92 142 70 146 Q48 142 46 100 Z" fill="#FFFFFF" opacity="0.92"/></g>`:e==="unicorn"?`<g class="face-feature"><path d="M70 8 L62 40 Q70 34 78 40 Z" fill="#FFD447" stroke="#E0A93B" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M64 24 L76 24 M66 32 L74 32" stroke="#E0A93B" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="46" cy="52" r="3" fill="#FF8FA3"/><circle cx="94" cy="50" r="2.6" fill="#B388FF"/></g>`:e==="labubu"?`<g class="face-feature labubu-face">
      <path d="M52 84 Q70 81 88 84 Q86 101 70 101 Q54 101 52 84 Z" fill="#7A3B33" stroke="#4E2A24" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M55 85 L58 92 L61 86 L64 93 L67 87 L70 94 L73 87 L76 93 L79 86 L82 92 L85 85 Q70 89 55 85 Z" fill="#FFFFFF"/>
      <ellipse cx="43" cy="83" rx="6" ry="3.4" fill="#E8897E" opacity="0.75"/><ellipse cx="97" cy="83" rx="6" ry="3.4" fill="#E8897E" opacity="0.75"/>
      <path d="M40 74 L46 77 M100 74 L94 77" stroke="#8FA270" stroke-width="1.6" stroke-linecap="round" opacity="0.7"/></g>`:e==="mengke"?`<g class="face-feature mengke-face">
      <circle cx="49" cy="66" r="2.8" fill="#FFFFFF"/><circle cx="91" cy="66" r="2.8" fill="#FFFFFF"/>
      <circle cx="53" cy="72" r="1.4" fill="#FFFFFF" opacity="0.8"/><circle cx="95" cy="72" r="1.4" fill="#FFFFFF" opacity="0.8"/>
      <ellipse cx="70" cy="84" rx="4.5" ry="3" fill="#C24B6E"/></g>`:""}function ge(e="idle",t={},i="snow",r=null){const s=Ne(i),o=r?dt(r):null,n=o?.color??s.fur,a=o?.dark??s.furShade,l=o?.light??s.earInner,c=fe("rbShadow"),d=fe("rbBody"),u=e==="jump"?"rotate(-10 70 100)":e==="happy"?"rotate(3 70 100)":"",f=e==="happy"?'<path d="M50 68 Q56 61 62 68 M78 68 Q84 61 90 68" fill="none" stroke="#3D3230" stroke-width="3.2" stroke-linecap="round"/>':'<ellipse cx="56" cy="68" rx="5" ry="6" fill="#3D3230"/><circle cx="57.6" cy="66" r="1.8" fill="#fff"/><ellipse cx="84" cy="68" rx="5" ry="6" fill="#3D3230"/><circle cx="85.6" cy="66" r="1.8" fill="#fff"/>',m=t.pants?sn(U(t.pants.colorName)):"",v=t.skirt?on(U(t.skirt.colorName)):"",b=t.clothes?nn(U(t.clothes.colorName)):"",E=t.shoes?an(U(t.shoes.colorName)):"",x=t.hat?ln(U(t.hat.colorName)):"",j=t.bowtie?cn(U(t.bowtie.colorName)):"",g=t.glasses?dn(U(t.glasses.colorName)):"",N=t.backpack?un(U(t.backpack.colorName)):"",_=t.crown?hn(U(t.crown.colorName)):"",X=t.necklace?fn(U(t.necklace.colorName)):"",D=t.hairpin?pn(U(t.hairpin.colorName)):"",W=t.handbag?mn(U(t.handbag.colorName)):"",$t=t.braid?gn(U(t.braid.colorName)):"",J=i==="explorer"?`
      <path d="M34 58 Q70 18 106 58 L104 64 Q70 46 36 64 Z" fill="#C9952F" stroke="#8A6418" stroke-width="2"/>
      <path d="M28 60 Q70 34 112 60 L108 68 Q70 48 32 68 Z" fill="#F2C75C" stroke="#A97B1E" stroke-width="2"/>
      <circle cx="70" cy="42" r="7" fill="#FFE9A8" stroke="#A97B1E" stroke-width="2"/>
      <circle cx="111" cy="126" r="9" fill="#FFF0C2" stroke="#A97B1E" stroke-width="2"/>
      <path d="M111 121 L111 126 L115 129" fill="none" stroke="#B23A2B" stroke-width="2" stroke-linecap="round"/>`:"",bt=s.kind==="labubu"?kn(n,a,l):yn(n,a,l,s.earType),wt=s.spots?or(a):"",vt=wn(s.kind),qe=s.kind==="mengke",_e=s.kind==="labubu",ae=qe?$n(n,a):"",xt=qe?bn(n,a):"";return q("0 0 140 175",`
    <defs>
      <filter id="${c}" x="-30%" y="-30%" width="160%" height="170%">
        <feDropShadow dx="0" dy="5" stdDeviation="4" flood-color="#6B4B35" flood-opacity="0.25"/>
      </filter>
      <linearGradient id="${d}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${n}"/><stop offset="100%" stop-color="${a}"/>
      </linearGradient>
    </defs>
    <ellipse cx="70" cy="165" rx="38" ry="7" fill="#3D6B4A" opacity="0.18"/>
    <g transform="${u}" filter="url(#${c})">
      <circle cx="114" cy="122" r="13" fill="${n}"/>
      <ellipse cx="49" cy="153" rx="18" ry="10" fill="${n}"/>
      <ellipse cx="91" cy="153" rx="18" ry="10" fill="${n}"/>
      ${E}
      <ellipse cx="70" cy="122" rx="34" ry="37" fill="url(#${d})"/>
      ${ae}
      ${m}
      ${v}
      ${bt}
      ${b}
      <circle cx="70" cy="75" r="${_e?44:38}" fill="url(#${d})"/>
      ${wt}
      ${xt}
      ${D}
      ${$t}
      ${X}
      ${f}
      ${vt}
      <ellipse cx="45" cy="84" rx="7.5" ry="4.5" fill="#FF9BB0" opacity="0.7"/>
      <ellipse cx="95" cy="84" rx="7.5" ry="4.5" fill="#FF9BB0" opacity="0.7"/>
      ${_e?"":`
      <path d="M63 80 Q70 86 77 80 Q70 78 63 80 Z" fill="#F27A8D"/>
      <path d="M70 85 Q64 92 58 86 M70 85 Q76 92 82 86" fill="none" stroke="#B77C7C" stroke-width="2.2" stroke-linecap="round"/>`}
      ${g}
      <ellipse cx="52" cy="119" rx="8" ry="14" transform="rotate(12 52 119)" fill="${n}"/>
      <ellipse cx="88" cy="119" rx="8" ry="14" transform="rotate(-12 88 119)" fill="${n}"/>
      <path d="M48 101 Q70 112 92 101 L90 110 Q70 119 50 110 Z" fill="#FFB84D"/>
      <circle cx="70" cy="110" r="4.5" fill="#FFD97A" stroke="#E99A28" stroke-width="1"/>
      ${j}
      ${N}
      ${W}
      ${x}
      ${_}
      ${J}
    </g>
  `,"rabbit-svg")}function ar(e,t="蜜桃粉"){const i=U(t);let r="";return e==="hat"?r=`<path d="M8 32 Q8 10 24 10 Q40 10 40 32 Z" fill="${i.main}" stroke="${i.dark}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="4" y="31" width="40" height="8" rx="4" fill="${i.main}" stroke="${i.dark}" stroke-width="2"/>
      <circle cx="24" cy="9" r="4" fill="${i.light}" stroke="${i.dark}" stroke-width="1.5"/>`:e==="clothes"?r=`<path d="M16 8 L8 14 L13 22 L17 19 L17 40 L31 40 L31 19 L35 22 L40 14 L32 8 Q24 15 16 8 Z" fill="${i.main}" stroke="${i.dark}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M17 30 Q24 34 31 30" fill="none" stroke="${i.light}" stroke-width="2.5" stroke-linecap="round"/>`:e==="pants"?r=`<path d="M13 7 L35 7 L34 36 L26 36 L24 20 L22 36 L14 36 Z" fill="${i.main}" stroke="${i.dark}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M13 13 L35 13" stroke="${i.dark}" stroke-width="1.6"/>`:e==="skirt"?r=`<path d="M17 8 L31 8 L40 38 L8 38 Z" fill="${i.main}" stroke="${i.dark}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M16 14 L11 36 M24 14 L24 37 M32 14 L37 36" stroke="${i.light}" stroke-width="2" opacity="0.65"/>`:e==="shoes"?r=`<path d="M6 18 Q6 10 16 10 L20 24 Q26 28 26 34 L6 34 Q2 28 6 18 Z" fill="${i.main}" stroke="${i.dark}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M42 18 Q42 10 32 10 L28 24 Q22 28 22 34 L42 34 Q46 28 42 18 Z" fill="${i.main}" stroke="${i.dark}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M10 30 Q16 27 22 30 M26 30 Q32 27 38 30" fill="none" stroke="${i.light}" stroke-width="2" stroke-linecap="round"/>`:e==="bowtie"?r=`<path d="M24 22 L8 13 L8 31 Z" fill="${i.main}" stroke="${i.dark}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M24 22 L40 13 L40 31 Z" fill="${i.main}" stroke="${i.dark}" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="24" cy="22" r="6" fill="${i.light}" stroke="${i.dark}" stroke-width="2"/>`:e==="glasses"?r=`<circle cx="14" cy="22" r="10" fill="#FFFFFF" fill-opacity="0.3" stroke="${i.dark}" stroke-width="2.6"/>
      <circle cx="34" cy="22" r="10" fill="#FFFFFF" fill-opacity="0.3" stroke="${i.dark}" stroke-width="2.6"/>
      <path d="M24 22 Q24 19 26 22 M4 20 L0 17 M44 20 L48 17" fill="none" stroke="${i.dark}" stroke-width="2.6" stroke-linecap="round"/>`:e==="backpack"?r=`<path d="M12 10 Q24 8 36 10 Q40 10 40 18 L40 36 Q40 40 36 40 L12 40 Q8 40 8 36 L8 18 Q8 10 12 10 Z" fill="${i.main}" stroke="${i.dark}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M8 20 Q24 22 40 20" fill="none" stroke="${i.dark}" stroke-width="1.8"/>
      <rect x="17" y="26" width="14" height="12" rx="3" fill="${i.light}" stroke="${i.dark}" stroke-width="1.6"/>
      <path d="M17 10 Q17 3 24 4 Q31 3 31 10" fill="none" stroke="${i.dark}" stroke-width="2.4"/>`:e==="crown"?r=`<path d="M6 34 L6 14 L14 23 L24 8 L34 23 L42 14 L42 34 Z" fill="${i.main}" stroke="${i.dark}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="5" y="33" width="38" height="8" rx="2.5" fill="${i.main}" stroke="${i.dark}" stroke-width="2"/>
      <circle cx="20" cy="22" r="3" fill="${i.light}" stroke="${i.dark}" stroke-width="1.2"/>
      <circle cx="28" cy="22" r="3" fill="${i.light}" stroke="${i.dark}" stroke-width="1.2"/>
      <circle cx="24" cy="31" r="2.6" fill="${i.light}" stroke="${i.dark}" stroke-width="1.2"/>`:e==="necklace"?r=`<path d="M10 8 Q24 40 38 8" fill="none" stroke="${i.dark}" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="24" cy="34" r="4" fill="${i.light}" stroke="${i.dark}" stroke-width="1.6"/>
      <path d="M24 38 L18 44 L24 50 L30 44 Z" fill="${i.main}" stroke="${i.dark}" stroke-width="1.6" stroke-linejoin="round"/>`:e==="hairpin"?r=`<path d="M24 24 L8 14 L8 34 Z" fill="${i.main}" stroke="${i.dark}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M24 24 L40 14 L40 34 Z" fill="${i.main}" stroke="${i.dark}" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="24" cy="24" r="5" fill="${i.light}" stroke="${i.dark}" stroke-width="2"/>
      <path d="M18 34 L14 42 M30 34 L34 42" fill="none" stroke="${i.dark}" stroke-width="2" stroke-linecap="round"/>`:e==="handbag"?r=`<path d="M16 14 Q17 5 24 5 Q31 5 32 14" fill="none" stroke="${i.dark}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M10 15 Q10 12 13 12 L35 12 Q38 12 38 15 L38 38 Q38 41 35 41 L13 41 Q10 41 10 38 Z" fill="${i.main}" stroke="${i.dark}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M10 20 L38 20" fill="none" stroke="${i.dark}" stroke-width="1.6"/>
      <rect x="19" y="25" width="10" height="9" rx="2" fill="${i.light}" stroke="${i.dark}" stroke-width="1.5"/>`:r=`<path d="M14 8 Q9 24 11 36 M34 8 Q39 24 37 36" fill="none" stroke="${i.dark}" stroke-width="1.8" stroke-linecap="round"/>
      <ellipse cx="13" cy="15" rx="5.4" ry="6" fill="${i.main}" stroke="${i.dark}" stroke-width="1.8"/>
      <ellipse cx="11.5" cy="25" rx="4.8" ry="5.4" fill="${i.main}" stroke="${i.dark}" stroke-width="1.8"/>
      <ellipse cx="11" cy="34" rx="4.2" ry="4.6" fill="${i.main}" stroke="${i.dark}" stroke-width="1.8"/>
      <ellipse cx="35" cy="15" rx="5.4" ry="6" fill="${i.main}" stroke="${i.dark}" stroke-width="1.8"/>
      <ellipse cx="36.5" cy="25" rx="4.8" ry="5.4" fill="${i.main}" stroke="${i.dark}" stroke-width="1.8"/>
      <ellipse cx="37" cy="34" rx="4.2" ry="4.6" fill="${i.main}" stroke="${i.dark}" stroke-width="1.8"/>
      <path d="M11 38 L5 35 L5 42 Z M11 38 L17 35 L17 42 Z M37 38 L31 35 L31 42 Z M37 38 L43 35 L43 42 Z" fill="${i.light}" stroke="${i.dark}" stroke-width="1.2" stroke-linejoin="round"/>
      <circle cx="11" cy="38" r="2.2" fill="${i.main}" stroke="${i.dark}" stroke-width="1"/>
      <circle cx="37" cy="38" r="2.2" fill="${i.main}" stroke="${i.dark}" stroke-width="1"/>`,q("0 0 48 44",r,"accessory-icon")}function ne(e){return q("0 0 160 140",`
    <defs>
      <filter id="chShadow" x="-30%" y="-30%" width="160%" height="170%">
        <feDropShadow dx="0" dy="6" stdDeviation="4" flood-color="#5B3C22" flood-opacity="0.3"/>
      </filter>
    </defs>
    <ellipse cx="80" cy="132" rx="58" ry="8" fill="#356B3A" opacity="0.2"/>
    ${e?'<ellipse cx="80" cy="58" rx="58" ry="26" fill="#FFE07A" opacity="0.75"/><path d="M80 16 L86 31 L102 33 L90 44 L94 60 L80 52 L66 60 L70 44 L58 33 L74 31 Z" fill="#FFF0A8" opacity="0.9"/>':""}
    <g filter="url(#chShadow)">
      ${e?'<g transform="rotate(-72 22 60)"><path d="M20 58 Q20 24 48 22 L112 22 Q140 24 140 58 Z" fill="#A9713F" stroke="#7A4B28" stroke-width="3"/><path d="M28 52 Q28 30 50 29 L110 29 Q132 30 132 52 Z" fill="#C68A50" opacity="0.7"/></g>':'<path d="M20 58 Q20 24 48 22 L112 22 Q140 24 140 58 Z" fill="#A9713F" stroke="#7A4B28" stroke-width="3"/><path d="M28 52 Q28 30 50 29 L110 29 Q132 30 132 52 Z" fill="#C68A50" opacity="0.7"/>'}
      <rect x="20" y="58" width="120" height="64" rx="9" fill="#9A6234" stroke="#70401F" stroke-width="3"/>
      <rect x="28" y="66" width="104" height="48" rx="5" fill="#B87D45" opacity="0.75"/>
      <path d="M46 66 L46 114 M114 66 L114 114" stroke="#E5B65C" stroke-width="6" opacity="0.85"/>
      <rect x="68" y="52" width="24" height="26" rx="5" fill="#F6C343" stroke="#C88A16" stroke-width="2.5"/>
      <circle cx="80" cy="64" r="4" fill="#8A5A20"/>
    </g>
  `,"chest-svg")}function vn(e=0){const t=[["#E1D0B6","#BBA687"],["#D6CBBE","#A99A8A"],["#E5D2B0","#BCA57E"]],[i,r]=t[e%t.length];return q("0 0 120 76",`
    <defs>
      <linearGradient id="stG${e}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${i}"/><stop offset="100%" stop-color="${r}"/>
      </linearGradient>
      <filter id="stSh${e}" x="-20%" y="-20%" width="140%" height="150%">
        <feDropShadow dx="0" dy="4" stdDeviation="3" flood-color="#1B5D80" flood-opacity="0.3"/>
      </filter>
    </defs>
    <ellipse cx="60" cy="68" rx="44" ry="6" fill="#1D6E9C" opacity="0.22"/>
    <g filter="url(#stSh${e})">
      <path d="M12 54 Q8 30 34 20 Q56 10 82 18 Q108 24 110 48 Q112 64 88 66 L34 66 Q14 64 12 54 Z" fill="url(#stG${e})" stroke="#9E8A6B" stroke-width="2.5"/>
      <path d="M24 36 Q44 22 70 26" fill="none" stroke="#FFF7E8" stroke-width="4" stroke-linecap="round" opacity="0.55"/>
      <ellipse cx="88" cy="46" rx="8" ry="4" fill="#9E8A6B" opacity="0.35"/>
    </g>
  `,"stone-svg")}function Fe(e=0){const t=[["#7CC65A","#4E9E3C"],["#8FD36A","#57A847"],["#6FBB54","#3F8E35"]],[i,r]=t[e%t.length];return q("0 0 120 170",`
    <defs>
      <linearGradient id="trG${e}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${i}"/><stop offset="100%" stop-color="${r}"/>
      </linearGradient>
    </defs>
    <ellipse cx="60" cy="162" rx="34" ry="6" fill="#3D7A37" opacity="0.2"/>
    <path d="M52 160 L52 96 L68 96 L68 160 Z" fill="#9A6B3F"/>
    <path d="M60 96 L60 152" stroke="#7A4F2C" stroke-width="3"/>
    <circle cx="60" cy="74" r="42" fill="url(#trG${e})"/>
    <circle cx="32" cy="92" r="27" fill="url(#trG${e})"/>
    <circle cx="88" cy="90" r="28" fill="url(#trG${e})"/>
    <circle cx="48" cy="52" r="24" fill="${i}" opacity="0.55"/>
  `,"tree-svg")}function Xe(e="#FF8FA3"){return q("0 0 44 56",`
    <path d="M22 52 L22 28" stroke="#4E9E3C" stroke-width="3" stroke-linecap="round"/>
    <path d="M22 42 Q12 38 10 46 Q18 48 22 42 Z" fill="#69B84F"/>
    <g fill="${e}">
      <ellipse cx="22" cy="11" rx="7" ry="10"/>
      <ellipse cx="22" cy="29" rx="7" ry="10"/>
      <ellipse cx="13" cy="20" rx="10" ry="7"/>
      <ellipse cx="31" cy="20" rx="10" ry="7"/>
    </g>
    <circle cx="22" cy="20" r="6" fill="#FFD166" stroke="#E9A93B" stroke-width="1.5"/>
  `,"flower-svg")}function Ut(e,t){return q("0 0 44 46",e,t)}function lr(){return Ut(`
    <path d="M22 13 C12 6 4 14 6 26 C8 38 17 43 22 39 C27 43 36 38 38 26 C40 14 32 6 22 13 Z" fill="#F2635F" stroke="#D44845" stroke-width="1.5"/>
    <path d="M22 13 Q22 6 28 4" stroke="#7A5230" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M24 9 Q31 3 36 8 Q30 14 24 9 Z" fill="#6DBE52"/>
    <ellipse cx="14" cy="20" rx="4" ry="6" fill="#FFFFFF" opacity="0.45" transform="rotate(-20 14 20)"/>
  `,"apple-svg")}function xn(){return Ut(`
    <circle cx="22" cy="23" r="18" fill="#63B8F0" stroke="#3E95CE" stroke-width="1.5"/>
    <path d="M8 14 Q22 30 36 14 M8 32 Q22 16 36 32" fill="none" stroke="#DFF4FF" stroke-width="3" opacity="0.8"/>
    <circle cx="15" cy="15" r="5" fill="#FFFFFF" opacity="0.55"/>
  `,"ball-svg")}function ut(){return q("0 0 44 52",`
    <path d="M22 18 L10 46 Q22 52 34 46 Z" fill="#F59A3C" stroke="#DB7D24" stroke-width="1.5"/>
    <path d="M16 32 L14 44 M22 30 L22 48 M28 32 L30 44" stroke="#DB7D24" stroke-width="1.5" opacity="0.6"/>
    <path d="M22 20 Q14 8 8 10 Q14 20 22 20 Z M22 20 Q30 8 36 10 Q30 20 22 20 Z M22 20 Q22 6 22 4 Q18 12 22 20 Z" fill="#69B84F"/>
  `,"carrot-svg")}function F(e=!0){return q("0 0 44 44",`
    <path d="M22 3 L28 15 L41 17 L31 26 L34 39 L22 33 L10 39 L13 26 L3 17 L16 15 Z"
      fill="${e?"#FFD447":"#E8E4D8"}"
      stroke="${e?"#E9A825":"#CFC9BA"}" stroke-width="2" stroke-linejoin="round"/>
    ${e?'<path d="M18 14 L22 9 L26 14" fill="none" stroke="#FFF3B0" stroke-width="2.5" stroke-linecap="round"/>':""}
  `,"star-svg")}function O(){return q("0 0 44 44",`
    <defs><linearGradient id="coinG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFE07A"/><stop offset="100%" stop-color="#E9A825"/></linearGradient></defs>
    <circle cx="22" cy="22" r="19" fill="url(#coinG)" stroke="#C88715" stroke-width="2"/>
    <circle cx="22" cy="22" r="13" fill="none" stroke="#FFF0B0" stroke-width="2.5" opacity="0.9"/>
    <path d="M22 13 L25 19 L32 20 L27 25 L28 32 L22 29 L16 32 L17 25 L12 20 L19 19 Z" fill="#FFF3B8"/>
  `,"coin-svg")}function En(e,t,i=0,r=""){const s=Array.from({length:10},(a,l)=>{const c=Math.min(Math.max(e-l,0),1),d=l>=e-i&&i>0&&l<e;return`<rect x="${8+l%5*34}" y="${34+Math.floor(l/5)*34}" width="28" height="28" rx="6" fill="${c?d?"#FFD9D9":"#FFD166":"#FFFFFF"}" stroke="#B7D8E8" stroke-width="2"/>${c?`<circle cx="${22+l%5*34}" cy="${48+Math.floor(l/5)*34}" r="9" fill="${d?"#F29191":"#F6A93B"}"/>`:""}`}).join(""),o=Math.max(0,Math.min(t-10,10)),n=o===0?"":Array.from({length:o},(a,l)=>`<circle cx="${22+l*34}" cy="112" r="11" fill="#F6A93B" stroke="#D98B26" stroke-width="1.5"/>`).join("");return q("0 0 190 130",`
    <text x="95" y="20" text-anchor="middle" font-size="14" fill="#4A6B7C" font-family="sans-serif">${r}</text>
    ${s}${n}
  `,"ten-frame-svg")}function cr(e){let t="";return e==="apple"?t=`<path d="M22 14 C12 6 4 14 6 26 C8 38 17 43 22 39 C27 43 36 38 38 26 C40 14 32 6 22 14 Z" fill="#F2635F" stroke="#C93E3B" stroke-width="1.6"/>
      <path d="M22 14 Q22 6 28 4" stroke="#7A5230" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <path d="M24 9 Q31 3 36 8 Q30 14 24 9 Z" fill="#6DBE52"/>
      <ellipse cx="14" cy="21" rx="4" ry="6" fill="#FFFFFF" opacity="0.45" transform="rotate(-20 14 21)"/>`:e==="banana"?t=`<path d="M8 12 Q12 40 34 40 Q26 46 16 40 Q6 33 8 12 Z" fill="#FFD447" stroke="#D3A417" stroke-width="1.6"/>
      <path d="M9 14 Q13 35 30 39" fill="none" stroke="#FFF0A0" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M8 12 L6 8 M34 40 L38 42" stroke="#8A6B3F" stroke-width="2.4" stroke-linecap="round"/>`:e==="grape"?t=`<path d="M22 12 Q22 6 28 5" stroke="#7A5230" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M24 8 Q32 3 36 9 Q29 15 24 8 Z" fill="#6DBE52"/>
      <g fill="#B388FF" stroke="#7B54B8" stroke-width="1.2">
        <circle cx="18" cy="20" r="6"/><circle cx="28" cy="20" r="6"/>
        <circle cx="23" cy="29" r="6"/><circle cx="33" cy="29" r="6"/>
        <circle cx="13" cy="29" r="6"/><circle cx="23" cy="38" r="6"/>
      </g>
      <circle cx="16" cy="18" r="2" fill="#FFFFFF" opacity="0.6"/>`:e==="strawberry"?t=`<path d="M22 14 C10 14 8 24 12 32 C16 41 22 44 22 44 C22 44 28 41 32 32 C36 24 34 14 22 14 Z" fill="#FF6B81" stroke="#C93E55" stroke-width="1.6"/>
      <path d="M13 15 Q22 10 31 15 Q28 20 22 17 Q16 20 13 15 Z" fill="#6DBE52"/>
      <g fill="#FFE07A"><circle cx="17" cy="25" r="1.5"/><circle cx="27" cy="25" r="1.5"/><circle cx="22" cy="32" r="1.5"/><circle cx="16" cy="35" r="1.2"/><circle cx="28" cy="35" r="1.2"/></g>`:e==="orange"?t=`<circle cx="22" cy="25" r="16" fill="#FF9F45" stroke="#CE7018" stroke-width="1.6"/>
      <path d="M22 9 Q22 5 26 4" stroke="#7A5230" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M24 7 Q31 3 34 9 Q28 13 24 7 Z" fill="#6DBE52"/>
      <ellipse cx="15" cy="19" rx="3.5" ry="5" fill="#FFFFFF" opacity="0.45" transform="rotate(-25 15 19)"/>
      <path d="M22 25 L22 40 M22 25 L9 18 M22 25 L35 18" stroke="#FFD9A0" stroke-width="1.4" opacity="0.7"/>`:t=`<path d="M8 12 Q22 6 36 12 Q34 40 22 44 Q10 40 8 12 Z" fill="#5AC86E" stroke="#2F9446" stroke-width="1.6"/>
      <path d="M8 12 Q22 6 36 12" fill="none" stroke="#2F9446" stroke-width="2"/>
      <g fill="#3B2B2B"><ellipse cx="17" cy="20" rx="1.6" ry="2.4"/><ellipse cx="27" cy="20" rx="1.6" ry="2.4"/><ellipse cx="22" cy="30" rx="1.6" ry="2.4"/><ellipse cx="16" cy="36" rx="1.4" ry="2"/><ellipse cx="28" cy="36" rx="1.4" ry="2"/></g>
      <path d="M13 14 Q22 18 31 14" fill="none" stroke="#B6EBBF" stroke-width="2" opacity="0.8"/>`,Ut(t,"fruit-svg")}function Ae(e,t="flower"){const i={bear:{body:"#B98A5E",belly:"#E7CDA8",dark:"#8A5F36"},fox:{body:"#F08A4B",belly:"#FFF0D9",dark:"#B85C24"},deer:{body:"#C98A56",belly:"#F5DCC0",dark:"#8A5A30"},squirrel:{body:"#D98C50",belly:"#F7D9B5",dark:"#9B5D2C"},rabbit:{body:"#F2E9DC",belly:"#FFFFFF",dark:"#BCAE9C"},frog:{body:"#7CC65A",belly:"#E6F6CE",dark:"#4E9E3C"},duck:{body:"#FFD166",belly:"#FFF0B8",dark:"#D3A417"},owl:{body:"#A98467",belly:"#EAD9C6",dark:"#6F5340"}},r=i[e]??i.bear,s=fe("anBody"),o=fe("anShade");let n="";e==="bear"?n=`
      <circle cx="27" cy="25" r="11" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.5"/>
      <circle cx="27" cy="25" r="6" fill="#F3B9AF"/>
      <circle cx="65" cy="25" r="11" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.5"/>
      <circle cx="65" cy="25" r="6" fill="#F3B9AF"/>
      <ellipse cx="46" cy="69" rx="25" ry="24" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.6"/>
      <ellipse cx="46" cy="73" rx="15" ry="16" fill="${r.belly}" opacity="0.92"/>
      <ellipse cx="29" cy="87" rx="10" ry="7" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.4"/>
      <ellipse cx="63" cy="87" rx="10" ry="7" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.4"/>
      <circle cx="46" cy="43" r="22" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.6"/>
      <ellipse cx="38" cy="41" rx="3.2" ry="4" fill="#3D3230"/><circle cx="39" cy="39.5" r="1.2" fill="#fff"/>
      <ellipse cx="54" cy="41" rx="3.2" ry="4" fill="#3D3230"/><circle cx="55" cy="39.5" r="1.2" fill="#fff"/>
      <ellipse cx="46" cy="52" rx="9" ry="7" fill="${r.belly}"/>
      <ellipse cx="46" cy="49" rx="4.5" ry="3.2" fill="#4A3328"/>
      <path d="M46 52 L46 56 M46 56 Q42 59 39 55 M46 56 Q50 59 53 55" fill="none" stroke="#6B4A32" stroke-width="1.5" stroke-linecap="round"/>
      <ellipse cx="29" cy="51" rx="4" ry="2.6" fill="#FF9BB0" opacity="0.5"/>
      <ellipse cx="63" cy="51" rx="4" ry="2.6" fill="#FF9BB0" opacity="0.5"/>`:e==="fox"?n=`
      <path d="M66 79 Q93 78 88 48 Q84 30 70 38 Q82 48 76 64 Q72 75 62 73 Z" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.5"/>
      <path d="M86 42 Q88 32 78 34 Q84 40 82 50 Q86 48 86 42 Z" fill="#FFF3E2"/>
      <ellipse cx="46" cy="68" rx="22" ry="23" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.6"/>
      <ellipse cx="46" cy="72" rx="13" ry="15" fill="${r.belly}"/>
      <path d="M25 30 L23 8 L42 26 Z" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.5"/>
      <path d="M29 27 L27 15 L38 26 Z" fill="#F6BBA6"/>
      <path d="M67 30 L69 8 L50 26 Z" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.5"/>
      <path d="M63 27 L65 15 L54 26 Z" fill="#F6BBA6"/>
      <path d="M24 30 Q46 16 68 30 L62 53 Q46 65 30 53 Z" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.6"/>
      <path d="M30 42 Q38 55 46 56 Q54 55 62 42 Q58 60 46 63 Q34 60 30 42 Z" fill="${r.belly}"/>
      <path d="M35 39 Q38 35 41 39 M51 39 Q54 35 57 39" fill="none" stroke="#3D3230" stroke-width="2.4" stroke-linecap="round"/>
      <ellipse cx="46" cy="53" rx="4" ry="3" fill="#3D3230"/>
      <path d="M46 56 Q46 60 42 59 M46 56 Q46 60 50 59" fill="none" stroke="#8A5A3A" stroke-width="1.4" stroke-linecap="round"/>`:e==="deer"?n=`
      <path d="M33 25 Q27 12 19 8 M27 16 L31 10 M59 25 Q65 12 73 8 M69 16 L65 10" fill="none" stroke="#8A5A30" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="27" cy="30" rx="9" ry="5" transform="rotate(-25 27 30)" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.4"/>
      <ellipse cx="65" cy="30" rx="9" ry="5" transform="rotate(25 65 30)" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.4"/>
      <ellipse cx="46" cy="68" rx="22" ry="23" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.6"/>
      <ellipse cx="46" cy="72" rx="13" ry="15" fill="${r.belly}"/>
      <g fill="${r.belly}" opacity="0.9"><circle cx="34" cy="60" r="2.6"/><circle cx="56" cy="58" r="2.6"/><circle cx="38" cy="72" r="2.2"/><circle cx="58" cy="72" r="2.2"/></g>
      <ellipse cx="46" cy="42" rx="18" ry="20" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.6"/>
      <ellipse cx="46" cy="53" rx="8" ry="6" fill="${r.belly}"/>
      <ellipse cx="38" cy="40" rx="3" ry="3.6" fill="#3D3230"/><circle cx="39" cy="39" r="1.1" fill="#fff"/>
      <ellipse cx="54" cy="40" rx="3" ry="3.6" fill="#3D3230"/><circle cx="55" cy="39" r="1.1" fill="#fff"/>
      <ellipse cx="46" cy="50" rx="3.6" ry="2.6" fill="#4A3328"/>`:e==="squirrel"?n=`
      <path d="M64 80 Q95 78 89 48 Q84 28 68 36 Q82 46 76 63 Q72 76 60 74 Z" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.5"/>
      <path d="M83 42 Q86 32 75 34 Q82 42 79 52 Q84 49 83 42 Z" fill="${r.belly}" opacity="0.8"/>
      <path d="M31 28 L28 12 L43 25 Z" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.4"/>
      <path d="M61 28 L64 12 L49 25 Z" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.4"/>
      <ellipse cx="44" cy="68" rx="21" ry="22" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.6"/>
      <ellipse cx="44" cy="72" rx="12" ry="14" fill="${r.belly}"/>
      <circle cx="44" cy="42" r="19" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.6"/>
      <ellipse cx="37" cy="41" rx="3.2" ry="4" fill="#3D3230"/><circle cx="38" cy="39.5" r="1.2" fill="#fff"/>
      <ellipse cx="51" cy="41" rx="3.2" ry="4" fill="#3D3230"/><circle cx="52" cy="39.5" r="1.2" fill="#fff"/>
      <ellipse cx="44" cy="50" rx="4" ry="3" fill="${r.belly}"/>
      <ellipse cx="44" cy="48" rx="2.8" ry="2" fill="#4A3328"/>
      <ellipse cx="44" cy="72" rx="6" ry="8" fill="#B9864F" stroke="#8A5A30" stroke-width="1.2"/>
      <path d="M38 66 Q44 62 50 66 L49 69 Q44 66 39 69 Z" fill="#7A4F2C"/>
      <ellipse cx="30" cy="82" rx="7" ry="5" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.2"/>
      <ellipse cx="58" cy="82" rx="7" ry="5" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.2"/>`:e==="rabbit"?n=`
      <circle cx="70" cy="76" r="8" fill="#FFFFFF" stroke="${r.dark}" stroke-width="1.3"/>
      <ellipse cx="33" cy="20" rx="7" ry="17" transform="rotate(-12 33 20)" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.4"/>
      <ellipse cx="33" cy="20" rx="3.6" ry="12" transform="rotate(-12 33 20)" fill="#FFBECB"/>
      <ellipse cx="59" cy="20" rx="7" ry="17" transform="rotate(12 59 20)" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.4"/>
      <ellipse cx="59" cy="20" rx="3.6" ry="12" transform="rotate(12 59 20)" fill="#FFBECB"/>
      <ellipse cx="46" cy="68" rx="23" ry="23" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.6"/>
      <ellipse cx="46" cy="72" rx="13" ry="15" fill="${r.belly}"/>
      <circle cx="46" cy="42" r="20" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.6"/>
      <ellipse cx="38" cy="40" rx="3" ry="3.8" fill="#3D3230"/><circle cx="39" cy="38.5" r="1.1" fill="#fff"/>
      <ellipse cx="54" cy="40" rx="3" ry="3.8" fill="#3D3230"/><circle cx="55" cy="38.5" r="1.1" fill="#fff"/>
      <ellipse cx="46" cy="50" rx="4" ry="3" fill="#F27A8D"/>
      <path d="M46 50 L46 54 M46 54 Q42 58 39 54 M46 54 Q50 58 53 54" fill="none" stroke="#B77C7C" stroke-width="1.4" stroke-linecap="round"/>
      <ellipse cx="31" cy="49" rx="4" ry="2.6" fill="#FF9BB0" opacity="0.55"/>
      <ellipse cx="61" cy="49" rx="4" ry="2.6" fill="#FF9BB0" opacity="0.55"/>`:e==="frog"?n=`
      <ellipse cx="30" cy="88" rx="12" ry="6" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.3"/>
      <ellipse cx="62" cy="88" rx="12" ry="6" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.3"/>
      <ellipse cx="46" cy="66" rx="26" ry="23" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.6"/>
      <ellipse cx="46" cy="70" rx="17" ry="14" fill="${r.belly}"/>
      <circle cx="30" cy="30" r="11" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.4"/>
      <circle cx="62" cy="30" r="11" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.4"/>
      <circle cx="30" cy="30" r="6.5" fill="#FFFFFF"/><circle cx="30" cy="30" r="3.4" fill="#3D3230"/><circle cx="31" cy="29" r="1.2" fill="#fff"/>
      <circle cx="62" cy="30" r="6.5" fill="#FFFFFF"/><circle cx="62" cy="30" r="3.4" fill="#3D3230"/><circle cx="63" cy="29" r="1.2" fill="#fff"/>
      <path d="M28 49 Q46 63 64 49" fill="none" stroke="#3F7A32" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="33" cy="55" rx="3" ry="2" fill="#FF9BB0" opacity="0.45"/>
      <ellipse cx="59" cy="55" rx="3" ry="2" fill="#FF9BB0" opacity="0.45"/>`:e==="duck"?n=`
      <path d="M66 64 Q80 54 79 70 Z" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.3"/>
      <ellipse cx="44" cy="68" rx="26" ry="23" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.6"/>
      <path d="M26 60 Q42 56 56 68 Q42 77 28 71 Z" fill="${r.dark}" opacity="0.35"/>
      <ellipse cx="35" cy="88" rx="9" ry="5" fill="#F5A623" stroke="#CE7018" stroke-width="1.2"/>
      <ellipse cx="57" cy="88" rx="9" ry="5" fill="#F5A623" stroke="#CE7018" stroke-width="1.2"/>
      <circle cx="46" cy="38" r="19" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.6"/>
      <path d="M28 42 Q46 34 64 42 Q60 52 46 52 Q32 52 28 42 Z" fill="#FF9F45" stroke="#D97B1A" stroke-width="1.4"/>
      <path d="M32 46 Q46 42 60 46" fill="none" stroke="#E08B2E" stroke-width="1.3"/>
      <ellipse cx="39" cy="35" rx="2.8" ry="3.4" fill="#3D3230"/><circle cx="40" cy="34" r="1" fill="#fff"/>
      <ellipse cx="53" cy="35" rx="2.8" ry="3.4" fill="#3D3230"/><circle cx="54" cy="34" r="1" fill="#fff"/>`:n=`
      <path d="M12 92 L84 92" stroke="#9A6B3F" stroke-width="5" stroke-linecap="round"/>
      <path d="M26 28 L22 12 L40 24 Z" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.4"/>
      <path d="M66 28 L70 12 L52 24 Z" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.4"/>
      <ellipse cx="46" cy="66" rx="24" ry="24" fill="url(#${s})" stroke="${r.dark}" stroke-width="1.6"/>
      <path d="M24 60 Q18 76 30 84 Q35 74 31 60 Z" fill="${r.dark}" opacity="0.65"/>
      <path d="M68 60 Q74 76 62 84 Q57 74 61 60 Z" fill="${r.dark}" opacity="0.65"/>
      <ellipse cx="46" cy="70" rx="13" ry="14" fill="${r.belly}" opacity="0.85"/>
      <circle cx="46" cy="42" r="21" fill="${r.belly}" stroke="${r.dark}" stroke-width="1.4"/>
      <circle cx="37" cy="41" r="9.5" fill="#FFF9EC"/><circle cx="55" cy="41" r="9.5" fill="#FFF9EC"/>
      <circle cx="37" cy="41" r="4.4" fill="#3D3230"/><circle cx="38" cy="39.5" r="1.4" fill="#fff"/>
      <circle cx="55" cy="41" r="4.4" fill="#3D3230"/><circle cx="56" cy="39.5" r="1.4" fill="#fff"/>
      <path d="M46 47 L41 54 L51 54 Z" fill="#F5A623" stroke="#CE7018" stroke-width="1.2"/>
      <path d="M40 88 L40 93 M52 88 L52 93" stroke="#F5A623" stroke-width="2.4" stroke-linecap="round"/>`;const a=t==="star"?`<path d="M82 8 L86 16 L95 17 L88 23 L90 32 L82 27 L74 32 L76 23 L69 17 L78 16 Z" fill="#FFD447" stroke="#E9A825" stroke-width="1.6" stroke-linejoin="round"/>
       <path d="M78 16 L82 12 L86 16" fill="none" stroke="#FFF3B0" stroke-width="2.2" stroke-linecap="round"/>`:`<path d="M82 52 L82 32" stroke="#4E9E3C" stroke-width="2.6" stroke-linecap="round"/>
       <path d="M82 44 Q74 40 72 46 Q78 49 82 44 Z" fill="#69B84F"/>
       <g fill="#FF8FA3"><ellipse cx="82" cy="24" rx="5" ry="8"/><ellipse cx="82" cy="36" rx="5" ry="8"/><ellipse cx="75" cy="30" rx="8" ry="5"/><ellipse cx="89" cy="30" rx="8" ry="5"/></g>
       <circle cx="82" cy="30" r="4" fill="#FFD166"/>`;return q("0 0 96 100",`
    <defs>
      <linearGradient id="${s}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${r.body}"/><stop offset="100%" stop-color="${r.dark}"/>
      </linearGradient>
      <filter id="${o}" x="-30%" y="-30%" width="160%" height="170%">
        <feDropShadow dx="0" dy="3" stdDeviation="2.4" flood-color="#2E6240" flood-opacity="0.25"/>
      </filter>
    </defs>
    <ellipse cx="46" cy="94" rx="27" ry="4" fill="#3D6B4A" opacity="0.18"/>
    <g filter="url(#${o})">${n}</g>
    ${a}
  `,"animal-svg")}function Fn(e="snow",t=null){const i=Ne(e),r=t?dt(t):null,s=r?.color??i.fur,o=r?.dark??i.furShade,n=fe("eatBody");return q("0 0 200 180",`
    <defs>
      <linearGradient id="${n}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${s}"/><stop offset="100%" stop-color="${o}"/>
      </linearGradient>
    </defs>
    <ellipse cx="100" cy="170" rx="52" ry="8" fill="#3D6B4A" opacity="0.18"/>
    <g class="eat-rabbit" transform="translate(30 6)">
      <ellipse cx="70" cy="128" rx="42" ry="40" fill="url(#${n})"/>
      <circle cx="70" cy="82" r="46" fill="url(#${n})"/>
      <g class="eat-ears">
        <ellipse cx="54" cy="24" rx="10" ry="27" transform="rotate(-16 54 24)" fill="${s}" stroke="${o}" stroke-width="2"/>
        <ellipse cx="54" cy="24" rx="4.5" ry="19" transform="rotate(-16 54 24)" fill="${r?.light??i.earInner}"/>
        <ellipse cx="86" cy="24" rx="10" ry="27" transform="rotate(16 86 24)" fill="${s}" stroke="${o}" stroke-width="2"/>
        <ellipse cx="86" cy="24" rx="4.5" ry="19" transform="rotate(16 86 24)" fill="${r?.light??i.earInner}"/>
      </g>
      ${i.spots?or(o):""}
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
  `,"rabbit-eating-svg")}function Ln(e="#8bd8f7",t="#4fb8e8",i="#f6db94"){const r=fe("beachSky"),s=fe("beachSea"),o=fe("beachSand");return q("0 0 1200 520",`
    <defs>
      <linearGradient id="${r}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${e}"/><stop offset="100%" stop-color="#FFF6DC"/>
      </linearGradient>
      <linearGradient id="${s}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${t}"/><stop offset="100%" stop-color="#2C8FC0"/>
      </linearGradient>
      <linearGradient id="${o}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${i}"/><stop offset="100%" stop-color="#E4BE73"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="520" fill="url(#${r})"/>
    <circle cx="1010" cy="82" r="48" fill="#FFE486" opacity="0.95"/>
    <circle cx="1010" cy="82" r="66" fill="#FFE486" opacity="0.18"/>
    <g class="beach-clouds" fill="#fff" opacity="0.82">
      <ellipse cx="170" cy="76" rx="56" ry="20"/><ellipse cx="214" cy="66" rx="38" ry="24"/><ellipse cx="252" cy="78" rx="44" ry="17"/>
      <ellipse cx="680" cy="54" rx="44" ry="16"/><ellipse cx="716" cy="46" rx="30" ry="19"/><ellipse cx="748" cy="56" rx="34" ry="14"/>
    </g>
    <path d="M0 210 Q300 188 600 212 T1200 206 L1200 520 L0 520 Z" fill="url(#${s})"/>
    <g class="beach-waves" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="0.62">
      <path d="M-40 268 Q40 250 120 268 T280 268 T440 268 T600 268 T760 268 T920 268 T1080 268 T1240 268"/>
      <path d="M-40 312 Q40 294 120 312 T280 312 T440 312 T600 312 T760 312 T920 312 T1080 312 T1240 312" opacity="0.45"/>
    </g>
    <path d="M0 330 Q300 304 600 336 T1200 326 L1200 520 L0 520 Z" fill="url(#${o})"/>
    <path d="M0 342 Q300 318 600 348 T1200 338" fill="none" stroke="#FFF3CE" stroke-width="7" opacity="0.8"/>
    <g fill="#D9AE63" opacity="0.42">
      <circle cx="90" cy="430" r="3"/><circle cx="310" cy="470" r="2.5"/><circle cx="520" cy="410" r="3"/>
      <circle cx="760" cy="455" r="2.5"/><circle cx="980" cy="420" r="3"/><circle cx="1120" cy="476" r="2.5"/>
    </g>
  `,"beach-bg-svg")}function ki(e=0){const t=e%2===0?-1:1;return q("0 0 120 200",`
    <path d="M54 196 Q60 120 ${68+t*12} 58" fill="none" stroke="#9B6B3F" stroke-width="12" stroke-linecap="round"/>
    <path d="M54 196 Q60 120 ${68+t*12} 58" fill="none" stroke="#C79560" stroke-width="6" stroke-linecap="round"/>
    <g fill="#3EA66B">
      <path d="M${68+t*12} 58 Q${20+t*12} 20 ${4+t*12} 60 Q${34+t*12} 44 ${68+t*12} 58 Z"/>
      <path d="M${68+t*12} 58 Q${118+t*12} 20 ${116+t*12} 66 Q${92+t*12} 44 ${68+t*12} 58 Z"/>
      <path d="M${68+t*12} 58 Q${40+t*12} 4 ${30+t*12} 18 Q${54+t*12} 36 ${68+t*12} 58 Z"/>
      <path d="M${68+t*12} 58 Q${100+t*12} 4 ${108+t*12} 20 Q${86+t*12} 38 ${68+t*12} 58 Z"/>
    </g>
    <circle cx="${66+t*12}" cy="64" r="6" fill="#8B5E34"/>
    <circle cx="${78+t*12}" cy="68" r="5" fill="#A97442"/>
  `,"palm-tree-svg")}function Cn(e=!1){return q("0 0 100 60",`
    <ellipse cx="50" cy="34" rx="42" ry="20" fill="${e?"#C79A55":"#F0D08A"}" stroke="#D8B26B" stroke-width="3"/>
    ${e?`<ellipse cx="50" cy="36" rx="27" ry="12" fill="#A97B45"/>
         <path d="M24 40 Q50 54 76 40" fill="none" stroke="#8B6234" stroke-width="3" stroke-linecap="round"/>
         <circle cx="32" cy="26" r="2.5" fill="#EBC985"/><circle cx="68" cy="26" r="2.5" fill="#EBC985"/>`:'<path d="M34 30 Q50 24 66 30" fill="none" stroke="#FFF0C8" stroke-width="3" stroke-linecap="round"/>'}
  `,"sand-pit-svg")}function dr(e){return Ji(e)}const Mn="https://hm.baidu.com/hm.js";let Se="",$i=!1;function An(e){const t="".trim();return/^[a-zA-Z0-9]{6,40}$/.test(t)?(Se=t,!0):(Se="",!1)}function Zt(){if(typeof window>"u")return null;const e=window;return Array.isArray(e._hmt)||(e._hmt=[]),e._hmt}function Sn(){if(!Se||$i||typeof document>"u")return;$i=!0,Zt();const e=document.createElement("script");e.async=!0,e.src=`${Mn}?${Se}`,document.head.appendChild(e)}function z(e){Se&&Zt()?.push(["_trackPageview",e])}function ye(e,t,i,r){if(!Se)return;const s=Zt();if(!s)return;const o=["_trackEvent",e,t];i!==void 0&&o.push(i),r!==void 0&&o.push(r),s.push(o)}function Bn(e){return e===1?5:e===2||e===7?10:e>=3&&e<=8?20:e===9?30:e===10||e===12||e===18?50:e===11||e===13||e===15||e===17?100:e===14?40:e===16?150:e===19?100:200}function Ht(e,t,i=20){const r=Math.max(i,e),s=[],o=[1,-1,2,-2,3,-3,4,-4,5,-5,6,-6];for(const a of o){const l=e+a;l>=1&&l<=r&&!s.includes(l)&&s.push(l)}const n=ze(t,s).slice(0,3);for(let a=1;a<=r&&n.length<3;a+=1)a!==e&&!n.includes(a)&&n.push(a);return ze(t,[e,...n.slice(0,3)])}function Tn(e){const{operandA:t,operandB:i,operator:r,operandC:s,operator2:o,intermediate:n,firstStepExpression:a,secondStepExpression:l,answer:c,knowledgePoint:d}=e;if(d==="mulAddSub100"||d==="mulDiv"||d==="mixSimple"||d==="mix200"){const u=n??0,f=a??`${t} ${r} ${i}`,m=l??`${u} ${o??"+"} ${s??1}`;return{title:"先算乘除小帮手",steps:[`先算乘除：${f} = ${u}`,`再算第二步：${m} = ${c}`],visual:{type:"chain",chain:{steps:[{expression:f,result:u},{expression:m,result:c}]}}}}if(d==="mul6"||d==="mul10")return{title:"乘法小帮手",steps:[`${t} × ${i} 就是 ${i} 个 ${t} 相加`,`一共有 ${c}`],visual:{type:"decompose",parts:[{value:t,label:"每份的数量"},{value:i,label:"有这样的几份"},{value:c,label:"合起来一共"}]}};if(d==="div100")return{title:"除法小帮手",steps:[`${t} ÷ ${i} 就是想：${i} 乘几等于 ${t}`,`因为 ${i} × ${c} = ${t}，所以商是 ${c}`],visual:{type:"decompose",parts:[{value:t,label:"要分的总数"},{value:i,label:"平均分成几份"},{value:c,label:"每份的数量"}]}};if(d==="chain10"||d==="chain20"||d==="chain40"||d==="chain100"){const u=n??(r==="+"?t+i:t-i),f=s??1,m=o??"+";return{title:"一步一步算小帮手",steps:[`先算前两个数：${t} ${r} ${i} = ${u}`,`再算 ${u} ${m} ${f} = ${c}`],visual:{type:"chain",chain:{steps:[{expression:`${t} ${r} ${i}`,result:u},{expression:`${u} ${m} ${f}`,result:c}]}}}}if(d==="add20Carry"){const u=t-t%10+10,f=u-t,m=i-f,v=m===0?`正好凑成 ${c}，答案就是 ${c}`:`${u} 再加剩下的 ${m}，就是 ${c}`;return{title:"凑十法小帮手",steps:[`先把 ${t} 凑成 ${u}，需要从 ${i} 里拿出 ${f} 个`,`${t} 加 ${f} 正好是 ${u}`,v],visual:{type:"tenFrame",frames:{first:t,second:i,label:"先看十位框，再从第二个框里挪一些过来"}}}}if(d==="sub20Borrow"){const u=t-10,f=10-i;return{title:"退位减法小帮手",steps:[`把 ${t} 分成 10 和 ${u}`,`先从 10 里拿走 ${i}，还剩 ${f}`,`${f} 再加 ${u}，就是 ${c}`],visual:{type:"tenFrame",frames:{first:10,second:u,takeAway:i,label:"从满的十格框里拿走要减的数"}}}}if(r==="+")return{title:"数一数小帮手",steps:[`左边有 ${t} 个，右边有 ${i} 个`,"把它们合在一起数一数",`一共是 ${c} 个`],visual:{type:"objects",groups:[{count:t,label:`第一部分 ${t} 个`,tone:"apple"},{count:i,label:`第二部分 ${i} 个`,tone:"ball"}]}};if(d==="sub20NoBorrow"){const u=t%10;return{title:"拆一拆小帮手",steps:[`${t} 的个位是 ${u}，${u} 够减 ${i}`,`十位保持不变，个位用 ${u} 减 ${i}`,`结果是 ${c}`],visual:{type:"decompose",parts:[{value:t,label:"原来的数"},{value:i,label:"拿走的数"},{value:c,label:"剩下的数"}]}}}return{title:"拿走小帮手",steps:[`原来有 ${t} 个`,`拿走 ${i} 个`,`还剩 ${c} 个`],visual:{type:"objects",groups:[{count:t,label:`原来有 ${t} 个`,tone:"carrot"},{count:i,label:`拿走 ${i} 个`,tone:"apple"}]}}}let bi=0;function jn(e){if(e.operandC!==void 0&&e.operator2){const t=[e.operandA,e.operandB,e.operandC];return e.operator==="+"&&e.operator2==="+"?`++${t.slice().sort((i,r)=>i-r).join("-")}`:`${e.operator}${e.operator2}${t.join("-")}`}if(e.operator==="+"||e.operator==="×"){const t=[e.operandA,e.operandB].sort((i,r)=>i-r);return`${e.operator}${t[0]}-${t[1]}`}return`${e.operator}${e.operandA}-${e.operandB}`}function Re(e,t=L,i){const r=zi(e,t,i),s=r.operandC!==void 0&&r.operator2!==void 0,o=s?Me(r.a,r.operator,r.b,r.operator2,r.operandC):null,n=r.intermediate??o?.firstResult??(r.operator==="+"?r.a+r.b:r.operator==="×"?r.a*r.b:r.a-r.b),a=r.answer??o?.answer??n,l=Ht(a,t,Bn(e)),c=Tn({operandA:r.a,operandB:r.b,operator:r.operator,operandC:r.operandC,operator2:r.operator2,intermediate:n,firstStepExpression:r.firstStepExpression??o?.firstExpression,secondStepExpression:r.secondStepExpression??o?.secondExpression,knowledgePoint:r.knowledgePoint,answer:a});bi+=1;const d=s?`${r.a} ${r.operator} ${r.b} ${r.operator2} ${r.operandC}`:`${r.a} ${r.operator} ${r.b}`;return{id:`q${bi}`,operandA:r.a,operandB:r.b,operator:r.operator,operandC:r.operandC,operator2:r.operator2,intermediate:s?n:void 0,expression:d,answer:a,options:l,difficulty:e,knowledgePoint:r.knowledgePoint,hint:c}}function Dn(e,t={}){const i=t.count??5,r=t.rng??L,s=new Set,o=[];for(let n=0;n<i;n+=1){let a;const l=t.alternateAddSub?n%2===0?"-":"+":void 0;for(let c=0;c<300;c+=1){const d=Re(e,r,l),u=jn(d);if(l&&d.operator!==l){c===299&&(a=d,s.add(u));continue}if(!s.has(u)){a=d,s.add(u);break}c===299&&(a=d)}a&&o.push(a)}return o}const Qn={add10:2,sub10:2,add20NoCarry:3,sub20NoBorrow:3,add20Carry:4,sub20Borrow:5,chain10:7,chain20:8,add30:9,sub30:9,add50:10,sub50:10,add100:11,sub100:11,chain40:12,chain100:13,mul6:14,mul10:15,mulAddSub100:16,div100:17,mulDiv:18,mixSimple:19,mix200:20,beachCompare:2,beachSequence:7,beachWord:8,beachFill:9,beachMulConcept:14,beachAverage:17,beachDivision:17,beachLogic:13,beachMultiStep:20,beachChainMix:20,jungleCompare:2,jungleSequence:7,jungleWord:8,jungleFill:9,jungleLogic:13,jungleMultiStep:20,jungleChainMix:20,jungleMulConcept:14,jungleAverage:17,jungleDivision:17};function Rn(e,t){const i=Qn[e],r=L,s=[];let o=0;for(;s.length<t&&o<4e3;){o+=1;const n=Re(i,r);n.knowledgePoint===e&&!s.some(a=>a.expression===n.expression)&&s.push(n)}for(;s.length<t;)s.push(Re(i,r));return s}class In{constructor(){p(this,"handlers",new Map)}on(t,i){const r=this.handlers.get(t)??new Set;return r.add(i),this.handlers.set(t,r),()=>{r.delete(i)}}emit(t,i){const r=this.handlers.get(t);if(r)for(const s of r)s(i)}clear(){this.handlers.clear()}}const Nn={MENU:["LEVEL_SELECT","REPORT","CHEST_OPEN","WARDROBE","STYLE_SELECT","FRUIT_SHOP","BEACH_HUB","JUNGLE_HUB"],LEVEL_SELECT:["MENU","QUESTION","REPORT"],QUESTION:["WRONG_FEEDBACK","TIMEOUT_FEEDBACK","HINT","CORRECT_ANIMATION","PAUSED","MENU","LEVEL_SELECT","RESULT"],WRONG_FEEDBACK:["QUESTION","HINT","QUESTION_SKIPPED","MENU","LEVEL_SELECT","PAUSED"],QUESTION_SKIPPED:["QUESTION","REWARD_COMMIT","MENU","LEVEL_SELECT"],TIMEOUT_FEEDBACK:["QUESTION","REWARD_COMMIT","MENU","LEVEL_SELECT"],HINT:["QUESTION","CORRECT_ANIMATION","QUESTION_SKIPPED","MENU","LEVEL_SELECT","PAUSED"],CORRECT_ANIMATION:["QUESTION","REWARD_COMMIT","MENU"],PAUSED:["QUESTION","MENU"],REWARD_COMMIT:["RESULT","MENU"],RESULT:["QUESTION","LEVEL_SELECT","MENU","REPORT","CHEST_OPEN","BEACH_DIG","BEACH_HUB","JUNGLE_EXPLORE","JUNGLE_HUB","JUNGLE_LEVELS"],CHEST_OPEN:["RESULT","MENU"],WARDROBE:["MENU"],STYLE_SELECT:["MENU"],FRUIT_SHOP:["FRUIT_EATING","MENU"],FRUIT_EATING:["FRUIT_SHOP","MENU"],REPORT:["MENU","LEVEL_SELECT","QUESTION"],BEACH_HUB:["MENU","BEACH_LEVELS","BEACH_DIG","BEACH_COLLECTION","QUESTION","REGION_COMPLETE"],BEACH_LEVELS:["BEACH_HUB","QUESTION","MENU"],BEACH_DIG:["BEACH_HUB","BEACH_LEVELS","BEACH_COLLECTION","PIT_CONFIRM","DIGGING","QUESTION","MENU","TREASURE_REVEAL"],PIT_CONFIRM:["BEACH_DIG","DIGGING","BEACH_HUB"],DIGGING:["TREASURE_REVEAL","BEACH_DIG","BEACH_HUB"],TREASURE_REVEAL:["BEACH_DIG","BEACH_HUB","REGION_COMPLETE","MENU"],REGION_COMPLETE:["BEACH_HUB","MENU"],BEACH_COLLECTION:["BEACH_HUB","BEACH_DIG","MENU"],JUNGLE_HUB:["MENU","JUNGLE_LEVELS","JUNGLE_EXPLORE","JUNGLE_COLLECTION","JUNGLE_JOURNAL","QUESTION"],JUNGLE_LEVELS:["JUNGLE_HUB","QUESTION","MENU"],JUNGLE_EXPLORE:["JUNGLE_HUB","JUNGLE_LEVELS","JUNGLE_COLLECTION","SPOT_CONFIRM","EXPLORING","QUESTION","MENU","EXPLORE_REVEAL"],SPOT_CONFIRM:["JUNGLE_EXPLORE","EXPLORING","JUNGLE_HUB"],EXPLORING:["EXPLORE_REVEAL","JUNGLE_EXPLORE","JUNGLE_HUB"],EXPLORE_REVEAL:["JUNGLE_EXPLORE","JUNGLE_HUB","MENU"],JUNGLE_COLLECTION:["JUNGLE_HUB","JUNGLE_EXPLORE","MENU"],JUNGLE_JOURNAL:["JUNGLE_HUB","MENU"]};class Pn{constructor(t="MENU"){p(this,"current");p(this,"listeners",new Set);p(this,"timers",new Set);this.current=t}get state(){return this.current}canTransition(t){return Nn[this.current].includes(t)}transition(t){if(t===this.current)return!0;if(!this.canTransition(t))return!1;const i=this.current;this.clearTimers(),this.current=t;for(const r of this.listeners)r(t,i);return!0}onTransition(t){return this.listeners.add(t),()=>this.listeners.delete(t)}schedule(t,i){const r=window.setTimeout(()=>{this.timers.delete(r),t()},i);return this.timers.add(r),r}cancel(t){window.clearTimeout(t),this.timers.delete(t)}clearTimers(){for(const t of this.timers)window.clearTimeout(t);this.timers.clear()}dispose(){this.clearTimers(),this.listeners.clear()}}class On{constructor(t,i,r){p(this,"container");p(this,"stoneCount");p(this,"reducedMotion");p(this,"outfit");p(this,"style");p(this,"tint");p(this,"cheeringAnimals");p(this,"rabbitEl",null);p(this,"chestEl",null);p(this,"animalsEl",null);p(this,"particles",[]);p(this,"currentStep",0);this.container=t,this.stoneCount=i,this.reducedMotion=r.reducedMotion,this.outfit=r.outfit,this.style=r.style,this.tint=r.tint,this.cheeringAnimals=r.cheeringAnimals,this.render()}layoutAnimals(){if(!this.animalsEl)return;const t=Array.from(this.animalsEl.querySelectorAll(".scene-animal")),i=t.length>3;t.forEach((r,s)=>{i?(r.style.left=`${2+s%10*9.4+(s>=10?4.7:0)}%`,r.style.right="auto",r.style.bottom=`${s<10?3:16}%`,r.style.width="clamp(24px, 2.8vw, 38px)",r.style.animationDelay=`${s%5*.2}s`):(r.style.left="",r.style.right="",r.style.bottom="",r.style.width="",r.style.animationDelay="")})}stoneLeft(t){return 18+t/(this.stoneCount+1)*64}background(){return`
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
    `}render(){const t=Array.from({length:this.stoneCount},(r,s)=>`<div class="scene-stone stone-${s}" style="left:${this.stoneLeft(s+1)}%">${vn(s)}</div>`).join(""),i=this.cheeringAnimals.map((r,s)=>`
      <div class="scene-animal animal-slot-${s}">${Ae(r,s%2===0?"flower":"star")}</div>
    `).join("");this.container.innerHTML=`
      ${this.background()}
      <div class="scene-trees scene-trees-left">${["0","1","2"].map(r=>`<div class="tree-slot">${Fe(Number(r))}</div>`).join("")}</div>
      <div class="scene-trees scene-trees-right">${["1","0","2"].map(r=>`<div class="tree-slot">${Fe(Number(r))}</div>`).join("")}</div>
      <div class="scene-flowers">${["#FF8FA3","#FFD166","#B388FF","#FF8FA3"].map(r=>`<div class="flower-slot">${Xe(r)}</div>`).join("")}</div>
      <div class="scene-animals">${i}</div>
      ${t}
      <div class="scene-chest">${ne(!1)}</div>
      <div class="scene-rabbit" style="left:7%">${ge("idle",this.outfit,this.style,this.tint)}</div>
    `,this.rabbitEl=this.container.querySelector(".scene-rabbit"),this.chestEl=this.container.querySelector(".scene-chest"),this.animalsEl=this.container.querySelector(".scene-animals"),this.layoutAnimals(),this.container.classList.toggle("reduced-motion",this.reducedMotion)}setRabbitMood(t){this.rabbitEl&&(this.rabbitEl.innerHTML=ge(t,this.outfit,this.style,this.tint))}addAnimal(t){if(!this.animalsEl)return;const i=Array.from(this.animalsEl.querySelectorAll(".scene-animal"));i.length>=me&&i[0].remove();const r=document.createElement("div");r.className="scene-animal is-entering",r.innerHTML=Ae(t,"star"),r.addEventListener("animationend",()=>r.classList.remove("is-entering"),{once:!0}),this.animalsEl.appendChild(r),this.layoutAnimals()}async jumpTo(t){const i=this.rabbitEl;if(!i)return;const r=t===this.stoneCount+1?88:this.stoneLeft(t),s=this.currentStep===0?7:this.currentStep===this.stoneCount+1?88:this.stoneLeft(this.currentStep),o=(r-s)/100*this.container.clientWidth;if(this.currentStep=t,this.reducedMotion||Math.abs(o)<2){i.style.left=`${r}%`;return}this.setRabbitMood("jump");const n=[{transform:"translate(0, 0) rotate(0deg)"},{transform:`translate(${o*.35}px, -72px) rotate(-8deg)`,offset:.3},{transform:`translate(${o*.55}px, -96px) rotate(0deg)`,offset:.52},{transform:`translate(${o*.8}px, -62px) rotate(8deg)`,offset:.78},{transform:`translate(${o}px, 0) rotate(0deg)`}];await i.animate(n,{duration:700,easing:"ease-in-out"}).finished.catch(()=>{}),i.style.left=`${r}%`,this.setRabbitMood("idle")}openChest(){this.chestEl&&(this.chestEl.innerHTML=ne(!0),this.chestEl.classList.add("is-open"))}celebrate(){const t=this.reducedMotion?6:22;for(let i=0;i<t;i+=1){const r=document.createElement("div");r.className="celebration-particle",r.innerHTML=F(!0),r.style.left=`${60+Math.random()*32}%`,r.style.top=`${30+Math.random()*28}%`,r.style.setProperty("--dx",`${(Math.random()-.5)*320}px`),r.style.setProperty("--dy",`${-80-Math.random()*160}px`),r.style.animationDelay=`${Math.random()*.35}s`,this.container.appendChild(r),this.particles.push(r)}}async onCorrect(t){await this.jumpTo(t)}async onFinish(t){this.setRabbitMood("happy"),await this.jumpTo(t+1),this.openChest(),this.celebrate()}dispose(){for(const t of this.particles)t.remove();this.particles=[],this.rabbitEl&&this.rabbitEl.getAnimations().forEach(t=>t.cancel()),this.rabbitEl=null,this.chestEl=null,this.animalsEl=null}}class qn{constructor(t,i,r){p(this,"container");p(this,"questionCount");p(this,"reducedMotion");p(this,"outfit");p(this,"style");p(this,"tint");p(this,"cheeringAnimals");p(this,"rabbitEl",null);p(this,"chestEl",null);p(this,"animalsEl",null);p(this,"particles",[]);p(this,"currentStep",0);this.container=t,this.questionCount=i,this.reducedMotion=r.reducedMotion,this.outfit=r.outfit,this.style=r.style,this.tint=r.tint,this.cheeringAnimals=r.cheeringAnimals,this.render()}targetLeft(t){return t>this.questionCount?82:Math.min(78,12+t*(66/Math.max(1,this.questionCount)))}render(){this.container.classList.add("beach-scene"),this.container.classList.toggle("reduced-motion",this.reducedMotion),this.container.innerHTML=`
      ${Ln()}
      <div class="beach-palm beach-palm-left">${ki(0)}</div>
      <div class="beach-palm beach-palm-right">${ki(1)}</div>
      <div class="beach-title-badge">🏖️ 沙滩挖宝</div>
      <div class="beach-animals"></div>
      <div class="beach-rabbit scene-rabbit">${ge("idle",this.outfit,this.style,this.tint)}</div>
      <div class="beach-rabbit-shovel">🪏</div>
      <div class="beach-chest">${ne(!1)}</div>
      <div class="beach-flag">宝藏就在前面！</div>
    `,this.rabbitEl=this.container.querySelector(".beach-rabbit"),this.chestEl=this.container.querySelector(".beach-chest"),this.animalsEl=this.container.querySelector(".beach-animals");for(const t of this.cheeringAnimals)this.appendAnimal(t,!1)}appendAnimal(t,i){if(!this.animalsEl)return;this.animalsEl.children.length>=me&&this.animalsEl.firstElementChild?.remove();const r=document.createElement("div");r.className=`scene-animal${i?" is-entering":""}`,r.style.left=`${8+this.animalsEl.children.length*9%84}%`,r.innerHTML=Ae(t,"star"),i&&r.addEventListener("animationend",()=>r.classList.remove("is-entering"),{once:!0}),this.animalsEl.appendChild(r)}addAnimal(t){this.appendAnimal(t,!0)}setRabbitMood(t){this.rabbitEl&&(this.rabbitEl.innerHTML=ge(t,this.outfit,this.style,this.tint))}async onCorrect(t){const i=this.rabbitEl;if(!i)return;const r=this.targetLeft(t),s=this.targetLeft(this.currentStep),o=(r-s)/100*this.container.clientWidth;if(this.currentStep=t,i.style.left=`${r}%`,this.reducedMotion||Math.abs(o)<2)return;this.setRabbitMood("jump");const n=this.container.querySelector(".beach-rabbit-shovel");n?.classList.add("is-digging"),await i.animate([{transform:"translateY(0) rotate(0deg)"},{transform:`translate(${o*.4}px, -34px) rotate(-8deg)`,offset:.4},{transform:`translate(${o*.7}px, -48px) rotate(6deg)`,offset:.7},{transform:`translate(${o}px, 0) rotate(0deg)`}],{duration:620,easing:"ease-in-out"}).finished.catch(()=>{}),n?.classList.remove("is-digging"),this.setRabbitMood("idle")}async onFinish(t){this.setRabbitMood("happy"),await this.onCorrect(t+1),this.chestEl&&(this.chestEl.innerHTML=ne(!0),this.chestEl.classList.add("is-open")),this.celebrate()}celebrate(){const t=this.reducedMotion?6:18;for(let i=0;i<t;i+=1){const r=document.createElement("div");r.className="beach-particle",r.innerHTML=F(!0),r.style.left=`${50+Math.random()*40}%`,r.style.top=`${30+Math.random()*25}%`,r.style.setProperty("--dx",`${(Math.random()-.5)*260}px`),r.style.setProperty("--dy",`${-70-Math.random()*140}px`),r.style.animationDelay=`${Math.random()*.3}s`,r.addEventListener("animationend",()=>r.remove(),{once:!0}),this.container.appendChild(r),this.particles.push(r)}}dispose(){for(const t of this.particles)t.remove();this.particles=[],this.rabbitEl&&this.rabbitEl.getAnimations().forEach(t=>t.cancel()),this.rabbitEl=null,this.chestEl=null,this.animalsEl=null}}const Wt="http://www.w3.org/2000/svg";let wi=0;function w(e){return wi+=1,`${e}${wi}`}function k(e,t="0 0 80 80"){return`<svg xmlns="${Wt}" viewBox="${t}" class="treasure-svg" aria-hidden="true">${e}</svg>`}const $='<ellipse cx="40" cy="70" rx="24" ry="5" fill="#000" opacity=".08"/>';function C(e,t){return`<linearGradient id="${e}" x1="0" y1="0" x2="0.3" y2="1">${t.map(([i,r])=>`<stop offset="${i}" stop-color="${r}"/>`).join("")}</linearGradient>`}function ce(e,t){return`<radialGradient id="${e}" cx="34%" cy="28%" r="72%">${t.map(([i,r])=>`<stop offset="${i}" stop-color="${r}"/>`).join("")}</radialGradient>`}const R=(e=8,t=4,i=30,r=28,s=-32)=>`<ellipse cx="${i}" cy="${r}" rx="${e}" ry="${t}" fill="#fff" opacity=".75" transform="rotate(${s} ${i} ${r})"/>`;function We(e,t){const i=w("jg");return k(`<defs>${C(i,e)}</defs>${$}
    <path d="M40 8 L70 34 L40 72 L10 34 Z" fill="url(#${i})" stroke="${t}" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M10 34 L70 34 M40 8 L26 34 L40 72 L54 34 Z" fill="none" stroke="${t}" stroke-width="1.4" opacity=".55"/>
    <path d="M26 34 L40 8 L54 34" fill="#fff" opacity=".12"/>
    ${R(7,3.5,30,26,-40)}`)}function se(e,t,i=""){const r=w("jo");return k(`<defs>${ce(r,e)}</defs>${$}
    <circle cx="40" cy="42" r="28" fill="url(#${r})" stroke="${t}" stroke-width="2.2"/>
    <circle cx="40" cy="42" r="28" fill="none" stroke="#fff" stroke-width="2" opacity=".35"/>
    ${i}${R(10,5,29,29,-35)}`)}function vi(e,t){const i=w("jl");return k(`<defs>${C(i,e)}</defs>${$}
    <path d="M40 12 C18 24 16 52 40 68 C64 52 62 24 40 12 Z" fill="url(#${i})" stroke="${t}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M40 14 L40 66 M40 30 L28 40 M40 30 L52 40 M40 46 L30 54 M40 46 L50 54" fill="none" stroke="${t}" stroke-width="1.6" opacity=".6"/>
    ${R(6,3,32,26,-45)}`)}function Je(e,t,i){const r=w("jd");return k(`<defs>${C(r,e)}</defs>${$}
    <circle cx="40" cy="40" r="30" fill="${t}"/>
    <circle cx="40" cy="40" r="28" fill="url(#${r})" stroke="${t}" stroke-width="2"/>
    <circle cx="40" cy="40" r="22" fill="none" stroke="${t}" stroke-width="2.5" opacity=".7"/>
    ${i}${R(11,5,28,25,-35)}`)}function _n(e,t){const i=w("jc");return k(`<defs>${C(i,e)}</defs>${$}
    <path d="M14 58 L12 24 L28 38 L40 16 L52 38 L68 24 L66 58 Z" fill="url(#${i})" stroke="${t}" stroke-width="2.5" stroke-linejoin="round"/>
    <rect x="14" y="56" width="52" height="10" rx="3" fill="url(#${i})" stroke="${t}" stroke-width="2"/>
    <circle cx="40" cy="34" r="4" fill="#fff" opacity=".5"/>
    <circle cx="20" cy="30" r="2.6" fill="#fff" opacity=".5"/><circle cx="60" cy="30" r="2.6" fill="#fff" opacity=".5"/>
    ${R(7,3,30,26,-40)}`)}function ur(e,t,i){const r=w("jm");return k(`<defs>${C(r,e)}</defs>${$}
    <rect x="33" y="42" width="14" height="24" rx="6" fill="#F3E3C8" stroke="#C9A878" stroke-width="2"/>
    <path d="M10 44 Q12 12 40 12 Q68 12 70 44 Z" fill="url(#${r})" stroke="${t}" stroke-width="2.4" stroke-linejoin="round"/>
    ${i}${R(9,4,28,24,-35)}`)}function Ve(e,t){const i=w("jf");return k(`<defs>${C(i,e)}</defs>${$}
    <path d="M40 70 C18 54 22 24 44 8 C40 30 58 34 54 54 C52 62 46 66 40 70 Z" fill="url(#${i})" stroke="${t}" stroke-width="2.3" stroke-linejoin="round"/>
    <path d="M40 66 C34 46 42 26 44 12" fill="none" stroke="${t}" stroke-width="1.6" opacity=".55"/>
    ${R(6,3,34,24,-45)}`)}function te(e,t,i){const r=w("jt");return k(`<defs>${C(r,e)}</defs>${$}
    <path d="M18 16 L62 16 L66 62 L14 62 Z" fill="url(#${r})" stroke="${t}" stroke-width="2.5" stroke-linejoin="round"/>
    ${i}${R(7,3,28,24,-40)}`)}function Gn(e,t){const i=w("jk");return k(`<defs>${C(i,e)}</defs>${$}
    <g transform="rotate(-42 40 40)">
      <circle cx="27" cy="27" r="14" fill="none" stroke="${t}" stroke-width="11"/>
      <circle cx="27" cy="27" r="14" fill="none" stroke="url(#${i})" stroke-width="8"/>
      <circle cx="27" cy="27" r="5" fill="#fff" opacity=".4"/>
      <rect x="34" y="22" width="34" height="10" rx="3" fill="url(#${i})" stroke="${t}" stroke-width="1.5"/>
      <path d="M60 32 L60 46 L53 46 L53 39 L46 39 L46 32 Z" fill="url(#${i})" stroke="${t}" stroke-width="1.5" stroke-linejoin="round"/>
    </g>`)}function xi(e,t,i){const r=w("jv"),s=i?`<path d="M40 12 Q42 20 44 24 Q62 34 62 54 Q62 62 40 62 Q18 62 18 54 Q18 34 36 24 Q38 20 40 12 Z" fill="url(#${r})" stroke="${t}" stroke-width="2.4"/>`:`<path d="M22 18 L58 18 L54 46 Q52 60 40 60 Q28 60 26 46 Z" fill="url(#${r})" stroke="${t}" stroke-width="2.4"/><rect x="36" y="60" width="8" height="6" fill="url(#${r})" stroke="${t}" stroke-width="1.5"/><ellipse cx="40" cy="60" rx="16" ry="4" fill="url(#${r})" stroke="${t}" stroke-width="1.5"/>`;return k(`<defs>${C(r,e)}</defs>${$}${s}${R(8,4,30,30,-35)}`)}function Rt(e){switch(e){case"magicLeaf":return vi([[0,"#DFF7C4"],[.5,"#8FD95E"],[1,"#3E9E3A"]],"#2E7D32");case"glowMushroom":return ur([[0,"#FFF3A6"],[.5,"#F5C542"],[1,"#D98B1F"]],"#B96E12",'<circle cx="30" cy="30" r="4" fill="#FFF9D8"/><circle cx="52" cy="28" r="3" fill="#FFF9D8"/><circle cx="42" cy="22" r="2.5" fill="#FFF9D8"/>');case"goldFlower":return se([[0,"#FFF6C0"],[.6,"#FFD23F"],[1,"#E19A0C"]],"#B87408",'<g fill="#FFE07A" stroke="#D89A12" stroke-width="1"><ellipse cx="40" cy="20" rx="7" ry="12"/><ellipse cx="40" cy="64" rx="7" ry="12"/><ellipse cx="20" cy="42" rx="12" ry="7"/><ellipse cx="60" cy="42" rx="12" ry="7"/></g>');case"butterfly":{const t=w("jbu");return k(`<defs>${C(t,[[0,"#FFD9F2"],[.5,"#C48AF0"],[1,"#7B4FC7"]])}</defs>${$}
        <path d="M40 40 Q10 8 18 34 Q8 54 38 44 Z" fill="url(#${t})" stroke="#7B4FC7" stroke-width="2"/>
        <path d="M40 40 Q70 8 62 34 Q72 54 42 44 Z" fill="url(#${t})" stroke="#7B4FC7" stroke-width="2"/>
        <ellipse cx="40" cy="42" rx="4" ry="16" fill="#5E3EA0"/><path d="M38 28 L28 16 M42 28 L52 16" stroke="#5E3EA0" stroke-width="2" stroke-linecap="round"/>
        ${R(5,3,30,30,-40)}`)}case"forestCrystal":return We([[0,"#C9FFD9"],[.5,"#4FD18A"],[1,"#1E9E6B"]],"#127A52");case"goldenAcorn":return se([[0,"#FFF0B8"],[.6,"#F2B73C"],[1,"#C88115"]],"#9B6210",'<path d="M20 32 Q40 18 60 32 L58 40 Q40 30 22 40 Z" fill="#8B5A2B" stroke="#6E421C" stroke-width="2"/>');case"dewDrop":return se([[0,"#FFFFFF"],[.5,"#CDEEFF"],[1,"#7FC4E8"]],"#4E9BC7",'<path d="M40 16 Q30 34 30 46 A10 10 0 0 0 50 46 Q50 34 40 16 Z" fill="#EAF8FF" opacity=".5"/>');case"luckyFourLeaf":return k(`<defs>${C(w("j4"),[[0,"#D6F5B8"],[.5,"#6FC63F"],[1,"#2E8B2E"]])}</defs>${$}
      <g fill="#63BE3C" stroke="#2E8B2E" stroke-width="2"><path d="M40 40 Q20 20 34 12 Q44 18 40 40"/><path d="M40 40 Q60 20 46 12 Q36 18 40 40"/><path d="M40 40 Q20 60 34 68 Q44 62 40 40"/><path d="M40 40 Q60 60 46 68 Q36 62 40 40"/></g>
      <circle cx="40" cy="40" r="4" fill="#FFE07A"/>${R(6,3,32,28,-45)}`);case"sunOrchid":return se([[0,"#FFE9F6"],[.5,"#F7A7D8"],[1,"#D45EAC"]],"#A83E86",'<g fill="#FFD9EF" stroke="#D45EAC" stroke-width="1"><ellipse cx="40" cy="18" rx="8" ry="13"/><ellipse cx="40" cy="66" rx="8" ry="13"/><ellipse cx="18" cy="42" rx="13" ry="8"/><ellipse cx="62" cy="42" rx="13" ry="8"/></g>');case"fireflyJar":{const t=w("jj");return k(`<defs>${C(t,[[0,"#E8FFF0"],[.5,"#A9E7C0"],[1,"#5FB98A"]])}</defs>${$}
        <rect x="22" y="24" width="36" height="42" rx="8" fill="url(#${t})" stroke="#3E8E68" stroke-width="2.4" opacity=".75"/>
        <rect x="26" y="16" width="28" height="9" rx="3" fill="#9C6B3F" stroke="#6E4522" stroke-width="2"/>
        <g fill="#FFF59A"><circle cx="34" cy="38" r="4"/><circle cx="48" cy="46" r="5"/><circle cx="38" cy="56" r="3.5"/></g>
        ${R(7,4,30,32,-35)}`)}case"rainbowFeather":return Ve([[0,"#FFD9E8"],[.4,"#C9A0F0"],[.7,"#8FD6F5"],[1,"#5AA0D8"]],"#6A4FA8");case"auroraFeather":return Ve([[0,"#D9FFF4"],[.4,"#7BF0D0"],[.7,"#8FA8F5"],[1,"#5A6FD8"]],"#3E7E9E");case"ancientNut":return se([[0,"#F0E0BE"],[.6,"#C9A066"],[1,"#906A38"]],"#6E4C25",'<path d="M40 20 Q34 40 40 62 M40 20 Q46 40 40 62" fill="none" stroke="#8B6234" stroke-width="2"/>');case"vineBracelet":{const t=w("jvb");return k(`<defs>${C(t,[[0,"#D8F0B8"],[.5,"#79B84A"],[1,"#3E7D2E"]])}</defs>${$}
        <circle cx="40" cy="42" r="24" fill="none" stroke="url(#${t})" stroke-width="10"/>
        <circle cx="40" cy="42" r="24" fill="none" stroke="#2E6B22" stroke-width="2" opacity=".5"/>
        <g fill="#FF9DC6"><circle cx="40" cy="18" r="4"/><circle cx="62" cy="42" r="4"/></g>${R(6,3,30,28,-40)}`)}case"mossGem":return We([[0,"#E6F5C9"],[.5,"#9BC65E"],[1,"#4E7D3A"]],"#3B6229");case"silverPetal":return vi([[0,"#FFFFFF"],[.5,"#E3EAF2"],[1,"#AEBCCB"]],"#8C9AAA");case"tigerEye":return se([[0,"#FFE9A8"],[.5,"#D98B28"],[1,"#8A4A12"]],"#6E3A0E",'<path d="M28 42 Q40 30 52 42 Q40 54 28 42 Z" fill="#3A2412" opacity=".7"/>');case"waterDropGem":return We([[0,"#D9F5FF"],[.5,"#5FC4EE"],[1,"#1F7FB8"]],"#146A9E");case"jadeLotus":return k(`<defs>${C(w("jl1"),[[0,"#D8FFE8"],[.5,"#66D6A0"],[1,"#1E9E6B"]])}</defs>${$}
      <g fill="#5FD09A" stroke="#1E8E5E" stroke-width="2"><path d="M40 60 Q22 46 30 26 Q40 34 40 60"/><path d="M40 60 Q58 46 50 26 Q40 34 40 60"/><path d="M40 58 Q40 30 40 22 Q50 40 40 58"/></g>
      <circle cx="40" cy="40" r="5" fill="#FFF4B8"/>${R(6,3,32,30,-45)}`);case"phoenixFeather":return Ve([[0,"#FFF3B0"],[.45,"#FFB43F"],[.75,"#F0662E"],[1,"#C73422"]],"#A82818");case"goldenSun":return Je([[0,"#FFF6BF"],[.5,"#FFD23F"],[1,"#E59409"]],"#B87508",'<g stroke="#FFF3B8" stroke-width="3" stroke-linecap="round"><path d="M40 26 L40 16 M40 64 L40 54 M26 40 L16 40 M64 40 L54 40 M30 30 L23 23 M50 50 L57 57 M50 30 L57 23 M30 50 L23 57"/></g>');case"crystalSkull":return te([[0,"#F0F8FF"],[.5,"#BFD8EE"],[1,"#7E9CBB"]],"#5E7A99",'<circle cx="30" cy="36" r="5" fill="#5E7A99"/><circle cx="50" cy="36" r="5" fill="#5E7A99"/><path d="M32 50 L48 50 M40 44 L40 52" stroke="#5E7A99" stroke-width="2.5"/>');case"sacredFigurine":return te([[0,"#F5E6C8"],[.5,"#CBAE7A"],[1,"#8F6E42"]],"#6E5230",'<circle cx="40" cy="30" r="8" fill="#B28F5C"/><path d="M30 56 Q40 40 50 56 Z" fill="#B28F5C"/>');case"eternalFlame":return Ve([[0,"#FFF6C0"],[.4,"#FFB832"],[.75,"#FF6A1E"],[1,"#D3331A"]],"#A82810");case"ancientMask":return te([[0,"#E8D6A8"],[.5,"#B8955A"],[1,"#7A5A2E"]],"#5E4322",'<path d="M26 32 L36 34 M54 32 L44 34" stroke="#4A3420" stroke-width="3" stroke-linecap="round"/><path d="M30 48 Q40 56 50 48" fill="none" stroke="#4A3420" stroke-width="2.5"/>');case"templeKey":return Gn([[0,"#FFF0B8"],[.5,"#D9A83C"],[1,"#9B6A18"]],"#795212");case"forestCrown":return _n([[0,"#D8FFD0"],[.5,"#6FC649"],[1,"#2E8B2E"]],"#1F6B1F");case"runeTablet":return te([[0,"#E4D8B8"],[.5,"#B8A272"],[1,"#827048"]],"#61543A",'<path d="M30 28 L50 28 M40 28 L40 52 M30 52 L50 52 M30 40 L50 40" stroke="#6E5C3A" stroke-width="2.5"/>');case"goldChalice":return xi([[0,"#FFF4B8"],[.5,"#F2C23F"],[1,"#C98612"]],"#9B6510",!1);case"jadeIdol":return te([[0,"#D8FFE0"],[.5,"#5FC98A"],[1,"#1E8E5A"]],"#146B42",'<circle cx="40" cy="30" r="7" fill="#3EAE74"/><path d="M28 56 Q40 38 52 56 Z" fill="#3EAE74"/>');case"stoneTotem":return te([[0,"#E0D6C0"],[.5,"#A99A78"],[1,"#75674A"]],"#574B34",'<circle cx="40" cy="28" r="6" fill="#7E6E4E"/><path d="M28 44 L52 44 M28 52 L52 52" stroke="#7E6E4E" stroke-width="3"/>');case"sunDisc":return Je([[0,"#FFF3B0"],[.5,"#F5C233"],[1,"#C1800C"]],"#96600A",'<circle cx="40" cy="40" r="12" fill="#FFF0A8" opacity=".7"/><g stroke="#FFF0A8" stroke-width="2.5" stroke-linecap="round"><path d="M40 24 L40 18 M40 62 L40 56 M24 40 L18 40 M62 40 L56 40"/></g>');case"serpentRing":{const t=w("jsr");return k(`<defs>${C(t,[[0,"#D8FFD0"],[.5,"#63B84A"],[1,"#2E7D2E"]])}</defs>${$}
        <circle cx="40" cy="42" r="22" fill="none" stroke="url(#${t})" stroke-width="9"/>
        <path d="M40 20 Q50 26 44 34" fill="none" stroke="#2E7D2E" stroke-width="2"/><circle cx="44" cy="34" r="3" fill="#FFD23F"/>${R(6,3,30,28,-40)}`)}case"goldenBell":return xi([[0,"#FFF6C0"],[.5,"#F2C23F"],[1,"#C1830F"]],"#97600B",!0);case"scarab":return se([[0,"#C8FFF0"],[.5,"#3FC2A8"],[1,"#1E7A8E"]],"#145C6E",'<path d="M40 20 L40 64 M28 34 Q40 26 52 34" fill="none" stroke="#0E4E5E" stroke-width="2.5"/>');case"moonStone":return se([[0,"#FFFFFF"],[.5,"#D8DCF5"],[1,"#949CC8"]],"#6E76A8",'<path d="M34 30 A14 14 0 0 0 34 54 A12 12 0 0 1 34 30 Z" fill="#fff" opacity=".6"/>');case"obsidianBlade":return te([[0,"#5B6470"],[.5,"#2E3540"],[1,"#12161E"]],"#0A0D12",'<path d="M40 18 L46 54 L40 64 L34 54 Z" fill="#8A94A4" opacity=".5"/>');case"emeraldEye":return se([[0,"#D8FFE0"],[.5,"#3FD68A"],[1,"#128A5A"]],"#0A6E46",'<ellipse cx="40" cy="42" rx="10" ry="14" fill="#0E5E42" opacity=".6"/><circle cx="40" cy="42" r="4" fill="#0A3E2E"/>');case"lostCompass":return Je([[0,"#F0E4C0"],[.5,"#C4A15E"],[1,"#886A34"]],"#63502A",'<path d="M40 24 L46 40 L40 56 L34 40 Z" fill="#C4412E"/><path d="M40 24 L34 40 L40 56" fill="#F5F0DC"/>');case"sphinxAmulet":return te([[0,"#F5E2B0"],[.5,"#D4A844"],[1,"#96701C"]],"#6E5010",'<path d="M40 24 Q30 40 40 58 Q50 40 40 24 Z" fill="#B98C2E"/><circle cx="40" cy="38" r="4" fill="#FFF3B8"/>');case"royalScepter":{const t=w("jrs");return k(`<defs>${C(t,[[0,"#FFF6C0"],[.5,"#F2C23F"],[1,"#C1830F"]])}</defs>${$}
        <rect x="37" y="34" width="6" height="34" rx="2" fill="url(#${t})" stroke="#97600B" stroke-width="1.5"/>
        <path d="M40 8 L52 22 L40 36 L28 22 Z" fill="url(#${t})" stroke="#97600B" stroke-width="2"/>
        <circle cx="40" cy="22" r="4" fill="#FFF3B8"/>${R(5,3,34,18,-40)}`)}case"templeCoin":return Je([[0,"#F0E0B0"],[.5,"#C9A355"],[1,"#8E6A2E"]],"#6E5020",'<path d="M40 28 L44 38 L54 38 L46 45 L49 55 L40 49 L31 55 L34 45 L26 38 L36 38 Z" fill="#F5E6B8"/>');default:return We([[0,"#D8FFE0"],[.5,"#66D6A0"],[1,"#1E9E6B"]],"#127A52")}}function hr(e){const t=(i,r,s,o)=>{const n=w("ja");return k(`<defs>${ce(n,[[0,"#FFFFFF"],[.5,i],[1,r]])}</defs>${$}
      ${s}
      <ellipse cx="40" cy="44" rx="26" ry="25" fill="url(#${n})" stroke="${r}" stroke-width="2.2"/>
      ${o}
      <circle cx="31" cy="42" r="3.2" fill="#3A2E2A"/><circle cx="49" cy="42" r="3.2" fill="#3A2E2A"/>
      <circle cx="32" cy="41" r="1" fill="#fff"/><circle cx="50" cy="41" r="1" fill="#fff"/>
      <path d="M36 52 Q40 56 44 52" fill="none" stroke="#7A4A3A" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="26" cy="50" rx="4" ry="2.5" fill="#FF9EAE" opacity=".6"/><ellipse cx="54" cy="50" rx="4" ry="2.5" fill="#FF9EAE" opacity=".6"/>`)};switch(e){case"monkey":return t("#C68A5A","#9A633A",'<circle cx="20" cy="30" r="10" fill="#B87C4C" stroke="#8A5733" stroke-width="2"/><circle cx="60" cy="30" r="10" fill="#B87C4C" stroke="#8A5733" stroke-width="2"/>','<ellipse cx="40" cy="52" rx="15" ry="12" fill="#F0D2AC" stroke="#C9A878" stroke-width="1.5"/>');case"tiger":return t("#F7B23C","#D98B1E",'<circle cx="22" cy="24" r="9" fill="#F5A623" stroke="#C97A12" stroke-width="2"/><circle cx="58" cy="24" r="9" fill="#F5A623" stroke="#C97A12" stroke-width="2"/>','<path d="M34 22 L32 30 M40 20 L40 28 M46 22 L48 30 M22 44 L28 46 M58 44 L52 46" stroke="#7A4A18" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="40" cy="52" rx="14" ry="11" fill="#FFF0D0"/>');case"elephant":{const i=w("je");return k(`<defs>${ce(i,[[0,"#FFFFFF"],[.5,"#AEBCCB"],[1,"#7E90A2"]])}</defs>${$}
        <ellipse cx="18" cy="44" rx="14" ry="18" fill="#9CAEBC" stroke="#72879A" stroke-width="2"/>
        <ellipse cx="62" cy="44" rx="14" ry="18" fill="#9CAEBC" stroke="#72879A" stroke-width="2"/>
        <ellipse cx="40" cy="44" rx="26" ry="25" fill="url(#${i})" stroke="#72879A" stroke-width="2.2"/>
        <path d="M34 48 Q34 66 44 64 Q52 62 48 52" fill="none" stroke="#8EA2B3" stroke-width="9" stroke-linecap="round"/>
        <circle cx="31" cy="42" r="3" fill="#3A2E2A"/><circle cx="49" cy="42" r="3" fill="#3A2E2A"/><circle cx="32" cy="41" r="1" fill="#fff"/><circle cx="50" cy="41" r="1" fill="#fff"/>
        <ellipse cx="25" cy="50" rx="4" ry="2.5" fill="#FF9EAE" opacity=".5"/><ellipse cx="55" cy="50" rx="4" ry="2.5" fill="#FF9EAE" opacity=".5"/>`)}case"panda":return t("#FFFFFF","#E4E4E4",'<circle cx="22" cy="24" r="10" fill="#3D3230"/><circle cx="58" cy="24" r="10" fill="#3D3230"/>','<ellipse cx="31" cy="42" rx="7" ry="9" fill="#3D3230" transform="rotate(-15 31 42)"/><ellipse cx="49" cy="42" rx="7" ry="9" fill="#3D3230" transform="rotate(15 49 42)"/><circle cx="32" cy="42" r="2" fill="#fff"/><circle cx="48" cy="42" r="2" fill="#fff"/><ellipse cx="40" cy="54" rx="4" ry="3" fill="#3D3230"/>');case"sloth":return t("#B9A98C","#8F8063",'<circle cx="22" cy="26" r="9" fill="#A8997C" stroke="#827355" stroke-width="2"/><circle cx="58" cy="26" r="9" fill="#A8997C" stroke="#827355" stroke-width="2"/>','<ellipse cx="40" cy="48" rx="16" ry="13" fill="#E4D5B6"/><path d="M30 42 Q36 38 42 42 M46 42 Q52 38 58 42" fill="none" stroke="#6E5F45" stroke-width="2.4" stroke-linecap="round"/><path d="M36 54 Q40 57 44 54" fill="none" stroke="#6E5F45" stroke-width="2"/>');case"toucan":{const i=w("jt");return k(`<defs>${ce(i,[[0,"#FFFFFF"],[.5,"#F5E6C8"],[1,"#C9A878"]])}</defs>${$}
        <ellipse cx="40" cy="44" rx="25" ry="24" fill="url(#${i})" stroke="#8A6E42" stroke-width="2"/>
        <path d="M42 38 L74 44 L42 52 Z" fill="#F5A623" stroke="#C97A12" stroke-width="2" stroke-linejoin="round"/>
        <path d="M42 38 L74 44 L42 44 Z" fill="#FFD23F"/>
        <circle cx="36" cy="40" r="3.2" fill="#3A2E2A"/><circle cx="36" cy="39" r="1" fill="#fff"/>
        <path d="M18 30 Q26 20 34 30" fill="none" stroke="#6E5230" stroke-width="3" stroke-linecap="round"/>`)}case"frog":{const i=w("jfr");return k(`<defs>${ce(i,[[0,"#E8FFD8"],[.5,"#7BC84F"],[1,"#3E8A2E"]])}</defs>${$}
        <circle cx="22" cy="28" r="9" fill="#6FBC44" stroke="#3E8A2E" stroke-width="2"/><circle cx="58" cy="28" r="9" fill="#6FBC44" stroke="#3E8A2E" stroke-width="2"/>
        <circle cx="22" cy="28" r="4" fill="#fff"/><circle cx="58" cy="28" r="4" fill="#fff"/>
        <circle cx="22" cy="28" r="2" fill="#3A2E2A"/><circle cx="58" cy="28" r="2" fill="#3A2E2A"/>
        <ellipse cx="40" cy="46" rx="27" ry="23" fill="url(#${i})" stroke="#3E8A2E" stroke-width="2.2"/>
        <path d="M28 52 Q40 62 52 52" fill="none" stroke="#2E6B22" stroke-width="2.4" stroke-linecap="round"/>
        <ellipse cx="30" cy="44" rx="4" ry="3" fill="#FF9EAE" opacity=".5"/><ellipse cx="50" cy="44" rx="4" ry="3" fill="#FF9EAE" opacity=".5"/>`)}case"parrot":{const i=w("jpa");return k(`<defs>${ce(i,[[0,"#D9FFF0"],[.5,"#3FC98A"],[1,"#1E8A72"]])}</defs>${$}
        <path d="M22 60 Q16 40 30 30" fill="none" stroke="#1E8A72" stroke-width="8" stroke-linecap="round"/>
        <ellipse cx="40" cy="42" rx="24" ry="25" fill="url(#${i})" stroke="#1E8A72" stroke-width="2"/>
        <path d="M40 40 Q56 36 58 48 Q46 52 40 46 Z" fill="#F5A623" stroke="#C97A12" stroke-width="1.8"/>
        <circle cx="33" cy="40" r="3" fill="#3A2E2A"/><circle cx="33" cy="39" r="1" fill="#fff"/>
        <path d="M30 20 Q36 10 44 18" fill="none" stroke="#F5A623" stroke-width="3" stroke-linecap="round"/>`)}default:return t("#F0D0A8","#C9A878","","")}}function Ei(e){switch(e){case"treeHollow":return k(`<defs>${C(w("jh"),[[0,"#B98A5A"],[1,"#6E4A28"]])}</defs>${$}
      <rect x="34" y="46" width="12" height="24" fill="#8B5E34"/><circle cx="40" cy="34" r="22" fill="#3E8A3E" stroke="#2E6B2E" stroke-width="2"/>
      <circle cx="40" cy="34" r="12" fill="#5A3A1E"/><circle cx="40" cy="34" r="8" fill="#2A1A0E"/><circle cx="38" cy="32" r="2" fill="#FFF3B8"/>`,"0 0 80 80");case"cave":{const t=w("jca");return k(`<defs>${C(t,[[0,"#9AA0A8"],[1,"#5A6068"]])}</defs>${$}
        <path d="M12 66 Q14 20 40 18 Q66 20 68 66 Z" fill="url(#${t})" stroke="#4A5058" stroke-width="2"/>
        <path d="M28 66 Q30 34 40 34 Q50 34 52 66 Z" fill="#241E1A"/>`,"0 0 80 80")}case"stoneTablet":case"runePillar":return te([[0,"#E0D6B8"],[.5,"#AC9C74"],[1,"#76674A"]],"#574B34",'<path d="M30 30 L50 30 M40 30 L40 52 M30 44 L50 44" stroke="#6E5C3A" stroke-width="2.5"/>');case"glowFlowers":{const t=w("jgf");return k(`<defs>${ce(t,[[0,"#FFF9C0"],[.5,"#FFD166"],[1,"#F5A623"]])}</defs>${$}
        <g stroke="#3E8A3E" stroke-width="3"><path d="M40 66 L40 40 M26 66 L26 46 M54 66 L54 46"/></g>
        <circle cx="40" cy="36" r="8" fill="url(#${t})"/><circle cx="26" cy="42" r="6" fill="#FFE08A"/><circle cx="54" cy="42" r="6" fill="#FFE08A"/>
        <g fill="#FFF9C0"><circle cx="18" cy="30" r="2"/><circle cx="62" cy="32" r="2"/><circle cx="50" cy="20" r="2"/></g>`,"0 0 80 80")}case"hiddenChest":case"vaultChest":{const t=w("jch");return k(`<defs>${C(t,[[0,"#D9A860"],[1,"#8A5A2A"]])}</defs>${$}
        <rect x="16" y="38" width="48" height="28" rx="3" fill="url(#${t})" stroke="#6E4520" stroke-width="2.4"/>
        <path d="M16 38 Q40 18 64 38 Z" fill="#B67C3E" stroke="#6E4520" stroke-width="2.4"/>
        <rect x="35" y="44" width="10" height="14" rx="2" fill="#FFD23F" stroke="#9B6510" stroke-width="1.5"/>`,"0 0 80 80")}case"waterfall":{const t=w("jw");return k(`<defs>${C(t,[[0,"#D9F5FF"],[1,"#6FC4E8"]])}</defs>${$}
        <rect x="20" y="10" width="40" height="50" rx="6" fill="url(#${t})" stroke="#4E9BC7" stroke-width="2"/>
        <path d="M26 56 L26 18 M40 56 L40 16 M54 56 L54 18" stroke="#fff" stroke-width="3" opacity=".6"/>
        <ellipse cx="40" cy="62" rx="26" ry="6" fill="#BEEAF7"/>`,"0 0 80 80")}case"riverBridge":return k(`${$}
      <path d="M8 50 Q40 26 72 50" fill="none" stroke="#8B5E34" stroke-width="8"/>
      <path d="M8 50 Q40 26 72 50" fill="none" stroke="#B98A5A" stroke-width="4"/>
      <path d="M20 44 L20 58 M40 36 L40 54 M60 44 L60 58" stroke="#6E4520" stroke-width="3"/>
      <path d="M8 66 Q40 60 72 66" fill="none" stroke="#6FC4E8" stroke-width="4"/>`,"0 0 80 80");case"cliffNest":return k(`${$}
      <path d="M20 66 L26 30 L54 30 L60 66 Z" fill="#9AA0A8" stroke="#5A6068" stroke-width="2"/>
      <ellipse cx="40" cy="34" rx="18" ry="7" fill="#8B5E34" stroke="#6E4520" stroke-width="2"/>
      <circle cx="34" cy="30" r="4" fill="#FFF3C0"/><circle cx="44" cy="30" r="4" fill="#FFF3C0"/>`,"0 0 80 80");case"lilyPond":return k(`${$}
      <ellipse cx="40" cy="56" rx="34" ry="12" fill="#7FC4E8" opacity=".8"/>
      <ellipse cx="30" cy="46" rx="16" ry="7" fill="#5FBF5A" stroke="#3E8A3E" stroke-width="2"/>
      <path d="M30 46 L14 40" stroke="#3E8A3E" stroke-width="2"/>
      <circle cx="42" cy="42" r="6" fill="#FFB3D9"/><circle cx="52" cy="52" r="4" fill="#FFD166"/>`,"0 0 80 80");case"giantMushroom":return ur([[0,"#FFE0E8"],[.5,"#F08FA8"],[1,"#C94F72"]],"#A83657",'<circle cx="30" cy="30" r="4" fill="#FFF3F7"/><circle cx="52" cy="28" r="3.5" fill="#FFF3F7"/>');case"fireflySwarm":{const t=w("jff");return k(`<defs>${ce(t,[[0,"#FFFFFF"],[.5,"#FFF59A"],[1,"#E8C83C"]])}</defs>${$}
        <g fill="url(#${t})"><circle cx="30" cy="34" r="6"/><circle cx="50" cy="28" r="5"/><circle cx="44" cy="48" r="7"/><circle cx="24" cy="52" r="4"/><circle cx="60" cy="46" r="4"/></g>`,"0 0 80 80")}case"stoneGate":{const t=w("jsg");return k(`<defs>${C(t,[[0,"#D0C4A4"],[1,"#827452"]])}</defs>${$}
        <rect x="14" y="20" width="14" height="46" fill="url(#${t})" stroke="#61543A" stroke-width="2"/>
        <rect x="52" y="20" width="14" height="46" fill="url(#${t})" stroke="#61543A" stroke-width="2"/>
        <rect x="14" y="14" width="52" height="12" fill="url(#${t})" stroke="#61543A" stroke-width="2"/>
        <path d="M28 66 L28 32 Q40 24 52 32 L52 66 Z" fill="#2E2820"/>`,"0 0 80 80")}case"trapGround":return te([[0,"#D8CDB0"],[.5,"#A8997A"],[1,"#76684A"]],"#574B34",'<path d="M24 32 L34 42 L24 52 M56 32 L46 42 L56 52" stroke="#6E5C3A" stroke-width="3" fill="none"/>');case"templeDoor":{const t=w("jtd");return k(`<defs>${C(t,[[0,"#FFF0A8"],[1,"#D9A83C"]])}</defs>${$}
        <rect x="16" y="14" width="48" height="52" rx="4" fill="url(#${t})" stroke="#9B6A18" stroke-width="2.5"/>
        <path d="M24 66 L24 34 Q40 22 56 34 L56 66 Z" fill="#8A5A1E" stroke="#6E4520" stroke-width="2"/>
        <circle cx="40" cy="44" r="5" fill="#FFF3B8"/>`,"0 0 80 80")}case"goldenAltar":{const t=w("jga");return k(`<defs>${C(t,[[0,"#FFF3B0"],[1,"#D9A83C"]])}</defs>${$}
        <rect x="18" y="48" width="44" height="18" rx="3" fill="url(#${t})" stroke="#9B6A18" stroke-width="2"/>
        <rect x="26" y="38" width="28" height="10" rx="2" fill="#F2C23F" stroke="#9B6A18" stroke-width="2"/>
        <circle cx="40" cy="30" r="7" fill="#FFF3B8"/>${R(6,3,34,26,-40)}`,"0 0 80 80")}case"sunObelisk":{const t=w("jso");return k(`<defs>${C(t,[[0,"#FFE9A8"],[1,"#C99A3C"]])}</defs>${$}
        <path d="M32 66 L34 16 L40 6 L46 16 L48 66 Z" fill="url(#${t})" stroke="#9B6A18" stroke-width="2"/>
        <path d="M40 22 L40 58 M35 34 L45 34 M35 46 L45 46" stroke="#9B6A18" stroke-width="2" opacity=".7"/>`,"0 0 80 80")}default:return te([[0,"#D8CDB0"],[1,"#8A7C5A"]],"#61543A","")}}function It(e="#bfe6a8",t="#2f9e5c",i="#7cc36b"){const r=w("jbg");return`<svg xmlns="${Wt}" viewBox="0 0 400 220" preserveAspectRatio="none" class="jungle-bg" aria-hidden="true">
    <defs><linearGradient id="${r}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${e}"/><stop offset="1" stop-color="#eaf6d8"/></linearGradient></defs>
    <rect width="400" height="220" fill="url(#${r})"/>
    <circle cx="330" cy="44" r="30" fill="#FFF3B8" opacity=".85"/>
    <g fill="${t}" opacity=".85">
      <path d="M0 150 Q40 90 80 150 Q120 80 170 150 Q220 90 270 150 Q330 80 400 150 V220 H0 Z"/>
    </g>
    <g fill="${t}" opacity=".55">
      <path d="M0 180 Q50 120 100 180 Q160 120 220 180 Q290 120 350 180 Q380 150 400 180 V220 H0 Z"/>
    </g>
    <rect x="0" y="196" width="400" height="24" fill="${i}" opacity=".9"/>
  </svg>`}function Un(){return`<svg xmlns="${Wt}" viewBox="0 0 60 60" class="jungle-marker" aria-hidden="true">
    <ellipse cx="30" cy="52" rx="18" ry="4" fill="#000" opacity=".1"/>
    <ellipse cx="22" cy="18" rx="5" ry="12" fill="#fff" stroke="#E7B95F" stroke-width="2"/>
    <ellipse cx="38" cy="18" rx="5" ry="12" fill="#fff" stroke="#E7B95F" stroke-width="2"/>
    <circle cx="30" cy="36" r="18" fill="#FFE0A3" stroke="#E7B95F" stroke-width="2"/>
    <circle cx="24" cy="34" r="2.4" fill="#444"/><circle cx="36" cy="34" r="2.4" fill="#444"/>
    <path d="M27 42 Q30 45 33 42" fill="none" stroke="#B57A4A" stroke-width="2" stroke-linecap="round"/>
    <path d="M14 24 Q30 14 46 24" fill="none" stroke="#7FA84E" stroke-width="5" stroke-linecap="round"/>
  </svg>`}const Z=[{id:1,name:"神秘森林",subtitle:"第一区域 · 第 1～10 关",coinsPerLevel:6,rewardId:"jungle:forest",rewardLabel:"森林守护者勋章",medal:"森林守护者",sky:"#bfe6a8",leaf:"#2f9e5c",ground:"#7cc36b",image:"./jungle/region1-forest.webp"},{id:2,name:"瀑布峡谷",subtitle:"第二区域 · 第 11～20 关",coinsPerLevel:7,rewardId:"jungle:waterfall",rewardLabel:"瀑布探险家勋章",medal:"瀑布探险家",sky:"#a9dcf0",leaf:"#3a8f7a",ground:"#69b79a",image:"./jungle/region2-waterfall.webp"},{id:3,name:"萤火沼泽",subtitle:"第三区域 · 第 21～30 关",coinsPerLevel:8,rewardId:"jungle:swamp",rewardLabel:"萤火收藏家勋章",medal:"萤火收藏家",sky:"#b9c7e8",leaf:"#4a8f5e",ground:"#7fa86a",image:"./jungle/region3-swamp.webp"},{id:4,name:"远古遗迹",subtitle:"第四区域 · 第 31～40 关",coinsPerLevel:9,rewardId:"jungle:ruins",rewardLabel:"远古文明勋章",medal:"远古文明",sky:"#dcc9a6",leaf:"#6f8b52",ground:"#b39a6a",image:"./jungle/region4-ruins.webp"},{id:5,name:"黄金神殿",subtitle:"第五区域 · 第 41～50 关",coinsPerLevel:11,rewardId:"jungle:temple",rewardLabel:"黄金探险家勋章",medal:"黄金探险家",sky:"#f6dda0",leaf:"#8a7434",ground:"#d8b45c",image:"./jungle/region5-temple.webp"}];function Zn(e){return Z[Math.max(0,Math.min(Z.length-1,e-1))]}const H={};function y(e,t,i,r,s,o,n,a,l){H[e]={id:e,name:t,category:i,rarity:r,region:s,duplicateCoins:o,firstBonus:n,art:a,intro:l}}y("magicLeaf","神奇树叶","nature","common",1,20,4,"magicLeaf","一片会发亮的树叶，摸起来暖暖的。");y("glowMushroom","发光蘑菇","nature","common",1,20,4,"glowMushroom","夜里会发光的小蘑菇，像一盏小灯。");y("goldFlower","黄金花朵","nature","rare",1,50,8,"goldFlower","花瓣金灿灿的，永远不凋谢。");y("butterfly","彩蝶标本","nature","rare",1,50,8,"butterfly","翅膀色彩斑斓，像会飞的小彩虹。");y("forestCrystal","森林水晶","nature","epic",1,120,15,"forestCrystal","森林深处的绿水晶，透着神秘的光。");y("goldenAcorn","黄金橡果","nature","rare",1,50,8,"goldenAcorn","小松鼠最爱的金色橡果。");y("dewDrop","清晨露珠","nature","common",2,20,4,"dewDrop","挂在叶尖的露珠，圆滚滚的。");y("luckyFourLeaf","幸运四叶草","nature","rare",2,50,8,"luckyFourLeaf","找到它就会有好运哦。");y("sunOrchid","阳光兰花","nature","rare",2,50,8,"sunOrchid","迎着瀑布水雾开放的兰花。");y("fireflyJar","萤火小灯","nature","epic",3,120,15,"fireflyJar","装着萤火虫的小玻璃瓶。");y("rainbowFeather","彩虹羽毛","nature","rare",2,50,8,"rainbowFeather","巨嘴鸟掉落的彩色羽毛。");y("ancientNut","千年坚果","nature","common",3,20,4,"ancientNut","硬硬的古老坚果，藏着森林的秘密。");y("vineBracelet","藤蔓手环","nature","common",3,20,4,"vineBracelet","用柔韧藤蔓编成的手环。");y("mossGem","苔藓宝石","nature","rare",3,50,8,"mossGem","长着青苔的宝石，摸起来凉凉的。");y("silverPetal","银色花瓣","nature","common",4,20,4,"silverPetal","遗迹里飘落的银色花瓣。");y("tigerEye","虎眼石","nature","epic",4,120,15,"tigerEye","像老虎眼睛一样的条纹宝石。");y("waterDropGem","水滴宝石","nature","rare",2,50,8,"waterDropGem","瀑布冲刷出的蓝色宝石。");y("jadeLotus","翡翠莲花","nature","legendary",5,300,30,"jadeLotus","传说中神殿里的翡翠莲花。");y("phoenixFeather","凤凰羽毛","nature","legendary",5,300,30,"phoenixFeather","金光闪闪的神鸟羽毛。");y("goldenSun","黄金太阳花","nature","epic",5,120,15,"goldenSun","向着太阳转动的金色花朵。");y("crystalSkull","水晶头饰","nature","rare",4,50,8,"crystalSkull","古老部落的水晶头饰。");y("sacredFigurine","神圣小像","nature","epic",4,120,15,"sacredFigurine","雕工精细的古代小雕像。");y("eternalFlame","不灭火种","nature","legendary",5,300,30,"eternalFlame","永远不会熄灭的神奇火种。");y("auroraFeather","极光羽毛","nature","epic",3,120,15,"auroraFeather","闪烁着极光色彩的羽毛。");y("ancientMask","远古面具","ancient","epic",4,120,15,"ancientMask","雕刻着神秘花纹的古老面具。");y("templeKey","神殿钥匙","ancient","rare",4,50,8,"templeKey","能打开神殿大门的铜钥匙。");y("forestCrown","森林皇冠","ancient","legendary",4,300,30,"forestCrown","森林之王戴过的皇冠。");y("runeTablet","符文石板","ancient","rare",4,50,8,"runeTablet","刻着古老文字的石板。");y("goldChalice","黄金圣杯","ancient","legendary",5,300,30,"goldChalice","传说中的黄金圣杯。");y("jadeIdol","翡翠神像","ancient","legendary",5,300,30,"jadeIdol","用整块翡翠雕成的神像。");y("stoneTotem","石雕图腾","ancient","rare",4,50,8,"stoneTotem","刻满故事的石雕图腾柱。");y("sunDisc","太阳神盘","ancient","epic",5,120,15,"sunDisc","闪耀着阳光的金色圆盘。");y("serpentRing","灵蛇之戒","ancient","rare",5,50,8,"serpentRing","盘着小蛇的古老戒指。");y("goldenBell","黄金铃铛","ancient","common",5,20,4,"goldenBell","摇起来叮当作响的金铃。");y("scarab","圣甲虫","ancient","rare",4,50,8,"scarab","闪着蓝绿光泽的圣甲虫。");y("moonStone","月亮宝石","ancient","epic",3,120,15,"moonStone","像月亮一样泛着银光的宝石。");y("obsidianBlade","黑曜石刃","ancient","rare",4,50,8,"obsidianBlade","黑亮锋利的古老石刃。");y("emeraldEye","祖母绿之眼","ancient","legendary",5,300,30,"emeraldEye","散发着绿光的神秘宝石。");y("lostCompass","失落罗盘","ancient","epic",2,120,15,"lostCompass","指向宝藏的古老罗盘。");y("sphinxAmulet","狮身护符","ancient","epic",5,120,15,"sphinxAmulet","守护神殿的神秘护符。");y("royalScepter","君王权杖","ancient","legendary",5,300,30,"royalScepter","古代君王持有的权杖。");y("templeCoin","神殿古币","ancient","common",4,20,4,"templeCoin","刻着神殿图案的古老钱币。");const Le=Object.keys(H),Jt=Le.length,fr={common:Le.filter(e=>H[e].rarity==="common"),rare:Le.filter(e=>H[e].rarity==="rare"),epic:Le.filter(e=>H[e].rarity==="epic"),legendary:Le.filter(e=>H[e].rarity==="legendary")};function Hn(e,t){const i=Le.filter(r=>{const s=H[r];return s.rarity===t&&(s.region===e||s.region===5)});return i.length>0?i:fr[t]}const Wn={treasure:.55,rareTreasure:.25,animal:.1,specialTreasure:.05,coins:.05},Jn=["treasure","rareTreasure","animal","specialTreasure","coins"],Vn={common:.55,rare:.27,epic:.13,legendary:.05},Ke=["common","rare","epic","legendary"],Kn=10,Yn=25,Fi=[20,40],Xn=50,zn=50,xe={monkey:{id:"monkey",name:"小猴子",region:1,allowedRegions:[1,4],art:"monkey",intro:"调皮捣蛋，最爱在树间荡来荡去。"},tiger:{id:"tiger",name:"小老虎",region:1,allowedRegions:[1,5],art:"tiger",intro:"看起来威风，其实很温柔。"},elephant:{id:"elephant",name:"小象",region:2,allowedRegions:[2],art:"elephant",intro:"用长鼻子给花花草草浇水。"},panda:{id:"panda",name:"小熊猫",region:1,allowedRegions:[1],art:"panda",intro:"抱着竹子，慢悠悠地啃呀啃。"},sloth:{id:"sloth",name:"小树懒",region:3,allowedRegions:[1,3],art:"sloth",intro:"挂在树上一动不动，最爱睡懒觉。"},toucan:{id:"toucan",name:"巨嘴鸟",region:2,allowedRegions:[2,5],art:"toucan",intro:"大嘴巴五颜六色，唱歌最响亮。"},frog:{id:"frog",name:"小青蛙",region:3,allowedRegions:[3],art:"frog",intro:"蹲在荷叶上，呱呱呱地唱歌。"},parrot:{id:"parrot",name:"小鹦鹉",region:5,allowedRegions:[1,2,3,4,5],art:"parrot",intro:"会学人说话，每个区域都能见到它。"}},es=Object.keys(xe),Vt=es.length,Kt=[{id:"r1s1",region:1,name:"大树树洞",art:"treeHollow",intro:"树洞里会不会住着小精灵？",animals:["monkey","panda","sloth"]},{id:"r1s2",region:1,name:"神秘山洞",art:"cave",intro:"山洞深处黑漆漆的，好神秘！",animals:["tiger","monkey"]},{id:"r1s3",region:1,name:"古老石碑",art:"stoneTablet",intro:"石碑上刻着看不懂的符号。",animals:["monkey","parrot"]},{id:"r1s4",region:1,name:"荧光花丛",art:"glowFlowers",intro:"花丛一闪一闪地发着光。",animals:["panda","parrot"]},{id:"r1s5",region:1,name:"隐藏宝箱",art:"hiddenChest",intro:"半埋在树叶下的旧宝箱。",animals:["tiger","sloth"]},{id:"r2s1",region:2,name:"彩虹瀑布",art:"waterfall",intro:"水雾里挂着一道小彩虹。",animals:["elephant","toucan"]},{id:"r2s2",region:2,name:"摇晃吊桥",art:"riverBridge",intro:"走上去晃晃悠悠的木桥。",animals:["elephant","parrot"]},{id:"r2s3",region:2,name:"悬崖鸟巢",art:"cliffNest",intro:"悬崖边上的大鸟巢。",animals:["toucan","parrot"]},{id:"r2s4",region:2,name:"水潭浅滩",art:"lilyPond",intro:"清澈水潭里的浅浅滩。",animals:["elephant","frog","parrot"]},{id:"r2s5",region:2,name:"溪边巨石",art:"stoneTablet",intro:"被溪水冲得圆滚滚的大石头。",animals:["toucan","monkey"]},{id:"r3s1",region:3,name:"荷叶池塘",art:"lilyPond",intro:"一片片大荷叶漂在水面。",animals:["frog","sloth"]},{id:"r3s2",region:3,name:"巨型蘑菇",art:"giantMushroom",intro:"大到能躲雨的大蘑菇。",animals:["sloth","frog"]},{id:"r3s3",region:3,name:"萤火虫群",art:"fireflySwarm",intro:"成群的萤火虫在飞舞。",animals:["frog","parrot"]},{id:"r3s4",region:3,name:"沼泽老树",art:"treeHollow",intro:"泡在水里的老树洞。",animals:["sloth","monkey"]},{id:"r3s5",region:3,name:"漂浮木屋",art:"hiddenChest",intro:"芦苇丛中的小木屋。",animals:["frog","parrot"]},{id:"r4s1",region:4,name:"古代石门",art:"stoneGate",intro:"布满青苔的古老石门。",animals:["monkey","parrot"]},{id:"r4s2",region:4,name:"符文石柱",art:"runePillar",intro:"刻着发光符文的石柱。",animals:["monkey","tiger"]},{id:"r4s3",region:4,name:"机关地面",art:"trapGround",intro:"踩上去会咔咔响的石板。",animals:["parrot","sloth"]},{id:"r4s4",region:4,name:"破碎石碑",art:"stoneTablet",intro:"断成两半的古老石碑。",animals:["monkey","parrot"]},{id:"r4s5",region:4,name:"遗迹宝库",art:"vaultChest",intro:"藏满宝贝的地下宝库。",animals:["tiger","parrot"]},{id:"r5s1",region:5,name:"神殿大门",art:"templeDoor",intro:"金光闪闪的神殿大门。",animals:["tiger","toucan"]},{id:"r5s2",region:5,name:"黄金祭坛",art:"goldenAltar",intro:"摆着金器的古老祭坛。",animals:["toucan","parrot"]},{id:"r5s3",region:5,name:"太阳方尖碑",art:"sunObelisk",intro:"高高的刻字方尖碑。",animals:["parrot","tiger"]},{id:"r5s4",region:5,name:"黄金宝箱",art:"vaultChest",intro:"传说中的黄金宝箱。",animals:["toucan","parrot"]},{id:"r5s5",region:5,name:"终极宝藏室",art:"goldenAltar",intro:"神殿最深处的宝藏室。",animals:["tiger","parrot"]}];function ts(e){return Kt.filter(t=>t.region===e)}function pr(e){return Kt.find(t=>t.id===e)}const Yt=[{count:3,id:"animal-3",label:"探险帽",rewardId:"hat:jungle"},{count:5,id:"animal-5",label:"专属背包",rewardId:"backpack:jungle"},{count:8,id:"animal-8",label:"丛林动物收藏家称号",rewardId:"title:animalMaster"}],ue={levels:50,treasures:40,animals:8,rewardId:"jungle:legend"};class is{constructor(t,i,r){p(this,"container");p(this,"questionCount");p(this,"reducedMotion");p(this,"region");p(this,"cheeringAnimals");p(this,"girlEl",null);p(this,"chestEl",null);p(this,"animalsEl",null);p(this,"particles",[]);p(this,"currentStep",0);this.container=t,this.questionCount=i,this.reducedMotion=r.reducedMotion,this.region=Math.min(5,Math.max(1,r.jungleRegion??1)),this.cheeringAnimals=r.cheeringAnimals,this.render()}targetLeft(t){return t>this.questionCount?80:Math.min(76,10+t*(66/Math.max(1,this.questionCount)))}render(){this.container.classList.add("jungle-scene","jungle-scene-photo"),this.container.classList.toggle("reduced-motion",this.reducedMotion);const t=Z[this.region-1];this.container.innerHTML=`
      <div class="jungle-scene-bg">
        <div class="jungle-scene-bg-fallback">${It(t.sky,t.leaf,t.ground)}</div>
        <img src="${t.image}" alt="${t.name}" onerror="this.style.display='none'">
      </div>
      <div class="jungle-title-badge">🌴 丛林探险</div>
      <div class="jungle-animals"></div>
      <div class="jungle-explorer-girl"><img src="./jungle/explorer-girl.webp" alt="探险家"></div>
      <div class="jungle-chest">${ne(!1)}</div>
      <div class="jungle-flag">宝藏就在前面！</div>
    `,this.girlEl=this.container.querySelector(".jungle-explorer-girl"),this.chestEl=this.container.querySelector(".jungle-chest"),this.animalsEl=this.container.querySelector(".jungle-animals");for(const i of this.cheeringAnimals)this.appendAnimal(i,!1)}appendAnimal(t,i){if(!this.animalsEl)return;this.animalsEl.children.length>=me&&this.animalsEl.firstElementChild?.remove();const r=document.createElement("div");r.className=`scene-animal${i?" is-entering":""}`,r.style.left=`${8+this.animalsEl.children.length*9%84}%`,r.innerHTML=Ae(t,"star"),i&&r.addEventListener("animationend",()=>r.classList.remove("is-entering"),{once:!0}),this.animalsEl.appendChild(r)}addAnimal(t){this.appendAnimal(t,!0)}setRabbitMood(t){this.girlEl&&(this.girlEl.classList.toggle("is-happy",t==="happy"),this.girlEl.classList.toggle("is-jumping",t==="jump"))}async onCorrect(t){const i=this.girlEl;if(!i)return;const r=this.targetLeft(t),s=this.targetLeft(this.currentStep),o=(r-s)/100*this.container.clientWidth;if(this.currentStep=t,i.style.left=`${r}%`,this.reducedMotion||Math.abs(o)<2)return;this.setRabbitMood("jump"),await i.animate([{transform:"translateY(0) rotate(0deg)"},{transform:`translate(${o*.4}px, -24px) rotate(-6deg)`,offset:.4},{transform:`translate(${o*.7}px, -32px) rotate(5deg)`,offset:.7},{transform:`translate(${o}px, 0) rotate(0deg)`}],{duration:620,easing:"ease-in-out"}).finished.catch(()=>{}),this.setRabbitMood("idle")}async onFinish(t){this.setRabbitMood("happy"),await this.onCorrect(t+1),this.chestEl&&(this.chestEl.innerHTML=ne(!0),this.chestEl.classList.add("is-open")),this.celebrate()}celebrate(){const t=this.reducedMotion?6:18;for(let i=0;i<t;i+=1){const r=document.createElement("div");r.className="jungle-particle",r.innerHTML=F(!0),r.style.left=`${50+Math.random()*40}%`,r.style.top=`${30+Math.random()*25}%`,r.style.setProperty("--dx",`${(Math.random()-.5)*260}px`),r.style.setProperty("--dy",`${-70-Math.random()*140}px`),r.style.animationDelay=`${Math.random()*.3}s`,r.addEventListener("animationend",()=>r.remove(),{once:!0}),this.container.appendChild(r),this.particles.push(r)}}dispose(){for(const t of this.particles)t.remove();this.particles=[],this.girlEl&&this.girlEl.getAnimations().forEach(t=>t.cancel()),this.girlEl=null,this.chestEl=null,this.animalsEl=null}}function rs(e,t,i,r){return e==="jungle"?new is(t,i,r):e==="beach"?new qn(t,i,r):new On(t,i,r)}const ve=[{id:1,name:"贝壳浅滩",subtitle:"第一岛 · 第 1～10 关",coinsPerLevel:5,treasures:["shell","coin","smallPearl","crab","turtle"],rewardId:"hat:shell",rewardLabel:"贝壳帽子",sky:"#8bd8f7",sand:"#f6db94",sea:"#4fb8e8"},{id:2,name:"珍珠海湾",subtitle:"第二岛 · 第 11～20 关",coinsPerLevel:6,treasures:["colorfulPearl","starfish","silverCoin","turtle","jellyfish"],rewardId:"crown:pearl",rewardLabel:"珍珠皇冠",sky:"#9ee6e0",sand:"#f3d99b",sea:"#39b4c8"},{id:3,name:"海盗沙丘",subtitle:"第三岛 · 第 21～30 关",coinsPerLevel:7,treasures:["pirateCoin","compass","oldKey","dolphinCharm","seahorse"],rewardId:"clothes:pirate",rewardLabel:"海盗服装",sky:"#ffd7a1",sand:"#e8c37c",sea:"#3d9fd1"},{id:4,name:"神秘珊瑚礁",subtitle:"第四岛 · 第 31～40 关",coinsPerLevel:8,treasures:["rainbowGem","magicPearl","oceanBadge","octopus","jellyfish"],rewardId:"backpack:shovel",rewardLabel:"魔法铲子外观",sky:"#c4b8ff",sand:"#f0d6a0",sea:"#4aaec2"},{id:5,name:"海盗藏宝岛",subtitle:"第五岛 · 第 41～50 关",coinsPerLevel:10,treasures:["goldenCrown","legendaryGem","pirateKingTreasure","whale","octopus"],rewardId:"legendary-explorer",rewardLabel:"传奇探险家兔子皮肤",sky:"#ffcf8a",sand:"#e9c47d",sea:"#2e9fc7"}];function Xt(e){return ve[Math.max(0,Math.min(ve.length-1,e-1))]}const Li={common:.6,rare:.25,epic:.12,legendary:.03},Lt=["common","rare","epic","legendary"],ns=8,V={shell:{id:"shell",name:"普通贝壳",rarity:"common",coins:[2,4],firstBonus:2,art:"shell"},coin:{id:"coin",name:"金币",rarity:"common",coins:[3,5],firstBonus:2,art:"coin"},smallPearl:{id:"smallPearl",name:"小珍珠",rarity:"common",coins:[4,6],firstBonus:3,art:"smallPearl"},starfish:{id:"starfish",name:"海星",rarity:"common",coins:[5,8],firstBonus:3,art:"starfish"},silverCoin:{id:"silverCoin",name:"银币",rarity:"rare",coins:[10,15],firstBonus:5,art:"silverCoin"},colorfulPearl:{id:"colorfulPearl",name:"彩色珍珠",rarity:"rare",coins:[8,12],firstBonus:5,art:"colorfulPearl"},pirateCoin:{id:"pirateCoin",name:"海盗金币",rarity:"rare",coins:[12,18],firstBonus:6,art:"pirateCoin"},compass:{id:"compass",name:"海盗罗盘",rarity:"epic",coins:[20,30],firstBonus:10,art:"compass"},oldKey:{id:"oldKey",name:"古老钥匙",rarity:"rare",coins:[10,14],firstBonus:5,art:"oldKey"},rainbowGem:{id:"rainbowGem",name:"彩虹宝石",rarity:"epic",coins:[18,26],firstBonus:10,art:"rainbowGem"},magicPearl:{id:"magicPearl",name:"魔法珍珠",rarity:"rare",coins:[12,18],firstBonus:6,art:"magicPearl"},oceanBadge:{id:"oceanBadge",name:"海洋徽章",rarity:"epic",coins:[20,28],firstBonus:10,art:"oceanBadge"},legendaryGem:{id:"legendaryGem",name:"传奇宝石",rarity:"legendary",coins:[30,50],firstBonus:20,art:"legendaryGem"},goldenCrown:{id:"goldenCrown",name:"黄金皇冠",rarity:"legendary",coins:[30,44],firstBonus:20,art:"goldenCrown",special:!0},pirateKingTreasure:{id:"pirateKingTreasure",name:"海盗王宝藏",rarity:"legendary",coins:[36,50],firstBonus:25,art:"pirateKingTreasure",special:!0},mysteriousKey:{id:"mysteriousKey",name:"神秘钥匙",rarity:"epic",coins:[16,22],firstBonus:10,art:"mysteriousKey",special:!0},seaGlass:{id:"seaGlass",name:"海玻璃",rarity:"common",coins:[3,6],firstBonus:2,art:"seaGlass"},crab:{id:"crab",name:"小螃蟹",rarity:"common",coins:[4,7],firstBonus:3,art:"crab"},turtle:{id:"turtle",name:"小海龟",rarity:"common",coins:[5,8],firstBonus:3,art:"turtle"},dolphinCharm:{id:"dolphinCharm",name:"海豚",rarity:"rare",coins:[9,14],firstBonus:5,art:"dolphin"},jellyfish:{id:"jellyfish",name:"小水母",rarity:"rare",coins:[8,12],firstBonus:5,art:"jellyfish"},octopus:{id:"octopus",name:"小章鱼",rarity:"epic",coins:[18,26],firstBonus:10,art:"octopus"},seahorse:{id:"seahorse",name:"小海马",rarity:"epic",coins:[18,24],firstBonus:10,art:"seahorse"},whale:{id:"whale",name:"小鲸鱼",rarity:"legendary",coins:[30,46],firstBonus:20,art:"whale"}},ss={common:["shell","coin","smallPearl","starfish","seaGlass","crab","turtle"],rare:["colorfulPearl","silverCoin","oldKey","magicPearl","dolphinCharm","jellyfish"],epic:["compass","rainbowGem","oceanBadge","mysteriousKey","octopus","seahorse"],legendary:["legendaryGem","goldenCrown","pirateKingTreasure","whale"]},os={common:1,rare:1.5,epic:2,legendary:3},as=[{left:12,top:30},{left:27,top:52},{left:19,top:72},{left:38,top:24},{left:43,top:66},{left:55,top:42},{left:66,top:70},{left:72,top:28},{left:84,top:52},{left:89,top:76}],ls={"hat:shell":"珊瑚橙","crown:pearl":"天空蓝","clothes:pirate":"湖水青","backpack:shovel":"阳光金"};function je(e,t,i,r){return{type:e,knowledgePoint:t,op:i,max:r,theme:"treasure"}}const cs=[["calc","add10","+",5,"calc","add10","+",5,"calc","add10","+",5,"word","beachWord","+",5,"compare","beachCompare",void 0,5],["calc","sub10","-",5,"calc","sub10","-",5,"calc","sub10","-",5,"word","beachWord","-",5,"sequence","beachSequence",void 0,5],["calc","add10","+",10,"calc","add10","+",10,"calc","add10","+",10,"word","beachWord","+",10,"fill","beachFill","+",10],["calc","sub10","-",10,"calc","sub10","-",10,"calc","sub10","-",10,"word","beachWord","-",10,"sequence","beachSequence",void 0,10],["calc","add10","+",10,"calc","sub10","-",10,"fill","beachFill",void 0,10,"word","beachWord",void 0,10,"compare","beachCompare",void 0,10],["calc","add20NoCarry","+",20,"calc","add20NoCarry","+",20,"calc","add20NoCarry","+",20,"word","beachWord","+",20,"fill","beachFill","+",20],["calc","sub20NoBorrow","-",20,"calc","sub20NoBorrow","-",20,"calc","sub20NoBorrow","-",20,"word","beachWord","-",20,"sequence","beachSequence",void 0,20],["compare","beachCompare",void 0,10,"compare","beachCompare",void 0,20,"fill","beachFill",void 0,20,"word","beachWord",void 0,20,"logic","beachLogic",void 0,20],["sequence","beachSequence",void 0,20,"sequence","beachSequence",void 0,20,"fill","beachFill",void 0,20,"word","beachWord",void 0,20,"logic","beachLogic",void 0,20],["calc","add10","+",10,"calc","sub10","-",10,"calc","add20NoCarry","+",20,"word","beachWord",void 0,20,"logic","beachLogic",void 0,20],["calc","add20Carry","+",20,"calc","add20Carry","+",20,"calc","add20Carry","+",20,"word","beachWord","+",20,"fill","beachFill","+",20],["calc","sub20Borrow","-",20,"calc","sub20Borrow","-",20,"calc","sub20Borrow","-",20,"word","beachWord","-",20,"sequence","beachSequence",void 0,20],["calc","add20Carry","+",20,"calc","sub20Borrow","-",20,"fill","beachFill",void 0,20,"word","beachWord",void 0,20,"logic","beachLogic",void 0,20],["calc","add50","+",50,"calc","sub50","-",50,"calc","add50","+",50,"word","beachWord",void 0,50,"fill","beachFill",void 0,50],["calc","add50","+",50,"calc","add50","+",50,"fill","beachFill","+",50,"word","beachWord","+",50,"compare","beachCompare",void 0,50],["calc","sub50","-",50,"calc","sub50","-",50,"fill","beachFill","-",50,"word","beachWord","-",50,"sequence","beachSequence",void 0,50],["calc","add50","+",50,"calc","add50","+",50,"calc","add50","+",50,"word","beachWord","+",50,"fill","beachFill","+",50],["calc","sub50","-",50,"calc","sub50","-",50,"calc","sub50","-",50,"word","beachWord","-",50,"logic","beachLogic",void 0,50],["compare","beachCompare",void 0,50,"fill","beachFill",void 0,50,"fill","beachFill",void 0,50,"word","beachWord",void 0,50,"logic","beachLogic",void 0,50],["calc","add50","+",50,"calc","sub50","-",50,"word","beachWord",void 0,50,"word","beachWord",void 0,50,"logic","beachLogic",void 0,50],["calc","add100","+",100,"calc","add100","+",100,"calc","add100","+",100,"word","beachWord","+",100,"fill","beachFill","+",100],["calc","sub100","-",100,"calc","sub100","-",100,"calc","sub100","-",100,"word","beachWord","-",100,"fill","beachFill","-",100],["calc","chain100","+",100,"calc","chain100","+",100,"calc","chain100","+",100,"word","beachWord",void 0,100,"logic","beachLogic",void 0,100],["calc","chain100","-",100,"calc","chain100","-",100,"calc","chain100","-",100,"word","beachWord",void 0,100,"fill","beachFill",void 0,100],["calc","add100","+",100,"calc","sub100","-",100,"fill","beachFill",void 0,100,"word","beachWord",void 0,100,"logic","beachLogic",void 0,100],["sequence","beachSequence",void 0,100,"sequence","beachSequence",void 0,100,"fill","beachFill",void 0,100,"word","beachWord",void 0,100,"logic","beachLogic",void 0,100],["mulConcept","beachMulConcept","×",6,"mulConcept","beachMulConcept","×",6,"calc","mul6","×",6,"word","beachWord","×",6,"sequence","beachSequence",void 0,6],["calc","mul6","×",6,"calc","mul6","×",6,"calc","mul10","×",9,"word","beachWord","×",9,"fill","beachFill","×",9],["calc","mul10","×",9,"calc","mul10","×",9,"fill","beachFill","×",9,"word","beachWord","×",9,"logic","beachLogic",void 0,9],["calc","add100","+",100,"calc","mul10","×",9,"word","beachWord",void 0,100,"word","beachWord",void 0,100,"logic","beachLogic",void 0,100],["calc","mul6","×",2,"calc","mul6","×",2,"mulConcept","beachMulConcept","×",2,"word","beachWord","×",2,"fill","beachFill","×",2],["calc","mul6","×",4,"calc","mul6","×",3,"fill","beachFill","×",4,"word","beachWord","×",4,"sequence","beachSequence",void 0,4],["calc","mul6","×",5,"calc","mul6","×",5,"mulConcept","beachMulConcept","×",5,"word","beachWord","×",5,"fill","beachFill","×",5],["calc","mul10","×",9,"calc","mul10","×",9,"calc","mul6","×",5,"word","beachWord","×",9,"logic","beachLogic",void 0,9],["average","beachAverage","÷",5,"average","beachAverage","÷",5,"mulConcept","beachMulConcept","×",5,"word","beachWord","÷",5,"fill","beachFill","÷",5],["division","beachDivision","÷",100,"division","beachDivision","÷",100,"division","beachDivision","÷",100,"word","beachWord","÷",100,"fill","beachFill","÷",100],["calc","mulDiv","×",9,"calc","mulDiv","÷",100,"division","beachDivision","÷",100,"word","beachWord",void 0,100,"logic","beachLogic",void 0,100],["division","beachDivision","÷",100,"calc","mul6","×",9,"word","beachWord","÷",100,"word","beachWord","×",9,"fill","beachFill","÷",100],["calc","mulDiv","×",9,"division","beachDivision","÷",100,"fill","beachFill",void 0,100,"word","beachWord",void 0,100,"logic","beachLogic",void 0,100],["calc","mul10","×",9,"division","beachDivision","÷",100,"word","beachWord",void 0,100,"word","beachWord",void 0,100,"logic","beachLogic",void 0,100],["calc","add100","+",100,"calc","mul10","×",9,"calc","mixSimple",void 0,100,"word","beachWord",void 0,100,"fill","beachFill",void 0,100],["calc","add100","+",100,"calc","sub100","-",100,"multiStep","beachMultiStep",void 0,100,"word","beachWord",void 0,100,"logic","beachLogic",void 0,100],["calc","mul10","×",9,"calc","mul10","×",9,"word","beachWord","×",9,"multiStep","beachMultiStep","×",9,"fill","beachFill","×",9],["division","beachDivision","÷",100,"division","beachDivision","÷",100,"word","beachWord","÷",100,"multiStep","beachMultiStep","÷",100,"fill","beachFill","÷",100],["calc","mulDiv","×",9,"division","beachDivision","÷",100,"fill","beachFill",void 0,100,"multiStep","beachMultiStep",void 0,100,"logic","beachLogic",void 0,100],["sequence","beachSequence",void 0,100,"logic","beachLogic",void 0,100,"fill","beachFill",void 0,100,"word","beachWord",void 0,100,"logic","beachLogic",void 0,100],["calc","mixSimple",void 0,100,"calc","add100","+",100,"multiStep","beachMultiStep",void 0,100,"word","beachWord",void 0,100,"logic","beachLogic",void 0,100],["calc","mix200",void 0,200,"calc","mulDiv",void 0,100,"multiStep","beachMultiStep",void 0,200,"word","beachWord",void 0,200,"logic","beachLogic",void 0,200],["logic","beachLogic",void 0,100,"sequence","beachSequence",void 0,100,"multiStep","beachMultiStep",void 0,100,"word","beachWord",void 0,100,"logic","beachLogic",void 0,100],["calc","mix200",void 0,200,"division","beachDivision","÷",100,"multiStep","beachMultiStep",void 0,200,"word","beachWord",void 0,200,"logic","beachLogic",void 0,200]],ds=[{difficulty:1,effortTier:1},{difficulty:1,effortTier:1},{difficulty:2,effortTier:1},{difficulty:2,effortTier:1},{difficulty:7,effortTier:2},{difficulty:3,effortTier:2},{difficulty:3,effortTier:2},{difficulty:2,effortTier:1},{difficulty:7,effortTier:2},{difficulty:8,effortTier:3},{difficulty:4,effortTier:3},{difficulty:5,effortTier:3},{difficulty:8,effortTier:3},{difficulty:10,effortTier:4},{difficulty:10,effortTier:4},{difficulty:10,effortTier:4},{difficulty:9,effortTier:4},{difficulty:9,effortTier:4},{difficulty:11,effortTier:5},{difficulty:11,effortTier:5},{difficulty:11,effortTier:5},{difficulty:11,effortTier:5},{difficulty:13,effortTier:6},{difficulty:13,effortTier:6},{difficulty:13,effortTier:6},{difficulty:12,effortTier:5},{difficulty:14,effortTier:5},{difficulty:14,effortTier:5},{difficulty:15,effortTier:5},{difficulty:16,effortTier:6},{difficulty:14,effortTier:5},{difficulty:14,effortTier:5},{difficulty:15,effortTier:5},{difficulty:15,effortTier:6},{difficulty:17,effortTier:6},{difficulty:17,effortTier:6},{difficulty:18,effortTier:6},{difficulty:17,effortTier:6},{difficulty:18,effortTier:7},{difficulty:18,effortTier:7},{difficulty:19,effortTier:7},{difficulty:19,effortTier:7},{difficulty:16,effortTier:6},{difficulty:17,effortTier:6},{difficulty:18,effortTier:7},{difficulty:13,effortTier:6},{difficulty:20,effortTier:8},{difficulty:20,effortTier:8},{difficulty:20,effortTier:8},{difficulty:20,effortTier:8}],us=["5以内加法","5以内减法","10以内加法","10以内减法","10以内混合加减","20以内不进位加法","20以内不退位减法","数字大小比较","数字顺序与规律","贝壳应用题","20以内进位加法","20以内退位减法","20以内混合运算","50以内整十数加减","两位数加一位数","两位数减一位数","两位数不进位加法","两位数不退位减法","算式填空","珍珠收集应用题","两位数进位加法","两位数退位减法","100以内连续加法","100以内连续减法","加减混合运算","数字规律填空","简单乘法概念","乘法口诀入门","乘法口诀练习","海盗藏宝综合挑战","2的乘法口诀","3、4的乘法口诀","5的乘法口诀","乘法混合练习","平均分概念","除法入门","乘除法基础混合","乘除法应用题","乘除法综合练习","珊瑚礁神秘宝藏挑战","加减乘混合基础","两步加减应用题","乘法应用题","除法应用题","乘除混合运算","数字规律与逻辑推理","多步骤综合应用题","综合运算挑战","海盗藏宝终极谜题","数字探险家终极挑战"],Ci=cs.map((e,t)=>{const i=t+1,r=Math.floor(t/10)+1,s=ds[t];return{id:i,region:r,name:us[t],effortTier:s.effortTier,mappedDifficulty:s.difficulty,blueprints:[je(e[0],e[1],e[2],e[3]),je(e[4],e[5],e[6],e[7]),je(e[8],e[9],e[10],e[11]),je(e[12],e[13],e[14],e[15]),je(e[16],e[17],e[18],e[19])]}});function Pe(e){return Ci[Math.max(0,Math.min(Ci.length-1,e-1))]}function mr(e){return Math.min(ve.length,Math.max(1,Math.ceil(e/10)))}const hs=5,fs={shell:{people:["小兔子","小螃蟹","海鸥姐姐","贝壳小精灵"],item:"贝壳"},pearl:{people:["小兔子","珍珠贝","海豚哥哥","小海龟"],item:"珍珠"},pirate:{people:["小海盗","小兔子船长","鹦鹉伙伴","海盗厨师"],item:"金币"},coral:{people:["小兔子","珊瑚虫","小丑鱼","海星朋友"],item:"珊瑚宝石"},treasure:{people:["小兔子","探险家伙伴","小螃蟹","鹦鹉"],item:"宝物"}};function ps(e,t,i,r){return{title:e,steps:t,visual:{type:"chain",chain:{steps:[{expression:i,result:r}]}}}}function K(e,t,i,r,s,o,n,a,l,c){const d=Pe(e),u=Math.max(i.max??0,o+5,10),m=s.match(/\d+\s*([+\-×÷])/)?.[1]??"+";return{id:`beach-${e}-${t+1}`,operandA:a,operandB:l,operator:m,expression:s,answer:o,options:Ht(o,c,u),difficulty:d.mappedDifficulty,knowledgePoint:i.knowledgePoint,hint:ps("跟着小兔子想一想",n,s,o),prompt:r,blueprintId:`${i.type}:${i.knowledgePoint}`,scene:"beach"}}function ms(e,t,i,r){let s=null;for(let o=0;o<200;o+=1){const n=Re(i.max&&i.max<=5?1:Pe(e).mappedDifficulty,r);if(n.knowledgePoint===i.knowledgePoint)return{...n,id:`beach-${e}-${t+1}`,prompt:void 0,blueprintId:i.knowledgePoint,scene:"beach"};s||(s=n)}return s?{...s,id:`beach-${e}-${t+1}`,blueprintId:i.knowledgePoint,scene:"beach"}:null}function gs(e,t,i,r){const s=i.max??20;let o=h(r,1,s),n=h(r,1,s);for(;o===n;)n=h(r,1,s);const a=Math.max(o,n),l=Math.min(o,n),c=`${a} > ${l}`;return K(e,t,i,`比一比：${o} 和 ${n}，哪个数更大？`,c,a,["先看十位，再看个位",`${a} 比 ${l} 大，选它`],o,n,r)}function ys(e,t,i,r){const s=i.max??20,o=i.op==="-",n=h(r,1,Math.min(5,Math.max(1,Math.floor(s/4))));if(o){const u=h(r,n*4+1,Math.max(n*4+1,s)),f=[u,u-n,u-n*2,u-n*3],m=f[3]-n,v=`${f[3]} - ${n}`;return K(e,t,i,`找规律：${f.join("、")}、（ ）`,v,m,[`每次少 ${n}`,`${f[3]} 再减 ${n} 就是 ${m}`],f[3],n,r)}const a=h(r,1,Math.max(1,s-n*3)),l=[a,a+n,a+n*2,a+n*3],c=l[3]+n,d=`${l[3]} + ${n}`;return K(e,t,i,`找规律：${l.join("、")}、（ ）`,d,c,[`每次多 ${n}`,`${l[3]} 再加 ${n} 就是 ${c}`],l[3],n,r)}function ks(e,t,i,r){const s=i.max??20,o=fs[i.theme??"treasure"],n=T(r,o.people),a=i.op&&["+","-","×","÷"].includes(i.op)?i.op:T(r,["+","-"]);let l,c,d,u,f;return a==="×"?(l=h(r,2,Math.min(9,s)),c=h(r,2,Math.min(9,s)),d=l*c,u=`${l} × ${c}`,f=`${n}找到了 ${c} 组${o.item}，每组 ${l} 个，一共有多少个？`):a==="÷"?(c=h(r,2,Math.min(9,s)),d=h(r,2,Math.min(12,Math.floor(s/c))),l=c*d,u=`${l} ÷ ${c}`,f=`${n}把 ${l} 个${o.item}平均分给 ${c} 个伙伴，每人分到几个？`):a==="-"?(l=h(r,2,s),c=h(r,1,l-1),d=l-c,u=`${l} - ${c}`,f=`${n}原来有 ${l} 个${o.item}，送给朋友 ${c} 个，还剩几个？`):(l=h(r,1,Math.max(1,s-1)),c=h(r,1,Math.max(1,s-l)),d=l+c,u=`${l} + ${c}`,f=`${n}上午捡到 ${l} 个${o.item}，下午又捡到 ${c} 个，一共捡到几个？`),K(e,t,i,f,u,d,[`先找出题里的两个数 ${l} 和 ${c}`,`用 ${u} 算出 ${d}`],l,c,r)}function $s(e,t,i,r){const s=i.max??20,o=i.op&&["+","-","×","÷"].includes(i.op)?i.op:T(r,["+","-"]);let n,a,l,c,d;return o==="×"?(n=h(r,2,Math.min(9,s)),l=h(r,2,Math.min(9,s)),a=n*l,c=`${a} ÷ ${n}`,d=`${n} × （ ）= ${a}，括号里是几？`):o==="÷"?(a=h(r,2,Math.min(9,s)),l=h(r,2,Math.min(12,Math.floor(s/a))),n=a*l,c=`${n} ÷ ${a}`,d=`（ ）÷ ${a} = ${l}，括号里是几？`):o==="-"?(n=h(r,2,s),l=h(r,1,n-1),a=n-l,c=`${n} - ${a}`,d=`${n} - （ ）= ${l}，括号里是几？`):(n=h(r,1,Math.max(1,s-1)),a=h(r,1,Math.max(1,s-n)),l=a,c=`${n} + ${a}`,d=`${n} + （ ）= ${n+a}，括号里是几？`),K(e,t,i,d,c,l,["把括号当成要找的数",`用 ${c} 算出 ${l}`],n,a,r)}function bs(e,t,i,r){const s=i.max??9,o=h(r,2,Math.min(9,s)),n=h(r,2,Math.min(9,s)),a=o*n;return K(e,t,i,`${o} 个 ${n} 相加是多少？也就是 ${o} × ${n}`,`${n} × ${o}`,a,[`${o} 个 ${n} 就是 ${n} × ${o}`,`结果是 ${a}`],o,n,r)}function ws(e,t,i,r){const s=h(r,2,Math.min(9,i.max??5)),o=h(r,1,Math.max(1,Math.floor((i.max??5)*3/s))),n=s*o;return K(e,t,i,`把 ${n} 个宝物平均分给 ${s} 个伙伴，每人几个？`,`${n} ÷ ${s}`,o,[`平均分就是除法：${n} ÷ ${s}`,`每人 ${o} 个`],n,s,r)}function vs(e,t,i,r){const s=i.max??100,o=h(r,2,Math.min(9,Math.max(2,Math.floor(Math.sqrt(s))))),n=h(r,2,Math.max(2,Math.min(12,Math.floor(s/o)))),a=o*n;return K(e,t,i,`${a} ÷ ${o} = ?`,`${a} ÷ ${o}`,n,[`想乘法：${o} × 几 = ${a}`,`答案是 ${n}`],a,o,r)}function xs(e,t,i,r){const s=i.max??100,o=i.op==="-",n=h(r,2,Math.min(9,Math.max(2,Math.floor(s/6))));if(o){const d=h(r,n*4+1,Math.max(n*4+1,s)),u=[d,d-n,d-n*2],f=u[2]-n;return K(e,t,i,`规律推理：${u.join("、")}、（ ）`,`${u[2]} - ${n}`,f,[`相邻两个数相差 ${n}`,`所以括号里是 ${f}`],u[2],n,r)}const a=h(r,1,Math.max(1,s-n*3)),l=[a,a+n,a+n*2],c=l[2]+n;return K(e,t,i,`规律推理：${l.join("、")}、（ ）`,`${l[2]} + ${n}`,c,[`相邻两个数相差 ${n}`,`所以括号里是 ${c}`],l[2],n,r)}function Es(e,t,i,r){const s=i.max??100,o=h(r,2,Math.min(20,s)),n=h(r,2,Math.min(9,s)),a=h(r,1,Math.max(1,Math.min(9,s))),l=o+n*a;return K(e,t,i,`小兔子先捡到 ${o} 个宝物，又找到 ${a} 组、每组 ${n} 个，一共多少个？`,`${o} + ${n} × ${a}`,l,[`先算乘法：${n} × ${a} = ${n*a}`,`再算加法：${o} + ${n*a} = ${l}`],o,n,r)}function Fs(e,t,i,r){const s=Math.max(20,i.max??100),o=r.next()<.5;let n,a,l,c,d,u;if(o){n=h(r,2,Math.max(2,Math.floor(s/2))),a=h(r,1,Math.max(1,Math.floor(s/3)));const f=n+a;l=h(r,1,Math.max(1,f-1)),c=f-l,d=`${n} + ${a} - ${l}`,u=[`先算 ${n} + ${a} = ${f}`,`再算 ${f} - ${l} = ${c}`]}else{n=h(r,Math.max(4,Math.floor(s/4)),s),a=h(r,1,n-1);const f=n-a;l=h(r,1,Math.max(1,s-f)),c=f+l,d=`${n} - ${a} + ${l}`,u=[`先算 ${n} - ${a} = ${f}`,`再算 ${f} + ${l} = ${c}`]}return K(e,t,i,`${d} = ?`,d,c,u,n,a,r)}function Ls(e,t,i,r){const s=i.max??20,o=i.op==="-"||i.op==="÷";let n,a,l,c,d,u;o?(n=h(r,2,s),a=h(r,1,n-1),l=n-a,c=`${n} - ${a}`,d=[`从 ${n} 里拿走 ${a}`,`剩下 ${l}`],u="sub100"):(n=h(r,1,Math.max(1,Math.floor(s*.6))),a=h(r,1,Math.max(1,s-n)),l=n+a,c=`${n} + ${a}`,d=[`把 ${n} 和 ${a} 合起来`,`一共 ${l}`],u="add100");const f={...i,knowledgePoint:u};return K(e,t,f,`${c} = ?`,c,l,d,n,a,r)}function Cs(e,t,i){const r=e.op==="×"||e.op==="÷",s=e.type==="calc"||e.type==="word"||e.type==="fill"||e.type==="mulConcept"||e.type==="average"||e.type==="division"||e.type==="multiStep",o=e.type==="sequence"||e.type==="logic";if(!s&&!r&&!o)return e;const n=i%2===0?"-":"+";return t?s||r?{...e,type:"chainMix",knowledgePoint:"beachChainMix",op:void 0,max:Math.max(100,e.max??100)}:e:s||r?{...e,type:"lowAgeCalc",op:n,max:e.max??20}:{...e,op:n}}function Mi(e,t,i,r){switch(i.type){case"calc":return ms(e,t,i,r);case"compare":return gs(e,t,i,r);case"sequence":return ys(e,t,i,r);case"word":return ks(e,t,i,r);case"fill":return $s(e,t,i,r);case"mulConcept":return bs(e,t,i,r);case"average":return ws(e,t,i,r);case"division":return vs(e,t,i,r);case"logic":return xs(e,t,i,r);case"multiStep":return Es(e,t,i,r);case"chainMix":return Fs(e,t,i,r);case"lowAgeCalc":return Ls(e,t,i,r);default:return null}}function Ms(e,t=L,i=!0){const r=Pe(e),s=e>=31,o=r.blueprints.map((l,c)=>i?Cs(l,s,c):l),n=[],a=new Set;for(o.forEach((l,c)=>{let d=null;for(let u=0;u<300;u+=1){const f=Mi(e,c,l,t);if(!f)break;const m=`${f.expression}|${f.prompt??""}`;if(!a.has(m)){a.add(m),d=f;break}u===299&&(d=f)}d&&n.push(d)});n.length<hs;){const l=n.length,c=Mi(e,l,o[l]??r.blueprints[l],t);c&&n.push(c)}return n}As();function As(){const e=new Set;for(const t of Array.from({length:50},(i,r)=>r+1))for(const i of Pe(t).blueprints)e.add(i.knowledgePoint);return Array.from(e)}const gr=5,it=10,zt=10,Ss=["A","B","C","D","E"];function ht(e,t){return`${Ss[e-1]??"A"}${t}`}function ei(){const e={};for(let t=1;t<=gr;t+=1)for(let i=1;i<=zt;i+=1)e[ht(t,i)]="available";return{version:1,completedLevels:[],bestStars:{},digTokens:0,pits:e,treasureCollection:{},regionRewards:[],noRareStreak:0,treasureBags:{},pendingDig:null,challengeIds:[],lowAgeMode:!0}}function ke(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function Ct(e,t=0){return typeof e=="number"&&Number.isFinite(e)&&e>=0?Math.floor(e):t}function Bs(e){const t=ei();if(!ke(e))return t;const i={...t.pits};if(ke(e.pits))for(const c of Object.keys(t.pits)){const d=e.pits[c];(d==="digging"||d==="dug"||d==="reward-revealed")&&(i[c]=d)}const r=Array.isArray(e.completedLevels)?e.completedLevels.filter(c=>typeof c=="string"&&/^b-\d+$/.test(c)):[],s={};if(ke(e.bestStars))for(const[c,d]of Object.entries(e.bestStars))/^b-\d+$/.test(c)&&typeof d=="number"&&(s[c]=Math.max(1,Math.min(3,Math.floor(d))));const o={};if(ke(e.treasureCollection))for(const[c,d]of Object.entries(e.treasureCollection))ke(d)&&typeof d.count=="number"&&d.count>0&&(o[c]={count:Math.floor(d.count),firstFoundAt:typeof d.firstFoundAt=="number"?d.firstFoundAt:Date.now()});const n=e.pendingDig,a=ke(n)&&typeof n.tokenId=="string"&&typeof n.pitId=="string"&&typeof n.treasureId=="string"&&typeof n.createdAt=="number"?{tokenId:n.tokenId,pitId:n.pitId,treasureId:n.treasureId,rarity:n.rarity==="rare"||n.rarity==="epic"||n.rarity==="legendary"?n.rarity:"common",coins:Ct(n.coins),pityTriggered:n.pityTriggered===!0,createdAt:n.createdAt,committed:n.committed===!0}:null,l={};if(ke(e.treasureBags))for(const[c,d]of Object.entries(e.treasureBags)){if(!/^[1-5]:(common|rare|epic|legendary)$/.test(c)||!Array.isArray(d))continue;const u=Array.from(new Set(d.filter(f=>typeof f=="string"&&V[f]!==void 0))).slice(0,32);u.length>0&&(l[c]=u)}return{version:1,completedLevels:r,bestStars:s,pits:i,treasureCollection:o,regionRewards:Array.isArray(e.regionRewards)?e.regionRewards.filter(c=>typeof c=="string"):[],noRareStreak:Ct(e.noRareStreak),treasureBags:l,digTokens:r.length>0?Ct(e.digTokens):0,pendingDig:a,challengeIds:Array.isArray(e.challengeIds)?e.challengeIds.filter(c=>typeof c=="string").slice(0,30):[],lowAgeMode:e.lowAgeMode!==!1}}function I(e){return e.beachProgress||(e.beachProgress=ei()),e.beachProgress}function yr(e,t){return e.completedLevels.includes(`b-${t}`)}function Ts(e,t){const i=(t-1)*it+1;for(let r=i;r<i+it;r+=1)if(!yr(e,r))return!1;return!0}function js(e,t){for(let i=1;i<=zt;i+=1){const r=e.pits[ht(t,i)];if(r!=="dug"&&r!=="reward-revealed")return!1}return!0}function ti(e,t){return Ts(e,t)&&js(e,t)}function rt(e,t){return!0}function Ds(e,t){let i=0;for(let r=1;r<=zt;r+=1){const s=e.pits[ht(t,r)];(s==="dug"||s==="reward-revealed")&&(i+=1)}return i}function Qs(e,t){const i=(t-1)*it+1;let r=0;for(let s=i;s<i+it;s+=1)yr(e,s)&&(r+=1);return r}function Rs(e,t,i,r){const s=I(e);if(!ti(s,t)||s.regionRewards.includes(i))return!1;if(s.regionRewards.push(i),i==="legendary-explorer")e.unlockedStyles.includes("explorer")||e.unlockedStyles.push("explorer"),e.rabbitStyle="explorer";else{const o=i.split(":")[0];e.ownedAccessories.some(a=>`${a.slot}:${a.colorName}`===i)||e.ownedAccessories.push({slot:o,colorName:ls[i]??"阳光金",label:r})}return!0}function Is(e){return e>=5?3:e>=3?2:1}const Ns={1:0,2:3,3:5};function Ps(e,t,i,r,s,o,n){const a=I(e),l=`b-${t}`,c=Is(r),d=a.completedLevels.includes(l);if(a.challengeIds.includes(i))return{applied:!1,coins:0,stars:a.bestStars[l]??c,digTokenGranted:!1,carrots:0};const u=mr(t),f=d?0:Xt(u).coinsPerLevel+Ns[c];return e.totalCoins+=f,e.totalCarrots+=s,e.lifetimeCarrots+=s,e.totalActiveAnswerMs+=Math.max(0,o),e.validSubmissionCount+=Math.max(0,n),d||(a.completedLevels.push(l),a.bestStars[l]=Math.max(a.bestStars[l]??0,c)),a.digTokens+=1,a.challengeIds.unshift(i),a.challengeIds=a.challengeIds.slice(0,30),{applied:!d,coins:f,stars:c,digTokenGranted:!0,carrots:s}}function Os(e,t,i){const r=I(e),s=t.def.id,o=r.treasureCollection[s];if(o){o.count+=1;const a=Math.max(1,Math.round(t.coins*os[t.rarity]));return e.totalCoins+=a,{firstDiscovery:!1,convertedCoins:a,bonusCoins:0}}r.treasureCollection[s]={count:1,firstFoundAt:Date.now()};const n=V[s]?.firstBonus??2;return e.totalCoins+=n,{firstDiscovery:!0,convertedCoins:0,bonusCoins:n}}Object.keys(V).length;function qs(e,t){if(t>=ns){const r=Lt.slice(1).map(n=>Li[n]),s=r.reduce((n,a)=>n+a,0);let o=e.next()*s;for(let n=0;n<r.length;n+=1)if(o-=r[n],o<=0)return{rarity:Lt[n+1],pity:!0};return{rarity:"rare",pity:!0}}let i=e.next();for(const r of Lt)if(i-=Li[r],i<=0)return{rarity:r,pity:!1};return{rarity:"common",pity:!1}}function _s(e,t,i,r){const{rarity:s,pity:o}=qs(t,i),n=Xt(e).treasures.filter(u=>V[u]?.rarity===s),a=n.length>0?n:ss[s];let l;if(r){const u=`${e}:${s}`,f=Array.isArray(r.treasureBags[u])?r.treasureBags[u].filter(v=>a.includes(v)):[],m=f.length>0?f:ze(t,a);l=m.shift()??a[0],r.treasureBags[u]=m}else l=a[Math.floor(t.next()*a.length)%a.length];const c=V[l]??V[a[0]],d=h(t,c.coins[0],c.coins[1]);return{def:c,rarity:s,coins:d,pityTriggered:o}}function kr(e){const t=e.charAt(0).toUpperCase();return Math.max(1,Math.min(gr,t.charCodeAt(0)-64))}function Gs(e,t){const i=I(e),r=i.pits[t];return i.completedLevels.length>0&&i.digTokens>0&&(r==="available"||r==="dug"||r==="reward-revealed")&&!i.pendingDig}function Us(e,t,i=L){if(!Gs(e,t))return null;const r=I(e),s=kr(t),o=_s(s,i,r.noRareStreak,r),n={tokenId:`beach:${Date.now().toString(36)}-${Math.floor(i.next()*1e6).toString(36)}`,pitId:t,treasureId:o.def.id,rarity:o.rarity,coins:o.coins,pityTriggered:o.pityTriggered,createdAt:Date.now(),committed:!1};return r.noRareStreak=o.rarity==="common"&&!o.pityTriggered?r.noRareStreak+1:0,r.digTokens-=1,r.pits[t]="digging",r.pendingDig=n,n}function Ai(e,t=L){const i=I(e),r=i.pendingDig;if(!r||r.committed)return null;r.committed=!0;const o={def:V[r.treasureId]??V.shell,rarity:r.rarity,coins:r.coins,pityTriggered:r.pityTriggered};e.totalCoins+=r.coins;const n=Os(e,o);i.pits[r.pitId]="reward-revealed";const a=kr(r.pitId);let l;if(ti(i,a)){const c=Xt(a);Rs(e,a,c.rewardId,c.rewardLabel)&&(l=c.rewardId)}return i.pendingDig=null,{committed:!0,pitId:r.pitId,treasureId:o.def.id,rarity:o.rarity,coins:r.coins+n.convertedCoins+n.bonusCoins,firstDiscovery:n.firstDiscovery,convertedCoins:n.convertedCoins,regionReward:l}}function Zs(e){const t=I(e).pendingDig;return t?{def:V[t.treasureId]??V.shell,rarity:t.rarity,coins:t.coins,pityTriggered:t.pityTriggered}:null}function Hs(e,t){const i=I(e),r=document.createElement("section");return r.className="page page-beach-hub",r.innerHTML=`
    <div class="beach-hub-head">
      <button class="back-btn" type="button" data-action="home">← 主页</button>
      <h1>🏖️ 沙滩挖宝</h1>
      <button class="beach-token-chip" type="button" data-action="quick-dig">${O()} 挖宝机会 <strong>${i.digTokens}</strong></button>
    </div>
    <p>完成数学挑战，每关获得一次挖宝机会。五个海滩等你来探索！</p>
    <div class="beach-mode-row">
      <span class="beach-mode-label">低龄模式 ${i.lowAgeMode?"（已开启 · 不出乘除）":"（已关闭 · 含乘除）"}</span>
      <button class="btn btn-secondary btn-mini" type="button" data-action="toggle-low-age">${i.lowAgeMode?"关闭低龄模式":"开启低龄模式"}</button>
    </div>
    <div class="beach-region-list">
      ${ve.map(s=>{rt(i,s.id);const o=Qs(i,s.id),n=Ds(i,s.id),a=ti(i,s.id);return`
          <article class="beach-region-card ">
            <h2>${s.name}</h2>
            <p>${s.subtitle}</p>
            <p>关卡 ${o}/10 · 沙坑 ${n}/10 · 首通 ${s.coinsPerLevel} 金币</p>
            <div class="beach-region-progress"><span style="width:${(o+n)*5}%"></span></div>
            <div class="beach-reward-note">${a?"区域探索完成！":`完成奖励：${s.rewardLabel}`}</div>
            <div class="beach-region-actions">
              <button class="btn btn-primary btn-mini" type="button" data-region-levels="${s.id}" >挑战关卡</button>
              <button class="btn btn-secondary btn-mini" type="button" data-region-dig="${s.id}" >${i.digTokens>0||i.pendingDig?"去挖宝":"先挑战关卡"}</button>
            </div>
          </article>`}).join("")}
    </div>
    <div class="beach-hub-actions">
      <button class="btn btn-ghost" type="button" data-action="collection">宝物图鉴</button>
    </div>
  `,r.querySelector('[data-action="home"]')?.addEventListener("click",t.onHome),r.querySelector('[data-action="quick-dig"]')?.addEventListener("click",t.onQuickDig),r.querySelector('[data-action="collection"]')?.addEventListener("click",t.onCollection),r.querySelector('[data-action="toggle-low-age"]')?.addEventListener("click",t.onToggleLowAge),r.querySelectorAll("[data-region-levels]").forEach(s=>{s.addEventListener("click",()=>t.onLevels(Number(s.dataset.regionLevels)))}),r.querySelectorAll("[data-region-dig]").forEach(s=>{s.addEventListener("click",()=>t.onDig(Number(s.dataset.regionDig)))}),r}function Ws(e,t,i){const r=I(e),s=document.createElement("section");s.className="page page-levels";const o=(t-1)*10+1;return s.innerHTML=`
    <div class="beach-hub-head">
      <button class="back-btn" type="button" data-action="back">← 返回海滩</button>
      <h1>${ve[t-1].name}</h1>
    </div>
    <p>每关 5 道题，首次通关获得 1 次挖宝机会。</p>
    <div class="beach-level-grid">
      ${Array.from({length:10},(n,a)=>{const l=o+a,c=r.completedLevels.includes(`b-${l}`),d=r.bestStars[`b-${l}`]??0;return`<button class="beach-level-btn ${c?"is-done":""}" type="button" data-level="${l}">
          第 ${l} 关<small>${c?"★".repeat(d):"未通关"}</small>
        </button>`}).join("")}
    </div>
  `,s.querySelector('[data-action="back"]')?.addEventListener("click",i.onBack),s.querySelectorAll("[data-level]").forEach(n=>{n.addEventListener("click",()=>i.onPick(Number(n.dataset.level)))}),s}function Js(e,t,i,r){const s=I(e),o=document.createElement("section");o.className="page page-beach-dig";const n=s.digTokens>0&&!i.digging&&!s.pendingDig;return o.innerHTML=`
    <div class="beach-map-head">
      <button class="back-btn" type="button" data-action="home">← 主页</button>
      <h1>${ve[t-1].name} · 挖宝</h1>
      <div class="beach-token-chip">${O()} 挖宝机会 <strong>${s.digTokens}</strong></div>
    </div>
    <div class="beach-region-tabs">
      ${ve.map(a=>`<button class="beach-region-tab ${a.id===t?"is-active":""}" type="button" data-region="${a.id}" ${rt(s,a.id)?"":"disabled"}>${a.name}</button>`).join("")}
    </div>
    <div class="beach-map" data-map>
      ${Array.from({length:10},(a,l)=>{const c=ht(t,l+1),d=s.pits[c]??"available",u=as[l],f=d==="dug"||d==="reward-revealed";return`<button class="beach-pit ${i.selectedPit===c?"is-selected":""} ${f?"is-dug":""} ${d==="digging"?"is-digging":""}"
          type="button" data-pit="${c}" style="left:${u.left}%;top:${u.top}%" title="${f?"这个沙坑可以再次挖掘":"在这里挖一挖"}" ${d==="digging"||!n?"disabled":""}>
          ${Cn(f)}<span class="beach-pit-label">${c}${f?" ✓":""}</span>
        </button>`}).join("")}
    </div>
    ${s.digTokens<=0?'<div class="beach-dig-hint">完成数学挑战，就能继续寻宝啦！</div>':""}
    ${i.selectedPit&&n?`<div class="beach-dig-confirm">
      <span>要在这里挖一挖吗？选中的沙坑：<strong>${i.selectedPit}</strong></span>
      <button class="btn btn-primary btn-mini" type="button" data-action="confirm">开始挖宝</button>
      <button class="btn btn-ghost btn-mini" type="button" data-action="cancel">再选一个</button>
    </div>`:""}
    <div class="beach-hub-actions">
      <button class="btn btn-secondary" type="button" data-action="levels">去挑战关卡</button>
      <button class="btn btn-ghost" type="button" data-action="collection">宝物图鉴</button>
    </div>
  `,o.querySelector('[data-action="home"]')?.addEventListener("click",r.onHome),o.querySelector('[data-action="levels"]')?.addEventListener("click",r.onLevels),o.querySelector('[data-action="collection"]')?.addEventListener("click",r.onCollection),o.querySelector('[data-action="confirm"]')?.addEventListener("click",r.onConfirm),o.querySelector('[data-action="cancel"]')?.addEventListener("click",r.onCancel),o.querySelectorAll("[data-region]").forEach(a=>{a.addEventListener("click",()=>r.onRegion(Number(a.dataset.region)))}),o.querySelectorAll("[data-pit]").forEach(a=>{a.addEventListener("click",()=>{const l=a.dataset.pit;!l||s.pits[l]==="digging"||s.digTokens<=0||r.onPick(l)})}),o}const Vs={common:"普通",rare:"稀有",epic:"史诗",legendary:"传奇"};function Si(e,t){const i=V[e.treasureId],r=document.createElement("div");return r.className="beach-reveal",r.innerHTML=`
    <div class="beach-reveal-card">
      <h2>挖到宝物啦！</h2>
      <div class="beach-reveal-art">${dr(i?.art??"shell")}</div>
      <div class="beach-reveal-rarity" data-rarity="${e.rarity}">${Vs[e.rarity]} · ${i?.name??"神秘宝物"}</div>
      <div class="beach-reveal-coins">${O()} +${e.coins} 金币</div>
      <p>${e.firstDiscovery?"✨ 图鉴首次发现，额外奖励已发放！":`重复宝物已折算 ${e.convertedCoins} 金币，没有浪费～`}</p>
      ${e.regionReward?`<p>${F(!0)} 区域探索完成，获得神秘奖励！</p>`:""}
      <div class="beach-reveal-actions">
        <button class="btn btn-primary" type="button" data-action="continue">继续挖宝</button>
        <button class="btn btn-ghost" type="button" data-action="home">返回主页</button>
      </div>
    </div>
  `,r.querySelector('[data-action="continue"]')?.addEventListener("click",t.onContinue),r.querySelector('[data-action="home"]')?.addEventListener("click",t.onHome),r}function Ks(e,t){const i=I(e),r=document.createElement("section");r.className="page page-beach-collection";const s=Object.keys(V).length,o=Object.keys(i.treasureCollection).length;return r.innerHTML=`
    <div class="beach-hub-head">
      <button class="back-btn" type="button" data-action="back">← 返回海滩</button>
      <h1>宝物图鉴 ${o}/${s}</h1>
    </div>
    <p>挖到新宝物会点亮图鉴；重复宝物会自动变成金币，不会浪费。</p>
    <div class="beach-collection-grid">
      ${Object.values(V).map(n=>{const a=i.treasureCollection[n.id];return`<div class="beach-collection-item ${a?"":"is-locked"}">
          ${dr(n.art)}
          <div><strong>${a?n.name:"？？？"}</strong></div>
          <small>${a?`已找到 ${a.count} 个`:"还没发现"}</small>
        </div>`}).join("")}
    </div>
  `,r.querySelector('[data-action="back"]')?.addEventListener("click",t.onBack),r}function Ys(e,t,i,r,s){return{type:t,knowledgePoint:i,op:r,max:s,theme:["forest","waterfall","swamp","ruins","temple"][e-1]}}const Xs=[["calc","add10","+",5,"calc","add10","+",5,"calc","add10","+",10,"word","jungleWord","+",10,"compare","jungleCompare",void 0,10],["calc","sub10","-",5,"calc","sub10","-",5,"calc","sub10","-",10,"word","jungleWord","-",10,"fill","jungleFill","-",10],["calc","add10","+",10,"calc","add10","+",10,"calc","add10","+",10,"word","jungleWord","+",10,"sequence","jungleSequence",void 0,10],["calc","sub10","-",10,"calc","sub10","-",10,"calc","sub10","-",10,"word","jungleWord","-",10,"logic","jungleLogic",void 0,10],["calc","add10","+",10,"calc","sub10","-",10,"fill","jungleFill",void 0,10,"word","jungleWord",void 0,10,"compare","jungleCompare",void 0,10],["calc","add10","+",10,"calc","add10","+",10,"calc","add10","+",10,"word","jungleWord","+",10,"sequence","jungleSequence",void 0,10],["calc","sub10","-",10,"calc","sub10","-",10,"fill","jungleFill","-",10,"word","jungleWord","-",10,"logic","jungleLogic",void 0,10],["compare","jungleCompare",void 0,10,"compare","jungleCompare",void 0,10,"fill","jungleFill",void 0,10,"word","jungleWord",void 0,10,"chainMix","jungleChainMix",void 0,10],["sequence","jungleSequence",void 0,10,"sequence","jungleSequence",void 0,10,"fill","jungleFill",void 0,10,"word","jungleWord",void 0,10,"logic","jungleLogic",void 0,10],["calc","add10","+",10,"calc","sub10","-",10,"chainMix","jungleChainMix",void 0,10,"word","jungleWord",void 0,10,"logic","jungleLogic",void 0,10],["calc","add20NoCarry","+",20,"calc","add20NoCarry","+",20,"calc","add20NoCarry","+",20,"word","jungleWord","+",20,"fill","jungleFill","+",20],["calc","sub20NoBorrow","-",20,"calc","sub20NoBorrow","-",20,"calc","sub20NoBorrow","-",20,"word","jungleWord","-",20,"sequence","jungleSequence",void 0,20],["calc","add20Carry","+",20,"calc","add20Carry","+",20,"calc","add20Carry","+",20,"word","jungleWord","+",20,"fill","jungleFill","+",20],["calc","sub20Borrow","-",20,"calc","sub20Borrow","-",20,"calc","sub20Borrow","-",20,"word","jungleWord","-",20,"logic","jungleLogic",void 0,20],["calc","chain20",void 0,20,"calc","chain20",void 0,20,"multiStep","jungleMultiStep",void 0,20,"word","jungleWord",void 0,20,"fill","jungleFill",void 0,20],["calc","chain20",void 0,20,"calc","chain20",void 0,20,"chainMix","jungleChainMix",void 0,20,"word","jungleWord",void 0,20,"logic","jungleLogic",void 0,20],["calc","add20Carry","+",20,"calc","sub20Borrow","-",20,"multiStep","jungleMultiStep",void 0,20,"word","jungleWord",void 0,20,"sequence","jungleSequence",void 0,20],["compare","jungleCompare",void 0,20,"fill","jungleFill",void 0,20,"multiStep","jungleMultiStep",void 0,20,"word","jungleWord",void 0,20,"logic","jungleLogic",void 0,20],["chainMix","jungleChainMix",void 0,20,"chainMix","jungleChainMix",void 0,20,"fill","jungleFill",void 0,20,"word","jungleWord",void 0,20,"logic","jungleLogic",void 0,20],["calc","chain20",void 0,20,"multiStep","jungleMultiStep",void 0,20,"chainMix","jungleChainMix",void 0,20,"word","jungleWord",void 0,20,"logic","jungleLogic",void 0,20],["calc","add50","+",50,"calc","add50","+",50,"calc","add50","+",50,"word","jungleWord","+",50,"fill","jungleFill","+",50],["calc","sub50","-",50,"calc","sub50","-",50,"calc","sub50","-",50,"word","jungleWord","-",50,"sequence","jungleSequence",void 0,50],["calc","add50","+",50,"calc","sub50","-",50,"chainMix","jungleChainMix",void 0,50,"word","jungleWord",void 0,50,"logic","jungleLogic",void 0,50],["calc","add100","+",100,"calc","add100","+",100,"calc","add100","+",100,"word","jungleWord","+",100,"fill","jungleFill","+",100],["calc","sub100","-",100,"calc","sub100","-",100,"calc","sub100","-",100,"word","jungleWord","-",100,"fill","jungleFill","-",100],["calc","chain100","+",100,"calc","chain100","-",100,"chainMix","jungleChainMix",void 0,100,"word","jungleWord",void 0,100,"logic","jungleLogic",void 0,100],["chainMix","jungleChainMix",void 0,100,"chainMix","jungleChainMix",void 0,100,"multiStep","jungleMultiStep",void 0,100,"word","jungleWord",void 0,100,"fill","jungleFill",void 0,100],["sequence","jungleSequence",void 0,100,"logic","jungleLogic",void 0,100,"multiStep","jungleMultiStep",void 0,100,"word","jungleWord",void 0,100,"chainMix","jungleChainMix",void 0,100],["calc","add100","+",100,"calc","sub100","-",100,"chainMix","jungleChainMix",void 0,100,"word","jungleWord",void 0,100,"logic","jungleLogic",void 0,100],["chainMix","jungleChainMix",void 0,100,"multiStep","jungleMultiStep",void 0,100,"chainMix","jungleChainMix",void 0,100,"word","jungleWord",void 0,100,"logic","jungleLogic",void 0,100],["mulConcept","jungleMulConcept","×",6,"mulConcept","jungleMulConcept","×",6,"calc","mul6","×",6,"word","jungleWord","×",6,"sequence","jungleSequence",void 0,6],["calc","mul6","×",6,"calc","mul6","×",6,"calc","mul10","×",9,"word","jungleWord","×",9,"fill","jungleFill","×",9],["calc","mul10","×",9,"calc","mul10","×",9,"mulConcept","jungleMulConcept","×",9,"word","jungleWord","×",9,"logic","jungleLogic",void 0,9],["average","jungleAverage","÷",6,"average","jungleAverage","÷",6,"division","jungleDivision","÷",100,"word","jungleWord","÷",100,"fill","jungleFill","÷",100],["division","jungleDivision","÷",100,"division","jungleDivision","÷",100,"division","jungleDivision","÷",100,"word","jungleWord","÷",100,"fill","jungleFill","÷",100],["calc","mulDiv","×",9,"calc","mulDiv","÷",100,"division","jungleDivision","÷",100,"word","jungleWord",void 0,100,"logic","jungleLogic",void 0,100],["division","jungleDivision","÷",100,"calc","mul6","×",9,"word","jungleWord","÷",100,"word","jungleWord","×",9,"fill","jungleFill","÷",100],["calc","mulDiv","×",9,"division","jungleDivision","÷",100,"multiStep","jungleMultiStep",void 0,100,"word","jungleWord",void 0,100,"logic","jungleLogic",void 0,100],["mulConcept","jungleMulConcept","×",9,"division","jungleDivision","÷",100,"calc","mulDiv",void 0,100,"word","jungleWord",void 0,100,"logic","jungleLogic",void 0,100],["calc","mulDiv","×",9,"division","jungleDivision","÷",100,"multiStep","jungleMultiStep",void 0,100,"word","jungleWord",void 0,100,"logic","jungleLogic",void 0,100],["calc","mixSimple",void 0,100,"calc","mixSimple",void 0,100,"multiStep","jungleMultiStep",void 0,100,"word","jungleWord",void 0,100,"fill","jungleFill",void 0,100],["calc","mixSimple",void 0,100,"calc","add100","+",100,"calc","mul6","×",9,"word","jungleWord",void 0,100,"logic","jungleLogic",void 0,100],["division","jungleDivision","÷",100,"calc","mul10","×",9,"multiStep","jungleMultiStep",void 0,100,"word","jungleWord",void 0,100,"fill","jungleFill",void 0,100],["calc","mixSimple",void 0,100,"division","jungleDivision","÷",100,"multiStep","jungleMultiStep",void 0,100,"word","jungleWord",void 0,100,"logic","jungleLogic",void 0,100],["calc","mix200",void 0,200,"calc","mulDiv",void 0,100,"multiStep","jungleMultiStep",void 0,200,"word","jungleWord",void 0,200,"fill","jungleFill",void 0,200],["calc","mix200",void 0,200,"division","jungleDivision","÷",100,"calc","mul10","×",9,"word","jungleWord",void 0,200,"logic","jungleLogic",void 0,200],["sequence","jungleSequence",void 0,100,"logic","jungleLogic",void 0,100,"multiStep","jungleMultiStep",void 0,200,"word","jungleWord",void 0,200,"logic","jungleLogic",void 0,200],["calc","mix200",void 0,200,"calc","mixSimple",void 0,100,"multiStep","jungleMultiStep",void 0,200,"word","jungleWord",void 0,200,"logic","jungleLogic",void 0,200],["calc","mix200",void 0,200,"division","jungleDivision","÷",100,"multiStep","jungleMultiStep",void 0,200,"word","jungleWord",void 0,200,"logic","jungleLogic",void 0,200],["calc","mix200",void 0,200,"calc","mulDiv",void 0,100,"multiStep","jungleMultiStep",void 0,200,"word","jungleWord",void 0,200,"logic","jungleLogic",void 0,200]],zs=[{difficulty:1,effortTier:1},{difficulty:1,effortTier:1},{difficulty:2,effortTier:1},{difficulty:2,effortTier:1},{difficulty:3,effortTier:2},{difficulty:3,effortTier:2},{difficulty:3,effortTier:2},{difficulty:4,effortTier:2},{difficulty:5,effortTier:2},{difficulty:6,effortTier:3},{difficulty:3,effortTier:2},{difficulty:3,effortTier:2},{difficulty:4,effortTier:3},{difficulty:5,effortTier:3},{difficulty:6,effortTier:3},{difficulty:7,effortTier:3},{difficulty:7,effortTier:4},{difficulty:8,effortTier:4},{difficulty:8,effortTier:4},{difficulty:9,effortTier:4},{difficulty:8,effortTier:4},{difficulty:8,effortTier:4},{difficulty:9,effortTier:4},{difficulty:10,effortTier:5},{difficulty:10,effortTier:5},{difficulty:11,effortTier:5},{difficulty:11,effortTier:5},{difficulty:12,effortTier:5},{difficulty:12,effortTier:6},{difficulty:13,effortTier:6},{difficulty:13,effortTier:6},{difficulty:12,effortTier:5},{difficulty:13,effortTier:6},{difficulty:14,effortTier:6},{difficulty:15,effortTier:6},{difficulty:15,effortTier:6},{difficulty:16,effortTier:7},{difficulty:16,effortTier:7},{difficulty:16,effortTier:7},{difficulty:17,effortTier:7},{difficulty:17,effortTier:7},{difficulty:15,effortTier:6},{difficulty:16,effortTier:7},{difficulty:17,effortTier:7},{difficulty:17,effortTier:7},{difficulty:18,effortTier:7},{difficulty:18,effortTier:7},{difficulty:19,effortTier:8},{difficulty:19,effortTier:8},{difficulty:20,effortTier:8},{difficulty:20,effortTier:8}],eo=["5以内加法","5以内减法","10以内加法","10以内减法","10以内混合","森林加法练习","森林减法练习","比一比大小","找数字规律","森林守护挑战","20以内不进位加法","20以内不退位减法","20以内进位加法","20以内退位减法","两步连加连减","三个数加减混合","瀑布加减应用","算式填空","连对挑战","瀑布探险挑战","50以内加法","50以内减法","沼泽加减混合","100以内加法","100以内减法","100以内连加减","三个数加减混合","荷叶找规律","沼泽加减应用","萤火收藏挑战","乘法概念入门","乘法口诀练习","射线石碑乘法","平均分概念","除法入门","乘除法基础混合","乘除法应用题","遗迹机关挑战","符文计算题","远古文明挑战","三数四则混合","加减乘混合","除法应用题","神殿阶梯挑战","200以内综合","黄金计算谜题","数字规律推理","多步骤综合应用","神殿终极谜题","丛林传奇挑战"],Bi=Xs.map((e,t)=>{const i=t+1,r=Math.floor(t/10)+1,s=zs[t],o=(n,a,l,c)=>Ys(r,n,a,l,c);return{id:i,region:r,name:eo[t],effortTier:s.effortTier,mappedDifficulty:s.difficulty,blueprints:[o(e[0],e[1],e[2],e[3]),o(e[4],e[5],e[6],e[7]),o(e[8],e[9],e[10],e[11]),o(e[12],e[13],e[14],e[15]),o(e[16],e[17],e[18],e[19])]}});function ft(e){return Bi[Math.max(0,Math.min(Bi.length-1,e-1))]}function Nt(e){return Math.min(Z.length,Math.max(1,Math.ceil(e/10)))}const to=5,io={forest:{people:["小兔子","小猴子","小熊猫","小树懒"],item:"野果"},waterfall:{people:["小兔子","小象","巨嘴鸟","小鹦鹉"],item:"水桶"},swamp:{people:["小兔子","小青蛙","小树懒","萤火虫"],item:"荷叶"},ruins:{people:["小兔子","探险家伙伴","小猴子","守门石像"],item:"符文石"},temple:{people:["小兔子","小老虎","巨嘴鸟","神殿卫士"],item:"金苹果"}};function ro(e,t,i,r){return{title:e,steps:t,visual:{type:"chain",chain:{steps:[{expression:i,result:r}]}}}}function Y(e,t,i,r,s,o,n,a,l,c){const d=ft(e),u=Math.max(i.max??0,o+5,10),m=s.match(/\d+\s*([+\-×÷])/)?.[1]??"+";return{id:`jungle-${e}-${t+1}`,operandA:a,operandB:l,operator:m,expression:s,answer:o,options:Ht(o,c,u),difficulty:d.mappedDifficulty,knowledgePoint:i.knowledgePoint,hint:ro("跟着小兔子想一想",n,s,o),prompt:r,blueprintId:`${i.type}:${i.knowledgePoint}`,scene:"jungle"}}function no(e,t,i,r){let s=null;for(let o=0;o<200;o+=1){const n=Re(i.max&&i.max<=5?1:ft(e).mappedDifficulty,r);if(n.knowledgePoint===i.knowledgePoint)return{...n,id:`jungle-${e}-${t+1}`,prompt:void 0,blueprintId:i.knowledgePoint,scene:"jungle"};s||(s=n)}return s?{...s,id:`jungle-${e}-${t+1}`,blueprintId:i.knowledgePoint,scene:"jungle"}:null}function so(e,t,i,r){const s=i.max??20;let o=h(r,1,s),n=h(r,1,s);for(;o===n;)n=h(r,1,s);const a=Math.max(o,n),l=Math.min(o,n);return Y(e,t,i,`比一比：${o} 和 ${n}，哪个数更大？`,`${a} > ${l}`,a,["先看十位，再看个位",`${a} 比 ${l} 大，选它`],o,n,r)}function oo(e,t,i,r){const s=i.max??20,o=i.op==="-",n=h(r,1,Math.min(5,Math.max(1,Math.floor(s/4))));if(o){const d=h(r,n*4+1,Math.max(n*4+1,s)),u=[d,d-n,d-n*2,d-n*3],f=u[3]-n;return Y(e,t,i,`找规律：${u.join("、")}、（ ）`,`${u[3]} - ${n}`,f,[`每次少 ${n}`,`${u[3]} 再减 ${n} 就是 ${f}`],u[3],n,r)}const a=h(r,1,Math.max(1,s-n*3)),l=[a,a+n,a+n*2,a+n*3],c=l[3]+n;return Y(e,t,i,`找规律：${l.join("、")}、（ ）`,`${l[3]} + ${n}`,c,[`每次多 ${n}`,`${l[3]} 再加 ${n} 就是 ${c}`],l[3],n,r)}function ao(e,t,i,r){const s=i.max??20,o=io[i.theme??"forest"],n=T(r,o.people),a=i.op&&["+","-","×","÷"].includes(i.op)?i.op:T(r,["+","-"]);let l,c,d,u,f;return a==="×"?(l=h(r,2,Math.min(9,s)),c=h(r,2,Math.min(9,s)),d=l*c,u=`${l} × ${c}`,f=`${n}找到了 ${c} 组${o.item}，每组 ${l} 个，一共有多少个？`):a==="÷"?(c=h(r,2,Math.min(9,s)),d=h(r,2,Math.max(2,Math.floor(s/c))),l=c*d,u=`${l} ÷ ${c}`,f=`${n}把 ${l} 个${o.item}平均分给 ${c} 个伙伴，每人分到几个？`):a==="-"?(l=h(r,2,s),c=h(r,1,l-1),d=l-c,u=`${l} - ${c}`,f=`${n}原来有 ${l} 个${o.item}，分给朋友 ${c} 个，还剩几个？`):(l=h(r,1,Math.max(1,s-1)),c=h(r,1,Math.max(1,s-l)),d=l+c,u=`${l} + ${c}`,f=`${n}上午采到 ${l} 个${o.item}，下午又采到 ${c} 个，一共采到几个？`),Y(e,t,i,f,u,d,[`先找出题里的两个数 ${l} 和 ${c}`,`用 ${u} 算出 ${d}`],l,c,r)}function lo(e,t,i,r){const s=i.max??20,o=i.op&&["+","-","×","÷"].includes(i.op)?i.op:T(r,["+","-"]);let n,a,l,c;if(o==="×"){n=h(r,2,Math.min(9,s)),a=h(r,2,Math.min(9,s));const d=n*a;l=`${d} ÷ ${n}`,c=`${n} × （ ）= ${d}，括号里是几？`}else if(o==="÷"){const d=h(r,2,Math.min(9,s));a=h(r,2,Math.max(2,Math.floor(s/d))),n=d*a,l=`${n} ÷ ${d}`,c=`（ ）÷ ${d} = ${a}，括号里是几？`}else if(o==="-"){n=h(r,2,s),a=h(r,1,n-1);const d=n-a;l=`${n} - ${d}`,c=`${n} - （ ）= ${a}，括号里是几？`}else{n=h(r,1,Math.max(1,Math.floor(s*.6)));const d=h(r,1,Math.max(1,s-n));a=d,l=`${n} + ${d}`,c=`${n} + （ ）= ${n+d}，括号里是几？`}return Y(e,t,i,c,l,a,["把括号当成要找的数",`用 ${l} 算出 ${a}`],n,a,r)}function co(e,t,i,r){const s=i.max??9,o=h(r,2,Math.min(9,s)),n=h(r,2,Math.min(9,s)),a=o*n;return Y(e,t,i,`${o} 个 ${n} 相加是多少？也就是 ${o} × ${n}`,`${n} × ${o}`,a,[`${o} 个 ${n} 就是 ${n} × ${o}`,`结果是 ${a}`],o,n,r)}function uo(e,t,i,r){const s=h(r,2,Math.min(9,i.max??5)),o=h(r,1,Math.max(1,Math.floor((i.max??5)*3/s))),n=s*o;return Y(e,t,i,`把 ${n} 个野果平均分给 ${s} 个伙伴，每人几个？`,`${n} ÷ ${s}`,o,[`平均分就是除法：${n} ÷ ${s}`,`每人 ${o} 个`],n,s,r)}function ho(e,t,i,r){const s=i.max??100,o=h(r,2,Math.min(9,Math.max(2,Math.floor(Math.sqrt(s))))),n=h(r,2,Math.max(2,Math.min(12,Math.floor(s/o)))),a=o*n;return Y(e,t,i,`${a} ÷ ${o} = ?`,`${a} ÷ ${o}`,n,[`想乘法：${o} × 几 = ${a}`,`答案是 ${n}`],a,o,r)}function fo(e,t,i,r){const s=i.max??100,o=i.op==="-",n=h(r,2,Math.min(9,Math.max(2,Math.floor(s/6))));if(o){const d=h(r,n*4+1,Math.max(n*4+1,s)),u=[d,d-n,d-n*2],f=u[2]-n;return Y(e,t,i,`规律推理：${u.join("、")}、（ ）`,`${u[2]} - ${n}`,f,[`相邻两个数相差 ${n}`,`所以括号里是 ${f}`],u[2],n,r)}const a=h(r,1,Math.max(1,s-n*3)),l=[a,a+n,a+n*2],c=l[2]+n;return Y(e,t,i,`规律推理：${l.join("、")}、（ ）`,`${l[2]} + ${n}`,c,[`相邻两个数相差 ${n}`,`所以括号里是 ${c}`],l[2],n,r)}function po(e,t,i,r){const s=i.max??100,o=h(r,2,Math.min(20,s)),n=h(r,2,Math.min(9,s)),a=h(r,1,Math.max(1,Math.min(9,s))),l=o+n*a;return Y(e,t,i,`小兔子先采到 ${o} 个野果，又找到 ${a} 组、每组 ${n} 个，一共多少个？`,`${o} + ${n} × ${a}`,l,[`先算乘法：${n} × ${a} = ${n*a}`,`再算加法：${o} + ${n*a} = ${l}`],o,n,r)}function mo(e,t,i,r){const s=Math.max(20,i.max??100),o=r.next()<.5;let n,a,l,c,d,u;if(o){n=h(r,2,Math.max(2,Math.floor(s/2))),a=h(r,1,Math.max(1,Math.floor(s/3)));const f=n+a;l=h(r,1,Math.max(1,f-1)),c=f-l,d=`${n} + ${a} - ${l}`,u=[`先算 ${n} + ${a} = ${f}`,`再算 ${f} - ${l} = ${c}`]}else{n=h(r,Math.max(4,Math.floor(s/4)),s),a=h(r,1,n-1);const f=n-a;l=h(r,1,Math.max(1,s-f)),c=f+l,d=`${n} - ${a} + ${l}`,u=[`先算 ${n} - ${a} = ${f}`,`再算 ${f} + ${l} = ${c}`]}return Y(e,t,i,`${d} = ?`,d,c,u,n,a,r)}function go(e,t,i,r){const s=i.max??20,o=i.op==="-"||i.op==="÷";let n,a,l,c,d,u;o?(n=h(r,2,s),a=h(r,1,n-1),l=n-a,c=`${n} - ${a}`,d=[`从 ${n} 里拿走 ${a}`,`剩下 ${l}`],u="sub100"):(n=h(r,1,Math.max(1,Math.floor(s*.6))),a=h(r,1,Math.max(1,s-n)),l=n+a,c=`${n} + ${a}`,d=[`把 ${n} 和 ${a} 合起来`,`一共 ${l}`],u="add100");const f={...i,knowledgePoint:u};return Y(e,t,f,`${c} = ?`,c,l,d,n,a,r)}function yo(e,t,i){const r=e.op==="×"||e.op==="÷",s=e.type==="calc"||e.type==="word"||e.type==="fill"||e.type==="mulConcept"||e.type==="average"||e.type==="division"||e.type==="multiStep",o=e.type==="sequence"||e.type==="logic";if(!s&&!r&&!o)return e;const n=i%2===0?"-":"+";return t?s||r?{...e,type:"chainMix",knowledgePoint:"jungleChainMix",op:void 0,max:Math.max(100,e.max??100)}:e:s||r?{...e,type:"lowAgeCalc",op:n,max:e.max??20}:{...e,op:n}}function Ti(e,t,i,r){switch(i.type){case"calc":return no(e,t,i,r);case"compare":return so(e,t,i,r);case"sequence":return oo(e,t,i,r);case"word":return ao(e,t,i,r);case"fill":return lo(e,t,i,r);case"mulConcept":return co(e,t,i,r);case"average":return uo(e,t,i,r);case"division":return ho(e,t,i,r);case"logic":return fo(e,t,i,r);case"multiStep":return po(e,t,i,r);case"chainMix":return mo(e,t,i,r);case"lowAgeCalc":return go(e,t,i,r);default:return null}}function ko(e,t=L,i=!0){const r=ft(e),s=e>=31,o=r.blueprints.map((l,c)=>i?yo(l,s,c):l),n=[],a=new Set;for(o.forEach((l,c)=>{let d=null;for(let u=0;u<300;u+=1){const f=Ti(e,c,l,t);if(!f)break;const m=`${f.expression}|${f.prompt??""}`;if(!a.has(m)){a.add(m),d=f;break}u===299&&(d=f)}d&&n.push(d)});n.length<to;){const l=n.length,c=Ti(e,l,o[l]??r.blueprints[l],t);c&&n.push(c)}return n}const nt=10;function ii(){return{version:1,completedLevels:[],bestStars:{},explorationTokens:0,totalExplorations:0,spots:{},treasureCollection:{},animals:{},treasureBags:{},noEpicStreak:0,noLegendaryStreak:0,claimedRewards:[],medals:[],titles:[],log:[],pendingExploration:null,challengeIds:[],lowAgeMode:!0}}function ie(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function Ce(e,t=0){return typeof e=="number"&&Number.isFinite(e)&&e>=0?Math.floor(e):t}function $o(e){const t=ii();if(!ie(e))return t;const i=Array.isArray(e.completedLevels)?e.completedLevels.filter(d=>typeof d=="string"&&/^j-\d+$/.test(d)):[],r={};if(ie(e.bestStars))for(const[d,u]of Object.entries(e.bestStars))/^j-\d+$/.test(d)&&typeof u=="number"&&(r[d]=Math.max(1,Math.min(3,Math.floor(u))));const s={};if(ie(e.spots))for(const[d,u]of Object.entries(e.spots))typeof u=="number"&&u>0&&(s[d]=Math.floor(u));const o={};if(ie(e.treasureCollection))for(const[d,u]of Object.entries(e.treasureCollection))ie(u)&&typeof u.count=="number"&&u.count>0&&H[d]&&(o[d]={count:Math.floor(u.count),firstFoundAt:typeof u.firstFoundAt=="number"?u.firstFoundAt:Date.now()});const n={};if(ie(e.animals))for(const[d,u]of Object.entries(e.animals))d in xe&&ie(u)&&typeof u.count=="number"&&u.count>0&&(n[d]={count:Math.floor(u.count),firstFoundAt:typeof u.firstFoundAt=="number"?u.firstFoundAt:Date.now()});const a={};if(ie(e.treasureBags))for(const[d,u]of Object.entries(e.treasureBags)){if(!/^[1-5]:(common|rare|epic|legendary)$/.test(d)||!Array.isArray(u))continue;const f=Array.from(new Set(u.filter(m=>typeof m=="string"&&H[m]!==void 0))).slice(0,64);f.length>0&&(a[d]=f)}const l=bo(e.pendingExploration),c=Array.isArray(e.log)?e.log.filter(d=>ie(d)&&typeof d.time=="number"&&typeof d.spotId=="string").slice(0,50):[];return{version:1,completedLevels:i,bestStars:r,spots:s,treasureCollection:o,animals:n,treasureBags:a,medals:Array.isArray(e.medals)?e.medals.filter(d=>typeof d=="string"):[],titles:Array.isArray(e.titles)?e.titles.filter(d=>typeof d=="string"):[],claimedRewards:Array.isArray(e.claimedRewards)?e.claimedRewards.filter(d=>typeof d=="string"):[],noEpicStreak:Ce(e.noEpicStreak),noLegendaryStreak:Ce(e.noLegendaryStreak),log:c,explorationTokens:i.length>0?Ce(e.explorationTokens):0,totalExplorations:Ce(e.totalExplorations),pendingExploration:l,challengeIds:Array.isArray(e.challengeIds)?e.challengeIds.filter(d=>typeof d=="string").slice(0,30):[],lowAgeMode:e.lowAgeMode!==!1}}function bo(e){if(!ie(e)||typeof e.explorationId!="string"||typeof e.spotId!="string"||typeof e.createdAt!="number")return null;const t=i=>i==="common"||i==="rare"||i==="epic"||i==="legendary";return{explorationId:e.explorationId,spotId:e.spotId,region:Ce(e.region,1)||1,rewardType:typeof e.rewardType=="string"?e.rewardType:"treasure",treasureId:typeof e.treasureId=="string"?e.treasureId:null,rarity:t(e.rarity)?e.rarity:null,animalId:typeof e.animalId=="string"?e.animalId:null,coins:Ce(e.coins),pity:e.pity==="epic"||e.pity==="legendary"?e.pity:null,createdAt:e.createdAt,committed:e.committed===!0}}function M(e){return e.jungleProgress||(e.jungleProgress=ii()),e.jungleProgress}function $r(e,t){return e.completedLevels.includes(`j-${t}`)}function wo(e,t){const i=(t-1)*nt+1;for(let r=i;r<i+nt;r+=1)if(!$r(e,r))return!1;return!0}function vo(e,t){const i=(t-1)*nt+1;let r=0;for(let s=i;s<i+nt;s+=1)$r(e,s)&&(r+=1);return r}function st(e,t){return!0}function pt(e){return Object.keys(e.treasureCollection).length}function mt(e){return Object.keys(e.animals).length}function xo(e){const t=M(e),i=[],r=o=>{t.claimedRewards.includes(o)||(t.claimedRewards.push(o),i.push(o))};for(const o of Z)wo(t,o.id)&&(t.medals.includes(o.medal)||t.medals.push(o.medal),r(o.rewardId));const s=mt(t);for(const o of Yt)s>=o.count&&r(o.id);return t.completedLevels.length>=ue.levels&&pt(t)>=ue.treasures&&s>=ue.animals&&r(ue.rewardId),i}function Eo(e,t){const i=M(e);for(const r of t){const s=Yt.find(n=>n.id===r);if(s){s.rewardId.startsWith("title:")?i.titles.includes("丛林动物收藏家")||i.titles.push("丛林动物收藏家"):Mt(e,s.rewardId,s.label);continue}const o=Z.find(n=>n.rewardId===r);if(o){Mt(e,`hat:${o.medal}`,o.rewardLabel);continue}r===ue.rewardId&&(i.titles.includes("丛林传奇探险家")||i.titles.push("丛林传奇探险家"),e.unlockedStyles.includes("explorer")||e.unlockedStyles.push("explorer"),e.rabbitStyle="explorer",Mt(e,"crown:jungle","黄金探险家皇冠"))}}function Mt(e,t,i){const r=t.split(":")[0],s=t.split(":")[1]==="jungle"?"丛林绿":"阳光金";e.ownedAccessories.some(n=>`${n.slot}:${n.colorName}`===t)||e.ownedAccessories.push({slot:r,colorName:s,label:i})}function Fo(e){return e>=5?3:e>=3?2:1}const Lo={1:0,2:3,3:5};function Co(e,t,i,r,s,o,n){const a=M(e),l=`j-${t}`,c=Fo(r),d=a.completedLevels.includes(l);if(a.challengeIds.includes(i))return{applied:!1,coins:0,stars:a.bestStars[l]??c,tokenGranted:!1,carrots:0};const u=Nt(t),f=d?0:Zn(u).coinsPerLevel+Lo[c];return e.totalCoins+=f,e.totalCarrots+=s,e.lifetimeCarrots+=s,e.totalActiveAnswerMs+=Math.max(0,o),e.validSubmissionCount+=Math.max(0,n),d||(a.completedLevels.push(l),a.bestStars[l]=Math.max(a.bestStars[l]??0,c)),a.explorationTokens+=1,a.challengeIds.unshift(i),a.challengeIds=a.challengeIds.slice(0,30),{applied:!d,coins:f,stars:c,tokenGranted:!0,carrots:s}}function Mo(e){let t=e.next();for(const i of Jn)if(t-=Wn[i],t<=0)return{type:i,pity:!1};return{type:"treasure",pity:!1}}function ji(e,t){const i=Ke.map((o,n)=>n>=t?Vn[o]:0),r=i.reduce((o,n)=>o+n,0);let s=e.next()*r;for(let o=0;o<Ke.length;o+=1)if(s-=i[o],s<=0)return Ke[o];return Ke[Math.max(t,0)]}function Di(e,t,i,r){const s=M(e),o=s.noLegendaryStreak>=Yn,n=s.noEpicStreak>=Kn;let a=0;i==="rareTreasure"&&(a=1),i==="specialTreasure"&&(a=2);let l,c=null;o?(l="legendary",c="legendary"):n?(l=ji(r,Math.max(2,a)),c="epic"):l=ji(r,a);const d=Hn(t,l),u=`${t}:${l}`,f=Array.isArray(s.treasureBags[u])?s.treasureBags[u].filter(b=>d.includes(b)):[],m=f.length>0?f:ze(r,d),v=m.shift()??d[0]??fr[l][0];return s.treasureBags[u]=m,l==="legendary"?(s.noEpicStreak=0,s.noLegendaryStreak=0):l==="epic"?(s.noEpicStreak=0,s.noLegendaryStreak+=1):(s.noEpicStreak+=1,s.noLegendaryStreak+=1),{treasureId:v,rarity:l,pity:c}}function Ao(e,t,i){const s=(pr(e)?.animals??[]).filter(o=>{const n=xe[o];return n&&n.allowedRegions.includes(t)});return s.length===0?null:s[Math.floor(i.next()*s.length)%s.length]}function So(e){const t=M(e);return t.explorationTokens>0&&!t.pendingExploration}function Bo(e,t,i=L){if(!So(e))return null;const r=pr(t);if(!r)return null;const s=M(e),{type:o}=Mo(i),n={explorationId:`jungle:${Date.now().toString(36)}-${Math.floor(i.next()*1e6).toString(36)}`,spotId:t,region:r.region,rewardType:o,treasureId:null,rarity:null,animalId:null,coins:0,pity:null,createdAt:Date.now(),committed:!1};if(o==="coins")n.coins=h(i,Fi[0],Fi[1]);else if(o==="animal"){if(n.animalId=Ao(t,r.region,i),!n.animalId){const a=Di(e,r.region,"treasure",i);n.rewardType="treasure",n.treasureId=a.treasureId,n.rarity=a.rarity,n.pity=a.pity}}else{const a=Di(e,r.region,o,i);n.treasureId=a.treasureId,n.rarity=a.rarity,n.pity=a.pity}return s.explorationTokens-=1,s.pendingExploration=n,n}function Qi(e,t=L){const i=M(e),r=i.pendingExploration;if(!r||r.committed)return null;r.committed=!0;let s=0,o=!1,n=0,a=!1,l="";if(r.rewardType==="coins")s=r.coins,e.totalCoins+=s;else if(r.rewardType==="animal"&&r.animalId){const d=r.animalId,u=i.animals[d];u?(u.count+=1,n=Xn,e.totalCoins+=n):(i.animals[d]={count:1,firstFoundAt:Date.now()},a=!0,s=zn,e.totalCoins+=s),l=xe[d].name}else if(r.treasureId){const d=H[r.treasureId]??H.magicLeaf;l=d.name;const u=i.treasureCollection[d.id];u?(u.count+=1,n=d.duplicateCoins,e.totalCoins+=n):(i.treasureCollection[d.id]={count:1,firstFoundAt:Date.now()},o=!0,s=d.firstBonus,e.totalCoins+=s)}i.totalExplorations+=1,i.spots[r.spotId]=(i.spots[r.spotId]??0)+1,i.log.unshift({time:r.createdAt,region:r.region,spotId:r.spotId,rewardType:r.rewardType,treasureId:r.treasureId,animalId:r.animalId,coins:s+n}),i.log=i.log.slice(0,50);const c=xo(e);return Eo(e,c),i.pendingExploration=null,{explorationId:r.explorationId,spotId:r.spotId,region:r.region,rewardType:r.rewardType,treasureId:r.treasureId,treasureName:l,rarity:r.rarity,animalId:r.animalId,animalFirst:a,coins:s+n,pity:r.pity,firstDiscovery:o,convertedCoins:n,unlockedRewards:c}}function To(e){return M(e).pendingExploration}function jo(e){const t=M(e),i=Object.keys(t.animals).length;return Yt.map(r=>({id:r.id,label:r.label,count:i,need:r.count,claimed:t.claimedRewards.includes(r.id)}))}function Do(e){const t=M(e),i=t.completedLevels.length,r=Object.keys(t.treasureCollection).length,s=Object.keys(t.animals).length;return{levels:i,treasures:r,animals:s,done:i>=ue.levels&&r>=ue.treasures&&s>=ue.animals}}function Qo(e,t){const i=M(e),r=document.createElement("section");return r.className="page page-jungle-hub",r.innerHTML=`
    <div class="jungle-hub-head">
      <button class="back-btn" type="button" data-action="home">← 主页</button>
      <h1>🌴 丛林探险</h1>
      <button class="jungle-token-chip" type="button" data-action="quick-explore">${O()} 探险机会 <strong>${i.explorationTokens}</strong></button>
    </div>
    <div class="jungle-hub-banner">
      <div class="jungle-hub-banner-fallback">${It("#bfe6a8","#2f9e5c","#7cc36b")}</div>
      <img class="jungle-hub-banner-img" src="./jungle/region1-forest.webp" alt="丛林探险" onerror="this.style.display='none'">
      <div class="jungle-hub-banner-text">穿越神秘丛林，探索远古遗迹，结识动物朋友！</div>
    </div>
    <p class="jungle-hub-intro">完成数学挑战，每关获得一次探险机会。五大区域自由探索！</p>
    <div class="jungle-mode-row">
      <span class="jungle-mode-label">低龄模式 ${i.lowAgeMode?"（已开启 · 不出乘除）":"（已关闭 · 含乘除）"}</span>
      <button class="btn btn-secondary btn-mini" type="button" data-action="toggle-low-age">${i.lowAgeMode?"关闭低龄模式":"开启低龄模式"}</button>
    </div>
    <div class="jungle-stats-row">
      <span>🗺️ 通关 ${i.completedLevels.length}/50</span>
      <span>💎 宝物 ${pt(i)}/${Jt}</span>
      <span>🐾 动物 ${mt(i)}/${Vt}</span>
    </div>
    <div class="jungle-region-list">
      ${Z.map(s=>{st(i,s.id);const o=vo(i,s.id),n=i.medals.includes(s.medal);return`
          <article class="jungle-region-card " style="--jg-sky:${s.sky};--jg-leaf:${s.leaf};--jg-ground:${s.ground}">
            <div class="jungle-region-thumb">
              <div class="jungle-region-thumb-fallback">${It(s.sky,s.leaf,s.ground)}</div>
              <img src="${s.image}" alt="${s.name}" loading="lazy" onerror="this.style.display='none'">
            </div>
            <h2>${s.name}</h2>
            <p>${s.subtitle}</p>
            <p>关卡 ${o}/10 · ${n?`🏅 ${s.medal}`:`完成奖励：${s.rewardLabel}`}</p>
            <div class="jungle-region-progress"><span style="width:${o*10}%"></span></div>
            <div class="jungle-region-actions">
              <button class="btn btn-primary btn-mini" type="button" data-region-levels="${s.id}" >挑战关卡</button>
              <button class="btn btn-secondary btn-mini" type="button" data-region-explore="${s.id}" >${i.explorationTokens>0||i.pendingExploration?"去探险":"先挑战关卡"}</button>
            </div>
          </article>`}).join("")}
    </div>
    <div class="jungle-hub-actions">
      <button class="btn btn-secondary" type="button" data-action="collection">宝物图鉴</button>
      <button class="btn btn-ghost" type="button" data-action="journal">探险日记</button>
    </div>
  `,r.querySelector('[data-action="home"]')?.addEventListener("click",t.onHome),r.querySelector('[data-action="quick-explore"]')?.addEventListener("click",t.onQuickExplore),r.querySelector('[data-action="collection"]')?.addEventListener("click",t.onCollection),r.querySelector('[data-action="journal"]')?.addEventListener("click",t.onJournal),r.querySelector('[data-action="toggle-low-age"]')?.addEventListener("click",t.onToggleLowAge),r.querySelectorAll("[data-region-levels]").forEach(s=>{s.addEventListener("click",()=>t.onLevels(Number(s.dataset.regionLevels)))}),r.querySelectorAll("[data-region-explore]").forEach(s=>{s.addEventListener("click",()=>t.onExplore(Number(s.dataset.regionExplore)))}),r}function Ro(e,t,i){const r=M(e),s=document.createElement("section");s.className="page page-levels";const o=(t-1)*10+1;return s.innerHTML=`
    <div class="jungle-hub-head">
      <button class="back-btn" type="button" data-action="back">← 返回丛林</button>
      <h1>${Z[t-1].name}</h1>
    </div>
    <p>每关 5 道题，通关获得 1 次探险机会。关卡可自由选择。</p>
    <div class="jungle-level-grid">
      ${Array.from({length:10},(n,a)=>{const l=o+a,c=r.completedLevels.includes(`j-${l}`),d=r.bestStars[`j-${l}`]??0;return`<button class="jungle-level-btn ${c?"is-done":""}" type="button" data-level="${l}">
          <span class="jungle-level-art">${Un()}</span>
          <span>第 ${l} 关</span><small>${c?"★".repeat(d):"未通关"}</small>
        </button>`}).join("")}
    </div>
  `,s.querySelector('[data-action="back"]')?.addEventListener("click",i.onBack),s.querySelectorAll("[data-level]").forEach(n=>{n.addEventListener("click",()=>i.onPick(Number(n.dataset.level)))}),s}function Io(e,t,i,r){const s=M(e),o=document.createElement("section");o.className="page page-jungle-explore";const n=s.explorationTokens>0&&!i.exploring&&!s.pendingExploration,a=ts(t),l=a.find(c=>c.id===i.selectedSpot);return o.innerHTML=`
    <div class="jungle-explore-head">
      <button class="back-btn" type="button" data-action="home">← 主页</button>
      <h1>${Z[t-1].name} · 探险</h1>
      <div class="jungle-token-chip">${O()} 探险机会 <strong>${s.explorationTokens}</strong></div>
    </div>
    <div class="jungle-region-tabs">
      ${Z.map(c=>`<button class="jungle-region-tab ${c.id===t?"is-active":""}" type="button" data-region="${c.id}" ${st(s,c.id)?"":"disabled"}>${c.name}</button>`).join("")}
    </div>
    <div class="jungle-explore-banner">
      <img src="${Z[t-1].image}" alt="${Z[t-1].name}" onerror="this.style.display='none'">
      <span>${Z[t-1].name}</span>
    </div>
    <p class="jungle-explore-tip">选一个地点探索，每次消耗 1 次机会，必得奖励！</p>
    <div class="jungle-spot-grid">
      ${a.map(c=>{const d=s.spots[c.id]??0;return`<button class="jungle-spot ${i.selectedSpot===c.id?"is-selected":""} ${d>0?"is-visited":""}"
          type="button" data-spot="${c.id}" ${!n||i.exploring?"disabled":""}>
          <span class="jungle-spot-art">${Ei(c.art)}</span>
          <span class="jungle-spot-name">${c.name}</span>
          <span class="jungle-spot-count">${d>0?`已探索 ${d} 次`:"未探索"}</span>
        </button>`}).join("")}
    </div>
    ${s.explorationTokens<=0?'<div class="jungle-explore-hint">完成数学挑战，就能继续探险啦！</div>':""}
    ${l&&n?`<div class="jungle-explore-confirm">
      <div class="jungle-confirm-art">${Ei(l.art)}</div>
      <div class="jungle-confirm-text">
        <strong>探索「${l.name}」</strong>
        <span>${l.intro}</span>
        <span>可能发现：宝物、金币或动物朋友 · 当前机会 ${s.explorationTokens}</span>
      </div>
      <div class="jungle-confirm-actions">
        <button class="btn btn-primary" type="button" data-action="confirm">开始探索</button>
        <button class="btn btn-ghost" type="button" data-action="cancel">再选一个</button>
      </div>
    </div>`:""}
    <div class="jungle-hub-actions">
      <button class="btn btn-secondary" type="button" data-action="levels">去挑战关卡</button>
      <button class="btn btn-ghost" type="button" data-action="collection">宝物图鉴</button>
    </div>
  `,o.querySelector('[data-action="home"]')?.addEventListener("click",r.onHome),o.querySelector('[data-action="levels"]')?.addEventListener("click",r.onLevels),o.querySelector('[data-action="collection"]')?.addEventListener("click",r.onCollection),o.querySelector('[data-action="confirm"]')?.addEventListener("click",r.onConfirm),o.querySelector('[data-action="cancel"]')?.addEventListener("click",r.onCancel),o.querySelectorAll("[data-region]").forEach(c=>{c.addEventListener("click",()=>r.onRegion(Number(c.dataset.region)))}),o.querySelectorAll("[data-spot]").forEach(c=>{c.addEventListener("click",()=>{const d=c.dataset.spot;!d||!n||r.onPick(d)})}),o}const Pt={common:"普通",rare:"稀有",epic:"史诗",legendary:"传说"};function Ri(e,t){const i=document.createElement("div");i.className="jungle-reveal";const r=e.treasureId?H[e.treasureId]:null,s=e.animalId?xe[e.animalId]:null;let o="",n="",a="",l="";const c=e.rewardType==="animal"&&s,d=e.rewardType==="coins";c&&s?(o=`<div class="jungle-reveal-animal">${hr(s.art)}</div>`,n=e.animalFirst?"发现新朋友！":"又见到老朋友！",a=s.name,l=e.animalFirst?`${s.intro} 首次发现，额外奖励 ${e.coins} 金币！`:`重复朋友已折算 ${e.convertedCoins} 金币，没有浪费～`):d?(o=`<div class="jungle-reveal-coin">${O()}</div>`,n="挖到金币啦！",a="金币奖励",l=`收获 ${e.coins} 金币，真棒！`):r&&(o=`<div class="jungle-reveal-art">${Rt(r.art)}</div>`,n="发现宝物啦！",a=`${Pt[e.rarity??"common"]} · ${e.treasureName}`,l=e.firstDiscovery?"图鉴首次发现，额外奖励已发放！":`重复宝物已折算 ${e.convertedCoins} 金币，没有浪费～`);const u=e.rarity??"common",f=u==="legendary"?22:u==="epic"?18:u==="rare"?14:10,m=Array.from({length:f},(v,b)=>{const E=Math.PI*2*b/f+(b%2?.2:-.2),x=70+b%4*18,j=Math.round(Math.cos(E)*x),g=Math.round(Math.sin(E)*x),N=b%5*.03,_=b%3;return`<span class="jungle-burst-particle" style="--dx:${j}px;--dy:${g}px;animation-delay:${N}s">${_===0?"✦":_===1?"✧":"●"}</span>`}).join("");return i.innerHTML=`
    <div class="jungle-reveal-card ${c?"is-animal":""} ${d?"is-coins":""}" data-rarity="${u}">
      <div class="jungle-reveal-burst" aria-hidden="true">
        <span class="jungle-burst-flash"></span>
        <span class="jungle-burst-ring"></span>
        ${m}
      </div>
      <h2>${n}</h2>
      <div class="jungle-reveal-art-stage">${o}</div>
      <div class="jungle-reveal-rarity" data-rarity="${u}">${a}</div>
      ${e.coins>0?`<div class="jungle-reveal-coins">${O()} +${e.coins}${c&&e.animalFirst||e.firstDiscovery?"（首次奖励）":""}</div>`:""}
      ${e.pity?`<div class="jungle-reveal-pity">⭐ 保底触发，${e.pity==="legendary"?"传说":"史诗"}宝物！</div>`:""}
      <p>${l}</p>
      ${e.unlockedRewards.length>0?`<p>${F(!0)} 解锁了新成就与奖励！</p>`:""}
      <div class="jungle-reveal-actions">
        <button class="btn btn-primary" type="button" data-action="continue">继续探险</button>
        <button class="btn btn-ghost" type="button" data-action="home">返回主页</button>
      </div>
    </div>
  `,i.querySelector('[data-action="continue"]')?.addEventListener("click",t.onContinue),i.querySelector('[data-action="home"]')?.addEventListener("click",t.onHome),i}function No(e,t){const i=M(e),r=document.createElement("section");r.className="page page-jungle-collection";const s=Object.values(H),o=Object.values(xe);return r.innerHTML=`
    <div class="jungle-hub-head">
      <button class="back-btn" type="button" data-action="back">← 返回</button>
      <h1>📖 丛林图鉴</h1>
    </div>
    <p>宝物 ${pt(i)}/${Jt} · 动物 ${mt(i)}/${Vt}</p>
    <h2 class="jungle-collection-title">🌿 自然收藏品</h2>
    <div class="jungle-collection-grid">
      ${s.filter(n=>n.category==="nature").map(n=>{const a=i.treasureCollection[n.id];return`<div class="jungle-collection-item ${a?"is-owned":"is-locked"}" title="${n.name}">
          <div class="jungle-collection-art">${Rt(n.art)}</div>
          <span>${a?n.name:"？？？"}</span>
          <small>${a?`稀有度 ${Pt[n.rarity]}`:"未发现"}</small>
        </div>`}).join("")}
    </div>
    <h2 class="jungle-collection-title">🏛️ 远古文明宝物</h2>
    <div class="jungle-collection-grid">
      ${s.filter(n=>n.category==="ancient").map(n=>{const a=i.treasureCollection[n.id];return`<div class="jungle-collection-item ${a?"is-owned":"is-locked"}" title="${n.name}">
          <div class="jungle-collection-art">${Rt(n.art)}</div>
          <span>${a?n.name:"？？？"}</span>
          <small>${a?`稀有度 ${Pt[n.rarity]}`:"未发现"}</small>
        </div>`}).join("")}
    </div>
    <h2 class="jungle-collection-title">🐾 动物朋友</h2>
    <div class="jungle-collection-grid">
      ${o.map(n=>{const a=i.animals[n.id];return`<div class="jungle-collection-item ${a?"is-owned":"is-locked"}" title="${n.name}">
          <div class="jungle-collection-art">${hr(n.art)}</div>
          <span>${a?n.name:"？？？"}</span>
          <small>${a?n.intro.slice(0,8)+"…":"未发现"}</small>
        </div>`}).join("")}
    </div>
  `,r.querySelector('[data-action="back"]')?.addEventListener("click",t.onBack),r}function Po(e,t){const i=M(e),r=document.createElement("section");r.className="page page-jungle-journal";const s=Do(e),o=jo(e);return r.innerHTML=`
    <div class="jungle-hub-head">
      <button class="back-btn" type="button" data-action="back">← 返回</button>
      <h1>📔 探险日记</h1>
    </div>
    <div class="jungle-journal-stats">
      <div>🗺️ 已完成关卡 <strong>${i.completedLevels.length}/50</strong></div>
      <div>🧭 探险总次数 <strong>${i.totalExplorations}</strong></div>
      <div>💎 宝物收藏 <strong>${pt(i)}/${Jt}</strong></div>
      <div>🐾 动物朋友 <strong>${mt(i)}/${Vt}</strong></div>
    </div>
    <h2 class="jungle-collection-title">🏅 区域勋章</h2>
    <div class="jungle-journal-badges">
      ${Z.map(n=>`<span class="jungle-badge ${i.medals.includes(n.medal)?"is-owned":""}">${i.medals.includes(n.medal)?"🏅":"🔒"} ${n.medal}</span>`).join("")}
    </div>
    <h2 class="jungle-collection-title">🎁 动物收集奖励</h2>
    <div class="jungle-journal-badges">
      ${o.map(n=>`<span class="jungle-badge ${n.claimed?"is-owned":""}">${n.claimed?"✅":"🔒"} 收集 ${n.need} 种：${n.label} (${Math.min(n.count,n.need)}/${n.need})</span>`).join("")}
    </div>
    <h2 class="jungle-collection-title">👑 终极成就 · 丛林传奇探险家</h2>
    <div class="jungle-journal-ultimate ${s.done?"is-done":""}">
      <span>50 关 ${s.levels}/50</span>
      <span>40 宝物 ${s.treasures}/40</span>
      <span>8 动物 ${s.animals}/8</span>
      <strong>${s.done?"🏆 已解锁：传奇称号 + 黄金皇冠 + 探险造型！":"全部达成即可解锁传奇奖励"}</strong>
    </div>
    ${i.titles.length>0?`<p class="jungle-journal-titles">称号：${i.titles.join(" · ")}</p>`:""}
    <h2 class="jungle-collection-title">🧭 最近探险</h2>
    <div class="jungle-journal-log">
      ${i.log.length===0?"<p>还没有探险记录，快去挑战关卡吧！</p>":i.log.slice(0,12).map(n=>{const a=Kt.find(c=>c.id===n.spotId),l=n.rewardType==="animal"?`发现 ${n.animalId?xe[n.animalId].name:"动物朋友"}`:n.rewardType==="coins"?`金币 +${n.coins}`:`宝物 ${n.treasureId?H[n.treasureId]?.name??"":""}`;return`<div class="jungle-log-row"><span>${a?.name??n.spotId}</span><span>${l}</span></div>`}).join("")}
    </div>
  `,r.querySelector('[data-action="back"]')?.addEventListener("click",t),r}function Oo(e){if(!e.available)return"";if(e.signedIn){const t=e.profile?.nickname??"玩家",i=t.trim().slice(0,1)||"玩";return`
      <button class="auth-chip is-signed-in" type="button" data-action="account" title="家长账号">
        ${e.profile?.avatarUrl?`<img class="auth-avatar" src="${e.profile.avatarUrl}" alt="" referrerpolicy="no-referrer">`:`<span class="auth-avatar auth-avatar-fallback">${i}</span>`}
        <span class="auth-name">${qo(t)}</span>
        <span class="auth-cloud" aria-label="进度已存云端">☁</span>
      </button>`}return`
    <button class="auth-chip" type="button" data-action="sign-in" title="家长微信扫码登录，进度存云端">
      <span class="auth-wechat" aria-hidden="true">微</span>
      <span class="auth-name">微信登录</span>
    </button>`}function qo(e){return e.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]??t)}function _o(e,t){const i=`云端进度：${e||"时间未知"}
本机进度：${t||"时间未知"}`;return window.confirm(`检测到这台设备和云端都有学习进度，要用哪一份？

${i}

点「确定」用云端进度覆盖本机，点「取消」进入下一步选择。`)?"use-cloud":window.confirm(`要用本机进度覆盖云端吗？

点「确定」上传本机进度，点「取消」这次先不合并。`)?"use-local":"cancel"}function Ii(e){if(!e)return"";const t=new Date(`${e}T00:00:00`);return Number.isNaN(t.getTime())?e:`${t.getFullYear()}年${t.getMonth()+1}月${t.getDate()}日`}const Go="V1.21.0";function Uo(){return`<svg viewBox="0 0 120 80" role="img" aria-hidden="true">
    <defs><linearGradient id="rvWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd8f5"/><stop offset="1" stop-color="#4fb0e0"/></linearGradient></defs>
    <rect x="0" y="44" width="120" height="36" rx="14" fill="url(#rvWater)"/>
    <path d="M0 52 q12 -6 24 0 t24 0 t24 0 t24 0 t24 0" fill="none" stroke="#fff" stroke-width="2.5" opacity=".7"/>
    <ellipse cx="30" cy="60" rx="12" ry="6" fill="#c9a36b"/><ellipse cx="62" cy="60" rx="12" ry="6" fill="#c9a36b"/><ellipse cx="94" cy="60" rx="12" ry="6" fill="#c9a36b"/>
    <g transform="translate(50 30)"><ellipse cx="12" cy="24" rx="12" ry="14" fill="#fff" stroke="#f0c9d6" stroke-width="2"/>
      <ellipse cx="6" cy="8" rx="4" ry="10" fill="#fff" stroke="#f0c9d6" stroke-width="2"/><ellipse cx="18" cy="8" rx="4" ry="10" fill="#fff" stroke="#f0c9d6" stroke-width="2"/>
      <circle cx="8" cy="22" r="1.6" fill="#444"/><circle cx="17" cy="22" r="1.6" fill="#444"/><circle cx="12.5" cy="26" r="1.6" fill="#ff8fa3"/></g>
  </svg>`}function Zo(){return`<svg viewBox="0 0 120 80" role="img" aria-hidden="true">
    <defs><linearGradient id="bcSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfeaf7"/><stop offset="1" stop-color="#e9f7d9"/></linearGradient></defs>
    <rect x="0" y="0" width="120" height="80" rx="14" fill="url(#bcSky)"/>
    <path d="M0 46 q30 -8 60 0 t60 0 V80 H0 Z" fill="#f5d98f"/>
    <path d="M0 46 q30 -8 60 0 t60 0" fill="none" stroke="#4fb8e8" stroke-width="4"/>
    <ellipse cx="34" cy="62" rx="13" ry="5" fill="#dcb06a"/><path d="M24 62 q10 7 20 0" fill="none" stroke="#b98b45" stroke-width="2"/>
    <g transform="translate(70 40)"><rect x="0" y="14" width="30" height="20" rx="3" fill="#b5763a" stroke="#8a5324" stroke-width="2"/>
      <path d="M0 14 q15 -14 30 0 Z" fill="#c98a49" stroke="#8a5324" stroke-width="2"/><rect x="12" y="18" width="6" height="9" rx="2" fill="#ffd35c"/>
      <path d="M15 2 l2 4 4 1 -4 1 -2 4 -2 -4 -4 -1 4 -1 Z" fill="#fff3a8"/></g>
  </svg>`}function Ho(){return`<svg viewBox="0 0 120 80" role="img" aria-hidden="true">
    <defs><linearGradient id="jgSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe6a8"/><stop offset="1" stop-color="#eaf6d8"/></linearGradient></defs>
    <rect x="0" y="0" width="120" height="80" rx="14" fill="url(#jgSky)"/>
    <path d="M0 60 Q30 36 60 60 Q90 36 120 60 V80 H0 Z" fill="#3E8A3E" opacity=".85"/>
    <path d="M14 58 Q16 26 40 26 Q64 26 66 58 Z" fill="#6E4A28" stroke="#4E3218" stroke-width="2"/>
    <path d="M28 58 Q30 40 40 40 Q50 40 52 58 Z" fill="#2A1A0E"/>
    <g fill="#2F9E5C"><path d="M78 30 Q82 12 90 30 Q98 12 102 30 Z"/><path d="M84 46 Q88 30 94 46 Q100 30 104 46 Z"/></g>
    <g fill="#FFD23F"><circle cx="24" cy="66" r="2.5"/><circle cx="56" cy="68" r="2"/><circle cx="98" cy="66" r="2.5"/></g>
  </svg>`}function Wo(e,t,i={}){const r=document.createElement("section");r.className="page page-menu";const s=e.completedLevels.length,o=le(e.totalCarrots),n=_t(e.totalCarrots);return r.innerHTML=`
    <div class="menu-scene">
      <div class="menu-sky">
        <div class="menu-sun"></div>
        <div class="menu-cloud menu-cloud-one"></div>
        <div class="menu-cloud menu-cloud-two"></div>
      </div>
      <div class="menu-hills"></div>
      <div class="menu-ground"></div>
      <div class="menu-trees menu-trees-left">${Fe(0)}${Fe(2)}</div>
      <div class="menu-trees menu-trees-right">${Fe(1)}${Fe(0)}</div>
      <div class="menu-flowers">${Xe("#FF8FA3")}${Xe("#FFD166")}${Xe("#B388FF")}</div>
    </div>

    <header class="menu-topbar safe-top">
      <div class="menu-counters">
        <div class="coin-counter">${O()}<span id="menu-coins">${e.totalCoins}</span><span class="coin-label">金币</span></div>
        <div class="carrot-counter">${ut()}<span id="menu-carrots">${e.totalCarrots}</span><span class="coin-label">胡萝卜</span></div>
      </div>
      <div class="menu-topbar-right">
        ${i.auth?Oo(i.auth):""}
        <button class="icon-btn sound-toggle" type="button" aria-label="切换音效" title="切换音效">
          <span class="sound-icon">${e.soundEnabled?"♪":"×"}</span>
          <span class="sound-label">${e.soundEnabled?"音效开":"音效关"}</span>
        </button>
      </div>
    </header>
    <div class="menu-version" id="menu-version">${Go}</div>

    <div class="menu-content">
      ${i.backupReminder?`
      <div class="backup-reminder" data-backup-reminder>
        <div class="backup-reminder-icon">💾</div>
        <div class="backup-reminder-text">
          <strong>把进度存一份到文件吧</strong>
          <span>浏览器清缓存会弄丢金币和胡萝卜，存成文件最保险</span>
        </div>
        <div class="backup-reminder-actions">
          <button class="btn btn-primary btn-mini" type="button" data-action="backup-file">立即保存</button>
          <button class="btn btn-ghost btn-mini" type="button" data-action="snooze-backup">以后再说</button>
        </div>
      </div>`:""}
      <div class="menu-hero">
        <div class="logo-badge">${F(!0)}<span>数学小游戏</span></div>
        <h1 class="game-logo">数字探险岛</h1>
        <p class="game-subtitle">三个游戏，一起探险</p>
        <p class="menu-desc">选一个开始吧！</p>
        <div class="menu-game-picker">
          <button class="game-card game-card-river" type="button" data-action="start" aria-label="数字过河">
            <span class="game-card-art">${Uo()}</span>
            <span class="game-card-title">数字过河</span>
            <span class="game-card-desc">答对题目，帮小兔子跳过河流</span>
          </button>
          <button class="game-card game-card-beach" type="button" data-action="beach" aria-label="沙滩挖宝">
            <span class="game-card-art">${Zo()}</span>
            <span class="game-card-title">沙滩挖宝</span>
            <span class="game-card-desc">闯关挖宝，认识海洋小伙伴</span>
          </button>
          <button class="game-card game-card-jungle" type="button" data-action="jungle" aria-label="丛林探险">
            <span class="game-card-art jungle-card-art">
              <span class="jungle-card-fallback">${Ho()}</span>
              <img src="./jungle/region1-forest.webp" alt="丛林探险" onerror="this.style.display='none'">
            </span>
            <span class="game-card-title">丛林探险</span>
            <span class="game-card-desc">穿越丛林遗迹，结识动物朋友</span>
          </button>
        </div>
      </div>
      <div class="menu-mascot" id="menu-mascot">${ge("happy",e.outfit,e.rabbitStyle,e.rabbitTint)}</div>
      <div class="menu-smart-chip">
        <span>聪明值 ${e.eatenFruitCount} · ${tt(e.eatenFruitCount)}</span>
        <span>水果图鉴 ${sr(e)}/6 · 动物朋友 ${e.unlockedAnimals.length}/8</span>
        <span class="streak-chip">连对 ${e.correctStreak}/${oe(e.currentDifficulty)} · 答对攒够就认识新朋友</span>
      </div>
      <button class="chest-badge ${o>0?"is-ready":""}" id="menu-chest" type="button" data-action="open-chest" ${o>0?"":"disabled"}>
        <span class="chest-badge-icon">${ne(o>0)}</span>
        <span class="chest-badge-text">
          <span class="chest-badge-title">皮肤宝箱 <strong id="menu-chest-count">${o}</strong> 个</span>
          <small>${o>0?"点这里打开，挑一件饰品":`再攒 ${n} 根胡萝卜得宝箱`}</small>
        </span>
      </button>
      <div class="menu-actions">
        <button class="btn btn-secondary" type="button" data-action="level">过河选关</button>
        <button class="btn btn-secondary" type="button" data-action="practice">专项练习</button>
        <button class="btn btn-secondary" type="button" data-action="style">换造型</button>
        <button class="btn btn-secondary" type="button" data-action="wardrobe">我的装扮</button>
        <button class="btn btn-fruit" type="button" data-action="fruit-shop">水果铺 ${O()}</button>
        <button class="btn btn-ghost" type="button" data-action="report">学习记录</button>
        <button class="btn btn-file" type="button" data-action="restore-file">从文件恢复存档</button>
      </div>
      <div class="menu-progress">已经完成 <strong>${s}</strong> 个关卡，继续加油！</div>
    </div>
  `,r.querySelector('[data-action="start"]')?.addEventListener("click",t.onStart),r.querySelector('[data-action="beach"]')?.addEventListener("click",t.onBeach),r.querySelector('[data-action="jungle"]')?.addEventListener("click",t.onJungle),r.querySelector('[data-action="level"]')?.addEventListener("click",t.onLevelSelect),r.querySelector('[data-action="practice"]')?.addEventListener("click",t.onPractice),r.querySelector('[data-action="report"]')?.addEventListener("click",t.onReport),r.querySelector('[data-action="open-chest"]')?.addEventListener("click",t.onOpenChest),r.querySelector('[data-action="wardrobe"]')?.addEventListener("click",t.onOpenWardrobe),r.querySelector('[data-action="style"]')?.addEventListener("click",t.onOpenStyle),r.querySelector('[data-action="fruit-shop"]')?.addEventListener("click",t.onOpenFruitShop),r.querySelector('[data-action="restore-file"]')?.addEventListener("click",t.onRestoreFile),r.querySelector('[data-action="backup-file"]')?.addEventListener("click",t.onBackupFile),r.querySelector('[data-action="snooze-backup"]')?.addEventListener("click",t.onSnoozeBackup),r.querySelector('[data-action="sign-in"]')?.addEventListener("click",t.onSignIn),r.querySelector('[data-action="account"]')?.addEventListener("click",t.onAccount),r.querySelector(".sound-toggle")?.addEventListener("click",t.onToggleSound),r}function Jo(e,t){const i=e.querySelector("#menu-coins");i&&(i.textContent=String(t))}function Vo(e,t){const i=e.querySelector("#menu-carrots");i&&(i.textContent=String(t.totalCarrots));const r=le(t.totalCarrots),s=e.querySelector("#menu-chest-count");s&&(s.textContent=String(r));const o=e.querySelector("#menu-chest");if(o){o.disabled=r<=0,o.classList.toggle("is-ready",r>0);const n=o.querySelector("small"),a=_t(t.totalCarrots);n&&(n.textContent=r>0?"点这里打开，挑一件饰品":`再攒 ${a} 根胡萝卜得宝箱`)}}function ot(e,t){return t<=0?0:Math.round(e/t*100)}function Ko(e,t){const i=ot(e,t);return i>=90?3:i>=70?2:1}const gt=["add10","sub10","add20NoCarry","sub20NoBorrow","add20Carry","sub20Borrow","chain10","chain20","add30","sub30","add50","sub50","add100","sub100","chain40","chain100","mul6","mul10","mulAddSub100","div100","mulDiv","mixSimple","mix200","beachCompare","beachSequence","beachWord","beachFill","beachMulConcept","beachAverage","beachDivision","beachLogic","beachMultiStep","beachChainMix","jungleCompare","jungleSequence","jungleWord","jungleFill","jungleLogic","jungleMultiStep","jungleChainMix","jungleMulConcept","jungleAverage","jungleDivision"];function ri(e,t){return`${e}-${t}`}function Yo(e,t,i){return!e.completedLevels.includes(ri(t,i))}const br=5,wr=3;function Xo(e,t){return e*wr+(t?br:0)}const zo=7,ea=2,ta=1,Ye={"1-2":{fastMax:2.5,normalMax:5},"3-4":{fastMax:3.5,normalMax:7},"5-6":{fastMax:5,normalMax:10},"7-8":{fastMax:9,normalMax:16}},ia={1:{relaxed:{min:1,max:1},normal:{min:1,max:2},fast:{min:2,max:2}},2:{relaxed:{min:1,max:2},normal:{min:2,max:2},fast:{min:2,max:3}},3:{relaxed:{min:2,max:3},normal:{min:3,max:3},fast:{min:3,max:4}},4:{relaxed:{min:3,max:4},normal:{min:4,max:5},fast:{min:5,max:6}},5:{relaxed:{min:4,max:5},normal:{min:5,max:6},fast:{min:6,max:7}},6:{relaxed:{min:5,max:7},normal:{min:7,max:9},fast:{min:9,max:10}},7:{relaxed:{min:8,max:10},normal:{min:10,max:12},fast:{min:12,max:13}},8:{relaxed:{min:10,max:12},normal:{min:12,max:14},fast:{min:14,max:15}}},vr=Object.fromEntries([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20].map(e=>[e,ia[lt(e)]])),ra={relaxed:"从容档",normal:"普通档",fast:"快速档"};function na(e){const t=lt(e);return t<=2?Ye["1-2"]:t<=4?Ye["3-4"]:t<=6?Ye["5-6"]:Ye["7-8"]}function sa(e,t){const i=na(e),r=Number.isFinite(t)?Math.max(0,t):1/0;return r<i.fastMax?"fast":r<i.normalMax?"normal":"relaxed"}function xr(e,t,i,r=L,s=0){const o=Math.max(1,i),n=Math.max(0,t)/1e3,a=n/o,l=sa(e,a),c=vr[e][l],d=r.next(),u=Number.isFinite(d)?Math.min(Math.max(d,0),.999999):0,f=c.min+Math.floor(u*(c.max-c.min+1)),m=Math.min(15,Math.max(1,f)),v=Math.max(0,Math.floor(s)),b=Math.min(v*ta,m-1);return{count:m-b,level:e,speedTier:l,rewardSeconds:Math.round(a*10)/10,totalActiveAnswerSeconds:Math.round(n*10)/10,questionCount:o,range:c,baseCount:m,wrongPenalty:b}}function oa(e=L,t=Date.now()){const i=Math.floor(e.next()*1e6).toString(36);return`${t.toString(36)}-${i}`}function aa(e,t,i,r,s,o,n,a=L,l,c,d=0,u=0){const f=r.filter(W=>W.firstTryCorrect).length,m=Yo(e,t,i),v=l??r.length,b=c??f,E=v===0?0:Math.round(b/v*100),x=Math.max(0,Math.floor(d)),j=Math.max(x,Math.max(0,Math.floor(u))),g=xr(t,o,n,a,j),N=r.filter(W=>!W.timedOut&&!W.skipped),_=N.length*wr,X=Math.min(j*ea,_),D={challengeId:s,algorithmVersion:zo,level:t,totalActiveAnswerSeconds:g.totalActiveAnswerSeconds,questionCount:n,rewardSeconds:g.rewardSeconds,speedTier:g.speedTier,rangeMin:g.range.min,rangeMax:g.range.max,carrots:g.count,wrongPenalty:g.wrongPenalty,coinPenalty:X};return{challengeId:s,stars:Ko(b,v),coinsEarned:Xo(N.length,m)-X,firstCompletion:m,accuracy:E,carrots:g,snapshot:D,coinPenalty:X,wrongSkipped:x,wrongAnswered:j}}function Ni(e,t){if(e.totalQuestions+=1,t.firstTryCorrect)e.totalFirstTryCorrect+=1;else{e.totalWrong+=Math.max(1,t.wrongCount);const r=e.wrongBook.find(s=>s.expression===t.expression);e.wrongBook=e.wrongBook.filter(s=>s.expression!==t.expression),e.wrongBook.unshift({expression:t.expression,answer:t.answer,...typeof r?.wrongAnswer=="number"&&Number.isFinite(r.wrongAnswer)?{wrongAnswer:r.wrongAnswer}:{},knowledgePoint:t.knowledgePoint,timestamp:t.timestamp}),e.wrongBook=e.wrongBook.slice(0,30)}const i=e.knowledgeStats[t.knowledgePoint];i.total+=1,t.firstTryCorrect&&(i.firstTryCorrect+=1),e.lastStudyDate=new Date().toISOString().slice(0,10)}function la(e,t,i,r,s,o){const n=e.rewardSnapshots.find(l=>l.challengeId===r.challengeId);if(n)return{applied:!1,summary:{...r,snapshot:n,carrots:{...r.carrots,count:n.carrots}}};const a=ri(t,i);return e.completedLevels.includes(a)||e.completedLevels.push(a),e.bestStars[a]=Math.max(e.bestStars[a]??0,r.stars),e.totalCoins+=r.firstCompletion?br:0,e.totalCoins=Math.max(0,e.totalCoins-r.coinPenalty),e.totalCarrots+=r.carrots.count,e.lifetimeCarrots+=r.carrots.count,e.totalActiveAnswerMs+=Math.max(0,s),e.validSubmissionCount+=Math.max(0,o),e.lastChallengeId=r.challengeId,e.rewardSnapshots.unshift(r.snapshot),e.rewardSnapshots=e.rewardSnapshots.slice(0,20),e.lastStudyDate=new Date().toISOString().slice(0,10),{applied:!0,summary:r}}function ca(e){return e.validSubmissionCount<=0?0:Math.round(e.totalActiveAnswerMs/1e3/e.validSubmissionCount*10)/10}function At(e){const t=Object.values(vr[e]);return{min:Math.min(...t.map(i=>i.min)),max:Math.max(...t.map(i=>i.max))}}function da(e){return[0,1,2].map(t=>F(t<e)).join("")}function ua(e,t,i){const r=document.createElement("section");r.className="page page-levels";const s=Yi(t),o=Array.from({length:Ki},(n,a)=>{const l=a+1,c=ri(t,l),d=e.bestStars[c]??0;return`
      <button class="stage-card ${d>0?"is-done":""}" type="button" data-stage="${l}" aria-label="${s.shortName}第 ${l} 关">
        <span class="stage-number">${l}</span>
        <span class="stage-stars">${da(d)}</span>
      </button>`}).join("");r.innerHTML=`
    <header class="page-header">
      <button class="back-btn" type="button" data-action="back">← 返回主页</button>
      <h2>选择关卡</h2>
      <div class="header-coins">${s.shortName}</div>
    </header>
    <div class="level-body">
      <div class="difficulty-tabs" role="tablist" aria-label="难度等级">
        ${Vi.map(n=>`
          <button class="difficulty-tab ${n.level===t?"is-active":""}" type="button" role="tab" data-level="${n.level}" aria-selected="${n.level===t}">
            <span class="difficulty-badge">第 ${n.level} 级</span>
            <span class="difficulty-name">${n.shortName}</span>
            <span class="difficulty-reward">胡萝卜 ${At(n.level).min}～${At(n.level).max} 根</span>
            <span class="difficulty-streak">连对 ${oe(n.level)} 题认识新朋友</span>
          </button>`).join("")}
      </div>
      <div class="difficulty-detail">
        <h3>${s.name}</h3>
        <p>${s.description}</p>
        <span class="example-pill">例如 ${s.example}</span>
        <span class="reward-pill">单关最高 ${At(t).max} 根胡萝卜 · 题目越难奖励越多</span>
      </div>
      <div class="question-count-picker" role="group" aria-label="每关题量">
        <span class="question-count-label">每关题量</span>
        <button class="count-option ${e.questionCount===5?"is-active":""}" type="button" data-count="5" aria-pressed="${e.questionCount===5}">5 题</button>
        <button class="count-option ${e.questionCount===10?"is-active":""}" type="button" data-count="10" aria-pressed="${e.questionCount===10}">10 题</button>
      </div>
      <div class="question-count-picker timer-picker" role="group" aria-label="每题倒计时">
        <span class="question-count-label">答题倒计时</span>
        <button class="count-option ${e.timerEnabled?"":"is-active"}" type="button" data-timer="off" aria-pressed="${!e.timerEnabled}">不限时</button>
        <button class="count-option ${e.timerEnabled?"is-active":""}" type="button" data-timer="on" aria-pressed="${e.timerEnabled}">开启</button>
      </div>
      <div class="stage-grid">${o}</div>
      <p class="level-tip">可以自由选择难度，不需要从第一级开始</p>
    </div>
  `,r.querySelector('[data-action="back"]')?.addEventListener("click",i.onBack);for(const n of r.querySelectorAll(".difficulty-tab"))n.addEventListener("click",()=>i.onDifficulty(Number(n.dataset.level)));for(const n of r.querySelectorAll(".stage-card"))n.addEventListener("click",()=>i.onStage(t,Number(n.dataset.stage)));for(const n of r.querySelectorAll(".count-option[data-count]"))n.addEventListener("click",()=>i.onQuestionCount(Number(n.dataset.count)));for(const n of r.querySelectorAll(".count-option[data-timer]"))n.addEventListener("click",()=>i.onTimerToggle(n.dataset.timer==="on"));return r}const ha={apple:lr,ball:xn,carrot:ut};function fa(e){const t=e.visual;if(t.type==="chain"&&t.chain)return`<div class="hint-chain">${t.chain.steps.map((i,r)=>`
      <div class="hint-chain-step">
        <span class="hint-chain-label">第 ${r+1} 步</span>
        <span class="hint-chain-expression">${i.expression} =</span>
        <strong class="hint-chain-result">${i.result}</strong>
      </div>`).join('<div class="hint-chain-arrow">↓</div>')}</div>`;if(t.type==="objects"&&t.groups)return t.groups.map(i=>{const r=ha[i.tone]??lr;return`<div class="hint-group"><div class="hint-objects">${Array.from({length:Math.min(i.count,20)},()=>`<span class="hint-object">${r()}</span>`).join("")||'<span class="hint-empty">0 个</span>'}</div><div class="hint-group-label">${i.label}</div></div>`}).join('<div class="hint-group-divider">+</div>');if(t.type==="tenFrame"&&t.frames){const i=t.frames;return`<div class="hint-ten-frame">${En(i.first,i.second,i.takeAway??0,i.label)}</div>`}return t.type==="decompose"&&t.parts?`<div class="hint-parts">${t.parts.map((i,r)=>`
      <div class="hint-part">
        <div class="hint-part-value">${i.value}</div>
        <div class="hint-part-label">${i.label}</div>
      </div>${r<t.parts.length-1?`<div class="hint-part-op">${r===0?"−":"="}</div>`:""}`).join("")}</div>`:""}class pa{constructor(t,i){p(this,"element");p(this,"buttons",[]);p(this,"feedbackEl");p(this,"hintEl");p(this,"timerEl");p(this,"timerFill");p(this,"timerText");p(this,"onTimeout");p(this,"timerId",null);p(this,"timerRemaining",0);p(this,"timerStartedAt",0);p(this,"locked",!1);p(this,"timerEnabled",!0);this.element=document.createElement("div"),this.element.className="question-panel",this.onTimeout=i.onTimeout,this.timerEnabled=i.timerEnabled!==!1,this.element.innerHTML=`
      ${t.prompt?`<div class="question-prompt">${t.prompt}</div>`:""}
      <div class="question-timer" aria-label="本题倒计时">
        <span class="timer-label">时间</span>
        <span class="timer-track"><span class="timer-fill"></span></span>
        <span class="timer-text"></span>
      </div>
      <div class="question-expression" aria-live="polite">${t.expression} ${t.prompt&&/[><]/.test(t.expression)?"":'<span class="question-equal">= ?</span>'}</div>
      <div class="answer-grid" role="group" aria-label="候选答案">
        ${t.options.map((l,c)=>`
          <button class="answer-btn" type="button" data-value="${l}" data-index="${c}" aria-label="答案 ${l}">
            <span class="answer-number">${l}</span>
          </button>`).join("")}
      </div>
      <div class="feedback-line" aria-live="polite"></div>
      <div class="hint-area" hidden></div>
    `;const r=this.element.querySelector(".feedback-line"),s=this.element.querySelector(".hint-area"),o=this.element.querySelector(".question-timer"),n=this.element.querySelector(".timer-fill"),a=this.element.querySelector(".timer-text");if(!r||!s||!o||!n||!a)throw new Error("答题面板初始化失败");this.feedbackEl=r,this.hintEl=s,this.timerEl=o,this.timerFill=n,this.timerText=a,this.timerEl.hidden=!this.timerEnabled,this.buttons.push(...Array.from(this.element.querySelectorAll(".answer-btn")));for(const l of this.buttons)l.addEventListener("click",()=>{this.locked||i.onAnswer(Number(l.dataset.value),l)})}startTimer(t){if(this.stopTimer(),!this.timerEnabled)return;const i=Number.isFinite(t)?Math.max(1,Math.floor(t)):5;this.timerRemaining=i*1e3,this.timerStartedAt=performance.now(),this.timerFill.style.setProperty("--timer-duration",`${i}s`),this.timerText.textContent=`${i}s`,this.timerEl.classList.remove("is-timeout"),this.timerEl.classList.add("is-running"),this.timerFill.style.animationPlayState="running",this.timerId=window.setTimeout(()=>{this.timerId=null,this.timerEl.classList.remove("is-running"),this.onTimeout()},this.timerRemaining)}stopTimer(){this.timerId!==null&&window.clearTimeout(this.timerId),this.timerId=null,this.timerRemaining=0,this.timerEl.classList.remove("is-running"),this.timerFill.style.animationPlayState=""}resetTimerVisual(){this.timerEl.classList.remove("is-timeout"),this.timerFill.style.animationPlayState=""}pauseTimer(){this.timerId!==null&&(window.clearTimeout(this.timerId),this.timerId=null,this.timerRemaining=Math.max(0,this.timerRemaining-(performance.now()-this.timerStartedAt)),this.timerText.textContent=`${Math.ceil(this.timerRemaining/1e3)}s`,this.timerFill.style.animationPlayState="paused")}resumeTimer(){this.timerId!==null||this.timerRemaining<=0||(this.timerStartedAt=performance.now(),this.timerFill.style.animationPlayState="running",this.timerId=window.setTimeout(()=>{this.timerId=null,this.timerEl.classList.remove("is-running"),this.onTimeout()},this.timerRemaining))}markTimeout(){this.stopTimer(),this.timerFill.style.animationPlayState="",this.timerEl.classList.add("is-timeout"),this.timerText.textContent="0s",this.feedbackEl.className="feedback-line is-timeout",this.feedbackEl.textContent="时间到啦，这题答对也没有金币，可以继续作答哦"}setLocked(t){this.locked=t;for(const i of this.buttons)i.disabled=t}markCorrect(t){this.stopTimer(),this.timerText.textContent="答对";for(const i of this.buttons)Number(i.dataset.value)===t?i.classList.add("is-correct"):i.classList.add("is-dimmed");this.setLocked(!0),this.feedbackEl.className="feedback-line is-correct",this.feedbackEl.innerHTML=`${O()}<span>答对啦！小兔子向前跳一步</span>`}markWrong(t,i){t.classList.remove("is-shaking"),t.offsetWidth,t.classList.add("is-shaking"),this.feedbackEl.className="feedback-line is-wrong",this.feedbackEl.textContent=i}showHint(t){this.hintEl.hidden=!1,this.hintEl.innerHTML=`
      <div class="hint-card">
        <div class="hint-title">${t.title}</div>
        <div class="hint-visual">${fa(t)}</div>
        <ol class="hint-steps">${t.steps.map(i=>`<li>${i}</li>`).join("")}</ol>
      </div>
    `}clearFeedback(){this.feedbackEl.className="feedback-line",this.feedbackEl.textContent=""}dispose(){this.stopTimer(),this.element.remove()}}function ma(e){const t=Math.max(1,Math.round(e/1e3));return t<60?`${t} 秒`:`${Math.floor(t/60)} 分 ${t%60} 秒`}function St(e,t,i,r,s,o,n,a,l,c=0,d=0,u=0,f={},m=null,v=0,b=10,E=0,x=0,j=0,g=0,N=0,_=!1,X="🏖️ 去沙滩挖宝"){const D=document.createElement("section"),W=Object.values(f).filter(Boolean),$t=W.length>0?W.map(ae=>`${ae?.label??""}${at(ae?.slot??"hat")}`).join("、"):"",J=i.carrots,bt=Yi(e)?.shortName??`第 ${e} 级`,wt=ra[J.speedTier],vt=J.range.min===J.range.max?`${J.range.min} 根`:`${J.range.min}～${J.range.max} 根`,qe=_t(c),_e=e<8?"挑战更高难度，可获得更多胡萝卜":"你已经挑战最高难度啦，真棒！";return D.className="page page-result",D.innerHTML=`
    <div class="result-confetti" aria-hidden="true">
      ${F(!0)}${F(!0)}${F(!0)}${F(!0)}${F(!0)}${F(!0)}
    </div>
    <div class="result-card">
      <div class="result-chest">${ne(d>0)}</div>
      <div class="result-heading">
        <h2>过关啦！</h2>
        <p>${t>0?`第 ${e} 级 · 第 ${t} 关`:"专项练习"} 完成</p>
      </div>
      <div class="result-stars" aria-label="获得 ${i.stars} 颗星">
        ${[0,1,2].map(ae=>`<span class="result-star ${ae<i.stars?"is-earned":""}">${F(ae<i.stars)}</span>`).join("")}
      </div>
      <div class="result-reward">
        <span class="reward-coins">${O()}<strong>+${i.coinsEarned}</strong><small>金币</small></span>
        ${i.firstCompletion?'<span class="first-badge">首次通关奖励已发放</span>':""}
      </div>
      ${_&&X.includes("丛林")?`
      <button class="btn btn-explore-hero" type="button" data-action="jungle-explore">
        <span class="explore-hero-spark explore-hero-spark-left">${F(!0)}</span> 开始探险 <span class="explore-hero-spark explore-hero-spark-right">${F(!0)}</span>
        <small>通关获得 1 次机会，去看看发现了什么宝物</small>
      </button>`:""}
      <div class="carrot-reward" aria-label="本关获得 ${J.count} 根胡萝卜">
        <div class="carrot-reward-title">本关获得 <strong>${J.count}</strong> 根胡萝卜</div>
        <div class="carrot-row">${Array.from({length:J.count},(ae,xt)=>`<span class="reward-carrot" style="animation-delay:${(xt*.08).toFixed(2)}s">${ut()}</span>`).join("")}</div>
        <div class="carrot-reward-meta"><strong>+${J.count} 根</strong><span>现在有 ${c} 根</span></div>
        <div class="carrot-reward-detail">
          <span>本关难度：${bt}</span>
          <span>速度档：${wt}（每题约 ${J.rewardSeconds} 秒）</span>
          <span>本档奖励范围：${vt}</span>
        </div>
        <div class="carrot-reward-guide">${_e}</div>
        ${E>0?`<div class="timeout-note">有 ${E} 题时间到啦，少拿了 ${x} 枚金币，下次再快一点点</div>`:""}
        ${j>0?`<div class="wrong-penalty-note">有 ${j} 题答错了，少拿 ${g} 枚金币和 ${N} 根胡萝卜。下次认真想一想，奖励就更多啦</div>`:""}
      </div>
      ${m?`<div class="new-friend-banner">
        <span class="new-friend-art">${Ae(m,"star")}</span>
        <span class="new-friend-text">连对 ${b} 题，认识新朋友啦！<strong>${Gt(m).name}</strong>已经站到河边给你加油啦</span>
      </div>`:`<div class="friend-hint">连对 <strong>${v}/${b}</strong>，再连对 ${Math.max(0,b-v)} 道题就能认识一只新朋友，来河边给你加油啦！</div>`}
      <div class="chest-reward ${u>0?"is-ready":""}" aria-label="皮肤宝箱 ${u} 个待开启">
        <div class="chest-reward-info">
          <span class="chest-reward-icon">${ne(u>0)}</span>
          <span class="chest-reward-lines">
            <span class="chest-reward-title">皮肤宝箱 <strong>${u}</strong> 个待开启</span>
            <span class="chest-progress-note">${d>0?`本次攒够胡萝卜，得到 ${d} 个新宝箱！`:`距离下一个皮肤宝箱还差 ${qe} 根`}${W.length>0?` · 已穿戴：${$t}`:""}</span>
          </span>
        </div>
        ${u>0?'<button class="btn btn-chest" type="button" data-action="open-chest">打开宝箱挑饰品</button>':""}
      </div>
      <div class="result-stats">
        <div class="stat-item"><span class="stat-value">${r}</span><span class="stat-label">答题数量</span></div>
        <div class="stat-item"><span class="stat-value">${i.accuracy}%</span><span class="stat-label">首次正确率</span></div>
        <div class="stat-item"><span class="stat-value">${s}</span><span class="stat-label">答错次数</span></div>
        <div class="stat-item"><span class="stat-value">${E}</span><span class="stat-label">超时题数</span></div>
        <div class="stat-item"><span class="stat-value">${ma(o)}</span><span class="stat-label">学习时间</span></div>
      </div>
      <p class="result-encourage">真棒！休息一下，再玩一局也很好。</p>
      <div class="result-actions">
        ${_?`<button class="btn btn-fruit" type="button" data-action="beach-dig">${X}</button>`:`<button class="btn btn-primary" type="button" data-action="next">${l??(n?"下一关":"返回关卡")}</button>`}
        <button class="btn btn-secondary" type="button" data-action="retry">再玩一次</button>
        <button class="btn btn-ghost" type="button" data-action="home">返回主页</button>
      </div>
    </div>
  `,D.querySelector('[data-action="next"]')?.addEventListener("click",a.onNext),D.querySelector('[data-action="retry"]')?.addEventListener("click",a.onRetry),D.querySelector('[data-action="home"]')?.addEventListener("click",a.onHome),D.querySelector('[data-action="open-chest"]')?.addEventListener("click",a.onOpenChest),D.querySelector('[data-action="beach-dig"]')?.addEventListener("click",()=>a.onBeachDig?.()),D.querySelector('[data-action="jungle-explore"]')?.addEventListener("click",()=>a.onBeachDig?.()),D}function ga(e,t,i){const r=document.createElement("section");r.className="page page-chest";const s=e.map((o,n)=>`
    <button class="chest-option chest-option-${o.slot}" type="button" data-index="${n}" data-slot="${o.slot}">
      <span class="chest-option-glow"></span>
      <span class="chest-option-art">${ar(o.slot,o.colorName)}</span>
      <span class="chest-option-name">${o.label}</span>
      <span class="chest-option-slot">${at(o.slot)}</span>
    </button>
  `).join("");return r.innerHTML=`
    <div class="chest-sky" aria-hidden="true">
      <div class="chest-spark chest-spark-1">${F(!0)}</div>
      <div class="chest-spark chest-spark-2">${F(!0)}</div>
      <div class="chest-spark chest-spark-3">${F(!0)}</div>
    </div>
    <header class="chest-header safe-top">
      <button class="back-btn" type="button" data-action="back">← 稍后再选</button>
      <div class="chest-title">皮肤宝箱</div>
      <div class="chest-count">剩余 ${t} 个</div>
    </header>
    <div class="chest-content">
      <div class="chest-hero">
        <div class="chest-hero-art">${ne(!0)}</div>
        <h2>挑一件喜欢的饰品！</h2>
        <p>点一点，饰品就会戴到小兔子身上。选过的部位会自动换新哦。</p>
      </div>
      <div class="chest-options" role="list">${s}</div>
    </div>
  `,r.querySelectorAll(".chest-option").forEach(o=>{o.addEventListener("click",()=>{const n=Number(o.getAttribute("data-index")),a=e[n];a&&i.onChoose(a)})}),r.querySelector('[data-action="back"]')?.addEventListener("click",i.onBack),r}function ya(e,t){const i=document.createElement("section");i.className="page page-wardrobe";const r=new Set(Object.values(e.outfit).filter(Boolean).map(o=>$e(o))),s=e.ownedAccessories.map(o=>{const n=r.has($e(o));return`
      <button class="wardrobe-item ${n?"is-wearing":""}" type="button"
        data-key="${$e(o)}" aria-pressed="${n}">
        <span class="wardrobe-item-art">${ar(o.slot,o.colorName)}</span>
        <span class="wardrobe-item-name">${o.label}</span>
        <span class="wardrobe-item-slot">${at(o.slot)}</span>
        <span class="wardrobe-item-state">${n?"穿着中，点我脱下":"点我穿上"}</span>
      </button>`}).join("");return i.innerHTML=`
    <header class="page-header">
      <button class="back-btn" type="button" data-action="back">← 返回主页</button>
      <h2>我的装扮</h2>
      <div class="header-coins">${e.ownedAccessories.length} 件饰品</div>
    </header>
    <div class="wardrobe-body">
      <div class="wardrobe-preview">
        <div class="wardrobe-rabbit">${ge("happy",e.outfit,e.rabbitStyle,e.rabbitTint)}</div>
        <p>这是小兔子现在的样子</p>
      </div>
      <div class="wardrobe-items">
        <h3>已拥有的饰品</h3>
        <p class="wardrobe-tip">点一下穿上，再点一下脱下，随时换装</p>
        ${e.ownedAccessories.length>0?`<div class="wardrobe-grid">${s}</div>`:'<p class="wardrobe-empty">还没有饰品哦，攒满 100 根胡萝卜开皮肤宝箱吧！</p>'}
      </div>
    </div>
  `,i.querySelector('[data-action="back"]')?.addEventListener("click",t.onBack),i.querySelectorAll(".wardrobe-item").forEach(o=>{o.addEventListener("click",()=>{const n=o.getAttribute("data-key"),a=e.ownedAccessories.find(l=>$e(l)===n);a&&t.onToggle(a,r.has($e(a)))})}),i}function ka(e,t){const i=document.createElement("section");i.className="page page-style";const r=Qe.filter(n=>He(e,n.id)).length,o=[...ct,...er.filter(n=>He(e,n.id))].map(n=>{const a=He(e,n.id),l=n.id===e.rabbitStyle,c=e.totalCoins>=n.priceCoins,d=e.totalCarrots>=n.priceCarrots;let u;l?u='<span class="style-card-state is-active">正在使用</span>':a?u='<span class="style-card-state">点我换上</span>':n.id==="explorer"?u='<span class="style-card-state">沙滩终极奖励 · 不可购买</span>':u=`<span class="style-card-price">
        <button type="button" class="style-buy-btn ${c?"":"is-poor"}" data-buy="coins" data-style="${n.id}">${O()}${n.priceCoins}</button>
        <button type="button" class="style-buy-btn ${d?"":"is-poor"}" data-buy="carrots" data-style="${n.id}">${ut()}${n.priceCarrots}</button>
      </span>`;const f=n.basic?"":n.id==="explorer"?'<span class="style-card-badge">传奇奖励</span>':'<span class="style-card-badge">购买款</span>';return`
      <div class="style-card ${l?"is-active":""} ${a?"":"is-locked"}"
        data-style="${n.id}">
        ${f}
        <div class="style-card-art">${ge("happy",{},n.id)}</div>
        <div class="style-card-name">${n.name}</div>
        <div class="style-card-desc">${n.description}</div>
        ${u}
      </div>`}).join("");return i.innerHTML=`
    <header class="page-header">
      <button class="back-btn" type="button" data-action="back">← 返回主页</button>
      <h2>换造型</h2>
      <div class="header-coins">已解锁 ${r}/${Qe.length}</div>
    </header>
    <div class="style-body">
      <div class="style-preview">
        <div class="style-preview-rabbit">${ge("happy",e.outfit,e.rabbitStyle,e.rabbitTint)}</div>
        <p>这是现在的${Ne(e.rabbitStyle).name}</p>
      </div>
      <div class="style-list">
        <h3>基本款免费换，小动物造型买来玩</h3>
        <p class="style-tip">买来的造型会一直保留，随时换回来</p>
        <div class="style-grid">${o}</div>
      </div>
    </div>
  `,i.querySelector('[data-action="back"]')?.addEventListener("click",t.onBack),i.querySelectorAll(".style-card").forEach(n=>{const a=n.dataset.style;n.addEventListener("click",()=>{He(e,a)&&t.onSelect(a)})}),i.querySelectorAll(".style-buy-btn").forEach(n=>{n.addEventListener("click",a=>{a.stopPropagation();const l=n.dataset.style,c=n.dataset.buy;t.onBuy(l,c)})}),i}function $a(e,t){const i=document.createElement("section");i.className="page page-fruit-shop";const r=Math.max(0,mi-e.totalCoins),s=pe.map(n=>{const a=e.fruitCollection[n.id]??0,l=e.totalCoins>=n.price;return`
      <button class="fruit-card ${a>0?"is-collected":""}" type="button"
        data-fruit="${n.id}" ${l?"":"disabled"}>
        <span class="fruit-card-art">${cr(n.id)}</span>
        <span class="fruit-card-name">${n.name}</span>
        <span class="fruit-card-count">${a>0?`吃过 ${a} 次`:"还没吃过"}</span>
        <span class="fruit-card-price">${O()}${n.price}</span>
      </button>`}).join(""),o=Kr(e.eatenFruitCount);return i.innerHTML=`
    <header class="page-header">
      <button class="back-btn" type="button" data-action="back">← 返回主页</button>
      <h2>水果铺</h2>
      <div class="header-coins fruit-coins">${O()}<span id="shop-coins">${e.totalCoins}</span></div>
    </header>
    <div class="fruit-shop-body">
      <div class="fruit-shop-banner">
        <span class="smart-title">聪明值 ${e.eatenFruitCount} · ${tt(e.eatenFruitCount)}</span>
        <span class="smart-hint">图鉴 ${sr(e)}/${pe.length} 种${o>0?` · 再吃 ${o} 个升级称号`:" · 已是最高称号"}</span>
        <span class="smart-rule">吃掉水果会变聪明，兔子毛色也会变成水果的颜色，每吃 2 个还能认识 1 只新动物朋友</span>
      </div>
      <p class="fruit-shop-tip">${r===0?"选一种水果，让小兔子尝尝吧！价格越高的水果越漂亮。":`最便宜的水果也要 ${mi} 金币，还差 ${r} 个，通关答题就能攒金币哦。`}</p>
      <div class="fruit-grid">${s}</div>
    </div>
  `,i.querySelector('[data-action="back"]')?.addEventListener("click",t.onBack),i.querySelectorAll(".fruit-card").forEach(n=>{n.addEventListener("click",()=>t.onBuy(n.dataset.fruit))}),i}function ba(e,t,i,r){const s=document.createElement("section");s.className="page page-fruit-eating";const o=dt(t),n=i.animalUnlocked,a=n?`<div class="eat-unlock">还认识了新朋友 ${Gt(n).name}！</div>`:"",l=i.titleChanged?`<div class="eat-title-up">聪明称号升级啦：${i.title}</div>`:"";return s.innerHTML=`
    <div class="eat-card">
      <h2>啊呜，真好吃！</h2>
      <p class="eat-subtitle">小兔子吃了${o.name}，身上变成${o.name}的颜色，更聪明啦</p>
      <div class="eat-stage">
        <div class="eat-rabbit-wrap">${Fn(e.rabbitStyle,t)}</div>
        <div class="eat-fruit-float">${cr(t)}</div>
        <div class="eat-stars">${F(!0)}${F(!0)}${F(!0)}</div>
      </div>
      <div class="eat-smart">
        <span>现在聪明值 <strong>${e.eatenFruitCount}</strong></span>
        <span class="eat-title-badge">${i.title}</span>
      </div>
      ${l}
      ${a}
      <button class="btn btn-primary eat-done" type="button" data-action="done">好耶！</button>
    </div>
  `,s.querySelector('[data-action="done"]')?.addEventListener("click",r.onDone),s}function wa(e){return e<=0?"暂无":`${e} 秒`}function va(e,t){const i=document.createElement("section");i.className="page page-levels";const r=gt.map(s=>{const o=e.knowledgeStats[s],n=o?.total??0,a=o?.firstTryCorrect??0,l=ot(a,n);return`
      <button class="practice-card" type="button" data-practice="${s}">
        <span class="practice-name">${Xi(s)}</span>
        <span class="practice-meta">${n===0?"还没有练习过":`已练 ${n} 题 · 正确率 ${l}%`}</span>
        <span class="practice-go">开始练习 →</span>
      </button>`}).join("");i.innerHTML=`
    <header class="page-header">
      <button class="back-btn" type="button" data-action="back">← 返回主页</button>
      <h2>专项练习</h2>
      <div class="header-coins">${F(!0)} 选一项</div>
    </header>
    <div class="level-body">
      <div class="practice-grid">${r}</div>
      <p class="level-tip">选择一个知识点，生成 5 道对应的题目练一练</p>
    </div>
  `,i.querySelector('[data-action="back"]')?.addEventListener("click",t.onBack);for(const s of i.querySelectorAll("[data-practice]"))s.addEventListener("click",()=>t.onPractice(s.dataset.practice));return i}function xa(e){const t=Math.round(e/6e4);return t<1?"不足 1 分钟":`${t} 分钟`}function Ea(e,t=10){const i=[],r=new Set;for(const s of e){if(r.has(s.expression))continue;r.add(s.expression);let o=s.wrongAnswer;if(typeof o!="number"||!Number.isFinite(o)){const n=e.find(a=>a.expression===s.expression&&typeof a.wrongAnswer=="number"&&Number.isFinite(a.wrongAnswer));n&&(o=n.wrongAnswer)}i.push({...s,wrongAnswer:o})}return i.slice(0,t)}function Fa(e,t){const i=document.createElement("section");i.className="page page-report";const r=ot(e.totalFirstTryCorrect,e.totalQuestions),s=ca(e),o=et(e.totalCarrots),a=gt.filter(g=>!g.startsWith("beach")||(e.knowledgeStats[g]?.total??0)>0).map(g=>{const N=e.knowledgeStats[g],_=N?.total??0,X=N?.firstTryCorrect??0,D=ot(X,_),W=_>0&&D<70;return`
      <div class="knowledge-row ${W?"is-weak":""}">
        <div class="knowledge-name">${Xi(g)}</div>
        <div class="knowledge-bar"><span style="width:${D}%"></span></div>
        <div class="knowledge-rate">${_===0?"未练习":`${D}%`}</div>
        <div class="knowledge-count">${_} 题</div>
        <button class="btn btn-mini" type="button" data-practice="${g}">${_===0?"练一练":W?"加强练习":"再练练"}</button>
      </div>`}).join(""),l=Ea(e.wrongBook),c=l.map(g=>{const N=typeof g.wrongAnswer=="number"&&Number.isFinite(g.wrongAnswer)?`你答 <strong class="wrong-mine-value">${g.wrongAnswer}</strong>`:"当时答错了";return`
    <li class="wrong-item">
      <span class="wrong-question">${g.expression} = <strong class="wrong-correct">${g.answer}</strong></span>
      <span class="wrong-mine">${N}</span>
    </li>`}).join("");i.innerHTML=`
    <header class="page-header">
      <button class="back-btn" type="button" data-action="back">← 返回主页</button>
      <h2>学习记录</h2>
      <div class="header-coins">${F(!0)} ${e.completedLevels.length} 关</div>
    </header>
    <div class="report-body">
      <div class="report-summary">
        <div class="report-card"><span class="report-value">${e.totalQuestions}</span><span class="report-label">累计完成题目</span></div>
        <div class="report-card"><span class="report-value">${r}%</span><span class="report-label">首次作答正确率</span></div>
        <div class="report-card"><span class="report-value">${xa(e.totalDurationMs)}</span><span class="report-label">累计学习时间</span></div>
        <div class="report-card"><span class="report-value">${e.completedLevels.length}</span><span class="report-label">已完成关卡</span></div>
        <div class="report-card"><span class="report-value">${e.levelRestarts}</span><span class="report-label">关卡重来次数</span></div>
        <div class="report-card"><span class="report-value">${wa(s)}</span><span class="report-label">平均有效答题时间</span></div>
        <div class="report-card"><span class="report-value">${e.totalCarrots}</span><span class="report-label">累计胡萝卜</span></div>
        <div class="report-card"><span class="report-value">${o}</span><span class="report-label">已获得皮肤宝箱</span></div>
        <div class="report-card"><span class="report-value">${e.ownedAccessories.length}</span><span class="report-label">已拥有饰品</span></div>
        <div class="report-card"><span class="report-value">${e.correctStreak}</span><span class="report-label">当前连对题数</span></div>
      </div>
      <div class="report-section">
        <h3>错题本${l.length>0?` <span class="wrong-count">共 ${l.length} 道</span>`:""}</h3>
        <p class="wrong-tip">左边是正确答案，右边是你当时答的，再练一练就会啦</p>
        <ul class="wrong-list">${c||'<li class="wrong-empty">还没有错题记录，继续保持！</li>'}</ul>
      </div>
      <div class="report-section">
        <h3>知识点掌握情况</h3>
        <div class="knowledge-list">${a}</div>
      </div>
      <div class="report-section save-transfer">
        <h3>存档备份与搬家</h3>
        <p class="save-transfer-tip">最稳妥的方式是存成文件：点「保存存档到文件」下载一个 txt，存到文件 App 或发给自己；以后清了缓存、换了设备，点「从文件恢复存档」选中它就能找回全部进度。</p>
        <div class="save-transfer-actions">
          <button class="btn btn-primary" type="button" data-action="backup-file">保存存档到文件</button>
          <button class="btn btn-secondary" type="button" data-action="restore-file">从文件恢复存档</button>
        </div>
        <p class="save-file-msg" data-file-msg></p>
        <p class="save-transfer-tip save-code-tip">另一种方式是复制存档码：旧浏览器点导出复制，新浏览器点导入粘贴，金币、胡萝卜、造型饰品和学习记录也会带过去。</p>
        <div class="save-transfer-actions">
          <button class="btn btn-secondary" type="button" data-action="export-save">导出存档码</button>
          <button class="btn btn-secondary" type="button" data-action="import-save">导入存档码</button>
        </div>
        <div class="save-transfer-panel" data-transfer-panel hidden>
          <div class="save-transfer-export" data-transfer-export hidden>
            <label for="save-code-out">复制下面这段存档码，发给自己或存到备忘录：</label>
            <textarea id="save-code-out" class="save-code-box" data-code-out readonly spellcheck="false"></textarea>
            <button class="btn btn-primary btn-mini" type="button" data-action="copy-code">复制存档码</button>
            <span class="save-copy-hint" data-copy-hint></span>
          </div>
          <div class="save-transfer-import" data-transfer-import hidden>
            <label for="save-code-in">粘贴存档码，确认后会覆盖当前设备上的进度：</label>
            <textarea id="save-code-in" class="save-code-box" data-code-in spellcheck="false" placeholder="在这里粘贴存档码"></textarea>
            <div class="save-import-actions">
              <button class="btn btn-primary btn-mini" type="button" data-action="confirm-import">确认导入</button>
              <button class="btn btn-ghost btn-mini" type="button" data-action="cancel-transfer">取消</button>
            </div>
            <p class="save-import-msg" data-import-msg></p>
          </div>
        </div>
      </div>
      <div class="report-footer">
        <p>学习记录只保存在这台设备的浏览器里，不会上传。清除学习记录会保留金币、胡萝卜、宝箱和饰品。</p>
        <div class="report-clear-actions">
          <button class="btn btn-secondary" type="button" data-action="clear-progress">清除学习记录</button>
          <button class="btn btn-danger" type="button" data-action="reset-all">重置全部存档</button>
        </div>
      </div>
    </div>
  `,i.querySelector('[data-action="back"]')?.addEventListener("click",t.onBack);for(const g of i.querySelectorAll("[data-practice]"))g.addEventListener("click",()=>t.onPractice(g.dataset.practice));i.querySelector('[data-action="clear-progress"]')?.addEventListener("click",()=>{window.confirm("确定清除学习记录吗？金币、胡萝卜、宝箱和饰品会保留，此操作不能撤销。")&&t.onClearProgress()}),i.querySelector('[data-action="reset-all"]')?.addEventListener("click",t.onResetAll);const d=i.querySelector("[data-transfer-panel]"),u=i.querySelector("[data-transfer-export]"),f=i.querySelector("[data-transfer-import]"),m=i.querySelector("[data-code-out]"),v=i.querySelector("[data-code-in]"),b=i.querySelector("[data-copy-hint]"),E=i.querySelector("[data-import-msg]"),x=i.querySelector("[data-file-msg]"),j=g=>{!d||!u||!f||!E||(d.hidden=!1,u.hidden=g!=="export",f.hidden=g!=="import",E.textContent="",b&&(b.textContent=""))};return i.querySelector('[data-action="backup-file"]')?.addEventListener("click",()=>{t.onBackupFile(),x&&(x.textContent="存档文件已下载，记得存到安全的地方")}),i.querySelector('[data-action="restore-file"]')?.addEventListener("click",async()=>{x&&(x.textContent="正在读取文件…");const g=await t.onRestoreFile();g.ok?(x&&(x.textContent="恢复成功，正在刷新页面"),window.setTimeout(()=>t.onBack(),400)):x&&(x.textContent=g.error??"恢复失败，请确认选对了存档文件")}),i.querySelector('[data-action="export-save"]')?.addEventListener("click",()=>{j("export"),m&&b&&(m.value=t.onExportSave(),b.textContent="",m.focus(),m.select())}),i.querySelector('[data-action="import-save"]')?.addEventListener("click",()=>{j("import"),v?.focus()}),i.querySelector('[data-action="copy-code"]')?.addEventListener("click",async()=>{if(!m||!b)return;let g=!1;try{navigator.clipboard?.writeText&&(await navigator.clipboard.writeText(m.value),g=!0)}catch{g=!1}g||(m.select(),g=document.execCommand("copy")),b.textContent=g?"已复制，去新浏览器粘贴吧":"复制失败，请长按选中文字手动复制"}),i.querySelector('[data-action="cancel-transfer"]')?.addEventListener("click",()=>{d&&(d.hidden=!0)}),i.querySelector('[data-action="confirm-import"]')?.addEventListener("click",()=>{if(!v||!E)return;const g=v.value.trim();if(!g){E.textContent="请先粘贴存档码";return}if(!window.confirm("导入会覆盖当前设备上的全部进度，确定继续吗？"))return;const N=t.onImportSave(g);N.ok?(E.textContent="导入成功，正在刷新页面",window.setTimeout(()=>t.onBack(),400)):E.textContent=N.error??"导入失败，请检查存档码"}),i}const La={1:6,2:6,3:8,4:9,5:10,6:12,7:15,8:18},Ca=Object.fromEntries([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20].map(e=>[e,La[lt(e)]]));function Pi(e){return Ca[e]??5}const Bt=3,Ma={click:[{frequency:620,start:0,duration:.07,wave:"sine"}],correct:[{frequency:523,start:0,duration:.12,wave:"sine"},{frequency:659,start:.1,duration:.12,wave:"sine"},{frequency:784,start:.2,duration:.18,wave:"sine"}],wrong:[{frequency:330,start:0,duration:.14,wave:"sine"},{frequency:280,start:.13,duration:.18,wave:"sine"}],jump:[{frequency:320,start:0,duration:.22,wave:"sine",slideTo:660}],win:[{frequency:523,start:0,duration:.14,wave:"triangle"},{frequency:659,start:.13,duration:.14,wave:"triangle"},{frequency:784,start:.26,duration:.14,wave:"triangle"},{frequency:1047,start:.39,duration:.3,wave:"triangle"}],chest:[{frequency:440,start:0,duration:.35,wave:"triangle"},{frequency:554,start:.05,duration:.35,wave:"triangle"},{frequency:659,start:.1,duration:.4,wave:"triangle"}]};class Aa{constructor(){p(this,"context",null);p(this,"enabled",!0)}setEnabled(t){this.enabled=t}isEnabled(){return this.enabled}unlock(){if(this.enabled)try{if(!this.context){const t=window.AudioContext??window.webkitAudioContext;if(!t)return;this.context=new t}this.context.state==="suspended"&&this.context.resume()}catch{this.context=null}}play(t){if(!this.enabled)return;this.unlock();const i=this.context;if(i)try{for(const r of Ma[t]){const s=i.createOscillator(),o=i.createGain();s.type=r.wave??"sine";const n=i.currentTime+r.start;s.frequency.setValueAtTime(r.frequency,n),r.slideTo&&s.frequency.linearRampToValueAtTime(r.slideTo,n+r.duration),o.gain.setValueAtTime(1e-4,n),o.gain.exponentialRampToValueAtTime(.14,n+.02),o.gain.exponentialRampToValueAtTime(1e-4,n+r.duration),s.connect(o).connect(i.destination),s.start(n),s.stop(n+r.duration+.02)}}catch{}}}let P=null,yt=null,re=null,Ie=null;const Sa=1500;function Ba(e){P=e,yt=e?.profile()??null,e||(Ie=null,re!==null&&(window.clearTimeout(re),re=null))}function Oi(){return P!==null}function Ot(){return P?.isSignedIn()??!1}function qi(){return Ot()?yt??P?.profile()??null:null}async function Ta(){if(!P)return null;const e=await P.signIn();return e&&(yt=e,Ie&&ni()),e}async function ja(){P&&(await ni(),await P.signOut(),yt=null)}async function Da(){return!P||!P.isSignedIn()?null:P.pull()}function Tt(e){!P||!P.isSignedIn()||(Ie=e,re!==null&&window.clearTimeout(re),re=window.setTimeout(()=>{re=null,ni()},Sa))}async function ni(){re!==null&&(window.clearTimeout(re),re=null);const e=Ie;if(!e||!P||!P.isSignedIn())return!0;Ie=null;try{return await P.push(e)}catch{return!1}}function _i(e){return e?e.totalQuestions===0&&e.completedLevels.length===0&&e.totalCoins===0&&e.totalCarrots===0&&(e.beachProgress?.completedLevels.length??0)===0&&(e.beachProgress?.digTokens??0)===0&&(e.jungleProgress?.completedLevels.length??0)===0&&(e.jungleProgress?.explorationTokens??0)===0&&(e.jungleProgress?.totalExplorations??0)===0:!0}function Qa(e,t){const i=_i(t),r=_i(e);return i?"upload":r?"download":"ask"}const si="number-adventure-save",Oe=12;function kt(){const e={};for(const t of gt)e[t]={total:0,firstTryCorrect:0};return{version:Oe,totalCoins:0,totalCarrots:0,lifetimeCarrots:0,openedChests:0,rabbitStyle:"snow",unlockedStyles:[],outfit:{},ownedAccessories:[],unlockedAnimals:[],cheeringAnimals:[],correctStreak:0,rabbitTint:null,fruitCollection:{},eatenFruitCount:0,rewardSnapshots:[],lastChallengeId:"",totalActiveAnswerMs:0,validSubmissionCount:0,levelRestarts:0,completedLevels:[],bestStars:{},currentDifficulty:1,questionCount:10,timerEnabled:!1,soundEnabled:!0,reducedMotion:!1,totalQuestions:0,totalFirstTryCorrect:0,totalWrong:0,totalDurationMs:0,knowledgeStats:e,wrongBook:[],lastStudyDate:"",beachProgress:ei(),jungleProgress:ii()}}function he(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function Q(e,t=0){return typeof e=="number"&&Number.isFinite(e)?e:t}function Ra(e){return Array.isArray(e)?e.filter(t=>he(t)&&typeof t.challengeId=="string"&&typeof t.carrots=="number").slice(0,20):[]}function Gi(e){return typeof e=="string"&&Qe.some(t=>t.id===e)?e:"snow"}function Ia(e,t){const i=[];if(Array.isArray(e))for(const r of e)typeof r=="string"&&Qe.some(s=>s.id===r)&&(Dt(r)||i.includes(r)||i.push(r));return!Dt(t)&&!i.includes(t)&&i.push(t),i}function Ui(e){if(!Array.isArray(e))return[];const t=new Set(we.map(i=>i.id));return e.filter(i=>typeof i=="string"&&t.has(i))}function Na(e,t){if(!Array.isArray(e))return t.slice(0,me);const i=new Set(we.map(r=>r.id));return e.filter(r=>typeof r=="string"&&i.has(r)).slice(0,me)}function Pa(e){return typeof e=="string"&&pe.some(t=>t.id===e)?e:null}function Oa(e){if(!he(e))return{};const t={};for(const i of pe){const r=e[i.id];typeof r=="number"&&Number.isFinite(r)&&r>0&&(t[i.id]=Math.floor(r))}return t}function Er(e){const t=kt(),i="openedChests"in e||"outfit"in e||"ownedAccessories"in e||"rewardSnapshots"in e,r={...t.knowledgeStats};if(he(e.knowledgeStats))for(const l of gt){const c=e.knowledgeStats[l];he(c)&&(r[l]={total:Q(c.total),firstTryCorrect:Q(c.firstTryCorrect)})}const s=Q(e.totalCarrots),o=i?Math.max(0,Math.floor(Q(e.openedChests))):0,n=typeof e.lifetimeCarrots=="number"&&Number.isFinite(e.lifetimeCarrots)?Math.max(0,e.lifetimeCarrots):s,a=Math.max(n,s,o*be);return{...t,version:Oe,totalCoins:Q(e.totalCoins),totalCarrots:s,lifetimeCarrots:a,openedChests:o,rabbitStyle:Gi(e.rabbitStyle),unlockedStyles:Ia(e.unlockedStyles,Gi(e.rabbitStyle)),outfit:i&&he(e.outfit)?e.outfit:{},ownedAccessories:i&&Array.isArray(e.ownedAccessories)?e.ownedAccessories:[],unlockedAnimals:Ui(e.unlockedAnimals),cheeringAnimals:Na(e.cheeringAnimals,Ui(e.unlockedAnimals)),correctStreak:Math.max(0,Math.floor(Q(e.correctStreak))),rabbitTint:Pa(e.rabbitTint),fruitCollection:Oa(e.fruitCollection),eatenFruitCount:Math.max(0,Math.floor(Q(e.eatenFruitCount))),rewardSnapshots:i?Ra(e.rewardSnapshots):[],lastChallengeId:typeof e.lastChallengeId=="string"?e.lastChallengeId:"",totalActiveAnswerMs:Q(e.totalActiveAnswerMs),validSubmissionCount:Math.max(0,Math.floor(Q(e.validSubmissionCount))),levelRestarts:Math.max(0,Math.floor(Q(e.levelRestarts))),completedLevels:Array.isArray(e.completedLevels)?e.completedLevels.filter(l=>typeof l=="string"):[],bestStars:he(e.bestStars)?e.bestStars:{},currentDifficulty:Math.min(8,Math.max(1,Math.floor(Q(e.currentDifficulty,1)))||1),questionCount:e.questionCount===5?5:10,timerEnabled:typeof e.timerEnabled=="boolean"?e.timerEnabled:!1,soundEnabled:typeof e.soundEnabled=="boolean"?e.soundEnabled:!0,reducedMotion:typeof e.reducedMotion=="boolean"?e.reducedMotion:!1,totalQuestions:Math.max(0,Math.floor(Q(e.totalQuestions))),totalFirstTryCorrect:Math.max(0,Math.floor(Q(e.totalFirstTryCorrect))),totalWrong:Math.max(0,Math.floor(Q(e.totalWrong))),totalDurationMs:Math.max(0,Q(e.totalDurationMs)),knowledgeStats:r,wrongBook:Array.isArray(e.wrongBook)?e.wrongBook:[],lastStudyDate:typeof e.lastStudyDate=="string"?e.lastStudyDate:"",beachProgress:Bs(e.beachProgress),jungleProgress:$o(e.jungleProgress)}}function qa(){const e=kt();try{const t=localStorage.getItem(si);if(!t)return e;const i=JSON.parse(t);if(!he(i))return e;const r=Q(i.version,0);return r<1||r>Oe?e:Er(i)}catch{return e}}function _a(e){try{return localStorage.setItem(si,JSON.stringify(e)),!0}catch{return!1}}const qt="SM",Fr=1;function Zi(e){const t=JSON.stringify(e);let i=0;for(let s=0;s<t.length;s+=1)i=i*31+t.charCodeAt(s)>>>0;const r=btoa(unescape(encodeURIComponent(t)));return`${qt}${Fr}.${i.toString(36)}.${r}`}function Hi(e){const t=e.trim();if(!t)return{record:null,error:"存档码是空的"};const i=t.split(".");if(i.length!==3||!i[0].startsWith(qt))return{record:null,error:"存档码格式不对，请复制完整的一段"};const r=Number(i[0].slice(qt.length));if(!Number.isFinite(r)||r!==Fr)return{record:null,error:"存档码版本不支持，请从最新版游戏导出"};let s;try{s=decodeURIComponent(escape(atob(i[2])))}catch{return{record:null,error:"存档码内容损坏，请检查是否复制完整"}}let o=0;for(let l=0;l<s.length;l+=1)o=o*31+s.charCodeAt(l)>>>0;if(o.toString(36)!==i[1])return{record:null,error:"存档码校验失败，可能少了字符或多了空格"};let n;try{n=JSON.parse(s)}catch{return{record:null,error:"存档码内容无法解析"}}if(!he(n))return{record:null,error:"存档码内容不是有效存档"};const a=Q(n.version,0);return a<1||a>Oe?{record:null,error:"存档码来自不兼容的游戏版本"}:{record:Er(n)}}function Ga(){try{localStorage.removeItem(si)}catch{}}function Ua(e){const t=kt();return{...e,version:Oe,completedLevels:[],bestStars:{},totalQuestions:0,totalFirstTryCorrect:0,totalWrong:0,totalDurationMs:0,totalActiveAnswerMs:0,validSubmissionCount:0,levelRestarts:0,correctStreak:0,knowledgeStats:t.knowledgeStats,wrongBook:[],rewardSnapshots:[],lastChallengeId:"",lastStudyDate:"",beachProgress:t.beachProgress,jungleProgress:t.jungleProgress}}function Za(e=new Date){const t=e.getFullYear(),i=String(e.getMonth()+1).padStart(2,"0"),r=String(e.getDate()).padStart(2,"0");return`${t}-${i}-${r}`}function Ha(e,t){return["数字探险岛 存档",`保存日期：${t}`,"","把这份文件存到安全的地方（文件 App、微信文件传输助手或网盘都行）。","清了缓存、换了设备或删了快捷方式后，在游戏里点「从文件恢复」选中它，进度就回来了。","","存档码：",e,""].join(`
`)}function Wa(e,t){const i=new Blob([Ha(e,t)],{type:"text/plain;charset=utf-8"}),r=URL.createObjectURL(i),s=document.createElement("a");s.href=r,s.download=`数字探险岛存档-${t}.txt`,s.style.display="none",document.body.appendChild(s),s.click(),s.remove(),window.setTimeout(()=>URL.revokeObjectURL(r),2e3)}function Ja(e){return new Promise((t,i)=>{const r=o=>{const n=o.trim();if(/^SM\d+\./.test(n)){t(n);return}const a=n.match(/SM\d+\.[0-9a-z]+\.[A-Za-z0-9+/=]+/);t(a?a[0]:n)};if(typeof e.text=="function"){e.text().then(r).catch(()=>i(new Error("读取文件失败")));return}const s=new FileReader;s.onload=()=>r(String(s.result??"")),s.onerror=()=>i(new Error("读取文件失败")),s.readAsText(e,"utf-8")})}const Lr="number-adventure-backup",Va=1440*60*1e3;function Cr(e){return[e.totalCoins,e.totalCarrots,e.openedChests,e.ownedAccessories.length,e.unlockedAnimals.length,e.eatenFruitCount,e.completedLevels.length,e.totalQuestions,e.totalFirstTryCorrect,e.beachProgress?.completedLevels.length??0,e.beachProgress?.digTokens??0,Object.values(e.beachProgress?.pits??{}).filter(t=>t==="dug"||t==="reward-revealed").length,e.jungleProgress?.completedLevels.length??0,e.jungleProgress?.explorationTokens??0,e.jungleProgress?.totalExplorations??0,Object.keys(e.jungleProgress?.treasureCollection??{}).length,Object.keys(e.jungleProgress?.animals??{}).length].join("|")}function oi(){try{const e=localStorage.getItem(Lr);if(!e)return{fingerprint:"",lastReminderAt:0};const t=JSON.parse(e);if(typeof t!="object"||t===null)return{fingerprint:"",lastReminderAt:0};const i=t;return{fingerprint:typeof i.fingerprint=="string"?i.fingerprint:"",lastReminderAt:typeof i.lastReminderAt=="number"&&Number.isFinite(i.lastReminderAt)?i.lastReminderAt:0}}catch{return{fingerprint:"",lastReminderAt:0}}}function Mr(e){try{localStorage.setItem(Lr,JSON.stringify(e))}catch{}}function jt(e){Mr({fingerprint:Cr(e),lastReminderAt:oi().lastReminderAt})}function Ka(e){return e.totalCoins>0||e.totalCarrots>0||e.totalQuestions>0||e.completedLevels.length>0||e.ownedAccessories.length>0}function Ya(e,t=Date.now()){if(!Ka(e))return!1;const i=oi();return i.fingerprint===Cr(e)?!1:t-i.lastReminderAt>=Va}function Xa(e=Date.now()){const t=oi();Mr({fingerprint:t.fingerprint,lastReminderAt:e})}const Wi=["再想一想，你可以的！","差一点点，换个方法试试！","别着急，慢慢数一数！"];class za{constructor(t){p(this,"root");p(this,"machine",new Pn);p(this,"bus",new In);p(this,"audio",new Aa);p(this,"record",qa());p(this,"selectedLevel");p(this,"stage",1);p(this,"practicePoint",null);p(this,"questions",[]);p(this,"questionIndex",0);p(this,"attempts",[]);p(this,"wrongCountCurrent",0);p(this,"usedHintCurrent",!1);p(this,"levelWrongTotal",0);p(this,"roundCoinsEarned",0);p(this,"newChestsThisLevel",0);p(this,"chestReturn","menu");p(this,"lastSummary",null);p(this,"lastDurationMs",0);p(this,"newAnimalThisLevel",null);p(this,"timeoutCount",0);p(this,"coinsLostToTimeout",0);p(this,"wrongSkipped",0);p(this,"wrongAnswered",0);p(this,"currentQuestionTimedOut",!1);p(this,"challengeId","");p(this,"sessionActiveAnswerMs",0);p(this,"sessionSubmissionCount",0);p(this,"sessionCorrectSubmissions",0);p(this,"answerClockStart",null);p(this,"levelStartTime",0);p(this,"scene",null);p(this,"sceneId","river");p(this,"beachLevelId",null);p(this,"beachRegion",1);p(this,"selectedPit",null);p(this,"digging",!1);p(this,"beachCompletion",null);p(this,"jungleLevelId",null);p(this,"jungleRegion",1);p(this,"selectedSpot",null);p(this,"exploring",!1);p(this,"jungleCompletion",null);p(this,"panel",null);p(this,"gameView",null);p(this,"pauseOverlay",null);p(this,"reducedMotion");this.root=t,this.selectedLevel=this.record.currentDifficulty,this.audio.setEnabled(this.record.soundEnabled),this.reducedMotion=this.record.reducedMotion||window.matchMedia("(prefers-reduced-motion: reduce)").matches,this.bus.on("coinsChanged",i=>{for(const r of document.querySelectorAll("[data-coin-count]"))r.textContent=String(i);Jo(this.root,i)}),this.bus.on("carrotsChanged",()=>{Vo(this.root,this.record)}),document.addEventListener("visibilitychange",()=>{document.body.classList.toggle("page-hidden",document.hidden),document.hidden?(this.panel?.pauseTimer(),this.suspendAnswerClock()):(this.resumeAnswerClock(),this.panel?.resumeTimer())}),this.showMenu()}render(t,i=!1){const r=i?window.scrollY:0;this.root.replaceChildren(t),window.scrollTo(0,r)}disposeScene(){this.scene?.dispose(),this.scene=null,this.panel?.dispose(),this.panel=null,this.pauseOverlay?.remove(),this.pauseOverlay=null,this.gameView=null,this.answerClockStart=null}persistRecord(){_a(this.record)&&Tt(this.record)}authOptions(){return{available:Oi(),signedIn:Ot(),profile:qi()}}attachCloud(t){Ba(t),this.bootstrapCloud()}async bootstrapCloud(){if(!Oi()||!Ot()){this.showMenu();return}const t=await Da();if(!t){Tt(this.record),this.showMenu();return}const i=Qa(this.record,t);if(i==="download")this.applyImportedRecord(t);else if(i==="ask"){const r=_o(Ii(t.lastStudyDate),Ii(this.record.lastStudyDate));r==="use-cloud"&&this.applyImportedRecord(t),r==="use-local"&&Tt(this.record)}this.showMenu()}async signIn(){await Ta()&&(this.audio.play("click"),await this.bootstrapCloud())}accountMenu(){const i=qi()?.nickname??"玩家";window.confirm(`当前以 ${i} 登录，进度会自动存到云端。要退出登录吗？退出后本机进度仍保留。`)&&ja().then(()=>{this.audio.play("click"),this.showMenu()})}updateCoins(){this.bus.emit("coinsChanged",this.record.totalCoins)}suspendAnswerClock(){if(this.answerClockStart===null)return;const t=performance.now();this.sessionActiveAnswerMs+=Math.max(0,t-this.answerClockStart),this.answerClockStart=null}resumeAnswerClock(){this.machine.state==="QUESTION"&&(this.answerClockStart!==null||this.pauseOverlay||document.hidden||(this.answerClockStart=performance.now()))}toggleSound(){this.record.soundEnabled=!this.record.soundEnabled,this.audio.setEnabled(this.record.soundEnabled),this.persistRecord(),this.record.soundEnabled&&this.audio.play("click");for(const t of document.querySelectorAll(".sound-toggle")){const i=t.querySelector(".sound-icon"),r=t.querySelector(".sound-label");i&&(i.textContent=this.record.soundEnabled?"♪":"×"),r&&(r.textContent=this.record.soundEnabled?"音效开":"音效关")}}showMenu(){this.machine.transition("MENU"),z("/menu"),this.disposeScene();const t=Wo(this.record,{onStart:()=>this.showLevelSelect(),onLevelSelect:()=>this.showLevelSelect(),onBeach:()=>this.showBeachHub(),onJungle:()=>this.showJungleHub(),onPractice:()=>this.showPracticeSelect(),onReport:()=>this.showReport(),onToggleSound:()=>this.toggleSound(),onOpenChest:()=>this.openChest("menu"),onOpenWardrobe:()=>this.showWardrobe(),onOpenStyle:()=>this.showStyle(),onOpenFruitShop:()=>this.showFruitShop(),onBackupFile:()=>this.backupToFile(),onRestoreFile:()=>this.restoreFromFile(),onSnoozeBackup:()=>this.snoozeBackup(),onSignIn:()=>void this.signIn(),onAccount:()=>this.accountMenu()},{backupReminder:Ya(this.record),auth:this.authOptions()});this.render(t)}showBeachHub(){if(!this.machine.transition("BEACH_HUB"))return;z("/beach"),this.disposeScene();const t=Hs(this.record,{onLevels:i=>this.showBeachLevels(i),onDig:i=>this.handleBeachDig(i),onQuickDig:()=>this.handleBeachDig(this.beachRegion),onCollection:()=>this.showBeachCollection(),onHome:()=>this.showMenu(),onToggleLowAge:()=>this.toggleLowAgeMode()});this.render(t)}handleBeachDig(t){const i=I(this.record);if(i.digTokens<=0&&!i.pendingDig){this.showBeachLevels(t);return}this.showBeachDig(t)}toggleLowAgeMode(){const t=I(this.record);t.lowAgeMode=!t.lowAgeMode,this.persistRecord(),this.showBeachHub()}showBeachLevels(t){this.machine.transition("BEACH_LEVELS")&&(this.beachRegion=t,this.render(Ws(this.record,t,{onPick:i=>this.startBeachLevel(i),onBack:()=>this.showBeachHub()})))}startBeachLevel(t){const i=Pe(t);rt(I(this.record),i.region),this.audio.play("click"),this.startSession(i.mappedDifficulty,t,5,null,"beach",t)}showBeachDig(t){this.machine.transition("BEACH_DIG")&&(this.disposeScene(),this.beachRegion=t,this.selectedPit=null,this.digging=!1,this.renderBeachMapView(),I(this.record).pendingDig&&this.machine.schedule(()=>this.revealPendingDig(),this.reducedMotion?80:400))}renderBeachMapView(){this.render(Js(this.record,this.beachRegion,{selectedPit:this.selectedPit,digging:this.digging},{onRegion:t=>{rt(I(this.record)),this.audio.play("click"),this.showBeachDig(t)},onPick:t=>{this.audio.play("click"),this.selectedPit=t,this.digging=!1,this.renderBeachMapView()},onConfirm:()=>this.confirmDig(),onCancel:()=>{this.selectedPit=null,this.renderBeachMapView()},onHome:()=>this.showMenu(),onLevels:()=>this.showBeachLevels(this.beachRegion),onCollection:()=>this.showBeachCollection()}))}confirmDig(){if(!this.selectedPit)return;if(!Us(this.record,this.selectedPit)){this.renderBeachMapView();return}this.persistRecord(),this.updateCoins(),this.digging=!0,this.audio.play("jump"),this.machine.transition("DIGGING")&&(this.renderBeachMapView(),this.machine.schedule(()=>this.finishDigAnimation(),this.reducedMotion?200:900))}finishDigAnimation(){if(this.machine.state!=="DIGGING")return;const t=Ai(this.record);if(this.persistRecord(),this.updateCoins(),this.bus.emit("carrotsChanged",this.record.totalCarrots),!t){this.digging=!1,this.showBeachDig(this.beachRegion);return}if(this.audio.play("chest"),!this.machine.transition("TREASURE_REVEAL"))return;this.digging=!1,this.renderBeachMapView();const i=Si(t,{onContinue:()=>this.continueDig(),onHome:()=>this.showMenu()});this.root.appendChild(i),t.regionReward&&this.audio.play("win")}revealPendingDig(){if(this.machine.state!=="BEACH_DIG"||!Zs(this.record))return;const i=Ai(this.record);this.persistRecord(),this.updateCoins(),!(!i||!this.machine.transition("TREASURE_REVEAL"))&&(this.renderBeachMapView(),this.root.appendChild(Si(i,{onContinue:()=>this.continueDig(),onHome:()=>this.showMenu()})))}continueDig(){this.root.querySelector(".beach-reveal")?.remove(),this.selectedPit=null,this.showBeachDig(this.beachRegion)}showBeachCollection(){this.machine.transition("BEACH_COLLECTION")&&this.render(Ks(this.record,{onBack:()=>{this.machine.state==="BEACH_COLLECTION"&&this.showBeachHub()}}))}showJungleHub(){if(!this.machine.transition("JUNGLE_HUB"))return;z("/jungle"),this.disposeScene();const t=Qo(this.record,{onLevels:i=>this.showJungleLevels(i),onExplore:i=>this.handleJungleExplore(i),onQuickExplore:()=>this.handleJungleExplore(this.jungleRegion),onCollection:()=>this.showJungleCollection(),onJournal:()=>this.showJungleJournal(),onHome:()=>this.showMenu(),onToggleLowAge:()=>this.toggleJungleLowAge()});this.render(t)}toggleJungleLowAge(){const t=M(this.record);t.lowAgeMode=!t.lowAgeMode,this.persistRecord(),this.showJungleHub()}handleJungleExplore(t){const i=M(this.record);if(i.explorationTokens<=0&&!i.pendingExploration){this.showJungleLevels(t);return}this.showJungleExplore(t)}showJungleLevels(t){this.machine.transition("JUNGLE_LEVELS")&&(this.jungleRegion=t,this.render(Ro(this.record,t,{onPick:i=>this.startJungleLevel(i),onBack:()=>this.showJungleHub()})))}startJungleLevel(t){const i=ft(t);st(M(this.record),i.region),this.audio.play("click"),this.startSession(i.mappedDifficulty,t,5,null,"jungle",t)}showJungleExplore(t){this.machine.transition("JUNGLE_EXPLORE")&&(this.disposeScene(),this.jungleRegion=t,this.selectedSpot=null,this.exploring=!1,this.renderJungleExploreView(),M(this.record).pendingExploration&&this.machine.schedule(()=>this.revealPendingExploration(),this.reducedMotion?80:400))}renderJungleExploreView(){this.render(Io(this.record,this.jungleRegion,{selectedSpot:this.selectedSpot,exploring:this.exploring},{onRegion:t=>{st(M(this.record)),this.audio.play("click"),this.showJungleExplore(t)},onPick:t=>{this.audio.play("click"),this.selectedSpot=t,this.exploring=!1,this.renderJungleExploreView()},onConfirm:()=>this.confirmExploration(),onCancel:()=>{this.selectedSpot=null,this.renderJungleExploreView()},onHome:()=>this.showMenu(),onLevels:()=>this.showJungleLevels(this.jungleRegion),onCollection:()=>this.showJungleCollection()}))}confirmExploration(){if(!this.selectedSpot)return;if(!Bo(this.record,this.selectedSpot)){this.renderJungleExploreView();return}this.persistRecord(),this.updateCoins(),this.exploring=!0,this.audio.play("jump"),this.machine.transition("EXPLORING")&&(this.renderJungleExploreView(),this.machine.schedule(()=>this.finishExplorationAnimation(),this.reducedMotion?220:950))}finishExplorationAnimation(){if(this.machine.state!=="EXPLORING")return;const t=Qi(this.record);if(this.persistRecord(),this.updateCoins(),this.bus.emit("carrotsChanged",this.record.totalCarrots),!t){this.exploring=!1,this.showJungleExplore(this.jungleRegion);return}if(this.audio.play("chest"),!this.machine.transition("EXPLORE_REVEAL"))return;this.exploring=!1,this.renderJungleExploreView();const i=Ri(t,{onContinue:()=>this.continueExploration(),onHome:()=>this.showMenu()});this.root.appendChild(i),t.unlockedRewards.length>0&&this.audio.play("win")}revealPendingExploration(){if(this.machine.state!=="JUNGLE_EXPLORE"||!To(this.record))return;const t=Qi(this.record);this.persistRecord(),this.updateCoins(),!(!t||!this.machine.transition("EXPLORE_REVEAL"))&&(this.renderJungleExploreView(),this.root.appendChild(Ri(t,{onContinue:()=>this.continueExploration(),onHome:()=>this.showMenu()})))}continueExploration(){this.root.querySelector(".jungle-reveal")?.remove(),this.selectedSpot=null,this.showJungleExplore(this.jungleRegion)}showJungleCollection(){this.machine.transition("JUNGLE_COLLECTION")&&this.render(No(this.record,{onBack:()=>{this.machine.state==="JUNGLE_COLLECTION"&&this.showJungleHub()}}))}showJungleJournal(){this.machine.transition("JUNGLE_JOURNAL")&&this.render(Po(this.record,()=>this.showJungleHub()))}backupToFile(){Wa(Zi(this.record),Za()),jt(this.record),this.audio.play("click"),this.machine.state==="MENU"&&this.showMenu()}snoozeBackup(){Xa(),this.audio.play("click"),this.showMenu()}pickSaveFile(){return new Promise(t=>{const i=document.createElement("input");i.type="file",i.accept=".txt,text/plain",i.style.display="none";let r=!1;const s=o=>{r||(r=!0,i.remove(),t(o))};i.addEventListener("change",()=>s(i.files?.[0]??null)),i.addEventListener("cancel",()=>s(null)),window.addEventListener("focus",()=>{window.setTimeout(()=>{r||i.files?.length||s(null)},600)},{once:!0}),document.body.appendChild(i),i.click()})}async restoreFromFile(){const t=await this.pickSaveFile();if(!t)return{ok:!1,error:"没有选中文件"};let i;try{i=await Ja(t)}catch{return{ok:!1,error:"读取文件失败，请重新选择"}}const r=Hi(i);return r.record?(this.applyImportedRecord(r.record),{ok:!0}):{ok:!1,error:r.error}}applyImportedRecord(t){this.record=t,this.persistRecord(),jt(this.record),this.selectedLevel=1,this.audio.setEnabled(this.record.soundEnabled),this.updateCoins()}showStyle(){this.machine.transition("STYLE_SELECT")&&(z("/style"),this.disposeScene(),this.render(this.buildStyle()))}buildStyle(){return ka(this.record,{onBack:()=>this.showMenu(),onSelect:t=>{this.record.rabbitStyle=t,this.persistRecord(),this.audio.play("click"),this.render(this.buildStyle())},onBuy:(t,i)=>{if(!Jr(this.record,t,i).ok){this.audio.play("wrong"),this.render(this.buildStyle());return}this.record.rabbitStyle=t,this.persistRecord(),this.updateCoins(),this.bus.emit("carrotsChanged",this.record.totalCarrots),this.audio.play("chest"),ye("progress","style_unlock",t),this.render(this.buildStyle())}})}showFruitShop(){this.machine.transition("FRUIT_SHOP")&&(z("/fruit-shop"),this.disposeScene(),this.render(this.buildFruitShop()))}buildFruitShop(){return $a(this.record,{onBack:()=>this.showMenu(),onBuy:t=>this.buyFruit(t)})}buyFruit(t){const i=tn(this.record,t,L);i.ok&&(ye("shop","buy_fruit",t),this.persistRecord(),this.updateCoins(),this.audio.play("correct"),this.machine.transition("FRUIT_EATING")&&this.render(ba(this.record,t,i,{onDone:()=>{this.audio.play("click"),this.machine.transition("FRUIT_SHOP")&&this.render(this.buildFruitShop())}})))}showLevelSelect(){this.machine.transition("LEVEL_SELECT")&&(z("/levels"),this.disposeScene(),this.render(this.buildLevelSelect()))}buildLevelSelect(){return ua(this.record,this.selectedLevel,{onBack:()=>this.showMenu(),onDifficulty:t=>{this.selectedLevel=t,this.record.currentDifficulty=t,this.persistRecord(),this.audio.play("click"),this.render(this.buildLevelSelect(),!0)},onStage:(t,i)=>{this.audio.play("click"),this.startLevel(t,i)},onQuestionCount:t=>{this.record.questionCount=t,this.persistRecord(),this.audio.play("click"),this.render(this.buildLevelSelect(),!0)},onTimerToggle:t=>{this.record.timerEnabled=t,this.persistRecord(),this.audio.play("click"),this.render(this.buildLevelSelect(),!0)}})}showPracticeSelect(){this.machine.transition("LEVEL_SELECT")&&(z("/practice"),this.disposeScene(),this.render(va(this.record,{onBack:()=>this.showMenu(),onPractice:t=>this.startPractice(t)})))}showReport(){this.machine.transition("REPORT")&&(z("/report"),this.disposeScene(),this.render(Fa(this.record,{onBack:()=>this.showMenu(),onPractice:t=>this.startPractice(t),onClearProgress:()=>{this.record=Ua(this.record),this.persistRecord(),this.showReport()},onResetAll:()=>{window.confirm("这会删除全部金币、胡萝卜、宝箱和饰品，且无法恢复。确定要重置全部存档吗？")&&(Ga(),this.record=kt(),this.selectedLevel=1,this.audio.setEnabled(!0),this.updateCoins(),this.showMenu())},onExportSave:()=>{const t=Zi(this.record);return jt(this.record),t},onImportSave:t=>{const i=Hi(t);return i.record?(this.applyImportedRecord(i.record),{ok:!0}):{ok:!1,error:i.error}},onBackupFile:()=>this.backupToFile(),onRestoreFile:()=>this.restoreFromFile()})))}showWardrobe(){this.machine.transition("WARDROBE")&&(z("/wardrobe"),this.disposeScene(),this.render(this.buildWardrobe()))}buildWardrobe(){return ya(this.record,{onBack:()=>this.showMenu(),onToggle:(t,i)=>{i?this.record.outfit=Nr(this.record.outfit,t.slot):this.record.outfit=ui(this.record.outfit,{slot:t.slot,colorName:t.colorName,label:t.label}),this.persistRecord(),this.audio.play("click"),this.render(this.buildWardrobe())}})}startLevel(t,i){this.startSession(t,i,this.record.questionCount,null,"river")}startPractice(t){this.audio.play("click"),this.startSession(this.selectedLevel,0,this.record.questionCount,t,"river")}startSession(t,i,r,s,o="river",n=null){this.machine.transition("QUESTION")&&(z("/game"),ye("game","start",`L${t}`,r),this.disposeScene(),this.sceneId=o,this.beachLevelId=o==="beach"?n:null,this.jungleLevelId=o==="jungle"?n:null,this.beachCompletion=null,this.jungleCompletion=null,this.selectedLevel=t,this.stage=i,this.practicePoint=s,o==="river"&&(this.record.currentDifficulty=t),this.persistRecord(),this.questions=o==="jungle"&&this.jungleLevelId?ko(this.jungleLevelId,L,M(this.record).lowAgeMode):o==="beach"&&n?Ms(n,L,I(this.record).lowAgeMode):s?Rn(s,r):Dn(t,{count:r,alternateAddSub:!0}),this.questionIndex=0,this.attempts=[],this.wrongCountCurrent=0,this.usedHintCurrent=!1,this.levelWrongTotal=0,this.roundCoinsEarned=0,this.newAnimalThisLevel=null,this.timeoutCount=0,this.coinsLostToTimeout=0,this.wrongSkipped=0,this.wrongAnswered=0,this.currentQuestionTimedOut=!1,this.levelStartTime=performance.now(),this.challengeId=oa(L),this.sessionActiveAnswerMs=0,this.sessionSubmissionCount=0,this.sessionCorrectSubmissions=0,this.answerClockStart=null,this.buildGameView(),this.showQuestion())}buildGameView(){const t=document.createElement("section");t.className="page page-game";const i=this.sceneId==="jungle"?`丛林探险 · 第 ${this.jungleLevelId} 关`:this.sceneId==="beach"?`沙滩挖宝 · 第 ${this.beachLevelId} 关`:this.practicePoint?"专项练习":`第 ${this.selectedLevel} 级 · 第 ${this.stage} 关`;t.innerHTML=`
      <header class="game-header safe-top">
        <button class="back-btn" type="button" data-action="home">← 主页</button>
        <div class="header-level">${i}</div>
        <div class="header-progress">
          <span class="progress-label">进度</span>
          <div class="progress-track"><span class="progress-fill" style="width:0%"></span></div>
          <span class="progress-text">0/${this.questions.length}</span>
        </div>
        <div class="header-streak" id="game-streak">
          <span class="streak-label">连对</span>
          <span class="streak-value" data-streak-count>${this.record.correctStreak}</span>
          <span class="streak-target">/${oe(this.selectedLevel)}</span>
        </div>
        <div class="header-coins" id="game-coins">${O()}<span data-coin-count>${this.record.totalCoins}</span></div>
        <button class="icon-btn pause-btn" type="button" aria-label="暂停">暂停</button>
        <button class="icon-btn fullscreen-btn" type="button" aria-label="切换全屏">全屏</button>
        <button class="icon-btn sound-toggle" type="button" aria-label="切换音效">
          <span class="sound-icon">${this.record.soundEnabled?"♪":"×"}</span>
        </button>
      </header>
      <div class="scene-wrap"></div>
      <div class="question-wrap"></div>
    `,this.render(t),this.gameView=t;const r=t.querySelector(".scene-wrap");r&&(this.scene=rs(this.sceneId,r,this.questions.length,{reducedMotion:this.reducedMotion,outfit:this.record.outfit,style:this.record.rabbitStyle,tint:this.record.rabbitTint,cheeringAnimals:Yr(this.record),jungleRegion:this.sceneId==="jungle"&&this.jungleLevelId?Nt(this.jungleLevelId):void 0}),t.querySelector('[data-action="home"]')?.addEventListener("click",()=>this.showMenu()),t.querySelector(".pause-btn")?.addEventListener("click",()=>this.togglePause()),t.querySelector(".fullscreen-btn")?.addEventListener("click",()=>void this.toggleFullscreen()),t.querySelector(".sound-toggle")?.addEventListener("click",()=>this.toggleSound()))}async toggleFullscreen(){try{document.fullscreenElement?await document.exitFullscreen():await this.root.requestFullscreen()}catch{}}updateProgress(){if(!this.gameView)return;const t=this.gameView.querySelector(".progress-fill"),i=this.gameView.querySelector(".progress-text"),r=this.questionIndex/this.questions.length*100;t&&(t.style.width=`${r}%`),i&&(i.textContent=`${this.questionIndex}/${this.questions.length}`)}updateStreak(){if(!this.gameView)return;const t=this.gameView.querySelector("[data-streak-count]"),i=this.gameView.querySelector(".streak-target");t&&(t.textContent=String(this.record.correctStreak)),i&&(i.textContent=`/${oe(this.selectedLevel)}`),this.gameView.querySelector("#game-streak")?.classList.toggle("is-close",this.record.correctStreak>0&&this.record.correctStreak>=oe(this.selectedLevel)-2)}showAnimalToast(t){if(!this.gameView)return;const i=document.createElement("div");i.className="animal-toast",i.innerHTML=`
      <div class="animal-toast-art">${Ae(t,"star")}</div>
      <div class="animal-toast-text">
        <strong>连对达成，认识新朋友啦！</strong>
        <span>${Gt(t).name}来河边给你加油</span>
      </div>
    `,i.addEventListener("animationend",r=>{r.target===i&&i.remove()}),this.gameView.appendChild(i)}showQuestion(){this.machine.state!=="QUESTION"&&this.machine.transition("QUESTION");const t=this.questions[this.questionIndex];if(!t||!this.gameView)return;const i=this.gameView.querySelector(".question-wrap");i&&(this.panel?.dispose(),this.panel=new pa(t,{onAnswer:(r,s)=>this.handleAnswer(r,s),onTimeout:()=>this.handleTimeout(),timerEnabled:this.record.timerEnabled}),i.replaceChildren(this.panel.element),this.gameView.classList.remove("has-hint"),this.wrongCountCurrent=0,this.usedHintCurrent=!1,this.currentQuestionTimedOut=!1,this.answerClockStart=null,this.updateProgress(),this.resumeAnswerClock(),this.panel.startTimer(Pi(this.selectedLevel)))}handleAnswer(t,i){if(this.machine.state!=="QUESTION")return;const r=this.questions[this.questionIndex];if(!r)return;if(this.panel?.stopTimer(),this.suspendAnswerClock(),this.sessionSubmissionCount+=1,t===r.answer){this.sessionCorrectSubmissions+=1,this.handleCorrect(r,t,i);return}if(!this.machine.transition("WRONG_FEEDBACK"))return;this.wrongCountCurrent+=1,this.levelWrongTotal+=1,this.wrongCountCurrent===1&&(this.wrongAnswered+=1),gi(this.record),this.persistRecord(),this.updateStreak(),this.panel?.setLocked(!0),this.panel?.markWrong(i,Wi[(this.levelWrongTotal-1)%Wi.length]),this.audio.play("wrong"),this.recordWrongAnswer(r,t);const s=this.wrongCountCurrent>=2;this.machine.clearTimers(),this.machine.schedule(()=>{if(this.machine.state==="WRONG_FEEDBACK"){if(s){this.skipCurrentQuestion();return}if(this.machine.transition("HINT")){this.usedHintCurrent=!0,this.gameView?.classList.add("has-hint"),this.panel?.showHint(this.questions[this.questionIndex].hint),this.machine.schedule(()=>this.resumeSameQuestion(),this.reducedMotion?300:1800);return}this.resumeSameQuestion()}},this.reducedMotion?80:480)}skipCurrentQuestion(){if(!this.machine.transition("QUESTION_SKIPPED"))return;const t=this.questions[this.questionIndex];if(this.wrongSkipped+=1,t){const r={questionId:t.id,knowledgePoint:t.knowledgePoint,firstTryCorrect:!1,wrongCount:this.wrongCountCurrent,usedHint:this.usedHintCurrent,difficulty:t.difficulty,expression:t.expression,answer:t.answer,skipped:!0,timestamp:Date.now()};this.attempts.push(r),Ni(this.record,r)}this.persistRecord(),this.updateStreak(),ye("game","wrong_skip",`L${this.selectedLevel}`);const i=()=>{this.machine.state==="QUESTION_SKIPPED"&&(this.questionIndex+=1,this.questionIndex>=this.questions.length?this.finishLevel():this.showQuestion())};this.machine.schedule(i,this.reducedMotion?60:420)}resumeSameQuestion(){this.machine.state!=="WRONG_FEEDBACK"&&this.machine.state!=="HINT"&&this.machine.state!=="TIMEOUT_FEEDBACK"||this.machine.transition("QUESTION")&&(this.gameView?.classList.remove("has-hint"),this.panel?.setLocked(!1),this.panel?.clearFeedback(),this.panel?.resetTimerVisual(),this.panel?.startTimer(Pi(this.selectedLevel)),this.resumeAnswerClock())}handleTimeout(){this.machine.state!=="QUESTION"||!this.questions[this.questionIndex]||!this.gameView||this.machine.transition("TIMEOUT_FEEDBACK")&&(this.suspendAnswerClock(),this.panel?.markTimeout(),this.audio.play("wrong"),gi(this.record),this.currentQuestionTimedOut||(this.currentQuestionTimedOut=!0,this.timeoutCount+=1,this.coinsLostToTimeout+=Bt,ye("game","timeout",`L${this.selectedLevel}`)),this.persistRecord(),this.updateStreak(),this.machine.schedule(()=>this.resumeSameQuestion(),this.reducedMotion?120:450))}recordWrongAnswer(t,i){this.record.wrongBook=this.record.wrongBook.filter(r=>r.expression!==t.expression),this.record.wrongBook.unshift({expression:t.expression,answer:t.answer,wrongAnswer:i,knowledgePoint:t.knowledgePoint,timestamp:Date.now()}),this.record.wrongBook=this.record.wrongBook.slice(0,30),this.persistRecord()}handleCorrect(t,i,r){if(!this.machine.transition("CORRECT_ANIMATION"))return;this.panel?.markCorrect(i),this.audio.play("correct");const s=this.wrongCountCurrent===0&&!this.usedHintCurrent&&!this.currentQuestionTimedOut,o={questionId:t.id,knowledgePoint:t.knowledgePoint,firstTryCorrect:s,wrongCount:this.wrongCountCurrent,usedHint:this.usedHintCurrent,difficulty:t.difficulty,expression:t.expression,answer:t.answer,timestamp:Date.now()};if(this.attempts.push(o),Ni(this.record,o),!this.currentQuestionTimedOut&&this.sceneId!=="beach"&&(this.record.totalCoins+=Bt,this.roundCoinsEarned+=Bt,this.flyCoin(r)),s){const a=en(this.record,t.difficulty,L);a&&(this.newAnimalThisLevel=a,this.scene?.addAnimal(a),this.showAnimalToast(a),ye("progress","animal_unlock",a))}this.persistRecord(),this.updateCoins(),this.updateStreak(),this.audio.play("jump");const n=()=>{this.machine.state==="CORRECT_ANIMATION"&&(this.questionIndex+=1,this.questionIndex>=this.questions.length?this.finishLevel():this.showQuestion())};this.scene?.onCorrect(this.questionIndex+1).then(n)}flyCoin(t){if(this.reducedMotion)return;const i=this.gameView?.querySelector("#game-coins");if(!i)return;const r=t.getBoundingClientRect(),s=i.getBoundingClientRect(),o=document.createElement("div");o.className="flying-coin",o.innerHTML=O(),o.style.left=`${r.left+r.width/2-20}px`,o.style.top=`${r.top+r.height/2-20}px`,document.body.appendChild(o);const n=s.left+s.width/2-(r.left+r.width/2),a=s.top+s.height/2-(r.top+r.height/2);o.animate([{transform:"translate(0, 0) scale(1)",opacity:1},{transform:`translate(${n*.5}px, ${a*.5-70}px) scale(1.2)`,opacity:1,offset:.5},{transform:`translate(${n}px, ${a}px) scale(0.4)`,opacity:.2}],{duration:720,easing:"ease-in-out"}).finished.then(()=>o.remove()).catch(()=>o.remove())}async finishLevel(){if(!this.machine.transition("REWARD_COMMIT"))return;this.suspendAnswerClock();const t=Math.max(1,performance.now()-this.levelStartTime),i=aa(this.record,this.selectedLevel,this.stage,this.attempts,this.challengeId,this.sessionActiveAnswerMs,this.questions.length,L,this.sessionSubmissionCount,this.sessionCorrectSubmissions,this.wrongSkipped,this.wrongAnswered),r=et(this.record.totalCarrots),s=this.attempts.filter(n=>n.firstTryCorrect).length,o=xr(this.selectedLevel,this.sessionActiveAnswerMs,this.questions.length,L,0).count;this.sceneId==="jungle"&&this.jungleLevelId!==null?(this.jungleCompletion=Co(this.record,this.jungleLevelId,this.challengeId,s,o,this.sessionActiveAnswerMs,this.sessionSubmissionCount),i.stars=this.jungleCompletion.stars,i.coinsEarned=this.jungleCompletion.applied?this.jungleCompletion.coins:0,i.firstCompletion=this.jungleCompletion.applied,i.coinPenalty=0,i.carrots.wrongPenalty=0):this.sceneId==="beach"&&this.beachLevelId!==null?(this.beachCompletion=Ps(this.record,this.beachLevelId,this.challengeId,s,o,this.sessionActiveAnswerMs,this.sessionSubmissionCount),i.stars=this.beachCompletion.stars,i.coinsEarned=this.beachCompletion.applied?this.beachCompletion.coins:0,i.firstCompletion=this.beachCompletion.applied,i.coinPenalty=0,i.carrots.wrongPenalty=0):la(this.record,this.selectedLevel,this.stage,i,this.sessionActiveAnswerMs,this.sessionSubmissionCount),this.newChestsThisLevel=Math.max(0,et(this.record.totalCarrots)-r),ye("game","finish",`L${this.selectedLevel}`,i.stars),this.persistRecord(),this.updateCoins(),this.bus.emit("carrotsChanged",this.record.totalCarrots),this.machine.transition("RESULT")&&(await this.scene?.onFinish(this.questions.length),this.machine.state==="RESULT"&&(this.audio.play("chest"),this.audio.play("win"),this.machine.schedule(()=>{this.machine.state==="RESULT"&&this.showResult(i,t)},this.reducedMotion?300:1100)))}showResult(t,i){this.disposeScene(),this.lastSummary=t,this.lastDurationMs=i;const r=this.practicePoint!==null||this.stage>0&&this.stage<Ki,s=this.levelWrongTotal;if(this.sceneId==="jungle"&&this.jungleLevelId!==null){const o=this.jungleLevelId,n=Nt(o),a=o<50?o+1:null;this.render(St(this.selectedLevel,this.stage,t,this.attempts.length,s,i,a!==null,{onNext:()=>{this.audio.play("click"),a!==null?this.startJungleLevel(a):this.showJungleHub()},onRetry:()=>{this.audio.play("click"),this.startJungleLevel(o)},onHome:()=>this.showMenu(),onOpenChest:()=>this.openChest("result"),onBeachDig:()=>this.handleJungleExplore(n)},void 0,this.record.totalCarrots,this.newChestsThisLevel,le(this.record.totalCarrots),this.record.outfit,this.newAnimalThisLevel,this.record.correctStreak,oe(this.selectedLevel),this.timeoutCount,this.coinsLostToTimeout,t.wrongAnswered,0,0,!0,"🌴 去丛林探险"));return}if(this.sceneId==="beach"&&this.beachLevelId!==null){const o=this.beachLevelId,n=mr(o),a=o<50?o+1:null;this.render(St(this.selectedLevel,this.stage,t,this.attempts.length,s,i,a!==null,{onNext:()=>{this.audio.play("click"),a!==null?this.startBeachLevel(a):this.showBeachHub()},onRetry:()=>{this.audio.play("click"),this.startBeachLevel(o)},onHome:()=>this.showMenu(),onOpenChest:()=>this.openChest("result"),onBeachDig:()=>this.showBeachDig(n)},void 0,this.record.totalCarrots,this.newChestsThisLevel,le(this.record.totalCarrots),this.record.outfit,this.newAnimalThisLevel,this.record.correctStreak,oe(this.selectedLevel),this.timeoutCount,this.coinsLostToTimeout,t.wrongAnswered,0,0,!0));return}this.render(St(this.selectedLevel,this.stage,t,this.attempts.length,s,i,r,{onNext:()=>{this.audio.play("click"),this.practicePoint?this.startPractice(this.practicePoint):r?this.startLevel(this.selectedLevel,this.stage+1):this.showLevelSelect()},onRetry:()=>{this.audio.play("click"),this.practicePoint?this.startPractice(this.practicePoint):this.startLevel(this.selectedLevel,this.stage)},onHome:()=>this.showMenu(),onOpenChest:()=>this.openChest("result")},this.practicePoint?"再练一组":void 0,this.record.totalCarrots,this.newChestsThisLevel,le(this.record.totalCarrots),this.record.outfit,this.newAnimalThisLevel,this.record.correctStreak,oe(this.selectedLevel),this.timeoutCount,this.coinsLostToTimeout,t.wrongAnswered,t.coinPenalty,t.carrots.wrongPenalty))}openChest(t){le(this.record.totalCarrots)<=0||this.machine.transition("CHEST_OPEN")&&(this.chestReturn=t,this.audio.play("chest"),this.renderChestView())}renderChestView(){const t=Rr(L),i=le(this.record.totalCarrots);this.render(ga(t,i,{onChoose:r=>this.chooseChestOption(r),onBack:()=>this.closeChest()}))}chooseChestOption(t){this.record.outfit=ui(this.record.outfit,t);const i=$e(t);if(this.record.ownedAccessories.some(r=>$e(r)===i)||this.record.ownedAccessories.push({slot:t.slot,colorName:t.colorName,label:t.label}),this.record.totalCarrots=Math.max(0,this.record.totalCarrots-be),this.record.openedChests+=1,this.persistRecord(),this.audio.play("correct"),this.bus.emit("carrotsChanged",this.record.totalCarrots),le(this.record.totalCarrots)>0){this.renderChestView();return}this.closeChest()}closeChest(){this.chestReturn==="result"&&this.lastSummary?(this.machine.transition("RESULT"),this.showResult(this.lastSummary,this.lastDurationMs)):this.showMenu()}togglePause(){if(this.machine.state==="PAUSED"){this.machine.transition("QUESTION"),this.pauseOverlay?.remove(),this.pauseOverlay=null,this.resumeAnswerClock(),this.panel?.resumeTimer();return}if(this.machine.state!=="QUESTION")return;this.panel?.pauseTimer(),this.suspendAnswerClock(),this.machine.transition("PAUSED");const t=document.createElement("div");t.className="pause-overlay",t.innerHTML=`
      <div class="pause-card">
        <h3>休息一下</h3>
        <p>小兔子在石头上等你回来</p>
        <button class="btn btn-primary" type="button" data-action="resume">继续游戏</button>
        <button class="btn btn-ghost" type="button" data-action="home">返回主页</button>
      </div>
    `,t.querySelector('[data-action="resume"]')?.addEventListener("click",()=>this.togglePause()),t.querySelector('[data-action="home"]')?.addEventListener("click",()=>this.showMenu()),this.gameView?.appendChild(t),this.pauseOverlay=t}dispose(){this.disposeScene(),this.bus.clear(),this.machine.dispose()}}const Ar=document.getElementById("app");if(!Ar)throw new Error("页面缺少 #app 容器");An()&&(Sn(),z("/menu"));const Sr=new za(Ar);window.__mathIslandCloud&&Sr.attachCloud(window.__mathIslandCloud);if("serviceWorker"in navigator){let e=!1;const t=()=>{e||(e=!0,window.location.reload())};navigator.serviceWorker.addEventListener("message",i=>{i.data&&i.data.type==="NEW_VERSION"&&t()}),window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})})}window.addEventListener("beforeunload",()=>Sr.dispose());
