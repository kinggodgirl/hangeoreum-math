/* [T18] 교과서 한 걸음 — Ⅳ. 좌표평면과 그래프 전 4차시 3×3 트랙 · 부엉 쌤 · 두걸음 복합 */
(()=>{
'use strict';

const INK='#1d2640',BL='#2a4d9e',BLs='#dbe5f7',HL='#e08a1e',HLs='#fde3c3',RD='#b83a3a',OK='#2b7a4b',GY='#94a3b8';
const MF="'Times New Roman',Times,serif",SF="'IBM Plex Sans KR',sans-serif";
const f1=n=>Math.round(n*10)/10,neg=n=>n<0?'−'+(-n):String(n);
const gB=(w,h,s,lab)=>`<svg viewBox="0 0 ${w} ${h}" class="ct-svg" role="img" aria-label="${lab||'좌표 그래프'}" style="font-family:${MF}">${s}</svg>`;

function owlPlane(opt={}){
  const W=250,H=220,rng=4,cx=W/2,cy=H/2,step=22;
  const X=v=>f1(cx+v*step),Y=v=>f1(cy-v*step);
  let s='';
  for(let i=-rng;i<=rng;i++){
    s+=`<line x1="${X(-rng)}" y1="${Y(i)}" x2="${X(rng)}" y2="${Y(i)}" stroke="${i===0?INK:'#dce3ef'}" stroke-width="${i===0?1.8:0.8}"/>`;
    s+=`<line x1="${X(i)}" y1="${Y(-rng)}" x2="${X(i)}" y2="${Y(rng)}" stroke="${i===0?INK:'#dce3ef'}" stroke-width="${i===0?1.8:0.8}"/>`;
  }
  s+=`<text x="${X(rng)+8}" y="${cy+4}" font-size="13" font-style="italic" fill="${INK}">x</text><text x="${cx+6}" y="${Y(rng)-4}" font-size="13" font-style="italic" fill="${INK}">y</text>`;
  if(opt.qHL){const q={1:[cx,cy-rng*step,rng*step,rng*step],2:[cx-rng*step,cy-rng*step,rng*step,rng*step],3:[cx-rng*step,cy,rng*step,rng*step],4:[cx,cy,rng*step,rng*step]}[opt.qHL];if(q)s=`<rect x="${q[0]}" y="${q[1]}" width="${q[2]}" height="${q[3]}" fill="${HLs}" fill-opacity=".6"/>`+s}
  if(opt.a!=null){s+=`<line x1="${X(-3)}" y1="${Y(-3*opt.a)}" x2="${X(3)}" y2="${Y(3*opt.a)}" stroke="${BL}" stroke-width="2.6"/>`}
  if(opt.inv!=null){[-1,1].forEach(sg=>{const pts=[];for(let k=1;k<=24;k++){const x=sg*(0.4+k*3.6/24),y=opt.inv/x;if(Math.abs(y)<=rng)pts.push(`${X(x)},${Y(y)}`)}s+=`<polyline points="${pts.join(' ')}" fill="none" stroke="${BL}" stroke-width="2.5"/>`})}
  (opt.pts||[]).forEach(p=>{s+=`<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="5" fill="${RD}"/><text x="${X(p.x)+8}" y="${Y(p.y)-8}" font-size="12" font-weight="700" fill="${RD}">${p.lab||''}</text>`});
  return gB(W,H,s);
}

function owlWalkGraph(){
  return gB(260,175,
    `<line x1="36" y1="140" x2="236" y2="140" stroke="${INK}" stroke-width="2"/><line x1="36" y1="24" x2="36" y2="140" stroke="${INK}" stroke-width="2"/>`+
    `<polyline points="36,140 96,60 156,60 220,140" fill="none" stroke="${BL}" stroke-width="3"/>`+
    `<text x="126" y="48" text-anchor="middle" font-size="12" font-family="${SF}" font-weight="700" fill="${HL}">수평 = 멈춤(휴식)</text>`+
    `<text x="236" y="158" text-anchor="end" font-size="11" font-family="${SF}" fill="${INK}">시간(분)</text><text x="36" y="16" font-size="11" font-family="${SF}" fill="${INK}">거리(m)</text>`);
}

/* ── [T49] 🦉 부엉 쌤 '직접 해 보기' — 좌표평면 조작 그림 ──
   장면 play(slot, ctl): 점을 끌거나 찍으면 바로 반응해요. 엔진이 박자마다 beat(b, anim)를 불러요.
   ctl.done(키) = 그 박자의 과제 끝(다음으로 넘어가기 열림), ctl.log(키, 맞음, 까닭) = 시도 기록. */
/* 숫자 뒤 조사: 끝자리가 0·1·3·6·7·8이면 받침 있음 */
const plJo=(n,a,b)=>/[013678]$/.test(String(n))?a:b;
const PL_MSG=(cls,h)=>`<div class="opl-msg ${cls}">${h}</div>`;
const plPos=(svg,e)=>{const m=svg.getScreenCTM&&svg.getScreenCTM();if(!m)return null;const pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;return pt.matrixTransform(m.inverse())};
/* 끌기·찍기: on()이 참일 때만, 손가락을 떼면 end() */
function plPointer(svg,on,toVal,move,end){
  let drag=false;
  svg.addEventListener('pointerdown',e=>{if(!on())return;const p=plPos(svg,e);if(!p)return;drag=true;try{svg.setPointerCapture(e.pointerId)}catch(x){}e.preventDefault();move(toVal(p))});
  svg.addEventListener('pointermove',e=>{if(!drag)return;const p=plPos(svg,e);if(p)move(toVal(p))});
  const fin=()=>{if(!drag)return;drag=false;end()};
  svg.addEventListener('pointerup',fin);svg.addEventListener('pointercancel',fin);
}
function plFrame(slot,svgHTML){
  slot.innerHTML=`<div class="opl-goal" hidden></div>${svgHTML}<div class="opl-abar"></div><div class="opl-tw"></div><div class="opl-read"></div><div class="opl-msgs"></div>`;
  return{goal:slot.querySelector('.opl-goal'),svg:slot.querySelector('svg'),read:slot.querySelector('.opl-read'),msg:slot.querySelector('.opl-msgs'),tbl:slot.querySelector('.opl-tw'),bar:slot.querySelector('.opl-abar')};
}
const plSetGoal=(F,h)=>{if(h){F.goal.hidden=false;F.goal.innerHTML=h}else{F.goal.hidden=true;F.goal.innerHTML=''}};
const plTouch=(svg,on)=>{svg.style.touchAction=on?'none':'';svg.classList.toggle('opl-live',!!on)};

/* 수직선 (−5 ~ 5) */
const NL={W:320,H:132,cx:160,y0:84,st:26,R:5};
const nlX=v=>f1(NL.cx+v*NL.st);
function nlBase(){
  const {W,H,y0,R}=NL;let s=`<rect width="${W}" height="${H}" fill="#fff" fill-opacity="0"/>`;
  s+=`<g data-b="0"><line class="dr" x1="${nlX(-R)-16}" y1="${y0}" x2="${nlX(R)+16}" y2="${y0}" stroke="${INK}" stroke-width="2"/>`;
  s+=`<polygon points="${nlX(R)+20},${y0} ${nlX(R)+10},${y0-5} ${nlX(R)+10},${y0+5}" fill="${INK}"/>`;
  for(let v=-R;v<=R;v++)s+=`<line x1="${nlX(v)}" y1="${y0-6}" x2="${nlX(v)}" y2="${y0+6}" stroke="${INK}" stroke-width="${v?1.4:2.2}"/><text x="${nlX(v)}" y="${y0+25}" text-anchor="middle" font-size="${v?14:16}" font-weight="${v?400:700}" fill="${INK}">${neg(v)}</text>`;
  s+=`</g><g data-b="1"><line class="dr" x1="${nlX(0.4)}" y1="${y0-30}" x2="${nlX(4.4)}" y2="${y0-30}" stroke="${BL}" stroke-width="2.6"/><polygon points="${nlX(4.4)+8},${y0-30} ${nlX(4.4)-2},${y0-35} ${nlX(4.4)-2},${y0-25}" fill="${BL}"/>`+
    `<text x="${nlX(2.4)}" y="${y0-38}" text-anchor="middle" font-size="13" font-family="${SF}" font-weight="700" fill="${BL}">오른쪽은 +</text>`+
    `<line class="dr" x1="${nlX(-0.4)}" y1="${y0-30}" x2="${nlX(-4.4)}" y2="${y0-30}" stroke="${HL}" stroke-width="2.6"/><polygon points="${nlX(-4.4)-8},${y0-30} ${nlX(-4.4)+2},${y0-35} ${nlX(-4.4)+2},${y0-25}" fill="${HL}"/>`+
    `<text x="${nlX(-2.4)}" y="${y0-38}" text-anchor="middle" font-size="13" font-family="${SF}" font-weight="700" fill="${HL}">왼쪽은 −</text></g>`;
  return s;
}
function nlStatic(){return gB(NL.W,NL.H,nlBase().replace(/ data-b="\d"/g,'')+`<circle cx="${nlX(-3)}" cy="${NL.y0}" r="7" fill="${RD}"/><text x="${nlX(-3)}" y="${NL.y0-14}" text-anchor="middle" font-size="13" font-weight="700" fill="${RD}">A</text>`,'수직선')}
function playNumLine(slot,ctl){
  const F=plFrame(slot,gB(NL.W,NL.H,nlBase()+`<g class="opl-pt" style="display:none"><circle r="9" fill="${RD}"/><text y="-14" text-anchor="middle" font-size="14" font-weight="700" fill="${RD}">A</text></g>`,'수직선 위의 점 A를 끌어 보세요'));
  const pt=F.svg.querySelector('.opl-pt');
  F.svg.setAttribute('tabindex','0');
  const POOL=[-3,-2,-4,-1];let v=0,b=0,goal=-3,walkT=[],moved=false,sP=false,sN=false;
  /* [T52] 선생님 결정: 수직선은 조작 먼저(박자 2, '좌표' 말 없이 수만) → 이름 붙이기(박자 3) → 해 보기(박자 4) */
  const show=()=>{pt.style.display=b>=1?'':'none';pt.setAttribute('transform',`translate(${nlX(v)},${NL.y0})`);
    F.read.innerHTML=b===2?`점 A가 있는 곳: <b class="opl-big">${neg(v)}</b>`:b>=3?`점 A의 좌표: <b class="opl-big"${b===3?' style="background:#fde3c3;padding:0 6px;border-radius:6px"':''}>A(${neg(v)})</b>`:'';
    if(b===2&&!ctl.isDone('free')){if(v>0)sP=true;if(v<0)sN=true;
      F.msg.innerHTML=`<div class="opl-list">가 본 쪽: <span class="${sP?'on':''}">오른쪽 (+)</span><span class="${sN?'on':''}">왼쪽 (−)</span></div>`;
      if(sP&&sN){ctl.log('free',true);ctl.done('free');F.msg.innerHTML=PL_MSG('ok','오른쪽은 양수, 왼쪽은 <b>−가 붙은 음수</b>였지요? 점이 있는 곳을 이렇게 수 하나로 말할 수 있어요.')}}};
  const live=()=>b===2||b>=4;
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
  plPointer(F.svg,live,p=>Math.max(-NL.R,Math.min(NL.R,Math.round((p.x-NL.cx)/NL.st))),nv=>{if(nv!==v)moved=true;v=nv;show()},judge);
  F.svg.addEventListener('keydown',e=>{if(!live())return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();e.stopPropagation();v=Math.max(-NL.R,Math.min(NL.R,v+(e.key==='ArrowRight'?1:-1)));moved=true;show()}else if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();judge()}});
  return{beat(nb,anim){
    b=nb;walkT.forEach(clearTimeout);walkT=[];plTouch(F.svg,live());
    if(b===1&&anim&&!ctl.reduce){const seq=[1,2,3,3,2,1,0,-1,-2,-3,-3,-2,-1,0];v=0;show();seq.forEach((x,i)=>walkT.push(setTimeout(()=>{v=x;show()},380*(i+1))))}
    else if(b<=1)v=0;
    if(b===3)v=3;
    plSetGoal(F,b===2&&!ctl.isDone('free')?'🎯 점 A를 끌어서 <b>오른쪽</b>에도, <b>왼쪽</b>에도 놓아 보세요':b===4&&!ctl.isDone('nl')?goalTxt():'');
    if(b<2||b===3)F.msg.innerHTML='';
    show();
  }};
}

/* 좌표평면 (−4 ~ 4) — 칸 세기 쉽게 눈금 숫자를 붙여요 */
const PP={W:290,H:270,cx:145,cy:132,st:28,R:4};
const ppX=v=>f1(PP.cx+v*PP.st),ppY=v=>f1(PP.cy-v*PP.st);
const QD=(x,y)=>x===0||y===0?0:x>0?(y>0?1:4):(y>0?2:3);
const QSG={1:'(+, +)',2:'(−, +)',3:'(−, −)',4:'(+, −)'};
const pairTxt=(x,y)=>`(${neg(x)}, ${neg(y)})`;
function ppBase(extra=''){
  const {W,H,R,cx,cy}=PP;let s=`<rect width="${W}" height="${H}" fill="#fff" fill-opacity="0"/><g class="opl-qs"></g>`;
  for(let i=-R;i<=R;i++)if(i)s+=`<line x1="${ppX(-R)}" y1="${ppY(i)}" x2="${ppX(R)}" y2="${ppY(i)}" stroke="#dce3ef" stroke-width="0.9"/><line x1="${ppX(i)}" y1="${ppY(-R)}" x2="${ppX(i)}" y2="${ppY(R)}" stroke="#dce3ef" stroke-width="0.9"/>`;
  s+=`<g data-b="0"><line class="dr" x1="${ppX(-R)-12}" y1="${cy}" x2="${ppX(R)+12}" y2="${cy}" stroke="${INK}" stroke-width="2"/><line class="dr" x1="${cx}" y1="${ppY(-R)+12}" x2="${cx}" y2="${ppY(R)-12}" stroke="${INK}" stroke-width="2"/>`;
  s+=`<text x="${ppX(R)+14}" y="${cy+5}" font-size="15" font-style="italic" fill="${INK}">x</text><text x="${cx+7}" y="${ppY(R)-10}" font-size="15" font-style="italic" fill="${INK}">y</text><text x="${cx-14}" y="${cy+16}" font-size="13" font-style="italic" fill="${INK}">O</text>`;
  for(let i=-R;i<=R;i++)if(i)s+=`<text x="${ppX(i)}" y="${cy+15}" text-anchor="middle" font-size="10" fill="${GY}">${neg(i)}</text><text x="${cx-5}" y="${ppY(i)+3.5}" text-anchor="end" font-size="10" fill="${GY}">${neg(i)}</text>`;
  return s+'</g>'+extra;
}
const ppPt=(cls,col,show)=>`<g class="${cls}"${show?'':' style="display:none"'}><circle r="8" fill="${col}"/><text class="opl-lab" x="10" y="-11" font-size="13" font-weight="700" fill="${col}"></text></g>`;
const ppMove=(g,x,y,lab)=>{g.style.display='';g.setAttribute('transform',`translate(${ppX(x)},${ppY(y)})`);const t=g.querySelector('.opl-lab');if(t){t.textContent=lab==null?'':lab;t.setAttribute('x',x>=3?-10:10);t.setAttribute('text-anchor',x>=3?'end':'start');t.setAttribute('y',y>=3?24:-11)}};
const ppVal=p=>({x:Math.max(-PP.R,Math.min(PP.R,Math.round((p.x-PP.cx)/PP.st))),y:Math.max(-PP.R,Math.min(PP.R,Math.round((PP.cy-p.y)/PP.st)))});
function ppShade(svg,q){const g=svg.querySelector('.opl-qs'),R=PP.R*PP.st;if(!g)return;const r={1:[PP.cx,PP.cy-R],2:[PP.cx-R,PP.cy-R],3:[PP.cx-R,PP.cy],4:[PP.cx,PP.cy]}[q];g.innerHTML=r?`<rect x="${r[0]}" y="${r[1]}" width="${R}" height="${R}" fill="${HLs}" fill-opacity=".75"/>`:''}

/* 장면 ② 순서쌍: 먼저 짐작해서 찍고 → 부엉 쌤 길(가로 먼저 → 세로 나중)로 확인 */
function playPair(slot,ctl){
  const F=plFrame(slot,gB(PP.W,PP.H,ppBase(`<g class="opl-ex" style="display:none"><line x1="${ppX(2)}" y1="${ppY(3)}" x2="${ppX(2)}" y2="${ppY(0)}" stroke="${HL}" stroke-width="2" stroke-dasharray="5 4"/><line x1="${ppX(2)}" y1="${ppY(3)}" x2="${ppX(0)}" y2="${ppY(3)}" stroke="${BL}" stroke-width="2" stroke-dasharray="5 4"/><circle cx="${ppX(2)}" cy="${ppY(0)}" r="5" fill="${HL}"/><circle cx="${ppX(0)}" cy="${ppY(3)}" r="5" fill="${BL}"/><text x="${ppX(2)}" y="${ppY(0)+30}" text-anchor="middle" font-size="12.5" font-family="${SF}" font-weight="700" fill="${HL}">x좌표 2</text><text x="${ppX(0)-6}" y="${ppY(3)-8}" text-anchor="end" font-size="12.5" font-family="${SF}" font-weight="700" fill="${BL}">y좌표 3</text><g transform="translate(${ppX(2)},${ppY(3)})"><circle r="8" fill="${RD}"/><text x="10" y="-11" font-size="13" font-weight="700" fill="${RD}">P(2, 3)</text></g></g><g data-b="3" class="opl-path"></g><g data-b="4" class="opl-swap"></g>`+ppPt('opl-ghost',GY)+ppPt('opl-pt',RD)),'좌표평면에 점을 찍어 보세요'));
  const pt=F.svg.querySelector('.opl-pt'),gh=F.svg.querySelector('.opl-ghost'),path=F.svg.querySelector('.opl-path'),sw=F.svg.querySelector('.opl-swap'),ex=F.svg.querySelector('.opl-ex');
  const T=[[3,2],[-2,3],[4,-1],[-3,-2],[1,4],[-4,1]];let ti=0,b=0,cur=null,solved=null;
  const tg=()=>T[ti];
  const live=()=>b>=2;
  const goalTxt=()=>`🎯 점 <b>${pairTxt(...tg())}</b>${plJo(tg()[1],'은','는')} 어디일까요? 직접 찍어 보세요`;
  const drawSolved=()=>{const [x,y]=solved||T[0];
    path.innerHTML=`<polyline class="dr" points="${ppX(0)},${ppY(0)} ${ppX(x)},${ppY(0)}" fill="none" stroke="${HL}" stroke-width="3.4" stroke-linecap="round"/>`+
      `<polyline class="dr" points="${ppX(x)},${ppY(0)} ${ppX(x)},${ppY(y)}" fill="none" stroke="${BL}" stroke-width="3.4" stroke-linecap="round"/>`+
      `<text x="${f1((ppX(0)+ppX(x))/2)}" y="${ppY(0)+(y>0?32:-9)}" text-anchor="middle" font-size="12.5" font-family="${SF}" font-weight="700" fill="${HL}">① 가로 ${neg(x)}</text>`+
      `<text x="${ppX(x)+(x>0?7:-7)}" y="${f1((ppY(0)+ppY(y))/2+4)}" text-anchor="${x>0?'start':'end'}" font-size="12.5" font-family="${SF}" font-weight="700" fill="${BL}">② 세로 ${neg(y)}</text>`;
    sw.innerHTML=x===y?'':`<g transform="translate(${ppX(y)},${ppY(x)})"><circle r="8" fill="${BL}"/><text x="${y>=3?-10:10}" y="${x>=3?24:-11}" text-anchor="${y>=3?'end':'start'}" font-size="13" font-weight="700" fill="${BL}">${pairTxt(y,x)}</text></g>`;};
  const show=()=>{if(cur)ppMove(pt,cur.x,cur.y,pairTxt(cur.x,cur.y));else pt.style.display='none';
    F.read.innerHTML=cur&&b>=2?`찍은 점: <b class="opl-big">${pairTxt(cur.x,cur.y)}</b>`:''};
  const judge=()=>{
    if(!cur||b!==2||ctl.isDone('pair'))return;
    const [tx,ty]=tg(),{x,y}=cur;
    if(x===tx&&y===ty){ctl.log('pair',true);solved=[tx,ty];drawSolved();gh.style.display='none';
      F.msg.innerHTML=PL_MSG('ok',`맞아요! 원점에서 가로로 ${neg(tx)}, 세로로 ${neg(ty)}인 곳이에요.`);plSetGoal(F,'');ctl.done('pair');return}
    let err,why;
    if(x===ty&&y===tx){err='swap';why=`x와 y를 바꿔 찍었어요. <b>앞의 수 ${neg(tx)}${plJo(tx,'이','가')} 가로(x)</b>, 뒤의 수 ${neg(ty)}${plJo(ty,'이','가')} 세로(y)예요.`}
    else if(Math.abs(x)===Math.abs(tx)&&Math.abs(y)===Math.abs(ty)){err='sign';why='칸 수는 맞았어요. 방향을 봐요. 양수는 오른쪽·위, <b>음수는 왼쪽·아래</b>예요.'}
    else{err='far';why=`원점 O에서 가로로 몇 칸, 세로로 몇 칸인지 세어 봐요. 찍은 점은 ${pairTxt(x,y)}${plJo(y,'이에요','예요')}.`}
    ctl.log('pair',false,err);ppMove(gh,x,y,pairTxt(x,y)+' ✕');
    ti=(ti+1)%T.length;cur=null;show();
    F.msg.innerHTML=PL_MSG('bad','💡 '+why+' 이번엔 다른 점으로 해 봐요.');plSetGoal(F,goalTxt());
  };
  plPointer(F.svg,live,ppVal,v=>{cur=v;show()},judge);
  return{beat(nb){
    b=nb;plTouch(F.svg,live());ex.style.display=b===1?'':'none';
    if(b<=1){cur=null;gh.style.display='none';F.msg.innerHTML=''}
    if(b>=3){drawSolved();const [x,y]=solved||T[0];cur={x,y};gh.style.display='none'}
    plSetGoal(F,b===2&&!ctl.isDone('pair')?goalTxt():'');
    if(b>=3)F.msg.innerHTML='';
    show();
  }};
}

