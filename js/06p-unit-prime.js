/* [T132] Ⅰ. 소인수분해 (unit: 'pfact') — 1.prime 소수와 합성수 · 2.pfac 소인수분해 · 3.gcflcm 최대공약수와 최소공배수
   단원 등록 · 수 도우미 · SVG 그림 · 문제 생성기(GEN · PTYPES). 차시 글은 lessons/<차시>/content.js,
   🌿 계단 문제는 lessons/_prime/ladder.js, 부엉 쌤 조작 그림은 lessons/_prime/parts.js.
   거듭제곱은 글꼴 걱정 없이 유니코드 위첨자(2³)로 써요(보기 단추는 글자만 보여 줘요).
   문제 글 · 숫자 · 힌트 말투는 AI가 썼고 선생님 검토 전이에요.
   내주는 것: window.HG_LES._prime (수 도우미 · 그림) */
(()=>{
'use strict';

/* ── 1. 단원 및 차시 등록 (01-core.js 수정 없이 런타임 추가) ── */
if(typeof UNIT_INFO==='object'&&UNIT_INFO){
  UNIT_INFO.pfact={name:'소인수분해',ch:'소인수분해',sub:'1학년 1학기 · Ⅰ단원',start:'소인수분해 시작하기',guideLast:1}; /* 선생님 결정 2026-12-11: 열되 오늘의 길잡이 차례에서는 맨 뒤(19차시 진행 흐름 유지) */
}
if(typeof OPEN_UNITS!=='undefined'&&Array.isArray(OPEN_UNITS)){
  const s=typeof SITE==='object'&&SITE?SITE:{};
  if((!s.units||!s.units.length)&&UNIT_ID==='solid'&&!OPEN_UNITS.includes('pfact'))OPEN_UNITS.push('pfact');
}
if(typeof UNITS!=='undefined'&&Array.isArray(UNITS)){
  UNITS.forEach(u=>{if(u[0]==='소인수분해')u[1]=true});
}
const P_LESSONS=[
  {id:'prime',no:1,title:'소수와 합성수',sub:'약수가 2개인 수 · 같은 수를 거듭 곱하면 거듭제곱',tb:'01 소인수분해',ready:true,unit:'pfact'},
  {id:'pfac',no:2,title:'소인수분해',sub:'소수들만의 곱으로 · 약수 모두 구하기 · 제곱인 수 만들기',tb:'01 소인수분해',ready:true,unit:'pfact'},
  {id:'gcflcm',no:3,title:'최대공약수와 최소공배수',sub:'소인수분해로 공통인 것과 모든 것 찾기',tb:'02 최대공약수와 최소공배수',ready:true,unit:'pfact'}
];
if(typeof LESSONS!=='undefined'&&Array.isArray(LESSONS)){
  P_LESSONS.forEach(L=>{if(!LESSONS.some(x=>x.id===L.id))LESSONS.push(L)});
}

/* ── 2. 수 도우미 ── */
const SUPS='⁰¹²³⁴⁵⁶⁷⁸⁹';
const sup=e=>String(e).split('').map(d=>SUPS[+d]).join('');
const pw=(b,e)=>e===1?String(b):String(b)+sup(e);
/** 소인수분해: [[소수, 지수], …] 작은 소수부터 */
function fac(n){const o=[];let m=n;for(let p=2;p*p<=m;p++){let e=0;while(m%p===0){m/=p;e++}if(e)o.push([p,e])}if(m>1)o.push([m,1]);return o}
const facTxt=F=>F.map(([p,e])=>pw(p,e)).join(' × ');
const valOf=F=>F.reduce((s,[p,e])=>s*Math.pow(p,e),1);
const isPrime=n=>n>1&&fac(n).length===1&&fac(n)[0][1]===1;
const nDiv=F=>F.reduce((s,[,e])=>s*(e+1),1);
const divisors=n=>{const o=[];for(let k=1;k<=n;k++)if(n%k===0)o.push(k);return o};
const gcd=(a,b)=>b?gcd(b,a%b):a;
const lcm=(a,b)=>a/gcd(a,b)*b;
/** 두 수(또는 여러 수)의 소인수분해를 소수 칸에 맞춰: {ps:[소수들], rows:[[지수…]…]} */
function align(nums){const Fs=nums.map(fac),ps=[...new Set(Fs.flatMap(F=>F.map(x=>x[0])))].sort((a,b)=>a-b);
  return{ps,rows:Fs.map(F=>ps.map(p=>{const h=F.find(x=>x[0]===p);return h?h[1]:0}))}}
const fromExps=(ps,es)=>ps.map((p,i)=>[p,es[i]]).filter(x=>x[1]>0);
/** 숫자·거듭제곱 뒤 조사 맞추기(2³을, 12를, 9예요…) */
const nj=s=>String(s).replace(/([\d⁰¹²³⁴⁵⁶⁷⁸⁹])((?:<\/b>)?)(이에요|예요|으로|로|을|를|은|는|와|과|이|가)(?![가-힣])/g,(m,d,t,p)=>{
  const sp=SUPS.includes(d),bat=sp||/[013678]/.test(d),rl=!sp&&/[178]/.test(d);
  const o=/요$/.test(p)?(bat?'이에요':'예요'):/로$/.test(p)?(bat&&!rl?'으로':'로'):/[을를]/.test(p)?(bat?'을':'를'):/[은는]/.test(p)?(bat?'은':'는'):/[와과]/.test(p)?(bat?'과':'와'):(bat?'이':'가');return d+t+o});
function njP(P){if(!P)return P;P.title=nj(P.title);if(P.finalQ)P.finalQ=nj(P.finalQ);P.steps.forEach(s=>{s.q=nj(s.q);if(s.hint)s.hint=nj(s.hint);if(s.ok)s.ok=nj(s.ok)});if(P.calc&&P.calc.explain)P.calc.explain=nj(P.calc.explain);return P}
/** 보기 섞기: 정답 자리만 seed로 돌려요(오답들의 차례는 그대로) */
const rot=(arr,k)=>{const n=arr.length,r=((k%n)+n)%n;return arr.slice(r).concat(arr.slice(0,r))};
const uniq=a=>[...new Set(a)];

/* ── 3. SVG 그림 ── */
const INK='#1d2640',BL='#2a4d9e',BLs='#dbe5f7',HL='#e08a1e',HLs='#fde3c3',GY='#94a3b8',LN='#d5dce8';
const MF="'Times New Roman',Times,serif",SF="'IBM Plex Sans KR',sans-serif";
const box=(w,h,inner,lab,mw)=>`<svg viewBox="0 0 ${w} ${h}" class="cfig" role="img" aria-label="${lab||'그림'}" style="max-width:${mw||w}px;width:100%;font-family:${SF}">${inner}</svg>`;
const T_=(x,y,t,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||'middle'}" font-size="${o.s||16}" font-weight="${o.w||400}" fill="${o.c||INK}"${o.f?` font-family="${o.f}"`:''}${o.i?' font-style="italic"':''}>${t}</text>`;
/** 수 카드(구별하기): 수만 크게 */
function numCardSVG(n){return box(170,96,`<rect x="6" y="6" width="158" height="84" rx="16" fill="#fff" stroke="${INK}" stroke-width="2.2"/>${T_(85,64,n,{s:44,w:700,f:MF})}`,`수 ${n}`,170)}
/** 같은 크기 정사각형 n개를 a줄 b칸으로 */
function tilesSVG(a,b,opt={}){const s=Math.min(22,Math.floor(232/Math.max(a,b))),W=b*s+12,H=a*s+12;let g='';
  for(let i=0;i<a;i++)for(let j=0;j<b;j++)g+=`<rect x="${6+j*s}" y="${6+i*s}" width="${s-2}" height="${s-2}" rx="3" fill="${opt.fill||HLs}" stroke="${opt.col||HL}" stroke-width="1.4"/>`;
  return box(W,H,g,`${a}줄 ${b}칸`,W)}
/** 나눗셈 사다리: 작은 소수부터 나눠 내려가요. opt.upto = 몇 줄까지 보일지, opt.q = 물음표로 둘 줄 */
function ladderRows(n){const R=[];let m=n;while(m>1&&!isPrime(m)){const p=fac(m)[0][0];R.push([p,m]);m/=p}R.push([0,m]);return R}
function ladderSVG(n,opt={}){const R=ladderRows(n),show=opt.upto==null?R.length:opt.upto,lh=34,W=150,H=show*lh+16;let g='';
  R.slice(0,show).forEach(([p,m],i)=>{const y=28+i*lh,q=opt.q===i;
    g+=T_(92,y,q?'?':m,{s:20,w:700,f:MF,c:q?HL:INK});
    if(p&&(i<show-1||opt.divs))g+=T_(40,y,p,{s:20,w:700,f:MF,c:BL})+`<path d="M58 ${y-20} L58 ${y+8} L128 ${y+8}" fill="none" stroke="${INK}" stroke-width="1.8"/>`});
  return box(W,H,g,`${n}의 나눗셈 사다리`,W)}
/** 소인수분해를 소수 칸에 맞춰 나란히(최대공약수·최소공배수). opt.res = {lab, es} 맨 아래 줄 · opt.pick='min'|'max' 고른 지수 파랑 */
function alignSVG(nums,opt={}){const A=align(nums),cw=58,lw=t=>[...String(t)].reduce((w,c)=>w+(/[가-힣]/.test(c)?18:10.5),0),x0=Math.max(60,...nums.map(lw),opt.res?lw(opt.res.lab):0)+24,lh=36,n=nums.length,res=opt.res,W=x0+A.ps.length*cw+12,H=(n+(res?1:0))*lh+(res?18:12);let g='';
  const pick=A.ps.map((p,j)=>{const col=A.rows.map(r=>r[j]);return opt.pick==='min'?Math.min(...col):opt.pick==='max'?Math.max(...col):-1});
  const row=(lab,es,y,c,strong)=>{let s=T_(x0-12,y,lab,{s:18,w:700,f:MF,a:'end',c})+T_(x0-4,y,'=',{s:18,f:MF,a:'start',c});let first=true;
    A.ps.forEach((p,j)=>{const e=es[j];if(!e)return;const x=x0+14+j*cw;
      s+=(first?'':T_(x-6,y,'×',{s:16,f:MF,c:GY}))+T_(x+18,y,pw(p,e),{s:19,w:strong||pick[j]===e&&opt.pick&&!strong?700:400,f:MF,c:strong?c:(opt.pick&&pick[j]===e?BL:INK)});first=false});return s};
  nums.forEach((m,i)=>{g+=row(m,A.rows[i],28+i*lh,INK)});
  if(res){const y=28+n*lh+10;g+=`<line x1="10" y1="${y-26}" x2="${W-6}" y2="${y-26}" stroke="${INK}" stroke-width="1.4"/>`+row(res.lab,res.es,y,HL,true)}
  return box(W,H,g,'소인수분해를 나란히',Math.max(W,240))}
/** 약수 표: 가로 q의 거듭제곱 · 세로 p의 거듭제곱. opt.blank=true면 칸을 비워요
 *  [T180] opt.rowQ=true면 세로 머리 칸을 '?'로(학생이 고를 것) · opt.mark=[i,j]면 그 칸에 '㉠'(주황 = 구할 것) */
function divTableSVG(p,a,q,b,opt={}){const cw=56,ch=34,W=(b+2)*cw+8,H=(a+2)*ch+8,mk=opt.mark;let g='';
  const cell=(i,j,t,c,bg)=>`<rect x="${4+j*cw}" y="${4+i*ch}" width="${cw}" height="${ch}" fill="${bg||'#fff'}" stroke="${LN}" stroke-width="1.2"/>`+T_(4+j*cw+cw/2,4+i*ch+23,t,{s:16,f:t==='㉠'?SF:MF,w:bg?700:400,c:c||INK});
  g+=cell(0,0,'×',GY,'#f4f6fa');
  for(let j=0;j<=b;j++)g+=cell(0,j+1,j?pw(q,j):'1',BL,BLs);
  for(let i=0;i<=a;i++){g+=cell(i+1,0,opt.rowQ?'?':i?pw(p,i):'1',opt.rowQ?HL:BL,opt.rowQ?HLs:BLs);
    for(let j=0;j<=b;j++)g+=mk&&mk[0]===i&&mk[1]===j?cell(i+1,j+1,'㉠',HL,HLs):cell(i+1,j+1,opt.blank?'':Math.pow(p,i)*Math.pow(q,j),INK)}
  return box(W,H,g,`${pw(p,a)} × ${pw(q,b)}의 약수 표`,W)}
/** p × p × … (e개) = pᵉ */
function powChainSVG(p,e,opt={}){const w=30,x0=14,W=x0*2+e*w+70,H=78;let g='';
  for(let i=0;i<e;i++)g+=T_(x0+i*w+10,34,p,{s:20,w:700,f:MF,c:BL})+(i<e-1?T_(x0+i*w+25,34,'×',{s:15,f:MF,c:GY}):'');
  const xe=x0+e*w-10;g+=`<path d="M${x0} 44 q0 8 8 8 L${(x0+xe)/2-6} 52 l6 6 l6 -6 L${xe-8} 52 q8 0 8 -8" fill="none" stroke="${HL}" stroke-width="1.6"/>`+T_((x0+xe)/2,74,opt.cnt===false?'?번':`${e}번`,{s:13,w:700,c:HL});
  g+=T_(xe+16,34,'=',{s:18,f:MF})+T_(xe+44,34,opt.res===false?'?':pw(p,e),{s:22,w:700,f:MF,c:HL});
  return box(W,H,g,`${p}를 ${e}번 곱하기`,W)}
/** 곱셈식 한 줄(거듭제곱으로 나타내기 문제) */
function prodSVG(list){const t=list.join(' × '),W=Math.max(160,t.length*10+30);return box(W,46,T_(W/2,30,t,{s:20,w:700,f:MF}),'곱셈식',W)}

/** 식 한 줄 */
function eqSVG(t,opt={}){const W=Math.max(150,String(t).length*11+30);return box(W,46,T_(W/2,30,t,{s:20,w:700,f:MF,c:opt.c||INK}),'식',W)}
/** 수 줄 여러 개(약수·배수 나란히). rows=[{lab, vals}] · opt.hl 공통인 수(주황 칸) · opt.ring 동그라미 칠 수 · opt.more 끝에 '…' */
function rowsSVG(rows,opt={}){const lw=96,cw=34,n=Math.max(...rows.map(r=>r.vals.length)),W=lw+n*cw+(opt.more?26:8),H=rows.length*40+10,hl=opt.hl||[];let g='';
  rows.forEach((r,i)=>{const y=30+i*40;g+=T_(lw-8,y,r.lab,{s:13,w:700,a:'end',c:INK});
    r.vals.forEach((v,j)=>{const x=lw+j*cw+cw/2,on=hl.includes(v),rg=opt.ring===v;
      if(on)g+=`<rect x="${x-15}" y="${y-20}" width="30" height="28" rx="7" fill="${HLs}"/>`;
      if(rg)g+=`<circle cx="${x}" cy="${y-6}" r="17" fill="none" stroke="${HL}" stroke-width="2.2"/>`;
      g+=T_(x,y,v,{s:17,w:on?700:400,f:MF,c:on?HL:INK})});
    if(opt.more)g+=T_(lw+r.vals.length*cw+10,y,'…',{s:17,c:GY})});
  return box(W,H,g,'수 줄',W)}

/* ── 4. 문제 생성기 ── */
const PRIMES=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97];
const TRICKY=[9,15,21,27,33,39,49,51,57,63,69,77,87,91];   /* 홀수인데 합성수(소수처럼 보이는 수) */
const EVENS=[4,6,8,10,12,14,16,18,20,22,24,26];
const FAC_N=[12,18,20,24,28,36,40,45,48,50,54,56,60,63,72,75,80,84,90,96,100,108,120,126,135,150];
const facChoices=(n,k)=>{const F=fac(n),ok=facTxt(F);let w=[];
  /* ① 소수가 아닌 수가 남음 */
  const [p,e]=F[0],rest=n/Math.pow(p,e);w.push(!isPrime(rest)&&rest>1?`${pw(p,e)} × ${rest}`:`${p} × ${n/p}`);
  /* ② 지수를 잘못 셈 */
  if(F.length>=2&&F[0][1]!==F[1][1])w.push(facTxt([[F[0][0],F[1][1]],[F[1][0],F[0][1]]].concat(F.slice(2))));else w.push(facTxt(F.map((x,i)=>i===F.length-1?[x[0],x[1]+1]:x)));
  /* ③ 1을 소인수로 넣음 */
  w.push('1 × '+ok);
  w=uniq(w.filter(x=>x!==ok));return rot([ok].concat(w),k)};

GEN.primeJudge=seed=>{const r=mulberry(seed),askP=seed%2===0;
  if(askP){const p=pick(r,PRIMES.slice(4,20)),c=pick(r,TRICKY),e=pick(r,EVENS),ch=[1,e,c,p].sort((a,b)=>a-b).map(String);
    return njP({ptype:'prime:judge',title:'다음 중 <b>소수</b>인 것을 고르시오.',fig:null,steps:[{q:'소수는 어느 것인가요?',type:'choice',choices:ch,ans:String(p),
      hint:'수마다 약수가 몇 개인지 세어 봐요. 1은 약수가 하나뿐이에요.',ok:`${p}의 약수는 1과 ${p}뿐이라 소수예요. ${c} = ${fac(c)[0][0]} × ${c/fac(c)[0][0]}처럼 약수가 더 있으면 합성수, 1은 소수도 합성수도 아니에요.`}]})}
  const c=pick(r,TRICKY),p1=pick(r,PRIMES.slice(4,14)),ch=uniq([1,2,p1,c]).sort((a,b)=>a-b).map(String),d=fac(c)[0][0];
  return njP({ptype:'prime:judge',title:'다음 중 <b>합성수</b>인 것을 고르시오.',fig:null,steps:[{q:'합성수는 어느 것인가요?',type:'choice',choices:ch,ans:String(c),
    hint:'1과 자기 자신 말고 다른 약수가 있는 수를 찾아요. 홀수라고 모두 소수는 아니에요.',ok:`${c} = ${d} × ${c/d}, 1과 ${c} 말고도 약수가 있는 합성수예요. 2는 짝수지만 약수가 1과 2뿐인 소수예요.`}]})};

const POW_B=[[2,3],[2,5],[3,5],[2,7],[3,7],[5,7]];
function powNums(seed){const r=mulberry(seed+11),[p,q]=pick(r,POW_B);let a=ri(r,2,4),b=ri(r,2,4);if(a===b)b=a===4?2:a+1;return{p,q,a,b}}
const powChoices=({p,q,a,b},k)=>rot([`${pw(p,a)} × ${pw(q,b)}`,`${pw(p,b)} × ${pw(q,a)}`,`${p*a} × ${q*b}`,pw(p*q,a+b)],k);
const powList=({p,q,a,b},mixed)=>{const L=Array(a).fill(p).concat(Array(b).fill(q));if(!mixed)return L;const o=[];let i=0,j=a;while(i<a||j<a+b){if(i<a)o.push(L[i++]);if(j<a+b)o.push(L[j++])}return o};
GEN.primePow=seed=>{const N=powNums(seed),{p,q,a,b}=N,ch=powChoices(N,seed);
  return njP({ptype:'prime:pow',title:`<b>${powList(N).join(' × ')}</b>를 거듭제곱을 써서 나타내시오.`,fig:null,finalQ:'거듭제곱으로 나타낸 것은?',steps:[
    {tag:`${p}를 곱한 횟수`,q:`${p}는 몇 번 곱했나요?`,type:'num',ans:a,suffix:'번',hint:`${p}에 하나씩 표시하며 세어 봐요.`},
    {tag:`${q}를 곱한 횟수`,q:`${q}는 몇 번 곱했나요?`,type:'num',ans:b,suffix:'번',hint:`${q}에 하나씩 표시하며 세어 봐요.`},
    {tag:'거듭제곱으로 쓰기',q:'거듭제곱으로 나타낸 것은?',type:'choice',choices:ch,ans:`${pw(p,a)} × ${pw(q,b)}`,hint:'곱한 수를 크게, 곱한 횟수를 오른쪽 위에 작게 써요.',ok:`${p}를 ${a}번, ${q}를 ${b}번 곱했으니 ${pw(p,a)} × ${pw(q,b)}`}]})};

GEN.pfacFac=seed=>{const r=mulberry(seed+3),n=pick(r,FAC_N),F=fac(n),ok=facTxt(F);
  return njP({ptype:'pfac:fac',title:`<b>${n}</b>를 소인수분해하시오.`,fig:{svg:()=>`<div class="figbox">${ladderSVG(n,{upto:1})}</div>`},finalQ:`${n}를 소인수분해한 것은?`,steps:[
    {tag:'가장 작은 소수로 나누기',q:`${n}를 나누어떨어지게 하는 가장 작은 소수는?`,type:'num',ans:F[0][0],hint:'2부터 차례로 나누어떨어지는지 봐요.'},
    {tag:'소인수분해',q:`몫이 소수가 될 때까지 나눴어요. ${n}를 소인수분해한 것은?`,type:'choice',choices:facChoices(n,seed),ans:ok,hint:'곱한 수가 모두 소수인지, 같은 소수를 몇 번 곱했는지 봐요.',ok:`${n} = ${ok}`}]})};

/* [T180] 유형 2 = 소인수분해를 이용해 약수를 모두 구하기(표, 능력 E4 · 선생님 결정 2026-12-12). 개수는 🌳 복합 ①(E6)
 * 소인수 두 개 · 약수 6~9개(보기 글이 휴대폰 한 줄 안팎) */
const DIV_F=[[2,2,3,1],[2,1,3,2],[2,2,5,1],[2,2,7,1],[3,2,5,1],[2,1,5,2],[2,3,3,1],[2,3,5,1],[2,1,3,3],[2,3,7,1],[2,2,3,2],[2,2,5,2],[2,2,11,1],[3,2,7,1],[3,1,5,2],[2,1,7,2],[3,3,5,1]];
const DIV_SMALL=DIV_F.filter(([,a,,b])=>(a+1)*(b+1)===6);
function divNums(seed,pool){const r=mulberry(seed+5),[p,a,q,b]=pick(r,pool||DIV_F);return{p,a,q,b,n:Math.pow(p,a)*Math.pow(q,b),c:(a+1)*(b+1)}}
const powsOf=(p,a)=>Array.from({length:a+1},(_,i)=>pw(p,i).replace(/^\d+⁰$/,'1'));
const divTxt=n=>divisors(n).join(', ');
/** 약수 목록 보기: 바른 것 · 1을 빠뜨림 · 곱하지 않고 거듭제곱만(+ 자기 자신) · 가장 큰 거듭제곱을 빠뜨림(지수 2 이상일 때) */
function divChoices({p,a,q,b,n},k){const ok=divTxt(n),w=[];
  w.push(divisors(n).slice(1).join(', '));
  w.push(uniq([1,...Array.from({length:a},(_,i)=>Math.pow(p,i+1)),...Array.from({length:b},(_,i)=>Math.pow(q,i+1)),n]).sort((x,y)=>x-y).join(', '));
  if(a>=2||b>=2)w.push(divTxt(a>=2?n/p:n/q));
  return rot([ok].concat(uniq(w.filter(x=>x!==ok))),k)}
/** ㉠ 칸: 1도 자기 자신도 아닌 곱한 칸 */
const divCell=({a,b})=>b===1?[a-1||1,1]:[a,1];
GEN.pfacDiv=seed=>{const N=divNums(seed),{p,a,q,b,n}=N,[i,j]=divCell(N),v=Math.pow(p,i)*Math.pow(q,j),col=powsOf(p,a).join(', ');
  return njP({ptype:'pfac:div',title:`표를 이용하여 <b>${pw(p,a)} × ${pw(q,b)}</b>의 약수를 모두 구하시오.`,fig:{svg:()=>`<div class="figbox">${divTableSVG(p,a,q,b,{blank:true,rowQ:true,mark:[i,j]})}</div>`},finalQ:'약수를 모두 바르게 구한 것은?',steps:[
    {tag:'세로에 쓸 수',q:`세로 칸에 쓸 ${pw(p,a)}의 약수는?`,type:'choice',choices:rot(uniq([col,powsOf(p,a).slice(1).join(', ')].concat(a>=2?[powsOf(p,a-1).join(', ')]:[])),seed),ans:col,hint:'1도 약수예요. 1부터 차례로 써 봐요.'},
    {tag:'㉠ 칸',q:`㉠은 ${pw(p,i)} 줄과 ${pw(q,j)} 칸이 만나는 자리예요. ㉠에 들어갈 수는?`,type:'num',ans:v,hint:'세로의 수와 가로의 수를 곱해요.',ok:`㉠ = ${pw(p,i)} × ${pw(q,j)} = ${v}`},
    {tag:'약수 모두',q:'칸을 모두 채웠어요. 약수를 모두 바르게 구한 것은?',type:'choice',choices:divChoices(N,seed+1),ans:divTxt(n),hint:'1과 자기 자신, 곱한 칸까지 빠짐없이 있는지 봐요.',ok:`${pw(p,a)} × ${pw(q,b)}의 약수: ${divTxt(n)}`}]})};
GEN.pfacCnt=GEN.pfacDiv;   /* 옛 기록(유형 2가 약수의 개수였을 때) 복습용 이름 */

const SQ_N=[12,18,20,24,27,28,40,44,45,48,50,52,54,63,72,75,80,90,98,108,112,147,150,162];
const sqOf=n=>{const F=fac(n),odd=F.filter(x=>x[1]%2===1).map(x=>x[0]),k=odd.reduce((s,p)=>s*p,1);return{F,odd,k,sq:n*k,root:Math.round(Math.sqrt(n*k))}};
GEN.pfacSq=seed=>{const r=mulberry(seed+7),n=pick(r,SQ_N),{F,odd,k}=sqOf(n);
  return njP({ptype:'pfac:sq',title:`<b>${n}</b>에 가능한 한 작은 자연수를 곱하여 어떤 자연수의 제곱이 되게 하려고 해요. 곱해야 할 가장 작은 자연수를 구하시오.`,fig:null,finalQ:'곱해야 할 가장 작은 자연수는?',steps:[
    {tag:'소인수분해',q:`${n}를 소인수분해한 것은?`,type:'choice',choices:facChoices(n,seed+1),ans:facTxt(F),hint:'작은 소수부터 나누어 봐요.'},
    {tag:'지수가 홀수인 소인수',q:`${facTxt(F)}에서 지수가 홀수인 소인수를 모두 곱하면?`,type:'num',ans:k,hint:'지수가 1인 소인수도 홀수예요(1, 3, 5 …).',ok:`${odd.join(' × ')}를 곱하면 모든 지수가 짝수가 돼요. ${n} × ${k} = ${n*k} = ${Math.round(Math.sqrt(n*k))}²`}]})};

const GL_PAIRS=[[12,18],[18,24],[20,30],[24,36],[30,45],[36,48],[28,42],[40,60],[48,72],[54,72],[45,60],[60,90],[16,40],[42,56],[24,40],[18,30],[12,30],[36,54],[20,50],[72,90]];
/** 보기 3개: 정답 + 실제로 헷갈리는 꼴(겹치면 다음 것) */
const glChoices=(ok,wr,k)=>rot([ok].concat(uniq(wr.filter(x=>x!==ok)).slice(0,2)),k);
const glNums=seed=>{const r=mulberry(seed+13),[a,b]=pick(r,GL_PAIRS);return{a,b,g:gcd(a,b),l:lcm(a,b)}};
GEN.gclGcf=seed=>{const{a,b,g}=glNums(seed),A=align([a,b]),gs=A.rows[0].map((e,i)=>Math.min(e,A.rows[1][i])),ls=A.rows[0].map((e,i)=>Math.max(e,A.rows[1][i]));
  const ok=facTxt(fromExps(A.ps,gs)),ch=glChoices(ok,[facTxt(fromExps(A.ps,ls)),facTxt(fromExps(A.ps,gs.map((e,i)=>e?ls[i]:0))),facTxt(fac(a*b))],seed);
  return njP({ptype:'gcflcm:gcf',title:`<b>${a}</b>와 <b>${b}</b>의 최대공약수를 구하시오.`,fig:{svg:()=>`<div class="figbox">${alignSVG([a,b])}</div>`},finalQ:'최대공약수는?',steps:[
    {tag:'공통인 소인수 · 작은 지수',q:'최대공약수를 소인수분해한 꼴은?',type:'choice',choices:ch,ans:ok,hint:'두 수에 <b>공통으로</b> 들어 있는 소인수만, 지수는 <b>작은 쪽</b>으로 골라요.'},
    {tag:'최대공약수',q:`${ok}의 값은?`,type:'num',ans:g,hint:'거듭제곱을 먼저 계산하고 곱해요.',ok:`최대공약수 = ${ok} = ${g}`}]})};
GEN.gclLcm=seed=>{const{a,b,l}=glNums(seed+1),A=align([a,b]),gs=A.rows[0].map((e,i)=>Math.min(e,A.rows[1][i])),ls=A.rows[0].map((e,i)=>Math.max(e,A.rows[1][i]));
  const ok=facTxt(fromExps(A.ps,ls)),wrongCommon=facTxt(fromExps(A.ps,ls.map((e,i)=>gs[i]?e:0)));
  const ch=glChoices(ok,[facTxt(fromExps(A.ps,gs)),wrongCommon,facTxt(fac(a*b))],seed);
  return njP({ptype:'gcflcm:lcm',title:`<b>${a}</b>와 <b>${b}</b>의 최소공배수를 구하시오.`,fig:{svg:()=>`<div class="figbox">${alignSVG([a,b])}</div>`},finalQ:'최소공배수는?',steps:[
    {tag:'모든 소인수 · 큰 지수',q:'최소공배수를 소인수분해한 꼴은?',type:'choice',choices:ch,ans:ok,hint:'두 수에 들어 있는 소인수를 <b>모두</b>, 지수는 <b>큰 쪽</b>으로 골라요.'},
    {tag:'최소공배수',q:`${ok}의 값은?`,type:'num',ans:l,hint:'거듭제곱을 먼저 계산하고 곱해요.',ok:`최소공배수 = ${ok} = ${l}`}]})};

GEN.prime=seed=>[GEN.primeJudge,GEN.primePow][seed%2](seed);
GEN.primeStep=seed=>GEN.primePow(seed);
GEN.pfac=seed=>[GEN.pfacFac,GEN.pfacDiv,GEN.pfacSq][seed%3](seed);
GEN.pfacStep=seed=>GEN.pfacFac(seed);
GEN.gclStep=seed=>GEN.gclGcf(seed);
GEN.gcflcm=seed=>[GEN.gclGcf,GEN.gclLcm][seed%2](seed);
GEN.gcflcmStep=seed=>GEN.gclGcf(seed);

/* ── 5. PTYPES & 전역 계약 등록 ── */
Object.assign(PTYPES,{
  prime:[
    {no:1,nm:'소수와 합성수 구별하기',tb:'01 소인수분해',key:'약수가 <b>1과 자기 자신 2개뿐</b>이면 소수, 3개 이상이면 합성수 · <b>1은 둘 다 아니에요</b>',pt:['prime:judge'],src:['primeJudge']},
    {no:2,nm:'거듭제곱으로 나타내기',tb:'01 소인수분해',key:'같은 수를 곱한 <b>횟수</b>를 오른쪽 위에 작게: 2 × 2 × 2 = <b>2³</b>',pt:['prime:pow'],src:['primePow']}
  ],
  pfac:[
    {no:1,nm:'소인수분해하기',tb:'01 소인수분해',key:'작은 소수부터 나누어 <b>몫이 소수가 될 때까지</b> · 같은 소수는 거듭제곱으로',pt:['pfac:fac'],src:['pfacFac']},
    {no:2,nm:'약수 모두 구하기',tb:'01 소인수분해',key:'세로·가로에 <b>1부터</b> 각 거듭제곱의 약수를 쓰고 <b>칸마다 곱해요</b>',pt:['pfac:div'],src:['pfacDiv']},
    {no:3,nm:'제곱인 수 만들기',tb:'01 소인수분해',key:'소인수분해해서 <b>지수가 홀수인 소인수</b>를 곱하면 모든 지수가 짝수',pt:['pfac:sq'],src:['pfacSq']}
  ],
  gcflcm:[
    {no:1,nm:'최대공약수 구하기',tb:'02 최대공약수와 최소공배수',key:'<b>공통인</b> 소인수만, 지수는 <b>작은 쪽</b>',pt:['gcflcm:gcf'],src:['gclGcf']},
    {no:2,nm:'최소공배수 구하기',tb:'02 최대공약수와 최소공배수',key:'<b>모든</b> 소인수를, 지수는 <b>큰 쪽</b>',pt:['gcflcm:lcm'],src:['gclLcm']}
  ]
});
['prime','pfac','gcflcm'].forEach(lid=>{
  PTYPES[lid].forEach(ty=>{const g=tyKey(lid,ty.no);GEN[g]=seed=>GEN[ty.src[0]](seed);LESSON_OF[g]=lid});
  GEN['mix_'+lid]=seed=>{const L=PTYPES[lid];return GEN[tyKey(lid,L[seed%L.length].no)](Math.floor(seed/L.length)+1)};
  LESSON_OF['mix_'+lid]=lid;LESSON_OF[lid]=lid;
});
['primeJudge','primePow','primeStep'].forEach(g=>LESSON_OF[g]='prime');
['pfacFac','pfacDiv','pfacCnt','pfacSq','pfacStep'].forEach(g=>LESSON_OF[g]='pfac');
['gclGcf','gclLcm','gclStep','gcflcmStep'].forEach(g=>LESSON_OF[g]='gcflcm');
Object.assign(STEPGEN,{prime:GEN.primeStep,pfac:GEN.pfacStep,gcflcm:GEN.gcflcmStep});
if(typeof CALC_FOR==='object'&&CALC_FOR)Object.assign(CALC_FOR,{prime:['facts','pow'],pfac:['div','gcd','mul'],gcflcm:['gcd','mul']});
/* 차시 ↔ 바탕 계산 표(js/05-calc-list.js)에 이 단원 칸을 덧붙여요 */
if(typeof LESSON_BASE_CALC==='object'&&LESSON_BASE_CALC)Object.assign(LESSON_BASE_CALC,{prime:['facts','pow'],pfac:['div','gcd','mul'],gcflcm:['gcd','mul']});
if(typeof PTYPE_NM==='object'&&PTYPE_NM)Object.assign(PTYPE_NM,{
  'prime:judge':'1차시 · 소수와 합성수','prime:pow':'1차시 · 거듭제곱','pfac:fac':'2차시 · 소인수분해','pfac:div':'2차시 · 약수 모두 구하기','pfac:cnt':'2차시 · 약수의 개수','pfac:sq':'2차시 · 제곱인 수',
  'gcflcm:gcf':'3차시 · 최대공약수','gcflcm:lcm':'3차시 · 최소공배수'});
const addT=(k,o)=>{if(typeof TERMS==='object'&&TERMS&&!TERMS[k])TERMS[k]=o};
addT('소수',{k:'1학년 · 소인수분해',b:'<p>1보다 큰 자연수 중에서 1과 자기 자신만을 약수로 가지는 수예요. 예) 2, 3, 5, 7, 11</p>'});
addT('합성수',{k:'1학년 · 소인수분해',b:'<p>1보다 큰 자연수 중에서 소수가 아닌 수예요. 약수가 3개 이상이에요. 1은 소수도 합성수도 아니에요.</p>'});
addT('거듭제곱',{k:'1학년 · 소인수분해',b:'<p>같은 수나 문자를 여러 번 곱한 것을 간단히 나타낸 것이에요. 2 × 2 × 2 = 2³에서 2를 <b>밑</b>, 3을 <b>지수</b>라고 해요.</p>'});
addT('소인수',{k:'1학년 · 소인수분해',b:'<p>어떤 수의 약수 중에서 소수인 것이에요. 12의 소인수는 2, 3이에요.</p>'});
addT('소인수분해',{k:'1학년 · 소인수분해',b:'<p>자연수를 소인수들만의 곱으로 나타내는 것이에요. 12 = 2² × 3</p>'});
addT('최대공약수',{k:'1학년 · 소인수분해',b:'<p>공약수 중에서 가장 큰 수예요. 두 수의 공약수는 모두 최대공약수의 약수예요.</p>'});
addT('최소공배수',{k:'1학년 · 소인수분해',b:'<p>공배수 중에서 가장 작은 수예요. 두 수의 공배수는 모두 최소공배수의 배수예요.</p>'});
addT('서로소',{k:'1학년 · 소인수분해',b:'<p>최대공약수가 1인 두 자연수예요. 예) 8과 15</p>'});

window.HG_LES=window.HG_LES||{};
window.HG_LES._prime={INK,BL,BLs,HL,HLs,GY,LN,MF,SF,sup,pw,fac,facTxt,valOf,isPrime,nDiv,divisors,gcd,lcm,align,fromExps,nj,njP,rot,uniq,
  box,T_,eqSVG,rowsSVG,numCardSVG,tilesSVG,ladderRows,ladderSVG,alignSVG,divTableSVG,powChainSVG,prodSVG,
  PRIMES,TRICKY,EVENS,FAC_N,facChoices,powNums,powChoices,powList,DIV_F,DIV_SMALL,divNums,powsOf,divTxt,divChoices,divCell,SQ_N,sqOf,GL_PAIRS,glNums};
})();
