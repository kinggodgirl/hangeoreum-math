/* ───────── [T87] 학생 '🙋 모르겠어요' 기록 · 교사 모아 보기 ─────────
   - 학생: 문제 아래 '⚑ 이 문제 이상해요' 줄 앞에 '🙋 모르겠어요' 버튼. 문제 줄이 없는 차시 화면(개념 보기·부엉극장 등)은 화면 아래에 같은 버튼.
     누르면 작은 창(어디가 모르겠는지 칩·한 줄 메모, 둘 다 안 골라도 돼요) → 이 화면 위치·문제 글과 함께 학생 기록에 남겨요.
   - 저장: DB._ask[id] = {t 만든 시각(ms), l 차시, g 생성기, s seed, k 칩, m 메모, c 위치(📍 짧은 판), ok 알게 됐어요(ms), x 지움(ms)}
     id로 묶은 객체라 기기 병합(mergeDB)에서 서로 지워지지 않아요. Supabase SQL 없이 기록 동기화로 교사 화면에 와요.
     신고(hg_report)와는 따로예요: 신고 = 앱이 이상해요, 모르겠어요 = 내가 아직 모르겠어요.
   - 내 기록(#me, 끼울 자리 25): '🙋 내가 모르겠다고 한 것' 목록, 알게 됐어요 ✓ · 지우기.
   - 교사 화면 '🙋 지금 도울 학생' 탭: HG_ASK.teacher(box, 학생 목록, 이름 함수)가 학생별 → 차시별로 모아 보여요.
     '✓ 같이 풀었어요'는 쿠폰 사용처럼 교사 기기에만 저장(hangeoreum-t-asks).
   전역: window.HG_ASK, repMount(감싸기) */