/* 장면 ③ 사분면: 점을 끌고 다니면 그 칸이 칠해지고 부호가 보여요. 축 위면 칸 색이 꺼져요 */
function playQuad(slot,ctl){
  const R=PP.R*PP.st,lab=(q,x,y,i)=>`<text class="ob-pop" style="animation-delay:${(0.35+i*0.45).toFixed(2)}s" x="${x}" y="${y}" text-anchor="middle" font-size="14" font-family="${SF}" font-weight="700" fill="${BL}">제${q}사분면</text><text class="ob-pop" style="animation-delay:${(0.35+i*0.45).toFixed(2)}s" x="${x}" y="${y+17}" text-anchor="middle" font-size="13" fill="${BL}">${QSG[q]}</text>`;
  const labs=`<g data-b="0"><g class="opl-qlab">${lab(1,PP.cx+R/2,PP.cy-R/2-6,0)}${lab(2,PP.cx-R/2,PP.cy-R/2-6,1)}${lab(3,PP.cx-R/2,PP.cy+R/2-6,2)}${lab(4,PP.cx+R/2,PP.cy+R/2-6,3)}</g></g>`;
  const F=plFrame(slot,gB(PP.W,PP.H,ppBase(labs+ppPt('opl-pt',RD)),'좌표평면에서 점을 끌어 보세요'));
  const pt=F.svg.querySelector('.opl-pt'),ql=F.svg.querySelector('.opl-qlab');
  let b=0,cur={x:2,y:1};const seen=new Set();
  const live=()=>b>=1&&b<=3;
  const list=()=>`<div class="opl-list">가 본 칸: ${[1,2,3,4].map(q=>`<span class="${seen.has(q)?'on':''}">제${q}</span>`).join('')}</div>`;
  const show=()=>{
    if(b<1){pt.style.display='none';ppShade(F.svg,0);F.read.innerHTML='';return}
    const q=QD(cur.x,cur.y);ppMove(pt,cur.x,cur.y,'');ppShade(F.svg,q);
    F.read.innerHTML=q?`<b class="opl-big">${pairTxt(cur.x,cur.y)}</b> → <b>제${q}사분면</b> ${QSG[q]}`:`<b class="opl-big">${pairTxt(cur.x,cur.y)}</b> → <b class="opl-warn">축 위! 어느 사분면도 아니에요</b>`;
    if(b===1&&!ctl.isDone('visit')){if(q)seen.add(q);
      if(seen.size===4){ctl.log('visit',true);ctl.done('visit');F.msg.innerHTML=PL_MSG('ok','네 칸을 다 가 봤어요! 칸마다 부호 짝이 달라요.')+list()}else F.msg.innerHTML=list()}
    if(b===2&&!ctl.isDone('axis')&&!q){ctl.log('axis',true);ctl.done('axis');F.msg.innerHTML=PL_MSG('ok','맞아요! 축 위의 점은 두 칸의 경계에 있어서 <b>어느 사분면에도 속하지 않아요</b>.')}
  };
  plPointer(F.svg,live,ppVal,v=>{cur=v;show()},()=>{});
  return{beat(nb){
    b=nb;plTouch(F.svg,live());if(ql)ql.style.opacity=b>=1?'.4':'';
    if(b===1&&!ctl.isDone('visit')){F.msg.innerHTML=list();plSetGoal(F,'🎯 점을 끌고 다니며 <b>네 칸을 모두</b> 가 보세요')}
    else if(b===2&&!ctl.isDone('axis')){if(!QD(cur.x,cur.y))cur={x:2,y:1};F.msg.innerHTML='';plSetGoal(F,'🎯 이번엔 점을 <b>x축이나 y축 위</b>에 올려 보세요')}
    else{plSetGoal(F,'');if(b!==1&&b!==2)F.msg.innerHTML=''}
    show();
  }};
}


/* ── [T54] 2차시 graph 부엉 쌤 조작 그림 ──
   선생님 기준(T52): 정해진 약속(가로 = 시간, 세로 = 거리)은 뜻 먼저, 스스로 알아낼 수 있는 것(선 모양 ↔ 움직임)은 조작 먼저 → 이름 붙이기. */
const plSlide=(svg,on,toT,move,end)=>plPointer(svg,on,p=>toT(p.x),move,end||(()=>{}));
/* 걷기 그래프: 0→3분 300 m, 3→5분 그대로, 5→8분 집으로 */
const WK={W:310,H:268,x0:46,x1:286,y0:234,y1:112,T:8,D:300,road:40};
const wkX=t=>f1(WK.x0+t/WK.T*(WK.x1-WK.x0)),wkY=d=>f1(WK.y0-d/WK.D*(WK.y0-WK.y1));
const wkD=t=>t<=3?t*100:t<=5?300:Math.max(0,300-(t-5)*100);
const WK_SEG=t=>t<3?'away':t<5?'rest':'back';
function wkBase(){
  const {x0,x1,y0,y1,road}=WK;let s=`<rect width="${WK.W}" height="${WK.H}" fill="#fff" fill-opacity="0"/>`;
  s+=`<line x1="${x0}" y1="${road}" x2="${x1}" y2="${road}" stroke="#c9d3e3" stroke-width="7" stroke-linecap="round"/>`+
    `<text x="${x0-26}" y="${road+6}" font-size="18">🏠</text><text x="${x1}" y="${road+20}" text-anchor="middle" font-size="10" font-family="${SF}" fill="${GY}">300 m</text><text x="${x0}" y="${road+20}" text-anchor="middle" font-size="10" font-family="${SF}" fill="${GY}">0 m</text>`;
  for(let d=100;d<=300;d+=100)s+=`<line x1="${x0}" y1="${wkY(d)}" x2="${x1}" y2="${wkY(d)}" stroke="#e3e8f1" stroke-width="0.9"/><text x="${x0-6}" y="${wkY(d)+4}" text-anchor="end" font-size="10.5" fill="${INK}">${d}</text>`;
  for(let t=1;t<=8;t++)s+=`<line x1="${wkX(t)}" y1="${y0}" x2="${wkX(t)}" y2="${y1}" stroke="#eef1f6" stroke-width="0.8"/><text x="${wkX(t)}" y="${y0+14}" text-anchor="middle" font-size="10.5" fill="${INK}">${t}</text>`;
  s+=`<line x1="${x0}" y1="${y0}" x2="${x1+8}" y2="${y0}" stroke="${INK}" stroke-width="1.8"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y1-14}" stroke="${INK}" stroke-width="1.8"/>`+
    `<text x="${x1+6}" y="${y0+28}" text-anchor="end" font-size="11" font-family="${SF}" font-weight="700" fill="${INK}">시간(분)</text><text x="${x0+4}" y="${y1-18}" font-size="11" font-family="${SF}" font-weight="700" fill="${INK}">집에서 떨어진 거리(m)</text>`;
  s+=`<g data-b="0"><polyline class="dr" points="${wkX(0)},${wkY(0)} ${wkX(3)},${wkY(300)} ${wkX(5)},${wkY(300)} ${wkX(8)},${wkY(0)}" fill="none" stroke="${BL}" stroke-width="3" stroke-linejoin="round"/></g>`;
  return s;
}
function wkStatic(){return gB(WK.W,WK.H,wkBase().replace(/ data-b="\d"/g,''),'시간과 거리 그래프')}
function playWalk(slot,ctl){
  const segLab=`<g data-b="2"><polyline points="${wkX(0)},${wkY(0)} ${wkX(3)},${wkY(300)}" fill="none" stroke="${HL}" stroke-width="4" class="dr"/><polyline points="${wkX(3)},${wkY(300)} ${wkX(5)},${wkY(300)}" fill="none" stroke="${OK}" stroke-width="4" class="dr"/><polyline points="${wkX(5)},${wkY(300)} ${wkX(8)},${wkY(0)}" fill="none" stroke="${RD}" stroke-width="4" class="dr"/>`+
    `<text x="${wkX(1.9)}" y="${wkY(120)}" font-size="11.5" font-family="${SF}" font-weight="700" fill="${HL}">↗ 멀어짐</text><text x="${wkX(4)}" y="${wkY(300)-15}" text-anchor="middle" font-size="11.5" font-family="${SF}" font-weight="700" fill="${OK}">→ 멈춤</text><text x="${wkX(6.9)}" y="${wkY(170)}" font-size="11.5" font-family="${SF}" font-weight="700" fill="${RD}">↘ 돌아옴</text></g>`;
  const F=plFrame(slot,gB(WK.W,WK.H,wkBase()+segLab+`<g class="opl-kid"><text text-anchor="middle" font-size="20" y="-6">🚶</text></g><line class="opl-vl" stroke="${GY}" stroke-width="1.2" stroke-dasharray="4 3"/><g class="opl-pt"><circle r="7.5" fill="${RD}"/></g>`,'그래프 위 점을 끌어 시간을 움직여 보세요'));
  const kid=F.svg.querySelector('.opl-kid'),pt=F.svg.querySelector('.opl-pt'),vl=F.svg.querySelector('.opl-vl');
  let b=0,t=0;const seen=new Set();const ASK=[['rest','쉬고 있던'],['away','집에서 멀어지던'],['back','집으로 돌아오던']];let ai=0;
  const SEGNM={away:'0~3분',rest:'3~5분',back:'5~8분'},WHY={away:'이 구간은 거리가 늘고 있어요. 집에서 멀어지는 중이에요.',rest:'이 구간은 거리가 그대로예요. 멈춰 있는 중이에요.',back:'이 구간은 거리가 줄고 있어요. 집으로 돌아오는 중이에요.'};
  const live=()=>b===1||b===3;
  const show=()=>{const d=wkD(t);pt.setAttribute('transform',`translate(${wkX(t)},${wkY(d)})`);vl.setAttribute('x1',wkX(t));vl.setAttribute('x2',wkX(t));vl.setAttribute('y1',WK.y0);vl.setAttribute('y2',wkY(d));
    kid.setAttribute('transform',`translate(${f1(WK.x0+d/WK.D*(WK.x1-WK.x0))},${WK.road})`);
    F.read.innerHTML=`<b class="opl-big">${f1(t)}분</b> → 집에서 <b class="opl-big">${Math.round(d)} m</b>`;
    if(b===1&&!ctl.isDone('walk')){seen.add(WK_SEG(t));if(t>=7.5)seen.add('end');
      F.msg.innerHTML=`<div class="opl-list">위의 아이를 잘 봐요 · 끝까지(8분) 가 보세요 ${seen.has('end')?'✓':''}</div>`;
      if(seen.has('away')&&seen.has('rest')&&seen.has('end')){ctl.log('walk',true);ctl.done('walk');plSetGoal(F,'');F.msg.innerHTML=PL_MSG('ok','아이가 걸어가다 멈추고, 다시 집으로 돌아왔어요. 그래프 선 모양은 어떻게 달랐나요?')}}};
  const toT=x=>Math.max(0,Math.min(WK.T,Math.round((x-WK.x0)/(WK.x1-WK.x0)*WK.T*2)/2));
  const judge=()=>{
    if(b!==3||ctl.isDone('seg'))return;
    if(t===3||t===5){F.msg.innerHTML=PL_MSG('bad','💡 꺾인 점 말고 선 위를 눌러 봐요.');return}
    const want=ASK[ai][0],got=WK_SEG(t===WK.T?7.9:t);
    if(got===want){ctl.log('seg',true);ctl.done('seg');F.msg.innerHTML=PL_MSG('ok',`맞아요! ${SEGNM[want]}이에요. ${WHY[want]}`);plSetGoal(F,'');return}
    ctl.log('seg',false,got);ai=(ai+1)%ASK.length;
    F.msg.innerHTML=PL_MSG('bad',`💡 ${SEGNM[got]}을 골랐어요. ${WHY[got]} 이번엔 다른 구간을 찾아봐요.`);plSetGoal(F,`🎯 아이가 <b>${ASK[ai][1]}</b> 때를 그래프에서 눌러 보세요`);
  };
  plSlide(F.svg,live,toT,nt=>{t=nt;show()},judge);
  return{beat(nb){b=nb;plTouch(F.svg,live());
    if(b===0){t=0}
    if(b===2){t=4}
    plSetGoal(F,b===1&&!ctl.isDone('walk')?'🎯 그래프 위 빨간 점을 끌어 <b>시간을 움직여</b> 보세요':b===3&&!ctl.isDone('seg')?`🎯 아이가 <b>${ASK[ai][1]}</b> 때를 그래프에서 눌러 보세요`:'');
    if(b!==1&&b!==3)F.msg.innerHTML='';
    show();}};
}

/* 물병: 물을 일정하게 넣을 때 시간 ↔ 물 높이. 병 A = 폭 일정, 병 B = 아래 넓고 위 좁음 (단면 넓이 4 → 1) */
const BT={W:320,H:236,bx:62,by:196,u:40,gx0:150,gx1:300,gy0:196,gy1:56,T:10,Hm:4};
const btH=(k,t)=>k==='A'?t*0.4:t<8?t/4:Math.min(4,2+(t-8));
const btShape=k=>k==='A'?[[0,4,Math.sqrt(2.5)]]:[[0,2,2],[2,4,1]];
const gtX=t=>f1(BT.gx0+t/BT.T*(BT.gx1-BT.gx0)),gtY=h=>f1(BT.gy0-h/BT.Hm*(BT.gy0-BT.gy1));
function btBottle(k,h){
  const {bx,by,u}=BT;let s='',w='';
  btShape(k).forEach(([a,c,wd])=>{const x=bx-wd*u/2,y=by-c*u,hh=(c-a)*u;
    const lv=Math.max(a,Math.min(c,h));if(lv>a)w+=`<rect x="${f1(x)}" y="${f1(by-lv*u)}" width="${f1(wd*u)}" height="${f1((lv-a)*u)}" fill="#8fc1ec"/>`;
    s+=`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(wd*u)}" height="${f1(hh)}" fill="none" stroke="${INK}" stroke-width="2"/>`});
  return w+s;
}
function btGraphPts(k,t){const pts=[];for(let i=0;i<=40;i++){const tt=t*i/40;pts.push(`${gtX(tt)},${gtY(btH(k,tt))}`)}return pts.join(' ')}
function btAxes(){const {gx0,gx1,gy0,gy1}=BT;let s='';
  for(let h=1;h<=4;h++)s+=`<line x1="${gx0}" y1="${gtY(h)}" x2="${gx1}" y2="${gtY(h)}" stroke="#e3e8f1" stroke-width="0.9"/>`;
  return s+`<line x1="${gx0}" y1="${gy0}" x2="${gx1+8}" y2="${gy0}" stroke="${INK}" stroke-width="1.8"/><line x1="${gx0}" y1="${gy0}" x2="${gx0}" y2="${gy1-12}" stroke="${INK}" stroke-width="1.8"/>`+
    `<text x="${gx1+6}" y="${gy0+16}" text-anchor="end" font-size="11" font-family="${SF}" font-weight="700" fill="${INK}">시간</text><text x="${gx0+4}" y="${gy1-16}" font-size="11" font-family="${SF}" font-weight="700" fill="${INK}">물의 높이</text>`;}
function btStatic(){return gB(BT.W,BT.H,btBottle('B',3)+btAxes()+`<polyline points="${btGraphPts('B',9)}" fill="none" stroke="${BL}" stroke-width="3"/>`,'물병과 물 높이 그래프')}
function playBottle(slot,ctl){
  const F=plFrame(slot,gB(BT.W,BT.H,`<rect width="${BT.W}" height="${BT.H}" fill="#fff" fill-opacity="0"/><g class="opl-bt"></g>${btAxes()}<polyline class="opl-ga" fill="none" stroke="${GY}" stroke-width="2.4" stroke-dasharray="5 4"/><polyline class="opl-g" fill="none" stroke="${BL}" stroke-width="3.2" stroke-linejoin="round"/><g class="opl-pt"><circle r="6.5" fill="${RD}"/></g><text class="opl-bn" x="${BT.bx}" y="${BT.by+24}" text-anchor="middle" font-size="12" font-family="${SF}" font-weight="700" fill="${INK}"></text>`,'시간을 움직여 물을 채워 보세요'));
  const bt=F.svg.querySelector('.opl-bt'),g=F.svg.querySelector('.opl-g'),ga=F.svg.querySelector('.opl-ga'),pt=F.svg.querySelector('.opl-pt'),bn=F.svg.querySelector('.opl-bn');
  let b=0,t=0,k='A';
  const live=()=>b===1||b===2;
  const show=()=>{const h=btH(k,t);bt.innerHTML=btBottle(k,h);g.setAttribute('points',btGraphPts(k,t));pt.setAttribute('transform',`translate(${gtX(t)},${gtY(h)})`);
    ga.setAttribute('points',k==='B'&&b>=2?btGraphPts('A',BT.T):'');bn.textContent=k==='A'?'병 ①':'병 ②';
    F.read.innerHTML=`${k==='A'?'병 ①':'병 ②'} · 물 높이 <b class="opl-big">${f1(h*5)} cm</b>`;
    const key=k==='A'?'fillA':'fillB';
    if(b===(k==='A'?1:2)&&!ctl.isDone(key)&&t>=BT.T){ctl.log(key,true);ctl.done(key);plSetGoal(F,'');
      F.msg.innerHTML=PL_MSG('ok',k==='A'?'병이 꽉 찼어요! 물 높이가 늘 같은 빠르기로 올라갔지요?':'꽉 찼어요! 처음엔 천천히, 좁은 곳에서는 빠르게 올라갔지요? 회색 점선(병 ①)과 비교해 봐요.')}};
  plSlide(F.svg,live,x=>Math.max(0,Math.min(BT.T,Math.round((x-BT.gx0)/(BT.gx1-BT.gx0)*BT.T*2)/2)),nt=>{t=nt;show()});
  return{beat(nb){b=nb;plTouch(F.svg,live());
    const nk=b>=2?'B':'A';if(nk!==k||b===0){k=nk;t=b>=3?BT.T:0}
    if(b>=3)t=BT.T;
    plSetGoal(F,b===1&&!ctl.isDone('fillA')?'🎯 빨간 점을 오른쪽으로 끌어 <b>물을 채워</b> 보세요':b===2&&!ctl.isDone('fillB')?'🎯 병 ②도 물을 끝까지 채워 보세요':'');
    if(b===0||b>=3)F.msg.innerHTML='';
    show();}};
}


/* ── [T56] 정비례·반비례 4차시 부엉 쌤 조작 그림 ──
   선생님 기준(T52): 정해진 약속(문자 x, y의 뜻·식 꼴)은 먼저 알려 주고, 알아낼 수 있는 규칙(2배 → 2배, 곱이 같음, 점을 이으면 직선·곡선)은
   직접 바꿔 본 뒤 이름을 붙여요. 표·식·그림이 같이 움직여요(여러 표현 연동). */
const fracH=(n,d)=>`<span class="opl-fr"><span>${n}</span><span>${d}</span></span>`;
const eqLine=a=>`y = ${a===1?'':a===-1?'−':neg(a)}x`;
const eqInv=a=>`y = ${a<0?'−':''}${fracH(Math.abs(a),'x')}`;
/* 표 그리기: xs 칸 중 seen(Set)만 y를 보여요. hi = 지금 칸, mark = 강조할 칸들 */
function plTable(xs,f,seen,hi,mark,lab){
  const td=(x,v,cls)=>`<td class="${cls}">${v}</td>`;
  const c=x=>(x===hi?'hi':'')+(mark&&mark.includes(x)?' mk':'');
  return `<table class="opl-tbl"><tr><th>${lab[0]}</th>${xs.map(x=>td(x,neg(x),c(x))).join('')}</tr><tr><th>${lab[1]}</th>${xs.map(x=>td(x,seen.has(x)?neg(f(x)):'',c(x))).join('')}</tr></table>`;
}
const plFrameT=plFrame;

