/* [T78] 차시 coord — 이 차시에만 쓰는 그림·조작·생성기. 같이 쓰는 것은 lessons/_graph/parts.js, 글은 같은 폴더 content.js.
 * 내주는 것: window.HG_LES.coord */
(()=>{
'use strict';
const {BL,GY,HL,HLs,INK,PL_MSG,RD,SF,f1,gB,neg,pairTxt,plFrame,plJo,plPointer,plSetGoal,plTouch,ppPt}=window.HG_LES._graph;

/* 수직선 (−5 ~ 5) */
const NL={W:320,H:132,cx:160,y0:84,st:26,R:5};
const nlX=v=>f1(NL.cx+v*NL.st);
function nlBase(){
  const {W,H,y0,R}=NL;let s=`<rect width="${W}" height="${H}" fill="#fff" fill-opacity="0"/>`;
  s+=`<g data-b="0"><line class="dr" x1="${nlX(-R)-16}" y1="${y0}" x2="${nlX(R)+16}" y2="${y0}" stroke="${INK}" stroke-width="2"/>`;
  s+=`<polygon points="${nlX(R)+20},${y0} ${nlX(R)+10},${y0-5} ${nlX(R)+10},${y0+5}" fill="${INK}"/>`;
  for(let v=-R;v<=R;v++)s+=`<line x1="${nlX(v)}" y1="${y0-6}" x2="${nlX(v)}" y2="${y0+6}" stroke="${INK}" stroke-width="${v?1.4:2.2}"/><text class="opl-tx" data-v="${v}" x="${nlX(v)}" y="${y0+25}" text-anchor="middle" font-size="${v?14:16}" font-weight="${v?400:700}" fill="${INK}">${neg(v)}</text>`;
  s+=`</g><g data-b="2"><line class="dr" x1="${nlX(0.4)}" y1="${y0-30}" x2="${nlX(4.4)}" y2="${y0-30}" stroke="${BL}" stroke-width="2.6"/><polygon points="${nlX(4.4)+8},${y0-30} ${nlX(4.4)-2},${y0-35} ${nlX(4.4)-2},${y0-25}" fill="${BL}"/>`+
    `<text x="${nlX(2.4)}" y="${y0-38}" text-anchor="middle" font-size="13" font-family="${SF}" font-weight="700" fill="${BL}">오른쪽은 +</text>`+
    `<line class="dr" x1="${nlX(-0.4)}" y1="${y0-30}" x2="${nlX(-4.4)}" y2="${y0-30}" stroke="${HL}" stroke-width="2.6"/><polygon points="${nlX(-4.4)-8},${y0-30} ${nlX(-4.4)+2},${y0-35} ${nlX(-4.4)+2},${y0-25}" fill="${HL}"/>`+
    `<text x="${nlX(-2.4)}" y="${y0-38}" text-anchor="middle" font-size="13" font-family="${SF}" font-weight="700" fill="${HL}">왼쪽은 −</text></g>`;
  return s;
}
function nlStatic(){return gB(NL.W,NL.H,nlBase().replace(/ data-b="\d"/g,'')+`<circle cx="${nlX(-3)}" cy="${NL.y0}" r="7" fill="${RD}"/><text x="${nlX(-3)}" y="${NL.y0-14}" text-anchor="middle" font-size="13" font-weight="700" fill="${RD}">A</text>`,'수직선')}
/* [T227] 구별하기 수직선 문제 그림: 점은 잉크, 답한 뒤 0에서 그 점까지 파랑 화살표와 칸 수 */
function nlQuiz(o){
  const y0=NL.y0;let s=nlBase().replace(/<g data-b="2">[\s\S]*$/,'').replace(/ data-b="\d"/g,'')+'</g>';
  s=s.replace(/<\/g><\/g>$/,'</g>');
  if(o.walk){const v=o.walk,x1=nlX(0),x2=nlX(v),d=v>0?-1:1;
    s+=`<line x1="${x1}" y1="${y0-22}" x2="${x2}" y2="${y0-22}" stroke="${BL}" stroke-width="3"/><polygon points="${x2},${y0-22} ${x2+d*9},${y0-27} ${x2+d*9},${y0-17}" fill="${BL}"/>`+
      `<text x="${f1((x1+x2)/2)}" y="${y0-50}" text-anchor="middle" font-size="14" font-family="${SF}" font-weight="700" fill="${BL}">${v<0?'왼쪽':'오른쪽'}으로 ${Math.abs(v)}칸</text>`}
  (o.pts||[]).forEach(([v,lab])=>{s+=`<circle cx="${nlX(v)}" cy="${y0}" r="6" fill="${INK}"/><text x="${nlX(v)}" y="${y0-(o.walk?30:14)}" text-anchor="middle" font-size="15" font-weight="700" font-style="italic" fill="${INK}">${lab}</text>`});
  return gB(NL.W,NL.H,s,'수직선');
}
function playNumLine(slot,ctl){
  const F=plFrame(slot,gB(NL.W,NL.H,nlBase()+`<g class="opl-pt" style="display:none"><circle r="9" fill="${INK}"/><text class="opl-lab" y="-15" text-anchor="middle" font-size="16" font-weight="700" fill="${INK}">A</text></g>`,'수직선 위의 점 A를 끌어 보세요'));
  const pt=F.svg.querySelector('.opl-pt');
  F.svg.setAttribute('tabindex','0');
  const POOL=[-3,-2,-4,-1];let v=0,b=0,goal=-3,moved=false,sP=false,sN=false,mor=false,morT=0;
  /* [T52] 조작 먼저 → 이름 붙이기. [T218] 선생님 2026-12-12(근거 기반 개편): '오른쪽 +, 왼쪽 −'도 말하기 전에 먼저 끌어 봐요.
     박자 1 끌어 보기(부호 낱말 없이 수만) → 박자 2 양수·음수 이름(화살표) → 박자 3 '좌표' 이름 → 박자 4 해 보기 */
  const show=()=>{pt.style.display=b>=1?'':'none';pt.setAttribute('transform',`translate(${nlX(v)},${NL.y0})`);
    ppTick(F.svg,b>=1?v:null,null,HL);
    /* [T227] 선생님 2026-12-13: 읽은 값은 +3 · 0 · −3으로(기호 하나만 다른 짝이라 0의 양쪽이 한눈에 대비돼요. 0은 부호 없음). 눈금은 + 없이.
       '좌표' 이름 박자(3)에서 그 자리의 +3이 A(3)으로 바뀌어요(+를 생략하는 것을 그림으로) */
    const sg=v>0?'+'+v:neg(v);
    F.read.innerHTML=b>=1&&b<=2||(b===3&&!mor)?`점 A가 있는 곳: <b class="opl-big" style="color:${HL}">${sg}</b>`:b>=3?`점 A의 좌표: <b class="opl-big">A(<span style="color:${HL}">${neg(v)}</span>)</b>`:'';
    /* [T227] 선생님 2026-12-13: 해 볼 일은 끝낸 뒤 ◀로 돌아와도 그대로 보여요(떴다 안 떴다 하지 않게). 끝낸 표시는 '가 본 쪽' 두 칸이 켜진 것 */
    if(b===1){if(v>0)sP=true;if(v<0)sN=true;const was=ctl.isDone('free');
      F.msg.innerHTML=`<div class="opl-list">가 본 쪽: <span class="${sP?'on':''}">0의 오른쪽</span><span class="${sN?'on':''}">0의 왼쪽</span></div>`;
      if(sP&&sN&&!was){ctl.log('free',true);ctl.done('free');F.msg.innerHTML=PL_MSG('ok','오른쪽과 왼쪽에서 수가 어떻게 달랐나요? 왼쪽 수에는 무엇이 붙었나요?')}}};
  const live=()=>b===1||b>=4;
  const goalTxt=()=>`🎯 점 A를 끌어서 <b>${neg(goal)}</b>에 놓아 보세요`;
  const judge=()=>{
    if(b<4||ctl.isDone('nl')||!moved)return;moved=false;
    if(v===goal){ctl.log('nl',true);F.msg.innerHTML=PL_MSG('ok',`맞아요! ${neg(goal)}${plJo(goal,'은','는')} 0에서 <b>왼쪽으로 ${-goal}칸</b>이에요.`);plSetGoal(F,'');ctl.done('nl');return}
    let why,err;
    if(v===-goal){err='sign';why=`${neg(v)}${plJo(v,'은','는')} 0에서 오른쪽이에요. <b>−</b>가 붙으면 왼쪽으로 가요.`}
    else{err='count';why=`지금 점은 ${neg(v)}에 있어요. 0에서 한 칸씩 세어 봐요.`}
    ctl.log('nl',false,err);
    const nx=POOL.filter(x=>x!==goal);goal=nx[Math.floor(Math.random()*nx.length)];
    F.msg.innerHTML=PL_MSG('bad','💡 '+why+' 이번엔 다른 수로 해 봐요.');plSetGoal(F,goalTxt());
  };
  plPointer(F.svg,live,p=>Math.max(-NL.R,Math.min(NL.R,Math.round((p.x-NL.cx)/NL.st))),nv=>{if(nv!==v)moved=true;v=nv;show()},()=>{plPop(F.read);judge()},p=>Math.abs(p.y-NL.y0)<=30&&p.x>=nlX(-NL.R)-24&&p.x<=nlX(NL.R)+24);
  F.svg.addEventListener('keydown',e=>{if(!live())return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();e.stopPropagation();v=Math.max(-NL.R,Math.min(NL.R,v+(e.key==='ArrowRight'?1:-1)));moved=true;show()}else if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();judge()}});
  return{beat(nb,_a,sb){
    b=nb;plTouch(F.svg,live());
    if(b<1)v=0;
    if(b===3)v=3;
    clearTimeout(morT);mor=b!==3||(sb||0)>=2;if(b===3&&sb===1)morT=setTimeout(()=>{if(b!==3)return;mor=true;show();plPop(F.read)},900);   /* 'A(3)처럼'이라고 말하는 토막에서 한 번 바뀌어요 */
    plSetGoal(F,b===1?'🎯 점 A를 끌어서 0의 <b>오른쪽</b>에도, <b>왼쪽</b>에도 놓아 보세요':b===4&&!ctl.isDone('nl')?goalTxt():'');
    if(b<1||b===2||b===3)F.msg.innerHTML='';
    show();
  }};
}

