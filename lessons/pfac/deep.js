/* [T140] 차시 pfac — 📖 개념 자세히 배우기(#deep-pfac). 화면은 js/09k-deep.js(HG_DEEP)가 그려요.
 * 마디 5개: 어떻게 쪼개도 같을까(직접 쪼개기, T143) · 1은 왜 소수가 아닐까 · 약수가 왜 다 보일까 · 꼴만 보고 알 수 있을까(T143) · 제곱인 수는 왜 지수가 짝수일까.
 * 생각의 줄기: 소수 = 수를 만드는 '재료'. 약수 = 재료 안에서 골라 만든 수. 제곱인 수 = 재료가 똑같이 두 벌.
 * 글은 AI가 썼고 선생님 검토 전이에요. 숫자를 바꾸면 그림(fig) 숫자도 같이 바꿔요.
 */
(()=>{
'use strict';
const P=window.HG_LES._prime;
const {box,T_,INK,BL,BLs,HL,GY,LN,MF,isPrime,pw,divTableSVG,eqSVG,nj}=P;

/* ── 그림 ── */
/** 쪼개기 나무: top = 처음 쪼갤 두 수. 아래는 가장 작은 소수로 쪼개요. 끝(소수)은 파란 동그라미 */
function tree(n,top){
  const kids=m=>{if(isPrime(m))return null;let p=2;while(m%p)p++;return[p,m/p]};
  const build=(m,split)=>{const c=split||kids(m);return{m,c:c?c.map(x=>build(x)):null}};
  const root=build(n,top),lw=40,lh=50;let leaves=0,depth=0;
  const place=(t,d)=>{depth=Math.max(depth,d);t.d=d;if(!t.c){t.x=leaves*lw+lw/2+6;leaves++;return}t.c.forEach(c=>place(c,d+1));t.x=(t.c[0].x+t.c[1].x)/2};
  place(root,0);
  const W=leaves*lw+12,H=depth*lh+44;let g='';
  const draw=t=>{const y=24+t.d*lh;
    if(t.c)t.c.forEach(c=>{g+=`<line x1="${t.x}" y1="${y+8}" x2="${c.x}" y2="${24+c.d*lh-18}" stroke="${GY}" stroke-width="1.5"/>`;draw(c)});
    g+=t.c?T_(t.x,y+6,t.m,{s:18,w:700,f:MF}):`<circle cx="${t.x}" cy="${y}" r="15" fill="${BLs}" stroke="${BL}" stroke-width="1.6"/>`+T_(t.x,y+6,t.m,{s:17,w:700,f:MF,c:BL})};
  draw(root);
  return box(W,H,g,`${n}의 쪼개기 나무`,W)}
/** 두 그림 나란히(좁은 화면에서는 아래로) */
const pair=(a,b)=>`<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:6px 22px;align-items:flex-start">${a}${b}</div>`;
/** 식 여러 줄 */
function lines(L,hi){const lw=t=>[...String(t)].reduce((w,c)=>w+(/[가-힣]/.test(c)?19:11),0),W=Math.max(...L.map(lw))+40,H=L.length*34+12;
  return box(W,H,L.map((t,i)=>T_(W/2,32+i*34,t,{s:19,w:700,f:MF,c:hi&&hi.includes(i)?HL:INK})).join(''),'식',W)}
/** 재료 두 벌: parts = 한 벌의 소수들 */
function twoSets(parts,lab){const cw=30,bw=parts.length*cw+16,W=bw*2+60,H=96;let g='';
  [0,1].forEach(k=>{const x0=8+k*(bw+44);g+=`<rect x="${x0}" y="10" width="${bw}" height="44" rx="12" fill="#fff" stroke="${BL}" stroke-width="1.6"/>`;
    parts.forEach((p,i)=>{g+=T_(x0+8+cw/2+i*cw,40,p,{s:19,w:700,f:MF,c:BL})+(i?T_(x0+8+i*cw,39,'×',{s:13,f:MF,c:GY}):'')});
    g+=T_(x0+bw/2,76,`한 벌 = ${lab}`,{s:14,c:INK})});
  g+=T_(8+bw+22,40,'×',{s:20,f:MF,c:INK});
  return box(W,H,g,`${lab} × ${lab}`,W)}
/** 약수 고르기: 소수마다 몇 개 쓸지 */
const pickRows=R=>`<div class="tablewrap" style="margin:8px 0"><table class="t"><tr><th>재료</th><th>몇 개 쓸까?</th><th>가짓수</th></tr>${R.map(([p,e])=>`<tr><td><b>${p}</b></td><td>${Array.from({length:e+1},(_,i)=>i+'개').join(', ')}</td><td><b>${e+1}</b>가지</td></tr>`).join('')}</table></div>`;

/* ── [T143] 직접 해 보기 ── */
/** n을 두 수의 곱으로(1 × n 빼고): [[a, b], …] */
const pairs=n=>{const o=[];for(let a=2;a*a<=n;a++)if(n%a===0)o.push([a,n/a]);return o};
/** 나무 모양 { m, c:null|[왼, 오] } → 끝에 남은 수(작은 것부터) */
const leaves=t=>t.c?leaves(t.c[0]).concat(leaves(t.c[1])).sort((a,b)=>a-b):[t.m];
const leftOver=t=>leaves(t).filter(m=>!isPrime(m));
/** 내가 쪼개는 나무 그림: 아직 쪼갤 수 있는 수 = 주황 동그라미(두근두근), 소수 = 파란 동그라미(잠김) */
function myTreeSVG(t,sel,small){
  const lw=small?36:46,lh=small?46:58;let n=0,depth=0;
  const place=(x,d)=>{depth=Math.max(depth,d);x.d=d;if(!x.c){x.x=n*lw+lw/2+6;n++;return}x.c.forEach(c=>place(c,d+1));x.x=(x.c[0].x+x.c[1].x)/2};
  place(t,0);const W=Math.max(n*lw+12,90),H=depth*lh+46;let g='',id=0;
  const draw=x=>{const y=24+x.d*lh,me=id++;x.id=me;
    if(x.c)x.c.forEach(c=>{g+=`<line x1="${x.x}" y1="${y+9}" x2="${c.x}" y2="${24+c.d*lh-17}" stroke="${GY}" stroke-width="1.5"/>`;draw(c)});
    if(x.c)g+=T_(x.x,y+6,x.m,{s:small?16:19,w:700,f:MF});
    else if(isPrime(x.m))g+=`<g data-t="${me}" style="cursor:pointer"><circle cx="${x.x}" cy="${y}" r="${small?14:17}" fill="${BLs}" stroke="${BL}" stroke-width="1.8"/>${T_(x.x,y+6,x.m,{s:small?15:18,w:700,f:MF,c:BL})}</g>`;
    else g+=`<g data-t="${me}" style="cursor:pointer"><circle class="${small?'':'dp-pulse'}" cx="${x.x}" cy="${y}" r="${small?14:19}" fill="${sel===me?HL:'#fff'}" stroke="${HL}" stroke-width="2"/>${T_(x.x,y+6,x.m,{s:small?15:18,w:700,f:MF,c:sel===me?'#fff':INK})}</g>`};
  draw(t);return box(W,H,g,`${t.m}의 쪼개기 나무`,small?W:Math.round(W*1.2))}
const findId=(t,i)=>t.id===i?t:t.c?findId(t.c[0],i)||findId(t.c[1],i):null;
/** 36을 두 번, 서로 다른 방법으로 끝까지 쪼개요 → 끝에 남은 소수 견주기 */
function playTree(N){return(slot,done)=>{
  slot.innerHTML=`<div class="dp-fig"></div><div class="dp-read"></div><div class="dp-btns"></div><div class="dp-found"></div>`;
  const fig=slot.querySelector('.dp-fig'),read=slot.querySelector('.dp-read'),btns=slot.querySelector('.dp-btns'),found=slot.querySelector('.dp-found');
  const trees=[];let t={m:N,c:null},sel=0;
  const show=()=>{
    fig.innerHTML=myTreeSVG(t,sel);
    const rest=leftOver(t),cur=sel==null?null:findId(t,sel);
    fig.querySelectorAll('[data-t]').forEach((/** @type {any} */ el)=>el.onclick=()=>{const x=findId(t,+el.dataset.t);if(!x)return;
      if(isPrime(x.m)){sel=null;show();read.innerHTML=nj(`<b>${x.m}</b>는 1 × ${x.m} 말고는 두 수의 곱으로 쪼갤 수 없어요. 더 쪼갤 수 없는 수예요.`);return}
      sel=x.id;show()});
    if(!rest.length){finish();return}
    if(cur&&!cur.c&&!isPrime(cur.m)){
      const P=pairs(cur.m),used=trees.length&&cur===t?trees[0].first:null;
      read.innerHTML=nj(`<b>${cur.m}</b>을 어떤 두 수의 곱으로 쪼갤까요?`);
      btns.innerHTML=P.map(([a,b])=>`<button type="button" class="chip" data-a="${a}"${used&&used[0]===a?' disabled':''}>${a} × ${b}${used&&used[0]===a?' (앞에서 했어요)':''}</button>`).join('');
      btns.querySelectorAll('[data-a]').forEach((/** @type {any} */ b)=>b.onclick=()=>{const a=+b.dataset.a;cur.c=[{m:a,c:null},{m:cur.m/a,c:null}];if(cur===t)t.first=[a,cur.m/a];
        const nx=leftOver(t);sel=null;show();if(nx.length)read.innerHTML=`아직 더 쪼갤 수 있는 수가 남았어요: <b>${nx.join(', ')}</b>. 두근거리는 주황 동그라미를 눌러요.`});
    }else{btns.innerHTML='';read.innerHTML=read.innerHTML||'주황 동그라미를 눌러 쪼개요.'}
  };
  const finish=()=>{btns.innerHTML='';const L=leaves(t);
    if(trees.length===0){trees.push(t);
      read.innerHTML=`끝까지 쪼갰어요. 남은 수: <span class="dp-big">${L.join(' × ')}</span>`;
      btns.innerHTML=`<button type="button" class="btn primary">이번엔 다른 두 수로 시작하기 →</button>`;
      btns.querySelector('button').onclick=()=>{t={m:N,c:null};sel=0;read.innerHTML='';found.innerHTML=`첫 번째 나무: ${trees[0].first.join(' × ')}에서 시작 → ${L.join(' × ')}`;show()};
      return}
    trees.push(t);const A=leaves(trees[0]);
    fig.innerHTML=`<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:6px 22px">${myTreeSVG(trees[0],null,true)}${myTreeSVG(t,null,true)}</div>`;
    found.innerHTML='';read.innerHTML=`첫 번째: <b>${A.join(' × ')}</b><br>두 번째: <b>${L.join(' × ')}</b>`;
    done(A.join()===L.join()?nj(`${trees[0].first.join(' × ')}과 ${t.first.join(' × ')}, 시작은 달랐는데 끝에 남은 소수는 똑같아요.`):'두 나무를 견주어 봐요.')};
  read.innerHTML=nj(`주황 동그라미 <b>${N}</b>을 눌러 쪼개 보세요.`);show()}}

HG_DEEP.register('pfac',{
  intro:'소인수분해는 왜 소수로만 쪼갤까요? 약수의 개수는 왜 (지수 + 1)끼리 곱할까요? 공식 뒤에 있는 까닭을 그림과 표로 하나씩 따라가 봐요. 마디마다 5분쯤 걸려요.',
  secs:[
    {q:'어떻게 쪼개도 결과가 같을까?',key:'어디서 시작해도 끝까지 쪼개면 같은 소수들이 남아요. 그 소수들이 그 수를 만드는 <b>재료</b>예요.',steps:[
      {t:'predict',q:'36을 한 사람은 <b>4 × 9</b>로, 다른 사람은 <b>6 × 6</b>으로 쪼개기 시작했어요. 더 쪼갤 수 없을 때까지 쪼개면, 마지막에 남는 수들은 어떨까요?',
        choices:['두 사람이 같아요','두 사람이 달라요','쪼개 봐야 알 수 있어요'],after:{_:'직접 두 가지 방법으로 쪼개 보고 확인해요.'}},
      {t:'play',q:'<b>36</b>을 두 수의 곱으로 쪼개고, 쪼갠 수도 더 쪼갤 수 없을 때까지 쪼개요. 한 번 다 하면 <b>다른 두 수</b>로 다시 시작해요.',play:playTree(36)},
      {t:'say',html:'더 큰 수도 마찬가지예요. 72를 8 × 9에서 시작해도, 6 × 12에서 시작해도 끝에는 <b>2, 2, 2, 3, 3</b>이 남아요. 72 = 2³ × 3²',fig:()=>pair(tree(72,[8,9]),tree(72,[6,12]))},
      {t:'say',html:'그래서 소수는 수를 만드는 <span class="kw">재료</span>와 같아요. 36은 재료 2를 두 개, 3을 두 개 써서 만든 수예요. 4 × 9에서 멈추면 4와 9가 아직 더 쪼개지는 수라서 재료를 다 알 수 없어요.'},
      {t:'check',q:'<b>90</b>을 9 × 10에서 시작해 끝까지 쪼갰어요. 마지막에 남는 소수들을 모두 고르면?',fig:()=>eqSVG('90 = 9 × 10'),
        choices:['2, 3, 3, 5','3, 3, 10','2, 3, 5','9, 2, 5'],ans:'2, 3, 3, 5',
        why:{'3, 3, 10':'10은 아직 더 쪼개지는 수예요. 쪼개기를 멈춘 곳이 있어요.','9, 2, 5':'9는 소수가 아니에요. 쪼개기를 멈춘 곳이 있어요.','2, 3, 5':'남은 소수의 종류는 맞았어요. 같은 소수가 몇 번 나오는지도 세어요.'},
        ok:'9와 10을 각각 끝까지 쪼개서 재료를 빠짐없이 모았어요.',solve:'9 = 3 × 3, 10 = 2 × 5 → 90 = 2 × 3 × 3 × 5 = 2 × 3² × 5',
        alt:{q:'<b>60</b>을 6 × 10에서 시작해 끝까지 쪼갰어요. 마지막에 남는 소수들을 모두 고르면?',fig:()=>eqSVG('60 = 6 × 10'),
          choices:['2, 2, 3, 5','6, 2, 5','2, 3, 5','2, 3, 10'],ans:'2, 2, 3, 5',
          why:{'6, 2, 5':'6은 아직 더 쪼개지는 수예요.','2, 3, 10':'10은 아직 더 쪼개지는 수예요.','2, 3, 5':'6에서도 10에서도 2가 나와요. 같은 소수가 몇 번 나오는지 세어요.'},
          ok:'6과 10을 각각 끝까지 쪼개서 재료를 빠짐없이 모았어요.',solve:'6 = 2 × 3, 10 = 2 × 5 → 60 = 2 × 2 × 3 × 5 = 2² × 3 × 5'}},
      {t:'check',q:'한 친구가 <b>12 = 2² + 3</b>이라고 썼어요. 12를 바르게 소인수분해한 것일까요?',fig:()=>eqSVG('12 = 2² + 3'),choices:['맞아요','아니에요'],ans:'아니에요',
        why:{'맞아요':'2와 3이 재료인 것은 맞아요. 오른쪽을 직접 계산해서 12가 나오는지 봐요.'},
        ok:'오른쪽을 계산해서 12가 되는지 확인했어요.',solve:'2² + 3 = 4 + 3 = 7이라서 12가 아니에요. 재료는 <b>곱하기</b>로 이어야 해요. 12 = 2² × 3',
        alt:{q:'한 친구가 <b>18 = 2 + 3²</b>이라고 썼어요. 18을 바르게 소인수분해한 것일까요?',fig:()=>eqSVG('18 = 2 + 3²'),
          why:{'맞아요':'2와 3이 재료인 것은 맞아요. 오른쪽을 직접 계산해서 18이 나오는지 봐요.'},
          solve:'2 + 3² = 2 + 9 = 11이라서 18이 아니에요. 재료는 <b>곱하기</b>로 이어야 해요. 18 = 2 × 3²'}}
    ]},
    {q:'1은 왜 소수가 아닐까?',key:'1을 소수에서 빼야 소인수분해가 <b>하나로</b> 정해져요. 소수는 약수가 1과 자기 자신, 딱 2개인 수예요.',steps:[
      {t:'predict',q:'1도 소수라고 정하면 어떤 일이 생길까요?',choices:['아무 일도 없어요','소인수분해를 여러 가지로 쓸 수 있어요','소수가 하나도 없어져요'],after:{_:'12로 직접 확인해 봐요.'}},
      {t:'say',html:'1을 곱해도 값은 그대로예요. 1이 소수라면 12의 소인수분해를 아래처럼 끝없이 많이 쓸 수 있어요.',fig:()=>lines(['12 = 2² × 3','12 = 1 × 2² × 3','12 = 1 × 1 × 2² × 3','…'],[1,2])},
      {t:'say',html:'마디 1에서 본 것처럼 어디서 시작해도 재료가 <b>하나로</b> 정해지려면 1은 빼야 해요. 그래서 소수는 <b>약수가 1과 자기 자신, 딱 2개</b>인 수로 정해요. 1은 약수가 1 하나뿐이라 소수도 합성수도 아니에요.'},
      {t:'check',q:'<b>1 × 2 × 5</b>는 10을 소인수분해한 것일까요?',choices:['맞아요','아니에요'],ans:'아니에요',
        why:{'맞아요':'곱은 10이 맞아요. 그런데 곱한 수가 모두 소수인지 하나씩 봐요.'},
        ok:'곱한 수 하나하나가 소수인지 따져 봤어요.',solve:'1은 소수가 아니라서 쓰지 않아요. 10 = 2 × 5예요.',
        alt:{q:'<b>3 × 1 × 7</b>은 21을 소인수분해한 것일까요?',solve:'1은 소수가 아니라서 쓰지 않아요. 21 = 3 × 7이에요.'}},
      {t:'check',q:'약수가 <b>딱 2개</b>인 수를 고르면?',choices:['1','9','13','15'],ans:'13',
        why:{'1':'1의 약수를 모두 써 보고 몇 개인지 세어요.','9':'9의 약수를 모두 써 보세요. 1과 9 사이에도 있어요.','15':'15의 약수를 모두 써 보세요. 1과 15 사이에도 있어요.'},
        ok:'수마다 약수를 하나씩 세어 보고 골랐어요.',solve:'1의 약수는 1(1개), 9는 1, 3, 9(3개), 15는 1, 3, 5, 15(4개), 13은 1, 13(2개)예요.',
        alt:{choices:['1','17','21','25'],ans:'17',why:{'1':'1의 약수를 모두 써 보고 몇 개인지 세어요.','21':'21의 약수를 모두 써 보세요. 1과 21 사이에도 있어요.','25':'25의 약수를 모두 써 보세요. 1과 25 사이에도 있어요.'},
          solve:'1의 약수는 1(1개), 21은 1, 3, 7, 21(4개), 25는 1, 5, 25(3개), 17은 1, 17(2개)예요.'}}
    ]},
    {q:'소인수분해하면 왜 약수가 다 보일까?',key:'약수 = 재료 안에서 골라 만든 수. 소수마다 <b>0개부터 지수만큼까지</b> 고르니 (지수 + 1)끼리 곱해요.',steps:[
      {t:'predict',q:'12 = 2² × 3이에요. 12의 약수를 소인수분해하면 어떤 소수가 나올까요?',choices:['2와 3만 나와요','2, 3, 5, 7이 모두 나와요','12보다 작은 소수가 모두 나와요'],after:{_:'12의 약수를 하나씩 소인수분해해 봐요.'}},
      {t:'say',html:'12의 약수 1, 2, 3, 4, 6, 12를 소인수분해하면 아래와 같아요. 모두 12의 재료(2 두 개, 3 한 개) <b>안에서만</b> 골라 만든 수예요. 5나 7은 재료에 없어서 나올 수 없어요.',fig:()=>lines(['1, 2, 3, 2², 2 × 3, 2² × 3'])},
      {t:'say',html:'그러니 약수 하나를 만들려면 두 가지만 정하면 돼요. 2를 몇 개 쓸지, 3을 몇 개 쓸지. <b>하나도 안 쓰는 0개</b>도 있어서 가짓수가 지수보다 1 많아요.'+pickRows([[2,2],[3,1]])},
      {t:'say',html:'고르는 방법을 표로 늘어놓으면 칸마다 약수가 하나씩, 빠짐없이 겹치지 않게 나와요. 3줄 × 2칸 = 6칸, 약수는 <b>6개</b>예요.',fig:()=>divTableSVG(2,2,3,1)},
      {t:'check',q:'<b>2³ × 5</b>의 약수가 <b>아닌</b> 것은?',choices:['2² × 5','2 × 5','2³','2⁴'],ans:'2⁴',
        why:{'2² × 5':'2를 2개, 5를 1개 썼어요. 재료 안에서 고를 수 있는지 다시 봐요.','2 × 5':'2를 1개, 5를 1개 썼어요. 재료 안에서 고를 수 있는지 다시 봐요.','2³':'2를 3개, 5를 0개 썼어요. 재료 안에서 고를 수 있는지 다시 봐요.'},
        ok:'재료에 2가 몇 개 있는지 세고, 그보다 많이 쓴 수를 찾아냈어요.',solve:'2³ × 5에는 2가 3개뿐이라 2를 4개 써야 하는 2⁴은 만들 수 없어요.',
        alt:{q:'<b>3² × 7</b>의 약수가 <b>아닌</b> 것은?',choices:['3 × 7','3²','7','7²'],ans:'7²',
          why:{'3 × 7':'3을 1개, 7을 1개 썼어요. 재료 안에서 고를 수 있는지 다시 봐요.','3²':'3을 2개, 7을 0개 썼어요. 재료 안에서 고를 수 있는지 다시 봐요.','7':'3을 0개, 7을 1개 썼어요. 재료 안에서 고를 수 있는지 다시 봐요.'},
          ok:'재료에 7이 몇 개 있는지 세고, 그보다 많이 쓴 수를 찾아냈어요.',solve:'3² × 7에는 7이 1개뿐이라 7을 2개 써야 하는 7²은 만들 수 없어요.'}},
      {t:'check',q:'<b>2⁴</b>의 약수는 몇 개일까요? 2를 몇 개 쓸지 떠올리며 세어요.',type:'num',ans:5,suffix:'개',
        why:{'4':'2를 1개, 2개, 3개, 4개 쓰는 경우는 셌어요. 빠진 경우가 하나 있어요.',_:'2를 몇 개 쓸 수 있는지 하나씩 적어 보고 세어요.'},
        ok:'2를 하나도 안 쓰는 경우(1)까지 빠짐없이 셌어요.',solve:'2를 0개, 1개, 2개, 3개, 4개 → 1, 2, 2², 2³, 2⁴ → 5개',
        alt:{q:'<b>3³</b>의 약수는 몇 개일까요? 3을 몇 개 쓸지 떠올리며 세어요.',ans:4,why:{'3':'3을 1개, 2개, 3개 쓰는 경우는 셌어요. 빠진 경우가 하나 있어요.',_:'3을 몇 개 쓸 수 있는지 하나씩 적어 보고 세어요.'},
          ok:'3을 하나도 안 쓰는 경우(1)까지 빠짐없이 셌어요.',solve:'3을 0개, 1개, 2개, 3개 → 1, 3, 3², 3³ → 4개'}}
    ]},
    {q:'소인수분해한 꼴만 보고 알 수 있을까?',key:'나누는 수의 재료가 소인수분해한 꼴 <b>안에</b> 다 들어 있으면 나누어떨어져요. 곱해서 큰 수를 만들지 않아도 알 수 있어요.',steps:[
      {t:'predict',q:'<b>3² × 5 × 7</b>은 7로 나누어떨어질까요? 어떻게 알 수 있을까요?',choices:['곱해서 큰 수를 구한 뒤 나눠 봐야 알아요','곱하지 않아도 바로 알 수 있어요'],after:{_:'재료를 묶어서 확인해 봐요.'}},
      {t:'say',html:'3² × 5 × 7에서 7을 앞으로 빼 묶어요. <b>7 × (3² × 5)</b>, 곧 7 × 45예요. 그래서 7로 나누면 몫이 45로 딱 떨어져요. 315까지 곱하지 않아도 재료에 7이 보이면 돼요.',fig:()=>lines(['3² × 5 × 7','= 7 × (3² × 5)','= 7 × 45'],[1])},
      {t:'say',html:'6의 배수인지도 같아요. 6 = 2 × 3이니 재료에 2와 3이 <b>모두</b> 있어야 해요. 2³ × 3은 (2 × 3) × 2² = 6 × 4라서 6의 배수예요. 2³ × 5에는 3이 없어서 6으로 묶을 수 없어요.',fig:()=>lines(['2³ × 3 = (2 × 3) × 2²','2³ × 5 → 3이 없어요'],[0])},
      {t:'say',html:'재료의 <b>개수</b>도 봐야 해요. 9 = 3²이니 9로 나누어떨어지려면 3이 두 개 있어야 해요. 2 × 3 × 5에는 3이 하나뿐이라 9로 나누어떨어지지 않아요.'},
      {t:'check',q:'<b>2² × 3 × 5</b>를 나누어떨어지게 하지 <b>않는</b> 수는?',choices:['10','12','15','9'],ans:'9',
        why:{'10':'10을 소인수분해해 보세요. 그 재료가 2² × 3 × 5 안에 다 있나요?','12':'12를 소인수분해해 보세요. 그 재료가 2² × 3 × 5 안에 다 있나요?','15':'15를 소인수분해해 보세요. 그 재료가 2² × 3 × 5 안에 다 있나요?'},
        ok:'보기를 재료로 쪼개서 그 재료가 들어 있는지 하나씩 확인했어요.',solve:'10 = 2 × 5, 12 = 2² × 3, 15 = 3 × 5는 모두 재료 안에 있어요. 9 = 3²인데 2² × 3 × 5에는 3이 하나뿐이에요.',
        alt:{q:'<b>2 × 3² × 7</b>을 나누어떨어지게 하지 <b>않는</b> 수는?',choices:['14','18','21','4'],ans:'4',
          why:{'14':'14를 소인수분해해 보세요. 그 재료가 2 × 3² × 7 안에 다 있나요?','18':'18을 소인수분해해 보세요. 그 재료가 2 × 3² × 7 안에 다 있나요?','21':'21을 소인수분해해 보세요. 그 재료가 2 × 3² × 7 안에 다 있나요?'},
          solve:'14 = 2 × 7, 18 = 2 × 3², 21 = 3 × 7은 모두 재료 안에 있어요. 4 = 2²인데 2 × 3² × 7에는 2가 하나뿐이에요.'}},
      {t:'check',q:'<b>2³ × 5²</b>은 6의 배수일까요?',choices:['맞아요','아니에요'],ans:'아니에요',
        why:{'맞아요':'6을 재료로 쪼개 보세요. 그 재료가 2³ × 5² 안에 모두 있나요?'},
        ok:'6을 재료로 쪼개서 2와 3이 모두 있는지 따져 봤어요.',solve:'6 = 2 × 3인데 2³ × 5²에는 3이 없어요. 그래서 6의 배수가 아니에요.',
        alt:{q:'<b>2 × 3 × 7</b>은 6의 배수일까요?',ans:'맞아요',why:{'아니에요':'6을 재료로 쪼개 보세요. 그 재료가 2 × 3 × 7 안에 모두 있나요?'},
          ok:'6을 재료로 쪼개서 2와 3이 모두 있는지 따져 봤어요.',solve:'2 × 3 × 7 = (2 × 3) × 7 = 6 × 7이라서 6의 배수예요.'}}
    ]},
    {q:'제곱인 수는 왜 지수가 짝수일까?',key:'제곱인 수 = 재료가 똑같이 <b>두 벌</b>. 그래서 지수가 모두 짝수예요. 홀수인 소인수가 있으면 하나 더 곱해 짝을 맞춰요.',steps:[
      {t:'predict',q:'6² = 36을 소인수분해하면 2와 3의 지수는 어떨까요?',choices:['둘 다 짝수','둘 다 홀수','하나는 짝수, 하나는 홀수'],after:{_:'6 × 6을 재료로 풀어서 확인해요.'}},
      {t:'say',html:'36 = 6 × 6 = (2 × 3) × (2 × 3). 같은 수를 두 번 곱하니 6의 재료가 <b>두 벌</b> 생겨요. 2도 두 번, 3도 두 번 → 36 = 2² × 3².',fig:()=>twoSets([2,3],'6')},
      {t:'say',html:'12²도 같아요. 12 = 2² × 3이니 12² = (2² × 3) × (2² × 3) = 2⁴ × 3². 어떤 수를 제곱하면 재료가 두 벌이 되니 지수는 늘 2배, 곧 <b>짝수</b>예요.',fig:()=>twoSets([2,2,3],'12')},
      {t:'say',html:'거꾸로, 지수가 모두 짝수면 재료를 똑같이 두 벌로 나눌 수 있어요. 지수가 홀수인 소인수가 있으면 두 벌로 똑같이 못 나눠요. 그 소인수를 하나 더 곱하면 짝이 맞아요.',fig:()=>lines(['2³ × 3²  → 2가 3개, 두 벌로 못 나눠요','× 2  → 2⁴ × 3² = (2² × 3)²'],[1])},
      {t:'check',q:'<b>2⁴ × 3²</b>을 똑같이 두 벌로 나누면, 한 벌은 얼마일까요?',type:'num',ans:12,
        why:{'144':'144는 두 벌을 합친 전체 값이에요. 한 벌만 구해요.','36':'3은 두 벌로 잘 나눴어요. 2가 4개일 때 한 벌에 몇 개씩인지 다시 봐요.','6':'한 벌에 2와 3이 몇 개씩 들어가는지 다시 세어요.',_:'재료를 두 벌로 나눌 때 한 벌에 소수가 몇 개씩 들어가는지 세어요.'},
        ok:'소수마다 개수를 반씩 나눠 한 벌을 찾았어요.',solve:'2⁴ × 3² = (2² × 3) × (2² × 3). 한 벌은 2² × 3 = 12, 그래서 144 = 12²이에요.',
        alt:{q:'<b>2² × 5²</b>을 똑같이 두 벌로 나누면, 한 벌은 얼마일까요?',ans:10,why:{'100':'100은 두 벌을 합친 전체 값이에요. 한 벌만 구해요.',_:'재료를 두 벌로 나눌 때 한 벌에 소수가 몇 개씩 들어가는지 세어요.'},
          solve:'2² × 5² = (2 × 5) × (2 × 5). 한 벌은 2 × 5 = 10, 그래서 100 = 10²이에요.'}},
      {t:'check',q:'<b>2³ × 5²</b>을 두 벌로 똑같이 나누려고 해요. 짝이 맞지 않는 소인수는?',choices:['2','5','2와 5','없어요'],ans:'2',
        why:{'5':'5는 2개라서 한 벌에 1개씩 나눌 수 있어요. 다른 소인수를 봐요.','2와 5':'5는 2개라서 한 벌에 1개씩 나눌 수 있어요.','없어요':'2가 몇 개인지 세어 봐요. 두 벌로 똑같이 나눌 수 있나요?'},
        ok:'소인수마다 개수가 짝수인지 하나씩 따져 봤어요.',solve:'2는 3개라서 두 벌로 똑같이 못 나눠요. 2를 하나 더 곱하면 2⁴ × 5² = (2² × 5)²이 돼요.',
        alt:{q:'<b>3² × 7</b>을 두 벌로 똑같이 나누려고 해요. 짝이 맞지 않는 소인수는?',choices:['3','7','3과 7','없어요'],ans:'7',
          why:{'3':'3은 2개라서 한 벌에 1개씩 나눌 수 있어요. 다른 소인수를 봐요.','3과 7':'3은 2개라서 한 벌에 1개씩 나눌 수 있어요.','없어요':'7이 몇 개인지 세어 봐요. 두 벌로 똑같이 나눌 수 있나요?'},
          solve:'7은 1개라서 두 벌로 똑같이 못 나눠요. 7을 하나 더 곱하면 3² × 7² = (3 × 7)²이 돼요.'}}
    ]}
  ]
});
})();