/* 표 + 끌기 막대: 그림 줄(icon) · 막대 위 빨간 점 · 아래 표. cfg = {xs, f, icon(x), lab, rule:[x1,x2,문장], eq(x)} */
function playTableSlide(slot,ctl,cfg){
  const W=320,H=128,x0=40,x1=290,ty=104,xs=cfg.xs,n=xs.length,TX=i=>f1(x0+i*(x1-x0)/(n-1));
  let s=`<rect width="${W}" height="${H}" fill="#fff" fill-opacity="0"/><g class="opl-ic"></g><line x1="${x0-10}" y1="${ty}" x2="${x1+10}" y2="${ty}" stroke="${INK}" stroke-width="2"/>`;
  xs.forEach((x,i)=>{s+=`<line x1="${TX(i)}" y1="${ty-6}" x2="${TX(i)}" y2="${ty+6}" stroke="${INK}" stroke-width="1.4"/><text x="${TX(i)}" y="${ty+21}" text-anchor="middle" font-size="12.5" fill="${INK}">${x}</text>`});
  s+=`<g class="opl-pt"><circle r="9" fill="${RD}"/></g>`;
  const F=plFrameT(slot,gB(W,H+10,s,cfg.aria||'막대를 끌어 수를 바꿔 보세요'));
  const ic=F.svg.querySelector('.opl-ic'),pt=F.svg.querySelector('.opl-pt');
  let b=0,i=0;const seen=new Set();
  const live=()=>b===cfg.taskBeat;
  const show=()=>{const x=xs[i];pt.setAttribute('transform',`translate(${TX(i)},${ty})`);ic.innerHTML=cfg.icon(x);
    if(b>=cfg.taskBeat)seen.add(x);
    const rule=b===cfg.ruleBeat&&cfg.rule?cfg.rule:null;
    F.tbl.innerHTML=b>=1?plTable(xs,cfg.f,seen,rule?null:x,rule?rule.cols:null,cfg.lab):'';
    F.read.innerHTML=b>=1?(rule?rule.html:cfg.eq(x,b)):'';
    if(b===cfg.taskBeat&&!ctl.isDone(cfg.key)){
      if(seen.size>=cfg.need){ctl.log(cfg.key,true);ctl.done(cfg.key);plSetGoal(F,'');F.msg.innerHTML=PL_MSG('ok',cfg.okMsg)}
      else F.msg.innerHTML=`<div class="opl-list">표 채우기: ${seen.size} / ${cfg.need}칸</div>`}};
  plSlide(F.svg,live,x=>Math.max(0,Math.min(n-1,Math.round((x-x0)/((x1-x0)/(n-1))))),ni=>{i=ni;show()});
  return{beat(nb){b=nb;plTouch(F.svg,live());
    if(b<cfg.taskBeat){i=0;seen.clear()}
    plSetGoal(F,b===cfg.taskBeat&&!ctl.isDone(cfg.key)?cfg.goal:'');
    if(b!==cfg.taskBeat)F.msg.innerHTML='';
    show();}};
}
const apples=(x,extra)=>{let s='';for(let k=0;k<x;k++)s+=`<text x="${f1(160-(x-1)*19+k*38)}" y="52" text-anchor="middle" font-size="28">🍎</text>`;return s+(extra||'')};
const bagIcon=`<text x="300" y="30" text-anchor="end" font-size="12" font-family="${SF}" font-weight="700" fill="${HL}">+ 봉투 100원</text>`;
function playApple(slot,ctl){return playTableSlide(slot,ctl,{xs:[1,2,3,4,5,6],f:x=>200*x,lab:['사과 수 x (개)','값 y (원)'],taskBeat:1,ruleBeat:2,need:4,key:'apples',
  icon:x=>apples(x),goal:'🎯 빨간 점을 끌어 <b>사과 수를 바꿔</b> 보세요. 표가 채워져요',
  okMsg:'표가 채워졌어요! 사과 수가 2개, 3개로 늘 때 값은 어떻게 바뀌었나요?',
  eq:(x,b)=>b>=3?`y = 200 × ${x} = <b class="opl-big">${200*x}</b>`:`사과 ${x}개 → <b class="opl-big">${200*x}원</b>`,
  rule:{cols:[1,2,3],html:'x가 1 → 2 → 3 (<b>2배, 3배</b>)이면 y도 200 → 400 → 600 (<b>2배, 3배</b>)'}})}
function playBag(slot,ctl){return playTableSlide(slot,ctl,{xs:[1,2,3,4,5,6],f:x=>200*x+100,lab:['사과 수 x (개)','값 y (원)'],taskBeat:1,ruleBeat:2,need:3,key:'bag',
  icon:x=>apples(x,bagIcon),goal:'🎯 이번엔 봉투 값 100원이 더해져요. 사과 수를 바꿔 보세요',
  okMsg:'x가 2배가 될 때 y도 2배가 되었나요? 표에서 1개와 2개를 비교해 봐요.',
  eq:x=>`사과 ${x}개 + 봉투 → <b class="opl-big">${200*x+100}원</b>`,
  rule:{cols:[1,2],html:'x가 1 → 2 (2배)인데 y는 300 → 500, <b class="opl-warn">2배가 아니에요</b>'}})}
const candies=x=>{let s='';for(let k=0;k<12;k++)s+=`<text x="${f1(28+k*24)}" y="50" text-anchor="middle" font-size="19" opacity="${k<x?1:0.35}">🍬</text>`;
  return s+`<text x="${f1(16+x*12)}" y="76" text-anchor="middle" font-size="11.5" font-family="${SF}" font-weight="700" fill="${HL}">형 x개</text><text x="${f1(16+x*24+(12-x)*12)}" y="76" text-anchor="middle" font-size="11.5" font-family="${SF}" font-weight="700" fill="${GY}">동생 y개</text>`};
function playCandy(slot,ctl){return playTableSlide(slot,ctl,{xs:[1,2,3,4,5,6],f:x=>12-x,lab:['형 x (개)','동생 y (개)'],taskBeat:1,ruleBeat:2,need:3,key:'candy',
  icon:candies,goal:'🎯 사탕 12개를 형과 동생이 나눠요. 형의 몫을 바꿔 보세요',
  okMsg:'형이 2배가 될 때 동생은 ½배가 되었나요? 1개와 2개를 비교해 봐요.',
  eq:x=>`x + y = ${x} + ${12-x} = <b class="opl-big">12</b>`,
  rule:{cols:[1,2],html:'x가 1 → 2 (2배)인데 y는 11 → 10, <b class="opl-warn">½배가 아니에요</b>. 늘 같은 건 곱이 아니라 <b>합</b>이에요'}})}

/* 넓이 12인 직사각형: 가로 x를 끌면 세로 y = 12 ÷ x. 꼭짓점 자리에 점이 남아요 */
const RC={W:300,H:206,ox:34,oy:186,u:13,xs:[1,2,3,4,6,12]};
function playRect(slot,ctl){
  const {W,H,ox,oy,u,xs}=RC;
  let s=`<rect width="${W}" height="${H}" fill="#fff" fill-opacity="0"/>`;
  for(let k=1;k<=12;k++)s+=`<line x1="${ox+k*u}" y1="${oy}" x2="${ox+k*u}" y2="${oy-12*u}" stroke="#eef1f6" stroke-width="0.8"/><line x1="${ox}" y1="${oy-k*u}" x2="${ox+12*u}" y2="${oy-k*u}" stroke="#eef1f6" stroke-width="0.8"/>`;
  s+=`<line x1="${ox}" y1="${oy}" x2="${ox+12*u+10}" y2="${oy}" stroke="${INK}" stroke-width="1.6"/><line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy-12*u-10}" stroke="${INK}" stroke-width="1.6"/>`+
    `<text x="${ox+12*u+8}" y="${oy+16}" text-anchor="end" font-size="11" font-family="${SF}" font-weight="700" fill="${INK}">가로 x</text><text x="${ox+4}" y="${oy-12*u-12}" font-size="11" font-family="${SF}" font-weight="700" fill="${INK}">세로 y</text>`;
  s+=`<g class="opl-rc"></g><g class="opl-trail"></g><g class="opl-pt"><circle r="8" fill="${RD}"/></g>`;
  const F=plFrameT(slot,gB(W,H,s,'직사각형의 가로를 끌어 보세요'));
  const rc=F.svg.querySelector('.opl-rc'),tr=F.svg.querySelector('.opl-trail'),pt=F.svg.querySelector('.opl-pt');
  let b=0,x=3;const seen=new Set();const f=v=>12/v;
  const live=()=>b===1;
  const show=()=>{const y=f(x);let r=`<rect x="${ox}" y="${oy-y*u}" width="${x*u}" height="${y*u}" fill="${HLs}" stroke="${HL}" stroke-width="2.4"/>`;
    for(let i=1;i<x;i++)r+=`<line x1="${ox+i*u}" y1="${oy}" x2="${ox+i*u}" y2="${oy-y*u}" stroke="${HL}" stroke-width="0.7" opacity=".55"/>`;
    for(let j=1;j<y;j++)r+=`<line x1="${ox}" y1="${oy-j*u}" x2="${ox+x*u}" y2="${oy-j*u}" stroke="${HL}" stroke-width="0.7" opacity=".55"/>`;
    rc.innerHTML=r;pt.setAttribute('transform',`translate(${ox+x*u},${oy-y*u})`);
    if(b>=1)seen.add(x);
    tr.innerHTML=b>=1?[...seen].map(v=>`<circle cx="${ox+v*u}" cy="${f1(oy-f(v)*u)}" r="3.5" fill="${BL}"/>`).join(''):'';
    const rule=b===2;
    F.tbl.innerHTML=plTable(xs,f,b>=1?seen:new Set([3]),rule?null:x,rule?[1,2,3]:null,['가로 x','세로 y']);
    F.read.innerHTML=b===2?'x가 1 → 2 → 3 (<b>2배, 3배</b>)이면 y는 12 → 6 → 4 (<b>½배, ⅓배</b>)':b>=3?`x × y = ${x} × ${f(x)} = <b class="opl-big">12</b> (넓이)`:`가로 ${x} · 세로 <b class="opl-big">${f(x)}</b> · 넓이 12`;
    if(b===1&&!ctl.isDone('rect')){if(seen.size>=4){ctl.log('rect',true);ctl.done('rect');plSetGoal(F,'');F.msg.innerHTML=PL_MSG('ok','가로가 늘면 세로는 줄었지요? 가로가 2배가 될 때 세로는 어떻게 되었나요?')}else F.msg.innerHTML=`<div class="opl-list">가 본 가로: ${seen.size} / 4가지</div>`}};
  plSlide(F.svg,live,px=>{const v=(px-ox)/u;let best=xs[0];xs.forEach(c=>{if(Math.abs(c-v)<Math.abs(best-v))best=c});return best},nx=>{x=nx;show()});
  return{beat(nb){b=nb;plTouch(F.svg,live());if(b===0){x=3;seen.clear()}if(b===2)x=2;
    plSetGoal(F,b===1&&!ctl.isDone('rect')?'🎯 빨간 꼭짓점을 좌우로 끌어 <b>가로를 바꿔</b> 보세요':'');
    if(b!==1)F.msg.innerHTML='';show();}};
}

