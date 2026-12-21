/* [T08/T16 → T77] 2차시 「중심각과 호」(cent) — 글(내용)
 * 부엉 쌤 장면 말, 맞을까? 아닐까? 문제, 따라 풀기, 대표 예제, 빠른 구별 문구, 핵심 정리, 전략표, 복합 이름.
 * 그림·조작·문제 생성기는 같은 폴더 parts.js(먼저 불러요). 숫자를 바꾸면 그 옆 그림(fig) 숫자도 같이 바꿔요.
 */
(()=>{
'use strict';
const {GEN_COMPOUND,T1_CHECK_POOL,ctRapidFig,ctThreeArcs,ctTwoSec,owlCentScene,playOverlap,playTimes,LADDER}=window.HG_LES.cent;

const SCHEMA_QS=[
  {id:'sq1',q:'같은 원에서 중심각이 <b>40° → 80° (2배)</b>가 됐어요. 둥근 테두리(호)의 길이는 어떻게 될까요?',
    fig:()=>ctTwoSec({a:40,b:80,l1:'3 cm',l2:'? cm',mode:'arc',hl:['ang1','ang2','val1','val2']}),
    choices:['정확히 2배 (6 cm)','2배보다 짧아요','크기를 알 수 없어요'],ans:'정확히 2배 (6 cm)',
    hint:'같은 원에서 둥근 테두리는 40° 조각을 2개 이어 붙인 것과 똑같아요.',why:'맞아요! 한 원에서 중심각이 2배가 되면 호의 길이도 정확히 2배가 돼요.'},
  {id:'sq2',q:'같은 원에서 중심각이 <b>60° → 120° (2배)</b>예요. 두 점을 곧게 이은 <b>빨간 점선</b>의 길이는 2배가 될까요?',
    fig:()=>ctTwoSec({a:120,b:60,l1:'꺾인 2개 vs 곧은 선',l2:'60°',mode:'arc',showChord:true,hl:['chord']}),
    choices:['2배보다 짧아요','정확히 2배예요','2배보다 길어요'],ans:'2배보다 짧아요',
    hint:'주황색 꺾인 두 선분보다 곧게 지름길로 가는 빨간 점선이 더 짧아요.',why:'아니에요! 현은 꺾인 두 선보다 항상 짧아서 중심각이 2배여도 2배가 아니에요.'},
  {id:'sq3',q:'두 부채꼴의 중심각이 둘 다 <b>60°</b>예요. 원의 크기가 다를 때도 호의 길이가 같을까요?',
    fig:()=>ctTwoSec({a:60,b:60,diffRadius:true}),
    choices:['원 크기가 달라서 길이가 달라요','60°로 같으니 길이도 같아요'],ans:'원 크기가 달라서 길이가 달라요',
    hint:'작은 피자 1조각 테두리와 큰 피자 1조각 테두리를 비교해 보세요.',why:'아니에요! 반드시 "한 원(또는 합동인 원)"일 때만 정비례해요.'},
  {id:'sq4',q:'같은 원에서 중심각이 <b>30° → 90° (3배)</b>가 됐어요. 색칠한 조각의 넓이는 어떻게 될까요?',
    fig:()=>ctTwoSec({a:30,b:90,l1:'4 cm²',l2:'? cm²',mode:'area',hl:['val1','val2']}),
    choices:['정확히 3배 (12 cm²)','3배보다 작아요','변하지 않아요'],ans:'정확히 3배 (12 cm²)',
    hint:'90° 조각 안에 30° 조각이 딱 3개 들어가요.',why:'맞아요! 한 원에서 중심각이 3배가 되면 넓이도 똑같이 3배가 돼요.'}
];

const FIRST_GUIDE=[
  {id:'fg1',tyNo:1,title:'몇 배로 호의 길이 구하기',
    problem:'한 원에서 중심각이 <b>40°</b>인 부채꼴의 호의 길이가 <b>3 cm</b>일 때, 중심각이 <b>120°</b>인 부채꼴의 호의 길이 <i>x</i> cm를 구하시오.',
    fig:hl=>ctTwoSec({a:40,b:120,l1:'3 cm',l2:'x cm',mode:'arc',hl,lenMark:true}),
    wantChips:['120° 부채꼴의 호의 길이 (x cm)','40° 부채꼴의 넓이','원의 반지름'],wantAns:'120° 부채꼴의 호의 길이 (x cm)',wantMark:'호의 길이 <i>x</i> cm',wantHl:['val2'],   /* [T256] 고른 것을 문제 글에 색으로(wantMark · mark) */
    givenChips:[{k:'a',t:'중심각 40°',mark:'중심각이 <b>40°</b>',ok:true,hl:'ang1'},{k:'l1',t:'40°의 호 3 cm',mark:'호의 길이가 <b>3 cm</b>',ok:true,hl:'val1'},{k:'b',t:'중심각 120°',mark:'중심각이 <b>120°</b>',ok:true,hl:'ang2'},{k:'trap',t:'반지름 5 cm',ok:false}],
    teacherEq:'40 × 3 = 120 이므로, 3 × 3 = <i>x</i>',pairQ:'식 앞쪽 <b>40 × 3 = 120</b>에서 40과 120은 문제의 어떤 숫자인가요?',
    pairChoices:['작은 중심각과 큰 중심각','호의 길이와 중심각'],pairAns:'작은 중심각과 큰 중심각',
    calcPrompt:'3 × 3 = ? (cm)',calcAns:9,calcTopic:'mul',calcBase:'mult',calcExplain:'중심각이 <b>3배</b>이므로 호의 길이도 3 × 3 = <b>9 cm</b>예요.'},
  {id:'fg2',tyNo:2,title:'중심각의 비로 호의 길이 구하기',
    problem:'한 원에서 중심각이 <b>50°</b>인 부채꼴의 호의 길이가 <b>10 cm</b>일 때, 중심각이 <b>70°</b>인 부채꼴의 호의 길이 <i>x</i> cm를 구하시오.',
    fig:hl=>ctTwoSec({a:50,b:70,l1:'10 cm',l2:'x cm',mode:'arc',hl,lenMark:true}),
    wantChips:['70° 부채꼴의 호의 길이 (x cm)','50° 부채꼴의 중심각','원의 지름'],wantAns:'70° 부채꼴의 호의 길이 (x cm)',wantMark:'호의 길이 <i>x</i> cm',wantHl:['val2'],
    givenChips:[{k:'a',t:'중심각 50°',mark:'중심각이 <b>50°</b>',ok:true,hl:'ang1'},{k:'l1',t:'50°의 호 10 cm',mark:'호의 길이가 <b>10 cm</b>',ok:true,hl:'val1'},{k:'b',t:'중심각 70°',mark:'중심각이 <b>70°</b>',ok:true,hl:'ang2'},{k:'trap',t:'둘레 36 cm',ok:false}],
    teacherEq:'50 : 70 = 10 : <i>x</i> → 5 : 7 = 10 : <i>x</i><br>앞앞: 5 × 2 = 10 이므로, 뒤뒤: 7 × 2 = <i>x</i>',pairQ:'비례식에서 <b>10</b>은 두 중심각 중 어느 쪽의 짝인가요?',
    pairChoices:['50° 부채꼴의 호의 길이','70° 부채꼴의 호의 길이'],pairAns:'50° 부채꼴의 호의 길이',
    calcPrompt:'앞앞 5 × 2 = 10 이므로, 뒤뒤 7 × 2 = ? (cm)',calcAns:14,calcTopic:'ratio',calcExplain:'앞끼리 2배니까 뒤끼리도 2배, x = 7 × 2 = <b>14 cm</b>예요.'},
  {id:'fg3',tyNo:3,title:'세 호의 비로 중심각 구하기',
    problem:'원 O에서 <span class="arcs">AB</span> : <span class="arcs">BC</span> : <span class="arcs">CA</span> = <b>2 : 3 : 4</b>일 때, <span class="arcs">BC</span>에 대한 중심각의 크기를 구하시오.',
    fig:hl=>ctThreeArcs(2,3,4,{want:'BC',hl}),
    wantChips:['호 BC에 대한 중심각 (°)','호 AB의 길이 (cm)','원 전체의 넓이'],wantAns:'호 BC에 대한 중심각 (°)',wantMark:'<span class="arcs">BC</span>에 대한 중심각의 크기',wantHl:['want','ang'],
    givenChips:[{k:'r',t:'세 호의 비 2 : 3 : 4',mark:'<b>2 : 3 : 4</b>',ok:true,hl:'BC'},{k:'full',t:'원 한 바퀴 = 360°',ok:true,hl:'ang'},{k:'trap',t:'반지름 6 cm',ok:false}],
    teacherEq:'전체 2 + 3 + 4 = 9칸 → 360° ÷ 9 = 40° → 40° × 3',pairQ:'식에서 <b>360°</b>를 왜 <b>9</b>로 나누었을까요?',
    pairChoices:['한 바퀴 360°가 전체 9칸에 나눠져 있어서','호 BC의 비가 9라서'],pairAns:'한 바퀴 360°가 전체 9칸에 나눠져 있어서',
    calcPrompt:'1칸 40° × 호 BC 3칸 = ? (°)',calcAns:120,calcTopic:'mul',calcExplain:'1칸 = 40°, 호 BC는 3칸 = <b>120°</b>예요.'}
];

const WORKED=[
  null,
  {no:1,nm:'중심각 비교 ① 몇 배',prob:'한 원에서 중심각이 <b>40°</b>인 호가 <b>3 cm</b>일 때, <b>120°</b>인 호 <i>x</i> cm를 구하시오.',
    fig:hl=>ctTwoSec({a:40,b:120,l1:'3 cm',l2:'x cm',mode:'arc',hl,lenMark:true}),
    steps:[{t:'① 어디를 먼저 볼까?',hl:['ang1','ang2'],body:'두 중심각 40°와 120°가 딱 나누어떨어지는지 먼저 확인해요.'},{t:'② 중심각이 몇 배인지 구하기',hl:['ang1','ang2'],body:'40 × <b>3</b> = 120 (3배)'},{t:'③ 호의 길이도 같은 배 곱하기',hl:['val1','val2'],body:'3 × 3 = <i>x</i>, <i>x</i> = <b>9 cm</b>'}],
    pitfall:'⚠️ 120° → 40°처럼 작아질 때도 곱셈으로 써요: 40 × 3 = 120 이므로, <i>x</i> × 3 = 9 → <i>x</i> = 3'},
  {no:2,nm:'중심각 비교 ② 비',prob:'한 원에서 중심각이 <b>50°</b>인 호가 <b>10 cm</b>일 때, <b>70°</b>인 호 <i>x</i> cm를 구하시오.',
    fig:hl=>ctTwoSec({a:50,b:70,l1:'10 cm',l2:'x cm',mode:'arc',hl,lenMark:true}),
    steps:[{t:'① 중심각의 비 간단히 하기',hl:['ang1','ang2'],body:'50 : 70 = <b>5 : 7</b> → 5 : 7 = 10 : <i>x</i>'},{t:'② 앞앞 비교',hl:['ang1','val1'],body:'5 × <b>2</b> = 10 (앞끼리 2배)'},{t:'③ 뒤뒤도 같은 배',hl:['ang2','val2'],body:'7 × 2 = <b>14 cm</b> (<i>x</i>가 앞에 있으면 뒤끼리 먼저 비교해요)'}],
    pitfall:'⚠️ 자주 하는 실수: 50 : 70 = x : 10처럼 각과 길이의 짝 순서를 뒤집지 마세요.'},
  {no:3,nm:'호의 비로 중심각 구하기',prob:'원 O에서 <span class="arcs">AB</span> : <span class="arcs">BC</span> : <span class="arcs">CA</span> = <b>2 : 3 : 4</b>일 때, <span class="arcs">BC</span>의 중심각은?',
    fig:hl=>ctThreeArcs(2,3,4,{want:'BC',hl}),
    steps:[{t:'① 전체 칸 수 더하기',hl:['AB','BC','CA'],body:'2 + 3 + 4 = <b>9칸</b>'},{t:'② 1칸의 중심각 구하기',hl:['ang'],body:'360° ÷ 9 = <b>40°</b>'},{t:'③ 구하는 칸 수 곱하기',hl:['BC','ang'],body:'40° × 3 = <b>120°</b>'}],
    pitfall:'⚠️ 자주 하는 실수: 360°를 전체 합(9)이 아니라 3으로 바로 나누면 안 돼요!'},
  {no:4,nm:'정비례 ○× (현은 예외)',prob:'한 원에서 중심각의 크기에 대한 설명 중 옳지 않은 것을 찾는 전략',
    fig:hl=>ctTwoSec({a:120,b:60,l1:'현 비교',l2:'60°',mode:'arc',showChord:true,hl}),
    steps:[{t:'① 호의 길이 · 넓이 체크',hl:['val1'],body:'중심각이 2배, 3배 → <b>호의 길이 ○ · 넓이 ○</b> (정비례)'},{t:'② 현의 길이 함정 체크',hl:['chord'],body:'중심각 2배면 현은 2배보다 짧음 → <b>정비례 ✕</b>'},{t:'③ "같은 각"과 "2배 각" 구별',hl:['ang1','ang2'],body:'중심각이 <b>같으면</b> 현의 길이도 같아요 ○!'}],
    pitfall:'⚠️ 자주 하는 실수: "중심각이 같으면 현이 같다 ○"와 "정비례 ○"를 헷갈리지 마세요!'}
];

const OWL_SCENES=[
  {lv:1,cap:'장면 ① 중심각이 같으면 어떻게 될까?',svg:()=>owlCentScene(1),play:playOverlap,beats:[
    '한 원에 중심각이 <span class="num">50°</span>로 같은 부채꼴 두 개가 있어요.',
    {say:'직접 해 봐요! 주황 부채꼴을 끌어서 중심 O를 축으로 돌려 보세요. 파란 부채꼴에 포갤 수 있을까요?',task:'fit'},
    {say:'꼭 포개지니까 한 원에서 중심각이 같으면 <b>호의 길이도, 넓이도 같아요</b>. 양 끝을 잇는 선분인 현의 길이도 같아요.',exp:'happy'}]},
  {lv:1,cap:'장면 ② 중심각이 몇 배가 되면?',svg:()=>owlCentScene(2),play:playTimes,beats:[
    '한 원에서 중심각이 <span class="num">30°</span>이고 호의 길이가 <span class="num">2 cm</span>인 부채꼴이에요.',
    {say:'빨간 점을 끌어서 중심각을 바꿔 보세요. 호의 길이는 어떻게 바뀌나요?',task:'free'},
    {say:'이번엔 거꾸로! 🎯 호의 길이에 맞게 중심각을 만들어 보세요.',task:'arc'},
    {say:'중심각이 2배, 3배가 되면 호의 길이도, 넓이도 2배, 3배가 돼요. 이런 관계를 <b>정비례</b>한다고 해요. 한 원에서 호의 길이와 넓이는 중심각의 크기에 정비례해요.',exp:'happy'},
    {say:'그럼 현은 어떨까요? 🎯 중심각을 30°에서 60°로, 2배로 바꿔 보세요.',task:'chord'},
    {say:'현은 곧게 질러가는 선분이라 중심각이 2배가 되어도 <span class="warn">2배가 되지 않아요</span>. 현의 길이는 중심각에 정비례하지 않아요!',exp:'warn'}],
    ask:{q:'한 원에서 중심각의 크기에 정비례하지 <b>않는</b> 것은?',choices:['호의 길이','현의 길이','부채꼴의 넓이','어느 것도 아니에요'],ans:'현의 길이',key:'askChord',
      hints:{'호의 길이':'호는 30° 조각마다 2 cm씩 늘었지요? 2배, 3배로 늘어나요.','부채꼴의 넓이':'넓이도 30° 조각이 2개, 3개로 늘어서 2배, 3배가 돼요.','어느 것도 아니에요':'60°로 바꿨을 때 주황 선분(현)이 2배가 됐는지 떠올려요.'},
      errs:{'호의 길이':'arc','부채꼴의 넓이':'area','어느 것도 아니에요':'none'},
      ok:'맞아요. 호의 길이와 넓이는 정비례하지만 현의 길이는 정비례하지 않아요.'}},
  {lv:2,cap:'장면 ③ 몇 배로 딱 떨어지지 않으면?',svg:()=>ctTwoSec({a:50,b:70,l1:'10 cm',l2:'x cm',mode:'arc',hl:['ang1','ang2'],lenMark:true}),
      play:HG_PICK({key:'ratio',at:0,predict:true,choices:['14 cm','30 cm','7 cm'],goal:'호의 길이를 예상해 보세요',ans:'14 cm',ok:'예상이 맞았어요. 어떻게 구하는지 볼게요.',no:'이제 어떻게 구하는지 볼게요.'}),beats:[
    {say:'중심각이 <span class="num">50°</span>일 때 호가 <span class="num">10 cm</span>예요. 중심각이 <span class="num">70°</span>이면 호는 몇 cm일까요?',task:'ratio'},
    '70 ÷ 50은 나누어떨어지지 않아요. 이럴 때는 <span class="kw">비</span>로 써요. 중심각끼리, 호끼리 같은 순서로 <b>50 : 70 = 10 : x</b>',
    '50 : 70을 간단히 하면 5 : 7이에요. 그래서 <b>5 : 7 = 10 : x</b>예요.',
    '<span class="kw">앞앞</span> 비교: 5 × 2 = 10, 앞끼리 2배예요. <span class="kw">뒤뒤</span>도 2배라서 7 × 2 = <b>x = 14</b>예요.',
    {say:'x가 앞에 있으면 뒤끼리 먼저 비교해요. 5 : 7 = x : 21이면 7 × 3 = 21이니까 x = 5 × 3 = <b>15</b>예요.',exp:'happy'}]},
  {lv:3,cap:'장면 ④ 세 호를 합치면?',svg:()=>ctThreeArcs(2,3,4,{want:'BC',hl:['want','ang']}),
      play:HG_PICK({key:'sum360',at:0,choices:['180°','360°','9°'],goal:'세 호의 중심각을 모두 더하면?',ans:'360°',ok:'맞아요! 세 호를 이으면 원 한 바퀴예요.',no:'세 호를 이으면 원 한 바퀴예요. 한 바퀴는 몇 도일까요?'}),beats:[
    {say:'원 위의 세 점 A, B, C가 만든 세 호의 길이의 비가 <span class="num">2 : 3 : 4</span>예요. 세 호의 중심각을 모두 더하면 몇 도일까요?',task:'sum360'},
    '세 호를 모두 합치면 원 한 바퀴예요. 그래서 중심각도 모두 합치면 <span class="num">360°</span>예요.',
    '2 + 3 + 4 = <span class="num">9칸</span>으로 나누면 1칸은 360 ÷ 9 = <span class="num">40°</span>예요.',
    {say:'호 BC는 3칸이니까 호 BC에 대한 중심각은 40 × 3 = <b>120°</b>예요.',exp:'happy'}]},
  {lv:2,cap:'장면 ⑤ 크기가 다른 원이어도 될까?',exp:'happy',svg:()=>ctTwoSec({a:60,b:60,diffRadius:true}),
      play:HG_PICK({key:'size',at:0,choices:['같아요','큰 원의 호가 더 길어요'],goal:'두 부채꼴의 호를 비교해 보세요',ans:'큰 원의 호가 더 길어요',ok:'맞아요! 중심각이 같아도 원이 크면 호가 길어요.',no:'두 호를 나란히 놓고 길이를 다시 봐요.'}),beats:[
    {say:'작은 원과 큰 원에 중심각이 똑같이 <span class="num">60°</span>인 부채꼴이 있어요. 두 호의 길이는 같을까요?',task:'size'},
    '중심각은 같아도 큰 원의 호가 더 길어요. 원의 크기가 다르기 때문이에요.',
    {say:'그래서 정비례는 꼭 <span class="kw">한 원</span> 또는 <span class="kw">크기가 같은 원</span>에서만 써요.',big:true}]}
];

/* [T20] 첫걸음 구별하기(C1): 한 원에서 중심각만 2배로 바꾼 두 부채꼴. 주황 표시가 2배가 되는지 가려요.
   종류 0 호 · 1 넓이 · 2 현 · 3 반지름 · 4 부채꼴의 둘레 · 5 활꼴의 넓이 */
/* [cent 다듬기] 첫걸음은 보기 2개로: 2배가 되는지 아닌지만 가려요. 주황 표시가 무엇인지는 문제 글에 이름으로 적어요 */
const RAPID_CH=['2배가 돼요','2배가 되지 않아요'];
const RAPID_ANS=['2배가 돼요','2배가 돼요','2배가 되지 않아요','2배가 되지 않아요','2배가 되지 않아요','2배가 되지 않아요'];
const RAPID_NM=['호의 길이','부채꼴의 넓이','현의 길이','반지름의 길이','부채꼴의 둘레','활꼴의 넓이'];
const rapidQ=k=>`한 원에서 중심각이 2배가 되면, 주황색으로 표시한 <b class="ct-rq-nm">${RAPID_NM[k]}</b>도 2배가 될까요?`;
const RAPID_WHY=['한 원에서 중심각이 2배가 되면 <b>호의 길이도 2배</b>가 돼요.','한 원에서 중심각이 2배가 되면 <b>부채꼴의 넓이도 2배</b>가 돼요.',
  '현의 길이는 중심각에 정비례하지 않아요. 중심각이 2배가 되어도 현은 <b>2배보다 짧아요</b>.','반지름은 원이 같으면 그대로예요. 중심각과 상관없이 <b>변하지 않아요</b>.',
  '부채꼴의 둘레 = 호 + 반지름 2개예요. 호만 2배가 되고 반지름은 그대로라서 <b>2배보다 작아요</b>.','활꼴 = 부채꼴 − 삼각형이에요. 중심각이 2배가 되면 활꼴의 넓이는 <b>2배보다 더 커져요</b>.'];

if(typeof HG_TRACKS==='object'){
  HG_TRACKS.register('cent',{
    kind:'proc',
    t2Order:[1,3,4,2],
    compoundBridgeNo:2,
    owlScenes:OWL_SCENES,
    owlSummary:['한 원에서 중심각이 같으면 호의 길이, 넓이, 현의 길이가 각각 같아요.','한 원에서 호의 길이와 넓이는 중심각의 크기에 <b>정비례</b>해요.','현의 길이는 중심각에 정비례하지 않아요 (2배가 되어도 2배보다 짧아요).','딱 떨어지면 몇 배, 안 떨어지면 비를 간단히 해서 앞앞 뒤뒤 비교 · 세 호의 비는 360°를 전체 칸 수로 나눠요.'],
    schemaRapid:{n:6,kinds:6,title:'중심각이 2배가 되면?',q:'두 부채꼴은 <b>한 원</b>에서 중심각만 2배로 바꾼 거예요. <b>주황색으로 표시한 것</b>은 어떻게 될까요?',
      choices:RAPID_CH,check:[0,2,4,5],
      make:(k,seed)=>({fig:ctRapidFig(k,Math.floor(seed/6)),q:rapidQ(k),ans:RAPID_ANS[k],why:RAPID_WHY[k]})},
    schemaQs:SCHEMA_QS,
    firstGuide:FIRST_GUIDE,
    t1Check:T1_CHECK_POOL,
    stratRows:[
      ['딱 나누어떨어지는 두 각<br><small>예: 40°와 120°</small>','몇 배인지 확인','40 × 3 = 120 이므로, 3 × 3 = x (작아질 때도 x × 3 = 9처럼 곱셈으로)'],
      ['안 나누어떨어지는 두 각<br><small>예: 50°와 70°</small>','간단한 비 · 앞앞 뒤뒤','5 : 7 = 10 : x → 앞끼리 × 2 = 뒤끼리 × 2 (x가 앞이면 뒤끼리 먼저)'],
      ['원 위의 세 점 (호의 비)<br><small>예: 2 : 3 : 4</small>','원 한 바퀴 = 360°','전체 9칸 → 360° ÷ 9 = 40°(1칸)'],
      ['현의 길이 비교','예외 조심!','중심각이 같으면 현도 같지만, 2배일 때는 2배보다 짧음']
    ],
    worked:WORKED,
    compoundList:[
      {id:'C1',nm:'복합 ① · 세 호의 비 + 몇 배',sub:'원 위 세 점으로 각 찾고 배수로 확장'},
      {id:'C2',nm:'복합 ② · 세 호의 비 + 비로 구하기',sub:'세 점으로 각 찾고 간단한 비로 넓이 구하기'},
      {id:'C3',nm:'복합 ③ · 반원(180°) + 중심각의 비',sub:'지름의 180° 성질로 빈 각을 구해 비 적용'},
      {id:'C4',nm:'복합 ④ · 이등변삼각형 + 외각',sub:'반지름=반지름 이등변삼각형과 외각으로 3배 각 찾기'},
      {id:'C5',nm:'복합 ⑤ · 평행선 + 반원 호의 길이',sub:'동위각·이등변삼각형으로 중심각을 구해 호 계산'}
    ],
    genCompound:GEN_COMPOUND,
    t3PracticeCids:['C1','C4'],
    /* [T101] 🌿 유형 익히기: 목표 문제 → 직행 또는 계단. 유형 4(○×)는 판단형이라 계단이 없어요. 문제는 parts.js */
    ladder:LADDER
  });
}

window.CENT_T08={SCHEMA_QS,FIRST_GUIDE,WORKED,GEN_COMPOUND,mountCent:tab=>HG_TRACKS.viewTrackLesson('cent',tab)};
})();