/* 좌표평면 (−4 ~ 4) — 칸 세기 쉽게 눈금 숫자를 붙여요 */
const PP={W:290,H:270,cx:145,cy:132,st:28,R:4};
const ppX=v=>f1(PP.cx+v*PP.st),ppY=v=>f1(PP.cy-v*PP.st);
const QD=(x,y)=>x===0||y===0?0:x>0?(y>0?1:4):(y>0?2:3);
const QSG={1:'(+, +)',2:'(−, +)',3:'(−, −)',4:'(+, −)'};
function ppBase(extra=''){
  const {W,H,R,cx,cy}=PP;let s=`<rect width="${W}" height="${H}" fill="#fff" fill-opacity="0"/><g class="opl-qs"></g><g class="opl-foc"></g>`;
  for(let i=-R;i<=R;i++)if(i)s+=`<line x1="${ppX(-R)}" y1="${ppY(i)}" x2="${ppX(R)}" y2="${ppY(i)}" stroke="#dce3ef" stroke-width="0.9"/><line x1="${ppX(i)}" y1="${ppY(-R)}" x2="${ppX(i)}" y2="${ppY(R)}" stroke="#dce3ef" stroke-width="0.9"/>`;
  s+=`<g data-b="0"><line class="dr" x1="${ppX(-R)-12}" y1="${cy}" x2="${ppX(R)+12}" y2="${cy}" stroke="${INK}" stroke-width="2"/><line class="dr" x1="${cx}" y1="${ppY(-R)+12}" x2="${cx}" y2="${ppY(R)-12}" stroke="${INK}" stroke-width="2"/>`+
    `<polygon points="${ppX(R)+19},${cy} ${ppX(R)+10},${cy-4.5} ${ppX(R)+10},${cy+4.5}" fill="${INK}"/><polygon points="${cx},${ppY(R)-19} ${cx-4.5},${ppY(R)-10} ${cx+4.5},${ppY(R)-10}" fill="${INK}"/>`;   /* [T227] 선생님 2026-12-13: 양의 방향 끝에 화살표 머리(수직선 그림과 같게) */
  s+=`<text x="${ppX(R)+21}" y="${cy+5}" font-size="15" font-style="italic" fill="${INK}">x</text><text x="${cx+8}" y="${ppY(R)-9}" font-size="15" font-style="italic" fill="${INK}">y</text><text x="${cx-14}" y="${cy+16}" font-size="13" font-style="italic" fill="${INK}">O</text>`;
  for(let i=-R;i<=R;i++)if(i)s+=`<text class="opl-tx" data-v="${i}" x="${ppX(i)}" y="${cy+16}" text-anchor="middle" font-size="12.5" fill="${TK}">${neg(i)}</text><text class="opl-ty" data-v="${i}" x="${cx-6}" y="${ppY(i)+4.5}" text-anchor="end" font-size="12.5" fill="${TK}">${neg(i)}</text>`;
  return s+'</g>'+extra;
}
/* [T227] 선생님 2026-12-13: 지금 말하는 곳을 그림에서 짚어요. 표시는 한 가지(노란 형광펜, 말풍선의 노란 낱말과 같은 뜻 = 지금 말하는 것) */
const TK='#5a6377',FOC='#f5c400';
/* 얇은 노란 줄이 한 번 그어져요(축 = 축 밑에 깔린 줄, 점 = 둘레 고리, 이름표 = 밑줄). 면으로 칠하지 않아요 */
const FA=`class="opl-fl" pathLength="1" fill="none" stroke="${FOC}" stroke-linecap="round"`;
const focLine=(x1,y1,x2,y2)=>`<line ${FA} x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke-width="6"/>`;
const focDot=(x,y,r=13)=>`<circle ${FA} cx="${x}" cy="${y}" r="${r}" stroke-width="3.5"/>`;
const focBox=(x,y,w,h=20)=>`<line ${FA} x1="${f1(x+2)}" y1="${f1(y+h+1)}" x2="${f1(x+w-2)}" y2="${f1(y+h+1)}" stroke-width="3.5"/>`;
/* [T227] 선생님 2026-12-13: 조작한 결과는 글로 따로 적기보다 그림의 변화로 — 점을 끌면 닿은 눈금 숫자만 진하게(가로 = 주황, 세로 = 파랑).
   읽은 값(순서쌍)은 늘 같은 자리(그림 바로 위 한 줄)에서 숫자만 바뀌어요. 끄는 손가락 밑에는 글을 두지 않아요 */
