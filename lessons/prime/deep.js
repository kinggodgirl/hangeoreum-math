/* [T143] 차시 prime — 📖 개념 자세히 배우기(#deep-prime). 화면은 js/09k-deep.js(HG_DEEP)가 그려요.
 * 마디 2개: 직사각형이 한 가지뿐인 수(타일을 줄 수대로 놓아 보기) · 거듭제곱은 왜 쓸까(64를 반씩 쪼개기, 2³과 2 × 3 견주기).
 * 생각의 줄기: 직사각형의 가로·세로 = 약수. 한 줄로만 놓이는 수 = 약수 2개 = 소수. 같은 수를 거듭 곱한 긴 식은 거듭제곱으로 짧게.
 * 글은 AI가 썼고 선생님 검토 전이에요. 숫자를 바꾸면 그림(fig) 숫자도 같이 바꿔요.
 */
(()=>{
'use strict';
const P=window.HG_LES._prime;
const {box,T_,INK,BL,BLs,HL,HLs,GY,MF,tilesSVG,eqSVG,nj}=P;

/* ── 그림 ── */
/** 타일 n개를 r줄로 놓기: 빈 자리는 빨간 점선 칸 */
function rowSVG(n,r){const c=Math.ceil(n/r),s=Math.min(24,Math.floor(260/Math.max(r,c))),W=c*s+12,H=r*s+12;let g='';
  for(let i=0;i<r;i++)for(let j=0;j<c;j++){const k=i*c+j,x=6+j*s,y=6+i*s;
    g+=k<n?`<rect x="${x}" y="${y}" width="${s-2}" height="${s-2}" rx="3" fill="${HLs}" stroke="${HL}" stroke-width="1.4"/>`
      :`<rect x="${x+1}" y="${y+1}" width="${s-4}" height="${s-4}" rx="3" fill="none" stroke="#c0392b" stroke-width="1.4" stroke-dasharray="3 3"/>`}
  return box(W,H,g,`타일 ${n}개를 ${r}줄로`,W)}
/** 약수 자리 두 칸: 소수는 두 칸이 다 차요 */
function slotsSVG(rows){const H=rows.length*52+8,W=300;let g='';
  rows.forEach(([n,ds],i)=>{const y=8+i*52;g+=T_(40,y+29,`${n}의 약수`,{s:15,c:INK});
    [0,1].forEach(k=>{const x=92+k*58,v=ds[k];g+=`<rect x="${x}" y="${y}" width="48" height="40" rx="9" fill="${v!=null?BLs:'#fff'}" stroke="${v!=null?BL:GY}" stroke-width="1.6"${v!=null?'':' stroke-dasharray="4 3"'}/>`+(v!=null?T_(x+24,y+27,v,{s:19,w:700,f:MF,c:BL}):'')});
    g+=T_(226,y+27,ds.length===2?'2칸 다 차요':'1칸이 비어요',{s:14,a:'start',c:ds.length===2?BL:'#c0392b',w:700})});
  return box(W,H,g,'약수 자리 두 칸',W)}
/** 한 모서리에 a개씩 놓인 정육면체(작은 정육면체 a³개) */
function cubeSVG(a){const s=22,cx=Math.cos(Math.PI/6)*s,sy=s/2,W=Math.ceil(2*a*cx)+16,H=Math.ceil(a*s+2*a*sy)+16,ox=W/2,oy=a*s+8;
  const pt=(x,y,z)=>[(ox+(x-y)*cx).toFixed(1),(oy+(x+y)*sy-z*s).toFixed(1)].join(',');
  const face=(ps,f)=>`<polygon points="${ps.map(p=>pt(...p)).join(' ')}" fill="${f}" stroke="${BL}" stroke-width="1.2" stroke-linejoin="round"/>`;
  const C=[];for(let z=0;z<a;z++)for(let x=0;x<a;x++)for(let y=0;y<a;y++)C.push([x,y,z]);
  C.sort((p,q)=>(p[0]+p[1]+p[2])-(q[0]+q[1]+q[2])||p[2]-q[2]);
  let g='';C.forEach(([x,y,z])=>{g+=face([[x,y,z+1],[x+1,y,z+1],[x+1,y+1,z+1],[x,y+1,z+1]],BLs)+face([[x+1,y,z],[x+1,y+1,z],[x+1,y+1,z+1],[x+1,y,z+1]],'#b9c9ec')+face([[x,y+1,z],[x+1,y+1,z],[x+1,y+1,z+1],[x,y+1,z+1]],'#9fb5e3')});
  return box(W,H,g,`한 모서리에 ${a}개씩, 작은 정육면체 ${a*a*a}개`,W)}
const capFig=(f,t)=>`<div style="text-align:center">${f}<div class="muted" style="font-size:var(--fs-14);margin-top:2px">${t}</div></div>`;
const pair=(a,b)=>`<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px 26px;align-items:flex-end">${a}${b}</div>`;
/** 거듭제곱 이름표: 밑 · 지수 */
function powLabSVG(b,e){const W=200,H=110;
  return box(W,H,T_(84,74,b,{s:54,w:700,f:MF})+T_(118,44,e,{s:30,w:700,f:MF,c:HL})
    +`<path d="M84 84 L84 96" stroke="${GY}" stroke-width="1.4"/><path d="M130 36 L150 22" stroke="${GY}" stroke-width="1.4"/>`
    +T_(84,108,'밑',{s:14,w:700})+T_(168,22,'지수',{s:14,w:700,c:HL}),`${b}의 ${e}제곱`,W)}

/* ── 직접 해 보기 ── */
/** 타일 12개 → 직사각형 세 가지 찾기, 이어서 7개 → 한 줄뿐 */
function playRows(slot,done){
  slot.innerHTML=`<div class="dp-fig" style="text-align:center"></div><div class="dp-read"></div><div class="dp-btns"></div><div class="dp-found"></div>`;
  const fig=slot.querySelector('.dp-fig'),read=slot.querySelector('.dp-read'),btns=slot.querySelector('.dp-btns'),found=slot.querySelector('.dp-found');
  let n=12,r=0;const got=new Set(),tried=new Set();
  const need=m=>{let k=0;for(let a=1;a*a<=m;a++)if(m%a===0)k++;return k};
  const show=()=>{
    btns.innerHTML=[1,2,3,4,5,6].map(k=>`<button type="button" class="chip${k===r?' on':''}" data-r="${k}">${k}줄</button>`).join('');
    btns.querySelectorAll('[data-r]').forEach((/** @type {any} */ b)=>b.onclick=()=>{r=+b.dataset.r;tried.add(r);put()});
    found.innerHTML=got.size?'찾은 직사각형: '+[...got].map(k=>`<span class="chip" style="cursor:default">${k}</span>`).join(''):'';
  };
  const put=()=>{const c=Math.ceil(n/r),ok=n%r===0;fig.innerHTML=rowSVG(n,r);
    if(ok){const a=Math.min(r,c),b=Math.max(r,c),key=`${a}줄 × ${b}칸`,turned=r>c;got.add(key);
      read.innerHTML=`<span class="dp-big">${r}줄 × ${c}칸</span> 빈틈없는 직사각형이에요.${turned?` (${c}줄 × ${r}칸을 돌린 모양이에요)`:''}`}
    else read.innerHTML=`${r}줄로 놓으면 빈 자리가 <b>${r*c-n}칸</b> 생겨요. 직사각형이 아니에요.`;
    show();
    if(n===12&&got.size>=need(12)){
      read.innerHTML+=`<br>12개로는 세 가지를 모두 찾았어요. 이번엔 타일 <b>7개</b>예요.`;
      btns.innerHTML=`<button type="button" class="btn primary">타일 7개로 해 보기 →</button>`;
      btns.querySelector('button').onclick=()=>{n=7;r=0;got.clear();tried.clear();fig.innerHTML='';read.innerHTML='타일 <b>7개</b>를 몇 줄로 놓을 수 있을까요?';show()};
      return}
    if(n===7&&got.size&&tried.size>=4){btns.innerHTML='';done('7개는 1줄 말고는 어떻게 놓아도 빈 자리가 생겼어요. 직사각형은 1줄 × 7칸 하나뿐이에요.')}
    else if(n===7&&got.size)read.innerHTML+=`<br><span class="muted">다른 줄 수도 더 놓아 봐요.</span>`};
  read.innerHTML='타일 <b>12개</b>를 몇 줄로 놓을지 골라 보세요.';show()}

/** 64를 반씩 쪼개 2만 남기기 → 짧게 쓰기 */
function playHalve(slot,done){
  slot.innerHTML=`<div class="dp-fig"></div><div class="dp-read"></div><div class="dp-btns"></div>`;
  const fig=slot.querySelector('.dp-fig'),read=slot.querySelector('.dp-read'),btns=slot.querySelector('.dp-btns');
  let k=0,m=64;
  const expr=()=>(k?Array(k).fill('2').join(' × ')+(m>1?' × '+m:''):'64');
  const show=()=>{fig.innerHTML=eqSVG(k?`64 = ${expr()}`:'64');
    if(m>2){read.innerHTML=k?nj(`<b>${m}</b>도 반으로 쪼갤 수 있어요.`):'단추를 눌러 반으로 쪼개요.';
      btns.innerHTML=`<button type="button" class="btn primary">${m} = 2 × ${m/2} 쪼개기</button>`;
      btns.querySelector('button').onclick=()=>{k++;m/=2;if(m===2){k++;m=1}show()};return}
    read.innerHTML=`2만 남았어요. 2를 <span class="dp-big">${k}</span>번 곱했어요. 식이 꽤 길지요?`;
    btns.innerHTML=`<button type="button" class="btn primary">짧게 써 보기 →</button>`;
    btns.querySelector('button').onclick=()=>{btns.innerHTML='';fig.innerHTML=eqSVG(`64 = ${expr()}`)+powLabSVG(2,6);
      read.innerHTML='2를 6번 곱한 긴 식을 <span class="dp-big">2⁶</span> 하나로 줄였어요.';done('같은 수를 여러 번 곱한 식은 짧게 쓸 수 있어요.')}};
  show()}

HG_DEEP.register('prime',{
  intro:'소수는 왜 따로 이름을 붙였을까요? 거듭제곱은 왜 쓸까요? 타일을 직접 놓아 보고 식을 직접 쪼개 보면서 까닭을 따라가 봐요. 마디마다 5분쯤 걸려요.',
  secs:[
    {q:'왜 어떤 수는 직사각형이 한 가지뿐일까?',key:'직사각형의 줄 수와 칸 수는 그 수의 약수예요. 한 줄로만 놓이는 수는 약수가 1과 자기 자신 <b>2개뿐</b>이라 <span class="kw">소수</span>예요. 1은 약수가 1개라 소수가 아니에요.',steps:[
      {t:'predict',q:'타일 12개와 타일 7개가 있어요. 빈틈없이 붙여서 만들 수 있는 직사각형은 어느 쪽이 더 여러 가지일까요?',choices:['12개 쪽','7개 쪽','똑같아요'],after:{_:'직접 놓아 보고 확인해요.'}},
      {t:'play',q:'타일을 몇 줄로 놓을지 골라 보세요. 빈 자리가 생기면 직사각형이 아니에요.',play:playRows},
      {t:'say',html:'12개는 1줄 × 12칸, 2줄 × 6칸, 3줄 × 4칸으로 세 가지, 7개는 1줄 × 7칸 하나뿐이었어요.',fig:()=>pair(capFig(tilesSVG(3,4),'12 = 3 × 4'),capFig(tilesSVG(1,7),'7 = 1 × 7'))},
      {t:'say',html:'줄 수와 칸 수는 모두 그 수의 약수예요. 12의 약수는 1, 2, 3, 4, 6, 12로 6개, 7의 약수는 1, 7로 <b>2개뿐</b>이에요. 약수가 1과 자기 자신 2개뿐인 수를 <span class="kw">소수</span>, 약수가 3개 이상인 수를 <span class="kw">합성수</span>라고 해요.'},
      {t:'say',html:'타일 1개는요? 1줄 × 1칸 하나뿐이지만 줄 수와 칸 수가 둘 다 1이라서 약수가 <b>1 하나</b>예요. 소수는 약수 자리 두 칸이 다 차야 하는데, 1은 한 칸만 차요. 그래서 1은 소수도 합성수도 아니에요.',fig:()=>slotsSVG([[7,[1,7]],[1,[1]]])},
      {t:'check',q:'<b>91</b>은 소수일까요? 91개 타일을 1줄이 아닌 직사각형으로 놓을 수 있는지 떠올려요.',choices:['소수예요','합성수예요'],ans:'합성수예요',
        why:{'소수예요':'91은 2, 3, 5로는 나누어떨어지지 않아요. 7줄로 놓아 보면 어떨까요?'},
        ok:'1줄이 아닌 직사각형이 있는지, 곧 1과 그 수 말고 다른 약수가 있는지 찾아봤어요.',solve:'91 = 7 × 13이라 7줄 × 13칸 직사각형이 돼요. 약수가 1, 7, 13, 91로 4개라 합성수예요.',
        alt:{q:'<b>51</b>은 소수일까요? 51개 타일을 1줄이 아닌 직사각형으로 놓을 수 있는지 떠올려요.',why:{'소수예요':'51은 2로는 나누어떨어지지 않아요. 3줄로 놓아 보면 어떨까요?'},
          solve:'51 = 3 × 17이라 3줄 × 17칸 직사각형이 돼요. 약수가 1, 3, 17, 51로 4개라 합성수예요.'}},
      {t:'check',q:'<b>2</b>는 짝수예요. 2는 소수일까요?',choices:['소수예요','소수가 아니에요'],ans:'소수예요',
        why:{'소수가 아니에요':'타일 2개로 만들 수 있는 직사각형을 모두 떠올려 봐요. 짝수인지는 따지지 않아요.'},
        ok:'짝수인지가 아니라 약수의 개수로 판단했어요.',solve:'2의 약수는 1, 2로 두 개뿐이에요. 1줄 × 2칸 하나뿐이라 소수예요. 짝수인 소수는 2 하나뿐이에요.',
        alt:{q:'짝수 2, 4, 6, 8, 10, … 중에서 소수는 모두 몇 개일까요?',type:'num',ans:1,suffix:'개',why:{_:'짝수는 모두 2줄로 놓을 수 있어요. 그래도 한 줄로만 놓이는 짝수가 있는지 찾아봐요.'},
          ok:'짝수마다 2줄로 놓을 수 있는지 따져 봤어요.',solve:'4, 6, 8, …은 2줄로도 놓여서 약수가 3개 이상이에요. 2는 2줄로 놓으면 1칸짜리라 1줄 × 2칸을 돌린 모양뿐이에요. 짝수인 소수는 2 하나예요.'}}
    ]},
    {q:'같은 수를 여러 번 곱하면 왜 거듭제곱으로 쓸까?',key:'같은 수를 여러 번 곱한 것은 <b>밑</b>과 <b>지수</b>로 짧게 써요. 2³은 2를 3번 <b>곱한</b> 8이고, 2 × 3 = 6과 달라요.',steps:[
      {t:'predict',q:'64를 계속 반으로 쪼개서 2만 남게 하면, 2를 몇 번 곱한 식이 될까요?',choices:['3번쯤','6번','32번'],after:{_:'직접 쪼개 보고 세어 봐요.'}},
      {t:'play',q:'단추를 눌러 64를 반으로 쪼개 보세요. 2만 남을 때까지 쪼개요.',play:playHalve},
      {t:'say',html:'2를 6번 곱한 것을 <b>2⁶</b>으로 써요. 같은 수를 여러 번 곱한 것을 <span class="kw">거듭제곱</span>, 곱한 수 2를 <span class="kw">밑</span>, 곱한 횟수 6을 <span class="kw">지수</span>라고 해요.'},
      {t:'say',html:'그런데 2³과 2 × 3은 달라요. 2 × 3은 2를 3번 <b>더한</b> 2 + 2 + 2, 곧 2줄 × 3칸 타일 6개예요. 2³은 2를 3번 <b>곱한</b> 2 × 2 × 2, 한 모서리에 2개씩 놓인 정육면체라서 작은 정육면체가 8개예요.',
        fig:()=>pair(capFig(tilesSVG(2,3),'2 × 3 = 2 + 2 + 2 = 6'),capFig(cubeSVG(2),'2³ = 2 × 2 × 2 = 8'))},
      {t:'check',q:'<b>3⁴</b>의 값은?',type:'num',ans:81,
        why:{'12':'3 × 4를 계산했어요. 작게 쓴 4는 곱하는 수가 아니라 곱한 횟수예요.','64':'밑과 지수를 바꿨어요. 여러 번 곱하는 수는 크게 쓴 3이에요.','7':'3과 4를 더했어요. 3을 몇 번 곱하는지 봐요.',_:'3을 몇 번 곱하는지 하나씩 적어 보고 계산해요.'},
        ok:'작게 쓴 4를 곱한 횟수로 읽고 차근차근 곱했어요.',solve:'3⁴ = 3 × 3 × 3 × 3 = 9 × 9 = 81',
        alt:{q:'<b>5³</b>의 값은?',ans:125,why:{'15':'5 × 3을 계산했어요. 작게 쓴 3은 곱하는 수가 아니라 곱한 횟수예요.','243':'밑과 지수를 바꿨어요. 여러 번 곱하는 수는 크게 쓴 5예요.','8':'5와 3을 더했어요. 5를 몇 번 곱하는지 봐요.',_:'5를 몇 번 곱하는지 하나씩 적어 보고 계산해요.'},
          ok:'작게 쓴 3을 곱한 횟수로 읽고 차근차근 곱했어요.',solve:'5³ = 5 × 5 × 5 = 25 × 5 = 125'}},
      {t:'check',q:'<b>2 × 2 × 2 × 5 × 5</b>를 거듭제곱으로 바르게 나타낸 것은?',choices:['2³ × 5²','2³ + 5²','6 × 10','2² × 5³'],ans:'2³ × 5²',
        why:{'2³ + 5²':'처음 식은 모두 곱하기예요. 더하기로 바꾸면 값이 달라져요.','6 × 10':'2를 3번 곱한 것은 2 × 3이 아니에요. 작게 쓰는 수를 떠올려요.','2² × 5³':'2와 5가 각각 몇 번 나오는지 다시 세어 봐요.'},
        ok:'같은 수끼리 모아 개수를 세고, 곱하기로 이었어요.',solve:'2를 3번, 5를 2번 곱했으니 2³ × 5²예요.',
        alt:{q:'<b>3 × 3 × 7 × 7 × 7</b>을 거듭제곱으로 바르게 나타낸 것은?',choices:['3² × 7³','3² + 7³','6 × 21','3³ × 7²'],ans:'3² × 7³',
          why:{'3² + 7³':'처음 식은 모두 곱하기예요. 더하기로 바꾸면 값이 달라져요.','6 × 21':'3을 2번 곱한 것은 3 × 2가 아니에요. 작게 쓰는 수를 떠올려요.','3³ × 7²':'3과 7이 각각 몇 번 나오는지 다시 세어 봐요.'},
          solve:'3을 2번, 7을 3번 곱했으니 3² × 7³이에요.'}}
    ]}
  ]
});
})();
