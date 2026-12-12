/* [T133] Ⅴ 기본 도형('basic') · Ⅵ 평면도형의 성질 중 다각형('pgon') — 임시판. 단원 등록 · 그림 · 문제 생성기.
   차시 글은 lessons/_geo/content.js, 공용 틀은 js/06k-temp-kit.js(HG_TEMP). 글 · 숫자는 AI가 썼고 선생님 검토 전이에요. */
(()=>{
'use strict';
const K=window.HG_TEMP,{njP,choices,box,T_,INK,BL,HL,GY,LN,MF,fig,ng}=K;

K.unit('basic',{name:'기본 도형',ch:'기본 도형',sub:'1학년 2학기 · Ⅴ단원',start:'기본 도형 시작하기'},[
  {id:'pline',title:'점, 선, 면',sub:'교점 · 교선 · 직선 · 반직선 · 선분 · 중점',tb:'01 기본 도형'},
  {id:'bangle',title:'각과 맞꼭지각',sub:'예각 · 직각 · 둔각 · 평각 · 맞꼭지각',tb:'01 기본 도형'},
  {id:'posr',title:'위치 관계',sub:'평행 · 만난다 · 꼬인 위치',tb:'02 위치 관계'},
  {id:'paral',title:'평행선의 성질',sub:'동위각 · 엇각',tb:'02 위치 관계'},
  {id:'tricon',title:'삼각형의 작도',sub:'세 변의 길이 조건 · 하나로 정해지는 조건',tb:'03 작도와 합동'},
  {id:'congr',title:'삼각형의 합동',sub:'SSS · SAS · ASA 합동',tb:'03 작도와 합동'}]);
K.unit('pgon',{name:'다각형',ch:'평면도형의 성질',sub:'1학년 2학기 · Ⅵ단원',start:'다각형 시작하기'},[
  {id:'pgon1',title:'다각형과 삼각형의 각',sub:'내각 · 외각 · 삼각형의 외각',tb:'01 다각형'},
  {id:'pgon2',title:'다각형의 내각과 외각의 합',sub:'대각선의 개수 · 내각의 합 · 정다각형',tb:'01 다각형'}]);

const R=seed=>mulberry(seed>>>0);
const rad=d=>d*Math.PI/180,f1=v=>Math.round(v*10)/10;
const it=(x,y,t,o={})=>T_(x,y,t,Object.assign({f:MF,i:true,s:17},o));

/* ── 그림 ── */
/** 한 직선 위의 점들: pts 글자들, seg [시작, 끝] 굵게 */
function lineSVG(pts,o={}){const w=360,y=50,x0=50,dx=(w-100)/(pts.length-1);
  return box(w,90,`<line x1="16" y1="${y}" x2="${w-16}" y2="${y}" stroke="${INK}" stroke-width="2"/>`+pts.map((p,i)=>`<circle cx="${x0+i*dx}" cy="${y}" r="4.5" fill="${INK}"/>`+it(x0+i*dx,y-14,p)
    +(o.lab&&o.lab[i]?T_(x0+(i+.5)*dx,y+28,o.lab[i],{s:15,c:BL}):'')).join(''),'한 직선 위의 점 '+pts.join(', '))}
/** 두 직선이 만나서 생기는 네 각: labs [오른쪽, 위, 왼쪽, 아래] */
function crossSVG(labs,th){th=th||50;const c=[170,95],L=130,a=rad(th);
  const p=(ang,r)=>[f1(c[0]+r*Math.cos(ang)),f1(c[1]-r*Math.sin(ang))];
  const [x1,y1]=p(0,L),[x2,y2]=p(Math.PI,L),[x3,y3]=p(a,L*.75),[x4,y4]=p(a+Math.PI,L*.75);
  const mid=[a/2,(a+Math.PI)/2,a/2+Math.PI,(a+3*Math.PI)/2];
  return box(340,190,`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${INK}" stroke-width="2"/><line x1="${x3}" y1="${y3}" x2="${x4}" y2="${y4}" stroke="${INK}" stroke-width="2"/>`
    +labs.map((t,i)=>{if(!t)return'';const [x,y]=p(mid[i],i%2?44:52);return T_(x,y+5,t,{s:15,c:/x/.test(t)?HL:BL,w:700})}).join(''),'두 직선이 만나서 생기는 각')}
/** 평행한 두 직선 l, m과 한 직선: given {pos:'P.ur', t}, ask pos */
const POS={ur:0,ul:1,ll:2,lr:3};
function parSVG(given,ask,th){th=th||60;const a=rad(th),Y=[60,150],w=360;
  const xs=Y.map(y=>180+(105-y)/Math.tan(a));
  const p=(c,ang,r)=>[f1(c[0]+r*Math.cos(ang)),f1(c[1]-r*Math.sin(ang))];
  const mid=[a/2,(a+Math.PI)/2,a/2+Math.PI,(a+3*Math.PI)/2];
  const lab=(spec,txt,col)=>{const [pt,pos]=spec.split('.'),c=[xs[pt==='P'?0:1],Y[pt==='P'?0:1]],[x,y]=p(c,mid[POS[pos]],34);return T_(x,y+5,txt,{s:15,c:col,w:700})};
  const [t1,t2]=[p([xs[0],Y[0]],a,50),p([xs[1],Y[1]],a+Math.PI,50)];
  return box(w,210,`<line x1="20" y1="${Y[0]}" x2="${w-20}" y2="${Y[0]}" stroke="${INK}" stroke-width="2"/><line x1="20" y1="${Y[1]}" x2="${w-20}" y2="${Y[1]}" stroke="${INK}" stroke-width="2"/>`
    +`<line x1="${t1[0]}" y1="${t1[1]}" x2="${t2[0]}" y2="${t2[1]}" stroke="${INK}" stroke-width="2"/>`+it(w-14,Y[0]-8,'l',{a:'end'})+it(w-14,Y[1]-8,'m',{a:'end'})+T_(30,Y[0]+(Y[1]-Y[0])/2+5,'l ∥ m',{s:14,c:GY,a:'start'})
    +lab(given.pos,given.t+'°',BL)+lab(ask,'x',HL),'평행한 두 직선과 한 직선')}
/** 평행선 사이 꺾인 선: ∠x = a + b */
function zigSVG(a,b){const w=340,Y=[40,170],P=[120,105];
  const A2=[P[0]+(Y[0]-P[1])*-1/Math.tan(rad(a)),Y[0]],B2=[P[0]+(Y[1]-P[1])/Math.tan(rad(b)),Y[1]];
  return box(w,210,`<line x1="20" y1="${Y[0]}" x2="${w-20}" y2="${Y[0]}" stroke="${INK}" stroke-width="2"/><line x1="20" y1="${Y[1]}" x2="${w-20}" y2="${Y[1]}" stroke="${INK}" stroke-width="2"/>`
    +`<polyline points="${f1(A2[0])},${Y[0]} ${P[0]},${P[1]} ${f1(B2[0])},${Y[1]}" fill="none" stroke="${INK}" stroke-width="2"/>`
    +T_(f1(A2[0])-26,Y[0]+22,a+'°',{s:15,c:BL,w:700})+T_(f1(B2[0])-26,Y[1]-10,b+'°',{s:15,c:BL,w:700})+it(P[0]+26,P[1]+6,'x',{c:HL,w:700})
    +it(w-14,Y[0]-8,'l',{a:'end'})+it(w-14,Y[1]-8,'m',{a:'end'})+T_(w-60,Y[0]+(Y[1]-Y[0])/2+5,'l ∥ m',{s:14,c:GY}),'평행한 두 직선 사이의 꺾인 선',300)}
/** 삼각형: labs 꼭짓점 글자, side {AB:'5 cm'…}, ang {A:'50°'…}, ext 외각 표시 꼭짓점 */
function triSVG(o={}){const V=o.V||[[60,170],[290,170],[120,40]],N=o.N||['A','B','C'],w=o.w||340,dx=o.dx||0;const P=V.map(([x,y])=>[x+dx,y]);
  let s=`<polygon points="${P.map(p=>p.join(',')).join(' ')}" fill="${o.fill||'#f6f8fc'}" stroke="${INK}" stroke-width="2"/>`;
  const cen=[(P[0][0]+P[1][0]+P[2][0])/3,(P[0][1]+P[1][1]+P[2][1])/3];
  P.forEach((p,i)=>{const v=[p[0]-cen[0],p[1]-cen[1]],l=Math.hypot(...v);s+=it(f1(p[0]+v[0]/l*16),f1(p[1]+v[1]/l*16+5),N[i])});
  if(o.ext){const i=N.indexOf(o.ext),p=P[i],q=P[(i+2)%3],d=[p[0]-q[0],p[1]-q[1]],l=Math.hypot(...d);s+=`<line x1="${p[0]}" y1="${p[1]}" x2="${f1(p[0]+d[0]/l*70)}" y2="${f1(p[1]+d[1]/l*70)}" stroke="${INK}" stroke-width="2" stroke-dasharray="0"/>`}
  Object.entries(o.side||{}).forEach(([k,t])=>{const i=N.indexOf(k[0]),j=N.indexOf(k[1]),m=[(P[i][0]+P[j][0])/2,(P[i][1]+P[j][1])/2],v=[m[0]-cen[0],m[1]-cen[1]],l=Math.hypot(...v);s+=T_(f1(m[0]+v[0]/l*18),f1(m[1]+v[1]/l*18+5),t,{s:14,c:BL})});
  Object.entries(o.ang||{}).forEach(([k,t])=>{const i=N.indexOf(k),p=P[i],v=[cen[0]-p[0],cen[1]-p[1]],l=Math.hypot(...v),x=/x/.test(t);s+=T_(f1(p[0]+v[0]/l*(x?30:36)),f1(p[1]+v[1]/l*(x?30:36)+5),t,{s:14,c:x?HL:BL,w:700})});
  if(o.extLab){const i=N.indexOf(o.ext),p=P[i];s+=T_(p[0]+30,p[1]-10,o.extLab,{s:14,c:/x/.test(o.extLab)?HL:BL,w:700})}
  return box(w,o.h||200,s,'삼각형 '+N.join(''),o.mw)}
/** 정다각형 n개 변 + 한 꼭짓점에서 그은 대각선 */
function polySVG(n,o={}){const c=[110,105],r=82,P=[...Array(n)].map((_,i)=>[f1(c[0]+r*Math.cos(rad(-90+360*i/n))),f1(c[1]+r*Math.sin(rad(-90+360*i/n)))]);
  let s=`<polygon points="${P.map(p=>p.join(',')).join(' ')}" fill="#f6f8fc" stroke="${INK}" stroke-width="2"/>`;
  if(o.diag)for(let j=2;j<n-1;j++)s+=`<line x1="${P[0][0]}" y1="${P[0][1]}" x2="${P[j][0]}" y2="${P[j][1]}" stroke="${HL}" stroke-width="1.8"/>`;
  if(o.tri)for(let j=2;j<n-1;j++)s+=`<line x1="${P[0][0]}" y1="${P[0][1]}" x2="${P[j][0]}" y2="${P[j][1]}" stroke="${BL}" stroke-width="1.6" stroke-dasharray="5 4"/>`;
  return box(220,210,s,n+'각형',220)}
/* 입체(위치 관계): 직육면체 · 삼각기둥 좌표와 그림 */
const SOL={
  cub:{nm:'직육면체',P:{A:[0,0,1],B:[1,0,1],C:[1,1,1],D:[0,1,1],E:[0,0,0],F:[1,0,0],G:[1,1,0],H:[0,1,0]},
    E:['AB','BC','CD','DA','EF','FG','GH','HE','AE','BF','CG','DH'],hid:['HE','GH','DH'],F:['ABCD','EFGH','ABFE','BCGF','CDHG','DAEH']},
  tri:{nm:'삼각기둥',P:{A:[0,0,1],B:[1,0,1],C:[.5,1,1],D:[0,0,0],E:[1,0,0],F:[.5,1,0]},
    E:['AB','BC','CA','DE','EF','FD','AD','BE','CF'],hid:['EF','FD','CF'],F:['ABC','DEF','ABED','BCFE','CADF']}};
const sub=(a,b)=>a.map((v,i)=>v-b[i]),crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],zero=v=>v.every(x=>Math.abs(x)<1e-9);
function rel(S,e1,e2){if(e1===e2)return'same';const s1=new Set(e1),sh=[...e2].some(c=>s1.has(c));if(sh)return'meet';
  const d1=sub(S.P[e1[1]],S.P[e1[0]]),d2=sub(S.P[e2[1]],S.P[e2[0]]);return zero(crs(d1,d2))?'par':'skew'}
const relCount=(S,e,k)=>S.E.filter(x=>rel(S,e,x)===k).length;
function solSVG(S,hi){const W=170,H=110,dx=70,dy=46,pr=([x,y,z])=>[f1(40+x*W+y*dx),f1(40+dy+H-z*H-y*dy)];
  let s=S.E.map(e=>{const [a,b]=[pr(S.P[e[0]]),pr(S.P[e[1]])],h=S.hid.includes(e)||S.hid.includes(e[1]+e[0]),on=hi&&(hi===e);
    return`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${on?HL:INK}" stroke-width="${on?3.4:2}"${h?' stroke-dasharray="6 5"':''}/>`}).join('');
  const cen=pr([.5,.5,.5]);
  Object.entries(S.P).forEach(([k,p])=>{const q=pr(p),v=[q[0]-cen[0],q[1]-cen[1]],l=Math.hypot(...v)||1;s+=it(f1(q[0]+v[0]/l*14),f1(q[1]+v[1]/l*14+5),k)});
  return box(330,220,s,S.nm,330)}

/* ── 점, 선, 면(pline) ── */
const SOLIDS=[['삼각기둥',6,9],['사각기둥',8,12],['오각기둥',10,15],['육각기둥',12,18],['삼각뿔',4,6],['사각뿔',5,8],['오각뿔',6,10],['육각뿔',7,12]];
GEN.plineCnt=seed=>{const r=R(seed),[nm,v,e]=pick(r,SOLIDS),k=seed%3;
  const Q=[['교점의 개수',v,'교점은 꼭짓점과 같아요.','를','는'],['교선의 개수',e,'교선은 모서리와 같아요.','를','는'],['교점의 개수와 교선의 개수의 합',v+e,'교점(꼭짓점)과 교선(모서리)을 각각 세어 더해요.','을','은']][k];
  return njP({ptype:'pline:t1',title:`<b>${nm}</b>에서 <b>${Q[0]}</b>${Q[3]} 구하시오.`,fig:null,finalQ:Q[0]+Q[4]+'?',steps:[
    {tag:Q[0],q:Q[0]+Q[4]+'?',type:'num',ans:Q[1],suffix:'개',hint:Q[2],ok:`${nm}: 꼭짓점 ${v}개, 모서리 ${e}개 → ${Q[1]}개`}]})};
const LETTERS=[['A','B','C'],['P','Q','R'],['L','M','N'],['A','O','B']];
/** 알파벳 뒤 조사: L·M·N·R은 받침소리(엘 · 엠 · 엔 · 알) */
const lp=(L,j)=>{const b=/[LMNR]$/.test(L);return L+(j==='와'?(b?'과':'와'):j==='가'?(b?'이':'가'):j)};
GEN.plineRay=seed=>{const r=R(seed+3),[a,b,c]=pick(r,LETTERS),k=seed%3;
  const S=[{q:`반직선 ${a}${b}`,ok:`반직선 ${a}${c}`,wr:[`반직선 ${b}${a}`,`반직선 ${b}${c}`,`선분 ${a}${c}`],why:`시작점 ${lp(a,'가')} 같고 방향이 같아서 반직선 ${a}${b} = 반직선 ${a}${c}`},
    {q:`반직선 ${c}${b}`,ok:`반직선 ${c}${a}`,wr:[`반직선 ${b}${c}`,`반직선 ${a}${c}`,`선분 ${c}${a}`],why:`시작점 ${lp(c,'가')} 같고 방향이 같아서 반직선 ${c}${b} = 반직선 ${c}${a}`},
    {q:`직선 ${a}${b}`,ok:`직선 ${b}${c}`,wr:[`반직선 ${a}${b}`,`선분 ${a}${c}`,`반직선 ${c}${b}`],why:'세 점이 한 직선 위에 있어서 어느 두 점으로 정해도 같은 직선이에요.'}][k];
  return njP({ptype:'pline:t2',title:`세 점 ${a}, ${b}, ${lp(c,'가')} 이 순서로 한 직선 위에 있어요. <b>${S.q}</b>${/[LMNR]$/.test(S.q)?'과':'와'} 같은 것을 고르시오.`,fig:fig(()=>lineSVG([a,b,c])),finalQ:'같은 것은?',steps:[
    {tag:'시작점과 방향',q:`${S.q}${/[LMNR]$/.test(S.q)?'과':'와'} 같은 것은?`,type:'choice',choices:choices(S.ok,S.wr,seed),ans:S.ok,hint:'반직선은 시작점과 뻗는 방향이 모두 같아야 같아요.',ok:S.why}]})};
GEN.plineMid=seed=>{const r=R(seed+5),k=ri(r,2,7),AB=4*k,ask=seed%2;
  return njP({ptype:'pline:t3',title:`점 M은 선분 AB의 중점이고, 점 N은 선분 MB의 중점이에요. <b>AB = ${AB} cm</b>일 때, <b>${ask?'AN':'MN'}</b>의 길이를 구하시오.`,fig:fig(()=>lineSVG(['A','M','N','B'])),finalQ:`${ask?'AN':'MN'}의 길이는?`,steps:[
    {tag:'AM = MB',q:'MB의 길이는?',type:'num',ans:2*k,suffix:'cm',hint:'중점은 선분을 똑같이 둘로 나눠요.'},
    {tag:ask?'AN = AM + MN':'MN = MB의 반',q:`${ask?'AN':'MN'}의 길이는?`,type:'num',ans:ask?3*k:k,suffix:'cm',hint:ask?'AM과 MN을 더해요.':'MB를 똑같이 둘로 나눠요.',ok:ask?`AM ${2*k} + MN ${k} = ${3*k} cm`:`MN = ${2*k} ÷ 2 = ${k} cm`}]})};

/* ── 각과 맞꼭지각(bangle) ── */
GEN.bangleKind=seed=>{const r=R(seed+7),k=seed%5,d=[ri(r,10,85),90,ri(r,95,175),180,ri(r,20,170)][k],ok=d<90?'예각':d===90?'직각':d<180?'둔각':'평각';
  return njP({ptype:'bangle:t1',title:`크기가 <b>${d}°</b>인 각은 어떤 각인지 고르시오.`,fig:null,finalQ:'어떤 각?',steps:[
    {tag:'각의 분류',q:`${d}°인 각은?`,type:'choice',choices:['예각','직각','둔각','평각'],ans:ok,hint:'90°보다 작으면 예각, 90°보다 크고 180°보다 작으면 둔각이에요.',ok:`${d}°는 ${ok}이에요.`}]})};
GEN.bangleVert=seed=>{const r=R(seed+11),k=seed%2;
  if(k===0){const x=ri(r,10,30),a=ri(r,3,5),c=ri(r,1,a-2);let b=ri(r,5,30);const d=a*x+b-c*x;const th=a*x+b;if(th>=170||th<=10)return GEN.bangleVert(seed+2);
    const L1=`${a}x + ${b}°`.replace(/^1x/,'x'),L2=`${c===1?'':c}x + ${d}°`;
    return njP({ptype:'bangle:t2',title:`두 직선이 만나서 생긴 맞꼭지각이 <b>${L1}</b>, <b>${L2}</b>예요. x의 값을 구하시오.`,fig:fig(()=>crossSVG([L1,'',L2,''],th)),finalQ:'x의 값은?',steps:[
      {tag:'맞꼭지각은 같아요',q:'세울 수 있는 식은?',type:'choice',choices:choices(`${L1.replace('°','')} = ${L2.replace('°','')}`,[`${L1.replace('°','')} + ${L2.replace('°','')} = 180`,`${L1.replace('°','')} = 90`],seed),ans:`${L1.replace('°','')} = ${L2.replace('°','')}`,hint:'마주 보는 두 각의 크기는 같아요.'},
      {tag:'풀기',q:'x = ?',type:'num',ans:x,hint:`${a-c===1?'':a-c}x = ${d-b}`,ok:`${a-c===1?'':a-c}x = ${d-b} → x = ${x}`}]})}
  const t=ri(r,25,80),ans=180-t;
  return njP({ptype:'bangle:t2',title:`두 직선이 만나서 생긴 한 각이 <b>${t}°</b>예요. 그림에서 ∠x의 크기를 구하시오.`,fig:fig(()=>crossSVG([t+'°','x','',''],t)),finalQ:'∠x는?',steps:[
    {tag:'평각 = 180°',q:'∠x와 '+t+'°를 더하면?',type:'num',ans:180,suffix:'°',hint:'한 직선을 이루는 두 각의 합이에요.'},
    {tag:'∠x',q:'∠x는?',type:'num',ans,suffix:'°',hint:`180 − ${t}`,ok:`∠x = 180° − ${t}° = ${ans}°`}]})};

/* ── 위치 관계(posr) ── */
const RELNM={par:'평행한',meet:'만나는',skew:'꼬인 위치에 있는'};
GEN.posrEdge=seed=>{const r=R(seed+13),S=SOL[seed%2?'tri':'cub'],e=pick(r,S.E),k=['par','meet'][Math.floor(seed/2)%2],n=relCount(S,e,k);
  return njP({ptype:'posr:t1',title:`그림의 ${S.nm}에서 모서리 <b>${e}</b>와 <b>${RELNM[k]}</b> 모서리는 모두 몇 개인지 구하시오.`,fig:fig(()=>solSVG(S,e)),finalQ:'몇 개?',steps:[
    {tag:RELNM[k]+' 모서리',q:`모서리 ${e}와 ${RELNM[k]} 모서리의 개수는?`,type:'num',ans:n,suffix:'개',hint:k==='par'?'같은 방향으로 나란히 가는 모서리를 찾아요.':`꼭짓점 ${e[0]}, ${e[1]}에서 나가는 다른 모서리를 세요.`,
      ok:`${S.E.filter(x=>rel(S,e,x)===k).join(', ')} → ${n}개`}]})};
GEN.posrSkew=seed=>{const r=R(seed+17),S=SOL[seed%2?'tri':'cub'],e=pick(r,S.E),n=relCount(S,e,'skew'),p=relCount(S,e,'par'),m=relCount(S,e,'meet');
  return njP({ptype:'posr:t2',title:`그림의 ${S.nm}에서 모서리 <b>${e}</b>와 <b>꼬인 위치</b>에 있는 모서리는 모두 몇 개인지 구하시오.`,fig:fig(()=>solSVG(S,e)),finalQ:'꼬인 위치는 몇 개?',steps:[
    {tag:'만나는 모서리',q:`모서리 ${e}와 만나는 모서리는?`,type:'num',ans:m,suffix:'개',hint:`꼭짓점 ${e[0]}, ${e[1]}에서 나가는 모서리예요.`},
    {tag:'평행한 모서리',q:'평행한 모서리는?',type:'num',ans:p,suffix:'개',hint:'같은 방향으로 나란한 모서리예요.'},
    {tag:'꼬인 위치',q:'꼬인 위치에 있는 모서리는?',type:'num',ans:n,suffix:'개',hint:`전체 ${S.E.length}개에서 자기 자신, 만나는 것, 평행한 것을 빼요.`,ok:`${S.E.length} − 1 − ${m} − ${p} = ${n}개`}]})};

/* ── 평행선의 성질(paral) ── */
GEN.paralAng=seed=>{const r=R(seed+19),t=ri(r,40,80),kind=seed%3,giv=['P.ur','P.ll','P.ur'][kind],ask=['Q.ur','Q.ur','Q.ul'][kind],ans=[t,t,180-t][kind],nm=['동위각','엇각','평각과 동위각'][kind];
  return njP({ptype:'paral:t1',title:`그림에서 <b>l ∥ m</b>일 때, ∠x의 크기를 구하시오.`,fig:fig(()=>parSVG({pos:giv,t},ask,t)),finalQ:'∠x는?',steps:[
    {tag:nm,q:'∠x는?',type:'num',ans,suffix:'°',hint:kind===2?'먼저 x의 동위각을 찾고, 한 직선을 이루는 두 각의 합이 180°임을 써요.':'평행한 두 직선에서 동위각, 엇각의 크기는 같아요.',ok:kind===2?`∠x = 180° − ${t}° = ${ans}°`:`${nm}이라 ∠x = ${t}°`}]})};
GEN.paralZig=seed=>{const r=R(seed+23),a=ri(r,25,60),b=ri(r,25,60);
  return njP({ptype:'paral:t2',title:`그림에서 <b>l ∥ m</b>일 때, ∠x의 크기를 구하시오.`,fig:fig(()=>zigSVG(a,b)),finalQ:'∠x는?',steps:[
    {tag:'보조선 긋기',q:'꺾인 점을 지나 l, m과 평행한 보조선을 그으면 ∠x는 두 각으로 나뉘어요. 위쪽 부분은?',type:'num',ans:a,suffix:'°',hint:'위쪽 부분은 l과 엇각이에요.'},
    {tag:'∠x',q:'∠x는?',type:'num',ans:a+b,suffix:'°',hint:'아래쪽 부분은 m과 엇각이에요. 두 부분을 더해요.',ok:`∠x = ${a}° + ${b}° = ${a+b}°`}]})};

/* ── 삼각형의 작도(tricon) ── */
GEN.triconSide=seed=>{const r=R(seed+29),a=ri(r,3,8),b=ri(r,3,8),ok=[a,b,a+b-1].sort((x,y)=>x-y).join(' cm, ')+' cm',w1=[a,b,a+b].sort((x,y)=>x-y).join(' cm, ')+' cm',w2=[a,b,a+b+2].sort((x,y)=>x-y).join(' cm, ')+' cm',w3=[1,1,a+1].join(' cm, ')+' cm';
  return njP({ptype:'tricon:t1',title:'세 변의 길이가 다음과 같을 때, <b>삼각형을 그릴 수 있는</b> 것을 고르시오.',fig:null,finalQ:'그릴 수 있는 것은?',steps:[
    {tag:'가장 긴 변 < 나머지 두 변의 합',q:'삼각형을 그릴 수 있는 것은?',type:'choice',choices:choices(ok,[w1,w2,w3],seed),ans:ok,hint:'가장 긴 변의 길이가 나머지 두 변의 길이의 합보다 작아야 해요.',ok:`${ok}: 가장 긴 변 ${a+b-1}이 ${Math.min(a,b)} + ${Math.max(a,b)} = ${a+b}보다 작아요.`}]})};
const DET=[
  {ok:'AB, BC, CA의 길이',wr:['∠A, ∠B, ∠C의 크기','AB, BC의 길이와 ∠A','AB의 길이와 ∠C']},
  {ok:'AB, BC의 길이와 ∠B',wr:['AB, BC의 길이와 ∠A','∠A, ∠B, ∠C의 크기','BC의 길이와 ∠A']},
  {ok:'AB의 길이와 ∠A, ∠B',wr:['AB, AC의 길이와 ∠B','∠A, ∠B, ∠C의 크기','AB, BC의 길이와 ∠C']}];
GEN.triconDet=seed=>{const r=R(seed+31),o=pick(r,DET);
  return njP({ptype:'tricon:t2',title:'△ABC가 <b>하나로 정해지는</b> 것을 고르시오.',fig:fig(()=>triSVG()),finalQ:'하나로 정해지는 것은?',steps:[
    {tag:'하나로 정해지는 조건',q:'하나로 정해지는 것은?',type:'choice',choices:choices(o.ok,o.wr,seed),ans:o.ok,hint:'세 변 / 두 변과 그 끼인각 / 한 변과 그 양 끝 각이면 하나로 정해져요.',ok:`${o.ok}: 삼각형이 하나로 정해지는 조건이에요.`}]})};

/* ── 삼각형의 합동(congr) ── */
const CONG=[
  {g:'AB = DE, BC = EF, CA = FD',ok:'SSS 합동'},{g:'AB = DE, BC = EF, ∠B = ∠E',ok:'SAS 합동'},{g:'BC = EF, ∠B = ∠E, ∠C = ∠F',ok:'ASA 합동'},
  {g:'AC = DF, ∠A = ∠D, ∠C = ∠F',ok:'ASA 합동'},{g:'AB = DE, AC = DF, ∠A = ∠D',ok:'SAS 합동'}];
GEN.congrCond=seed=>{const o=CONG[seed%CONG.length];
  return njP({ptype:'congr:t1',title:`△ABC와 △DEF에서 <b>${o.g}</b>일 때, 두 삼각형은 어떤 합동 조건으로 합동인지 고르시오.`,fig:null,finalQ:'합동 조건은?',steps:[
    {tag:'주어진 것 세기',q:'합동 조건은?',type:'choice',choices:['SSS 합동','SAS 합동','ASA 합동'],ans:o.ok,hint:'변(S)과 각(A)이 몇 개, 어떤 차례로 주어졌는지 봐요. 각이 두 변 사이에 끼어 있나요?',ok:`${o.g} → ${o.ok}`}]})};
GEN.congrPart=seed=>{const r=R(seed+37),A=ri(r,40,80),B=ri(r,40,80),C=180-A-B,ab=ri(r,4,9),k=seed%3;
  const Q=[[`DE의 길이`,ab,'cm',`DE는 AB와 대응하는 변이에요.`],[`∠F의 크기`,C,'°',`∠F는 ∠C와 대응해요. ∠C = 180° − ${A}° − ${B}°`],[`∠E의 크기`,B,'°','∠E는 ∠B와 대응하는 각이에요.']][k];
  return njP({ptype:'congr:t2',title:`<b>△ABC ≡ △DEF</b>예요. AB = ${ab} cm, ∠A = ${A}°, ∠B = ${B}°일 때, <b>${Q[0]}</b>를 구하시오.`,fig:fig(()=>triSVG({side:{AB:ab+' cm'},ang:{A:A+'°',B:B+'°'}})),finalQ:Q[0]+'는?',steps:[
    {tag:'대응 찾기',q:`${Q[0]}는?`,type:'num',ans:Q[1],suffix:Q[2],hint:Q[3]+' ≡에서 같은 자리에 쓴 글자끼리 대응해요.',ok:`${Q[0]} = ${Q[1]}${Q[2]==='°'?'°':' cm'}`}]})};

/* ── 다각형과 삼각형의 각(pgon1) ── */
GEN.pgonTri=seed=>{const r=R(seed+41),a=ri(r,30,80),b=ri(r,30,80),k=seed%2;
  if(k){const t=ri(r,60,150);return njP({ptype:'pgon1:t1',title:`다각형의 한 꼭짓점에서 내각의 크기가 <b>${t}°</b>일 때, 그 꼭짓점에서 외각의 크기를 구하시오.`,fig:null,finalQ:'외각은?',steps:[
    {tag:'내각 + 외각 = 180°',q:'외각은?',type:'num',ans:180-t,suffix:'°',hint:'한 꼭짓점에서 내각과 외각을 더하면 평각이에요.',ok:`180° − ${t}° = ${180-t}°`}]})}
  return njP({ptype:'pgon1:t1',title:`△ABC에서 <b>∠A = ${a}°</b>, <b>∠B = ${b}°</b>일 때, ∠C의 크기를 구하시오.`,fig:fig(()=>triSVG({ang:{A:a+'°',B:b+'°',C:'x'}})),finalQ:'∠C는?',steps:[
    {tag:'내각의 합 180°',q:'∠C는?',type:'num',ans:180-a-b,suffix:'°',hint:'삼각형의 세 내각의 합은 180°예요.',ok:`180° − ${a}° − ${b}° = ${180-a-b}°`}]})};
GEN.pgonExt=seed=>{const r=R(seed+43),a=ri(r,30,75),b=ri(r,30,75);
  return njP({ptype:'pgon1:t2',title:`△ABC에서 ∠A = ${a}°, ∠C = ${b}°일 때, 꼭짓점 B에서의 외각 ∠x의 크기를 구하시오.`,fig:fig(()=>triSVG({ang:{A:a+'°',C:b+'°'},ext:'B',extLab:'x'})),finalQ:'∠x는?',steps:[
    {tag:'외각 = 이웃하지 않는 두 내각의 합',q:'∠x는?',type:'num',ans:a+b,suffix:'°',hint:'삼각형의 한 외각은 이웃하지 않는 두 내각의 합과 같아요.',ok:`∠x = ${a}° + ${b}° = ${a+b}°`}]})};

/* ── 다각형의 내각과 외각의 합(pgon2) ── */
const PNM={3:'삼각형',4:'사각형',5:'오각형',6:'육각형',7:'칠각형',8:'팔각형',9:'구각형',10:'십각형',11:'십일각형',12:'십이각형',15:'십오각형',18:'십팔각형',20:'이십각형'};
GEN.pgonDiag=seed=>{const r=R(seed+47),n=ri(r,5,12);
  return njP({ptype:'pgon2:t1',title:`<b>${PNM[n]}</b>의 대각선의 개수를 구하시오.`,fig:fig(()=>polySVG(n,{diag:true})),finalQ:'대각선은 몇 개?',steps:[
    {tag:'한 꼭짓점에서',q:'한 꼭짓점에서 그을 수 있는 대각선은?',type:'num',ans:n-3,suffix:'개',hint:'자기 자신과 이웃한 두 꼭짓점에는 못 그어요.'},
    {tag:'전체',q:'대각선은 모두 몇 개?',type:'num',ans:n*(n-3)/2,suffix:'개',hint:`${n} × ${n-3} ÷ 2, 같은 대각선을 두 번 셌어요.`,ok:`${n} × ${n-3} ÷ 2 = ${n*(n-3)/2}개`}]})};
GEN.pgonSum=seed=>{const r=R(seed+53),n=ri(r,5,12);
  return njP({ptype:'pgon2:t2',title:`<b>${PNM[n]}</b>의 내각의 크기의 합을 구하시오.`,fig:fig(()=>polySVG(n,{tri:true})),finalQ:'내각의 합은?',steps:[
    {tag:'삼각형으로 나누기',q:'한 꼭짓점에서 대각선을 그으면 삼각형이 몇 개 생기나요?',type:'num',ans:n-2,suffix:'개',hint:'변의 수보다 2 작아요.'},
    {tag:'내각의 합',q:'내각의 합은?',type:'num',ans:180*(n-2),suffix:'°',hint:`180° × ${n-2}`,ok:`180° × ${n-2} = ${180*(n-2)}°`}]})};
GEN.pgonReg=seed=>{const r=R(seed+59),n=pick(r,[5,6,8,9,10,12,15,18,20]),k=seed%2;
  if(k)return njP({ptype:'pgon2:t3',title:`<b>정${PNM[n]}</b>의 한 외각의 크기를 구하시오.`,fig:null,finalQ:'한 외각은?',steps:[
    {tag:'외각의 합 360°',q:'한 외각은?',type:'num',ans:360/n,suffix:'°',hint:`외각의 합 360°를 ${n}로 똑같이 나눠요.`,ok:`360° ÷ ${n} = ${360/n}°`}]});
  return njP({ptype:'pgon2:t3',title:`<b>정${PNM[n]}</b>의 한 내각의 크기를 구하시오.`,fig:null,finalQ:'한 내각은?',steps:[
    {tag:'한 외각',q:'한 외각은?',type:'num',ans:360/n,suffix:'°',hint:`360° ÷ ${n}`},
    {tag:'한 내각',q:'한 내각은?',type:'num',ans:180-360/n,suffix:'°',hint:'한 꼭짓점에서 내각 + 외각 = 180°',ok:`180° − ${360/n}° = ${180-360/n}°`}]})};

/* ── 유형 등록 ── */
K.types('pline',[
  {no:1,nm:'교점과 교선의 개수',key:'입체도형에서 <b>교점 = 꼭짓점</b>, <b>교선 = 모서리</b>',gen:GEN.plineCnt},
  {no:2,nm:'직선 · 반직선 · 선분',key:'반직선은 <b>시작점과 방향</b>이 모두 같아야 같아요',gen:GEN.plineRay},
  {no:3,nm:'두 점 사이의 거리와 중점',key:'중점은 선분을 <b>똑같이 둘로</b> 나눠요',gen:GEN.plineMid}],{calc:['div','add'],lesNo:'Ⅴ-1'});
K.types('bangle',[
  {no:1,nm:'각의 분류',key:'예각 &lt; 90° = 직각 &lt; 둔각 &lt; 180° = 평각',gen:GEN.bangleKind},
  {no:2,nm:'맞꼭지각',key:'맞꼭지각의 크기는 <b>같아요</b> · 한 직선 위의 두 각의 합은 180°',gen:GEN.bangleVert}],{calc:['eq'],lesNo:'Ⅴ-2'});
K.types('posr',[
  {no:1,nm:'평행한 모서리 · 만나는 모서리',key:'만나는 모서리는 <b>양 끝 꼭짓점</b>에서 · 평행한 모서리는 나란히',gen:GEN.posrEdge},
  {no:2,nm:'꼬인 위치',key:'만나지도 않고 평행하지도 않으면 <b>꼬인 위치</b>',gen:GEN.posrSkew}],{calc:['add'],lesNo:'Ⅴ-3'});
K.types('paral',[
  {no:1,nm:'동위각과 엇각',key:'평행한 두 직선에서 <b>동위각 · 엇각</b>의 크기는 같아요',gen:GEN.paralAng},
  {no:2,nm:'평행선 사이의 꺾인 선',key:'꺾인 점을 지나는 <b>평행한 보조선</b>을 그어 엇각으로',gen:GEN.paralZig}],{calc:['add'],lesNo:'Ⅴ-4'});
K.types('tricon',[
  {no:1,nm:'세 변의 길이 사이의 관계',key:'(가장 긴 변) &lt; (나머지 두 변의 합)',gen:GEN.triconSide},
  {no:2,nm:'삼각형이 하나로 정해지는 조건',key:'세 변 / 두 변과 <b>그 끼인각</b> / 한 변과 <b>그 양 끝 각</b>',gen:GEN.triconDet}],{calc:['add'],lesNo:'Ⅴ-5'});
K.types('congr',[
  {no:1,nm:'삼각형의 합동 조건',key:'SSS · SAS(끼인각) · ASA(양 끝 각)',gen:GEN.congrCond},
  {no:2,nm:'대응변과 대응각',key:'≡ 기호 양쪽에서 <b>같은 자리</b>의 글자끼리 대응',gen:GEN.congrPart}],{calc:['add'],lesNo:'Ⅴ-6'});
K.types('pgon1',[
  {no:1,nm:'내각과 외각',key:'삼각형 세 내각의 합 180° · 한 꼭짓점에서 내각 + 외각 = 180°',gen:GEN.pgonTri},
  {no:2,nm:'삼각형의 외각',key:'한 외각 = <b>이웃하지 않는 두 내각</b>의 합',gen:GEN.pgonExt}],{calc:['add'],lesNo:'Ⅵ-1'});
K.types('pgon2',[
  {no:1,nm:'대각선의 개수',key:'n각형의 대각선: <b>n(n − 3) ÷ 2</b>',gen:GEN.pgonDiag},
  {no:2,nm:'내각의 크기의 합',key:'n각형의 내각의 합: <b>180° × (n − 2)</b>',gen:GEN.pgonSum},
  {no:3,nm:'정다각형의 한 내각 · 한 외각',key:'외각의 합은 언제나 <b>360°</b> · 한 외각 = 360° ÷ n',gen:GEN.pgonReg}],{calc:['mul','div'],lesNo:'Ⅵ-2'});

const U='1학년 · 기본 도형';
K.addT('교점',{k:U,b:'<p>선과 선 또는 선과 면이 만나서 생기는 점이에요.</p>'});
K.addT('교선',{k:U,b:'<p>면과 면이 만나서 생기는 선이에요.</p>'});
K.addT('중점',{k:U,b:'<p>선분을 길이가 같은 두 부분으로 나누는 점이에요.</p>'});
K.addT('맞꼭지각',{k:U,b:'<p>두 직선이 만나서 생기는 네 각 중 서로 마주 보는 두 각이에요. 크기가 같아요.</p>'});
K.addT('꼬인 위치',{k:U,b:'<p>공간에서 두 직선이 만나지도 않고 평행하지도 않을 때예요.</p>'});
K.addT('동위각',{k:U,b:'<p>두 직선이 다른 한 직선과 만날 때 같은 위치에 있는 각이에요.</p>'});
K.addT('엇각',{k:U,b:'<p>두 직선이 다른 한 직선과 만날 때 엇갈린 위치에 있는 각이에요.</p>'});
K.addT('합동',{k:U,b:'<p>모양과 크기가 같아서 완전히 포개어지는 두 도형이에요. 기호 ≡</p>'});
K.addT('외각',{k:'1학년 · 다각형',b:'<p>한 꼭짓점에서 한 변과 그 이웃한 변의 연장선이 이루는 각이에요.</p>'});
K.addT('대각선',{k:'1학년 · 다각형',b:'<p>다각형에서 이웃하지 않는 두 꼭짓점을 이은 선분이에요.</p>'});

window.HG_LES=window.HG_LES||{};
window.HG_LES._geo={lineSVG,crossSVG,parSVG,zigSVG,triSVG,polySVG,solSVG,SOL,rel,relCount,PNM};
})();
