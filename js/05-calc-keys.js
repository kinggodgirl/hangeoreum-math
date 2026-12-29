/* ───────── 기초 연산: 핵심 낱말(KEYS)·짝 맞추기·피드백·생각하는 법 (T79에서 나눔) ───────── */
/* ── 핵심 낱말: 계산을 보면 떠올릴 낱말 하나 + 신호 + 그림 + 식 (기초학력 학생은 '무엇을 떠올릴지'부터 어려워해요) ── */
const KEYS={
 add:{w:'10 만들기',cue:'더해서 10을 넘거나, 빼서 10 아래로 내려갈 때',say:'더할 때는 모자란 만큼 채워 <b>10을 만들고</b> 남은 수를 더해요. 뺄 때는 <b>먼저 10까지</b> 빼고 남은 수를 더 빼요.',fig:()=>svgTenFrame(8,5),eq:'8 + 5 = 10 + 3 = 13,  13 − 6 = 13 − 3 − 3 = 7'},
 add2:{w:'자리끼리',cue:'두 자리 수를 더하거나 뺄 때',say:'<b>십의 자리는 십의 자리끼리, 일의 자리는 일의 자리끼리</b> 계산하고 합쳐요. 뺄 때는 몇십을 먼저 빼요.',fig:()=>svgBlocks(47,38),eq:'47 + 38 = (40 + 30) + (7 + 8) = 70 + 15 = 85'},
 place:{w:'자리의 값',cue:'0이 붙은 수나 큰 수를 볼 때',say:'숫자는 <b>어느 자리에 있느냐</b>에 따라 값이 달라요. 한 자리 올라갈 때마다 10배예요.',fig:null,eq:'347 = 300 + 40 + 7'},
 divr:{w:'넘지 않는 가장 큰 곱',cue:'나누어떨어지지 않을 때',say:'구구단에서 <b>넘지 않는 가장 큰 곱</b>을 찾으면 그게 몫이에요. 남은 수가 나머지, 나머지는 나누는 수보다 작아요.',fig:null,eq:'23 ÷ 4 = 5 … 3 (4 × 5 + 3 = 23)'},
 mixed:{w:'통째는 분모만큼',cue:'2⅓처럼 자연수가 붙은 분수를 보면',say:'통째 하나는 <b>분모만큼의 조각</b>이에요. 대분수 → 가분수는 통째를 조각으로 바꿔 더하고, 가분수 → 대분수는 분모만큼씩 묶어요.',fig:null,eq:'2와 1/3 = (2 × 3 + 1)/3 = 7/3'},
 fdconv:{w:'분모를 10, 100으로',cue:'분수와 소수를 바꿀 때',say:'분모를 <b>10이나 100으로</b> 만들면 소수가 바로 보여요. 0.1은 10분의 1, 0.01은 100분의 1이에요.',fig:null,eq:'3/5 = 6/10 = 0.6,  0.25 = 25/100 = 1/4'},
 fracdiv:{w:'뒤집어 곱하기',cue:'분수로 나눌 때',say:'나누기는 <b>÷ 뒤의 수를 뒤집어(역수) 곱하기</b>로 바꿔요. 자연수 3의 역수는 1/3이에요.',fig:null,eq:'1/2 ÷ 1/4 = 1/2 × 4 = 2'},
 signsub:{w:'부호 바꿔 더하기',cue:'부호가 있는 수를 뺄 때',say:'빼기는 <b>뒤 수의 부호를 바꿔서 더하기</b>로 바꿔요. 그다음은 덧셈 규칙대로 해요.',fig:null,eq:'(+3) − (−5) = (+3) + (+5) = +8'},
 signmul:{w:'부호 먼저',cue:'부호가 있는 수를 곱하거나 나눌 때',say:'<b>같은 부호면 +, 다른 부호면 −</b>. 여러 개를 곱하면 음수가 짝수 개일 때 +, 홀수 개일 때 −예요.',fig:null,eq:'(−3) × (−4) = +12,  (+12) ÷ (−3) = −4'},
 facts:{w:'같은 묶음 여러 개',cue:'×를 보면',say:'4 × 3은 <b>4개씩 3묶음</b>이에요. 같은 수를 여러 번 더한 거예요.',fig:()=>svgGroups(12,3,3,'4개씩 3묶음'),eq:'4 × 3 = 4 + 4 + 4 = 12'},
 div:{w:'똑같이 묶기',cue:'÷를 보면',say:'12 ÷ 3은 12개를 <b>3묶음으로 똑같이</b> 나눈 한 묶음이에요. 곱셈을 거꾸로 생각해요.',fig:()=>svgGroups(12,3,0,'12개를 3묶음으로 똑같이'),eq:'12 ÷ 3 = 4 (3 × 4 = 12)'},
 order:{w:'곱셈 먼저',cue:'+, −와 ×, ÷가 섞여 있을 때',say:'×, ÷ 부분을 <b>한 묶음</b>으로 보고 먼저 해요. 괄호가 있으면 괄호가 제일 먼저예요.',fig:()=>ordFig(['3 + ',['4 × 2']]),eq:'3 + 4 × 2 = 3 + 8 = 11'},
 fracbase:{w:'묶음',cue:'"몇의 몇분의 몇"을 보면',say:'<b>분모만큼 똑같이 묶고</b>, 분자만큼 가져가요.',fig:()=>svgGroups(12,4,3),eq:'12의 3/4 = 12 ÷ 4 × 3 = 9'},
 est:{w:'가까운 몇십',cue:'"약", "어림"을 보거나 답을 확인할 때',say:'계산하기 쉬운 <b>가까운 몇십</b>으로 바꿔서 대충 얼마인지 봐요.',fig:()=>svgRound(29,30),eq:'29 × 4 → 30 × 4 = 120쯤'},
 mul:{only:[2],w:'쪼개기',cue:'두 자리 수를 곱할 때',say:'<b>10짜리와 나머지로 쪼개서</b> 곱하고 더해요.',fig:()=>svgSplit(17,6),eq:'17 × 6 = 10 × 6 + 7 × 6 = 60 + 42'},
 pow:{w:'같은 수 두 번',cue:'작은 ²를 보면',say:'²는 <b>같은 수를 두 번 곱하라</b>는 표시예요. 정사각형의 칸 수예요.',fig:()=>svgGrid(5),eq:'5² = 5 × 5 = 25'},
 sub:{w:'숨은 ×',cue:'숫자와 문자가 붙어 있으면',say:'2n은 2 × n이에요. 문자 자리에 수를 넣으면 <b>숨어 있던 ×</b>가 보여요.',fig:null,eq:'2n에 n = 5 → 2 × 5 = 10'},
 eq:{w:'거꾸로',cue:'n의 값을 구하라고 할 때',say:'곱했으면 나누고, 더했으면 빼요. <b>나중에 한 것부터 거꾸로</b>.',fig:null,eq:'3n = 24 → 24 ÷ 3 = 8'},
 area:{w:'칸 세기',cue:'넓이를 구할 때',say:'넓이는 <b>1 cm² 칸이 몇 개</b>인지예요. 직사각형은 가로 × 세로, 삼각형은 그 절반.',fig:()=>svgGridRect(5,3),eq:'5 × 3 = 15칸 = 15 cm²'},
 pi:{w:'π는 물건처럼',cue:'π가 보이면',say:'π를 <b>사과 하나</b>처럼 세요. 앞의 수끼리 계산하고 π는 붙여 둬요.',fig:null,eq:'12π + 8π = 20π (사과 12개 + 사과 8개)'},
 frac:{w:'묶음',cue:'⅓ ×, ½ ×처럼 분수가 곱해져 있으면',say:'⅓ × 12는 12를 <b>3묶음으로 똑같이 나눈 것 중 1묶음</b>이에요. 그래서 12 ÷ 3. 분수를 곱하면 한 묶음만 가져가니까 수가 <b>작아져요</b>.',fig:()=>svgGroups(12,3,1),eq:'⅓ × 12 = 12 ÷ 3 = 4'},
 surf:{only:[3],w:'같은 면 2개씩',cue:'직육면체·기둥의 겉넓이를 구할 때',say:'마주 보는 면은 똑같아요. <b>서로 다른 면을 더하고 2배</b> 해요.',fig:null,eq:'2 × (6 + 8 + 12)'},
 unit:{w:'1 m = 100 cm',cue:'단위가 서로 다를 때',say:'작은 단위로 바꾸면 수가 커지고(× 100), 큰 단위로 바꾸면 작아져요(÷ 100).',fig:()=>svgMeter(),eq:'3 m = 300 cm'},
 fracop:{w:'통분',cue:'분모가 다른 분수를 더하거나 뺄 때',say:'조각 크기가 같아야 더할 수 있어요. <b>분모를 같게(통분)</b> 만든 뒤 분자끼리 계산해요.',fig:()=>svgBars(2,4,1,2),eq:'1/2 + 1/4 = 2/4 + 1/4 = 3/4'},
 dec:{w:'소수점 맞추기',cue:'소수를 더하고 빼거나 곱할 때',say:'더하기·빼기는 <b>소수점 자리를 나란히</b>, 곱셈은 자연수처럼 곱하고 소수점을 찍어요.',fig:null,eq:'2.4 + 0.35 = 2.75,  0.4 × 6 = 2.4'},
 ratio:{w:'같은 수로 나누기',cue:'비를 간단히 할 때',say:'비의 앞과 뒤에 <b>같은 수를 곱하거나 나눠도</b> 비는 같아요. 소수는 × 10, 분수는 분모의 최소공배수를 곱해 자연수로 만든 뒤 <b>최대공약수</b>로 나눠요.',fig:null,eq:'12 : 18 = (12 ÷ 6) : (18 ÷ 6) = 2 : 3'},
 gcd:{w:'나누어떨어지는 수',cue:'약수·최대공약수·최소공배수를 구할 때',say:'약수는 <b>나머지 없이 나누는 수</b>예요. 약분은 최대공약수, 통분은 최소공배수를 써요.',fig:null,eq:'12와 18 → 최대공약수 6, 최소공배수 36'},
 signed:{w:'부호부터 정하기',cue:'+, − 부호가 붙은 수를 더할 때',say:'같은 부호는 합치고 그 부호를, 다른 부호는 <b>차이를 구하고 절댓값이 큰 쪽 부호</b>를 붙여요.',fig:null,eq:'(−3) + (−5) = −8,  (+7) + (−4) = +3'}};
