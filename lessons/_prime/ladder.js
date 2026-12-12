/* [T132] Ⅰ 소인수분해 단원 🌿 계단 문제 — prime 유형 2 · pfac 유형 1~3 · gcflcm 유형 1~2
 * 틀은 js/02l-ladder.js(HG_LADDER): 목표 문제 → 직행 또는 ① 빈칸 예제 → ② 목표 꼴 새 숫자 → ③ 마지막 칸.
 * 마지막 칸(선생님 결정 2026-12-05): 풀이 순서만 외워서는 못 풀고 뜻을 알아야 푸는 문제 — 여기서는 모두 '거꾸로 구하기'
 *   거듭제곱: 값을 주고 곱한 횟수 · 소인수분해: 소인수분해한 꼴을 주고 처음 수 · 약수 모두 구하기: 약수를 다 주고 지수(T178)
 *   제곱인 수: 곱해서 된 제곱인 수가 무엇의 제곱인지 · 최대공약수: 최대공약수를 주고 공약수의 개수 · 최소공배수: 최소공배수를 주고 공배수의 개수
 * 소수와 합성수(prime 유형 1)는 판단형이라 계단이 없어요(지침 9).
 * 문제 글 · 숫자 · 힌트 말투는 AI가 썼고 선생님 검토 전이에요.
 * 내주는 것: window.HG_LES._primeLadder = { prime, primeOdd, pfac, gcflcm }
 */
