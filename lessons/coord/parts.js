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
function ppBase(extra=''){
  const {W,H,R,cx,cy}=PP;let s=`<rect width="${W}" height="${H}" fill="#fff" fill-opacity="0"/><g class="opl-qs"></g>`;
  for(let i=-R;i<=R;i++)if(i)s+=`<line x1="${ppX(-R)}" y1="${ppY(i)}" x2="${ppX(R)}" y2="${ppY(i)}" stroke="#dce3ef" stroke-width="0.9"/><line x1="${ppX(i)}" y1="${ppY(-R)}" x2="${ppX(i)}" y2="${ppY(R)}" stroke="#dce3ef" stroke-width="0.9"/>`;
  s+=`<g data-b="0"><line class="dr" x1="${ppX(-R)-12}" y1="${cy}" x2="${ppX(R)+12}" y2="${cy}" stroke="${INK}" stroke-width="2"/><line class="dr" x1="${cx}" y1="${ppY(-R)+12}" x2="${cx}" y2="${ppY(R)-12}" stroke="${INK}" stroke-width="2"/>`;
  s+=`<text x="${ppX(R)+14}" y="${cy+5}" font-size="15" font-style="italic" fill="${INK}">x</text><text x="${cx+7}" y="${ppY(R)-10}" font-size="15" font-style="italic" fill="${INK}">y</text><text x="${cx-14}" y="${cy+16}" font-size="13" font-style="italic" fill="${INK}">O</text>`;
  for(let i=-R;i<=R;i++)if(i)s+=`<text x="${ppX(i)}" y="${cy+15}" text-anchor="middle" font-size="10" fill="${GY}">${neg(i)}</text><text x="${cx-5}" y="${ppY(i)+3.5}" text-anchor="end" font-size="10" fill="${GY}">${neg(i)}</text>`;
  return s+'</g>'+extra;
}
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

window.HG_LES=window.HG_LES||{};
window.HG_LES.coord={nlStatic,playNumLine,playPair,playQuad};
})();
