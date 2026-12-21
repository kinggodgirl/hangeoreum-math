/* [T133] Ⅲ 문자와 식 — 임시판 차시 글 + 등록(7차시). 문제 생성기는 js/06x-unit-expr.js, 공용 틀은 js/06k-temp-kit.js.
   임시판이라 부엉 쌤 장면은 차시마다 한 장면(먼저 골라 보기 → 이름 붙이기 → 확인 질문)이에요. 🌿 계단 · 조작 그림은 선생님 검토 뒤에.
   글은 AI가 썼고 선생님 검토 전이에요. */
(()=>{
'use strict';
const K=window.HG_TEMP,{eqSVG,njP,lin,sg,scene,guide,spec}=K;
const E=(...l)=>()=>eqSVG(l);
const cf=(id,combo,why,title,figL,finalQ,steps)=>njP({id,combo,comboWhy:why,ptype:'cmp:'+id,title,fig:figL?K.fig(()=>eqSVG(figL)):null,finalQ,steps});

/* ── Ⅲ-1 문자의 사용과 식의 값 ── */
HG_TRACKS.register('xvar',spec('xvar',{
  owlScenes:[scene({cap:'장면 ① 사과 개수가 바뀌어도 쓸 수 있는 식은?',svg:E('~사과 1개 = 700원','사과 2개 → 700 × 2','사과 3개 → 700 × 3','!사과 ?개 → ?'),key:'xv',
    intro:'사과 한 개가 700원이에요. 2개, 3개일 때 값을 식으로 써 봤어요.',pick:'몇 개를 사든 한 번에 쓸 수 있는 식을 골라 보세요.',
    choices:['700 × x','700 + x','700 × 10'],ans:'700 × x',ok:'맞아요! 개수 자리에 x를 넣으면 몇 개든 쓸 수 있어요.',no:'2개, 3개일 때 식에서 바뀌는 자리가 어디인지 봐요.',
    after:[{say:'바뀌는 수 대신 <span class="kw">문자</span>를 쓰면 여러 경우를 한 식으로 나타낼 수 있어요.'},
      {say:'700 × x는 곱셈 기호를 생략해서 <b>700x</b>로 써요. 수를 문자 앞에 써요.',big:true},
      {say:'x에 5를 넣으면 700 × 5 = 3500. 이렇게 구한 값을 <span class="kw">식의 값</span>이라고 해요.',exp:'happy'}],
    ask:{key:'xvQ',q:'<b>b × a × 4</b>를 곱셈 기호를 생략해 나타내면?',choices:['4ab','ba4','4 + ab'],ans:'4ab',hint:'수는 앞에, 문자는 알파벳 순서예요.',
      hints:{'ba4':'수는 문자 앞에 써요.','4 + ab':'곱셈이라서 + 가 들어가지 않아요.'},errs:{'ba4':'order','4 + ab':'plus'},ok:'수 4를 앞에, 문자는 a, b 순서로 4ab예요.'}})],
  owlSummary:['바뀌는 수 대신 문자를 쓰면 여러 경우를 한 식으로 나타낼 수 있어요','곱셈 기호는 생략해요: 수를 앞에, 문자는 알파벳 순서, 같은 문자의 곱은 거듭제곱','식의 값: 문자에 수를 넣어 계산한 값 · 음수는 괄호를 쳐서 넣어요'],
  firstGuide:[
    guide('xvar',1,{title:'문자를 사용한 식 세우기',problem:'한 권에 <b>800원</b>인 공책 <b>x권</b>의 값을 식으로 나타내시오.',
      wantChips:['공책 x권의 값','공책 1권의 값','공책의 수'],wantAns:'공책 x권의 값',wantMark:'값을 식으로',givenChips:[{k:'a',t:'한 권에 800원',mark:'한 권에 <b>800원</b>',ok:true},{k:'b',t:'x권',mark:'<b>x권</b>',ok:true},{k:'t',t:'800권',ok:false}],
      teacherEq:'(1권 값) × (권 수) → 800 × x',pairQ:'800 + x가 아닌 까닭은?',pairChoices:['권 수만큼 800원을 거듭 더하니까 곱셈','더하기가 더 쉬워서','x가 800보다 작아서'],pairAns:'권 수만큼 800원을 거듭 더하니까 곱셈',
      calcPrompt:'x = 3일 때 800x의 값은? (원)',calcAns:2400,calcTopic:'sub',calcExplain:'800 × 3 = <b>2400</b>원이에요.'}),
    guide('xvar',2,{title:'곱셈 기호 생략하기',problem:'<b>y × 3 × x</b>를 곱셈 기호를 생략하여 나타내시오.',
      wantChips:['곱셈 기호를 생략한 식','식의 값','3과 x의 합'],wantAns:'곱셈 기호를 생략한 식',wantMark:'곱셈 기호를 생략하여',givenChips:[{k:'a',t:'y × 3 × x',mark:'<b>y × 3 × x</b>',ok:true},{k:'t',t:'y + 3 + x',ok:false},{k:'u',t:'y × 3',ok:false}],
      teacherEq:'수를 앞에 → 문자는 알파벳 순서로 써요',pairQ:'3을 맨 앞에 쓰는 까닭은?',pairChoices:['수는 문자 앞에 쓰기로 약속해서','3이 가장 커서','x보다 먼저 나와서'],pairAns:'수는 문자 앞에 쓰기로 약속해서',
      calcPrompt:'x = 2, y = 5일 때 3xy의 값은?',calcAns:30,calcTopic:'sub',calcExplain:'3 × 2 × 5 = <b>30</b>이에요.'}),
    guide('xvar',3,{title:'식의 값 구하기',problem:'<b>x = −3</b>일 때, <b>2x + 7</b>의 값을 구하시오.',
      wantChips:['2x + 7의 값','x의 값','2와 7의 합'],wantAns:'2x + 7의 값',wantMark:'<b>2x + 7</b>의 값',givenChips:[{k:'a',t:'x = −3',mark:'<b>x = −3</b>',ok:true},{k:'t',t:'x = 3',ok:false},{k:'u',t:'x = 7',ok:false}],
      teacherEq:'x 자리에 −3을 <b>괄호로</b> 넣어요 → 2 × (−3) + 7',pairQ:'−3을 넣을 때 괄호를 치는 까닭은?',pairChoices:['곱셈과 뺄셈이 헷갈리지 않게','괄호가 있어야 예뻐서','답이 커지게'],pairAns:'곱셈과 뺄셈이 헷갈리지 않게',
      calcPrompt:'2 × (−3) + 7 = ?',calcAns:1,calcTopic:'signmul',calcExplain:'2 × (−3) = −6, −6 + 7 = <b>1</b>이에요.'})],
  worked:{
    1:{no:1,nm:'식 세우기',prob:'가로가 x cm, 세로가 4 cm인 직사각형의 둘레를 식으로 나타내시오.',fig:E('~가로 x cm','~세로 4 cm','!둘레 = ?'),steps:[
      {t:'① 말로 식 쓰기',hl:[],body:'둘레 = (가로 + 세로) × 2'},{t:'② 문자와 수 넣기',hl:[],body:'(x + 4) × 2'},{t:'③ × 생략',hl:[],body:'<b>2(x + 4)</b> cm'}],pitfall:'⚠️ 2x + 4라고 쓰면 세로를 한 번만 더한 거예요!'},
    2:{no:2,nm:'× 생략',prob:'a × b × (−2) × a를 곱셈 기호를 생략하여 나타내시오.',fig:E('a × b × (−2) × a'),steps:[
      {t:'① 수를 앞으로',hl:[],body:'−2'},{t:'② 같은 문자는 거듭제곱',hl:[],body:'a × a = a²'},{t:'③ 알파벳 순서',hl:[],body:'<b>−2a²b</b>'}],pitfall:'⚠️ −2ab²로 쓰면 b를 두 번 곱한 게 돼요!'},
    3:{no:3,nm:'식의 값',prob:'x = −2일 때, x² − 3x의 값을 구하시오.',fig:E('x² − 3x','~x = −2'),steps:[
      {t:'① 괄호 쳐서 넣기',hl:[],body:'(−2)² − 3 × (−2)'},{t:'② 각각 계산',hl:[],body:'4 + 6'},{t:'③ 값',hl:[],body:'<b>10</b>'}],pitfall:'⚠️ −2²으로 쓰면 −4가 돼요. 괄호를 꼭 쳐요!'}},
  compoundList:[{id:'C1',nm:'복합 ① · 식 세우고 값 구하기',sub:'문자로 식 → 수를 넣어 값'},{id:'C2',nm:'복합 ② · × 생략한 식의 값',sub:'식 간단히 → 음수 넣기'}],
  genCompound:{
    C1:seed=>{const p=[500,600,700,800,900][(seed>>>0)%5],x=3+seed%5;return cf('C1',[1,3],'① 식 세우기(유형 1) → ② 식의 값(유형 3)',`한 개에 <b>${p}원</b>인 빵 x개의 값을 식으로 나타내고, x = ${x}일 때 그 값을 구하시오.`,null,'빵 값은?',
      [{tag:'1단계 · 식 세우기',q:'빵 x개의 값을 나타낸 식은?',type:'choice',choices:K.choices(`${p}x`,[`${p} + x`,`x − ${p}`],seed),ans:`${p}x`,hint:'(한 개 값) × (개수)'},
       {tag:'2단계 · 식의 값',q:`x = ${x}일 때 값은? (원)`,type:'num',ans:p*x,suffix:'원',hint:`${p} × ${x}`,ok:`${p} × ${x} = ${p*x}원`}])},
    C2:seed=>{const a=2+seed%4,x=-(1+seed%4);return cf('C2',[2,3],'① × 생략(유형 2) → ② 음수를 넣어 식의 값(유형 3)',`<b>a × ${a} × a</b>를 곱셈 기호를 생략해 나타내고, a = ${sg(x)}일 때 그 값을 구하시오.`,null,'식의 값은?',
      [{tag:'1단계 · × 생략',q:'× 를 생략한 식은?',type:'choice',choices:K.choices(`${a}a²`,[`${2*a}a`,`a${a}a`],seed),ans:`${a}a²`,hint:'수를 앞에, 같은 문자는 거듭제곱'},
       {tag:'2단계 · 식의 값',q:`a = ${sg(x)}일 때 값은?`,type:'sn',ans:a*x*x,hint:`${a} × (${sg(x)})², 음수의 제곱은 양수예요.`,ok:`${a} × ${x*x} = ${a*x*x}`}])}}
}));

/* ── Ⅲ-2 일차식과 수의 곱셈, 나눗셈 ── */
HG_TRACKS.register('xlin',spec('xlin',{
  owlScenes:[scene({cap:'장면 ① 3(2x + 1)을 그림으로 보면?',svg:E('~(2x + 1) 묶음','~(2x + 1) 묶음','~(2x + 1) 묶음','!모두 합하면?'),key:'xl',
    intro:'2x + 1 묶음이 3개 있어요. 이것을 3(2x + 1)이라고 써요.',pick:'세 묶음을 모두 합하면 어떻게 될지 골라 보세요.',
    choices:['6x + 3','6x + 1','2x + 3'],ans:'6x + 3',ok:'맞아요! x는 2개씩 3묶음, 1도 3묶음이에요.',no:'묶음마다 2x와 1이 함께 들어 있어요. 둘 다 3번씩 모여요.',
    after:[{say:'괄호 밖의 수를 괄호 안 <b>모든 항</b>에 곱해요. 이것이 분배법칙이에요.',big:true},
      {say:'2x처럼 수와 문자의 곱 하나하나를 <span class="kw">항</span>, x 앞의 수 2를 <span class="kw">계수</span>라고 해요.'},
      {say:'2x + 1처럼 차수가 1인 다항식을 <span class="kw">일차식</span>이라고 해요.',exp:'happy'}],
    ask:{key:'xlQ',q:'<b>−2(3x − 4)</b>를 계산하면?',choices:['−6x + 8','−6x − 4','−6x − 8','6x − 8'],ans:'−6x + 8',hint:'−2를 두 항에 모두, 부호까지 곱해요.',
      hints:{'−6x − 4':'−4에도 −2를 곱해야 해요.','−6x − 8':'(−2) × (−4)는 음수 × 음수라 양수예요.','6x − 8':'(−2) × 3x의 부호를 다시 봐요.'},errs:{'−6x − 4':'one','−6x − 8':'sign','6x − 8':'sign'},ok:'(−2) × 3x = −6x, (−2) × (−4) = +8이에요.'}})],
  owlSummary:['항: 수와 문자의 곱 하나 · 계수: 문자 앞의 수(부호까지) · 상수항: 수만 있는 항','일차식: 차수가 1인 다항식','수 × (일차식): 괄호 안 모든 항에 곱해요 · (일차식) ÷ 수: 모든 항을 나눠요'],
  firstGuide:[
    guide('xlin',1,{title:'항 · 계수 · 차수',problem:'다항식 <b>4x − 7</b>에서 x의 계수와 상수항을 구하시오.',
      wantChips:['x의 계수와 상수항','항의 개수','식의 값'],wantAns:'x의 계수와 상수항',givenChips:[{k:'a',t:'4x − 7',mark:'<b>4x − 7</b>',ok:true},{k:'t',t:'4x + 7',ok:false},{k:'u',t:'7x − 4',ok:false}],
      teacherEq:'항은 4x와 −7 → <b>부호까지</b> 읽어요',pairQ:'상수항이 7이 아니라 −7인 까닭은?',pairChoices:['빼기 기호가 그 항의 부호라서','7보다 작아서','항이 두 개라서'],pairAns:'빼기 기호가 그 항의 부호라서',
      calcPrompt:'x의 계수와 상수항의 합은?',calcAns:-3,calcTopic:'signed',calcExplain:'4 + (−7) = <b>−3</b>이에요.'}),
    guide('xlin',2,{title:'수와 일차식의 곱셈',problem:'<b>3(2x − 5)</b>를 계산하시오.',
      wantChips:['계산한 식','x의 값','식의 값'],wantAns:'계산한 식',wantMark:'계산',givenChips:[{k:'a',t:'3(2x − 5)',mark:'<b>3(2x − 5)</b>',ok:true},{k:'t',t:'3 + (2x − 5)',ok:false},{k:'u',t:'2x − 5',ok:false}],
      teacherEq:'괄호 안 <b>모든 항</b>에 3을 곱해요 → 3 × 2x + 3 × (−5)',pairQ:'−5에도 3을 곱하는 까닭은?',pairChoices:['괄호 안 모든 항에 곱하니까','−5가 음수라서','계산을 길게 하려고'],pairAns:'괄호 안 모든 항에 곱하니까',
      calcPrompt:'3 × (−5) = ?',calcAns:-15,calcTopic:'signmul',calcExplain:'부호가 다르면 음수, <b>−15</b>예요.'})],
  worked:{
    1:{no:1,nm:'항과 계수',prob:'다항식 −x² + 5x − 2에서 x²의 계수, x의 계수, 상수항, 차수를 구하시오.',fig:E('−x² + 5x − 2'),steps:[
      {t:'① 항 나누기',hl:[],body:'−x², 5x, −2'},{t:'② 계수 읽기',hl:[],body:'x²의 계수 −1, x의 계수 5, 상수항 −2'},{t:'③ 차수',hl:[],body:'가장 큰 차수 <b>2</b>'}],pitfall:'⚠️ −x²의 계수는 −1이에요. 1을 생략했을 뿐이에요!'},
    2:{no:2,nm:'일차식 ÷ 수',prob:'(8x − 12) ÷ 4를 계산하시오.',fig:E('(8x − 12) ÷ 4'),steps:[
      {t:'① 모든 항을 나누기',hl:[],body:'8x ÷ 4, (−12) ÷ 4'},{t:'② 계산',hl:[],body:'2x, −3'},{t:'③ 결과',hl:[],body:'<b>2x − 3</b>'}],pitfall:'⚠️ 2x − 12처럼 앞 항만 나누면 틀려요!'}},
  compoundList:[{id:'C1',nm:'복합 ① · 계산하고 계수 찾기',sub:'분배법칙 → x의 계수'},{id:'C2',nm:'복합 ② · 계산하고 상수항 찾기',sub:'나눗셈 → 상수항'}],
  genCompound:{
    C1:seed=>{const k=-(2+seed%3),a=1+seed%4,b=2+seed%5;return cf('C1',[2,1],'① 수와 일차식의 곱셈(유형 2) → ② x의 계수(유형 1)',`<b>${k<0?'('+sg(k).replace(' ','')+')':k}(${lin(a,-b)})</b>를 계산했을 때 x의 계수를 구하시오.`,null,'x의 계수는?',
      [{tag:'1단계 · 계산',q:'계산한 식은?',type:'choice',choices:K.choices(lin(k*a,-k*b),[lin(k*a,-b),lin(k*a,k*b)],seed),ans:lin(k*a,-k*b),hint:'두 항에 모두, 부호까지 곱해요.'},
       {tag:'2단계 · x의 계수',q:'x의 계수는?',type:'sn',ans:k*a,hint:'x 앞의 수를 부호까지 읽어요.',ok:`x의 계수 ${k*a}`}])},
    C2:seed=>{const k=2+seed%3,a=1+seed%3,b=1+seed%4;return cf('C2',[2,1],'① 일차식 ÷ 수(유형 2) → ② 상수항(유형 1)',`<b>(${lin(a*k,-b*k)}) ÷ ${k}</b>를 계산했을 때 상수항을 구하시오.`,null,'상수항은?',
      [{tag:'1단계 · 계산',q:'계산한 식은?',type:'choice',choices:K.choices(lin(a,-b),[lin(a,-b*k),lin(a*k,-b)],seed),ans:lin(a,-b),hint:'모든 항을 나눠요.'},
       {tag:'2단계 · 상수항',q:'상수항은?',type:'sn',ans:-b,hint:'수만 있는 항을 부호까지 읽어요.',ok:`상수항 ${-b}`}])}}
}));

/* ── Ⅲ-3 일차식의 덧셈과 뺄셈 ── */
HG_TRACKS.register('xadd',spec('xadd',{
  owlScenes:[scene({cap:'장면 ① 3x + 2 + 4x를 간단히 하려면?',svg:E('3x + 2 + 4x','~x 막대 3개 · 1 타일 2개 · x 막대 4개'),key:'xa',
    intro:'x 막대 3개, 1 타일 2개, x 막대 4개가 있어요.',pick:'같은 것끼리 모으면 어떻게 될지 골라 보세요.',
    choices:['7x + 2','9x','9'],ans:'7x + 2',ok:'맞아요! x 막대끼리 모으면 7개, 1 타일 2개는 그대로예요.',no:'x 막대와 1 타일은 크기가 달라서 하나로 합칠 수 없어요.',
    after:[{say:'3x와 4x처럼 문자와 차수가 같은 항을 <span class="kw">동류항</span>이라고 해요.'},
      {say:'동류항끼리만 더할 수 있어요',big:true},
      {say:'괄호 앞이 −이면 괄호 안 모든 항의 부호를 바꿔서 풀어요. −(x − 3) = −x + 3',exp:'happy'}],
    ask:{key:'xaQ',q:'<b>(2x + 5) − (x − 3)</b>을 간단히 하면?',choices:['x + 8','x + 2','3x + 2','x − 8'],ans:'x + 8',hint:'−(x − 3) = −x + 3이에요.',
      hints:{'x + 2':'−3 앞의 −도 바뀌어서 +3이 돼요.','3x + 2':'x 앞의 부호도 바뀌어요.','x − 8':'5 + 3을 다시 계산해 봐요.'},errs:{'x + 2':'one','3x + 2':'sign','x − 8':'calc'},ok:'2x + 5 − x + 3 = x + 8이에요.'}})],
  owlSummary:['동류항: 문자와 차수가 같은 항(상수항끼리도 동류항)','동류항끼리 계수를 더하거나 빼요','괄호 앞이 −이면 괄호 안 모든 항의 부호가 바뀌어요'],
  firstGuide:[
    guide('xadd',1,{title:'동류항 정리하기',problem:'<b>5x − 3 + 2x + 8</b>을 간단히 하시오.',
      wantChips:['간단히 한 식','x의 값','항의 개수'],wantAns:'간단히 한 식',wantMark:'간단히',givenChips:[{k:'a',t:'5x − 3 + 2x + 8',mark:'<b>5x − 3 + 2x + 8</b>',ok:true},{k:'t',t:'5 − 3 + 2 + 8',ok:false},{k:'u',t:'5x × 3 + 2x × 8',ok:false}],
      teacherEq:'동류항끼리 모아요 → (5x + 2x) + (−3 + 8)',pairQ:'7x + 5를 12x로 합칠 수 없는 까닭은?',pairChoices:['동류항이 아니라서','5가 홀수라서','x가 모르는 수라서 아무거나'],pairAns:'동류항이 아니라서',
      calcPrompt:'−3 + 8 = ?',calcAns:5,calcTopic:'signed',calcExplain:'8에서 3을 빼면 <b>5</b>예요.'}),
    guide('xadd',2,{title:'괄호가 있는 덧셈 · 뺄셈',problem:'<b>2(x + 4) − (3x − 1)</b>을 간단히 하시오.',
      wantChips:['간단히 한 식','x의 계수만','괄호 안의 식'],wantAns:'간단히 한 식',wantMark:'간단히',givenChips:[{k:'a',t:'2(x + 4) − (3x − 1)',mark:'<b>2(x + 4) − (3x − 1)</b>',ok:true},{k:'t',t:'2(x + 4) + (3x − 1)',ok:false},{k:'u',t:'2x + 4 − 3x − 1',ok:false}],
      teacherEq:'괄호를 풀어요(괄호 앞 −는 모든 항의 부호를 바꿔요) → 2x + 8 − 3x + 1',pairQ:'−1이 +1로 바뀐 까닭은?',pairChoices:['괄호 앞의 −가 모든 항의 부호를 바꿔서','1이 작아서','뒤에 있어서'],pairAns:'괄호 앞의 −가 모든 항의 부호를 바꿔서',
      calcPrompt:'2x − 3x의 계수: 2 − 3 = ?',calcAns:-1,calcTopic:'signsub',calcExplain:'2 − 3 = <b>−1</b>, 그래서 −x예요.'})],
  worked:{
    1:{no:1,nm:'동류항',prob:'−4x + 7 + 6x − 10을 간단히 하시오.',fig:E('−4x + 7 + 6x − 10'),steps:[
      {t:'① 동류항 찾기',hl:[],body:'−4x와 6x, 7과 −10'},{t:'② 모으기',hl:[],body:'(−4 + 6)x + (7 − 10)'},{t:'③ 결과',hl:[],body:'<b>2x − 3</b>'}],pitfall:'⚠️ 항 앞의 부호는 그 항과 함께 옮겨요!'},
    2:{no:2,nm:'괄호 풀기',prob:'3(2x − 1) − 2(x − 4)를 간단히 하시오.',fig:E('3(2x − 1) − 2(x − 4)'),steps:[
      {t:'① 앞 괄호',hl:[],body:'6x − 3'},{t:'② 뒤 괄호(−2를 곱하기)',hl:[],body:'−2x + 8'},{t:'③ 동류항',hl:[],body:'<b>4x + 5</b>'}],pitfall:'⚠️ −2 × (−4) = +8이에요. −8로 쓰기 쉬워요!'}},
  compoundList:[{id:'C1',nm:'복합 ① · 간단히 하고 식의 값',sub:'괄호 풀기 → 동류항 → 값'},{id:'C2',nm:'복합 ② · 간단히 하고 계수의 합',sub:'괄호 풀기 → 계수와 상수항의 합'}],
  genCompound:{
    C1:seed=>{const a=2+seed%3,b=1+seed%4,c=1+seed%2,x=-(1+seed%3),ok=lin(a-c,a*b+c);return cf('C1',[2,1],'① 괄호 풀기(유형 2) → ② 식의 값',`<b>${a}(x + ${b}) − (${lin(c,-1)})</b>을 간단히 하고 x = ${sg(x)}일 때 값을 구하시오.`,null,'식의 값은?',
      [{tag:'1단계 · 간단히',q:'간단히 한 식은?',type:'choice',choices:K.choices(ok,[lin(a-c,a*b-1),lin(a+c,a*b+1)],seed),ans:ok,hint:'괄호를 풀고 동류항끼리 모아요.'},
       {tag:'2단계 · 식의 값',q:`x = ${sg(x)}일 때 값은?`,type:'sn',ans:(a-c)*x+a*b+1,hint:'간단히 한 식에 괄호를 쳐서 넣어요.',ok:`${ok}에 x = ${sg(x)} → ${(a-c)*x+a*b+1}`}])},
    C2:seed=>{const a=2+seed%3,b=1+seed%5,c=3+seed%3,d=2+seed%4,A=a-c,B=-a*b+d;return cf('C2',[2,1],'① 괄호 풀기(유형 2) → ② x의 계수와 상수항의 합',`<b>${a}(x − ${b}) − (${lin(c,-d)})</b>을 간단히 했을 때, x의 계수와 상수항의 합을 구하시오.`,null,'합은?',
      [{tag:'1단계 · 간단히',q:'간단히 한 식은?',type:'choice',choices:K.choices(lin(A,B),[lin(A,-a*b-d),lin(a+c,B)],seed),ans:lin(A,B),hint:'−(…)는 모든 부호를 바꿔요.'},
       {tag:'2단계 · 합',q:'x의 계수와 상수항의 합은?',type:'sn',ans:A+B,hint:`${A} + (${B})`,ok:`${A} + (${B}) = ${A+B}`}])}}
}));

/* ── Ⅲ-4 방정식과 그 해 ── */
HG_TRACKS.register('eqsol',spec('eqsol',{
  owlScenes:[scene({cap:'장면 ① 저울이 맞으려면 x는?',svg:E('x + 3 = 5','~x에 1, 2, 3을 넣어 보면?'),key:'es',
    intro:'x + 3 = 5라는 등식이 있어요. x에 따라 참이 되기도, 거짓이 되기도 해요.',pick:'등식이 참이 되는 x를 골라 보세요.',
    choices:['1','2','3'],ans:'2',ok:'맞아요! 2 + 3 = 5라서 참이에요.',no:'골라 넣어서 왼쪽이 5가 되는지 봐요.',
    after:[{say:'이렇게 x의 값에 따라 참·거짓이 정해지는 등식을 <span class="kw">방정식</span>이라고 해요.'},
      {say:'방정식을 참이 되게 하는 x의 값을 <span class="kw">해</span>라고 해요',big:true},
      {say:'2(x + 1) = 2x + 2처럼 x에 무엇을 넣어도 참인 등식은 <span class="kw">항등식</span>이에요.',exp:'happy'}],
    ask:{key:'esQ',q:'x = 3이 해인 방정식은?',choices:['2x − 1 = 5','x + 4 = 1','3x = 1'],ans:'2x − 1 = 5',hint:'x에 3을 넣어 참인지 봐요.',
      hints:{'x + 4 = 1':'3 + 4 = 7이라서 거짓이에요.','3x = 1':'3 × 3 = 9라서 거짓이에요.'},errs:{'x + 4 = 1':'calc','3x = 1':'calc'},ok:'2 × 3 − 1 = 5, 참이에요.'}})],
  owlSummary:['방정식: x의 값에 따라 참·거짓이 정해지는 등식','해(근): 방정식을 참이 되게 하는 x의 값','항등식: x에 어떤 수를 넣어도 참인 등식(좌변을 정리하면 우변과 같아요)'],
  firstGuide:[
    guide('eqsol',1,{title:'방정식의 해 찾기',problem:'x의 값이 −1, 0, 1, 2일 때, 방정식 <b>3x − 2 = 4</b>의 해를 구하시오.',
      wantChips:['방정식의 해','x의 계수','좌변의 값'],wantAns:'방정식의 해',wantMark:'의 해',givenChips:[{k:'a',t:'x의 값이 −1, 0, 1, 2',ok:true},{k:'b',t:'3x − 2 = 4',mark:'<b>3x − 2 = 4</b>',ok:true},{k:'t',t:'3x − 2',ok:false}],
      teacherEq:'x에 하나씩 넣어서 좌변이 4가 되는지 봐요',pairQ:'x = 1이 해가 아닌 까닭은?',pairChoices:['3 × 1 − 2 = 1이라 4가 아니라서','1이 홀수라서','1이 작아서'],pairAns:'3 × 1 − 2 = 1이라 4가 아니라서',
      calcPrompt:'x = 2일 때 3 × 2 − 2 = ?',calcAns:4,calcTopic:'sub',calcExplain:'6 − 2 = <b>4</b>, 우변과 같아요. 해는 x = 2예요.'}),
    guide('eqsol',2,{title:'항등식 고르기',problem:'<b>3(x − 1) = 3x − 3</b>은 항등식인지 알아보시오.',
      wantChips:['항등식인지','해 하나','x의 계수'],wantAns:'항등식인지',givenChips:[{k:'a',t:'3(x − 1) = 3x − 3',mark:'<b>3(x − 1) = 3x − 3</b>',ok:true},{k:'t',t:'3(x − 1) = 3',ok:false},{k:'u',t:'3x − 1 = 3x − 3',ok:false}],
      teacherEq:'좌변을 정리해서 우변과 <b>같은 식</b>인지 봐요',pairQ:'x = 1만 넣어 보면 안 되는 까닭은?',pairChoices:['모든 x에서 참인지 봐야 해서','1은 해가 아니라서','계산이 길어서'],pairAns:'모든 x에서 참인지 봐야 해서',
      calcPrompt:'x = 5일 때 좌변 3(5 − 1)의 값은?',calcAns:12,calcTopic:'sub',calcExplain:'3 × 4 = <b>12</b>, 우변 15 − 3 = 12와 같아요.'})],
  worked:{
    1:{no:1,nm:'해 찾기',prob:'x의 값이 −2, −1, 0, 1일 때, 방정식 2x + 5 = 1의 해를 구하시오.',fig:E('2x + 5 = 1'),steps:[
      {t:'① 하나씩 넣기',hl:[],body:'x = −2: 2 × (−2) + 5 = 1'},{t:'② 참인지 보기',hl:[],body:'좌변 1 = 우변 1 → 참'},{t:'③ 해',hl:[],body:'<b>x = −2</b>'}],pitfall:'⚠️ 음수를 넣을 땐 괄호를 쳐요!'},
    2:{no:2,nm:'항등식',prob:'2x + 3x = 5x는 항등식인가요?',fig:E('2x + 3x = 5x'),steps:[
      {t:'① 좌변 정리',hl:[],body:'2x + 3x = 5x'},{t:'② 우변과 비교',hl:[],body:'5x = 5x, 똑같아요'},{t:'③ 결론',hl:[],body:'<b>항등식</b>'}],pitfall:'⚠️ 해가 하나 있는 등식은 방정식이에요. 항등식은 모든 x에서 참!'}},
  compoundList:[{id:'C1',nm:'복합 ① · 해를 찾고 식의 값',sub:'해 찾기 → 그 해를 다른 식에'},{id:'C2',nm:'복합 ② · 항등식이 되게 하는 수',sub:'좌변 정리 → 우변과 비교'}],
  genCompound:{
    C1:seed=>{const x=(seed%4)-1,a=2+seed%3,b=1+seed%5,c=a*x+b,k=3+seed%3;return cf('C1',[1,1],'① 방정식의 해 찾기(유형 1) → ② 그 해를 넣어 식의 값',`x의 값이 −1, 0, 1, 2일 때, 방정식 <b>${lin(a,b)} = ${sg(c)}</b>의 해를 a라 할 때, <b>${k}a − 1</b>의 값을 구하시오.`,null,'값은?',
      [{tag:'1단계 · 해 찾기',q:'방정식의 해 a는?',type:'choice',choices:['−1','0','1','2'],ans:sg(x).replace(' ',''),hint:'하나씩 넣어 봐요.'},
       {tag:'2단계 · 식의 값',q:`${k}a − 1의 값은?`,type:'sn',ans:k*x-1,hint:`${k} × (${sg(x)}) − 1`,ok:`${k} × (${sg(x)}) − 1 = ${k*x-1}`}])},
    C2:seed=>{const k=2+seed%4,m=1+seed%6;return cf('C2',[2,2],'① 좌변 정리(유형 2) → ② 우변과 같게 하는 수',`등식 <b>${k}(x + ${m}) = ${k}x + □</b>가 항등식이 되도록 □에 알맞은 수를 구하시오.`,null,'□에 알맞은 수는?',
      [{tag:'1단계 · 좌변 정리',q:'좌변을 정리하면?',type:'choice',choices:K.choices(lin(k,k*m),[lin(k,m),lin(k+m,0)],seed),ans:lin(k,k*m),hint:'괄호 안 두 항에 모두 곱해요.'},
       {tag:'2단계 · □',q:'□ = ?',type:'num',ans:k*m,hint:'좌변과 우변이 똑같아야 해요.',ok:`${k} × ${m} = ${k*m}`}])}}
}));

/* ── Ⅲ-5 등식의 성질 ── */
HG_TRACKS.register('eqpr',spec('eqpr',{
  owlScenes:[scene({cap:'장면 ① 저울이 수평을 유지하려면?',svg:E('~왼쪽 접시 = 오른쪽 접시','왼쪽에만 추 1개를 올리면?','!양쪽에 추 1개씩 올리면?'),key:'ep',
    intro:'수평인 저울이 있어요. 양쪽 무게가 같아요.',pick:'저울이 계속 수평이려면 어떻게 해야 할지 골라 보세요.',
    choices:['양쪽에 같은 무게를 올린다','왼쪽에만 올린다','오른쪽에서만 뺀다'],ans:'양쪽에 같은 무게를 올린다',ok:'맞아요! 양쪽에 똑같이 하면 수평이 그대로예요.',no:'한쪽에만 하면 저울이 기울어요.',
    after:[{say:'등식도 저울과 같아요. a = b이면 a + c = b + c, a − c = b − c'},
      {say:'양쪽에 같은 수를 곱하거나 0이 아닌 같은 수로 나눠도 등식은 그대로예요.'},
      {say:'양쪽에 똑같이 하면 등식은 그대로',big:true,exp:'happy'}],
    ask:{key:'epQ',q:'<b>2x + 3 = 11</b>에서 x만 남기려면 먼저?',choices:['양쪽에서 3을 뺀다','왼쪽에서만 3을 뺀다','양쪽에 3을 더한다'],ans:'양쪽에서 3을 뺀다',hint:'3을 없애려면 양쪽에 똑같이 해요.',
      hints:{'왼쪽에서만 3을 뺀다':'한쪽만 바꾸면 등식이 깨져요.','양쪽에 3을 더한다':'3을 더하면 2x + 6이 돼서 3이 없어지지 않아요.'},errs:{'왼쪽에서만 3을 뺀다':'one','양쪽에 3을 더한다':'op'},ok:'양쪽에서 3을 빼면 2x = 8, 그다음 양쪽을 2로 나눠요.'}})],
  owlSummary:['a = b이면 a + c = b + c, a − c = b − c','a = b이면 ac = bc, c ≠ 0일 때 a ÷ c = b ÷ c','방정식 풀이: 수를 먼저 없애고, x의 계수로 나눠요'],
  firstGuide:[
    guide('eqpr',1,{title:'등식의 성질 알아보기',problem:'<b>a = b</b>일 때, <b>a − 4 = b − 4</b>가 옳은지 알아보시오.',
      wantChips:['옳은지','a의 값','b의 값'],wantAns:'옳은지',givenChips:[{k:'a',t:'a = b',mark:'<b>a = b</b>',ok:true},{k:'b',t:'a − 4 = b − 4',mark:'<b>a − 4 = b − 4</b>',ok:true},{k:'t',t:'a − 4 = b + 4',ok:false}],
      teacherEq:'양쪽에서 <b>같은 수 4</b>를 뺐어요',pairQ:'a − 4 = b + 4가 옳지 않은 까닭은?',pairChoices:['양쪽에 한 일이 달라서','4가 짝수라서','b가 더 커서'],pairAns:'양쪽에 한 일이 달라서',
      calcPrompt:'a = b = 10일 때 a − 4의 값은?',calcAns:6,calcTopic:'eq',calcExplain:'10 − 4 = <b>6</b>, b − 4도 6이에요.'}),
    guide('eqpr',2,{title:'등식의 성질로 풀기',problem:'방정식 <b>3x − 5 = 10</b>의 해를 구하시오.',
      wantChips:['방정식의 해','3x의 값','좌변의 값'],wantAns:'방정식의 해',wantMark:'의 해',givenChips:[{k:'a',t:'3x − 5 = 10',mark:'<b>3x − 5 = 10</b>',ok:true},{k:'t',t:'3x + 5 = 10',ok:false},{k:'u',t:'3x − 5',ok:false}],
      teacherEq:'양쪽에 5를 더하고 → 양쪽을 3으로 나눠요 → 3x = 15',pairQ:'5를 더하는 까닭은?',pairChoices:['−5를 없애려고','5가 홀수라서','답을 크게 하려고'],pairAns:'−5를 없애려고',
      calcPrompt:'15 ÷ 3 = ?',calcAns:5,calcTopic:'eq',calcExplain:'<b>5</b>예요. 확인: 3 × 5 − 5 = 10'})],
  worked:{
    1:{no:1,nm:'성질 확인',prob:'a = b일 때, a ÷ 3 = b ÷ 3은 옳은가요?',fig:E('~a = b','a ÷ 3 = b ÷ 3'),steps:[
      {t:'① 한 일 보기',hl:[],body:'양쪽을 3으로 나눴어요'},{t:'② 같은 수인지',hl:[],body:'양쪽 모두 3'},{t:'③ 결론',hl:[],body:'<b>옳아요</b>'}],pitfall:'⚠️ 0으로는 나눌 수 없어요!'},
    2:{no:2,nm:'방정식 풀기',prob:'−2x + 7 = 1을 푸시오.',fig:E('−2x + 7 = 1'),steps:[
      {t:'① 양쪽에서 7 빼기',hl:[],body:'−2x = −6'},{t:'② 양쪽을 −2로 나누기',hl:[],body:'x = 3'},{t:'③ 확인',hl:[],body:'−2 × 3 + 7 = 1 ✓ → <b>x = 3</b>'}],pitfall:'⚠️ −2로 나눌 때 부호를 놓치지 않아요!'}},
  compoundList:[{id:'C1',nm:'복합 ① · 풀고 확인하기',sub:'등식의 성질로 풀기 → 해를 넣어 확인'},{id:'C2',nm:'복합 ② · 두 번 나누기',sub:'분수 꼴 방정식'}],
  genCompound:{
    C1:seed=>{const a=2+seed%4,x=1+seed%6,b=3+seed%5,c=a*x+b;return cf('C1',[2,2],'① 등식의 성질로 풀기(유형 2) → ② 해 확인',`방정식 <b>${lin(a,b)} = ${c}</b>를 풀고, 해를 넣어 확인하시오.`,[`${lin(a,b)} = ${c}`],'좌변의 값은?',
      [{tag:'1단계 · 풀기',q:'x = ?',type:'sn',ans:x,hint:`양쪽에서 ${b}을 빼고 ${a}로 나눠요.`},
       {tag:'2단계 · 확인',q:`x = ${x}을 넣은 좌변의 값은?`,type:'num',ans:c,hint:`${a} × ${x} + ${b}`,ok:`${a} × ${x} + ${b} = ${c}, 우변과 같아요.`}])},
    C2:seed=>{const k=2+seed%3,t=1+seed%6,b=1+seed%4;return cf('C2',[2,2],'① 양쪽에서 빼기 → ② 양쪽에 곱하기',`방정식 <b>x ÷ ${k} + ${b} = ${t+b}</b>를 푸시오.`,[`x ÷ ${k} + ${b} = ${t+b}`],'x = ?',
      [{tag:'1단계 · 양쪽에서 빼기',q:`양쪽에서 ${b}을 빼면 x ÷ ${k} = ?`,type:'num',ans:t,hint:`${t+b} − ${b}`},
       {tag:'2단계 · 양쪽에 곱하기',q:'x = ?',type:'num',ans:k*t,hint:`양쪽에 ${k}를 곱해요.`,ok:`x = ${t} × ${k} = ${k*t}`}])}}
}));

/* ── Ⅲ-6 일차방정식의 풀이 ── */
HG_TRACKS.register('lsolve',spec('lsolve',{
  owlScenes:[scene({cap:'장면 ① 항을 반대쪽으로 옮기면 부호는?',svg:E('x + 4 = 9','x + 4 − 4 = 9 − 4','!x = 9 − 4'),key:'ls',
    intro:'x + 4 = 9의 양쪽에서 4를 빼면 x = 9 − 4가 돼요.',pick:'왼쪽의 +4가 오른쪽으로 가면서 무엇이 되었는지 골라 보세요.',
    choices:['−4','+4','×4'],ans:'−4',ok:'맞아요! 반대쪽으로 가면서 부호가 바뀌었어요.',no:'오른쪽에 무엇이 새로 생겼는지 봐요.',
    after:[{say:'이렇게 항의 부호를 바꿔 반대쪽으로 옮기는 것을 <span class="kw">이항</span>이라고 해요.'},
      {say:'옮기면 부호가 바뀌어요',big:true},
      {say:'정리해서 ax = b(a ≠ 0) 꼴이 되는 방정식을 <span class="kw">일차방정식</span>이라고 해요. x의 항은 왼쪽, 수는 오른쪽으로 모아요.',exp:'happy'}],
    ask:{key:'lsQ',q:'<b>5x = 2x + 9</b>에서 2x를 이항하면?',choices:['5x − 2x = 9','5x + 2x = 9','5x = 9 − 2x'],ans:'5x − 2x = 9',hint:'2x를 왼쪽으로 옮기면 부호가 바뀌어요.',
      hints:{'5x + 2x = 9':'옮기면 부호가 바뀌어요. +2x → −2x','5x = 9 − 2x':'2x를 옮긴 게 아니라 자리만 바꿨어요.'},errs:{'5x + 2x = 9':'sign','5x = 9 − 2x':'stay'},ok:'2x를 왼쪽으로 이항하면 5x − 2x = 9, 3x = 9, x = 3이에요.'}})],
  owlSummary:['이항: 항의 부호를 바꿔 반대쪽으로 옮기기','x의 항은 왼쪽, 수는 오른쪽으로 모아 ax = b → x = b ÷ a','괄호가 있으면 먼저 풀어요'],
  firstGuide:[
    guide('lsolve',1,{title:'이항하기',problem:'<b>4x + 7 = 3</b>에서 7을 이항하시오.',
      wantChips:['7을 이항한 식','x의 값','7의 부호'],wantAns:'7을 이항한 식',wantMark:'7을 이항',givenChips:[{k:'a',t:'4x + 7 = 3',mark:'<b>4x + 7 = 3</b>',ok:true},{k:'t',t:'4x − 7 = 3',ok:false},{k:'u',t:'4x + 3 = 7',ok:false}],
      teacherEq:'+7을 오른쪽으로 옮기면 <b>부호가 바뀌어요</b> → 4x = 3 − 7',pairQ:'3 + 7이 아니라 3 − 7인 까닭은?',pairChoices:['이항하면 부호가 바뀌어서','7이 3보다 커서','곱셈이라서'],pairAns:'이항하면 부호가 바뀌어서',
      calcPrompt:'3 − 7 = ?',calcAns:-4,calcTopic:'signed',calcExplain:'<b>−4</b>예요. 그래서 4x = −4, x = −1'}),
    guide('lsolve',2,{title:'양쪽에 x가 있는 방정식',problem:'방정식 <b>5x − 3 = 2x + 9</b>의 해를 구하시오.',
      wantChips:['방정식의 해','5x − 2x','좌변의 값'],wantAns:'방정식의 해',wantMark:'의 해',givenChips:[{k:'a',t:'5x − 3 = 2x + 9',mark:'<b>5x − 3 = 2x + 9</b>',ok:true},{k:'t',t:'5x + 3 = 2x + 9',ok:false},{k:'u',t:'5x − 3 = 2x − 9',ok:false}],
      teacherEq:'x의 항은 왼쪽, 수는 오른쪽으로 → 5x − 2x = 9 + 3 → 3x = 12',pairQ:'2x를 왼쪽으로 모으는 까닭은?',pairChoices:['x의 항을 한쪽에 모으려고','2x가 작아서','오른쪽이 꽉 차서'],pairAns:'x의 항을 한쪽에 모으려고',
      calcPrompt:'12 ÷ 3 = ?',calcAns:4,calcTopic:'eq',calcExplain:'<b>4</b>예요. 확인: 5 × 4 − 3 = 17, 2 × 4 + 9 = 17'}),
    guide('lsolve',3,{title:'괄호가 있는 방정식',problem:'방정식 <b>2(x − 3) = x + 1</b>의 해를 구하시오.',
      wantChips:['방정식의 해','괄호 안의 값','2의 배수'],wantAns:'방정식의 해',wantMark:'의 해',givenChips:[{k:'a',t:'2(x − 3) = x + 1',mark:'<b>2(x − 3) = x + 1</b>',ok:true},{k:'t',t:'2x − 3 = x + 1',ok:false},{k:'u',t:'2(x + 3) = x + 1',ok:false}],
      teacherEq:'괄호를 풀고 이항해요 → 2x − 6 = x + 1 → 2x − x = 1 + 6',pairQ:'2x − 3이 아니라 2x − 6인 까닭은?',pairChoices:['괄호 안 모든 항에 2를 곱해서','3이 홀수라서','x가 있어서'],pairAns:'괄호 안 모든 항에 2를 곱해서',
      calcPrompt:'1 + 6 = ?',calcAns:7,calcTopic:'eq',calcExplain:'<b>7</b>이에요. 확인: 2 × 4 = 8 = 7 + 1'})],
  worked:{
    1:{no:1,nm:'이항',prob:'x − 6 = 2에서 −6을 이항하시오.',fig:E('x − 6 = 2'),steps:[
      {t:'① 옮길 항',hl:[],body:'−6'},{t:'② 부호 바꿔 옮기기',hl:[],body:'x = 2 + 6'},{t:'③ 결과',hl:[],body:'<b>x = 8</b>'}],pitfall:'⚠️ x = 2 − 6으로 쓰면 부호를 안 바꾼 거예요!'},
    2:{no:2,nm:'양쪽에 x',prob:'3x + 4 = 7x − 8을 푸시오.',fig:E('3x + 4 = 7x − 8'),steps:[
      {t:'① 이항',hl:[],body:'3x − 7x = −8 − 4'},{t:'② 정리',hl:[],body:'−4x = −12'},{t:'③ 나누기',hl:[],body:'<b>x = 3</b>'}],pitfall:'⚠️ −4x = −12에서 x = −3으로 쓰기 쉬워요. 음수 ÷ 음수 = 양수!'},
    3:{no:3,nm:'괄호',prob:'3(x + 2) = 5x − 4를 푸시오.',fig:E('3(x + 2) = 5x − 4'),steps:[
      {t:'① 괄호 풀기',hl:[],body:'3x + 6 = 5x − 4'},{t:'② 이항',hl:[],body:'3x − 5x = −4 − 6, −2x = −10'},{t:'③ 나누기',hl:[],body:'<b>x = 5</b>'}],pitfall:'⚠️ 괄호를 풀 때 6을 2로 쓰지 않게 두 항에 모두 곱해요!'}},
  compoundList:[{id:'C1',nm:'복합 ① · 괄호 풀고 양쪽 x 정리',sub:'괄호 → 이항 → 나누기'},{id:'C2',nm:'복합 ② · 해가 같은 두 방정식',sub:'한 방정식을 풀고 다른 방정식에 넣기'}],
  genCompound:{
    C1:seed=>{const k=2+seed%3,m=1+seed%4,c=k+1+seed%2,x=-(1+seed%5),d=k*(x+m)-c*x;return cf('C1',[3,2],'① 괄호 풀기(유형 3) → ② 양쪽 x 정리(유형 2)',`방정식 <b>${k}(x + ${m}) = ${lin(c,d)}</b>를 푸시오.`,[`${k}(x + ${m}) = ${lin(c,d)}`],'x = ?',
      [{tag:'1단계 · 괄호 풀기',q:'괄호를 푼 왼쪽은?',type:'choice',choices:K.choices(lin(k,k*m),[lin(k,m),lin(k+m,0)],seed),ans:lin(k,k*m),hint:'두 항에 모두 곱해요.'},
       {tag:'2단계 · 풀기',q:'x = ?',type:'sn',ans:x,hint:`${lin(k-c,0)} = ${d-k*m}`,ok:`${lin(k-c,0)} = ${d-k*m} → x = ${x}`}])},
    C2:seed=>{const x=1+seed%6,a=2+seed%3,b=1+seed%7,c=a*x+b,p=3+seed%4;return cf('C2',[2,2],'① 방정식 풀기 → ② 해를 다른 방정식에 넣어 a 구하기',`두 방정식 <b>${lin(a,b)} = ${c}</b>, <b>${p}x − a = ${p*x-2}</b>의 해가 같을 때, a의 값을 구하시오.`,null,'a = ?',
      [{tag:'1단계 · 첫 방정식',q:'첫 방정식의 해는?',type:'num',ans:x,hint:`${a}x = ${c-b}`},
       {tag:'2단계 · a 구하기',q:'a = ?',type:'num',ans:2,hint:`${p} × ${x} − a = ${p*x-2}`,ok:`${p*x} − a = ${p*x-2} → a = 2`}])}}
}));

/* ── Ⅲ-7 일차방정식의 활용 ── */
HG_TRACKS.register('lword',spec('lword',{
  owlScenes:[scene({cap:'장면 ① 무엇을 x로 놓을까?',svg:E('어떤 수에 3을 곱하고 4를 더하면 19','!어떤 수 = ?'),key:'lw',
    intro:'어떤 수에 3을 곱하고 4를 더했더니 19가 되었어요.',pick:'무엇을 x로 놓으면 좋을지 골라 보세요.',
    choices:['어떤 수','19','3과 4의 합'],ans:'어떤 수',ok:'맞아요! 구하려는 것을 x로 놓아요.',no:'문제가 묻는 것, 아직 모르는 것을 x로 놓아요.',
    after:[{say:'말 순서대로 식을 세우면 3x + 4 = 19'},
      {say:'풀면 3x = 15, x = 5'},
      {say:'구할 것을 x로 → 식 → 풀기 → 확인',big:true,exp:'happy'}],
    ask:{key:'lwQ',q:'연속하는 세 자연수의 합이 33이에요. 가운데 수를 x라 하면 세 수는?',choices:['x − 1, x, x + 1','x, x + 1, x + 2','x, 2x, 3x'],ans:'x − 1, x, x + 1',hint:'가운데 수보다 1 작은 수, 1 큰 수예요.',
      hints:{'x, x + 1, x + 2':'이건 가장 작은 수를 x로 놓은 거예요.','x, 2x, 3x':'연속하는 수는 1씩 커져요.'},errs:{'x, x + 1, x + 2':'first','x, 2x, 3x':'mult'},ok:'(x − 1) + x + (x + 1) = 33, 3x = 33, x = 11이에요.'}})],
  owlSummary:['① 구하는 것을 x로 놓아요','② 문제의 뜻에 맞게 방정식을 세우고 풀어요','③ 구한 값이 문제의 조건에 맞는지 확인해요(개수는 자연수 …)'],
  firstGuide:[
    guide('lword',1,{title:'어떤 수 구하기',problem:'어떤 수의 <b>4배</b>에서 <b>6</b>을 뺐더니 <b>18</b>이 되었다. 어떤 수를 구하시오.',
      wantChips:['어떤 수','18','4배 한 수'],wantAns:'어떤 수',wantMark:'어떤 수를',givenChips:[{k:'a',t:'4배',mark:'<b>4배</b>',ok:true},{k:'b',t:'6을 뺌',mark:'<b>6</b>을 뺐더니',ok:true},{k:'c',t:'18이 됨',mark:'<b>18</b>이 되었다',ok:true},{k:'t',t:'6배',ok:false}],
      teacherEq:'어떤 수를 x라 하면 4x − 6 = 18 → 4x = 24',pairQ:'4(x − 6)이 아닌 까닭은?',pairChoices:['4배를 먼저 하고 6을 빼서','6이 짝수라서','괄호가 없어서 아무거나'],pairAns:'4배를 먼저 하고 6을 빼서',
      calcPrompt:'24 ÷ 4 = ?',calcAns:6,calcTopic:'eq',calcExplain:'<b>6</b>이에요. 확인: 6 × 4 − 6 = 18'}),
    guide('lword',2,{title:'개수 · 값 문제',problem:'한 개에 <b>300원</b>인 사탕과 <b>500원</b>인 젤리를 합하여 <b>10개</b> 사고 <b>4000원</b>을 냈다. 사탕의 개수를 구하시오.',
      wantChips:['사탕의 개수','젤리 1개 값','전체 개수'],wantAns:'사탕의 개수',givenChips:[{k:'a',t:'사탕 300원',mark:'<b>300원</b>인 사탕',ok:true},{k:'b',t:'젤리 500원',mark:'<b>500원</b>인 젤리',ok:true},{k:'c',t:'합하여 10개',mark:'합하여 <b>10개</b>',ok:true},{k:'d',t:'4000원',mark:'<b>4000원</b>',ok:true},{k:'t',t:'사탕 10개',ok:false}],
      teacherEq:'사탕 x개, 젤리 (10 − x)개 → 300x + 500(10 − x) = 4000 → −200x = −1000',pairQ:'젤리를 (10 − x)개로 놓는 까닭은?',pairChoices:['합해서 10개라서','젤리가 더 비싸서','10이 짝수라서'],pairAns:'합해서 10개라서',
      calcPrompt:'−1000 ÷ (−200) = ?',calcAns:5,calcTopic:'eq',calcExplain:'음수 ÷ 음수 = 양수, <b>5</b>개예요.'})],
  worked:{
    1:{no:1,nm:'연속하는 수',prob:'연속하는 세 자연수의 합이 48일 때 가장 큰 수를 구하시오.',fig:E('(x − 1) + x + (x + 1) = 48'),steps:[
      {t:'① x로 놓기',hl:[],body:'가운데 수를 x'},{t:'② 식 · 풀기',hl:[],body:'3x = 48, x = 16'},{t:'③ 답 · 확인',hl:[],body:'15, 16, 17 → 가장 큰 수 <b>17</b>'}],pitfall:'⚠️ x = 16을 답으로 쓰면 안 돼요. 묻는 것은 가장 큰 수!'},
    2:{no:2,nm:'개수 · 값',prob:'500원짜리와 100원짜리 동전이 합해서 12개, 금액은 2800원이에요. 500원짜리는 몇 개?',fig:E('~500원 × x개','~100원 × (12 − x)개','합계 2800원'),steps:[
      {t:'① x로 놓기',hl:[],body:'500원짜리 x개, 100원짜리 (12 − x)개'},{t:'② 식',hl:[],body:'500x + 100(12 − x) = 2800'},{t:'③ 풀기 · 확인',hl:[],body:'400x = 1600, <b>x = 4</b> → 2000 + 800 = 2800 ✓'}],pitfall:'⚠️ 개수가 분수나 음수로 나오면 식을 다시 봐요!'}},
  compoundList:[{id:'C1',nm:'복합 ① · 나이 문제',sub:'x년 뒤 → 식 세우기 → 풀기'},{id:'C2',nm:'복합 ② · 직사각형 둘레',sub:'가로를 x로 → 둘레 식 → 넓이'}],
  genCompound:{
    C1:seed=>{const s=12+seed%4,k=3,x=2+seed%6,fa=k*(s+x)-x;return cf('C1',[1,1],'① 미래 나이를 x로(유형 1) → ② 방정식 풀기',`지금 아들은 <b>${s}살</b>, 어머니는 <b>${fa}살</b>이에요. 몇 년 뒤에 어머니 나이가 아들 나이의 <b>${k}배</b>가 될까요?`,null,'몇 년 뒤?',
      [{tag:'1단계 · 식 세우기',q:'x년 뒤를 생각한 방정식은?',type:'choice',choices:K.choices(`${fa} + x = ${k}(${s} + x)`,[`${fa} + x = ${k}${s} + x`,`${fa} = ${k}(${s} + x)`],seed),ans:`${fa} + x = ${k}(${s} + x)`,hint:'x년 뒤에는 두 사람 모두 x살 더 많아요.'},
       {tag:'2단계 · 풀기',q:'몇 년 뒤?',type:'num',ans:x,suffix:'년',hint:`${fa} + x = ${k*s} + ${k}x`,ok:`${fa-k*s} = ${k-1}x → x = ${x}`}])},
    C2:seed=>{const w=4+seed%5,d=2+seed%3,P=2*(w+w+d);return cf('C2',[1,1],'① 가로를 x로 놓고 둘레 식(유형 1) → ② 넓이',`세로가 가로보다 <b>${d} cm</b> 긴 직사각형의 둘레가 <b>${P} cm</b>예요. 이 직사각형의 넓이를 구하시오.`,null,'넓이는?',
      [{tag:'1단계 · 가로',q:'가로를 x cm라 하면 2(x + x + '+d+') = '+P+'. 가로는?',type:'num',ans:w,suffix:'cm',hint:`4x + ${2*d} = ${P}`},
       {tag:'2단계 · 넓이',q:'넓이는?',type:'num',ans:w*(w+d),suffix:'cm²',hint:`${w} × ${w+d}`,ok:`가로 ${w}, 세로 ${w+d} → ${w*(w+d)} cm²`}])}}
}));
})();