(()=>{
'use strict';
const P=window.HG_LES._prime;
const {pw,fac,facTxt,isPrime,nDiv,gcd,lcm,align,fromExps,njP,rot,uniq,ladderSVG,alignSVG,divTableSVG,prodSVG,ladderRows,facChoices,powNums,powChoices,powList,DIV_F,DIV_SMALL,divNums,powsOf,divTxt,divChoices,divCell,sqOf,glNums,FAC_N}=P;
const TRY_HINT='어렵다면 아래 [단계로 배우기]를 눌러도 좋아요.';
const R_=seed=>mulberry((seed>>>0)+911);
const EX=(seed,parts,fin)=>HG_LADDER.exParts(seed,parts,fin);
const one=(ptype,title,fig,finalQ,s,calc)=>{const o={ptype,title,fig,finalQ,steps:[Object.assign({q:finalQ},s)]};if(calc)o.calc=calc;return njP(o)};
const svgF=f=>({svg:()=>`<div class="figbox">${f()}</div>`});

/* ───── 소수와 합성수 · 유형 2 거듭제곱으로 나타내기 ───── */
const powOk=({p,q,a,b})=>`${pw(p,a)} × ${pw(q,b)}`;
function powGoal(seed,hint,calc){const N=powNums(seed);
  return one('prime:pow',`<b>${powList(N,true).join(' × ')}</b>를 거듭제곱을 써서 나타내시오.`,null,'거듭제곱으로 나타낸 것은?',
    {type:'choice',choices:powChoices(N,seed),ans:powOk(N),hint,ok:`${N.p}를 ${N.a}번, ${N.q}를 ${N.b}번 곱했으니 ${powOk(N)}`},calc)}
const POW1=[[2,3],[2,4],[2,5],[2,6],[3,2],[3,3],[3,4],[5,2],[5,3],[7,2]];
function powEx(seed){const r=R_(seed),[p,e]=pick(r,POW1),ch=Array(e).fill(p).join(' × '),v=Math.pow(p,e);
  return njP({ptype:'prime:pow',exForm:true,title:`<b>${ch}</b>를 거듭제곱으로 나타내고, 그 값을 구하시오.`,fig:svgF(()=>prodSVG(Array(e).fill(p))),
    calc:{topic:'pow',explain:`${ch} = <b>${v}</b>예요.`},steps:EX(seed,[
    {rows:[['①',`${ch}`],['','같은 수를 여러 번 곱했어요']],ask:['②','여러 번 곱한 수는?'],right:String(p),wrong:[String(e),String(p*e),String(v)],
      hint:'× 사이에 되풀이되는 수를 봐요.',ok:`여러 번 곱한 수(밑)는 <b>${p}</b>`},
    {rows:[['③',`${p}를 곱한 횟수를 세었어요`]],ask:['④','거듭제곱으로 쓰면?'],right:pw(p,e),wrong:[pw(e,p),`${p} × ${e}`,pw(p,e+1)],
      hint:'곱한 수를 크게, 곱한 횟수를 오른쪽 위에 작게 써요.'}],
    {ask:['⑤',`${pw(p,e)}의 값 = □`],ans:v,hint:`${p}를 ${e}번 곱해요. ${p} × ${e}가 아니에요.`,ok:`${ch} = ${v}`})})}
const POWR=[[2,5],[2,6],[2,7],[3,3],[3,4],[5,3],[2,4],[3,5],[7,3]];
function powRev(seed){const r=R_(seed+5),[p,e]=pick(r,POWR),v=Math.pow(p,e);
  return one('prime:pow',`${p}를 몇 번 곱하면 <b>${v}</b>가 되는지 구하시오. (${v}를 ${p}의 거듭제곱으로 나타낼 때의 지수예요)`,null,'몇 번 곱해야 하나요?',
    {type:'num',ans:e,suffix:'번',hint:'이번에는 값이 주어졌고, 구하는 것은 곱한 횟수(지수)예요.',ok:`${pw(p,e)} = ${v}`})}
const prime={2:{
  goal:seed=>powGoal(seed,TRY_HINT),
  ex:powEx,
  s2:[seed=>{const N=powNums(seed+101);return powGoal(seed+101,'같은 수끼리 묶어서 몇 번 곱했는지 세어 봐요.',{topic:'pow',explain:`${N.p}는 ${N.a}번, ${N.q}는 ${N.b}번 곱했어요.`})}],
  rev:powRev,
  mix:seed=>powGoal(seed+57,'먼저 같은 수끼리 몇 번 곱했는지 세어 보세요.')}};
/* 차시 마무리에 한 문제: 거듭제곱이 아닌 것(같은 수를 더하기) — 곱하기만 하면 2⁵처럼 틀려요 */
const ADD=[[2,5],[3,4],[2,6],[5,3],[3,5],[2,4],[4,3]];
const primeOdd={label:'먼저 살펴보기',rescue:'더하기를 거듭제곱으로 바꾸면 안 돼요. 거듭제곱은 같은 수를 곱할 때만 써요. 유형을 다시 보고 오면 다음엔 맞힐 수 있어요.',
  gen(seed){const r=R_(seed+31),[p,e]=pick(r,ADD),s=Array(e).fill(p).join(' + ');
    return njP({ptype:'prime:odd',title:`<b>${s}</b>의 값을 구하시오.`,fig:null,finalQ:'값은?',steps:[{q:'값은?',type:'num',ans:p*e,
      hint:'곱셈 기호인지 덧셈 기호인지 먼저 봐요.',ok:`같은 수를 더한 것은 곱셈: ${p} × ${e} = ${p*e} (${pw(p,e)}이 아니에요)`}]})}};

/* ───── 소인수분해 · 유형 1 소인수분해하기 ───── */
const FAC_GOAL=FAC_N.filter(n=>n>=40),FAC_EX=[12,18,20,28,45,50,24,40,44,52,63,75];
const divChain=n=>ladderRows(n).filter(x=>x[0]).map(([p,m])=>`${m} ÷ ${p} = ${m/p}`).join(', ');
function facGoal(seed,hint,calc,pool){const r=R_(seed+3),n=pick(r,pool||FAC_GOAL);
  return one('pfac:fac',`<b>${n}</b>를 소인수분해하시오.`,null,`${n}를 소인수분해한 것은?`,{type:'choice',choices:facChoices(n,seed),ans:facTxt(fac(n)),hint,ok:`${n} = ${facTxt(fac(n))}`},calc&&calc(n))}
function facEx(seed){const r=R_(seed+7),n=pick(r,FAC_EX),F=fac(n),R=ladderRows(n),ps=R.filter(x=>x[0]).map(x=>x[0]).concat([R[R.length-1][1]]),ok=facTxt(F);
  const w2=[facTxt(F.map((x,i)=>i===0?[x[0],x[1]+1]:x)),F.map(x=>x[0]).join(' × '),facTxt(F.length>1&&F[0][1]!==F[1][1]?[[F[0][0],F[1][1]],[F[1][0],F[0][1]]]:F.map((x,i)=>i===F.length-1?[x[0],x[1]+1]:x))];
  return njP({ptype:'pfac:fac',exForm:true,title:`<b>${n}</b>를 소인수분해하시오.`,fig:svgF(()=>ladderSVG(n)),
    calc:{topic:'div',explain:`${divChain(n)}예요.`},steps:EX(seed,[
    {rows:[['①',`${n}를 작은 소수부터 나누어 몫이 소수가 될 때까지 내려갔어요`]],ask:['②','나눈 소수와 마지막 몫을 모두 곱하면?'],right:ps.join(' × '),wrong:[`${ps[0]} × ${n/ps[0]}`,'1 × '+ps.join(' × '),ps.slice(0,-1).join(' × ')],
      hint:'사다리 왼쪽의 수들과 맨 아래 몫을 모두 곱해요. 곱한 수가 모두 소수여야 해요.',ok:`${n} = <b>${ps.join(' × ')}</b>`},
    {rows:[['③',`${n} = ${ps.join(' × ')}`]],ask:['④','같은 소수를 거듭제곱으로 쓰면?'],right:ok,wrong:w2,hint:'같은 소수를 몇 번 곱했는지 세어 오른쪽 위에 써요.'}],
    {ask:['⑤',`확인: ${ok} = □`],ans:n,hint:'거듭제곱을 먼저 계산하고 곱해요.',ok:`${ok} = ${n}, 처음 수와 같아요`})})}
const FAC_REV=[[[2,2],[3,1],[5,1]],[[2,3],[3,1]],[[2,1],[3,2],[5,1]],[[2,2],[7,1]],[[3,2],[5,1]],[[2,4],[3,1]],[[2,1],[5,2]],[[2,2],[3,1],[7,1]],[[2,3],[5,1]],[[3,1],[5,1],[7,1]]];
function facRev(seed){const r=R_(seed+9),F=pick(r,FAC_REV),n=F.reduce((s,[p,e])=>s*Math.pow(p,e),1);
  return one('pfac:fac',`어떤 자연수를 소인수분해하였더니 <b>${facTxt(F)}</b>가 되었어요. 이 자연수를 구하시오.`,null,'이 자연수는?',
    {type:'num',ans:n,hint:'이번에는 소인수분해한 꼴이 주어졌고, 구하는 것은 처음 수예요.',ok:`${facTxt(F)} = ${n}`})}

/* ───── 소인수분해 · 유형 2 약수 모두 구하기(표) — [T178] 선생님 결정 2026-12-12, 개수는 🌳 복합 ① ───── */
const DIV_GOAL=DIV_F.filter(([,a,,b])=>(a+1)*(b+1)>=6);
const divOkTxt=({p,a,q,b,n})=>`${n} = ${pw(p,a)} × ${pw(q,b)}, 표의 칸마다 곱하면 ${divTxt(n)}`;
const mixCalc=({p,a,q,b})=>{const o=[];for(let i=1;i<=a;i++)for(let j=1;j<=b;j++)o.push(`${pw(p,i)} × ${pw(q,j)} = <b>${Math.pow(p,i)*Math.pow(q,j)}</b>`);return o.join(', ')};
function divGoal(seed,hint,calc){const N=divNums(seed,DIV_GOAL);
  return one('pfac:div',`소인수분해를 이용하여 <b>${N.n}</b>의 약수를 모두 구하시오.`,null,'약수를 모두 바르게 구한 것은?',{type:'choice',choices:divChoices(N,seed),ans:divTxt(N.n),hint,ok:divOkTxt(N)},calc&&calc(N))}
function divFac(seed){const N=divNums(seed,DIV_GOAL),{p,a,q,b,n}=N;
  return one('pfac:div',`<b>${pw(p,a)} × ${pw(q,b)}</b>의 약수를 모두 구하시오.`,null,'약수를 모두 바르게 구한 것은?',
    {type:'choice',choices:divChoices(N,seed),ans:divTxt(n),hint:`약수 표를 떠올려 봐요. 세로에 ${pw(p,a)}의 약수, 가로에 ${pw(q,b)}의 약수를 1부터 써요.`,ok:`표의 칸마다 곱하면 ${divTxt(n)}`},{topic:'mul',explain:`${mixCalc(N)}예요.`})}
function divEx(seed){const N=divNums(seed,DIV_SMALL),{p,a,q,b,n}=N,[i,j]=divCell(N),v=Math.pow(p,i)*Math.pow(q,j),col=powsOf(p,a);
  return njP({ptype:'pfac:div',exForm:true,title:`소인수분해를 이용하여 <b>${n}</b>의 약수를 모두 구하시오.`,fig:svgF(()=>divTableSVG(p,a,q,b,{blank:true,rowQ:true,mark:[i,j]})),
    calc:{topic:'mul',explain:`${pw(p,i)} × ${pw(q,j)} = <b>${v}</b>예요.`},steps:EX(seed,[
    {rows:[['①',`${n} = ${pw(p,a)} × ${pw(q,b)}`],['',`세로에 ${pw(p,a)}의 약수, 가로에 ${pw(q,b)}의 약수를 써요`]],ask:['②',`세로에 쓸 ${pw(p,a)}의 약수는?`],right:col.join(', '),wrong:[col.slice(1).join(', '),a>=2?col.slice(0,-1).join(', '):col.concat([pw(p,a+1)]).join(', ')],
      hint:'1도 약수예요. 1부터 차례로 써 봐요.',ok:`세로: <b>${col.join(', ')}</b>`},
    {rows:[['③',`가로: ${powsOf(q,b).join(', ')}`]],ask:['④',`㉠은 ${pw(p,i)} 줄과 ${pw(q,j)} 칸이 만나는 자리예요. ㉠에 들어갈 식은?`],right:`${pw(p,i)} × ${pw(q,j)}`,wrong:[`${pw(p,i)} + ${pw(q,j)}`,pw(p,i)],
      hint:'표의 칸에는 세로의 수와 가로의 수를 곱해서 써요.'}],
    {ask:['⑤',`㉠ = ${pw(p,i)} × ${pw(q,j)} = □`],ans:v,hint:`${pw(p,i)} × ${pw(q,j)}의 값을 구해요.`,ok:`칸을 모두 채우면 ${n}의 약수: ${divTxt(n)}`})})}
/* 거꾸로: 약수를 다 주고 지수를 물어요. 가장 큰 약수가 그 수 자신인 것을 알아야 풀려요 */
const DIV_REV=[[2,2,3,1],[2,3,3,1],[2,2,5,1],[2,3,5,1],[2,1,3,2],[2,2,7,1],[3,2,5,1],[2,1,5,2],[2,4,3,1]];
function divRev(seed){const r=R_(seed+13),[p,a,q,b]=pick(r,DIV_REV),n=Math.pow(p,a)*Math.pow(q,b),ua=a>=b;
  const base=ua?`${p}<sup>a</sup> × ${pw(q,b)}`:`${pw(p,a)} × ${q}<sup>a</sup>`,ans=ua?a:b;
  return one('pfac:div',`${base}의 약수를 모두 나열하면 <b>${divTxt(n)}</b>일 때, 자연수 a의 값을 구하시오.`,null,'a의 값은?',
    {type:'num',ans,hint:'이번에는 약수가 주어졌고, 구하는 것은 지수예요.',ok:`가장 큰 약수 ${n}이 그 수 자신이에요. ${n} = ${pw(p,a)} × ${pw(q,b)}, 그래서 a = ${ans}`})}

/* ───── 소인수분해 · 유형 3 제곱인 수 만들기 ───── */
const SQ_GOAL=[24,27,40,45,48,54,63,72,75,80,90,98,108,147,150,162],SQ_EX=[12,18,20,28,45,50,63,72,75,98,44,52,147];
const listTxt=a=>a.join(', ');
function sqGoal(seed,hint,calc){const r=R_(seed+17),n=pick(r,SQ_GOAL),S=sqOf(n);
  return one('pfac:sq',`<b>${n}</b>에 가능한 한 작은 자연수를 곱하여 어떤 자연수의 제곱이 되게 하려고 해요. 곱해야 할 가장 작은 자연수를 구하시오.`,null,'곱해야 할 가장 작은 자연수는?',
    {type:'num',ans:S.k,hint,ok:`${n} = ${facTxt(S.F)}, 지수가 홀수인 ${S.odd.join(', ')}를 곱하면 ${n} × ${S.k} = ${S.sq} = ${S.root}²`},calc&&calc(n,S))}
function sqEx(seed){const r=R_(seed+19),n=pick(r,SQ_EX),S=sqOf(n),all=S.F.map(x=>x[0]),even=all.filter(p=>!S.odd.includes(p));
  return njP({ptype:'pfac:sq',exForm:true,title:`<b>${n}</b>에 가능한 한 작은 자연수를 곱하여 어떤 자연수의 제곱이 되게 하려고 해요.`,fig:null,
    calc:{topic:'mul',explain:`${n} × ${S.k} = <b>${S.sq}</b>예요.`},steps:EX(seed,[
    {rows:[['①',`${n} = ${facTxt(S.F)}`],['','어떤 자연수의 제곱은 소인수의 지수가 모두 짝수예요']],ask:['②','지수가 홀수인 소인수는?'],right:listTxt(S.odd),wrong:[listTxt(all),listTxt(even)],
      hint:'지수가 1인 소인수도 홀수예요(1, 3, 5 …).',ok:`지수가 홀수인 소인수: <b>${listTxt(S.odd)}</b>`},
    {rows:[['③',`${listTxt(S.odd)}를 한 번씩 더 곱하면 지수가 모두 짝수`]],ask:['④','곱해야 할 가장 작은 자연수는?'],right:String(S.k),wrong:[String(S.k*S.k),String(n),String(S.k*2)],
      hint:'지수를 짝수로 만드는 데 꼭 필요한 만큼만 곱해요.'}],
    {ask:['⑤',`${n} × ${S.k} = □`],ans:S.sq,hint:`${n} × ${S.k}의 값을 구해요.`,ok:`${S.sq} = ${S.root} × ${S.root} = ${S.root}²`})})}
function sqRev(seed){const r=R_(seed+23),n=pick(r,SQ_GOAL),S=sqOf(n);
  return one('pfac:sq',`<b>${n}</b>에 가능한 한 작은 자연수를 곱하여 어떤 자연수의 제곱이 되게 했어요. 이때 <b>어떤 자연수</b>를 구하시오.`,null,'어떤 자연수는?',
    {type:'num',ans:S.root,hint:'이번에는 곱한 수가 아니라, 곱해서 나온 수가 무엇의 제곱인지 구해요.',ok:`${n} × ${S.k} = ${S.sq} = ${S.root}²`})}

const pfac={
  1:{goal:seed=>facGoal(seed,TRY_HINT),ex:facEx,
     s2:[seed=>facGoal(seed+101,'작은 소수부터 나누어 몫이 소수가 될 때까지 가요.',n=>({topic:'div',explain:`${divChain(n)}예요.`}))],
     rev:facRev,mix:seed=>facGoal(seed+57,'작은 소수부터 차례로 나눠 보세요.')},
  2:{goal:seed=>divGoal(seed,TRY_HINT),ex:divEx,
     s2:[seed=>divFac(seed+101),seed=>divGoal(seed+203,'먼저 소인수분해해서 표를 그려 봐요.',N=>({topic:'div',explain:`${N.n} = <b>${pw(N.p,N.a)} × ${pw(N.q,N.b)}</b>예요.`}))],
     rev:divRev,mix:seed=>divGoal(seed+57,'먼저 소인수분해해서 표를 그려 봐요.')},
  3:{goal:seed=>sqGoal(seed,TRY_HINT),ex:sqEx,
     s2:[seed=>sqGoal(seed+101,'먼저 소인수분해해서 지수가 홀수인 소인수를 찾아요.',(n,S)=>({topic:'div',explain:`${n} = <b>${facTxt(S.F)}</b>예요.`}))],
     rev:sqRev,mix:seed=>sqGoal(seed+57,'먼저 소인수분해해 보세요.')}};

/* ───── 최대공약수와 최소공배수 · 유형 1 · 2 ───── */
const GL_EX=[[20,30],[30,45],[28,42],[40,60],[42,56],[12,30],[18,30],[45,60],[16,40],[12,20]];
const glParts=(a,b)=>{const A=align([a,b]),mn=A.rows[0].map((e,i)=>Math.min(e,A.rows[1][i])),mx=A.rows[0].map((e,i)=>Math.max(e,A.rows[1][i])),
  com=A.ps.filter((p,i)=>mn[i]>0),unc=A.ps.filter((p,i)=>!mn[i]);
  return{A,mn,mx,com,unc,gT:facTxt(fromExps(A.ps,mn)),lT:facTxt(fromExps(A.ps,mx)),cmT:facTxt(fromExps(A.ps,mx.map((e,i)=>mn[i]?e:0))),
    sumT:facTxt(fromExps(A.ps,A.rows[0].map((e,i)=>mn[i]?e+A.rows[1][i]:0))),abT:facTxt(fac(a*b)),g:gcd(a,b),l:lcm(a,b)}};
function gGoal(seed,hint,calc){const{a,b,g}=glNums(seed);
  return one('gcflcm:gcf',`<b>${a}</b>와 <b>${b}</b>의 최대공약수를 구하시오.`,null,'최대공약수는?',{type:'num',ans:g,hint,ok:`${a} = ${facTxt(fac(a))}, ${b} = ${facTxt(fac(b))} → ${glParts(a,b).gT} = ${g}`},calc&&calc(a,b))}
function lGoal(seed,hint,calc){const{a,b,l}=glNums(seed+1);
  return one('gcflcm:lcm',`<b>${a}</b>와 <b>${b}</b>의 최소공배수를 구하시오.`,null,'최소공배수는?',{type:'num',ans:l,hint,ok:`${a} = ${facTxt(fac(a))}, ${b} = ${facTxt(fac(b))} → ${glParts(a,b).lT} = ${l}`},calc&&calc(a,b))}
const facCalc=(a,b)=>({topic:'gcd',explain:`${a} = <b>${facTxt(fac(a))}</b>, ${b} = <b>${facTxt(fac(b))}</b>예요.`});
function gEx(seed){const r=R_(seed+29),[a,b]=pick(r,GL_EX),G=glParts(a,b);
  return njP({ptype:'gcflcm:gcf',exForm:true,title:`<b>${a}</b>와 <b>${b}</b>의 최대공약수를 구하시오.`,fig:svgF(()=>alignSVG([a,b])),
    calc:{topic:'gcd',explain:`${G.gT} = <b>${G.g}</b>예요.`},steps:EX(seed,[
    {rows:[['①','두 수를 소인수분해해서 같은 소수끼리 나란히 썼어요']],ask:['②','두 수에 <b>공통으로</b> 들어 있는 소인수는?'],right:listTxt(G.com),wrong:[listTxt(G.A.ps),listTxt(G.unc)],
      hint:'두 줄 모두에 있는 소수만 골라요.',ok:`공통인 소인수: <b>${listTxt(G.com)}</b>`},
    {rows:[['③',`공통인 소인수 ${listTxt(G.com)}`]],ask:['④','지수는 어떻게 고를까요?'],right:`작은 쪽 → ${G.gT}`,wrong:[`큰 쪽 → ${G.cmT}`,`더해서 → ${G.sumT}`],
      hint:'두 수를 모두 나누어떨어지게 하려면 둘 중 적게 들어 있는 만큼만 쓸 수 있어요.'}],
    {ask:['⑤',`최대공약수 = ${G.gT} = □`],ans:G.g,hint:'거듭제곱을 먼저 계산하고 곱해요.',ok:`최대공약수는 ${G.g}`})})}
function lEx(seed){const r=R_(seed+31),[a,b]=pick(r,GL_EX),G=glParts(a,b);
  return njP({ptype:'gcflcm:lcm',exForm:true,title:`<b>${a}</b>와 <b>${b}</b>의 최소공배수를 구하시오.`,fig:svgF(()=>alignSVG([a,b])),
    calc:{topic:'mul',explain:`${G.lT} = <b>${G.l}</b>예요.`},steps:EX(seed,[
    {rows:[['①','두 수를 소인수분해해서 같은 소수끼리 나란히 썼어요']],ask:['②','최소공배수에 들어가는 소인수는?'],right:listTxt(G.A.ps),wrong:[listTxt(G.com),listTxt(G.unc)],
      hint:'두 수의 배수가 되려면 두 수에 있는 소인수가 하나도 빠지면 안 돼요.',ok:`<b>모든</b> 소인수: <b>${listTxt(G.A.ps)}</b>`},
    {rows:[['③',`소인수 ${listTxt(G.A.ps)}를 모두`]],ask:['④','지수는 어떻게 고를까요?'],right:`큰 쪽 → ${G.lT}`,wrong:[`작은 쪽 → ${G.gT}`,`더해서 → ${G.abT}`],
      hint:'두 수가 모두 들어가려면 둘 중 많이 들어 있는 만큼 있어야 해요.'}],
    {ask:['⑤',`최소공배수 = ${G.lT} = □`],ans:G.l,hint:'거듭제곱을 먼저 계산하고 곱해요.',ok:`최소공배수는 ${G.l}`})})}
const G_REV=[12,18,20,24,30,36,40,28,45];
function gRev(seed){const r=R_(seed+37),g=pick(r,G_REV),F=fac(g),c=nDiv(F);
  return one('gcflcm:gcf',`두 자연수 A, B의 최대공약수가 <b>${facTxt(F)}</b>일 때, A와 B의 공약수는 모두 몇 개인지 구하시오.`,null,'공약수는 모두 몇 개인가요?',
    {type:'num',ans:c,suffix:'개',hint:'이번에는 최대공약수가 주어졌어요. 공약수와 최대공약수는 어떤 관계일까요?',ok:`공약수는 최대공약수 ${g}의 약수예요. ${g}의 약수는 ${c}개`})}
const L_REV=[[12,100],[18,100],[15,100],[24,200],[30,200],[36,200],[20,150],[45,300],[40,300]];
function lRev(seed){const r=R_(seed+41),[l,lim]=pick(r,L_REV),c=Math.floor(lim/l);
  return one('gcflcm:lcm',`두 자연수의 최소공배수가 <b>${l}</b>일 때, 두 수의 공배수 중에서 <b>${lim}</b> 이하인 수는 모두 몇 개인지 구하시오.`,null,'모두 몇 개인가요?',
    {type:'num',ans:c,suffix:'개',hint:'이번에는 최소공배수가 주어졌어요. 공배수와 최소공배수는 어떤 관계일까요?',ok:`공배수는 ${l}의 배수예요: ${Array.from({length:c},(_,i)=>l*(i+1)).join(', ')} → ${c}개`})}
const gcflcm={
  1:{goal:seed=>gGoal(seed,TRY_HINT),ex:gEx,s2:[seed=>gGoal(seed+101,'두 수를 소인수분해해서 공통인 소인수를 찾아요.',facCalc)],rev:gRev,mix:seed=>gGoal(seed+57,'먼저 두 수를 소인수분해해 보세요.')},
  2:{goal:seed=>lGoal(seed,TRY_HINT),ex:lEx,s2:[seed=>lGoal(seed+101,'두 수를 소인수분해해서 소인수를 모두 찾아요.',facCalc)],rev:lRev,mix:seed=>lGoal(seed+57,'먼저 두 수를 소인수분해해 보세요.')}};

window.HG_LES._primeLadder={prime,primeOdd,pfac,gcflcm};
})();
