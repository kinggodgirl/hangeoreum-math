/* [T227] 순서쌍과 좌표(coord) 🌿 계단 문제 — 유형 1 수직선 위의 점 · 유형 2 좌표평면 위의 점
 * 틀은 js/02l-ladder.js(HG_LADDER): 목표 문제 → 직행 또는 ① 빈칸 예제 → ② 목표 꼴 새 숫자 → ③ 마지막 칸.
 * 선생님 2026-12-13(교육 상담 스레드에서 정함, 교과서 좌표 단원 확인):
 *   유형 1 목표 = 정수 눈금만 있는 수직선에 분수 · 소수인 점 나타내기(교과서 꼴), 마지막 칸 = 두 눈금 한가운데 점의 좌표 쓰기
 *   유형 2 목표 = 점의 좌표 (x, y) 쓰기, 마지막 칸 = 점 찍기. 계단 안에서는 꼴을 섞지 않아요(읽기 · 쓰기 · 찍기 번갈기는 마무리 · 복습에서만)
 *   유형 3(사분면과 축 위의 점)은 판단형이라 계단이 없어요.
 * 문제 글 · 힌트 말투는 AI가 썼고 선생님 검토 전이에요.
 * 내주는 것: window.HG_LES._coordLadder = { 1:{…}, 2:{…} }
 */
