/* [T88] 걸음 판정 — 🌳 도전 문 열기 · 다음 날 확정 · 🌱 바탕 다지기 자동 열기
   '쉬웠나요?' 자기 보고 대신 수행 증거로 걸음을 오가요. 엔진(js/02t-track-engine.js)이 끼울 자리에서 불러요.
   기록: DB[차시].jd = { q 당일 기준을 채운 날, c 'try' 도전 중 | 'ok' 확정, cd 도전을 연 날, okd 확정한 날,
                        cn·cok 확정 확인(푼 수·한 번에 맞힌 수), vn·vok 한걸음 지연 확인, r:{d,n} 그날 '2번 연속 틀림' 횟수, w:{d,n} 그날 안내 없이 연달아 틀린 문제 수(T211), dn 첫걸음으로 내린 날, dw 내린 까닭(T211), wb 그때 안내한 바탕(T89) }
   규칙의 까닭과 숫자: 프로젝트 문서 「설계 결정 - 걸음 판정 규칙」(2026-12-03). 숫자는 출발값이라 기록을 보고 고쳐요. */
(()=>{
'use strict';
const NEED=3;                       /* 지연 확인에 쓰는 문항 수(유형이 적으면 유형 수만큼) */
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:null;
const day=()=>typeof today==='function'?today():'';
const lesOf=lid=>(typeof LESSONS!=='undefined'&&Array.isArray(LESSONS)&&LESSONS.find(x=>x.id===lid))||{id:lid,unit:'solid',title:lid,no:1};
const typeCount=lid=>((typeof PTYPES==='object'&&PTYPES&&PTYPES[lid])||[]).length;

/* ── 규칙(화면 없이 기록만 다뤄요. 자동 검사가 이 부분을 봐요) ── */
/** 한걸음 차시 마무리 결과가 당일 기준을 채웠나: 5유형 이상은 80% 이상 한 번에, 4유형은 1개까지, 3유형 이하는 전부 */
function qualifies(results){
  const R=Array.isArray(results)?results:[],n=R.length;
  if(n<2)return false;
  const first=R.filter(x=>x&&x.status==='first').length,miss=n-first;
  return n>=5?first/n>=0.8:n===4?miss<=1:miss===0;
}
function rec(p){p.jd=obj(p.jd)||{};return p.jd}
/** 'ok' 확정 · 'try' 도전 중 · 'q' 도전할 수 있음 · '' 아직 */
function stateOf(p){const j=obj(p&&p.jd)||{};return j.c==='ok'?'ok':j.c==='try'?'try':j.q?'q':''}
function markQualified(p,d){const j=rec(p);if(!j.q)j.q=d;return j}
function openChallenge(p,d){const j=rec(p);if(j.c!=='ok'){j.c='try';if(!j.cd)j.cd=d;j.cn=0;j.cok=0}p.track=3;return j}
function need(n){return Math.max(1,Math.min(NEED,n||NEED))}
/** [복습 추천]에서 이 차시 유형을 한 문제 풀었을 때. 돌려주는 값: 'ok' 확정됨 · 'down' 첫걸음으로 내림 · '' 그대로 */
function onReview(p,passed,d,nTypes){
  const j=obj(p&&p.jd);if(!j)return'';
  const N=need(nTypes);
  if(j.c==='try'){
    if(!j.cd||!(d>j.cd))return'';                 /* 도전을 연 날에는 세지 않아요(수행과 학습 구분) */
    j.cn=(Number(j.cn)||0)+1;if(passed)j.cok=(Number(j.cok)||0)+1;
    if(j.cn<N)return'';
    const ok=N>=3?j.cok>=2:j.cok>=N;
    j.cn=0;j.cok=0;
    if(ok){j.c='ok';j.okd=d;return'ok'}
    return'';                                     /* 못 채우면 도전 중 그대로(내리지 않아요) */
  }
  if(j.vd&&d>j.vd&&(p.track===2||p.track==null)){                  /* 한걸음을 마친 차시의 지연 확인 */
    j.vn=(Number(j.vn)||0)+1;if(passed)j.vok=(Number(j.vok)||0)+1;
    if(j.vn<N)return'';
    const low=N>=3?j.vok<=1:j.vok===0;
    j.vn=0;j.vok=0;delete j.vd;
    if(low){p.track=1;j.dn=d;j.dw='late';return'down'}
  }
  return'';
}
/** 한걸음 차시 마무리에서 '같은 유형 2번 연속 틀림'이 나왔을 때. true면 첫걸음으로 내려요(하루 두 번째부터) */
function onRescue(p,d){
  const j=rec(p);
  j.r=obj(j.r)&&j.r.d===d?j.r:{d,n:0};
  j.r.n++;
  if(j.r.n>=2){p.track=1;j.dn=d;j.dw='rescue';j.r.n=0;j.w={d,n:0};return true}
  return false;
}
/** [T211] 한걸음 문제 하나를 마쳤을 때. a = { free 단계 안내 없이 푼 문제(차시 마무리 · 계단 바로 풀기), ok 한 번에 맞힘, revealed 단계별 정답 확인 [0|1…] }
    안내 없이 3번 연속 틀리거나, 한 문제에서 정답 확인이 2번 이상이면 첫걸음으로 내려요. 돌려주는 값: 'streak' · 'reveal' · '' */
const STREAK=3,REVEAL=2;
function onSlip(p,a,d){
  const j=rec(p),A=a||{};
  const rv=Array.isArray(A.revealed)?A.revealed.filter(x=>Number(x)>0).length:Number(A.revealed)||0;
  if(A.free){j.w=obj(j.w)&&j.w.d===d?j.w:{d,n:0};j.w.n=A.ok?0:(Number(j.w.n)||0)+1}
  const why=rv>=REVEAL?'reveal':A.free&&j.w.n>=STREAK?'streak':'';
  if(why){p.track=1;j.dn=d;j.dw=why;j.w={d,n:0};if(obj(j.r))j.r.n=0}
  return why;
}
/** 🌳 문이 열렸나: 도전을 열었거나 확정했거나, 이미 두걸음을 마쳤거나(또는 하는 중), 나의 길·단원 걸음이 🌳 */
function isOpen(p,unitTrack){
  const s=stateOf(p);
  return s==='try'||s==='ok'||Number(p&&p.trackDone)>=3||unitTrack===3||(p&&p.track===3);   /* 예전에 스스로 🌳를 고른 차시는 그대로 열어 둬요 */
}

/* ── 화면 ── */
const P=lid=>(typeof prog==='function'?prog(lid):(DB[lid]=DB[lid]||{}));
const keep=()=>{if(typeof save==='function')save()};
const unitTr=lid=>{const f=/** @type {any} */(window).unitActiveTrack;return typeof f==='function'?f(lesOf(lid).unit||'solid'):2};
function go(lid,tab){
  const h='#'+lid+(tab?'-'+tab:'');
  if(typeof location!=='object')return;
  if(location.hash===h&&window.HG_TRACKS)HG_TRACKS.viewTrackLesson(lid,tab);else location.hash=h;
}
function taster(lid){
  const spec=window.HG_TRACKS&&HG_TRACKS.specs[lid];
  const list=(spec&&Array.isArray(spec.compoundList)?spec.compoundList:[]).filter(c=>spec.genCompound&&typeof spec.genCompound[c.id]==='function');
  if(!list.length)return null;
  const c=list[0],seed=((typeof newSeed==='function'?newSeed():301)%99999)+1;
  return{cid:c.id,nm:c.nm||c.id,seed,gen:`${lid}:${String(c.id).toLowerCase()}`,prob:spec.genCompound[c.id](seed)};
}
/** 도전: 두걸음 문제 하나를 맛보기로 먼저(글 안내 대신 직접 겪기) */
function startChallenge(host,lid){
  const p=P(lid),t=taster(lid),L=lesOf(lid);
  const open=()=>{openChallenge(p,day());keep();go(lid,'steps')};
  if(!host||!t||typeof renderProblem!=='function'){open();return true}
  host.innerHTML=`<div class="ct-chk-bar"><b>🌳 두걸음 맛보기</b><span>한 문제만 먼저 풀어 봐요</span></div><div class="ct-card" id="jdHost"></div>`;
  const TK=/** @type {any} */(window).HG_TRACKS;
  renderProblem($('#jdHost',host),t.prob,{mode:'final',split:TK&&TK.T3_SPLIT,visual:(L.unit||'solid')!=='solid',rep:{lesson:lid,gen:t.gen,seed:t.seed},onDone:({good,wrongs,usedSteps,mode,stepWrongs,revealed,box})=>{
    const ok=good&&wrongs===0&&!usedSteps;   /* [T240] 쪼개서 풀어 맞히면 '도움 받음' — 문은 열어 주되 한 번에 푼 것과 나눠 기록 */
    const help=good&&wrongs===0&&!!usedSteps;
    if(TK&&typeof TK.t3Rec==='function')TK.t3Rec(lid,t.cid,{good,wrongs,usedSteps});
    if(typeof logAttempt==='function')logAttempt({lesson:lid,kind:'practice',good,wrongs,mode,gen:t.gen,seed:t.seed,ptype:t.prob&&t.prob.ptype,stepWrongs,revealed,mixed:true});
    const mk=(txt,cls,fn)=>{const b=document.createElement('button');b.type='button';b.className='btn '+cls;b.textContent=txt;b.onclick=fn;box.appendChild(b)};
    if(ok||help){
      box.insertAdjacentHTML('afterbegin',`<span style="flex-basis:100%;font-size:15px">${ok?'맞혔어요! 두걸음 문이 열렸어요.':'쪼개서 풀어 맞혔어요. 두걸음에서 혼자 푸는 힘을 길러요.'}</span>`);
      mk('🌳 두걸음 시작하기 →','primary',open);
    }else{
      box.insertAdjacentHTML('afterbegin','<span style="flex-basis:100%;font-size:15px">두걸음은 이런 문제예요. 지금 막혀도 괜찮아요.</span>');
      mk('🌿 한걸음에서 조금 더 →','primary',()=>go(lid,'steps'));
      mk('🌳 그래도 도전할래요','ghost',open);
    }
  }});
  return true;
}
/** 차시 화면 위 걸음 단추. true를 돌려주면 엔진은 걸음을 바꾸지 않아요 */
function pill(lid,k,host){
  if(k!==3)return false;
  const p=P(lid);
  if(isOpen(p,unitTr(lid)))return false;
  if(stateOf(p)==='q')return startChallenge(host,lid);
  if(typeof toast==='function')toast('🌳 두걸음은 🌿 한걸음 차시 마무리를 잘 통과하면 열려요.');
  return true;
}
function locked(lid,k){return k===3&&!isOpen(P(lid),unitTr(lid))&&stateOf(P(lid))!=='q'}
/** 지금 이 차시의 걸음(차시에 정한 걸음, 없으면 단원 걸음) */
const trOf=(p,lid)=>p.track===1||p.track===2||p.track===3?p.track:unitTr(lid);
/** 차시 마무리의 '2번 연속 틀림' 화면. true면 여기서 화면을 그렸어요 */
function rescue(body,lid,cfg,item){
  const p=P(lid),d=day(),tr=trOf(p,lid);
  if(tr===3&&stateOf(p)==='try'){
    body.innerHTML=`<div class="ct-rescue"><h3>두 번 연속 막혔어요</h3><p>괜찮아요. 🌳 두걸음 문은 열어 둘게요. 🌿 한걸음에서 조금 더 다지고 다시 와요.</p>
      <div class="next-row" style="justify-content:flex-start"><button type="button" class="btn primary" id="jdBack">🌿 한걸음에서 조금 더 →</button><button type="button" class="btn ghost" id="jdStay">${item.rescueBtn}</button></div></div>`;
    $('#jdBack',body).onclick=()=>{p.track=2;keep();go(lid,'steps')};
    $('#jdStay',body).onclick=()=>cfg.onRescue(item);
    return true;
  }
  if(tr===2&&onRescue(p,d)){
    keep();
    downScreen(body,lid,p);
    return true;
  }
  keep();
  return false;
}
/** '🌱 바탕 다지기가 열렸어요' 화면: 개념 지도에서 아직 다지지 않은 가장 가까운 바탕으로 먼저(T89) */
function downScreen(body,lid,p){
  const M=/** @type {any} */(window).HG_CMAP,wb=M?M.weakBase(lid,DB):null;   /* [T89] 개념 지도에서 아직 다지지 않은 가장 가까운 바탕 */
  body.innerHTML=`<div class="ct-rescue"><h3>🌱 바탕 다지기가 열렸어요</h3><p>${wb?`먼저 바탕인 <b>${wb.nm}</b>부터 다지고, 이 차시는 🌱 첫걸음으로 다시 가요.`:'이 차시를 🌱 첫걸음부터 차근차근 다시 가요.'}</p>
    <div class="next-row" style="justify-content:flex-start">${wb?`<a class="btn primary" id="jdBase" href="${wb.href}">${wb.kind==='calc'?'🧮':wb.kind==='mean'?'🌱':'📘'} ${wb.nm} 다지러 가기 →</a><button type="button" class="btn ghost" id="jdDown">🌱 이 차시 첫걸음으로</button>`:'<button type="button" class="btn primary" id="jdDown">🌱 첫걸음으로 가기 →</button>'}</div></div>`;
  if(wb){rec(p).wb=wb.id;keep()}
  $('#jdDown',body).onclick=()=>go(lid,'');
}
/** [T211] 한걸음 문제를 마칠 때마다 엔진 · 계단이 불러요. true면 첫걸음으로 내리고 host에 안내 화면을 그렸어요 */
function slip(host,lid,a){
  const p=P(lid);
  if(trOf(p,lid)!==2)return false;              /* 🌱 · 🌳(도전 중 포함)은 세지 않아요 */
  const why=onSlip(p,a,day());
  keep();
  if(!why)return false;
  if(host)downScreen(host,lid,p);
  return true;
}
/** 한걸음 차시 마무리 통과: 당일 기준을 채웠으면 도전할 수 있음으로, 다음 날부터 지연 확인을 세요 */
function t2Pass(lid,results){
  const p=P(lid),d=day(),j=rec(p);
  if(qualifies(results))markQualified(p,d);
  if(j.c!=='try'&&j.c!=='ok'){j.vd=d;j.vn=0;j.vok=0}
  keep();
}
/** 갈림길에 '도전' 버튼을 보일까(🌱→🌿는 그대로, 🌿→🌳만 기준을 봐요) */
function canChallenge(lid,finishedTrack){
  if(finishedTrack!==2)return true;
  const p=P(lid);
  return stateOf(p)!==''||isOpen(p,unitTr(lid));
}
/** 단원을 통째로 🌳로 올릴 수 있나: 그 단원 차시의 절반 이상이 당일 기준을 채웠거나 도전·확정 */
function unitCount(dbObj,ids){return ids.filter(id=>{const p=obj(dbObj[id]);return p&&(stateOf(p)!==''||Number(p.trackDone)>=3)}).length}
function canUnit(u,nextTr){
  if(nextTr!==3)return true;
  const ids=(typeof LESSONS!=='undefined'&&Array.isArray(LESSONS)?LESSONS:[]).filter(l=>(l.unit||'solid')===u).map(l=>l.id);
  return ids.length>0&&unitCount(DB,ids)*2>=ids.length;
}
function review(lid,passed,d){
  const p=obj(DB[lid]);if(!p)return;
  const r=onReview(p,!!passed,d||day(),typeCount(lid));
  if(!r)return;
  keep();
  if(typeof toast!=='function')return;
  const L=lesOf(lid);
  toast(r==='ok'?`🌳 『${L.title}』 두걸음 확정! 며칠 뒤에도 기억하고 있었어요.`:`🌱 『${L.title}』 바탕 다지기가 열렸어요.`);
}
/** 교사 화면용: 학생 기록에서 차시별 판정 상태 {lid:'ok'|'try'|'q'|'down'} */
function summary(dbObj){
  /** @type {Record<string,string>} */const out={};const d=obj(dbObj)||{};
  Object.keys(d).forEach(k=>{const p=obj(d[k]);if(!p||!obj(p.jd))return;const s=stateOf(p)||(p.jd.dn&&p.track===1?'down':'');if(s)out[k]=s});
  return out;
}
window.HG_JUDGE={qualifies,stateOf,markQualified,openChallenge,onReview,onRescue,onSlip,slip,isOpen,startChallenge,pill,locked,rescue,t2Pass,canChallenge,canUnit,unitCount,review,summary};
})();
