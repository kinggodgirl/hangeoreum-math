/* ───────── 테스트 계정(1-20-50) 전용: 현재 화면 · 코드 위치 복사 ───────── */
(()=>{
'use strict';

/* 차시 → 파일 지도는 js/00-manifest.js 한 곳에 있어요(T75) */
const MF=window.HG_MANIFEST||{lessons:{},gens:{}};
const SPEC_FILE={},UNIT_FILE=Object.assign({},MF.gens);
Object.entries(MF.lessons).forEach(([k,v])=>{SPEC_FILE[k]=v.track;UNIT_FILE[k]=v.gen});
const TR_NM={1:'🌱 첫걸음',2:'🌿 한걸음',3:'🌳 두걸음'};
const TAB_NM={concept:'개념 보기',steps:'유형 익히기',practice:'차시 마무리',explore:'더 알아보기'};

const strip=s=>String(s||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const resolveGen=(gen,lid)=>{
  const m=/^ty_([a-z]+)_(\d+)$/.exec(gen||'');
  if(m&&typeof PTYPES==='object'&&PTYPES[m[1]]){const T=PTYPES[m[1]].find(x=>x.no===+m[2]);if(T&&T.src&&T.src[0])return`${gen} → GEN.${T.src[0]}`}
  if(gen&&/^compound_/.test(gen)&&lid)return`${SPEC_FILE[lid]||'lessons/*/content.js'} → genCompound.${gen.slice(9)}`;
  return gen?`GEN.${gen}`:'';
};

let S={hash:'home',file:'js/07-print-omr-boot.js',fn:'route',prob:null};

const isTestAccount=()=>!!(typeof isStudent==='function'&&isStudent()&&((+AUTH.grade===1&&+AUTH.klass===20&&+AUTH.num===50)||AUTH.sid==='1-20-50'));

const onRoute=h=>{
  h=String(h||'').replace(/^#/,'');
  let file='js/02-unit-solid.js',fn='viewHome';
  if(!h||h==='home'){file='js/02-unit-solid.js';fn='viewHome'}
  else if(/^unit-/.test(h)){file='js/02-unit-solid.js';fn='viewUnit'}
  else if(h==='me'){file='js/02-unit-solid.js';fn='viewMe'}
  else if(h==='login'){file='js/02-solid-sync.js';fn='viewLogin'}
  else if(h==='shop'){file='js/08-deco.js';fn='viewShop'}
  else if(h==='dailyrev'){file='js/02t-track-engine.js';fn='viewDailyRev'}
  else if(h==='review'){file='js/02-unit-solid.js';fn='viewReview'}
  else if(h==='calc'||/^calc-/.test(h)){file=h==='calc'?'js/05-calc-list.js':'js/05-calc-drill.js';fn=h==='calc'?'viewCalc':'viewCalcTopic'}
  else if(h==='drill'){file='js/05-calc-drill.js';fn='viewDrill'}
  else if(/^(baseball|bb-)/.test(h)){file='js/04-games-baseball.js';fn='baseball'}
  else if(/^(sea|sea-)/.test(h)){file='js/04s-sea.js';fn='sea'}
  else if(/^(boss|bossview-)/.test(h)){file='js/04-games-classboss.js';fn='boss'}
  else if(h==='teacher'){file='js/03-teacher.js';fn='viewTeacher'}
  else if(/^(print|scan|howto)/.test(h)){file='js/07-print-omr-boot.js';fn=h.startsWith('print')?'viewPrint':h==='scan'?'viewScan':'viewHowto'}
  else{file='js/02t-track-engine.js';fn='viewLesson'}
  S={hash:h||'home',file,fn,prob:null};
};

const set=p=>{if(p&&typeof p==='object')Object.assign(S,p)};
const setProb=p=>{S.prob=p||null};

/* [T29] 화면에 보이는 문제 글 · 학생이 고른 답 (빠른 구별·구별 체크처럼 renderProblem을 쓰지 않는 화면용) */
const domTxt=sel=>{try{const r=typeof document==='object'&&document.querySelector?document.querySelector('#app')||document:null;const n=r&&r.querySelector?r.querySelector(sel):null;const t=n&&(n.innerText||n.textContent);return typeof t==='string'?strip(t):''}catch(e){return''}};
const domPick=()=>{try{const r=typeof document==='object'&&document.querySelector?document.querySelector('#app'):null;if(!r||!r.querySelectorAll)return'';const nm=sel=>Array.from(r.querySelectorAll(sel)||[]).map(b=>strip(b.dataset&&b.dataset.v||b.textContent)).filter(Boolean);const bad=nm('.ct-hit.bad'),ok=nm('.ct-hit.ok');if(!bad.length&&!ok.length)return'';return bad.length?`${bad.join(', ')} (틀림)${ok.length?` · 정답 표시: ${ok.join(', ')}`:''}`:`${ok.join(', ')} (맞힘)`}catch(e){return''}};
const pad2=n=>String(n).padStart(2,'0');
const nowTxt=()=>{const d=new Date();return`${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`};

/* [T151] 최근 누른 단추 · 최근 오류 · 열린 칸(테스트 계정만 기록해요) */
const TR=[],ER=[],hms=()=>{const d=new Date();return`${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`};
const cut=(s,n)=>{s=strip(s);return s.length>n?s.slice(0,n)+'…':s};
const tapTarget=t=>t&&t.closest?t.closest('button,a,summary,label,select,input,[onclick],[role=button],[data-v],.btn,.chip'):null;
/* 단추가 놓인 곳: 가까운 id · 카드 이름 */
const placeOf=b=>{
  const p=[];let n=b.parentElement;
  while(n&&n.id!=='app'&&n!==document.body&&p.length<2){
    if(n.id)p.push('#'+n.id);
    else if(n.classList&&n.classList.length&&/card|sec|pop|guide|hub|unit|ld|focus/.test(n.className))p.push('.'+n.classList[0]);
    n=n.parentElement;
  }
  return p.reverse().join(' ');
};
const codeOf=b=>{
  if(typeof b.onclick==='function')return cut(String(b.onclick),90);
  const ga=b.getAttribute&&b.getAttribute('onclick');if(ga)return cut(ga,90);
  const hr=b.getAttribute&&b.getAttribute('href');if(hr)return`href=${hr}`;
  return'';
};
const appSig=()=>{const a=typeof document==='object'&&document.querySelector?document.querySelector('#app'):null;return(a?a.innerHTML.length:0)+'/'+(document.body?document.body.childElementCount:0)};
const tx=n=>n?(n.innerText||n.textContent||''):'';
const seen=d=>{try{const r=d.getBoundingClientRect(),cs=getComputedStyle(d);return r.width>0&&r.height>0&&cs.display!=='none'&&cs.visibility!=='hidden'&&+cs.opacity>0}catch(e){return false}};
function onTap(ev){
  try{
    if(!isTestAccount())return;
    if(pick)return;const b=tapTarget(ev.target);if(!b||(b.closest&&b.closest('#dbgLocBtn,#toasts,[data-dbg]')))return;
    const tag=b.tagName.toLowerCase(),cls=b.classList&&b.classList.length?'.'+[...b.classList].slice(0,2).join('.'):'';
    const r={t:hms(),txt:cut(b.getAttribute('aria-label')||tx(b)||b.value||'',28)||'(글 없음)',sel:`${tag}${b.id?'#'+b.id:''}${cls}`,at:placeOf(b),code:codeOf(b),h:location.hash||'#home',sig:appSig(),res:'…'};
    TR.push(r);while(TR.length>3)TR.shift();
    setTimeout(()=>{const h=location.hash||'#home';r.res=h!==r.h?`→ ${h}`:appSig()!==r.sig?'화면 바뀜':'바뀐 것 없음';const ts=document.querySelectorAll('#toasts .toast');if(ts.length)r.res+=` · 알림 "${cut(ts[ts.length-1].textContent,30)}"`},700);
  }catch(e){}
}
function onErr(msg,src){
  try{
    if(!isTestAccount())return;
    const s=src?` (${String(src).replace(/^.*\/(js|lessons)\//,'$1/')})`:'';
    const m=cut(msg,90)+s;
    if(ER.length&&ER[ER.length-1].m===m){ER[ER.length-1].n++;return}
    ER.push({t:hms(),m,n:1});while(ER.length>3)ER.shift();
  }catch(e){}
}
/* 지금 열린 칸(새 홈) · 떠 있는 창 */
const openNow=()=>{
  const o=[];
  try{
    const bar=document.querySelector('#app .h2-bar:not(.h2-hide) b');
    if(bar)o.push(`홈 칸 '${strip(bar.textContent)}' (js/09n-home-tidy.js)`);
    else if(document.querySelector('#app .h2-hub:not(.h2-hide)'))o.push('홈 큰 칸 다섯 개 (js/09n-home-tidy.js)');
    document.querySelectorAll('[role=dialog],dialog[open],.tt-pop').forEach(d=>{if(seen(d))o.push(`떠 있는 창 '${cut(d.getAttribute('aria-label')||(d.querySelector('h2,h3')||d).textContent,24)}' (.${d.classList[0]||d.tagName.toLowerCase()})`)});
  }catch(e){}
  return o;
};
const extra=()=>{
  const L=[],o=openNow();
  if(o.length)L.push(`• 열린 칸/창: ${o.join(' · ')}`);
  if(TR.length){L.push('• 최근 누른 것(오래된 것부터):');TR.forEach((r,i)=>L.push(`  ${i+1}) ${r.t} "${r.txt}" ${r.sel}${r.at?` · 자리 ${r.at}`:''} · ${r.h} → ${r.res}${r.code?`\n     코드: ${r.code}`:''}`))}
  L.push(ER.length?`• 최근 오류: ${ER.map(e=>`${e.t} ${e.m}${e.n>1?` ×${e.n}`:''}`).join(' / ')}`:'• 최근 오류: 없음');
  return L;
};
if(typeof addEventListener==='function'){
  addEventListener('click',onTap,true);
  addEventListener('error',(/** @type {any} */ e)=>onErr(e&&(e.message||(e.target&&e.target.src&&'불러오기 실패 '+e.target.src))||'오류',e&&e.filename?`${e.filename}:${e.lineno}`:''),true);
  addEventListener('unhandledrejection',e=>{const r=e&&e.reason;onErr(r&&(r.message||String(r))||'Promise 오류','')});
}
if(typeof console==='object'&&console&&typeof console.error==='function'){
  const ce=console.error;
  console.error=function(){try{onErr('console.error: '+[...arguments].map(a=>a&&a.message||String(a)).join(' '),'')}catch(e){}return ce.apply(this,arguments)};
}

/* opt.compact: 학생 신고용(머리줄·계정 줄 없이 400자 안쪽) · opt.blank: 선생님이 채울 '본 것/바꿀 점' 빈 줄 */
const format=(opt)=>{
  opt=opt||{};
  const lines=opt.compact?[]:['[한 걸음 수학 위치·코드 보고]'];
  /* [T151] 선생님이 적을 칸은 맨 위(붙여 넣은 뒤 바로 적게) · 콕 집은 곳 · 화면 순서 */
  if(opt.blank)lines.push('• 본 것: ','• 바꿀 점: ');
  if(opt.pick&&opt.pick.length)lines.push('— 콕 집은 곳 —',...opt.pick,'— 화면 —');
  const h=(typeof location==='object'&&location.hash)?location.hash:'#'+(S.hash||'home');
  const crRaw=(typeof crumbs!=='undefined'&&crumbs)?strip(crumbs.textContent):'';
  const acct=typeof isStudent==='function'&&isStudent()?`${AUTH.grade}-${AUTH.klass}-${AUTH.num}`:'비로그인';
  lines.push(opt.compact?`• 주소: ${h}`:`• 계정/주소: ${acct} · ${h}`);
  if(!opt.compact&&isTestAccount()){const vt=verTxt();if(vt)lines.push(`• 보는 판: ${vt}${VER.guess?' (시각 추정)':''}`)}
  const L=S.lesson&&typeof LESSONS!=='undefined'?LESSONS.find(x=>x.id===S.lesson):null;
  /* [T29] 화면 경로: 차시 제목 앞에 'N차시'를 붙이고, 같은 이름이 연달아 나오면 한 번만 */
  let pathParts=crRaw.split('›').map(x=>x.trim()).filter(Boolean);
  if(L){const i=pathParts.lastIndexOf(L.title);if(i>=0)pathParts[i]=`${L.no}차시 ${L.title}`;else if(!pathParts.length)pathParts.push(`${L.no}차시 ${L.title}`)}
  if(S.track)pathParts.push(TR_NM[S.track]||`트랙 ${S.track}`);
  if(S.tab)pathParts.push(TAB_NM[S.tab]||S.tab);
  if(S.section)pathParts.push(S.section);
  if(S.subtab)pathParts.push(S.subtab);
  pathParts=pathParts.filter((x,i,a)=>i===0||x!==a[i-1]);
  if(pathParts.length)lines.push(`• 화면 경로: ${pathParts.join(' › ')}`);
  const specFile=S.lesson&&SPEC_FILE[S.lesson];
  const codeRefs=[`${S.file||'js/02t-track-engine.js'} → ${S.fn||'-'}()`];
  if(specFile&&specFile!==S.file)codeRefs.push(`규격: ${specFile}`);
  lines.push(`• 실행 코드: ${codeRefs.join(' | ')}`);
  const det=[];
  if(S.owlScene)det.push(`부엉 쌤 극장 장면 ${S.owlScene}/${S.owlTotal||'?'} (박자 ${S.owlBeat||1}/${S.owlBeatTotal||1})${S.owlCap?` · "${S.owlCap}"`:''}`);
  if(S.rapidIdx)det.push(`빠른 구별 ${S.rapidIdx}/${S.rapidTotal||'?'} (kind=${S.rapidKind}, seed=${S.rapidSeed})`);
  if(S.schemaId&&!S.owlScene&&!S.rapidIdx){const rm=/^r(\d+)_(\d+)$/.exec(S.schemaId);det.push(`구별/체크 ${S.schemaIdx||1}/${S.schemaTotal||'?'} (id=${S.schemaId}${rm?` → 빠른 구별 kind=${rm[1]}`:''}${S.rapidSeed?', seed='+S.rapidSeed:''})`)}
  if(S.guideId)det.push(`따라 풀기 id=${S.guideId} (유형 ${S.tyNo}) · ${S.inSolo?'혼자 확인 문제':`단계 ${Number(S.guideStep)+1}/4`}`);
  else if(S.tyNo&&S.tab==='steps'&&S.track===2)det.push(`한걸음 유형 ${S.tyNo}${S.workedOpen?` (대표 예제 펼침 · 단계 ${Number(S.workedStep)+1})`:' (대표 예제 접힘)'}`);
  if(S.cid)det.push(`두걸음 복합 ${S.cid} (${S.unlocked?'단계 풀이 열림':'유형 2개 고르기 전'}, seed=${S.rapidSeed||'-'})`);
  if(S.calcTopic)det.push(`기초 연산 주제: ${S.calcTopic}`);
  if(det.length)lines.push(`• 세부 위치: ${det.join(' · ')}`);
  let qTxt='';
  if(S.prob){
    const pr=S.prob,uf=UNIT_FILE[pr.lesson||S.lesson]||'';
    const gTxt=resolveGen(pr.gen,pr.lesson||S.lesson);
    const stepTxt=pr.totalSteps?`${pr.step+1}/${pr.totalSteps}${pr.stepTag?` (${pr.stepTag})`:''}`:`${pr.step+1}`;
    lines.push(`• 문제 코드: ${uf?uf+' → ':''}${gTxt||'-'} | ptype=${pr.ptype||'-'} | seed=${pr.seed??'-'} | mode=${pr.mode||'-'} | 단계=${stepTxt}`);
    if(pr.title)qTxt=strip(pr.title);
  }
  if(!qTxt&&(S.schemaId||S.rapidIdx))qTxt=domTxt('.ct-schema-q');
  if(qTxt)lines.push(`• 문제 글: ${qTxt.slice(0,85)}`);
  const pick=(S.schemaId||S.rapidIdx)?domPick():'';
  if(pick)lines.push(`• 고른 답: ${pick}`);
  if(!opt.compact){
    const w=typeof innerWidth==='number'?innerWidth:0;
    lines.push(...extra());
    lines.push(`• 화면·시각: ${w?`폭 ${w}px${w<=760?'(휴대폰)':''} · `:''}${nowTxt()}`);
  }
  return lines.join('\n');
};

/* [T155] 지금 보는 판(몇 번째 PR까지 반영된 사이트인지). 테스트 계정만.
   손으로 적는 값 없이: 이 화면을 받은 index.html의 Last-Modified(= GitHub Pages가 그 판을 올린 시각)를
   GitHub의 배포 기록(deployments, github-pages)과 맞춰 그 배포의 커밋 제목에서 (#PR)·[Txx]를 읽어요.
   새 판이 이미 올라가 있으면(캐시에 남은 옛 판) 빨간 표시 + 새로고침. 공개 API · 5분 동안 이 탭에 저장 */
const REPO=(()=>{try{const m=/^([\w-]+)\.github\.io$/.exec(location.hostname),p=location.pathname.split('/').filter(Boolean)[0];if(m&&p)return`${m[1]}/${p}`}catch(e){}return'kinggodgirl/hangeoreum-math'})();
const VER={st:'',me:null,top:null};
const prOf=msg=>{const f=String(msg||'').split('\n')[0],pr=/\(#(\d+)\)\s*$/.exec(f)||/#(\d+)/.exec(f),t=/\[(T\d+)\]/.exec(f);return{pr:pr?+pr[1]:null,t:t?t[1]:'',title:cut(f.replace(/\s*\(#\d+\)\s*$/,'').replace(/^\[T\d+\]\s*/,'').replace(/^[a-z]+(\([^)]*\))?:\s*(\[T\d+\]\s*)?/,''),40)}};
const hm=iso=>{try{const d=new Date(iso);return`${d.getMonth()+1}/${d.getDate()} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`}catch(e){return''}};
/* 화면 없음: 받은 시각 lm(ms) 이하에 만든 배포 중 가장 늦은 것 = 보는 판. 배포 목록은 새것 먼저 */
/** @param {any[]} deps @param {number} lm */
function pickVer(deps,lm){
  const ok=(deps||[]).filter(d=>d&&d.sha&&d.created_at);
  const top=ok[0]||null;let me=null;
  if(lm)me=ok.find(d=>Date.parse(d.created_at)<=lm+90e3)||null;
  return{me,top,old:!!(me&&top&&me.sha!==top.sha)};
}
const verTxt=()=>{
  if(!VER.me)return VER.st==='err'?'판 확인 못 함(인터넷·GitHub 연결)':VER.st==='load'?'판 확인 중…':'';
  const a=VER.me,lbl=a.pr?`#${a.pr}`:a.sha.slice(0,7);
  let s=`${lbl}${a.t?` [${a.t}]`:''} ${a.title} · ${hm(a.created_at)} 배포`;
  if(VER.top&&VER.top.sha!==a.sha)s+=` ⚠ 옛 판 — 최신은 ${VER.top.pr?'#'+VER.top.pr:VER.top.sha.slice(0,7)} (${hm(VER.top.created_at)})`;
  else s+=' · 최신';
  return s;
};
function verBadge(){
  const b=$('#dbgLocBtn');if(!b)return;
  let i=$('.dv',b);if(!i){i=document.createElement('span');i.className='dv';b.appendChild(i)}
  const a=VER.me;i.textContent=a?(a.pr?String(a.pr):a.sha.slice(0,4)):'';i.hidden=!a;
  b.classList.toggle('ver-old',!!(a&&VER.top&&VER.top.sha!==a.sha));
  b.title=verTxt();
}
async function verLoad(force){
  if(!isTestAccount()||typeof fetch!=='function')return;
  if(VER.st==='load'||(VER.st==='ok'&&!force&&Date.now()-(VER.at||0)<300e3))return verBadge();
  const KEY='hg-ver-cache';
  try{const c=JSON.parse(sessionStorage.getItem(KEY)||'null');if(c&&!force&&Date.now()-c.t<300e3){Object.assign(VER,c.v,{st:'ok',at:c.t});return verBadge()}}catch(e){}
  VER.st='load';
  try{
    const api=p=>fetch(`https://api.github.com/repos/${REPO}/${p}`,{headers:{Accept:'application/vnd.github+json'}}).then(r=>{if(!r.ok)throw new Error(String(r.status));return r.json()});
    const [deps,cms]=await Promise.all([api('deployments?environment=github-pages&per_page=30'),api('commits?sha=main&per_page=40')]);
    const msg={};(cms||[]).forEach(c=>{msg[c.sha]=c.commit&&c.commit.message});
    const lmRaw=Date.parse(document.lastModified||''),lm=isNaN(lmRaw)||Math.abs(lmRaw-Date.now())<5e3?0:lmRaw;
    const R=pickVer(deps,lm||performance.timeOrigin);
    const pack=d=>d?Object.assign({sha:d.sha,created_at:d.created_at},prOf(msg[d.sha]||'')):null;
    VER.me=pack(R.me);VER.top=pack(R.top);VER.guess=!lm;VER.st='ok';VER.at=Date.now();
    try{sessionStorage.setItem(KEY,JSON.stringify({t:Date.now(),v:{me:VER.me,top:VER.top,guess:VER.guess}}))}catch(e){}
  }catch(e){VER.st='err'}
  verBadge();
}

const HG_LOC={isTestAccount,onRoute,set,setProb,format,get:()=>Object.assign({},S),taps:()=>TR.slice(),errs:()=>ER.slice(),onTap,onErr,describe,pickStart,pickVer,prOf,ver:()=>Object.assign({},VER),verLoad};
window.HG_LOC=HG_LOC;

/* [T151] 콕 집은 곳 설명: 글 · 요소 · 찾을 말(저장소 검색용) · 누르면 부르는 코드 · 모양 · HTML 앞부분 */
const selOf=n=>{if(!n||!n.tagName)return'';const t=n.tagName.toLowerCase();if(n.id)return`${t}#${n.id}`;const c=n.getAttribute&&n.getAttribute('class');const cs=c?c.trim().split(/\s+/).filter(x=>x&&x!=='dbg-hl').slice(0,2):[];return t+(cs.length?'.'+cs.join('.'):'')};
const pathOf=n=>{const p=[];let x=n&&n.parentElement;while(x&&x.id!=='app'&&x!==document.body&&p.length<4){p.unshift(selOf(x));if(x.id)break;x=x.parentElement}return p.join(' > ')};
function describe(n){
  const L=[];if(!n||!n.tagName)return L;
  const b=tapTarget(n),own=n.closest&&n.closest('svg')?n.closest('svg'):null;
  const txt=cut(n.getAttribute&&n.getAttribute('aria-label')||tx(n)||n.value||'',60);
  L.push(`• 글: ${txt?`"${txt}"`:'(글 없음 · 그림/빈칸)'}`);
  L.push(`• 요소: ${selOf(n)}${pathOf(n)?`  (안쪽 위치: ${pathOf(n)})`:''}`);
  if(b&&b!==n)L.push(`• 감싼 단추: ${selOf(b)} "${cut(tx(b),30)}"`);
  if(own&&own!==n)L.push(`• 그림 안: ${selOf(own)}${own.getAttribute('viewBox')?` viewBox=${own.getAttribute('viewBox')}`:''}`);
  /* 찾을 말: 짧은 글 · 고유해 보이는 class · 가까운 id */
  const keys=[];const short=cut(tx(n),20).replace(/…$/,'').replace(/^[^\p{L}\p{N}]+/u,'').trim();if(short&&short.length>=2)keys.push(`"${short}"`);
  [n,b,n.parentElement].forEach(x=>{if(x&&x.classList)[...x.classList].filter(c=>c.length>3&&!/^(on|btn|card|muted|h2-hide|primary|small|dbg-hl)$/.test(c)).slice(0,2).forEach(c=>keys.push('.'+c))});
  let up=n;while(up&&!up.id)up=up.parentElement;if(up&&up.id&&up.id!=='app')keys.push('#'+up.id);
  if(keys.length)L.push(`• 찾을 말(저장소 검색): ${[...new Set(keys)].slice(0,5).join(' · ')}`);
  const cd=b?codeOf(b):codeOf(n);if(cd)L.push(`• 누르면: ${cd}`);
  try{
    const r=n.getBoundingClientRect(),cs=getComputedStyle(n);
    L.push(`• 모양: ${Math.round(r.width)}×${Math.round(r.height)}px · 화면 위에서 ${Math.round(r.top)}px · 글자 ${cs.fontSize} ${+cs.fontWeight>=600?'굵게':''} · 글자색 ${cs.color} · 배경 ${cs.backgroundColor}${cs.display==='none'||cs.visibility==='hidden'?' · 숨김':''}`);
  }catch(e){}
  const oh=(n.outerHTML||'').replace(/\s*dbg-hl/g,'').replace(/ class=""/g,'').replace(/\s+/g,' ');L.push(`• HTML 앞부분: ${oh.length>220?oh.slice(0,220)+'…':oh}`);
  return L;
}
const copyTxt=async txt=>{
  let ok=false;
  try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(txt);ok=true}}catch(e){}
  if(!ok){try{const ta=document.createElement('textarea');ta.value=txt;ta.style.cssText='position:fixed;left:-9999px';document.body.appendChild(ta);ta.select();ok=document.execCommand('copy');ta.remove()}catch(e){}}
  return ok;
};
const done=(ok,msg)=>{const b=$('#dbgLocBtn');if(ok){if(b)b.classList.add('copied');toast(msg);setTimeout(()=>{if(b)b.classList.remove('copied')},1500)}else toast('복사하지 못했어요. 콘솔에서 HG_LOC.format()을 확인해 주세요.')};

/* 콕 집기: 위 띠가 뜨고, 다음에 누른 곳은 그 기능을 하지 않고 신고할 곳으로 골라져요 */
let pick=null;
function pickStop(){
  if(!pick)return;
  ['pointerdown','mousedown','touchstart','click','pointermove'].forEach(t=>removeEventListener(t,pick.h,true));
  if(pick.bar)pick.bar.remove();if(pick.hl)pick.hl.classList.remove('dbg-hl');
  document.body.classList.remove('dbg-picking');pick=null;
}
function pickStart(){
  pickStop();
  const bar=el('<div class="dbg-bar" data-dbg="1" role="status"><span>👆 신고할 곳을 누르세요</span><button type="button" class="dbg-x">취소</button></div>');
  document.body.appendChild(bar);document.body.classList.add('dbg-picking');
  pick={bar,hl:null,h:null};
  const mark=n=>{if(pick.hl)pick.hl.classList.remove('dbg-hl');pick.hl=n;if(n)n.classList.add('dbg-hl')};
  pick.h=ev=>{
    const n=ev.target;
    if(n&&n.closest&&n.closest('.dbg-bar')){if(ev.type==='click'&&n.closest('.dbg-x'))pickStop();return}
    if(ev.type==='pointermove'){if(n&&n.classList&&n!==document.body&&n!==document.documentElement)mark(n);return}
    /* 누르기 시작(touch·pointer)은 막지 않고 전달만 끊어요: 막으면 휴대폰에서 click이 생기지 않아요 */
    ev.stopPropagation();if(ev.stopImmediatePropagation)ev.stopImmediatePropagation();
    if(ev.type!=='click')return;
    ev.preventDefault();
    if(!n||n===document.body||n===document.documentElement)return;
    mark(null);const lines=describe(n);
    setTimeout(async()=>{
      pickStop();n.classList.add('dbg-hl');setTimeout(()=>n.classList.remove('dbg-hl'),1400);
      done(await copyTxt(HG_LOC.format({blank:true,pick:lines})),'콕 집은 곳을 복사했어요! 붙여 넣고 본 것·바꿀 점을 적어 주세요.');
    },0);
  };
  ['pointerdown','mousedown','touchstart','click','pointermove'].forEach(t=>addEventListener(t,pick.h,{capture:true,passive:false}));
}
const verMenu=old=>{
  const a=VER.me;if(!a){const t=verTxt();return t?`<p class="dbg-ver">${escV(t)}</p>`:''}
  const T=VER.top,lbl=x=>x.pr?`#${x.pr}`:x.sha.slice(0,7);
  return`<p class="dbg-ver">지금 보는 판 <b>${lbl(a)}</b>${a.t?` [${a.t}]`:''} · ${hm(a.created_at)} 배포${VER.guess?'(추정)':''}<br><small>${escV(a.title)}</small></p>`+(old?`<p class="dbg-ver old">⚠ 옛 판이에요 · 최신은 ${lbl(T)} (${hm(T.created_at)})</p>`:'<p class="dbg-ver">✓ 최신 판이에요</p>');
};
const escV=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function menuClose(){const m=$('#dbgLocMenu');if(m)m.remove()}
function menuOpen(b){
  if($('#dbgLocMenu')){menuClose();return}
  const vt=verTxt(),old=!!(VER.me&&VER.top&&VER.top.sha!==VER.me.sha);
  const m=/** @type {any} */(el(`<div id="dbgLocMenu" class="dbg-menu" data-dbg="1" role="menu">${verMenu(old)}${old?'<button type="button" data-a="new">🔄 최신 판 받기</button>':''}<button type="button" data-a="all">📋 이 화면 복사</button><button type="button" data-a="pick">👆 콕 집어 신고</button></div>`));
  document.body.appendChild(m);
  try{const r=b.getBoundingClientRect();const top=r.top>innerHeight/2;m.style[top?'bottom':'top']=(top?innerHeight-r.top+6:r.bottom+6)+'px';m.style[r.left>innerWidth/2?'right':'left']=(r.left>innerWidth/2?innerWidth-r.right:r.left)+'px'}catch(e){}
  m.onclick=async (/** @type {any} */ ev)=>{const a=ev.target.closest&&ev.target.closest('[data-a]');if(!a)return;menuClose();
    if(a.dataset.a==='new'){try{sessionStorage.removeItem('hg-ver-cache')}catch(e){}const PW=/** @type {any} */(window).HG_PWA;if(PW&&PW.refresh)PW.refresh();else location.reload();return}
    if(a.dataset.a==='pick')pickStart();
    else done(await copyTxt(HG_LOC.format({blank:true})),'이 화면 위치·코드를 복사했어요! 붙여 넣고 본 것·바꿀 점을 적어 주세요.');};
  setTimeout(()=>addEventListener('click',function off(/** @type {any} */ ev){if(!(ev.target.closest&&ev.target.closest('#dbgLocMenu,#dbgLocBtn'))){menuClose();removeEventListener('click',off,true)}},true),0);
}

function ensureStyle(){
  if(typeof document!=='object'||!document||document.getElementById('dbgLocStyle'))return;
  const st=document.createElement('style');
  st.id='dbgLocStyle';
  st.textContent=`.dbgloc-btn{position:fixed;left:16px;bottom:16px;z-index:400;background:var(--ink);color:var(--card);border:2px solid var(--accent);border-radius:var(--r-pill);padding:8px 14px;font:inherit;font-weight:700;font-size:var(--fs-14);display:inline-flex;align-items:center;gap:6px;box-shadow:0 4px 14px rgba(29,38,64,.25);cursor:pointer}.dbgloc-btn.copied{background:var(--ok);border-color:var(--ok)}.dbgloc-btn[hidden],body.pw-mode #dbgLocBtn,body.pw-mode .dbg-menu{display:none!important}@media (max-width:760px){.dbgloc-btn{left:10px;bottom:10px;width:40px;height:40px;padding:0;justify-content:center;font-size:18px}.dbgloc-btn .dt{display:none}}@media print{#dbgLocBtn,.dbg-menu,.dbg-bar{display:none!important}}
.dbg-menu{position:fixed;z-index:401;display:flex;flex-direction:column;gap:4px;background:var(--card);border:1.5px solid var(--ink);border-radius:var(--r-md);padding:6px;box-shadow:0 8px 24px rgba(29,38,64,.25)}
.dbg-menu button{min-height:40px;padding:0 14px;border:0;border-radius:var(--r-sm);background:transparent;color:var(--ink);font:inherit;font-size:var(--fs-14);font-weight:700;text-align:left;cursor:pointer}
.dbg-menu button:hover{background:var(--hi-soft,var(--line))}
.dbg-bar{position:fixed;left:0;right:0;top:0;z-index:401;display:flex;align-items:center;justify-content:center;gap:10px;padding:6px 10px;background:var(--ink);color:var(--card);font-size:var(--fs-14);font-weight:700}
.dbg-bar .dbg-x{min-height:40px;padding:0 14px;border-radius:var(--r-pill);border:1.5px solid var(--card);background:transparent;color:var(--card);font:inherit;font-weight:700;cursor:pointer}
body.dbg-picking *{cursor:crosshair!important}
.dbg-hl{outline:3px solid var(--ask)!important;outline-offset:2px!important}
/* [T155] 📍 오른쪽 위 작은 판 번호(PR) · 옛 판이면 빨강 */
.dbgloc-btn{position:fixed}.dbgloc-btn .dv{position:absolute;top:-8px;right:-10px;min-width:20px;padding:1px 5px;border-radius:var(--r-pill);background:var(--card);color:var(--ink);border:1.5px solid var(--ink);font-size:var(--fs-12);font-weight:700;line-height:1.3}
.dbgloc-btn.ver-old .dv{background:var(--bad);color:var(--card);border-color:var(--bad)}
.dbg-ver{margin:2px 8px;max-width:260px;font-size:var(--fs-13);color:var(--ink);line-height:1.4}.dbg-ver small{font-size:var(--fs-12);color:var(--ink-soft)}.dbg-ver.old{color:var(--bad);font-weight:700}
/* [T152] 왼쪽 아래 📍·🧪가 화면 맨 끝 글·단추를 가리지 않게 아래를 비워요(테스트 계정만) */
body:has(#dbgLocBtn:not([hidden])) footer{padding-bottom:110px}`;
  const parent=document.head||document.body||document.documentElement;
  if(parent&&parent.appendChild)parent.appendChild(st);
}

function dbgLocBtn(){
  const h=typeof location==='object'?(location.hash||'').replace('#',''):'';
  const show=isTestAccount()&&!/^(teacher|bossview|print)/.test(h);
  let b=$('#dbgLocBtn');
  if(!show){if(b){b.hidden=true;if(b.parentNode&&b.remove)b.remove()}menuClose();pickStop();return}
  ensureStyle();
  if(!b){
    b=el('<button type="button" id="dbgLocBtn" class="dbgloc-btn" aria-label="위치 복사 · 콕 집어 신고"><span class="di">📍</span><span class="dt">위치 복사</span></button>');
    document.body.appendChild(b);
    b.onclick=()=>menuOpen(b);
  }
  b.hidden=false;
  verLoad();
}
window.dbgLocBtn=dbgLocBtn;


if(typeof renderProblem==='function'){
  const prevRP=renderProblem;
  window.renderProblem=function(host,prob,opt){
    const o=opt?Object.assign({},opt):{};
    if(!o.worked&&prob&&Array.isArray(prob.steps)){
      const mode=(o.mode==='final'&&prob.steps.length>1)?'final':'steps';
      const steps=mode==='final'?[prob.final||Object.assign({},prob.steps[prob.steps.length-1],{q:prob.finalQ||(prob.steps[prob.steps.length-1]&&prob.steps[prob.steps.length-1].q)})]:prob.steps;
      const prevOnStep=o.onStep;
      o.onStep=cur=>{
        const idx=Math.min(cur,Math.max(0,steps.length-1));
        const st=steps[idx];
        HG_LOC.setProb({lesson:o.rep&&o.rep.lesson,gen:o.rep&&o.rep.gen,seed:o.rep&&o.rep.seed,ptype:prob.ptype,mode,step:idx,totalSteps:steps.length,stepTag:st&&st.tag,title:prob.title});
        if(typeof prevOnStep==='function')prevOnStep(cur);
      };
    }
    return prevRP.call(this,host,prob,o);
  };
  renderProblem=window.renderProblem;
}

if(typeof updateWho==='function'){
  const prevUW=updateWho;
  window.updateWho=function(){
    const h=typeof location==='object'?(location.hash||'').replace('#','')||'home':'home';
    if(h!==S.hash)HG_LOC.onRoute(h);
    const out=prevUW.apply(this,arguments);
    dbgLocBtn();
    return out;
  };
  updateWho=window.updateWho;
}

if(typeof viewCalcTopic==='function'){
  const prevCT=viewCalcTopic;
  window.viewCalcTopic=function(id){
    HG_LOC.set({file:'js/05-calc-drill.js',fn:'viewCalcTopic',calcTopic:id});
    return prevCT.apply(this,arguments);
  };
  viewCalcTopic=window.viewCalcTopic;
}

if(typeof addEventListener==='function'){
  addEventListener('hashchange',()=>{const h=typeof location==='object'?(location.hash||'').replace('#',''):'';HG_LOC.onRoute(h)});
}
HG_LOC.onRoute(typeof location==='object'?(location.hash||'').replace('#',''):'home');
})();