(()=>{
'use strict';
const G=window.HG_LES._graph,Q=window.HG_LES._coordQ;
if(!G||!Q)return;
const {INK,GY,gB,neg,owlPlane,pairTxt}=G,{wStep,pStep,plotTitle,box,mkEl}=Q;
const OK=(window.HG_UI&&window.HG_UI.C&&window.HG_UI.C.ok)||'#2e7d4f',ASK=(window.HG_UI&&window.HG_UI.C&&window.HG_UI.C.ask)||INK,HI=(window.HG_UI&&window.HG_UI.C&&window.HG_UI.C.hi)||'#ffe680';
const R_=seed=>mulberry((seed>>>0)+911);
const TRY_HINT='어렵다면 아래 [단계로 배우기]를 눌러도 좋아요.';
const bare=st=>{delete st.tag;return st};
/* [T227] 칸마다 쓰는 연산 · 뜻 꼬리표(선생님 2026-12-14, HG_STUCK): 막히면 그 칸 연산을 한 줄 권해요. 순서쌍 약속(앞이 x좌표)은 연산이 아니라 꼬리표 없음(🌱 구별하기로) */
const OP={sgn:{topic:'signed',nm:'정수와 부호'},frac:{topic:'fracbase',nm:'분수의 뜻'},dec:{topic:'fdconv',nm:'소수와 분수'}};
/* [T227] 선생님 2026-12-14: 빈칸 예제 맨 위에 그 유형의 '약속 한 줄'(주어진 줄, 답하는 줄 아님). 목표 문제 · 혼자 · 마지막 칸에는 없어요 */
const PROM1=[['📌','점의 좌표는 점 이름 뒤 괄호 안에 써요. A(−2)'],['📌','0의 오른쪽은 양수, 왼쪽은 음수예요.']];
const PROM2=[['📌','순서쌍 (x, y)는 앞이 가로(x좌표), 뒤가 세로(y좌표)예요.']];
const tag=(steps,ops)=>{ops.forEach((o,i)=>{if(o&&steps[i])steps[i].op=o});return steps};

/* ───── 유형 2 · 좌표평면 위의 점: 목표 = (x, y) 쓰기, 마지막 칸 = 점 찍기 ───── */
const nz=r=>(1+Math.floor(r()*3))*(r()<0.5?-1:1);
/** 두 좌표의 크기가 다른 점(x와 y를 바꿔 쓰면 틀린 것이 드러나게). zero면 한 좌표가 0, mixed면 부호가 서로 달라요 */
function pt(seed,how){const r=R_(seed);let x=nz(r),y=nz(r);while(Math.abs(x)===Math.abs(y))y=nz(r);
  if(how==='zero'){if(seed%2)x=0;else y=0}
  if(how==='mixed'&&x*y>0)y=-y;
  return[x,y]}
const figP=(x,y)=>({svg:()=>box(owlPlane({nums:1,pts:[{x,y,lab:'P'}]}))});
const W_TITLE='좌표평면 위의 점 P의 좌표를 구하시오.';
const rdWhy=(x,y)=>`P에서 x축(가로선)으로 똑바로 내려다본 눈금이 x좌표 <b>${neg(x)}</b>, y축(세로선)으로 똑바로 옆을 본 눈금이 y좌표 <b>${neg(y)}</b>예요.`;
const c2Goal=seed=>{const [x,y]=pt(seed),st=sgnWrong(bare(wStep(x,y)));st.hint=TRY_HINT;
  return{ptype:'coord:read',screenOnly:1,title:W_TITLE,fig:figP(x,y),steps:[st]}};
const sgnWrong=st=>{st.op=OP.sgn;st.wop=s=>s.wsign?OP.sgn:null;return st};   /* 부호만 틀렸을 때만 연산 탓(x · y를 바꿔 쓴 것은 순서쌍 약속) */
const c2S2=how=>seed=>{const [x,y]=pt(seed+5,how),st=sgnWrong(wStep(x,y));
  return{ptype:'coord:read',screenOnly:1,title:W_TITLE,fig:figP(x,y),calc:{topic:'signed',explain:rdWhy(x,y)},steps:[st]}};
function c2Ex(seed){const [x,y]=pt(seed+2);
  return{ptype:'coord:read',exForm:true,title:W_TITLE,fig:figP(x,y),calc:{topic:'signed',explain:rdWhy(x,y)},steps:HG_LADDER.exParts(seed,[
    {rows:PROM2,ask:['①','순서쌍 P(□, □)에서 <b>앞</b>에 쓰는 것은?'],right:'x좌표',wrong:['y좌표','더 큰 수'],
      hint:'순서쌍은 가로 먼저, 세로 나중이에요.',ok:'앞이 x좌표, 뒤가 y좌표예요.'},
    {rows:[['②','x좌표는 P에서 <b>x축</b>으로 똑바로 내려다본 눈금']],ask:['③','점 P의 x좌표는?'],right:neg(x),wrong:[neg(y),neg(-x)],
      hint:'P에서 가로선(x축)까지 똑바로 가서 닿은 눈금을 읽어요.',ok:`P(<b>${neg(x)}</b>, □)`}],
    {rows:[['④',`P(<b>${neg(x)}</b>, □)`]],ask:['⑤','□에 알맞은 y좌표는?'],type:'sn',ans:y,ansText:neg(y),hint:'P에서 세로선(y축)까지 똑바로 옆으로 가서 닿은 눈금을 읽어요.',ok:`점 P의 좌표는 P${pairTxt(x,y)}`}).map((st,i)=>i?Object.assign(st,{op:OP.sgn}):st)}}
const c2Rev=seed=>{const [x,y]=pt(seed+9,'mixed'),st=bare(pStep(x,y));
  return{ptype:'coord:read',screenOnly:1,title:plotTitle(x,y),fig:null,steps:[st]}};
const c2Mix=seed=>{const P=GEN.coordRW(seed);P.steps.forEach(bare);return P};

/* ───── 유형 1 · 수직선 위의 점: 정수 눈금만 있는 수직선(−2 ~ 2)에 분수 · 소수인 점 나타내기 ───── */
const FL={W:320,H:104,cx:160,y0:56,u:62};
const fx=v=>Math.round((FL.cx+v*FL.u)*10)/10;
const frac=(n,d)=>`<span class="frs"><span>${n}</span><span>${d}</span></span>`;
/** 수직선 그림. o.pts=[[값, 이름]] 잉크 점 · o.sel 지금 찍은 자리(주황) · o.minor 눈금 한 칸을 나눈 수(옅은 작은 눈금) · o.band 아래에 펴 보인 칸(노랑) · o.right 틀린 뒤 보여 주는 바른 자리(초록) */
function fline(o){o=o||{};const {W,H,y0}=FL;
  let s=`<rect width="${W}" height="${H}" fill="#fff" fill-opacity="0"/>`+(o.band!=null?`<rect x="${fx(o.band)}" y="${y0-11}" width="${FL.u}" height="22" rx="4" fill="${HI}"/>`:'')+`<line x1="${fx(-2)-20}" y1="${y0}" x2="${fx(2)+16}" y2="${y0}" stroke="${INK}" stroke-width="2"/>`+
    `<polygon points="${fx(2)+22},${y0} ${fx(2)+12},${y0-5} ${fx(2)+12},${y0+5}" fill="${INK}"/>`;
  if(o.minor)for(let k=-2*o.minor+1;k<2*o.minor;k++)if(k%o.minor)s+=`<line x1="${fx(k/o.minor)}" y1="${y0-4}" x2="${fx(k/o.minor)}" y2="${y0+4}" stroke="${GY}" stroke-width="1.2"/>`;
  for(let v=-2;v<=2;v++)s+=`<line x1="${fx(v)}" y1="${y0-7}" x2="${fx(v)}" y2="${y0+7}" stroke="${INK}" stroke-width="${v?1.4:2.2}"/><text x="${fx(v)}" y="${y0+27}" text-anchor="middle" font-size="${v?14:16}" font-weight="${v?400:700}" fill="${INK}">${neg(v)}</text>`;
  (o.pts||[]).forEach(([v,lab])=>{s+=`<circle cx="${fx(v)}" cy="${y0}" r="6" fill="${INK}"/><text x="${fx(v)}" y="${y0-14}" text-anchor="middle" font-size="15" font-weight="700" font-style="italic" fill="${INK}">${lab}</text>`});
  if(o.right!=null)s+=`<circle cx="${fx(o.right)}" cy="${y0}" r="7" fill="${OK}"/><text x="${fx(o.right)}" y="${y0-14}" text-anchor="middle" font-size="15" font-weight="700" font-style="italic" fill="${OK}">A</text>`;
  if(o.sel!=null&&o.right!=null&&o.sel!==o.right)s+=`<circle cx="${fx(o.sel)}" cy="${y0}" r="7" fill="${ASK}"/>`;
  else if(o.sel!=null)s+=`<circle cx="${fx(o.sel)}" cy="${y0}" r="7" fill="${ASK}"/><text x="${fx(o.sel)}" y="${y0-14}" text-anchor="middle" font-size="15" font-weight="700" font-style="italic" fill="${ASK}">A</text>`;
  return gB(W,H,s,'수직선')}
/** 값 고르기: 4등분 자리 k/4(정수 아님, −2 ~ 2 사이). 절반 자리는 분수 또는 소수, 4등분 자리는 분수로 보여 줘요 */
const KS=[1,2,3,5,6,7];
function fv(seed,sign,fracOnly){const r=R_(seed),k=pick(r,KS)*(sign||(r()<0.5?-1:1)),half=k%2===0,dec=half&&!fracOnly&&seed%2===0;
  const a=Math.abs(k),n=half?a/2:a,d=half?2:4,v=k/4,sg=k<0?'−':'';
  return{v,n,d,dec,lo:Math.floor(v),hi:Math.floor(v)+1,
    html:dec?sg+String(a/4):sg+frac(n,d),txt:dec?sg+String(a/4):`${sg}${n}/${d}`,dir:k<0?'왼쪽':'오른쪽'}}
const between=F=>`${neg(F.lo)}, ${neg(F.hi)} 두 눈금 사이`;
const nlWhy=F=>F.dec?`${F.txt}는 ${between(F)}에 있어요. 0.5는 눈금 한 칸의 절반이에요.`
  :`분모가 ${F.d}이니 눈금 한 칸을 똑같이 ${F.d}칸으로 나눠요. 0에서 ${F.dir}으로 작은 칸 <b>${F.n}</b>칸 간 곳이에요.`;
/** 점 찍기 칸 — 선생님 2026-12-14(교육 상담 스레드로 전해 받음) '학생이 고르면 앱이 그려 줌':
 *  수직선 밑 얇은 줄 '한 칸 나누기 [2] [3] [4] [5]'에서 고르면 작은 눈금이 그려지고, 점은 그 눈금과 정수 눈금에만 놓여요(안 고르면 정수 눈금만).
 *  누르는 곳 40px(휴대폰에서 4등분 한 칸은 15px쯤) → 큰 수직선에서 누른 칸을 아래에 크게 펴 보여요(양 끝 정수 이름 그대로).
 *  채점은 값으로(2.5는 [2]든 [4]든 맞아요). 고른 나눔은 DB.coord.nlDiv에 남겨요 {n 확인 수, mix 분자 · 분모 혼동 수, last:[고른 수, 분모]} */
const DIVS=[2,3,4,5];
/** 펴 보인 칸: lo ~ lo+1 한 칸을 크게. 작은 눈금 div칸, 양 끝 정수 이름 */
const ZW=320,ZH=76,ZL=34,ZR=286,zx=(t)=>Math.round((ZL+(ZR-ZL)*t)*10)/10;
function zline(lo,div,sel){const y0=34;
  let s=`<rect width="${ZW}" height="${ZH}" fill="#fff" fill-opacity="0"/><line x1="${zx(0)-14}" y1="${y0}" x2="${zx(1)+14}" y2="${y0}" stroke="${INK}" stroke-width="2"/>`;
  for(let k=1;k<div;k++)s+=`<line x1="${zx(k/div)}" y1="${y0-7}" x2="${zx(k/div)}" y2="${y0+7}" stroke="${GY}" stroke-width="1.6"/>`;
  [0,1].forEach(t=>{s+=`<line x1="${zx(t)}" y1="${y0-10}" x2="${zx(t)}" y2="${y0+10}" stroke="${INK}" stroke-width="2"/><text x="${zx(t)}" y="${y0+30}" text-anchor="middle" font-size="15" fill="${INK}">${neg(lo+t)}</text>`});
  if(sel!=null&&sel>=lo-1e-9&&sel<=lo+1+1e-9)s+=`<circle cx="${zx(sel-lo)}" cy="${y0}" r="8" fill="${ASK}"/>`;
  return gB(ZW,ZH,s,'펴 보인 한 칸')}
const svgX=(svg,e)=>{try{const m=svg.getScreenCTM().inverse(),p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(m).x}catch(er){return null}};
function nlRec(div,F,mix){try{const p=DB.coord;if(!p)return;const r=p.nlDiv||(p.nlDiv={n:0,mix:0});r.n++;if(mix)r.mix++;r.last=[div||1,F.d]}catch(e){}}
/** 분자 · 분모 혼동: 분모가 아니라 분자만큼 나눴어요(−5/4에 [5]) */
const nlMix=(F,div)=>!F.dec&&div===F.n&&F.n!==F.d;
/** 틀렸을 때 까닭 한 줄(화면 없음). sel 찍은 값 · div 고른 나눔(0 = 안 고름) */
function nlMiss(F,sel,div){return Math.abs(sel+F.v)<1e-9?'방향을 다시 봐요. −가 붙은 수는 0의 왼쪽, 붙지 않은 수는 0의 오른쪽이에요.'
    :nlMix(F,div)?`한 칸을 몇 칸으로 나눌지는 분모 <b>${F.d}</b>가 알려 줘요. 분자 ${F.n}은 작은 칸을 몇 칸 갈지예요.`
    :!(sel>F.lo&&sel<F.hi)?'점 A는 어느 두 눈금 사이에 있을까요? 0에서 얼마나 떨어진 수인지 봐요.'
    :!div?'한 칸을 몇 칸으로 나눌지 먼저 골라 봐요.'
    :Math.abs(F.v*div-Math.round(F.v*div))>1e-9?`분모가 ${F.d}예요. 한 칸을 몇 칸으로 나눠야 A 자리에 눈금이 생길까요?`
    :F.dec?'0.5는 눈금 한 칸의 절반이에요. 두 눈금의 한가운데를 찍어요.':`분모가 ${F.d}예요. 작은 칸을 몇 칸 가야 할까요?`}
/** 틀린 자리가 어떤 연산 탓인지(HG_STUCK): 방향 · 두 눈금 사이 = 수직선의 음수, 그 밖 = 분수의 뜻(소수 문제는 소수와 분수) */
function nlOp(F,sel,div){return Math.abs(sel+F.v)<1e-9||!(sel>F.lo&&sel<F.hi)?OP.sgn:F.dec?OP.dec:OP.frac}
function nlStep(F,hint){const st={q:'몇 칸으로 나눌지 고르고, A를 찍어요.',type:'sn',ans:F.v,ansText:`A(${F.txt})`,hint:hint||TRY_HINT,ok:nlWhy(F),chk:v=>Math.abs(Number(v)-F.v)<1e-9,once:true,op:F.dec?OP.dec:OP.frac};
  const mixOf=div=>nlMix(F,div),why=(sel,div)=>nlMiss(F,sel,div);
  st.ui=onTry=>{const w=mkEl(`<div class="cd-plot"><div class="cd-plot-f figbox"></div><div class="cd-div"><span>한 칸 나누기</span>${DIVS.map(d=>`<button type="button" class="cd-dv" data-d="${d}">${d}</button>`).join('')}</div><div class="cd-zoom" hidden></div><button type="button" class="btn primary" disabled>확인</button></div>`);
    const f=/** @type {any} */(w.querySelector('.cd-plot-f')),z=/** @type {any} */(w.querySelector('.cd-zoom')),ok=/** @type {any} */(w.lastChild);if(!f||!z||!ok)return w;   /* 화면 없는 검사 환경 */
    let sel=null,div=0,lo=null;
    const grid=()=>div||1,snap=v=>Math.max(-2,Math.min(2,Math.round(v*grid())/grid()));
    const setSel=v=>{sel=v;ok.disabled=false;paint()};
    const paint=()=>{f.innerHTML=fline({sel,minor:div||0,band:div&&lo!=null?lo:null});
      w.querySelectorAll('.cd-dv').forEach(b=>b.classList.toggle('on',Number(/** @type {any} */(b).dataset.d)===div));
      const svg=f.querySelector('svg');if(svg){svg.style.cursor='pointer';svg.style.touchAction='manipulation';
        svg.addEventListener('click',e=>{const u=svgX(svg,e);if(u==null)return;const v=(u-FL.cx)/FL.u;
          if(div){lo=Math.max(-2,Math.min(1,Math.floor(v)))}setSel(snap(v))})}
      z.hidden=!(div&&lo!=null);if(z.hidden){z.innerHTML='';return}
      z.innerHTML=zline(lo,div,sel);const zs=z.querySelector('svg');if(zs){zs.style.cursor='pointer';zs.style.touchAction='manipulation';
        zs.addEventListener('click',e=>{const u=svgX(zs,e);if(u==null)return;const t=Math.max(0,Math.min(1,(u-ZL)/(ZR-ZL)));setSel(lo+Math.round(t*div)/div)})}};
    w.querySelectorAll('.cd-dv').forEach(b=>{/** @type {any} */(b).onclick=()=>{const d=Number(/** @type {any} */(b).dataset.d);div=div===d?0:d;
      if(sel!=null&&Math.abs(sel*grid()-Math.round(sel*grid()))>1e-9){sel=null;ok.disabled=true}
      if(div&&lo==null&&sel!=null)lo=Math.max(-2,Math.min(1,Math.floor(sel)));paint()}});
    /* 상담 스레드 2026-12-14: 찍기는 자리가 몇 개뿐이라 고르기와 같아요 → 틀리면 다시 찍지 않고 바른 자리(초록) + 까닭 한 줄 → 다음 */
    st.reveal=()=>{f.innerHTML=fline({sel,minor:F.d,right:F.v});z.hidden=true;z.innerHTML='';ok.style.display='none';w.querySelectorAll('.cd-dv').forEach(b=>{/** @type {any} */(b).disabled=true})};
    ok.onclick=()=>{if(sel==null)return;const good=st.chk(sel);nlRec(div,F,!good&&mixOf(div));if(!good){st.hint=why(sel,div);st.wop=()=>nlOp(F,sel,div)}onTry(String(sel))};
    paint();return w};
  return st}
const nlTitle=F=>`다음 점을 수직선 위에 나타내시오. &nbsp; <b>A(${F.html})</b>`;
const nlCalc=F=>({topic:F.dec?'fdconv':'fracbase',explain:nlWhy(F)});
const c1Goal=seed=>{const F=fv(seed);return{ptype:'coord:numline',screenOnly:1,title:nlTitle(F),fig:null,steps:[nlStep(F)]}};
const c1S2=sign=>seed=>{const F=fv(seed+4,sign);
  return{ptype:'coord:numline',screenOnly:1,title:nlTitle(F),fig:null,calc:nlCalc(F),steps:[nlStep(F,sign<0?'−가 붙었으니 0의 왼쪽이에요. 어느 두 눈금 사이인지 먼저 찾아요.':'어느 두 눈금 사이인지 먼저 찾고, 그 한 칸을 똑같이 나눠요.')]}};
function c1Ex(seed){const F=fv(seed+2,0,true),far=F.v>0?(F.lo>=1?-1:1):(F.hi<=-1?1:-1);
  const rng=(a,b)=>`${neg(a)}, ${neg(b)} 사이`;
  return{ptype:'coord:numline',exForm:true,title:nlTitle(F),fig:{step:true,svg:(vis,cur)=>box(fline(cur>=2?{minor:F.d}:{}))},calc:nlCalc(F),steps:tag(HG_LADDER.exParts(seed,[
    {rows:PROM1,ask:['①','점 A는 어느 두 눈금 사이에 있을까요?'],right:rng(F.lo,F.hi),wrong:[rng(-F.hi,-F.lo),rng(F.lo+far,F.hi+far)],
      hint:F.v<0?'−가 붙은 수는 0의 왼쪽에 있어요. 0에서 얼마나 떨어졌는지 봐요.':'양수는 0의 오른쪽에 있어요. 0에서 얼마나 떨어졌는지 봐요.'},
    {rows:[['②',`분모가 <b>${F.d}</b>`]],ask:['③','눈금 한 칸을 똑같이 몇 칸으로 나눌까요?'],right:`${F.d}칸`,wrong:[`${F.n}칸`,'3칸',F.d===4?'2칸':'4칸'],
      hint:'분모는 1을 몇으로 똑같이 나눴는지 알려 줘요.',ok:`한 칸을 ${F.d}칸으로 나눈 작은 눈금을 그렸어요.`}],
    {ask:['④',`0에서 ${F.dir}으로 작은 칸 □칸 가면 점 A예요.`],ans:F.n,hint:'분자가 몇 칸을 가는지 알려 줘요.',ok:`0에서 ${F.dir}으로 작은 칸 ${F.n}칸 간 곳이 A(${F.txt})`}),[OP.sgn,OP.frac,OP.frac])}}
/* 마지막 칸: 그림만 보고 두 눈금 한가운데 점의 좌표를 써요(소수 · 분수 모두 맞아요) */
function c1Rev(seed){const r=R_(seed+7),lo=pick(r,[-2,-1,0,1]),v=lo+0.5,sg=v<0?'−':'',a=Math.abs(v);
  return{ptype:'coord:numline',title:'수직선 위의 점 A는 두 눈금의 <b>한가운데</b>에 있어요. 점 A의 좌표를 구하시오.',fig:{svg:()=>box(fline({pts:[[v,'A']]}))},finalQ:'점 A의 좌표는?',steps:[
    {q:'점 A의 좌표는 얼마인가요?',type:'sn',ans:v,ansText:sg+String(a),hint:'A는 어느 두 눈금 사이에 있나요? 한가운데는 한 칸의 절반(0.5)만큼 더 간 곳이에요.',ok:`${neg(lo)}, ${neg(lo+1)} 두 눈금의 한가운데라서 ${sg}${a}예요. 분수로는 ${sg}${a*2}/2`}]}}

window.HG_LES._coordNL={fv,nlMix,nlMiss,nlOp,DIVS,OP};   /* 검사용(tests/checks/T227-coord-div.mjs) */
window.HG_LES._coordLadder={
  1:{goal:c1Goal,ex:c1Ex,s2:[c1S2(1),c1S2(-1)],rev:c1Rev,revName:'좌표 쓰기',revShort:'쓰기',stuck:1,scene:0},
  2:{goal:c2Goal,ex:c2Ex,s2:[c2S2(''),c2S2('zero')],rev:c2Rev,mix:c2Mix,revName:'점 찍기',revShort:'찍기',stuck:1,scene:1}
};
})();
