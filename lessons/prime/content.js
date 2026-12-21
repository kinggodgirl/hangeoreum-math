/* [T132] 차시 prime — 소수와 합성수 · 거듭제곱. 글(장면 말·문항·따라 풀기·대표 예제·핵심 정리) + 등록(HG_TRACKS.register).
 * 그림·조작은 lessons/_prime/parts.js와 js/06p-unit-prime.js(먼저 불러요), 🌿 계단 문제는 lessons/_prime/ladder.js.
 * 숫자를 바꾸면 옆 그림(fig) 숫자도 같이 바꿔요. 글은 AI가 썼고 선생님 검토 전이에요.
 */
(()=>{
'use strict';
const P=window.HG_LES._prime,LD=window.HG_LES._primeLadder;
const {nj,njP,pw,fac,isPrime,numCardSVG,eqSVG,prodSVG,powChainSVG,rowsSVG,TRICKY,playTiles,playSieve,playPow}=P;
const R3=['소수','합성수','둘 다 아니에요'];
const rr=seed=>mulberry((seed>>>0)+421);
const pk=(r,a)=>a[Math.floor(r()*a.length)%a.length];
const two=n=>{const d=fac(n)[0][0];return`${n} = ${d} × ${n/d}`};

/* 🌱 빠른 구별: 수만 보고 소수 / 합성수 / 둘 다 아님 */
const primeRapid={n:10,kinds:10,title:'소수? 합성수? 약수의 개수로 구별해요',q:'이 수는 무엇일까요?',choices:R3,check:[3,4,5],
  make(k,seed){const o=make0(k,seed);o.why=nj(o.why);return o}};
function make0(k,seed){{const r=rr(seed),C=n=>({fig:numCardSVG(n)});
    if(k===0){const n=pk(r,[3,5,7]);return Object.assign(C(n),{ans:R3[0],why:`${n}의 약수는 1과 ${n}뿐이에요. 소수예요.`})}
    if(k===1){const n=pk(r,[11,13,17,19,23,29,31,37]);return Object.assign(C(n),{ans:R3[0],why:`${n}은 1과 ${n} 말고는 나누어떨어지는 수가 없어요. 소수예요.`})}
    if(k===2){const n=pk(r,[4,6,8,10,12,14,16,18]);return Object.assign(C(n),{ans:R3[1],why:`${n} = 2 × ${n/2}라서 약수가 3개 이상이에요. 합성수예요.`})}
    if(k===3){const n=pk(r,TRICKY);return Object.assign(C(n),{ans:R3[1],why:`${two(n)}이에요. 홀수라도 약수가 3개 이상이면 합성수예요.`})}
    if(k===4)return Object.assign(C(1),{ans:R3[2],why:'1은 약수가 1 하나뿐이에요. 소수도 합성수도 아니에요.'});
    if(k===5)return Object.assign(C(2),{ans:R3[0],why:'2는 짝수지만 약수가 1과 2뿐이에요. 짝수인 소수는 2 하나뿐이에요.'});
    if(k===6){const n=pk(r,[25,49,121]);return Object.assign(C(n),{ans:R3[1],why:`${n} = ${Math.sqrt(n)} × ${Math.sqrt(n)}이라 약수가 1, ${Math.sqrt(n)}, ${n}로 3개예요. 합성수예요.`})}
    if(k===7){const n=pk(r,[41,43,47,53,59,61]);return Object.assign(C(n),{ans:R3[0],why:`${n}은 2, 3, 5, 7로 나누어떨어지지 않아요. 약수가 1과 ${n}뿐인 소수예요.`})}
    if(k===8){const n=pk(r,[35,55,65,85,95]);return Object.assign(C(n),{ans:R3[1],why:`${n} = 5 × ${n/5}예요. 합성수예요.`})}
    const n=pk(r,[67,71,73,79,83,89]);return Object.assign(C(n),{ans:R3[0],why:`${n}의 약수는 1과 ${n}뿐이에요. 소수예요.`})}}

HG_TRACKS.register('prime',{
  kind:'concept',
  owlScenes:[
    {lv:1,cap:'장면 ① 직사각형은 몇 가지?',svg:()=>eqSVG('6 = 1 × 6 = 2 × 3'),play:playTiles,beats:[
      {say:'똑같은 정사각형 타일을 빈틈없이 붙여 직사각형을 만들어요. 타일 6개로는 1줄 × 6칸, 2줄 × 3칸, 두 가지가 나와요.'},
      {say:'수를 바꿔 보세요. 직사각형이 <b>한 가지</b>뿐인 수는 어떤 수인가요?',task:'tiles'},
      {say:'2, 3, 5, 7, 11은 한 줄로만 놓여요. 약수가 <b>1과 자기 자신</b>, 2개뿐이에요.'},
      {say:'이런 수를 <span class="kw">소수</span>라고 해요.',big:true,exp:'happy'},
      {say:'4, 6, 8, 9처럼 여러 모양이 되는 수는 약수가 3개 이상이에요. 이런 수를 <span class="kw">합성수</span>라고 해요.'},
      {say:'타일 1개는요? 1은 약수가 1 하나뿐이라 <span class="warn">소수도 합성수도 아니에요</span>.',exp:'warn'}],
      ask:{key:'primeQ',q:'다음 중 <b>소수</b>인 것은?',choices:['1','9','13','15'],ans:'13',hint:'약수가 몇 개인지 세어 봐요.',
        hints:{'1':'1은 약수가 1 하나뿐이에요. 소수는 약수가 2개여야 해요.','9':'9 = 3 × 3이라 약수가 1, 3, 9로 3개예요.','15':'15 = 3 × 5라 약수가 4개예요. 홀수라고 모두 소수는 아니에요.'},
        errs:{'1':'one','9':'odd','15':'odd'},ok:'13의 약수는 1과 13뿐이라 소수예요.'}},
    {lv:1,cap:'장면 ② 1부터 30까지, 소수만 남기려면?',svg:()=>eqSVG('1, 2, 3, …, 30'),play:playSieve,beats:[
      {say:'1부터 30까지 수가 있어요. 이 중에서 소수만 남겨 볼 거예요.'},
      {say:'1을 지우고, 2, 3, 5는 남긴 채 그 배수를 지워 보세요.',task:'sieve'},
      {say:'배수를 지운 수는 2, 3, 5로 나누어떨어지니 약수가 더 있어요. 합성수예요.'},
      {say:'남은 수는 모두 소수예요. 2는 짝수지만 소수, 짝수인 소수는 <b>2 하나뿐</b>이에요.',exp:'happy'}]},
    {lv:1,cap:'장면 ③ 같은 수를 여러 번 곱하면?',svg:()=>powChainSVG(2,5,{res:false}),play:playPow,beats:[
      {say:'2 × 2 × 2 × 2 × 2처럼 같은 수를 여러 번 곱하면 식이 길어져요.'},
      {say:'단추를 눌러 2를 5번 곱한 값을 만들어 보세요.',task:'pow'},
      {say:'2를 5번 곱한 것을 <b>2⁵</b>으로 짧게 써요. 이것을 <span class="kw">거듭제곱</span>이라고 해요.',big:true},
      {say:'곱한 수 2를 <span class="kw">밑</span>, 곱한 횟수 5를 <span class="kw">지수</span>라고 해요.'},
      {say:'2⁵은 2 × 5 = 10이 <span class="warn">아니에요</span>. 2를 5번 곱한 32예요.',exp:'warn'}],
      ask:{key:'powQ',q:'<b>3⁴</b>과 같은 것은?',choices:['3 × 3 × 3 × 3','3 × 4','4 × 4 × 4','3 + 3 + 3 + 3'],ans:'3 × 3 × 3 × 3',hint:'크게 쓴 수와 작게 쓴 수가 무엇인지 떠올려요.',
        hints:{'3 × 4':'작게 쓴 4는 곱하는 수가 아니라 곱한 횟수예요.','4 × 4 × 4':'밑과 지수를 바꿨어요. 여러 번 곱하는 수는 크게 쓴 3이에요.','3 + 3 + 3 + 3':'더하기가 아니라 곱하기를 여러 번 한 것이에요.'},
        errs:{'3 × 4':'mul','4 × 4 × 4':'swap','3 + 3 + 3 + 3':'add'},ok:'3을 4번 곱한 것이 3⁴이에요.'}}
  ],
  owlSummary:['소수: 약수가 1과 자기 자신 2개뿐인 수(2, 3, 5, 7, 11 …) · 합성수: 약수가 3개 이상 · 1은 둘 다 아니에요','거듭제곱: 같은 수를 여러 번 곱한 것 · 2 × 2 × 2 = 2³ (밑 2, 지수 3) · 2³은 2 × 3이 아니에요'],
  schemaQs:[
    {id:'pq1',q:'<b>1</b>은 무엇일까요?',fig:()=>numCardSVG(1),choices:R3,ans:R3[2],hint:'1의 약수는 몇 개인가요?',why:'1은 약수가 1 하나뿐이라 소수도 합성수도 아니에요.'},
    {id:'pq2',q:'<b>2</b>는 짝수예요. 2는 무엇일까요?',fig:()=>numCardSVG(2),choices:R3,ans:R3[0],hint:'2의 약수를 모두 써 봐요.',why:'2의 약수는 1과 2뿐이라 소수예요. 짝수인 소수는 2 하나뿐이에요.'},
    {id:'pq3',q:'<b>51</b>은 홀수예요. 51은 무엇일까요?',fig:()=>numCardSVG(51),choices:R3,ans:R3[1],hint:'3으로 나누어 봐요.',why:'51 = 3 × 17이라 약수가 1, 3, 17, 51로 4개예요. 합성수예요.'},
    {id:'pq4',q:'<b>2⁴</b>의 값은 얼마일까요?',fig:()=>powChainSVG(2,4,{res:false}),choices:['8','16','6'],ans:'16',hint:'2를 몇 번 곱하는지 봐요.',why:'2⁴ = 2 × 2 × 2 × 2 = 16이에요. 2 × 4 = 8이 아니에요.'}
  ],
  firstGuide:[
    {id:'pfg1',tyNo:2,title:'거듭제곱으로 나타내기',problem:'<b>2 × 3 × 2 × 2</b>를 거듭제곱을 써서 나타내고, 그 값을 구하시오.',fig:()=>prodSVG([2,3,2,2]),
      wantChips:['거듭제곱으로 나타낸 식과 그 값','2와 3을 더한 값','곱한 수의 개수'],wantAns:'거듭제곱으로 나타낸 식과 그 값',wantMark:'거듭제곱을 써서 나타내고, 그 값',wantHl:[],
      givenChips:[{k:'a',t:'2 × 3 × 2 × 2',mark:'<b>2 × 3 × 2 × 2</b>',ok:true},{k:'t',t:'2 + 3 + 2 + 2',ok:false},{k:'u',t:'2 × 3',ok:false}],
      teacherEq:'같은 수끼리 모아요 → 2를 <b>3번</b>, 3을 <b>1번</b> 곱했어요',pairHead:'선생님 풀이를 보고 답해 봐요',pairQ:'2를 3번 곱한 것은 거듭제곱으로 어떻게 쓰나요?',pairChoices:['2³','3²','2 × 3'],pairAns:'2³',
      calcPrompt:'2³ × 3 = 8 × 3 = ?',calcAns:24,calcTopic:'pow',calcExplain:'2³ = 2 × 2 × 2 = 8, 8 × 3 = <b>24</b>예요.'}
  ],
  stratRows:[
    ['소수 판별','약수가 2개뿐?','1 ✕ · 2 ○ (짝수인 소수) · 51 = 3 × 17 ✕'],
    ['거듭제곱','곱한 횟수 = 지수','2⁵ = 32 (2 × 5 ✕) · 같은 수끼리 모아 세기']
  ],
  worked:{
    1:{no:1,nm:'소수와 합성수',prob:'1, 2, 9, 17, 21 중에서 소수를 모두 고르시오.',fig:()=>rowsSVG([{lab:'수',vals:[1,2,9,17,21]}]),steps:[
      {t:'① 1 먼저 빼기',hl:[],body:'1은 약수가 1 하나뿐 → 소수도 합성수도 아니에요'},
      {t:'② 약수 세기',hl:[],body:'2 → 1, 2 · 9 → 1, 3, 9 · 17 → 1, 17 · 21 → 1, 3, 7, 21'},
      {t:'③ 약수가 2개뿐인 수',hl:[],body:'소수는 <b>2, 17</b>'}],pitfall:'⚠️ 9, 21처럼 홀수라도 합성수일 수 있어요. 2는 짝수지만 소수예요!'},
    2:{no:2,nm:'거듭제곱으로 나타내기',prob:'2 × 3 × 2 × 3 × 2를 거듭제곱을 써서 나타내시오.',fig:()=>prodSVG([2,3,2,3,2]),steps:[
      {t:'① 같은 수끼리 모으기',hl:[],body:'2 × 2 × 2 × 3 × 3'},
      {t:'② 곱한 횟수 세기',hl:[],body:'2를 <b>3번</b>, 3을 <b>2번</b>'},
      {t:'③ 거듭제곱으로 쓰기',hl:[],body:'<b>2³ × 3²</b>'}],pitfall:'⚠️ 2³은 2 × 3이 아니에요. 2를 3번 곱한 8이에요!'}
  },
  compoundList:[
    {id:'C1',nm:'복합 ① · 소수의 개수를 지수로',sub:'범위 안의 소수를 세고, 그 수만큼 2를 곱하기'},
    {id:'C2',nm:'복합 ② · 조건에 맞는 수의 거듭제곱',sub:'조건에 맞는 소수·합성수를 찾고 거듭제곱의 값 구하기'}
  ],
  genCompound:{
    C1:seed=>{const R=[[1,10],[10,20],[20,30],[1,12],[30,40],[40,50]],[a,b]=R[(seed>>>0)%R.length];let c=0;for(let k=a;k<=b;k++)if(isPrime(k))c++;
      return njP({id:'C1',combo:[1,2],comboWhy:'① 범위 안의 소수 세기(유형 1) → ② 거듭제곱의 값(유형 2)',ptype:'prime:c1',
        title:`${a}부터 ${b}까지의 자연수 중에서 소수의 개수를 a라 할 때, 2<sup>a</sup>의 값을 구하시오.`,fig:null,finalQ:'2<sup>a</sup>의 값은?',
        steps:[{tag:'1단계 · 소수 세기',q:`${a}부터 ${b}까지 소수는 몇 개인가요?`,type:'num',ans:c,suffix:'개',hint:'1은 소수가 아니에요. 수마다 약수가 2개뿐인지 봐요.'},
          {tag:'2단계 · 거듭제곱의 값',q:`2를 ${c}번 곱하면?`,type:'num',ans:Math.pow(2,c),hint:`2 × 2 × … (2를 ${c}번)`,ok:`${pw(2,c)} = ${Math.pow(2,c)}`}]})},
    C2:seed=>{const R=/** @type {[string,number,number][]} */([['가장 작은 두 자리 소수',11,2],['10보다 작은 가장 큰 소수',7,3],['20보다 작은 가장 큰 소수',19,2],['가장 작은 합성수',4,3],['가장 작은 소수',2,5],['가장 큰 한 자리 합성수',9,2]]),[t,n,e]=R[(seed>>>0)%R.length];
      return njP({id:'C2',combo:[1,2],comboWhy:'① 조건에 맞는 수 찾기(유형 1) → ② 거듭제곱의 값(유형 2)',ptype:'prime:c2',
        title:`${t}를 p라 할 때, p<sup>${e}</sup>의 값을 구하시오.`,fig:null,finalQ:`p<sup>${e}</sup>의 값은?`,
        steps:[{tag:'1단계 · p 찾기',q:`${t}는?`,type:'num',ans:n,hint:'1은 소수도 합성수도 아니에요. 2는 소수예요.'},
          {tag:'2단계 · 거듭제곱의 값',q:`${n}를 ${e}번 곱하면?`,type:'num',ans:Math.pow(n,e),hint:`${Array(e).fill(n).join(' × ')}`,ok:`${pw(n,e)} = ${Math.pow(n,e)}`}]})}
  },
  t3PracticeCids:['C1','C2'],
  /* 🌿 유형 2만 계단(유형 1은 판단형). 마무리에 거듭제곱이 아닌 문제(같은 수 더하기) 한 문제 */
  ladder:LD.prime,
  ladderOdd:LD.primeOdd
});
const sp=HG_TRACKS.specs.prime;
sp.schemaRapid=primeRapid;
sp.t1Check=sp.schemaQs.map(q=>({id:'t1'+q.id,kind:q.id,q:q.q,fig:q.fig,choices:q.choices,ans:q.ans,hint:q.hint,why:q.why})).concat([
  {id:'t1pbig',kind:'t1pbig',q:'1부터 20까지의 자연수 중에서 <b>소수</b>는 모두 몇 개인가요?',fig:()=>rowsSVG([{lab:'1 ~ 10',vals:[1,2,3,4,5,6,7,8,9,10]},{lab:'11 ~ 20',vals:[11,12,13,14,15,16,17,18,19,20]}]),
    choices:['7개','8개','9개','10개'],ans:'8개',hint:'1은 소수가 아니고, 2는 소수예요.',why:'2, 3, 5, 7, 11, 13, 17, 19로 8개예요.'}]);
})();
