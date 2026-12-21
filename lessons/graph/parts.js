/* [T78] 차시 graph — 이 차시에만 쓰는 그림·조작·생성기. 같이 쓰는 것은 lessons/_graph/parts.js, 글은 같은 폴더 content.js.
 * 내주는 것: window.HG_LES.graph */
(()=>{
'use strict';
const {BL,GY,HL,INK,OK,PL_MSG,RD,SF,f1,gB,plFrame,plSetGoal,plSlide,plTouch}=window.HG_LES._graph;

function owlWalkGraph(){
  return gB(260,175,
    `<line x1="36" y1="140" x2="236" y2="140" stroke="${INK}" stroke-width="2"/><line x1="36" y1="24" x2="36" y2="140" stroke="${INK}" stroke-width="2"/>`+
    `<polyline points="36,140 96,60 156,60 220,140" fill="none" stroke="${BL}" stroke-width="3"/>`+
    `<text x="236" y="158" text-anchor="end" font-size="11" font-family="${SF}" fill="${INK}">시간(분)</text><text x="36" y="16" font-size="11" font-family="${SF}" fill="${INK}">거리(m)</text>`);
}
/* [T256] 눈금이 있는 꺾은선 그래프(구별하기 · 따라 풀기 · 마무리 공용). o = {pts:[[x, y], …], T 가로 끝, D 세로 끝, xs 가로 눈금들, ys 세로 눈금들, xl · yl 축 이름, seg 주황으로 칠할 구간 번호, at 값을 읽을 가로 값(점선 + 점), hl:['s','e','rest'] 따라 풀기 표시(구간 pts[1]~pts[2]의 시작 · 끝 · 구간)} */
function segGraph(o){
  const W=310,H=226,x0=50,x1=286,y0=186,y1=40,X=t=>f1(x0+t/o.T*(x1-x0)),Y=d=>f1(y0-d/o.D*(y0-y1)),hl=o.hl||[],P=o.pts;
  let s='';
  (o.ys||[]).forEach(d=>{s+=`<line x1="${x0}" y1="${Y(d)}" x2="${x1}" y2="${Y(d)}" stroke="#e3e8f1" stroke-width="0.9"/><text x="${x0-6}" y="${Y(d)+4.5}" text-anchor="end" font-size="13" fill="${INK}">${d}</text>`});
  (o.xs||[]).forEach(t=>{s+=`<line x1="${X(t)}" y1="${y0}" x2="${X(t)}" y2="${y1}" stroke="#eef1f6" stroke-width="0.8"/><text x="${X(t)}" y="${y0+16}" text-anchor="middle" font-size="13" fill="${INK}">${t}</text>`});
  s+=`<text x="${x0-6}" y="${y0+16}" text-anchor="end" font-size="13" font-style="italic" fill="${INK}">O</text>`+
    `<line x1="${x0}" y1="${y0}" x2="${x1+10}" y2="${y0}" stroke="${INK}" stroke-width="1.8"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y1-14}" stroke="${INK}" stroke-width="1.8"/>`+
    `<text x="${x1+10}" y="${y0+34}" text-anchor="end" font-size="13" font-family="${SF}" font-weight="700" fill="${INK}">${o.xl||'시간(분)'}</text><text x="${x0-4}" y="${y1-20}" font-size="13" font-family="${SF}" font-weight="700" fill="${INK}">${o.yl||'거리(m)'}</text>`;
  s+=`<polyline points="${P.map(([t,d])=>X(t)+','+Y(d)).join(' ')}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>`;
  const seg=(i,c)=>`<line x1="${X(P[i][0])}" y1="${Y(P[i][1])}" x2="${X(P[i+1][0])}" y2="${Y(P[i+1][1])}" stroke="${c}" stroke-width="5.5" stroke-linecap="round"/>`;
  if(o.seg!=null)s+=seg(o.seg,HL);
  if(hl.includes('rest'))s+=seg(1,BL);
  const drop=(t,d)=>`<line x1="${X(t)}" y1="${Y(d)}" x2="${X(t)}" y2="${y0}" stroke="${BL}" stroke-width="1.6" stroke-dasharray="4 3"/><circle cx="${X(t)}" cy="${y0}" r="4" fill="${BL}"/>`;
  if(hl.includes('s'))s+=drop(P[1][0],P[1][1]);
  if(hl.includes('e'))s+=drop(P[2][0],P[2][1]);
  if(o.at!=null){const i=P.findIndex((q,k)=>k<P.length-1&&o.at>=q[0]&&o.at<=P[k+1][0]),a=P[i],b=P[i+1],d=a[1]+(b[1]-a[1])*(o.at-a[0])/(b[0]-a[0]);
    s+=`<line x1="${X(o.at)}" y1="${y0}" x2="${X(o.at)}" y2="${Y(d)}" stroke="${GY}" stroke-width="1.4" stroke-dasharray="4 3"/><circle cx="${X(o.at)}" cy="${Y(d)}" r="5" fill="${INK}"/>`+
      (o.atShow?`<line x1="${x0}" y1="${Y(d)}" x2="${X(o.at)}" y2="${Y(d)}" stroke="${HL}" stroke-width="1.6" stroke-dasharray="4 3"/>`:'')}
  return gB(W,H,s,'시간에 따라 변하는 양의 그래프');
}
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

window.HG_LES=window.HG_LES||{};
window.HG_LES.graph={btStatic,owlWalkGraph,playBottle,playWalk,segGraph,wkStatic};
})();
