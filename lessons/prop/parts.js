/* [T78] 차시 prop — 이 차시에만 쓰는 그림·조작·생성기. 같이 쓰는 것은 lessons/_graph/parts.js, 글은 같은 폴더 content.js.
 * 내주는 것: window.HG_LES.prop */
(()=>{
'use strict';
const {HL,SF,f1,playTableSlide}=window.HG_LES._graph;

const apples=(x,extra)=>{let s='';for(let k=0;k<x;k++)s+=`<text x="${f1(160-(x-1)*19+k*38)}" y="52" text-anchor="middle" font-size="28">🍎</text>`;return s+(extra||'')};
const bagIcon=`<text x="300" y="30" text-anchor="end" font-size="12" font-family="${SF}" font-weight="700" fill="${HL}">+ 봉투 100원</text>`;
function playApple(slot,ctl){return playTableSlide(slot,ctl,{xs:[1,2,3,4,5,6],f:x=>200*x,lab:['사과 수 x (개)','값 y (원)'],taskBeat:1,ruleBeat:2,need:4,key:'apples',
  icon:x=>apples(x),goal:'🎯 빨간 점을 끌어 <b>사과 수를 바꿔</b> 보세요. 표가 채워져요',
  okMsg:'표가 채워졌어요! 사과 수가 2개, 3개로 늘 때 값은 어떻게 바뀌었나요?',
  eq:(x,b)=>b>=3?`y = 200 × ${x} = <b class="opl-big">${200*x}</b>`:`사과 ${x}개 → <b class="opl-big">${200*x}원</b>`,
  rule:{cols:[1,2,3],html:'x가 1 → 2 → 3 (<b>2배, 3배</b>)이면 y도 200 → 400 → 600 (<b>2배, 3배</b>)'}})}
function playBag(slot,ctl){return playTableSlide(slot,ctl,{xs:[1,2,3,4,5,6],f:x=>200*x+100,lab:['사과 수 x (개)','값 y (원)'],taskBeat:1,ruleBeat:2,need:3,key:'bag',
  icon:x=>apples(x,bagIcon),goal:'🎯 이번엔 봉투 값 100원이 더해져요. 사과 수를 바꿔 보세요',
  okMsg:'x가 2배가 될 때 y도 2배가 되었나요? 표에서 1개와 2개를 비교해 봐요.',
  eq:x=>`사과 ${x}개 + 봉투 → <b class="opl-big">${200*x+100}원</b>`,
  rule:{cols:[1,2],html:'x가 1 → 2 (2배)인데 y는 300 → 500, <b class="opl-warn">2배가 아니에요</b>'}})}

window.HG_LES=window.HG_LES||{};
window.HG_LES.prop={playApple,playBag};
})();
