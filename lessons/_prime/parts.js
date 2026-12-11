/* [T132] Ⅰ 소인수분해 3차시(prime · pfac · gcflcm)가 같이 쓰는 부엉 쌤 조작 그림.
 * 수 도우미와 그림은 js/06p-unit-prime.js가 window.HG_LES._prime에 먼저 넣어 두었어요. 여기서는 조작(play)만 덧붙여요.
 * play(slot, ctl) → { beat(b) } · 과제를 해내면 ctl.done(키) · 시도는 ctl.log(키, 맞음, 까닭)
 *   playTiles  정사각형 타일로 직사각형 만들기(소수 = 한 줄로만)
 *   playPow    같은 수를 거듭 곱하기(거듭제곱)
 *   playSieve  1~30에서 배수 지우기(남는 수가 소수)
 *   playDivide 작은 소수로 나눠 내려가기(나눗셈 사다리 → 소인수분해)
 */
(()=>{
'use strict';
const P=window.HG_LES._prime;
const {INK,BL,BLs,HL,HLs,GY,MF,SF,box,T_,pw,fac,facTxt,isPrime,tilesSVG,ladderRows}=P;
const MSG=(cls,h)=>`<div class="opl-msg ${cls}">${h}</div>`;
/** 조작 틀: 목표 한 줄 · 그림 · 단추 줄 · 읽기 줄 · 알림 */
function frame(slot){
  slot.innerHTML=`<div class="opl-goal" hidden></div><div class="pf-fig"></div><div class="chips pf-btns" style="justify-content:center;margin:8px 0"></div><div class="opl-read"></div><div class="opl-msgs"></div>`;
  const q=s=>slot.querySelector(s);
  return{goal:q('.opl-goal'),fig:q('.pf-fig'),btns:q('.pf-btns'),read:q('.opl-read'),msg:q('.opl-msgs'),
    setGoal(h){this.goal.hidden=!h;this.goal.innerHTML=h||''}};
}
const chip=(t,on,attr,dis)=>`<button type="button" class="chip${on?' on':''}" ${attr}${dis?' disabled':''}>${t}</button>`;

/* ① 타일 직사각형: 수를 고르면 그 수로 만들 수 있는 직사각형이 모두 나와요 */
function playTiles(slot,ctl){
  const F=frame(slot),NS=[2,3,4,5,6,7,8,9,10,11,12],K='tiles';let b=0,n=6;const seen=new Set();
  const rects=m=>{const o=[];for(let a=1;a*a<=m;a++)if(m%a===0)o.push([a,m/a]);return o};
  const show=()=>{const R=rects(n),one=R.length===1;
    F.fig.innerHTML=`<div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:flex-end">${R.map(([a,c])=>`<div style="text-align:center">${tilesSVG(a,c,one&&b>=2?{fill:BLs,col:BL}:{})}<div class="muted" style="font-size:var(--fs-13)">${a}줄 × ${c}칸</div></div>`).join('')}</div>`;
    F.btns.innerHTML=NS.map(m=>chip(String(m),m===n,`data-n="${m}"`,b<1)).join('');
    F.btns.querySelectorAll('[data-n]').forEach(x=>x.onclick=()=>{if(b<1)return;n=+x.dataset.n;seen.add(n);show()});
    F.read.innerHTML=`타일 <b>${n}</b>개 → 직사각형 <b class="opl-big">${R.length}</b>가지`;
    if(b===1&&!ctl.isDone(K)){const pr=[...seen].some(isPrime),co=[...seen].some(m=>!isPrime(m));
      if(seen.size>=5&&pr&&co){ctl.log(K,true);ctl.done(K);F.setGoal('');F.msg.innerHTML=MSG('ok','한 줄로만 놓이는 수와 여러 모양이 되는 수가 있었지요?')}
      else F.msg.innerHTML=`<div class="opl-list">해 본 수: ${seen.size} / 5개</div>`}};
  return{beat(nb){b=nb;if(b===0){n=6;seen.clear()}
    F.setGoal(b===1&&!ctl.isDone(K)?'🎯 수를 바꿔 가며 <b>직사각형이 몇 가지</b> 나오는지 보세요':'');
    if(b>=2&&!seen.size)n=7;
    if(b!==1)F.msg.innerHTML='';show()}};
}

/* ② 거듭 곱하기: '× 2'를 누를 때마다 2를 한 번 더 곱해요 */
function playPow(slot,ctl){
  const F=frame(slot),K='pow',base=2,goal=5;let b=0,e=1;
  const show=()=>{const chain=Array(e).fill(base).join(' × '),v=Math.pow(base,e),W=Math.max(220,chain.length*11+40);
    F.fig.innerHTML=`<div class="figbox">${box(W,92,T_(W/2,34,chain,{s:20,w:700,f:MF,c:BL})+T_(W/2,74,`= ${v}${e>1&&b>=2?`  →  ${pw(base,e)}`:''}`,{s:22,w:700,f:MF,c:e>1&&b>=2?HL:INK}),'거듭 곱하기',W)}</div>`;
    F.btns.innerHTML=chip(`× ${base} 한 번 더`,false,'data-k="m"',b<1||e>=7)+chip('처음부터',false,'data-k="r"',b<1);
    F.btns.querySelectorAll('[data-k]').forEach(x=>x.onclick=()=>{if(b<1)return;if(x.dataset.k==='m'&&e<7)e++;else if(x.dataset.k==='r')e=1;show()});
    F.read.innerHTML=`${base}를 <b class="opl-big">${e}</b>번 곱했어요`;
    if(b===1&&!ctl.isDone(K)){if(e===goal){ctl.log(K,true);ctl.done(K);F.setGoal('');F.msg.innerHTML=MSG('ok',`${base}를 ${goal}번 곱하니 ${Math.pow(base,goal)}! 식이 꽤 길지요?`)}
      else F.msg.innerHTML=e>goal?MSG('bad',`${goal}번보다 많이 곱했어요. '처음부터'를 눌러 다시 세어 봐요.`):''}};
  return{beat(nb){b=nb;if(b===0)e=1;if(b>=2)e=Math.max(e,goal);
    F.setGoal(b===1&&!ctl.isDone(K)?`🎯 ${base}를 <b>${goal}번</b> 곱한 값을 만들어 보세요`:'');if(b!==1)F.msg.innerHTML='';show()}};
}

/* ③ 배수 지우기: 1 지우기 → 2, 3, 5는 남기고 그 배수 지우기 → 남은 수가 소수 */
function playSieve(slot,ctl){
  const F=frame(slot),K='sieve',N=30,ACT=[['1','1 지우기'],['2','2의 배수 지우기'],['3','3의 배수 지우기'],['5','5의 배수 지우기']];let b=0;const did=new Set();
  const gone=m=>(did.has('1')&&m===1)||[2,3,5].some(p=>did.has(String(p))&&m!==p&&m%p===0);
  const show=()=>{const cw=40,W=6*cw+8,H=5*cw+8;let g='';
    for(let m=1;m<=N;m++){const i=Math.floor((m-1)/6),j=(m-1)%6,x=4+j*cw,y=4+i*cw,x0=gone(m),pr=!x0&&did.size===4&&isPrime(m);
      g+=`<rect x="${x+2}" y="${y+2}" width="${cw-4}" height="${cw-4}" rx="8" fill="${pr?HLs:'#fff'}" stroke="${pr?HL:'#d5dce8'}" stroke-width="${pr?2:1.2}"/>`+
        T_(x+cw/2,y+27,m,{s:17,w:pr?700:400,f:MF,c:x0?'#c3cad6':pr?HL:INK})+(x0?`<line x1="${x+9}" y1="${y+cw-9}" x2="${x+cw-9}" y2="${y+9}" stroke="${GY}" stroke-width="1.6"/>`:'')}
    F.fig.innerHTML=`<div class="figbox">${box(W,H,g,'1부터 30까지',W)}</div>`;
    F.btns.innerHTML=ACT.map(([k,t])=>chip(t,did.has(k),`data-k="${k}"`,b<1||did.has(k))).join('');
    F.btns.querySelectorAll('[data-k]').forEach(x=>x.onclick=()=>{if(b<1)return;did.add(x.dataset.k);show()});
    const left=[];for(let m=1;m<=N;m++)if(!gone(m))left.push(m);
    F.read.innerHTML=did.size?`남은 수 <b class="opl-big">${left.length}</b>개`:'';
    if(b===1&&!ctl.isDone(K)){if(did.size===4){ctl.log(K,true);ctl.done(K);F.setGoal('');F.msg.innerHTML=MSG('ok','남은 수는 2, 3, 5, 7, 11, 13, 17, 19, 23, 29예요. 이 수들의 공통점은?')}else F.msg.innerHTML=''}};
  return{beat(nb){b=nb;if(b===0)did.clear();if(b>=2)ACT.forEach(([k])=>did.add(k));
    F.setGoal(b===1&&!ctl.isDone(K)?'🎯 단추를 모두 눌러 <b>배수를 지워</b> 보세요':'');if(b!==1)F.msg.innerHTML='';show()}};
}

/* ④ 작은 소수로 나누기: 나누어떨어지는 소수를 골라 몫이 소수가 될 때까지 */
function playDivide(slot,ctl){
  const F=frame(slot),K='div',N=72,PS=[2,3,5,7];let b=0,rows=[],m=N,tries=0;
  const show=()=>{const lh=34,W=170,H=(rows.length+1)*lh+16;let g='';
    rows.forEach(([p,v],i)=>{const y=28+i*lh;g+=T_(44,y,p,{s:20,w:700,f:MF,c:BL})+T_(98,y,v,{s:20,w:700,f:MF})+`<path d="M62 ${y-20} L62 ${y+8} L136 ${y+8}" fill="none" stroke="${INK}" stroke-width="1.8"/>`});
    const fin=isPrime(m);g+=T_(98,28+rows.length*lh,m,{s:20,w:700,f:MF,c:fin?HL:INK});
    F.fig.innerHTML=`<div class="figbox">${box(W,H,g,`${N}를 나누어 내려가기`,W)}</div>`;
    F.btns.innerHTML=PS.map(p=>chip(`${p}로 나누기`,false,`data-p="${p}"`,b<1||fin)).join('')+chip('처음부터',false,'data-r="1"',b<1);
    F.btns.querySelectorAll('[data-p]').forEach(x=>x.onclick=()=>{if(b<1||isPrime(m))return;const p=+x.dataset.p;tries++;
      if(m%p===0){rows.push([p,m]);m/=p;F.msg.innerHTML=''}
      else{ctl.log(K,false,'nodiv');F.msg.innerHTML=MSG('bad',`${m}는 ${p}로 나누어떨어지지 않아요. 더 작은 소수부터 해 봐요.`)}show()});
    const r=F.btns.querySelector('[data-r]');if(r)r.onclick=()=>{rows=[];m=N;F.msg.innerHTML='';show()};
    const ps=rows.map(x=>x[0]).concat(fin?[m]:[]);
    F.read.innerHTML=fin?`${N} = ${ps.join(' × ')} = <b class="opl-big">${facTxt(fac(N))}</b>`:`몫 ${m}는 아직 더 나눌 수 있어요`;
    if(b===1&&fin&&!ctl.isDone(K)){ctl.log(K,true);ctl.done(K);F.setGoal('');F.msg.innerHTML=MSG('ok','몫이 소수가 되어 더 나눌 수 없어요. 곱한 수가 모두 소수예요!')}};
  return{beat(nb){b=nb;if(b===0){rows=[];m=N}
    if(b>=2&&!isPrime(m)){rows=ladderRows(N).filter(x=>x[0]).map(x=>[x[0],x[1]]);m=ladderRows(N).slice(-1)[0][1]}
    F.setGoal(b===1&&!ctl.isDone(K)?`🎯 <b>${N}</b>를 나누어떨어지는 소수로 나눠 보세요`:'');if(b!==1&&!(b>=2))F.msg.innerHTML='';show()}};
}

Object.assign(P,{playTiles,playPow,playSieve,playDivide});
})();