/* 좌표평면(범위 R) 만들기 */
function mkPl(R,st){
  const W=2*R*st+46,H=2*R*st+36,cx=W/2,cy=H/2,X=v=>f1(cx+v*st),Y=v=>f1(cy-v*st),k=R>4?2:1;
  let s=`<rect width="${W}" height="${H}" fill="#fff" fill-opacity="0"/><g class="opl-qs"></g>`;
  for(let i=-R;i<=R;i++)if(i)s+=`<line x1="${X(-R)}" y1="${Y(i)}" x2="${X(R)}" y2="${Y(i)}" stroke="#e3e8f1" stroke-width="0.8"/><line x1="${X(i)}" y1="${Y(-R)}" x2="${X(i)}" y2="${Y(R)}" stroke="#e3e8f1" stroke-width="0.8"/>`;
  s+=`<line x1="${X(-R)-10}" y1="${cy}" x2="${X(R)+10}" y2="${cy}" stroke="${INK}" stroke-width="1.8"/><line x1="${cx}" y1="${Y(-R)+10}" x2="${cx}" y2="${Y(R)-10}" stroke="${INK}" stroke-width="1.8"/>`+
    `<text x="${X(R)+12}" y="${cy+5}" font-size="14" font-style="italic" fill="${INK}">x</text><text x="${cx+6}" y="${Y(R)-8}" font-size="14" font-style="italic" fill="${INK}">y</text><text x="${cx-13}" y="${cy+15}" font-size="12" font-style="italic" fill="${INK}">O</text>`;
  for(let i=-R;i<=R;i++)if(i&&i%k===0)s+=`<text x="${X(i)}" y="${cy+14}" text-anchor="middle" font-size="9.5" fill="${GY}">${neg(i)}</text><text x="${cx-4}" y="${Y(i)+3.5}" text-anchor="end" font-size="9.5" fill="${GY}">${neg(i)}</text>`;
  const shade=(svg,qs)=>{const g=svg.querySelector('.opl-qs'),L=R*st;g.innerHTML=(qs||[]).map(q=>{const r={1:[cx,cy-L],2:[cx-L,cy-L],3:[cx-L,cy],4:[cx,cy]}[q];return`<rect x="${r[0]}" y="${r[1]}" width="${L}" height="${L}" fill="${HLs}" fill-opacity=".55"/>`}).join('')};
  const linePts=a=>{const xm=Math.min(R,R/Math.abs(a));return`${X(-xm)},${Y(-xm*a)} ${X(xm)},${Y(xm*a)}`};
  const invPts=(a,sg)=>{const pts=[],x0=Math.abs(a)/R;for(let i=0;i<=48;i++){const x=sg*(x0+(R-x0)*i/48);pts.push(`${X(x)},${Y(a/x)}`)}return pts.join(' ')};
  const val=p=>({x:Math.round((p.x-cx)/st),y:Math.round((cy-p.y)/st)});
  return{W,H,cx,cy,X,Y,R,st,base:s,shade,linePts,invPts,val};
}
const curveSVG=(P,kind,a,col,cls,w)=>kind==='line'?`<polyline ${cls?`class="${cls}"`:''} points="${P.linePts(a)}" fill="none" stroke="${col}" stroke-width="${w||3}" stroke-linecap="round"/>`:
  [1,-1].map(sg=>`<polyline ${cls?`class="${cls}"`:''} points="${P.invPts(a,sg)}" fill="none" stroke="${col}" stroke-width="${w||3}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');

/* 표의 순서쌍을 직접 찍기 → 촘촘히 찍기 → 선 이름 붙이기. cfg = {kind, a, xs} */
function playPlot(slot,ctl,cfg){
  const P=mkPl(4,26),f=x=>cfg.kind==='line'?cfg.a*x:cfg.a/x,T=cfg.xs.map(x=>[x,f(x)]);
  const dense=[];if(cfg.kind==='line'){for(let x=-2;x<=2.001;x+=0.25)dense.push(x)}else{[0.5,0.8,1.25,1.6,2.5,3,3.5,4,1.5,1.2,0.6].forEach(x=>{dense.push(x);dense.push(-x)})}
  const F=plFrameT(slot,gB(P.W,P.H,P.base+`<g class="opl-dn"></g><g data-b="3">${curveSVG(P,cfg.kind,cfg.a,BL,'dr')}</g><g class="opl-done"></g>`+ppPt('opl-ghost',GY),'표의 점을 좌표평면에 찍어 보세요'));
  const dn=F.svg.querySelector('.opl-dn'),dd=F.svg.querySelector('.opl-done'),gh=F.svg.querySelector('.opl-ghost');
  const ppM=(g,x,y,lab)=>{g.style.display='';g.setAttribute('transform',`translate(${P.X(x)},${P.Y(y)})`);const t=g.querySelector('.opl-lab');if(t)t.textContent=lab};
  let b=0,timers=[];const got=new Set();
  const live=()=>b===1;
  const show=()=>{dd.innerHTML=[...got].map(i=>`<circle cx="${P.X(T[i][0])}" cy="${P.Y(T[i][1])}" r="6" fill="${RD}"/>`).join('');
    F.tbl.innerHTML=b>=0?plTable(cfg.xs,f,new Set(cfg.xs),null,cfg.xs.filter((x,i)=>got.has(i)),['x','y']):'';};
  const tapAt=v=>{
    if(b!==1||ctl.isDone('plot'))return;
    const i=T.findIndex(([x,y])=>x===v.x&&y===v.y);
    if(i>=0){if(!got.has(i)){got.add(i);ctl.log('plot',true)}gh.style.display='none';
      if(got.size===T.length){ctl.done('plot');plSetGoal(F,'');F.msg.innerHTML=PL_MSG('ok','표의 점을 다 찍었어요! 점들이 어떻게 놓여 있나요?')}
      else F.msg.innerHTML=`<div class="opl-list">찍은 점: ${got.size} / ${T.length}개</div>`;show();return}
    let why,err;const sw=T.findIndex(([x,y])=>x===v.y&&y===v.x);
    if(sw>=0&&!got.has(sw)){err='swap';why=`x와 y를 바꿔 찍었어요. 앞의 수가 x(가로)예요.`}
    else{const j=cfg.xs.indexOf(v.x);if(j>=0){err='y';why=`x가 ${neg(v.x)}일 때 y는 표에서 ${neg(T[j][1])}이에요.`}else{err='x';why='표에 있는 x 값으로 찍어 봐요.'}}
    ctl.log('plot',false,err);ppM(gh,v.x,v.y,pairTxt(v.x,v.y)+' ✕');F.msg.innerHTML=PL_MSG('bad','💡 '+why)};
  plPointer(F.svg,live,P.val,()=>{},()=>{});
  F.svg.addEventListener('pointerup',e=>{if(!live())return;const p=plPos(F.svg,e);if(p)tapAt(P.val(p))});
  return{beat(nb,anim){b=nb;plTouch(F.svg,live());timers.forEach(clearTimeout);timers=[];
    if(b===0){got.clear();gh.style.display='none'}
    if(b>=2){T.forEach((_,i)=>got.add(i));gh.style.display='none'}
    const draw=k=>{dn.innerHTML=dense.slice(0,k).map(x=>`<circle cx="${P.X(x)}" cy="${P.Y(f(x))}" r="3.4" fill="${RD}" opacity=".8"/>`).join('')};
    if(b===2&&anim&&!ctl.reduce){draw(0);dense.forEach((_,k)=>timers.push(setTimeout(()=>draw(k+1),110*(k+1))))}else draw(b>=2?dense.length:0);
    plSetGoal(F,b===1&&!ctl.isDone('plot')?'🎯 표의 순서쌍을 좌표평면에 <b>모두 찍어</b> 보세요':'');
    if(b!==1)F.msg.innerHTML='';
    F.read.innerHTML=b>=1?`<b class="opl-big">${cfg.kind==='line'?eqLine(cfg.a):eqInv(cfg.a)}</b>`:'';
    show();}};
}

/* a 바꾸기: 버튼으로 a를 고르면 그래프·식·지나는 사분면이 바로 바뀌어요.
   cfg = {kind, as, start, R, st, task:'sign'|'hit', target:[x, y, a]} */
function playA(slot,ctl,cfg){
  const P=mkPl(cfg.R,cfg.st);
  const tgt=cfg.target;
  const F=plFrame(slot,gB(P.W,P.H,P.base+`<g class="opl-cv"></g>${tgt?`<g transform="translate(${P.X(tgt[0])},${P.Y(tgt[1])})"><circle r="7" fill="${RD}"/><text x="11" y="5" font-size="13" font-weight="700" fill="${RD}">${pairTxt(tgt[0],tgt[1])}</text></g>`:''}`,'a를 바꿔 그래프를 보세요'));
  const bar=F.bar;
  const cv=F.svg.querySelector('.opl-cv');
  let b=0,a=cfg.start;const tried=new Set();
  const live=()=>b===1;
  const qsOf=a=>a>0?[1,3]:[2,4];
  const eq=a=>cfg.kind==='line'?eqLine(a):eqInv(a);
  const show=()=>{cv.innerHTML=curveSVG(P,cfg.kind,a,BL,'',3.2);P.shade(F.svg,b>=1&&cfg.task==='sign'?qsOf(a):[]);
    bar.innerHTML=`<span class="opl-alab">a =</span>`+cfg.as.map(v=>`<button type="button" class="opl-ab${v===a?' on':''}" data-a="${v}"${live()?'':' disabled'}>${neg(v)}</button>`).join('');
    bar.querySelectorAll('[data-a]').forEach(bt=>bt.onclick=()=>{a=+bt.dataset.a;pick()});
    F.read.innerHTML=`<b class="opl-big">${eq(a)}</b>`+(cfg.task==='sign'&&b>=1?` · 지나는 곳: <b>제${qsOf(a).join('·제')}사분면</b>`:'');};
  const pick=()=>{
    if(cfg.task==='sign'){tried.add(a>0?'+':'-');if(b===1&&!ctl.isDone('sign')){
      if(tried.size===2){ctl.log('sign',true);ctl.done('sign');plSetGoal(F,'');F.msg.innerHTML=PL_MSG('ok','a가 양수일 때와 음수일 때 그래프가 지나는 사분면이 달랐지요?')}
      else F.msg.innerHTML=`<div class="opl-list">해 본 a: <span class="${tried.has('+')?'on':''}">양수</span><span class="${tried.has('-')?'on':''}">음수</span></div>`}}
    else if(b===1&&!ctl.isDone('hit')){
      const yy=cfg.kind==='line'?a*tgt[0]:a/tgt[0];
      if(a===tgt[2]){ctl.log('hit',true);ctl.done('hit');plSetGoal(F,'');F.msg.innerHTML=PL_MSG('ok',`딱 지나가요! a = ${tgt[2]}일 때 그래프가 점 ${pairTxt(tgt[0],tgt[1])}${plJo(tgt[1],'을','를')} 지나요.`)}
      else{ctl.log('hit',false,yy>tgt[1]?'high':'low');F.msg.innerHTML=PL_MSG('bad',`💡 x = ${tgt[0]}일 때 그래프는 y = ${f1(yy)}${plJo(f1(yy),'을','를')} 지나요. 점(y = ${tgt[1]})보다 ${yy>tgt[1]?'<b>위</b>예요. a를 더 작게':'<b>아래</b>예요. a를 더 크게'} 해 봐요.`)}}
    show()};
  return{beat(nb){b=nb;plTouch(F.svg,false);if(b===0){a=cfg.start;tried.clear()}if(b>=2&&cfg.task==='hit')a=tgt[2];
    plSetGoal(F,b===1&&!ctl.isDone(cfg.task)?cfg.goal:'');if(b!==1)F.msg.innerHTML='';show();}};
}

if(typeof HG_TRACKS!=='object')return;

/* ── 1차시 coord ── */
HG_TRACKS.register('coord',{
  kind:'proc',
  /* [T49] 선생님 요청(2026-12-02): 읽고 넘기는 장면 대신 직접 끌고 찍어 보며 확인해요(play). */
  owlScenes:[
    {lv:1,cap:'장면 ① 수직선 위의 점',svg:nlStatic,play:playNumLine,beats:[
      {say:'수직선에서는 <span class="kw">0</span>이 기준이에요.'},
      {say:'0에서 <b>오른쪽으로 가면 +</b>, <span class="warn">왼쪽으로 가면 −</span>예요. 점 A가 걸어가는 걸 봐요.'},
      {say:'이번엔 직접 점 A를 끌어 보세요. 점이 있는 곳의 수가 어떻게 바뀌나요?',task:'free'},
      {say:'점 A가 3에 살고 있어요. 이렇게 <b>점이 사는 위치를 괄호와 수로</b> <span class="kw">A(3)</span>처럼 나타낸 것을 점 A의 <span class="kw">좌표</span>라고 해요.'},
      {say:'이제 직접 해 봐요! 점 A를 끌어서 🎯 수에 놓아 보세요. 좌표가 어떻게 바뀌나요?',task:'nl'},
      {say:'점 A가 −3에 살면 좌표는 <span class="kw">A(−3)</span>이에요. 점 이름 뒤 괄호 안에 위치의 수를 써요.',exp:'happy'}]},
    {lv:1,cap:'장면 ② 순서쌍 (x, y) — 가로 먼저, 세로 나중',svg:()=>owlPlane({pts:[{x:3,y:2,lab:'(3,2)'},{x:2,y:3,lab:'(2,3)'}]}),play:playPair,beats:[
      {say:'좌표평면은 가로 <span class="kw">x축</span>과 세로 <span class="kw">y축</span>이 원점 O에서 만나요.'},
      {say:'점 P에서 x축으로 내려간 수 2가 <b>x좌표</b>, y축으로 간 수 3이 <b>y좌표</b>예요. 이 두 수를 순서대로 짝지은 <span class="kw">(2, 3)</span>을 <span class="kw">순서쌍</span>이라 하고, 점 P의 <span class="kw">좌표</span>는 <b>P(2, 3)</b>처럼 써요.'},
      {say:'이제 직접 해 봐요. 🎯 점은 어디일까요? 그림에 찍어 보세요.',task:'pair'},
      {say:'부엉 쌤 길: 원점 O에서 <span class="kw">가로로 먼저</span> x만큼, 그다음 <b>세로로</b> y만큼 가요.'},
      {say:'순서를 바꾼 <b style="color:#2a4d9e">파란 점</b>은 전혀 다른 곳이에요. 순서쌍은 <span class="warn">순서가 중요해요</span>!',exp:'warn'}]},
    {lv:1,cap:'장면 ③ 네 개의 방 = 사분면',svg:()=>owlPlane({qHL:2,pts:[{x:-2,y:2,lab:'제2 (−,+)'}]}),play:playQuad,beats:[
      {say:'두 축이 평면을 네 칸으로 나눠요. 오른쪽 위부터 시곗바늘 반대 방향으로 <span class="kw">제1·제2·제3·제4사분면</span>이에요.'},
      {say:'점을 끌고 다니며 네 칸을 모두 가 보세요. 칸이 바뀌면 부호가 어떻게 바뀌나요?',task:'visit'},
      {say:'이번엔 점을 <b>축 위</b>에 올려 보세요. 칸 색이 어떻게 되나요?',task:'axis'},
      {say:'<span class="warn">축 위의 점</span>(좌표에 0이 있는 점)은 어느 사분면에도 속하지 않아요!',exp:'warn'}],
      ask:{key:'axisQ',q:'점 (0, −4)는 어느 사분면에 속할까요?',choices:['제1사분면','제3사분면','제4사분면','어느 사분면에도 속하지 않아요'],ans:'어느 사분면에도 속하지 않아요',
        hint:'x좌표가 0이면 y축 위에 놓여 있어요!',
        hints:{'제1사분면':'y좌표 −4는 아래쪽이에요. 그리고 x좌표 0도 다시 봐요. 0은 양수도 음수도 아니에요.','제3사분면':'−4만 보고 고른 것 같아요. x좌표 0도 봐야 해요. 0은 양수도 음수도 아니에요.','제4사분면':'(+, −)는 x좌표가 양수일 때예요. x좌표가 0이면 점은 어디에 있나요?'},
        errs:{'제1사분면':'q1','제3사분면':'neg','제4사분면':'q4'},
        ok:'맞아요! 0이 들어간 축 위의 점은 어느 사분면에도 속하지 않아요.'}}
  ],
  owlSummary:['수직선 위 점: 오른쪽 +, 왼쪽 −','좌표평면 순서쌍 (x, y): 가로(x) 먼저, 세로(y) 나중','사분면: 1(+,+), 2(−,+), 3(−,−), 4(+,−) · 축 위의 점(0 포함)은 사분면 아님!'],
  schemaQs:[
    {id:'cdq1',q:'점 <b>(2, 3)</b>과 점 <b>(3, 2)</b>는 좌표평면에서 같은 위치일까요?',fig:()=>owlPlane({pts:[{x:2,y:3,lab:'(2,3)'},{x:3,y:2,lab:'(3,2)'}]}),choices:['다른 위치예요','같은 위치예요'],ans:'다른 위치예요',hint:'순서쌍은 순서(앞=x, 뒤=y)가 중요해요.',why:'아니에요! 앞이 가로(x), 뒤가 세로(y)이므로 순서가 바뀌면 다른 점이에요.'},
    {id:'cdq2',q:'점 <b>(4, 0)</b>은 제1사분면에 속할까요?',fig:()=>owlPlane({pts:[{x:4,y:0,lab:'(4,0)'}]}),choices:['아니요, x축 위라 어느 사분면도 아니에요','제1사분면에 속해요'],ans:'아니요, x축 위라 어느 사분면도 아니에요',hint:'좌표축은 네 사분면을 가르는 경계선이에요.',why:'아니에요! 좌표 중 하나라도 0이면 축 위의 점이에요.'},
    {id:'cdq3',q:'점 <b>(−2, 3)</b>은 몇 사분면 위의 점인가요?',fig:()=>owlPlane({qHL:2,pts:[{x:-2,y:3,lab:'(−2,3)'}]}),choices:['제2사분면','제1사분면','제4사분면'],ans:'제2사분면',hint:'x는 음수(왼쪽), y는 양수(위)예요.',why:'맞아요! 왼쪽 위 칸은 제2사분면(−, +)이에요.'}
  ],
  firstGuide:[
    {id:'cdfg1',tyNo:2,title:'유형 2 · 좌표평면 점 읽기',problem:'원점 O에서 <b>왼쪽으로 3칸, 위로 2칸</b> 이동한 점 P의 x좌표를 구하시오.',fig:()=>owlPlane({pts:[{x:-3,y:2,lab:'P'}]}),
      wantChips:['점 P의 x좌표','점 P의 y좌표','사분면'],wantAns:'점 P의 x좌표',wantHl:[],
      givenChips:[{k:'a',t:'왼쪽 3칸 → x = −3',ok:true},{k:'b',t:'위로 2칸 → y = +2',ok:true},{k:'t',t:'오른쪽 3칸',ok:false}],
      teacherEq:'왼쪽(−) 3칸, 위(+) 2칸 → P(−3, 2)',pairQ:'왼쪽으로 3칸은 양수와 음수 중 무엇인가요?',pairChoices:['음수 (−3)','양수 (+3)'],pairAns:'음수 (−3)',
      calcPrompt:'점 P(−3, 2)의 x좌표는?',calcAns:-3,calcTopic:'signed',calcExplain:'왼쪽이므로 x좌표는 <b>−3</b>이에요.'},
    {id:'cdfg2',tyNo:3,title:'유형 3 · 사분면과 부호',problem:'x좌표가 <b>음수(−)</b>이고 y좌표가 <b>음수(−)</b>인 점은 제 몇 사분면인가요?',fig:()=>owlPlane({qHL:3,pts:[{x:-2,y:-2,lab:'(−,−)'}]}),
      wantChips:['몇 사분면 (숫자)','원점 거리','기울기'],wantAns:'몇 사분면 (숫자)',wantHl:[],
      givenChips:[{k:'a',t:'x < 0 (왼쪽)',ok:true},{k:'b',t:'y < 0 (아래)',ok:true},{k:'t',t:'제1사분면 (+,+)',ok:false}],
      teacherEq:'(−, −) = 왼쪽 아래 = 제3사분면',pairQ:'1사분면(+,+)에서 반시계 방향으로 2→3사분면은 어디인가요?',pairChoices:['왼쪽 아래 (−, −)','오른쪽 아래 (+, −)'],pairAns:'왼쪽 아래 (−, −)',
      calcPrompt:'제 몇 사분면인가요? (숫자만)',calcAns:3,calcTopic:'signed',calcExplain:'왼쪽 아래는 <b>제3사분면</b>이에요.'},
    {id:'cdfg3',tyNo:4,title:'유형 4 · x축 위의 점 조건',problem:'점 (5, a − 4)가 <b>x축 위</b>의 점일 때 a의 값을 구하시오.',fig:()=>owlPlane({pts:[{x:3,y:0,lab:'x축 위 (y=0)'}]}),
      wantChips:['a의 값','b의 값','x좌표'],wantAns:'a의 값',wantHl:[],
      givenChips:[{k:'a',t:'x축 위 → y좌표 = 0',ok:true},{k:'b',t:'y좌표 = a − 4',ok:true},{k:'t',t:'x좌표 = 0',ok:false}],
      teacherEq:'a − 4 = 0 → a = 4',pairQ:'점 (5, a−4)가 x축 위에 있으려면 어느 좌표가 0이어야 하나요?',pairChoices:['y좌표 (a−4)','x좌표 (5)'],pairAns:'y좌표 (a−4)',
      calcPrompt:'a − 4 = 0 → a = ?',calcAns:4,calcTopic:'eq',calcExplain:'a − 4 = 0 → <b>a = 4</b>예요.'}
  ],
  stratRows:[
    ['수직선 좌표','0 기준 거리','오른쪽 +, 왼쪽 − (분수는 간격 확인)'],
    ['순서쌍 (x, y)','가로 먼저 세로 나중','앞이 x축, 뒤가 y축'],
    ['사분면 판별','부호 확인 + 0 주의','1(+,+) 2(−,+) 3(−,−) 4(+,−) · 0 있으면 축 위!']
  ],
  worked:{
    1:{no:1,nm:'수직선 위 점의 좌표',prob:'수직선 위 점의 좌표 읽기',fig:()=>owlPlane({pts:[{x:-2,y:0,lab:'A(-2)'}]}),steps:[{t:'① 기준 0 찾기',hl:[],body:'원점 O(0)에서 출발해요.'},{t:'② 방향 확인',hl:[],body:'오른쪽은 +, 왼쪽은 −'},{t:'③ A(좌표) 쓰기',hl:[],body:'원래 점 이름 괄호 안에 써요.'}],pitfall:'⚠️ 음수는 0에서 왼쪽으로 갈수록 절댓값이 커져요(−1, −2, −3…)!'},
    2:{no:2,nm:'좌표평면 점 (x, y) 읽기',prob:'점 P의 순서쌍과 x, y좌표 구하기',fig:()=>owlPlane({pts:[{x:2,y:3,lab:'P(2,3)'}]}),steps:[{t:'① x좌표 (가로)',hl:[],body:'P에서 x축으로 똑바로 내려다본 숫자'},{t:'② y좌표 (세로)',hl:[],body:'P에서 y축으로 똑바로 옆을 본 숫자'},{t:'③ (x, y) 순서 확인',hl:[],body:'가로 먼저, 세로 나중!'}],pitfall:'⚠️ y좌표를 앞에 쓰면 전혀 다른 위치가 돼요!'},
    3:{no:3,nm:'사분면과 축 위의 점',prob:'점이 어느 사분면에 있는지 구하기',fig:()=>owlPlane({qHL:4,pts:[{x:3,y:-2,lab:'제4 (+,−)'}]}),steps:[{t:'① 0이 있는지 먼저 보기',hl:[],body:'x=0 또는 y=0이면 축 위(사분면 아님!)'},{t:'② 부호 짝 확인',hl:[],body:'1(+,+), 2(−,+), 3(−,−), 4(+,−)'},{t:'③ 사분면 답하기',hl:[],body:'기호를 떠올려 결정'}],pitfall:'⚠️ (0, 3), (−5, 0) 같은 축 위 점을 사분면으로 고르지 마세요!'},
    4:{no:4,nm:'축 위의 점 조건',prob:'x축·y축 위의 점으로 미지수 구하기',fig:()=>owlPlane({pts:[{x:3,y:0,lab:'y=0'}]}),steps:[{t:'① 어떤 축 위인가?',hl:[],body:'x축 위 → y=0 / y축 위 → x=0'},{t:'② 방정식 세우기',hl:[],body:'그 좌표 식 = 0'},{t:'③ 값 구하기',hl:[],body:'일차방정식으로 미지수 구하기'}],pitfall:'⚠️ "x축 위면 y=0, y축 위면 x=0" — 문자 반대로 기억하지 않기!'}
  },
  compoundList:[
    {id:'C1',nm:'복합 ① · 점 P(a, b) 사분면 → 바뀐 점의 사분면 찾기',sub:'부호 +, −를 결정해 (b, a), (a−b, ab)의 사분면 찾기'},
    {id:'C2',nm:'복합 ② · 세 점으로 만든 삼각형 넓이 구하기',sub:'축 위 또는 평행한 두 점 거리를 밑변으로 삼각형 넓이 구하기'}
  ],
  genCompound:{
    C1:seed=>{
      const r=(seed*1664525+1013904223)>>>0,qd=[1,2,3,4][r%4];
      const sa=(qd===1||qd===4)?1:-1,sb=qd<=2?1:-1;
      const qName=sa>0?(sb>0?'제1사분면':'제4사분면'):(sb>0?'제2사분면':'제3사분면');
      const newQ=(sb>0&&(-sa)>0)?'제1사분면':(sb<0&&(-sa)>0)?'제2사분면':(sb<0&&(-sa)<0)?'제3사분면':'제4사분면';
      return{id:'C1',combo:[3,2],comboWhy:'① 주어진 사분면에서 a, b의 부호를 찾고(유형 3) → ② 새 순서쌍의 부호 확인(유형 2)',ptype:'coord:c1',
        title:`점 P(a, b)가 <b>${qName}</b> 위의 점일 때, 점 <b>Q(b, −a)</b>는 몇 사분면 위의 점인지 구하시오.`,
        fig:{svg:()=>owlPlane({qHL:qd,pts:[{x:sa*2,y:sb*2,lab:'P(a,b)'}]})},finalQ:'점 Q(b, −a)가 속하는 사분면은?',
        steps:[
          {tag:'1단계 · a, b 부호 확인',q:`${qName} 위의 점 P(a, b)에서 b의 부호는?`,type:'choice',choices:['양수 (+)','음수 (−)'],ans:sb>0?'양수 (+)':'음수 (−)',hint:'y좌표의 부호(위쪽 +, 아래쪽 −)를 봐요.'},
          {tag:'2단계 · −a의 부호 확인',q:`−a의 부호는? (a가 ${sa>0?'양수':'음수'}이므로 부호가 반대!)`,type:'choice',choices:['양수 (+)','음수 (−)'],ans:(-sa)>0?'양수 (+)':'음수 (−)',hint:'음수 기호 −가 붙으면 부호가 반대로 바뀌어요.'},
          {tag:'3단계 · Q(b, −a)의 사분면',q:`따라서 점 Q(b, −a)는 몇 사분면인가요?`,type:'choice',choices:['제1사분면','제2사분면','제3사분면','제4사분면'],ans:newQ,hint:`부호 (${sb>0?'+':'−'}, ${-sa>0?'+':'−'})`,ok:`Q(b, −a)는 ${newQ}에 있어요!`}
        ]};
    },
    C2:seed=>{
      const r=(seed*22695477+1)>>>0,a=[2,4,6][r%3],b=2+(r>>>3)%5,area=a*b/2;
      return{id:'C2',combo:[2,4],comboWhy:'① 좌표평면 위 축 위의 점 위치를 찾고(유형 2) → ② 축 위 거리로 삼각형 넓이(유형 4)',ptype:'coord:c2',
        title:`세 점 O(0, 0), A(${a}, 0), B(0, ${b})를 꼭짓점으로 하는 삼각형 OAB의 <b>넓이</b>를 구하시오.`,
        fig:{svg:()=>owlPlane({pts:[{x:0,y:0,lab:'O'},{x:a>4?4:a,y:0,lab:`A(${a},0)`},{x:0,y:b>4?4:b,lab:`B(0,${b})`}]})},finalQ:'삼각형 OAB의 넓이는?',
        steps:[
          {tag:'1단계 · 밑변과 높이',q:`밑변 OA의 길이 = ${a}, 높이 OB의 길이 = ?`,type:'num',ans:b,hint:'y축 위의 점 B(0, '+b+')까지 원점에서의 거리예요.'},
          {tag:'2단계 · 삼각형 넓이 (÷ 2)',q:`넓이 = (${a} × ${b}) ÷ 2 = ?`,type:'num',ans:area,hint:`${a*b} ÷ 2`,ok:`삼각형 넓이 = ${area}`}
        ]};
    }
  },
  t3PracticeCids:['C1','C2']
});

/* ── 2차시 graph ── */
HG_TRACKS.register('graph',{
  kind:'proc',
  /* [T54] 조작 그림: 약속(가로·세로의 뜻)은 먼저 알려 주고, 선 모양 ↔ 움직임은 직접 움직여 본 뒤 이름 붙이기 */
  owlScenes:[
    {lv:1,cap:'장면 ① 그래프로 움직임 읽기',svg:wkStatic,play:playWalk,beats:[
      {say:'이 그래프의 가로는 <span class="kw">시간</span>, 세로는 <span class="kw">집에서 떨어진 거리</span>예요. 그래프 위 점 하나는 "그 시각에 집에서 얼마나 떨어져 있었나"를 알려 줘요.'},
      {say:'빨간 점을 끌어 시간을 움직여 보세요. 위의 아이가 어떻게 움직이나요?',task:'walk'},
      {say:'선이 <span class="kw">오른쪽 위로</span> 가면 집에서 멀어지고(증가), <b>수평</b>이면 멈춰 있고, <span class="warn">오른쪽 아래로</span> 가면 돌아와요(감소).'},
      {say:'이제 그래프만 보고 찾아봐요. 🎯 구간을 그래프에서 눌러 보세요.',task:'seg',exp:'happy'}],
      ask:{key:'stopQ',q:'자전거를 타고 가다가 2분 동안 멈췄어요. 멈춘 2분 동안 시간-거리 그래프는 어떤 모양일까요?',choices:['오른쪽 위로 올라가는 선','수평인 선','오른쪽 아래로 내려가는 선','세로로 곧게 선 선'],ans:'수평인 선',
        hint:'멈춰 있으면 시간은 흐르지만 거리는 그대로예요.',
        hints:{'오른쪽 위로 올라가는 선':'올라가는 선은 거리가 늘 때예요. 멈춰 있으면 거리가 늘지 않아요.','오른쪽 아래로 내려가는 선':'내려가는 선은 집으로 돌아올 때예요. 멈추면 거리가 그대로예요.','세로로 곧게 선 선':'세로선은 시간이 안 흐르는데 거리만 바뀐다는 뜻이라 일어날 수 없어요. 2분 동안 시간은 흘러요.'},
        errs:{'오른쪽 위로 올라가는 선':'up','오른쪽 아래로 내려가는 선':'down','세로로 곧게 선 선':'vert'},
        ok:'맞아요! 시간은 흐르는데 거리는 그대로라서 수평인 선이에요.'}},
    {lv:2,cap:'장면 ② 물병 모양과 물 높이',svg:btStatic,play:playBottle,beats:[
      {say:'물병에 물을 <b>일정하게</b> 넣어요. 그래프의 가로는 <span class="kw">시간</span>, 세로는 <span class="kw">물의 높이</span>예요.'},
      {say:'병 ①은 아래부터 위까지 폭이 같아요. 점을 끌어 물을 채워 보세요.',task:'fillA'},
      {say:'병 ②는 아래가 넓고 위가 좁아요. 다시 채워 보세요. 무엇이 다른가요?',task:'fillB'},
      {say:'<span class="kw">넓은 곳</span>은 천천히(완만하게), <span class="kw">좁은 곳</span>은 빠르게(가파르게) 올라가요. 폭이 같으면 곧은 직선이에요.',exp:'happy'}],
      ask:{key:'bottleQ',q:'아래가 좁고 위로 갈수록 넓어지는 병에 물을 일정하게 넣으면 물 높이는 어떻게 올라갈까요?',choices:['처음엔 빠르게, 점점 느리게','처음엔 느리게, 점점 빠르게','늘 같은 빠르기로','올라가다가 멈춰요'],ans:'처음엔 빠르게, 점점 느리게',
        hint:'좁은 곳에서는 빠르게, 넓은 곳에서는 천천히 올라가요.',
        hints:{'처음엔 느리게, 점점 빠르게':'거꾸로 생각했어요. 처음(아래)이 좁으니 물 높이가 빠르게 올라가요.','늘 같은 빠르기로':'늘 같은 빠르기는 병 ①처럼 폭이 같을 때예요. 이 병은 폭이 바뀌어요.','올라가다가 멈춰요':'물을 계속 넣으니 높이는 멈추지 않아요. 빠르기만 바뀌어요.'},
        errs:{'처음엔 느리게, 점점 빠르게':'rev','늘 같은 빠르기로':'same','올라가다가 멈춰요':'stop'},
        ok:'맞아요! 아래(좁은 곳)는 빠르게, 위(넓은 곳)로 갈수록 천천히 올라가요.'}}
  ],
  owlSummary:['가로 = 시간, 세로 = 양 · 그래프 위 점 하나 = 그 시각의 양','오른쪽 위(증가) · 수평(변화 없음/멈춤) · 오른쪽 아래(감소)','물병: 넓은 곳은 완만하게, 좁은 곳은 가파르게, 폭이 같으면 곧은 직선'],
  schemaQs:[
    {id:'gq1',q:'시간-거리 그래프에서 <b>가로로 평평한(수평)</b> 구간은 어떤 상태인가요?',fig:owlWalkGraph,choices:['멈춰서 쉬는 상태','가장 빠르게 달리는 상태'],ans:'멈춰서 쉬는 상태',hint:'시간은 흐르는데 거리가 늘거나 줄지 않았어요.',why:'맞아요! 거리가 변하지 않으면 정지해 있는 상태예요.'},
    {id:'gq2',q:'원기둥 모양 물병에 일정한 속도로 물을 넣으면 높이 그래프는 <b>곡선</b>일까요?',fig:owlWalkGraph,choices:['아니요, 곧은 직선이에요','위로 휘어진 곡선이에요'],ans:'아니요, 곧은 직선이에요',hint:'원기둥은 아래부터 위까지 폭이 똑같아요.',why:'아니에요! 폭이 변하지 않으므로 일정한 기울기의 직선이에요.'},
    {id:'gq3',q:'아래가 넓고 위로 갈수록 <b>좁아지는</b> 병은 물 높이가 점점 어떻게 변하나요?',fig:owlWalkGraph,choices:['점점 빠르게(가파르게) 올라가요','점점 느리게 올라가요'],ans:'점점 빠르게(가파르게) 올라가요',hint:'좁아질수록 같은 물 양으로도 높이가 많이 올라가요.',why:'맞아요! 갈수록 가파른 곡선이 그려져요.'}
  ],
  firstGuide:[
    {id:'gfg1',tyNo:2,title:'유형 2 · 정지한 시간 읽기',problem:'출발 후 <b>3분부터 7분까지</b> 거리 200 m 그대로 수평이었어요. 몇 분 동안 멈춰 있었나요?',fig:owlWalkGraph,
      wantChips:['멈춰 있던 시간 (분)','총 이동 거리','최고 속력'],wantAns:'멈춰 있던 시간 (분)',wantHl:[],
      givenChips:[{k:'a',t:'멈추기 시작 3분',ok:true},{k:'b',t:'다시 움직임 7분',ok:true},{k:'t',t:'거리 200 m',ok:false}],
      teacherEq:'7 − 3 = 4 (분)',pairQ:'왜 7에서 3을 뺐나요?',pairChoices:['시작 시각(3)부터 끝 시각(7)까지의 간격을 구하려고','거리 200을 나누려고'],pairAns:'시작 시각(3)부터 끝 시각(7)까지의 간격을 구하려고',
      calcPrompt:'7 − 3 = ? (분)',calcAns:4,calcTopic:'sub',calcExplain:'7 − 3 = <b>4분</b> 동안 쉬었어요.'},
    {id:'gfg2',tyNo:1,title:'유형 1 · 표로 변화 값 예측하기',problem:'1분마다 온도가 <b>4°C</b>씩 내려갈 때 <b>5분</b> 동안 총 몇 °C 내려가나요?',fig:owlWalkGraph,
      wantChips:['총 내려간 온도 (°C)','처음 온도','최고 시각'],wantAns:'총 내려간 온도 (°C)',wantHl:[],
      givenChips:[{k:'a',t:'1분당 4°C 변화',ok:true},{k:'b',t:'5분 동안',ok:true},{k:'t',t:'현재 20°C',ok:false}],
      teacherEq:'4 × 5 = 20 (°C)',pairQ:'왜 곱셈(4 × 5)을 했나요?',pairChoices:['매분 같은 양 4°C가 5번 쌓이니까','4분과 5분을 더해서'],pairAns:'매분 같은 양 4°C가 5번 쌓이니까',
      calcPrompt:'4 × 5 = ? (°C)',calcAns:20,calcTopic:'mul',calcExplain:'4 × 5 = <b>20°C</b>만큼 변해요.'},
    {id:'gfg3',tyNo:4,title:'유형 4 · 두 사람 추월 시각 구하기',problem:'30 m 앞선 동생(초속 3 m)을 형(초속 5 m)이 따라갈 때 몇 초 뒤에 따라잡나요?',fig:owlWalkGraph,
      wantChips:['따라잡는 시각 (초)','형 속력','동생 처음 위치'],wantAns:'따라잡는 시각 (초)',wantHl:[],
      givenChips:[{k:'a',t:'처음 거리 차 30 m',ok:true},{k:'b',t:'1초당 5−3 = 2 m 좁혀짐',ok:true},{k:'t',t:'5+3 = 8',ok:false}],
      teacherEq:'30 ÷ (5 − 3) = 30 ÷ 2',pairQ:'왜 속력 차이 <b>(5 − 3)</b>으로 나누었나요?',pairChoices:['매초 2 m씩 거리가 줄어드니까','둘의 거리를 더하려고'],pairAns:'매초 2 m씩 거리가 줄어드니까',
      calcPrompt:'30 ÷ 2 = ? (초)',calcAns:15,calcTopic:'div',calcExplain:'30 ÷ 2 = <b>15초</b> 뒤에 만나요.'}
  ],
  stratRows:[
    ['구간 읽기','기울기(방향)','↗ 증가 / → 수평(변화 0) / ↘ 감소'],
    ['용기와 물 높이','폭 넓이 보기','넓으면 완만, 좁으면 가파름, 일정하면 직선'],
    ['두 그래프 비교','교점 · 간격','만난 점 = 같은 시각에 위치 같음']
  ],
  worked:{
    1:{no:1,nm:'변화 읽고 값 구하기',prob:'표나 문장에서 일정한 변화량 계산하기',fig:owlWalkGraph,steps:[{t:'① 1단위당 변화량',hl:[],body:'1분(또는 1시간)당 얼마나 변하는지 확인'},{t:'② 시간 곱하기',hl:[],body:'변화량 × 경과 시간'},{t:'③ 처음 값과 합치기',hl:[],body:'출발 값이 0이 아니면 더하거나 빼기'}],pitfall:'⚠️ 0이 아닌 값에서 시작할 때 처음 값을 잊지 마세요!'},
    2:{no:2,nm:'그래프 구간 읽기',prob:'그래프에서 정지·감소·최댓값 읽기',fig:owlWalkGraph,steps:[{t:'① 가로선(수평) 찾기',hl:[],body:'끝 시각 − 시작 시각 = 멈춘 시간'},{t:'② 가장 높은 점 읽기',hl:[],body:'y축 눈금과 그때 x축 시각 읽기'},{t:'③ 내려가는 구간 확인',hl:[],body:'감소한 총 시간 계산'}],pitfall:'⚠️ 끝 시각만 읽고 시작 시각을 안 빼는 실수 조심!'},
    3:{no:3,nm:'용기와 그래프 짝짓기',prob:'병의 단면 모양 보고 물 높이 그래프 고르기',fig:owlWalkGraph,steps:[{t:'① 아래쪽 폭 보기',hl:[],body:'넓은 곳은 천천히(완만)'},{t:'② 위쪽 폭 보기',hl:[],body:'좁은 곳은 빠르게(가파름)'},{t:'③ 2단 모양 체크',hl:[],body:'폭이 갑자기 바뀌면 꺾이는 직선'}],pitfall:'⚠️ 넓음=완만, 좁음=가파름! 반대로 짝짓지 마세요.'},
    4:{no:4,nm:'두 그래프 교점·추월',prob:'두 사람의 그래프에서 만나는 시각 찾기',fig:owlWalkGraph,steps:[{t:'① 1초당 거리 차 계산',hl:[],body:'빠른 속력 − 느린 속력'},{t:'② 처음 거리 ÷ 속력 차',hl:[],body:'만나는 데 걸리는 시간 구하기'},{t:'③ 만나는 위치 확인',hl:[],body:'빠른 속력 × 시간'}],pitfall:'⚠️ 두 속력을 더하는 게 아니라 "추격"이므로 빼야 해요!'}
  },
  compoundList:[
    {id:'C1',nm:'복합 ① · 2단 폭이 다른 용기 높이 그래프',sub:'아래 넓은 직선 + 위 좁은 직선 꺾이는 변화율 비교'},
    {id:'C2',nm:'복합 ② · 주기 운동 · 두 그래프 비교',sub:'관람차 최댓값과 감소 구간 또는 두 이동 그래프 교점'}
  ],
  genCompound:{
    C1:seed=>{
      const r=(seed*1664525+1013904223)>>>0,v1=2+(r%3),v2=v1*2,t1=3+(r>>>3)%3,t2=2+(r>>>6)%3,ans=v1*t1+v2*t2;
      return{id:'C1',combo:[3,1],comboWhy:'① 2단 용기의 위·아래 폭 차이를 파악(유형 3) → ② 각 구간의 높이 합 계산(유형 1)',ptype:'graph:c1',
        title:`아래쪽 넓은 칸은 1분에 <b>${v1} cm</b>씩 ${t1}분 동안 차고, 위쪽 좁은 칸은 1분에 <b>${v2} cm</b>씩 ${t2}분 동안 차는 2단 물통이 있어요. ${t1+t2}분 후 물의 전체 높이는?`,
        fig:{svg:owlWalkGraph},finalQ:`${t1+t2}분 후 물의 총 높이는 몇 cm인가요?`,
        steps:[
          {tag:'1단계 · 아래쪽 넓은 구간 높이',q:`처음 ${t1}분 동안 올라간 높이는? (${v1} × ${t1})`,type:'num',ans:v1*t1,suffix:'cm',hint:`${v1} × ${t1}`},
          {tag:'2단계 · 위쪽 좁은 구간 더해 전체 높이',q:`뒤의 ${t2}분(${v2}×${t2}=${v2*t2} cm)을 더한 총 높이는?`,type:'num',ans,suffix:'cm',hint:`${v1*t1} + ${v2*t2}`,ok:`${v1*t1} + ${v2*t2} = ${ans} cm`}
        ]};
    },
    C2:seed=>{
      const r=(seed*22695477+1)>>>0,gap=20+10*(r%3),vSlow=3+(r>>>3)%3,vFast=vSlow+pick_(r>>>6,[2,5]);
      const tMeet=gap/(vFast-vSlow);if(!Number.isInteger(tMeet))return HG_TRACKS.specs.graph.genCompound.C2(seed+1);
      const dMeet=vFast*tMeet;
      return{id:'C2',combo:[2,4],comboWhy:'① 두 그래프의 출발 조건·구간을 읽고(유형 2) → ② 교점(추월 시각과 위치) 계산(유형 4)',ptype:'graph:c2',
        title:`집 앞에서 ${gap} m 떨어진 지점부터 걸어가는 형(초속 ${vSlow} m)을 동생(초속 ${vFast} m)이 집에서 뒤따라갈 때, 만나는 지점은 집에서 <b>몇 m</b> 떨어진 곳인가요?`,
        fig:{svg:owlWalkGraph},finalQ:'만나는 지점은 집에서 몇 m 떨어져 있나요?',
        steps:[
          {tag:'1단계 · 만나는 시각 구하기',q:`1초마다 ${vFast-vSlow} m씩 좁혀져요. ${gap} m 차이를 따라잡는 시각은 몇 초 후?`,type:'num',ans:tMeet,suffix:'초',hint:`${gap} ÷ ${vFast-vSlow}`},
          {tag:'2단계 · 만나는 거리 구하기',q:`집에서 출발한 동생이 ${tMeet}초 동안 간 거리는? (${vFast} × ${tMeet})`,type:'num',ans:dMeet,suffix:'m',hint:`${vFast} × ${tMeet}`,ok:`${tMeet}초 후 ${dMeet} m에서 만나요!`}
        ]};
    }
  },
  t3PracticeCids:['C1','C2']
});

/* ── [T39] 정비례·반비례 '생김새 구별' 빠른 구별 (설계 총정리 2-1 아 ③) ──
   식·표·그래프 그림만 보고 고르게 해요(문제 글에 판단 근거를 쓰지 않음). 판단할 것 = 주황.
   보기는 실제로 헷갈리는 생각 수만큼, 늘 같은 순서. 🌱 숫자: 정비례 a = −3~4(0 빼고, 음수 꼭 포함). */
const rRnd=seed=>typeof mulberry==='function'?mulberry(seed):(()=>{let s=seed>>>0;return()=>((s=(s*1664525+1013904223)>>>0)/4294967296)})();
const rPick=(r,arr)=>arr[Math.floor(r()*arr.length)%arr.length];
const itx=s=>String(s).replace(/([xy])/g,'<tspan font-style="italic">$1</tspan>');
/* 식 카드: parts = 문자열 또는 {fr:[분자, 분모]} */
function rEqSVG(parts){
  let x=0,body='';const fs=34,cy=82;
  const w=t=>String(t).replace(/<[^>]+>/g,'').length*fs*0.5;
  parts.forEach(p=>{
    if(typeof p==='string'){body+=`<text x="${x}" y="${cy+12}" font-size="${fs}" fill="${HL}">${itx(p)}</text>`;x+=w(p)}
    else{const [n,d]=p.fr,ww=Math.max(w(n),w(d))+10;
      body+=`<text x="${x+ww/2}" y="${cy-8}" text-anchor="middle" font-size="${fs-4}" fill="${HL}">${itx(n)}</text>`+
        `<line x1="${x}" y1="${cy+1}" x2="${x+ww}" y2="${cy+1}" stroke="${HL}" stroke-width="2.4"/>`+
        `<text x="${x+ww/2}" y="${cy+34}" text-anchor="middle" font-size="${fs-4}" fill="${HL}">${itx(d)}</text>`;x+=ww+6}
  });
  const W=280,ox=(W-x)/2;
  if(parts.length===1&&typeof parts[0]==='string')body=`<text x="${W/2}" y="${cy+12}" text-anchor="middle" font-size="${fs}" fill="${HL}">${itx(parts[0])}</text>`;
  return gB(W,160,`<rect x="8" y="8" width="${W-16}" height="144" rx="16" fill="${HLs}" fill-opacity=".45" stroke="${HL}" stroke-width="2.4"/><g transform="translate(${parts.length===1&&typeof parts[0]==='string'?0:f1(ox)},0)">${body}</g>`,'관계식 카드');
}
/* 표 카드: xs, ys (4칸) */
function rTabSVG(xs,ys){
  const W=290,c0=56,cw=54,y0=40,rh=44;
  let s=`<rect x="${c0-46}" y="${y0}" width="${46+cw*xs.length}" height="${rh*2}" fill="#fff" stroke="${HL}" stroke-width="2.4"/>`+
    `<line x1="${c0-46}" y1="${y0+rh}" x2="${c0+cw*xs.length}" y2="${y0+rh}" stroke="${HL}" stroke-width="1.6"/>`;
  for(let i=0;i<=xs.length;i++)s+=`<line x1="${c0+cw*i}" y1="${y0}" x2="${c0+cw*i}" y2="${y0+rh*2}" stroke="${HL}" stroke-width="${i?1.2:2}"/>`;
  s+=`<text x="${c0-23}" y="${y0+29}" text-anchor="middle" font-size="22" font-style="italic" fill="${INK}">x</text><text x="${c0-23}" y="${y0+rh+29}" text-anchor="middle" font-size="22" font-style="italic" fill="${INK}">y</text>`;
  xs.forEach((v,i)=>{s+=`<text x="${c0+cw*i+cw/2}" y="${y0+29}" text-anchor="middle" font-size="21" fill="${INK}">${neg(v)}</text><text x="${c0+cw*i+cw/2}" y="${y0+rh+29}" text-anchor="middle" font-size="21" font-weight="700" fill="${HL}">${neg(ys[i])}</text>`});
  if(xs.length>1)s+=`<text x="${c0+cw*xs.length+8}" y="${y0+rh+29}" font-size="18" fill="${GY}">…</text>`;
  return gB(W,140,s,'x와 y의 표');
}
/* [T58] 몇 배 비교 표: x칸 두 개(x1 → x2), y칸(y1 → ?) 위아래에 '× ?' 화살표. 주어진 수 = 파랑, 구할 것 = 주황 */
function timesTabSVG(x1,x2,y1,yOp){
  /* [T60] yOp='÷'이면 y 쪽 화살표를 '÷ ?'로(반비례) */
  const W=290,c0=86,cw=80,y0=46,rh=44,cx=i=>c0+cw*i+cw/2;
  let s=`<rect x="${c0-50}" y="${y0}" width="${50+cw*2}" height="${rh*2}" fill="#fff" stroke="${INK}" stroke-width="2"/>`+
    `<line x1="${c0-50}" y1="${y0+rh}" x2="${c0+cw*2}" y2="${y0+rh}" stroke="${INK}" stroke-width="1.4"/>`+
    [0,1].map(i=>`<line x1="${c0+cw*i}" y1="${y0}" x2="${c0+cw*i}" y2="${y0+rh*2}" stroke="${INK}" stroke-width="${i?1.2:1.8}"/>`).join('')+
    `<text x="${c0-25}" y="${y0+29}" text-anchor="middle" font-size="22" font-style="italic" fill="${INK}">x</text><text x="${c0-25}" y="${y0+rh+29}" text-anchor="middle" font-size="22" font-style="italic" fill="${INK}">y</text>`+
    `<text x="${cx(0)}" y="${y0+29}" text-anchor="middle" font-size="21" font-weight="700" fill="${BL}">${neg(x1)}</text><text x="${cx(1)}" y="${y0+29}" text-anchor="middle" font-size="21" font-weight="700" fill="${BL}">${neg(x2)}</text>`+
    `<text x="${cx(0)}" y="${y0+rh+29}" text-anchor="middle" font-size="21" font-weight="700" fill="${BL}">${neg(y1)}</text><text x="${cx(1)}" y="${y0+rh+29}" text-anchor="middle" font-size="22" font-weight="700" fill="${HL}">?</text>`;
  const arc=(yA,up)=>{const yC=up?yA-26:yA+26,yT=up?yA-30:yA+44,x0=cx(0)+6,x1_=cx(1)-6;
    return`<path d="M${x0} ${yA} Q${(x0+x1_)/2} ${yC} ${x1_} ${yA}" fill="none" stroke="${GY}" stroke-width="2"/>`+
      `<path d="M${x1_-8} ${yA+(up?-6:6)} L${x1_} ${yA} L${x1_-9} ${yA+(up?2:-2)}" fill="none" stroke="${GY}" stroke-width="2"/>`+
      `<text x="${(x0+x1_)/2}" y="${yT}" text-anchor="middle" font-size="17" font-weight="700" fill="${GY}">${up?'×':(yOp||'×')} ?</text>`};
  s+=arc(y0-3,true)+arc(y0+rh*2+3,false);
  return gB(W,186,`<g transform="translate(0,6)">${s}</g>`,'x와 y의 표, 몇 배인지 비교');
}
/* 그래프 카드: g = {line:[a,b]} | {inv:a} | {para:k} — 판단할 그래프를 주황으로 */
function rPlaneSVG(g){
  const W=240,H=220,rng=4,cx=W/2,cy=H/2,st=24,X=v=>f1(cx+v*st),Y=v=>f1(cy-v*st);
  let s='';
  for(let i=-rng;i<=rng;i++){s+=`<line x1="${X(-rng)}" y1="${Y(i)}" x2="${X(rng)}" y2="${Y(i)}" stroke="${i===0?INK:'#e3e8f1'}" stroke-width="${i===0?1.8:0.8}"/><line x1="${X(i)}" y1="${Y(-rng)}" x2="${X(i)}" y2="${Y(rng)}" stroke="${i===0?INK:'#e3e8f1'}" stroke-width="${i===0?1.8:0.8}"/>`}
  s+=`<text x="${X(rng)+6}" y="${cy+5}" font-size="14" font-style="italic" fill="${INK}">x</text><text x="${cx+6}" y="${Y(rng)-4}" font-size="14" font-style="italic" fill="${INK}">y</text><text x="${cx-14}" y="${cy+16}" font-size="13" font-style="italic" fill="${INK}">O</text>`;
  const pl=pts=>`<polyline points="${pts.join(' ')}" fill="none" stroke="${HL}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`;
  const clip=(fn,x0,x1)=>{const pts=[];for(let k=0;k<=60;k++){const x=x0+(x1-x0)*k/60,y=fn(x);if(Math.abs(y)<=rng+0.05&&Math.abs(x)<=rng)pts.push(`${X(x)},${Y(y)}`)}return pts};
  if(g.line){const[a,b]=g.line;s+=pl(clip(x=>a*x+b,-rng,rng))}
  if(g.inv!=null){s+=pl(clip(x=>g.inv/x,0.2,rng))+pl(clip(x=>g.inv/x,-rng,-0.2))}
  if(g.para!=null){s+=pl(clip(x=>g.para*x*x,-rng,rng))}
  return gB(W,H,s,'좌표평면 위의 그래프');
}
const PROP_A=[-3,-2,-1,2,3,4],PROP_AP=[2,3,4],PROP_AN=[-3,-2,-1];
const INV_A=[4,6,8,12],ax_=a=>a===1?'x':a===-1?'−x':neg(a)+'x';
const R_EQ=['정비례예요','정비례가 아니에요'],R_PI=['정비례','반비례','둘 다 아니에요'];
/* prop: 식·표가 정비례인지 (사례 6 : 비사례 4) */
const propRapid={n:10,kinds:10,title:'정비례일까요? 생김새로 구별해요',q:'주황색 관계에서 y는 x에 정비례할까요?',choices:R_EQ,check:[2,5,7],
  make(k,seed){const r=rRnd(seed),xs=[1,2,3,4];
    if(k===0){const a=rPick(r,PROP_AP);return{fig:rEqSVG([`y = ${ax_(a)}`]),ans:R_EQ[0],why:`y = (수) × x 꼴이에요. a = ${a}인 정비례예요.`}}
    if(k===1){const a=rPick(r,PROP_AN);return{fig:rEqSVG([`y = ${ax_(a)}`]),ans:R_EQ[0],why:`a가 음수(${neg(a)})여도 y = ax 꼴이면 정비례예요.`}}
    if(k===2){const d=rPick(r,[2,3,4]);return{fig:rEqSVG(['y = ',{fr:['x',String(d)]}]),ans:R_EQ[0],why:`x가 위(분자)에 있어요. y = ${'1/'+d} × x 라서 정비례예요. x가 아래(분모)에 있을 때만 반비례예요.`}}
    if(k===3){const a=rPick(r,PROP_AP);return{fig:rTabSVG(xs,xs.map(x=>a*x)),ans:R_EQ[0],why:`x가 1일 때 y가 ${a}, x가 2배·3배가 되면 y도 2배·3배예요. y = ${a}x예요.`}}
    if(k===4){const a=rPick(r,PROP_AN);return{fig:rTabSVG(xs,xs.map(x=>a*x)),ans:R_EQ[0],why:`y가 줄어들어도 x가 2배일 때 y도 2배(${neg(a)} → ${neg(2*a)})예요. y = ${ax_(a)}인 정비례예요.`}}
    if(k===5){const a=rPick(r,[1,2,3]),b=rPick(r,[1,2,3,5]);return{fig:rEqSVG([`y = ${ax_(a)} + ${b}`]),ans:R_EQ[1],why:`+ ${b}가 붙어 있어요. x = 1을 넣으면 ${a+b}, x = 2를 넣으면 ${2*a+b}라서 2배가 안 돼요.`}}
    if(k===6){const a=rPick(r,INV_A);return{fig:rEqSVG(['y = ',{fr:[String(a),'x']}]),ans:R_EQ[1],why:`x가 아래(분모)에 있어요. x가 커지면 y가 작아지는 반비례예요.`}}
    if(k===7){const b=rPick(r,[1,2,3]);return{fig:rTabSVG(xs,xs.map(x=>x+b)),ans:R_EQ[1],why:`x가 1에서 2로 2배가 될 때 y는 ${1+b}에서 ${2+b}로, 2배가 아니에요. 늘어난다고 다 정비례는 아니에요.`}}
    if(k===8){const a=rPick(r,[-1,1]);return{fig:rEqSVG([`y = ${ax_(a)}`]),ans:R_EQ[0],why:`y = ${a===1?'1':'−1'} × x 예요. 수 1은 쓰지 않을 뿐, y = ax 꼴이라 정비례예요.`}}
    const a=12;return{fig:rTabSVG(xs,[12,6,4,3]),ans:R_EQ[1],why:`x가 2배가 될 때 y는 ½배가 돼요(12 → 6). 곱 x × y = ${a}로 같은 반비례예요.`}}};
