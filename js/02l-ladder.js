/* [T101] 🌿 한걸음 유형 익히기 '목표 문제 → 직행 또는 계단' — HG_LADDER
 * 차시 글(lessons/<차시>/content.js)이 유형마다 계단을 등록하면 그 유형만 이 흐름으로 바뀌어요. 등록이 없는 유형은 예전 그대로.
 *   ladder: { 유형번호: { goal, ex, s2:[…], rev, mix? } }   모두 seed => 문제(renderProblem 모양)
 *     goal 목표 문제(안내 없는 꼴) · ex 빈칸 예제(풀이를 보여 주고 마지막 줄만 채움) · s2 목표 꼴 새 숫자(1~2칸)
 *     rev 마지막 칸: 풀이 순서만 외워서는 못 풀고 뜻을 알아야 푸는 문제(안내 없음, T125). 보통은 거꾸로 구하기(구하는 것과 주어진 것을 바꿈).
 *         다른 꼴이면 revName('전개도로 구하기') · revShort('전개도')로 이름을 달아요
 *     · mix 차시 마무리에 섞을 꼴(없으면 goal, false면 예전 그대로)
 *     문제에 calc:{base|topic, explain}을 주면 ex·s2 칸 밑에 '계산이 어렵나요?'가 떠요(rev·goal·마무리에는 없어요)
 *   ladderOdd: { label, gen }   차시 마무리에 한 문제만 섞는 '그 개념이 아닌 문제'
 * 흐름: 목표 문제를 한 번에 맞히면 그 유형은 끝(직행). 틀리거나 '단계로 배우기'를 누르면 ex → s2 → rev, rev를 맞혀야 끝.
 * 기록: DB[차시].ld[유형번호] = { st 지금 칸, done 'd' 직행 | 'l' 계단, d 끝낸 날, h 계산 도움을 누른 횟수, gs 목표 문제 seed }
 * 규칙의 뜻은 선생님 설계 문서(총정리 2-1 라 · 마)에 있어요. 엔진(js/02t-track-engine.js)에는 끼울 자리 2줄.
 */
