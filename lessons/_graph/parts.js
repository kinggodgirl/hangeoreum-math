/* [T78] graph 단원 차시들이 같이 쓰는 그림·조작·생성기. 원래 js/02t-tracks-graph.js ([T18] 교과서 한 걸음 — Ⅳ. 좌표평면과 그래프 전 4차시 3×3 트랙 · 부엉 쌤 · 두걸음 복합)
 * 차시 하나에만 쓰는 그림·조작은 lessons/<차시>/parts.js, 글(장면 말·문제 글·등록)은 lessons/<차시>/content.js.
 * 내주는 것: window.HG_LES._graph */
(()=>{
'use strict';

const INK='#1d2640',INK_S='#5a6377',BL='#2a4d9e',BLs='#dbe5f7',HL='#bf5500',HLs='#fde3c3',RD='#b42335',OK='#2b7a4b',GY='#94a3b8';
const MF="'Times New Roman',Times,serif",SF="'Gothic A1',sans-serif";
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
  if(opt.qHL){const q={1:[cx,cy-rng*step,rng*step,rng*step],2:[cx-rng*step,cy-rng*step,rng*step,rng*step],3:[cx-rng*step,cy,rng*step,rng*step],4:[cx,cy,rng*step,rng*step]}[opt.qHL];if(q)s=`<rect x="${q[0]}" y="${q[1]}" width="${q[2]}" height="${q[3]}" fill="${opt.qTint==='gray'?'#e9ecf1':HLs}"${opt.qTint==='gray'?'':' fill-opacity=".6"'}/>`+s} /* [T227] qTint:'gray' 답이 아닌 칸을 비교용으로만 칠할 때 */
  if(opt.a!=null){s+=`<line x1="${X(-3)}" y1="${Y(-3*opt.a)}" x2="${X(3)}" y2="${Y(3*opt.a)}" stroke="${BL}" stroke-width="2.6"/>`}
  if(opt.inv!=null){[-1,1].forEach(sg=>{const pts=[];for(let k=1;k<=24;k++){const x=sg*(0.4+k*3.6/24),y=opt.inv/x;if(Math.abs(y)<=rng)pts.push(`${X(x)},${Y(y)}`)}s+=`<polyline points="${pts.join(' ')}" fill="none" stroke="${BL}" stroke-width="2.5"/>`})}
  /* [T153] nums: 축 눈금 숫자 · walk:{x,y} 원점에서 가로 x칸 → 세로 y칸 길(파랑 화살표, 칸 수 이름표) */
  /* [T227] 문제 그림(nums): 눈금 숫자 13px · 진한 회색(대비 4.5:1, 규칙 8 · 12), 점은 잉크(빨강 = 틀림이라 쓰지 않아요), 답 자리는 주황 */
  if(opt.nums){for(let i=-rng+1;i<rng;i++)if(i)s+=`<text x="${X(i)}" y="${cy+15}" font-size="13" text-anchor="middle" fill="${INK_S}">${neg(i)}</text><text x="${cx-5}" y="${Y(i)+5}" font-size="13" text-anchor="end" fill="${INK_S}">${neg(i)}</text>`}
  /* [T153] axHL:'x'|'y' 그 축을 진하게 + 이름표 · qLab:{q, t} 사분면 칸 안 이름표('|'로 두 줄) */
  if(opt.axHL){const AC=opt.nums?HL:BL;const t=opt.axHL==='x'?`<line x1="${X(-rng)}" y1="${cy}" x2="${X(rng)}" y2="${cy}" stroke="${AC}" stroke-width="5" stroke-linecap="round"/><text x="${X(-rng)+4}" y="${cy-8}" font-size="13" font-weight="700" fill="${AC}" font-family="${SF}">x축 위</text>`:`<line x1="${cx}" y1="${Y(-rng)}" x2="${cx}" y2="${Y(rng)}" stroke="${AC}" stroke-width="5" stroke-linecap="round"/><text x="${cx+8}" y="${Y(-rng)-4}" font-size="13" font-weight="700" fill="${AC}" font-family="${SF}">y축 위</text>`;s+=t}
  if(opt.qLab){const q=opt.qLab,sx=q.q===1||q.q===4?1:-1,sy=q.q<=2?1:-1;const[t1,t2]=String(q.t).split('|');s+=`<text x="${X(sx*2)}" y="${Y(sy*1.6)+4}" font-size="13" font-weight="700" text-anchor="middle" fill="${INK}" font-family="${SF}">${t1}${t2?`<tspan x="${X(sx*2)}" dy="16">${t2}</tspan>`:''}</text>`}
  if(opt.walk){const w=opt.walk,ah=(x,y,d)=>{const t={r:[[-7,-4],[-7,4]],l:[[7,-4],[7,4]],u:[[-4,7],[4,7]],d:[[-4,-7],[4,-7]]}[d];return`<path d="M${x},${y} l${t[0][0]},${t[0][1]} M${x},${y} l${t[1][0]},${t[1][1]}" stroke="${BL}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`};
    if(w.x){s+=`<line x1="${cx}" y1="${cy}" x2="${X(w.x)}" y2="${cy}" stroke="${BL}" stroke-width="3.2"/>`+ah(X(w.x),cy,w.x>0?'r':'l')+`<text x="${f1((cx+X(w.x))/2)}" y="${cy-7}" font-size="13" font-weight="700" text-anchor="middle" fill="${BL}" font-family="${SF}">${Math.abs(w.x)}칸</text>`}
    if(w.y){s+=`<line x1="${X(w.x)}" y1="${cy}" x2="${X(w.x)}" y2="${f1(Y(w.y)+(w.y>0?8:-8))}" stroke="${BL}" stroke-width="3.2"/>`+ah(X(w.x),f1(Y(w.y)+(w.y>0?8:-8)),w.y>0?'u':'d')+`<text x="${X(w.x)+(w.x<0?-7:7)}" y="${f1((cy+Y(w.y))/2)+4}" font-size="13" font-weight="700" text-anchor="${w.x<0?'end':'start'}" fill="${BL}" font-family="${SF}">${Math.abs(w.y)}칸</text>`}}
  /* [T227] sel:{x,y} 학생이 지금 고른 격자점(노랑 = 지금 고른 것) */
  if(opt.sel)s+=`<circle cx="${X(opt.sel.x)}" cy="${Y(opt.sel.y)}" r="8" fill="#ffe680" stroke="${INK}" stroke-width="1.6"/>`;
  const PC=opt.nums?INK:RD;(opt.pts||[]).forEach(p=>{s+=`<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="5" fill="${PC}"/><text x="${X(p.x)+8}" y="${Y(p.y)-8}" font-size="${opt.nums?14:12}" font-weight="700" fill="${PC}"${opt.nums?' font-style="italic"':''}>${p.lab||''}</text>`});
  return gB(W,H,s);
}

/* ── [T49] 🦉 부엉 쌤 '직접 해 보기' — 좌표평면 조작 그림 ──
   장면 play(slot, ctl): 점을 끌거나 찍으면 바로 반응해요. 엔진이 박자마다 beat(b, anim)를 불러요.
   ctl.done(키) = 그 박자의 과제 끝(다음으로 넘어가기 열림), ctl.log(키, 맞음, 까닭) = 시도 기록. */
/* 숫자 뒤 조사: 끝자리가 0·1·3·6·7·8이면 받침 있음 */
const plJo=(n,a,b)=>/[013678]$/.test(String(n))?a:b;
const PL_MSG=(cls,h)=>`<div class="opl-msg ${cls}">${h}</div>`;
const plPos=(svg,e)=>{const m=svg.getScreenCTM&&svg.getScreenCTM();if(!m)return null;const pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;return pt.matrixTransform(m.inverse())};
/* 끌기·찍기: on()이 참일 때만, 손가락을 떼면 end() */
/* [T227] 선생님 2026-12-13: 누른 '곳'으로 뜻을 나눠요 — zone(p)이 있으면 조작하는 대상 위(수직선 둘레 · 모눈 안)를 누를 때만 점이 옮겨 가고,
   그 밖의 빈 곳을 누르면 그림극이 다음으로 넘어가요(엔진이 svg[data-tap=1]을 봐요). 끌기는 어디서 시작해도 점이 따라와요(8px 넘게 움직이면 끌기) */
function plPointer(svg,on,toVal,move,end,zone){
  let drag=false,wait=null;
  const grab=e=>{drag=true;wait=null;try{svg.setPointerCapture(e.pointerId)}catch(x){}};
  svg.addEventListener('pointerdown',e=>{if(!on())return;const p=plPos(svg,e);if(!p)return;
    if(zone&&!zone(p)){wait={x:e.clientX,y:e.clientY};return}
    grab(e);e.preventDefault();move(toVal(p))});
  svg.addEventListener('pointermove',e=>{
    if(wait&&Math.hypot(e.clientX-wait.x,e.clientY-wait.y)>8)grab(e);
    if(!drag)return;const p=plPos(svg,e);if(p)move(toVal(p))});
  const fin=()=>{
    if(wait){wait=null;svg.dataset.tap='1';setTimeout(()=>{if(svg.classList.contains('opl-live'))svg.dataset.tap=''},80);return}   /* 빈 곳 누르기 → 바로 뒤따르는 click을 엔진이 '다음'으로 */
    if(!drag)return;drag=false;end()};
  svg.addEventListener('pointerup',fin);svg.addEventListener('pointercancel',()=>{wait=null;if(drag){drag=false;end()}});
}
function plFrame(slot,svgHTML){
  slot.innerHTML=`<div class="opl-goal" hidden></div>${svgHTML}<div class="opl-abar"></div><div class="opl-tw"></div><div class="opl-read"></div><div class="opl-msgs"></div>`;
  return{goal:slot.querySelector('.opl-goal'),svg:slot.querySelector('svg'),read:slot.querySelector('.opl-read'),msg:slot.querySelector('.opl-msgs'),tbl:slot.querySelector('.opl-tw'),bar:slot.querySelector('.opl-abar')};
}
const plSetGoal=(F,h)=>{if(h){F.goal.hidden=false;F.goal.innerHTML=h}else{F.goal.hidden=true;F.goal.innerHTML=''}};
const plTouch=(svg,on)=>{svg.style.touchAction=on?'none':'';svg.classList.toggle('opl-live',!!on);svg.dataset.tap=on?'':'1'};   /* [T227] 끌 것이 없는 박자(data-tap=1)에는 그림을 눌러도 다음으로 넘어가요 */
const pairTxt=(x,y)=>`(${neg(x)}, ${neg(y)})`;
/* [T227] 선생님 2026-12-13(상담 결정): 점 찍기 문항 — 「좌표평면 위에 점 P(x, y)를 나타내시오.」 그림의 격자점을 누르면 가장 가까운 격자점에 노란 점, [확인]으로 채점.
   틀린 자리 = 오개념 하나씩(순서 바꿈 · x 부호 · y 부호). choices · ans는 기록 · 검사용 글(보기 단추는 없어요) */
function plotQ(x,y){
  const P=(sel,more)=>owlPlane(Object.assign({nums:1,sel:sel?{x:sel[0],y:sel[1]}:null},more||{}));
  const lr=x<0?'왼쪽':'오른쪽',ud=y>0?'위':'아래',ax=Math.abs(x),ay=Math.abs(y);
  return{choices:[pairTxt(x,y)],ans:pairTxt(x,y),fig:()=>P(null),figWhy:()=>P(null,{walk:{x,y},pts:[{x,y,lab:'P'}]}),
    hint:`가로 먼저 ${lr}으로 <b>${ax}칸</b>, 그다음 ${ud}로 <b>${ay}칸</b>이에요.`,why:`맞아요! ${lr}으로 ${ax}칸, ${ud}로 ${ay}칸 간 점이에요.`,
    plot:{ans:[x,y],fig:sel=>P(sel),
      at:(u,v)=>{const a=Math.round((u-125)/22),b=Math.round((110-v)/22);return Math.abs(a)>4||Math.abs(b)>4?null:[a,b]},
      hint:(a,b)=>a===y&&b===x&&x!==y?`앞 수 ${neg(x)}${plJo(ax,'은','는')} 가로예요. ${lr}으로 ${ax}칸 먼저 가요.`
        :a===-x&&b===y?`${neg(x)}${plJo(ax,'은','는')} 0에서 ${lr}이에요.`
        :a===x&&b===-y?`${neg(y)}${plJo(ay,'은','는')} ${ud}쪽이에요.`
        :`가로 먼저 ${neg(x)}, 그다음 세로 ${neg(y)}${plJo(ay,'을','를')} 찾아요.`}};
}
const ppPt=(cls,col,show)=>`<g class="${cls}"${show?'':' style="display:none"'}><circle r="8" fill="${col}"/><text class="opl-lab" x="10" y="-11" font-size="15" font-weight="700" fill="${col}" stroke="#fff" stroke-width="4" stroke-linejoin="round" paint-order="stroke"></text></g>`;


/* ── [T54] 2차시 graph 부엉 쌤 조작 그림 ──
   선생님 기준(T52): 정해진 약속(가로 = 시간, 세로 = 거리)은 뜻 먼저, 스스로 알아낼 수 있는 것(선 모양 ↔ 움직임)은 조작 먼저 → 이름 붙이기. */
const plSlide=(svg,on,toT,move,end)=>plPointer(svg,on,p=>toT(p.x),move,end||(()=>{}));


/* ── [T56] 정비례·반비례 4차시 부엉 쌤 조작 그림 ──
   선생님 기준(T52): 정해진 약속(문자 x, y의 뜻·식 꼴)은 먼저 알려 주고, 알아낼 수 있는 규칙(2배 → 2배, 곱이 같음, 점을 이으면 직선·곡선)은
   직접 바꿔 본 뒤 이름을 붙여요. 표·식·그림이 같이 움직여요(여러 표현 연동). */
const fracH=(n,d)=>`<span class="opl-fr"><span>${n}</span><span>${d}</span></span>`;
const eqLine=a=>`y = ${a===1?'':a===-1?'−':neg(a)}x`;
const eqInv=a=>`y = ${a<0?'−':''}${fracH(Math.abs(a),'x')}`;
/* 표 그리기: xs 칸 중 seen(Set)만 y를 보여요. hi = 지금 칸, mark = 강조할 칸들 */
/* [T260] tags = {top:{x:'2배'}, bot:{x:'2배'}, warn}: 표의 그 칸 바로 위 · 아래에 붙는 뜻 이름표(자리는 늘 잡아 두고 글만 나타나요). fresh = 방금 채운 칸 */
function plTable(xs,f,seen,hi,mark,lab,tags,fresh){
  const td=(x,v,cls)=>`<td class="${cls}">${v}</td>`;
  const c=x=>(x===hi?'hi':'')+(mark&&mark.includes(x)?' mk':'');
  const TG='border:0;background:none;height:24px;padding:0;font:700 var(--fs-16) var(--body)';
  const tg=(row,o)=>tags?`<tr><th style="${TG}"></th>${xs.map(x=>`<td style="${TG};color:${row==='bot'&&tags.warn?'var(--bad)':'var(--accent)'}"><span class="opl-tg" data-tg="${row}${x}" style="opacity:0">${(o&&o[x])||''}</span></td>`).join('')}</tr>`:'';
  return `<table class="opl-tbl">${tg('top',tags&&tags.top)}<tr><th>${lab[0]}</th>${xs.map(x=>td(x,neg(x),c(x))).join('')}</tr><tr><th>${lab[1]}</th>${xs.map(x=>td(x,seen.has(x)?(x===fresh?`<span class="opl-new">${neg(f(x))}</span>`:neg(f(x))):'',c(x))).join('')}</tr>${tg('bot',tags&&tags.bot)}</table>`;
}
const plFrameT=plFrame;
/* [T260] 표의 뜻 이름표를 위 → 아래, 칸 차례로 하나씩 나타나게 하고 마지막에 line(한 줄 정리)을 보여 줘요. alive()가 거짓이 되면 멈춰요 */
function plTagSeq(tbl,cols,line,anim,alive){const M=window.HG_MOVE,els=[];
  cols.forEach(x=>['top','bot'].forEach(r=>{const el=tbl.querySelector(`[data-tg="${r}${x}"]`);if(el&&el.textContent)els.push(el)}));
  if(line)els.push(line);
  if(!anim||!M){els.forEach(el=>{el.style.opacity=1});return}
  els.forEach((el,k)=>{el.style.opacity=0;M.wait(250+k*520).then(()=>{if(!alive||alive())M.tween(0,1,320,v=>{el.style.opacity=v});else el.style.opacity=1})})}

/* 표 + 끌기 막대: 그림 줄(icon) · 막대 위 빨간 점 · 아래 표. cfg = {xs, f, icon(x), lab, rule:{cols, html, tags}, eq(x), H · ty(그림 높이 · 막대 자리)}
   [T260] 새 그림극 기준(총정리 2-1 다 10번): 툭 바뀌지 않고 이어서 변해요. 점은 미끄러지고, 늘어난 그림은 하나씩 나타나고, 값은 숫자가 세어지고,
   표의 새 칸은 스며들어요. 규칙 박자에는 '2배' 같은 뜻 이름표가 표의 그 칸 옆에 하나씩 붙은 다음 한 줄 정리가 나와요. 모두 학생이 끌거나 넘긴 뒤에만 움직여요 */
function playTableSlide(slot,ctl,cfg){
  const W=320,H=cfg.H||128,x0=40,x1=290,ty=cfg.ty||104,xs=cfg.xs,n=xs.length,TX=i=>x0+i*(x1-x0)/(n-1),M=window.HG_MOVE;
  let s=`<rect width="${W}" height="${H}" fill="#fff" fill-opacity="0"/><g class="opl-ic"></g><line x1="${x0-10}" y1="${ty}" x2="${x1+10}" y2="${ty}" stroke="${INK}" stroke-width="2"/>`;
  xs.forEach((x,i)=>{s+=`<line x1="${f1(TX(i))}" y1="${ty-6}" x2="${f1(TX(i))}" y2="${ty+6}" stroke="${INK}" stroke-width="1.4"/><text x="${f1(TX(i))}" y="${ty+21}" text-anchor="middle" font-size="12.5" fill="${INK}">${x}</text>`});
  s+=`<g class="opl-pt"><circle r="9" fill="${RD}"/></g>`;
  const F=plFrameT(slot,gB(W,H+10,s,cfg.aria||'막대를 끌어 수를 바꿔 보세요'));
  const ic=F.svg.querySelector('.opl-ic'),pt=F.svg.querySelector('.opl-pt');
  let b=0,i=0,gen=0,curX=TX(0),nIc=0,num=null;const seen=new Set();
  const live=()=>b===cfg.taskBeat;
  const dot=x=>{curX=x;pt.setAttribute('transform',`translate(${f1(x)},${ty})`)};
  const fade=(el,delay,ms)=>{if(!el)return;if(!M){el.style.opacity=1;return}const g=gen;el.style.opacity=0;M.wait(delay).then(()=>{if(g===gen)M.tween(0,1,ms||260,v=>{el.style.opacity=v});else el.style.opacity=1})};
  /* 규칙 박자: 이름표를 위 → 아래, 칸 차례로 하나씩 → 마지막에 한 줄 정리 */
  const ruleSeq=(rule,anim)=>{const g=gen;F.read.innerHTML=rule.html?`<span>${rule.html}</span>`:'';plTagSeq(F.tbl,rule.tags?rule.cols:[],F.read.firstChild,anim,()=>g===gen)};
  const show=anim=>{const x=xs[i],g=++gen,fresh=b>=cfg.taskBeat&&!seen.has(x)?x:null;
    if(anim&&M&&Math.abs(TX(i)-curX)>0.5)M.tween(curX,TX(i),200,v=>{if(g===gen)dot(v)});else dot(TX(i));
    ic.innerHTML=cfg.icon(x);
    if(anim)Array.from(ic.children).slice(nIc).forEach((el,k)=>fade(el,k*90,220));
    nIc=ic.children.length;
    if(b>=cfg.taskBeat)seen.add(x);
    const rule=b===cfg.ruleBeat&&cfg.rule?cfg.rule:null,tags=cfg.rule&&cfg.rule.tags;
    F.tbl.innerHTML=b>=1?plTable(xs,cfg.f,seen,rule?null:x,rule?rule.cols:null,cfg.lab,tags,anim?fresh:null):'';
    if(anim)fade(F.tbl.querySelector('.opl-new'),120,320);
    if(rule)ruleSeq(rule,anim);
    else{F.read.innerHTML=b>=1?cfg.eq(x,b):'';
      /* 값은 앞 숫자에서 새 숫자까지 세어져요 */
      const big=F.read.querySelector('.opl-big'),m=big&&/^(-?\d+)(\D*)$/.exec(big.textContent);
      if(m){const to=+m[1],from=num;num=to;if(anim&&M&&from!=null&&from!==to)M.tween(from,to,320,v=>{if(g===gen)big.textContent=Math.round(v)+m[2]})}else num=null}
    if(b===cfg.taskBeat&&!ctl.isDone(cfg.key)){
      if(seen.size>=cfg.need){ctl.log(cfg.key,true);ctl.done(cfg.key);plSetGoal(F,'');F.msg.innerHTML=PL_MSG('ok',cfg.okMsg)}
      else F.msg.innerHTML=`<div class="opl-list">표 채우기: ${seen.size} / ${cfg.need}칸</div>`}};
  plSlide(F.svg,live,x=>Math.max(0,Math.min(n-1,Math.round((x-x0)/((x1-x0)/(n-1))))),ni=>{if(ni===i)return;i=ni;show(true)});
  return{beat(nb){const fwd=nb===b+1;b=nb;plTouch(F.svg,live());
    if(b<cfg.taskBeat){i=0;seen.clear();num=null}
    plSetGoal(F,b===cfg.taskBeat&&!ctl.isDone(cfg.key)?cfg.goal:'');
    if(b!==cfg.taskBeat)F.msg.innerHTML='';
    show(fwd&&b===cfg.ruleBeat);}};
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
  const show=fresh=>{dd.innerHTML=[...got].map(i=>`<circle${i===fresh?' class="opl-new"':''} cx="${P.X(T[i][0])}" cy="${P.Y(T[i][1])}" r="6" fill="${RD}"/>`).join('');
    {const nw=dd.querySelector('.opl-new'),M=window.HG_MOVE;if(nw&&M)M.tween(1,6,260,v=>nw.setAttribute('r',f1(v)))}
    F.tbl.innerHTML=b>=0?plTable(cfg.xs,f,new Set(cfg.xs),null,cfg.xs.filter((x,i)=>got.has(i)),['x','y']):'';};
  const tapAt=v=>{
    if(b!==1||ctl.isDone('plot'))return;
    const i=T.findIndex(([x,y])=>x===v.x&&y===v.y);
    if(i>=0){const nw=!got.has(i);if(nw){got.add(i);ctl.log('plot',true)}gh.style.display='none';
      if(got.size===T.length){ctl.done('plot');plSetGoal(F,'');F.msg.innerHTML=PL_MSG('ok','표의 점을 다 찍었어요! 점들이 어떻게 놓여 있나요?')}
      else F.msg.innerHTML=`<div class="opl-list">찍은 점: ${got.size} / ${T.length}개</div>`;show(nw?i:-1);return}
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
  let b=0,a=cfg.start,va=cfg.start,gen=0;const tried=new Set();
  const live=()=>b===1;
  const drawCv=v=>{va=v;cv.innerHTML=curveSVG(P,cfg.kind,v,BL,'',3.2)};
  /* [T260] 같은 좌표평면은 그대로 두고 선만 옮겨 가요. 반비례에서 부호가 바뀌면 축 쪽으로 붙었다가 반대쪽에서 펴져요 */
  const glide=(to,anim)=>{const g=++gen,M=window.HG_MOVE;if(!anim||!M||va===to){drawCv(to);return}
    const run=(f,t,ms)=>M.tween(f,t,ms,v=>{if(g===gen)drawCv(v)});
    if(cfg.kind!=='line'&&va*to<0){const e=0.4,sg=va>0?1:-1;run(va,sg*e,220).then(()=>{if(g===gen)run(-sg*e,to,260)})}else run(va,to,360)};
  const qsOf=a=>a>0?[1,3]:[2,4];
  const eq=a=>cfg.kind==='line'?eqLine(a):eqInv(a);
  const show=anim=>{glide(a,anim);P.shade(F.svg,b>=1&&cfg.task==='sign'?qsOf(a):[]);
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
    show(true)};
  return{beat(nb){b=nb;plTouch(F.svg,false);if(b===0){a=cfg.start;tried.clear()}if(b>=2&&cfg.task==='hit')a=tgt[2];
    plSetGoal(F,b===1&&!ctl.isDone(cfg.task)?cfg.goal:'');if(b!==1)F.msg.innerHTML='';show(b>=2);}};
}

if(typeof HG_TRACKS!=='object')return;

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
/* 🌱 마무리: 구별 문제 + 교과서 크기 숫자 1문제(대입, 계산은 쉽게) */
const t1FromSchema=qs=>qs.map(q=>({id:'t1'+q.id,kind:q.id,q:q.q,fig:q.fig,choices:q.choices,ans:q.ans,hint:q.hint,why:q.why}));
/* [T39] 정비례·반비례 4차시: 빠른 구별 + 🌱 마무리(구별 문제 + 교과서 크기 숫자 1문제, 대입으로) */
const big=(id,q,fig,choices,ans,hint,why)=>({id,kind:id,q,fig,choices,ans,hint,why});
function pick_(r,arr){return arr[r%arr.length]}

window.HG_LES=window.HG_LES||{};
window.HG_LES._graph={BL,GY,HL,HLs,INK,INV_A,OK,PL_MSG,PROP_A,PROP_AN,PROP_AP,RD,R_EQ,R_PI,SF,ax_,big,f1,gB,neg,owlPlane,pairTxt,plotQ,pick_,plFrame,plFrameT,plJo,plPointer,plSetGoal,plSlide,plTable,plTagSeq,plTouch,playA,playPlot,playTableSlide,ppPt,rEqSVG,rPick,rPlaneSVG,rRnd,rTabSVG,t1FromSchema,timesTabSVG};
})();