/* propg: 그래프가 정비례 그래프인지 → a의 부호 */
const R_GQ='주황색 그래프는 정비례 y = ax의 그래프일까요?',R_GC=['정비례 그래프예요','정비례 그래프가 아니에요'],R_SQ='주황색 정비례 그래프에서 a는 양수일까요, 음수일까요?',R_SC=['a > 0','a < 0'];
const propgRapid={n:9,kinds:9,title:'정비례 그래프일까요? 모양으로 구별해요',q:R_GQ,choices:R_GC,check:[2,3,8],
  order(r){const g=[0,1,2,3,4,5,6];for(let i=g.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[g[i],g[j]]=[g[j],g[i]]}return g.concat(r()<0.5?[7,8]:[8,7])},
  make(k,seed){const r=rRnd(seed);
    if(k===0){const a=rPick(r,[1,2]);return{fig:rPlaneSVG({line:[a,0]}),ans:R_GC[0],why:'원점 O를 지나는 곧은 직선이에요. 정비례 그래프예요.'}}
    if(k===1){const a=rPick(r,[-1,-2]);return{fig:rPlaneSVG({line:[a,0]}),ans:R_GC[0],why:'오른쪽 아래로 내려가도 원점을 지나는 직선이면 정비례 그래프예요(a가 음수).'}}
    if(k===2){const a=rPick(r,[1,2,-1]),b=rPick(r,[1,2,-2]);return{fig:rPlaneSVG({line:[a,b]}),ans:R_GC[1],why:'곧은 직선이지만 원점 O를 지나지 않아요. 정비례 그래프는 꼭 원점을 지나요.'}}
    if(k===3){const a=rPick(r,[2,3,-2,-3]);return{fig:rPlaneSVG({inv:a}),ans:R_GC[1],why:'곡선 두 개이고 원점을 지나지 않아요. 반비례 그래프예요.'}}
    if(k===4){const a=rPick(r,[0.5,-0.5,1]);return{fig:rPlaneSVG({para:a}),ans:R_GC[1],why:'원점을 지나지만 휘어진 곡선이에요. 정비례 그래프는 곧은 직선이에요.'}}
    if(k===5){const a=rPick(r,[3,4]);return{fig:rPlaneSVG({line:[a,0]}),ans:R_GC[0],why:'가파르지만 원점을 지나는 곧은 직선이에요. 정비례 그래프예요.'}}
    if(k===6){const a=rPick(r,[-3,-0.5]);return{fig:rPlaneSVG({line:[a,0]}),ans:R_GC[0],why:'기울기와 상관없이 원점을 지나는 직선이면 정비례 그래프예요.'}}
    if(k===7){const a=rPick(r,PROP_AP);return{q:R_SQ,choices:R_SC,fig:rPlaneSVG({line:[a,0]}),ans:R_SC[0],why:'오른쪽 위로 올라가요(제1·3사분면). a > 0이에요.'}}
    const a=rPick(r,PROP_AN);return{q:R_SQ,choices:R_SC,fig:rPlaneSVG({line:[a,0]}),ans:R_SC[1],why:'오른쪽 아래로 내려가요(제2·4사분면). a < 0이에요.'}}};