const ppTick=(svg,x,y,cx,cy)=>{svg.querySelectorAll('.opl-tx,.opl-ty').forEach(t=>{const X=t.classList.contains('opl-tx'),on=+t.dataset.v===(X?x:y);
  if(t._f==null){t._f=t.getAttribute('fill');t._w=t.getAttribute('font-weight')||'400';t._s=t.getAttribute('font-size')}
  t.setAttribute('fill',on?(X?(cx||HL):(cy||BL)):t._f);t.setAttribute('font-weight',on?'800':t._w);t.setAttribute('font-size',on?+t._s+3:t._s)})};
const plPop=el=>{el.classList.remove('opl-pop');void el.offsetWidth;el.classList.add('opl-pop')};
const ppFocus=(svg,html)=>{const g=svg.querySelector('.opl-foc');if(g&&g._h!==(html||'')){g._h=html||'';g.innerHTML=g._h}};   /* 같은 곳을 다시 그리지 않아요(한 번만 그어져요) */
const ppMove=(g,x,y,lab)=>{g.style.display='';g.setAttribute('transform',`translate(${ppX(x)},${ppY(y)})`);const t=g.querySelector('.opl-lab');if(t){const L=lab==null?'':String(lab),long=L.replace(/<[^>]+>/g,'').length>8,fl=x>=(long?1:3);if(L.indexOf('<')>=0)t.innerHTML=L;else t.textContent=L;t.setAttribute('x',fl?-11:11);t.setAttribute('text-anchor',fl?'end':'start');t.setAttribute('y',y>=3?26:-12)}};   /* [T227] lab에 <tspan>을 주면 색 글자. 긴 이름표는 오른쪽 절반에서 왼쪽으로 뒤집어요 */
const ppIn=p=>Math.abs(p.x-PP.cx)<=PP.st*PP.R+14&&Math.abs(p.y-PP.cy)<=PP.st*PP.R+14;   /* [T227] 모눈 안(둘레 14 여유)을 눌러야 점이 찍혀요 */
const ppVal=p=>({x:Math.max(-PP.R,Math.min(PP.R,Math.round((p.x-PP.cx)/PP.st))),y:Math.max(-PP.R,Math.min(PP.R,Math.round((PP.cy-p.y)/PP.st)))});
function ppShade(svg,q){const g=svg.querySelector('.opl-qs'),R=PP.R*PP.st;if(!g)return;const r={1:[PP.cx,PP.cy-R],2:[PP.cx-R,PP.cy-R],3:[PP.cx-R,PP.cy],4:[PP.cx,PP.cy]}[q];g.innerHTML=r?`<rect x="${r[0]}" y="${r[1]}" width="${R}" height="${R}" fill="${HLs}" fill-opacity=".75"/>`:''}

