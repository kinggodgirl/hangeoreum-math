/* [T15] 교과서 차시 — 전 차시 공통 3탭 × 3트랙 엔진 · 🦉 부엉 쌤 개념 영상 · [복습 추천] */
(()=>{
'use strict';

const SPECS={};

/* ── 1. 공통 진행률 · 트랙 완료 · 지표 · 타이머 ── */
function studentDefaultTrack(dbObj){
  const g=dbObj?(dbObj._goal&&typeof dbObj._goal==='object'?dbObj._goal:null):(typeof myGoal==='function'?myGoal():null);
  if(!g)return 2;
  return g.k==='calc'?1:g.k==='up'?3:2;
}
function unitActiveTrack(unitId,dbObj){
  const d=dbObj||(typeof DB==='object'&&DB?DB:{});
  const ut=d._unitTrack&&typeof d._unitTrack==='object'?d._unitTrack[unitId||'solid']:0;
  return(ut===1||ut===2||ut===3)?ut:studentDefaultTrack(d);
}
window.unitActiveTrack=unitActiveTrack;

window.lessonProgressInfo=function(id,dbObj,refTrack){
  const d=dbObj||(typeof DB==='object'&&DB?DB:{});
  const p=(d&&d[id]&&typeof d[id]==='object')?d[id]:{};
  const L=(typeof LESSONS!=='undefined'&&Array.isArray(LESSONS))?LESSONS.find(x=>x.id===id):null;
  const unitId=(L&&L.unit)||'solid';
  const defTrack=unitActiveTrack(unitId,d);
  const track=(refTrack===1||refTrack===2||refTrack===3)?refTrack:((p.track===1||p.track===2||p.track===3)?p.track:defTrack);
  const tdNum=Number(p.trackDone)||0;
  /* [T121] 옛 기록 맞추기('개념 + 유형 하나'면 끝낸 것으로)는 걸음 엔진 이전 기록에만 써요.
     새 엔진이 남기는 표시(tday · ld · rev · track · jd · place)가 하나라도 있으면 마무리를 실제로 통과해야(trackDone) 끝이에요 */
  const oldRec=!p.tday&&!p.ld&&!p.rev&&!p.track&&!p.jd&&!p.place;
  const trackDone=(tdNum>=1&&tdNum<=3)?tdNum:(((p.prac&&Number(p.prac.solved)>=5)||(oldRec&&Number(p.steps)>0&&p.concept))?2:0);
  const spec=SPECS[id];
  const guideList=(spec&&Array.isArray(spec.firstGuide))?spec.firstGuide:[];
  const t1SoloCount=guideList.filter(g=>p.t1Solo&&p.t1Solo[g.soloKey||g.tyNo]).length;
  const t1GuideAll=!guideList.length||t1SoloCount>=guideList.length;
  const practiceDone=trackDone>=track;
  const rawSteps=track===1?(!!p.t1SchemaDone&&t1GuideAll):track===2?Number(p.steps)>0:Number(p.t3Steps)>0;
  const stepsDone=practiceDone||rawSteps;
  const conceptDone=track>=2?(stepsDone||!!p.concept):(practiceDone||!!p.concept);
  const tabs={concept:conceptDone,steps:stepsDone,practice:practiceDone};
  const isDone=practiceDone;
  const doneSteps=tabs.practice?3:[tabs.concept,tabs.steps,tabs.practice].filter(Boolean).length;
  const t1StepsPartial=track===1&&!tabs.steps&&(!!p.t1SchemaDone||t1SoloCount>0);
  const started=track===1?(doneSteps>0||trackDone>=1||!!p.t1SchemaDone||t1SoloCount>0):(doneSteps>0||trackDone>=track);
  const bonusTrack=trackDone>track?trackDone:0;
  const TL=(typeof PTYPES==='object'&&PTYPES[id])||[];
  const revOf=t=>{const r=p.rev&&p.rev['ty'+t.no];return r&&typeof r==='object'?r:null};
  const mastered=TL.filter(t=>{const r=revOf(t);return r&&r.ok&&!r.re}).length;
  const recheck=TL.filter(t=>{const r=revOf(t);return r&&r.ok&&r.re}).length;
  return{id,track,trackDone,tabs,doneSteps,started,isDone,bonusTrack,t1StepsPartial,t1SchemaDone:!!p.t1SchemaDone,t1SoloCount,t1GuideTotal:guideList.length,mastered,recheck,totalTypes:TL.length};
};

window.lessonTrackDone=function(id,dbObj){
  return window.lessonProgressInfo(id,dbObj).trackDone;
};

function lesProg(lid){
  return typeof prog==='function'?prog(lid):(DB[lid]=DB[lid]||{concept:false,explore:false,steps:0,prac:{solved:0,streak:0,level:1,fails:0,retry:[]}});
}
function curTrack(lid){
  const p=lesProg(lid);
  if(p.track===1||p.track===2||p.track===3)return p.track;
  const L=(typeof LESSONS!=='undefined'&&Array.isArray(LESSONS))?LESSONS.find(x=>x.id===lid):null;
  return unitActiveTrack((L&&L.unit)||'solid');
}
function setTrack(lid,tr){
  const p=lesProg(lid);
  p.track=tr;
  if(typeof save==='function')save();
}
if(typeof goalChoose==='function'){
  const prevGC=goalChoose;
  goalChoose=function(k){
    prevGC.apply(this,arguments);
    if(typeof DB==='object'&&DB){
      const tr=k==='calc'?1:k==='up'?3:2;
      /* [T38] 총정리 2-6 가: 갈림길로 올린 단원은 지켜요. 새 길보다 높은 단원 걸음만 남기고, 그 단원 차시는 높은 걸음 그대로 */
      const keep={},old=DB._unitTrack&&typeof DB._unitTrack==='object'?DB._unitTrack:{};
      Object.keys(old).forEach(u=>{const v=Number(old[u]);if((v===2||v===3)&&v>tr)keep[u]=v});
      DB._unitTrack=keep;
      if(typeof LESSONS!=='undefined'&&Array.isArray(LESSONS)){
        LESSONS.forEach(l=>{if(DB[l.id]&&typeof DB[l.id]==='object')DB[l.id].track=keep[l.unit||'solid']||tr});
      }
      if(typeof save==='function')save();
    }
  };
}
function recordMetric(elapsedMs,errTag){
  if(typeof DB!=='object'||!DB)return;
  DB._metrics=DB._metrics||{fastClicks:0,totalClicks:0,errTags:{}};
  DB._metrics.totalClicks++;
  if(elapsedMs>=0&&elapsedMs<3000)DB._metrics.fastClicks++;
  if(errTag)DB._metrics.errTags[errTag]=(DB._metrics.errTags[errTag]||0)+1;
  if(typeof save==='function')save();
}


/* ── 2. [복습 추천] — 다음 날 한 번 · 유형 도장판 (T37: 설계 총정리 2-2) ──
   - 유형을 익히면 다음 날 [복습 추천]에 한 번 나와요(예전 3·7·14일 간격은 뺐어요).
   - 하루 최대 5문제, 유형마다 1문제. 어제 익힌 유형 먼저.
   - 다음 날 한 번에 맞히면 오래 기억 ✓(rec.ok=날짜). 틀리면 다음 날 다시.
   - 숙달한 유형을 [복습 추천]·보스전에서 놓치면 '다시 확인'(rec.re=1)을 붙이고, 다시 맞히면 떼요.
   기록 모양: DB[lid].rev['ty'+n] = {due:'YYYY-MM-DD'|'', ok:'YYYY-MM-DD'|'', err:0|1, d:'익힌 날', re?:1} (옛 box 칸은 읽지 않아요) */
const REV_MAX=5;
function revRec(lid,tyNo){
  const p=lesProg(lid);
  p.rev=p.rev||{};
  return p.rev['ty'+tyNo]||null;
}
/* 학생 DB 한 차시(p)의 유형 도장 판정 — 교사 화면도 이 함수를 같이 써요(HG_TRACKS.stampOf) */
function stampOf(p,tyNo){
  const rv=p&&p.rev&&typeof p.rev==='object'?p.rev['ty'+tyNo]:null;
  if(rv&&rv.ok&&rv.re)return{cls:'re',tag:'다시 확인',title:'오래 기억 ✓이었던 유형인데 최근에 놓쳤어요. 다시 맞히면 떼어져요'};
  if(rv&&rv.ok)return{cls:'ok',tag:'오래 기억 ✓',title:'익힌 다음 날 한 번에 맞혀서 오래 기억 ✓이에요'};
  if(rv&&rv.due)return{cls:'due',tag:'복습 대기',title:'다음 날 [복습 추천]에서 한 번 더 확인해요'};
  if(p&&((p.t1Solo&&p.t1Solo[tyNo])||(p.tyS&&p.tyS[tyNo])))return{cls:'t1',tag:'익힘',title:'유형 연습을 해 보았어요'};
  return{cls:'',tag:'',title:'아직 풀지 않았어요'};
}
function typeStampState(lid,tyNo){return stampOf(lesProg(lid),tyNo)}
/* 차시 하나의 숙달·다시 확인 유형 수 */
function stampCount(p,lid){
  const TL=(typeof PTYPES==='object'&&PTYPES[lid])||[];let ok=0,re=0;
  TL.forEach(t=>{const c=stampOf(p,t.no).cls;if(c==='ok')ok++;else if(c==='re'){re++}});
  return{ok,re,total:TL.length};
}

/* fromFinal: 차시 마무리에서 부를 때 true — 오래 기억 ✓ 유형을 마무리에서 틀리면 '다시 확인'(2-2 다) */
function scheduleTypeRev(lid,tyNo,hadWrongs,fromFinal){
  const p=lesProg(lid);
  p.rev=p.rev||{};
  const key='ty'+tyNo;
  const cur=p.rev[key]&&typeof p.rev[key]==='object'?p.rev[key]:null;
  if(cur&&cur.ok&&!cur.re){                  /* 이미 숙달한 유형은 다시 올리지 않아요 */
    if(hadWrongs&&fromFinal)markRecheck(lid,tyNo);
    return;
  }
  const t=typeof today==='function'?today():'';
  const d=typeof addDays==='function'&&t?addDays(t,1):'';
  const r=cur||{due:'',ok:'',err:0};
  delete r.box;
  r.due=(r.due&&r.due<d)?r.due:d;            /* 이미 밀린 복습이 있으면 그날 그대로 */
  r.d=t;
  if(hadWrongs)r.err=1;else if(!r.err)r.err=0;
  p.rev[key]=r;
  if(typeof save==='function')save();
}

function dueTypeList(targetDate){
  const t=targetDate||(typeof today==='function'?today():'');
  const yd=t&&typeof addDays==='function'?addDays(t,-1):'';
  const list=[];
  const RL=(typeof LESSONS!=='undefined'&&Array.isArray(LESSONS))?LESSONS.filter(l=>l.ready&&SPECS[l.id]):[];
  RL.forEach((L,li)=>{
    const p=typeof DB==='object'&&DB&&DB[L.id];
    const rv=p&&p.rev;
    if(!rv||typeof rv!=='object')return;
    const TL=(typeof PTYPES==='object'&&PTYPES[L.id])||[];
    TL.forEach(T=>{
      const rec=rv['ty'+T.no];
      if(!rec||typeof rec!=='object'||!rec.due||(t&&rec.due>t))return;
      if(rec.ok&&!rec.re)return;                /* 오래 기억 ✓ 유형은 '다시 확인'이 붙었을 때만 */
      list.push({lid:L.id,tyNo:T.no,L,T,rec,li});
    });
  });
  const rank=x=>(x.rec.d===yd?0:1);
  list.sort((a,b)=>rank(a)-rank(b)||((b.rec.re?1:0)-(a.rec.re?1:0))||((b.rec.err?1:0)-(a.rec.err?1:0))||String(a.rec.due).localeCompare(String(b.rec.due))||(a.li-b.li)||(a.tyNo-b.tyNo));
  return list;
}

function buildDailyRevQueue(targetDate){
  const due=dueTypeList(targetDate);
  if(!due.length)return[];
  const base=typeof newSeed==='function'?newSeed():301;
  return due.slice(0,REV_MAX).map((d,k)=>({
    lid:d.lid,tyNo:d.tyNo,L:d.L,T:d.T,rec:d.rec,
    genKey:(window.HG_LADDER&&HG_LADDER.revKey(d.lid,d.tyNo))||(typeof tyKey==='function'?tyKey(d.lid,d.tyNo):d.lid),   /* [T102] 계단 유형은 목표 꼴로 */
    seed:(base+k*37+d.tyNo*13)%99999+1
  }));
}

function submitDailyRevType(lid,tyNo,passedFirstTry,reviewDate){
  const p=lesProg(lid);
  p.rev=p.rev||{};
  const key='ty'+tyNo;
  const r=p.rev[key]&&typeof p.rev[key]==='object'?p.rev[key]:{due:'',ok:'',err:0};
  const d=reviewDate||(typeof today==='function'?today():'');
  delete r.box;
  if(passedFirstTry){
    r.due='';r.err=0;
    if(!r.ok)r.ok=d;
    delete r.re;
  }else{
    r.due=typeof addDays==='function'?addDays(d,1):d;
    r.err=1;
    if(r.ok)r.re=1;
  }
  p.rev[key]=r;
  if(typeof save==='function')save();
  if(window.HG_JUDGE)HG_JUDGE.review(lid,passedFirstTry,d);   /* [T88] 두걸음 확정 · 한걸음 지연 확인 */
  return r;
}

/* 보스전 등에서 오래 기억 유형을 놓쳤을 때 '다시 확인' 붙이기(다음 날 [복습 추천]에 나와요) */
function markRecheck(lid,tyNo){
  if(typeof DB!=='object'||!DB||!DB[lid]||typeof DB[lid]!=='object')return false;
  const r=DB[lid].rev&&DB[lid].rev['ty'+tyNo];
  if(!r||!r.ok)return false;
  r.re=1;
  const t=typeof today==='function'?today():'';
  const d=t&&typeof addDays==='function'?addDays(t,1):'';
  if(!r.due||r.due>d)r.due=d;
  if(typeof save==='function')save();
  return true;
}

/* ── 2.5 공용 그림(SVG + 3D Viewer) 마운트 ── */
function applyTrackHl(v,m,hl,interactive){
  const h=Array.isArray(hl)?hl[0]:hl;
  if(!h)return;
  if(typeof h==='function'){h(v,m,!!interactive);return}
  if(h==='baseAsk'){const b=m.base||[],c=typeof HL_SIDE!=='undefined'?HL_SIDE:'#f7c97f';v.fcol=i=>b.includes(i)?c:null;return}
  if(h==='one'){const b=m.base||[0],t=b.length>1?b[1]:b[0],c=typeof HL_SIDE!=='undefined'?HL_SIDE:'#f7c97f';v.fcol=i=>i===t?c:null;return}
  if(h==='allV'){v.mode='v';v.vcol=()=>'#bf5500';return}
  if(h==='cut'&&typeof m.cutFace==='number'){const c=typeof HL_SIDE!=='undefined'?HL_SIDE:'#f7c97f';v.fcol=i=>i===m.cutFace?c:null;return}
  if(typeof applyHl==='function')applyHl(v,m,h);
}
function mountTrackFig(host,figRes,opt={}){
  if(!host)return;
  if(!figRes){host.innerHTML='';return}
  if(typeof figRes==='string'){
    host.innerHTML=figRes+(opt.cap?`<div class="ct-fig-cap">${opt.cap}</div>`:'');
    return;
  }
  if(typeof figRes==='object'){
    const items=Array.isArray(figRes.items)?figRes.items:(figRes.mesh?[figRes]:[]);
    if(!items.length&&typeof figRes.svg==='function'){mountTrackFig(host,figRes.svg(!!opt.interactive,0),opt);return}
    if(!items.length){host.innerHTML='';return}
    host._f3=[];
    const inter=opt.interactive!==false;
    host.innerHTML=`<div class="ct-3d-grid${items.length>1?' duo':''}${opt.compact?' sm':''}${inter?'':' static'}">
      ${items.map((it,i)=>`<figure class="ct-3d-item">
        <div class="ct-3d-stage"><canvas data-f3="${i}" aria-label="${it.aria||it.cap||'입체도형 그림'}"></canvas></div>
        ${it.cap?`<figcaption class="ct-3d-cap">${it.cap}</figcaption>`:''}
      </figure>`).join('')}
    </div>${inter?'<div class="ct-3d-hint">끌어서 돌려 볼 수 있어요</div>':''}${opt.cap?`<div class="ct-fig-cap">${opt.cap}</div>`:''}`;
    $$('canvas[data-f3]',host).forEach(cv=>{
      const it=items[+cv.dataset.f3];
      if(!it||!it.mesh||typeof figure!=='function')return;
      const v=figure(cv,Object.assign({},it,{visual:inter,yaw:it.yaw??-0.5,pitch:it.pitch??0.36,pad:it.pad??0.38}));
      applyTrackHl(v,it.mesh,it.hl,inter);
      v.dirty=true;
      (host._f3=host._f3||[])[+cv.dataset.f3]={v,mesh:it.mesh}; /* [T31] 부엉 쌤 박자마다 표시만 바꿀 때 씀 */
    });
  }
}

/* ── 3. 🦉 부엉 쌤 개념 영상 플레이어 ── */
function owlAvatarSVG(exp='normal'){
  const brow=exp==='warn'?`<path d="M 18 22 L 26 25 M 46 22 L 38 25" stroke="#5a3b1e" stroke-width="2.2" stroke-linecap="round"/>`:'';
  const mouth=exp==='happy'?`<path d="M 28 33 Q 32 38 36 33" fill="#f59e0b" stroke="#5a3b1e" stroke-width="1.5"/>`:`<polygon points="29,31 35,31 32,37" fill="#f59e0b" stroke="#5a3b1e" stroke-width="1.2"/>`;
  return`<svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true">
    <ellipse cx="32" cy="36" rx="21" ry="22" fill="#8b5e3c" stroke="#4a311e" stroke-width="2"/>
    <ellipse cx="32" cy="43" rx="13" ry="13" fill="#f7e8d0"/>
    <path d="M 14 20 L 22 14 L 24 22 Z M 50 20 L 42 14 L 40 22 Z" fill="#6f472b" stroke="#4a311e" stroke-width="1.5"/>
    <circle cx="23" cy="27" r="7" fill="#fff" stroke="#4a311e" stroke-width="1.6"/>
    <circle cx="41" cy="27" r="7" fill="#fff" stroke="#4a311e" stroke-width="1.6"/>
    <circle cx="24" cy="27" r="3" fill="#1d2640"/><circle cx="40" cy="27" r="3" fill="#1d2640"/>
    ${brow}${mouth}
    <rect x="20" y="10" width="24" height="4" rx="1.5" fill="#1d2640"/>
    <polygon points="32,4 48,10 32,14 16,10" fill="#2a4d9e"/>
  </svg>`;
}

/* [T21] 부엉 쌤 그림극 v2: 버튼 대신 화면 빈 곳을 누르면 한 줄씩 넘어가요(Space·Enter·→ 키도 돼요).
   장면 = {cap, exp, svg()→SVG 문자열, beats:['한 줄', {say, exp}, …] (없으면 say), ask}
   그림 안 <g data-b="n">는 n번째 줄에서 나타나요(0이면 장면 시작). 그 안의 class="dr" 선은 펜으로 그리듯 나타나요.
   data-b가 없는 예전 장면은 주황 선이 그려지듯 나타나고, 자막은 문장마다 나눠서 보여 줘요. */
const OWL_HL_RE=/^#bf5500$/i;
function owlReduce(){try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}}
/* 호 기호: <span class="arc-sym">AB</span>를 글자 위 굽은 선(SVG)으로 바꿔요. 글꼴·브라우저와 상관없이 같은 모양이에요 */
function arcSymHTML(html){return String(html||'').replace(/<span class="arc-sym">([^<]+)<\/span>/g,(m,t)=>`<span class="arc-sym" role="img" aria-label="호 ${t}"><svg class="arc-sym-c" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true"><path d="M6 21 Q50 -5 94 21"/></svg>${t}</span>`)}
/* [T97] 긴 말 나누기: 휴대폰에서 세 줄을 넘는 말은 문장 단위로 끊어 '다음 ▶'을 누를 때마다 한 토막씩 보여요.
   박자 번호(그림 data-b·hl·fig·조작 play.beat·이름표)는 그대로라서 그림은 박자 단위로만 바뀌어요. 토막은 bt.parts에만 있어요.
   이목 집중(big) 박자는 나누지 않아요. 과제(task) 박자는 나눠도 마지막 토막에서만 과제를 기다려요. 태그(<b>…</b> 등) 안에서는 끊지 않아요. */
const OWL_LINE=54;
function owlSplitSay(html){
  const s=String(html||''),plainLen=x=>x.replace(/<\/?[a-zA-Z][^>]*>/g,'').replace(/&[a-z]+;/g,'·').replace(/\s+/g,' ').trim().length;   /* 'a < 0'의 <는 글자예요 */
  if(plainLen(s)<=OWL_LINE)return null;
  const sent=[];let depth=0,start=0;
  for(let i=0;i<s.length;i++){
    if(s[i]==='<'&&/[a-zA-Z\/]/.test(s[i+1]||'')){const j=s.indexOf('>',i);if(j<0)break;const tag=s.slice(i,j+1);
      if(/^<\//.test(tag))depth=Math.max(0,depth-1);else if(!/\/>$|^<(br|img|hr)\b/i.test(tag))depth++;
      i=j;continue}
    if(depth===0&&/[.!?]/.test(s[i])&&/\s/.test(s[i+1]||'')){sent.push(s.slice(start,i+1).trim());start=i+1}
  }
  const tail=s.slice(start).trim();if(tail)sent.push(tail);
  if(sent.length<2)return null;
  const out=[];let cur='';
  sent.forEach(x=>{if(cur&&plainLen(cur+' '+x)>OWL_LINE){out.push(cur);cur=x}else cur=cur?cur+' '+x:x});
  if(cur)out.push(cur);
  return out.length>1?out:null;
}
/* [T227] 말 구역 = 설명하는 말 / 해 볼 일 / 맞음 · 틀림 한마디가 같은 자리에서 바뀌어요. 그림 조작(.owl-play)이 그림 칸에 적은 것을 여기로 옮겨 보여 줘요 */
/* [T227] 줄바꿈 규정(선생님 2026-12-13, 총정리 1-7 가): ① 문장이 끝나면 줄을 바꿔요 ② 한 문장이 한 줄을 넘으면 쉼표 뒤에서 먼저 끊어요(낱말 가운데는 금지)
   ③ 쪼개지 않는 덩어리 = 강조 낱말 · 순서쌍과 식 · 수와 단위 · 따옴표 안 ④ 마지막 줄에 낱말 하나만 남기지 않아요 ⑥ 글쓴이가 넣은 <br>이 먼저.
   글(HTML)을 문장(.ow-s 한 줄씩) → 쉼표 덩어리(.ow-c 되도록 한 줄에) → 안 쪼개는 덩어리(.ow-n · .ow-k)로 감싸기만 해요. 글자는 바꾸지 않아요 */
function owlWrap(html,flow){
  if(typeof document!=='object'||!document.createElement||typeof html!=='string'||!html)return html;
  let root;try{root=document.createElement('div');root.innerHTML=html}catch(e){return html}
  if(root.querySelector('.ow-s,p,div,table,ul,ol,svg'))return html;   /* 이미 감쌌거나 글줄이 아닌 것은 그대로 */
  const mk=(c)=>{const e=document.createElement('span');e.className=c;return e};
  const NOW=/([A-Za-z]?\([^()]{1,14}\)[가-힣]{0,5}|\d+(?:\.\d+)?\s(?:cm²|cm³|cm|m|km|°|원|개|칸|분|번|초|배)(?![가-힣A-Za-z])|"[^"]{1,14}"|“[^”]{1,14}”)/;
  /* ③ 글자 마디 안의 순서쌍 · 수와 단위 · 따옴표는 한 덩어리로 */
  const nowrap=n=>{[...n.childNodes].forEach(c=>{
    if(c.nodeType===3){const parts=c.nodeValue.split(NOW);if(parts.length<2)return;const f=document.createDocumentFragment();
      parts.forEach((t,i)=>{if(!t)return;if(i%2){const e=mk('ow-n');e.textContent=t;f.appendChild(e)}else f.appendChild(document.createTextNode(t))});n.replaceChild(f,c)}
    else if(c.nodeType===1&&c.tagName!=='BR')nowrap(c)})};
  /* ② 쉼표 뒤에서 먼저 끊기: 쉼표로 나뉜 덩어리를 .ow-c로(한 줄에 들어가면 통째로, 안 들어가면 그 덩어리만 다음 줄로) */
  const clauses=n=>{const kids=[...n.childNodes];if(!/,\s/.test(n.textContent||''))return false;
    const groups=[[]];kids.forEach(c=>{
      if(c.nodeType===3){const ps=c.nodeValue.split(/(,\s+)/);for(let i=0;i<ps.length;i+=2){const t=ps[i]+(ps[i+1]?',':'');if(t)groups[groups.length-1].push(document.createTextNode(t));if(ps[i+1])groups.push([])}}
      else{if(c.nodeType===1&&c.tagName!=='BR'&&!c.classList.contains('ow-n')&&clauses(c))c.classList.add('ow-in');groups[groups.length-1].push(c)}});
    const G=groups.filter(g=>g.some(x=>(x.textContent||'').trim()));if(G.length<2){return false}
    while(n.firstChild)n.removeChild(n.firstChild);
    G.forEach((g,i)=>{const e=mk('ow-c');g.forEach(x=>e.appendChild(x));n.appendChild(e);if(i<G.length-1)n.appendChild(document.createTextNode(' '))});return true};
  /* 순서쌍 (3, 2) 안의 쉼표는 끊는 자리가 아니에요 */
  const outComma=el=>{const c=el.cloneNode(true);c.querySelectorAll('.ow-n').forEach(x=>x.remove());return /,\s/.test(c.textContent||'')};
  nowrap(root);
  /* ① 문장마다 한 줄(.ow-s). 맨 바깥에서만 나눠요(강조 안의 마침표는 그 덩어리가 끝날 때) */
  const sents=[[]],END=/[.?!…]["”’)]?\s*$/;
  Array.from(root.childNodes).forEach(c=>{
    if(flow){sents[0].push(c);return}   /* 한마디가 길 때(세 문장 넘게)는 문장마다 끊지 않고 이어 써요. 덩어리 지키기는 그대로 */
    if(c.nodeType===1&&c.nodeName==='BR'){sents.push([]);return}
    if(c.nodeType===3){const ps=c.nodeValue.split(/([.?!…]["”’)]?\s+)/);for(let i=0;i<ps.length;i+=2){const t=ps[i]+(ps[i+1]||'');if(t)sents[sents.length-1].push(document.createTextNode(t));if(ps[i+1])sents.push([])}return}
    sents[sents.length-1].push(c)});
  /* 강조 덩어리가 문장 끝 부호로 끝났으면 거기서 문장을 닫아요 */
  const S=[];sents.forEach(g=>{let cur=[];g.forEach(x=>{cur.push(x);if(!flow&&x.nodeType===1&&END.test(x.textContent||'')){S.push(cur);cur=[]}});if(cur.length)S.push(cur)});
  const out=document.createElement('div');
  S.filter(g=>g.some(x=>(x.textContent||'').trim())).forEach(g=>{const e=mk('ow-s');g.forEach(x=>e.appendChild(x));
    /* ③ 강조 낱말은 통째로, 바로 붙은 조사('(3, 2)를' · '사분면에')도 같이 */
    Array.from(e.querySelectorAll('.kw,b,strong,.warn')).forEach(k=>{if(outComma(k)||k.closest('.ow-k')||(k.parentElement&&k.parentElement.closest('.kw,b,strong,.warn')))return;
      const w=mk('ow-k'),pv=k.previousSibling,nx=k.nextSibling;k.parentNode.insertBefore(w,k);
      if(pv&&pv.nodeType===3){const m=pv.nodeValue.match(/[^\s]+$/);if(m){pv.nodeValue=pv.nodeValue.slice(0,-m[0].length);w.appendChild(document.createTextNode(m[0]))}}
      w.appendChild(k);
      if(nx&&nx.nodeType===3){const m=nx.nodeValue.match(/^[^\s,]+/);if(m){nx.nodeValue=nx.nodeValue.slice(m[0].length);w.appendChild(document.createTextNode(m[0]))}}});
    if(!flow)clauses(e);out.appendChild(e)});
  return out.innerHTML||html;
}
function owlSaySync(host){
  const bub=host&&host.querySelector?host.querySelector('#owlBub'):null;if(!bub)return;
  const sl=host.querySelector('.owl-fig-slot'),g=sl&&sl.querySelector('.opl-goal'),m=sl&&sl.querySelector('.opl-msgs');
  const gh=g&&!g.hidden&&g.innerHTML.trim()?`<p class="owl-line now owl-do">${owlWrap(g.innerHTML)}</p>`:'',okNow=!!(m&&m.querySelector('.opl-msg.ok')),msOf=fl=>m?[...m.querySelectorAll('.opl-msg')].map(x=>`<div class="${x.className}">${owlWrap(x.innerHTML,fl)}</div>`).join(''):'',ms0=msOf(false),ms=((ms0.match(/class="ow-s"/g)||[]).length+(gh&&!okNow?1:0)>3)?msOf(true):ms0,mh=ms?`<div class="owl-fb">${ms}</div>`:'';   /* 한마디(.opl-msg)만 옮겨요. 진행 표시(가 본 쪽 등)는 그림 칸에 남아요 */
  /* [T227] 말 구역은 한 번에 한 가지: 해냈다는 한마디(.ok)가 뜨면 🎯 해 볼 일은 빼요(둘 다 두면 넘쳐서 그림 위 읽은 값을 가려요). 틀림 한마디는 새 할 일과 같이 */
  const h=(mh||gh)?mh+(okNow?'':gh):(bub._say||'');
  if(bub._last!==h){bub._last=h;bub.innerHTML=h}
  /* 틀림 한마디 + 새 할 일처럼 말이 길어 말 구역(98px)을 넘칠 때만 구역을 그만큼 늘려요(그림 위 읽은 값을 가리지 않게). 다음 단추 자리는 그대로예요 */
  try{const row=host.querySelector('.owl-stage.owl-new:not(.owl-big)>.owl-row'),say=row&&row.querySelector('.owl-say');
    if(row){row.style.height='';if(say&&mh){const need=Math.ceil(say.getBoundingClientRect().height),has=Math.ceil(row.getBoundingClientRect().height);if(need>has+2)row.style.height=need+'px'}}}catch(e){}
}
function owlSplitBeat(b){
  if(!b||b.big||typeof b.say!=='string')return b;
  const parts=owlSplitSay(b.say);
  return parts?Object.assign({},b,{parts}):b;
}
/* [T227] 선생님 2026-12-13: 장면 물음(cap)은 따로 줄을 두지 않고 그 장면 첫 박자의 첫 말로 나와요(화면은 말 → 그림 → 막대 세 구역뿐) */
function owlCapFirst(sc,bs){
  const q=String(sc.cap||'').replace(/^\s*장면\s*\S+\s*/,'').trim(),b0=bs[0];
  if(!q||!b0||b0.big)return bs;
  bs[0]=Object.assign({},b0,{parts:[q].concat(Array.isArray(b0.parts)&&b0.parts.length?b0.parts:[b0.say||'']),capQ:1});
  return bs;
}
function owlBeats(sc){return owlCapFirst(sc,owlBeats0(sc))}
function owlBeats0(sc){
  if(Array.isArray(sc.beats)&&sc.beats.length)return sc.beats.map(b=>owlSplitBeat(typeof b==='string'?{say:b}:b));
  const s=String(sc.say||''),parts=s.split(/(?<=[.!?])\s+/).filter(x=>x.trim());
  const bal=x=>(x.match(/<span\b/g)||[]).length===(x.match(/<\/span>/g)||[]).length&&(x.match(/<b>/g)||[]).length===(x.match(/<\/b>/g)||[]).length;
  return(parts.length>1&&parts.length<=4&&parts.every(bal)?parts:[s]).map(say=>owlSplitBeat({say}));
}
/* [T32] 3D 그림의 강조(주황·파랑 칠) 깜빡이기. hl 함수가 스스로 깜빡이면(v._selfPulse) 건너뛰어요. */
function owlPulseStop(v){if(v&&v._owlP){v._owlP.t.forEach(clearTimeout);const o=v._owlP.o;v.fcol=o[0];v.ecol=o[1];v.vcol=o[2];v._owlP=null;v.dirty=true}}
function owlPulse(v){
  if(!v||v._selfPulse||owlReduce())return;owlPulseStop(v);
  const o=[v.fcol,v.ecol,v.vcol];if(!o.some(Boolean))return;
  const P={o,t:[]};v._owlP=P;
  for(let t=1;t<=6;t++)P.t.push(setTimeout(()=>{const off=t%2===1&&t<6;v.fcol=off?null:o[0];v.ecol=off?null:o[1];v.vcol=off?null:o[2];v.dirty=true;if(t===6)v._owlP=null},240*t));
}
function owlDraw(root){
  if(!root||owlReduce())return;
  $$('.dr',root).forEach((e,i)=>{
    if(typeof e.getTotalLength!=='function')return;
    let L=0;try{L=e.getTotalLength()}catch(x){}
    if(!(L>0))return;
    e.style.transition='none';e.style.strokeDasharray=L+' '+L;e.style.strokeDashoffset=L;
    const go=()=>{e.style.transition=`stroke-dashoffset ${Math.min(1.5,0.55+L/320).toFixed(2)}s ease-in-out ${(i*0.3).toFixed(2)}s`;e.style.strokeDashoffset='0'};
    e.addEventListener('transitionend',()=>{e.style.strokeDasharray='';e.style.strokeDashoffset='';e.style.transition=''},{once:true});
    if(typeof requestAnimationFrame==='function')requestAnimationFrame(()=>requestAnimationFrame(go));else go();
  });
}
function mountOwlShow(host,lid,spec,opt={}){
  const ALL=typeof spec.owlScenes==='function'?spec.owlScenes():(spec.owlScenes||[]);
  if(!ALL.length){host.innerHTML='';return}
  /* [T38] 총정리 2-1 다 8: 장면마다 걸음 표시 lv(1 🌱 · 2 🌿 · 3 🌳, 없으면 🌱). 내 걸음까지의 장면만 보여 주고,
     끝나면 '🌿 더 알아보기'(그다음 걸음 장면)로 이어 봐요. 🌿·🌳 학생은 장면 점으로 건너뛸 수 있어요. */
  const LV_IC=['','🌱','🌿','🌳'],LV_NM=['','🌱 첫걸음','🌿 한걸음','🌳 두걸음'];
  const lvOf=sc=>(sc&&(sc.lv===2||sc.lv===3))?sc.lv:1;
  const tr=(opt.track===1||opt.track===2||opt.track===3)?opt.track:curTrack(lid);
  let maxLv=tr;if(!ALL.some(sc=>lvOf(sc)<=maxLv))maxLv=3;
  let scenes=[],B=[];
  /* [T227] 선생님 2026-12-14: opt.only = 장면 하나만(🌿 계단 '🦉 이 장면 배우기'). 끝 단추는 opt.backLabel → opt.onBack, 기록 · 포인트는 그 장면 처음 한 번만 */
  const one=Number.isInteger(opt.only)&&ALL[opt.only]?ALL[opt.only]:null;
  const pick=()=>{scenes=one?[one]:ALL.filter(sc=>lvOf(sc)<=maxLv);B=scenes.map(owlBeats)};
  const partsOf=bt=>bt&&Array.isArray(bt.parts)&&bt.parts.length?bt.parts:[bt?bt.say:''];   /* [T97] 박자 안 말 토막 */
  const lastSub=()=>partsOf(B[idx]&&B[idx][beat]).length-1;
  const lineCount=bs=>bs.reduce((a,x)=>a+partsOf(x).length,0);
  pick();
  const moreLv=()=>{if(one)return 0;const l=ALL.map(lvOf).filter(v=>v>maxLv);return l.length?Math.min(...l):0};
  let idx=0,beat=0,sub=0,finished=false,doneOnce=false,extra=false;const askedDone=new Set(),seenS=new Set();
  /* [T49] 직접 해 보기: 장면에 play(slot, ctl)가 있으면 그림 자리에 조작 그림을 올려요(점 끌기·찍기 → 바로 반응).
     박자에 task:'키'가 있으면 ctl.done('키')가 불릴 때까지 다음으로 안 넘어가요. ctl.log(키, 맞음, 틀린 까닭)은
     DB[lid].owlPlay[키] = {n 시도, ok1 처음에 맞힘, ok, e:{까닭:횟수}}에 남겨요. */
  const taskDone=new WeakMap(),tset=sc=>{let t=taskDone.get(sc);if(!t){t=new Set();taskDone.set(sc,t)}return t};
  const needTaskNow=()=>{const sc=scenes[idx],bt=B[idx]&&B[idx][beat];return !!(bt&&bt.task&&!tset(sc).has(bt.task)&&sub>=partsOf(bt).length-1)};   /* [T97] 말 토막이 남았으면 아직 과제를 기다리지 않아요 */
  const ctlFor=sc=>({lid,reduce:owlReduce(),
    done:k=>{if(tset(sc).has(k))return;tset(sc).add(k);paintHint()},
    isDone:k=>tset(sc).has(k),
    log:(k,ok,err)=>{const p=lesProg(lid),o=p.owlPlay=p.owlPlay&&typeof p.owlPlay==='object'?p.owlPlay:{},r=o[k]=o[k]||{n:0};
      r.n=(r.n||0)+1;if(r.n===1)r.ok1=ok?1:0;if(ok)r.ok=1;if(err){r.e=r.e||{};r.e[err]=(r.e[err]||0)+1}if(typeof save==='function')save()}});
  const canJump=i=>tr>=2||seenS.has(scenes[i]);
  const plain=h=>String(h||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();

  /* [T94] 이름표: 박자에 tag:{t:'글', on:'그림 안 선택자', at:'top|bottom|left|right|center', dx, dy}(여러 개면 배열)를 주면
     말이 가리키는 바로 그 자리에 이름표가 붙어요. 그 장면에서 이미 붙인 이름표는 남고(흐리게), 지금 박자 것만 또렷하게 튀어나와요.
     on이 없으면 그림 전체, xy:[가로%,세로%]를 주면 그림 자리 안 그 지점(3D처럼 안에 고를 것이 없을 때). 고를 것이 아직 화면에 없으면 그 이름표만 건너뛰어요. */
  const tagList=bt=>{const t=bt&&bt.tag;return!t?[]:Array.isArray(t)?t:[t]};
  const paintTags=()=>{
    const layer=$('.owl-tags',host),st=$('.owl-stage',host),slot=$('.owl-fig-slot',host);
    if(!layer||!st||!slot||!st.getBoundingClientRect)return;
    const bs=B[idx],S=st.getBoundingClientRect(),F=slot.getBoundingClientRect(),html=[],last={};
    /* [T95] 같은 자리(on·xy·at이 같음)에 이름표를 또 붙이면 나중 것만 남겨요(박자마다 그림이 바뀌는 장면에서 겹치지 않게) */
    const keyOf=tg=>(tg.on||'')+'|'+(tg.xy||'')+'|'+(tg.at||'top');
    for(let i=0;i<=beat&&i<bs.length;i++)tagList(bs[i]).forEach(tg=>{if(tg&&tg.t)last[keyOf(tg)]=i});
    for(let i=0;i<=beat&&i<bs.length;i++)tagList(bs[i]).forEach(tg=>{
      if(!tg||!tg.t||last[keyOf(tg)]!==i)return;
      let R=F;
      if(Array.isArray(tg.xy)){const x=F.left+F.width*tg.xy[0]/100,y=F.top+F.height*tg.xy[1]/100;R={left:x,right:x,top:y,bottom:y,width:0,height:0}}
      else if(tg.on){let el=null;try{el=slot.querySelector(tg.on)}catch(e){}if(!el||!el.getBoundingClientRect)return;R=el.getBoundingClientRect();if(!R.width&&!R.height)return}
      const at=tg.at||'top',cx=(R.left+R.right)/2,cy=(R.top+R.bottom)/2;
      let x=cx,y=R.top;
      if(at==='bottom')y=R.bottom;else if(at==='left'){x=R.left;y=cy}else if(at==='right'){x=R.right;y=cy}else if(at==='center')y=cy;
      x+=(tg.dx||0)-S.left;y+=(tg.dy||0)-S.top;
      html.push(`<span class="owl-tag ${at}${i===beat?' now':''}" style="left:${x.toFixed(1)}px;top:${y.toFixed(1)}px">${arcSymHTML(String(tg.t))}</span>`);
    });
    layer.innerHTML=html.join('');
  };
  const paint=anim=>{
    const sc=scenes[idx],bs=B[idx],bt=bs[beat]||bs[0],atEnd=beat>=bs.length-1&&sub>=partsOf(bt).length-1,showAsk=!!sc.ask&&atEnd,needAsk=showAsk&&!askedDone.has(scenes[idx]),isLast=idx>=scenes.length-1;
    {const pl=$('.owl-fig-slot',host);if(pl&&pl._play&&typeof pl._play.beat==='function')pl._play.beat(beat,!!anim,sub)}   /* [T227] sub: 그 박자 안 몇째 말 토막인지(말하는 곳을 그림에서 짚을 때 써요) */
    const svg=$('.owl-fig-slot svg',host);   /* [T94] 말풍선(부엉 쌤 얼굴 그림)이 무대 안으로 들어와서 그림 자리만 찾아요 */
    if(svg){
      const gs=$$('[data-b]',svg);
      gs.forEach(g=>{const n=+g.getAttribute('data-b');g.style.display=n<=beat?'':'none'});
      if(anim){
        gs.filter(g=>+g.getAttribute('data-b')===beat).forEach(owlDraw);
        if(!gs.length&&beat===0){
          $$('path,line,polyline,circle',svg).forEach(e=>{const fl=e.getAttribute('fill');if(OWL_HL_RE.test(e.getAttribute('stroke')||'')&&(e.tagName.toLowerCase()==='line'||!fl||fl==='none'))e.classList.add('dr')});
          owlDraw(svg);
        }
      }
    }
    /* [T31] 3D 장면: 박자에 hl이 있으면 돌려 놓은 그대로 표시만 바꿔요(그림이 하나면 값 하나, 여럿이면 [그림별 값]).
       [T32] 부엉 쌤 기본 원리(선생님): 말이 가리키는 대상은 반드시 움직임으로 강조해요.
       → 박자가 바뀔 때마다(박자 hl이 없으면 장면 첫 박자에) 표시된 부분을 3번 깜빡여요(owlPulse). */
    /* [T42] 박자에 fig(그림 함수)가 있으면 그 박자부터 그림을 바꿔요(장면 안에서 여러 그림 비교). */
    if(bs.some(x=>x.fig)){const slot=$('.owl-fig-slot',host);let k=-1;for(let i=0;i<=beat;i++)if(bs[i]&&bs[i].fig)k=i;
      if(slot&&slot._figK!==k){slot._figK=k;mountTrackFig(slot,k<0?(sc.svg?sc.svg(true):null):bs[k].fig(),{interactive:true})}}
    {const slot=$('.owl-fig-slot',host),views=((slot&&slot._f3)||[]).filter(Boolean);
      if(bt.hl!==undefined)views.forEach((o,i)=>{const h=Array.isArray(bt.hl)?bt.hl[i]:bt.hl;const v=o.v;owlPulseStop(v);v._selfPulse=false;v.fcol=v.ecol=v.vcol=null;v.mode=null;applyTrackHl(v,o.mesh,h,true);v.dirty=true});
      if(anim&&(bt.hl!==undefined||beat===0))views.forEach(o=>owlPulse(o.v));}
    const av=$('.owl-av',host);if(av)av.innerHTML=owlAvatarSVG(bt.exp||sc.exp||'normal');
    const bub=$('#owlBub',host);
    {const ps=partsOf(bt);if(sub>ps.length-1)sub=ps.length-1;if(bub){bub._say=`<p class="owl-line now">${owlWrap(arcSymHTML(ps[Math.max(0,sub)]))}</p>`;owlSaySync(host)}}   /* [T94] 지금 하는 말 한 줄만 크게(예전 말은 ◀로) */
    {const st=$('.owl-stage',host),big=!!bt.big;   /* [T94] 박자에 big:true면 그림을 흐리게 하고 말만 크게 가운데에(이목 집중). 자막이 가운데로 떠도 무대 높이는 그대로 */
      if(st){if(big&&!st.classList.contains('owl-big'))st.style.minHeight=(st.offsetHeight||0)+'px';if(!big)st.style.minHeight='';st.classList.toggle('owl-big',big)}
      paintTags();if(typeof setTimeout==='function')setTimeout(paintTags,380)}   /* [T94] 말풍선은 그림 안 위쪽에 떠 있고, 그 높이만큼 그림을 내려 가리지 않게 */
    const ak=$('#owlAskHost',host);
    if(ak){
      ak.innerHTML=showAsk?`<div class="owl-ask">
        <div class="owl-ask-q">✋ 잠깐 확인! ${sc.ask.q}</div>
        <div class="ct-hit-row" id="owlAskBtns">${sc.ask.choices.map(c=>`<button type="button" class="ct-hit${askedDone.has(scenes[idx])&&c===sc.ask.ans?' ok':''}" data-oa="${c}"${askedDone.has(scenes[idx])?' disabled':''}>${c}</button>`).join('')}</div>
        <div id="owlAskMsg">${askedDone.has(scenes[idx])?`<div class="feedback ok" style="margin-top:6px">${sc.ask.ok}</div>`:''}</div></div>`:'';
      $$('[data-oa]',ak).forEach(b=>b.onclick=()=>{
        const msg=$('#owlAskMsg',ak);
        if(b.dataset.oa===sc.ask.ans){if(sc.ask.key&&!askedDone.has(scenes[idx]))ctlFor(sc).log(sc.ask.key,true);askedDone.add(scenes[idx]);b.classList.add('ok');$$('[data-oa]',ak).forEach(x=>x.disabled=true);if(msg)msg.innerHTML=`<div class="feedback ok" style="margin-top:6px">${sc.ask.ok}</div>`;paintHint()}
        else{b.classList.add('bad');b.disabled=true;const hh=(sc.ask.hints&&sc.ask.hints[b.dataset.oa])||sc.ask.hint;if(msg)msg.innerHTML=`<div class="ct-cool" style="margin-top:6px">💡 ${hh}</div>`;if(sc.ask.key)ctlFor(sc).log(sc.ask.key,false,sc.ask.errs&&sc.ask.errs[b.dataset.oa])}
      });
    }
    const sum=$('#owlSumHost',host);
    if(sum){const ml=finished?moreLv():0,mk=ml?ALL.filter(x=>lvOf(x)===ml).length:0;
      sum.innerHTML=(finished&&Array.isArray(spec.owlSummary)&&spec.owlSummary.length?`<div class="owl-sum"><b>📌 부엉 쌤 핵심 정리</b><ul>${spec.owlSummary.map(x=>`<li>${arcSymHTML(x)}</li>`).join('')}</ul></div>`:'')
        +(ml?`<div class="owl-more"><button type="button" class="btn primary" id="owlMore">${LV_IC[ml]} 더 알아보기 · 장면 ${mk}개</button><small>${LV_NM[ml]}에서 쓰는 내용이에요. 하고 싶을 때 봐요.</small></div>`:'');
      const mb=$('#owlMore',sum);if(mb)mb.onclick=()=>{const first=ALL.find(x=>lvOf(x)===ml);maxLv=ml;pick();idx=Math.max(0,scenes.indexOf(first));beat=0;sub=0;finished=false;extra=true;enter()}}
    {const tot=B.reduce((a,x)=>a+lineCount(x),0),cur=B.slice(0,idx).reduce((a,x)=>a+lineCount(x),0)+lineCount(B[idx].slice(0,beat))+sub+1;   /* [T94] 전체에서 어디쯤인지 한 줄로 */
      const pg=$('.owl-pg',host);if(pg)pg.textContent=`${finished?tot:cur} / ${tot}`;
      const pb=$('.owl-prog i',host);if(pb)pb.style.width=Math.round((finished?tot:cur)/tot*100)+'%'}
    const pv=$('#owlPrev',host);if(pv)pv.disabled=idx===0&&beat===0&&sub===0;
    $$('.owl-dot',host).forEach((d,i)=>{d.className='owl-dot lv'+lvOf(scenes[i])+(i<idx||(finished&&i===idx)?' done':i===idx?' on':'');d.disabled=!canJump(i)});
    paintHint();
    if(typeof HG_LOC!=='undefined')HG_LOC.set({lesson:lid,file:'js/02t-track-engine.js',fn:'mountOwlShow',section:'부엉 쌤 그림극',owlScene:idx+1,owlTotal:scenes.length,owlBeat:beat+1,owlBeatTotal:bs.length,owlCap:sc.cap||''});
    void needAsk;void isLast;
  };
  const paintHint=()=>{
    const h=$('.owl-hint',host);if(!h)return;
    const sc=scenes[idx],atEnd=beat>=B[idx].length-1&&sub>=lastSub(),needAsk=!!sc.ask&&atEnd&&!askedDone.has(scenes[idx]),isLast=idx>=scenes.length-1,needTask=!finished&&needTaskNow();
    h.className='owl-hint'+(finished?' fin':(needAsk||needTask)?' ask':'');
    h.hidden=!(needTask||needAsk);   /* [T94] 안내 글은 꼭 필요할 때만. 나머지는 '다음' 버튼이 말해요 */
    h.innerHTML=needTask?'✋ 그림에서 직접 해 보면 다음으로 넘어가요.':needAsk?'✋ 질문에 답하면 다음으로 넘어가요.':'';
    const nb=$('#owlNext',host);
    if(nb){nb.className='btn owl-next '+((needTask||needAsk)?'ghost wait':'primary');
      nb.textContent=finished?(one&&opt.backLabel?opt.backLabel:'다음 활동으로 →'):needTask?'✋ 그림에서 해 봐요':needAsk?'✋ 질문에 답해요':isLast&&atEnd?'핵심 정리 보기 →':'다음 ▶'}
    if(nb)nb.hidden=finished&&!one&&Array.from(document.querySelectorAll('.ct-owl-cta-btn, .next-row a.btn.primary')).some(e=>!host.contains(e));   /* 다 보면 다음 할 일은 바로 아래 상자 단추 하나(주 단추 둘 · 휴대폰에서 줄 넘침 없게) */
    const rp=$('#owlReplay',host);if(rp)rp.hidden=!finished;
    const br=$('.owl-bar',host);if(br)br.classList.toggle('fin',finished);
  };
  const enter=()=>{
    const sc=scenes[idx],hadFocus=typeof host.contains==='function'&&typeof document==='object'&&host.contains(document.activeElement);
    seenS.add(sc);
    host.innerHTML=`<div class="owl-wrap owl-tap" tabindex="0" role="group" aria-label="부엉 쌤 개념 그림극. 화면을 누르면 다음으로 넘어가요.">
      <!-- [T227] 선생님 2026-12-13: 그림 위 제목 · 걸음 배지는 뺐어요(탭이 이미 말해요). 장면 점은 아래 막대로 -->
      <div class="owl-panel owl-v2">
        <div class="owl-stage owl-new"><div class="owl-row"><div class="owl-say"><div class="owl-av"></div><div class="owl-bub" id="owlBub" aria-live="polite"></div></div></div><div class="owl-fig-slot"></div><div class="owl-tags" aria-hidden="true"></div></div>
      </div>
      <div id="owlAskHost"></div><div id="owlSumHost"></div><div id="owlGoHost"></div>
      <div class="owl-hint" hidden></div>
      <div class="owl-bar">
        <button type="button" class="btn ghost mini" id="owlPrev" aria-label="이전 말로">◀</button>
        <button type="button" class="btn ghost mini" id="owlReplay" hidden>↺ 다시 보기</button>
        <div class="owl-dots">${scenes.map((x,i)=>`<button type="button" class="owl-dot lv${lvOf(x)}" data-oi="${i}" aria-label="${i+1}장면 · ${LV_NM[lvOf(x)]}"></button>`).join('')}</div><span class="owl-prog" aria-hidden="true"><i></i></span><span class="owl-pg muted"></span>
        <button type="button" class="btn primary owl-next" id="owlNext">다음 ▶</button>
      </div>
    </div>`;
    mountTrackFig($('.owl-fig-slot',host),sc.svg?sc.svg(true):null,{interactive:true});{const sl=$('.owl-fig-slot',host);if(sl){sl._figK=-1;
      if(typeof sc.play==='function'){sl.classList.add('owl-play');sl._play=sc.play(sl,ctlFor(sc))||{}}
      {const sv=sl.querySelector(':scope>svg');if(sv&&sv.setAttribute)sv.setAttribute('preserveAspectRatio','xMidYMin meet')}   /* [T227] 그림은 그림 칸 위쪽에 붙여요(말 바로 아래) */
      if(typeof MutationObserver==='function'){try{new MutationObserver(()=>owlSaySync(host)).observe(sl,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['hidden']})}catch(e){}}}}
    const wrap=$('.owl-wrap',host);
    /* [T227] 휴대폰: 탭 줄이 맨 위에 붙었을 때 무대가 화면 바닥까지 차게 높이를 맞춰요 → 다음 단추가 늘 화면 바닥 같은 자리(박자마다 움직이지 않게) */
    try{if(typeof innerWidth==='number'&&innerWidth<=600){const tb=document.querySelector('#app .ct-tabs'),tp=document.querySelector('.top');
      if(tb&&tp){const h=innerHeight-tp.getBoundingClientRect().height-(wrap.getBoundingClientRect().top-tb.getBoundingClientRect().top)-10;if(h>360)wrap.style.minHeight=Math.round(h)+'px'}}}catch(e){}
    /* [T227] 선생님 2026-12-13: 직접 해 보기가 있는 장면도, 해 볼 것이 없는 박자에는 그림을 눌러 넘어가요(눌러도 아무 일이 없으면 당황해요). 그림이 '지금은 끌 것 없음'(svg[data-tap=1])이라고 알려 줄 때만 */
    wrap.onclick=e=>{const t=e.target;if(!t.closest)return;if(t.closest('button,a,input,select,label,.owl-ask,.owl-sum,canvas,.ct-3d-stage'))return;
      if(t.closest('.owl-play')){const nb=$('#owlNext',host);const sl=t.closest('.owl-fig-slot'),free=t.closest('svg[data-tap="1"]')||(t===sl&&sl.querySelector(':scope>svg[data-tap]'));if(!free||(nb&&/✋/.test(nb.textContent)))return}
      next()};
    wrap.onkeydown=e=>{if(e.target!==wrap)return;if(e.key===' '||e.key==='Enter'||e.key==='ArrowRight'){e.preventDefault();next()}else if(e.key==='ArrowLeft'){e.preventDefault();prev()}};
    $$('[data-oi]',host).forEach(b=>b.onclick=()=>{const t=+b.dataset.oi;if(canJump(t)){idx=t;beat=0;sub=0;finished=false;extra=false;enter()}});
    $('#owlPrev',host).onclick=prev;
    $('#owlNext',host).onclick=next;   /* [T94] 학생은 버튼을 눌러요. 빈 곳 누르기도 그대로 돼요 */
    $('#owlReplay',host).onclick=()=>{idx=0;beat=0;sub=0;finished=false;extra=false;enter()};
    {const gb=$('#owlGoHost',host);if(gb)gb._n=0}
    /* [T227] 선생님 2026-12-13: 읽어 주기(🔊) 단추는 뺐어요(쓰는 학생이 없어요). 막대는 ◀ · 진행 · 다음 */
    if(hadFocus&&wrap.focus)try{wrap.focus({preventScroll:true})}catch(e){}
    paint(true);
  };
  /* [T57] 선생님 요청: 다 본 뒤에도 계속 누르면 다음 활동으로 안내해요. 화면 아래의 다음 단계 버튼(B 안내 카드 · 다음 단계 줄)을
     찾아 같은 버튼을 부엉 쌤 자리에 띄우고, 원래 버튼도 반짝이게 해요. 버튼이 없으면 유형 익히기로. */
  const goNudge=()=>{
    const box=$('#owlGoHost',host);if(!box)return;
    const vis=e=>!!(e&&(e.offsetParent!==null||e.getClientRects&&e.getClientRects().length));
    const cand=typeof document==='object'&&document.querySelectorAll?Array.from(document.querySelectorAll('.ct-owl-cta-btn, .next-row a.btn.primary')).filter(e=>!host.contains(e)&&vis(e)):[];
    const t=cand[0];
    const href=t?t.getAttribute('href'):`#${lid}-steps`,label=t?plain(t.textContent):'유형 익히기로 →';
    box._n=(box._n||0)+1;
    box.innerHTML=`<div class="owl-go${box._n>1?' again':''}" role="status"><div class="owl-go-t"><b>🎉 부엉 쌤 개념 보기를 다 했어요!</b><br>이제 다음 활동으로 가요.</div><a class="btn primary owl-go-btn" href="${href}">${label}</a></div>`;
    const g=$('.owl-go',box);if(g&&box._n>1){g.classList.remove('owl-shake');void g.offsetWidth;g.classList.add('owl-shake')}
    if(t&&t.classList){t.classList.remove('owl-go-pulse');void t.offsetWidth;t.classList.add('owl-go-pulse');setTimeout(()=>t.classList.remove('owl-go-pulse'),2600)}
    if(g&&g.scrollIntoView)try{g.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}
  };
  const next=()=>{
    if(finished){if(one&&opt.onBack){opt.onBack();return}goNudge();return}
    const sc=scenes[idx];
    if(sub<lastSub()){sub++;paint(false);return}   /* [T97] 같은 박자의 다음 말 토막(그림은 그대로) */
    if(needTaskNow()){const a=$('.owl-play',host);if(a){a.classList.remove('owl-shake');void a.offsetWidth;a.classList.add('owl-shake')}return}
    if(beat<B[idx].length-1){beat++;sub=0;paint(true);return}
    if(sc.ask&&!askedDone.has(scenes[idx])){const a=$('.owl-ask',host);if(a){a.classList.remove('owl-shake');void a.offsetWidth;a.classList.add('owl-shake')}return}
    {let n=idx+1;if(extra)while(n<scenes.length&&seenS.has(scenes[n]))n++;
      if(n<scenes.length){idx=n;beat=0;sub=0;enter();return}}
    finished=true;
    /* 처음부터·장면 점으로 다시 볼 때는 finished를 풀어요. 기록·포인트·onFinish는 처음 한 번만 */
    if(doneOnce){paint(false);return}
    doneOnce=true;
    const p=lesProg(lid);if(one){p.owlOne=p.owlOne&&typeof p.owlOne==='object'?p.owlOne:{};const fst=!p.owlOne[opt.only];p.owlOne[opt.only]=today();p.tday=today();if(typeof save==='function')save();if(fst&&typeof award==='function')award(2,lid+':owl'+opt.only,'부엉 쌤 장면 하나를 끝까지 봤어요');paint(false);return}
    p.concept=true;p.tday=today();
    if(typeof save==='function')save();
    if(typeof award==='function')award(5,lid+':owl','부엉 쌤 개념 그림극을 끝까지 봤어요');
    if(opt.onFinish)opt.onFinish();
    paint(false);
    const s=$('#owlSumHost',host);if(s&&s.scrollIntoView)try{s.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}
  };
  const prev=()=>{
    if(finished){finished=false;paint(false);return}
    if(sub>0){sub--;paint(false);return}
    if(beat>0){beat--;sub=lastSub();paint(false);return}
    if(idx>0){idx--;beat=B[idx].length-1;sub=lastSub();enter()}
  };
  /* 접힌 상자(details) 안에 있으면 펼칠 때 장면을 처음부터 다시 그려요(애니메이션이 숨은 채 끝나지 않게) */
  const det=host.closest&&host.closest('details');
  if(det&&det.addEventListener)det.addEventListener('toggle',()=>{if(det.open&&!finished){beat=0;sub=0;enter()}});
  enter();
  if(typeof window==='object'&&window.addEventListener){   /* [T94] 이름표 자리: 화면 크기가 바뀌거나 조작으로 그림이 바뀌면 다시 잡아요 */
    const re=()=>{if($('.owl-tags',host))paintTags()};
    window.addEventListener('resize',re);
    if(host.addEventListener){host.addEventListener('pointerup',()=>setTimeout(re,60));host.addEventListener('keyup',()=>setTimeout(re,60))}
  }
  /* [T94] 개념 보기를 열면 무대가 화면 맨 위에 오게(탭·목표 상자에 밀려 그림이 안 보이던 것). 접힌 상자 안이거나 이미 내려 봤으면 그대로 */
  if(!det&&opt.autoTop!==false&&typeof setTimeout==='function'&&typeof window==='object')setTimeout(()=>{
    try{const w=$('.owl-wrap',host);if(w&&w.scrollIntoView&&(window.scrollY||0)<60&&w.getBoundingClientRect().top>120)w.scrollIntoView({block:'start'})}catch(e){}
  },150);
}

/* ── 4. 🌱 첫걸음 렌더러 ── */
/* [T20] 규칙 총정리 3절 6: 3초 안에 틀리면 서두르지 않게 안내해요. */
const FAST_MS=3000,FAST_MSG='🐢 잠깐! 급하게 누르면 함정에 빠지기 쉬워요. 무엇을 묻고 있는지 먼저 확인해 봐요.';
let t1Want='';
function renderT1Steps(body,lid,spec){
  const p=lesProg(lid);
  const schemaList=spec.schemaQs||[];
  const guideList=spec.firstGuide||[];
  /* [T227] 선생님 2026-12-12: 구별하기 · 따라 풀기는 탭 줄에서 골라요(안쪽 고르는 줄 없음). t1Want = 탭에서 고른 쪽 */
  let sub=t1Want==='schema'||t1Want==='guide'?t1Want:(p.t1SchemaDone&&guideList.length?'guide':'schema');
  if(sub==='guide'&&!guideList.length)sub='schema';
  t1Want='';
  const markTab=()=>{if(typeof document!=='object')return;$$('.ct-tabs .ct-tab[data-sub]').forEach(b=>{const on=b.dataset.sub===sub;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)})};
  const drawSub=()=>{markTab();
    body.innerHTML=`<div id="t1SubHost"></div>`;
    const host=$('#t1SubHost',body);
    if(sub==='schema')renderT1Schema(host,lid,spec,()=>{if(guideList.length){sub='guide';drawSub()}else if(typeof location==='object')location.hash='#'+lid+'-'+(spec.kind==='concept'?'concept':'practice')});
    else if(t1GuideLocked(lid,spec))host.innerHTML=`<div class="ct-card ct-t1-lock"><div class="ct-lock-ic" aria-hidden="true">🦉</div>
      <p><b>🦉 개념 보기를 먼저 봐요.</b><br>부엉 쌤 그림극에서 이름과 뜻을 확인하면 따라 풀기가 열려요.</p>
      <div class="next-row" style="justify-content:center"><a class="btn primary" href="#${lid}-concept">부엉 쌤 개념 보기 →</a></div></div>`;
    else renderT1Guide(host,lid,spec);
  };
  drawSub();
}
/* [T38] 총정리 2-1 라 B5: 개념형 🌱에서는 부엉 쌤을 본 뒤에 B 따라 풀기가 열려요(p.concept = 그림극 끝까지 봄) */
function t1GuideLocked(lid,spec){
  if(spec.kind!=='concept'||!(spec.firstGuide||[]).length||curTrack(lid)!==1)return false;
  const sc=typeof spec.owlScenes==='function'?spec.owlScenes():(spec.owlScenes||[]);
  return sc.length>0&&!lesProg(lid).concept;
}

/* [T31] 첫걸음 A를 마친 뒤 다음 할 일(선생님 의견: B 따라 풀기도 분명히 추천).
   개념형 차시: 개념을 아직 안 봤으면 ② 개념 보기 → B 따라 풀기 순서를 보여 주고, 이미 봤으면 B가 먼저예요.
   (feedback 상자를 닫고 버튼 줄을 붙여요. 버튼 id toGuideBtn은 그대로) */
function t1AfterSchemaHTML(lid,spec,p){
  const hasG=(spec.firstGuide||[]).length>0,isC=spec.kind==='concept',seen=!!(p&&p.concept);
  const gBtn=cls=>`<button type="button" class="btn ${cls}" id="toGuideBtn">따라 풀기로 →</button>`;
  const cBtn=cls=>`<a class="btn ${cls}" href="#${lid}-concept">부엉 쌤 개념 보기 →</a>`;
  const pBtn=`<a class="btn primary" href="#${lid}-practice">첫걸음 차시 마무리 →</a>`;
  let msg,btns;
  if(isC&&hasG&&!seen){msg='다음 순서: <b>개념 보기</b>에서 이름을 확인한 뒤 → <b>따라 풀기</b>로 넘어가요. 따라 풀기는 개념 보기를 본 뒤에 열려요.';btns=cBtn('primary')}
  else if(hasG){msg='이제 <b>따라 풀기</b>로 넘어가요. 선생님과 한 단계씩 같이 풀어요.';btns=gBtn('primary')+(isC?cBtn('ghost'):'')}
  else if(isC&&!seen){msg='방금 본 모양의 이름을 <b>개념 보기</b>에서 확인해 봐요.';btns=cBtn('primary')}
  else{msg='이제 <b>차시 마무리</b>로 넘어가요.';btns=pBtn+(isC?cBtn('ghost'):'')}
  return `${msg}</div>
    <div class="next-row" style="justify-content:flex-start">${btns}`;
}

/* [T19] 첫걸음 A단계 · 주황 표시 연속 구별하기
   spec.schemaRapid = { n: 문제 수, kinds: 종류 수, q: 묻는 말, choices: [보기], make(kindIdx, seed) → {fig, ans, why, also?} }
   그림이 연달아 뜨고, 맞히면 잠깐 뒤 저절로 다음 그림. 틀리면 이유를 보여 주고 같은 종류를 한 번 더 내요. */
function renderT1Rapid(host,lid,spec,onNextPart){
  const R=spec.schemaRapid,p=lesProg(lid);
  const rnd=typeof mulberry==='function'?mulberry(typeof newSeed==='function'?newSeed():Date.now()%99991):Math.random;
  /* [T31] R.order(rnd) → 종류 순서를 차시가 정해요(예: poly 다면체 O/X → 가족 → 정리). 없으면 무작위. */
  const kinds=typeof R.order==='function'?R.order(rnd):[...Array(R.kinds).keys()];
  if(typeof R.order!=='function')for(let i=kinds.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[kinds[i],kinds[j]]=[kinds[j],kinds[i]]}
  const total=Math.min(R.n||8,kinds.length);
  const newSeedFor=k=>k+R.kinds*(1+Math.floor(rnd()*900));
  const queue=kinds.slice(0,total).map(k=>({k,seed:newSeedFor(k)}));
  let idx=0,good=0,nextT=null;
  const finish=()=>{
    p.t1SchemaDone=true;p.tday=today();if(typeof save==='function')save();
    if(typeof award==='function')award(5,lid+':t1schema','주황색 표시를 모두 구별했어요');
    host.innerHTML=`<div class="ct-card"><div class="feedback ok"><b>구별하기 ${queue.length}문제 완료!</b> 한 번에 맞힌 문제 ${good}개예요. ${t1AfterSchemaHTML(lid,spec,p)}</div>`;
    const gb=$('#toGuideBtn',host);if(gb)gb.onclick=onNextPart;
  };
  const draw=()=>{
    if(nextT){clearTimeout(nextT);nextT=null}
    if(!host.isConnected)return;
    if(idx>=queue.length)return finish();
    const cur=queue[idx],it=R.make(cur.k,cur.seed),shownAt=Date.now();
    if(typeof HG_LOC!=='undefined')HG_LOC.set({lesson:lid,track:1,tab:'steps',subtab:'빠른 구별',section:'',file:'js/02t-track-engine.js',fn:'renderT1Rapid',rapidKind:cur.k,rapidSeed:cur.seed,rapidIdx:idx+1,rapidTotal:queue.length,schemaId:'',guideId:'',inSolo:false,prob:null});
    let missed=false;const bothPick=new Set();
    host.innerHTML=`<div class="ct-card ct-schema ct-rapid">
      <div class="ct-card-h">${R.title?`<h2>${R.title}</h2>`:R.q?'':'<h2>주황색은 무엇일까요?</h2>'/* [T256] 탭이 이미 '구별하기'라 제목 줄은 차시가 줄 때만(묻는 말 q가 있으면 없어도 돼요) */}<div class="ct-schema-prog">${queue.map((_,i)=>`<span class="ct-dot-step${i<idx?' done':i===idx?' on':''}">${i<idx?'✓':i+1}</span>`).join('')}<span>${idx+1} / ${queue.length}</span></div></div>
      <div class="ct-stage">
        <div class="ct-fig ct-rapid-fig"></div>
        <div>
          <p class="ct-schema-q">${it.q||R.q||'주황색으로 표시한 것은?'}</p>
          <div class="ct-hit-row" id="rqOpts">${(it.choices||R.choices).map((c,i)=>`<button type="button" class="ct-hit" style="--i:${i}" data-v="${c}">${c}</button>`).join('')}</div>
          <div id="rqMsg" aria-live="polite"></div>
        </div>
      </div></div>`;
    mountTrackFig($('.ct-rapid-fig',host),it.fig,{interactive:true});
    if(typeof HG_REPORT!=='undefined')HG_REPORT.mount($('.ct-rapid',host),{lesson:lid}); /* [T29] 신고 버튼 */
    const btns=$$('#rqOpts .ct-hit',host),msg=$('#rqMsg',host);
    btns.forEach(btn=>btn.onclick=()=>{
      const v=btn.dataset.v,ms=Date.now()-shownAt;
      if(it.also&&it.also[v]){btn.disabled=true;msg.innerHTML=`<div class="ct-cool">💡 ${it.also[v]}</div>`;return}
      /* [T21] 이름이 두 개인 그림(반원 = 부채꼴 + 활꼴): 어느 쪽을 먼저 골라도 '하나 더'를 고르게 해요 */
      if(it.both&&it.both.includes(v)){bothPick.add(v);btn.disabled=true;btn.classList.add('ok');if(it.both.some(x=>!bothPick.has(x))){msg.innerHTML=`<div class="ct-cool">${it.bothMsg||'👍 맞아요! 이 도형은 <b>이름이 하나 더</b> 있어요. 나머지 하나도 골라 보세요.'}</div>`;return}}
      btns.forEach(b=>b.disabled=true);
      if(v===it.ans||(it.both&&it.both.includes(v))){
        recordMetric(ms,null);
        btn.classList.add('ok');
        if(!missed)good++;
        msg.innerHTML=`<div class="feedback ok" style="margin-top:10px">${it.why}</div>`;
        idx++;nextT=setTimeout(draw,missed?1400:900);
      }else{
        missed=true;
        recordMetric(ms,ms<FAST_MS?'schema_fast_wrong':'schema_wrong');
        btn.classList.add('bad');
        const okV=it.both||[it.ans];btns.filter(b=>okV.includes(b.dataset.v)).forEach(b=>b.classList.add('ok'));
        msg.innerHTML=`<div class="ct-cool">${ms<FAST_MS?FAST_MSG+'<br>':''}정답: <b>${okV.join(', ')}</b><br>${it.why}</div>
          <div class="next-row" style="justify-content:flex-start"><button type="button" class="btn primary" id="rqAgain">${queue.length<total+4?'같은 종류 한 번 더 →':'다음 그림 →'}</button></div>`;
        if(queue.length<total+4)queue.splice(idx+1,0,{k:cur.k,seed:newSeedFor(cur.k)});
        const ab=$('#rqAgain',host);if(ab){ab.onclick=()=>{idx++;draw()};setTimeout(()=>ab.scrollIntoView({block:'nearest',behavior:'smooth'}),30)} /* [T153] 다음 버튼이 화면 밖이면 보이는 곳까지 */
      }
    });
  };
  draw();
}

/* [T227] 점 찍기 문항(q.plot): 그림을 누르면 가장 가까운 격자점에 노란 점 → [확인] 하나. done(맞음, 틀린 자리 한마디) */
function t1PlotMount(figHost,optHost,q,done){
  let sel=null,locked=false;
  optHost.innerHTML='<button type="button" class="btn primary" id="plOk" disabled>확인</button>';
  const ok=optHost.querySelector('#plOk');
  const paint=()=>{mountTrackFig(figHost,q.plot.fig(sel),{interactive:true});const svg=figHost.querySelector('svg');if(!svg)return;svg.style.cursor='pointer';svg.style.touchAction='manipulation';
    svg.addEventListener('click',e=>{if(locked)return;let u=0,v=0;try{const m=svg.getScreenCTM().inverse(),pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const r=pt.matrixTransform(m);u=r.x;v=r.y}catch(er){return}
      const at=q.plot.at(u,v);if(!at)return;sel=at;ok.disabled=false;paint()})};
  ok.onclick=()=>{if(!sel||locked)return;locked=true;ok.disabled=true;const A=q.plot.ans,good=sel[0]===A[0]&&sel[1]===A[1];done(good,good?'':q.plot.hint(sel[0],sel[1]))};
  paint();
}
function renderT1Schema(host,lid,spec,onNextPart){
  if(spec.schemaRapid&&typeof spec.schemaRapid.make==='function')return renderT1Rapid(host,lid,spec,onNextPart);
  const p=lesProg(lid),QS=spec.schemaQs||[];
  let idx=0,alt=0,coolTimer=null,shownAt=Date.now(); /* [T156] alt: 틀린 뒤 푸는 '같은 종류' 몇 번째(문제의 again 목록) */
  const draw=()=>{
    if(coolTimer){clearTimeout(coolTimer);coolTimer=null}
    if(idx>=QS.length){
      p.t1SchemaDone=true;p.tday=today();if(typeof save==='function')save();
      if(typeof award==='function')award(5,lid+':t1schema','맞는지 아닌지 모두 구별했어요');
      host.innerHTML=`<div class="ct-card"><div class="feedback ok"><b>구별하기 ${QS.length}문항 완료!</b> ${t1AfterSchemaHTML(lid,spec,p)}</div>`;
      const gb=$('#toGuideBtn',host);if(gb)gb.onclick=onNextPart;
      return;
    }
    const AG=QS[idx].again||[],q=alt&&AG.length?Object.assign({},QS[idx],AG[(alt-1)%AG.length]):QS[idx];shownAt=Date.now();
    if(q.id)(p.t1Seen||(p.t1Seen={}))[q.id]=1;   /* [T227] 본 문항: 🌱 마무리가 안 본 짝 문제를 골라요 */
    if(typeof HG_LOC!=='undefined')HG_LOC.set({lesson:lid,track:1,tab:'steps',subtab:'구별하기',section:'',file:'js/02t-track-engine.js',fn:'renderT1Schema',schemaId:q.id||('q'+(idx+1)),schemaIdx:idx+1,schemaTotal:QS.length,rapidIdx:0,guideId:'',inSolo:false,prob:null});
    host.innerHTML=`<div class="ct-card ct-schema">
      <div class="ct-card-h"><div class="ct-schema-prog">${QS.map((_,i)=>`<span class="ct-dot-step${i<idx?' done':i===idx?' on':''}">${i<idx?'✓':i+1}</span>`).join('')}<span>${idx+1} / ${QS.length}</span></div></div>
      <div class="ct-stage">
        <div class="ct-fig" id="sqFig"></div>
        <div>
          <p class="ct-schema-q">${q.q}</p>
          <div class="ct-hit-row" id="sqOpts">${q.choices.map(c=>`<button type="button" class="ct-hit" data-v="${c}">${c}</button>`).join('')}</div>
          <div id="sqMsg"></div>
        </div>
      </div></div>`;
    mountTrackFig($('#sqFig',host),q.fig?q.fig(true):null,{interactive:true}); /* [T153] 뜻 없는 그림 밑 글은 빼요 */
    if(typeof HG_REPORT!=='undefined')HG_REPORT.mount($('.ct-schema',host),{lesson:lid}); /* [T29] 신고 버튼 */
    const judge=(good,btn,hintTxt)=>{
        const ms=Date.now()-shownAt;
        if(good){
          recordMetric(ms,null);if(q.figWhy)mountTrackFig($('#sqFig',host),q.figWhy(),{interactive:true}); /* [T153] 답한 뒤 그림으로 까닭 */
          $$('#sqOpts .ct-hit',host).forEach(b=>b.disabled=true);
          if(btn)btn.classList.add('ok');
          $('#sqMsg',host).innerHTML=`<div class="feedback ok" style="margin-top:10px">${q.why}</div><div class="next-row" style="justify-content:flex-start"><button type="button" class="btn primary" id="sqNext">${idx+1<QS.length?'다음 모양 보기 →':'완료!'}</button></div>`;
          const nb=$('#sqNext',host);if(nb){nb.onclick=()=>{idx++;alt=0;draw()};setTimeout(()=>nb.scrollIntoView({block:'nearest',behavior:'smooth'}),30)} /* [T153] 다음 버튼이 화면 밖이면 보이는 곳까지 */
        }else{
          recordMetric(ms,'schema_wrong');if(q.figWhy)mountTrackFig($('#sqFig',host),q.figWhy(),{interactive:true});
          $$('#sqOpts .ct-hit',host).forEach(b=>b.disabled=true);
          if(btn)btn.classList.add('bad');
          $('#sqMsg',host).innerHTML=`<div class="ct-cool">💡 ${hintTxt||q.hint}<br><small>그림을 천천히 다시 보고 골라 봐요.</small></div>`;
          /* [T156] 선생님 2026-12-12: 틀리면 그림 설명 뒤 숫자만 바꾼 같은 종류 문제를 한 번 더(맞혀야 다음으로) */
          if(AG.length){$$('#sqOpts .ct-hit',host).forEach(b=>{if(b.dataset.v===q.ans)b.classList.add('ok')}); /* [T227] 총정리 1-4: 틀리면 바른 보기를 보여 주고 비슷한 문제로 */
            $('#sqMsg',host).innerHTML=`<div class="ct-cool">💡 ${hintTxt||q.hint}</div><div class="next-row" style="justify-content:flex-start"><button type="button" class="btn primary" id="sqAgain">같은 종류 한 번 더 →</button></div>`;const ab=$('#sqAgain',host);ab.onclick=()=>{alt++;draw()};setTimeout(()=>ab.scrollIntoView({block:'nearest',behavior:'smooth'}),30);return}
          coolTimer=setTimeout(()=>{$$('#sqOpts .ct-hit',host).forEach(b=>{if(b!==btn)b.disabled=false})},1500);
        }
    };
    if(q.plot)t1PlotMount($('#sqFig',host),$('#sqOpts',host),q,(good,h)=>judge(good,null,h));
    else $$('#sqOpts .ct-hit',host).forEach(btn=>{btn.onclick=()=>judge(btn.dataset.v===q.ans,btn,'')});
  };
  draw();
}

/* [T38] 총정리 2-3 마: '계산이 어렵나요?' → 선생님이 대신 계산 + 3초 자동 이동 없이 버튼 두 개.
   고르지 않아도 길잡이(오늘의 계산 집중할 칸)에 '막혔던 계산'이 올라가요(DB._needCalc). */
const FG_STAY_MSG='<small>좋아요! 이 차시를 끝낸 뒤 오늘의 길잡이에서 이 계산을 연습할 수 있어요.</small>';
function fgHelpBoxHTML(g,calcNm,stay){
  return`<div class="ct-calchelp-box" id="fgHelpBox"><div><b>선생님이 대신 계산했어요:</b> ${g.calcExplain}</div>
    <div style="margin-top:6px">이 계산은 <b>${g.calcBase?'바탕 다지기':'기초 연산'} · ${calcNm}</b>에서 연습할 수 있어요. 어떻게 할까요?</div>
    <div class="ct-calchelp-act">${stay?FG_STAY_MSG:`<a class="btn primary" href="#${g.calcBase?'base-'+g.calcBase:'calc-'+g.calcTopic}">${g.calcBase?'지금 바탕 다지러 가기':'지금 기초 연산 가기'} →</a>
      <button type="button" class="btn ghost" id="fgStayHere">이 차시 먼저 끝내기</button>`}</div></div>`;
}
function renderT1Guide(host,lid,spec){
  const p=lesProg(lid),GUIDE=spec.firstGuide||[];
  p.t1Solo=p.t1Solo||{};
  let gIdx=0,step=0,foundGiven=new Set(),helped=false,stayPicked=false,twinDone=false,twinSeed=typeof newSeed==='function'?newSeed():41,stepShown=Date.now();

  const mountSoloTwin=()=>{
    const g=GUIDE[gIdx],soloHost=$('#fgSoloHost',host);
    if(!soloHost||!g)return;
    const key=typeof tyKey==='function'&&typeof GEN==='object'&&GEN[tyKey(lid,g.tyNo)]?tyKey(lid,g.tyNo):null;
    const prob=typeof g.solo==='function'?g.solo(twinSeed):key?GEN[key](twinSeed):null;   /* [T227] solo: 그 따라 풀기와 같은 꼴의 혼자 확인 문제를 차시 글이 줘요(같은 유형 번호에 따라 풀기가 둘일 때 soloKey로 기록을 나눠요) */
    if(!prob||typeof renderProblem!=='function'){
      soloHost.innerHTML=`<div class="feedback ok">혼자 확인 문제를 마쳤어요!</div>`;
      p.t1Solo[g.soloKey||g.tyNo]=true;if(typeof save==='function')save();
      return;
    }
    soloHost.innerHTML=`<div class="ct-solo"><div class="ct-solo-h"><span>🌟 혼자 확인 · 방금 푼 문제 비슷하게 1문제</span><button type="button" class="btn ghost mini" id="fgTwinNew">🔄 다른 숫자</button></div><div id="fgTwinBody"></div></div>`;
    if(typeof HG_LOC!=='undefined')HG_LOC.set({lesson:lid,track:1,tab:'steps',subtab:'따라 풀기',file:'js/02t-track-engine.js',fn:'renderT1Guide → mountSoloTwin',guideId:g.id,tyNo:g.tyNo,guideStep:4,inSolo:true});
    const nb=$('#fgTwinNew',soloHost);if(nb)nb.onclick=()=>{twinSeed=(twinSeed+19)%99999+1;mountSoloTwin()};
    renderProblem($('#fgTwinBody',soloHost),prob,{mode:'final',visual:true,rep:{lesson:lid,gen:key,seed:twinSeed},onDone:({good,wrongs,mode,stepWrongs,revealed,box})=>{
      if(typeof logAttempt==='function')logAttempt({lesson:lid,kind:'steps',good,wrongs,mode,gen:key,seed:twinSeed,ptype:prob.ptype,stepWrongs,revealed});
      if(good){
        twinDone=true;
        p.t1Solo[g.soloKey||g.tyNo]=true;
        p.tday=today();
        scheduleTypeRev(lid,g.tyNo,wrongs>0);
        if(typeof save==='function')save();
        if(typeof award==='function')award(5,lid+':solo:'+g.tyNo,'도움 없이 혼자 확인 1문제를 풀었어요');
        const allSolo=GUIDE.every(x=>p.t1Solo[x.soloKey||x.tyNo]);
        box.insertAdjacentHTML('beforeend',`<div class="next-row" style="justify-content:flex-start">
          ${gIdx+1<GUIDE.length?`<button type="button" class="btn primary" id="fgSoloNext">다음 유형 따라하기 →</button>`:`<a class="btn primary" href="#${lid}-practice">첫걸음 차시 마무리 →</a>`}
          ${allSolo&&!helped?`<button type="button" class="btn ghost" id="fgGoT2">🌿 한걸음 올라가기 →</button>`:''}
        </div>`);
        {const fn=$('#fgNext');const r=fn&&fn.closest?fn.closest('.next-row'):null;if(r)r.remove()}   /* [T227] 같은 곳으로 가는 단추는 하나만(아래 혼자 확인 끝 단추) */
        const sn=$('#fgSoloNext',box);if(sn)sn.onclick=()=>{gIdx++;step=0;foundGiven=new Set();helped=false;twinDone=false;draw()};
        const g2=$('#fgGoT2',box);if(g2)g2.onclick=()=>{setTrack(lid,2);viewTrackLesson(lid,'steps')};
      }else{
        const rb=document.createElement('button');rb.type='button';rb.className='btn primary';rb.textContent='숫자 바꿔 다시 풀기 →';
        rb.onclick=()=>{twinSeed=(twinSeed+29)%99999+1;mountSoloTwin()};
        box.appendChild(rb);
      }
    }});
  };

  let flOpen=null;
  const draw=()=>{
    const g=GUIDE[gIdx];
    if(!g){host.innerHTML='';return}
    if(typeof HG_LOC!=='undefined')HG_LOC.set({lesson:lid,track:1,tab:'steps',subtab:'따라 풀기',section:'',file:'js/02t-track-engine.js',fn:'renderT1Guide',guideId:g.id,tyNo:g.tyNo,guideStep:step,inSolo:false,rapidIdx:0,schemaId:'',prob:null});
    const hl=step===0?[]:step===1?(foundGiven.size?g.givenChips.filter(c=>foundGiven.has(c.k)&&c.hl).map(c=>c.hl):(g.wantHl||[])):(g.wantHl||[]).concat(g.doneHl||[]);   /* doneHl: 주어진 것을 다 고른 뒤 그림에 남길 표시 */
    stepShown=Date.now();
    const s0Done=step>0,s1Done=step>1,s2Done=step>2,s3Done=step>3;
    const calcNm=g.calcBase&&window.HG_BASE&&HG_BASE.TOPICS[g.calcBase]?HG_BASE.TOPICS[g.calcBase].short:(typeof CALC!=='undefined'&&CALC.find(c=>c.id===g.calcTopic)||{}).nm||g.calcTopic;   /* [T101] calcBase: 뜻 바탕 다지기로 보내요 */

    /* [T227] 선생님 2026-12-13(상담 결정): 끝낸 줄은 쌓지 않고 ① 고른 것을 문제 글 · 그림에 색으로(구할 것 주황 · 주어진 것 파랑) ② 줄 3 풀이 글은 줄 4 위에 그대로 ③ 이름 붙은 네 칸 줄(누르면 그 줄이 펴져요) ④ 맞히면 네 줄 한눈 정리 */
    const flMark=(h,n,c)=>n&&h.includes(n)?h.replace(n,`<span class="${c}">${n}</span>`):h;
    let flProb=String(g.problem);
    if(step>0)flProb=flMark(flProb,g.wantMark||g.wantAns,'fl-ask');
    g.givenChips.filter(c=>c.ok&&(step>1||foundGiven.has(c.k))).forEach(c=>{flProb=flMark(flProb,c.mark||c.t,'fl-given')});
    const flGiven=g.givenChips.filter(c=>c.ok).map(c=>c.t).join(' · ');
    const flEq=`<div class="ct-eq-box${/[=<>]/.test(String(g.teacherEq).replace(/<[^>]+>/g,''))?'':' txt'}">${g.teacherEq}</div>`;
    if(flOpen!=null&&(flOpen>=step||step>3))flOpen=null;
    const flBar=`<div class="ct-fl-bar">${['구할 것','주어진 것','풀이','답'].map((n,i)=>`<button type="button" class="ct-fl-cell ${i<step?'done':i===step?'cur':'todo'}${flOpen===i?' open':''}" data-fl="${i}"${i<step&&step<4?'':' disabled'}>${i<step?'✓ ':''}${n}</button>`).join('')}</div>`;
    const flPeek=flOpen==null?'':`<div class="ct-fl-peek">${flOpen===0?`<span class="fl-ask">${g.wantAns}</span>`:flOpen===1?`<span class="fl-given">${flGiven}</span>`:`${g.teacherEq} <small class="ct-fl-ok">✓ ${g.pairAns}</small>`}</div>`;
    host.innerHTML=`<div class="ct-card ct-follow${s3Done?' ct-fl-end':''}">
      <div class="ct-card-h">
        <h2>${g.title}</h2>
        <div class="ct-hit-row" style="margin:0">${GUIDE.map((x,i)=>`<button type="button" class="chip${i===gIdx?' on':''}" data-gi="${i}">${i+1}번${p.t1Solo[x.soloKey||x.tyNo]?' ✓':''}</button>`).join('')}</div>
      </div>
      <div class="box plain" style="margin-top:0">${flProb}</div>
      <div class="ct-stage"${g.fig?'':' style="grid-template-columns:1fr"'}>
        ${g.fig?'<div class="ct-fig" id="fgFig"></div>':''}
        <div class="ct-fl-low">
        <div class="ct-guide">
          ${flBar}${flPeek}
          ${step===0?`<div class="ct-gstep cur">
            <div class="ct-gstep-h"><span class="ct-gnum">1</span>이 문제에서 구하려는 것은 무엇인가요?</div>
            <div class="ct-hit-row">${g.wantChips.map(c=>`<button type="button" class="ct-hit" data-w="${c}">${c}</button>`).join('')}</div><div id="fgM0"></div>
          </div>`:step===1?`<div class="ct-gstep cur">
            <div class="ct-gstep-h"><span class="ct-gnum">2</span>문제에 주어진 것을 모두 눌러 보세요</div>
            <div class="ct-hit-row">${g.givenChips.map(c=>`<button type="button" class="ct-hit${foundGiven.has(c.k)?' ok':''}" data-gk="${c.k}" ${foundGiven.has(c.k)?'disabled':''}>${c.t}</button>`).join('')}</div><div id="fgM1"></div>
          </div>`:step===2?`<div class="ct-gstep cur">
            <div class="ct-gstep-h"><span class="ct-gnum">3</span>${g.pairHead||'선생님 풀이 식의 숫자가 어디서 왔는지 맞춰 봐요'}</div>
            ${flEq}
            <p style="margin:6px 0">${g.pairQ}</p><div class="ct-hit-row">${g.pairChoices.map(c=>`<button type="button" class="ct-hit" data-p="${c}">${c}</button>`).join('')}</div><div id="fgM2"></div>
          </div>`:step===3?`<div class="ct-gstep cur">
            <div class="ct-fl-keep">${flEq}<small class="ct-fl-ok">✓ ${g.pairAns}</small></div>
            <div class="ct-gstep-h"><span class="ct-gnum">4</span>${g.calcHead||'계산해서 답을 넣어 보세요'}</div>
            <p style="margin:4px 0">${g.calcPrompt}</p>
            <div class="ct-input-row"><input type="text" class="ct-inp" id="fgInp" placeholder="?" inputmode="text"><button type="button" class="btn primary" id="fgChk">확인</button></div>
            <div id="fgM3"></div>
            <div class="ct-calchelp">
              <button type="button" class="ct-calchelp-toggle" id="fgHelpBtn">🤔 계산이 어렵나요?</button>
            </div>
          </div>`:`<div class="ct-fl-sum">
            <div class="ct-fl-row"><span class="ct-fl-nm">구할 것</span><span class="fl-ask">${g.wantAns}</span></div>
            <div class="ct-fl-row"><span class="ct-fl-nm">주어진 것</span><span class="fl-given">${flGiven}</span></div>
            <div class="ct-fl-row"><span class="ct-fl-nm">풀이</span><span>${g.teacherEq}<small class="ct-fl-ok"> ✓ ${g.pairAns}</small></span></div>
            <div class="ct-fl-row"><span class="ct-fl-nm">답</span><span>${helped?fgHelpBoxHTML(g,calcNm,stayPicked):g.calcExplain}</span></div>
          </div>`}
        </div>
        <div id="fgSoloHost"></div>
        ${s3Done?`<div class="next-row" style="justify-content:flex-start"><button type="button" class="btn ghost" id="fgNext">${gIdx+1<GUIDE.length?'다음 유형 연습하기 →':'차시 마무리 하러 가기 →'}</button></div>`:''}
        </div>
      </div>
    </div>`;
    mountTrackFig($('#fgFig',host),g.fig?g.fig(hl,true):null,{interactive:true,cap:'안내에 따라 눌러 보면 그림에서 바로 확인돼요'});   /* [T214] 그림이 없는 따라 풀기는 그림 칸 없이 한 칸 */

    $$('[data-fl]',host).forEach(b=>b.onclick=()=>{const i=+b.dataset.fl;flOpen=flOpen===i?null:i;draw()});
    $$('[data-gi]',host).forEach(b=>b.onclick=()=>{gIdx=+b.dataset.gi;step=0;foundGiven=new Set();helped=false;twinDone=false;draw()});
    $$('[data-w]',host).forEach(b=>b.onclick=()=>{
      const ms=Date.now()-stepShown;
      if(b.dataset.w===g.wantAns){recordMetric(ms,null);step=1;draw()}
      else{recordMetric(ms,'want_wrong');b.classList.add('bad');const m=$('#fgM0',host);if(m)m.innerHTML='<small style="color:var(--bad)">문장 끝에서 무엇을 구하라고 했는지 다시 봐요.</small>'}
    });
    const needCnt=g.givenChips.filter(c=>c.ok).length;
    $$('[data-gk]',host).forEach(b=>b.onclick=()=>{
      const ch=g.givenChips.find(x=>x.k===b.dataset.gk),ms=Date.now()-stepShown;
      if(ch&&ch.ok){recordMetric(ms,null);foundGiven.add(ch.k);if(foundGiven.size>=needCnt)step=2;draw()}
      else{recordMetric(ms,'given_trap');b.classList.add('bad');const m=$('#fgM1',host);if(m)m.innerHTML='<small style="color:var(--bad)">이 문제에서는 쓰지 않는 조건이에요. 다시 골라 봐요.</small>'}
    });
    $$('[data-p]',host).forEach(b=>b.onclick=()=>{
      const ms=Date.now()-stepShown;
      if(b.dataset.p===g.pairAns){recordMetric(ms,null);step=3;draw()}
      else{recordMetric(ms,'pair_wrong');b.classList.add('bad');const m=$('#fgM2',host);if(m)m.innerHTML='<small style="color:var(--bad)">식과 그림의 짝을 한 번 더 확인해 봐요.</small>'}
    });

    const chk=$('#fgChk',host),inp=$('#fgInp',host);
    if(chk&&inp)chk.onclick=()=>{
      const raw=String(inp.value||'').trim().replace('−','-').replace(/π/g,'');
      const v=parseFloat(raw),ms=Date.now()-stepShown;
      if(Number.isFinite(v)&&Math.abs(v-g.calcAns)<1e-6){
        recordMetric(ms,null);step=4;if(typeof award==='function')award(3,lid+':fg:'+g.id,'선생님 풀이를 따라 풀었어요');draw();
      }else{
        recordMetric(ms,'calc_err');
        const m=$('#fgM3',host);if(m)m.innerHTML='<small style="color:var(--bad)">식 숫자를 다시 확인하거나, 아래 "계산이 어렵나요?"를 눌러도 돼요.</small>';
      }
    };

    const hb=$('#fgHelpBtn',host);
    if(hb)hb.onclick=()=>{
      helped=true;stayPicked=false;
      if(typeof DB==='object'&&DB){DB._needCalc={id:g.calcTopic,from:lid,at:Date.now()};if(typeof save==='function')save()}
      step=4;draw();
    };
    const sBtn=$('#fgStayHere',host);
    if(sBtn)sBtn.onclick=()=>{stayPicked=true;const act=$('.ct-calchelp-act',host);if(act)act.innerHTML=FG_STAY_MSG};

    if(s3Done&&!twinDone)mountSoloTwin();
    const nb=$('#fgNext',host);
    if(nb)nb.onclick=()=>{if(gIdx+1<GUIDE.length){gIdx++;step=0;foundGiven=new Set();helped=false;twinDone=false;draw()}else if(typeof location==='object')location.hash='#'+lid+'-practice'};
  };
  draw();
}

const t1GuideAllDone=(lid,spec)=>{const p=lesProg(lid);return(spec.firstGuide||[]).every(g=>p.t1Solo&&p.t1Solo[g.soloKey||g.tyNo])};
/* [T47] 개념형 🌱: 부엉 쌤을 끝까지 보면 바로 아래에 크게 '따라 풀기' 안내 카드(선생님 의견: B로 더 이끌기).
   끝까지 보기 전에는 잠긴 안내만, 다 보면 반짝이는 큰 버튼 + 화면을 그 카드로 옮겨요. A를 아직 안 했으면 A → B 순서로 안내해요. */
function owlNextCtaHTML(lid,spec){
  const p=lesProg(lid);
  if(!p.concept)return`<div class="ct-owl-cta wait"><span aria-hidden="true">🔒</span> 부엉 쌤 그림극을 끝까지 보면 다음 할 일 <b>따라 풀기</b>가 열려요.</div>`;
  const aDone=!!p.t1SchemaDone;
  return`<div class="ct-owl-cta go" role="status"><div class="ct-owl-cta-ic" aria-hidden="true">🦉</div>
    <div class="ct-owl-cta-t"><b>개념 보기를 끝냈어요! 이제 다음 차례예요.</b><br>${aDone?'방금 배운 개념으로 <b>선생님과 같이 따라 풀기</b>를 해 봐요. 한 걸음씩 같이 풀어요.':'<b>구별하기</b>를 먼저 하고 → <b>따라 풀기</b>로 넘어가요.'}</div>
    <a class="btn primary ct-owl-cta-btn" href="#${lid}-steps">${aDone?'따라 풀기 시작 →':'유형 익히기로 →'}</a>
    <a class="ct-owl-cta-skip" href="#${lid}-practice">따라 풀기 건너뛰고 차시 마무리로</a></div>`;
}
function renderT1Concept(body,lid,spec){
  const wantB=spec.kind==='concept'&&(spec.firstGuide||[]).length&&!t1GuideAllDone(lid,spec);
  body.innerHTML=`<div id="owlConceptHost"></div>
    ${wantB?`<div id="owlNextHost">${owlNextCtaHTML(lid,spec)}</div>`:spec.kind==='concept'?`<div class="next-row"><a class="btn primary" href="#${lid}-practice">차시 마무리로 →</a></div>`
      :`<div class="next-row"><a class="btn primary" href="#${lid}-steps">유형 익히기로 →</a></div>`}
    ${bonusExploreHTML(lid)}`;
  const host=$('#owlConceptHost',body);
  if(host)mountOwlShow(host,lid,spec,wantB?{onFinish:()=>{const nh=$('#owlNextHost',body);if(!nh)return;nh.innerHTML=owlNextCtaHTML(lid,spec);
    setTimeout(()=>{const c=$('.ct-owl-cta',nh);if(c&&c.scrollIntoView)try{c.scrollIntoView({block:'center',behavior:'smooth'})}catch(e){}},450)}}:{});
}

function renderT1Practice(body,lid,spec){
  const p=lesProg(lid);
  /* [T20] schemaRapid.check = 마무리에 섞을 빠른 구별 종류 번호들. 틀리면 같은 종류의 다른 그림(make)으로 다시 확인해요. */
  const R=spec.schemaRapid,rapidItem=k=>{const mk=sd=>{const it=R.make(k,k+R.kinds*(1+sd%900));return{id:'r'+k+'_'+sd,kind:'r'+k,q:it.q||R.q,fig:()=>it.fig,choices:it.choices||R.choices,ans:it.ans,also:it.also,both:it.both,why:it.why,hint:`정답은 <b>${(it.both||[it.ans]).join(', ')}</b>예요. ${it.why}`}};const first=mk(Math.floor(Math.random()*900)+1);first.make=mk;return first};
  const rapidPool=R&&Array.isArray(R.check)?R.check.map(rapidItem):[];
  /* [T227] 선생님 2026-12-13(상담 결정): 구별하기와 같은 문항을 다시 내지 않아요. 갈래마다 아직 안 본 짝 문제(again)를 하나 고르고(다 봤으면 아무 짝), 갈래 순서를 섞어요. 틀리면 그 갈래의 다른 짝으로 */
  const seen=p.t1Seen||(p.t1Seen={}),fromSchema=!(spec.t1Check&&spec.t1Check.length)&&!rapidPool.length;
  const famItem=(q,i)=>{const fam=[q].concat((q.again||[]).map(a=>Object.assign({},q,a))),rnd=a=>a[Math.floor(Math.random()*a.length)];
    const choose=not=>{const twins=fam.slice(1).filter(a=>a!==not),fresh=twins.filter(a=>!seen[a.id]);return fresh.length?rnd(fresh):!seen[fam[0].id]&&fam[0]!==not?fam[0]:twins.length?rnd(twins):fam[0]};
    const conv=a=>({id:a.id||('t1q'+i),kind:'k'+i,q:a.q,fig:a.fig,figWhy:a.figWhy,plot:a.plot,choices:a.choices,ans:a.ans,hint:a.hint,why:a.why,make:()=>conv(choose(a))});
    return conv(choose(null))};
  const basePool=spec.t1Check&&spec.t1Check.length?spec.t1Check:(rapidPool.length?[]:(spec.schemaQs||[]).map(famItem));
  const pool=rapidPool.concat(basePool);
  if(rapidPool.length||fromSchema)for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
  let qQueue=pool.slice(),idx=0,recheckKind=null,consecKind=null,rescued=false,doneSet=new Set();
  let bothPick=new Set();
  const draw=()=>{
    bothPick=new Set();
    if(rescued){
      /* [T227] 🌱에는 '유형 익히기' 탭이 없어요. 헷갈린 것이 구별 문제면 구별하기로, 아니면 따라 풀기로 */
      const toSub=(spec.schemaQs||[]).length&&!(spec.t1Check&&spec.t1Check.length)?'schema':'guide',subNm=toSub==='schema'?'구별하기':'따라 풀기';
      body.innerHTML=`<div class="ct-rescue"><h3>잠깐! 한 번 더 정리하고 올까요?</h3><p>같은 종류의 판단을 두 번 연속 헷갈렸어요. <b>${subNm}</b>에서 그림을 보며 다시 확인하고 와요.</p>
        <div class="next-row" style="justify-content:flex-start"><a class="btn primary" id="t1Back" href="#${lid}-steps">${subNm}로 돌아가기 →</a><button type="button" class="btn ghost" id="t1RetryAll">차시 마무리 다시 풀기</button></div></div>`;
      const bk=$('#t1Back',body);if(bk)bk.onclick=()=>{t1Want=toSub};
      const rb=$('#t1RetryAll',body);if(rb)rb.onclick=()=>{qQueue=pool.slice();idx=0;recheckKind=null;consecKind=null;rescued=false;doneSet=new Set();draw()};
      return;
    }
    if(idx>=qQueue.length){
      p.tday=today();p.trackDone=Math.max(Number(p.trackDone)||0,1);
      p.concept=true;
      if(typeof save==='function')save();
      if(typeof award==='function')award(15,lid+':t1','첫걸음 차시 마무리를 통과했어요');
      /* [T37] 🌱 마무리는 🌱 따라 풀기(firstGuide)에 나온 유형만 [복습 추천]에 올려요 */
      [...new Set((spec.firstGuide||[]).map(g=>g.tyNo).filter(Boolean))].forEach(no=>scheduleTypeRev(lid,no,false));
      body.innerHTML=`<div class="ct-card"><div class="feedback ok"><b>🌱 첫걸음 차시 마무리 통과!</b><br>핵심 구별과 풀이 따라 하기 ${pool.length}가지를 모두 해냈어요.</div>
        ${lessonCompleteCrossroadsHTML(lid,1)}</div>${bonusExploreHTML(lid)}`;
      bindLessonCrossroads(body,lid,1);
      return;
    }
    const item=qQueue[idx],shownAt=Date.now();
    if(fromSchema&&item.id)seen[item.id]=1;
    if(typeof HG_LOC!=='undefined')HG_LOC.set({lesson:lid,track:1,tab:'practice',subtab:'차시 마무리',section:'',file:'js/02t-track-engine.js',fn:'renderT1Practice',schemaId:item.id||item.kind,schemaIdx:idx+1,schemaTotal:qQueue.length,rapidIdx:0,guideId:'',inSolo:false,prob:null});
    body.innerHTML=`<div class="ct-chk-bar"><b>🌱 첫걸음 차시 마무리</b><span>진행 ${Math.min(doneSet.size,pool.length)} / ${pool.length}</span></div>
      ${recheckKind===item.kind?'<div class="ct-recheck">💡 실수일 수 있어요! 같은 종류 문제를 한 번 더 확인해 볼게요.</div>':''}
      <div class="ct-card"><div class="ct-stage">
        <div class="ct-fig" id="t1Fig"></div>
        <div><p class="ct-schema-q">${item.q}</p>
          <div class="ct-hit-row" id="t1Ch">${item.choices.map(c=>`<button type="button" class="ct-hit" data-v="${c}">${c}</button>`).join('')}</div>
          <div id="t1Msg"></div>
        </div>
      </div></div>`;
    mountTrackFig($('#t1Fig',body),item.fig?item.fig(false):null,{interactive:false});
    if(typeof HG_REPORT!=='undefined')HG_REPORT.mount($('.ct-card',body),{lesson:lid}); /* [T29] 신고 버튼 */
    /* [T227] 점 찍기 문항: 보기 단추 대신 그림을 눌러 찍고 [확인] */
    if(item.plot){t1PlotMount($('#t1Fig',body),$('#t1Ch',body),item,(good,h)=>{const ms=Date.now()-shownAt;
      if(item.figWhy)mountTrackFig($('#t1Fig',body),item.figWhy(),{interactive:false});
      if(good){recordMetric(ms,null);doneSet.add(item.kind);consecKind=null;recheckKind=null;
        $('#t1Msg',body).innerHTML=`<div class="feedback ok" style="margin-top:8px">${item.why||'맞았어요.'}</div><div class="next-row" style="justify-content:flex-start"><button type="button" class="btn primary" id="t1Nxt">${idx+1<qQueue.length?'다음 문제 →':'결과 보기 →'}</button></div>`;
      }else{recordMetric(ms,'t1_check_wrong');if(consecKind===item.kind){rescued=true;draw();return}
        consecKind=item.kind;recheckKind=item.kind;qQueue.splice(idx+1,0,Object.assign(item.make(),{kind:item.kind}));
        $('#t1Msg',body).innerHTML=`<div class="ct-cool">💡 ${h||item.hint}</div><div class="next-row" style="justify-content:flex-start"><button type="button" class="btn primary" id="t1Nxt">확인 문제 하나 더 →</button></div>`}
      const nb=$('#t1Nxt',body);if(nb)nb.onclick=()=>{idx++;draw()}});return}
    $$('#t1Ch .ct-hit',body).forEach(b=>b.onclick=()=>{
      const ms=Date.now()-shownAt;
      if(item.also&&item.also[b.dataset.v]){b.disabled=true;$('#t1Msg',body).innerHTML=`<div class="ct-cool">💡 ${item.also[b.dataset.v]}</div>`;return}
      if(item.both&&item.both.includes(b.dataset.v)){bothPick.add(b.dataset.v);b.disabled=true;b.classList.add('ok');if(item.both.some(x=>!bothPick.has(x))){$('#t1Msg',body).innerHTML=`<div class="ct-cool">👍 맞아요! 이 도형은 <b>이름이 하나 더</b> 있어요. 나머지 하나도 골라 보세요.</div>`;return}}
      if(b.dataset.v===item.ans||(item.both&&item.both.includes(b.dataset.v))){
        recordMetric(ms,null);
        doneSet.add(item.kind);consecKind=null;recheckKind=null;
        b.classList.add('ok');$$('#t1Ch .ct-hit',body).forEach(x=>x.disabled=true);
        $('#t1Msg',body).innerHTML=`<div class="feedback ok" style="margin-top:8px">${item.why||'맞았어요.'}</div><div class="next-row" style="justify-content:flex-start"><button type="button" class="btn primary" id="t1Nxt">${idx+1<qQueue.length?'다음 문제 →':'결과 보기 →'}</button></div>`;
        const nb=$('#t1Nxt',body);if(nb)nb.onclick=()=>{idx++;draw()};
      }else{
        recordMetric(ms,ms<FAST_MS?'t1_check_fast_wrong':'t1_check_wrong');
        if(consecKind===item.kind){rescued=true;draw();return}
        consecKind=item.kind;recheckKind=item.kind;
        /* [T20] 틀린 직후 같은 문제를 다시 내지 않아요: make가 있으면 숫자·그림을 바꾼 비슷한 문제를 만들어요. */
        const alt=typeof item.make==='function'?Object.assign(item.make(Math.floor(Math.random()*9000)+11),{kind:item.kind,make:item.make}):(pool.find(x=>x.kind===item.kind&&x!==item)||item);
        qQueue.splice(idx+1,0,alt);
        b.classList.add('bad');$$('#t1Ch .ct-hit',body).forEach(x=>x.disabled=true);
        $('#t1Msg',body).innerHTML=`<div class="ct-cool">${ms<FAST_MS?FAST_MSG+'<br>':''}💡 ${item.hint}</div><div class="next-row" style="justify-content:flex-start"><button type="button" class="btn primary" id="t1Nxt">확인 문제 하나 더 →</button></div>`;
        const nb=$('#t1Nxt',body);if(nb)nb.onclick=()=>{idx++;draw()};
      }
    });
  };
  draw();
}

/* ── 5. 🌿 한걸음 렌더러 ── */
function orderedTypes(lid,spec){
  const TL=(typeof PTYPES==='object'&&PTYPES[lid])||[];
  if(!Array.isArray(spec.t2Order))return TL;
  return spec.t2Order.map(no=>TL.find(t=>t.no===no)).filter(Boolean);
}

/* [T227] 선생님 2026-12-13: 그림극 위의 두 줄(이미 배웠으면… · 접는 머리 줄)을 걷어내고 그림극을 바로 보여 줘요. 건너뛰기는 그림극 밑 작은 한 줄 */
function renderT2Concept(body,lid,spec){
  const rows=spec.stratRows||[];
  body.innerHTML=`
    <div id="t2OwlHost"></div>
    <p class="ct-skipline"><a href="#${lid}-practice">이미 배웠으면 바로 마무리 도전 →</a></p>
    ${rows.length?`<div class="cp-strat" style="margin-top:0">
      <h2>문제 조건별 풀이 전략 고르기</h2>
      <table class="cp-strat-table">
        <thead><tr><th>문제 모습</th><th>확인할 열쇠</th><th>풀이 순서</th></tr></thead>
        <tbody>${rows.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody>
      </table>
    </div>`:''}
    <div class="next-row"><a class="btn primary" href="#${lid}-steps">유형 익히기로 →</a></div>
    ${bonusExploreHTML(lid)}`;
  const oh=$('#t2OwlHost',body);
  if(oh)mountOwlShow(oh,lid,spec);
}

function renderT2Steps(body,lid,spec,initialTypeNo,openWorked){
  const p=lesProg(lid),TL=orderedTypes(lid,spec);
  p.tyS=p.tyS||{};
  let curNo=initialTypeNo||(window.HG_JUMP&&HG_JUMP.takeType(lid))||(window.HG_LHOME&&HG_LHOME.takeType(lid))||null,wxOpen=!!openWorked;   /* [T105] 테스트 계정 바로 가기 */
  let wxStep=0,probSeed=typeof newSeed==='function'?newSeed():1;

  const draw=()=>{
    if(!curNo){
      if(typeof HG_LOC!=='undefined')HG_LOC.set({lesson:lid,track:2,tab:'steps',subtab:'유형 고르기',section:'',file:'js/02t-track-engine.js',fn:'renderT2Steps',tyNo:0,workedOpen:false,prob:null});
      /* [T145] 화면 규칙: 상자 안 상자 없이 · 다음에 할 유형 하나만 강조 · 끝낸 유형은 옅게 */
      const tyDone=no=>!!(p.tyS[no]>0||(p.ld&&p.ld[no]&&p.ld[no].done));
      const nextTy=TL.find(t=>!tyDone(t.no));
      /* [T236] 선생님 2026-12-21: 위에 '지금 할 일' 상자(큰 시작 단추)가 있으면 유형 카드에는 시작 단추를 또 두지 않아요(주 버튼 하나) */
      const lhOn=typeof document==='object'&&!!document.querySelector('.lh-now #lhGo');
      /* [T236] 선생님 2026-12-21: 계단이 있는 유형은 풀이 열쇠(key)를 그 유형을 끝낸 뒤에만(목표 문제를 풀기 전에 푸는 법을 먼저 말하지 않게, 좌표 keyLate를 넓힘) */
      const LDR=/** @type {any} */(window).HG_LADDER,late=t=>!!(t.keyLate||(LDR&&typeof LDR.ladderOf==='function'&&LDR.ladderOf(spec,t.no)));
      body.innerHTML=`<div class="ct-pick">
        <h2 class="ct-pick-h">유형 고르기</h2>
        <div class="tpick">${TL.map(t=>{
          const st=typeStampState(lid,t.no);
          const isBridge=spec.compoundBridgeNo===t.no;
          const isNext=!lhOn&&!!nextTy&&nextTy.no===t.no,going=isNext&&!!(p.ld&&p.ld[t.no]&&p.ld[t.no].st>0);
          const state=isNext?`<span class="tpgo">${going?'이어서 하기':'시작하기'} →</span>`:`<span>${st.tag?st.tag+' · ':''}${p.tyS[t.no]?`✓ ${p.tyS[t.no]}번 풀었어요`:tyDone(t.no)?'✓ 끝냈어요':'아직 안 풀었어요'}</span>`;
          return`<button type="button" class="tpc${isNext?' next':''}${tyDone(t.no)?' done':''}" data-no="${t.no}" title="${tbTxt(t.tb)}"><span class="tpn">유형 ${t.no}</span>${isBridge?'<span class="ct-comp-badge">🔗 자주 나오는 복합</span>':''}<b>${t.nm}</b>${late(t)&&!tyDone(t.no)?'':`<div class="d">${t.key}</div>`}<div class="s">${state}</div></button>`;
        }).join('')}</div>
      </div>`;
      $$('.tpc',body).forEach(b=>b.onclick=()=>{curNo=+b.dataset.no;wxOpen=false;wxStep=0;probSeed=typeof newSeed==='function'?newSeed():1;draw()});
      return;
    }
    const W=spec.worked&&spec.worked[curNo],T_=TL.find(t=>t.no===curNo)||{no:curNo,nm:''};
    if(typeof HG_LOC!=='undefined')HG_LOC.set({lesson:lid,track:2,tab:'steps',subtab:`유형 ${T_.no} · ${T_.nm}`,section:'',file:'js/02t-track-engine.js',fn:'renderT2Steps',tyNo:curNo,workedOpen:wxOpen,workedStep:wxStep});
    body.innerHTML=`
      <div class="tybar"><span class="tyn">유형 ${T_.no}</span><b>${T_.nm}</b><button type="button" class="btn tyback" id="t2Back">🔀 다른 유형 고르기</button></div>
      <div id="t2WxHost"></div>
      <div class="ct-card"><div class="ct-card-h"><h2>유형 ${T_.no} 문제 풀기</h2><button type="button" class="btn ghost" id="t2New">🔄 새 숫자 문제</button></div><div id="t2ProbHost"></div></div>`;

    const drawWx=()=>{
      const wxHost=$('#t2WxHost',body);
      if(!wxHost||!W)return;
      if(!wxOpen){
        wxHost.innerHTML=`<div class="ct-wx collapsed">
          <button type="button" class="ct-wx-toggle" id="t2WxToggle" aria-expanded="false">
            <span class="ct-wx-tag">👩‍🏫 선생님 대표 예제</span>
            <span class="ct-wx-sum">${W.nm} · 풀이 보기</span>
            <span class="ct-wx-chev">펼치기 ▾</span>
          </button>
        </div>`;
      }else{
        const stObj=W.steps[Math.min(wxStep,W.steps.length-1)];
        wxHost.innerHTML=`<div class="ct-wx open">
          <button type="button" class="ct-wx-toggle" id="t2WxToggle" aria-expanded="true">
            <span class="ct-wx-tag">👩‍🏫 선생님 대표 예제</span>
            <span class="ct-wx-sum">${W.nm}</span>
            <span class="ct-wx-chev">접기 ▴</span>
          </button>
          <div class="ct-wx-body">
            <p style="margin:8px 0 10px">${W.prob}</p>
            <div class="ct-stage">
              <div class="ct-fig" id="wxFig"></div>
              <div>
                <div class="ct-wx-steps">
                  ${W.steps.map((s,i)=>`<button type="button" class="ct-wx-step${i===wxStep?' on':''}" data-ws="${i}"><div class="ct-wx-step-top">${s.t}</div>${i<=wxStep?`<div class="ct-wx-step-body">${s.body}</div>`:'<small class="muted">눌러서 설명 보기</small>'}</button>`).join('')}
                </div>
                <div class="ct-pitfall">${W.pitfall}</div>
              </div>
            </div>
          </div>
        </div>`;
        mountTrackFig($('#wxFig',wxHost),W.fig?W.fig(stObj.hl,true):null,{interactive:true});
      }
      const tg=$('#t2WxToggle',wxHost);if(tg)tg.onclick=()=>{wxOpen=!wxOpen;if(typeof HG_LOC!=='undefined')HG_LOC.set({workedOpen:wxOpen,workedStep:wxStep});drawWx()};
      $$('[data-ws]',wxHost).forEach(b=>b.onclick=()=>{wxStep=+b.dataset.ws;if(typeof HG_LOC!=='undefined')HG_LOC.set({workedOpen:wxOpen,workedStep:wxStep});drawWx()});
    };

    const back=$('#t2Back',body);if(back)back.onclick=()=>{curNo=null;draw()};
    drawWx();
    const mountVar=()=>{
      const gKey=typeof tyKey==='function'?tyKey(lid,curNo):lid;
      const prob=typeof GEN==='object'&&GEN[gKey]?GEN[gKey](probSeed):null;
      if(!prob||typeof renderProblem!=='function')return;
      if(window.HG_LADDER&&HG_LADDER.mount($('#t2ProbHost',body),lid,spec,curNo,{p,seed:probSeed,TL,go:no=>{curNo=no;wxOpen=false;wxStep=0;probSeed=(probSeed+13)%99999+1;draw()}}))return;   /* [T101] 계단을 등록한 유형은 목표 문제 → 직행·계단 */
      renderProblem($('#t2ProbHost',body),prob,{mode:'steps',visual:true,rep:{lesson:lid,gen:gKey,seed:probSeed},onDone:({good,wrongs,mode,stepWrongs,revealed,box})=>{
        if(typeof logAttempt==='function')logAttempt({lesson:lid,kind:'steps',good,wrongs,mode,gen:gKey,seed:probSeed,ptype:prob.ptype,stepWrongs,revealed});
        if(good){
          p.steps=(Number(p.steps)||0)+1;p.tday=today();p.tyS[curNo]=(p.tyS[curNo]||0)+1;
          scheduleTypeRev(lid,curNo,wrongs>0);
          if(typeof save==='function')save();
          if(typeof award==='function')award(10,null,'유형 변형 문제를 풀었어요');
        }else if(typeof addReview==='function')addReview(gKey,probSeed,lid);
        if(window.HG_JUDGE&&HG_JUDGE.slip($('#t2ProbHost',body),lid,{revealed}))return;   /* [T211] 한 문제에서 정답 확인 2번이면 🌱 */
        const curPos=TL.findIndex(t=>t.no===curNo),nx=curPos>=0?TL[curPos+1]:null;
        const row=document.createElement('div');row.className='next-row';row.style.justifyContent='flex-start';
        row.innerHTML=`<button type="button" class="btn" id="t2More">같은 유형 하나 더</button>${nx?`<button type="button" class="btn primary" id="t2Next">유형 ${nx.no} →</button>`:`<a class="btn primary" href="#${lid}-practice">차시 마무리 하러 가기 →</a>`}`;
        box.appendChild(row);
        const mBtn=$('#t2More',row);if(mBtn)mBtn.onclick=()=>{probSeed=(probSeed+7)%99999+1;mountVar()};
        const nBtn=$('#t2Next',row);if(nBtn)nBtn.onclick=()=>{curNo=nx.no;wxOpen=false;wxStep=0;probSeed=(probSeed+13)%99999+1;draw()};
      }});
    };
    const nw=$('#t2New',body);if(nw)nw.onclick=()=>{probSeed=(probSeed+17)%99999+1;mountVar()};
    mountVar();
  };
  draw();
}

function renderAdaptivePractice(body,lid,cfg){
  const baseQueue=cfg.items.slice();
  let queue=baseQueue.slice(),idx=0,results=[],consecWrongKey=null,rescuedItem=null;

  const draw=()=>{
    if(rescuedItem){
      if(window.HG_JUDGE&&HG_JUDGE.rescue(body,lid,cfg,rescuedItem))return;   /* [T88] 도전 중이면 한걸음으로 돌아갈 길, 한걸음에서 거듭 막히면 🌱 */
      body.innerHTML=`<div class="ct-rescue"><h3>같은 유형을 2번 연속 틀렸어요</h3>
        <p>${rescuedItem.rescueDesc}</p>
        <div class="next-row" style="justify-content:flex-start">
          <button type="button" class="btn primary" id="goRescue">${rescuedItem.rescueBtn}</button>
          <button type="button" class="btn ghost" id="retryCheck">마무리 처음부터 다시</button>
        </div></div>`;
      const gb=$('#goRescue',body);if(gb)gb.onclick=()=>cfg.onRescue(rescuedItem);
      const rb=$('#retryCheck',body);if(rb)rb.onclick=()=>{queue=baseQueue.slice();idx=0;results=[];consecWrongKey=null;rescuedItem=null;draw()};
      return;
    }
    if(idx>=queue.length){cfg.onPass(body,results);return}

    const cur=queue[idx],prob=cur.makeProb(cur.seed),shownAt=Date.now();
    if(typeof HG_LOC!=='undefined')HG_LOC.set({lesson:lid,tab:'practice',subtab:'차시 마무리',section:'',file:'js/02t-track-engine.js',fn:'renderAdaptivePractice',schemaIdx:idx+1,schemaTotal:queue.length,schemaId:cur.key,tyNo:cur.tyNo||0,cid:cur.cid||''});
    body.innerHTML=`<div class="ct-chk-bar"><b>${cfg.title}</b><span>남은 문항 · ${idx+1} / ${queue.length}</span></div>
      ${cur.recheck?'<div class="ct-recheck">💡 단순 실수일 수 있어요! 같은 유형의 숫자만 바꾼 문제를 한 번 더 확인해요.</div>':''}
      <div class="ct-card" id="chkHost"></div>`;

    if(typeof renderProblem!=='function')return;
    renderProblem($('#chkHost',body),prob,{mode:'final',split:cur.split,visual:cfg.visual!==undefined?!!cfg.visual:true,rep:{lesson:lid,gen:cur.genKey,seed:cur.seed},onDone:({good,wrongs,usedSteps,mode,stepWrongs,revealed,box})=>{
      const ok=good&&wrongs===0,help=!!(cur.cid&&usedSteps);   /* [T240] 🌳 복합 문제는 쪼개서 풀면 '도움 받음'으로 따로 */
      if(cur.cid)t3Rec(lid,cur.cid,{good,wrongs,usedSteps});
      recordMetric(Date.now()-shownAt,ok?null:'prac_'+cur.key);
      if(typeof logAttempt==='function')logAttempt({lesson:lid,kind:'practice',good,wrongs,mode,gen:cur.genKey,seed:cur.seed,ptype:prob.ptype,stepWrongs,revealed,mixed:true});
      if(ok){
        consecWrongKey=null;
        if(window.HG_JUDGE)HG_JUDGE.slip(null,lid,{free:true,ok:true});   /* [T211] 연달아 틀린 수를 새로 세요 */
        results.push({key:cur.key,tyNo:cur.tyNo,label:cur.label,status:cur.recheck?'recovered':help?'help':'first'});
        const nb=document.createElement('button');nb.type='button';nb.className='btn primary';
        nb.textContent=idx+1<queue.length?'다음 문제 →':'마무리 결과 보기 →';
        nb.onclick=()=>{idx++;draw()};
        box.appendChild(nb);
      }else{
        if(cur.tyNo)scheduleTypeRev(lid,cur.tyNo,true,true);
        if(typeof addReview==='function')addReview(cur.genKey,cur.seed,lid);
        if(window.HG_JUDGE&&HG_JUDGE.slip(body,lid,{free:true,ok:false,revealed}))return;   /* [T211] 안내 없이 3번 연속 틀림 · 정답 확인 2번이면 🌱 */
        if(consecWrongKey===cur.key){rescuedItem=cur;draw();return}
        consecWrongKey=cur.key;
        queue.splice(idx+1,0,Object.assign({},cur,{seed:(cur.seed*17+31)%99999+1,recheck:true}));
        box.insertAdjacentHTML('afterbegin','<span style="flex-basis:100%;font-size:15px">숫자만 바꾼 같은 유형을 한 번 더 풀어요.</span>');
        const nb=document.createElement('button');nb.type='button';nb.className='btn primary';
        nb.textContent='확인 문제 풀기 →';
        nb.onclick=()=>{idx++;draw()};
        box.appendChild(nb);
      }
    }});
  };
  draw();
}

function renderT2Practice(body,lid,spec){
  const p=lesProg(lid),TL=orderedTypes(lid,spec);
  const L=(typeof LESSONS!=='undefined'&&LESSONS.find(x=>x.id===lid))||{title:lid};
  const r=typeof mulberry==='function'?mulberry((typeof newSeed==='function'?newSeed():101)):Math.random;
  let order=TL.map(t=>t.no);
  if(typeof shuffle==='function')order=shuffle(r,order);
  const items=order.map((no,k)=>{
    const t=TL.find(x=>x.no===no)||{nm:'유형 '+no};
    const gk=typeof tyKey==='function'?tyKey(lid,no):lid;
    return{
      key:'ty'+no,tyNo:no,label:`유형 ${no} · ${t.nm}`,genKey:gk,
      seed:Math.floor((typeof newSeed==='function'?newSeed():100)+k*19)%99999+1,
      makeProb:sd=>GEN[gk](sd),
      rescueDesc:`<b>유형 ${no} (${t.nm})</b>이 아직 헷갈리는 것 같아요. 선생님 대표 예제를 첫 줄부터 다시 보고 와요.`,
      rescueBtn:`유형 ${no} 선생님 대표 예제 보러 가기 →`
    };
  });
  if(window.HG_LADDER)HG_LADDER.practice(lid,spec,items);   /* [T101] 계단 유형은 목표 꼴로 + 그 개념이 아닌 문제 한 문제 */

  renderAdaptivePractice(body,lid,{
    title:`🌿 한걸음 차시 마무리 (${items.length>TL.length?`${items.length}문제`:`${TL.length}유형`} 섞어 풀기)`,
    items,
    visual:(L.unit||'solid')!=='solid',
    onRescue:it=>{renderT2Steps(body,lid,spec,it.tyNo,true)},
    onPass:(host,results)=>{
      p.tday=today();p.trackDone=Math.max(Number(p.trackDone)||0,2);
      p.concept=true;p.steps=Math.max(Number(p.steps)||0,1);
      p.prac=p.prac||{solved:0,streak:0,level:1,fails:0,retry:[]};
      p.prac.solved=Math.max(Number(p.prac.solved)||0,5);
      TL.forEach(t=>{
        const res=results.find(x=>x.tyNo===t.no);
        scheduleTypeRev(lid,t.no,res&&res.status!=='first',true);
      });
      if(typeof save==='function')save();
      if(window.HG_JUDGE)HG_JUDGE.t2Pass(lid,results);   /* [T88] 당일 기준을 채웠는지 기록 */
      if(typeof award==='function')award(15,lid+':t2','한걸음 차시 마무리를 통과했어요');
      const rows=results.map(x=>`<li>${x.status==='first'?'⭐ <b>한 번에 통과</b>':'✓ <b>실수 확인 후 통과</b>'} · ${x.label}</li>`).join('');
      host.innerHTML=`<div class="ct-card"><div class="feedback ok"><b>🌿 한걸음 차시 마무리 통과!</b><br>『${L.title}』을 마쳤어요! 내일 <b>[복습 추천]</b>에서 한 번 더 맞히면 오래 기억 ✓ 도장을 받아요.</div>
        <ul style="margin:12px 0;padding-left:20px;line-height:1.8">${rows}</ul>
        ${lessonCompleteCrossroadsHTML(lid,2)}</div>${bonusExploreHTML(lid)}`;
      bindLessonCrossroads(host,lid,2);
    }
  });
}

/* ── 6. 🌳 두걸음 렌더러 ── */
/* [T240] 복합 꼴마다 처음 푸는 문제만 단계 쪼개기, 둘째부터는 답 하나 + 작은 '쪼개서 풀기'(선생님 결정 2026-12-14).
   기록 DB[차시].t3c[꼴] = { s 처음 푼 날, n 푼 수, f 단계 없이 한 번에, h 도움 받음(쪼개서 풀기 · 단계로 푼 문제) } — 날을 넘겨도 남아요 */
const T3_SPLIT='쪼개서 풀기';
function t3Seen(lid,cid){const c=lesProg(lid).t3c;return!!(c&&typeof c==='object'&&c[cid]&&c[cid].s)}
/** 돌려주는 값: 'first' 단계 없이 한 번에 · 'help' 도움 받아 맞힘 · 'miss' */
function t3Rec(lid,cid,r){
  const lp=lesProg(lid);lp.t3c=lp.t3c&&typeof lp.t3c==='object'&&!Array.isArray(lp.t3c)?lp.t3c:{};
  const c=lp.t3c[cid]=lp.t3c[cid]&&typeof lp.t3c[cid]==='object'?lp.t3c[cid]:{};
  const d=typeof today==='function'?today():'';if(!c.s)c.s=d;
  c.n=(Number(c.n)||0)+1;
  const help=!!(r&&r.usedSteps),ok=!!(r&&r.good)&&!(Number(r.wrongs)>0);
  const k=ok&&!help?'first':r&&r.good&&help?'help':'miss';
  if(k==='first')c.f=(Number(c.f)||0)+1;if(help)c.h=(Number(c.h)||0)+1;
  if(typeof save==='function')save();
  return k;
}
function renderT3Concept(body,lid,spec){
  const list=spec.compoundList||[];
  body.innerHTML=`
    <div class="ct-pass-bar">
      <span>개념을 이미 알면 건너뛰어요.</span>
      <a class="btn primary" href="#${lid}-steps">복합 문제 연습 →</a>
    </div>
    <div class="cp-strat" style="margin-top:0">
      <h2>🌳 두걸음 핵심 전략 · 복합 문제 쪼개기</h2>
      <div class="cp-strat-cards">
        ${list.map((c,i)=>`<div class="cp-scard"><span class="cp-sbadge">복합 ${i+1}</span><b>${String(c.nm).replace(/^복합\s*[0-9]+\s*·\s*/,'')}</b><small>${c.sub}</small></div>`).join('')}
      </div>
    </div>
    <div class="next-row"><a class="btn primary" href="#${lid}-practice">차시 마무리로 →</a></div>
    ${bonusExploreHTML(lid)}`;
}

function renderT3Steps(body,lid,spec,initialCid){
  const list=spec.compoundList||[],TL=(typeof PTYPES==='object'&&PTYPES[lid])||[];
  const tyLabels=TL.map(t=>`유형 ${t.no} · ${t.nm}`);
  /* [T23] 복합 문제는 푸는 길이 여러 가지라 '어느 두 유형?' 고르기는 모든 차시에서 빼요(선생님 결정).
     다시 켜려면 차시 스펙에 comboPick:true. 대신 위에 접을 수 있는 '핵심 유형' 대표 문제 그림을 보여 줘요 */
  const noPick=spec.comboPick!==true;
  const WK=spec.worked?Object.values(spec.worked).filter(w=>w&&w.nm).sort((a,b)=>a.no-b.no):[];
  const keyTypesHTML=()=>WK.length?`<details class="ct-keyty"><summary>📌 이번 차시의 핵심 유형이에요 <small>(${WK.length}가지 · 눌러서 펼치기)</small></summary>
      <div class="ct-keyty-grid">${WK.map(w=>{
        const how=Array.isArray(w.steps)&&w.steps.length?w.steps.map(st=>String(st.t||'').replace(/^[①-⑳]\s*/,'')).filter(Boolean).join(' → '):'';
        return`<div class="ct-keyty-card"><b>유형 ${w.no} · ${w.nm}</b><div class="ct-keyty-fig" data-kt="${w.no}"></div><p>${w.prob||''}</p>${how?`<div class="ct-keyty-how">💡 ${how}</div>`:''}</div>`}).join('')}</div></details>`:'';
  let cid=initialCid||(list[0]&&list[0].id),seed=typeof newSeed==='function'?newSeed():11,picked=new Set(),unlocked=noPick,shownAt=Date.now();

  const draw=()=>{
    const gen=spec.genCompound&&spec.genCompound[cid];
    if(!gen){body.innerHTML='';return}
    const prob=gen(seed),wantSet=new Set(prob.combo),seen=t3Seen(lid,cid);shownAt=Date.now();
    if(typeof HG_LOC!=='undefined')HG_LOC.set({lesson:lid,track:3,tab:'steps',subtab:'복합 유형 도전',section:'',file:'js/02t-track-engine.js',fn:'renderT3Steps',cid,unlocked,rapidSeed:seed,prob:unlocked?null:{lesson:lid,gen:'compound_'+cid,seed,ptype:prob.ptype,mode:'preview',step:0,totalSteps:prob.steps.length,title:prob.title}});
    body.innerHTML=`<div class="ct-card">
      <div class="ct-card-h"><h2>${seen?'복합 문제':'복합 문제 쪼개서 풀기'}</h2>
        <div class="ct-hit-row" style="margin:0">${list.map(x=>`<button type="button" class="chip${x.id===cid?' on':''}" data-cid="${x.id}">${x.nm}</button>`).join('')}</div>
      </div>
      ${keyTypesHTML()}
      ${noPick?'':`<div class="ct-combo">
        <b>1단계 · 이 문제는 기본 유형 중 <u>어느 두 가지</u>를 합쳐 놓았나요? (2개 고르기)</b>
        <div class="ct-combo-chips">${tyLabels.map((lb,i)=>`<button type="button" class="ct-hit${picked.has(i+1)?' sel':''}" data-ty="${i+1}" ${unlocked?'disabled':''}>${lb}</button>`).join('')}</div>
        <div id="cStep1Msg">${unlocked?`<div class="feedback ok">✓ 딱 맞혔어요! ${prob.comboWhy}</div>`:''}</div>
      </div>`}
      <div id="cProbHost"></div>
    </div>`;
    WK.forEach(w=>{
      const elKt=$(`.ct-keyty-fig[data-kt="${w.no}"]`,body);
      if(!elKt)return;
      let f=null;try{f=w.fig?w.fig((w.steps&&w.steps[0]&&w.steps[0].hl)||[],false):null}catch(e){}
      mountTrackFig(elKt,f,{interactive:false,compact:true});
    });
    const detKt=$('.ct-keyty',body);
    if(detKt&&detKt.addEventListener)detKt.addEventListener('toggle',()=>{if(detKt.open&&typeof VIEWERS!=='undefined')VIEWERS.forEach(v=>{if(detKt.contains&&detKt.contains(v.cv)){v._resize();v.dirty=true}})});

    $$('[data-cid]',body).forEach(b=>b.onclick=()=>{cid=b.dataset.cid;seed=(seed+9)%99999+1;picked=new Set();unlocked=noPick;draw()});
    $$('[data-ty]',body).forEach(b=>b.onclick=()=>{
      const k=+b.dataset.ty;
      if(picked.has(k))picked.delete(k);else{if(picked.size>=2){const first=[...picked][0];picked.delete(first)}picked.add(k)}
      if(picked.size===2){
        const ok=[...picked].every(x=>wantSet.has(x));
        recordMetric(Date.now()-shownAt,ok?null:'combo_pick');
        if(ok){unlocked=true;draw();return}
        const m=$('#cStep1Msg',body);if(m)m.innerHTML='<div class="ct-cool" style="margin-top:6px">문제에서 <b>주어진 것</b>과 <b>구할 것</b>을 하나씩 보고 다시 2개를 골라 봐요.</div>';
        $$('[data-ty]',body).forEach(x=>x.classList.toggle('sel',picked.has(+x.dataset.ty)));
      }else{
        $$('[data-ty]',body).forEach(x=>x.classList.toggle('sel',picked.has(+x.dataset.ty)));
      }
    });

    if(!unlocked){
      const figRes=prob.fig&&prob.fig.svg?prob.fig.svg(true,0):prob.fig;
      $('#cProbHost',body).innerHTML=`<div class="${figRes?'ct-stage':''}">${figRes?'<div class="ct-fig" id="cPreFig"></div>':''}<div><p style="margin-top:0">${prob.title}</p><p class="muted">먼저 위에서 이 문제에 합쳐진 유형 2개를 고르면 풀이 칸이 열려요.</p></div></div>`;
      if(figRes)mountTrackFig($('#cPreFig',body),figRes,{interactive:true});
    }else if(typeof renderProblem==='function'){
      renderProblem($('#cProbHost',body),prob,{mode:seen?'final':'steps',split:T3_SPLIT,visual:true,rep:{lesson:lid,gen:prob.ptype,seed},onDone:({good,wrongs,usedSteps,box})=>{
        const k=t3Rec(lid,cid,{good,wrongs,usedSteps});
        if(good){const lp=lesProg(lid);lp.t3Steps=(Number(lp.t3Steps)||0)+1;lp.tday=typeof today==='function'?today():'';if(typeof save==='function')save()}
        if(good&&typeof award==='function')award(8,null,k==='first'&&seen?'복합 문제를 쪼개지 않고 풀었어요':'복합 문제를 단계별로 쪼개서 풀었어요');
        const row=document.createElement('div');row.className='next-row';row.style.justifyContent='flex-start';
        row.innerHTML=`<button type="button" class="btn primary" id="cMore">새 숫자로 한 번 더</button><a class="btn ghost" href="#${lid}-practice">실전 차시 마무리 →</a>`;
        box.appendChild(row);
        const cm=$('#cMore',row);if(cm)cm.onclick=()=>{seed=(seed+23)%99999+1;picked=new Set();unlocked=noPick;draw()};
      }});
    }
  };
  draw();
}

function renderT3Practice(body,lid,spec){
  const p=lesProg(lid),TL=(typeof PTYPES==='object'&&PTYPES[lid])||[];
  const baseSd=typeof newSeed==='function'?newSeed():201;
  const baseNos=TL.slice(0,4).map(t=>t.no);
  const cids=(spec.t3PracticeCids||(spec.compoundList||[]).slice(0,2).map(x=>x.id));
  const items=baseNos.map((no,k)=>{
    const t=TL.find(x=>x.no===no)||{nm:'유형 '+no};
    const gk=typeof tyKey==='function'?tyKey(lid,no):lid;
    return{key:'ty'+no,tyNo:no,label:`기본 · 유형 ${no} (${t.nm})`,genKey:gk,seed:baseSd+k*13,makeProb:sd=>GEN[gk](sd),
      rescueDesc:`기본 <b>유형 ${no} (${t.nm})</b>을 두 번 연속 틀렸어요. 대표 예제를 보고 기본 틀을 다시 잡고 가요.`,rescueBtn:`유형 ${no} 대표 예제 보기 →`};
  }).concat(cids.map((cid,k)=>{
    const cInfo=(spec.compoundList||[]).find(x=>x.id===cid)||{nm:cid};
    return{key:cid,cid,split:T3_SPLIT,label:cInfo.nm,genKey:`${lid}:${cid.toLowerCase()}`,seed:baseSd+51+k*23,makeProb:sd=>spec.genCompound[cid](sd),
      rescueDesc:`<b>${cInfo.nm}</b>을 두 번 연속 틀렸어요. 복합 문제 쪼개서 풀기에서 단계를 먼저 나눠 보아요.`,rescueBtn:`${cInfo.nm} 쪼개서 연습하기 →`};
  }));

  const L=(typeof LESSONS!=='undefined'&&LESSONS.find(x=>x.id===lid))||{title:lid};
  renderAdaptivePractice(body,lid,{
    title:`🌳 두걸음 실전 차시 마무리 (기본 ${baseNos.length} + 복합 ${cids.length})`,
    items,
    visual:(L.unit||'solid')!=='solid',
    onRescue:it=>{if(it.cid)renderT3Steps(body,lid,spec,it.cid);else renderT2Steps(body,lid,spec,it.tyNo,true)},
    onPass:(host,results)=>{
      p.tday=today();p.trackDone=3;p.concept=true;p.steps=Math.max(Number(p.steps)||0,1);
      p.prac=p.prac||{solved:0,streak:0,level:1,fails:0,retry:[]};
      p.prac.solved=Math.max(Number(p.prac.solved)||0,5);
      TL.forEach(t=>{
        const res=results.find(x=>x.tyNo===t.no);
        scheduleTypeRev(lid,t.no,res&&res.status!=='first',true);
      });
      if(typeof save==='function')save();
      if(typeof award==='function')award(15,lid+':t3','두걸음 실전 차시 마무리를 통과했어요');

      const metaOpts=spec.t3MetaOpts||['풀이 순서 잡기','조건 파악·식 세우기','계산 실수','없음'];
      host.innerHTML=`<div class="ct-card"><div class="feedback ok"><b>🌳 두걸음 실전 차시 마무리 통과!</b><br>기본 유형과 복합 유형 ${cids.length}가지를 모두 해결했어요.</div>
        <ul style="margin:12px 0;padding-left:20px;line-height:1.8">${results.map(x=>`<li>${x.status==='first'?'⭐ <b>한 번에 통과</b>':x.status==='help'?'🧩 <b>쪼개서 풀어 통과</b>':'✓ <b>재확인 통과</b>'} · ${x.label}</li>`).join('')}</ul>
        <div class="ct-meta"><b>1초 체크 · 오늘 풀면서 가장 헷갈렸던 부분은?</b>
          <div class="ct-meta-row" id="t3Meta">${metaOpts.map(m=>`<button type="button" class="chip" data-m="${m}">${m}</button>`).join('')}</div>
          <small class="muted" id="t3MetaDone">기록해 두면 다음에 꼭 맞는 연습을 고르는 데 도움이 돼요.</small>
        </div>
        ${lessonCompleteCrossroadsHTML(lid,3)}
      </div>${bonusExploreHTML(lid)}`;
      bindLessonCrossroads(host,lid,3);
      $$('#t3Meta .chip',host).forEach(b=>b.onclick=()=>{
        p.metaLog=Array.isArray(p.metaLog)?p.metaLog:[];
        p.metaLog.push({tag:b.dataset.m,d:typeof today==='function'?today():''});
        if(p.metaLog.length>20)p.metaLog=p.metaLog.slice(-20);
        if(typeof save==='function')save();
        $$('#t3Meta .chip',host).forEach(x=>x.classList.toggle('on',x===b));
        const md=$('#t3MetaDone',host);if(md)md.textContent=`기록했어요: ${b.dataset.m}`;
      });
    }
  });
}

/* ── 7. 통합 차시 본체 렌더러 ── */
function bonusExploreHTML(lid){
  if(typeof EXPLORE!=='object'||!EXPLORE[lid])return'';
  return`<div class="ct-bonus-explore"><div><b>🔬 더 알아보기 (선택 탐구)</b><small>도형을 돌리고 펼쳐 보는 활동이에요.</small></div><a class="btn ghost" href="#${lid}-explore">탐구 활동 해 보기 →</a></div>`;
}

function viewTrackLesson(id,tab){
  const spec=SPECS[id];
  if(!spec)return;
  const L=(typeof LESSONS!=='undefined'&&LESSONS.find(l=>l.id===id))||{id,no:1,title:id,tb:'',unit:'solid'};
  const p=lesProg(id),TL=(typeof PTYPES==='object'&&PTYPES[id])||[];
  if(typeof crumbs!=='undefined'&&crumbs){
    crumbs.innerHTML=`<span class="sep">›</span><a href="#unit-${L.unit||'solid'}">${typeof unitOf==='function'?unitOf(L.unit||'solid').name:'단원'}</a><span class="sep">›</span><span>${L.title}</span>`;
  }

  if(tab==='explore'&&typeof EXPLORE==='object'&&EXPLORE[id]){
    app.innerHTML=`<div class="ct-head"><div class="ct-head-top"><span class="ct-brand-tag">📘 교과서 · ${L.no}차시</span><a class="btn ghost" href="#${id}">← ${L.no}차시로 돌아가기</a></div><div class="ct-title-row"><h1>${L.title} · 더 알아보기</h1></div></div><div id="tabBody"></div>`;
    EXPLORE[id]($('#tabBody',app));
    p.explore=true;if(typeof save==='function')save();
    return;
  }

  const tr=curTrack(id);
  const explicitTab=typeof location==='object'&&new RegExp(`^#${id}-(concept|steps|practice)$`).test(location.hash||'');
  let activeTab=(tab==='concept'||tab==='steps'||tab==='practice')?tab:'concept';
  if(!explicitTab&&tr===1&&spec.kind==='concept'&&!p.t1SchemaDone)activeTab='steps';

  /* [T227] 선생님 2026-12-12: 🌱 탭은 공부 순서대로 한 줄 — 구별하기 · 개념 보기 · 따라 풀기 · 차시 마무리(주소는 구별하기 · 따라 풀기 모두 #차시-steps, sub로 갈라요) */
  const hasS=(spec.schemaQs||[]).length>0||!!spec.schemaRapid,hasG=(spec.firstGuide||[]).length>0;
  const T1S=hasS||!hasG?{id:'steps',sub:'schema',t:'구별하기',s:''}:null,T1G=hasG?{id:'steps',sub:'guide',t:'따라 풀기',s:''}:null,T1C={id:'concept',t:'개념 보기',s:''},T1P={id:'practice',t:'차시 마무리',s:''};
  const trackInfos=[{k:1,ic:'🌱',nm:'첫걸음'},{k:2,ic:'🌿',nm:'한걸음'},{k:3,ic:'🌳',nm:'두걸음'}];
  const tabDefs=tr===1
    ?(spec.kind==='concept'
      ?[T1S,T1C,T1G,T1P]
      :[T1C,T1S,T1G,T1P]).filter(Boolean)
    :[
      {id:'concept',t:'개념 보기',s:tr===3?'선택 · 헷갈리기 쉬운 점 정리':'선택 · 부엉 쌤 그림극 & 표'},
      {id:'steps',t:'유형 익히기',s:tr===3?'복합 문제 풀기':'대표 예제 + 비슷한 문제'},
      {id:'practice',t:'차시 마무리',s:tr===3?'기본 + 복합 문제 섞어 풀기':'유형 섞어 풀기'}
    ];

  const doneMap=window.lessonProgressInfo(id).tabs;
  /* [T227] 선생님 위치 보고 2026-12-14: 🌿 · 🌳에서 #차시로 들어오면 첫 화면은 그림극이 아니라 '지금 할 일' 탭(개념 보기는 '선택'이라 탭을 눌러서만). 지금 할 일 상자도 개념 보기를 권하지 않아요 */
  const lhDone=tr>=2?Object.assign({},doneMap,{concept:true}):doneMap;
  if(!explicitTab&&tr>=2&&activeTab==='concept'){const n=window.HG_LHOME?HG_LHOME.next({tr,tabDefs,doneMap:lhDone,TL,p}):null;activeTab=n&&!n.done&&n.tab?n.tab:'steps'}

  const stampRow=TL.length&&activeTab!=='steps'&&TL.some(t=>typeStampState(id,t.no).cls)?`<div class="ct-stamps" aria-label="유형 오래 기억 도장판"><span class="ct-stamp-lbl">도장판</span>${TL.map(t=>{
    const st=typeStampState(id,t.no);
    return`<span class="ct-stamp ${st.cls}" title="${st.title}">유형 ${t.no}${st.tag?' · '+st.tag:''}</span>`;
  }).join('')}</div>`:'';

  app.innerHTML=`
    <div class="ct-head">
      <div class="ct-head-top">
        <span class="ct-brand-tag">${L.no}차시</span>
        <div class="ct-tr-pills" role="group" aria-label="걸음 고르기">
          ${trackInfos.map(t=>`<button type="button" class="ct-tr-pill${t.k===tr?' on':''}" data-track="${t.k}" title="${t.nm}" aria-label="${t.nm}" aria-pressed="${t.k===tr}"${window.HG_JUDGE&&HG_JUDGE.locked(id,t.k)?' aria-disabled="true"':''}>${window.HG_JUDGE&&HG_JUDGE.locked(id,t.k)?'🔒':t.ic}<span class="ct-tr-nm">${t.nm}</span></button>`).join('')}
        </div>
      </div>
      <div class="ct-title-row"><h1>${L.title}</h1></div>
      ${stampRow}
    </div>
    ${window.HG_LHOME?HG_LHOME.card({id,L,tr,tabDefs,doneMap:lhDone,TL,p,explicitTab,activeTab}):''}
    <div class="ct-tabs" role="tablist">
      ${tabDefs.map((t,i)=>{const dn=t.sub==='schema'?!!p.t1SchemaDone:t.sub==='guide'?t1GuideAllDone(id,spec):doneMap[t.id],on=t.id===activeTab&&!t.sub;return`<button type="button" role="tab" class="ct-tab${on?' on':''}${dn?' done':''}" data-tab="${t.id}"${t.sub?` data-sub="${t.sub}"`:''} aria-selected="${on}"><span class="ct-tab-num">${dn&&!on?'✓':i+1}</span><span class="ct-tab-lbl"><b>${t.t}</b><small>${t.s}</small></span>${t.rec?`<span class="ct-rec-badge">${t.rec}</span>`:''}</button>`}).join('')}
    </div>
    <div id="ctBody"></div>`;

  if(window.HG_LHOME)HG_LHOME.bind(app,id);   /* [T114] 지금 할 일 */
  $$('.ct-tr-pill',app).forEach(b=>b.onclick=()=>{if(window.HG_JUDGE&&HG_JUDGE.pill(id,+b.dataset.track,$('#ctBody',app)))return;setTrack(id,+b.dataset.track);viewTrackLesson(id,activeTab)});   /* [T88] 🌳는 문이 열린 학생만 */
  $$('.ct-tab',app).forEach(b=>b.onclick=()=>{
    const nxt=b.dataset.tab;
    if(b.dataset.sub){t1Want=b.dataset.sub;if(typeof location==='object'&&location.hash==='#'+id+'-steps'){
      const W=/** @type {any} */(window),cur=$('.ct-tab[data-sub].on',app),prev=cur&&cur.dataset.sub;   /* 구별하기 ↔ 따라 풀기는 주소가 같아요 → 휴대폰 뒤로 가기는 앞 칸으로(홈으로 나가지 않게) */
      if(prev&&prev!==b.dataset.sub&&typeof W.subEnter==='function')W.subEnter(()=>{t1Want=prev;viewTrackLesson(id,'steps')});
      viewTrackLesson(id,'steps');return}}
    if(typeof location==='object'&&typeof window!=='undefined'&&window.location)location.hash=`${id}-${nxt}`;
    else viewTrackLesson(id,nxt);
  });

  if(typeof DB==='object'&&DB){DB._last={id,tab:activeTab};if(typeof save==='function')save()}
  if(typeof HG_LOC!=='undefined')HG_LOC.set({lesson:id,track:tr,tab:activeTab,subtab:'',section:'',file:'js/02t-track-engine.js',fn:'viewTrackLesson',owlScene:0,rapidIdx:0,schemaId:'',guideId:'',tyNo:0,cid:'',inSolo:false,prob:null});
  const body=$('#ctBody',app);
  if(window.HG_PLACE)HG_PLACE.offer(id,app,body);   /* [T99] 처음 배치: 걸음을 정한 적 없는 차시면 출발점 찾기 카드 */
  /* [T227] 선생님 2026-12-12: 구별하기부터 하는 차시에 처음 들어오면 문제만 보이는 집중 화면으로(답 단추가 첫 화면에). 주소만 #차시-steps로 바꿔요(출발점 찾기 카드가 뜰 땐 그대로) */
  if(!explicitTab&&tr===1&&activeTab==='steps'&&typeof history==='object'&&history.replaceState&&typeof location==='object'&&location.hash==='#'+id&&!$('#plOffer',app)){try{history.replaceState(null,'','#'+id+'-steps')}catch(e){}}
  if(tr===1){
    if(activeTab==='steps')renderT1Steps(body,id,spec);
    else if(activeTab==='concept')renderT1Concept(body,id,spec);
    else renderT1Practice(body,id,spec);
  }else if(tr===2){
    if(activeTab==='concept')renderT2Concept(body,id,spec);
    else if(activeTab==='steps')renderT2Steps(body,id,spec);
    else renderT2Practice(body,id,spec);
  }else{
    if(activeTab==='concept')renderT3Concept(body,id,spec);
    else if(activeTab==='steps')renderT3Steps(body,id,spec);
    else renderT3Practice(body,id,spec);
  }
  if(activeTab==='concept'&&window.HG_DEEP)HG_DEEP.entry(body,id);   /* [T140] 개념 자세히 배우기 문 */
}

/* ── 8. [복습 추천] 실행 화면 (#dailyrev) ── */
window.viewDailyRev=function(){
  if(typeof crumbs!=='undefined'&&crumbs)crumbs.innerHTML=`<span class="sep">›</span><span>복습 추천</span>`;
  const queue=buildDailyRevQueue();
  if(!queue.length){
    app.innerHTML=`<div class="ct-card"><div class="feedback ok"><b>오늘의 [복습 추천]을 모두 마쳤어요!</b><br>유형을 익힌 다음 날 한 번 더 맞히면 오래 기억 ✓ 도장을 받아요. 하루에 많아야 5문제예요.</div><div class="next-row" style="justify-content:flex-start"><a class="btn primary" href="#home">처음 화면으로</a></div></div>`;
    return;
  }
  let idx=0;
  const typeOutcomes={};

  const finish=()=>{
    const d=typeof today==='function'?today():'';
    const promoted=[],missed=[];
    Object.values(typeOutcomes).forEach(o=>{
      const before=revRec(o.lid,o.tyNo);o.wasRe=!!(before&&before.re);o.wasOk=!!(before&&before.ok);
      submitDailyRevType(o.lid,o.tyNo,o.allGood,d);
      if(o.allGood)promoted.push(o);
      else missed.push(o);
    });
    if(typeof DB==='object'&&DB){DB._drevDone=d;if(typeof save==='function')save()}
    if(typeof award==='function')award(2,'drev:'+d,'오늘의 복습 추천을 완료했어요');
    app.innerHTML=`<div class="ct-card">
      <div class="feedback ok"><b>📅 오늘의 [복습 추천] 완료!</b> ${promoted.length?`${promoted.length}개 유형에 <b>오래 기억 ✓</b> 도장이 찍혔어요!`:''}</div>
      <ul style="margin:12px 0;padding-left:20px;line-height:1.8">
        ${promoted.map(o=>`<li>✅ <b>${o.wasRe?'다시 확인 뗐어요':'오래 기억 ✓'}</b> · ${o.L.no}차시 ${o.L.title} · 유형 ${o.tyNo} (${o.T.nm})</li>`).join('')}
        ${missed.map(o=>`<li>🔁 <b>${o.wasOk?'다시 확인 · 내일 한 번 더':'내일 한 번 더'}</b> · ${o.L.no}차시 ${o.L.title} · 유형 ${o.tyNo} (${o.T.nm})</li>`).join('')}
      </ul>
      ${missed.length?`<div class="ct-wx open" style="margin-top:10px"><div class="ct-wx-body" style="padding-top:12px"><b>👩‍🏫 헷갈린 유형 핵심 요약:</b> ${missed[0].T.key}</div></div>`:''}
      <div class="next-row" style="justify-content:flex-start"><a class="btn primary" href="#home">처음 화면으로</a></div>
    </div>`;
  };

  const draw=()=>{
    if(idx>=queue.length){finish();return}
    const item=queue[idx],prob=GEN[item.genKey](item.seed);
    if(typeof HG_LOC!=='undefined')HG_LOC.set({lesson:item.lid,file:'js/02t-track-engine.js',fn:'viewDailyRev',section:'복습 추천',tyNo:item.tyNo,schemaIdx:idx+1,schemaTotal:queue.length});
    prob.title=`<span class="rv-from">${item.L.no}차시 ${item.L.title} · 유형 ${item.tyNo} (${item.T.nm})</span><br>`+stripTB(prob.title);
    app.innerHTML=`<div class="ct-chk-bar"><b>📅 [복습 추천] 어제 익힌 유형 다시 보기</b><span>문제 ${idx+1} / ${queue.length}</span></div><div class="ct-card" id="drevHost"></div>`;
    renderProblem($('#drevHost',app),prob,{mode:'final',visual:true,rep:{lesson:item.lid,gen:item.genKey,seed:item.seed},onDone:({good,wrongs,mode,stepWrongs,revealed,box})=>{
      const ok=good&&wrongs===0,k=item.lid+'|'+item.tyNo;
      if(!typeOutcomes[k])typeOutcomes[k]={lid:item.lid,tyNo:item.tyNo,L:item.L,T:item.T,allGood:true};
      if(!ok)typeOutcomes[k].allGood=false;
      if(typeof logAttempt==='function')logAttempt({lesson:item.lid,kind:'review',good,wrongs,mode,gen:item.genKey,seed:item.seed,ptype:prob.ptype,stepWrongs,revealed});
      box.insertAdjacentHTML('afterbegin',`<span style="flex-basis:100%">${ok?'⭐ '+(window.HG_HABIT?HG_HABIT.line('again'):'한 번에 통과!'):'💡 내일 같은 유형을 한 번 더 보여 드릴게요.'}</span>`);
      const nb=document.createElement('button');nb.type='button';nb.className='btn primary';
      nb.textContent=idx+1<queue.length?'다음 복습 문제 →':'결과 확인하기 →';
      nb.onclick=()=>{idx++;draw()};
      box.appendChild(nb);
    }});
  };
  draw();
};

/* ── 9. 나선형 단일 걸음 진도표 · 갈림길 · 홈 배너 · 오늘의 길잡이 · viewLesson 후킹 ── */
const TRACK_IC=['','🌱','🌿','🌳'];
const TRACK_NM={1:'🌱 첫걸음',2:'🌿 한걸음',3:'🌳 두걸음'};
const PROG_STEP_DEFS=[['concept','개념'],['steps','유형'],['practice','마무리']];
const PROG_STEP_FULL=['개념 보기','유형 익히기','차시 마무리'];
const PROG_LEGEND_HTML='<div class="ct-prog-legend" id="ctProgLegend"><span><b>진도표 보는 법</b></span><span><i class="ct-leg-dot on"></i>완료 <i class="ct-leg-dot"></i>아직 (개념 → 유형 → 마무리)</span><span class="ct-leg-sep">·</span><span>걸음 완료: <b>🌱</b> 첫걸음 · <b>🌿</b> 한걸음 · <b>🌳</b> 두걸음</span></div>';

function unitLessons(u){
  if(typeof LESSONS==='undefined'||!Array.isArray(LESSONS))return[];
  return LESSONS.filter(l=>l.ready&&!l.hidden&&(l.unit||'solid')===u).slice().sort((a,b)=>a.no-b.no);
}
function isUnitCompleteAt(u,tr,dbObj){
  const list=unitLessons(u);
  return list.length>0&&list.every(l=>window.lessonProgressInfo(l.id,dbObj,tr).isDone);
}
function nextLessonInUnit(lid,tr){
  const L=(typeof LESSONS!=='undefined'&&Array.isArray(LESSONS))?LESSONS.find(x=>x.id===lid):null;
  const u=(L&&L.unit)||'solid',list=unitLessons(u),i=list.findIndex(x=>x.id===lid);
  return list.slice(i+1).find(x=>!window.lessonProgressInfo(x.id,DB,tr).isDone)
    ||list.find(x=>x.id!==lid&&!window.lessonProgressInfo(x.id,DB,tr).isDone)
    ||(i>=0&&list[i+1]?list[i+1]:null);
}
function nextOpenUnit(u){
  const us=typeof HOME_UNITS==='function'?HOME_UNITS():[];
  const i=us.indexOf(u);
  return us.slice(i+1).find(x=>!isUnitCompleteAt(x,unitActiveTrack(x)))
    ||us.find(x=>x!==u&&!isUnitCompleteAt(x,unitActiveTrack(x)))
    ||(i>=0&&us[i+1]?us[i+1]:null);
}
function promoteUnitTrack(u,nextTr){
  if(!(nextTr>=1&&nextTr<=3))return;
  if(window.HG_JUDGE&&!HG_JUDGE.canUnit(u,nextTr))return;   /* [T88] 단원 🌳도 수행 증거가 있어야 */
  if(typeof DB==='object'&&DB){DB._unitTrack=DB._unitTrack||{};DB._unitTrack[u]=nextTr}
  const list=unitLessons(u);
  list.forEach(l=>{const lp=lesProg(l.id);lp.track=nextTr});
  if(typeof save==='function')save();
  const I=typeof unitOf==='function'?unitOf(u):{name:u};
  if(typeof toast==='function')toast(`${TRACK_NM[nextTr]}으로 올렸어요! 『${I.name}』 1차시부터 도전해 봐요.`);
  const nx=list.find(l=>!window.lessonProgressInfo(l.id,DB,nextTr).isDone)||list[0];
  if(!nx)return;
  const tgtTab=nextTr>=2?'steps':'concept';
  if(typeof location==='object'){
    const h='#'+nx.id+'-'+tgtTab;
    if(location.hash===h)viewTrackLesson(nx.id,tgtTab);
    else location.hash=h;
  }else{
    viewTrackLesson(nx.id,tgtTab);
  }
}
function lessonCompleteCrossroadsHTML(lid,finishedTrack){
  const L=(typeof LESSONS!=='undefined'&&Array.isArray(LESSONS)&&LESSONS.find(x=>x.id===lid))||{id:lid,no:1,title:lid,unit:'solid'};
  const u=L.unit||'solid',I=typeof unitOf==='function'?unitOf(u):{name:u},uList=unitLessons(u);
  const unitDone=isUnitCompleteAt(u,finishedTrack);
  const nextTr=finishedTrack<3?finishedTrack+1:0;
  const nxtU=nextOpenUnit(u);
  const upOk=!nextTr||!window.HG_JUDGE||HG_JUDGE.canUnit(u,nextTr);   /* [T88] */
  if(unitDone){
    return`<div class="ct-crossroads unit-done">
      <div class="ct-cr-txt">
        <b>🏆 『${I.name}』 ${TRACK_NM[finishedTrack]} 완주! (${uList.length}/${uList.length}차시 완료)</b>
        <span>${nextTr&&!upOk?'이 단원의 차시를 모두 마쳤어요.':nextTr?'이번 단원 학습 내용이 쉬웠나요? 쉬웠다면 다음 걸음에 도전해 봐요!':'가장 깊은 걸음인 🌳 두걸음까지 모두 마쳤어요.'}</span>
      </div>
      <div class="next-row" style="justify-content:flex-start;margin-top:10px">
        ${nextTr&&upOk?`<button type="button" class="btn primary" id="crUpUnit">쉬웠어요 · ${TRACK_NM[nextTr]}으로 올라가기 →</button>`:''}
        ${nxtU?`<a class="btn ${nextTr&&upOk?'ghost':'primary'}" href="#unit-${nxtU}">다음 단원 · ${unitOf(nxtU).name} 가기 →</a>`:''}
        <a class="btn ghost" href="#home">처음 화면으로</a>
      </div>
    </div>`;
  }
  const nxtL=nextLessonInUnit(lid,finishedTrack);
  return`<div class="next-row" style="justify-content:flex-start">
      ${nxtL?`<button type="button" class="btn primary" id="crNextLesson">다음 차시 · ${nxtL.no}차시 ${nxtL.title} (${TRACK_NM[finishedTrack]}) →</button>`:''}
      <a class="btn ghost" href="#home">처음 화면으로</a>
    </div>
    ${nextTr&&(!window.HG_JUDGE||HG_JUDGE.canChallenge(lid,finishedTrack))?`<div class="ct-crossroads">
      <div class="ct-cr-txt">
        <b>${finishedTrack===2&&window.HG_JUDGE?'🌳 두걸음 문이 열렸어요':'이번 학습 내용이 쉬웠나요?'}</b>
        <span>${finishedTrack===2&&window.HG_JUDGE?`한 문제 맛보기부터 해 봐요. (안 해도 ${L.no}차시는 이미 완료예요)`:`쉬웠다면 다음 걸음에 도전해 봐요! (안 해도 ${L.no}차시는 이미 완료예요)`}</span>
      </div>
      <button type="button" class="btn ct-cr-up t${nextTr}" id="crUpLesson">${TRACK_NM[nextTr]} 도전해 보기 →</button>
    </div>`:''}`;
}
function bindLessonCrossroads(host,lid,finishedTrack){
  if(!host)return;
  const L=(typeof LESSONS!=='undefined'&&Array.isArray(LESSONS)&&LESSONS.find(x=>x.id===lid))||{id:lid,no:1,title:lid,unit:'solid'};
  const u=L.unit||'solid',nextTr=finishedTrack<3?finishedTrack+1:0;
  const uBtn=$('#crUpUnit',host);
  if(uBtn&&nextTr)uBtn.onclick=()=>promoteUnitTrack(u,nextTr);
  const nBtn=$('#crNextLesson',host);
  if(nBtn){
    const nxtL=nextLessonInUnit(lid,finishedTrack);
    if(nxtL)nBtn.onclick=()=>{
      setTrack(nxtL.id,finishedTrack);
      const h='#'+nxtL.id;
      if(typeof location==='object'){if(location.hash===h)viewTrackLesson(nxtL.id);else location.hash=h}
      else viewTrackLesson(nxtL.id);
    };
  }
  const lBtn=$('#crUpLesson',host);
  if(lBtn&&nextTr){
    lBtn.onclick=()=>{
      if(nextTr===3&&window.HG_JUDGE&&HG_JUDGE.pill(lid,3,host))return;   /* [T88] 맛보기 한 문제 먼저 */
      setTrack(lid,nextTr);
      const h='#'+lid+'-steps';
      if(typeof location==='object'){if(location.hash===h)viewTrackLesson(lid,'steps');else location.hash=h}
      else viewTrackLesson(lid,'steps');
    };
  }
}

function homeStepRowHTML(info){
  return`<span class="ct-pl-steps">${PROG_STEP_DEFS.map(([k,lb],i)=>{
    const on=info.tabs[k];
    const part=!on&&k==='steps'&&info.t1StepsPartial;
    return`<span class="ct-ps${on?' on':part?' part':''}" title="${PROG_STEP_FULL[i]} ${on?'체크 완료':part?'진행 중':'아직'}"><b>${on?'✓':part?'·':'○'}</b>${lb}${part?' 진행':''}</span>`;
  }).join('')}${info.mastered>0?`<span class="ct-ps-stamp" title="익힌 다음 날 [복습 추천]에서 맞힌 오래 기억 도장">오래 기억 ${info.mastered}/${info.totalTypes}</span>`:''}</span>`;
}
function homeLessonStateBadgeHTML(info){
  if(info.isDone){
    return`<span class="ct-pl-right"><span class="ct-pl-badge st-done">✓ 완료</span>${info.bonusTrack?`<span class="ct-pl-bonus t${info.bonusTrack}" title="${TRACK_NM[info.bonusTrack]} 보너스 완료">${TRACK_IC[info.bonusTrack]}+</span>`:''}</span>`;
  }
  if(info.started){
    return`<span class="ct-pl-right"><span class="ct-pl-badge st-prog">진행 중</span></span>`;
  }
  return`<span class="ct-pl-right"><span class="ct-pl-badge st-todo">시작 전</span></span>`;
}
function unitCrossroadsHTML(u,uTr,d,len,isBanner){
  if(!(len>0&&d===len))return'';
  const upOk=uTr>=3||!window.HG_JUDGE||HG_JUDGE.canUnit(u,uTr+1);   /* [T88] */
  const nextTr=uTr<3&&upOk?uTr+1:0;
  const nxtU=nextOpenUnit(u);
  const nxtUInfo=nxtU&&typeof unitOf==='function'?unitOf(nxtU):null;
  return`<div class="uc-crossroads${isBanner?' unit-banner':''}">
    <div class="uc-cr-h">${nextTr?`🏆 ${TRACK_NM[uTr]} 완주! 이번 단원이 쉬웠나요?`:uTr<3?`🏆 ${TRACK_NM[uTr]} 완주!`:'🏆 🌳 두걸음까지 모두 완주했어요!'}</div>
    ${nextTr?`<p class="uc-cr-sub">쉬웠다면 다음 걸음에 도전해 봐요!</p>`:`<p class="uc-cr-sub">${uTr<3?'이 단원을 끝까지 마쳤어요. 복습이나 다른 단원으로 이어가도 좋아요.':'단원의 모든 단계를 끝냈어요. 복습이나 다른 단원으로 이어가도 좋아요.'}</p>`}
    <div class="uc-cr-acts">
      ${nextTr?`<button type="button" class="btn primary uc-cr-up" data-u="${u}" data-next="${nextTr}">쉬웠어요 · ${TRACK_NM[nextTr]} 도전 →</button>`:''}
      ${nxtUInfo?`<a class="btn ${nextTr?'ghost':'primary'}" href="#unit-${nxtU}">다음 단원 · ${nxtUInfo.name} →</a>`:(!isBanner?`<a class="btn ${nextTr?'ghost':'primary'}" href="#unit-${u}">단원 다시 보기 →</a>`:'')}
    </div>
  </div>`;
}

function lessonProgBadgesHTML(id){
  const info=window.lessonProgressInfo(id);
  const trHtml=`<span class="ct-pl-tracks" aria-label="완료한 걸음">${[1,2,3].map(k=>{
    const done=info.trackDone>=k,cur=!done&&info.track===k;
    return`<span class="ct-tb-mini${done?' on t'+k:cur?' cur t'+k:''}" title="${TRACK_NM[k]} ${done?'완료':cur?'진행 중':'아직'}">${TRACK_IC[k]}</span>`;
  }).join('')}</span>`;
  const stHtml=`<span class="ct-pl-steps">${PROG_STEP_DEFS.map(([k,lb],i)=>{
    const on=info.tabs[k];
    return`<span class="ct-ps${on?' on':''}" title="${PROG_STEP_FULL[i]} ${on?'완료':'아직'}"><i></i>${lb}</span>`;
  }).join('')}${info.totalTypes?`<span class="ct-ps-stamp" title="오래 기억 ✓ 유형 수 / 이 차시 유형 수">오래 기억 ${info.mastered}/${info.totalTypes}</span>`:''}${info.recheck?`<span class="ct-ps-stamp re" title="오래 기억 ✓을 받았다가 최근에 놓친 유형">다시 확인 ${info.recheck}</span>`:''}</span>`;
  return{info,trHtml,stHtml};
}

if(typeof pipsOf==='function'){
  pipsOf=function(id){
    const info=window.lessonProgressInfo(id);
    return PROG_STEP_DEFS.map(([k],i)=>`<span class="pip ${info.tabs[k]?'on':''}" title="${PROG_STEP_FULL[i]}"></span>`).join('')+(info.trackDone>0?`<span class="ct-pip-tr" title="${TRACK_NM[info.trackDone]} 완료">${TRACK_IC[info.trackDone]}</span>`:'');
  };
}

if(typeof unitCardHTML==='function'){
  unitCardHTML=function(u){
    const I=unitOf(u),L=unitLessons(u),uTr=unitActiveTrack(u),defTr=studentDefaultTrack();
    const infos=L.map(l=>({l,info:window.lessonProgressInfo(l.id,DB,uTr)}));
    const d=infos.filter(x=>x.info.isDone).length;
    const inProg=infos.filter(x=>!x.info.isDone&&x.info.started).length;
    const stepSum=infos.reduce((a,x)=>a+x.info.doneSteps,0),totSteps=L.length*3;
    const pct=totSteps?Math.round(stepSum/totSteps*100):0;
    const nx=(DB._last&&L.find(l=>l.id===DB._last.id&&!window.lessonProgressInfo(l.id,DB,uTr).isDone))||L.find(l=>!window.lessonProgressInfo(l.id,DB,uTr).isDone);
    const anyStart=infos.some(x=>x.info.started);
    const goHref=nx?`#${nx.id}`:`#unit-${u}`;
    const goTxt=!anyStart?`${TRACK_NM[uTr]} 시작하기`:nx?`이어서 · ${nx.no}차시 ${nx.title}`:'모두 마쳤어요 · 다시 보기';
    const unitDone=L.length>0&&d===L.length;
    return`<div class="card unit ready ucard" data-u="${u}">
      <a class="uc-h" href="#unit-${u}"><span class="uc-ch">${ROMAN_OF[I.ch]||''} ${I.ch}</span><b>${I.name}</b>${uTr!==defTr?`<span class="uc-tr t${uTr}" title="갈림길에서 이 단원만 올린 걸음이에요">이 단원 ${TRACK_NM[uTr]}</span>`:''}</a>
      <div class="uc-bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div>
      <div class="uc-stat-row"><small class="uc-n">${unitDone?`${TRACK_NM[uTr]} 모든 차시를 마쳤어요!`:`${inProg?`진행 중 ${inProg}차시 · `:''}전체 ${pct}%`}</small><span class="uc-stat${unitDone?' all':''}">완료 ${d}/${L.length}차시</span></div>
      <ul class="uc-ls ct-prog-ls">${infos.map(({l,info})=>{
        const cls=info.isDone?'is-done':info.started?'is-prog':'';
        const showSteps=!info.isDone&&info.started;
        const doneStamp=info.isDone&&info.mastered>0?`<span class="ct-pl-steps"><span class="ct-ps-stamp">오래 기억 ${info.mastered}/${info.totalTypes}</span></span>`:'';
        return`<li class="${cls}"><a href="#${l.id}" class="ct-pl-row">
          <div class="ct-pl-top"><span class="n">${info.isDone?'✓':l.no}</span><span class="t">${l.title}</span>${homeLessonStateBadgeHTML(info)}</div>
          ${showSteps?homeStepRowHTML(info):doneStamp}
        </a></li>`;
      }).join('')}</ul>
      ${unitDone?unitCrossroadsHTML(u,uTr,d,L.length,false):`<a class="btn ${nx?'primary':''} uc-go" href="${goHref}">${goTxt} →</a>`}
    </div>`;
  };
}

if(typeof viewUnit==='function'){
  viewUnit=function(u=UNIT_ID){
    const I=unitOf(u),uTr=unitActiveTrack(u);
    const L=LESSONS.filter(l=>!l.hidden&&(l.unit||'solid')===u).slice().sort((a,b)=>a.no-b.no);
    const readyL=L.filter(l=>l.ready);
    const doneCnt=readyL.filter(l=>window.lessonProgressInfo(l.id,DB,uTr).isDone).length;
    crumbs.innerHTML=`<span class="sep">›</span><span>${I.name}</span>`;
    app.innerHTML=`<div class="unit-head ct-unit-head"><div><h1>${I.name}</h1><p>${I.sub}</p></div>
      <div class="ct-unit-right"><span class="ct-my-track t${uTr}">진행 걸음 · <b>${TRACK_NM[uTr]}</b></span>
      <div class="legend"><span>${TRACK_NM[uTr]} 기준으로 <b>개념 · 유형 · 마무리</b> 3단계를 체크해요. (유형·마무리를 풀면 앞 단계도 자동 체크!)</span></div></div></div>
    ${unitCrossroadsHTML(u,uTr,doneCnt,readyL.length,true)}
    <div class="lessons">${L.map(l=>{
      if(!l.ready)return`<div class="card lesson soon"><span class="n">${l.no}</span><span><b>${l.title}</b><small>${l.sub}</small>${tbTxt(l.tb)?`<small class="tbref">교과서 ${tbTxt(l.tb)}</small>`:''}</span><span class="soon-tag">준비 중</span></div>`;
      const info=window.lessonProgressInfo(l.id,DB,uTr);
      return`<a class="card lesson ready${info.isDone?' is-done':info.started?' is-prog':''}" href="#${l.id}">
        <span class="n">${info.isDone?'✓':l.no}</span>
        <span><b>${l.title}</b><small>${l.sub}</small>${tbTxt(l.tb)?`<small class="tbref">교과서 ${tbTxt(l.tb)}</small>`:''}</span>
        <span class="ct-unit-prog">${homeLessonStateBadgeHTML(info)}${info.isDone?(info.mastered>0?`<span class="ct-pl-steps"><span class="ct-ps-stamp">오래 기억 ${info.mastered}/${info.totalTypes}</span></span>`:''):info.started?homeStepRowHTML(info):''}</span>
      </a>`;
    }).join('')}</div>`;
    $$('.uc-cr-up',app).forEach(b=>b.onclick=()=>promoteUnitTrack(b.dataset.u,+b.dataset.next));
  };
}

/* [T76] 내 기록 끼울 자리 30: 교과서 차시 진도표 */
HG_HOOKS.on('me',()=>{
    if(typeof app==='undefined'||!app)return;
    const h2=Array.from(app.querySelectorAll('.card.panel h2')).find(el=>el.textContent.trim()==='차시별 진행');
    const panel=h2&&h2.closest?h2.closest('.card.panel'):null;
    const listBox=panel&&panel.querySelector('.lessons');
    if(!panel||!listBox)return;
    const ordered=guideLessonOrder();
    const doneCnt=ordered.filter(l=>window.lessonProgressInfo(l.id,DB,unitActiveTrack(l.unit||'solid')).isDone).length;
    h2.innerHTML=`교과서 차시 진도표 <small class="muted" style="font-size:15px;font-weight:500">(완료 ${doneCnt}/${ordered.length}차시)</small>`;
    if(!$('#ctProgLegend',panel))listBox.insertAdjacentHTML('beforebegin',PROG_LEGEND_HTML);
    listBox.innerHTML=ordered.map(l=>{
      const I=typeof unitOf==='function'?unitOf(l.unit||'solid'):{ch:''};
      const b=lessonProgBadgesHTML(l.id);
      return`<a class="card lesson ready me-prog-row${b.info.isDone?' is-done':b.info.started?' is-prog':''}" href="#${l.id}">
        <span class="n">${b.info.isDone?'✓':l.no}</span>
        <span><small class="ct-me-unit">${ROMAN_OF[I.ch]||''} ${I.ch}</small><b>${l.title}</b>${b.stHtml}</span>
        <span class="ct-unit-prog">${b.trHtml}</span>
      </a>`;
    }).join('');
},30);

/* [T76] 홈 끼울 자리 30: 교과서 차시 머리말·복습 추천 */
HG_HOOKS.on('home',()=>{
    if(typeof app!=='undefined'&&app){
      const RL=typeof LESSONS!=='undefined'?LESSONS.filter(l=>l.ready&&!l.hidden):[];
      const doneCnt=RL.filter(l=>window.lessonProgressInfo(l.id,DB,unitActiveTrack(l.unit||'solid')).isDone).length;
      const defTr=studentDefaultTrack();
      const hasGoal=typeof myGoal==='function'&&!!myGoal();
      if(typeof app.querySelectorAll==='function'){
        app.querySelectorAll('.sec-title').forEach(st=>{
          const h=st.querySelector('h2');
          if(h&&h.textContent==='교과서 차시'){
            st.classList.add('ct-sec-head');
            const uCnt=typeof HOME_UNITS==='function'?HOME_UNITS().length:0;
            st.innerHTML=`<h2>교과서 차시</h2><span class="ct-sec-sub">${uCnt}개 단원 · 완료 <b>${doneCnt}</b>/${RL.length}차시</span><a class="ct-my-track t${defTr}" href="${hasGoal?'#me':'#goalCard'}" title="${hasGoal?'내 기록에서 걸음을 바꿀 수 있어요':'나의 길을 골라 보세요'}">${hasGoal?'내 걸음':'기본 걸음'} · <b>${TRACK_NM[defTr]}</b></a>`;
          }
        });
        $$('.uc-cr-up',app).forEach(b=>b.onclick=()=>promoteUnitTrack(b.dataset.u,+b.dataset.next));
        const mt=$('.ct-my-track[href="#goalCard"]',app);
        if(mt)mt.onclick=e=>{const g=$('#goalCard',app);if(g){e.preventDefault();g.scrollIntoView({behavior:'smooth',block:'center'})}};
      }
      const guide=$('#guide',app);
      const t=typeof today==='function'?today():'';
      const due=dueTypeList(t);
      if(guide&&due.length&&(!DB|| (DB._drevDone!==t&&DB._drevSkip!==t))){
        const q=buildDailyRevQueue(t);
        const card=el(`<div class="ct-drev-card" id="dailyRevBanner">
          <div class="ct-drev-txt"><b>📅 [복습 추천] 어제 익힌 유형 ${q.length}문제 · 2분</b>
            <small>${due.slice(0,2).map(d=>`${d.L.title}(유형 ${d.tyNo})`).join(', ')}${due.length>2?` 외 ${due.length-2}개`:''} · 한 번에 맞히면 오래 기억 ✓ 도장!</small></div>
          <div class="ct-drev-act"><a class="btn primary" href="#dailyrev">복습 시작하기 →</a><button type="button" class="btn ghost mini" id="skipDrev">오늘은 닫기</button></div>
        </div>`);
        guide.prepend(card);
        const sb=$('#skipDrev',card);
        if(sb)sb.onclick=()=>{if(typeof DB==='object'&&DB){DB._drevSkip=t;if(typeof save==='function')save()}card.remove()};
      }
    }
},30);

/* [T21] 오늘의 길잡이의 『교과서 차시』 칸: 순서를 정해 두었어요.
   ① 마지막으로 공부한 차시가 아직 안 끝났으면 그 차시를 이어서 ② 아니면 교과서 순서(단원 → 차시 번호)로 안 끝난 첫 차시.
   끝남 = 해당 단원의 활성 걸음(🌱·🌿·🌳) 차시 마무리 통과. 다음에 할 탭도 걸음에 맞춰 알려 줘요. */
function guideLessonOrder(){
  const chi=l=>{const I=typeof unitOf==='function'?unitOf(l.unit||'solid'):null;if(I&&I.guideLast)return 999+(+I.guideLast||0);/* [T132] 길잡이에서 맨 뒤 단원 */return typeof UNITS!=='undefined'&&I?UNITS.findIndex(z=>z[0]===I.ch):0};
  return LESSONS.filter(l=>l.ready&&!l.hidden).slice().sort((a,b)=>chi(a)-chi(b)||(a.no-b.no));
}
function guideLessonDone(l){return SPECS[l.id]?window.lessonProgressInfo(l.id,DB,unitActiveTrack(l.unit||'solid')).isDone:(typeof lessonDone==='function'&&lessonDone(l.id)>=(typeof LESSON_REQ==='number'?LESSON_REQ:3))}
function guideLessonStep(){
  const L=guideLessonOrder();if(!L.length)return null;
  const last=DB._last&&L.find(l=>l.id===DB._last.id);
  const cur=(last&&!guideLessonDone(last))?last:L.find(l=>!guideLessonDone(l));
  const t=typeof today==='function'?today():'';
  if(!cur)return{les:true,done:L.some(l=>OBJ(DB[l.id]).tday===t),more:true,t:'열린 차시를 모두 마쳤어요',s:'두걸음이나 복습 추천으로 실력을 다져요',href:'#'+L[L.length-1].id};
  const unitNm=typeof unitOf==='function'?unitOf(cur.unit||'solid').name:'';
  if(!SPECS[cur.id])return null;
  const uTr=unitActiveTrack(cur.unit||'solid');
  const p=lesProg(cur.id),info=window.lessonProgressInfo(cur.id,DB,uTr),tr=info.track,spec=SPECS[cur.id];
  const order=tr===1?(spec.kind==='concept'?['steps','concept','practice']:['concept','steps','practice']):['steps','practice'];
  let tab=order.find(k=>!info.tabs[k])||'practice';
  /* [T38] 개념형 🌱: A를 마쳤고 B가 잠겨 있으면(부엉 쌤 전) 개념 보기부터 */
  if(tab==='steps'&&info.t1SchemaDone&&t1GuideLocked(cur.id,spec))tab='concept';
  const stepLabel=tr===1?(info.t1SchemaDone&&info.t1GuideTotal>0?'유형 익히기 · 따라 풀기':'유형 익히기 · 구별하기'):tr===2?'유형 익히기 · 대표 예제':'유형 익히기 · 복합 문제';
  const TAB={concept:'개념 보기 · 부엉 쌤 그림극',steps:stepLabel,practice:'차시 마무리'};
  return{les:true,done:p.tday===t,more:true,t:`${cur.no}차시 ${cur.title}`,s:`${unitNm} · ${TRACK_NM[tr]} · ${last===cur&&info.started?'이어서 ':''}${TAB[tab]}`,href:`#${cur.id}-${tab}`};
}
if(typeof guideSteps==='function'){
  const prevGS=guideSteps;
  guideSteps=function(){
    const S=prevGS.apply(this,arguments);
    if(Array.isArray(S)){const li=S.findIndex(x=>/^\d+차시 |^열린 차시를/.test(x.t)),G=guideLessonStep();if(li>=0&&G)S[li]=G}
    /* [T38] 막힌 계산(DB._needCalc)은 05-calc.js 오늘의 계산 줄의 '집중할 칸'으로 들어가요(T36). 예전 '기초 연산 · …' 줄 바꾸기는 뺐어요 */
    return S;
  };
}

if(typeof viewLesson==='function'){
  const prevVL=viewLesson;
  viewLesson=function(id,tab){
    if(SPECS[id])return viewTrackLesson(id,tab);
    return prevVL.apply(this,arguments);
  };
}

/* [T21] 지금 주소와 같은 탭 링크(예: 차시 마무리에서 '쪼개서 연습하기'로 왔다가 '실전 차시 마무리 →')를 누르면
   주소가 안 바뀌어 아무 일도 안 일어났어요. 같은 주소면 그 탭을 다시 그려요 */
if(typeof document==='object'&&document&&typeof document.addEventListener==='function'){
  document.addEventListener('click',e=>{
    const a=e.target&&e.target.closest?e.target.closest('a[href^="#"]'):null;if(!a)return;
    const h=a.getAttribute('href'),m=/^#([a-z]+)-(concept|steps|practice)$/.exec(h||'');
    if(!m||h!==location.hash||!SPECS[m[1]])return;
    e.preventDefault();viewTrackLesson(m[1],m[2]);if(typeof scrollTo==='function')scrollTo(0,0);
  });
}

window.HG_TRACKS={
  specs:SPECS,
  owlShow:mountOwlShow,
  t3Rec,t3Seen,T3_SPLIT,   /* [T240] 🌳 복합 꼴 기록(02j 맛보기도 같이 써요) */   /* [T227] 🌿 계단 '🦉 이 장면 배우기'가 장면 하나만 열어요(opt.only) */
  /** 칸 뜻은 types/hg.d.ts (T75) @param {string} lid @param {HGTrackSpec} spec */
  register(lid,spec){if(spec&&Array.isArray(spec.compoundList))spec.compoundList.forEach((c,i)=>{if(c&&typeof c.nm==='string')c.nm=c.nm.replace(/^복합\s*[①-⑳0-9]+/,'복합 '+(i+1))});SPECS[lid]=spec},   /* [T157] '복합 ②'가 ①보다 먼저 나오지 않게 놓인 차례대로 번호 */
  viewTrackLesson,
  mountOwlShow,
  mountTrackFig,
  scheduleTypeRev,
  dueTypeList,
  buildDailyRevQueue,
  submitDailyRevType,
  typeStampState,
  stampOf,
  stampCount,
  markRecheck,
  lessonProgressInfo:window.lessonProgressInfo,
  unitActiveTrack,
  promoteUnitTrack,
  lessonCompleteCrossroadsHTML,
  t1GuideLocked
};
})();