/* inv: 정비례 / 반비례 / 둘 다 아님 */
const invRapid={n:10,kinds:10,title:'정비례? 반비례? 생김새로 구별해요',q:'주황색 관계는 무엇일까요?',choices:R_PI,check:[2,7,8],
  make(k,seed){const r=rRnd(seed),a=rPick(r,INV_A),xs=[1,2,3,4];
    if(k===0)return{fig:rEqSVG(['y = ',{fr:[String(a),'x']}]),ans:R_PI[1],why:`x가 아래(분모)에 있는 y = a/x 꼴이에요. 반비례예요.`};
    if(k===1)return{fig:rEqSVG(['y = −',{fr:[String(a),'x']}]),ans:R_PI[1],why:`a가 음수(−${a})여도 y = a/x 꼴이면 반비례예요.`};
    if(k===2)return{fig:rEqSVG([`xy = ${a}`]),ans:R_PI[1],why:`두 수의 곱 x × y가 ${a}로 늘 같아요. y = ${a}/x 인 반비례예요.`};
    if(k===3){const b=12,xx=[1,2,3,4];return{fig:rTabSVG(xx,xx.map(x=>b/x)),ans:R_PI[1],why:`위아래를 곱하면 1 × 12 = 2 × 6 = 3 × 4 = 4 × 3 = 12로 늘 같아요. 반비례예요.`}}
    if(k===4){const p=rPick(r,PROP_A);return{fig:rEqSVG([`y = ${ax_(p)}`]),ans:R_PI[0],why:'y = (수) × x 꼴이에요. 정비례예요.'}}
    if(k===5){const p=rPick(r,[2,3,4]);return{fig:rTabSVG(xs,xs.map(x=>p*x)),ans:R_PI[0],why:`x가 2배·3배가 되면 y도 2배·3배예요. y = ${p}x인 정비례예요.`}}
    if(k===6){const b=rPick(r,[2,3,5]);return{fig:rEqSVG([`y = x + ${b}`]),ans:R_PI[2],why:`+ ${b}가 붙어 있어요. 곱도 일정하지 않고 2배도 아니라서 둘 다 아니에요.`}}
    if(k===7){const s=rPick(r,[10,12]);return{fig:rEqSVG([`x + y = ${s}`]),ans:R_PI[2],why:`두 수의 '합'이 ${s}로 같아요. 반비례는 '곱'이 같아야 해요. 둘 다 아니에요.`}}
    if(k===8){const s=rPick(r,[8,10]);return{fig:rTabSVG(xs,xs.map(x=>s-x)),ans:R_PI[2],why:`y가 줄어들지만 곱이 같지 않아요(1 × ${s-1}, 2 × ${s-2}). 합 x + y = ${s}가 같아요. 둘 다 아니에요.`}}
    const d=rPick(r,[2,3]);return{fig:rEqSVG(['y = ',{fr:['x',String(d)]}]),ans:R_PI[0],why:`분수 모양이지만 x가 위(분자)에 있어요. y = 1/${d} × x 라서 정비례예요.`}}};
/* invg: 그래프 모양 → 사분면 */
const R_IGC=['정비례 그래프','반비례 그래프','둘 다 아니에요'],R_IQ='주황색 반비례 그래프는 어느 사분면에 있을까요?',R_IQC=['제1·3사분면','제2·4사분면'];
const invgRapid={n:8,kinds:8,title:'반비례 그래프일까요? 모양으로 구별해요',q:'주황색 그래프는 무엇일까요?',choices:R_IGC,check:[3,4,7],
  order(r){const g=[0,1,2,3,4,5];for(let i=g.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[g[i],g[j]]=[g[j],g[i]]}return g.concat(r()<0.5?[6,7]:[7,6])},
  make(k,seed){const r=rRnd(seed);
    if(k===0){const a=rPick(r,[2,3,4]);return{fig:rPlaneSVG({inv:a}),ans:R_IGC[1],why:'축에 닿지 않는 매끄러운 곡선 한 쌍이에요. 반비례 그래프예요.'}}
    if(k===1){const a=rPick(r,[-2,-3,-4]);return{fig:rPlaneSVG({inv:a}),ans:R_IGC[1],why:'제2·4사분면에 있어도 곡선 한 쌍이면 반비례 그래프예요(a가 음수).'}}
    if(k===2){const a=rPick(r,[1,2,-1,-2]);return{fig:rPlaneSVG({line:[a,0]}),ans:R_IGC[0],why:'원점을 지나는 곧은 직선이에요. 정비례 그래프예요.'}}
    if(k===3){const a=rPick(r,[1,-1]),b=rPick(r,[2,-2]);return{fig:rPlaneSVG({line:[a,b]}),ans:R_IGC[2],why:'직선이지만 원점을 지나지 않아요. 곡선도 아니라서 둘 다 아니에요.'}}
    if(k===4){const a=rPick(r,[0.5,-0.5]);return{fig:rPlaneSVG({para:a}),ans:R_IGC[2],why:'곡선이지만 원점을 지나요. 반비례 그래프는 원점과 축을 절대 지나지 않아요.'}}
    if(k===5){const a=rPick(r,[-3,3]);return{fig:rPlaneSVG({line:[a,0]}),ans:R_IGC[0],why:'가파르지만 원점을 지나는 직선이에요. 정비례 그래프예요.'}}
    if(k===6){const a=rPick(r,[2,3,4]);return{q:R_IQ,choices:R_IQC,fig:rPlaneSVG({inv:a}),ans:R_IQC[0],why:'오른쪽 위 칸(제1사분면)과 왼쪽 아래 칸(제3사분면)에 있어요. a > 0이에요.'}}
    const a=rPick(r,[-2,-3,-4]);return{q:R_IQ,choices:R_IQC,fig:rPlaneSVG({inv:a}),ans:R_IQC[1],why:'왼쪽 위 칸(제2사분면)과 오른쪽 아래 칸(제4사분면)에 있어요. a < 0이에요.'}}};
/* 🌱 마무리: 구별 문제 + 교과서 크기 숫자 1문제(대입, 계산은 쉽게) */
const t1FromSchema=qs=>qs.map(q=>({id:'t1'+q.id,kind:q.id,q:q.q,fig:q.fig,choices:q.choices,ans:q.ans,hint:q.hint,why:q.why}));

/* ── 3차시 prop · 정비례의 뜻과 식 (개념형, T35) ── */
HG_TRACKS.register('prop',{
  kind:'concept',
  /* [T56] 조작 그림: 문자 x, y의 뜻은 먼저 → 사과 수를 바꿔 표를 채운 뒤 '정비례' 이름 붙이기 → 식 y = ax. 봉투 값이 더해지면(비사례) 직접 비교 */
  owlScenes:[
    {lv:1,cap:'장면 ① 사과 수와 값',svg:()=>owlPlane({a:2,pts:[{x:1,y:2,lab:'(1,2)'},{x:2,y:4,lab:'(2,4)'}]}),play:playApple,beats:[
      {say:'사과 한 개는 200원이에요. 사과 수를 <span class="kw">x</span>, 값을 <span class="kw">y</span>라고 할게요.'},
      {say:'빨간 점을 끌어 사과 수를 바꿔 보세요. 값은 어떻게 바뀌나요?',task:'apples'},
      {say:'x가 2배, 3배가 될 때 y도 2배, 3배가 되는 관계를 <span class="kw">정비례</span>라고 해요.',exp:'happy'},
      {say:'값 = 200 × 사과 수, 그래서 <b>y = 200x</b>예요. x가 1일 때의 y(200)가 바로 a예요. 이렇게 <span class="kw">y = ax</span> 꼴이면 정비례예요.'}]},
    {lv:1,cap:'장면 ② 봉투 값이 더해지면?',svg:()=>owlPlane({a:2}),play:playBag,beats:[
      {say:'이번엔 사과 값에 <b>봉투 값 100원</b>이 더해져요.'},
      {say:'사과 수를 바꿔 보세요. x가 2배일 때 y도 2배가 되나요?',task:'bag'},
      {say:'1개 300원, 2개 500원! <span class="warn">2배가 아니에요</span>. y = 200x + 100처럼 수가 더해지면 정비례가 아니에요.',exp:'warn'}],
      ask:{key:"propQ",q:"다음 중 y가 x에 정비례하지 <b>않는</b> 식은?",choices:["y = 3x", "y = −2x", "y = x + 3", "y = 5x"],ans:"y = x + 3",hint:"x가 2배가 될 때 y도 2배가 되는지 x = 1, 2를 넣어 확인해 봐요.",hints:{"y = 3x": "y = 3x는 x = 1이면 3, x = 2이면 6이라 2배가 돼요. 정비례예요.", "y = −2x": "a가 음수여도 y = ax 꼴이면 정비례예요. −2 → −4로 2배가 돼요.", "y = 5x": "y = 5x는 y = ax 꼴이라 정비례예요."},errs:{"y = 3x": "pos", "y = −2x": "neg", "y = 5x": "pos"},ok:"정확해요! y = x + 3은 x가 2배가 되어도 y가 2배가 되지 않아 정비례가 아니에요."}}
  ],
  owlSummary:['정비례: x가 2배, 3배 → y도 2배, 3배 · 식 y = ax (a ≠ 0)','x = 1일 때의 y 값이 바로 a · y = ax + b처럼 수가 더해지면 정비례가 아니에요'],
  schemaQs:[
    {id:'prq1',q:'관계식 <b>y = x + 5</b>에서 y는 x에 정비례할까요?',fig:()=>owlPlane({a:1}),choices:['아니요, +5 때문에 비례가 아니에요','네, 정비례예요'],ans:'아니요, +5 때문에 비례가 아니에요',hint:'x=1이면 y=6, x=2이면 y=7로 2배가 안 돼요.',why:'아니에요! y = ax처럼 상수항 없이 x에 수를 곱한 꼴이어야 해요.'},
    {id:'prq4',q:'관계식 <b>y = 4x</b>에서 y는 x에 정비례할까요?',fig:()=>owlPlane({a:2}),choices:['네, 정비례예요','아니요, 정비례가 아니에요'],ans:'네, 정비례예요',hint:'x = 1, 2, 3을 넣으면 y = 4, 8, 12예요.',why:'맞아요! y = ax 꼴(a = 4)이라 x가 2배면 y도 2배예요.'},
    {id:'prq5',q:'관계식 <b>y = 3/x</b>에서 y는 x에 정비례할까요?',fig:()=>owlPlane({inv:3}),choices:['아니요, 정비례가 아니에요','네, 정비례예요'],ans:'아니요, 정비례가 아니에요',hint:'x가 1에서 3으로 3배가 되면 y는 3에서 1로 줄어들어요.',why:'아니에요! x로 나눈 꼴은 x가 커질수록 y가 작아져요. 정비례는 y = ax 꼴이에요.'}
  ],
  firstGuide:[
    /* [T58] 선생님 보고: 🌱에서는 y = ax 대입보다 '몇 배' 비교가 쉬워요 → x가 몇 배 → y도 그만큼 */
    {id:'prfg1',tyNo:1,title:'유형 1 · 정비례 표 채우기',problem:'y가 x에 정비례하고, x = 2일 때 y = 10이에요. x = 6일 때 y의 값은?',fig:()=>timesTabSVG(2,6,10),
      wantChips:['x=6일 때 y 값','a의 부호','x절편'],wantAns:'x=6일 때 y 값',wantHl:[],
      givenChips:[{k:'a',t:'x = 2일 때 y = 10',ok:true},{k:'b',t:'새 x = 6',ok:true},{k:'t',t:'합 2 + 10',ok:false}],
      teacherEq:'x가 2 → 6, <b>3배</b>가 됐어요 → 정비례니까 y도 <b>3배</b> → y = 10 × 3',pairQ:'x가 2에서 6이 되면 몇 배가 된 건가요?',pairChoices:['6 − 2 = 4배','6 ÷ 2 = 3배','6 × 2 = 12배'],pairAns:'6 ÷ 2 = 3배',
      calcPrompt:'y = 10 × 3 = ?',calcAns:30,calcTopic:'mul',calcExplain:'x가 3배가 되면 y도 3배, 10 × 3 = <b>30</b>이에요.'},
    {id:'prfg2',tyNo:2,title:'유형 2 · 정비례 식 y=ax 값 구하기',problem:'1시간에 <b>8 km</b> 가는 자전거가 x시간 간 거리를 y km라 할 때, <b>7시간</b> 간 거리는?',fig:()=>owlPlane({a:2}),
      wantChips:['7시간 이동 거리 y','분속','원점'],wantAns:'7시간 이동 거리 y',wantHl:[],
      givenChips:[{k:'a',t:'식 y = 8x (1시간당 8 km)',ok:true},{k:'b',t:'x = 7',ok:true},{k:'t',t:'반비례 y=8/x',ok:false}],
      teacherEq:'y = 8 × 7',pairQ:'관계식 y = 8x에서 숫자 <b>8</b>의 뜻은 무엇인가요?',pairChoices:['1시간당 이동하는 거리','전체 시간'],pairAns:'1시간당 이동하는 거리',
      calcPrompt:'8 × 7 = ? (km)',calcAns:56,calcTopic:'sub',calcExplain:'y = 8 × 7 = <b>56 km</b>예요.'},
  ],
  stratRows:[
    ['정비례 식 판별','y = ax (상수항 0)','y=x+2(✕), y=3/x(✕), y=ax(○)'],
    ['실생활 식 세우기','1당 변화량 = a','단위(km→m, 시간→분) 먼저 통일하기!']
  ],
  worked:{
    1:{no:1,nm:'정비례 표 빈칸',prob:'정비례 표의 빈칸 구하기',fig:()=>owlPlane({a:2}),steps:[{t:'① 몇 배인지 보기',hl:[],body:'x가 k배면 y도 k배!'},{t:'② 또는 a = y÷x 찾기',hl:[],body:'x=1일 때 y의 값이 바로 a예요.'},{t:'③ 빈칸 채우기',hl:[],body:'음수면 부호 규칙 확인'}],pitfall:'⚠️ 표에서 x=1일 때 y 값이 안 보이면 아무 짝이나 y÷x로 a를 찾아요!'},
    2:{no:2,nm:'정비례 식 활용',prob:'y = ax 식 세우고 값 구하기',fig:()=>owlPlane({a:1.5}),steps:[{t:'① y = ax 틀 잡기',hl:[],body:'1개·1분·1시간당 늘어나는 양이 a예요.'},{t:'② 단위 확인',hl:[],body:'km를 m로 바꾸라는 조건 체크!'},{t:'③ 대입해 답 찾기',hl:[],body:'x를 넣으면 y, y를 넣으면 방정식으로 x'}],pitfall:'⚠️ 문제의 단위(km vs m)가 다르면 반드시 맞춘 뒤 대입해요!'}
  },
  compoundList:[
    {id:'C4',nm:'복합 ② · 표의 한 쌍으로 식 세우고 다른 값 구하기',sub:'x, y 한 쌍으로 a를 구한 뒤 y = ax에 새 x 넣기'},
    {id:'C1',nm:'복합 ① · 단위 변환 포함 정비례 식·값 구하기',sub:'분속 m와 총 거리 km의 단위를 맞춘 뒤 시간 계산'}
  ],
  genCompound:{
    C4:seed=>{
      const r=(seed*2654435761+7)>>>0,a=pick_(r,[2,3,4,5,6]),x1=pick_(r>>>4,[2,3,4]),x2=pick_(r>>>8,[5,6,7]),y1=a*x1,y2=a*x2;
      return{id:'C4',combo:[1,2],comboWhy:'① 표의 한 쌍으로 a를 구하고(유형 1) → ② 식 y = ax에 새 x를 넣어 값 구하기(유형 2)',ptype:'prop:c4',
        title:`y가 x에 정비례하고 x = <b>${x1}</b>일 때 y = <b>${y1}</b>이에요. x = <b>${x2}</b>일 때 y의 값을 구하시오.`,
        fig:{svg:()=>owlPlane({a:2,pts:[{x:1,y:2,lab:`(${x1}, ${y1})`}]})},finalQ:`x = ${x2}일 때 y의 값은?`,
        steps:[
          {tag:'1단계 · y = ax에 넣어 a 구하기',q:`${y1} = a × ${x1} → a = ?`,type:'num',ans:a,hint:`${y1} ÷ ${x1}`},
          {tag:'2단계 · 새 x 넣기',q:`y = ${a} × ${x2} = ?`,type:'num',ans:y2,hint:`${a} × ${x2}`,ok:`y = ${y2}`}
        ]};
    },
    C1:seed=>{
      const r=(seed*1664525+1013904223)>>>0,v=pick_(r,[200,300,400,500]),mins=pick_(r,[10,12,15,20]),distM=v*mins,distKm=distM/1000;
      return{id:'C1',combo:[2,1],comboWhy:'① km를 m로 바꾸어 비례 식 y=vx를 세우고(유형 2) → ② 정비례 표·값 계산(유형 1)',ptype:'prop:c1',
        title:`분속 <b>${v} m</b>로 달리는 자전거가 x분 동안 달린 거리를 y m라 할 때, 총 <b>${distKm} km</b> 도로를 완주하는 데 몇 분이 걸리나요?`,
        fig:{svg:()=>owlPlane({a:2})},finalQ:'완주하는 데 걸리는 시간은 몇 분인가요?',
        steps:[
          {tag:'1단계 · 단위 변환 (km → m)',q:`${distKm} km는 몇 m인가요? (× 1000)`,type:'num',ans:distM,suffix:'m',hint:`1 km = 1000 m → ${distKm} × 1000`},
          {tag:'2단계 · 식 y='+v+'x에 넣어 시간 구하기',q:`${v}x = ${distM} → x는 몇 분인가요?`,type:'num',ans:mins,suffix:'분',hint:`${distM} ÷ ${v}`,ok:`${mins}분 걸려요!`}
        ]};
    }
  },
  t3PracticeCids:['C1','C4']
});

