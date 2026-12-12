/* [T99] 처음 배치: 이 차시를 어느 걸음에서 시작할지 6문제로 찾아요 (HG_PLACE)
   설계(선생님 결정 2026-12-03 「걸음 판정 규칙」): 선수 개념 2개에서 4문항 + 표준 유형 사전 문항 2개.
     🌱 첫걸음: 선수 문항 정답률 60% 미만, 또는 같은 개념 2문항을 모두 틀림
     🌳 두걸음: 선수 문항 전부 정답 + 표준 유형 2문항을 단계·힌트 없이 정답
     🌿 한걸음: 그 밖(애매할 때의 기본값)
   '정답'은 한 번에 맞힌 것만 세요(틀린 뒤 고침·정답 확인·단계 펼치기는 아님).
   언제: 차시에 들어왔는데 그 차시 걸음을 정한 적도 시작한 적도 없을 때, 차시 화면 위에 카드 한 장. '그냥 시작할게요'도 있어요.
   기록: DB[차시].place = {d 날짜, tr 정한 걸음 1~3, pre [맞힌 수, 문항 수], std [맞힌 수, 문항 수], weak 흔들린 바탕 id, skip 1(건너뜀)}
   결과는 DB[차시].track에 넣어요(학생이 걸음 단추로 언제든 바꿀 수 있어요). 🌳는 수행 증거가 있으니 걸음 판정의 잠금도 열려요. */