/* 장면 ② 순서쌍 — [T218] 선생님 2026-12-12(근거 기반 개편). 순서는 정해진 약속이라 '왜 약속이 필요한지' 먼저 느끼고 → 이름 → 해 보기.
   박자 1 보물 쪽지 "3, 2" 찍기(두 곳이 다 될 수 있어 헷갈림) → 2 약속: 앞 수 = 가로 → 3 x좌표·y좌표 이름 → 4 점을 끌면 두 수가 함께 바뀜
   → 5 🎯 점 찍기(틀린 까닭별 힌트) → 6 부엉 쌤 길 → 7 순서를 바꾼 점.
   점은 칸 안이 아니라 선과 선이 만나는 곳(Sarama 외 2003: 격자의 '칸'과 '선' 헷갈림) → 칸 한가운데를 누르면 한 줄 안내. */
function playPair(slot,ctl){
  const cand=(x,y,col,t,ty)=>`<g class="opl-c${x}${y}" transform="translate(${ppX(x)},${ppY(y)})"><circle r="8" fill="${col}"/><text x="0" y="${ty}" text-anchor="middle" font-size="12.5" font-family="${SF}" font-weight="700" fill="${col}">${t}</text></g>`;
  const F=plFrame(slot,gB(PP.W,PP.H,ppBase(
    `<g class="opl-cand" style="display:none">${cand(3,2,HL,'가로 3 · 세로 2',24)}${cand(2,3,BL,'가로 2 · 세로 3',-14)}</g>`+
    `<g class="opl-ex" style="display:none"><line x1="${ppX(3)}" y1="${ppY(2)}" x2="${ppX(3)}" y2="${ppY(0)}" stroke="${HL}" stroke-width="2" stroke-dasharray="5 4"/><line x1="${ppX(3)}" y1="${ppY(2)}" x2="${ppX(0)}" y2="${ppY(2)}" stroke="${BL}" stroke-width="2" stroke-dasharray="5 4"/><circle cx="${ppX(3)}" cy="${ppY(0)}" r="5" fill="${HL}"/><circle cx="${ppX(0)}" cy="${ppY(2)}" r="5" fill="${BL}"/><text x="${ppX(3)}" y="${ppY(0)+30}" text-anchor="middle" font-size="12.5" font-family="${SF}" font-weight="700" fill="${HL}">x좌표 3</text><text x="${ppX(0)-6}" y="${ppY(2)-8}" text-anchor="end" font-size="12.5" font-family="${SF}" font-weight="700" fill="${BL}">y좌표 2</text><g transform="translate(${ppX(3)},${ppY(2)})"><circle r="8" fill="${INK}"/><text class="opl-exn" x="10" y="-11" font-size="15" font-weight="700" fill="${INK}">P(3, 2)</text></g></g>`+
    `<g class="opl-drop"></g><g data-b="6" class="opl-path"></g><g data-b="7" class="opl-swap"></g>`+ppPt('opl-ghost',GY)+ppPt('opl-pt',INK)),'좌표평면에 점을 찍어 보세요'));
  const Q=c=>F.svg.querySelector(c);
  const pt=Q('.opl-pt'),gh=Q('.opl-ghost'),path=Q('.opl-path'),sw=Q('.opl-swap'),ex=Q('.opl-ex'),cd=Q('.opl-cand'),c23=Q('.opl-c23'),drop=Q('.opl-drop');
  const T=[[-2,3],[4,-1],[1,4],[-3,-2],[3,2],[-4,1]];let ti=0,b=0,cur=null,solved=null,inCell=false;const vis=new Set();
  const tg=()=>T[ti];
  const live=()=>b===4||b===5; /* [T227] 박자 1 '보물 쪽지 찍기'는 구별하기 첫 문제와 겹쳐 빼고 두 곳만 보여 줘요 */
  const goalTxt=()=>`🎯 점 <b>${pairTxt(...tg())}</b>${plJo(tg()[1],'은','는')} 어디일까요?`;
  const toVal=p=>{const fx=(p.x-PP.cx)/PP.st,fy=(PP.cy-p.y)/PP.st;inCell=Math.abs(fx-Math.round(fx))>0.3&&Math.abs(fy-Math.round(fy))>0.3;return ppVal(p)};
  const CELL='점은 칸 안이 아니라 <b>선과 선이 만나는 곳</b>에 찍어요. 가장 가까운 곳으로 옮겼어요.';
  const drawSolved=()=>{const [x,y]=solved||T[0];
    path.innerHTML=`<polyline class="dr" points="${ppX(0)},${ppY(0)} ${ppX(x)},${ppY(0)}" fill="none" stroke="${HL}" stroke-width="3.4" stroke-linecap="round"/>`+
      `<polyline class="dr" points="${ppX(x)},${ppY(0)} ${ppX(x)},${ppY(y)}" fill="none" stroke="${BL}" stroke-width="3.4" stroke-linecap="round"/>`+
      `<text x="${f1((ppX(0)+ppX(x))/2)}" y="${ppY(0)+(y>0?32:-9)}" text-anchor="middle" font-size="12.5" font-family="${SF}" font-weight="700" fill="${HL}">① 가로 ${neg(x)}</text>`+
      `<text x="${ppX(x)+(x>0?7:-7)}" y="${f1((ppY(0)+ppY(y))/2+4)}" text-anchor="${x>0?'start':'end'}" font-size="12.5" font-family="${SF}" font-weight="700" fill="${BL}">② 세로 ${neg(y)}</text>`;
    sw.innerHTML=x===y?'':`<g transform="translate(${ppX(y)},${ppY(x)})"><circle r="8" fill="${BL}"/><text x="${y>=3?-10:10}" y="${x>=3?24:-11}" text-anchor="${y>=3?'end':'start'}" font-size="13" font-weight="700" fill="${BL}">${pairTxt(y,x)}</text></g>`;};
  const xy=(x,y)=>`(<b style="color:${HL}">${neg(x)}</b>, <b style="color:${BL}">${neg(y)}</b>)`;
  const show=()=>{if(cur)ppMove(pt,cur.x,cur.y,b===4?'P':'');else pt.style.display='none';
    ppTick(F.svg,b===4&&cur?cur.x:null,b===4&&cur?cur.y:null);
    drop.innerHTML=b===4&&cur?`<line x1="${ppX(cur.x)}" y1="${ppY(cur.y)}" x2="${ppX(cur.x)}" y2="${ppY(0)}" stroke="${HL}" stroke-width="2" stroke-dasharray="5 4"/><line x1="${ppX(cur.x)}" y1="${ppY(cur.y)}" x2="${ppX(0)}" y2="${ppY(cur.y)}" stroke="${BL}" stroke-width="2" stroke-dasharray="5 4"/>`:'';
    F.read.innerHTML=!cur?'':b===4?`P<span class="opl-big">${xy(cur.x,cur.y)}</span>`:b>=5?`찍은 점: <b class="opl-big">${pairTxt(cur.x,cur.y)}</b>`:''};
  const end=()=>{
    if(!cur)return;plPop(F.read);
    const tip=inCell?PL_MSG('bad','💡 '+CELL):'';
    if(b===1&&!ctl.isDone('guess')){const {x,y}=cur,k=x===3&&y===2?'h':x===2&&y===3?'v':'o';
      ctl.log('guess',true,k==='o'?'other':k);cd.style.display='';ctl.done('guess');plSetGoal(F,'');
      F.msg.innerHTML=tip+PL_MSG('ok',k==='o'?'보물은 어디일까요? 보통은 이 두 곳 가운데 하나로 생각해요.':'그럴 수 있어요! 그런데 <b>두 곳</b> 모두 "3, 2"로 읽을 수 있어요. 어느 쪽일까요?');return}
    if(b===4&&!ctl.isDone('drag')){F.msg.innerHTML=tip||F.msg.innerHTML;return}
    if(b!==5||ctl.isDone('pair'))return;
    const [tx,ty]=tg(),{x,y}=cur;
    if(x===tx&&y===ty){ctl.log('pair',true);solved=[tx,ty];drawSolved();gh.style.display='none';
      F.msg.innerHTML=tip+PL_MSG('ok',`맞아요! 원점에서 가로로 ${neg(tx)}, 세로로 ${neg(ty)}인 곳이에요.`);plSetGoal(F,'');ctl.done('pair');return}
    let err,why;
    if(x===ty&&y===tx){err='swap';why=`x와 y를 바꿔 찍었어요. <b>앞의 수 ${neg(tx)}${plJo(tx,'이','가')} 가로(x)</b>, 뒤의 수 ${neg(ty)}${plJo(ty,'이','가')} 세로(y)예요.`}
    else if(Math.abs(x)===Math.abs(tx)&&Math.abs(y)===Math.abs(ty)){err='sign';why='칸 수는 맞았어요. 방향을 봐요. 양수는 오른쪽·위, <b>음수는 왼쪽·아래</b>예요.'}
    else{err=inCell?'cell':'far';why=`원점 O에서 가로로 몇 칸, 세로로 몇 칸인지 세어 봐요. 찍은 점은 ${pairTxt(x,y)}${plJo(y,'이에요','예요')}.`}
    ctl.log('pair',false,err);ppMove(gh,x,y,pairTxt(x,y)+' ✕');
    ti=(ti+1)%T.length;cur=null;show();
    F.msg.innerHTML=tip+PL_MSG('bad','💡 '+why+' 이번엔 다른 점으로 해 봐요.');plSetGoal(F,goalTxt());
  };
  plPointer(F.svg,live,toVal,v=>{cur=v;show();
    if(b===4&&!ctl.isDone('drag')){vis.add(v.x+','+v.y);if(vis.size>=4){ctl.log('drag',true);ctl.done('drag');plSetGoal(F,'');F.msg.innerHTML=PL_MSG('ok','옆으로 가면 <b>앞의 수(x)</b>, 위아래로 가면 <b>뒤의 수(y)</b>가 바뀌지요?')}}},end,ppIn);
  const exn=Q('.opl-exn'),exL=[...ex.querySelectorAll('text')].filter(t=>t!==exn);
  return{beat(nb,_a,sb){
    b=nb;plTouch(F.svg,live());ex.style.display=b===3?'':'none';
    /* [T227] 짚기: 박자마다 지금 말하는 것 하나에만 노란 형광펜. 지난 것(x좌표 · y좌표 이름)은 회색으로 한 단계 낮춰요 */
    {const {cx,cy,R}=PP,s2=b===3&&sb>=1;
      exn.style.display=s2?'':'none';exL.forEach(t=>t.setAttribute('fill',s2?TK:t.dataset.c||(t.dataset.c=t.getAttribute('fill'))));
      ppFocus(F.svg,b===0&&sb>=1?focLine(ppX(-R),cy,ppX(R),cy)+focLine(cx,ppY(-R),cx,ppY(R)):b===1?focDot(ppX(3),ppY(2))+focDot(ppX(2),ppY(3)):b===3&&!s2?focBox(ppX(3)-30,ppY(0)+10,60)+focBox(ppX(0)-64,ppY(2)-23,60):s2?focBox(ppX(3)+6,ppY(2)-27,62,22):'')}
    cd.style.display=b===1||b===2?'':'none';c23.style.opacity=b===2?'.3':'';
    if(b<1){cur=null;gh.style.display='none';F.msg.innerHTML=''}
    if(b===1)cur=null;
    if(b===2||b===3){cur=null;F.msg.innerHTML=''}
    if(b===4){cur=cur&&b===4?cur:{x:3,y:2};if(!ctl.isDone('drag'))F.msg.innerHTML=''}
    if(b===5&&!ctl.isDone('pair')){cur=null;F.msg.innerHTML=''}
    if(b>=6){drawSolved();const [x,y]=solved||T[0];cur={x,y};gh.style.display='none';F.msg.innerHTML=''}
    plSetGoal(F,b===4?'🎯 점 P를 여기저기 끌어 보세요':b===5&&!ctl.isDone('pair')?goalTxt():'');
    show();
  }};
}