const plainQ=h=>stripTags(String(h).replace(/<span class="frs"><span>([^<]*)<\/span><span>([^<]*)<\/span><\/span>/g,'$1/$2').replace(/<sup>(\d+)<\/sup>⁄<sub>(\d+)<\/sub>/g,'$1/$2').replace(/<br\s*\/?>/g,' ').replace(/<small>.*?<\/small>/g,''));
const FRC={2:'½',3:'⅓'};
/* 주제마다 '식 ↔ 그림/말' 잇기 문제 */
/* 비 간단히 하기 도우미 */
const ratioG=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a};
function ratioPair(r){let p,q;do{p=ri(r,1,9);q=ri(r,1,9)}while(p===q||ratioG(p,q)>1);const m=ri(r,2,9);return[p*m,q*m]}
function ratioQ(r,qh,a,b,steps,extra={}){const g=ratioG(a,b),ok=`${a/g} : ${b/g}`,W={[`${b/g} : ${a/g}`]:'앞과 뒤가 바뀌었어요. 순서는 그대로 둬요.',...extra};
  const half=[2,3,5].find(k=>g%k===0&&k<g);if(half)W[`${a/half} : ${b/half}`]='더 나눌 수 있어요. 최대공약수로 나눠야 가장 간단해요.';
  W[`${a} : ${b}`]=W[`${a} : ${b}`]||'아직 공약수로 나누지 않았어요.';delete W[ok];
  const ch=shuffle(r,[ok,...shuffle(r,Object.keys(W)).slice(0,3)]);
  return{q:`${qh}<br><small>가장 간단한 자연수의 비로 나타내면?</small>`,type:'choice',choices:ch,mathChoices:true,ans:ok,errc:W,steps}}
