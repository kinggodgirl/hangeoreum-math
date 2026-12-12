/* [T133] Ⅲ 문자와 식 — 임시판. 단원 두 개(문자의 사용과 식 'expr' · 일차방정식 'leq')의 등록 · 문제 생성기.
   차시 글(장면 · 따라 풀기 · 예제 · 복합)은 lessons/_expr/content.js. 공용 도구는 js/06k-temp-kit.js(HG_TEMP).
   글 · 숫자는 AI가 썼고 선생님 검토 전이에요. */
(()=>{
'use strict';
const K=window.HG_TEMP,{njP,choices,sg,lin,eqSVG,fig,ng,pr}=K;

K.unit('expr',{name:'문자의 사용과 식',ch:'문자의 사용과 식',sub:'1학년 1학기 · Ⅲ단원',start:'문자의 사용과 식 시작하기'},[
  {id:'xvar',title:'문자의 사용과 식의 값',sub:'문자로 식 세우기 · 곱셈 기호 생략 · 수를 넣어 값 구하기',tb:'01 문자의 사용과 식'},
  {id:'xlin',title:'일차식과 수의 곱셈, 나눗셈',sub:'항 · 계수 · 차수 · 분배법칙',tb:'02 일차식의 계산'},
  {id:'xadd',title:'일차식의 덧셈과 뺄셈',sub:'동류항끼리 모으기 · 괄호 풀기',tb:'02 일차식의 계산'}]);
K.unit('leq',{name:'일차방정식',ch:'일차방정식',sub:'1학년 1학기 · Ⅲ단원',start:'일차방정식 시작하기'},[
  {id:'eqsol',title:'방정식과 그 해',sub:'참이 되게 하는 x의 값 · 항등식',tb:'03 일차방정식'},
  {id:'eqpr',title:'등식의 성질',sub:'양쪽에 똑같이 하면 등식은 그대로',tb:'03 일차방정식'},
  {id:'lsolve',title:'일차방정식의 풀이',sub:'이항 · 괄호가 있는 방정식',tb:'03 일차방정식'},
  {id:'lword',title:'일차방정식의 활용',sub:'구하는 것을 x로 · 식 세우기 · 답 확인',tb:'04 일차방정식의 활용'}]);

const R=seed=>mulberry(seed>>>0),nz=(r,a,b)=>{let v=0;while(!v)v=ri(r,a,b);return v};

/* ── 문자의 사용과 식의 값(xvar) ── */
const WORD=[
  r=>{const p=pick(r,[300,500,700,800,1200]);return{t:`한 자루에 <b>${p}원</b>인 연필 <b>x자루</b>의 값`,u:'원',ok:`${p}x`,wr:[`${p} + x`,`x + ${p}x`,`${p} − x`],why:`(한 자루 값) × (자루 수) = ${p} × x = ${p}x`}},
  r=>{const b=ri(r,3,9);return{t:`가로가 <b>x cm</b>, 세로가 <b>${b} cm</b>인 직사각형의 둘레`,u:'cm',ok:`2(x + ${b})`,wr:[`2x + ${b}`,`x + ${b}`,`${b}x`],why:`둘레 = (가로 + 세로) × 2 = 2(x + ${b})`}},
  r=>{const v=pick(r,[4,5,60,80]);return{t:`시속 <b>${v} km</b>로 <b>x시간</b> 동안 간 거리`,u:'km',ok:`${v}x`,wr:[`${v} + x`,`x − ${v}`,`${v}x + x`],why:`거리 = 속력 × 시간 = ${v} × x = ${v}x`}},
  r=>{const k=ri(r,2,6),m=ri(r,1,9);return{t:`x의 <b>${k}배</b>보다 <b>${m}</b>만큼 작은 수`,u:'',ok:`${k}x − ${m}`,wr:[`${k}(x − ${m})`,`${m} − ${k}x`,`${k}x + ${m}`],why:`x의 ${k}배는 ${k}x, 그보다 ${m} 작으면 ${k}x − ${m}`}},
  ()=>({t:'십의 자리 숫자가 <b>a</b>, 일의 자리 숫자가 <b>b</b>인 두 자리 자연수',u:'',ok:'10a + b',wr:['ab','a + b','10b + a'],why:'십의 자리 숫자는 10이 a개, 일의 자리 숫자는 1이 b개라서 10a + b'})];
GEN.xvarWord=seed=>{const r=R(seed),w=pick(r,WORD)(r);
  return njP({ptype:'xvar:t1',title:`다음을 문자를 사용한 식으로 나타내시오.<br>${w.t}`,fig:null,finalQ:'알맞은 식은?',steps:[
    {tag:'식으로 나타내기',q:'알맞은 식은?'+(w.u?` (단위 ${w.u})`:''),type:'choice',choices:choices(w.ok,w.wr,seed),ans:w.ok,hint:'말을 그대로 따라가며 수 대신 문자를 넣어 봐요.',ok:w.why}]})};
const OMIT=[
  {e:'a × 3 × b',ok:'3ab',wr:['a3b','3 + ab','ab3'],why:'수를 문자 앞에, 문자는 알파벳 순서로 써요.'},
  {e:'x × x × 4',ok:'4x²',wr:['4x2','8x','x²4'],why:'같은 문자의 곱은 거듭제곱으로: x × x = x²'},
  {e:'y × (−1)',ok:'−y',wr:['−1y','y − 1','y1'],why:'1이나 −1과 문자의 곱에서는 1을 생략해요.'},
  {e:'(a + b) × 2',ok:'2(a + b)',wr:['2a + b','(a + b)2','2ab'],why:'괄호 앞에 수를 써요. 괄호는 그대로 둬요.'},
  {e:'0.1 × x',ok:'0.1x',wr:['0.x','x0.1','0.1 + x'],why:'0.1의 1은 생략하지 않아요.'},
  {e:'b × a × a × 5',ok:'5a²b',wr:['5ba²','a²5b','10ab'],why:'수를 앞에, 문자는 알파벳 순서, 같은 문자는 거듭제곱'},
  {e:'x × (−3) × y',ok:'−3xy',wr:['x − 3y','−3x + y','xy − 3'],why:'수 −3을 앞에 쓰고 문자를 차례로 써요.'}];
GEN.xvarOmit=seed=>{const r=R(seed+3),o=pick(r,OMIT);
  return njP({ptype:'xvar:t2',title:`<b>${o.e}</b>를 곱셈 기호 ×를 생략하여 나타내시오.`,fig:null,finalQ:'× 를 생략한 식은?',steps:[
    {tag:'곱셈 기호 생략',q:'× 를 생략한 식은?',type:'choice',choices:choices(o.ok,o.wr,seed),ans:o.ok,hint:'수는 문자 앞에, 문자는 알파벳 순서로, 같은 문자의 곱은 거듭제곱으로 써요.',ok:o.why}]})};
GEN.xvarVal=seed=>{const r=R(seed+5),sq=seed%3===2;
  if(sq){const x=nz(r,-4,4),b=nz(r,-5,5),v=x*x+b*x;
    return njP({ptype:'xvar:t3',title:`<b>x = ${sg(x)}</b>일 때, <b>x² ${b<0?'− '+(-b):'+ '+b}x</b>의 값을 구하시오.`,fig:fig(()=>eqSVG([`x² ${b<0?'− '+(-b):'+ '+b}x`,`~x = ${sg(x)}`])),finalQ:'식의 값은?',steps:[
      {tag:'x² 의 값',q:`x = ${sg(x)}일 때 x²의 값은?`,type:'sn',ans:x*x,hint:x<0?`(${ng(x)}) × (${ng(x)}), 음수끼리 곱하면 양수예요.`:`${x} × ${x}`},
      {tag:'식의 값',q:'식의 값은?',type:'sn',ans:v,hint:`${x*x} ${b*x<0?'− '+(-b*x):'+ '+b*x}을 계산해요.`,ok:`(${sg(x)})² ${b<0?'− '+(-b):'+ '+b} × (${sg(x)}) = ${x*x} ${b*x<0?'− '+(-b*x):'+ '+b*x} = ${v}`}]})}
  const a=nz(r,-6,6),b=nz(r,-9,9),x=nz(r,-5,5),v=a*x+b;
  return njP({ptype:'xvar:t3',title:`<b>x = ${sg(x)}</b>일 때, <b>${lin(a,b)}</b>의 값을 구하시오.`,fig:fig(()=>eqSVG([lin(a,b),`~x = ${sg(x)}`])),finalQ:'식의 값은?',steps:[
    {tag:'괄호를 쳐서 넣기',q:`${a}x에 x = ${sg(x)}을 넣은 ${a} × (${sg(x)})의 값은?`,type:'sn',ans:a*x,hint:'음수를 넣을 땐 괄호를 쳐요. 부호가 다르면 곱은 음수예요.'},
    {tag:'식의 값',q:'식의 값은?',type:'sn',ans:v,hint:`${a*x} ${b<0?'− '+(-b):'+ '+b}을 계산해요.`,ok:`${a} × (${sg(x)}) ${b<0?'− '+(-b):'+ '+b} = ${v}`}]})};

/* ── 일차식과 수의 곱셈, 나눗셈(xlin) ── */
GEN.xlinTerm=seed=>{const r=R(seed+7),a=nz(r,-5,5),b=nz(r,-9,9),c=nz(r,-9,9),k=seed%4;
  const poly=`${a===1?'':a===-1?'−':sg(a).replace(' ','')}x² ${b<0?'− '+(-b):'+ '+b}x ${c<0?'− '+(-c):'+ '+c}`.replace(/([−+] )1x/,'$1x');
  const Q=[[`x의 계수`,b,'x 앞에 곱해진 수를 부호까지 읽어요.','를','는'],['상수항',c,'문자 없이 수만 있는 항을 부호까지 읽어요.','을','은'],['x²의 계수',a,'x² 앞에 곱해진 수를 부호까지 읽어요.','를','는'],['다항식의 차수',2,'차수가 가장 큰 항의 차수예요.','를','는']][k];
  return njP({ptype:'xlin:t1',title:`다항식 <b>${poly}</b>에서 <b>${Q[0]}</b>${Q[3]} 구하시오.`,fig:null,finalQ:`${Q[0]}${Q[4]}?`,steps:[
    {tag:String(Q[0]),q:`${Q[0]}${Q[4]}?`,type:'sn',ans:Q[1],hint:Q[2],ok:`${poly}에서 ${Q[0]}: ${Q[1]}`}]})};
GEN.xlinMul=seed=>{const r=R(seed+9),div=seed%2===1;
  if(div){const k=pick(r,[2,3,4,5]),a=nz(r,-4,4)*k,b=nz(r,-5,5)*k,ok=lin(a/k,b/k);
    return njP({ptype:'xlin:t2',title:`<b>(${lin(a,b)}) ÷ ${k}</b>를 계산하시오.`,fig:null,finalQ:'계산한 식은?',steps:[
      {tag:'x의 항 나누기',q:`(${lin(a,0)}) ÷ ${k}는?`,type:'choice',choices:choices(lin(a/k,0),[lin(a*k,0),lin(a-k,0)],seed),ans:lin(a/k,0),hint:`${ng(a)} ÷ ${k}를 계산해요.`},
      {tag:'계산한 식',q:'계산한 식은?',type:'choice',choices:choices(ok,[lin(a/k,b),lin(a/k,-b/k),lin(a*k,b*k)],seed+1),ans:ok,hint:'상수항도 나눠야 해요.',ok:`(${lin(a,b)}) ÷ ${k} = ${ok}`}]})}
  const k=nz(r,-5,5),a=nz(r,-4,4),b=nz(r,-6,6),ok=lin(k*a,k*b);
  return njP({ptype:'xlin:t2',title:`<b>${k<0?'('+sg(k).replace(' ','')+')':k}(${lin(a,b)})</b>를 계산하시오.`,fig:null,finalQ:'계산한 식은?',steps:[
    {tag:'x의 항에 곱하기',q:`${pr(k)} × ${a<0?'('+lin(a,0)+')':lin(a,0)}는?`,type:'choice',choices:choices(lin(k*a,0),[lin(k+a,0),lin(-k*a,0)],seed),ans:lin(k*a,0),hint:'수끼리 곱하고 x를 붙여요.'},
    {tag:'계산한 식',q:'계산한 식은?',type:'choice',choices:choices(ok,[lin(k*a,b),lin(k*a,-k*b),lin(k+a,k+b)],seed+1),ans:ok,hint:'괄호 안의 두 항에 모두 곱해요. 부호도 함께요.',ok:`${pr(k)} × ${a<0?'('+lin(a,0)+')':lin(a,0)} = ${lin(k*a,0)}, ${pr(k)} × ${pr(b)} = ${ng(k*b)} → ${ok}`}]})};

/* ── 일차식의 덧셈과 뺄셈(xadd) ── */
GEN.xaddLike=seed=>{const r=R(seed+11),a=nz(r,-6,7),b=nz(r,-9,9),c=nz(r,-6,6),d=nz(r,-9,9);if(a+c===0)return GEN.xaddLike(seed+100);
  const e=`${lin(a,b)} ${c<0?'− '+lin(-c,0):'+ '+lin(c,0)} ${d<0?'− '+(-d):'+ '+d}`,ok=lin(a+c,b+d);
  return njP({ptype:'xadd:t1',title:`<b>${e}</b>를 간단히 하시오.`,fig:null,finalQ:'간단히 한 식은?',steps:[
    {tag:'x의 항끼리',q:`${lin(a,0)}와 ${lin(c,0)}를 더하면?`,type:'choice',choices:choices(lin(a+c,0),[lin(a-c,0),lin(a*c,0)],seed),ans:lin(a+c,0),hint:'계수끼리 더하고 x를 붙여요.'},
    {tag:'간단히 한 식',q:'간단히 한 식은?',type:'choice',choices:choices(ok,[lin(a+c+b+d,0),lin(a+c,b-d),String(a+c+b+d)],seed+2),ans:ok,hint:'x의 항은 x의 항끼리, 상수항은 상수항끼리 모아요.',ok:`(${lin(a,0)} ${c<0?'− '+lin(-c,0):'+ '+lin(c,0)}) + (${b} ${d<0?'− '+(-d):'+ '+d}) = ${ok}`}]})};
GEN.xaddPar=seed=>{const r=R(seed+13),p=pick(r,[1,2,3]),a=nz(r,-5,5),b=nz(r,-7,7),c=nz(r,-5,5),d=nz(r,-7,7);if(p*a-c===0)return GEN.xaddPar(seed+100);
  const e=`${p===1?'':p}(${lin(a,b)}) − (${lin(c,d)})`,ok=lin(p*a-c,p*b-d);
  return njP({ptype:'xadd:t2',title:`<b>${e}</b>를 간단히 하시오.`,fig:null,finalQ:'간단히 한 식은?',steps:[
    {tag:'뒤 괄호 풀기',q:`−(${lin(c,d)})의 괄호를 풀면?`,type:'choice',choices:choices(lin(-c,-d),[lin(-c,d),lin(c,d)],seed),ans:lin(-c,-d),hint:'괄호 앞이 −이면 괄호 안 모든 항의 부호가 바뀌어요.'},
    {tag:'간단히 한 식',q:'간단히 한 식은?',type:'choice',choices:choices(ok,[lin(p*a-c,p*b+d),lin(a-c,b-d),lin(p*a+c,p*b+d)],seed+1),ans:ok,hint:'괄호를 모두 푼 뒤 동류항끼리 모아요.',ok:`괄호를 풀면 ${lin(p*a,p*b)}, ${lin(-c,-d)} → 동류항끼리 모으면 ${ok}`}]})};

/* ── 방정식과 그 해(eqsol) ── */
GEN.eqsolRoot=seed=>{const r=R(seed+17),x=ri(r,-2,2),a=nz(r,-4,4),b=nz(r,-6,6),c=a*x+b;
  return njP({ptype:'eqsol:t1',title:`x의 값이 −2, −1, 0, 1, 2일 때, 방정식 <b>${lin(a,b)} = ${sg(c)}</b>의 해를 구하시오.`,fig:null,finalQ:'방정식의 해는?',steps:[
    {tag:'하나씩 넣어 보기',q:'x에 넣어서 등식이 참이 되는 값은?',type:'choice',choices:['−2','−1','0','1','2'],ans:sg(x).replace(' ',''),hint:'x에 하나씩 넣어서 좌변의 값이 우변과 같은지 봐요.',ok:`x = ${sg(x)}이면 ${a} × (${sg(x)}) ${b<0?'− '+(-b):'+ '+b} = ${c}, 참이에요.`}]})};
const IDS=[
  r=>{const k=ri(r,2,5),m=ri(r,1,6);return{ok:`${k}(x + ${m}) = ${k}x + ${k*m}`,wr:[`${k}(x + ${m}) = ${k}x + ${m}`,`x + ${m} = ${k}x`,`${k}x − x = ${k}`]}},
  r=>{const k=ri(r,2,6);return{ok:`${k}x − x = ${k-1===1?'':k-1}x`,wr:[`${k}x − x = ${k}`,`${k}x + 1 = ${k+1}x`,`x + ${k} = ${k}x`]}},
  r=>{const k=ri(r,2,5),m=ri(r,2,7);return{ok:`x + ${m} + ${k}x = ${k+1}x + ${m}`,wr:[`x + ${m} = ${m+1}x`,`${k}x + ${m} = ${k+m}x`,`${k}(x − ${m}) = ${k}x − ${m}`]}}];
GEN.eqsolId=seed=>{const r=R(seed+19),o=pick(r,IDS)(r);
  return njP({ptype:'eqsol:t2',title:'다음 중 <b>항등식</b>인 것을 고르시오.',fig:null,finalQ:'항등식은?',steps:[
    {tag:'항등식 고르기',q:'x에 어떤 수를 넣어도 참인 등식은?',type:'choice',choices:choices(o.ok,o.wr,seed),ans:o.ok,hint:'좌변을 정리했을 때 우변과 똑같아지는 등식을 찾아요.',ok:`${o.ok}: 좌변을 정리하면 우변과 똑같아요. x에 어떤 수를 넣어도 참이에요.`}]})};

/* ── 등식의 성질(eqpr) ── */
const PROPS=[
  r=>{const c=ri(r,2,9);return{ok:`a + ${c} = b − ${c}`,wr:[`a + ${c} = b + ${c}`,`a − ${c} = b − ${c}`,`${c}a = ${c}b`]}},
  r=>{const c=ri(r,2,9);return{ok:`${c}a = b + ${c}`,wr:[`${c}a = ${c}b`,`a ÷ ${c} = b ÷ ${c}`,`a − ${c} = b − ${c}`]}},
  r=>{const c=ri(r,2,9);return{ok:`a − ${c} = ${c} − b`,wr:[`a + ${c} = b + ${c}`,`−a = −b`,`${c} − a = ${c} − b`]}}];
GEN.eqprWhich=seed=>{const r=R(seed+23),o=pick(r,PROPS)(r);
  return njP({ptype:'eqpr:t1',title:'<b>a = b</b>일 때, 다음 중 옳지 <b>않은</b> 것을 고르시오.',fig:null,finalQ:'옳지 않은 것은?',steps:[
    {tag:'양쪽에 똑같이 했나',q:'옳지 않은 것은?',type:'choice',choices:choices(o.ok,o.wr,seed),ans:o.ok,hint:'양쪽에 같은 수를 더하거나 빼거나 곱하거나 나눴는지 봐요.',ok:`${o.ok}: 양쪽에 한 일이 달라요.`}]})};
GEN.eqprSolve=seed=>{const r=R(seed+29),a=pick(r,[2,3,4,5,-2,-3]),x=nz(r,-6,8),b=nz(r,-9,9),c=a*x+b;
  return njP({ptype:'eqpr:t2',title:`등식의 성질을 이용하여 방정식 <b>${lin(a,b)} = ${sg(c)}</b>를 푸시오.`,fig:fig(()=>eqSVG([`${lin(a,b)} = ${sg(c)}`])),finalQ:'x의 값은?',steps:[
    {tag:'수 없애기',q:`양쪽에 ${b<0?(-b)+'을 더하면':b+'을 빼면'} ${a}x = ?`,type:'sn',ans:c-b,hint:`${c} ${b<0?'+ '+(-b):'− '+b}을 계산해요.`},
    {tag:'x의 계수로 나누기',q:'x = ?',type:'sn',ans:x,hint:`${ng(c-b)} ÷ ${pr(a)}`,ok:`${a}x = ${c-b} → x = ${x}`}]})};

/* ── 일차방정식의 풀이(lsolve) ── */
GEN.lsolveMove=seed=>{const r=R(seed+31),a=ri(r,2,7),b=nz(r,-9,9),c=ri(r,-9,12),okR=`${a}x = ${c} ${b<0?'+ '+(-b):'− '+b}`;
  return njP({ptype:'lsolve:t1',title:`방정식 <b>${lin(a,b)} = ${c}</b>에서 <b>${sg(b)}</b>를 이항한 것을 고르시오.`,fig:null,finalQ:'이항한 식은?',steps:[
    {tag:'이항',q:'이항한 식은?',type:'choice',choices:choices(okR,[`${a}x = ${c} ${b<0?'− '+(-b):'+ '+b}`,`${a}x ${b<0?'+ '+(-b):'− '+b} = ${c}`,`x = ${c} ${b<0?'+ '+(-b):'− '+b}`],seed),ans:okR,hint:'항을 등호 반대쪽으로 옮기면 부호가 바뀌어요.',ok:`${sg(b)}를 이항하면 ${okR}`}]})};
GEN.lsolveBoth=seed=>{const r=R(seed+37);let a=nz(r,-5,7),c=nz(r,-5,7);if(a===c)c=a+2;const x=nz(r,-6,6),b=nz(r,-9,9),d=(a-c)*x+b;
  return njP({ptype:'lsolve:t2',title:`일차방정식 <b>${lin(a,b)} = ${lin(c,d)}</b>를 푸시오.`,fig:fig(()=>eqSVG([`${lin(a,b)} = ${lin(c,d)}`])),finalQ:'x의 값은?',steps:[
    {tag:'x의 항은 왼쪽, 수는 오른쪽',q:`이항해서 정리하면 ${lin(a-c,0)} = ?`,type:'sn',ans:d-b,hint:`${lin(c,0)}는 왼쪽으로, ${sg(b)}는 오른쪽으로 옮기며 부호를 바꿔요.`},
    {tag:'x의 계수로 나누기',q:'x = ?',type:'sn',ans:x,hint:`${ng(d-b)} ÷ ${pr(a-c)}`,ok:`${lin(a-c,0)} = ${d-b} → x = ${x}`}]})};
GEN.lsolvePar=seed=>{const r=R(seed+41),k=pick(r,[2,3,4,-2]),m=nz(r,-5,5);let c=nz(r,-4,6);if(c===k)c=k+1;const x=nz(r,-5,6),d=k*(x+m)-c*x;
  return njP({ptype:'lsolve:t3',title:`일차방정식 <b>${k<0?'−'+(-k):k}(${lin(1,m)}) = ${lin(c,d)}</b>를 푸시오.`,fig:fig(()=>eqSVG([`${k<0?'−'+(-k):k}(${lin(1,m)}) = ${lin(c,d)}`])),finalQ:'x의 값은?',steps:[
    {tag:'괄호 풀기',q:'괄호를 풀면?',type:'choice',choices:choices(`${lin(k,k*m)} = ${lin(c,d)}`,[`${lin(k,m)} = ${lin(c,d)}`,`${lin(k,-k*m)} = ${lin(c,d)}`],seed),ans:`${lin(k,k*m)} = ${lin(c,d)}`,hint:'괄호 안 두 항에 모두 곱해요.'},
    {tag:'풀기',q:'x = ?',type:'sn',ans:x,hint:`이항해서 ${lin(k-c,0)} = ${d-k*m}을 만들어요.`,ok:`${lin(k-c,0)} = ${d-k*m} → x = ${x}`}]})};

/* ── 일차방정식의 활용(lword) ── */
GEN.lwordNum=seed=>{const r=R(seed+43),k=ri(r,2,6),m=ri(r,3,15),x=ri(r,3,15),t=k*x+m,ok=`${k}x + ${m} = ${t}`;
  return njP({ptype:'lword:t1',title:`어떤 수의 <b>${k}배</b>에 <b>${m}</b>을 더했더니 <b>${t}</b>가 되었어요. 어떤 수를 구하시오.`,fig:null,finalQ:'어떤 수는?',steps:[
    {tag:'식 세우기',q:'어떤 수를 x라 하면 방정식은?',type:'choice',choices:choices(ok,[`${k}(x + ${m}) = ${t}`,`x + ${k*m} = ${t}`,`${k}x − ${m} = ${t}`],seed),ans:ok,hint:'말 순서대로: x의 k배 → 더하기 → 결과'},
    {tag:'풀기',q:'어떤 수는?',type:'num',ans:x,hint:`${k}x = ${t-m}`,ok:`${k}x = ${t-m} → x = ${x}. 확인: ${k} × ${x} + ${m} = ${t}`}]})};
GEN.lwordBuy=seed=>{const r=R(seed+47),[p,q]=pick(r,[[500,800],[300,700],[400,600],[600,1000],[200,500]]),n=ri(r,6,12),x=ri(r,1,n-1),tot=p*x+q*(n-x),ok=`${p}x + ${q}(${n} − x) = ${tot}`;
  return njP({ptype:'lword:t2',title:`한 개에 <b>${p}원</b>인 사탕과 <b>${q}원</b>인 초콜릿을 합하여 <b>${n}개</b> 사고 <b>${tot}원</b>을 냈어요. 사탕은 몇 개 샀나요?`,fig:fig(()=>eqSVG([`~사탕 ${p}원 × x개`,`~초콜릿 ${q}원 × (${n} − x)개`,`합계 ${tot}원`])),finalQ:'사탕은 몇 개?',steps:[
    {tag:'식 세우기',q:'사탕을 x개라 하면 방정식은?',type:'choice',choices:choices(ok,[`${p}x + ${q}x = ${tot}`,`${p}x + ${q}(x − ${n}) = ${tot}`,`${q}x + ${p}(${n} − x) = ${tot}`],seed),ans:ok,hint:`초콜릿은 (${n} − x)개예요.`},
    {tag:'풀기',q:'사탕은 몇 개?',type:'num',ans:x,suffix:'개',hint:`괄호를 풀고 x의 항끼리 모아요: ${p-q}x = ${tot-q*n}`,ok:`${p-q}x = ${tot-q*n} → x = ${x}. 확인: ${p} × ${x} + ${q} × ${n-x} = ${tot}`}]})};

/* ── 유형 등록 ── */
K.types('xvar',[
  {no:1,nm:'문자를 사용한 식 세우기',tb:'01 문자의 사용과 식',key:'말을 순서대로 따라가며 모르는 수 자리에 <b>문자</b>를',gen:GEN.xvarWord},
  {no:2,nm:'곱셈 기호 생략하기',tb:'01 문자의 사용과 식',key:'<b>수를 앞에</b>, 문자는 알파벳 순서, 같은 문자의 곱은 <b>거듭제곱</b>',gen:GEN.xvarOmit},
  {no:3,nm:'식의 값 구하기',tb:'01 문자의 사용과 식',key:'음수를 넣을 땐 <b>괄호</b>를 쳐서 넣어요',gen:GEN.xvarVal}],{calc:['sub','signmul'],lesNo:'Ⅲ-1'});
K.types('xlin',[
  {no:1,nm:'항 · 계수 · 차수 찾기',tb:'02 일차식의 계산',key:'계수는 <b>부호까지</b> · 차수는 문자를 곱한 횟수',gen:GEN.xlinTerm},
  {no:2,nm:'일차식과 수의 곱셈 · 나눗셈',tb:'02 일차식의 계산',key:'괄호 안 <b>모든 항</b>에 곱하거나 나눠요',gen:GEN.xlinMul}],{calc:['signmul','signed'],lesNo:'Ⅲ-2'});
K.types('xadd',[
  {no:1,nm:'동류항 정리하기',tb:'02 일차식의 계산',key:'x의 항은 x의 항끼리, <b>상수항은 상수항끼리</b>',gen:GEN.xaddLike},
  {no:2,nm:'괄호가 있는 일차식의 덧셈 · 뺄셈',tb:'02 일차식의 계산',key:'괄호 앞이 <b>−</b>면 괄호 안 모든 부호가 바뀌어요',gen:GEN.xaddPar}],{calc:['signed','signsub'],lesNo:'Ⅲ-3'});
K.types('eqsol',[
  {no:1,nm:'방정식의 해 찾기',tb:'03 일차방정식',key:'x에 넣어서 <b>참</b>이 되게 하는 값',gen:GEN.eqsolRoot},
  {no:2,nm:'항등식 고르기',tb:'03 일차방정식',key:'좌변을 정리하면 <b>우변과 똑같은</b> 등식',gen:GEN.eqsolId}],{calc:['sub','signmul'],lesNo:'Ⅲ-4'});
K.types('eqpr',[
  {no:1,nm:'등식의 성질 알아보기',tb:'03 일차방정식',key:'양쪽에 <b>같은 수</b>를 더하고 · 빼고 · 곱하고 · 나눠요(0으로 나누기는 안 돼요)',gen:GEN.eqprWhich},
  {no:2,nm:'등식의 성질로 방정식 풀기',tb:'03 일차방정식',key:'수를 먼저 없애고, 그다음 x의 계수로 나눠요',gen:GEN.eqprSolve}],{calc:['eq','signed'],lesNo:'Ⅲ-5'});
K.types('lsolve',[
  {no:1,nm:'이항하기',tb:'03 일차방정식',key:'등호 반대쪽으로 옮기면 <b>부호가 바뀌어요</b>',gen:GEN.lsolveMove},
  {no:2,nm:'양쪽에 x가 있는 방정식',tb:'03 일차방정식',key:'x의 항은 왼쪽, 수는 오른쪽으로 이항',gen:GEN.lsolveBoth},
  {no:3,nm:'괄호가 있는 방정식',tb:'03 일차방정식',key:'괄호를 먼저 풀고 이항',gen:GEN.lsolvePar}],{calc:['eq','signed','signmul'],lesNo:'Ⅲ-6',step:2});
K.types('lword',[
  {no:1,nm:'어떤 수 구하기',tb:'04 일차방정식의 활용',key:'구하는 것을 <b>x</b>로 → 말 순서대로 식 → 풀고 <b>확인</b>',gen:GEN.lwordNum},
  {no:2,nm:'개수 · 값 문제',tb:'04 일차방정식의 활용',key:'전체 개수에서 x를 빼면 나머지 개수: <b>(n − x)</b>',gen:GEN.lwordBuy}],{calc:['eq','mul'],lesNo:'Ⅲ-7'});

const U='1학년 · 문자와 식';
K.addT('계수',{k:U,b:'<p>문자 앞에 곱해진 수예요. −3x에서 x의 계수는 −3이에요.</p>'});
K.addT('상수항',{k:U,b:'<p>문자 없이 수만으로 된 항이에요. 2x + 5에서 상수항은 5예요.</p>'});
K.addT('일차식',{k:U,b:'<p>차수가 1인 다항식이에요. 예) 2x + 1, −x</p>'});
K.addT('동류항',{k:U,b:'<p>문자와 차수가 같은 항이에요. 3x와 −5x, 2와 7은 동류항이에요.</p>'});
K.addT('방정식',{k:U,b:'<p>x의 값에 따라 참이 되기도 하고 거짓이 되기도 하는 등식이에요.</p>'});
K.addT('항등식',{k:U,b:'<p>x에 어떤 수를 넣어도 항상 참인 등식이에요. 예) 2(x + 1) = 2x + 2</p>'});
K.addT('이항',{k:U,b:'<p>등식의 한쪽 항을 부호를 바꿔 반대쪽으로 옮기는 것이에요.</p>'});

window.HG_LES=window.HG_LES||{};
window.HG_LES._expr={WORD,OMIT};
})();