/* 장면 ③ 사분면 — [T218] 선생님 2026-12-12(근거 기반 개편). 사분면 이름(약속)은 먼저, 부호 짝(알아낼 수 있는 것)은 직접 찾기.
   박자 0 이름만 → 1 제2·1·3사분면에 점 찍으며 부호 보기 → 2 제4사분면 부호를 먼저 맞혀 보고(예상) 찍어서 확인 → 3 부호 짝 정리 → 4 축 위에 올리기 → 5 축 위의 점.
   점을 끌면 그 칸이 칠해지고, 축 위면 칸 색이 꺼져요 */
function playQuad(slot,ctl){
  const R=PP.R*PP.st,pos={1:[PP.cx+R/2,PP.cy-R/2-6],2:[PP.cx-R/2,PP.cy-R/2-6],3:[PP.cx-R/2,PP.cy+R/2-6],4:[PP.cx+R/2,PP.cy+R/2-6]};
  const nm=(q,i)=>`<text class="ob-pop" style="animation-delay:${(0.35+i*0.45).toFixed(2)}s" x="${pos[q][0]}" y="${pos[q][1]}" text-anchor="middle" font-size="14" font-family="${SF}" font-weight="700" fill="${BL}">제${q}사분면</text>`;
  const sg=(q,i)=>`<text class="ob-pop" style="animation-delay:${(0.2+i*0.3).toFixed(2)}s" x="${pos[q][0]}" y="${pos[q][1]+18}" text-anchor="middle" font-size="14" font-weight="700" fill="${HL}">${QSG[q]}</text>`;
  const labs=`<g data-b="0"><g class="opl-qlab">${[1,2,3,4].map(nm).join('')}</g></g><g data-b="3">${[1,2,3,4].map(sg).join('')}</g>`;
  const F=plFrame(slot,gB(PP.W,PP.H,ppBase(labs+ppPt('opl-pt',INK)),'좌표평면에 점을 찍어 보세요'));
  const pt=F.svg.querySelector('.opl-pt'),ql=F.svg.querySelector('.opl-qlab');
  let b=0,cur=null,pred='';const got={};
  const PRED=['(+, +)','(−, +)','(−, −)','(+, −)'];
  const live=()=>b===1||(b===2&&!!pred)||b===4;
  const sgn=v=>v>0?'+':'−';
  const list=()=>`<div class="opl-list">${[2,1,3].map(q=>`<span class="${got[q]?'on':''}">제${q} ${got[q]||'( ? , ? )'}</span>`).join('')}</div>`;
  const show=()=>{
    if(!cur){pt.style.display='none';ppShade(F.svg,0);F.read.innerHTML='';return}
    const q=QD(cur.x,cur.y);ppShade(F.svg,q);
    ppMove(pt,cur.x,cur.y,'');ppTick(F.svg,cur.x,cur.y,INK,INK);
    F.read.innerHTML=q?`<b class="opl-big">${pairTxt(cur.x,cur.y)}</b> → 제${q}사분면${b>=3||got[q]?` <b>(${sgn(cur.x)}, ${sgn(cur.y)})</b>`:''}`:`<b class="opl-big">${pairTxt(cur.x,cur.y)}</b> → <b class="opl-warn">축 위! 어느 칸에도 들어 있지 않아요</b>`;
  };
  const end=()=>{
    if(!cur)return;const q=QD(cur.x,cur.y);
    if(b===1&&!ctl.isDone('three')){
      if(!q)F.msg.innerHTML=PL_MSG('bad','💡 점이 선 위에 있어요. 칸 안쪽에 찍어 봐요.')+list();
      else if(q===4)F.msg.innerHTML=PL_MSG('bad','💡 제4사분면은 잠시 뒤에 먼저 맞혀 볼 거예요. 제2·1·3사분면에 찍어 봐요.')+list();
      else{got[q]=`(${sgn(cur.x)}, ${sgn(cur.y)})`;
        if(got[1]&&got[2]&&got[3]){ctl.log('three',true);ctl.done('three');plSetGoal(F,'');F.msg.innerHTML=PL_MSG('ok','칸마다 x와 y의 부호가 정해져 있지요?')+list()}
        else F.msg.innerHTML=list()}
      show();return}
    if(b===2&&pred&&!ctl.isDone('pred4')){
      if(q!==4){F.msg.innerHTML=PL_MSG('bad','💡 오른쪽 아래 칸이 제4사분면이에요. 거기에 찍어 봐요.');return}
      const ok=pred==='(+, −)';ctl.log('pred4',ok,ok?'':'p'+PRED.indexOf(pred));ctl.done('pred4');plSetGoal(F,'');
      F.msg.innerHTML=PL_MSG('ok',ok?`예상이 맞았어요! 제4사분면은 <b>(+, −)</b>예요.`:`실제로는 <b>(+, −)</b>예요. 오른쪽이라 x는 +, 아래라 y는 −예요.`);return}
    if(b===4&&!ctl.isDone('axis')&&!q){ctl.log('axis',true);ctl.done('axis');plSetGoal(F,'');F.msg.innerHTML=PL_MSG('ok','맞아요! 축 위의 점은 두 칸의 경계에 있어서 <b>어느 사분면에도 속하지 않아요</b>.')}
  };
  const drawBar=()=>{F.bar.innerHTML=b===2&&!ctl.isDone('pred4')?PRED.map(t=>`<button type="button" class="opl-ab${pred===t?' on':''}" data-p="${t}"${pred?' disabled':''}>${t}</button>`).join(''):'';
    F.bar.querySelectorAll('[data-p]').forEach(el=>{/** @type {any} */(el).onclick=()=>{if(pred)return;pred=/** @type {any} */(el).dataset.p;drawBar();plTouch(F.svg,live());
      plSetGoal(F,'🎯 이제 <b>제4사분면</b>에 점을 찍어 확인해 봐요');F.msg.innerHTML=''}})};
  plPointer(F.svg,live,ppVal,v=>{cur=v;show()},end,ppIn);
  return{beat(nb){
    b=nb;if(ql)ql.style.opacity=b>=1&&b!==3?'.55':'';
    if(b<1){cur=null;F.msg.innerHTML=''}
    if(b===1){cur=null;F.msg.innerHTML=list();plSetGoal(F,'🎯 <b>제2 · 제1 · 제3사분면</b>에 점을 하나씩 찍어 보세요')}
    else if(b===2&&!ctl.isDone('pred4')){cur=null;F.msg.innerHTML='';plSetGoal(F,pred?'🎯 이제 <b>제4사분면</b>에 점을 찍어 확인해 봐요':'🤔 제4사분면의 점은 부호가 어떨까요? <b>찍기 전에 먼저 골라 보세요</b>')}
    else if(b===4){cur={x:2,y:1};F.msg.innerHTML='';plSetGoal(F,'🎯 이번엔 점을 <b>x축이나 y축 위</b>에 올려 보세요')}
    else{plSetGoal(F,'');if(b===3||b>=5)F.msg.innerHTML='';if(b===3)cur=null}
    plTouch(F.svg,live());drawBar();show();
  }};
}

