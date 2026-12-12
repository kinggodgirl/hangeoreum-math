/* [T133] 임시판 단원 도구 HG_TEMP — 아직 다듬지 않은 단원(Ⅲ·Ⅴ·Ⅵ 다각형·Ⅷ)을 빨리 세우는 공용 틀.
   · unit(uid, info, lessons): 단원 · 차시 등록(오늘의 길잡이 차례는 지금 단원들 뒤, guideLast = 단원 차례 번호)
   · types(lid, list, opt): 유형(PTYPES) · 생성기(GEN) · 바탕 계산(CALC_FOR · LESSON_BASE_CALC) 한 번에
   · spec(lid, o): 걸음 등록 칸을 채워 줘요(kind 'proc', 전략 표 · 마무리 복합 목록은 저절로)
   · scene(o): 부엉 쌤 장면 하나(그림 → 먼저 골라 보기 → 이름 붙이기 → 확인 질문)
   · eqSVG(lines): 식 · 표를 그림 상자로. 그림 대신 쓰는 임시 그림이에요.
   글 · 숫자는 AI가 썼고 선생님 검토 전이에요. 다듬을 때는 차시를 lessons/<차시>/ 폴더로 옮겨 prime처럼 만들어요. */
(()=>{
'use strict';
const INK='#1d2640',BL='#2a4d9e',BLs='#dbe5f7',HL='#e08a1e',HLs='#fde3c3',GY='#94a3b8',LN='#d5dce8';
const MF="'Times New Roman',Times,serif",SF="'IBM Plex Sans KR',sans-serif";
const box=(w,h,inner,lab,mw)=>`<svg viewBox="0 0 ${w} ${h}" class="cfig" role="img" aria-label="${lab||'그림'}" style="max-width:${mw||w}px;width:100%;font-family:${SF}">${inner}</svg>`;
const T_=(x,y,t,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||'middle'}" font-size="${o.s||16}" font-weight="${o.w||400}" fill="${o.c||INK}"${o.f?` font-family="${o.f}"`:''}${o.i?' font-style="italic"':''}>${t}</text>`;
const xe=s=>String(s).replace(/&(?!\w+;)/g,'&amp;').replace(/</g,'&lt;');
/** 글 줄들을 가운데 맞춰 상자에. 줄 앞에 '!'면 주황(구할 것), '~'면 파랑(주어진 것) */
function eqSVG(lines,o={}){const L=(Array.isArray(lines)?lines:[lines]).map(String),w=o.w||Math.max(220,Math.min(420,24+Math.max(...L.map(s=>s.length))*15)),h=26+L.length*30;
  return box(w,h,`<rect x="2" y="2" width="${w-4}" height="${h-4}" rx="10" fill="#f6f8fc" stroke="${LN}"/>`+L.map((s,i)=>{const c=s[0]==='!'?HL:s[0]==='~'?BL:INK,t=/^[!~]/.test(s)?s.slice(1):s;
    return T_(w/2,34+i*30,xe(t),{s:o.s||18,c,w:c===INK?400:700})}).join(''),o.lab||L.join(' '),w)}
const fig=svg=>({svg:()=>`<div class="figbox">${typeof svg==='function'?svg():svg}</div>`});

/* 숫자 · 위첨자 뒤 조사 맞추기(12를, 3이에요 …) */
const SUPS='⁰¹²³⁴⁵⁶⁷⁸⁹';
const nj=s=>String(s).replace(/([\d⁰¹²³⁴⁵⁶⁷⁸⁹])((?:<\/b>)?)(이에요|예요|으로|로|을|를|은|는|와|과|이|가)(?![가-힣])/g,(m,d,t,p)=>{
  const sp=SUPS.includes(d),bat=sp||/[013678]/.test(d),rl=!sp&&/[178]/.test(d);
  const o=/요$/.test(p)?(bat?'이에요':'예요'):/로$/.test(p)?(bat&&!rl?'으로':'로'):/[을를]/.test(p)?(bat?'을':'를'):/[은는]/.test(p)?(bat?'은':'는'):/[와과]/.test(p)?(bat?'과':'와'):(bat?'이':'가');return d+t+o});
/** 음수 글자 맞추기: -3 → −3, '= − 2' → '= −2', '(− 2)' → '(−2)' */
const mn=s=>String(s).replace(/(^|[^\w&#;-])-(?=\d)/g,'$1−').replace(/(^|[=(,:]\s?)− (?=\d)/g,'$1−');
const fx=s=>nj(mn(s));
function njP(P){if(!P)return P;P.title=fx(P.title);if(P.finalQ)P.finalQ=fx(P.finalQ);
  P.steps.forEach(s=>{s.q=fx(s.q);if(s.tag)s.tag=mn(s.tag);if(s.hint)s.hint=fx(s.hint);if(s.ok)s.ok=fx(s.ok);if(s.choices){s.choices=s.choices.map(mn);s.ans=mn(s.ans)}});return P}
const ng=n=>n<0?'−'+(-n):String(n),pr=n=>n<0?'('+ng(n)+')':String(n);
const rot=(arr,k)=>{const n=arr.length,r=((k%n)+n)%n;return arr.slice(r).concat(arr.slice(0,r))};
const uniq=a=>[...new Set(a)];
/** 정답 + 오답들(정답과 같거나 겹치면 빼고) → 보기 3~4개, 정답 자리는 seed로 */
const choices=(ok,wr,k,n)=>rot([String(ok)].concat(uniq(wr.map(String).filter(x=>x!==String(ok)))).slice(0,n||4),k);
const sg=n=>n<0?'− '+(-n):String(n);           /* 식 안의 음수: 3x − 5 */
/** ax + b 꼴 글자(문자 x): lin(3,-5) → '3x − 5', lin(1,0) → 'x', lin(-1,2) → '−x + 2' */
function lin(a,b,v){v=v||'x';const A=a===0?'':a===1?v:a===-1?'−'+v:(a<0?'−'+(-a):a)+v;if(!A)return String(b<0?'−'+(-b):b);return b===0?A:A+(b<0?' − '+(-b):' + '+b)}
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a};

/* ── 단원 · 차시 등록 ── */
const UNIT_ORDER=['소인수분해','정수와 유리수','문자의 사용과 식','일차방정식','좌표평면과 그래프','기본 도형','평면도형의 성질','입체도형의 성질','자료의 정리와 해석'];
function unit(uid,info,lessons){
  if(typeof UNIT_INFO==='object'&&UNIT_INFO&&!UNIT_INFO[uid])UNIT_INFO[uid]=Object.assign({guideLast:1+Math.max(0,UNIT_ORDER.indexOf(info.ch))},info);
  if(typeof OPEN_UNITS!=='undefined'&&Array.isArray(OPEN_UNITS)){const s=typeof SITE==='object'&&SITE?SITE:{};
    if((!s.units||!s.units.length)&&UNIT_ID==='solid'&&!OPEN_UNITS.includes(uid))OPEN_UNITS.push(uid)}
  if(typeof UNITS!=='undefined'&&Array.isArray(UNITS))UNITS.forEach(u=>{if(u[0]===info.ch)u[1]=true});
  if(typeof LESSONS!=='undefined'&&Array.isArray(LESSONS))lessons.forEach((L,i)=>{if(!LESSONS.some(x=>x.id===L.id))LESSONS.push(Object.assign({no:i+1,ready:true,unit:uid},L))});
}
/** list: [{no, nm, tb, key, gen(seed)}] · opt: {calc:['mul',…], step:유형번호, lesNo:'3차시'} */
function types(lid,list,opt){opt=opt||{};
  const P=list.map(t=>{const src=lid+'T'+t.no;GEN[src]=t.gen;LESSON_OF[src]=lid;return{no:t.no,nm:t.nm,tb:t.tb||'',key:t.key,pt:[lid+':t'+t.no],src:[src]}});
  PTYPES[lid]=P;
  P.forEach(ty=>{const g=tyKey(lid,ty.no);GEN[g]=seed=>GEN[ty.src[0]](seed);LESSON_OF[g]=lid});
  GEN['mix_'+lid]=seed=>{const L=PTYPES[lid];return GEN[tyKey(lid,L[seed%L.length].no)](Math.floor(seed/L.length)+1)};
  GEN[lid]=seed=>GEN['mix_'+lid](seed);
  GEN[lid+'Step']=seed=>GEN[tyKey(lid,opt.step||P[0].no)](seed);
  LESSON_OF['mix_'+lid]=lid;LESSON_OF[lid]=lid;LESSON_OF[lid+'Step']=lid;
  STEPGEN[lid]=GEN[lid+'Step'];
  const calc=opt.calc||[];
  if(typeof CALC_FOR==='object'&&CALC_FOR)CALC_FOR[lid]=calc;
  if(typeof LESSON_BASE_CALC==='object'&&LESSON_BASE_CALC)LESSON_BASE_CALC[lid]=calc;
  if(typeof PTYPE_NM==='object'&&PTYPE_NM)list.forEach(t=>{PTYPE_NM[lid+':t'+t.no]=(opt.lesNo?opt.lesNo+' · ':'')+t.nm});
}
/** 걸음 등록 칸 채우기 */
function spec(lid,o){
  const P=(typeof PTYPES==='object'&&PTYPES[lid])||[];
  const s=Object.assign({kind:'proc'},o);
  if(!s.stratRows)s.stratRows=P.map(t=>[t.nm,String(t.key).replace(/<[^>]+>/g,''),'']);
  if(!s.t3PracticeCids&&Array.isArray(s.compoundList))s.t3PracticeCids=s.compoundList.map(c=>c.id);
  return s;
}
/** 부엉 쌤 장면: intro → (먼저 골라 보기) → after 박자들 → 확인 질문 */
function scene(o){
  const beats=[{say:o.intro},{say:o.pick,task:o.key}].concat(o.after||[]);
  return{lv:1,cap:o.cap,svg:typeof o.svg==='function'?o.svg:()=>o.svg,
    play:HG_PICK({key:o.key,at:1,choices:o.choices,goal:o.goal||'알맞은 것을 골라 보세요',ans:o.ans,predict:!!o.predict,ok:o.ok,no:o.no}),
    beats,ask:o.ask};
}
/** 따라 풀기 한 장(유형마다) */
const guide=(lid,no,o)=>Object.assign({id:lid+'fg'+no,tyNo:no,wantHl:[]},o);
const addT=(k,o)=>{if(typeof TERMS==='object'&&TERMS&&!TERMS[k])TERMS[k]=o};

window.HG_TEMP={INK,BL,BLs,HL,HLs,GY,LN,MF,SF,box,T_,xe,eqSVG,fig,nj,njP,mn,ng,pr,rot,uniq,choices,sg,lin,gcd,unit,types,spec,scene,guide,addT};
})();