(()=>{
'use strict';

/* ── 화면 없는 규칙 ── */
const isObj=v=>v&&typeof v==='object'&&!Array.isArray(v);
const fn=v=>typeof v==='function';
const J=()=>/** @type {any} */(window).HG_JUDGE;   /* [T211] 걸음 판정(js/02j-judge.js) */
function ladderOf(spec,no){const L=isObj(spec)&&isObj(spec.ladder)?spec.ladder[no]:null;return isObj(L)&&fn(L.goal)&&fn(L.ex)&&fn(L.rev)&&Array.isArray(L.s2)&&L.s2.length>=1&&L.s2.every(fn)?L:null}
function stages(L){return['goal','ex'].concat(L.s2.map((_,i)=>'s2'+i),['rev'])}
function genOf(L,st){return st==='goal'?L.goal:st==='mix'?(fn(L.mix)?L.mix:L.goal):st==='ex'?L.ex:st==='rev'?L.rev:L.s2[+String(st).slice(2)]}
const key=(lid,no,st)=>`ld_${lid}_${no}_${st}`;
const oddKey=lid=>`ld_${lid}_odd`;
function recOf(p,no){if(!isObj(p.ld))p.ld={};if(!isObj(p.ld[no]))p.ld[no]={st:0};const R=p.ld[no];if(!(R.st>=0))R.st=0;return R}
/** 목표 문제를 한 번에 맞혔을 때 */
function direct(R,d){R.done='d';R.d=d;return'done'}
/** 목표 문제를 틀렸거나 '단계로 배우기'를 눌렀을 때 */
function toLadder(R){if(R.st<1)R.st=1;return R.st}
/** 계단 한 칸을 해냈을 때: 다음 칸 이름 또는 'done' */
function advance(R,L,d){const S=stages(L);if(R.st<1)R.st=1;if(R.st>=S.length-1){R.done='l';R.d=d;return'done'}R.st++;return S[R.st]}
/** 이 유형을 끝냈는지 */
function isDone(p,no){const R=isObj(p)&&isObj(p.ld)&&p.ld[no];return!!(R&&R.done)}

/* ── 생성기 등록: 신고·복습 노트가 같은 문제를 다시 만들 수 있게 GEN에 이름을 줘요 ── */
function sync(){
  const T=window.HG_TRACKS;if(!T||!isObj(T.specs)||typeof GEN!=='object')return 0;
  let n=0;
  Object.keys(T.specs).forEach(lid=>{
    const sp=T.specs[lid];
    Object.keys(isObj(sp.ladder)?sp.ladder:{}).forEach(no=>{
      const L=ladderOf(sp,no);if(!L)return;
      stages(L).concat(['mix']).forEach(st=>{const k=key(lid,no,st),g=genOf(L,st);GEN[k]=seed=>g(seed);if(typeof LESSON_OF==='object')LESSON_OF[k]=lid;n++});
    });
    if(isObj(sp.ladderOdd)&&fn(sp.ladderOdd.gen)){const k=oddKey(lid);GEN[k]=seed=>sp.ladderOdd.gen(seed);if(typeof LESSON_OF==='object')LESSON_OF[k]=lid;n++}
  });
  return n;
}

/* ── 차시 마무리: 계단이 있는 유형은 목표 꼴로, 그 개념이 아닌 문제 한 문제를 섞어요 ── */
function practice(lid,spec,items){
  if(!Array.isArray(items))return items;
  items.forEach(it=>{
    const L=ladderOf(spec,it.tyNo);if(!L||L.mix===false)return;
    const k=key(lid,it.tyNo,'mix');if(typeof GEN!=='object'||!fn(GEN[k]))return;
    it.genKey=k;it.makeProb=sd=>GEN[k](sd);
  });
  const O=isObj(spec)&&isObj(spec.ladderOdd)?spec.ladderOdd:null,ok=oddKey(lid);
  if(O&&typeof GEN==='object'&&fn(GEN[ok])&&!items.some(x=>x.key==='odd')&&items.length){
    const seed=(typeof newSeed==='function'?newSeed():77)%99999+1;
    const at=1+seed%items.length;   /* 맨 앞은 피해요 */
    items.splice(at,0,{key:'odd',tyNo:0,label:O.label||'먼저 살펴보기',genKey:ok,seed,makeProb:sd=>GEN[ok](sd),
      rescueDesc:O.rescue||'문제를 풀기 전에 먼저 살펴볼 것이 있어요. 유형 카드를 다시 보고 와요.',rescueBtn:'유형 다시 보러 가기 →'});
  }
  return items;
}

/** [T103] 숫자 뒤 조사 맞추기: 12이에요 → 12예요, 3를 → 3을 (숫자를 읽었을 때 받침이 있는지로). 차시 계단 문제가 같이 써요 */
const nj=s=>String(s).replace(/(\d)((?:<\/b>)?)(이에요|예요|으로|로|을|를|은|는|이|가)(?![가-힣])/g,(m,d,t,p)=>{const bat=/[013678]/.test(d),rl=/[178]/.test(d);
  const o=/요$/.test(p)?(bat?'이에요':'예요'):/로$/.test(p)?(bat&&!rl?'으로':'로'):/[을를]/.test(p)?(bat?'을':'를'):/[은는]/.test(p)?(bat?'은':'는'):(bat?'이':'가');return d+t+o});
function njProb(P){if(!P)return P;P.title=nj(P.title);if(P.finalQ)P.finalQ=nj(P.finalQ);P.steps.forEach(s=>{s.q=nj(s.q);if(s.hint)s.hint=nj(s.hint);if(s.ok)s.ok=nj(s.ok)});if(P.calc&&P.calc.explain)P.calc.explain=nj(P.calc.explain);return P}
/** [T102] [복습 추천]·🌳 확정 확인에 낼 생성기 이름: 계단 유형은 목표 꼴(mix). 계단이 없거나 mix:false면 '' (예전 생성기 그대로) */
function revKey(lid,no){
  const sp=window.HG_TRACKS&&isObj(HG_TRACKS.specs)?HG_TRACKS.specs[lid]:null,L=ladderOf(sp,no);
  if(!L||L.mix===false)return'';
  const k=key(lid,no,'mix');return typeof GEN==='object'&&fn(GEN[k])?k:'';
}
/** [T102] 교사 화면용: 학생들 기록에서 계단 기록 모으기(화면 없음). students: [{sid, data}] */
function collectAll(students){
  const out={direct:0,ladder:0,help:[],mid:[],stuck:[]};
  (students||[]).forEach(s=>{
    const d=isObj(s&&s.data)?s.data:{};
    Object.keys(d).forEach(l=>{
      if(l[0]==='_'||!isObj(d[l])||!isObj(d[l].ld))return;
      Object.keys(d[l].ld).forEach(no=>{
        const R=d[l].ld[no];if(!isObj(R))return;
        if(R.done==='d')out.direct++;else if(R.done==='l')out.ladder++;
        if(Number(R.h)>0)out.help.push({s,l,no,h:Number(R.h),done:R.done||''});
        if(!R.done&&Number(R.st)>=1)out.mid.push({s,l,no,st:Number(R.st)});
        if(isObj(R.sk))Object.keys(R.sk).forEach(cell=>{const c=R.sk[cell];if(isObj(c)&&(Number(c.w)>0||Number(c.i)>0))out.stuck.push({s,l,no,cell,w:Number(c.w)||0,i:Number(c.i)||0})});   /* [T227] 칸별 틀림 · 멈춤(HG_STUCK) */
      });
    });
  });
  out.help.sort((a,b)=>b.h-a.h);
  return out;
}
/** [T102] 교사 화면 '걸음 판정' 상자에 덧붙일 글(없으면 '') */
function teacherHTML(students,nm){
  const C=collectAll(students);if(!(C.direct+C.ladder+C.help.length+C.mid.length+C.stuck.length))return'';
  nm=fn(nm)?nm:(s=>s.sid);
  const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const lesNm=l=>{const L=typeof LESSONS!=='undefined'&&Array.isArray(LESSONS)&&LESSONS.find(x=>x.id===l);return L?`${L.no}차시 ${L.title}`:l};
  const stNm=(l,no,st)=>{const sp=window.HG_TRACKS&&HG_TRACKS.specs[l],L=ladderOf(sp,no);return L?labOf(L,stages(L)[Math.min(st,stages(L).length-1)]):''};
  const cellNm=(l,no,cell)=>{const sp=window.HG_TRACKS&&HG_TRACKS.specs[l],L=ladderOf(sp,no);return L?labOf(L,cell):cell};
  const ul=rows=>`<ul style="margin:6px 0 0;padding-left:20px;line-height:1.7">${rows.slice(0,30).join('')}${rows.length>30?`<li class="muted">… 그 밖에 ${rows.length-30}건</li>`:''}</ul>`;
  return`<div style="margin-top:14px"><b>🌿 유형 익히기 계단</b><div class="muted" style="font-size:14px">목표 문제를 한 번에 풀어 끝낸 유형 ${C.direct}건 · 계단을 밟아 거꾸로 구하기까지 끝낸 유형 ${C.ladder}건</div>
    ${C.help.length?`<div style="margin-top:8px"><b>🤔 '계산이 어렵나요?'를 누른 학생 <span class="muted">${C.help.length}</span></b>${ul(C.help.map(r=>`<li><b>${esc(nm(r.s))}</b> · ${esc(lesNm(r.l))} 유형 ${esc(r.no)} · ${r.h}번${r.done?'':' <span class="muted">· 아직 푸는 중</span>'}</li>`))}</div>`:''}
    ${C.stuck.length?`<div style="margin-top:8px"><b>🧱 계단 칸에서 막힌 곳 <span class="muted">${C.stuck.length}</span></b> <span class="muted" style="font-size:14px">틀림 = 그 칸 답을 틀림 · 멈춤 = 40초 넘게 안 누름 · 🙋 · 중간에 나감</span>${ul(C.stuck.map(r=>`<li><b>${esc(nm(r.s))}</b> · ${esc(lesNm(r.l))} 유형 ${esc(r.no)} · ${esc(cellNm(r.l,r.no,r.cell))} · 틀림 ${r.w} · 멈춤 ${r.i}</li>`))}</div>`:''}
    ${C.mid.length?`<div style="margin-top:8px"><b>계단을 밟는 중 <span class="muted">${C.mid.length}</span></b>${ul(C.mid.map(r=>`<li><b>${esc(nm(r.s))}</b> · ${esc(lesNm(r.l))} 유형 ${esc(r.no)} · 지금 ${esc(stNm(r.l,r.no,r.st))}</li>`))}</div>`:''}</div>`;
}

/* ── 화면 ── */
const LAB={goal:'🎯 목표',ex:'예제 채우기'};   /* [T157] 계단 칸에는 ①②③을 붙이지 않아요(탭 · 예제 안 번호와 겹쳐서, docs/NAMES.md) */
const revNm=L=>(L&&typeof L.revName==='string'&&L.revName)||'거꾸로 구하기';
const revSh=L=>(L&&typeof L.revShort==='string'&&L.revShort)||(L&&L.revName?L.revName:'거꾸로');
const labOf=(L,st)=>st==='rev'?revNm(L):LAB[st]||(L.s2.length>1?`혼자 ${(+st.slice(2)||0)+1}`:'혼자 풀기'); /* [T212] 휴대폰 한 줄(선생님 2026-12-12) */
const figHTML=prob=>{try{return prob&&prob.fig&&fn(prob.fig.svg)?prob.fig.svg(true,0)||'':''}catch(e){return''}};
const calcName=c=>{
  if(c.base&&window.HG_BASE&&HG_BASE.TOPICS&&HG_BASE.TOPICS[c.base])return'바탕 다지기 · '+(HG_BASE.TOPICS[c.base].short||HG_BASE.TOPICS[c.base].nm);
  const t=typeof CALC!=='undefined'&&c.topic&&CALC.find(x=>x.id===c.topic);return'기초 연산 · '+(t?t.nm:c.topic||'');
};

/* [T109] 빈칸 예제 모양: 번호 칸 + 글 칸(줄이 넘어가도 글 칸 안에서), 읽을 줄은 작고 흐리게, 물음은 굵게 보기 바로 위.
   exHTML([[번호, 글], …], [번호, 물음]) → 문제 단계의 q. 칸 번호 (1)(2)는 숨기고 맞힌 칸은 물음을 접어요 */
const EX_CSS=`.ldx .step .sn{display:none}.ldx .step{padding:12px 14px}
.ldx-r{display:grid;grid-template-columns:28px 1fr;column-gap:2px;row-gap:2px;font-size:var(--fs-15);line-height:1.5;color:var(--ink-soft)}
.ldx-r b{color:var(--ink)}.ldx-r .ldx-n,.ldx-q .ldx-n{text-align:left}
.ldx-q{display:grid;grid-template-columns:28px 1fr;column-gap:2px;margin-top:12px;font-size:var(--fs-18);line-height:1.45;font-weight:700;color:var(--ink)}
.ldx-q:first-child{margin-top:0}.ldx .step.done .ldx-r+.ldx-q{display:none}.ldx .step.done .ldx-r{margin-bottom:4px}
.ldx .choices{margin-top:12px;margin-left:30px}
/* [T111] 집중 화면: 계단 칸을 푸는 동안. 휴대폰은 머리줄을 붙여 두지 않고 칩 · 목표 문제를 줄여요. 표 그림은 작게, 넓은 화면은 그림 왼쪽 · 물음 오른쪽 */
.ld-goal{margin:8px 0;border:1.5px solid var(--line);border-radius:var(--r-sm);padding:8px 12px;font-size:var(--fs-15)}
.ld-goal summary{cursor:pointer;font-weight:700}.ld-goal[open] summary{margin-bottom:6px}
.ld-sm .prob-fig{padding:8px}.ld-sm .prob-fig svg{display:block;max-width:300px;margin:0 auto}
@media (min-width:700px){.ld-sm .prob-body{grid-template-columns:minmax(220px,.7fr) 1.3fr}}
/* [T113] 집중 화면(시안 '지금 느낌 그대로'): 계단 칸을 푸는 동안 화면 전체를 덮어요. 머리줄 한 줄 · 진행 막대([T157] 아래 막대 없음, ✋ 도움은 머리줄) */
.ld-fs{position:fixed;inset:0;z-index:40;overflow-y:auto;background:var(--paper);padding-bottom:80px}
body:has(.ld-fs){overflow:hidden}
.ld-top{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:8px;padding:6px 12px;background:var(--paper);border-bottom:1px solid var(--line)}
.ld-back{width:44px;height:44px;border:0;background:transparent;color:var(--ink);font-size:26px;line-height:1;cursor:pointer;border-radius:var(--r-sm)}
.ld-tt{flex:1;min-width:0;font-size:var(--fs-14);font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ld-pts{flex:none;padding:4px 10px;border:1.5px solid var(--ink);border-radius:var(--r-pill);background:var(--card);font-size:var(--fs-14);font-weight:700}
.ld-body{max-width:960px;margin:0 auto;padding:12px 16px 0}
.ld-prog{display:flex;gap:6px;margin:0 0 10px}
.ld-seg{flex:1 1 0;min-width:0}.ld-seg i{display:block;height:6px;border-radius:3px;background:var(--line)}
.ld-seg span{display:block;margin-top:4px;font-size:var(--fs-13);line-height:1.3;color:var(--ink-soft);word-break:keep-all}
.ld-seg.past i{background:var(--line-strong)}.ld-seg.done i{background:var(--ok)}.ld-seg.done span{color:var(--ok)}.ld-seg.on i{background:var(--ink)}.ld-seg.on span{color:var(--ink);font-weight:700}
.ld-fs .rep-row{display:none}
.ld .choices button.ld-wrong{background:var(--bad-soft);border-color:var(--bad);color:var(--bad);cursor:default}.ld .choices button.ld-wrong::after{content:"✕";margin-left:12px;font-weight:700}
.ld-fin{border:1.5px solid var(--ok);background:var(--ok-soft);border-radius:var(--r);padding:20px 18px;margin:6px 0 14px}
.ld-fin small{display:block;font-size:var(--fs-13);font-weight:700;color:var(--ok)}.ld-fin h3{margin:6px 0 0;font-family:var(--display);font-size:var(--fs-24);line-height:1.35}
.ld-acts{display:flex;flex-direction:column;gap:10px;max-width:420px}.ld-acts .btn{min-height:50px;justify-content:center;text-align:center}
.ld-note{margin:14px 0 0;font-size:var(--fs-14);color:var(--ink-soft)}
.ld-peek{border:1.5px solid var(--ink);background:var(--hi-soft);border-radius:var(--r);padding:16px;display:flex;flex-direction:column;gap:10px;max-width:420px}
.ld-fs .ld-goal{padding:6px 10px;margin:0 0 10px;background:var(--card)}
.ld-fs .ldx .step.done .ldx-r{display:none}.ld-fs .ldx .step.done{padding:8px 14px}
@media (max-width:600px){.ld-sm .prob-fig svg{max-width:230px}.ld-fs .prob-q{font-size:var(--fs-17)}.ld-fs .ld-goal .ldc-g{display:none}}
.ldx .step .ans,.ldx .step .expl{margin-left:30px}
/* [T148] 목표 문제: 파란 안내 상자 대신 작은 한 줄(주황 = 목표). 버튼 둘은 문제 바로 밑 */
.ld-kick{margin:4px 0 6px;font-size:var(--fs-14);font-weight:700;color:var(--ink)}.ld-kick span{font-weight:400;color:var(--ink-soft)}
.ld-go{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}.ld-go .btn{min-height:48px}`;
function exCSS(){if(typeof document==='undefined'||document.getElementById('hg-ldx-css'))return;const t=document.createElement('style');t.id='hg-ldx-css';t.textContent=EX_CSS;document.head.appendChild(t)}
const exHTML=(rows,ask)=>(rows&&rows.length?`<div class="ldx-r">${rows.map(([n,h])=>`<span class="ldx-n">${n||''}</span><div>${h}</div>`).join('')}</div>`:'')+
  (ask?`<div class="ldx-q"><span class="ldx-n">${ask[0]||''}</span><div>${ask[1]}</div></div>`:'');
/* [T112] 빈칸 예제 칸 만들기: 고르기 칸들(핵심 판단) + 마지막 계산 칸.
   parts=[{rows, ask, right, wrong:[후보…], hint, ok}] · fin={rows?, ask, type?, ans, ansText?, suffix?, hint, ok}
   틀린 보기는 후보 가운데 정답 · 서로와 겹치지 않는 앞의 두 개를 써요. 보기 순서는 seed로 돌려요 */
function exParts(seed,parts,fin){const k=seed>>>0;
  const st=parts.map((p,i)=>{const w=[];(p.wrong||[]).forEach(x=>{if(w.length<2&&x!==p.right&&!w.includes(x))w.push(x)});
    const c=[p.right].concat(w),r=(k>>>(2*i))%c.length;
    return{gate:true,q:exHTML(p.rows||null,p.ask),type:'choice',choices:c.slice(r).concat(c.slice(0,r)),ans:p.right,hint:p.hint||'',ok:p.ok||'',...(p.hintAfter?{hintAfter:p.hintAfter}:{})}});
  const f={q:exHTML(fin.rows||null,fin.ask),type:fin.type||'num',ans:fin.ans,hint:fin.hint||'',ok:fin.ok||''};
  if(fin.suffix)f.suffix=fin.suffix;if(fin.ansText)f.ansText=fin.ansText;if(fin.hintAfter)/** @type {any} */(f).hintAfter=fin.hintAfter;
  st.push(f);return st}
const hEsc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function mount(host,lid,spec,no,ctx){
  const L=ladderOf(spec,no);
  ctx=ctx||{};
  if(!L||!host||!isObj(ctx.p)||typeof renderProblem!=='function'||typeof GEN!=='object')return false;
  if(!fn(GEN[key(lid,no,'goal')]))sync();
  const p=ctx.p,R=recOf(p,no),S=stages(L);   /* p: 엔진이 넘겨 주는 이 차시 기록(DB[차시]) */
  let seed=(Number(ctx.seed)||1)%99999+1,trying=false,more=false,hadWrongs=false,peek=false,justDone=false;
  let sk=null;   /* [T227] 계단 글에 stuck:1이면 막힘 지켜보기(js/02s-ladder-stuck.js) */
  if(!R.gs){R.gs=seed;if(typeof save==='function')save()}
  const TL=Array.isArray(ctx.TL)?ctx.TL:[],pos=TL.findIndex(t=>t.no===no),nx=pos>=0?TL[pos+1]:null;
  const bump=()=>{seed=(seed*17+31)%99999+1};
  const loc=st=>{if(window.HG_LOC)window.HG_LOC.set({lesson:lid,track:2,tab:'steps',subtab:`유형 ${no} · ${st}`,section:'',file:'js/02l-ladder.js',fn:'HG_LADDER.mount',tyNo:no})};
  const nextRow=()=>`<div class="ld-acts">${nx?`<button type="button" class="btn primary" id="ldNext">다음: 유형 ${nx.no}${nx.nm?' · '+hEsc(nx.nm):''} →</button>`:`<a class="btn primary" href="#${lid}-practice">차시 마무리 하러 가기 →</a>`}<button type="button" class="btn" id="ldMore">목표 문제 꼴 하나 더</button></div>`;
  const bindNext=box=>{
    const m=box.querySelector('#ldMore');if(m)m.onclick=()=>{more=true;bump();draw()};
    const n=box.querySelector('#ldNext');if(n)n.onclick=()=>{if(fn(ctx.go))ctx.go(nx.no)};
  };
  const finish=how=>{
    justDone=true;
    if(how==='d')direct(R,typeof today==='function'?today():'');
    p.steps=(Number(p.steps)||0)+1;p.tyS=p.tyS||{};p.tyS[no]=(p.tyS[no]||0)+1;
    if(typeof today==='function')p.tday=today();
    if(window.HG_TRACKS&&fn(HG_TRACKS.scheduleTypeRev))HG_TRACKS.scheduleTypeRev(lid,no,hadWrongs);
    if(typeof save==='function')save();
    if(typeof award==='function')award(10,null,how==='d'?'목표 문제를 한 번에 풀었어요':revNm(L)+'까지 해냈어요');
  };

  function draw(){
    const st=more?'mix':R.done?'done':trying?'goal':S[Math.min(R.st,S.length-1)];
    loc(st);
    const goalP=GEN[key(lid,no,'goal')](R.gs);
    const inStage=st!=='done'&&!(st==='goal'&&!trying),wide=typeof innerWidth!=='number'||innerWidth>600;
    const atGoal=st==='goal'&&!trying;   /* [T148] 목표 문제도 같은 집중 화면에서 시작해요(계단 내내 틀이 같게). ‹ 를 누르면 차시 화면 안에 */
    const focus=(inStage||atGoal||(st==='done'&&justDone))&&!peek;
    const prog=S.map((s,i)=>{const on=!R.done&&!more&&i===R.st,past=!R.done&&i===0&&R.st>0,dn=!past&&(R.done==='l'||(!R.done&&i<R.st)||(R.done==='d'&&i===0));   /* 목표를 틀리고 계단에 오면 목표 칸은 맞힌 것(✓)이 아니라 지나온 칸 */
      return`<div class="ld-seg${dn?' done':on?' on':past?' past':''}${R.done==='d'&&i>0?' dim':''}"><i></i><span>${dn?'✓ ':''}${s==='goal'?'목표':s==='ex'?'예제':s==='rev'?hEsc(revSh(L)):String(labOf(L,s))}</span></div>`}).join('');
    const pinned=!inStage||st==='goal'?'':`<details class="ld-goal"${wide?' open':''}><summary>🎯 목표 문제<span class="ldc-g"> · 이 문제를 풀 수 있게 돼요</span></summary><div>${goalP.title}</div></details>`;
    const tyNm=(TL[pos]&&TL[pos].nm)||'',me=typeof DB==='object'&&DB?/** @type {any} */(DB)._me:null,pts=(me&&+me.pts)||0;
    exCSS();
    const inner=`<div class="ld-prog" role="img" aria-label="계단 ${S.length}칸 가운데 ${R.done?S.length:R.st+1}번째">${prog}</div>${peek?'':pinned}<div id="ldMain"></div><div id="ldHelp"></div>`;
    host.innerHTML=focus?`<div class="ld ld-in ld-fs"><div class="ld-top"><button type="button" class="ld-back" id="ldBack" aria-label="차시 화면으로 돌아가기">‹</button><div class="ld-tt">유형 ${no}${tyNm?' · '+hEsc(tyNm):''}</div><div class="ld-pts">⭐ ${pts}</div></div><div class="ld-body">${inner}</div></div>`:`<div class="ld">${inner}</div>`;
    const main=host.querySelector('#ldMain'),help=host.querySelector('#ldHelp'),bk=host.querySelector('#ldBack');
    const out=()=>{if(st==='done')justDone=false;else peek=true;draw()};
    const W=/** @type {any} */(window);
    if(bk)bk.onclick=()=>{if(typeof W.subLeave==='function'&&W.subLeave())return;out()};
    if(bk&&typeof W.subEnter==='function')W.subEnter(out);   /* 휴대폰 뒤로 가기 = ‹ (계단 밖 차시 화면으로, 앱을 나가지 않게) */
    if(peek&&atGoal)peek=false;   /* 목표 문제는 '하는 중' 상자 대신 차시 화면 안에 그대로 보여요(다음에 열면 다시 집중 화면) */
    /* 틀린 보기는 그 자리에 남겨요(공용 화면은 흔들기만 해요) */
    main.addEventListener('click',e=>{const t=/** @type {any} */(e.target),b=t&&t.closest?t.closest('.choices button'):null;if(b&&b.classList.contains('shake')){b.classList.add('ld-wrong');b.disabled=true}});

    if(peek&&!atGoal){
      main.innerHTML=`<div class="ld-peek"><b>${String(labOf(L,st==='mix'?S[S.length-1]:st)).replace('🎯 ','')} 하는 중이에요</b><button type="button" class="btn primary" id="ldResume">이어서 하기 →</button></div>`;
      main.querySelector('#ldResume').onclick=()=>{peek=false;draw()};
      return;
    }
    if(st==='done'){
      main.innerHTML=`<div class="ld-fin"><small>유형 ${no} 끝</small><h3>${R.done==='d'?'목표 문제를 한 번에 풀었어요':hEsc(revNm(L))+'까지 해냈어요'}</h3></div>${nextRow()}<p class="ld-note">이 유형은 [복습 추천]에 다시 나와요.</p>`;
      bindNext(main);return;
    }
    if(st==='goal'&&!trying){
      const f=figHTML(goalP);
      main.classList.toggle('ld-sm',/:table$/.test(goalP.ptype||''));
      main.innerHTML=`<div class="ld-kick">🎯 목표 문제 <span>· 단계를 밟으면 풀 수 있게 돼요</span></div>
        <div class="prob-q" style="margin:0 0 10px">${goalP.title}</div>${f?`<div class="prob-fig svgfig">${f}</div>`:''}
        <div class="ld-go"><button type="button" class="btn primary" id="ldLearn">단계로 배우기 →</button><button type="button" class="btn ghost" id="ldTry">바로 풀어 보기</button></div>`;
      main.querySelector('#ldLearn').onclick=()=>{toLadder(R);if(typeof save==='function')save();draw()};
      main.querySelector('#ldTry').onclick=()=>{trying=true;draw()};
      return;
    }

    const k=key(lid,no,st),useSeed=st==='goal'?R.gs:seed,prob=GEN[k](useSeed);
    main.classList.toggle('ldx',!!prob.exForm);main.classList.toggle('ld-sm',/:table$/.test(prob.ptype||''));
    if(sk)sk.end();sk=null;
    renderProblem(main,prob,{mode:'steps',visual:true,rep:{lesson:lid,gen:k,seed:useSeed},onWrong:s=>{if(sk)sk.wrong(s);if(st==='goal')help.innerHTML=''},   /* 목표를 틀리면 아래 '단계로 배우기'는 거둬요(같은 일 하는 단추 둘) */onStep:i=>{if(sk)sk.step(i)},onDone:({good,wrongs,mode,stepWrongs,revealed,box})=>{
      if(sk)sk.end();sk=null;help.innerHTML='';
      const btn=(txt,go,cls)=>{const b=document.createElement('button');b.type='button';b.className='btn '+(cls||'primary');b.textContent=txt;b.onclick=go;box.appendChild(b)};
      if(st==='goal'){                                   /* 직행: 한 번에 맞혀야 해요. 틀린 것은 기록에 넣지 않아요 */
        trying=false;
        if(good&&wrongs===0){
          if(typeof logAttempt==='function')logAttempt({lesson:lid,kind:'steps',good,wrongs,mode,gen:k,seed:useSeed,ptype:prob.ptype,stepWrongs,revealed});
          if(J())J().slip(null,lid,{free:true,ok:true});   /* [T211] 연달아 틀린 수를 새로 세요 */
          finish('d');draw();
        }else{
          toLadder(R);if(typeof save==='function')save();
          if(J()&&J().slip(main,lid,{free:true,ok:false,revealed}))return;   /* [T211] 안내 없이 3번 연속 틀림이면 🌱 */
          if(Array.isArray(revealed)&&revealed.some(Boolean)){draw();return}   /* 바른 자리를 보이고 '다음 ▶'을 눌렀으면 화면을 하나 더 끼우지 않고 바로 예제로 */
          box.insertAdjacentHTML('afterbegin','<span style="flex-basis:100%;font-size:15px">단계로 나눠 한 줄씩 풀어 봐요.</span>');
          btn('단계로 배우기 →',draw);
        }
        return;
      }
      if(typeof logAttempt==='function')logAttempt({lesson:lid,kind:'steps',good,wrongs,mode,gen:k,seed:useSeed,ptype:prob.ptype,stepWrongs,revealed});
      if(J()&&J().slip(main,lid,{revealed})){if(!good&&typeof addReview==='function')addReview(k,useSeed,lid);return}   /* [T211] 한 문제에서 정답 확인 2번이면 🌱 */
      if(st==='mix'){                                    /* 다 끝낸 뒤의 연습: 기록은 그대로 */
        if(!good&&typeof addReview==='function')addReview(k,useSeed,lid);
        const row=document.createElement('div');row.style.flexBasis='100%';row.innerHTML=nextRow();box.appendChild(row);bindNext(row);
        return;
      }
      if(!good){
        if(typeof addReview==='function')addReview(k,useSeed,lid);
        btn('비슷한 문제 풀기 →',()=>{bump();draw()});
        return;
      }
      if(wrongs>0)hadWrongs=true;
      const nxt=advance(R,L,typeof today==='function'?today():'');
      if(nxt==='done'){finish('l');draw();return}
      if(typeof save==='function')save();
      btn(`다음 ▶ ${labOf(L,nxt)}`,()=>{bump();draw()});
    }});
    if(st==='goal'){
      const b=document.createElement('button');b.type='button';b.className='btn ghost';b.style.marginTop='10px';b.textContent='단계로 배우기 →';
      b.onclick=()=>{trying=false;toLadder(R);if(typeof save==='function')save();draw()};help.appendChild(b);
    }
    /* 계산이 어렵나요? — 예제 채우기와 혼자 풀기에만. 거꾸로 구하기·목표 문제·차시 마무리에는 두지 않아요.
       [T227] 계단 글에 stuck:1이면 늘 보이지 않고, 막힘 신호가 올 때 그 칸 연산으로 한 줄 권해요(HG_STUCK) */
    const c=prob.calc,canCalc=(st==='ex'||/^s2/.test(st))&&isObj(c)&&c.explain;
    const calcUI=(cc,label)=>{
      help.innerHTML=`<div class="ct-calchelp"><button type="button" class="ct-calchelp-toggle" id="ldCalc">${label}</button><div id="ldCalcBox"></div></div>`;
      help.querySelector('#ldCalc').onclick=()=>{
        R.h=(Number(R.h)||0)+1;
        if(cc.topic&&typeof DB==='object'&&DB)/** @type {any} */(DB)._needCalc={id:cc.topic,from:lid,at:Date.now()};
        if(typeof save==='function')save();
        const href=cc.base?'#base-'+cc.base:'#calc-'+cc.topic;
        help.querySelector('#ldCalcBox').innerHTML=`<div class="ct-calchelp-box"><div><b>선생님이 대신 계산했어요:</b> ${cc.explain}</div>
          <div style="margin-top:6px">이 계산은 <b>${calcName(cc)}</b>에서 연습할 수 있어요. 어떻게 할까요?</div>
          <div class="ct-calchelp-act"><a class="btn primary" href="${href}">지금 연습하러 가기 →</a><button type="button" class="btn ghost" id="ldStay">이 문제 먼저 풀기</button></div></div>`;
        const s=help.querySelector('#ldStay');if(s)s.onclick=()=>{help.querySelector('#ldCalcBox').innerHTML='<small>좋아요! 이 문제를 먼저 풀어요.</small>'};
      };
    };
    const STK=/** @type {any} */(window).HG_STUCK;
    if(L.stuck&&STK)sk=STK.watch({main,prob,cell:st,R,lid,show:canCalc?(op,label)=>calcUI(Object.assign({},c,{topic:op.topic,base:null}),label):null});
    else if(canCalc)calcUI(c,'🤔 계산이 어렵나요? (선생님이 대신 계산해 줘요)');
    /* [T227] 선생님 2026-12-14: 그림극을 안 본 학생에게만 빈칸 예제 아래 작은 한 줄 '🦉 이 장면 배우기' → 그 유형 장면 하나(L.scene)만, 끝 단추 '계단으로 돌아가기'로 같은 칸에. 계단 진행(st)은 그대로 */
    const pg=/** @type {any} */(p);
    if(st==='ex'&&Number.isInteger(L.scene)&&!pg.concept&&!(isObj(pg.owlOne)&&pg.owlOne[L.scene])&&window.HG_TRACKS&&typeof /** @type {any} */(HG_TRACKS).owlShow==='function'){
      const ln=document.createElement('div');ln.className='ld-scene';ln.innerHTML='<button type="button" class="ld-scene-b">🦉 이 장면 배우기</button>';main.appendChild(ln);
      /** @type {any} */(ln.firstChild).onclick=()=>{if(sk)sk.end();sk=null;help.innerHTML='';main.innerHTML='';
        if(typeof W.subEnter==='function')W.subEnter(()=>draw());   /* 장면 보는 중 뒤로 가기 = 계단으로 돌아가기 */
        /** @type {any} */(HG_TRACKS).owlShow(main,lid,spec,{only:L.scene,track:1,backLabel:'계단으로 돌아가기 →',onBack:()=>draw()})};
    }
  }
  draw();
  return true;
}

/** 교사 화면용: 차시 기록 → 유형별 { done, st, h } */
function summary(p){const o={};if(isObj(p)&&isObj(p.ld))Object.keys(p.ld).forEach(no=>{const R=p.ld[no];if(isObj(R))o[no]={done:R.done||'',st:R.st||0,h:R.h||0}});return o}

window.HG_LADDER={ladderOf,stages,key,oddKey,recOf,direct,toLadder,advance,isDone,sync,practice,mount,summary,revKey,collectAll,teacherHTML,njProb,exHTML,exParts};
sync();
})();