window.HG_LES=window.HG_LES||{};
/* [T227] 선생님 2026-12-13(상담 결정): 🌿 유형 2는 읽기(점 → 수) · 쓰기(x좌표 → y좌표 두 칸) · 찍기(수 → 점)를 번갈아 내요. 좌표에 0도 나와요(네 번에 한 번쯤, 가끔 원점).
   쓰기 · 찍기는 화면에서만 푸는 문제라 인쇄 학습지 · 보스전에는 나오지 않아요(screenOnly). 옛 GEN.coordRead는 그대로 둬요(이미 인쇄한 학습지 채점용) */
if(typeof GEN==='object'&&typeof PTYPES==='object'&&PTYPES.coord){
  const _graph=window.HG_LES._graph,P_=_graph.owlPlane,ptx=_graph.pairTxt,ng=_graph.neg;
  const xy=r=>{const v=()=>(1+Math.floor(r()*3))*(r()<0.5?-1:1);let x=v(),y=v();const z=r();if(z<0.04){x=0;y=0}else if(z<0.16)x=0;else if(z<0.28)y=0;return[x,y]};
  const box=s=>`<div class="figbox">${s}</div>`,code=(x,y)=>(x+5)*10+(y+5);   /* 답 기록용 수(채점은 chk, 보이는 답은 ansText) */
  const mkEl=h=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstElementChild};
  const read=(seed,r)=>{const [x,y]=xy(r),ask=Math.floor(seed/3)%2===0?'x':'y',v=ask==='x'?x:y;
    return{ptype:'coord:read',title:`좌표평면 위의 점 P의 <b>${ask}좌표</b>를 구하시오.`,fig:{svg:()=>box(P_({nums:1,pts:[{x,y,lab:'P'}]}))},finalQ:`점 P의 ${ask}좌표는?`,
      steps:[{tag:`${ask}축 따라 읽기`,q:`점 P의 <b>${ask}좌표</b>는 얼마인가요?`,type:'sn',ans:v,ansText:ng(v),hint:ask==='x'?'P에서 x축(가로선)으로 똑바로 내려다본 눈금을 읽어요.':'P에서 y축(세로선)으로 똑바로 옆으로 본 눈금을 읽어요.',ok:`점 P${ptx(x,y)}의 ${ask}좌표는 ${ng(v)}예요.`}]}};
  const wStep=(x,y)=>{const A=code(x,y),st={tag:'순서쌍으로 쓰기',q:'<b>x좌표 → y좌표</b> 순서로 넣어 보세요.',type:'sn',ans:A,ansText:'P'+ptx(x,y),hint:'가로(x) 먼저, 세로(y) 나중이에요.',ok:`점 P의 좌표는 P${ptx(x,y)}예요.`,chk:v=>Number(v)===A};
    st.ui=onTry=>{const w=mkEl('<div class="cd-pair"><div class="cd-pair-h"></div><div class="cd-pair-k"></div></div>');let got=null;const hd=/** @type {any} */(w.firstChild),kb=/** @type {any} */(w.lastChild);if(!hd||!kb)return w;   /* 화면 없는 검사 환경 */
      const draw=()=>{hd.innerHTML=`P( <b class="${got==null?'cur':''}">${got==null?'?':ng(got)}</b> , <b class="${got==null?'':'cur'}">?</b> ) <small>${got==null?'x좌표부터':'이제 y좌표'}</small>`;kb.innerHTML=[-3,-2,-1,0,1,2,3].map(v=>`<button type="button" class="btn cd-nb" data-v="${v}">${ng(v)}</button>`).join('');
        /* [T227] 좌표는 −3 ~ 3인 정수라 키패드 대신 눈금 줄에서 골라요(그림과 답 넣는 곳이 휴대폰 한 화면에 들어가게) */
        Array.prototype.forEach.call(kb.children,b=>{b.onclick=()=>{const v=+b.dataset.v,want=got==null?x:y;if(v===want){st.wsign=false;if(got==null){got=x;draw();return}onTry(String(A));return}
          st.wsign=v===-want&&v!==0;st.hint=got==null?'x좌표는 P에서 x축(가로선)으로 똑바로 내려다본 눈금이에요.':'y좌표는 P에서 y축(세로선)으로 똑바로 옆으로 본 눈금이에요.';onTry('x')}})};
      draw();return w};
    return st};
  const write=(seed,r)=>{const [x,y]=xy(r),st=wStep(x,y);
    return{ptype:'coord:read',screenOnly:1,title:'좌표평면 위의 점 P의 좌표를 구하시오.',fig:{svg:()=>box(P_({nums:1,pts:[{x,y,lab:'P'}]}))},steps:[st]}};
  const pStep=(x,y)=>{const Q=_graph.plotQ(x,y),A=code(x,y),st={tag:'점 찍기',q:'그림에서 점 P의 자리를 눌러 찍고 확인을 눌러요.',type:'sn',ans:A,ansText:'P'+ptx(x,y),hint:Q.hint,ok:Q.why.replace('맞아요! ',''),chk:v=>Number(v)===A};
    st.ui=onTry=>{const w=mkEl('<div class="cd-plot"><div class="cd-plot-f figbox"></div><button type="button" class="btn primary" disabled>확인</button></div>'),f=/** @type {any} */(w.firstChild),ok=/** @type {any} */(w.lastChild);let sel=null;if(!f||!ok)return w;
      const paint=()=>{f.innerHTML=Q.plot.fig(sel);const svg=f.querySelector('svg');if(!svg)return;svg.style.cursor='pointer';svg.style.touchAction='manipulation';
        svg.addEventListener('click',e=>{let u=0,v=0;try{const m=svg.getScreenCTM().inverse(),pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const q=pt.matrixTransform(m);u=q.x;v=q.y}catch(er){return}
          const at=Q.plot.at(u,v);if(!at)return;sel=at;ok.disabled=false;paint()})};
      ok.onclick=()=>{if(!sel)return;st.hint=Q.plot.hint(sel[0],sel[1]);onTry(String(code(sel[0],sel[1])))};
      paint();return w};
    return st};
  const plotTitle=(x,y)=>`좌표평면 위에 점 P<b>${ptx(x,y)}</b>${/[013678]$/.test(String(Math.abs(y)))?'을':'를'} 나타내시오.`;
  const plot=(seed,r)=>{const [x,y]=xy(r),st=pStep(x,y);
    return{ptype:'coord:read',screenOnly:1,title:plotTitle(x,y),fig:null,steps:[st]}};
  window.HG_LES._coordQ={wStep,pStep,plotTitle,box,mkEl};   /* 🌿 계단(lessons/coord/ladder.js)이 같이 써요 */
  GEN.coordRW=seed=>{const r=mulberry(seed);return[read,write,plot][seed%3](seed,r)};
  /* [T227] 선생님 2026-12-13 🌿 한걸음: 유형 1 · 3 그림을 🌱과 같은 그림으로(점은 잉크 · 눈금 진한 회색, 빨강은 '틀림'이라 쓰지 않아요 · 답이 보이는 점선 없음),
     유형 4는 첫 물음의 답을 다음 물음이 미리 말하지 않게(gate) · 힌트가 정답을 말하지 않게. seed → 숫자 · 정답은 js/06d-unit-graph.js와 똑같아요 */
  const o1=GEN.coordNL,o3=GEN.coordQuad,o4=GEN.coordTerm,JO=_graph.plJo;
  if(typeof o1==='function')GEN.coordNL=seed=>{const q=o1(seed),r=mulberry(seed),a=ri(r,-4,-1),b=ri(r,1,4),lab=seed%2?'B':'A',st=q.steps[0];
    q.fig={svg:()=>box(nlQuiz({pts:[[a,'A'],[b,'B']]}))};st.q=`점 ${lab}의 좌표는 얼마인가요?`;st.hint='0에서 어느 쪽으로 몇 칸인지 세어 봐요. 왼쪽이면 −를 붙여요.';return q};
  if(typeof o3==='function')GEN.coordQuad=seed=>{const q=o3(seed),m=String(q.title).replace(/−/g,'-').match(/\((-?\d+), (-?\d+)\)/),x=+m[1],y=+m[2];
    q.title=`점 P<b>${ptx(x,y)}</b>${JO(Math.abs(y),'은','는')} 어느 사분면 위의 점인지 고르시오.`;q.fig={svg:()=>box(P_({nums:1,pts:[{x,y,lab:'P'}]}))};
    q.steps[0].q='점 P의 위치를 고르세요.';q.steps[0].hint='x좌표와 y좌표의 부호를 봐요. 0이 있으면 그 점은 좌표축 위에 있어요.';return q};
  if(typeof o4==='function')GEN.coordTerm=seed=>{const q=o4(seed),onX=seed%2===0,s1=q.steps[0],s2=q.steps[1];
    s1.gate=1;s1.hint=onX?'x축은 가로선이에요. 그 위에 있으면 위아래로 몇 칸 움직였을까요?':'y축은 세로선이에요. 그 위에 있으면 좌우로 몇 칸 움직였을까요?';
    s2.hint=onX?'어떤 수에서 그 수를 빼야 0이 될까요?':'어떤 수에 그 수를 더해야 0이 될까요? 부호를 잘 봐요.';return q};
  const T2=PTYPES.coord.find(t=>t.no===2);if(T2)T2.src=['coordRW'];
  /* [T227] 선생님 2026-12-13(상담 결정): '축 위 조건으로 a 구하기'는 교과서 기본 범위가 아니라 🌿 유형에서 빼고 🌳 복합 문제(C3)로 옮겨요. GEN.coordTerm은 그대로 남아요.
     유형 카드의 풀이 열쇠(key)는 이 차시만 그 유형을 끝낸 뒤에 보여요(keyLate, 목표 문제를 풀기 전에 푸는 법을 먼저 말하지 않게) */
  {const i4=PTYPES.coord.findIndex(t=>t.no===4);if(i4>=0)PTYPES.coord.splice(i4,1)}
  PTYPES.coord.forEach(t=>{t.keyLate=1});
  if(typeof LESSON_OF==='object')LESSON_OF.coordRW='coord';
}
window.HG_LES.coord={nlQuiz,nlStatic,playNumLine,playPair,playQuad};
})();