/* ── 4차시 propg · 정비례의 그래프 (개념형, T35) ── */
HG_TRACKS.register('propg',{
  kind:'concept',
  /* [T56] 조작 그림: 표의 점 직접 찍기 → 촘촘히 → '원점을 지나는 직선' 이름 · a를 바꿔 보며 사분면 찾기 · 직선을 점에 맞춰 a 찾기 → 대입 */
  owlScenes:[
    {lv:1,cap:'장면 ① 표의 점을 찍으면?',svg:()=>owlPlane({a:2,pts:[{x:1,y:2,lab:'(1,2)'},{x:2,y:4,lab:'(2,4)'}]}),play:(sl,c)=>playPlot(sl,c,{kind:'line',a:2,xs:[-2,-1,0,1,2]}),beats:[
      {say:'y = 2x의 표예요. 표의 x, y를 짝지으면 순서쌍이 돼요.'},
      {say:'표의 순서쌍을 좌표평면에 직접 찍어 보세요.',task:'plot'},
      {say:'x를 더 촘촘하게 잡아 점을 찍어 볼게요. 점들이 어떻게 늘어서나요?'},
      {say:'점들이 이어져 <span class="kw">원점 (0, 0)을 지나는 한 직선</span>이 돼요. 이것이 정비례 y = ax의 그래프예요.',exp:'happy'}]},
    {lv:1,cap:'장면 ② a를 바꾸면?',svg:()=>owlPlane({a:-2,pts:[{x:-1,y:2,lab:'(−1,2)'}]}),play:(sl,c)=>playA(sl,c,{kind:'line',as:[-3,-2,-1,1,2,3,4],start:2,R:4,st:26,task:'sign',goal:'🎯 a를 <b>양수</b>로도, <b>음수</b>로도 바꿔 보세요'}),beats:[
      {say:'y = ax의 a를 바꾸면 그래프가 어떻게 될까요?'},
      {say:'아래 버튼으로 a를 바꿔 보세요. 직선이 지나는 칸을 잘 봐요.',task:'sign'},
      {say:'a > 0이면 <span class="kw">오른쪽 위로</span>(제1·3사분면), a < 0이면 <span class="warn">오른쪽 아래로</span>(제2·4사분면) 가요. 어느 쪽이든 원점을 지나요.',exp:'happy'}],
      ask:{key:"signQ",q:"정비례 관계 <b>y = −2x</b>의 그래프는 어느 사분면을 지나나요?",choices:["제1사분면, 제3사분면", "제2사분면, 제4사분면", "제1사분면, 제2사분면", "제3사분면, 제4사분면"],ans:"제2사분면, 제4사분면",hint:"a = −2 < 0이면 원점을 지나 오른쪽 아래로 내려가요.",hints:{"제1사분면, 제3사분면": "제1·3사분면은 a가 양수일 때예요. 여기서 a = −2는 음수예요.", "제1사분면, 제2사분면": "정비례 그래프는 원점을 지나는 직선이라 마주 보는 두 칸을 지나요. 나란한 두 칸은 지날 수 없어요.", "제3사분면, 제4사분면": "원점을 지나는 직선은 마주 보는 두 칸(1·3 또는 2·4)을 지나요."},errs:{"제1사분면, 제3사분면": "sign", "제1사분면, 제2사분면": "adj", "제3사분면, 제4사분면": "adj"},ok:"정확해요! a가 음수이면 오른쪽 아래로 내려가는 직선이라 제2·4사분면을 지나요."}},
    {lv:1,cap:'장면 ③ 지나는 점으로 a 구하기',svg:()=>owlPlane({a:3,pts:[{x:1,y:3,lab:'(1, 3)'}]}),play:(sl,c)=>playA(sl,c,{kind:'line',as:[1,2,3,4,5],start:1,R:6,st:19,task:'hit',target:[2,6,3],goal:'🎯 a를 바꿔 직선이 <b>점 (2, 6)</b>을 지나게 해 보세요'}),beats:[
      {say:'정비례 그래프가 점 (2, 6)을 지나요. a는 얼마일까요?'},
      {say:'a를 바꿔 직선이 점을 지나게 맞춰 보세요.',task:'hit'},
      {say:'계산으로도 구할 수 있어요. <span class="kw">y = ax에 x = 2, y = 6을 넣으면</span> 6 = a × 2, 그래서 <b>a = 3</b>이에요.',exp:'happy'}]}
  ],
  owlSummary:['그래프: 원점 (0, 0)을 지나는 직선 (a>0 제1·3, a<0 제2·4)','지나는 점 (p, q)를 y = ax에 넣기 → q = a × p → a 구하기'],
  schemaQs:[
    {id:'prq2',q:'정비례 그래프 <b>y = −3x</b>는 몇 사분면을 지나나요?',fig:()=>owlPlane({a:-1.5}),choices:['제2사분면, 제4사분면','제1사분면, 제3사분면'],ans:'제2사분면, 제4사분면',hint:'a = −3 < 0이므로 오른쪽 아래로 내려가요.',why:'맞아요! 음수 기울기는 제2·4사분면을 지나요.'},
    {id:'prq3',q:'정비례 그래프가 원점 (0, 0)을 지나지 않을 수도 있을까요?',fig:()=>owlPlane({a:2}),choices:['항상 원점을 지나요','안 지날 수도 있어요'],ans:'항상 원점을 지나요',hint:'y = ax에 x=0을 대입하면 항상 y=0이에요.',why:'아니에요! 모든 정비례 그래프는 반드시 원점 (0, 0)을 지나요.'},
    {id:'prq6',q:'정비례 그래프 <b>y = 2x</b>는 x가 커질 때 어느 쪽으로 가나요?',fig:()=>owlPlane({a:2}),choices:['오른쪽 위로 올라가요','오른쪽 아래로 내려가요'],ans:'오른쪽 위로 올라가요',hint:'a = 2 > 0이에요.',why:'맞아요! a가 양수이면 오른쪽 위로 올라가는 직선이에요.'}
  ],
  firstGuide:[
    {id:'prfg3',tyNo:2,title:'유형 2 · 지나는 점으로 a 구하기',problem:'y = ax의 그래프가 점 <b>(3, −9)</b>를 지날 때 a의 값을 구하시오.',fig:()=>owlPlane({a:-2,pts:[{x:2,y:-4,lab:'점 대입'}]}),
      wantChips:['상수 a의 값','x좌표','넓이'],wantAns:'상수 a의 값',wantHl:[],
      givenChips:[{k:'a',t:'x = 3, y = −9 넣기',ok:true},{k:'b',t:'−9 = a × 3',ok:true},{k:'t',t:'a = x × y',ok:false}],
      teacherEq:'y = ax에 x, y를 넣어요 → −9 = a × 3 → a = (−9) ÷ 3',pairQ:'a를 구하려면 y를 x로 나누는 이유는?',pairChoices:['y = ax에서 양변을 x로 나누면 a = y/x니까','반비례라서'],pairAns:'y = ax에서 양변을 x로 나누면 a = y/x니까',
      calcPrompt:'(−9) ÷ 3 = ?',calcAns:-3,calcTopic:'signmul',calcExplain:'a = (−9) ÷ 3 = <b>−3</b>예요.'}
  ],
  stratRows:[
    ['그래프 모양','원점 지나는 직선','a > 0 ↗ 제1·3사분면 / a < 0 ↘ 제2·4사분면'],
    ['지나는 점 (p, q)','대입 → a = q ÷ p','다른 점 구할 땐 구한 식 y=ax에 다시 대입']
  ],
  worked:{
    1:{no:1,nm:'정비례 그래프 성질',prob:'y = ax 그래프 사분면과 기울기',fig:()=>owlPlane({a:-1.5}),steps:[{t:'① 원점 지나는 직선',hl:[],body:'항상 (0, 0)을 지나요.'},{t:'② a 부호 확인',hl:[],body:'a>0 제1·3사분면 / a<0 제2·4사분면'},{t:'③ |a| 크기 비교',hl:[],body:'|a|가 클수록 y축에 가까워요.'}],pitfall:'⚠️ a가 음수일 때 |a|가 크면 -3x처럼 y축에 더 가파르게 붙어요!'},
    2:{no:2,nm:'지나는 점으로 a 구하기',prob:'점 (p, q)로 a 구하기',fig:()=>owlPlane({a:-2,pts:[{x:-1,y:2,lab:'(-1,2)'}]}),steps:[{t:'① 대입하기',hl:[],body:'q = a × p'},{t:'② a = q ÷ p 계산',hl:[],body:'부호 규칙 적용'},{t:'③ 검산',hl:[],body:'원래 점을 다시 넣어 맞는지 확인'}],pitfall:'⚠️ 반비례(a = xy)와 헷갈려 x랑 y를 곱하지 마세요!'}
  },
  compoundList:[
    {id:'C2',nm:'복합 ② · 한 점으로 식 구해 다른 두 점 미지수 구하기',sub:'(p,q)→a 구한 뒤 (m, b), (c, n) 대입해 b+c·bc 계산'},
    {id:'C3',nm:'복합 ③ · 삼각형 OAB 넓이 이등분하는 y=ax 구하기',sub:'삼각형 넓이의 1/2 교점을 구해 y=ax의 a 찾기'}
  ],
  genCompound:{
    C2:seed=>{
      const r=(seed*22695477+1)>>>0,a=pick_(r,[-3,-2,2,3]),px=pick_(r,[-2,2]),py=a*px,qx=pick_(r,[3,-3,4]),b=a*qx,ans=a+b;
      return{id:'C2',combo:[2,1],comboWhy:'① 지나는 점으로 먼저 a를 구하고(유형 2) → ② 완성된 식에 새 점을 넣어 b 구하기(유형 2)',ptype:'propg:c2',
        title:`정비례 관계 <b>y = ax</b>의 그래프가 두 점 <b>(${neg(px)}, ${neg(py)})</b>와 <b>(${neg(qx)}, b)</b>를 지날 때, <b>a + b</b>의 값을 구하시오.`,
        fig:{svg:()=>owlPlane({a:a>0?1.5:-1.5,pts:[{x:px,y:py>4?3:py<-4?-3:py,lab:'주어진 점'}]})},finalQ:'a + b의 값은?',
        steps:[
          {tag:'1단계 · a 구하기',q:`점 (${neg(px)}, ${neg(py)})를 y=ax에 넣으면 a = ?`,type:'sn',ans:a,ansText:neg(a),hint:`(${neg(py)}) ÷ (${neg(px)})`},
          {tag:'2단계 · b 구하고 a+b 계산',q:`y = ${neg(a)}x에 x=${neg(qx)}을 넣으면 b = ${neg(b)}예요. a + b = ?`,type:'sn',ans,ansText:neg(ans),hint:`(${neg(a)}) + (${neg(b)})`,ok:`a+b = ${neg(ans)}`}
        ]};
    },
    C3:seed=>{
      const r=(seed*1103515245+12345)>>>0,A=pick_(r,[4,6,8]),B=pick_(r,[4,6,8]),midX=A/2,midY=B/2,a=midY/midX;
      if(!Number.isInteger(a))return HG_TRACKS.specs.propg.genCompound.C3(seed+1);
      return{id:'C3',combo:[1,2],comboWhy:'① 직선 y=ax와 삼각형 교점(중점)을 파악하고(유형 1) → ② 교점 좌표로 a 구하기(유형 2)',ptype:'propg:c3',
        title:`세 점 O(0,0), A(${A},0), B(0,${B})를 꼭짓점으로 하는 삼각형 OAB의 넓이를 직선 <b>y = ax</b>가 선분 AB의 중점을 지나며 <b>이등분</b>할 때, 상수 <b>a</b>의 값을 구하시오.`,
        fig:{svg:()=>owlPlane({a:1,pts:[{x:3,y:0,lab:`A(${A},0)`},{x:0,y:3,lab:`B(0,${B})`}]})},finalQ:'a의 값은?',
        steps:[
          {tag:'1단계 · 선분 AB 중점의 좌표',q:`A(${A},0)과 B(0,${B})의 가운데 점 M의 좌표는 (${midX}, ?)예요. y좌표는 얼마인가요?`,type:'num',ans:midY,hint:`높이 ${B}의 절반`},
          {tag:'2단계 · 중점 대입해 a 구하기',q:`y = ax가 (${midX}, ${midY})를 지나므로 a = ${midY} ÷ ${midX} = ?`,type:'num',ans:a,hint:`${midY} ÷ ${midX}`,ok:`a = ${a}`}
        ]};
    }
  },
  t3PracticeCids:['C2','C3']
});