const LINKS={
 add:r=>{const a=ri(r,6,9),b=ri(r,11-a,9);return[{p:`${svgTenFrame(a,b,{bare:1})}<p>${M_(`${a} + ${b}`)}${J(b,'을','를').slice(String(b).length)} 10 만들기로 바꾸면?</p>`,choices:[`10 + ${a+b-10}`,`10 + ${b}`,`${a} + 10`],ans:`10 + ${a+b-10}`,ok:`${a}에 ${J(10-a,'을','를')} 채워 10, ${b}에서 남은 ${J(a+b-10,'을','를')} 더해요.`,after:svgTenFrame(a,b)}]},
 add2:r=>{const a=ri(r,2,6)*10+ri(r,1,9),b=ri(r,1,3)*10+ri(r,1,9),aT=a-a%10,bT=b-b%10,ok=`(${aT} + ${bT}) + (${a%10} + ${b%10})`;return[{p:`${svgBlocks(a,b)}<p>${M_(`${a} + ${b}`)}${J(b,'을','를').slice(String(b).length)} 자리끼리 나누면?</p>`,choices:[ok,`(${aT} + ${b%10}) + (${a%10} + ${bT})`,`${aT} + ${bT}`],ans:ok,ok:'십의 자리는 십의 자리끼리, 일의 자리는 일의 자리끼리 더해요.'}]},
 place:r=>{const h=ri(r,2,9),t=ri(r,1,9),o=ri(r,1,9),n=h*100+t*10+o,ok=`${h*100} + ${t*10} + ${o}`;return[{p:`<p class="kbig">${M_(n)}</p><p>자리마다 나누어 쓰면?</p>`,choices:[ok,`${h} + ${t} + ${o}`,`${h*10} + ${t*10} + ${o}`],ans:ok,ok:`백의 자리 ${J(h,'은','는')} ${h*100}, 십의 자리 ${J(t,'은','는')} ${t*10}이에요.`}]},
 divr:r=>{const d=ri(r,3,6),q=ri(r,3,7),m=ri(r,1,d-1),n=d*q+m,ok=`${q} … ${m}`;return[{p:`<p class="kbig">${M_(`${n} ÷ ${d}`)}</p><p>몫과 나머지를 바르게 쓴 것은?</p>`,choices:[ok,`${q-1} … ${m+d}`,`${q+1} … ${m}`],ans:ok,ok:`${d} × ${q} + ${m} = ${n}. 나머지 ${J(m,'은','는')} ${d}보다 작아요.`}]},
 mixed:r=>{const d=ri(r,3,5),w=ri(r,1,2),n=ri(r,1,d-1),N=w*d+n,ok=`${N}조각`;return[{p:`<p class="kbig">${M_(w)}${FR(n,d)}</p><p>모두 몇 조각일까요? (통째 하나는 ${d}조각)</p>`,choices:[ok,`${w+n}조각`,`${w*n}조각`].filter((x,k,A)=>A.indexOf(x)===k),ans:ok,ok:`통째 ${w}개는 ${w*d}조각, 여기에 ${n}조각을 더해 ${N}조각이에요.`}]},
 fdconv:r=>{const n=ri(r,1,9);return[{p:`<p class="kbig">${FR(n,10)}</p><p>같은 소수는?</p>`,choices:[`0.${n}`,`0.0${n}`,`${n}.10`],ans:`0.${n}`,ok:`10분의 ${J(n,'은','는')} 0.1이 ${n}개라서 0.${n}이에요.`}]},
 facts:r=>{const k=ri(r,3,6);let m=ri(r,2,4);if(m===k)m=2;return[{p:`${svgGroups(k*m,m,m,`${k}개씩 ${m}묶음`)}<p>그림에 맞는 식은?</p>`,choices:[`${k} × ${m}`,`${k} + ${m}`,`${k} + ${k}`],ans:`${k} × ${m}`,ok:`${k}개씩 ${m}묶음은 ${k} × ${m} = ${k*m}${IYs(k*m)}.`}]},
 div:r=>{const d=ri(r,2,4),q=ri(r,2,4),T=d*q;return[{p:`${svgGroups(T,d,0,`${T}개를 ${d}묶음으로 똑같이`)}<p>한 묶음은 몇 개? 맞는 식은?</p>`,choices:[`${T} ÷ ${d}`,`${T} × ${d}`,`${T} − ${d}`],ans:`${T} ÷ ${d}`,ok:`똑같이 묶는 건 ÷예요. ${T} ÷ ${d} = ${q}.`}]},
 order:r=>{const[a,b,c]=shuffle(r,[2,3,4,5,6,7,8,9]).slice(0,3);return[{p:`<p class="kbig">${M_(`${a} + ${b} × ${c}`)}</p><p>먼저 한 묶음으로 볼 부분은?</p>`,choices:[`${b} × ${c}`,`${a} + ${b}`,`${a} + ${c}`],ans:`${b} × ${c}`,ok:`×가 있는 ${b} × ${c}를 먼저 해요.`}]},
 fracbase:r=>{const d=ri(r,3,4),n=ri(r,2,d-1),k=ri(r,2,3),T=d*k;return[{p:`${svgGroups(T,d,n)}<p>색칠한 부분을 분수로 말하면?</p>`,choices:[`${T}의 ${n}/${d}`,`${T}의 ${d}/${n}`,`${T}의 1/${n}`],ans:`${T}의 ${n}/${d}`,ok:`${d}묶음 중 ${n}묶음이니까 ${n}/${d}이에요.`},
   {p:`<p class="kbig">${M_(T)}의 ${FR(n,d)}</p><p>묶음으로 말하면?</p>`,choices:[`${T}개를 ${d}묶음으로 나눈 것 중 ${n}묶음`,`${T}개를 ${n}묶음으로 나눈 것 중 ${d}묶음`,`${T}개가 ${d}묶음`],ans:`${T}개를 ${d}묶음으로 나눈 것 중 ${n}묶음`,ok:'분모는 나눈 묶음의 수, 분자는 가져가는 묶음의 수예요.'}]},
 est:r=>{const R=ri(r,3,8)*10,a=R+pick(r,[-2,-1,1,2]),b=ri(r,3,9);return[{p:`${svgRound(a,R)}<p>${M_(`${a} × ${b}`)}${J(b,'을','를').slice(String(b).length)} 어림할 때 쓰는 식은?</p>`,choices:[`${R} × ${b}`,`${R-10} × ${b}`,`${a} × 10`],ans:`${R} × ${b}`,ok:`${a}에 가장 가까운 몇십은 ${R}이에요.`}]},
 mul:r=>{const a=ri(r,12,19),b=ri(r,3,7),u=a-10;return[{p:`${svgSplit(a,b)}<p>${M_(`${a} × ${b}`)}${J(b,'을','를').slice(String(b).length)} 쪼개면?</p>`,choices:[`10 × ${b} + ${u} × ${b}`,`10 × ${b} + ${u}`,`${a} + ${b}`],ans:`10 × ${b} + ${u} × ${b}`,ok:'쪼갠 두 부분에 모두 곱해요.'}]},
 pow:r=>{const n=ri(r,3,6);return[{p:`${svgGrid(n)}<p>칸의 수를 나타내는 것은?</p>`,choices:[`${n}²`,`${n} × 2`,`${n} + ${n}`],ans:`${n}²`,ok:`한 변이 ${n}칸인 정사각형 = ${n} × ${n} = ${n}²이에요.`}]},
 sub:r=>{const n=ri(r,3,9),a=ri(r,2,4);return[{p:`<p class="kbig">${N_} = ${M_(n)}일 때, ${M_(a)}${N_}</p><p>숨은 ×를 찾아 바꾸면?</p>`,choices:[`${a} × ${n}`,`${a}${n}`,`${a} + ${n}`],ans:`${a} × ${n}`,ok:`${a}n = ${a} × n이에요.`}]},
 eq:r=>{const a=ri(r,2,6),n=ri(r,3,9);return[{p:`<p class="kbig">"${a}에 무엇을 곱하면 ${a*n}?"</p><p>거꾸로 하는 식은?</p>`,choices:[`${a*n} ÷ ${a}`,`${a*n} × ${a}`,`${a*n} − ${a}`],ans:`${a*n} ÷ ${a}`,ok:'곱하기를 거꾸로 하면 나누기예요.'}]},
 area:r=>{const a=ri(r,3,6),b=ri(r,2,4);return[{p:`${svgGridRect(a,b)}<p>칸의 수(넓이)를 구하는 식은?</p>`,choices:[`${a} × ${b}`,`${a} + ${b}`,`2 × (${a} + ${b})`],ans:`${a} × ${b}`,ok:`한 줄에 ${a}칸씩 ${b}줄이에요. 2 × (${a} + ${b})는 둘레예요.`}]},
 pi:r=>{const a=ri(r,5,12),b=ri(r,2,6);return[{p:`<p class="kbig">사과 ${a}개 + 사과 ${b}개</p><p>π를 사과처럼 세면?</p>`,choices:[`${a}π + ${b}π = ${a+b}π`,`${a}π + ${b}π = ${a+b}π²`,`${a}π + ${b}π = ${a*b}π`],ans:`${a}π + ${b}π = ${a+b}π`,ok:`사과 ${a+b}개처럼 ${a+b}π예요.`}]},
 frac:r=>{const d=ri(r,2,3),k=ri(r,2,4),T=d*k,f=FRC[d];return[{p:`${svgGroups(T,d,1)}<p>그림에 맞는 식은?</p>`,choices:[`${f} × ${T}`,`${d} × ${T}`,`${T} − ${d}`],ans:`${f} × ${T}`,ok:`${T}개를 ${d}묶음으로 나눈 것 중 1묶음 = ${f} × ${T} = ${T} ÷ ${d} = ${k}.`},
   {p:`<p class="kbig">${M_(`${f} × ${T}`)}</p><p>묶음으로 말하면?</p>`,choices:[`${T}개를 ${d}묶음으로 나눈 것 중 1묶음`,`${T}개가 ${d}묶음`,`${T}개에서 ${d}개를 뺀 것`],ans:`${T}개를 ${d}묶음으로 나눈 것 중 1묶음`,ok:`그래서 ${f} × ${T} = ${T} ÷ ${d}. 분수를 곱하면 작아져요.`}]},
 surf:r=>{const a=ri(r,2,5),b=ri(r,2,5),c=ri(r,2,5);return[{p:`<p class="kbig">가로 ${a}, 세로 ${b}, 높이 ${c}인 직육면체의 겉넓이</p><p>맞는 식은?</p>`,choices:[`2 × (${a*b} + ${a*c} + ${b*c})`,`${a*b} + ${a*c} + ${b*c}`,`${a} × ${b} × ${c}`],ans:`2 × (${a*b} + ${a*c} + ${b*c})`,ok:`같은 면이 2개씩이라 세 면을 더하고 2배. ${a} × ${b} × ${c}는 부피예요.`}]},
 unit:r=>{const a=ri(r,2,9);return[{p:`${svgMeter()}<p>${M_(a+' m')}는?</p>`,choices:[`${a*100} cm`,`${a*10} cm`,`${a} cm`],ans:`${a*100} cm`,ok:`1 m = 100 cm라서 ${a} m = ${a*100} cm.`}]},
 fracop:r=>[{p:`${svgBars(2,4,1,2)}<p class="kbig">${FR(1,2)} + ${FR(1,4)}</p><p>통분한 식은?</p>`,choices:['2/4 + 1/4','1/4 + 1/4','2/6'],ans:'2/4 + 1/4',ok:'1/2 = 2/4로 조각 크기를 맞춰요.'}],
 fracdiv:r=>[{p:`<p class="kbig">${FR(1,2)} ÷ ${FR(3,4)}</p><p>곱셈으로 바꾸면?</p>`,choices:['1/2 × 4/3','2/1 × 3/4','1/2 × 3/4'],ans:'1/2 × 4/3',ok:'÷ 뒤의 분수만 위아래를 뒤집어 곱해요.'}],
 dec:r=>[{p:`<p class="kbig">${M_('2.4 + 0.35')}</p><p>소수점 자리를 맞춘 식은?</p>`,choices:['2.40 + 0.35','0.24 + 0.35','24 + 35'],ans:'2.40 + 0.35',ok:'2.4 뒤에 0을 붙여 2.40으로 맞추면 자릿값이 정확해요.'}],
 ratio:r=>{const[a,b]=ratioPair(r),g=ratioG(a,b);return[{p:`<p class="kbig">${M_(`${a} : ${b}`)}</p><p>앞과 뒤를 똑같이 나눌 가장 큰 수는?</p>`,choices:shuffle(r,[String(g),String(a*b/g),String(a+b)]).filter((x,i,A)=>A.indexOf(x)===i),ans:String(g),ok:`${J(a,'과','와')} ${b}의 최대공약수 ${josaRo(String(g))} 나누면 ${a/g} : ${b/g}이에요.`}]},
 gcd:r=>[{p:`<p class="kbig">${M_('12')}와 ${M_('18')}</p><p>둘 다 나누어떨어지게 하는 가장 큰 수는?</p>`,choices:['6','3','36'],ans:'6',ok:'6은 12와 18의 최대공약수예요. 36은 최소공배수예요.'}],
 signed:r=>[{p:`<p class="kbig">${M_('(+7) + (−4)')}</p><p>답의 부호는?</p>`,choices:['+ (7이 4보다 커서)','− (−4가 있어서)','부호가 없어요'],ans:'+ (7이 4보다 커서)',ok:'부호가 다르면 절댓값이 큰 수의 부호를 따라가요.'}],
 signmul:r=>[{p:`<p class="kbig">${M_('(−2) × (−6)')}</p><p>답은?</p>`,choices:['+12','−12','−8'],ans:'+12',ok:'같은 부호끼리 곱하면 +예요.'}],
 signsub:r=>[{p:`<p class="kbig">${M_('(+3) − (−5)')}</p><p>덧셈으로 바꾸면?</p>`,choices:['(+3) + (+5)','(+3) + (−5)','(−3) + (+5)'],ans:'(+3) + (+5)',ok:'빼는 수의 부호만 반대로 바꿔 더해요.'}]};
