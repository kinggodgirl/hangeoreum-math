/* [T78] 차시 coord — 글(내용): 부엉 쌤 장면 말, 문항, 따라 풀기, 대표 예제, 핵심 정리 + 등록(HG_TRACKS.register).
 * 그림·조작·생성기는 lessons/_graph/parts.js · 같은 폴더 parts.js (먼저 불러요). 숫자를 바꾸면 옆 그림(fig) 숫자도 같이 바꿔요.
 */
(()=>{
'use strict';
const {owlPlane,plotQ}=window.HG_LES._graph;
const {nlQuiz,nlStatic,playNumLine,playPair,playQuad}=window.HG_LES.coord;
const neg=window.HG_LES._graph.neg;

/* ── 1차시 coord ── */
HG_TRACKS.register('coord',{
  kind:'concept', /* [T227] 선생님 2026-12-12: 🌱는 약속(앞 수 = 가로 · 사분면 이름 · 축 위)을 익히는 차시라 구별하기 먼저 → 부엉 쌤 → 따라 풀기 */
  /* [T49] 선생님 요청(2026-12-02): 읽고 넘기는 장면 대신 직접 끌고 찍어 보며 확인해요(play). */
  owlScenes:[
    /* [T218] 선생님 2026-12-12 '근거를 토대로 더 교육적으로': 알아낼 수 있는 것(+ · −, 사분면 부호)은 먼저 해 보고 이름, 약속(가로 먼저 · 사분면 이름)은 왜 필요한지 느낀 뒤 이름 → 해 보기 */
    {lv:1,cap:'장면 ① 수직선 위의 점은 어떻게 나타낼까?',svg:nlStatic,play:playNumLine,beats:[
      {say:'수직선에서는 <span class="kw">0</span>이 기준이에요.'},
      {say:'점 A를 끌어서 0의 오른쪽에도, 왼쪽에도 놓아 보세요. 점이 있는 곳의 수가 어떻게 달라지나요?',task:'free'},
      {say:'0의 오른쪽은 <b>양수(+)</b>, 왼쪽은 <span class="warn">−가 붙은 음수</span>예요. 0에서 멀어질수록 칸 수가 커져요.'},
      {say:'점 A가 3에 있어요. 이렇게 <b>점이 있는 곳의 수</b>를 <span class="kw">A(3)</span>처럼 나타낸 것을 점 A의 <span class="kw">좌표</span>라고 해요. +3의 +는 생략해서 써요.'},
      {say:'이제 직접 해 봐요! 점 A를 끌어서 🎯 수에 놓아 보세요.',task:'nl'},
      {say:'점 A가 −3에 있으면 좌표는 <span class="kw">A(−3)</span>이에요. 점 이름 뒤 괄호 안에 위치의 수를 써요.',exp:'happy'}]},
    {lv:1,cap:'장면 ② 평면 위의 점은 어떻게 나타낼까?',svg:()=>owlPlane({pts:[{x:3,y:2,lab:'(3,2)'},{x:2,y:3,lab:'(2,3)'}]}),play:playPair,beats:[
      {say:'평면에서는 <span class="ow-n">가로 <span class="kw">x축</span>과</span> <span class="ow-n">세로 <span class="kw">y축</span>이</span> <b>원점 O</b>에서 만나요.'},
      {say:'쪽지에 <b>"3, 2"</b>라고만 적혀 있으면 보물은 이 두 곳 가운데 어디일까요?'}, /* [T227] 찍기 과제는 구별하기 첫 문제가 먼저 했어요 */
      {say:'수 두 개만으로는 헷갈려요. 그래서 약속했어요. <span class="kw">앞의 수는 가로, 뒤의 수는 세로!</span>',big:true},
      {say:'가로로 간 수 3을 <b>x좌표</b>, 세로로 간 수 2를 <b>y좌표</b>라고 해요. 순서를 정해 짝지은 <span class="kw">(3, 2)</span>를 <span class="kw">순서쌍</span>이라 하고, 점 P의 <span class="kw">좌표</span>는 <b>P(3, 2)</b>처럼 써요.'},
      {say:'점 P를 끌어 보세요. 옆으로, 위아래로 움직이면 두 수가 어떻게 바뀌나요?',task:'drag'},
      {say:'이제 직접 해 봐요. 🎯 점은 어디일까요? 그림에 찍어 보세요.',task:'pair'},
      {say:'부엉 쌤 길: 원점 O에서 <span class="kw">가로로 먼저</span> x만큼, 그다음 <b>세로로</b> y만큼 가요.'},
      {say:'순서를 바꾼 <b style="color:#2a4d9e">파란 점</b>은 전혀 다른 곳이에요. 순서쌍은 <span class="warn">순서가 중요해요</span>!',exp:'warn'}]},
    {lv:1,cap:'장면 ③ 좌표축이 나눈 네 부분은?',svg:()=>owlPlane({qHL:2,pts:[{x:-2,y:2,lab:'제2 (−,+)'}]}),play:playQuad,beats:[
      {say:'두 축이 평면을 네 부분으로 나눠요. 오른쪽 위부터 시곗바늘 반대 방향으로 <span class="kw">제1·제2·제3·제4사분면</span>이라고 해요.'},
      {say:'제2, 제1, 제3사분면에 점을 하나씩 찍어 보세요. 찍을 때마다 x와 y의 부호를 봐요.',task:'three'},
      {say:'그럼 제4사분면의 점은 부호가 어떨까요? 찍기 전에 먼저 맞혀 봐요.',task:'pred4'},
      {say:'칸마다 부호 짝이 정해져 있어요. 제1 <b>(+, +)</b>, 제2 <b>(−, +)</b>, 제3 <b>(−, −)</b>, 제4 <b>(+, −)</b>예요.'},
      {say:'이번엔 점을 <b>축 위</b>에 올려 보세요. 칸 색이 어떻게 되나요?',task:'axis'},
      {say:'<span class="warn">축 위의 점</span>(좌표에 0이 있는 점)은 어느 사분면에도 속하지 않아요!',exp:'warn'}],
      ask:{key:'axisQ',q:'점 (0, −4)는 어느 사분면에 속할까요?',choices:['제1사분면','제3사분면','제4사분면','어느 사분면에도 속하지 않아요'],ans:'어느 사분면에도 속하지 않아요',
        hint:'x좌표가 0이면 y축 위에 놓여 있어요!',
        hints:{'제1사분면':'y좌표 −4는 아래쪽이에요. 그리고 x좌표 0도 다시 봐요. 0은 양수도 음수도 아니에요.','제3사분면':'−4만 보고 고른 것 같아요. x좌표 0도 봐야 해요. 0은 양수도 음수도 아니에요.','제4사분면':'(+, −)는 x좌표가 양수일 때예요. x좌표가 0이면 점은 어디에 있나요?'},
        errs:{'제1사분면':'q1','제3사분면':'neg','제4사분면':'q4'},
        ok:'맞아요! 0이 들어간 축 위의 점은 어느 사분면에도 속하지 않아요.'}}
  ],
  owlSummary:['수직선 위 점: 오른쪽 +, 왼쪽 −','좌표평면 순서쌍 (x, y): 가로(x) 먼저, 세로(y) 나중','사분면: 1(+,+), 2(−,+), 3(−,−), 4(+,−) · 축 위의 점(0 포함)은 사분면 아님!'],
  schemaQs:[
    /* [T227] 선생님 2026-12-12: 구별하기가 이 차시에서 처음 배우는 곳이라, 종류마다 서로 다른 경우로 두 번(순서쌍: 양수끼리 → 음수 섞임 · 사분면: 서로 다른 칸 · 축: x축 → y축). 보기 둘짜리를 찍어서 지나가지 못해요.
       [T153] 오답 점은 순서를 바꿔 읽은 자리, 답한 뒤 그림이 길(가로 → 세로) · 칸 이름 · 축을 보여 줘요. 정답 칸은 주황으로 칠해도 돼요(자리 ↔ 이름 스키마), 답이 아닌 비교 칸은 회색 */
    /* [T227] 수직선(그림극 장면 ①과 짝): 오답 점은 0의 반대쪽(부호를 빼고 읽은 자리) */
    {id:'cdq0',q:'좌표가 <b>−2</b>인 점을 고르시오.',fig:()=>nlQuiz({pts:[[2,'A'],[-2,'B']]}),figWhy:()=>nlQuiz({pts:[[2,'A'],[-2,'B']],walk:-2}),choices:['점 A','점 B'],ans:'점 B',hint:'0에서 왼쪽으로 <b>2칸</b>이에요.',why:'맞아요! 0에서 왼쪽으로 2칸 간 점이에요.',again:[{id:'cdq0b',q:'좌표가 <b>−3</b>인 점을 고르시오.',fig:()=>nlQuiz({pts:[[-3,'A'],[3,'B']]}),figWhy:()=>nlQuiz({pts:[[-3,'A'],[3,'B']],walk:-3}),choices:['점 A','점 B'],ans:'점 A',hint:'0에서 왼쪽으로 <b>3칸</b>이에요.',why:'맞아요! 0에서 왼쪽으로 3칸 간 점이에요.'},{id:'cdq0c',q:'좌표가 <b>−4</b>인 점을 고르시오.',fig:()=>nlQuiz({pts:[[4,'A'],[-4,'B']]}),figWhy:()=>nlQuiz({pts:[[4,'A'],[-4,'B']],walk:-4}),choices:['점 A','점 B'],ans:'점 B',hint:'0에서 왼쪽으로 <b>4칸</b>이에요.',why:'맞아요! 0에서 왼쪽으로 4칸 간 점이에요.'}]},
    {id:'cdq1',q:'좌표가 <b>(3, 2)</b>인 점을 고르시오.',fig:()=>owlPlane({nums:1,pts:[{x:2,y:3,lab:'A'},{x:3,y:2,lab:'B'}]}),figWhy:()=>owlPlane({nums:1,walk:{x:3,y:2},pts:[{x:2,y:3,lab:'A'},{x:3,y:2,lab:'B'}]}),choices:['점 A','점 B'],ans:'점 B',hint:'가로 먼저 오른쪽으로 <b>3칸</b>, 그다음 위로 <b>2칸</b>이에요.',why:'맞아요! 오른쪽으로 3칸, 위로 2칸 간 점이에요.',again:[{id:'cdq1b',q:'좌표가 <b>(1, 3)</b>인 점을 고르시오.',fig:()=>owlPlane({nums:1,pts:[{x:1,y:3,lab:'A'},{x:3,y:1,lab:'B'}]}),figWhy:()=>owlPlane({nums:1,walk:{x:1,y:3},pts:[{x:1,y:3,lab:'A'},{x:3,y:1,lab:'B'}]}),choices:['점 A','점 B'],ans:'점 A',hint:'가로 먼저 오른쪽으로 <b>1칸</b>, 그다음 위로 <b>3칸</b>이에요.',why:'맞아요! 오른쪽으로 1칸, 위로 3칸 간 점이에요.'},{id:'cdq1c',q:'좌표가 <b>(2, 1)</b>인 점을 고르시오.',fig:()=>owlPlane({nums:1,pts:[{x:1,y:2,lab:'A'},{x:2,y:1,lab:'B'}]}),figWhy:()=>owlPlane({nums:1,walk:{x:2,y:1},pts:[{x:1,y:2,lab:'A'},{x:2,y:1,lab:'B'}]}),choices:['점 A','점 B'],ans:'점 B',hint:'가로 먼저 오른쪽으로 <b>2칸</b>, 그다음 위로 <b>1칸</b>이에요.',why:'맞아요! 오른쪽으로 2칸, 위로 1칸 간 점이에요.'}]},
    /* [T227] 선생님 2026-12-13(상담 결정): 읽기(점 → 수)만 있던 것을 나타내기(수 → 점)와 짝으로. 순서쌍 둘째 문제는 점 찍기 */
    Object.assign({id:'cdq1n',q:'좌표평면 위에 점 P<b>(−3, 2)</b>를 나타내시오.'},plotQ(-3,2),{again:[Object.assign({id:'cdq1nb',q:'좌표평면 위에 점 P<b>(2, −3)</b>을 나타내시오.'},plotQ(2,-3)),Object.assign({id:'cdq1nc',q:'좌표평면 위에 점 P<b>(−1, 3)</b>을 나타내시오.'},plotQ(-1,3))]}),
    {id:'cdq3',q:'점 P<b>(−2, 3)</b>은 제몇 사분면 위의 점인지 고르시오.',fig:()=>owlPlane({nums:1,qHL:2,pts:[{x:-2,y:3,lab:'P'}]}),figWhy:()=>owlPlane({nums:1,qHL:2,qLab:{q:2,t:'제2사분면|(−, +)'},pts:[{x:-2,y:3,lab:'P'}]}),choices:['제1사분면','제2사분면','제4사분면'],ans:'제2사분면',hint:'x는 −(왼쪽), y는 +(위)예요.',why:'맞아요! 왼쪽 위 칸이 제2사분면이에요.',again:[{id:'cdq3b',q:'점 P<b>(−3, −2)</b>는 제몇 사분면 위의 점인지 고르시오.',fig:()=>owlPlane({nums:1,qHL:3,pts:[{x:-3,y:-2,lab:'P'}]}),figWhy:()=>owlPlane({nums:1,qHL:3,qLab:{q:3,t:'제3사분면|(−, −)'},pts:[{x:-3,y:-2,lab:'P'}]}),choices:['제1사분면','제2사분면','제3사분면'],ans:'제3사분면',hint:'x는 −(왼쪽), y는 −(아래)예요.',why:'맞아요! 왼쪽 아래 칸이 제3사분면이에요.'},{id:'cdq3c',q:'점 P<b>(−1, 2)</b>는 제몇 사분면 위의 점인지 고르시오.',fig:()=>owlPlane({nums:1,qHL:2,pts:[{x:-1,y:2,lab:'P'}]}),figWhy:()=>owlPlane({nums:1,qHL:2,qLab:{q:2,t:'제2사분면|(−, +)'},pts:[{x:-1,y:2,lab:'P'}]}),choices:['제1사분면','제2사분면','제3사분면'],ans:'제2사분면',hint:'x는 −(왼쪽), y는 +(위)예요.',why:'맞아요! 왼쪽 위 칸이 제2사분면이에요.'}]},
    {id:'cdq3n',q:'점 P<b>(3, −2)</b>는 제몇 사분면 위의 점인지 고르시오.',fig:()=>owlPlane({nums:1,qHL:4,pts:[{x:3,y:-2,lab:'P'}]}),figWhy:()=>owlPlane({nums:1,qHL:4,qLab:{q:4,t:'제4사분면|(+, −)'},pts:[{x:3,y:-2,lab:'P'}]}),choices:['제1사분면','제3사분면','제4사분면'],ans:'제4사분면',hint:'x는 +(오른쪽), y는 −(아래)예요.',why:'맞아요! 오른쪽 아래 칸이 제4사분면이에요.',again:[{id:'cdq3nb',q:'점 P<b>(−2, −3)</b>은 제몇 사분면 위의 점인지 고르시오.',fig:()=>owlPlane({nums:1,qHL:3,pts:[{x:-2,y:-3,lab:'P'}]}),figWhy:()=>owlPlane({nums:1,qHL:3,qLab:{q:3,t:'제3사분면|(−, −)'},pts:[{x:-2,y:-3,lab:'P'}]}),choices:['제2사분면','제3사분면','제4사분면'],ans:'제3사분면',hint:'x는 −(왼쪽), y는 −(아래)예요.',why:'맞아요! 왼쪽 아래 칸이 제3사분면이에요.'},{id:'cdq3nc',q:'점 P<b>(2, −1)</b>은 제몇 사분면 위의 점인지 고르시오.',fig:()=>owlPlane({nums:1,qHL:4,pts:[{x:2,y:-1,lab:'P'}]}),figWhy:()=>owlPlane({nums:1,qHL:4,qLab:{q:4,t:'제4사분면|(+, −)'},pts:[{x:2,y:-1,lab:'P'}]}),choices:['제1사분면','제2사분면','제4사분면'],ans:'제4사분면',hint:'x는 +(오른쪽), y는 −(아래)예요.',why:'맞아요! 오른쪽 아래 칸이 제4사분면이에요.'}]},
    {id:'cdq2',q:'점 P<b>(3, 0)</b>은 어디에 있는 점인지 고르시오.',fig:()=>owlPlane({nums:1,qHL:1,qTint:'gray',pts:[{x:3,y:0,lab:'P'}]}),figWhy:()=>owlPlane({nums:1,qHL:1,qTint:'gray',axHL:'x',pts:[{x:3,y:0,lab:'P'}]}),choices:['제1사분면','x축 위'],ans:'x축 위',hint:'점이 칠한 칸 안에 있나요, 선 위에 있나요?',why:'맞아요! 축 위의 점은 어느 사분면에도 속하지 않아요.',again:[{id:'cdq2b',q:'점 P<b>(2, 0)</b>은 어디에 있는 점인지 고르시오.',fig:()=>owlPlane({nums:1,qHL:1,qTint:'gray',pts:[{x:2,y:0,lab:'P'}]}),figWhy:()=>owlPlane({nums:1,qHL:1,qTint:'gray',axHL:'x',pts:[{x:2,y:0,lab:'P'}]}),choices:['제1사분면','x축 위'],ans:'x축 위',hint:'점이 칠한 칸 안에 있나요, 선 위에 있나요?',why:'맞아요! 축 위의 점은 어느 사분면에도 속하지 않아요.'},{id:'cdq2c',q:'점 P<b>(−3, 0)</b>은 어디에 있는 점인지 고르시오.',fig:()=>owlPlane({nums:1,qHL:2,qTint:'gray',pts:[{x:-3,y:0,lab:'P'}]}),figWhy:()=>owlPlane({nums:1,qHL:2,qTint:'gray',axHL:'x',pts:[{x:-3,y:0,lab:'P'}]}),choices:['제2사분면','x축 위'],ans:'x축 위',hint:'점이 칠한 칸 안에 있나요, 선 위에 있나요?',why:'맞아요! 축 위의 점은 어느 사분면에도 속하지 않아요.'}]},
    /* x축 · y축을 거꾸로 기억하는 생각(x = 0이니 'x축 위')을 보기로 */
    {id:'cdq2n',q:'점 P<b>(0, −2)</b>는 어디에 있는 점인지 고르시오.',fig:()=>owlPlane({nums:1,qHL:4,qTint:'gray',pts:[{x:0,y:-2,lab:'P'}]}),figWhy:()=>owlPlane({nums:1,qHL:4,qTint:'gray',axHL:'y',pts:[{x:0,y:-2,lab:'P'}]}),choices:['제4사분면','x축 위','y축 위'],ans:'y축 위',hint:'점이 칠한 칸 안에 있나요, 선 위에 있나요?',why:'맞아요! 축 위의 점은 어느 사분면에도 속하지 않아요.',again:[{id:'cdq2nb',q:'점 P<b>(0, 3)</b>은 어디에 있는 점인지 고르시오.',fig:()=>owlPlane({nums:1,qHL:1,qTint:'gray',pts:[{x:0,y:3,lab:'P'}]}),figWhy:()=>owlPlane({nums:1,qHL:1,qTint:'gray',axHL:'y',pts:[{x:0,y:3,lab:'P'}]}),choices:['제1사분면','x축 위','y축 위'],ans:'y축 위',hint:'점이 칠한 칸 안에 있나요, 선 위에 있나요?',why:'맞아요! 축 위의 점은 어느 사분면에도 속하지 않아요.'},/* [T227] 원점: 0을 양수로 여기는 생각을 보기로 */{id:'cdq2nc',q:'점 O<b>(0, 0)</b>은 어디에 있는 점인지 고르시오.',fig:()=>owlPlane({nums:1,qHL:1,qTint:'gray',pts:[{x:0,y:0,lab:'O'}]}),figWhy:()=>owlPlane({nums:1,qHL:1,qTint:'gray',pts:[{x:0,y:0,lab:'O'}]}),choices:['제1사분면','어느 사분면에도 속하지 않아요'],ans:'어느 사분면에도 속하지 않아요',hint:'0은 양수도 음수도 아니에요. 원점은 어느 사분면에도 속하지 않아요.',why:'맞아요! 원점은 두 축이 만나는 점이라 어느 사분면에도 속하지 않아요.'}]}
  ],
  firstGuide:[
    /* [T227] 기준 차시: 그림은 구별하기와 같은 눈금 그림(점은 잉크 · 이름만), 풀이 줄이 답을 먼저 말하지 않아요(답은 넷째 줄에서 학생이), 보기는 배운 말만 */
    {id:'cdfg1',tyNo:2,title:'좌표평면 위의 점 읽기',problem:'원점 O에서 <b>왼쪽으로 3칸, 위로 2칸</b> 간 점 P의 x좌표를 구하시오.',fig:hl=>owlPlane({nums:1,pts:[{x:-3,y:2,lab:'P'}],walk:(hl||[]).includes('walk')?{x:-3,y:2}:null}),
      wantChips:['점 P의 x좌표','점 P의 y좌표','점 P가 있는 사분면'],wantAns:'점 P의 x좌표',wantHl:[],doneHl:['walk'],
      givenChips:[{k:'a',t:'왼쪽으로 3칸',ok:true},{k:'b',t:'위로 2칸',ok:true},{k:'t',t:'오른쪽으로 3칸',ok:false}],
      teacherEq:'x좌표는 가로로 간 칸 수 · 왼쪽이면 −',pairQ:'x좌표는 어느 쪽으로 간 칸 수인가요?',pairChoices:['가로 (왼쪽으로 3칸)','세로 (위로 2칸)'],pairAns:'가로 (왼쪽으로 3칸)',
      pairHead:'선생님 풀이를 보고 답해 봐요',calcHead:'답을 넣어 보세요',calcPrompt:'점 P의 x좌표는?',calcAns:-3,calcTopic:'signed',calcExplain:'왼쪽으로 3칸이므로 x좌표는 <b>−3</b>이에요.'},
    {id:'cdfg2',tyNo:3,title:'사분면 찾기',problem:'x좌표가 <b>음수</b>, y좌표가 <b>음수</b>인 점 P는 제몇 사분면 위의 점인지 구하시오.',fig:()=>owlPlane({nums:1,qHL:3,pts:[{x:-2,y:-2,lab:'P'}]}),
      wantChips:['점 P의 x좌표','제몇 사분면인지','점 P의 y좌표'],wantAns:'제몇 사분면인지',wantMark:'제몇 사분면',wantHl:[],
      givenChips:[{k:'a',t:'x좌표가 음수',mark:'x좌표가 <b>음수</b>',ok:true},{k:'t',t:'x좌표가 양수',ok:false},{k:'b',t:'y좌표가 음수',mark:'y좌표가 <b>음수</b>',ok:true}],
      teacherEq:'x좌표가 음수 → 왼쪽 · y좌표가 음수 → 아래',pairQ:'x좌표가 음수인 점은 y축의 어느 쪽에 있나요?',pairChoices:['오른쪽','왼쪽'],pairAns:'왼쪽',
      pairHead:'선생님 풀이를 보고 답해 봐요',calcHead:'답을 넣어 보세요',calcPrompt:'왼쪽 아래 칸은 제몇 사분면인가요? (숫자만)',calcAns:3,calcTopic:'signed',calcExplain:'왼쪽 아래 칸은 <b>제3사분면</b>이에요.'},
    /* [T227] 선생님 2026-12-12: 미지수 구하기(a − 4 = 0)는 🌿부터. 🌱 셋째는 축 위의 점 읽기(유형 3의 한 갈래라 기록은 soloKey로 따로) */
    {id:'cdfg3',tyNo:3,soloKey:'3x',title:'x축 위의 점',problem:'<b>x축 위</b>에 있고 x좌표가 <b>3</b>인 점 P의 y좌표를 구하시오.',fig:()=>owlPlane({nums:1,pts:[{x:3,y:0,lab:'P'}]}),
      wantChips:['점 P의 x좌표','점 P의 y좌표','제몇 사분면인지'],wantAns:'점 P의 y좌표',wantHl:[],
      givenChips:[{k:'a',t:'x축 위에 있다',mark:'<b>x축 위</b>',ok:true},{k:'t',t:'y축 위에 있다',ok:false},{k:'b',t:'x좌표가 3',mark:'x좌표가 <b>3</b>',ok:true}],
      teacherEq:'x축 위의 점 → 위아래로 간 칸이 없어요',pairQ:'y좌표는 어느 쪽으로 간 칸 수인가요?',pairChoices:['가로 (오른쪽 · 왼쪽)','세로 (위 · 아래)'],pairAns:'세로 (위 · 아래)',
      pairHead:'선생님 풀이를 보고 답해 봐요',calcHead:'답을 넣어 보세요',calcPrompt:'점 P의 y좌표는?',calcAns:0,calcTopic:'signed',calcExplain:'x축 위의 점은 y좌표가 <b>0</b>이에요.',
      solo:seed=>{const [x,y]=[[0,2],[-2,0],[0,-3],[4,0],[0,3],[-3,0]][seed%6],onX=y===0,t=v=>String(v).replace('-','−'),P={nums:1,pts:[{x,y,lab:'P'}]};
        return{ptype:'coord:quad',title:`점 P<b>(${t(x)}, ${t(y)})</b>${[0,1,3,6,7,8].includes(Math.abs(y))?'은':'는'} 어디에 있는 점인지 고르시오.`,fig:{svg:()=>`<div class="figbox">${owlPlane(P)}</div>`},
          steps:[{q:'점 P가 있는 곳을 고르세요.',type:'choice',choices:['x축 위','y축 위','어느 축 위도 아니에요'],ans:onX?'x축 위':'y축 위',hint:onX?'y좌표가 0이면 위아래로 간 칸이 없어요.':'x좌표가 0이면 오른쪽 · 왼쪽으로 간 칸이 없어요.',ok:onX?'y좌표가 0인 점은 x축 위에 있어요.':'x좌표가 0인 점은 y축 위에 있어요.'}]}}}
  ],
  stratRows:[
    ['수직선 좌표','0 기준 거리','오른쪽 +, 왼쪽 − (분수는 간격 확인)'],
    ['순서쌍 (x, y)','가로 먼저 세로 나중','앞이 x축, 뒤가 y축'],
    ['사분면 판별','부호 확인 + 0 주의','1(+,+) 2(−,+) 3(−,−) 4(+,−) · 0 있으면 축 위!']
  ],
  worked:{
    1:{no:1,nm:'수직선 위 점의 좌표',prob:'수직선 위 점의 좌표 읽기',fig:()=>owlPlane({nums:1,pts:[{x:-2,y:0,lab:'A'}]}),steps:[{t:'① 기준 0 찾기',hl:[],body:'원점 O(0)에서 출발해요.'},{t:'② 방향 확인',hl:[],body:'오른쪽은 +, 왼쪽은 −'},{t:'③ A(좌표) 쓰기',hl:[],body:'원래 점 이름 괄호 안에 써요.'}],pitfall:'⚠️ 음수는 0에서 왼쪽으로 갈수록 절댓값이 커져요(−1, −2, −3…)!'},
    2:{no:2,nm:'좌표평면 점 (x, y) 읽기',prob:'점 P의 순서쌍과 x, y좌표 구하기',fig:()=>owlPlane({nums:1,pts:[{x:2,y:3,lab:'P'}]}),steps:[{t:'① x좌표 (가로)',hl:[],body:'P에서 x축으로 똑바로 내려다본 숫자'},{t:'② y좌표 (세로)',hl:[],body:'P에서 y축으로 똑바로 옆을 본 숫자'},{t:'③ (x, y) 순서 확인',hl:[],body:'가로 먼저, 세로 나중!'}],pitfall:'⚠️ y좌표를 앞에 쓰면 전혀 다른 위치가 돼요!'},
    3:{no:3,nm:'사분면과 축 위의 점',prob:'점이 어느 사분면에 있는지 구하기',fig:()=>owlPlane({nums:1,qHL:4,pts:[{x:3,y:-2,lab:'P'}]}),steps:[{t:'① 0이 있는지 먼저 보기',hl:[],body:'x=0 또는 y=0이면 축 위(사분면 아님!)'},{t:'② 부호 짝 확인',hl:[],body:'1(+,+), 2(−,+), 3(−,−), 4(+,−)'},{t:'③ 사분면 답하기',hl:[],body:'기호를 떠올려 결정'}],pitfall:'⚠️ (0, 3), (−5, 0) 같은 축 위 점을 사분면으로 고르지 마세요!'},
    4:{no:4,nm:'축 위의 점 조건',prob:'x축·y축 위의 점으로 미지수 구하기',fig:()=>owlPlane({nums:1,pts:[{x:3,y:0,lab:'P'}]}),steps:[{t:'① 어떤 축 위인가?',hl:[],body:'x축 위 → y=0 / y축 위 → x=0'},{t:'② 방정식 세우기',hl:[],body:'그 좌표 식 = 0'},{t:'③ 값 구하기',hl:[],body:'일차방정식으로 미지수 구하기'}],pitfall:'⚠️ "x축 위면 y=0, y축 위면 x=0" — 문자 반대로 기억하지 않기!'}
  },
  /* [T227] 선생님 2026-12-13(상담 결정): 🌿 유형 1 · 2에 계단(lessons/coord/ladder.js). 유형 3은 판단형이라 없어요 */
  ladder:window.HG_LES._coordLadder,
  compoundList:[
    {id:'C1',nm:'복합 ① · 점 P(a, b) 사분면 → 바뀐 점의 사분면 찾기',sub:'부호 +, −를 결정해 (b, a), (a−b, ab)의 사분면 찾기'},
    {id:'C2',nm:'복합 ② · 세 점으로 만든 삼각형 넓이 구하기',sub:'축 위 또는 평행한 두 점 거리를 밑변으로 삼각형 넓이 구하기'},
    {id:'C3',nm:'복합 ③ · 축 위의 점 조건으로 값 구하기',sub:'x축 위면 y좌표가 0, y축 위면 x좌표가 0 → 일차방정식으로 a 구하기'}
  ],
  genCompound:{
    /* [T227] 교과서 점검 꼴: Q(b, a) · Q(a − b, ab) · Q(b, −a)를 번갈아. (a − b, ab)는 a, b의 부호가 다를 때만 정해져서 제2 · 제4사분면에서만 내요 */
    C1:seed=>{
      const r=(seed*1664525+1013904223)>>>0,form=seed%3,qd=form===1?[2,4][r%2]:[1,2,3,4][r%4];
      const sa=(qd===1||qd===4)?1:-1,sb=qd<=2?1:-1,sg=v=>v>0?'양수 (+)':'음수 (−)',pm=v=>v>0?'+':'−',CH=['양수 (+)','음수 (−)'];
      const qOf=(u,v)=>u>0?(v>0?'제1사분면':'제4사분면'):(v>0?'제2사분면':'제3사분면'),qName=qOf(sa,sb);
      const F=[{nm:'Q(b, a)',u:sb,v:sa,q1:'b의 부호는?',h1:'b는 P의 y좌표예요. 위쪽이면 +, 아래쪽이면 −예요.',q2:'a의 부호는?',h2:'a는 P의 x좌표예요. 오른쪽이면 +, 왼쪽이면 −예요.',t1:'b의 부호',t2:'a의 부호'},
        {nm:'Q(a − b, ab)',u:sa,v:-1,q1:'a − b의 부호는?',h1:sa>0?'양수에서 음수를 빼면 더 커져요.':'음수에서 양수를 빼면 더 작아져요.',q2:'ab의 부호는?',h2:'부호가 다른 두 수를 곱하면 어떤 부호가 될까요?',t1:'a − b의 부호',t2:'ab의 부호'},
        {nm:'Q(b, −a)',u:sb,v:-sa,q1:'b의 부호는?',h1:'b는 P의 y좌표예요. 위쪽이면 +, 아래쪽이면 −예요.',q2:'−a의 부호는?',h2:'a의 부호를 먼저 찾고, −가 붙으면 부호가 반대로 바뀌어요.',t1:'b의 부호',t2:'−a의 부호'}][form],newQ=qOf(F.u,F.v);
      return{id:'C1',combo:[3,2],comboWhy:'① 주어진 사분면에서 a, b의 부호를 찾고(유형 3) → ② 새 순서쌍의 부호 확인(유형 2)',ptype:'coord:c1',
        title:`점 P(a, b)가 <b>${qName}</b> 위의 점일 때, 점 <b>${F.nm}</b>는 어느 사분면 위의 점인지 구하시오.`,
        fig:{svg:()=>owlPlane({qHL:qd,pts:[{x:sa*2,y:sb*2,lab:'P'}]})},finalQ:`점 ${F.nm}가 속하는 사분면은?`,
        steps:[
          {tag:`1단계 · ${F.t1}`,q:`${qName} 위의 점 P(a, b)에서 ${F.q1}`,type:'choice',choices:CH,ans:sg(F.u),hint:F.h1},
          {tag:`2단계 · ${F.t2}`,q:F.q2,type:'choice',choices:CH,ans:sg(F.v),hint:F.h2},
          {tag:`3단계 · ${F.nm}의 사분면`,q:`따라서 점 ${F.nm}는 어느 사분면 위의 점인가요?`,type:'choice',choices:['제1사분면','제2사분면','제3사분면','제4사분면'],ans:newQ,hint:`부호가 (${pm(F.u)}, ${pm(F.v)})인 점이에요.`,ok:`${F.nm}는 ${newQ} 위의 점이에요.`}
        ]};
    },
    C2:seed=>{
      const r=(seed*22695477+1)>>>0,a=[2,4,6][r%3],b=2+(r>>>3)%5,area=a*b/2;
      return{id:'C2',combo:[2,4],comboWhy:'① 좌표평면에서 축 위의 점 위치를 찾고(유형 2) → ② 축 위의 거리로 삼각형 넓이',ptype:'coord:c2',
        title:`세 점 O(0, 0), A(${a}, 0), B(0, ${b})를 꼭짓점으로 하는 삼각형 OAB의 <b>넓이</b>를 구하시오.`,
        fig:{svg:()=>owlPlane({pts:[{x:0,y:0,lab:'O'},{x:a>4?4:a,y:0,lab:`A(${a},0)`},{x:0,y:b>4?4:b,lab:`B(0,${b})`}]})},finalQ:'삼각형 OAB의 넓이는?',
        steps:[
          {tag:'1단계 · 밑변과 높이',q:`밑변 OA의 길이 = ${a}, 높이 OB의 길이 = ?`,type:'num',ans:b,hint:'y축 위의 점 B(0, '+b+')까지 원점에서의 거리예요.'},
          {tag:'2단계 · 삼각형 넓이 (÷ 2)',q:`넓이 = (${a} × ${b}) ÷ 2 = ?`,type:'num',ans:area,hint:`${a*b} ÷ 2`,ok:`삼각형 넓이 = ${area}`}
        ]};
    },
    /* [T227] 축 위의 뜻 + 일차방정식(🌿 유형 4에서 옮김). 마지막 줄은 구한 값으로 점이 어디 있는지 다시 판단해요(x좌표가 0이면 x축 위라는 오개념) */
    C3:seed=>{
      const r=(seed*69069+12345)>>>0,onX=seed%2===0,k=2+r%6,m=1+(r>>>4)%4,ax=onX?'x축':'y축',oth=onX?'y축':'x축',v=onX?'a':'b',val=onX?k:-k;
      const P=onX?`P(${m}, a − ${k})`:`P(b + ${k}, ${m})`,eq=onX?`a − ${k} = 0`:`b + ${k} = 0`,Qp=onX?`Q(a − ${k}, ${m})`:`Q(${m}, b + ${k})`;
      return{id:'C3',combo:[3,2],comboWhy:'① 축 위의 점은 어느 좌표가 0인지 떠올리고(유형 3) → ② 그 좌표 = 0으로 식을 세워 값을 구해요',ptype:'coord:term',
        title:`점 <b>${P}</b>가 <b>${ax}</b> 위의 점일 때, ${v}의 값을 구하시오.`,fig:{svg:()=>owlPlane({nums:1})},finalQ:`${v}의 값은?`,
        steps:[
          {tag:'1단계 · 어느 좌표가 0?',gate:1,q:`${ax} 위의 점은 어느 좌표가 0인가요?`,type:'choice',choices:['x좌표','y좌표'],ans:onX?'y좌표':'x좌표',hint:onX?'x축은 가로선이에요. 그 위에 있는 점은 위아래로 몇 칸 움직였을까요?':'y축은 세로선이에요. 그 위에 있는 점은 좌우로 몇 칸 움직였을까요?'},
          {tag:'2단계 · 식 세우기',gate:1,q:'알맞은 식을 고르세요.',type:'choice',choices:onX?[eq,`${m} = 0`,`a − ${k} = ${m}`]:[`${m} = 0`,eq,`b + ${k} = ${m}`],ans:eq,hint:`점 ${P}에서 ${onX?'y좌표':'x좌표'}는 어느 것인가요? 그 식이 0이 돼요.`},
          {tag:`3단계 · ${v}의 값`,q:`${eq}에서 ${v}의 값은?`,type:'sn',ans:val,ansText:neg(val),hint:onX?'어떤 수에서 그 수를 빼야 0이 될까요?':'어떤 수에 그 수를 더해야 0이 될까요? 부호를 잘 봐요.',ok:`${v} = ${neg(val)}`},
          {tag:'4단계 · 다시 판단',q:`${v} = ${neg(val)}일 때, 점 <b>${Qp}</b>는 어디에 있나요?`,type:'choice',choices:[`${ax} 위`,`${oth} 위`,'원점'],ans:`${oth} 위`,hint:`${onX?'x좌표':'y좌표'}가 0인 점이에요. 그림을 떠올려 봐요. ${onX?'좌우로':'위아래로'} 한 칸도 움직이지 않은 점은 어느 축 위에 있을까요?`,ok:`${onX?'x좌표':'y좌표'}가 0인 점은 ${oth} 위에 있어요.`}
        ]};
    }
  },
  t3PracticeCids:['C1','C2','C3']
});
})();