(()=>{
'use strict';

const CHIPS=['문제 뜻을 모르겠어요','어떻게 푸는지 모르겠어요','왜 그런지 모르겠어요','낱말 뜻을 모르겠어요'];
const MAX=40,CTX_MAX=400,MEMO_MAX=100,T_KEY='hangeoreum-t-asks';
const escH=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const OB=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};
const N=v=>Number(v)||0;
const W=/** @type {any} */(window);
const Q=(r,sel)=>/** @type {any} */(r.querySelector(sel));
const hasDoc=()=>typeof document==='object'&&!!document&&typeof document.createElement==='function';

/* ── 기록 ── */
function store(D){D=D||(typeof DB!=='undefined'?DB:{});if(!D._ask||typeof D._ask!=='object'||Array.isArray(D._ask))D._ask={};return D._ask}
/** 지우지 않은 기록, 새것 먼저 */
function list(D){const A=OB(D?D._ask:(typeof DB!=='undefined'?DB._ask:null));return Object.keys(A).map(id=>Object.assign({id},OB(A[id]))).filter(x=>x.t&&!x.x).sort((a,b)=>N(b.t)-N(a.t))}
function trim(A){const ids=Object.keys(A);if(ids.length<=MAX)return;
  const old=ids.map(id=>({id,t:N(A[id]&&A[id].t),done:A[id]&&(A[id].x||A[id].ok)?1:0})).sort((a,b)=>(b.done-a.done)||(a.t-b.t));
  old.slice(0,ids.length-MAX).forEach(o=>delete A[o.id])}
function add(o){const A=store(),t=Date.now();let id='a'+t.toString(36);while(A[id])id+='x';
  const it={t};if(o.l)it.l=String(o.l).slice(0,20);if(o.g)it.g=String(o.g).slice(0,40);if(o.s!=null&&o.s!=='')it.s=o.s;
  if(o.k)it.k=String(o.k).slice(0,30);if(o.m)it.m=String(o.m).slice(0,MEMO_MAX);if(o.c)it.c=String(o.c).slice(0,CTX_MAX);
  A[id]=it;trim(A);if(typeof save==='function')save();return id}
function mark(id,key){const A=store();if(!A[id])return;A[id][key]=Date.now();if(typeof save==='function')save()}

/* 📍 위치(짧은 판)에서 줄 하나 꺼내기 */
const line=(c,head)=>{const m=String(c||'').split('\n').find(x=>x.startsWith('• '+head+':'));return m?m.slice(head.length+3).trim():''};
const owlCap=c=>{const m=/부엉 쌤 극장 장면[^"]*"([^"]+)"/.exec(line(c,'세부 위치'));return m?m[1]:''};
const lesNm=l=>{const L=typeof LESSONS!=='undefined'&&l?LESSONS.find(x=>x.id===l):null;return L?`${L.no}차시 ${L.title}`:''};
const pathOf=it=>line(it.c,'화면 경로')||lesNm(it.l)||'어느 화면인지 몰라요';
function whenTxt(t){const d=new Date(N(t));if(isNaN(d.getTime()))return'';const p=n=>String(n).padStart(2,'0');return`${d.getMonth()+1}/${d.getDate()} ${p(d.getHours())}:${p(d.getMinutes())}`}

/* 지금 화면 위치 */
function curCtx(){
  let c='';try{if(W.HG_LOC&&W.HG_LOC.format)c=W.HG_LOC.format({compact:true})}catch(e){c=''}
  return c.slice(0,CTX_MAX)}
const curLesson=()=>{try{return W.HG_LOC?W.HG_LOC.get().lesson||null:null}catch(e){return null}};

/* ── 학생 창 ── */
function ensureStyle(){
  if(!hasDoc()||document.getElementById('hgAskStyle'))return;
  const st=document.createElement('style');st.id='hgAskStyle';
  st.textContent=`.hgask-btn{display:inline-flex;align-items:center;gap:4px;background:var(--card,#fff);border:1.5px solid var(--accent);color:var(--accent);font:inherit;font-weight:700;font-size:var(--fs-14);border-radius:var(--r-pill);padding:5px 12px;cursor:pointer;margin-right:10px;vertical-align:middle}
.hgask-btn:hover{background:var(--accent-soft)}
.hgask-bar{display:flex;align-items:center;justify-content:flex-end;gap:8px;flex-wrap:wrap;margin:14px 0 4px;font-size:var(--fs-14);color:var(--ink-soft)}
@media (max-width:760px){body.has-help .hgask-bar{justify-content:flex-start;padding-right:64px}}
.hgask-bar .hgask-btn{margin-right:0}
.hgask-back{position:fixed;inset:0;z-index:80;background:rgba(29,38,64,.45);display:flex;align-items:center;justify-content:center;padding:16px}
.hgask-pop{background:var(--card,#fff);color:var(--ink);border-radius:var(--r-lg);max-width:420px;width:100%;padding:18px 18px 14px;box-shadow:0 12px 36px rgba(29,38,64,.3);max-height:calc(100vh - 32px);overflow:auto}
.hgask-pop h3{margin:0 0 4px;font-size:var(--fs-18)}.hgask-pop .muted{font-size:var(--fs-13)}
.hgask-pop .chips{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 8px}
.hgask-pop input{width:100%;box-sizing:border-box;font:inherit;font-size:var(--fs-15);padding:10px;border:1.5px solid var(--line);border-radius:var(--r-sm)}
.hgask-act{display:flex;gap:8px;justify-content:flex-end;margin-top:12px;flex-wrap:wrap}
.hgask-ok{text-align:center;padding:6px 0}.hgask-ok .big{font-size:34px}
.hgask-list{list-style:none;margin:8px 0 0;padding:0}
.hgask-list li{border-top:1px solid var(--line);padding:9px 0}.hgask-list li:first-child{border-top:0}
.hgask-list .ok{opacity:.6}.hgask-q{margin-top:2px;font-size:var(--fs-14)}
.hgask-li-act{display:flex;gap:6px;margin-top:6px;flex-wrap:wrap}
.t-ask-stu{border-top:1px solid var(--line);padding:10px 0}.t-ask-stu:first-of-type{border-top:0}
.t-ask-les{margin:6px 0 0 4px;font-weight:700;font-size:var(--fs-14);color:var(--ink-soft)}
.t-ask-it{margin:6px 0 0 4px;padding:8px 10px;border-radius:var(--r-sm);background:var(--accent-soft)}
.t-ask-it.done{opacity:.55;background:transparent;border:1px dashed var(--line)}
.t-ask-it .t-ask-q{margin-top:3px;font-size:var(--fs-14)}
.t-ask-it details{margin-top:4px;font-size:var(--fs-13)}.t-ask-it pre{white-space:pre-wrap;word-break:break-all;font:inherit;margin:4px 0 0}
.t-ask-act{display:flex;gap:6px;margin-top:6px;flex-wrap:wrap}`;
  (document.head||document.body).appendChild(st);
}

/* o: {l, g, s, c} — 여는 순간의 위치를 찍어 둬요 */
function open(o){
  if(!hasDoc())return null;ensureStyle();o=o||{};
  const guest=!(typeof isStudent==='function'&&isStudent());
  const back=/** @type {any} */(el(`<div class="hgask-back" role="dialog" aria-modal="true" aria-label="모르겠어요 기록"><div class="hgask-pop">
    <h3>🙋 어디가 모르겠나요?</h3>
    <div class="muted">지금 보고 있는 화면과 함께 기록해 둘게요. 선생님을 만날 때 이 목록을 같이 보며 물어보면 돼요.${guest?' (로그인하지 않아서 이 기기에만 남아요.)':''}</div>
    <div class="chips">${CHIPS.map(w=>`<button type="button" class="chip hgask-w">${escH(w)}</button>`).join('')}</div>
    <input class="hgask-memo" maxlength="${MEMO_MAX}" placeholder="한 줄 메모(안 적어도 돼요) 예) 왜 2로 나누는지 모르겠어요">
    <div class="hgask-act"><button type="button" class="btn ghost t-mini hgask-x">취소</button><button type="button" class="btn primary t-mini hgask-save">기록해 두기</button></div>
  </div></div>`));
  document.body.appendChild(back);
  const pop=Q(back,'.hgask-pop');let pick=null;
  const close=()=>{back.remove();document.removeEventListener('keydown',onKey);removeEventListener('hashchange',close)};
  const onKey=e=>{if(e.key==='Escape')close()};
  document.addEventListener('keydown',onKey);addEventListener('hashchange',close);
  back.querySelectorAll('.hgask-w').forEach((/** @type {any} */b)=>b.onclick=()=>{pick=pick===b.textContent?null:b.textContent;back.querySelectorAll('.hgask-w').forEach(x=>x.classList.toggle('on',x.textContent===pick))});
  Q(back,'.hgask-x').onclick=close;
  back.onclick=e=>{if(e.target===back)close()};
  Q(back,'.hgask-save').onclick=()=>{
    const m=Q(back,'.hgask-memo').value.trim();
    add({l:o.l||curLesson(),g:o.g,s:o.s,k:pick,m,c:o.c||curCtx()});
    const n=list().filter(x=>!x.ok).length;
    pop.innerHTML=`<div class="hgask-ok"><div class="big">🙋</div><b>기록했어요!</b><div class="muted" style="margin-top:4px">선생님을 만나면 같이 봐요. 지금은 다음으로 넘어가도 괜찮아요.<br>아직 모르는 것 ${n}개 · 내 기록에서 볼 수 있어요.</div></div>
      <div class="hgask-act" style="justify-content:center"><button type="button" class="btn ghost t-mini hgask-mine">내 목록 보기</button><button type="button" class="btn primary t-mini hgask-x">닫기</button></div>`;
    Q(pop,'.hgask-x').onclick=close;
    Q(pop,'.hgask-mine').onclick=()=>{close();try{sessionStorage.setItem('hg-ask-go','1')}catch(e){}location.hash='#me'};
  };
  setTimeout(()=>{try{Q(back,'.hgask-save').focus()}catch(e){}},30);
  return back;
}

const askBtn=()=>(ensureStyle(),/** @type {any} */(el('<button type="button" class="hgask-btn" title="모르는 곳을 기록해 두고 나중에 선생님께 물어봐요">🙋 모르겠어요</button>')));

/* 문제 줄(⚑ 이 문제 이상해요) 앞에 끼우기 */
function addToRow(row,getOpt){if(!row||!row.insertBefore||row.querySelector('.hgask-btn'))return;const b=askBtn();b.onclick=()=>open(getOpt());row.insertBefore(b,row.firstChild);
  const bar=typeof document==='object'&&document.getElementById?document.getElementById('hgAskBar'):null;if(bar)bar.remove()}

if(typeof repMount==='function'){
  const base=repMount;
  const wrapped=function(root,prob,rep,getCur){base.apply(this,arguments);
    try{const rows=root.querySelectorAll(':scope > .rep-row'),row=rows[rows.length-1];
      addToRow(row,()=>{const cur=typeof getCur==='function'?getCur():0;let c=null;try{c=W.HG_REPORT&&W.HG_REPORT.buildCtx?W.HG_REPORT.buildCtx(prob,rep||{},cur):null}catch(e){}
        return{l:rep&&rep.lesson,g:rep&&rep.gen,s:rep&&rep.seed,c:c||curCtx()}})}catch(e){}};
  W.repMount=wrapped;
}
if(W.HG_REPORT&&typeof W.HG_REPORT.mount==='function'){
  const baseM=W.HG_REPORT.mount;
  W.HG_REPORT.mount=function(host,rep){baseM.apply(this,arguments);
    try{const row=host&&host.querySelector&&host.querySelector(':scope > .rep-row.hgrep-free');addToRow(row,()=>{let c=null;try{c=W.HG_REPORT.buildCtx(null,rep||{},0)}catch(e){}return{l:rep&&rep.lesson,c:c||curCtx()}})}catch(e){}};
}

/* 문제 줄이 없는 차시 화면(개념 보기·부엉극장·탭 첫 화면): 화면 아래에 버튼 */
const ROUTE_OK=()=>{const h=String(location.hash||'').replace(/^#/,''),id=h.split('-')[0];
  if(/^(calc-|review$|dailyrev$)/.test(h))return true;
  return typeof LESSONS!=='undefined'&&(id==='types'||LESSONS.some(l=>l.id===id))};
function syncBar(){
  const A=hasDoc()&&document.getElementById?document.getElementById('app'):null;if(!A)return;
  const bar=document.getElementById('hgAskBar');
  const want=ROUTE_OK()&&!A.querySelector('.rep-row');
  if(!want){if(bar)bar.remove();return}
  if(bar&&bar.parentNode===A&&A.lastElementChild===bar)return;
  if(bar)bar.remove();
  ensureStyle();
  const b=el('<div class="hgask-bar" id="hgAskBar"><span>이 화면에서 모르는 게 있나요?</span></div>');const k=askBtn();k.onclick=()=>open({});b.appendChild(k);A.appendChild(b);
}
if(hasDoc()&&typeof MutationObserver==='function'){
  let tm=0;const kick=()=>{clearTimeout(tm);tm=setTimeout(syncBar,250)};
  const start=()=>{const A=document.getElementById('app');if(!A)return;new MutationObserver(kick).observe(A,{childList:true,subtree:true});kick()};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else setTimeout(start,0);
  addEventListener('hashchange',kick);
}

/* ── 내 기록(#me): 내가 모르겠다고 한 것 ── */
function mineHTML(){
  const L=list(),open_=L.filter(x=>!x.ok),done=L.filter(x=>x.ok);
  const li=x=>`<li class="${x.ok?'ok':''}" data-id="${escH(x.id)}"><div><b>${escH(pathOf(x))}</b> <span class="muted">· ${whenTxt(x.t)}</span></div>
    ${(()=>{const q=line(x.c,'문제 글')||owlCap(x.c);return q?`<div class="hgask-q">${escH(q)}</div>`:''})()}
    ${x.k||x.m?`<div class="hgask-q muted">${escH([x.k,x.m?`“${x.m}”`:''].filter(Boolean).join(' · '))}</div>`:''}
    <div class="hgask-li-act">${x.ok?'<span class="muted">✓ 알게 됐어요</span>':'<button type="button" class="btn ghost t-mini hgask-got">✓ 이제 알겠어요</button>'}<button type="button" class="btn ghost t-mini hgask-del">지우기</button></div></li>`;
  return`<h2>🙋 내가 모르겠다고 한 것 <small class="muted" style="font-size:15px;font-weight:500">${open_.length?`아직 ${open_.length}개`:''}</small></h2>
    <p class="muted" style="margin:4px 0 0">문제나 설명 아래 <b>🙋 모르겠어요</b>를 누르면 여기에 모여요. 선생님을 만날 때 이 목록을 보여 주며 물어봐요.</p>
    ${L.length?`<ul class="hgask-list">${open_.concat(done).map(li).join('')}</ul>`:'<p class="muted" style="margin:8px 0 0">아직 없어요. 모르는 게 생기면 부담 없이 눌러요 🙂</p>'}`}
function mountMine(card){card.innerHTML=mineHTML();
  card.querySelectorAll('li[data-id]').forEach(li=>{const id=li.dataset.id;
    const g=Q(li,'.hgask-got');if(g)g.onclick=()=>{mark(id,'ok');mountMine(card)};
    Q(li,'.hgask-del').onclick=()=>{mark(id,'x');mountMine(card)}})}
if(typeof HG_HOOKS!=='undefined')HG_HOOKS.on('me',()=>{
  if(typeof app==='undefined'||!app||!app.querySelector||app.querySelector('#askCard'))return;
  const after=app.querySelector('#goalCard')||app.querySelector('.acct');if(!after)return;
  ensureStyle();const c=el('<div class="card panel" id="askCard"></div>');after.insertAdjacentElement('afterend',c);mountMine(c);
  let go=false;try{go=sessionStorage.getItem('hg-ask-go')==='1';sessionStorage.removeItem('hg-ask-go')}catch(e){}
  if(go)setTimeout(()=>{try{c.scrollIntoView({behavior:'smooth',block:'start'})}catch(e){}},60)},25);

/* ── 교사 화면: 모르겠어요 모음 ── */
let showDone=false;
const tGet=()=>{try{return OB(JSON.parse(localStorage.getItem(T_KEY)||'{}'))}catch(e){return{}}};
const tSet=v=>{try{localStorage.setItem(T_KEY,JSON.stringify(v))}catch(e){}};
/** 교사용 묶음: [{s, items:[{…, tdone}], open}] 아직 남은 것 많은 학생 먼저 */
function collect(students){const TD=tGet();
  return(students||[]).map(s=>{const td=OB(TD[s.sid]);const items=list(OB(s.data)).map(x=>Object.assign(x,{tdone:!!td[x.id]}));
    return{s,items,open:items.filter(x=>!x.ok&&!x.tdone).length}}).filter(g=>g.items.length).sort((a,b)=>b.open-a.open)}
const lesOrder=l=>{const L=typeof LESSONS!=='undefined'&&l?LESSONS.find(x=>x.id===l):null;return L?N(L.no):999};
/* 차시 제목 아래에 놓일 때는 화면 경로에서 차시 이름까지는 빼요 */
const subPath=it=>{const p=pathOf(it),L=typeof LESSONS!=='undefined'&&it.l?LESSONS.find(x=>x.id===it.l):null;if(!L)return p;const i=p.indexOf(L.title);if(i<0)return p;const r=p.slice(i+L.title.length).replace(/^\s*›\s*/,'');return r||'차시 첫 화면'};
function memoText(G,nm){const out=['[🙋 모르겠어요 모음]'];G.forEach(g=>{const its=g.items.filter(x=>!x.ok&&!x.tdone);if(!its.length)return;out.push('',`■ ${nm(g.s)} (${its.length}개)`);
  its.forEach(x=>{const q=line(x.c,'문제 글')||owlCap(x.c);out.push(`- ${pathOf(x)}${q?` · ${q}`:''}${x.k?` · ${x.k}`:''}${x.m?` · “${x.m}”`:''}`)})});return out.join('\n')}
function teacher(box,students,nm){
  if(!box||!hasDoc())return;ensureStyle();nm=typeof nm==='function'?nm:(s=>s.sid);
  const G=collect(students),total=G.reduce((a,g)=>a+g.open,0);
  const itemH=(g,x)=>{const q=line(x.c,'문제 글')||owlCap(x.c),fin=x.ok||x.tdone;
    return`<div class="t-ask-it ${fin?'done':''}" data-sid="${escH(g.s.sid)}" data-id="${escH(x.id)}"><div><b>${escH(subPath(x))}</b> <span class="muted">· ${whenTxt(x.t)}${x.ok?' · 학생이 “이제 알겠어요”':''}${x.tdone?' · 같이 풀었어요':''}</span></div>
      ${q?`<div class="t-ask-q">${escH(q)}</div>`:''}${x.k||x.m?`<div class="t-ask-q"><b>${escH(x.k||'')}</b>${x.m?` “${escH(x.m)}”`:''}</div>`:''}
      ${x.c?`<details><summary class="muted">자세한 위치</summary><pre>${escH(x.c)}</pre></details>`:''}
      <div class="t-ask-act">${x.g&&typeof GEN==='object'&&GEN[x.g]&&x.s!=null?'<button type="button" class="btn ghost t-mini tAskOpen">문제 열어 보기</button>':''}<button type="button" class="btn ghost t-mini tAskDone">${x.tdone?'다시 열기':'✓ 같이 풀었어요'}</button></div><div class="tAskProb"></div></div>`};
  const stuH=g=>{const its=g.items.filter(x=>showDone||(!x.ok&&!x.tdone));if(!its.length)return'';
    const by={};its.forEach(x=>{(by[x.l||'']=by[x.l||'']||[]).push(x)});
    return`<div class="t-ask-stu"><div><b>${escH(nm(g.s))}</b> <span class="muted">· ${g.open?`남은 것 ${g.open}개`:'다 풀었어요'}</span></div>
      ${Object.keys(by).sort((a,b)=>lesOrder(a)-lesOrder(b)).map(l=>`<div class="t-ask-les">${escH(lesNm(l)||'차시 밖 화면')}</div>${by[l].map(x=>itemH(g,x)).join('')}`).join('')}</div>`};
  const body=G.map(stuH).join('');
  box.innerHTML=`<div class="t-head"><h2>🙋 모르겠어요 모음 <span class="muted" style="font-size:15px">${total?`남은 것 ${total}개`:''}</span></h2><span class="t-tools"><label class="t-sel"><input type="checkbox" class="tAskAll" ${showDone?'checked':''}> 푼 것도 보기</label>${total?'<button type="button" class="btn ghost t-mini tAskCopy">수업 메모로 복사</button>':''}</span></div>
    <p class="muted t-lead">학생이 문제·설명 아래 <b>🙋 모르겠어요</b>를 눌러 남긴 것이에요. 학생별 → 차시별로 모였어요. 대면 시간에 같이 풀고 [✓ 같이 풀었어요]를 누르면 정리돼요(이 기기에 기록돼요). 학생 기록이 저장되면 들어와서, 새로 고침하면 보여요.</p>
    ${body||'<p class="muted t-empty" style="margin:0">아직 모르겠다고 남긴 것이 없어요 🙂</p>'}`;
  const all=Q(box,'.tAskAll');if(all)all.onchange=e=>{showDone=e.target.checked;teacher(box,students,nm)};
  const cp=Q(box,'.tAskCopy');if(cp)cp.onclick=async()=>{const t=memoText(G,nm);let ok=false;try{await navigator.clipboard.writeText(t);ok=true}catch(e){}
    if(!ok){try{const ta=document.createElement('textarea');ta.value=t;ta.style.cssText='position:fixed;left:-9999px';document.body.appendChild(ta);ta.select();ok=document.execCommand('copy');ta.remove()}catch(e){}}
    if(typeof toast==='function')toast(ok?'모르겠어요 모음을 복사했어요.':'복사하지 못했어요.')};
  box.querySelectorAll('.t-ask-it').forEach(d=>{const sid=d.dataset.sid,id=d.dataset.id,g=G.find(x=>x.s.sid===sid),x=g&&g.items.find(y=>y.id===id);if(!x)return;
    const o=Q(d,'.tAskOpen');if(o)o.onclick=()=>{const h=Q(d,'.tAskProb');if(h.innerHTML){h.innerHTML='';return}try{renderProblem(h,GEN[x.g](+x.s),{mode:'steps',visual:true})}catch(e){h.textContent='문제를 다시 만들지 못했어요.'}};
    Q(d,'.tAskDone').onclick=()=>{const TD=tGet(),m=OB(TD[sid]);if(m[id])delete m[id];else m[id]=Date.now();if(Object.keys(m).length)TD[sid]=m;else delete TD[sid];tSet(TD);teacher(box,students,nm)}});
}

window.HG_ASK={open,add,list,mark,collect,teacher,CHIPS};
})();