/* 잇기 활동: 그림·말 ↔ 식 (T160) */
const keyFor=q=>{if(q.hk)return q.hk;const K=!q.kw&&q.tid&&KEYS[q.tid];return K&&(!K.only||K.only.includes(q.lv))?K:null};
/* [T160] 선생님 2026-12-12: '이 낱말을 떠올려야 하는 계산은?' · '이 계산에 떠올릴 낱말은?'은 뺐어요(기호만 보고 맞히고, 이름 외우기만 봐요). 그림 ↔ 식 잇기만 남겨요 */
function keyRounds(id,r){return LINKS[id]?LINKS[id](r):[]}
function keyCardHTML(id){const K=KEYS[id];return`<div class="kcard"><div class="krow"><span class="klab">신호</span><span>${K.cue}</span></div><div class="krow"><span class="klab">낱말</span><b class="kword">💡 ${K.w}</b></div>${K.fig?`<div class="kfig">${K.fig()}</div>`:''}<div class="krow"><span class="klab">말</span><span>${K.say}</span></div><div class="krow"><span class="klab">식</span>${M_(K.eq)}</div></div>`}
function keyActivity(host,id,onDone){const r=mulberry(newSeed()),R=keyRounds(id,r);let i=0,miss=0;
  const show=()=>{const x=R[i];if(!x){host.innerHTML=`<div class="feedback ok">잇기를 마쳤어요! ${miss?'헷갈린 곳은 위의 낱말 카드를 다시 보세요.':'그림과 식이 잘 이어졌어요.'}</div><p style="margin:8px 0 0"><button type="button" class="btn kAgain">다른 문제로 한 번 더</button></p>`;$('.kAgain',host).onclick=()=>keyActivity(host,id,onDone);onDone&&onDone(miss);return}
    host.innerHTML=`<div class="kact"><div class="kno">${i+1} / ${R.length}</div><div class="kp">${x.p}</div><div class="kc"></div><div class="kmsg flmsg" aria-live="polite"></div></div>`;
    $('.kc',host).appendChild(answerUI({type:'choice',choices:x.choices},v=>{const m=$('.kmsg',host);/* [T181] after: 답한 뒤에만 식이 붙은 그림(먼저 스스로 잇고, 그림과 식으로 확인) */const aft=()=>{const f=x.after&&$('.kp svg',host);if(f)f.outerHTML=x.after};if(v===x.ans){aft();m.innerHTML=`<span class="ok">맞아요! ${x.ok||''}</span>`;$$('.kc button',host).forEach(b=>b.disabled=true);i++;setTimeout(show,reduced?0:x.after?2600:1500);return true}miss++;aft();/* [T160] 틀리면 다시 고르지 않아요(총정리 1-4): 바른 답 + 까닭 → 다음 */
      $$('.kc button',host).forEach(b=>{b.disabled=true;if(b.textContent===x.ans)b.classList.add('pf-right');else if(b.textContent===v)b.classList.add('pf-wrong')});m.innerHTML=`<b>바른 답: ${x.ans}</b> ${x.ok||''}`;const nb=/** @type {HTMLElement} */(el('<p style="margin:10px 0 0"><button type="button" class="btn primary">다음 ▶</button></p>'));/** @type {HTMLElement} */(nb.querySelector('button')).onclick=()=>{i++;show()};$('.kact',host).appendChild(nb);return false}))};
  show()}