/* ── 5차시 inv · 반비례의 뜻과 식 (개념형, T35) ── */
HG_TRACKS.register('inv',{
  kind:'concept',
  /* [T56] 조작 그림: 넓이 12인 직사각형의 가로를 바꿔 표 채우기 → '반비례' 이름 → 곱 = a. 합이 같은 사탕 나누기(비사례) 비교 */
  owlScenes:[
    {lv:1,cap:'장면 ① 넓이가 같은 직사각형',svg:()=>owlPlane({inv:4,pts:[{x:1,y:4,lab:'1×4=4'},{x:2,y:2,lab:'2×2=4'}]}),play:playRect,beats:[
      {say:'넓이가 12인 직사각형이에요. 가로를 <span class="kw">x</span>, 세로를 <span class="kw">y</span>라고 할게요.'},
      {say:'빨간 꼭짓점을 끌어 가로를 바꿔 보세요. 세로는 어떻게 바뀌나요?',task:'rect'},
      {say:'x가 2배, 3배가 될 때 y는 ½배, ⅓배가 되는 관계를 <span class="kw">반비례</span>라고 해요.',exp:'happy'},
      {say:'가로 × 세로는 늘 넓이 12! 그래서 <b>y = 12 ÷ x</b>예요. 이렇게 곱 x × y가 일정한 <span class="kw">y = a/x</span> 꼴이면 반비례이고, a = x × y예요.'}],
      ask:{key:"invQ",q:"다음 중 y가 x에 <b>반비례</b>하는 관계는?",choices:["x + y = 20", "y = 20x", "x × y = 20", "y = x − 20"],ans:"x × y = 20",hint:"두 수의 곱(xy)이 일정한 것을 찾아요!",hints:{"x + y = 20": "합이 20으로 같은 관계예요. 반비례는 곱이 같아야 해요.", "y = 20x": "y = 20x는 x가 2배일 때 y도 2배인 정비례예요.", "y = x − 20": "수를 빼는 관계는 2배·½배가 되지 않아요. 곱이 일정한지 봐요."},errs:{"x + y = 20": "sum", "y = 20x": "prop", "y = x − 20": "sub"},ok:"정확해요! x × y = 20이면 y = 20/x가 되어 반비례예요."}},
    {lv:1,cap:'장면 ② 합이 같으면?',svg:()=>owlPlane({a:-1}),play:playCandy,beats:[
      {say:'사탕 12개를 형과 동생이 나눠 가져요. 형의 몫을 x, 동생의 몫을 y라고 할게요.'},
      {say:'형의 몫을 바꿔 보세요. x가 2배일 때 y는 ½배가 되나요?',task:'candy'},
      {say:'1개 → 2개일 때 동생은 11개 → 10개. <span class="warn">½배가 아니에요</span>. 늘 같은 건 곱이 아니라 합(x + y = 12)이라서 반비례가 아니에요.',exp:'warn'}]}
  ],
  owlSummary:['반비례: x가 2배, 3배 → y는 ½배, ⅓배 · 식 y = a/x','곱 x × y가 늘 a로 같아요 · 합 x + y가 같은 건 반비례가 아니에요'],
  schemaQs:[
    {id:'iq1',q:'x + y = 12처럼 두 수의 <b>합</b>이 일정하면 반비례일까요?',fig:()=>owlPlane({inv:4}),choices:['아니요, 곱(xy)이 일정해야 반비례예요','네, x가 커지면 y가 작아지니 반비례예요'],ans:'아니요, 곱(xy)이 일정해야 반비례예요',hint:'x가 2배 될 때 y가 ½배가 되는지 확인해 봐요.',why:'아니에요! 반비례는 합이 아니라 x × y = a(곱)이 일정해야 해요.'},
    {id:'iq4',q:'<b>x × y = 18</b>이면 y는 x에 반비례할까요?',fig:()=>owlPlane({inv:4}),choices:['네, 반비례예요','아니요, 반비례가 아니에요'],ans:'네, 반비례예요',hint:'두 수의 곱이 늘 18로 같아요.',why:'맞아요! 곱이 일정하면 y = 18/x로 반비례예요.'},
    {id:'iq5',q:'관계식 <b>y = 5x</b>에서 y는 x에 반비례할까요?',fig:()=>owlPlane({a:2}),choices:['아니요, 정비례예요','네, 반비례예요'],ans:'아니요, 정비례예요',hint:'x가 2배가 되면 y는 어떻게 되나요?',why:'아니에요! x가 2배면 y도 2배라 정비례예요.'}
  ],
  firstGuide:[
    /* [T60] 정비례(T58)처럼 🌱은 '몇 배 비교': x가 2배 → 반비례니까 y는 2로 나눠요(½배) */
    {id:'ifg1',tyNo:1,title:'유형 1 · 반비례 표 빈칸 구하기',problem:'y가 x에 <b>반비례</b>하고 x = 3일 때 y = 8이에요. x = 6일 때 y는?',fig:()=>timesTabSVG(3,6,8,'÷'),
      wantChips:['x=6일 때 y 값','두 수의 합','x축 교점'],wantAns:'x=6일 때 y 값',wantHl:[],
      givenChips:[{k:'a',t:'x = 3일 때 y = 8',ok:true},{k:'b',t:'새 x = 6',ok:true},{k:'t',t:'합 3 + 8 = 11',ok:false}],
      teacherEq:'x가 3 → 6, <b>2배</b>가 됐어요 → 반비례니까 y는 <b>2로 나눠요</b> → y = 8 ÷ 2',pairQ:'x가 2배가 되면 반비례하는 y는 어떻게 되나요?',pairChoices:['y도 2배가 돼요 (8 × 2)','y는 2로 나눠요 (8 ÷ 2)','y에서 2를 빼요 (8 − 2)'],pairAns:'y는 2로 나눠요 (8 ÷ 2)',
      calcPrompt:'y = 8 ÷ 2 = ?',calcAns:4,calcTopic:'div',calcExplain:'x가 2배가 되면 y는 2로 나눠서 8 ÷ 2 = <b>4</b>예요. 확인: 3 × 8 = 6 × 4 = 24로 곱이 같아요.'},
    {id:'ifg2',tyNo:2,title:'유형 2 · 반비례 활용 문제',problem:'사탕 <b>36개</b>를 x명에게 똑같이 나누어 줄 때 한 사람 몫을 y개라 해요. <b>9명</b>이면 몇 개씩 받나요?',fig:()=>owlPlane({inv:4}),
      wantChips:['9명일 때 한 사람 몫 y','남은 사탕','전체 합'],wantAns:'9명일 때 한 사람 몫 y',wantHl:[],
      givenChips:[{k:'a',t:'총 사탕 x × y = 36',ok:true},{k:'b',t:'사람 수 x = 9',ok:true},{k:'t',t:'y = 36x',ok:false}],
      teacherEq:'y = 36 / x → y = 36 ÷ 9',pairQ:'사람 수(x)가 늘어나면 한 사람 몫(y)은 어떻게 되나요?',pairChoices:['나눠 받는 만큼 줄어든다 (반비례)','똑같이 늘어난다'],pairAns:'나눠 받는 만큼 줄어든다 (반비례)',
      calcPrompt:'36 ÷ 9 = ? (개)',calcAns:4,calcTopic:'div',calcExplain:'36 ÷ 9 = <b>4개</b>씩 받아요.'},
  ],
  stratRows:[
    ['반비례 판별','x × y = a 일정!','x+y=a (✕) · y=a/x (○) · x=0 축 안 만남'],
  ],
  worked:{
    1:{no:1,nm:'반비례 표 빈칸',prob:'반비례 표 완성하기',fig:()=>owlPlane({inv:4}),steps:[{t:'① 곱 xy 구하기',hl:[],body:'짝지어진 x와 y를 곱해 항상 같은 a 찾기'},{t:'② 나눗셈으로 빈칸',hl:[],body:'a ÷ (알고 있는 수) = 나머지 수'},{t:'③ 검산',hl:[],body:'모든 칸의 x×y가 a로 같은지 확인'}],pitfall:'⚠️ x×y가 아니라 y÷x를 하면 정비례와 섞여 틀려요!'},
    2:{no:2,nm:'반비례 식 활용',prob:'넓이·거리·톱니바퀴 반비례 문제',fig:()=>owlPlane({inv:4}),steps:[{t:'① 곱이 일정한 양 찾기',hl:[],body:'가로×세로=넓이, 속력×시간=거리, 톱니수×회전수'},{t:'② y = a/x 식 세우기',hl:[],body:'곱 = a'},{t:'③ 나눗셈 계산',hl:[],body:'a ÷ 주어진 값'}],pitfall:'⚠️ "x가 늘어나면 y가 줄어듦"이어도 덧셈/뺄셈 관계(합 일정)는 반비례가 아니에요!'}
  },
  compoundList:[
    {id:'C4',nm:'복합 ② · 한 쌍으로 a 구하고 거꾸로 x 구하기',sub:'x × y = a로 a를 구한 뒤 y가 주어졌을 때 x 찾기'},
    {id:'C1',nm:'복합 ① · 압력-부피(톱니바퀴) 반비례 그래프 활용',sub:'한 점으로 a=xy 찾고 다른 조건의 값 구하기'}
  ],
  genCompound:{
    C4:seed=>{
      const r=(seed*2654435761+11)>>>0,a=pick_(r,[12,18,24,36]),x1=pick_(r>>>4,[2,3].filter(v=>a%v===0)),y1=a/x1,ys=[2,3,4,6].filter(v=>a%v===0&&v!==y1),y2=ys[(r>>>8)%ys.length],x2=a/y2;
      return{id:'C4',combo:[1,2],comboWhy:'① 한 쌍의 곱으로 a를 구하고(유형 1) → ② 식에 y를 넣어 x 구하기(유형 2)',ptype:'inv:c4',
        title:`y가 x에 반비례하고 x = <b>${x1}</b>일 때 y = <b>${y1}</b>이에요. y = <b>${y2}</b>일 때 x의 값을 구하시오.`,
        fig:{svg:()=>owlPlane({inv:4,pts:[{x:2,y:2,lab:`(${x1}, ${y1})`}]})},finalQ:`y = ${y2}일 때 x의 값은?`,
        steps:[
          {tag:'1단계 · a = x × y',q:`a = ${x1} × ${y1} = ?`,type:'num',ans:a,hint:`${x1} × ${y1}`},
          {tag:'2단계 · x 구하기',q:`x × ${y2} = ${a} → x = ?`,type:'num',ans:x2,hint:`${a} ÷ ${y2}`,ok:`x = ${x2}`}
        ]};
    },
    C1:seed=>{
      const r=(seed*1664525+1013904223)>>>0,a=pick_(r,[60,80,120]),p1=pick_(r,[2,4,5]),v1=a/p1,p2=pick_(r,[3,6,10].filter(x=>a%x===0&&x!==p1)),v2=a/p2;
      return{id:'C1',combo:[1,2],comboWhy:'① 그래프 위의 점으로 일정한 곱 a=xy 구하고(유형 1) → ② 새 조건 대입해 값 계산(유형 2)',ptype:'inv:c1',
        title:`기체 압력 x 기압과 부피 y cm³가 반비례하고, x = ${p1}일 때 y = ${v1}이에요. 압력이 <b>${p2} 기압</b>일 때 부피는 몇 cm³인가요?`,
        fig:{svg:()=>owlPlane({inv:4,pts:[{x:2,y:2,lab:`(${p1},${v1})`}]})},finalQ:`${p2} 기압일 때 부피는 몇 cm³인가요?`,
        steps:[
          {tag:'1단계 · a = x × y 구하기',q:`압력 × 부피 = ${p1} × ${v1} = ?`,type:'num',ans:a,hint:`${p1} × ${v1}`},
          {tag:'2단계 · 새 부피 구하기',q:`y = ${a} ÷ ${p2} = ?`,type:'num',ans:v2,suffix:'cm³',hint:`${a} ÷ ${p2}`,ok:`부피는 ${v2} cm³예요.`}
        ]};
    }
  },
  t3PracticeCids:['C1','C4']
});

/* ── 6차시 invg · 반비례의 그래프 (개념형, T35) ── */
HG_TRACKS.register('invg',{
  kind:'concept',
  /* [T56] 조작 그림: 표의 점 직접 찍기 → 촘촘히 → '곡선 한 쌍' 이름 · a를 바꿔 사분면 · 곡선을 점에 맞춰 a 찾기 → 대입 */
  owlScenes:[
    {lv:1,cap:'장면 ① 표의 점을 찍으면?',svg:()=>owlPlane({inv:4,pts:[{x:1,y:4,lab:'(1,4)'},{x:2,y:2,lab:'(2,2)'}]}),play:(sl,c)=>playPlot(sl,c,{kind:'inv',a:4,xs:[-4,-2,-1,1,2,4]}),beats:[
      {say:'y = 4/x의 표예요. 표의 x, y를 짝지으면 순서쌍이 돼요.'},
      {say:'표의 순서쌍을 좌표평면에 직접 찍어 보세요.',task:'plot'},
      {say:'x를 더 촘촘하게 잡아 점을 찍어 볼게요. 점들이 어떻게 늘어서나요?'},
      {say:'직선이 아니라 <span class="kw">매끄러운 곡선 한 쌍</span>이 돼요. x에 0을 넣을 수 없어서 <span class="warn">원점과 x축·y축을 만나지 않아요</span>.',exp:'happy'}]},
    {lv:1,cap:'장면 ② a를 바꾸면?',svg:()=>owlPlane({inv:-4}),play:(sl,c)=>playA(sl,c,{kind:'inv',as:[-6,-4,-2,2,4,6],start:4,R:5,st:21,task:'sign',goal:'🎯 a를 <b>양수</b>로도, <b>음수</b>로도 바꿔 보세요'}),beats:[
      {say:'y = a/x의 a를 바꾸면 곡선이 어떻게 될까요?'},
      {say:'아래 버튼으로 a를 바꿔 보세요. 곡선이 있는 칸을 잘 봐요.',task:'sign'},
      {say:'a > 0이면 <span class="kw">제1·3사분면</span>, a < 0이면 <span class="warn">제2·4사분면</span>에 곡선이 있어요. 어느 쪽이든 축에 닿지 않아요.',exp:'happy'}],
      ask:{key:"invgQ",q:"반비례 관계 <b>y = 6/x</b>의 그래프에 대해 바른 것은?",choices:["원점을 지나는 직선이에요", "x축과 만나요", "원점을 지나지 않아요", "제2·4사분면에 있어요"],ans:"원점을 지나지 않아요",hint:"x에 0을 넣을 수 있는지 생각해 봐요.",hints:{"원점을 지나는 직선이에요": "원점을 지나는 직선은 정비례 그래프예요. 반비례는 곡선이에요.", "x축과 만나요": "x축과 만나려면 y = 0이어야 하는데 6 ÷ x는 0이 될 수 없어요.", "제2·4사분면에 있어요": "a = 6은 양수라서 제1·3사분면에 있어요."},errs:{"원점을 지나는 직선이에요": "line", "x축과 만나요": "axis", "제2·4사분면에 있어요": "sign"},ok:"정확해요! x = 0을 넣을 수 없어서 원점과 두 축을 만나지 않는 곡선이에요."}},
    {lv:1,cap:'장면 ③ 지나는 점으로 a 구하기',svg:()=>owlPlane({inv:4,pts:[{x:2,y:2,lab:'(2, 2)'}]}),play:(sl,c)=>playA(sl,c,{kind:'inv',as:[2,4,6,8,10],start:2,R:6,st:19,task:'hit',target:[2,3,6],goal:'🎯 a를 바꿔 곡선이 <b>점 (2, 3)</b>을 지나게 해 보세요'}),beats:[
      {say:'반비례 그래프가 점 (2, 3)을 지나요. a는 얼마일까요?'},
      {say:'a를 바꿔 곡선이 점을 지나게 맞춰 보세요.',task:'hit'},
      {say:'계산으로도 구할 수 있어요. <span class="kw">y = a/x에 x = 2, y = 3을 넣으면</span> 3 = a ÷ 2, 그래서 <b>a = 6</b>이에요. (a = x × y = 2 × 3)',exp:'happy'}]}
  ],
  owlSummary:['그래프: 원점 안 지나고 축에 닿지 않는 한 쌍의 매끄러운 곡선 (a>0 제1·3, a<0 제2·4)','지나는 점 (p, q)를 y = a/x에 넣기 → q = a ÷ p → a = p × q'],
  schemaQs:[
    {id:'iq2',q:'반비례 그래프 y = 6/x는 원점 (0, 0)을 지나갈까요?',fig:()=>owlPlane({inv:4}),choices:['아니요, 원점을 지나지 않아요','네, 원점을 지나요'],ans:'아니요, 원점을 지나지 않아요',hint:'분모 x에 0을 넣을 수 없기 때문에 x축, y축과 만나지 않아요.',why:'아니에요! 정비례만 원점을 지나고 반비례는 지나지 않아요.'},
    {id:'iq3',q:'반비례 그래프 <b>y = −8/x</b>는 몇 사분면에 그려질까요?',fig:()=>owlPlane({inv:-4}),choices:['제2사분면, 제4사분면','제1사분면, 제3사분면'],ans:'제2사분면, 제4사분면',hint:'a = −8 < 0이에요. 둘을 곱해 음수가 되려면 부호가 반대여야 해요.',why:'맞아요! 곱이 음수인 곳은 제2(−,+)와 제4(+,−)사분면이에요.'},
    {id:'iq6',q:'반비례 그래프 <b>y = 4/x</b>는 몇 사분면에 그려질까요?',fig:()=>owlPlane({inv:4}),choices:['제1사분면, 제3사분면','제2사분면, 제4사분면'],ans:'제1사분면, 제3사분면',hint:'a = 4 > 0이에요.',why:'맞아요! a가 양수이면 제1·3사분면에 곡선이 그려져요.'}
  ],
  firstGuide:[
    {id:'ifg3',tyNo:2,title:'유형 2 · 지나는 점으로 a 구하기',problem:'y = a/x 그래프가 점 <b>(−3, 5)</b>를 지날 때 a의 값을 구하시오.',fig:()=>owlPlane({inv:-4,pts:[{x:-2,y:2,lab:'(-3,5)'}]}),
      wantChips:['상수 a의 값','원의 반지름','y절편'],wantAns:'상수 a의 값',wantHl:[],
      givenChips:[{k:'a',t:'x = −3, y = 5 넣기',ok:true},{k:'b',t:'5 = a ÷ (−3)',ok:true},{k:'t',t:'a = y ÷ x',ok:false}],
      teacherEq:'y = a/x에 넣어요 → 5 = a ÷ (−3) → a = 5 × (−3)',pairQ:'5 = a ÷ (−3) 에서 a는 어떻게 구하나요?',pairChoices:['5 × (−3)으로 곱한다','5 ÷ (−3)으로 나눈다'],pairAns:'5 × (−3)으로 곱한다',
      calcPrompt:'(−3) × 5 = ?',calcAns:-15,calcTopic:'signmul',calcExplain:'a = (−3) × 5 = <b>−15</b>예요.'}
  ],
  stratRows:[
    ['그래프 사분면','a의 부호 확인','a>0 제1·3사분면 / a<0 제2·4사분면'],
    ['지나는 점 (p, q)','a = p × q','xy = a에 다른 점의 좌표 대입해 찾기']
  ],
  worked:{
    1:{no:1,nm:'반비례 그래프 성질',prob:'y = a/x 그래프 사분면과 축 관계',fig:()=>owlPlane({inv:-4}),steps:[{t:'① 쌍곡선 모양',hl:[],body:'원점 안 지나고 축에 점점 가까워지지만 만나지 않음'},{t:'② 사분면 확인',hl:[],body:'a>0 (1·3사분면) / a<0 (2·4사분면)'},{t:'③ |a| 크기 비교',hl:[],body:'|a|가 클수록 원점에서 멀어져요!'}],pitfall:'⚠️ 정비례(|a| 클수록 y축 가까움)와 반대로, 반비례는 |a|가 클수록 원점에서 멀어져요!'},
    2:{no:2,nm:'지나는 점으로 a 구하기',prob:'점 (p, q)로 a 구하기',fig:()=>owlPlane({inv:-4,pts:[{x:2,y:-2,lab:'(p,q)'}]}),steps:[{t:'① a = p × q',hl:[],body:'반비례는 두 좌표의 곱이 바로 a!'},{t:'② 다른 점 확인',hl:[],body:'xy = a가 되는 점인지 곱해서 체크'},{t:'③ 부호 확인',hl:[],body:'(−)×(+) = (−), (−)×(−) = (+)'}],pitfall:'⚠️ 음수 좌표 두 개를 곱하면 양수(+)가 돼요!'}
  },
  compoundList:[
    {id:'C2',nm:'복합 ② · 정비례 y=mx와 반비례 y=a/x 교점 연결',sub:'정비례 직선 위 점으로 교점 찾고 반비례 a 구하기'},
    {id:'C3',nm:'복합 ③ · y=a/x 위 직사각형 넓이=|a| 활용',sub:'축에 내린 수선 직사각형 넓이로 a 거꾸로 구하기'}
  ],
  genCompound:{
    C2:seed=>{
      const r=(seed*22695477+1)>>>0,m=pick_(r,[2,3,-2,-3]),px=pick_(r,[2,3,-2]),py=m*px,a=px*py;
      return{id:'C2',combo:[2,1],comboWhy:'① 정비례 직선 위의 교점 y좌표를 찾고(유형 1) → ② 교점을 반비례 y=a/x에 대입해 a 계산(유형 2)',ptype:'invg:c2',
        title:`정비례 그래프 <b>y = ${neg(m)}x</b>와 반비례 그래프 <b>y = a/x</b>가 x좌표가 <b>${neg(px)}</b>인 점 P에서 만날 때, 상수 <b>a</b>의 값을 구하시오.`,
        fig:{svg:()=>owlPlane({a:m>0?1.5:-1.5,inv:a>0?4:-4,pts:[{x:px,y:py>4?3:py<-4?-3:py,lab:'교점 P'}]})},finalQ:'상수 a의 값은?',
        steps:[
          {tag:'1단계 · 교점 P의 y좌표 찾기',q:`점 P는 y = ${neg(m)}x 위의 점이에요. x = ${neg(px)}일 때 y = ?`,type:'sn',ans:py,ansText:neg(py),hint:`${neg(m)} × (${neg(px)})`},
          {tag:'2단계 · 반비례 a = x × y 구하기',q:`점 P(${neg(px)}, ${neg(py)})가 y = a/x 위에도 있으므로 a = (${neg(px)}) × (${neg(py)}) = ?`,type:'sn',ans:a,ansText:neg(a),hint:`두 좌표의 곱`,ok:`a = ${neg(a)}`}
        ]};
    },
    C3:seed=>{
      const r=(seed*1103515245+12345)>>>0,a=pick_(r,[12,18,24,36]),half=a/2,mult=[1,2,4][r%3];
      return{id:'C3',combo:[1,2],comboWhy:'① 그래프 위 점이 만드는 축 직사각형 성질 파악(유형 1) → ② 넓이=|a|로 a 구하기(유형 2)',ptype:'invg:c3',
        title:`제1사분면의 반비례 그래프 <b>y = a/x (a > 0)</b> 위의 한 점 P에서 x축, y축에 각각 수선을 그어 만든 직사각형의 넓이가 <b>${a}</b>일 때, <b>a</b>의 값(p × q = 넓이)을 구하시오.`,
        fig:{svg:()=>owlPlane({inv:4,pts:[{x:2,y:2,lab:'P(p,q)'}]})},finalQ:'양수 a의 값은?',
        steps:[
          {tag:'1단계 · 직사각형의 넓이 식',q:'점 P(p, q)에서 가로가 p, 세로가 q이면 직사각형 넓이는 p × q예요. 반비례 y=a/x에서 p × q는 무엇과 같나요?',type:'choice',choices:['상수 a','p + q','a ÷ 2'],ans:'상수 a',hint:'양변에 x를 곱하면 xy = a로 항상 일정해요!'},
          {tag:'2단계 · a 값 구하기',q:`따라서 양수 a의 값은?`,type:'num',ans:a,hint:`직사각형 넓이가 곧 a예요.`,ok:`어느 점을 잡아도 넓이 = a = ${a}예요!`}
        ]};
    }
  },
  t3PracticeCids:['C2','C3']
});
/* [T39] 정비례·반비례 4차시: 빠른 구별 + 🌱 마무리(구별 문제 + 교과서 크기 숫자 1문제, 대입으로) */
(()=>{
  const S=HG_TRACKS.specs,big=(id,q,fig,choices,ans,hint,why)=>({id,kind:id,q,fig,choices,ans,hint,why});
  S.prop.schemaRapid=propRapid;
  S.prop.t1Check=t1FromSchema(S.prop.schemaQs).concat([big('t1prbig','y가 x에 정비례하고 x = <b>12</b>일 때 y = <b>36</b>이에요. y = ax의 a는?',()=>rTabSVG([12],[36]),['3','24','48','1/3'],'3','y = ax에 x, y를 넣어요 → 36 = a × 12','y = ax에 넣으면 36 = a × 12, 그래서 a = 3이에요. 숫자가 커도 넣는 방법은 똑같아요.')]);
  S.propg.schemaRapid=propgRapid;
  S.propg.t1Check=t1FromSchema(S.propg.schemaQs).concat([big('t1pgbig','y = ax의 그래프가 점 <b>(10, −30)</b>을 지나요. a는?',()=>rPlaneSVG({line:[-3,0]}),['−3','3','−20','−300'],'−3','y = ax에 x = 10, y = −30을 넣어요 → −30 = a × 10','−30 = a × 10, 그래서 a = −3이에요. 오른쪽 아래로 내려가는 그래프와도 맞아요.')]);
  S.inv.schemaRapid=invRapid;
  S.inv.t1Check=t1FromSchema(S.inv.schemaQs).concat([big('t1ivbig','y가 x에 반비례하고 x = <b>12</b>일 때 y = <b>3</b>이에요. y = a/x의 a는?',()=>rTabSVG([12],[3]),['36','4','15','1/4'],'36','y = a/x에 넣어요 → 3 = a ÷ 12','y = a/x에 넣으면 3 = a ÷ 12, 그래서 a = 3 × 12 = 36이에요.')]);
  S.invg.schemaRapid=invgRapid;
  S.invg.t1Check=t1FromSchema(S.invg.schemaQs).concat([big('t1igbig','y = a/x의 그래프가 점 <b>(10, 6)</b>을 지나요. a는?',()=>rPlaneSVG({inv:4}),['60','16','4','0.6'],'60','y = a/x에 x = 10, y = 6을 넣어요 → 6 = a ÷ 10','6 = a ÷ 10, 그래서 a = 6 × 10 = 60이에요.')]);
})();
function pick_(r,arr){return arr[r%arr.length]}
})();