(()=>{
'use strict';
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:null;
const W=/** @type {any} */(window);
const NM={1:'🌱 첫걸음',2:'🌿 한걸음',3:'🌳 두걸음'};

/* ── 화면 없는 규칙 ── */
/** 선수 개념 두 개: 개념 지도에서 이 차시의 뜻 바탕(바탕 다지기가 있는 것) 먼저, 그다음 기초 연산 주제, 그래도 모자라면 앞 차시
 * @returns {{kind:'mean'|'calc'|'les',id:string,nm:string}[]} */
function concepts(lid){
  const M=W.HG_CMAP,B=W.HG_BASE,C=typeof CALC!=='undefined'?CALC:[];
  if(!M)return[];
  const b=M.baseOf(lid),out=[];
  b.mean.forEach(id=>{if(B&&B.has(id)&&out.length<2)out.push({kind:'mean',id,nm:B.TOPICS[id].short})});
  b.calc.forEach(id=>{const T=C.find(t=>t.id===id);if(T&&out.length<2&&calcOk(T))out.push({kind:'calc',id,nm:T.nm})});
  const LS=typeof LESSONS!=='undefined'?LESSONS:[];
  b.les.forEach(id=>{const L=LS.find(x=>x.id===id);if(L&&out.length<2&&stdTypes(id).length)out.push({kind:'les',id,nm:L.title})});
  return out;
}
/** 기초 연산 주제 문제가 이 화면의 답 넣기(수·보기)로 풀리는지 */
function calcOk(T){
  try{for(const L of [1,2]){const q=T.gen(Math.min(L,(T.lv||[1,2]).length),mulberry(7+L));if(!q||!q.q||!(q.type==null||q.type==='num')||!Number.isFinite(Number(q.ans)))return false}return true}catch(e){return false}
}
/** 기초 연산 문제 하나를 단계 문제 모양으로 */
function fromCalc(T,L,seed){
  const q=T.gen(L,mulberry(seed));
  return{ptype:'place:calc:'+T.id,title:q.q,steps:[{q:'답을 써요.',type:'num',ans:Number(q.ans),suffix:q.suffix,hint:'천천히 다시 계산해 봐요. 모르면 정답 확인을 눌러도 괜찮아요.',ok:'맞아요!'}]};
}
/** 표준 유형 두 개(이 차시 🌿 유형 앞의 두 개) */
function stdTypes(lid){
  const TL=(typeof PTYPES==='object'&&PTYPES&&PTYPES[lid])||[],G=typeof GEN==='object'&&GEN?GEN:{};
  return TL.filter(t=>typeof tyKey==='function'&&typeof G[tyKey(lid,t.no)]==='function').slice(0,2);
}
/** 문제 목록 [{kind:'pre'|'std', c 개념 id, nm, prob}] — 선수 개념이 없으면 빈 목록(배치하지 않아요) */
function items(lid,seed){
  const cs=concepts(lid);if(!cs.length)return[];
  const out=[],C=typeof CALC!=='undefined'?CALC:[];
  cs.forEach((c,ci)=>{
    for(let k=0;k<(cs.length===1?4:2);k++){
      const sd=(seed+ci*101+k*37)%99991+1;
      if(c.kind==='mean'){const T=W.HG_BASE.TOPICS[c.id],g=(k*2+ci)%T.gens.length;out.push({kind:'pre',c:c.id,nm:c.nm,prob:W.HG_BASE.make(c.id,g,sd)})}
      else if(c.kind==='calc'){const T=C.find(t=>t.id===c.id);out.push({kind:'pre',c:c.id,nm:c.nm,prob:fromCalc(T,Math.min(k%2+1,(T.lv||[1,2]).length),sd)})}
      else{const ts=stdTypes(c.id),t=ts[k%ts.length];out.push({kind:'pre',c:c.id,nm:'앞 차시 · '+c.nm,prob:GEN[tyKey(c.id,t.no)](sd)})}
    }
  });
  stdTypes(lid).forEach((t,k)=>{const sd=(seed+500+k*53)%99991+1;out.push({kind:'std',c:'ty'+t.no,nm:'유형 '+t.no,prob:GEN[tyKey(lid,t.no)](sd)})});
  return out.filter(x=>x.prob);
}
/** 결과 → 걸음. res = [{kind, c, ok}] (ok = 한 번에 맞힘)
 * @returns {{tr:1|2|3, pre:[number,number], std:[number,number], weak:string}} */
function decide(res){
  const pre=res.filter(x=>x.kind==='pre'),std=res.filter(x=>x.kind==='std');
  const pOk=pre.filter(x=>x.ok).length,sOk=std.filter(x=>x.ok).length;
  const byC={};pre.forEach(x=>{(byC[x.c]=byC[x.c]||[]).push(!!x.ok)});
  const bothWrong=Object.keys(byC).find(c=>byC[c].length>=2&&byC[c].every(v=>!v))||'';
  const firstWrong=(pre.find(x=>!x.ok)||{}).c||'';
  let tr=2;
  if(!pre.length)tr=2;
  else if(pOk/pre.length<0.6||bothWrong)tr=1;
  else if(pOk===pre.length&&std.length>=2&&sOk===std.length)tr=3;
  return{tr:/** @type {1|2|3} */(tr),pre:[pOk,pre.length],std:[sOk,std.length],weak:bothWrong||firstWrong};
}
/** 카드를 보여 줄까: 걸음을 정한 적 없고, 시작하지 않았고, 배치한 적 없고, 선수 개념이 있을 때 */
function want(lid,dbObj){
  const p=obj(obj(dbObj)&&dbObj[lid])||{};
  if(p.track===1||p.track===2||p.track===3||obj(p.place))return false;
  if(p.concept||p.explore||Number(p.steps)>0||Number(obj(p.prac)&&p.prac.solved)>0||obj(p.jd))return false;
  return concepts(lid).length>0;
}
/** 기록 남기기(화면 없이) */
function record(dbObj,lid,dec,d){
  const p=dbObj[lid]=obj(dbObj[lid])||{};
  p.place={d,tr:dec.tr,pre:dec.pre,std:dec.std,weak:dec.weak};
  p.track=dec.tr;
  return p.place;
}

/* ── 화면 ── */
function href(lid){return'#'+lid}
function weakLink(id){const B=W.HG_BASE;if(B&&B.has(id))return{href:'#base-'+id,nm:B.TOPICS[id].short};
  const L=(typeof LESSONS!=='undefined'?LESSONS:[]).find(x=>x.id===id);if(L)return{href:'#'+id,nm:'앞 차시 · '+L.title};const T=(typeof CALC!=='undefined'?CALC:[]).find(t=>t.id===id);return T?{href:'#calc-'+id,nm:T.nm}:null}
/** 차시 화면 위에 카드 한 장(엔진 viewTrackLesson의 끼울 자리) */
function offer(lid,app,body){
  if(!app||!body||typeof DB!=='object'||!want(lid,DB))return;
  const cs=concepts(lid),n=items(lid,1).length;
  const card=document.createElement('div');
  card.className='card panel pl-offer';card.id='plOffer';
  card.innerHTML=`<div style="display:flex;gap:10px;align-items:flex-start"><span style="font-size:var(--fs-24)" aria-hidden="true">🧭</span><div><b>어디서 시작할까요?</b><p style="margin:4px 0 0">${n}문제로 이 차시에 맞는 걸음을 골라 줄게요. 시험이 아니에요.</p><p class="muted" style="margin:4px 0 0">${cs.map(c=>c.nm).join(' · ')} + 이 차시 기본 문제</p></div></div>
    <div class="next-row" style="justify-content:flex-start;margin-top:10px"><button type="button" class="btn primary" id="plGo">내 걸음 찾기 →</button><button type="button" class="btn ghost" id="plSkip">그냥 시작할게요</button></div>`;
  const tabs=app.querySelector('.ct-tabs');   /* 차시 화면에서 가장 먼저 보이게: 제목 바로 밑 */
  app.insertBefore(card,tabs||body);
  {const lh=app.querySelector('.lh-now');if(lh)lh.remove()}   /* [T144] 출발점 찾기가 먼저: '지금 할 일'은 겹치니 빼요 */
  /** @type {any} */(card.querySelector('#plGo')).onclick=()=>run(lid,app);
  /** @type {any} */(card.querySelector('#plSkip')).onclick=()=>{const p=DB[lid]=obj(DB[lid])||{};p.place={d:typeof today==='function'?today():'',skip:1};if(typeof save==='function')save();card.remove()};
}
function run(lid,app){
  const L=(typeof LESSONS!=='undefined'&&LESSONS.find(x=>x.id===lid))||{title:lid,no:''};
  const seed0=typeof newSeed==='function'?newSeed():11,Q=items(lid,seed0),res=[];let k=0;
  if(!Q.length)return;
  app.innerHTML=`<div class="ct-head"><div class="ct-head-top"><span class="ct-brand-tag">🧭 내 걸음 찾기 · ${L.no}차시</span></div><div class="ct-title-row"><h1>${L.title}</h1></div></div><div id="plBody"></div>`;
  const body=/** @type {any} */(app.querySelector('#plBody'));
  const draw=()=>{
    if(k>=Q.length){finish();return}
    const it=Q[k];
    body.innerHTML=`<div class="ct-chk-bar"><b>${it.kind==='std'?'이 차시 기본 문제':it.nm}</b><span>${k+1} / ${Q.length}</span></div><p class="muted" style="margin:4px 0 8px">${it.kind==='std'?'아직 안 배웠으면 정답 확인을 눌러도 괜찮아요.':'모르면 정답 확인을 눌러도 괜찮아요. 찍지 않는 게 더 도움이 돼요.'}</p><div class="ct-card" id="plHost"></div>`;
    renderProblem(document.querySelector('#plHost'),it.prob,{mode:it.kind==='std'?'final':'steps',visual:true,onDone:({good,wrongs,usedSteps,stepWrongs,revealed,box,mode})=>{
      const ok=!!good&&wrongs===0&&(it.kind!=='std'||!usedSteps);
      res.push({kind:it.kind,c:it.c,ok});
      if(typeof logAttempt==='function')logAttempt({lesson:lid,kind:'place',good,wrongs,mode,gen:'place:'+it.c,seed:0,ptype:it.prob.ptype||'',stepWrongs,revealed});
      const nb=document.createElement('button');nb.type='button';nb.className='btn primary';
      nb.textContent=k+1<Q.length?'다음 →':'결과 보기 →';nb.onclick=()=>{k++;draw()};box.appendChild(nb);
    }});
  };
  const finish=()=>{
    const dec=decide(res),d=typeof today==='function'?today():'';
    record(DB,lid,dec,d);
    if(typeof save==='function')save();
    if(typeof award==='function')award(5,'place:'+lid,'내 걸음을 찾았어요');
    const wl=dec.tr===1?weakLink(dec.weak):null;
    const why=dec.tr===1?'바탕부터 차근차근 가면 더 빨라요.':dec.tr===3?'바탕도 기본 문제도 혼자 풀었어요. 어려운 문제로 바로 가요.':'바탕은 괜찮아요. 기본 유형부터 익혀요.';
    body.innerHTML=`<div class="ct-card"><div class="feedback ok"><b>여기서 시작해요: ${NM[dec.tr]}</b><br>${why}</div>
      <p class="muted">바탕 ${dec.pre[0]} / ${dec.pre[1]} · 기본 문제 ${dec.std[0]} / ${dec.std[1]} (한 번에 맞힌 수) · 걸음은 차시 위 단추로 언제든 바꿀 수 있어요.</p>
      <div class="next-row" style="justify-content:flex-start"><a class="btn primary" href="${href(lid)}" id="plStart">${NM[dec.tr]}으로 시작하기 →</a>${wl?`<a class="btn ghost" href="${wl.href}">바탕 먼저 · ${wl.nm}</a>`:''}</div></div>`;
    const st=/** @type {any} */(body.querySelector('#plStart'));
    if(st)st.onclick=e=>{if(typeof location==='object'&&location.hash===href(lid)&&typeof route==='function'){e.preventDefault();route()}};
  };
  draw();
}
/** 교사 화면용: 학생 기록에서 차시별 배치 {차시:{tr,pre,std,weak,d}|{skip}} */
function summary(dbObj){const out={},d=obj(dbObj)||{};Object.keys(d).forEach(k=>{const p=obj(d[k]);if(p&&obj(p.place))out[k]=p.place});return out}
W.HG_PLACE={concepts,items,decide,want,record,offer,summary};
})();