/* ── 오류별 피드백 ── */
function diagnose(q,v){if(q.type==='choice')return(q.errc&&q.errc[v])||'';if(!q.errs)return'';const s=String(v),hp=s.includes('π'),c=s.replace('π',''),n=hp?(c===''?1:parseFloat(c)):snVal(s);if(!isFinite(n))return'';
  const e=q.errs.find(x=>Math.abs(x.a-n)<1e-9&&(x.pi==null||x.pi===hp)&&!(Math.abs(x.a-q.ans)<1e-9));return e?e.m:''}
/* ── 생각하는 법: 보기(예시 + 생각 질문) → 같이(앞부분은 채워 둠) → 혼자(그림 없이) ── */
function wayFlow(body,T,w,onDone,opt={}){if(w.scene&&typeof HG_SEE==='object'&&HG_SEE.way(body,T,onDone,opt))return;   /* [T268] 이 칸의 생각하는 법은 그림극이에요(첫날 한 번) */
  const r=mulberry(newSeed()),ex=[];let g=0;while(ex.length<3&&g++<40){const e=w.ex(r);if(!ex.some(x=>x.q===e.q))ex.push(e)}while(ex.length<3)ex.push(w.ex(r));
  const multi=ex[0].steps.length>=2&&!opt.short,PH=multi?['보기','같이','혼자']:['보기','혼자'];  /* [T36] opt.short: 오늘의 계산에서 처음 보는 칸은 보기 → 혼자로 짧게 */
  const head=p=>`<div class="wph" aria-label="${p+1}단계 / ${PH.length}단계">${PH.map((t,i)=>`<span class="${i<p?'done':i===p?'on':''}">${i+1} ${t}</span>`).join('<i aria-hidden="true">›</i>')}</div>`;
  const ansTxt=e=>(e.type==='choice'?'답: ':'정답은 ')+M_(fmtAns({type:e.type||'num',ans:e.ans,suffix:e.suffix}));
  const ideaLines=s=>{const parts=String(s).trim().split(/(?<=[.?!](?:<\/b>|<\/span>|["”])?)\s+(?=\S)/).filter(Boolean);
    return`<ul class="wayIdea wayLines">${parts.map(p=>`<li>${p}</li>`).join('')}</ul>`};
  const ideaHTML=raw=>{const m=String(raw).match(/^((?:(?:<span class="rm">(?:[^<]|<i>[^<]+<\/i>)+<\/span>|<span class="frs"><span>[^<]+<\/span><span>[^<]+<\/span><\/span>|\d+)(?:\s*(?:[+−×÷=]|의)\s*)?)+)(은|는)\s+([\s\S]+)$/);
    if(m){const expr=m[1].trim(),j=m[2]==='은'?'을':'를',rest=m[3];
      if(/[+−×÷=²³:]|frs/.test(expr)&&!/(?:,|\.)\s*<span class="rm">[^<]+<\/span>(?:은|는)/.test(rest))return`<div class="waySit"><span class="waySit-q">${expr}</span><span class="waySit-t">${j} 풀 때</span></div>${ideaLines(rest)}`}
    return`<div class="wbeat-h"><span class="wbeat-tag">핵심 생각</span></div>${ideaLines(raw)}`};
  function seeIdea(){const e=ex[0];
    body.innerHTML=head(0)+`<div class="wayIdeaBox">${ideaHTML(w.idea)}</div>
      <div class="wayEx"><span class="wayEx-lab">예시 문제</span><div class="wayQ">${e.q}</div>${e.fig||''}</div>
      <div class="next-row wbeat-acts"><button type="button" class="btn primary wNext">풀이 보기 →</button></div>`;
    $('.wNext',body).onclick=()=>{stopSpeak();seeSteps()}}
  function seeSteps(){const e=ex[0];
    body.innerHTML=head(0)+`<div class="wayEx compact"><span class="wayEx-lab">예시 풀이</span><div class="wayQ">${e.q}</div>${e.figSol||e.fig||''}</div>
      <ol class="swlist seen">${e.steps.map(s=>`<li class="done"><span class="swt">${s.t}</span><span class="swq">${stepQ(s,true)}</span></li>`).join('')}</ol><p class="wayAns">${ansTxt(e)}</p>
      <div class="next-row wbeat-acts"><button type="button" class="btn ghost wPrev">‹ 생각 다시 보기</button><button type="button" class="btn primary wNext">${w.why?'생각 질문 →':`이제 ${PH[1]} 풀어요 →`}</button></div>`;
    $('.wPrev',body).onclick=()=>{stopSpeak();seeIdea()};
    $('.wNext',body).onclick=()=>{stopSpeak();w.why?seeWhy():(multi?together():alone())}}
  function seeWhy(){const W=w.why,ok=W.choices[W.ans];
    body.innerHTML=head(0)+`<div class="wq"><p class="wqQ"><b>생각 질문</b> ${W.q}</p><div class="wqC"></div><div class="wqMsg flmsg" aria-live="polite"></div></div>
      <div class="next-row wbeat-acts"><button type="button" class="btn ghost wPrev">‹ 풀이 다시 보기</button><button type="button" class="btn primary wGo" hidden>이제 ${PH[1]} 풀어요 →</button></div>`;
    $('.wqC',body).appendChild(answerUI({type:'choice',choices:shuffle(r,W.choices)},v=>{const m=$('.wqMsg',body);
      $$('.wqC button',body).forEach(b=>{b.disabled=true;if(b.textContent===ok)b.classList.add('pf-right');else if(b.textContent===v)b.classList.add('pf-wrong')});
      $('.wGo',body).hidden=false;
      if(v===ok){m.innerHTML=`<span class="ok">맞아요! ${W.ok||''}</span>`;return true}
      m.innerHTML=`<b>바른 답: ${ok}</b> ${W.ok||''}`;return false}));
    $('.wPrev',body).onclick=()=>{stopSpeak();seeSteps()};
    $('.wGo',body).onclick=()=>{stopSpeak();multi?together():alone()}}
  const sameAns2=e=>e.steps.length===2&&String(e.steps[0].ans)===String(e.steps[1].ans)&&(e.steps[0].type||'num')===(e.steps[1].type||'num')&&!!e.steps[0].q&&!!e.steps[1].q&&e.steps[1].t==='그래서';
  function together(){const e=ex[1],red=sameAns2(e),stps=red?[Object.assign({},e.steps[0],{t:`${e.q} → ${e.steps[0].t}`})]:e.steps,pf=(!red&&e.steps.length>=3&&String(e.steps[0].ans)!==String(e.ans))?1:0;
    body.innerHTML=head(1)+`<div class="wayEx walk-ex"><div class="wayQ">${e.q}</div><div class="wayFig">${e.fig||''}</div></div><div class="wayWalk"></div>`;
    stepWalk($('.wayWalk',body),stps,{prefill:pf,focus:true,lead:'',onDone:()=>{
      if(e.figSol){const fg=$('.wayFig',body);if(fg){fg.innerHTML=e.figSol;fg.classList.add('done-fig')}}
      if(red){const tr=$('.swtrail',body);if(tr)tr.hidden=true}
      $('.wayWalk',body).insertAdjacentHTML('beforeend',`<div class="feedback ok" style="margin-top:8px">${red?`<div class="wayLink">${stepQ(e.steps[0],true)} <span aria-hidden="true">→</span> ${stepQ(e.steps[1],true)}</div>이제 그림 없이 혼자 해 봐요.`:`${ansTxt(e)}. 이제 처음부터 혼자 해 봐요.`}</div><div class="next-row" style="justify-content:flex-start;margin-top:8px"><button type="button" class="btn primary wGo">혼자 풀기 →</button></div>`);$('.wGo',body).onclick=()=>alone()}})}
  function alone(e){e=e||ex[2];const red=sameAns2(e),stps=red?[Object.assign({},e.steps[1],{t:e.steps[0].t.replace(/찾아요$/,'떠올려요')})]:e.steps;
    body.innerHTML=head(PH.length-1)+(red?'':`<div class="wayEx walk-ex"><div class="wayQ">${e.q}</div></div>`)+`<div class="wayWalk"></div>`;
    stepWalk($('.wayWalk',body),stps,{focus:true,lead:'',onDone:shown=>{onDone(shown);
      if(red){const tr=$('.swtrail',body);if(tr)tr.hidden=true}
      $('.wayWalk',body).insertAdjacentHTML('beforeend',`<div class="feedback ok" style="margin-top:8px">${red?`<div class="wayLink">${stepQ(e.steps[0],true)} <span aria-hidden="true">→</span> ${stepQ(e.steps[1],true)}</div>`:`${ansTxt(e)}. `}${shown?'도움받은 단계가 있었어요. 다른 수로 한 번 더 하면 내 것이 돼요.':'혼자서 해냈어요!'}</div><div class="next-row" style="justify-content:flex-start;margin-top:8px"><button type="button" class="btn${shown?' primary':''} wMore">다른 수로 한 번 더</button></div>`);
      $('.wMore',body).onclick=()=>alone(w.ex(r));if(opt.after)opt.after($('.wayWalk',body))}})}
  seeIdea()}
