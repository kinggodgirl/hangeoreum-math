/* [T92] 첫 화면 = 하루 루틴 — 오늘의 길잡이를 맨 위로, 순서는 ① 복습 추천(엔진의 띠) ② 바탕 다지기(새 줄) ③ 오늘의 계산·차시(예전 그대로)
   까닭: 접속하면 무엇을 할지 고르지 않고 위에서부터 하나씩(한 화면에 결정 하나). 배운 것을 먼저 꺼내 보고(간격 인출), 바탕이 비면 바탕부터.
   하는 일: guideSteps()를 감싸 바탕 다지기 줄을 앞에 덧붙이고, 홈에서 길잡이 카드를 큰 소개글 위로 옮겨요. 게임·단원 목록은 그 아래 그대로.
   기록: DB._rt = { d 날짜, wb 오늘 안내한 바탕 id } (그날 줄을 '끝남'으로 남기려고) */
(()=>{
'use strict';
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:null;
const W=/** @type {any} */(window);
const lesOf=l=>(typeof LESSONS!=='undefined'&&Array.isArray(LESSONS)&&LESSONS.find(x=>x.id===l))||null;
/** 바탕 다지기 줄을 만들 차시: 🌱로 내려가 아직 첫걸음을 못 끝낸 차시가 먼저, 없으면 지금 할 차시가 🌱일 때 그 차시 */
function baseTarget(dbObj,curLid){
  const d=obj(dbObj)||{},info=W.lessonProgressInfo;
  const all=typeof LESSONS!=='undefined'&&Array.isArray(LESSONS)?LESSONS:[];
  const down=all.find(l=>{const p=obj(d[l.id]);return p&&p.track===1&&obj(p.jd)&&p.jd.dn&&!(typeof info==='function'&&info(l.id,d,1).isDone)});
  if(down)return{lid:down.id,any:true};
  if(curLid&&typeof info==='function'&&info(curLid,d).track===1)return{lid:curLid,any:false};
  return null;
}
/** 그 바탕을 실제로 다졌나: 뜻 바탕은 통과, 기초 연산은 별 1개 이상, 차시는 마침 */
function baseDone(dbObj,id){
  const d=obj(dbObj)||{},B=W.HG_BASE;
  if(B&&B.has(id))return B.passed(d,id);
  const c=obj(obj(d._calc)&&d._calc[id]);
  if(typeof CALC!=='undefined'&&Array.isArray(CALC)&&CALC.some(t=>t.id===id))return!!(c&&Number(c.stars)>=1);
  if(c)return Number(c.stars)>=1;
  return!!(lesOf(id)&&typeof W.lessonProgressInfo==='function'&&W.lessonProgressInfo(id,d).isDone);
}
/** 길잡이 앞에 붙일 줄(화면 없이). mark: 그날 표시(DB._rt). 복습 추천은 엔진이 이미 길잡이 위에 띠로 보여 줘서 여기서는 만들지 않아요 */
function rows(dbObj,curLid,mark){
  const out=[],M=obj(mark)||{};
  const C=W.HG_CMAP,T=baseTarget(dbObj,curLid);
  const wb=C&&T?C.weakBase(T.lid,obj(dbObj)||{}):null;
  if(wb&&(T.any||wb.kind==='mean')){
    M.wb=wb.id;const L=lesOf(T.lid);
    out.push({rt:'base',done:false,more:true,t:'바탕 다지기 · '+wb.nm,s:L?`『${L.title}』의 바탕이에요`:'먼저 바탕부터 다져요',href:wb.href});
  }else if(M.wb&&baseDone(dbObj,M.wb))out.push({rt:'base',done:true,more:false,t:'바탕 다지기',s:'오늘 바탕을 다졌어요',href:'#home'});   /* [T93] 실제로 다졌을 때만 '끝남'(다른 차시로 옮겨 가기만 해도 끝난 걸로 치던 것을 고침) */
  return out;
}
function mark(){
  const t=typeof today==='function'?today():'';
  if(!obj(DB._rt)||DB._rt.d!==t)DB._rt={d:t};
  return DB._rt;
}
if(typeof W.guideSteps==='function'){
  const prev=W.guideSteps;
  W.guideSteps=function(){   /* 맨 바깥 함수라 window로 바꿔 끼워요 */
    const S=prev.apply(this,arguments);
    if(!Array.isArray(S))return S;
    try{
      const les=S.find(x=>x&&x.les&&typeof x.href==='string'),m=les?/^#([a-z0-9]+)/.exec(les.href):null;
      return rows(DB,m?m[1]:'',mark()).concat(S);
    }catch(e){return S}
  };
}
/* 홈: 오늘의 길잡이 카드를 맨 위(큰 소개글 위)로 */
if(W.HG_HOOKS)W.HG_HOOKS.on('home',app=>{
  const root=app||document.querySelector('#app');if(!root)return;
  const g=root.querySelector('#guide'),hero=root.querySelector('.hero');
  if(g&&hero&&hero.parentNode&&hero.parentNode===g.parentNode)hero.parentNode.insertBefore(g,hero);
},35);
W.HG_ROUTINE={rows,baseTarget,baseDone};
})();
