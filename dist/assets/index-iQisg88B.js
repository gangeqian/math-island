var _e=Object.defineProperty;var Ze=(t,e,s)=>e in t?_e(t,e,{enumerable:!0,configurable:!0,writable:!0,value:s}):t[e]=s;var d=(t,e,s)=>Ze(t,typeof e!="symbol"?e+"":e,s);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const n of r)if(n.type==="childList")for(const o of n.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function s(r){const n={};return r.integrity&&(n.integrity=r.integrity),r.referrerPolicy&&(n.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?n.credentials="include":r.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function i(r){if(r.ep)return;r.ep=!0;const n=s(r);fetch(r.href,n)}})();const E={next:()=>Math.random()};function h(t,e,s){return s<e?e:e+Math.floor(t.next()*(s-e+1))}function L(t,e){return e[h(t,0,e.length-1)]}function Wt(t,e){const s=e.slice();for(let i=s.length-1;i>0;i-=1){const r=h(t,0,i);[s[i],s[r]]=[s[r],s[i]]}return s}const U=100,Gt=["hat","clothes","pants","skirt","shoes"],je=["bowtie","glasses","backpack","crown","necklace","hairpin","handbag","braid"],Ue=[{id:"hat",name:"帽子"},{id:"clothes",name:"上衣"},{id:"pants",name:"裤子"},{id:"skirt",name:"裙子"},{id:"shoes",name:"鞋子"},{id:"bowtie",name:"领结"},{id:"glasses",name:"眼镜"},{id:"backpack",name:"书包"},{id:"crown",name:"王冠"},{id:"necklace",name:"长项链"},{id:"hairpin",name:"发卡"},{id:"handbag",name:"手提包"},{id:"braid",name:"长辫"}],W=[{name:"蜜桃粉",main:"#FF8FA3",dark:"#C4647B",light:"#FFD1DC"},{name:"晴空蓝",main:"#63B8F0",dark:"#3B7FAB",light:"#C4E8FF"},{name:"阳光金",main:"#FFD166",dark:"#C99A22",light:"#FFEBAE"},{name:"葡萄紫",main:"#B388FF",dark:"#7B54B8",light:"#DFC9FF"},{name:"薄荷绿",main:"#6FD08C",dark:"#3F9B5C",light:"#C4F0D0"},{name:"珊瑚橙",main:"#FF9F6B",dark:"#C96A3B",light:"#FFD9C0"},{name:"樱花粉",main:"#FFA8C5",dark:"#C4648A",light:"#FFD8E6"},{name:"湖水青",main:"#5AC8C8",dark:"#338C8C",light:"#BCECEC"},{name:"柠檬黄",main:"#F4E04D",dark:"#B8A321",light:"#FFF3A6"},{name:"天空蓝",main:"#8EC5FF",dark:"#5A8FC7",light:"#D6EBFF"}];function yt(t){return Ue.find(e=>e.id===t)?.name??"饰品"}function S(t){return W.find(e=>e.name===t)??W[0]}function ht(t){return!Number.isFinite(t)||t<=0?0:Math.floor(t/U)}function qt(t){if(!Number.isFinite(t)||t<=0)return U;const e=t%U;return e===0?U:U-e}function G(t,e){return ht(t)}function at(t,e){const s=e.next(),i=Number.isFinite(s)?Math.min(Math.max(s,0),.999999):0;return Math.floor(i*t)}function He(t=E){const e=[...Gt],s=[...Gt,...je];e.push(s[at(s.length,t)]);const i=new Set,r=e.map(n=>{let o=W[at(W.length,t)];for(let a=0;a<20&&i.has(o.name);a+=1)o=W[at(W.length,t)];return i.add(o.name),{slot:n,colorName:o.name,label:`${o.name}${yt(n)}`}});for(let n=r.length-1;n>0;n-=1){const o=at(n+1,t);[r[n],r[o]]=[r[o],r[n]]}return r}function j(t){return`${t.slot}:${t.colorName}`}function Ve(t){return t==="pants"||t==="skirt"?t:null}function Kt(t,e){const s={...t},i=Ve(e.slot);if(i){const r=i==="pants"?"skirt":"pants";delete s[r]}return s[e.slot]={slot:e.slot,colorName:e.colorName,label:e.label},s}function We(t,e){const s={...t};return delete s[e],s}function lt(t,e,s){switch(e){case"+":return t+s;case"-":return t-s;case"×":return t*s;case"÷":return t/s}}function O(t){return t==="×"||t==="÷"}function Y(t,e,s,i,r){if(!O(e)&&O(i)){const a=lt(s,i,r),l=lt(t,e,a);return{firstExpression:`${s} ${i} ${r}`,firstResult:a,secondExpression:`${t} ${e} ${a}`,answer:l}}const n=lt(t,e,s),o=lt(n,i,r);return{firstExpression:`${t} ${e} ${s}`,firstResult:n,secondExpression:`${n} ${i} ${r}`,answer:o}}const ye=[{level:1,name:"5以内加减法",shortName:"5以内",description:"从最小的数字开始，认识加减法",example:"2 + 3 或 5 - 2"},{level:2,name:"10以内加减法",shortName:"10以内",description:"熟练十以内的计算",example:"4 + 5 或 9 - 6"},{level:3,name:"20以内不进位加法和不退位减法",shortName:"不进位不退位",description:"认识十几，计算不跨十",example:"12 + 5 或 18 - 4"},{level:4,name:"20以内进位加法",shortName:"进位加法",description:"练习凑十法，跨过十这个关口",example:"8 + 7 或 9 + 6"},{level:5,name:"20以内退位减法",shortName:"退位减法",description:"从十位借一，再减个位",example:"13 - 8 或 16 - 9"},{level:6,name:"20以内混合加减法",shortName:"混合练习",description:"加减法混合，综合练一练",example:"7 + 8 或 15 - 7"},{level:7,name:"10以内三数连加减",shortName:"三数10以内",description:"三个数连着算，一步一步来",example:"2 + 3 + 4 或 9 - 2 - 3"},{level:8,name:"20以内三数连加减",shortName:"三数20以内",description:"二十以内三个数连加减",example:"5 + 6 + 7 或 15 - 7 + 9"},{level:9,name:"30以内加减法",shortName:"30以内",description:"数字变大啦，三十以内加减法",example:"23 + 6 或 28 - 9"},{level:10,name:"50以内加减法",shortName:"50以内",description:"五十以内加减法，试试两位数",example:"36 + 12 或 47 - 18"},{level:11,name:"100以内加减法",shortName:"100以内",description:"两位数加减，跨过新的关口",example:"58 + 27 或 82 - 35"},{level:12,name:"40以内三数连加减",shortName:"三数40以内",description:"四十以内三个数连加减",example:"12 + 8 + 15 或 30 - 11 + 9"},{level:13,name:"100以内三数连加减",shortName:"三数100以内",description:"一百以内三个数连加减",example:"25 + 30 + 18 或 90 - 25 - 30"},{level:14,name:"6以内乘法",shortName:"乘法6以内",description:"认识乘法，从 6 以内开始",example:"3 × 4 或 5 × 2"},{level:15,name:"10以内乘法",shortName:"乘法10以内",description:"背乘法口诀，十以内乘法",example:"6 × 7 或 8 × 9"},{level:16,name:"乘法加减混合",shortName:"乘加乘减",description:"先算乘法，再加减一个数",example:"6 × 7 + 8 或 9 × 5 - 12"},{level:17,name:"100以内除法",shortName:"除法100以内",description:"学除法，正好分完没有余数",example:"24 ÷ 6 或 72 ÷ 8"},{level:18,name:"乘除混合",shortName:"乘除混合",description:"先乘起来，再平均分",example:"3 × 8 ÷ 4 或 6 × 6 ÷ 9"},{level:19,name:"简单三数四则",shortName:"简单四则",description:"三个数加减乘除混合，乘数除数都不超过 10",example:"3 + 4 × 5 或 24 ÷ 6 + 8"},{level:20,name:"四则混合挑战",shortName:"四则混合",description:"加减乘除混合，数字更大，先算乘除",example:"8 × 6 - 12 或 7 + 9 × 4"}],Ge={1:1,2:2,3:3,4:4,5:5,6:6,7:3,8:6,9:4,10:5,11:6,12:6,13:7,14:2,15:3,16:6,17:7,18:7,19:7,20:8};function kt(t){return Ge[t]??1}const ke=10;function be(t){return ye[t-1]}function we(t){return{add10:"10以内加法",sub10:"10以内减法",add20NoCarry:"20以内不进位加法",sub20NoBorrow:"20以内不退位减法",add20Carry:"20以内进位加法",sub20Borrow:"20以内退位减法",chain10:"10以内三数连加减",chain20:"20以内三数连加减",add30:"30以内加法",sub30:"30以内减法",add50:"50以内加法",sub50:"50以内减法",add100:"100以内加法",sub100:"100以内减法",chain40:"40以内三数连加减",chain100:"100以内三数连加减",mul6:"6以内乘法",mul10:"10以内乘法",mulAddSub100:"乘法加减混合",div100:"100以内除法",mulDiv:"乘除混合",mixSimple:"简单三数四则",mix200:"四则混合运算"}[t]}function Yt(t,e){const s=L(e,["+","-"]);if(s==="+"){const n=h(e,1,t-1),o=h(e,1,t-n);return{a:n,b:o,operator:s,knowledgePoint:"add10"}}const i=h(e,2,t),r=h(e,1,i-1);return{a:i,b:r,operator:s,knowledgePoint:"sub10"}}function Ke(t){const e=L(t,["+","-"]);if(e==="+"){const r=h(t,10,18),n=Math.min(20-r,9-r%10),o=h(t,1,n);return{a:r,b:o,operator:e,knowledgePoint:"add20NoCarry"}}const s=h(t,11,19),i=h(t,1,s%10);return{a:s,b:i,operator:e,knowledgePoint:"sub20NoBorrow"}}function Ye(t){for(let e=0;e<400;e+=1){const s=h(t,1,19),i=h(t,1,20-s);if(s%10+i%10>=10)return{a:s,b:i,operator:"+",knowledgePoint:"add20Carry"}}return{a:8,b:7,operator:"+",knowledgePoint:"add20Carry"}}function ze(t){for(let e=0;e<400;e+=1){const s=h(t,11,20),i=h(t,1,9);if(s%10<i)return{a:s,b:i,operator:"-",knowledgePoint:"sub20Borrow"}}return{a:13,b:8,operator:"-",knowledgePoint:"sub20Borrow"}}function ct(t,e,s){for(let r=0;r<600;r+=1){const n=L(s,["+","-"]),o=L(s,["+","-"]),a=h(s,1,t),l=h(s,1,t),c=h(s,1,t),u=n==="+"?a+l:a-l,p=o==="+"?u+c:u-c;if(u>=1&&u<=t&&p>=1&&p<=t)return{a,b:l,operandC:c,operator:n,operator2:o,knowledgePoint:e}}return{...t===10?{a:2,b:3,operandC:4}:{a:5,b:6,operandC:7},operator:"+",operator2:"+",knowledgePoint:e}}function Lt(t,e,s,i){const r=L(i,["+","-"]);if(r==="+"){const a=h(i,1,t-1),l=h(i,1,t-a);return{a,b:l,operator:r,knowledgePoint:e,answer:a+l}}const n=h(i,2,t),o=h(i,1,n-1);return{a:n,b:o,operator:r,knowledgePoint:s,answer:n-o}}function zt(t,e,s){const i=h(s,2,t),r=h(s,2,t);return{a:i,b:r,operator:"×",knowledgePoint:e,answer:i*r}}function Je(t){for(let e=0;e<400;e+=1){const s=h(t,2,12),i=h(t,2,Math.floor(100/s)),r=s*i;if(r>=2&&r<=100&&i>=2)return{a:r,b:s,operator:"÷",knowledgePoint:"div100",answer:i}}return{a:24,b:6,operator:"÷",knowledgePoint:"div100",answer:4}}function Xe(t){for(let e=0;e<600;e+=1){const s=h(t,2,9),i=h(t,2,9),r=s*i,n=L(t,["+","-"]);if(n==="+"){const o=h(t,2,99);return{a:s,b:i,operator:"×",operandC:o,operator2:n,knowledgePoint:"mulAddSub100",answer:r+o,intermediate:r,firstStepExpression:`${s} × ${i}`,secondStepExpression:`${r} + ${o}`}}if(r>=3){const o=h(t,1,r-1);return{a:s,b:i,operator:"×",operandC:o,operator2:n,knowledgePoint:"mulAddSub100",answer:r-o,intermediate:r,firstStepExpression:`${s} × ${i}`,secondStepExpression:`${r} - ${o}`}}}return{a:6,b:7,operator:"×",operandC:8,operator2:"+",knowledgePoint:"mulAddSub100",answer:50,intermediate:42,firstStepExpression:"6 × 7",secondStepExpression:"42 + 8"}}function ts(t){for(let e=0;e<600;e+=1){const s=h(t,2,9),i=h(t,2,9),r=s*i,n=[];for(let a=2;a<=r;a+=1)r%a===0&&r/a>=1&&n.push(a);if(n.length===0)continue;const o=L(t,n);return{a:s,b:i,operator:"×",operandC:o,operator2:"÷",knowledgePoint:"mulDiv",answer:r/o,intermediate:r,firstStepExpression:`${s} × ${i}`,secondStepExpression:`${r} ÷ ${o}`}}return{a:3,b:8,operator:"×",operandC:4,operator2:"÷",knowledgePoint:"mulDiv",answer:6,intermediate:24,firstStepExpression:"3 × 8",secondStepExpression:"24 ÷ 4"}}function Jt(t,e,s){if(t==="+"){const n=h(e,1,s-1),o=h(e,1,s-n);return{x:n,y:o,result:n+o}}if(t==="-"){const n=h(e,2,s),o=h(e,1,n-1);return{x:n,y:o,result:n-o}}if(t==="×"){const n=h(e,2,12),o=h(e,2,12);return{x:n,y:o,result:n*o}}const i=h(e,2,12),r=h(e,1,Math.max(1,Math.floor(s/i)));return{x:i*r,y:i,result:r}}function es(t){const e=["+","-","×","÷"];for(let s=0;s<2e3;s+=1){const i=L(t,e),r=L(t,e);if(!O(i)&&O(r)){const f=Jt(r,t,60);if(!f||f.result<1||f.result>200)continue;const m=f.result,k=f.x,b=f.y;if(i==="+"){const y=h(t,1,200-m);if(y<1)continue;const g=Y(y,i,k,r,b);return{a:y,b:k,operandC:b,operator:i,operator2:r,knowledgePoint:"mix200",...et(g)}}if(m>=200)continue;const w=h(t,m+1,200),x=Y(w,i,k,r,b);return{a:w,b:k,operandC:b,operator:i,operator2:r,knowledgePoint:"mix200",...et(x)}}const o=Jt(i,t,60);if(!o)continue;const a=o.x,l=o.y,c=o.result;let u;if(r==="+"){if(c>=200)continue;u=h(t,1,200-c)}else if(r==="-"){if(c<2)continue;u=h(t,1,c-1)}else if(r==="×"){if(c>200)continue;u=h(t,1,Math.max(1,Math.floor(200/c)))}else{const f=[];for(let m=2;m<=c;m+=1)c%m===0&&f.push(m);if(f.length===0)continue;u=L(t,f)}const p=Y(a,i,l,r,u);if(!(!Number.isInteger(p.answer)||p.answer<1||p.answer>200||p.firstResult<1))return{a,b:l,operandC:u,operator:i,operator2:r,knowledgePoint:"mix200",...et(p)}}return{a:3,b:4,operator:"+",operandC:5,operator2:"×",knowledgePoint:"mix200",answer:23,intermediate:20,firstStepExpression:"4 × 5",secondStepExpression:"3 + 20"}}function Xt(t,e){if(t==="+"){const n=h(e,1,90),o=h(e,1,100-n);return{x:n,y:o,result:n+o}}if(t==="-"){const n=h(e,2,100),o=h(e,1,n-1);return{x:n,y:o,result:n-o}}if(t==="×"){const n=h(e,2,10),o=h(e,2,10);return{x:n,y:o,result:n*o}}const s=h(e,2,10),i=h(e,2,10),r=s*i;return r>100?null:{x:r,y:s,result:i}}function ss(t){const e=["+","-","×","÷"];for(let s=0;s<2e3;s+=1){const i=L(t,e),r=L(t,e);if(!O(i)&&!O(r))continue;if(!O(i)&&O(r)){const f=Xt(r,t);if(!f)continue;const m=f.result,k=f.x,b=f.y;if(m>=100||i==="-"&&m>=100)continue;const w=i==="+"?h(t,1,100-m):h(t,m+1,100),x=Y(w,i,k,r,b);if(!Number.isInteger(x.answer)||x.answer<1||x.answer>100||x.firstResult<1)continue;return{a:w,b:k,operandC:b,operator:i,operator2:r,knowledgePoint:"mixSimple",...et(x)}}const o=Xt(i,t);if(!o)continue;const a=o.x,l=o.y,c=o.result;let u;if(r==="+"){if(c>=100)continue;u=h(t,1,100-c)}else if(r==="-"){if(c<2)continue;u=h(t,1,c-1)}else if(r==="×"){if(c>10)continue;u=h(t,2,10)}else{const f=[];for(let m=2;m<=10;m+=1)c%m===0&&f.push(m);if(f.length===0)continue;u=L(t,f)}const p=Y(a,i,l,r,u);if(!(!Number.isInteger(p.answer)||p.answer<1||p.answer>100||p.firstResult<1))return{a,b:l,operandC:u,operator:i,operator2:r,knowledgePoint:"mixSimple",...et(p)}}return{a:3,b:4,operator:"+",operandC:5,operator2:"×",knowledgePoint:"mixSimple",answer:23,intermediate:20,firstStepExpression:"4 × 5",secondStepExpression:"3 + 20"}}function et(t){return{answer:t.answer,intermediate:t.firstResult,firstStepExpression:t.firstExpression,secondStepExpression:t.secondExpression}}function ge(t,e){switch(t){case 1:return Yt(5,e);case 2:return Yt(10,e);case 3:return Ke(e);case 4:return Ye(e);case 5:return ze(e);case 6:{const s=L(e,[2,3,4,5]);return ge(s,e)}case 7:return ct(10,"chain10",e);case 8:return ct(20,"chain20",e);case 9:return Lt(30,"add30","sub30",e);case 10:return Lt(50,"add50","sub50",e);case 11:return Lt(100,"add100","sub100",e);case 12:return ct(40,"chain40",e);case 13:return ct(100,"chain100",e);case 14:return zt(6,"mul6",e);case 15:return zt(9,"mul10",e);case 16:return Xe(e);case 17:return Je(e);case 18:return ts(e);case 19:return ss(e);case 20:return es(e)}}const P=[{id:"snow",name:"白雪垂耳",description:"雪白蓬松，耳朵软软垂下来",fur:"#FFFFFF",furShade:"#F1E9DE",earInner:"#FFAEC2",earType:"flop",spots:!1,kind:"rabbit",basic:!0,priceCoins:0,priceCarrots:0},{id:"cream",name:"奶油圆耳",description:"奶油色短毛，圆圆耳朵真可爱",fur:"#FFF3D9",furShade:"#F2DFB8",earInner:"#FFC1C9",earType:"round",spots:!1,kind:"rabbit",basic:!0,priceCoins:0,priceCarrots:0},{id:"tea",name:"茶色长耳",description:"茶色长耳，站得高高真精神",fur:"#D8B894",furShade:"#C09C76",earInner:"#F0B4A8",earType:"long",spots:!1,kind:"rabbit",basic:!0,priceCoins:0,priceCarrots:0},{id:"gray",name:"灰色小绒",description:"灰灰绒毛，摸上去软乎乎",fur:"#D8DDE2",furShade:"#B9C1C9",earInner:"#EFB6C0",earType:"round",spots:!1,kind:"rabbit",basic:!0,priceCoins:0,priceCarrots:0},{id:"milk",name:"奶茶斑点",description:"奶茶色身上有可爱小斑点",fur:"#EBD6BA",furShade:"#D3B692",earInner:"#F3BDB4",earType:"flop",spots:!0,kind:"rabbit",basic:!0,priceCoins:0,priceCarrots:0},{id:"bear",name:"棕棕小熊",description:"毛茸茸的棕熊，抱抱真暖和",fur:"#C08A5A",furShade:"#9A6738",earInner:"#EBC6A0",earType:"round",spots:!1,kind:"bear",basic:!1,priceCoins:400,priceCarrots:80},{id:"fox",name:"火红小狐狸",description:"尖尖耳朵，尾巴蓬松又机灵",fur:"#F08A4B",furShade:"#C9632A",earInner:"#FFE0CE",earType:"pointy",spots:!1,kind:"fox",basic:!1,priceCoins:750,priceCarrots:130},{id:"panda",name:"黑白小熊猫",description:"黑眼圈一转，憨态可掬",fur:"#FFFFFF",furShade:"#E4E4E4",earInner:"#3D3230",earType:"round",spots:!1,kind:"panda",basic:!1,priceCoins:1250,priceCarrots:220},{id:"tiger",name:"威风小老虎",description:"身上带条纹，额头有个王字",fur:"#F5A623",furShade:"#D48806",earInner:"#FFE0B2",earType:"round",spots:!1,kind:"tiger",basic:!1,priceCoins:1750,priceCarrots:300},{id:"penguin",name:"呆萌小企鹅",description:"黑白小燕尾，走起路来摇摇摆",fur:"#4A5560",furShade:"#2D3742",earInner:"#FFFFFF",earType:"none",spots:!1,kind:"penguin",basic:!1,priceCoins:2500,priceCarrots:440},{id:"unicorn",name:"梦幻独角兽",description:"额头一只角，身上闪闪发光",fur:"#FDE6F5",furShade:"#EFC4E2",earInner:"#FFB6D9",earType:"long",spots:!1,kind:"unicorn",basic:!1,priceCoins:4e3,priceCarrots:750},{id:"labubu",name:"尖牙拉布布",description:"毛茸茸的小怪兽，露出尖尖小牙",fur:"#B9C9A6",furShade:"#93A67C",earInner:"#E6B39C",earType:"pointy",spots:!1,kind:"labubu",basic:!1,priceCoins:4e3,priceCarrots:750},{id:"mengke",name:"爱心萌可",description:"粉嘟嘟的小精灵，长发飘飘额头闪着爱心",fur:"#FFC9DD",furShade:"#F0A6C2",earInner:"#FFE3EE",earType:"none",spots:!1,kind:"mengke",basic:!1,priceCoins:4e3,priceCarrots:750}];function rt(t){return P.find(e=>e.id===t)??P[0]}P.filter(t=>t.basic).map(t=>t.id);function Dt(t){return rt(t).basic}function Mt(t,e){return Dt(e)||t.unlockedStyles.includes(e)}function is(t,e,s){const i=rt(e),r=s==="carrots"?i.priceCarrots:i.priceCoins;if(i.basic||t.unlockedStyles.includes(e)||r<=0)return{ok:!1,price:r,currency:s};const n=s==="carrots"?t.totalCarrots:t.totalCoins;return!Number.isFinite(n)||n<r?{ok:!1,price:r,currency:s}:(s==="carrots"?t.totalCarrots-=r:t.totalCoins-=r,t.unlockedStyles.push(e),{ok:!0,price:r,currency:s})}const _=[{id:"apple",name:"红苹果",color:"#F2635F",light:"#FFB3AD",dark:"#C93E3B",price:250},{id:"banana",name:"黄香蕉",color:"#FFD447",light:"#FFF0A0",dark:"#D3A417",price:300},{id:"strawberry",name:"草莓",color:"#FF6B81",light:"#FFB3BF",dark:"#C93E55",price:350},{id:"orange",name:"甜橙",color:"#FF9F45",light:"#FFD9A0",dark:"#CE7018",price:400},{id:"grape",name:"紫葡萄",color:"#B388FF",light:"#DFC9FF",dark:"#7B54B8",price:450},{id:"watermelon",name:"西瓜",color:"#5AC86E",light:"#B6EBBF",dark:"#2F9446",price:500}];function bt(t){return _.find(e=>e.id===t)??_[0]}function rs(t){return bt(t).price}const te=Math.min(..._.map(t=>t.price)),z=20,V=[{id:"bear",name:"小熊",emoji:"🐻",body:"#B98A5E",belly:"#E7CDA8",dark:"#8A5F36"},{id:"fox",name:"小狐狸",emoji:"🦊",body:"#F08A4B",belly:"#FFF0D9",dark:"#B85C24"},{id:"deer",name:"小鹿",emoji:"🦌",body:"#C98A56",belly:"#F5DCC0",dark:"#8A5A30"},{id:"squirrel",name:"小松鼠",emoji:"🐿️",body:"#D98C50",belly:"#F7D9B5",dark:"#9B5D2C"},{id:"rabbit",name:"小兔友",emoji:"🐰",body:"#F2E9DC",belly:"#FFFFFF",dark:"#BCAE9C"},{id:"frog",name:"小青蛙",emoji:"🐸",body:"#7CC65A",belly:"#E6F6CE",dark:"#4E9E3C"},{id:"duck",name:"小鸭子",emoji:"🦆",body:"#FFD166",belly:"#FFF0B8",dark:"#D3A417"},{id:"owl",name:"小猫头鹰",emoji:"🦉",body:"#A98467",belly:"#EAD9C6",dark:"#6F5340"}];function Pt(t){return V.find(e=>e.id===t)??V[0]}function $e(t,e){const s=e.next(),i=Number.isFinite(s)?Math.min(Math.max(s,0),.999999):0;return Math.floor(i*t)}function ve(t,e=E){const s=new Set(t),i=V.filter(r=>!s.has(r.id));return i.length===0?null:i[$e(i.length,e)].id}const Nt=[{min:0,title:"小小好奇宝"},{min:2,title:"爱思考"},{min:4,title:"小机灵"},{min:6,title:"聪明豆"},{min:9,title:"智慧星"},{min:12,title:"超级小博士"}];function pt(t){const e=Number.isFinite(t)?Math.max(0,t):0;let s=Nt[0].title;for(const i of Nt)e>=i.min&&(s=i.title);return s}function ns(t){const e=Number.isFinite(t)?Math.max(0,t):0,s=Nt.find(i=>i.min>e);return s?s.min-e:0}function xe(t,e){return t.cheeringAnimals.push(e),t.cheeringAnimals.length>z&&(t.cheeringAnimals=t.cheeringAnimals.slice(-z)),t.unlockedAnimals.includes(e)||t.unlockedAnimals.push(e),e}function Ce(t){return V[$e(V.length,t)].id}function os(t){return t.cheeringAnimals.slice(0,z)}const as={1:15,2:14,3:13,4:12,5:11,6:10,7:9,8:8},ls=Object.fromEntries([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20].map(t=>[t,as[kt(t)]]));function H(t){return ls[t]??10}function cs(t,e,s=E){if(t.correctStreak=Math.max(0,Math.floor(t.correctStreak))+1,t.correctStreak<H(e))return null;t.correctStreak=0;const i=ve(t.unlockedAnimals,s)??Ce(s);return xe(t,i)}function ee(t){t.correctStreak=0}function ds(t,e,s=E){const i=pt(t.eatenFruitCount),r=rs(e);if(!Number.isFinite(t.totalCoins)||t.totalCoins<r)return{ok:!1,animalUnlocked:null,title:i,titleChanged:!1,price:r};t.totalCoins-=r,t.fruitCollection[e]=(t.fruitCollection[e]??0)+1,t.eatenFruitCount+=1,t.rabbitTint=e;let n=null;if(t.eatenFruitCount%2===0){const a=ve(t.unlockedAnimals,s)??Ce(s);n=xe(t,a)}const o=pt(t.eatenFruitCount);return{ok:!0,animalUnlocked:n,title:o,titleChanged:o!==i,price:r}}function Fe(t){return _.filter(e=>(t.fruitCollection[e.id]??0)>0).length}const us="http://www.w3.org/2000/svg";let se=0;function st(t){return se+=1,`${t}${se}`}function T(t,e,s=""){return`<svg xmlns="${us}" viewBox="${t}" class="${s}" aria-hidden="true">${e}</svg>`}function hs(t){return`<g class="acc acc-clothes">
    <path d="M50 100 Q70 96 90 100 Q102 104 101 118 L97 139 Q70 147 43 139 L39 118 Q38 104 50 100 Z" fill="${t.main}" stroke="${t.dark}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M58 100 Q70 113 82 100" fill="none" stroke="${t.dark}" stroke-width="2"/>
    <path d="M46 108 Q40 112 42 122 M94 108 Q100 112 98 122" fill="none" stroke="${t.dark}" stroke-width="2" stroke-linecap="round"/>
    <path d="M52 128 Q70 134 88 128" fill="none" stroke="${t.light}" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
  </g>`}function ps(t){return`<g class="acc acc-pants">
    <path d="M44 126 Q70 134 96 126 L95 153 Q84 157 73 148 L70 143 L67 148 Q56 157 45 153 Z" fill="${t.main}" stroke="${t.dark}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M70 134 L70 143" fill="none" stroke="${t.dark}" stroke-width="2"/>
    <path d="M50 134 Q58 138 64 138 M76 138 Q82 138 90 134" fill="none" stroke="${t.light}" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>
  </g>`}function fs(t){return`<g class="acc acc-skirt">
    <path d="M48 122 Q70 130 92 122 L107 156 Q70 164 33 156 Z" fill="${t.main}" stroke="${t.dark}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M55 128 L48 156 M70 130 L70 160 M85 128 L92 156" fill="none" stroke="${t.dark}" stroke-width="1.6" opacity="0.5"/>
    <path d="M42 150 Q70 158 98 150" fill="none" stroke="${t.light}" stroke-width="3" stroke-linecap="round" opacity="0.75"/>
  </g>`}function ms(t){return`<g class="acc acc-shoes">
    <ellipse cx="49" cy="155" rx="19.5" ry="11.5" fill="${t.main}" stroke="${t.dark}" stroke-width="2"/>
    <ellipse cx="91" cy="155" rx="19.5" ry="11.5" fill="${t.main}" stroke="${t.dark}" stroke-width="2"/>
    <path d="M36 153 Q49 148 62 153 M78 153 Q91 148 104 153" fill="none" stroke="${t.light}" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
  </g>`}function ys(t){return`<g class="acc acc-hat">
    <path d="M51 57 Q49 32 70 32 Q91 32 89 57 Z" fill="${t.main}" stroke="${t.dark}" stroke-width="2" stroke-linejoin="round"/>
    <ellipse cx="70" cy="58" rx="33" ry="7.5" fill="${t.main}" stroke="${t.dark}" stroke-width="2"/>
    <circle cx="70" cy="33" r="5.5" fill="${t.light}" stroke="${t.dark}" stroke-width="1.5"/>
    <path d="M58 44 Q70 40 82 44" fill="none" stroke="${t.light}" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>
  </g>`}function ks(t){return`<g class="acc acc-bowtie">
    <path d="M70 108 L54 100 L54 116 Z" fill="${t.main}" stroke="${t.dark}" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M70 108 L86 100 L86 116 Z" fill="${t.main}" stroke="${t.dark}" stroke-width="1.8" stroke-linejoin="round"/>
    <circle cx="70" cy="108" r="5" fill="${t.light}" stroke="${t.dark}" stroke-width="1.6"/>
  </g>`}function bs(t){return`<g class="acc acc-glasses">
    <circle cx="56" cy="68" r="12" fill="#FFFFFF" fill-opacity="0.25" stroke="${t.dark}" stroke-width="2.6"/>
    <circle cx="84" cy="68" r="12" fill="#FFFFFF" fill-opacity="0.25" stroke="${t.dark}" stroke-width="2.6"/>
    <path d="M68 68 Q70 65 72 68" fill="none" stroke="${t.dark}" stroke-width="2.6"/>
    <path d="M44 66 L36 62 M96 66 L104 62" fill="none" stroke="${t.dark}" stroke-width="2.6" stroke-linecap="round"/>
  </g>`}function ws(t){return`<g class="acc acc-backpack">
    <path d="M104 100 Q122 100 122 120 L122 140 Q122 148 113 148 L104 148 Z" fill="${t.main}" stroke="${t.dark}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M104 112 Q122 112 122 116" fill="none" stroke="${t.dark}" stroke-width="1.8"/>
    <rect x="107" y="124" width="11" height="12" rx="3" fill="${t.light}" stroke="${t.dark}" stroke-width="1.4"/>
    <path d="M108 100 Q108 90 116 92" fill="none" stroke="${t.dark}" stroke-width="2.4"/>
  </g>`}function gs(t){return`<g class="acc acc-crown">
    <path d="M50 42 L50 22 L58 31 L66 17 L74 31 L82 17 L90 31 L90 42 Z" fill="${t.main}" stroke="${t.dark}" stroke-width="2" stroke-linejoin="round"/>
    <rect x="49" y="40" width="42" height="9" rx="3" fill="${t.main}" stroke="${t.dark}" stroke-width="2"/>
    <circle cx="66" cy="27" r="3.4" fill="${t.light}" stroke="${t.dark}" stroke-width="1.2"/>
    <circle cx="74" cy="27" r="3.4" fill="${t.light}" stroke="${t.dark}" stroke-width="1.2"/>
    <circle cx="70" cy="36" r="3" fill="${t.light}" stroke="${t.dark}" stroke-width="1.2"/>
  </g>`}function $s(t){return`<g class="acc acc-necklace">
    <path d="M52 100 Q70 148 88 100" fill="none" stroke="${t.dark}" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="70" cy="141" r="5" fill="${t.light}" stroke="${t.dark}" stroke-width="1.6"/>
    <path d="M70 146 L64 153 L70 162 L76 153 Z" fill="${t.main}" stroke="${t.dark}" stroke-width="1.6" stroke-linejoin="round"/>
  </g>`}function vs(t){return`<g class="acc acc-hairpin">
    <path d="M100 50 L86 44 L86 58 Z" fill="${t.main}" stroke="${t.dark}" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M100 50 L114 44 L114 58 Z" fill="${t.main}" stroke="${t.dark}" stroke-width="1.8" stroke-linejoin="round"/>
    <circle cx="100" cy="51" r="4.2" fill="${t.light}" stroke="${t.dark}" stroke-width="1.6"/>
    <path d="M96 56 L92 64 M104 56 L108 64" fill="none" stroke="${t.dark}" stroke-width="1.8" stroke-linecap="round"/>
  </g>`}function xs(t){return`<g class="acc acc-handbag">
    <path d="M106 126 Q108 115 115 115 Q122 115 124 126" fill="none" stroke="${t.dark}" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M101 128 Q101 124 105 124 L125 124 Q129 124 129 128 L129 151 Q129 155 125 155 L105 155 Q101 155 101 151 Z" fill="${t.main}" stroke="${t.dark}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M101 133 L129 133" fill="none" stroke="${t.dark}" stroke-width="1.6"/>
    <rect x="110" y="138" width="10" height="9" rx="2.5" fill="${t.light}" stroke="${t.dark}" stroke-width="1.5"/>
  </g>`}function Cs(t){return`<g class="acc acc-braid">
    <path d="M62 42 Q70 34 78 42" fill="none" stroke="${t.dark}" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="70" cy="31" rx="8.5" ry="9.5" fill="${t.main}" stroke="${t.dark}" stroke-width="2"/>
    <ellipse cx="70" cy="18" rx="7.2" ry="8.2" fill="${t.main}" stroke="${t.dark}" stroke-width="2"/>
    <ellipse cx="70" cy="7" rx="5.6" ry="6.4" fill="${t.main}" stroke="${t.dark}" stroke-width="2"/>
    <path d="M64 31 Q70 35 76 31 M65 18 Q70 22 75 18 M67 7 Q70 10 73 7" fill="none" stroke="${t.dark}" stroke-width="1.4" opacity="0.6"/>
    <path d="M70 4 L61 -1 L61 9 Z M70 4 L79 -1 L79 9 Z" fill="${t.light}" stroke="${t.dark}" stroke-width="1.4" stroke-linejoin="round"/>
    <circle cx="70" cy="4" r="2.8" fill="${t.main}" stroke="${t.dark}" stroke-width="1.2"/>
  </g>`}function Fs(t,e,s,i){return i==="none"?"":i==="pointy"?`<path d="M50 58 L40 12 Q49 20 58 52 Z" fill="${t}" stroke="${e}" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M50 52 L45 24 Q51 30 55 49 Z" fill="${s}"/>
      <path d="M90 58 L100 12 Q91 20 82 52 Z" fill="${t}" stroke="${e}" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M90 52 L95 24 Q89 30 85 49 Z" fill="${s}"/>`:i==="flop"?`<path d="M52 56 C30 50 20 70 26 92 C31 106 45 100 52 82 Z" fill="${t}" stroke="${e}" stroke-width="1.5"/>
      <path d="M49 62 C33 60 28 74 33 88 C37 96 45 90 49 78 Z" fill="${s}"/>
      <path d="M88 56 C110 50 120 70 114 92 C109 106 95 100 88 82 Z" fill="${t}" stroke="${e}" stroke-width="1.5"/>
      <path d="M91 62 C107 60 112 74 107 88 C103 96 95 90 91 78 Z" fill="${s}"/>`:i==="round"?`<circle cx="49" cy="40" r="19" fill="${t}" stroke="${e}" stroke-width="1.5"/>
      <circle cx="49" cy="40" r="11" fill="${s}"/>
      <circle cx="91" cy="40" r="19" fill="${t}" stroke="${e}" stroke-width="1.5"/>
      <circle cx="91" cy="40" r="11" fill="${s}"/>`:`<path d="M50 56 C40 18 43 -2 55 -2 C66 -2 65 28 62 56 Z" fill="${t}" stroke="${e}" stroke-width="1.5"/>
    <path d="M54 50 C48 20 50 6 56 6 C61 6 60 28 58 50 Z" fill="${s}"/>
    <path d="M90 56 C100 18 97 -2 85 -2 C74 -2 75 28 78 56 Z" fill="${t}" stroke="${e}" stroke-width="1.5"/>
    <path d="M86 50 C92 20 90 6 84 6 C79 6 80 28 82 50 Z" fill="${s}"/>`}function Ee(t){return`<g class="acc-spots"><ellipse cx="50" cy="60" rx="4.5" ry="3.2" transform="rotate(-25 50 60)" fill="${t}" opacity="0.7"/>
    <ellipse cx="92" cy="55" rx="3.6" ry="2.6" transform="rotate(20 92 55)" fill="${t}" opacity="0.7"/>
    <ellipse cx="47" cy="93" rx="3" ry="2.2" fill="${t}" opacity="0.55"/></g>`}function Es(t,e,s){return`<g class="labubu-ear">
    <path d="M49 54 C32 44 18 16 26 4 C29 -1 43 12 58 48 Z" fill="${t}" stroke="${e}" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M49 49 C38 38 29 18 31 11 L35 21 L40 14 L44 25 L49 18 L51 45 Z" fill="${s}"/>
    <path d="M91 54 C108 44 122 16 114 4 C111 -1 97 12 82 48 Z" fill="${t}" stroke="${e}" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M91 49 C102 38 111 18 109 11 L105 21 L100 14 L96 25 L91 18 L89 45 Z" fill="${s}"/>
  </g>`}function Ss(t,e){return`<g class="mengke-hair mengke-hair-back">
    <path d="M42 58 C26 66 22 108 32 136 C38 145 54 141 55 126 L55 58 Z" fill="${t}" stroke="${e}" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M98 58 C114 66 118 108 108 136 C102 145 86 141 85 126 L85 58 Z" fill="${t}" stroke="${e}" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M34 104 Q40 112 45 108 M106 104 Q100 112 95 108" fill="none" stroke="${e}" stroke-width="1.6" stroke-linecap="round" opacity="0.6"/>
  </g>`}function Ls(t,e){return`<g class="mengke-hair mengke-hair-front">
    <path d="M33 66 C29 30 48 22 70 22 C92 22 111 30 107 66 C99 50 90 44 82 51 C76 40 64 40 58 51 C50 44 41 50 33 66 Z" fill="${t}" stroke="${e}" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M40 52 Q47 40 56 44 M100 52 Q93 40 84 44" fill="none" stroke="${e}" stroke-width="1.6" stroke-linecap="round" opacity="0.6"/>
    <path d="M70 30 C66 22 54 26 56 35 C58 42 70 48 70 48 C70 48 82 42 84 35 C86 26 74 22 70 30 Z" fill="#FF5C8A" stroke="#E23D70" stroke-width="1.2" stroke-linejoin="round"/>
  </g>`}function Ms(t){return t==="panda"?`<g class="face-feature"><ellipse cx="56" cy="69" rx="11" ry="13" fill="#3D3230" transform="rotate(-18 56 69)"/>
      <ellipse cx="84" cy="69" rx="11" ry="13" fill="#3D3230" transform="rotate(18 84 69)"/>
      <circle cx="59" cy="66" r="2" fill="#fff"/><circle cx="87" cy="66" r="2" fill="#fff"/>
      <ellipse cx="70" cy="85" rx="5" ry="3.6" fill="#3D3230"/></g>`:t==="tiger"?`<g class="face-feature" fill="#5A3B12">
      <path d="M66 44 L68 58 L72 58 L74 44 L70 49 Z"/>
      <path d="M48 58 Q44 66 48 74 L53 70 Q51 64 53 60 Z"/>
      <path d="M92 58 Q96 66 92 74 L87 70 Q89 64 87 60 Z"/>
      <ellipse cx="70" cy="84" rx="5" ry="3.6" fill="#5A3B12"/></g>`:t==="bear"?`<g class="face-feature"><ellipse cx="70" cy="86" rx="12" ry="9" fill="#EBC6A0"/>
      <ellipse cx="70" cy="82" rx="5" ry="3.6" fill="#6B4B35"/></g>`:t==="fox"?`<g class="face-feature"><path d="M42 76 Q52 74 56 88 Q46 90 42 76 Z" fill="#FFF0D9"/>
      <path d="M98 76 Q88 74 84 88 Q94 90 98 76 Z" fill="#FFF0D9"/>
      <ellipse cx="70" cy="85" rx="5" ry="3.6" fill="#5A3020"/></g>`:t==="penguin"?`<g class="face-feature"><path d="M60 82 L80 82 L70 94 Z" fill="#FFB52E" stroke="#D8891A" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M46 100 Q70 140 94 100 Q92 142 70 146 Q48 142 46 100 Z" fill="#FFFFFF" opacity="0.92"/></g>`:t==="unicorn"?`<g class="face-feature"><path d="M70 8 L62 40 Q70 34 78 40 Z" fill="#FFD447" stroke="#E0A93B" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M64 24 L76 24 M66 32 L74 32" stroke="#E0A93B" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="46" cy="52" r="3" fill="#FF8FA3"/><circle cx="94" cy="50" r="2.6" fill="#B388FF"/></g>`:t==="labubu"?`<g class="face-feature labubu-face">
      <path d="M52 84 Q70 81 88 84 Q86 101 70 101 Q54 101 52 84 Z" fill="#7A3B33" stroke="#4E2A24" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M55 85 L58 92 L61 86 L64 93 L67 87 L70 94 L73 87 L76 93 L79 86 L82 92 L85 85 Q70 89 55 85 Z" fill="#FFFFFF"/>
      <ellipse cx="43" cy="83" rx="6" ry="3.4" fill="#E8897E" opacity="0.75"/><ellipse cx="97" cy="83" rx="6" ry="3.4" fill="#E8897E" opacity="0.75"/>
      <path d="M40 74 L46 77 M100 74 L94 77" stroke="#8FA270" stroke-width="1.6" stroke-linecap="round" opacity="0.7"/></g>`:t==="mengke"?`<g class="face-feature mengke-face">
      <circle cx="49" cy="66" r="2.8" fill="#FFFFFF"/><circle cx="91" cy="66" r="2.8" fill="#FFFFFF"/>
      <circle cx="53" cy="72" r="1.4" fill="#FFFFFF" opacity="0.8"/><circle cx="95" cy="72" r="1.4" fill="#FFFFFF" opacity="0.8"/>
      <ellipse cx="70" cy="84" rx="4.5" ry="3" fill="#C24B6E"/></g>`:""}function J(t="idle",e={},s="snow",i=null){const r=rt(s),n=i?bt(i):null,o=n?.color??r.fur,a=n?.dark??r.furShade,l=n?.light??r.earInner,c=st("rbShadow"),u=st("rbBody"),p=t==="jump"?"rotate(-10 70 100)":t==="happy"?"rotate(3 70 100)":"",f=t==="happy"?'<path d="M50 68 Q56 61 62 68 M78 68 Q84 61 90 68" fill="none" stroke="#3D3230" stroke-width="3.2" stroke-linecap="round"/>':'<ellipse cx="56" cy="68" rx="5" ry="6" fill="#3D3230"/><circle cx="57.6" cy="66" r="1.8" fill="#fff"/><ellipse cx="84" cy="68" rx="5" ry="6" fill="#3D3230"/><circle cx="85.6" cy="66" r="1.8" fill="#fff"/>',m=e.pants?ps(S(e.pants.colorName)):"",k=e.skirt?fs(S(e.skirt.colorName)):"",b=e.clothes?hs(S(e.clothes.colorName)):"",w=e.shoes?ms(S(e.shoes.colorName)):"",x=e.hat?ys(S(e.hat.colorName)):"",y=e.bowtie?ks(S(e.bowtie.colorName)):"",g=e.glasses?bs(S(e.glasses.colorName)):"",B=e.backpack?ws(S(e.backpack.colorName)):"",M=e.crown?gs(S(e.crown.colorName)):"",A=e.necklace?$s(S(e.necklace.colorName)):"",I=e.hairpin?vs(S(e.hairpin.colorName)):"",$=e.handbag?xs(S(e.handbag.colorName)):"",xt=e.braid?Cs(S(e.braid.colorName)):"",Ct=r.kind==="labubu"?Es(o,a,l):Fs(o,a,l,r.earType),Ft=r.spots?Ee(a):"",Et=Ms(r.kind),ot=r.kind==="mengke",D=r.kind==="labubu",St=ot?Ss(o,a):"",Pe=ot?Ls(o,a):"";return T("0 0 140 175",`
    <defs>
      <filter id="${c}" x="-30%" y="-30%" width="160%" height="170%">
        <feDropShadow dx="0" dy="5" stdDeviation="4" flood-color="#6B4B35" flood-opacity="0.25"/>
      </filter>
      <linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${o}"/><stop offset="100%" stop-color="${a}"/>
      </linearGradient>
    </defs>
    <ellipse cx="70" cy="165" rx="38" ry="7" fill="#3D6B4A" opacity="0.18"/>
    <g transform="${p}" filter="url(#${c})">
      <circle cx="114" cy="122" r="13" fill="${o}"/>
      <ellipse cx="49" cy="153" rx="18" ry="10" fill="${o}"/>
      <ellipse cx="91" cy="153" rx="18" ry="10" fill="${o}"/>
      ${w}
      <ellipse cx="70" cy="122" rx="34" ry="37" fill="url(#${u})"/>
      ${St}
      ${m}
      ${k}
      ${xt}
      ${Ct}
      ${b}
      <circle cx="70" cy="75" r="${D?44:38}" fill="url(#${u})"/>
      ${Ft}
      ${Pe}
      ${I}
      ${A}
      ${f}
      ${Et}
      <ellipse cx="45" cy="84" rx="7.5" ry="4.5" fill="#FF9BB0" opacity="0.7"/>
      <ellipse cx="95" cy="84" rx="7.5" ry="4.5" fill="#FF9BB0" opacity="0.7"/>
      ${D?"":`
      <path d="M63 80 Q70 86 77 80 Q70 78 63 80 Z" fill="#F27A8D"/>
      <path d="M70 85 Q64 92 58 86 M70 85 Q76 92 82 86" fill="none" stroke="#B77C7C" stroke-width="2.2" stroke-linecap="round"/>`}
      ${g}
      <ellipse cx="52" cy="119" rx="8" ry="14" transform="rotate(12 52 119)" fill="${o}"/>
      <ellipse cx="88" cy="119" rx="8" ry="14" transform="rotate(-12 88 119)" fill="${o}"/>
      <path d="M48 101 Q70 112 92 101 L90 110 Q70 119 50 110 Z" fill="#FFB84D"/>
      <circle cx="70" cy="110" r="4.5" fill="#FFD97A" stroke="#E99A28" stroke-width="1"/>
      ${y}
      ${B}
      ${$}
      ${x}
      ${M}
    </g>
  `,"rabbit-svg")}function Se(t,e="蜜桃粉"){const s=S(e);let i="";return t==="hat"?i=`<path d="M8 32 Q8 10 24 10 Q40 10 40 32 Z" fill="${s.main}" stroke="${s.dark}" stroke-width="2" stroke-linejoin="round"/>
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
      <path d="M24 22 Q24 19 26 22 M4 20 L0 17 M44 20 L48 17" fill="none" stroke="${s.dark}" stroke-width="2.6" stroke-linecap="round"/>`:t==="backpack"?i=`<path d="M12 10 Q24 8 36 10 Q40 10 40 18 L40 36 Q40 40 36 40 L12 40 Q8 40 8 36 L8 18 Q8 10 12 10 Z" fill="${s.main}" stroke="${s.dark}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M8 20 Q24 22 40 20" fill="none" stroke="${s.dark}" stroke-width="1.8"/>
      <rect x="17" y="26" width="14" height="12" rx="3" fill="${s.light}" stroke="${s.dark}" stroke-width="1.6"/>
      <path d="M17 10 Q17 3 24 4 Q31 3 31 10" fill="none" stroke="${s.dark}" stroke-width="2.4"/>`:t==="crown"?i=`<path d="M6 34 L6 14 L14 23 L24 8 L34 23 L42 14 L42 34 Z" fill="${s.main}" stroke="${s.dark}" stroke-width="2" stroke-linejoin="round"/>
      <rect x="5" y="33" width="38" height="8" rx="2.5" fill="${s.main}" stroke="${s.dark}" stroke-width="2"/>
      <circle cx="20" cy="22" r="3" fill="${s.light}" stroke="${s.dark}" stroke-width="1.2"/>
      <circle cx="28" cy="22" r="3" fill="${s.light}" stroke="${s.dark}" stroke-width="1.2"/>
      <circle cx="24" cy="31" r="2.6" fill="${s.light}" stroke="${s.dark}" stroke-width="1.2"/>`:t==="necklace"?i=`<path d="M10 8 Q24 40 38 8" fill="none" stroke="${s.dark}" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="24" cy="34" r="4" fill="${s.light}" stroke="${s.dark}" stroke-width="1.6"/>
      <path d="M24 38 L18 44 L24 50 L30 44 Z" fill="${s.main}" stroke="${s.dark}" stroke-width="1.6" stroke-linejoin="round"/>`:t==="hairpin"?i=`<path d="M24 24 L8 14 L8 34 Z" fill="${s.main}" stroke="${s.dark}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M24 24 L40 14 L40 34 Z" fill="${s.main}" stroke="${s.dark}" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="24" cy="24" r="5" fill="${s.light}" stroke="${s.dark}" stroke-width="2"/>
      <path d="M18 34 L14 42 M30 34 L34 42" fill="none" stroke="${s.dark}" stroke-width="2" stroke-linecap="round"/>`:t==="handbag"?i=`<path d="M16 14 Q17 5 24 5 Q31 5 32 14" fill="none" stroke="${s.dark}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M10 15 Q10 12 13 12 L35 12 Q38 12 38 15 L38 38 Q38 41 35 41 L13 41 Q10 41 10 38 Z" fill="${s.main}" stroke="${s.dark}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M10 20 L38 20" fill="none" stroke="${s.dark}" stroke-width="1.6"/>
      <rect x="19" y="25" width="10" height="9" rx="2" fill="${s.light}" stroke="${s.dark}" stroke-width="1.5"/>`:i=`<ellipse cx="24" cy="32" rx="8" ry="7" fill="${s.main}" stroke="${s.dark}" stroke-width="2"/>
      <ellipse cx="24" cy="21" rx="7" ry="6.5" fill="${s.main}" stroke="${s.dark}" stroke-width="2"/>
      <ellipse cx="24" cy="11" rx="5.5" ry="5.5" fill="${s.main}" stroke="${s.dark}" stroke-width="2"/>
      <path d="M19 32 Q24 35 29 32 M19 21 Q24 24 29 21" fill="none" stroke="${s.dark}" stroke-width="1.3" opacity="0.6"/>
      <path d="M24 6 L16 2 L16 11 Z M24 6 L32 2 L32 11 Z" fill="${s.light}" stroke="${s.dark}" stroke-width="1.4" stroke-linejoin="round"/>
      <circle cx="24" cy="6" r="2.6" fill="${s.main}" stroke="${s.dark}" stroke-width="1.2"/>`,T("0 0 48 44",i,"accessory-icon")}function X(t){return T("0 0 160 140",`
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
  `,"chest-svg")}function As(t=0){const e=[["#E1D0B6","#BBA687"],["#D6CBBE","#A99A8A"],["#E5D2B0","#BCA57E"]],[s,i]=e[t%e.length];return T("0 0 120 76",`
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
  `,"stone-svg")}function K(t=0){const e=[["#7CC65A","#4E9E3C"],["#8FD36A","#57A847"],["#6FBB54","#3F8E35"]],[s,i]=e[t%e.length];return T("0 0 120 170",`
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
  `,"tree-svg")}function ut(t="#FF8FA3"){return T("0 0 44 56",`
    <path d="M22 52 L22 28" stroke="#4E9E3C" stroke-width="3" stroke-linecap="round"/>
    <path d="M22 42 Q12 38 10 46 Q18 48 22 42 Z" fill="#69B84F"/>
    <g fill="${t}">
      <ellipse cx="22" cy="11" rx="7" ry="10"/>
      <ellipse cx="22" cy="29" rx="7" ry="10"/>
      <ellipse cx="13" cy="20" rx="10" ry="7"/>
      <ellipse cx="31" cy="20" rx="10" ry="7"/>
    </g>
    <circle cx="22" cy="20" r="6" fill="#FFD166" stroke="#E9A93B" stroke-width="1.5"/>
  `,"flower-svg")}function _t(t,e){return T("0 0 44 46",t,e)}function Le(){return _t(`
    <path d="M22 13 C12 6 4 14 6 26 C8 38 17 43 22 39 C27 43 36 38 38 26 C40 14 32 6 22 13 Z" fill="#F2635F" stroke="#D44845" stroke-width="1.5"/>
    <path d="M22 13 Q22 6 28 4" stroke="#7A5230" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M24 9 Q31 3 36 8 Q30 14 24 9 Z" fill="#6DBE52"/>
    <ellipse cx="14" cy="20" rx="4" ry="6" fill="#FFFFFF" opacity="0.45" transform="rotate(-20 14 20)"/>
  `,"apple-svg")}function Ts(){return _t(`
    <circle cx="22" cy="23" r="18" fill="#63B8F0" stroke="#3E95CE" stroke-width="1.5"/>
    <path d="M8 14 Q22 30 36 14 M8 32 Q22 16 36 32" fill="none" stroke="#DFF4FF" stroke-width="3" opacity="0.8"/>
    <circle cx="15" cy="15" r="5" fill="#FFFFFF" opacity="0.55"/>
  `,"ball-svg")}function wt(){return T("0 0 44 52",`
    <path d="M22 18 L10 46 Q22 52 34 46 Z" fill="#F59A3C" stroke="#DB7D24" stroke-width="1.5"/>
    <path d="M16 32 L14 44 M22 30 L22 48 M28 32 L30 44" stroke="#DB7D24" stroke-width="1.5" opacity="0.6"/>
    <path d="M22 20 Q14 8 8 10 Q14 20 22 20 Z M22 20 Q30 8 36 10 Q30 20 22 20 Z M22 20 Q22 6 22 4 Q18 12 22 20 Z" fill="#69B84F"/>
  `,"carrot-svg")}function v(t=!0){return T("0 0 44 44",`
    <path d="M22 3 L28 15 L41 17 L31 26 L34 39 L22 33 L10 39 L13 26 L3 17 L16 15 Z"
      fill="${t?"#FFD447":"#E8E4D8"}"
      stroke="${t?"#E9A825":"#CFC9BA"}" stroke-width="2" stroke-linejoin="round"/>
    ${t?'<path d="M18 14 L22 9 L26 14" fill="none" stroke="#FFF3B0" stroke-width="2.5" stroke-linecap="round"/>':""}
  `,"star-svg")}function R(){return T("0 0 44 44",`
    <defs><linearGradient id="coinG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFE07A"/><stop offset="100%" stop-color="#E9A825"/></linearGradient></defs>
    <circle cx="22" cy="22" r="19" fill="url(#coinG)" stroke="#C88715" stroke-width="2"/>
    <circle cx="22" cy="22" r="13" fill="none" stroke="#FFF0B0" stroke-width="2.5" opacity="0.9"/>
    <path d="M22 13 L25 19 L32 20 L27 25 L28 32 L22 29 L16 32 L17 25 L12 20 L19 19 Z" fill="#FFF3B8"/>
  `,"coin-svg")}function Bs(t,e,s=0,i=""){const r=Array.from({length:10},(a,l)=>{const c=Math.min(Math.max(t-l,0),1),u=l>=t-s&&s>0&&l<t;return`<rect x="${8+l%5*34}" y="${34+Math.floor(l/5)*34}" width="28" height="28" rx="6" fill="${c?u?"#FFD9D9":"#FFD166":"#FFFFFF"}" stroke="#B7D8E8" stroke-width="2"/>${c?`<circle cx="${22+l%5*34}" cy="${48+Math.floor(l/5)*34}" r="9" fill="${u?"#F29191":"#F6A93B"}"/>`:""}`}).join(""),n=Math.max(0,Math.min(e-10,10)),o=n===0?"":Array.from({length:n},(a,l)=>`<circle cx="${22+l*34}" cy="112" r="11" fill="#F6A93B" stroke="#D98B26" stroke-width="1.5"/>`).join("");return T("0 0 190 130",`
    <text x="95" y="20" text-anchor="middle" font-size="14" fill="#4A6B7C" font-family="sans-serif">${i}</text>
    ${r}${o}
  `,"ten-frame-svg")}function Me(t){let e="";return t==="apple"?e=`<path d="M22 14 C12 6 4 14 6 26 C8 38 17 43 22 39 C27 43 36 38 38 26 C40 14 32 6 22 14 Z" fill="#F2635F" stroke="#C93E3B" stroke-width="1.6"/>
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
      <path d="M13 14 Q22 18 31 14" fill="none" stroke="#B6EBBF" stroke-width="2" opacity="0.8"/>`,_t(e,"fruit-svg")}function ft(t,e="flower"){const s={bear:{body:"#B98A5E",belly:"#E7CDA8",dark:"#8A5F36"},fox:{body:"#F08A4B",belly:"#FFF0D9",dark:"#B85C24"},deer:{body:"#C98A56",belly:"#F5DCC0",dark:"#8A5A30"},squirrel:{body:"#D98C50",belly:"#F7D9B5",dark:"#9B5D2C"},rabbit:{body:"#F2E9DC",belly:"#FFFFFF",dark:"#BCAE9C"},frog:{body:"#7CC65A",belly:"#E6F6CE",dark:"#4E9E3C"},duck:{body:"#FFD166",belly:"#FFF0B8",dark:"#D3A417"},owl:{body:"#A98467",belly:"#EAD9C6",dark:"#6F5340"}},i=s[t]??s.bear,r=st("anBody"),n=st("anShade");let o="";t==="bear"?o=`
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
      <ellipse cx="63" cy="51" rx="4" ry="2.6" fill="#FF9BB0" opacity="0.5"/>`:t==="fox"?o=`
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
      <path d="M46 56 Q46 60 42 59 M46 56 Q46 60 50 59" fill="none" stroke="#8A5A3A" stroke-width="1.4" stroke-linecap="round"/>`:t==="deer"?o=`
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
      <ellipse cx="46" cy="50" rx="3.6" ry="2.6" fill="#4A3328"/>`:t==="squirrel"?o=`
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
      <ellipse cx="58" cy="82" rx="7" ry="5" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.2"/>`:t==="rabbit"?o=`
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
      <ellipse cx="61" cy="49" rx="4" ry="2.6" fill="#FF9BB0" opacity="0.55"/>`:t==="frog"?o=`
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
      <ellipse cx="59" cy="55" rx="3" ry="2" fill="#FF9BB0" opacity="0.45"/>`:t==="duck"?o=`
      <path d="M66 64 Q80 54 79 70 Z" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.3"/>
      <ellipse cx="44" cy="68" rx="26" ry="23" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.6"/>
      <path d="M26 60 Q42 56 56 68 Q42 77 28 71 Z" fill="${i.dark}" opacity="0.35"/>
      <ellipse cx="35" cy="88" rx="9" ry="5" fill="#F5A623" stroke="#CE7018" stroke-width="1.2"/>
      <ellipse cx="57" cy="88" rx="9" ry="5" fill="#F5A623" stroke="#CE7018" stroke-width="1.2"/>
      <circle cx="46" cy="38" r="19" fill="url(#${r})" stroke="${i.dark}" stroke-width="1.6"/>
      <path d="M28 42 Q46 34 64 42 Q60 52 46 52 Q32 52 28 42 Z" fill="#FF9F45" stroke="#D97B1A" stroke-width="1.4"/>
      <path d="M32 46 Q46 42 60 46" fill="none" stroke="#E08B2E" stroke-width="1.3"/>
      <ellipse cx="39" cy="35" rx="2.8" ry="3.4" fill="#3D3230"/><circle cx="40" cy="34" r="1" fill="#fff"/>
      <ellipse cx="53" cy="35" rx="2.8" ry="3.4" fill="#3D3230"/><circle cx="54" cy="34" r="1" fill="#fff"/>`:o=`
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
      <path d="M40 88 L40 93 M52 88 L52 93" stroke="#F5A623" stroke-width="2.4" stroke-linecap="round"/>`;const a=e==="star"?`<path d="M82 8 L86 16 L95 17 L88 23 L90 32 L82 27 L74 32 L76 23 L69 17 L78 16 Z" fill="#FFD447" stroke="#E9A825" stroke-width="1.6" stroke-linejoin="round"/>
       <path d="M78 16 L82 12 L86 16" fill="none" stroke="#FFF3B0" stroke-width="2.2" stroke-linecap="round"/>`:`<path d="M82 52 L82 32" stroke="#4E9E3C" stroke-width="2.6" stroke-linecap="round"/>
       <path d="M82 44 Q74 40 72 46 Q78 49 82 44 Z" fill="#69B84F"/>
       <g fill="#FF8FA3"><ellipse cx="82" cy="24" rx="5" ry="8"/><ellipse cx="82" cy="36" rx="5" ry="8"/><ellipse cx="75" cy="30" rx="8" ry="5"/><ellipse cx="89" cy="30" rx="8" ry="5"/></g>
       <circle cx="82" cy="30" r="4" fill="#FFD166"/>`;return T("0 0 96 100",`
    <defs>
      <linearGradient id="${r}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${i.body}"/><stop offset="100%" stop-color="${i.dark}"/>
      </linearGradient>
      <filter id="${n}" x="-30%" y="-30%" width="160%" height="170%">
        <feDropShadow dx="0" dy="3" stdDeviation="2.4" flood-color="#2E6240" flood-opacity="0.25"/>
      </filter>
    </defs>
    <ellipse cx="46" cy="94" rx="27" ry="4" fill="#3D6B4A" opacity="0.18"/>
    <g filter="url(#${n})">${o}</g>
    ${a}
  `,"animal-svg")}function Qs(t="snow",e=null){const s=rt(t),i=e?bt(e):null,r=i?.color??s.fur,n=i?.dark??s.furShade,o=st("eatBody");return T("0 0 200 180",`
    <defs>
      <linearGradient id="${o}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${r}"/><stop offset="100%" stop-color="${n}"/>
      </linearGradient>
    </defs>
    <ellipse cx="100" cy="170" rx="52" ry="8" fill="#3D6B4A" opacity="0.18"/>
    <g class="eat-rabbit" transform="translate(30 6)">
      <ellipse cx="70" cy="128" rx="42" ry="40" fill="url(#${o})"/>
      <circle cx="70" cy="82" r="46" fill="url(#${o})"/>
      <g class="eat-ears">
        <ellipse cx="54" cy="24" rx="10" ry="27" transform="rotate(-16 54 24)" fill="${r}" stroke="${n}" stroke-width="2"/>
        <ellipse cx="54" cy="24" rx="4.5" ry="19" transform="rotate(-16 54 24)" fill="${i?.light??s.earInner}"/>
        <ellipse cx="86" cy="24" rx="10" ry="27" transform="rotate(16 86 24)" fill="${r}" stroke="${n}" stroke-width="2"/>
        <ellipse cx="86" cy="24" rx="4.5" ry="19" transform="rotate(16 86 24)" fill="${i?.light??s.earInner}"/>
      </g>
      ${s.spots?Ee(n):""}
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
  `,"rabbit-eating-svg")}const Ds="https://hm.baidu.com/hm.js";let tt="",ie=!1;function Ns(t){const e="".trim();return/^[a-zA-Z0-9]{6,40}$/.test(e)?(tt=e,!0):(tt="",!1)}function Zt(){if(typeof window>"u")return null;const t=window;return Array.isArray(t._hmt)||(t._hmt=[]),t._hmt}function Rs(){if(!tt||ie||typeof document>"u")return;ie=!0,Zt();const t=document.createElement("script");t.async=!0,t.src=`${Ds}?${tt}`,document.head.appendChild(t)}function N(t){tt&&Zt()?.push(["_trackPageview",t])}function Z(t,e,s,i){if(!tt)return;const r=Zt();if(!r)return;const n=["_trackEvent",t,e];s!==void 0&&n.push(s),i!==void 0&&n.push(i),r.push(n)}function Is(t){return t===1?5:t===2||t===7?10:t>=3&&t<=8?20:t===9?30:t===10||t===12||t===18?50:t===11||t===13||t===15||t===17?100:t===14?40:t===16?150:t===19?100:200}function Os(t,e,s=20){const i=Math.max(s,t),r=[],n=[1,-1,2,-2,3,-3,4,-4,5,-5,6,-6];for(const a of n){const l=t+a;l>=1&&l<=i&&!r.includes(l)&&r.push(l)}const o=Wt(e,r).slice(0,3);for(let a=1;a<=i&&o.length<3;a+=1)a!==t&&!o.includes(a)&&o.push(a);return Wt(e,[t,...o.slice(0,3)])}function qs(t){const{operandA:e,operandB:s,operator:i,operandC:r,operator2:n,intermediate:o,firstStepExpression:a,secondStepExpression:l,answer:c,knowledgePoint:u}=t;if(u==="mulAddSub100"||u==="mulDiv"||u==="mixSimple"||u==="mix200"){const p=o??0,f=a??`${e} ${i} ${s}`,m=l??`${p} ${n??"+"} ${r??1}`;return{title:"先算乘除小帮手",steps:[`先算乘除：${f} = ${p}`,`再算第二步：${m} = ${c}`],visual:{type:"chain",chain:{steps:[{expression:f,result:p},{expression:m,result:c}]}}}}if(u==="mul6"||u==="mul10")return{title:"乘法小帮手",steps:[`${e} × ${s} 就是 ${s} 个 ${e} 相加`,`一共有 ${c}`],visual:{type:"decompose",parts:[{value:e,label:"每份的数量"},{value:s,label:"有这样的几份"},{value:c,label:"合起来一共"}]}};if(u==="div100")return{title:"除法小帮手",steps:[`${e} ÷ ${s} 就是想：${s} 乘几等于 ${e}`,`因为 ${s} × ${c} = ${e}，所以商是 ${c}`],visual:{type:"decompose",parts:[{value:e,label:"要分的总数"},{value:s,label:"平均分成几份"},{value:c,label:"每份的数量"}]}};if(u==="chain10"||u==="chain20"||u==="chain40"||u==="chain100"){const p=o??(i==="+"?e+s:e-s),f=r??1,m=n??"+";return{title:"一步一步算小帮手",steps:[`先算前两个数：${e} ${i} ${s} = ${p}`,`再算 ${p} ${m} ${f} = ${c}`],visual:{type:"chain",chain:{steps:[{expression:`${e} ${i} ${s}`,result:p},{expression:`${p} ${m} ${f}`,result:c}]}}}}if(u==="add20Carry"){const p=e-e%10+10,f=p-e,m=s-f,k=m===0?`正好凑成 ${c}，答案就是 ${c}`:`${p} 再加剩下的 ${m}，就是 ${c}`;return{title:"凑十法小帮手",steps:[`先把 ${e} 凑成 ${p}，需要从 ${s} 里拿出 ${f} 个`,`${e} 加 ${f} 正好是 ${p}`,k],visual:{type:"tenFrame",frames:{first:e,second:s,label:"先看十位框，再从第二个框里挪一些过来"}}}}if(u==="sub20Borrow"){const p=e-10,f=10-s;return{title:"退位减法小帮手",steps:[`把 ${e} 分成 10 和 ${p}`,`先从 10 里拿走 ${s}，还剩 ${f}`,`${f} 再加 ${p}，就是 ${c}`],visual:{type:"tenFrame",frames:{first:10,second:p,takeAway:s,label:"从满的十格框里拿走要减的数"}}}}if(i==="+")return{title:"数一数小帮手",steps:[`左边有 ${e} 个，右边有 ${s} 个`,"把它们合在一起数一数",`一共是 ${c} 个`],visual:{type:"objects",groups:[{count:e,label:`第一部分 ${e} 个`,tone:"apple"},{count:s,label:`第二部分 ${s} 个`,tone:"ball"}]}};if(u==="sub20NoBorrow"){const p=e%10;return{title:"拆一拆小帮手",steps:[`${e} 的个位是 ${p}，${p} 够减 ${s}`,`十位保持不变，个位用 ${p} 减 ${s}`,`结果是 ${c}`],visual:{type:"decompose",parts:[{value:e,label:"原来的数"},{value:s,label:"拿走的数"},{value:c,label:"剩下的数"}]}}}return{title:"拿走小帮手",steps:[`原来有 ${e} 个`,`拿走 ${s} 个`,`还剩 ${c} 个`],visual:{type:"objects",groups:[{count:e,label:`原来有 ${e} 个`,tone:"carrot"},{count:s,label:`拿走 ${s} 个`,tone:"apple"}]}}}let re=0;function Ps(t){if(t.operandC!==void 0&&t.operator2){const e=[t.operandA,t.operandB,t.operandC];return t.operator==="+"&&t.operator2==="+"?`++${e.slice().sort((s,i)=>s-i).join("-")}`:`${t.operator}${t.operator2}${e.join("-")}`}if(t.operator==="+"||t.operator==="×"){const e=[t.operandA,t.operandB].sort((s,i)=>s-i);return`${t.operator}${e[0]}-${e[1]}`}return`${t.operator}${t.operandA}-${t.operandB}`}function Rt(t,e=E){const s=ge(t,e),i=s.operandC!==void 0&&s.operator2!==void 0,r=i?Y(s.a,s.operator,s.b,s.operator2,s.operandC):null,n=s.intermediate??r?.firstResult??(s.operator==="+"?s.a+s.b:s.operator==="×"?s.a*s.b:s.a-s.b),o=s.answer??r?.answer??n,a=Os(o,e,Is(t)),l=qs({operandA:s.a,operandB:s.b,operator:s.operator,operandC:s.operandC,operator2:s.operator2,intermediate:n,firstStepExpression:s.firstStepExpression??r?.firstExpression,secondStepExpression:s.secondStepExpression??r?.secondExpression,knowledgePoint:s.knowledgePoint,answer:o});re+=1;const c=i?`${s.a} ${s.operator} ${s.b} ${s.operator2} ${s.operandC}`:`${s.a} ${s.operator} ${s.b}`;return{id:`q${re}`,operandA:s.a,operandB:s.b,operator:s.operator,operandC:s.operandC,operator2:s.operator2,intermediate:i?n:void 0,expression:c,answer:o,options:a,difficulty:t,knowledgePoint:s.knowledgePoint,hint:l}}function _s(t,e={}){const s=e.count??5,i=e.rng??E,r=new Set,n=[];for(let o=0;o<s;o+=1){let a;for(let l=0;l<300;l+=1){const c=Rt(t,i),u=Ps(c);if(!r.has(u)){a=c,r.add(u);break}l===299&&(a=c)}a&&n.push(a)}return n}const Zs={add10:2,sub10:2,add20NoCarry:3,sub20NoBorrow:3,add20Carry:4,sub20Borrow:5,chain10:7,chain20:8,add30:9,sub30:9,add50:10,sub50:10,add100:11,sub100:11,chain40:12,chain100:13,mul6:14,mul10:15,mulAddSub100:16,div100:17,mulDiv:18,mixSimple:19,mix200:20};function js(t,e){const s=Zs[t],i=E,r=[];let n=0;for(;r.length<e&&n<4e3;){n+=1;const o=Rt(s,i);o.knowledgePoint===t&&!r.some(a=>a.expression===o.expression)&&r.push(o)}for(;r.length<e;)r.push(Rt(s,i));return r}class Us{constructor(){d(this,"handlers",new Map)}on(e,s){const i=this.handlers.get(e)??new Set;return i.add(s),this.handlers.set(e,i),()=>{i.delete(s)}}emit(e,s){const i=this.handlers.get(e);if(i)for(const r of i)r(s)}clear(){this.handlers.clear()}}const Hs={MENU:["LEVEL_SELECT","REPORT","CHEST_OPEN","WARDROBE","STYLE_SELECT","FRUIT_SHOP"],LEVEL_SELECT:["MENU","QUESTION","REPORT"],QUESTION:["WRONG_FEEDBACK","TIMEOUT_FEEDBACK","HINT","CORRECT_ANIMATION","PAUSED","MENU","LEVEL_SELECT","RESULT"],WRONG_FEEDBACK:["QUESTION","HINT","QUESTION_SKIPPED","MENU","LEVEL_SELECT","PAUSED"],QUESTION_SKIPPED:["QUESTION","REWARD_COMMIT","MENU","LEVEL_SELECT"],TIMEOUT_FEEDBACK:["QUESTION","REWARD_COMMIT","MENU","LEVEL_SELECT"],HINT:["QUESTION","CORRECT_ANIMATION","QUESTION_SKIPPED","MENU","LEVEL_SELECT","PAUSED"],CORRECT_ANIMATION:["QUESTION","REWARD_COMMIT","MENU"],PAUSED:["QUESTION","MENU"],REWARD_COMMIT:["RESULT","MENU"],RESULT:["QUESTION","LEVEL_SELECT","MENU","REPORT","CHEST_OPEN"],CHEST_OPEN:["RESULT","MENU"],WARDROBE:["MENU"],STYLE_SELECT:["MENU"],FRUIT_SHOP:["FRUIT_EATING","MENU"],FRUIT_EATING:["FRUIT_SHOP","MENU"],REPORT:["MENU","LEVEL_SELECT","QUESTION"]};class Vs{constructor(e="MENU"){d(this,"current");d(this,"listeners",new Set);d(this,"timers",new Set);this.current=e}get state(){return this.current}canTransition(e){return Hs[this.current].includes(e)}transition(e){if(e===this.current)return!0;if(!this.canTransition(e))return!1;const s=this.current;this.clearTimers(),this.current=e;for(const i of this.listeners)i(e,s);return!0}onTransition(e){return this.listeners.add(e),()=>this.listeners.delete(e)}schedule(e,s){const i=window.setTimeout(()=>{this.timers.delete(i),e()},s);return this.timers.add(i),i}cancel(e){window.clearTimeout(e),this.timers.delete(e)}clearTimers(){for(const e of this.timers)window.clearTimeout(e);this.timers.clear()}dispose(){this.clearTimers(),this.listeners.clear()}}class Ws{constructor(e,s,i){d(this,"container");d(this,"stoneCount");d(this,"reducedMotion");d(this,"outfit");d(this,"style");d(this,"tint");d(this,"cheeringAnimals");d(this,"rabbitEl",null);d(this,"chestEl",null);d(this,"animalsEl",null);d(this,"particles",[]);d(this,"currentStep",0);this.container=e,this.stoneCount=s,this.reducedMotion=i.reducedMotion,this.outfit=i.outfit,this.style=i.style,this.tint=i.tint,this.cheeringAnimals=i.cheeringAnimals,this.render()}layoutAnimals(){if(!this.animalsEl)return;const e=Array.from(this.animalsEl.querySelectorAll(".scene-animal")),s=e.length>3;e.forEach((i,r)=>{s?(i.style.left=`${2+r%10*9.4+(r>=10?4.7:0)}%`,i.style.right="auto",i.style.bottom=`${r<10?3:16}%`,i.style.width="clamp(24px, 2.8vw, 38px)",i.style.animationDelay=`${r%5*.2}s`):(i.style.left="",i.style.right="",i.style.bottom="",i.style.width="",i.style.animationDelay="")})}stoneLeft(e){return 18+e/(this.stoneCount+1)*64}background(){return`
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
    `}render(){const e=Array.from({length:this.stoneCount},(i,r)=>`<div class="scene-stone stone-${r}" style="left:${this.stoneLeft(r+1)}%">${As(r)}</div>`).join(""),s=this.cheeringAnimals.map((i,r)=>`
      <div class="scene-animal animal-slot-${r}">${ft(i,r%2===0?"flower":"star")}</div>
    `).join("");this.container.innerHTML=`
      ${this.background()}
      <div class="scene-trees scene-trees-left">${["0","1","2"].map(i=>`<div class="tree-slot">${K(Number(i))}</div>`).join("")}</div>
      <div class="scene-trees scene-trees-right">${["1","0","2"].map(i=>`<div class="tree-slot">${K(Number(i))}</div>`).join("")}</div>
      <div class="scene-flowers">${["#FF8FA3","#FFD166","#B388FF","#FF8FA3"].map(i=>`<div class="flower-slot">${ut(i)}</div>`).join("")}</div>
      <div class="scene-animals">${s}</div>
      ${e}
      <div class="scene-chest">${X(!1)}</div>
      <div class="scene-rabbit" style="left:7%">${J("idle",this.outfit,this.style,this.tint)}</div>
    `,this.rabbitEl=this.container.querySelector(".scene-rabbit"),this.chestEl=this.container.querySelector(".scene-chest"),this.animalsEl=this.container.querySelector(".scene-animals"),this.layoutAnimals(),this.container.classList.toggle("reduced-motion",this.reducedMotion)}setRabbitMood(e){this.rabbitEl&&(this.rabbitEl.innerHTML=J(e,this.outfit,this.style,this.tint))}addAnimal(e){if(!this.animalsEl)return;const s=Array.from(this.animalsEl.querySelectorAll(".scene-animal"));s.length>=z&&s[0].remove();const i=document.createElement("div");i.className="scene-animal is-entering",i.innerHTML=ft(e,"star"),i.addEventListener("animationend",()=>i.classList.remove("is-entering"),{once:!0}),this.animalsEl.appendChild(i),this.layoutAnimals()}async jumpTo(e){const s=this.rabbitEl;if(!s)return;const i=e===this.stoneCount+1?88:this.stoneLeft(e),r=this.currentStep===0?7:this.currentStep===this.stoneCount+1?88:this.stoneLeft(this.currentStep),n=(i-r)/100*this.container.clientWidth;if(this.currentStep=e,this.reducedMotion||Math.abs(n)<2){s.style.left=`${i}%`;return}this.setRabbitMood("jump");const o=[{transform:"translate(0, 0) rotate(0deg)"},{transform:`translate(${n*.35}px, -72px) rotate(-8deg)`,offset:.3},{transform:`translate(${n*.55}px, -96px) rotate(0deg)`,offset:.52},{transform:`translate(${n*.8}px, -62px) rotate(8deg)`,offset:.78},{transform:`translate(${n}px, 0) rotate(0deg)`}];await s.animate(o,{duration:700,easing:"ease-in-out"}).finished.catch(()=>{}),s.style.left=`${i}%`,this.setRabbitMood("idle")}openChest(){this.chestEl&&(this.chestEl.innerHTML=X(!0),this.chestEl.classList.add("is-open"))}celebrate(){const e=this.reducedMotion?6:22;for(let s=0;s<e;s+=1){const i=document.createElement("div");i.className="celebration-particle",i.innerHTML=v(!0),i.style.left=`${60+Math.random()*32}%`,i.style.top=`${30+Math.random()*28}%`,i.style.setProperty("--dx",`${(Math.random()-.5)*320}px`),i.style.setProperty("--dy",`${-80-Math.random()*160}px`),i.style.animationDelay=`${Math.random()*.35}s`,this.container.appendChild(i),this.particles.push(i)}}dispose(){for(const e of this.particles)e.remove();this.particles=[],this.rabbitEl&&this.rabbitEl.getAnimations().forEach(e=>e.cancel()),this.rabbitEl=null,this.chestEl=null,this.animalsEl=null}}function Gs(t){if(!t.available)return"";if(t.signedIn){const e=t.profile?.nickname??"玩家",s=e.trim().slice(0,1)||"玩";return`
      <button class="auth-chip is-signed-in" type="button" data-action="account" title="家长账号">
        ${t.profile?.avatarUrl?`<img class="auth-avatar" src="${t.profile.avatarUrl}" alt="" referrerpolicy="no-referrer">`:`<span class="auth-avatar auth-avatar-fallback">${s}</span>`}
        <span class="auth-name">${Ks(e)}</span>
        <span class="auth-cloud" aria-label="进度已存云端">☁</span>
      </button>`}return`
    <button class="auth-chip" type="button" data-action="sign-in" title="家长微信扫码登录，进度存云端">
      <span class="auth-wechat" aria-hidden="true">微</span>
      <span class="auth-name">微信登录</span>
    </button>`}function Ks(t){return t.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]??e)}function Ys(t,e){const s=`云端进度：${t||"时间未知"}
本机进度：${e||"时间未知"}`;return window.confirm(`检测到这台设备和云端都有学习进度，要用哪一份？

${s}

点「确定」用云端进度覆盖本机，点「取消」进入下一步选择。`)?"use-cloud":window.confirm(`要用本机进度覆盖云端吗？

点「确定」上传本机进度，点「取消」这次先不合并。`)?"use-local":"cancel"}function ne(t){if(!t)return"";const e=new Date(`${t}T00:00:00`);return Number.isNaN(e.getTime())?t:`${e.getFullYear()}年${e.getMonth()+1}月${e.getDate()}日`}const zs="V1.19.0";function Js(t,e,s={}){const i=document.createElement("section");i.className="page page-menu";const r=t.completedLevels.length,n=G(t.totalCarrots),o=qt(t.totalCarrots);return i.innerHTML=`
    <div class="menu-scene">
      <div class="menu-sky">
        <div class="menu-sun"></div>
        <div class="menu-cloud menu-cloud-one"></div>
        <div class="menu-cloud menu-cloud-two"></div>
      </div>
      <div class="menu-hills"></div>
      <div class="menu-ground"></div>
      <div class="menu-trees menu-trees-left">${K(0)}${K(2)}</div>
      <div class="menu-trees menu-trees-right">${K(1)}${K(0)}</div>
      <div class="menu-flowers">${ut("#FF8FA3")}${ut("#FFD166")}${ut("#B388FF")}</div>
    </div>

    <header class="menu-topbar safe-top">
      <div class="menu-counters">
        <div class="coin-counter">${R()}<span id="menu-coins">${t.totalCoins}</span><span class="coin-label">金币</span></div>
        <div class="carrot-counter">${wt()}<span id="menu-carrots">${t.totalCarrots}</span><span class="coin-label">胡萝卜</span></div>
      </div>
      <div class="menu-topbar-right">
        ${s.auth?Gs(s.auth):""}
        <button class="icon-btn sound-toggle" type="button" aria-label="切换音效" title="切换音效">
          <span class="sound-icon">${t.soundEnabled?"♪":"×"}</span>
          <span class="sound-label">${t.soundEnabled?"音效开":"音效关"}</span>
        </button>
      </div>
    </header>
    <div class="menu-version" id="menu-version">${zs}</div>

    <div class="menu-content">
      ${s.backupReminder?`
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
        <div class="logo-badge">${v(!0)}<span>数学小游戏</span></div>
        <h1 class="game-logo">数字探险岛</h1>
        <p class="game-subtitle">数字过河</p>
        <p class="menu-desc">答对题目，帮小兔子跳过河流，找到对岸的宝箱！</p>
      </div>
      <div class="menu-mascot" id="menu-mascot">${J("happy",t.outfit,t.rabbitStyle,t.rabbitTint)}</div>
      <div class="menu-smart-chip">
        <span>聪明值 ${t.eatenFruitCount} · ${pt(t.eatenFruitCount)}</span>
        <span>水果图鉴 ${Fe(t)}/6 · 动物朋友 ${t.unlockedAnimals.length}/8</span>
        <span class="streak-chip">连对 ${t.correctStreak}/${H(t.currentDifficulty)} · 答对攒够就认识新朋友</span>
      </div>
      <button class="chest-badge ${n>0?"is-ready":""}" id="menu-chest" type="button" data-action="open-chest" ${n>0?"":"disabled"}>
        <span class="chest-badge-icon">${X(n>0)}</span>
        <span class="chest-badge-text">
          <span class="chest-badge-title">皮肤宝箱 <strong id="menu-chest-count">${n}</strong> 个</span>
          <small>${n>0?"点这里打开，挑一件饰品":`再攒 ${o} 根胡萝卜得宝箱`}</small>
        </span>
      </button>
      <div class="menu-actions">
        <button class="btn btn-primary btn-start" type="button" data-action="start">开始游戏</button>
        <button class="btn btn-secondary" type="button" data-action="level">选择关卡</button>
        <button class="btn btn-secondary" type="button" data-action="practice">专项练习</button>
        <button class="btn btn-secondary" type="button" data-action="style">换造型</button>
        <button class="btn btn-secondary" type="button" data-action="wardrobe">我的装扮</button>
        <button class="btn btn-fruit" type="button" data-action="fruit-shop">水果铺 ${R()}</button>
        <button class="btn btn-ghost" type="button" data-action="report">学习记录</button>
        <button class="btn btn-file" type="button" data-action="restore-file">从文件恢复存档</button>
      </div>
      <div class="menu-progress">已经完成 <strong>${r}</strong> 个关卡，继续加油！</div>
    </div>
  `,i.querySelector('[data-action="start"]')?.addEventListener("click",e.onStart),i.querySelector('[data-action="level"]')?.addEventListener("click",e.onLevelSelect),i.querySelector('[data-action="practice"]')?.addEventListener("click",e.onPractice),i.querySelector('[data-action="report"]')?.addEventListener("click",e.onReport),i.querySelector('[data-action="open-chest"]')?.addEventListener("click",e.onOpenChest),i.querySelector('[data-action="wardrobe"]')?.addEventListener("click",e.onOpenWardrobe),i.querySelector('[data-action="style"]')?.addEventListener("click",e.onOpenStyle),i.querySelector('[data-action="fruit-shop"]')?.addEventListener("click",e.onOpenFruitShop),i.querySelector('[data-action="restore-file"]')?.addEventListener("click",e.onRestoreFile),i.querySelector('[data-action="backup-file"]')?.addEventListener("click",e.onBackupFile),i.querySelector('[data-action="snooze-backup"]')?.addEventListener("click",e.onSnoozeBackup),i.querySelector('[data-action="sign-in"]')?.addEventListener("click",e.onSignIn),i.querySelector('[data-action="account"]')?.addEventListener("click",e.onAccount),i.querySelector(".sound-toggle")?.addEventListener("click",e.onToggleSound),i}function Xs(t,e){const s=t.querySelector("#menu-coins");s&&(s.textContent=String(e))}function ti(t,e){const s=t.querySelector("#menu-carrots");s&&(s.textContent=String(e.totalCarrots));const i=G(e.totalCarrots),r=t.querySelector("#menu-chest-count");r&&(r.textContent=String(i));const n=t.querySelector("#menu-chest");if(n){n.disabled=i<=0,n.classList.toggle("is-ready",i>0);const o=n.querySelector("small"),a=qt(e.totalCarrots);o&&(o.textContent=i>0?"点这里打开，挑一件饰品":`再攒 ${a} 根胡萝卜得宝箱`)}}function mt(t,e){return e<=0?0:Math.round(t/e*100)}function ei(t,e){const s=mt(t,e);return s>=90?3:s>=70?2:1}const gt=["add10","sub10","add20NoCarry","sub20NoBorrow","add20Carry","sub20Borrow","chain10","chain20","add30","sub30","add50","sub50","add100","sub100","chain40","chain100","mul6","mul10","mulAddSub100","div100","mulDiv","mixSimple","mix200"];function jt(t,e){return`${t}-${e}`}function si(t,e,s){return!t.completedLevels.includes(jt(e,s))}const Ae=5,Te=3;function ii(t,e){return t*Te+(e?Ae:0)}const ri=7,ni=2,oi=1,dt={"1-2":{fastMax:2.5,normalMax:5},"3-4":{fastMax:3.5,normalMax:7},"5-6":{fastMax:5,normalMax:10},"7-8":{fastMax:9,normalMax:16}},ai={1:{relaxed:{min:1,max:1},normal:{min:1,max:2},fast:{min:2,max:2}},2:{relaxed:{min:1,max:2},normal:{min:2,max:2},fast:{min:2,max:3}},3:{relaxed:{min:2,max:3},normal:{min:3,max:3},fast:{min:3,max:4}},4:{relaxed:{min:3,max:4},normal:{min:4,max:5},fast:{min:5,max:6}},5:{relaxed:{min:4,max:5},normal:{min:5,max:6},fast:{min:6,max:7}},6:{relaxed:{min:5,max:7},normal:{min:7,max:9},fast:{min:9,max:10}},7:{relaxed:{min:8,max:10},normal:{min:10,max:12},fast:{min:12,max:13}},8:{relaxed:{min:10,max:12},normal:{min:12,max:14},fast:{min:14,max:15}}},Be=Object.fromEntries([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20].map(t=>[t,ai[kt(t)]])),li={relaxed:"从容档",normal:"普通档",fast:"快速档"};function ci(t){const e=kt(t);return e<=2?dt["1-2"]:e<=4?dt["3-4"]:e<=6?dt["5-6"]:dt["7-8"]}function di(t,e){const s=ci(t),i=Number.isFinite(e)?Math.max(0,e):1/0;return i<s.fastMax?"fast":i<s.normalMax?"normal":"relaxed"}function ui(t,e,s,i=E,r=0){const n=Math.max(1,s),o=Math.max(0,e)/1e3,a=o/n,l=di(t,a),c=Be[t][l],u=i.next(),p=Number.isFinite(u)?Math.min(Math.max(u,0),.999999):0,f=c.min+Math.floor(p*(c.max-c.min+1)),m=Math.min(15,Math.max(1,f)),k=Math.max(0,Math.floor(r)),b=Math.min(k*oi,m-1);return{count:m-b,level:t,speedTier:l,rewardSeconds:Math.round(a*10)/10,totalActiveAnswerSeconds:Math.round(o*10)/10,questionCount:n,range:c,baseCount:m,wrongPenalty:b}}function hi(t=E,e=Date.now()){const s=Math.floor(t.next()*1e6).toString(36);return`${e.toString(36)}-${s}`}function pi(t,e,s,i,r,n,o,a=E,l,c,u=0,p=0){const f=i.filter($=>$.firstTryCorrect).length,m=si(t,e,s),k=l??i.length,b=c??f,w=k===0?0:Math.round(b/k*100),x=Math.max(0,Math.floor(u)),y=Math.max(x,Math.max(0,Math.floor(p))),g=ui(e,n,o,a,y),B=i.filter($=>!$.timedOut&&!$.skipped),M=B.length*Te,A=Math.min(y*ni,M),I={challengeId:r,algorithmVersion:ri,level:e,totalActiveAnswerSeconds:g.totalActiveAnswerSeconds,questionCount:o,rewardSeconds:g.rewardSeconds,speedTier:g.speedTier,rangeMin:g.range.min,rangeMax:g.range.max,carrots:g.count,wrongPenalty:g.wrongPenalty,coinPenalty:A};return{challengeId:r,stars:ei(b,k),coinsEarned:ii(B.length,m)-A,firstCompletion:m,accuracy:w,carrots:g,snapshot:I,coinPenalty:A,wrongSkipped:x,wrongAnswered:y}}function oe(t,e){if(t.totalQuestions+=1,e.firstTryCorrect)t.totalFirstTryCorrect+=1;else{t.totalWrong+=Math.max(1,e.wrongCount);const i=t.wrongBook.find(r=>r.expression===e.expression);t.wrongBook=t.wrongBook.filter(r=>r.expression!==e.expression),t.wrongBook.unshift({expression:e.expression,answer:e.answer,...typeof i?.wrongAnswer=="number"&&Number.isFinite(i.wrongAnswer)?{wrongAnswer:i.wrongAnswer}:{},knowledgePoint:e.knowledgePoint,timestamp:e.timestamp}),t.wrongBook=t.wrongBook.slice(0,30)}const s=t.knowledgeStats[e.knowledgePoint];s.total+=1,e.firstTryCorrect&&(s.firstTryCorrect+=1),t.lastStudyDate=new Date().toISOString().slice(0,10)}function fi(t,e,s,i,r,n){const o=t.rewardSnapshots.find(l=>l.challengeId===i.challengeId);if(o)return{applied:!1,summary:{...i,snapshot:o,carrots:{...i.carrots,count:o.carrots}}};const a=jt(e,s);return t.completedLevels.includes(a)||t.completedLevels.push(a),t.bestStars[a]=Math.max(t.bestStars[a]??0,i.stars),t.totalCoins+=i.firstCompletion?Ae:0,t.totalCoins=Math.max(0,t.totalCoins-i.coinPenalty),t.totalCarrots+=i.carrots.count,t.lifetimeCarrots+=i.carrots.count,t.totalActiveAnswerMs+=Math.max(0,r),t.validSubmissionCount+=Math.max(0,n),t.lastChallengeId=i.challengeId,t.rewardSnapshots.unshift(i.snapshot),t.rewardSnapshots=t.rewardSnapshots.slice(0,20),t.lastStudyDate=new Date().toISOString().slice(0,10),{applied:!0,summary:i}}function mi(t){return t.validSubmissionCount<=0?0:Math.round(t.totalActiveAnswerMs/1e3/t.validSubmissionCount*10)/10}function At(t){const e=Object.values(Be[t]);return{min:Math.min(...e.map(s=>s.min)),max:Math.max(...e.map(s=>s.max))}}function yi(t){return[0,1,2].map(e=>v(e<t)).join("")}function ki(t,e,s){const i=document.createElement("section");i.className="page page-levels";const r=be(e),n=Array.from({length:ke},(o,a)=>{const l=a+1,c=jt(e,l),u=t.bestStars[c]??0;return`
      <button class="stage-card ${u>0?"is-done":""}" type="button" data-stage="${l}" aria-label="${r.shortName}第 ${l} 关">
        <span class="stage-number">${l}</span>
        <span class="stage-stars">${yi(u)}</span>
      </button>`}).join("");i.innerHTML=`
    <header class="page-header">
      <button class="back-btn" type="button" data-action="back">← 返回主页</button>
      <h2>选择关卡</h2>
      <div class="header-coins">${r.shortName}</div>
    </header>
    <div class="level-body">
      <div class="difficulty-tabs" role="tablist" aria-label="难度等级">
        ${ye.map(o=>`
          <button class="difficulty-tab ${o.level===e?"is-active":""}" type="button" role="tab" data-level="${o.level}" aria-selected="${o.level===e}">
            <span class="difficulty-badge">第 ${o.level} 级</span>
            <span class="difficulty-name">${o.shortName}</span>
            <span class="difficulty-reward">胡萝卜 ${At(o.level).min}～${At(o.level).max} 根</span>
            <span class="difficulty-streak">连对 ${H(o.level)} 题认识新朋友</span>
          </button>`).join("")}
      </div>
      <div class="difficulty-detail">
        <h3>${r.name}</h3>
        <p>${r.description}</p>
        <span class="example-pill">例如 ${r.example}</span>
        <span class="reward-pill">单关最高 ${At(e).max} 根胡萝卜 · 题目越难奖励越多</span>
      </div>
      <div class="question-count-picker" role="group" aria-label="每关题量">
        <span class="question-count-label">每关题量</span>
        <button class="count-option ${t.questionCount===5?"is-active":""}" type="button" data-count="5" aria-pressed="${t.questionCount===5}">5 题</button>
        <button class="count-option ${t.questionCount===10?"is-active":""}" type="button" data-count="10" aria-pressed="${t.questionCount===10}">10 题</button>
      </div>
      <div class="question-count-picker timer-picker" role="group" aria-label="每题倒计时">
        <span class="question-count-label">答题倒计时</span>
        <button class="count-option ${t.timerEnabled?"":"is-active"}" type="button" data-timer="off" aria-pressed="${!t.timerEnabled}">不限时</button>
        <button class="count-option ${t.timerEnabled?"is-active":""}" type="button" data-timer="on" aria-pressed="${t.timerEnabled}">开启</button>
      </div>
      <div class="stage-grid">${n}</div>
      <p class="level-tip">可以自由选择难度，不需要从第一级开始</p>
    </div>
  `,i.querySelector('[data-action="back"]')?.addEventListener("click",s.onBack);for(const o of i.querySelectorAll(".difficulty-tab"))o.addEventListener("click",()=>s.onDifficulty(Number(o.dataset.level)));for(const o of i.querySelectorAll(".stage-card"))o.addEventListener("click",()=>s.onStage(e,Number(o.dataset.stage)));for(const o of i.querySelectorAll(".count-option[data-count]"))o.addEventListener("click",()=>s.onQuestionCount(Number(o.dataset.count)));for(const o of i.querySelectorAll(".count-option[data-timer]"))o.addEventListener("click",()=>s.onTimerToggle(o.dataset.timer==="on"));return i}const bi={apple:Le,ball:Ts,carrot:wt};function wi(t){const e=t.visual;if(e.type==="chain"&&e.chain)return`<div class="hint-chain">${e.chain.steps.map((s,i)=>`
      <div class="hint-chain-step">
        <span class="hint-chain-label">第 ${i+1} 步</span>
        <span class="hint-chain-expression">${s.expression} =</span>
        <strong class="hint-chain-result">${s.result}</strong>
      </div>`).join('<div class="hint-chain-arrow">↓</div>')}</div>`;if(e.type==="objects"&&e.groups)return e.groups.map(s=>{const i=bi[s.tone]??Le;return`<div class="hint-group"><div class="hint-objects">${Array.from({length:Math.min(s.count,20)},()=>`<span class="hint-object">${i()}</span>`).join("")||'<span class="hint-empty">0 个</span>'}</div><div class="hint-group-label">${s.label}</div></div>`}).join('<div class="hint-group-divider">+</div>');if(e.type==="tenFrame"&&e.frames){const s=e.frames;return`<div class="hint-ten-frame">${Bs(s.first,s.second,s.takeAway??0,s.label)}</div>`}return e.type==="decompose"&&e.parts?`<div class="hint-parts">${e.parts.map((s,i)=>`
      <div class="hint-part">
        <div class="hint-part-value">${s.value}</div>
        <div class="hint-part-label">${s.label}</div>
      </div>${i<e.parts.length-1?`<div class="hint-part-op">${i===0?"−":"="}</div>`:""}`).join("")}</div>`:""}class gi{constructor(e,s){d(this,"element");d(this,"buttons",[]);d(this,"feedbackEl");d(this,"hintEl");d(this,"timerEl");d(this,"timerFill");d(this,"timerText");d(this,"onTimeout");d(this,"timerId",null);d(this,"timerRemaining",0);d(this,"timerStartedAt",0);d(this,"locked",!1);d(this,"timerEnabled",!0);this.element=document.createElement("div"),this.element.className="question-panel",this.onTimeout=s.onTimeout,this.timerEnabled=s.timerEnabled!==!1,this.element.innerHTML=`
      <div class="question-timer" aria-label="本题倒计时">
        <span class="timer-label">时间</span>
        <span class="timer-track"><span class="timer-fill"></span></span>
        <span class="timer-text"></span>
      </div>
      <div class="question-expression" aria-live="polite">${e.expression} <span class="question-equal">= ?</span></div>
      <div class="answer-grid" role="group" aria-label="候选答案">
        ${e.options.map((l,c)=>`
          <button class="answer-btn" type="button" data-value="${l}" data-index="${c}" aria-label="答案 ${l}">
            <span class="answer-number">${l}</span>
          </button>`).join("")}
      </div>
      <div class="feedback-line" aria-live="polite"></div>
      <div class="hint-area" hidden></div>
    `;const i=this.element.querySelector(".feedback-line"),r=this.element.querySelector(".hint-area"),n=this.element.querySelector(".question-timer"),o=this.element.querySelector(".timer-fill"),a=this.element.querySelector(".timer-text");if(!i||!r||!n||!o||!a)throw new Error("答题面板初始化失败");this.feedbackEl=i,this.hintEl=r,this.timerEl=n,this.timerFill=o,this.timerText=a,this.timerEl.hidden=!this.timerEnabled,this.buttons.push(...Array.from(this.element.querySelectorAll(".answer-btn")));for(const l of this.buttons)l.addEventListener("click",()=>{this.locked||s.onAnswer(Number(l.dataset.value),l)})}startTimer(e){if(this.stopTimer(),!this.timerEnabled)return;const s=Number.isFinite(e)?Math.max(1,Math.floor(e)):5;this.timerRemaining=s*1e3,this.timerStartedAt=performance.now(),this.timerFill.style.setProperty("--timer-duration",`${s}s`),this.timerText.textContent=`${s}s`,this.timerEl.classList.remove("is-timeout"),this.timerEl.classList.add("is-running"),this.timerFill.style.animationPlayState="running",this.timerId=window.setTimeout(()=>{this.timerId=null,this.timerEl.classList.remove("is-running"),this.onTimeout()},this.timerRemaining)}stopTimer(){this.timerId!==null&&window.clearTimeout(this.timerId),this.timerId=null,this.timerRemaining=0,this.timerEl.classList.remove("is-running"),this.timerFill.style.animationPlayState=""}resetTimerVisual(){this.timerEl.classList.remove("is-timeout"),this.timerFill.style.animationPlayState=""}pauseTimer(){this.timerId!==null&&(window.clearTimeout(this.timerId),this.timerId=null,this.timerRemaining=Math.max(0,this.timerRemaining-(performance.now()-this.timerStartedAt)),this.timerText.textContent=`${Math.ceil(this.timerRemaining/1e3)}s`,this.timerFill.style.animationPlayState="paused")}resumeTimer(){this.timerId!==null||this.timerRemaining<=0||(this.timerStartedAt=performance.now(),this.timerFill.style.animationPlayState="running",this.timerId=window.setTimeout(()=>{this.timerId=null,this.timerEl.classList.remove("is-running"),this.onTimeout()},this.timerRemaining))}markTimeout(){this.stopTimer(),this.timerFill.style.animationPlayState="",this.timerEl.classList.add("is-timeout"),this.timerText.textContent="0s",this.feedbackEl.className="feedback-line is-timeout",this.feedbackEl.textContent="时间到啦，这题答对也没有金币，可以继续作答哦"}setLocked(e){this.locked=e;for(const s of this.buttons)s.disabled=e}markCorrect(e){this.stopTimer(),this.timerText.textContent="答对";for(const s of this.buttons)Number(s.dataset.value)===e?s.classList.add("is-correct"):s.classList.add("is-dimmed");this.setLocked(!0),this.feedbackEl.className="feedback-line is-correct",this.feedbackEl.innerHTML=`${R()}<span>答对啦！小兔子向前跳一步</span>`}markWrong(e,s){e.classList.remove("is-shaking"),e.offsetWidth,e.classList.add("is-shaking"),this.feedbackEl.className="feedback-line is-wrong",this.feedbackEl.textContent=s}showHint(e){this.hintEl.hidden=!1,this.hintEl.innerHTML=`
      <div class="hint-card">
        <div class="hint-title">${e.title}</div>
        <div class="hint-visual">${wi(e)}</div>
        <ol class="hint-steps">${e.steps.map(s=>`<li>${s}</li>`).join("")}</ol>
      </div>
    `}clearFeedback(){this.feedbackEl.className="feedback-line",this.feedbackEl.textContent=""}dispose(){this.stopTimer(),this.element.remove()}}function $i(t){const e=Math.max(1,Math.round(t/1e3));return e<60?`${e} 秒`:`${Math.floor(e/60)} 分 ${e%60} 秒`}function vi(t,e,s,i,r,n,o,a,l,c=0,u=0,p=0,f={},m=null,k=0,b=10,w=0,x=0,y=0,g=0,B=0){const M=document.createElement("section"),A=Object.values(f).filter(Boolean),I=A.length>0?A.map(D=>`${D?.label??""}${yt(D?.slot??"hat")}`).join("、"):"",$=s.carrots,xt=be(t)?.shortName??`第 ${t} 级`,Ct=li[$.speedTier],Ft=$.range.min===$.range.max?`${$.range.min} 根`:`${$.range.min}～${$.range.max} 根`,Et=qt(c),ot=t<8?"挑战更高难度，可获得更多胡萝卜":"你已经挑战最高难度啦，真棒！";return M.className="page page-result",M.innerHTML=`
    <div class="result-confetti" aria-hidden="true">
      ${v(!0)}${v(!0)}${v(!0)}${v(!0)}${v(!0)}${v(!0)}
    </div>
    <div class="result-card">
      <div class="result-chest">${X(u>0)}</div>
      <div class="result-heading">
        <h2>过关啦！</h2>
        <p>${e>0?`第 ${t} 级 · 第 ${e} 关`:"专项练习"} 完成</p>
      </div>
      <div class="result-stars" aria-label="获得 ${s.stars} 颗星">
        ${[0,1,2].map(D=>`<span class="result-star ${D<s.stars?"is-earned":""}">${v(D<s.stars)}</span>`).join("")}
      </div>
      <div class="result-reward">
        <span class="reward-coins">${R()}<strong>+${s.coinsEarned}</strong><small>金币</small></span>
        ${s.firstCompletion?'<span class="first-badge">首次通关奖励已发放</span>':""}
      </div>
      <div class="carrot-reward" aria-label="本关获得 ${$.count} 根胡萝卜">
        <div class="carrot-reward-title">本关获得 <strong>${$.count}</strong> 根胡萝卜</div>
        <div class="carrot-row">${Array.from({length:$.count},(D,St)=>`<span class="reward-carrot" style="animation-delay:${(St*.08).toFixed(2)}s">${wt()}</span>`).join("")}</div>
        <div class="carrot-reward-meta"><strong>+${$.count} 根</strong><span>现在有 ${c} 根</span></div>
        <div class="carrot-reward-detail">
          <span>本关难度：${xt}</span>
          <span>速度档：${Ct}（每题约 ${$.rewardSeconds} 秒）</span>
          <span>本档奖励范围：${Ft}</span>
        </div>
        <div class="carrot-reward-guide">${ot}</div>
        ${w>0?`<div class="timeout-note">有 ${w} 题时间到啦，少拿了 ${x} 枚金币，下次再快一点点</div>`:""}
        ${y>0?`<div class="wrong-penalty-note">有 ${y} 题答错了，少拿 ${g} 枚金币和 ${B} 根胡萝卜。下次认真想一想，奖励就更多啦</div>`:""}
      </div>
      ${m?`<div class="new-friend-banner">
        <span class="new-friend-art">${ft(m,"star")}</span>
        <span class="new-friend-text">连对 ${b} 题，认识新朋友啦！<strong>${Pt(m).name}</strong>已经站到河边给你加油啦</span>
      </div>`:`<div class="friend-hint">连对 <strong>${k}/${b}</strong>，再连对 ${Math.max(0,b-k)} 道题就能认识一只新朋友，来河边给你加油啦！</div>`}
      <div class="chest-reward ${p>0?"is-ready":""}" aria-label="皮肤宝箱 ${p} 个待开启">
        <div class="chest-reward-info">
          <span class="chest-reward-icon">${X(p>0)}</span>
          <span class="chest-reward-lines">
            <span class="chest-reward-title">皮肤宝箱 <strong>${p}</strong> 个待开启</span>
            <span class="chest-progress-note">${u>0?`本次攒够胡萝卜，得到 ${u} 个新宝箱！`:`距离下一个皮肤宝箱还差 ${Et} 根`}${A.length>0?` · 已穿戴：${I}`:""}</span>
          </span>
        </div>
        ${p>0?'<button class="btn btn-chest" type="button" data-action="open-chest">打开宝箱挑饰品</button>':""}
      </div>
      <div class="result-stats">
        <div class="stat-item"><span class="stat-value">${i}</span><span class="stat-label">答题数量</span></div>
        <div class="stat-item"><span class="stat-value">${s.accuracy}%</span><span class="stat-label">首次正确率</span></div>
        <div class="stat-item"><span class="stat-value">${r}</span><span class="stat-label">答错次数</span></div>
        <div class="stat-item"><span class="stat-value">${w}</span><span class="stat-label">超时题数</span></div>
        <div class="stat-item"><span class="stat-value">${$i(n)}</span><span class="stat-label">学习时间</span></div>
      </div>
      <p class="result-encourage">真棒！休息一下，再玩一局也很好。</p>
      <div class="result-actions">
        <button class="btn btn-primary" type="button" data-action="next">${l??(o?"下一关":"返回关卡")}</button>
        <button class="btn btn-secondary" type="button" data-action="retry">再玩一次</button>
        <button class="btn btn-ghost" type="button" data-action="home">返回主页</button>
      </div>
    </div>
  `,M.querySelector('[data-action="next"]')?.addEventListener("click",a.onNext),M.querySelector('[data-action="retry"]')?.addEventListener("click",a.onRetry),M.querySelector('[data-action="home"]')?.addEventListener("click",a.onHome),M.querySelector('[data-action="open-chest"]')?.addEventListener("click",a.onOpenChest),M}function xi(t,e,s){const i=document.createElement("section");i.className="page page-chest";const r=t.map((n,o)=>`
    <button class="chest-option chest-option-${n.slot}" type="button" data-index="${o}" data-slot="${n.slot}">
      <span class="chest-option-glow"></span>
      <span class="chest-option-art">${Se(n.slot,n.colorName)}</span>
      <span class="chest-option-name">${n.label}</span>
      <span class="chest-option-slot">${yt(n.slot)}</span>
    </button>
  `).join("");return i.innerHTML=`
    <div class="chest-sky" aria-hidden="true">
      <div class="chest-spark chest-spark-1">${v(!0)}</div>
      <div class="chest-spark chest-spark-2">${v(!0)}</div>
      <div class="chest-spark chest-spark-3">${v(!0)}</div>
    </div>
    <header class="chest-header safe-top">
      <button class="back-btn" type="button" data-action="back">← 稍后再选</button>
      <div class="chest-title">皮肤宝箱</div>
      <div class="chest-count">剩余 ${e} 个</div>
    </header>
    <div class="chest-content">
      <div class="chest-hero">
        <div class="chest-hero-art">${X(!0)}</div>
        <h2>挑一件喜欢的饰品！</h2>
        <p>点一点，饰品就会戴到小兔子身上。选过的部位会自动换新哦。</p>
      </div>
      <div class="chest-options" role="list">${r}</div>
    </div>
  `,i.querySelectorAll(".chest-option").forEach(n=>{n.addEventListener("click",()=>{const o=Number(n.getAttribute("data-index")),a=t[o];a&&s.onChoose(a)})}),i.querySelector('[data-action="back"]')?.addEventListener("click",s.onBack),i}function Ci(t,e){const s=document.createElement("section");s.className="page page-wardrobe";const i=new Set(Object.values(t.outfit).filter(Boolean).map(n=>j(n))),r=t.ownedAccessories.map(n=>{const o=i.has(j(n));return`
      <button class="wardrobe-item ${o?"is-wearing":""}" type="button"
        data-key="${j(n)}" aria-pressed="${o}">
        <span class="wardrobe-item-art">${Se(n.slot,n.colorName)}</span>
        <span class="wardrobe-item-name">${n.label}</span>
        <span class="wardrobe-item-slot">${yt(n.slot)}</span>
        <span class="wardrobe-item-state">${o?"穿着中，点我脱下":"点我穿上"}</span>
      </button>`}).join("");return s.innerHTML=`
    <header class="page-header">
      <button class="back-btn" type="button" data-action="back">← 返回主页</button>
      <h2>我的装扮</h2>
      <div class="header-coins">${t.ownedAccessories.length} 件饰品</div>
    </header>
    <div class="wardrobe-body">
      <div class="wardrobe-preview">
        <div class="wardrobe-rabbit">${J("happy",t.outfit,t.rabbitStyle,t.rabbitTint)}</div>
        <p>这是小兔子现在的样子</p>
      </div>
      <div class="wardrobe-items">
        <h3>已拥有的饰品</h3>
        <p class="wardrobe-tip">点一下穿上，再点一下脱下，随时换装</p>
        ${t.ownedAccessories.length>0?`<div class="wardrobe-grid">${r}</div>`:'<p class="wardrobe-empty">还没有饰品哦，攒满 100 根胡萝卜开皮肤宝箱吧！</p>'}
      </div>
    </div>
  `,s.querySelector('[data-action="back"]')?.addEventListener("click",e.onBack),s.querySelectorAll(".wardrobe-item").forEach(n=>{n.addEventListener("click",()=>{const o=n.getAttribute("data-key"),a=t.ownedAccessories.find(l=>j(l)===o);a&&e.onToggle(a,i.has(j(a)))})}),s}function Fi(t,e){const s=document.createElement("section");s.className="page page-style";const i=P.filter(n=>Mt(t,n.id)).length,r=P.map(n=>{const o=Mt(t,n.id),a=n.id===t.rabbitStyle,l=t.totalCoins>=n.priceCoins,c=t.totalCarrots>=n.priceCarrots;let u;a?u='<span class="style-card-state is-active">正在使用</span>':o?u='<span class="style-card-state">点我换上</span>':u=`<span class="style-card-price">
        <button type="button" class="style-buy-btn ${l?"":"is-poor"}" data-buy="coins" data-style="${n.id}">${R()}${n.priceCoins}</button>
        <button type="button" class="style-buy-btn ${c?"":"is-poor"}" data-buy="carrots" data-style="${n.id}">${wt()}${n.priceCarrots}</button>
      </span>`;const p=n.basic?"":'<span class="style-card-badge">购买款</span>';return`
      <div class="style-card ${a?"is-active":""} ${o?"":"is-locked"}"
        data-style="${n.id}">
        ${p}
        <div class="style-card-art">${J("happy",{},n.id)}</div>
        <div class="style-card-name">${n.name}</div>
        <div class="style-card-desc">${n.description}</div>
        ${u}
      </div>`}).join("");return s.innerHTML=`
    <header class="page-header">
      <button class="back-btn" type="button" data-action="back">← 返回主页</button>
      <h2>换造型</h2>
      <div class="header-coins">已解锁 ${i}/${P.length}</div>
    </header>
    <div class="style-body">
      <div class="style-preview">
        <div class="style-preview-rabbit">${J("happy",t.outfit,t.rabbitStyle,t.rabbitTint)}</div>
        <p>这是现在的${rt(t.rabbitStyle).name}</p>
      </div>
      <div class="style-list">
        <h3>基本款免费换，小动物造型买来玩</h3>
        <p class="style-tip">买来的造型会一直保留，随时换回来</p>
        <div class="style-grid">${r}</div>
      </div>
    </div>
  `,s.querySelector('[data-action="back"]')?.addEventListener("click",e.onBack),s.querySelectorAll(".style-card").forEach(n=>{const o=n.dataset.style;n.addEventListener("click",()=>{Mt(t,o)&&e.onSelect(o)})}),s.querySelectorAll(".style-buy-btn").forEach(n=>{n.addEventListener("click",o=>{o.stopPropagation();const a=n.dataset.style,l=n.dataset.buy;e.onBuy(a,l)})}),s}function Ei(t,e){const s=document.createElement("section");s.className="page page-fruit-shop";const i=Math.max(0,te-t.totalCoins),r=_.map(o=>{const a=t.fruitCollection[o.id]??0,l=t.totalCoins>=o.price;return`
      <button class="fruit-card ${a>0?"is-collected":""}" type="button"
        data-fruit="${o.id}" ${l?"":"disabled"}>
        <span class="fruit-card-art">${Me(o.id)}</span>
        <span class="fruit-card-name">${o.name}</span>
        <span class="fruit-card-count">${a>0?`吃过 ${a} 次`:"还没吃过"}</span>
        <span class="fruit-card-price">${R()}${o.price}</span>
      </button>`}).join(""),n=ns(t.eatenFruitCount);return s.innerHTML=`
    <header class="page-header">
      <button class="back-btn" type="button" data-action="back">← 返回主页</button>
      <h2>水果铺</h2>
      <div class="header-coins fruit-coins">${R()}<span id="shop-coins">${t.totalCoins}</span></div>
    </header>
    <div class="fruit-shop-body">
      <div class="fruit-shop-banner">
        <span class="smart-title">聪明值 ${t.eatenFruitCount} · ${pt(t.eatenFruitCount)}</span>
        <span class="smart-hint">图鉴 ${Fe(t)}/${_.length} 种${n>0?` · 再吃 ${n} 个升级称号`:" · 已是最高称号"}</span>
        <span class="smart-rule">吃掉水果会变聪明，兔子毛色也会变成水果的颜色，每吃 2 个还能认识 1 只新动物朋友</span>
      </div>
      <p class="fruit-shop-tip">${i===0?"选一种水果，让小兔子尝尝吧！价格越高的水果越漂亮。":`最便宜的水果也要 ${te} 金币，还差 ${i} 个，通关答题就能攒金币哦。`}</p>
      <div class="fruit-grid">${r}</div>
    </div>
  `,s.querySelector('[data-action="back"]')?.addEventListener("click",e.onBack),s.querySelectorAll(".fruit-card").forEach(o=>{o.addEventListener("click",()=>e.onBuy(o.dataset.fruit))}),s}function Si(t,e,s,i){const r=document.createElement("section");r.className="page page-fruit-eating";const n=bt(e),o=s.animalUnlocked,a=o?`<div class="eat-unlock">还认识了新朋友 ${Pt(o).name}！</div>`:"",l=s.titleChanged?`<div class="eat-title-up">聪明称号升级啦：${s.title}</div>`:"";return r.innerHTML=`
    <div class="eat-card">
      <h2>啊呜，真好吃！</h2>
      <p class="eat-subtitle">小兔子吃了${n.name}，身上变成${n.name}的颜色，更聪明啦</p>
      <div class="eat-stage">
        <div class="eat-rabbit-wrap">${Qs(t.rabbitStyle,e)}</div>
        <div class="eat-fruit-float">${Me(e)}</div>
        <div class="eat-stars">${v(!0)}${v(!0)}${v(!0)}</div>
      </div>
      <div class="eat-smart">
        <span>现在聪明值 <strong>${t.eatenFruitCount}</strong></span>
        <span class="eat-title-badge">${s.title}</span>
      </div>
      ${l}
      ${a}
      <button class="btn btn-primary eat-done" type="button" data-action="done">好耶！</button>
    </div>
  `,r.querySelector('[data-action="done"]')?.addEventListener("click",i.onDone),r}function Li(t){return t<=0?"暂无":`${t} 秒`}function Mi(t,e){const s=document.createElement("section");s.className="page page-levels";const i=gt.map(r=>{const n=t.knowledgeStats[r],o=n?.total??0,a=n?.firstTryCorrect??0,l=mt(a,o);return`
      <button class="practice-card" type="button" data-practice="${r}">
        <span class="practice-name">${we(r)}</span>
        <span class="practice-meta">${o===0?"还没有练习过":`已练 ${o} 题 · 正确率 ${l}%`}</span>
        <span class="practice-go">开始练习 →</span>
      </button>`}).join("");s.innerHTML=`
    <header class="page-header">
      <button class="back-btn" type="button" data-action="back">← 返回主页</button>
      <h2>专项练习</h2>
      <div class="header-coins">${v(!0)} 选一项</div>
    </header>
    <div class="level-body">
      <div class="practice-grid">${i}</div>
      <p class="level-tip">选择一个知识点，生成 5 道对应的题目练一练</p>
    </div>
  `,s.querySelector('[data-action="back"]')?.addEventListener("click",e.onBack);for(const r of s.querySelectorAll("[data-practice]"))r.addEventListener("click",()=>e.onPractice(r.dataset.practice));return s}function Ai(t){const e=Math.round(t/6e4);return e<1?"不足 1 分钟":`${e} 分钟`}function Ti(t,e=10){const s=[],i=new Set;for(const r of t){if(i.has(r.expression))continue;i.add(r.expression);let n=r.wrongAnswer;if(typeof n!="number"||!Number.isFinite(n)){const o=t.find(a=>a.expression===r.expression&&typeof a.wrongAnswer=="number"&&Number.isFinite(a.wrongAnswer));o&&(n=o.wrongAnswer)}s.push({...r,wrongAnswer:n})}return s.slice(0,e)}function Bi(t,e){const s=document.createElement("section");s.className="page page-report";const i=mt(t.totalFirstTryCorrect,t.totalQuestions),r=mi(t),n=ht(t.totalCarrots),o=gt.map(y=>{const g=t.knowledgeStats[y],B=g?.total??0,M=g?.firstTryCorrect??0,A=mt(M,B),I=B>0&&A<70;return`
      <div class="knowledge-row ${I?"is-weak":""}">
        <div class="knowledge-name">${we(y)}</div>
        <div class="knowledge-bar"><span style="width:${A}%"></span></div>
        <div class="knowledge-rate">${B===0?"未练习":`${A}%`}</div>
        <div class="knowledge-count">${B} 题</div>
        <button class="btn btn-mini" type="button" data-practice="${y}">${B===0?"练一练":I?"加强练习":"再练练"}</button>
      </div>`}).join(""),a=Ti(t.wrongBook),l=a.map(y=>{const g=typeof y.wrongAnswer=="number"&&Number.isFinite(y.wrongAnswer)?`你答 <strong class="wrong-mine-value">${y.wrongAnswer}</strong>`:"当时答错了";return`
    <li class="wrong-item">
      <span class="wrong-question">${y.expression} = <strong class="wrong-correct">${y.answer}</strong></span>
      <span class="wrong-mine">${g}</span>
    </li>`}).join("");s.innerHTML=`
    <header class="page-header">
      <button class="back-btn" type="button" data-action="back">← 返回主页</button>
      <h2>学习记录</h2>
      <div class="header-coins">${v(!0)} ${t.completedLevels.length} 关</div>
    </header>
    <div class="report-body">
      <div class="report-summary">
        <div class="report-card"><span class="report-value">${t.totalQuestions}</span><span class="report-label">累计完成题目</span></div>
        <div class="report-card"><span class="report-value">${i}%</span><span class="report-label">首次作答正确率</span></div>
        <div class="report-card"><span class="report-value">${Ai(t.totalDurationMs)}</span><span class="report-label">累计学习时间</span></div>
        <div class="report-card"><span class="report-value">${t.completedLevels.length}</span><span class="report-label">已完成关卡</span></div>
        <div class="report-card"><span class="report-value">${t.levelRestarts}</span><span class="report-label">关卡重来次数</span></div>
        <div class="report-card"><span class="report-value">${Li(r)}</span><span class="report-label">平均有效答题时间</span></div>
        <div class="report-card"><span class="report-value">${t.totalCarrots}</span><span class="report-label">累计胡萝卜</span></div>
        <div class="report-card"><span class="report-value">${n}</span><span class="report-label">已获得皮肤宝箱</span></div>
        <div class="report-card"><span class="report-value">${t.ownedAccessories.length}</span><span class="report-label">已拥有饰品</span></div>
        <div class="report-card"><span class="report-value">${t.correctStreak}</span><span class="report-label">当前连对题数</span></div>
      </div>
      <div class="report-section">
        <h3>错题本${a.length>0?` <span class="wrong-count">共 ${a.length} 道</span>`:""}</h3>
        <p class="wrong-tip">左边是正确答案，右边是你当时答的，再练一练就会啦</p>
        <ul class="wrong-list">${l||'<li class="wrong-empty">还没有错题记录，继续保持！</li>'}</ul>
      </div>
      <div class="report-section">
        <h3>知识点掌握情况</h3>
        <div class="knowledge-list">${o}</div>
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
  `,s.querySelector('[data-action="back"]')?.addEventListener("click",e.onBack);for(const y of s.querySelectorAll("[data-practice]"))y.addEventListener("click",()=>e.onPractice(y.dataset.practice));s.querySelector('[data-action="clear-progress"]')?.addEventListener("click",()=>{window.confirm("确定清除学习记录吗？金币、胡萝卜、宝箱和饰品会保留，此操作不能撤销。")&&e.onClearProgress()}),s.querySelector('[data-action="reset-all"]')?.addEventListener("click",e.onResetAll);const c=s.querySelector("[data-transfer-panel]"),u=s.querySelector("[data-transfer-export]"),p=s.querySelector("[data-transfer-import]"),f=s.querySelector("[data-code-out]"),m=s.querySelector("[data-code-in]"),k=s.querySelector("[data-copy-hint]"),b=s.querySelector("[data-import-msg]"),w=s.querySelector("[data-file-msg]"),x=y=>{!c||!u||!p||!b||(c.hidden=!1,u.hidden=y!=="export",p.hidden=y!=="import",b.textContent="",k&&(k.textContent=""))};return s.querySelector('[data-action="backup-file"]')?.addEventListener("click",()=>{e.onBackupFile(),w&&(w.textContent="存档文件已下载，记得存到安全的地方")}),s.querySelector('[data-action="restore-file"]')?.addEventListener("click",async()=>{w&&(w.textContent="正在读取文件…");const y=await e.onRestoreFile();y.ok?(w&&(w.textContent="恢复成功，正在刷新页面"),window.setTimeout(()=>e.onBack(),400)):w&&(w.textContent=y.error??"恢复失败，请确认选对了存档文件")}),s.querySelector('[data-action="export-save"]')?.addEventListener("click",()=>{x("export"),f&&k&&(f.value=e.onExportSave(),k.textContent="",f.focus(),f.select())}),s.querySelector('[data-action="import-save"]')?.addEventListener("click",()=>{x("import"),m?.focus()}),s.querySelector('[data-action="copy-code"]')?.addEventListener("click",async()=>{if(!f||!k)return;let y=!1;try{navigator.clipboard?.writeText&&(await navigator.clipboard.writeText(f.value),y=!0)}catch{y=!1}y||(f.select(),y=document.execCommand("copy")),k.textContent=y?"已复制，去新浏览器粘贴吧":"复制失败，请长按选中文字手动复制"}),s.querySelector('[data-action="cancel-transfer"]')?.addEventListener("click",()=>{c&&(c.hidden=!0)}),s.querySelector('[data-action="confirm-import"]')?.addEventListener("click",()=>{if(!m||!b)return;const y=m.value.trim();if(!y){b.textContent="请先粘贴存档码";return}if(!window.confirm("导入会覆盖当前设备上的全部进度，确定继续吗？"))return;const g=e.onImportSave(y);g.ok?(b.textContent="导入成功，正在刷新页面",window.setTimeout(()=>e.onBack(),400)):b.textContent=g.error??"导入失败，请检查存档码"}),s}const Qi={1:6,2:6,3:8,4:9,5:10,6:12,7:15,8:18},Di=Object.fromEntries([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20].map(t=>[t,Qi[kt(t)]]));function ae(t){return Di[t]??5}const Tt=3,Ni={click:[{frequency:620,start:0,duration:.07,wave:"sine"}],correct:[{frequency:523,start:0,duration:.12,wave:"sine"},{frequency:659,start:.1,duration:.12,wave:"sine"},{frequency:784,start:.2,duration:.18,wave:"sine"}],wrong:[{frequency:330,start:0,duration:.14,wave:"sine"},{frequency:280,start:.13,duration:.18,wave:"sine"}],jump:[{frequency:320,start:0,duration:.22,wave:"sine",slideTo:660}],win:[{frequency:523,start:0,duration:.14,wave:"triangle"},{frequency:659,start:.13,duration:.14,wave:"triangle"},{frequency:784,start:.26,duration:.14,wave:"triangle"},{frequency:1047,start:.39,duration:.3,wave:"triangle"}],chest:[{frequency:440,start:0,duration:.35,wave:"triangle"},{frequency:554,start:.05,duration:.35,wave:"triangle"},{frequency:659,start:.1,duration:.4,wave:"triangle"}]};class Ri{constructor(){d(this,"context",null);d(this,"enabled",!0)}setEnabled(e){this.enabled=e}isEnabled(){return this.enabled}unlock(){if(this.enabled)try{if(!this.context){const e=window.AudioContext??window.webkitAudioContext;if(!e)return;this.context=new e}this.context.state==="suspended"&&this.context.resume()}catch{this.context=null}}play(e){if(!this.enabled)return;this.unlock();const s=this.context;if(s)try{for(const i of Ni[e]){const r=s.createOscillator(),n=s.createGain();r.type=i.wave??"sine";const o=s.currentTime+i.start;r.frequency.setValueAtTime(i.frequency,o),i.slideTo&&r.frequency.linearRampToValueAtTime(i.slideTo,o+i.duration),n.gain.setValueAtTime(1e-4,o),n.gain.exponentialRampToValueAtTime(.14,o+.02),n.gain.exponentialRampToValueAtTime(1e-4,o+i.duration),r.connect(n).connect(s.destination),r.start(o),r.stop(o+i.duration+.02)}}catch{}}}let F=null,$t=null,Q=null,it=null;const Ii=1500;function Oi(t){F=t,$t=t?.profile()??null,t||(it=null,Q!==null&&(window.clearTimeout(Q),Q=null))}function le(){return F!==null}function It(){return F?.isSignedIn()??!1}function ce(){return It()?$t??F?.profile()??null:null}async function qi(){if(!F)return null;const t=await F.signIn();return t&&($t=t,it&&Ut()),t}async function Pi(){F&&(await Ut(),await F.signOut(),$t=null)}async function _i(){return!F||!F.isSignedIn()?null:F.pull()}function Bt(t){!F||!F.isSignedIn()||(it=t,Q!==null&&window.clearTimeout(Q),Q=window.setTimeout(()=>{Q=null,Ut()},Ii))}async function Ut(){Q!==null&&(window.clearTimeout(Q),Q=null);const t=it;if(!t||!F||!F.isSignedIn())return!0;it=null;try{return await F.push(t)}catch{return!1}}function de(t){return t?t.totalQuestions===0&&t.completedLevels.length===0&&t.totalCoins===0&&t.totalCarrots===0:!0}function Zi(t,e){const s=de(e),i=de(t);return s?"upload":i?"download":"ask"}const Ht="number-adventure-save",nt=12;function vt(){const t={};for(const e of gt)t[e]={total:0,firstTryCorrect:0};return{version:nt,totalCoins:0,totalCarrots:0,lifetimeCarrots:0,openedChests:0,rabbitStyle:"snow",unlockedStyles:[],outfit:{},ownedAccessories:[],unlockedAnimals:[],cheeringAnimals:[],correctStreak:0,rabbitTint:null,fruitCollection:{},eatenFruitCount:0,rewardSnapshots:[],lastChallengeId:"",totalActiveAnswerMs:0,validSubmissionCount:0,levelRestarts:0,completedLevels:[],bestStars:{},currentDifficulty:1,questionCount:10,timerEnabled:!1,soundEnabled:!0,reducedMotion:!1,totalQuestions:0,totalFirstTryCorrect:0,totalWrong:0,totalDurationMs:0,knowledgeStats:t,wrongBook:[],lastStudyDate:""}}function q(t){return typeof t=="object"&&t!==null&&!Array.isArray(t)}function C(t,e=0){return typeof t=="number"&&Number.isFinite(t)?t:e}function ji(t){return Array.isArray(t)?t.filter(e=>q(e)&&typeof e.challengeId=="string"&&typeof e.carrots=="number").slice(0,20):[]}function ue(t){return typeof t=="string"&&P.some(e=>e.id===t)?t:"snow"}function Ui(t,e){const s=[];if(Array.isArray(t))for(const i of t)typeof i=="string"&&P.some(r=>r.id===i)&&(Dt(i)||s.includes(i)||s.push(i));return!Dt(e)&&!s.includes(e)&&s.push(e),s}function he(t){if(!Array.isArray(t))return[];const e=new Set(V.map(s=>s.id));return t.filter(s=>typeof s=="string"&&e.has(s))}function Hi(t,e){if(!Array.isArray(t))return e.slice(0,z);const s=new Set(V.map(i=>i.id));return t.filter(i=>typeof i=="string"&&s.has(i)).slice(0,z)}function Vi(t){return typeof t=="string"&&_.some(e=>e.id===t)?t:null}function Wi(t){if(!q(t))return{};const e={};for(const s of _){const i=t[s.id];typeof i=="number"&&Number.isFinite(i)&&i>0&&(e[s.id]=Math.floor(i))}return e}function Qe(t){const e=vt(),s="openedChests"in t||"outfit"in t||"ownedAccessories"in t||"rewardSnapshots"in t,i={...e.knowledgeStats};if(q(t.knowledgeStats))for(const l of gt){const c=t.knowledgeStats[l];q(c)&&(i[l]={total:C(c.total),firstTryCorrect:C(c.firstTryCorrect)})}const r=C(t.totalCarrots),n=s?Math.max(0,Math.floor(C(t.openedChests))):0,o=typeof t.lifetimeCarrots=="number"&&Number.isFinite(t.lifetimeCarrots)?Math.max(0,t.lifetimeCarrots):r,a=Math.max(o,r,n*U);return{...e,version:nt,totalCoins:C(t.totalCoins),totalCarrots:r,lifetimeCarrots:a,openedChests:n,rabbitStyle:ue(t.rabbitStyle),unlockedStyles:Ui(t.unlockedStyles,ue(t.rabbitStyle)),outfit:s&&q(t.outfit)?t.outfit:{},ownedAccessories:s&&Array.isArray(t.ownedAccessories)?t.ownedAccessories:[],unlockedAnimals:he(t.unlockedAnimals),cheeringAnimals:Hi(t.cheeringAnimals,he(t.unlockedAnimals)),correctStreak:Math.max(0,Math.floor(C(t.correctStreak))),rabbitTint:Vi(t.rabbitTint),fruitCollection:Wi(t.fruitCollection),eatenFruitCount:Math.max(0,Math.floor(C(t.eatenFruitCount))),rewardSnapshots:s?ji(t.rewardSnapshots):[],lastChallengeId:typeof t.lastChallengeId=="string"?t.lastChallengeId:"",totalActiveAnswerMs:C(t.totalActiveAnswerMs),validSubmissionCount:Math.max(0,Math.floor(C(t.validSubmissionCount))),levelRestarts:Math.max(0,Math.floor(C(t.levelRestarts))),completedLevels:Array.isArray(t.completedLevels)?t.completedLevels.filter(l=>typeof l=="string"):[],bestStars:q(t.bestStars)?t.bestStars:{},currentDifficulty:Math.min(8,Math.max(1,Math.floor(C(t.currentDifficulty,1)))||1),questionCount:t.questionCount===5?5:10,timerEnabled:typeof t.timerEnabled=="boolean"?t.timerEnabled:!1,soundEnabled:typeof t.soundEnabled=="boolean"?t.soundEnabled:!0,reducedMotion:typeof t.reducedMotion=="boolean"?t.reducedMotion:!1,totalQuestions:Math.max(0,Math.floor(C(t.totalQuestions))),totalFirstTryCorrect:Math.max(0,Math.floor(C(t.totalFirstTryCorrect))),totalWrong:Math.max(0,Math.floor(C(t.totalWrong))),totalDurationMs:Math.max(0,C(t.totalDurationMs)),knowledgeStats:i,wrongBook:Array.isArray(t.wrongBook)?t.wrongBook:[],lastStudyDate:typeof t.lastStudyDate=="string"?t.lastStudyDate:""}}function Gi(){const t=vt();try{const e=localStorage.getItem(Ht);if(!e)return t;const s=JSON.parse(e);if(!q(s))return t;const i=C(s.version,0);return i<1||i>nt?t:Qe(s)}catch{return t}}function Ki(t){try{return localStorage.setItem(Ht,JSON.stringify(t)),!0}catch{return!1}}const Ot="SM",De=1;function pe(t){const e=JSON.stringify(t);let s=0;for(let r=0;r<e.length;r+=1)s=s*31+e.charCodeAt(r)>>>0;const i=btoa(unescape(encodeURIComponent(e)));return`${Ot}${De}.${s.toString(36)}.${i}`}function fe(t){const e=t.trim();if(!e)return{record:null,error:"存档码是空的"};const s=e.split(".");if(s.length!==3||!s[0].startsWith(Ot))return{record:null,error:"存档码格式不对，请复制完整的一段"};const i=Number(s[0].slice(Ot.length));if(!Number.isFinite(i)||i!==De)return{record:null,error:"存档码版本不支持，请从最新版游戏导出"};let r;try{r=decodeURIComponent(escape(atob(s[2])))}catch{return{record:null,error:"存档码内容损坏，请检查是否复制完整"}}let n=0;for(let l=0;l<r.length;l+=1)n=n*31+r.charCodeAt(l)>>>0;if(n.toString(36)!==s[1])return{record:null,error:"存档码校验失败，可能少了字符或多了空格"};let o;try{o=JSON.parse(r)}catch{return{record:null,error:"存档码内容无法解析"}}if(!q(o))return{record:null,error:"存档码内容不是有效存档"};const a=C(o.version,0);return a<1||a>nt?{record:null,error:"存档码来自不兼容的游戏版本"}:{record:Qe(o)}}function Yi(){try{localStorage.removeItem(Ht)}catch{}}function zi(t){const e=vt();return{...t,version:nt,completedLevels:[],bestStars:{},totalQuestions:0,totalFirstTryCorrect:0,totalWrong:0,totalDurationMs:0,totalActiveAnswerMs:0,validSubmissionCount:0,levelRestarts:0,correctStreak:0,knowledgeStats:e.knowledgeStats,wrongBook:[],rewardSnapshots:[],lastChallengeId:"",lastStudyDate:""}}function Ji(t=new Date){const e=t.getFullYear(),s=String(t.getMonth()+1).padStart(2,"0"),i=String(t.getDate()).padStart(2,"0");return`${e}-${s}-${i}`}function Xi(t,e){return["数字探险岛 存档",`保存日期：${e}`,"","把这份文件存到安全的地方（文件 App、微信文件传输助手或网盘都行）。","清了缓存、换了设备或删了快捷方式后，在游戏里点「从文件恢复」选中它，进度就回来了。","","存档码：",t,""].join(`
`)}function tr(t,e){const s=new Blob([Xi(t,e)],{type:"text/plain;charset=utf-8"}),i=URL.createObjectURL(s),r=document.createElement("a");r.href=i,r.download=`数字探险岛存档-${e}.txt`,r.style.display="none",document.body.appendChild(r),r.click(),r.remove(),window.setTimeout(()=>URL.revokeObjectURL(i),2e3)}function er(t){return new Promise((e,s)=>{const i=n=>{const o=n.trim();if(/^SM\d+\./.test(o)){e(o);return}const a=o.match(/SM\d+\.[0-9a-z]+\.[A-Za-z0-9+/=]+/);e(a?a[0]:o)};if(typeof t.text=="function"){t.text().then(i).catch(()=>s(new Error("读取文件失败")));return}const r=new FileReader;r.onload=()=>i(String(r.result??"")),r.onerror=()=>s(new Error("读取文件失败")),r.readAsText(t,"utf-8")})}const Ne="number-adventure-backup",sr=1440*60*1e3;function Re(t){return[t.totalCoins,t.totalCarrots,t.openedChests,t.ownedAccessories.length,t.unlockedAnimals.length,t.eatenFruitCount,t.completedLevels.length,t.totalQuestions,t.totalFirstTryCorrect].join("|")}function Vt(){try{const t=localStorage.getItem(Ne);if(!t)return{fingerprint:"",lastReminderAt:0};const e=JSON.parse(t);if(typeof e!="object"||e===null)return{fingerprint:"",lastReminderAt:0};const s=e;return{fingerprint:typeof s.fingerprint=="string"?s.fingerprint:"",lastReminderAt:typeof s.lastReminderAt=="number"&&Number.isFinite(s.lastReminderAt)?s.lastReminderAt:0}}catch{return{fingerprint:"",lastReminderAt:0}}}function Ie(t){try{localStorage.setItem(Ne,JSON.stringify(t))}catch{}}function Qt(t){Ie({fingerprint:Re(t),lastReminderAt:Vt().lastReminderAt})}function ir(t){return t.totalCoins>0||t.totalCarrots>0||t.totalQuestions>0||t.completedLevels.length>0||t.ownedAccessories.length>0}function rr(t,e=Date.now()){if(!ir(t))return!1;const s=Vt();return s.fingerprint===Re(t)?!1:e-s.lastReminderAt>=sr}function nr(t=Date.now()){const e=Vt();Ie({fingerprint:e.fingerprint,lastReminderAt:t})}const me=["再想一想，你可以的！","差一点点，换个方法试试！","别着急，慢慢数一数！"];class or{constructor(e){d(this,"root");d(this,"machine",new Vs);d(this,"bus",new Us);d(this,"audio",new Ri);d(this,"record",Gi());d(this,"selectedLevel");d(this,"stage",1);d(this,"practicePoint",null);d(this,"questions",[]);d(this,"questionIndex",0);d(this,"attempts",[]);d(this,"wrongCountCurrent",0);d(this,"usedHintCurrent",!1);d(this,"levelWrongTotal",0);d(this,"roundCoinsEarned",0);d(this,"newChestsThisLevel",0);d(this,"chestReturn","menu");d(this,"lastSummary",null);d(this,"lastDurationMs",0);d(this,"newAnimalThisLevel",null);d(this,"timeoutCount",0);d(this,"coinsLostToTimeout",0);d(this,"wrongSkipped",0);d(this,"wrongAnswered",0);d(this,"currentQuestionTimedOut",!1);d(this,"challengeId","");d(this,"sessionActiveAnswerMs",0);d(this,"sessionSubmissionCount",0);d(this,"sessionCorrectSubmissions",0);d(this,"answerClockStart",null);d(this,"levelStartTime",0);d(this,"scene",null);d(this,"panel",null);d(this,"gameView",null);d(this,"pauseOverlay",null);d(this,"reducedMotion");this.root=e,this.selectedLevel=this.record.currentDifficulty,this.audio.setEnabled(this.record.soundEnabled),this.reducedMotion=this.record.reducedMotion||window.matchMedia("(prefers-reduced-motion: reduce)").matches,this.bus.on("coinsChanged",s=>{for(const i of document.querySelectorAll("[data-coin-count]"))i.textContent=String(s);Xs(this.root,s)}),this.bus.on("carrotsChanged",()=>{ti(this.root,this.record)}),document.addEventListener("visibilitychange",()=>{document.body.classList.toggle("page-hidden",document.hidden),document.hidden?(this.panel?.pauseTimer(),this.suspendAnswerClock()):(this.resumeAnswerClock(),this.panel?.resumeTimer())}),this.showMenu()}render(e,s=!1){const i=s?window.scrollY:0;this.root.replaceChildren(e),window.scrollTo(0,i)}disposeScene(){this.scene?.dispose(),this.scene=null,this.panel?.dispose(),this.panel=null,this.pauseOverlay?.remove(),this.pauseOverlay=null,this.gameView=null,this.answerClockStart=null}persistRecord(){Ki(this.record)&&Bt(this.record)}authOptions(){return{available:le(),signedIn:It(),profile:ce()}}attachCloud(e){Oi(e),this.bootstrapCloud()}async bootstrapCloud(){if(!le()||!It()){this.showMenu();return}const e=await _i();if(!e){Bt(this.record),this.showMenu();return}const s=Zi(this.record,e);if(s==="download")this.applyImportedRecord(e);else if(s==="ask"){const i=Ys(ne(e.lastStudyDate),ne(this.record.lastStudyDate));i==="use-cloud"&&this.applyImportedRecord(e),i==="use-local"&&Bt(this.record)}this.showMenu()}async signIn(){await qi()&&(this.audio.play("click"),await this.bootstrapCloud())}accountMenu(){const s=ce()?.nickname??"玩家";window.confirm(`当前以 ${s} 登录，进度会自动存到云端。要退出登录吗？退出后本机进度仍保留。`)&&Pi().then(()=>{this.audio.play("click"),this.showMenu()})}updateCoins(){this.bus.emit("coinsChanged",this.record.totalCoins)}suspendAnswerClock(){if(this.answerClockStart===null)return;const e=performance.now();this.sessionActiveAnswerMs+=Math.max(0,e-this.answerClockStart),this.answerClockStart=null}resumeAnswerClock(){this.machine.state==="QUESTION"&&(this.answerClockStart!==null||this.pauseOverlay||document.hidden||(this.answerClockStart=performance.now()))}toggleSound(){this.record.soundEnabled=!this.record.soundEnabled,this.audio.setEnabled(this.record.soundEnabled),this.persistRecord(),this.record.soundEnabled&&this.audio.play("click");for(const e of document.querySelectorAll(".sound-toggle")){const s=e.querySelector(".sound-icon"),i=e.querySelector(".sound-label");s&&(s.textContent=this.record.soundEnabled?"♪":"×"),i&&(i.textContent=this.record.soundEnabled?"音效开":"音效关")}}showMenu(){this.machine.transition("MENU"),N("/menu"),this.disposeScene();const e=Js(this.record,{onStart:()=>this.showLevelSelect(),onLevelSelect:()=>this.showLevelSelect(),onPractice:()=>this.showPracticeSelect(),onReport:()=>this.showReport(),onToggleSound:()=>this.toggleSound(),onOpenChest:()=>this.openChest("menu"),onOpenWardrobe:()=>this.showWardrobe(),onOpenStyle:()=>this.showStyle(),onOpenFruitShop:()=>this.showFruitShop(),onBackupFile:()=>this.backupToFile(),onRestoreFile:()=>this.restoreFromFile(),onSnoozeBackup:()=>this.snoozeBackup(),onSignIn:()=>void this.signIn(),onAccount:()=>this.accountMenu()},{backupReminder:rr(this.record),auth:this.authOptions()});this.render(e)}backupToFile(){tr(pe(this.record),Ji()),Qt(this.record),this.audio.play("click"),this.machine.state==="MENU"&&this.showMenu()}snoozeBackup(){nr(),this.audio.play("click"),this.showMenu()}pickSaveFile(){return new Promise(e=>{const s=document.createElement("input");s.type="file",s.accept=".txt,text/plain",s.style.display="none";let i=!1;const r=n=>{i||(i=!0,s.remove(),e(n))};s.addEventListener("change",()=>r(s.files?.[0]??null)),s.addEventListener("cancel",()=>r(null)),window.addEventListener("focus",()=>{window.setTimeout(()=>{i||s.files?.length||r(null)},600)},{once:!0}),document.body.appendChild(s),s.click()})}async restoreFromFile(){const e=await this.pickSaveFile();if(!e)return{ok:!1,error:"没有选中文件"};let s;try{s=await er(e)}catch{return{ok:!1,error:"读取文件失败，请重新选择"}}const i=fe(s);return i.record?(this.applyImportedRecord(i.record),{ok:!0}):{ok:!1,error:i.error}}applyImportedRecord(e){this.record=e,this.persistRecord(),Qt(this.record),this.selectedLevel=1,this.audio.setEnabled(this.record.soundEnabled),this.updateCoins()}showStyle(){this.machine.transition("STYLE_SELECT")&&(N("/style"),this.disposeScene(),this.render(this.buildStyle()))}buildStyle(){return Fi(this.record,{onBack:()=>this.showMenu(),onSelect:e=>{this.record.rabbitStyle=e,this.persistRecord(),this.audio.play("click"),this.render(this.buildStyle())},onBuy:(e,s)=>{if(!is(this.record,e,s).ok){this.audio.play("wrong"),this.render(this.buildStyle());return}this.record.rabbitStyle=e,this.persistRecord(),this.updateCoins(),this.bus.emit("carrotsChanged",this.record.totalCarrots),this.audio.play("chest"),Z("progress","style_unlock",e),this.render(this.buildStyle())}})}showFruitShop(){this.machine.transition("FRUIT_SHOP")&&(N("/fruit-shop"),this.disposeScene(),this.render(this.buildFruitShop()))}buildFruitShop(){return Ei(this.record,{onBack:()=>this.showMenu(),onBuy:e=>this.buyFruit(e)})}buyFruit(e){const s=ds(this.record,e,E);s.ok&&(Z("shop","buy_fruit",e),this.persistRecord(),this.updateCoins(),this.audio.play("correct"),this.machine.transition("FRUIT_EATING")&&this.render(Si(this.record,e,s,{onDone:()=>{this.audio.play("click"),this.machine.transition("FRUIT_SHOP")&&this.render(this.buildFruitShop())}})))}showLevelSelect(){this.machine.transition("LEVEL_SELECT")&&(N("/levels"),this.disposeScene(),this.render(this.buildLevelSelect()))}buildLevelSelect(){return ki(this.record,this.selectedLevel,{onBack:()=>this.showMenu(),onDifficulty:e=>{this.selectedLevel=e,this.record.currentDifficulty=e,this.persistRecord(),this.audio.play("click"),this.render(this.buildLevelSelect(),!0)},onStage:(e,s)=>{this.audio.play("click"),this.startLevel(e,s)},onQuestionCount:e=>{this.record.questionCount=e,this.persistRecord(),this.audio.play("click"),this.render(this.buildLevelSelect(),!0)},onTimerToggle:e=>{this.record.timerEnabled=e,this.persistRecord(),this.audio.play("click"),this.render(this.buildLevelSelect(),!0)}})}showPracticeSelect(){this.machine.transition("LEVEL_SELECT")&&(N("/practice"),this.disposeScene(),this.render(Mi(this.record,{onBack:()=>this.showMenu(),onPractice:e=>this.startPractice(e)})))}showReport(){this.machine.transition("REPORT")&&(N("/report"),this.disposeScene(),this.render(Bi(this.record,{onBack:()=>this.showMenu(),onPractice:e=>this.startPractice(e),onClearProgress:()=>{this.record=zi(this.record),this.persistRecord(),this.showReport()},onResetAll:()=>{window.confirm("这会删除全部金币、胡萝卜、宝箱和饰品，且无法恢复。确定要重置全部存档吗？")&&(Yi(),this.record=vt(),this.selectedLevel=1,this.audio.setEnabled(!0),this.updateCoins(),this.showMenu())},onExportSave:()=>{const e=pe(this.record);return Qt(this.record),e},onImportSave:e=>{const s=fe(e);return s.record?(this.applyImportedRecord(s.record),{ok:!0}):{ok:!1,error:s.error}},onBackupFile:()=>this.backupToFile(),onRestoreFile:()=>this.restoreFromFile()})))}showWardrobe(){this.machine.transition("WARDROBE")&&(N("/wardrobe"),this.disposeScene(),this.render(this.buildWardrobe()))}buildWardrobe(){return Ci(this.record,{onBack:()=>this.showMenu(),onToggle:(e,s)=>{s?this.record.outfit=We(this.record.outfit,e.slot):this.record.outfit=Kt(this.record.outfit,{slot:e.slot,colorName:e.colorName,label:e.label}),this.persistRecord(),this.audio.play("click"),this.render(this.buildWardrobe())}})}startLevel(e,s){this.startSession(e,s,this.record.questionCount,null)}startPractice(e){this.audio.play("click"),this.startSession(this.selectedLevel,0,this.record.questionCount,e)}startSession(e,s,i,r){this.machine.transition("QUESTION")&&(N("/game"),Z("game","start",`L${e}`,i),this.disposeScene(),this.selectedLevel=e,this.stage=s,this.practicePoint=r,this.record.currentDifficulty=e,this.persistRecord(),this.questions=r?js(r,i):_s(e,{count:i}),this.questionIndex=0,this.attempts=[],this.wrongCountCurrent=0,this.usedHintCurrent=!1,this.levelWrongTotal=0,this.roundCoinsEarned=0,this.newAnimalThisLevel=null,this.timeoutCount=0,this.coinsLostToTimeout=0,this.wrongSkipped=0,this.wrongAnswered=0,this.currentQuestionTimedOut=!1,this.levelStartTime=performance.now(),this.challengeId=hi(E),this.sessionActiveAnswerMs=0,this.sessionSubmissionCount=0,this.sessionCorrectSubmissions=0,this.answerClockStart=null,this.buildGameView(),this.showQuestion())}buildGameView(){const e=document.createElement("section");e.className="page page-game";const s=this.practicePoint?"专项练习":`第 ${this.selectedLevel} 级 · 第 ${this.stage} 关`;e.innerHTML=`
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
          <span class="streak-target">/${H(this.selectedLevel)}</span>
        </div>
        <div class="header-coins" id="game-coins">${R()}<span data-coin-count>${this.record.totalCoins}</span></div>
        <button class="icon-btn pause-btn" type="button" aria-label="暂停">暂停</button>
        <button class="icon-btn fullscreen-btn" type="button" aria-label="切换全屏">全屏</button>
        <button class="icon-btn sound-toggle" type="button" aria-label="切换音效">
          <span class="sound-icon">${this.record.soundEnabled?"♪":"×"}</span>
        </button>
      </header>
      <div class="scene-wrap"></div>
      <div class="question-wrap"></div>
    `,this.render(e),this.gameView=e;const i=e.querySelector(".scene-wrap");i&&(this.scene=new Ws(i,this.questions.length,{reducedMotion:this.reducedMotion,outfit:this.record.outfit,style:this.record.rabbitStyle,tint:this.record.rabbitTint,cheeringAnimals:os(this.record)}),e.querySelector('[data-action="home"]')?.addEventListener("click",()=>this.showMenu()),e.querySelector(".pause-btn")?.addEventListener("click",()=>this.togglePause()),e.querySelector(".fullscreen-btn")?.addEventListener("click",()=>void this.toggleFullscreen()),e.querySelector(".sound-toggle")?.addEventListener("click",()=>this.toggleSound()))}async toggleFullscreen(){try{document.fullscreenElement?await document.exitFullscreen():await this.root.requestFullscreen()}catch{}}updateProgress(){if(!this.gameView)return;const e=this.gameView.querySelector(".progress-fill"),s=this.gameView.querySelector(".progress-text"),i=this.questionIndex/this.questions.length*100;e&&(e.style.width=`${i}%`),s&&(s.textContent=`${this.questionIndex}/${this.questions.length}`)}updateStreak(){if(!this.gameView)return;const e=this.gameView.querySelector("[data-streak-count]"),s=this.gameView.querySelector(".streak-target");e&&(e.textContent=String(this.record.correctStreak)),s&&(s.textContent=`/${H(this.selectedLevel)}`),this.gameView.querySelector("#game-streak")?.classList.toggle("is-close",this.record.correctStreak>0&&this.record.correctStreak>=H(this.selectedLevel)-2)}showAnimalToast(e){if(!this.gameView)return;const s=document.createElement("div");s.className="animal-toast",s.innerHTML=`
      <div class="animal-toast-art">${ft(e,"star")}</div>
      <div class="animal-toast-text">
        <strong>连对达成，认识新朋友啦！</strong>
        <span>${Pt(e).name}来河边给你加油</span>
      </div>
    `,s.addEventListener("animationend",i=>{i.target===s&&s.remove()}),this.gameView.appendChild(s)}showQuestion(){this.machine.state!=="QUESTION"&&this.machine.transition("QUESTION");const e=this.questions[this.questionIndex];if(!e||!this.gameView)return;const s=this.gameView.querySelector(".question-wrap");s&&(this.panel?.dispose(),this.panel=new gi(e,{onAnswer:(i,r)=>this.handleAnswer(i,r),onTimeout:()=>this.handleTimeout(),timerEnabled:this.record.timerEnabled}),s.replaceChildren(this.panel.element),this.gameView.classList.remove("has-hint"),this.wrongCountCurrent=0,this.usedHintCurrent=!1,this.currentQuestionTimedOut=!1,this.answerClockStart=null,this.updateProgress(),this.resumeAnswerClock(),this.panel.startTimer(ae(this.selectedLevel)))}handleAnswer(e,s){if(this.machine.state!=="QUESTION")return;const i=this.questions[this.questionIndex];if(!i)return;if(this.panel?.stopTimer(),this.suspendAnswerClock(),this.sessionSubmissionCount+=1,e===i.answer){this.sessionCorrectSubmissions+=1,this.handleCorrect(i,e,s);return}if(!this.machine.transition("WRONG_FEEDBACK"))return;this.wrongCountCurrent+=1,this.levelWrongTotal+=1,this.wrongCountCurrent===1&&(this.wrongAnswered+=1),ee(this.record),this.persistRecord(),this.updateStreak(),this.panel?.setLocked(!0),this.panel?.markWrong(s,me[(this.levelWrongTotal-1)%me.length]),this.audio.play("wrong"),this.recordWrongAnswer(i,e);const r=this.wrongCountCurrent>=2;this.machine.clearTimers(),this.machine.schedule(()=>{if(this.machine.state==="WRONG_FEEDBACK"){if(r){this.skipCurrentQuestion();return}if(this.machine.transition("HINT")){this.usedHintCurrent=!0,this.gameView?.classList.add("has-hint"),this.panel?.showHint(this.questions[this.questionIndex].hint),this.machine.schedule(()=>this.resumeSameQuestion(),this.reducedMotion?300:1800);return}this.resumeSameQuestion()}},this.reducedMotion?80:480)}skipCurrentQuestion(){if(!this.machine.transition("QUESTION_SKIPPED"))return;const e=this.questions[this.questionIndex];if(this.wrongSkipped+=1,e){const i={questionId:e.id,knowledgePoint:e.knowledgePoint,firstTryCorrect:!1,wrongCount:this.wrongCountCurrent,usedHint:this.usedHintCurrent,difficulty:e.difficulty,expression:e.expression,answer:e.answer,skipped:!0,timestamp:Date.now()};this.attempts.push(i),oe(this.record,i)}this.persistRecord(),this.updateStreak(),Z("game","wrong_skip",`L${this.selectedLevel}`);const s=()=>{this.machine.state==="QUESTION_SKIPPED"&&(this.questionIndex+=1,this.questionIndex>=this.questions.length?this.finishLevel():this.showQuestion())};this.machine.schedule(s,this.reducedMotion?60:420)}resumeSameQuestion(){this.machine.state!=="WRONG_FEEDBACK"&&this.machine.state!=="HINT"&&this.machine.state!=="TIMEOUT_FEEDBACK"||this.machine.transition("QUESTION")&&(this.gameView?.classList.remove("has-hint"),this.panel?.setLocked(!1),this.panel?.clearFeedback(),this.panel?.resetTimerVisual(),this.panel?.startTimer(ae(this.selectedLevel)),this.resumeAnswerClock())}handleTimeout(){this.machine.state!=="QUESTION"||!this.questions[this.questionIndex]||!this.gameView||this.machine.transition("TIMEOUT_FEEDBACK")&&(this.suspendAnswerClock(),this.panel?.markTimeout(),this.audio.play("wrong"),ee(this.record),this.currentQuestionTimedOut||(this.currentQuestionTimedOut=!0,this.timeoutCount+=1,this.coinsLostToTimeout+=Tt,Z("game","timeout",`L${this.selectedLevel}`)),this.persistRecord(),this.updateStreak(),this.machine.schedule(()=>this.resumeSameQuestion(),this.reducedMotion?120:450))}recordWrongAnswer(e,s){this.record.wrongBook=this.record.wrongBook.filter(i=>i.expression!==e.expression),this.record.wrongBook.unshift({expression:e.expression,answer:e.answer,wrongAnswer:s,knowledgePoint:e.knowledgePoint,timestamp:Date.now()}),this.record.wrongBook=this.record.wrongBook.slice(0,30),this.persistRecord()}handleCorrect(e,s,i){if(!this.machine.transition("CORRECT_ANIMATION"))return;this.panel?.markCorrect(s),this.audio.play("correct");const r=this.wrongCountCurrent===0&&!this.usedHintCurrent&&!this.currentQuestionTimedOut,n={questionId:e.id,knowledgePoint:e.knowledgePoint,firstTryCorrect:r,wrongCount:this.wrongCountCurrent,usedHint:this.usedHintCurrent,difficulty:e.difficulty,expression:e.expression,answer:e.answer,timestamp:Date.now()};if(this.attempts.push(n),oe(this.record,n),this.currentQuestionTimedOut||(this.record.totalCoins+=Tt,this.roundCoinsEarned+=Tt,this.flyCoin(i)),r){const a=cs(this.record,e.difficulty,E);a&&(this.newAnimalThisLevel=a,this.scene?.addAnimal(a),this.showAnimalToast(a),Z("progress","animal_unlock",a))}this.persistRecord(),this.updateCoins(),this.updateStreak(),this.audio.play("jump");const o=()=>{this.machine.state==="CORRECT_ANIMATION"&&(this.questionIndex+=1,this.questionIndex>=this.questions.length?this.finishLevel():this.showQuestion())};this.scene?.jumpTo(this.questionIndex+1).then(o)}flyCoin(e){if(this.reducedMotion)return;const s=this.gameView?.querySelector("#game-coins");if(!s)return;const i=e.getBoundingClientRect(),r=s.getBoundingClientRect(),n=document.createElement("div");n.className="flying-coin",n.innerHTML=R(),n.style.left=`${i.left+i.width/2-20}px`,n.style.top=`${i.top+i.height/2-20}px`,document.body.appendChild(n);const o=r.left+r.width/2-(i.left+i.width/2),a=r.top+r.height/2-(i.top+i.height/2);n.animate([{transform:"translate(0, 0) scale(1)",opacity:1},{transform:`translate(${o*.5}px, ${a*.5-70}px) scale(1.2)`,opacity:1,offset:.5},{transform:`translate(${o}px, ${a}px) scale(0.4)`,opacity:.2}],{duration:720,easing:"ease-in-out"}).finished.then(()=>n.remove()).catch(()=>n.remove())}async finishLevel(){if(!this.machine.transition("REWARD_COMMIT"))return;this.suspendAnswerClock();const e=Math.max(1,performance.now()-this.levelStartTime),s=pi(this.record,this.selectedLevel,this.stage,this.attempts,this.challengeId,this.sessionActiveAnswerMs,this.questions.length,E,this.sessionSubmissionCount,this.sessionCorrectSubmissions,this.wrongSkipped,this.wrongAnswered),i=ht(this.record.totalCarrots);fi(this.record,this.selectedLevel,this.stage,s,this.sessionActiveAnswerMs,this.sessionSubmissionCount),this.newChestsThisLevel=Math.max(0,ht(this.record.totalCarrots)-i),Z("game","finish",`L${this.selectedLevel}`,s.stars),this.persistRecord(),this.updateCoins(),this.bus.emit("carrotsChanged",this.record.totalCarrots),this.machine.transition("RESULT")&&(this.scene?.setRabbitMood("happy"),await this.scene?.jumpTo(this.questions.length+1),this.machine.state==="RESULT"&&(this.scene?.openChest(),this.audio.play("chest"),this.scene?.celebrate(),this.audio.play("win"),this.machine.schedule(()=>{this.machine.state==="RESULT"&&this.showResult(s,e)},this.reducedMotion?300:1100)))}showResult(e,s){this.disposeScene(),this.lastSummary=e,this.lastDurationMs=s;const i=this.practicePoint!==null||this.stage>0&&this.stage<ke,r=this.levelWrongTotal;this.render(vi(this.selectedLevel,this.stage,e,this.attempts.length,r,s,i,{onNext:()=>{this.audio.play("click"),this.practicePoint?this.startPractice(this.practicePoint):i?this.startLevel(this.selectedLevel,this.stage+1):this.showLevelSelect()},onRetry:()=>{this.audio.play("click"),this.practicePoint?this.startPractice(this.practicePoint):this.startLevel(this.selectedLevel,this.stage)},onHome:()=>this.showMenu(),onOpenChest:()=>this.openChest("result")},this.practicePoint?"再练一组":void 0,this.record.totalCarrots,this.newChestsThisLevel,G(this.record.totalCarrots),this.record.outfit,this.newAnimalThisLevel,this.record.correctStreak,H(this.selectedLevel),this.timeoutCount,this.coinsLostToTimeout,e.wrongAnswered,e.coinPenalty,e.carrots.wrongPenalty))}openChest(e){G(this.record.totalCarrots)<=0||this.machine.transition("CHEST_OPEN")&&(this.chestReturn=e,this.audio.play("chest"),this.renderChestView())}renderChestView(){const e=He(E),s=G(this.record.totalCarrots);this.render(xi(e,s,{onChoose:i=>this.chooseChestOption(i),onBack:()=>this.closeChest()}))}chooseChestOption(e){this.record.outfit=Kt(this.record.outfit,e);const s=j(e);if(this.record.ownedAccessories.some(i=>j(i)===s)||this.record.ownedAccessories.push({slot:e.slot,colorName:e.colorName,label:e.label}),this.record.totalCarrots=Math.max(0,this.record.totalCarrots-U),this.record.openedChests+=1,this.persistRecord(),this.audio.play("correct"),this.bus.emit("carrotsChanged",this.record.totalCarrots),G(this.record.totalCarrots)>0){this.renderChestView();return}this.closeChest()}closeChest(){this.chestReturn==="result"&&this.lastSummary?(this.machine.transition("RESULT"),this.showResult(this.lastSummary,this.lastDurationMs)):this.showMenu()}togglePause(){if(this.machine.state==="PAUSED"){this.machine.transition("QUESTION"),this.pauseOverlay?.remove(),this.pauseOverlay=null,this.resumeAnswerClock(),this.panel?.resumeTimer();return}if(this.machine.state!=="QUESTION")return;this.panel?.pauseTimer(),this.suspendAnswerClock(),this.machine.transition("PAUSED");const e=document.createElement("div");e.className="pause-overlay",e.innerHTML=`
      <div class="pause-card">
        <h3>休息一下</h3>
        <p>小兔子在石头上等你回来</p>
        <button class="btn btn-primary" type="button" data-action="resume">继续游戏</button>
        <button class="btn btn-ghost" type="button" data-action="home">返回主页</button>
      </div>
    `,e.querySelector('[data-action="resume"]')?.addEventListener("click",()=>this.togglePause()),e.querySelector('[data-action="home"]')?.addEventListener("click",()=>this.showMenu()),this.gameView?.appendChild(e),this.pauseOverlay=e}dispose(){this.disposeScene(),this.bus.clear(),this.machine.dispose()}}const Oe=document.getElementById("app");if(!Oe)throw new Error("页面缺少 #app 容器");Ns()&&(Rs(),N("/menu"));const qe=new or(Oe);window.__mathIslandCloud&&qe.attachCloud(window.__mathIslandCloud);if("serviceWorker"in navigator){let t=!1;const e=()=>{t||(t=!0,window.location.reload())};navigator.serviceWorker.addEventListener("message",s=>{s.data&&s.data.type==="NEW_VERSION"&&e()}),window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})})}window.addEventListener("beforeunload",()=>qe.dispose());
