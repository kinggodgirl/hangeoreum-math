/* [T132] 차시 pfac — 소인수분해 · 약수의 개수 · 제곱인 수. 글 + 등록(HG_TRACKS.register).
 * 그림·조작은 lessons/_prime/parts.js와 js/06p-unit-prime.js, 🌿 계단 문제는 lessons/_prime/ladder.js.
 * 숫자를 바꾸면 옆 그림(fig) 숫자도 같이 바꿔요. 글은 AI가 썼고 선생님 검토 전이에요.
 */
(()=>{
'use strict';
const P=window.HG_LES._prime,LD=window.HG_LES._primeLadder;
const {njP,fac,facTxt,nDiv,facChoices,sqOf,ladderSVG,divTableSVG,eqSVG,playDivide}=P;

HG_TRACKS.register('pfac',{
  kind:'proc',
  owlScenes:[
    {lv:1,cap:'장면 ① 소수들만의 곱으로 나타내려면?',svg:()=>eqSVG('72 = 8 × 9'),play:playDivide,beats:[
      {say:'72를 곱셈으로 나타내 볼게요. 72 = 8 × 9도 되지만, 8과 9는 소수가 아니에요.'},
      {say:'72를 나누어떨어지는 소수로 계속 나눠 보세요. 몫이 소수가 되면 멈춰요.',task:'div'},
      {say:'72 = 2 × 2 × 2 × 3 × 3 = 2³ × 3². 곱한 수가 모두 소수예요.'},
      {say:'72의 약수 중에서 소수인 2와 3을 72의 <span class="kw">소인수</span>라고 해요.'},
      {say:'자연수를 소인수만의 곱으로 나타내는 것을 <span class="kw">소인수분해</span>라고 해요.',big:true,exp:'happy'}],
      ask:{key:'pfacQ',q:'<b>60</b>을 소인수분해한 것은?',choices:['2² × 3 × 5','4 × 15','2² × 15','1 × 2² × 3 × 5'],ans:'2² × 3 × 5',hint:'곱한 수가 모두 소수인지 봐요.',
        hints:{'4 × 15':'4와 15는 소수가 아니에요. 더 나눌 수 있어요.','2² × 15':'15 = 3 × 5로 더 나눌 수 있어요.','1 × 2² × 3 × 5':'1은 소수가 아니라서 소인수분해에 쓰지 않아요.'},
        errs:{'4 × 15':'notprime','2² × 15':'notprime','1 × 2² × 3 × 5':'one'},ok:'60 = 2² × 3 × 5, 곱한 수가 모두 소수예요.'}},
    {lv:1,cap:'장면 ② 약수는 몇 개일까?',svg:()=>eqSVG('12 = 2² × 3'),
      play:HG_PICK({key:'cnt',at:0,predict:true,choices:['3개','5개','6개'],goal:'12 = 2² × 3의 약수는 몇 개일지 예상해 보세요',ans:'6개',ok:'좋은 예상이에요! 표로 확인해 봐요.',no:'이제 표로 확인해 봐요.'}),beats:[
      {say:'12 = 2² × 3이에요. 12의 약수는 몇 개일까요?',task:'cnt'},
      {say:'2²의 약수 1, 2, 2²을 세로에, 3의 약수 1, 3을 가로에 써요.',fig:()=>divTableSVG(2,2,3,1,{blank:true})},
      {say:'칸마다 곱하면 1, 3, 2, 6, 4, 12. 12의 약수가 하나도 빠짐없이 나와요.',fig:()=>divTableSVG(2,2,3,1)},
      {say:'칸 수는 (2 + 1) × (1 + 1) = <span class="num">6</span>, 약수는 6개예요.'},
      {say:'약수의 개수 = (지수 + 1)끼리의 곱',big:true,exp:'happy'}],
      ask:{key:'cntQ',q:'<b>2³ × 5</b>의 약수의 개수는?',choices:['8개','3개','4개','6개'],ans:'8개',hint:'지수에 1을 더해 곱해요.',
        hints:{'3개':'지수끼리 곱했어요(3 × 1). 1도 약수라서 지수에 1을 더해요.','4개':'5의 약수 1, 5도 함께 세어야 해요.','6개':'지수에 1을 더한 뒤 더하지 말고 곱해요.'},
        errs:{'3개':'nopl','4개':'half','6개':'add'},ok:'(3 + 1) × (1 + 1) = 8개예요.'}},
    {lv:1,cap:'장면 ③ 어떤 수의 제곱이 되려면?',svg:()=>eqSVG('12 = 2² × 3'),
      play:HG_PICK({key:'sq',at:0,predict:true,choices:['2','3','4'],goal:'12에 어떤 수를 곱해야 어떤 자연수의 제곱이 될지 예상해 보세요',ans:'3',ok:'좋은 예상이에요! 확인해 봐요.',no:'이제 지수를 보며 확인해 봐요.'}),beats:[
      {say:'36 = 6 × 6 = 6²처럼 어떤 자연수의 제곱인 수가 있어요. 12에 가장 작은 수를 곱해 이런 수를 만들어 볼게요.',task:'sq'},
      {say:'6² = 2² × 3². 제곱인 수를 소인수분해하면 지수가 모두 <b>짝수</b>예요.',fig:()=>eqSVG('36 = 6² = 2² × 3²')},
      {say:'12 = 2² × 3에서 지수가 홀수인 소인수는 3이에요. 3을 곱하면 2² × 3² = 36 = 6²!',fig:()=>eqSVG('12 × 3 = 2² × 3² = 6²')},
      {say:'지수가 홀수인 소인수를 곱해요',big:true,exp:'happy'}]}
  ],
  owlSummary:['소인수분해: 작은 소수부터 나누어 몫이 소수가 될 때까지 · 72 = 2³ × 3²','약수의 개수: aᵐ × bⁿ → (m + 1) × (n + 1) · 1도 약수예요','제곱인 수: 지수가 모두 짝수 · 지수가 홀수인 소인수를 곱해요'],
  schemaQs:[
    {id:'fq1',q:'<b>72 = 8 × 9</b>는 소인수분해일까요?',fig:()=>eqSVG('72 = 8 × 9'),choices:['맞아요','아니에요'],ans:'아니에요',hint:'8과 9가 소수인지 봐요.',why:'8과 9는 소수가 아니에요. 72 = 2³ × 3²처럼 소수만의 곱이어야 해요.'},
    {id:'fq2',q:'<b>2³ × 5</b>의 약수의 개수는 3 × 1 = 3개일까요?',fig:()=>divTableSVG(2,3,5,1,{blank:true}),choices:['맞아요','아니에요'],ans:'아니에요',hint:'1도 약수예요. 표의 줄과 칸을 세어 봐요.',why:'(3 + 1) × (1 + 1) = 8개예요. 1도 약수라서 지수에 1씩 더해요.'},
    {id:'fq3',q:'제곱인 수 <b>36 = 2² × 3²</b>처럼, 제곱인 수를 소인수분해하면 지수는 어떤 수일까요?',fig:()=>eqSVG('36 = 2² × 3²'),choices:['짝수','홀수','1'],ans:'짝수',hint:'6 × 6에서 2와 3이 각각 몇 번 나오는지 봐요.',why:'같은 수를 두 번 곱하니 소인수마다 짝을 이뤄 지수가 짝수예요.'}
  ],
  firstGuide:[
    {id:'ffg1',tyNo:1,title:'유형 1 · 소인수분해하기',problem:'<b>24</b>를 소인수분해하시오.',fig:()=>ladderSVG(24),
      wantChips:['24를 소수만의 곱으로','24의 약수','24의 배수'],wantAns:'24를 소수만의 곱으로',wantHl:[],
      givenChips:[{k:'a',t:'24 ÷ 2 = 12',ok:true},{k:'b',t:'몫이 소수가 될 때까지 나누기',ok:true},{k:'t',t:'24 = 4 × 6',ok:false}],
      teacherEq:'24 → 12 → 6 → 3, 2로 <b>3번</b> 나누고 마지막 몫 3 → 2³ × 3',pairQ:'마지막 몫 3에서 멈춘 까닭은?',pairChoices:['3은 소수라 더 나눌 수 없어서','3은 홀수라서','3번 나눠서'],pairAns:'3은 소수라 더 나눌 수 없어서',
      calcPrompt:'확인: 2³ × 3 = 8 × 3 = ?',calcAns:24,calcTopic:'mul',calcExplain:'2³ = 8, 8 × 3 = <b>24</b>, 처음 수와 같아요.'},
    {id:'ffg2',tyNo:2,title:'유형 2 · 약수의 개수 구하기',problem:'<b>2² × 3</b>의 약수의 개수를 구하시오.',fig:()=>divTableSVG(2,2,3,1,{blank:true}),
      wantChips:['약수의 개수','약수의 합','가장 큰 약수'],wantAns:'약수의 개수',wantHl:[],
      givenChips:[{k:'a',t:'2²의 약수 1, 2, 4 → 3개',ok:true},{k:'b',t:'3의 약수 1, 3 → 2개',ok:true},{k:'t',t:'지수끼리 곱 2 × 1',ok:false}],
      teacherEq:'세로 (2 + 1)줄 × 가로 (1 + 1)칸 = 3 × 2',pairQ:'지수에 1을 더하는 까닭은?',pairChoices:['1도 약수라서','계산을 쉽게 하려고','소수가 하나 더 있어서'],pairAns:'1도 약수라서',
      calcPrompt:'3 × 2 = ? (개)',calcAns:6,calcTopic:'mul',calcExplain:'3 × 2 = <b>6개</b>예요. 1, 2, 3, 4, 6, 12'},
    {id:'ffg3',tyNo:3,title:'유형 3 · 제곱인 수 만들기',problem:'<b>18</b>에 가장 작은 자연수를 곱하여 어떤 자연수의 제곱이 되게 할 때, 곱하는 수를 구하시오.',fig:()=>eqSVG('18 = 2 × 3²'),
      wantChips:['곱해야 할 가장 작은 수','18의 약수','18의 제곱'],wantAns:'곱해야 할 가장 작은 수',wantHl:[],
      givenChips:[{k:'a',t:'18 = 2 × 3²',ok:true},{k:'b',t:'2의 지수 1은 홀수',ok:true},{k:'t',t:'3의 지수 2는 홀수',ok:false}],
      teacherEq:'지수가 홀수인 소인수는 <b>2</b> → 2를 곱하면 2² × 3²',pairQ:'3은 곱하지 않아도 되는 까닭은?',pairChoices:['3의 지수 2가 이미 짝수라서','3이 홀수라서','3이 2보다 커서'],pairAns:'3의 지수 2가 이미 짝수라서',
      calcPrompt:'18 × 2 = ?',calcAns:36,calcTopic:'mul',calcExplain:'18 × 2 = <b>36</b> = 6²이에요.'}
  ],
  stratRows:[
    ['소인수분해','작은 소수부터 나누기','몫이 소수가 될 때까지 · 1은 쓰지 않아요'],
    ['약수의 개수','(지수 + 1)끼리 곱','2³ × 3² → 4 × 3 = 12개'],
    ['제곱인 수','지수가 모두 짝수','지수가 홀수인 소인수를 곱해요']
  ],
  worked:{
    1:{no:1,nm:'소인수분해하기',prob:'90을 소인수분해하시오.',fig:()=>ladderSVG(90),steps:[
      {t:'① 작은 소수부터 나누기',hl:[],body:'90 ÷ 2 = 45 → 45 ÷ 3 = 15 → 15 ÷ 3 = 5'},
      {t:'② 몫이 소수면 멈추기',hl:[],body:'5는 소수 → 90 = 2 × 3 × 3 × 5'},
      {t:'③ 거듭제곱으로',hl:[],body:'90 = <b>2 × 3² × 5</b>'}],pitfall:'⚠️ 90 = 9 × 10에서 멈추면 안 돼요. 9와 10은 소수가 아니에요!'},
    2:{no:2,nm:'약수의 개수',prob:'72의 약수의 개수를 구하시오.',fig:()=>divTableSVG(2,3,3,2,{blank:true}),steps:[
      {t:'① 소인수분해',hl:[],body:'72 = 2³ × 3²'},
      {t:'② 지수에 1씩 더하기',hl:[],body:'2³ → 4줄, 3² → 3칸'},
      {t:'③ 곱하기',hl:[],body:'4 × 3 = <b>12개</b>'}],pitfall:'⚠️ 지수끼리(3 × 2) 곱하면 1을 빠뜨려요!'},
    3:{no:3,nm:'제곱인 수 만들기',prob:'48에 가장 작은 자연수를 곱하여 어떤 자연수의 제곱이 되게 하시오.',fig:()=>eqSVG('48 = 2⁴ × 3'),steps:[
      {t:'① 소인수분해',hl:[],body:'48 = 2⁴ × 3'},
      {t:'② 지수가 홀수인 소인수',hl:[],body:'2⁴는 이미 짝수, <b>3</b>의 지수 1은 홀수'},
      {t:'③ 곱하기',hl:[],body:'48 × <b>3</b> = 144 = 12²'}],pitfall:'⚠️ 48 × 48처럼 크게 곱하지 않아요. 가장 작은 수는 지수가 홀수인 소인수만!'}
  },
  compoundList:[
    {id:'C1',nm:'복합 ① · 소인수분해해서 약수의 개수',sub:'소인수분해 → (지수 + 1)끼리 곱'},
    {id:'C2',nm:'복합 ② · 두 번째로 작은 수 곱하기',sub:'제곱인 수를 만드는 수 중 두 번째로 작은 수'}
  ],
  genCompound:{
    C1:seed=>{const N=[36,48,60,72,90,100,108,84,120],n=N[(seed>>>0)%N.length],F=fac(n),c=nDiv(F);
      return njP({id:'C1',combo:[1,2],comboWhy:'① 소인수분해(유형 1) → ② 약수의 개수(유형 2)',ptype:'pfac:c1',
        title:`<b>${n}</b>의 약수의 개수를 구하시오.`,fig:null,finalQ:'약수는 모두 몇 개인가요?',
        steps:[{tag:'1단계 · 소인수분해',q:`${n}를 소인수분해한 것은?`,type:'choice',choices:facChoices(n,seed),ans:facTxt(F),hint:'작은 소수부터 나누어 봐요.'},
          {tag:'2단계 · 약수의 개수',q:`${facTxt(F)}의 약수는 몇 개인가요?`,type:'num',ans:c,suffix:'개',hint:'지수에 1씩 더해 곱해요.',ok:`${F.map(x=>`(${x[1]} + 1)`).join(' × ')} = ${c}개`}]})},
    C2:seed=>{const N=[12,18,20,27,28,45,48,50,75],n=N[(seed>>>0)%N.length],S=sqOf(n),x2=S.k*4;
      return njP({id:'C2',combo:[1,3],comboWhy:'① 소인수분해(유형 1) → ② 제곱인 수 만들기(유형 3)',ptype:'pfac:c2',
        title:`<b>${n}</b>에 자연수 x를 곱하여 어떤 자연수의 제곱이 되게 하려고 해요. x가 될 수 있는 수 중에서 <b>두 번째로 작은 수</b>를 구하시오.`,fig:null,finalQ:'두 번째로 작은 x는?',
        steps:[{tag:'1단계 · 가장 작은 x',q:`${n} = ${facTxt(S.F)}. 가장 작은 x는?`,type:'num',ans:S.k,hint:'지수가 홀수인 소인수를 곱해요.'},
          {tag:'2단계 · 두 번째로 작은 x',q:`x = ${S.k} × (제곱인 수)도 돼요. 두 번째로 작은 x는?`,type:'num',ans:x2,hint:`${S.k} × 2²을 생각해 봐요.`,ok:`x = ${S.k} × 2² = ${x2} → ${n} × ${x2} = ${n*x2} = ${Math.round(Math.sqrt(n*x2))}²`}]})}
  },
  t3PracticeCids:['C1','C2'],
  /* 🌿 유형 1 · 2 · 3 모두 계단. 문제는 lessons/_prime/ladder.js */
  ladder:LD.pfac
});
})();
