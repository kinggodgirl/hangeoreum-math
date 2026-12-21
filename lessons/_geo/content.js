/* [T133] Ⅴ 기본 도형 · Ⅵ 다각형 — 임시판 차시 글 + 등록(8차시). 그림 · 생성기는 js/06y-unit-geo.js, 공용 틀은 js/06k-temp-kit.js.
   임시판이라 부엉 쌤 장면은 차시마다 한 장면(먼저 골라 보기 → 이름 붙이기 → 확인 질문)이에요. 🌿 계단 · 조작 그림은 선생님 검토 뒤에.
   글은 AI가 썼고 선생님 검토 전이에요. */
(()=>{
'use strict';
const K=window.HG_TEMP,G=window.HG_LES._geo,{eqSVG,njP,scene,guide,spec}=K;
const E=(...l)=>()=>eqSVG(l);
const cf=(id,combo,why,title,figF,finalQ,steps)=>njP({id,combo,comboWhy:why,ptype:'cmp:'+id,title,fig:figF?K.fig(figF):null,finalQ,steps});

/* ── Ⅴ-1 점, 선, 면 ── */
HG_TRACKS.register('pline',spec('pline',{
  owlScenes:[scene({cap:'장면 ① 두 점을 지나는 직선은 몇 개?',svg:()=>G.lineSVG(['A','B']),key:'pl',
    intro:'두 점 A, B가 있어요. 이 두 점을 지나는 곧은 선을 그어 보려고 해요.',pick:'두 점을 지나는 직선은 몇 개일지 골라 보세요.',
    choices:['1개','2개','셀 수 없이 많아요'],ans:'1개',predict:true,ok:'좋은 예상이에요! 두 점을 지나는 직선은 오직 하나예요.',no:'한 점만 지나는 직선은 셀 수 없이 많지만, 두 점을 모두 지나는 직선은 하나뿐이에요.',
    after:[{say:'두 점을 지나는 직선은 하나로 정해져요. 이것을 <span class="kw">직선</span> AB라고 해요.'},
      {say:'한 점에서 시작해 한쪽으로만 뻗으면 <span class="kw">반직선</span>, 두 점 사이만이면 <span class="kw">선분</span>이에요.'},
      {say:'반직선은 시작점과 방향이 같아야 같아요',big:true,exp:'happy'}],
    ask:{key:'plQ',q:'점 A, B, C가 이 순서로 한 직선 위에 있을 때, 반직선 BA와 <b>같은</b> 것은?',choices:['반직선 BC','반직선 AB','반직선 BA뿐이에요'],ans:'반직선 BA뿐이에요',hint:'시작점 B에서 A 쪽으로 뻗는 반직선이에요.',
      hints:{'반직선 BC':'시작점은 같지만 뻗는 방향이 반대예요.','반직선 AB':'시작점이 A라서 달라요.'},errs:{'반직선 BC':'dir','반직선 AB':'start'},ok:'B에서 A 쪽으로 뻗는 반직선은 반직선 BA 하나예요(A 너머에 다른 점이 없어요).'}})],
  owlSummary:['교점: 선과 선, 선과 면이 만나는 점 · 교선: 면과 면이 만나는 선(입체에서는 꼭짓점 · 모서리)','직선은 양쪽으로, 반직선은 한쪽으로, 선분은 두 점 사이만','중점은 선분을 똑같이 둘로 나누는 점'],
  firstGuide:[
    guide('pline',1,{title:'교점과 교선의 개수',problem:'<b>사각기둥</b>에서 교점의 개수와 교선의 개수를 구하시오.',fig:()=>G.solSVG(G.SOL.cub),
      wantChips:['교점의 개수와 교선의 개수','면의 개수','밑면의 개수'],wantAns:'교점의 개수와 교선의 개수',givenChips:[{k:'a',t:'사각기둥',mark:'<b>사각기둥</b>',ok:true},{k:'t',t:'사각뿔',ok:false},{k:'u',t:'삼각기둥',ok:false}],
      teacherEq:'교점은 꼭짓점, 교선은 모서리예요 → 꼭짓점과 모서리를 세요',pairQ:'교선이 모서리와 같은 까닭은?',pairChoices:['면과 면이 만나는 선이 모서리라서','선이 곧아서','면이 6개라서'],pairAns:'면과 면이 만나는 선이 모서리라서',
      calcPrompt:'꼭짓점 8개, 모서리 12개 → 교점과 교선의 개수의 합은?',calcAns:20,calcTopic:'add',calcExplain:'8 + 12 = <b>20</b>개예요.'}),
    guide('pline',2,{title:'직선 · 반직선 · 선분',problem:'세 점 A, B, C가 이 순서로 한 직선 위에 있다. 반직선 AB와 같은 반직선을 구하시오.',fig:()=>G.lineSVG(['A','B','C']),
      wantChips:['반직선 AB와 같은 반직선','직선의 개수','선분의 길이'],wantAns:'반직선 AB와 같은 반직선',givenChips:[{k:'a',t:'세 점 A, B, C가 이 순서로 한 직선 위',ok:true},{k:'t',t:'A, C, B 순서',ok:false},{k:'u',t:'세 점이 한 원 위',ok:false}],
      teacherEq:'시작점이 A이고 B 쪽으로 뻗어요 → <b>시작점과 방향</b>이 같은 것을 찾아요',pairQ:'반직선 BA가 반직선 AB와 다른 까닭은?',pairChoices:['시작점과 방향이 달라서','글자 수가 달라서','길이가 달라서'],pairAns:'시작점과 방향이 달라서',
      calcPrompt:'세 점으로 만들 수 있는 서로 다른 직선은 몇 개?',calcAns:1,calcTopic:'add',calcExplain:'반직선 AB와 같은 것은 반직선 AC예요. 세 점이 한 직선 위에 있으니 직선은 <b>1</b>개예요.'}),
    guide('pline',3,{title:'두 점 사이의 거리와 중점',problem:'점 M이 선분 AB의 중점이고 <b>AB = 14 cm</b>일 때, AM의 길이를 구하시오.',fig:()=>G.lineSVG(['A','M','B']),
      wantChips:['AM의 길이','AB의 길이','점의 개수'],wantAns:'AM의 길이',givenChips:[{k:'a',t:'M은 선분 AB의 중점',mark:'점 M이 선분 AB의 중점',ok:true},{k:'b',t:'AB = 14 cm',mark:'<b>AB = 14 cm</b>',ok:true},{k:'t',t:'AM = 14 cm',ok:false}],
      teacherEq:'중점은 선분을 똑같이 둘로 나눠요 → AM = AB ÷ 2',pairQ:'2로 나누는 까닭은?',pairChoices:['중점이 선분을 똑같이 둘로 나눠서','14가 짝수라서','M이 가운데 글자라서'],pairAns:'중점이 선분을 똑같이 둘로 나눠서',
      calcPrompt:'14 ÷ 2 = ?',calcAns:7,calcTopic:'div',calcExplain:'<b>7</b> cm예요.'})],
  worked:{
    1:{no:1,nm:'교점 · 교선',prob:'오각뿔에서 교점과 교선의 개수를 구하시오.',fig:E('오각뿔','~꼭짓점: 밑면 5 + 위 1','~모서리: 밑면 5 + 옆 5'),steps:[
      {t:'① 교점 = 꼭짓점',hl:[],body:'5 + 1 = 6개'},{t:'② 교선 = 모서리',hl:[],body:'5 + 5 = 10개'},{t:'③ 답',hl:[],body:'교점 <b>6</b>개, 교선 <b>10</b>개'}],pitfall:'⚠️ 교선을 면의 개수와 헷갈리지 않아요!'},
    2:{no:2,nm:'반직선',prob:'세 점 P, Q, R이 이 순서로 한 직선 위에 있을 때, 반직선 RQ와 같은 것은?',fig:()=>G.lineSVG(['P','Q','R']),steps:[
      {t:'① 시작점',hl:[],body:'R'},{t:'② 방향',hl:[],body:'R에서 Q 쪽(왼쪽)'},{t:'③ 같은 것',hl:[],body:'<b>반직선 RP</b>'}],pitfall:'⚠️ 반직선 QR은 시작점이 Q라서 달라요!'},
    3:{no:3,nm:'중점',prob:'점 M은 선분 AB의 중점, 점 N은 선분 AM의 중점이에요. AB = 20 cm일 때 NB의 길이는?',fig:()=>G.lineSVG(['A','N','M','B']),steps:[
      {t:'① AM = MB',hl:[],body:'20 ÷ 2 = 10 cm'},{t:'② NM',hl:[],body:'10 ÷ 2 = 5 cm'},{t:'③ NB',hl:[],body:'5 + 10 = <b>15 cm</b>'}],pitfall:'⚠️ 그림을 그려서 어느 부분을 더할지 확인해요!'}},
  compoundList:[{id:'C1',nm:'복합 ① · 중점을 두 번',sub:'중점 → 또 중점 → 길이 더하기'},{id:'C2',nm:'복합 ② · 교점과 교선의 차',sub:'꼭짓점 · 모서리 세기 → 빼기'}],
  genCompound:{
    C1:seed=>{const k=2+seed%6,AB=8*k;return cf('C1',[3,3],'① 중점(유형 3) → ② 중점의 중점(유형 3)',`점 M은 선분 AB의 중점, 점 N은 선분 MB의 중점, 점 P는 선분 NB의 중점이에요. AB = ${AB} cm일 때 MP의 길이를 구하시오.`,()=>G.lineSVG(['A','M','N','P','B']),'MP는?',
      [{tag:'1단계 · MB',q:'MB의 길이는?',type:'num',ans:4*k,suffix:'cm',hint:'AB의 반이에요.'},{tag:'2단계 · MN, NP',q:'MP = MN + NP의 길이는?',type:'num',ans:3*k,suffix:'cm',hint:`MN = ${2*k}, NP = ${k}`,ok:`${2*k} + ${k} = ${3*k} cm`}])},
    C2:seed=>{const L=/** @type {[string,number,number]} */([['삼각기둥',6,9],['육각기둥',12,18],['사각뿔',5,8],['육각뿔',7,12]][seed%4]);return cf('C2',[1,1],'① 교점 세기 → ② 교선 세기 → 차',`<b>${L[0]}</b>에서 교선의 개수와 교점의 개수의 차를 구하시오.`,null,'차는?',
      [{tag:'1단계 · 교점',q:'교점(꼭짓점)은 몇 개?',type:'num',ans:L[1],suffix:'개',hint:'꼭짓점을 세요.'},{tag:'2단계 · 차',q:'교선의 개수와의 차는?',type:'num',ans:L[2]-L[1],suffix:'개',hint:`교선(모서리) ${L[2]}개`,ok:`${L[2]} − ${L[1]} = ${L[2]-L[1]}`}])}}
}));

/* ── Ⅴ-2 각과 맞꼭지각 ── */
HG_TRACKS.register('bangle',spec('bangle',{
  owlScenes:[scene({cap:'장면 ① 마주 보는 두 각의 크기는?',svg:()=>G.crossSVG(['50°','?','?',''],50),key:'ba',
    intro:'두 직선이 만나서 네 각이 생겼어요. 오른쪽 각이 50°예요.',pick:'왼쪽에서 마주 보는 각의 크기를 예상해 골라 보세요.',
    choices:['50°','130°','90°'],ans:'50°',predict:true,ok:'좋은 예상이에요! 하나씩 확인해 봐요.',no:'괜찮아요. 하나씩 확인해 봐요.',
    after:[{say:'위쪽 각은 50°와 합해서 한 직선(180°)을 이뤄요. 그래서 130°예요.',fig:()=>G.crossSVG(['50°','130°','',''],50)},
      {say:'왼쪽 각도 위쪽 130°와 합해서 180°라서 50°예요. 오른쪽 각과 같아요.',fig:()=>G.crossSVG(['50°','130°','50°',''],50)},
      {say:'이렇게 마주 보는 두 각을 <span class="kw">맞꼭지각</span>이라고 해요. 맞꼭지각의 크기는 같아요',big:true,exp:'happy'}],
    ask:{key:'baQ',q:'크기가 <b>120°</b>인 각은?',choices:['둔각','예각','직각','평각'],ans:'둔각',hint:'90°보다 크고 180°보다 작아요.',
      hints:{'예각':'예각은 90°보다 작은 각이에요.','직각':'직각은 정확히 90°예요.','평각':'평각은 180°예요.'},errs:{'예각':'kind','직각':'kind','평각':'kind'},ok:'90° < 120° < 180°라서 둔각이에요.'}})],
  owlSummary:['예각(0°~90°) · 직각(90°) · 둔각(90°~180°) · 평각(180°)','맞꼭지각의 크기는 같아요','한 직선 위에서 이웃한 두 각의 합은 180°'],
  firstGuide:[
    guide('bangle',1,{title:'각의 분류',problem:'크기가 <b>75°</b>인 각은 예각, 직각, 둔각 중 어느 것인지 구하시오.',
      wantChips:['예각, 직각, 둔각 중 어느 것인지','각의 크기','맞꼭지각'],wantAns:'예각, 직각, 둔각 중 어느 것인지',givenChips:[{k:'a',t:'75°',mark:'<b>75°</b>',ok:true},{k:'t',t:'105°',ok:false},{k:'u',t:'90°',ok:false}],
      teacherEq:'90°보다 작은지 큰지 봐요 → 0° < 75° < 90°',pairQ:'둔각이 아닌 까닭은?',pairChoices:['90°보다 작아서','75가 홀수라서','180°보다 작아서'],pairAns:'90°보다 작아서',
      calcPrompt:'90 − 75 = ?',calcAns:15,calcTopic:'eq',calcExplain:'90°보다 <b>15</b>°만큼 작으니 예각이에요.'}),
    guide('bangle',2,{title:'맞꼭지각',problem:'맞꼭지각의 크기가 각각 <b>3x + 10°</b>, <b>x + 50°</b>일 때, x의 값을 구하시오.',fig:()=>G.crossSVG(['3x + 10°','','x + 50°',''],70),
      wantChips:['x의 값','각의 크기의 합','직각'],wantAns:'x의 값',givenChips:[{k:'a',t:'맞꼭지각',ok:true},{k:'b',t:'3x + 10°',mark:'<b>3x + 10°</b>',ok:true},{k:'c',t:'x + 50°',mark:'<b>x + 50°</b>',ok:true},{k:'t',t:'두 각의 합이 180°',ok:false}],
      teacherEq:'맞꼭지각의 크기는 같아요 → 3x + 10 = x + 50 → 2x = 40',pairQ:'두 식을 같다고 놓는 까닭은?',pairChoices:['맞꼭지각의 크기는 같아서','둘 다 x가 있어서','180°라서'],pairAns:'맞꼭지각의 크기는 같아서',
      calcPrompt:'40 ÷ 2 = ?',calcAns:20,calcTopic:'eq',calcExplain:'<b>20</b>이에요. 확인: 3 × 20 + 10 = 70, 20 + 50 = 70'})],
  worked:{
    1:{no:1,nm:'각의 분류',prob:'180°, 90°, 35°, 140°를 평각, 직각, 예각, 둔각으로 나누시오.',fig:E('180°  90°  35°  140°'),steps:[
      {t:'① 180°, 90°',hl:[],body:'평각, 직각'},{t:'② 35°',hl:[],body:'90°보다 작아요 → 예각'},{t:'③ 140°',hl:[],body:'90°와 180° 사이 → <b>둔각</b>'}],pitfall:'⚠️ 90°는 예각도 둔각도 아닌 직각이에요!'},
    2:{no:2,nm:'이웃한 각',prob:'두 직선이 만나서 생긴 한 각이 65°일 때, 그 옆의 각은?',fig:()=>G.crossSVG(['65°','x','',''],65),steps:[
      {t:'① 한 직선 위',hl:[],body:'두 각의 합 180°'},{t:'② 식',hl:[],body:'x + 65 = 180'},{t:'③ 답',hl:[],body:'<b>115°</b>'}],pitfall:'⚠️ 옆의 각은 맞꼭지각이 아니에요. 합이 180°!'}},
  compoundList:[{id:'C1',nm:'복합 ① · 맞꼭지각과 평각',sub:'x 구하기 → 이웃한 각'},{id:'C2',nm:'복합 ② · 세 직선이 한 점에서',sub:'맞꼭지각 → 평각'}],
  genCompound:{
    C1:seed=>{const x=10+seed%25,a=2,b=10,th=a*x+b;return cf('C1',[2,2],'① 맞꼭지각으로 x(유형 2) → ② 이웃한 각 180°',`맞꼭지각이 <b>2x + 10°</b>, <b>x + ${x+10}°</b>예요. 이 각과 이웃한 각의 크기를 구하시오.`,()=>G.crossSVG(['2x + 10°','?',`x + ${x+10}°`,''],th),'이웃한 각은?',
      [{tag:'1단계 · x',q:'x = ?',type:'num',ans:x,hint:`2x + 10 = x + ${x+10}`},{tag:'2단계 · 이웃한 각',q:'이웃한 각은?',type:'num',ans:180-th,suffix:'°',hint:`각의 크기 ${th}°, 합이 180°`,ok:`180° − ${th}° = ${180-th}°`}])},
    C2:seed=>{const a=30+seed%30,b=40+seed%25;return cf('C2',[2,2],'① 맞꼭지각 → ② 평각 180°',`세 직선이 한 점에서 만나요. 한 직선의 위쪽에 ${a}°, ∠x, ∠y가 차례로 있고, ∠y의 맞꼭지각이 ${b}°예요. ∠x를 구하시오.`,()=>K.eqSVG([`${a}° + x + (${b}°의 맞꼭지각) = 180°`]),'∠x는?',
      [{tag:'1단계 · 맞꼭지각',q:'∠y는?',type:'num',ans:b,suffix:'°',hint:'맞꼭지각은 같아요.'},{tag:'2단계 · 평각',q:'∠x는?',type:'num',ans:180-a-b,suffix:'°',hint:`${a} + x + ${b} = 180`,ok:`180° − ${a}° − ${b}° = ${180-a-b}°`}])}}
}));

/* ── Ⅴ-3 위치 관계 ── */
HG_TRACKS.register('posr',spec('posr',{
  owlScenes:[scene({cap:'장면 ① 만나지도, 평행하지도 않은 두 모서리?',svg:()=>G.solSVG(G.SOL.cub,'AB'),key:'pr',
    intro:'직육면체에서 주황색 모서리 AB를 보세요.',pick:'모서리 AB와 만나지도 않고 평행하지도 않은 모서리를 골라 보세요.',
    choices:['CG','GH','AD'],ans:'CG',ok:'맞아요! CG는 AB와 만나지 않고, 방향도 달라요.',no:'만나는 모서리(꼭짓점을 같이 씀)와 같은 방향으로 나란한 모서리를 빼고 찾아요.',
    after:[{say:'GH는 AB와 같은 방향으로 나란해요. 이런 두 모서리는 <span class="kw">평행</span>해요.'},
      {say:'AD는 꼭짓점 A에서 AB와 만나요.'},
      {say:'공간에서 만나지도 평행하지도 않으면 <span class="kw">꼬인 위치</span>',big:true,exp:'happy'}],
    ask:{key:'prQ',q:'평면 위의 두 직선이 꼬인 위치에 있을 수 있나요?',choices:['없어요','있어요'],ans:'없어요',hint:'평면 위의 두 직선은 만나거나 평행해요.',
      hints:{'있어요':'꼬인 위치는 공간에서만 생겨요. 평면 위 두 직선은 만나거나 평행하거나 일치해요.'},errs:{'있어요':'plane'},ok:'꼬인 위치는 공간에서만 생겨요.'}})],
  owlSummary:['평면에서 두 직선: 한 점에서 만나요 · 평행해요 · 일치해요','공간에서 두 직선: 위의 셋 + 꼬인 위치(만나지도 평행하지도 않음)','꼬인 위치 개수 = 전체 − 자기 자신 − 만나는 것 − 평행한 것'],
  firstGuide:[
    guide('posr',1,{title:'평행한 모서리 · 만나는 모서리',problem:'직육면체에서 모서리 AE와 <b>평행한</b> 모서리의 개수를 구하시오.',fig:()=>G.solSVG(G.SOL.cub,'AE'),
      wantChips:['평행한 모서리의 개수','만나는 모서리의 개수','면의 개수'],wantAns:'평행한 모서리의 개수',wantMark:'<b>평행한</b> 모서리의 개수',givenChips:[{k:'a',t:'모서리 AE',ok:true},{k:'t',t:'모서리 AB',ok:false},{k:'u',t:'면 ABCD',ok:false}],
      teacherEq:'AE는 세로 방향이에요 → 세로 모서리 4개 가운데 AE가 아닌 것을 세요',pairQ:'AB가 평행하지 않은 까닭은?',pairChoices:['A에서 AE와 만나서','길이가 달라서','위에 있어서'],pairAns:'A에서 AE와 만나서',
      calcPrompt:'세로 모서리 4개 중 AE를 빼면?',calcAns:3,calcTopic:'add',calcExplain:'4 − 1 = <b>3</b>개예요.'}),
    guide('posr',2,{title:'꼬인 위치',problem:'직육면체에서 모서리 AB와 <b>꼬인 위치</b>에 있는 모서리의 개수를 구하시오.',fig:()=>G.solSVG(G.SOL.cub,'AB'),
      wantChips:['꼬인 위치에 있는 모서리의 개수','평행한 모서리의 개수','만나는 모서리의 개수'],wantAns:'꼬인 위치에 있는 모서리의 개수',wantMark:'<b>꼬인 위치</b>에 있는 모서리의 개수',givenChips:[{k:'a',t:'모서리 AB',ok:true},{k:'t',t:'모서리 AE',ok:false},{k:'u',t:'면 ABCD',ok:false}],
      teacherEq:'전체 12개에서 자기 자신 1개, 만나는 것 4개, 평행한 것 3개를 빼요',pairQ:'1을 빼는 까닭은?',pairChoices:['AB 자기 자신이라서','1이 작아서','꼭짓점이라서'],pairAns:'AB 자기 자신이라서',
      calcPrompt:'12 − 1 − 4 − 3 = ?',calcAns:4,calcTopic:'add',calcExplain:'<b>4</b>개예요.'})],
  worked:{
    1:{no:1,nm:'만나는 모서리',prob:'삼각기둥에서 모서리 AD와 만나는 모서리는?',fig:()=>G.solSVG(G.SOL.tri,'AD'),steps:[
      {t:'① 꼭짓점 A에서',hl:[],body:'AB, CA'},{t:'② 꼭짓점 D에서',hl:[],body:'DE, FD'},{t:'③ 답',hl:[],body:'<b>4개</b>'}],pitfall:'⚠️ 양 끝 꼭짓점 두 곳을 모두 봐요!'},
    2:{no:2,nm:'꼬인 위치',prob:'삼각기둥에서 모서리 AB와 꼬인 위치에 있는 모서리는?',fig:()=>G.solSVG(G.SOL.tri,'AB'),steps:[
      {t:'① 만나는 것',hl:[],body:'BC, CA, AD, BE → 4개'},{t:'② 평행한 것',hl:[],body:'DE → 1개'},{t:'③ 꼬인 위치',hl:[],body:'9 − 1 − 4 − 1 = <b>3개</b> (CF, EF, FD)'}],pitfall:'⚠️ 숨은 선(점선)도 모서리예요!'}},
  compoundList:[{id:'C1',nm:'복합 ① · 평행과 꼬인 위치',sub:'평행한 모서리 수 + 꼬인 위치 수'},{id:'C2',nm:'복합 ② · 두 입체 비교',sub:'같은 질문을 두 입체에서'}],
  genCompound:{
    C1:seed=>{const S=G.SOL[seed%2?'tri':'cub'],e=S.E[seed%S.E.length],p=G.relCount(S,e,'par'),s=G.relCount(S,e,'skew');return cf('C1',[1,2],'① 평행한 모서리(유형 1) → ② 꼬인 위치(유형 2)',`${S.nm}에서 모서리 ${e}와 평행한 모서리의 개수를 a, 꼬인 위치에 있는 모서리의 개수를 b라 할 때 a + b를 구하시오.`,()=>G.solSVG(S,e),'a + b는?',
      [{tag:'1단계 · a',q:'a = ?',type:'num',ans:p,hint:'나란한 모서리를 세요.'},{tag:'2단계 · a + b',q:'a + b = ?',type:'num',ans:p+s,hint:`b = 전체 ${S.E.length} − 1 − 만나는 것 − a`,ok:`a = ${p}, b = ${s} → ${p+s}`}])},
    C2:seed=>{const c=G.relCount(G.SOL.cub,'AE','skew'),t=G.relCount(G.SOL.tri,'AD','skew');return cf('C2',[2,2],'① 직육면체(유형 2) → ② 삼각기둥(유형 2)','직육면체의 모서리 AE와 꼬인 위치에 있는 모서리의 개수와, 삼각기둥의 모서리 AD와 꼬인 위치에 있는 모서리의 개수의 합을 구하시오.',()=>G.solSVG(G.SOL.cub,'AE'),'합은?',
      [{tag:'1단계 · 직육면체',q:'직육면체에서 AE와 꼬인 위치는?',type:'num',ans:c,suffix:'개',hint:'12 − 1 − 만나는 4 − 평행한 3'},{tag:'2단계 · 합',q:'합은?',type:'num',ans:c+t,suffix:'개',hint:`삼각기둥: 9 − 1 − 4 − 2 = ${t}`,ok:`${c} + ${t} = ${c+t}`}])}}
}));

/* ── Ⅴ-4 평행선의 성질 ── */
HG_TRACKS.register('paral',spec('paral',{
  owlScenes:[scene({cap:'장면 ① 평행선에서 같은 자리의 각은?',svg:()=>G.parSVG({pos:'P.ur',t:60},'Q.ur',60),key:'pa',
    intro:'평행한 두 직선 l, m을 한 직선이 지나가요. 위쪽 교점의 오른쪽 위 각이 60°예요.',pick:'아래쪽 교점에서 같은 자리에 있는 x의 크기를 골라 보세요.',
    choices:['60°','120°','30°'],ans:'60°',ok:'맞아요! l을 그대로 아래로 내리면 m과 겹쳐요. 그래서 같은 자리의 각은 같아요.',no:'l을 m 위치까지 그대로 내려 본다고 생각해요.',
    after:[{say:'이렇게 같은 자리에 있는 두 각을 <span class="kw">동위각</span>이라고 해요.'},
      {say:'엇갈린 자리에 있는 두 각은 <span class="kw">엇각</span>이에요.',fig:()=>G.parSVG({pos:'P.ll',t:60},'Q.ur',60)},
      {say:'두 직선이 평행하면 동위각, 엇각의 크기는 같아요',big:true,exp:'happy'}],
    ask:{key:'paQ',q:'두 직선이 <b>평행하지 않을 때</b>도 동위각의 크기가 같을까요?',choices:['같지 않아요','항상 같아요'],ans:'같지 않아요',hint:'평행할 때만 같아요.',
      hints:{'항상 같아요':'한 직선을 기울이면 각이 바뀌어요. 평행할 때만 같아요.'},errs:{'항상 같아요':'always'},ok:'평행할 때만 동위각, 엇각의 크기가 같아요. 거꾸로, 동위각이 같으면 두 직선은 평행해요.'}})],
  owlSummary:['동위각: 같은 자리의 각 · 엇각: 엇갈린 자리의 각','두 직선이 평행하면 동위각, 엇각의 크기는 같아요(거꾸로도 성립)','꺾인 선은 꺾인 점을 지나는 평행한 보조선을 그어요'],
  firstGuide:[
    guide('paral',1,{title:'동위각과 엇각',problem:'l ∥ m일 때, 그림에서 ∠x의 크기를 구하시오.',fig:()=>G.parSVG({pos:'P.ll',t:55},'Q.ur',55),
      wantChips:['∠x의 크기','l과 m 사이 거리','평각'],wantAns:'∠x의 크기',givenChips:[{k:'a',t:'l ∥ m',ok:true},{k:'b',t:'55°',ok:true},{k:'t',t:'평각 180°',ok:false}],
      teacherEq:'평행선에서 엇각의 크기는 같아요 → ∠x와 55°는 엇각',pairQ:'∠x가 55°인 까닭은?',pairChoices:['평행선에서 엇각의 크기는 같아서','55가 작아서','맞꼭지각이라서'],pairAns:'평행선에서 엇각의 크기는 같아서',
      calcPrompt:'∠x = ? (°)',calcAns:55,calcTopic:'add',calcExplain:'엇각이라 <b>55</b>°예요.'}),
    guide('paral',2,{title:'평행선 사이의 꺾인 선',problem:'l ∥ m일 때, 그림에서 ∠x의 크기를 구하시오.',fig:()=>G.zigSVG(40,35),
      wantChips:['∠x의 크기','40°와 35°의 차','평각'],wantAns:'∠x의 크기',givenChips:[{k:'a',t:'l ∥ m',ok:true},{k:'b',t:'40°',ok:true},{k:'c',t:'35°',ok:true},{k:'t',t:'평각 180°',ok:false}],
      teacherEq:'l, m과 평행한 보조선을 그어요 → ∠x가 엇각 40°와 35°로 나뉘어요 → 40° + 35°',pairQ:'보조선을 l, m과 평행하게 긋는 까닭은?',pairChoices:['엇각을 만들려고','그림을 예쁘게 하려고','길이를 재려고'],pairAns:'엇각을 만들려고',
      calcPrompt:'40 + 35 = ?',calcAns:75,calcTopic:'add',calcExplain:'<b>75</b>°예요.'})],
  worked:{
    1:{no:1,nm:'동위각',prob:'l ∥ m일 때 ∠x를 구하시오.',fig:()=>G.parSVG({pos:'P.ur',t:70},'Q.ul',70),steps:[
      {t:'① x의 동위각',hl:[],body:'위쪽 교점 왼쪽 위 각'},{t:'② 그 각',hl:[],body:'180° − 70° = 110°'},{t:'③ 답',hl:[],body:'∠x = <b>110°</b>'}],pitfall:'⚠️ 바로 동위각이 안 보이면 평각 180°를 먼저 써요!'},
    2:{no:2,nm:'꺾인 선',prob:'l ∥ m일 때 ∠x를 구하시오.',fig:()=>G.zigSVG(50,30),steps:[
      {t:'① 보조선',hl:[],body:'꺾인 점을 지나 l, m과 평행하게'},{t:'② 엇각',hl:[],body:'위쪽 50°, 아래쪽 30°'},{t:'③ 답',hl:[],body:'∠x = <b>80°</b>'}],pitfall:'⚠️ 두 각을 빼지 않아요. 나뉜 두 부분을 더해요!'}},
  compoundList:[{id:'C1',nm:'복합 ① · 엇각과 평각',sub:'엇각 → 180°에서 빼기'},{id:'C2',nm:'복합 ② · 꺾인 선과 삼각형',sub:'꺾인 선 → 남은 각'}],
  genCompound:{
    C1:seed=>{const t=40+seed%40;return cf('C1',[1,1],'① 엇각(유형 1) → ② 평각',`l ∥ m일 때, ∠x의 크기를 구하시오.`,()=>G.parSVG({pos:'P.ll',t},'Q.ul',t),'∠x는?',
      [{tag:'1단계 · 엇각',q:'∠x 옆(오른쪽 위)의 각은?',type:'num',ans:t,suffix:'°',hint:`${t}°와 엇각이에요.`},{tag:'2단계 · 평각',q:'∠x는?',type:'num',ans:180-t,suffix:'°',hint:'한 직선 위 두 각의 합 180°',ok:`180° − ${t}° = ${180-t}°`}])},
    C2:seed=>{const a=30+seed%20,b=25+seed%25;return cf('C2',[2,2],'① 꺾인 선(유형 2) → ② 평각',`l ∥ m일 때, 꺾인 점에서 ∠x의 바깥쪽 각을 구하시오.`,()=>G.zigSVG(a,b),'바깥쪽 각은?',
      [{tag:'1단계 · ∠x',q:'∠x는?',type:'num',ans:a+b,suffix:'°',hint:'두 엇각을 더해요.'},{tag:'2단계 · 바깥쪽 각',q:'바깥쪽 각은? (한 바퀴 360°)',type:'num',ans:360-a-b,suffix:'°',hint:`360 − ${a+b}`,ok:`360° − ${a+b}° = ${360-a-b}°`}])}}
}));

/* ── Ⅴ-5 삼각형의 작도 ── */
HG_TRACKS.register('tricon',spec('tricon',{
  owlScenes:[scene({cap:'장면 ① 막대 세 개로 삼각형이 될까?',svg:E('~막대 3 cm, 4 cm, 9 cm','3 + 4 = 7'),key:'tc',
    intro:'길이가 3 cm, 4 cm, 9 cm인 막대로 삼각형을 만들어 보려고 해요.',pick:'삼각형이 만들어질지 예상해 골라 보세요.',
    choices:['만들어져요','만들어지지 않아요'],ans:'만들어지지 않아요',predict:true,ok:'좋은 예상이에요! 확인해 봐요.',no:'괜찮아요. 확인해 봐요.',
    after:[{say:'짧은 두 막대를 이어도 3 + 4 = 7 cm. 9 cm 막대의 양 끝에 닿지 않아요.'},
      {say:'(가장 긴 변) < (나머지 두 변의 합)이어야 삼각형이 돼요',big:true},
      {say:'세 변, 두 변과 그 <span class="kw">끼인각</span>, 한 변과 그 양 끝 각을 알면 삼각형이 하나로 정해져요.',exp:'happy'}],
    ask:{key:'tcQ',q:'삼각형을 그릴 수 <b>있는</b> 세 변의 길이는?',choices:['5 cm, 6 cm, 10 cm','2 cm, 3 cm, 5 cm','4 cm, 4 cm, 9 cm'],ans:'5 cm, 6 cm, 10 cm',hint:'가장 긴 변과 나머지 두 변의 합을 비교해요.',
      hints:{'2 cm, 3 cm, 5 cm':'2 + 3 = 5, 가장 긴 변과 같으면 납작해져요.','4 cm, 4 cm, 9 cm':'4 + 4 = 8 < 9라서 닿지 않아요.'},errs:{'2 cm, 3 cm, 5 cm':'equal','4 cm, 4 cm, 9 cm':'short'},ok:'5 + 6 = 11 > 10이라 그릴 수 있어요.'}})],
  owlSummary:['세 변의 길이: (가장 긴 변) < (나머지 두 변의 합)','하나로 정해지는 조건: 세 변 · 두 변과 그 끼인각 · 한 변과 그 양 끝 각','세 각만 알면 크기가 정해지지 않아요(닮은 삼각형이 많아요)'],
  firstGuide:[
    guide('tricon',1,{title:'세 변의 길이 사이의 관계',problem:'세 변의 길이가 <b>4 cm, 7 cm, 10 cm</b>인 삼각형을 그릴 수 있는지 알아보시오.',
      wantChips:['그릴 수 있는지','넓이','둘레'],wantAns:'그릴 수 있는지',givenChips:[{k:'a',t:'4 cm, 7 cm, 10 cm',mark:'<b>4 cm, 7 cm, 10 cm</b>',ok:true},{k:'t',t:'4 cm, 7 cm, 11 cm',ok:false},{k:'u',t:'세 각의 크기',ok:false}],
      teacherEq:'가장 긴 변 10과 나머지 두 변의 합 4 + 7을 비교해요',pairQ:'가장 긴 변과 비교하는 까닭은?',pairChoices:['가장 긴 변이 가장 닿기 어려워서','10이 짝수라서','둘레를 구하려고'],pairAns:'가장 긴 변이 가장 닿기 어려워서',
      calcPrompt:'4 + 7 = ?',calcAns:11,calcTopic:'add',calcExplain:'<b>11</b>, 가장 긴 변 10보다 크니 그릴 수 있어요.'}),
    guide('tricon',2,{title:'하나로 정해지는 조건',problem:'AB, BC의 길이와 ∠B의 크기를 알 때, △ABC가 하나로 정해지는지 알아보시오.',fig:()=>G.triSVG({side:{AB:'AB',BC:'BC'},ang:{B:'∠B'}}),
      wantChips:['하나로 정해지는지','넓이','∠A의 크기'],wantAns:'하나로 정해지는지',givenChips:[{k:'a',t:'AB, BC의 길이',ok:true},{k:'b',t:'∠B의 크기',ok:true},{k:'t',t:'∠A의 크기',ok:false}],
      teacherEq:'∠B는 두 변 AB, BC <b>사이에 끼인 각</b>이에요 → 두 변과 그 끼인각',pairQ:'∠A였다면 어떻게 될까요?',pairChoices:['하나로 정해지지 않을 수 있어요','그래도 하나로 정해져요','삼각형이 안 돼요'],pairAns:'하나로 정해지지 않을 수 있어요',
      calcPrompt:'하나로 정해지는 조건은 모두 몇 가지?',calcAns:3,calcTopic:'add',calcExplain:'세 변 · 두 변과 끼인각 · 한 변과 양 끝 각, <b>3</b>가지예요. 이 문제는 두 변과 끼인각이라 하나로 정해져요.'})],
  worked:{
    1:{no:1,nm:'변의 길이 조건',prob:'세 변의 길이가 3, 5, x일 때 자연수 x 중 가장 큰 수는?',fig:E('3, 5, x'),steps:[
      {t:'① x가 가장 길 때',hl:[],body:'x < 3 + 5 = 8'},{t:'② 자연수',hl:[],body:'x는 7 이하'},{t:'③ 답',hl:[],body:'<b>7</b>'}],pitfall:'⚠️ x = 8이면 납작해져서 삼각형이 아니에요!'},
    2:{no:2,nm:'정해지는 조건',prob:'BC의 길이와 ∠B, ∠C를 알 때 △ABC는 하나로 정해지나요?',fig:()=>G.triSVG({side:{BC:'BC'},ang:{B:'∠B',C:'∠C'}}),steps:[
      {t:'① 주어진 것',hl:[],body:'한 변 BC와 두 각'},{t:'② 각의 위치',hl:[],body:'∠B, ∠C는 BC의 양 끝 각'},{t:'③ 답',hl:[],body:'<b>하나로 정해져요</b>'}],pitfall:'⚠️ 두 각이 그 변의 양 끝에 있는지 꼭 봐요!'}},
  compoundList:[{id:'C1',nm:'복합 ① · 될 수 있는 x의 개수',sub:'두 조건(가장 긴 변이 x일 때, 아닐 때)'},{id:'C2',nm:'복합 ② · 둘레',sub:'삼각형 조건 → 가장 큰 둘레'}],
  genCompound:{
    C1:seed=>{const a=3+seed%4,b=a+2+seed%3;return cf('C1',[1,1],'① x가 가장 긴 변일 때 → ② 아닐 때',`세 변의 길이가 ${a} cm, ${b} cm, x cm인 삼각형이 있어요. 자연수 x는 모두 몇 개인지 구하시오.`,null,'몇 개?',
      [{tag:'1단계 · 범위',q:`x < ${a} + ${b}, ${b} < ${a} + x. x가 될 수 있는 가장 작은 자연수는?`,type:'num',ans:b-a+1,hint:`${b} − ${a}보다 커야 해요.`},{tag:'2단계 · 개수',q:'자연수 x는 모두 몇 개?',type:'num',ans:(a+b-1)-(b-a+1)+1,suffix:'개',hint:`${b-a+1}부터 ${a+b-1}까지`,ok:`${b-a+1} ~ ${a+b-1} → ${2*a-1}개`}])},
    C2:seed=>{const a=4+seed%4,b=6+seed%3;return cf('C2',[1,1],'① 가장 큰 x → ② 둘레',`세 변의 길이가 ${a} cm, ${b} cm, x cm(자연수)인 삼각형 중 둘레가 가장 긴 것의 둘레를 구하시오.`,null,'둘레는?',
      [{tag:'1단계 · 가장 큰 x',q:'가장 큰 x는?',type:'num',ans:a+b-1,suffix:'cm',hint:`x < ${a} + ${b}`},{tag:'2단계 · 둘레',q:'둘레는?',type:'num',ans:2*(a+b)-1,suffix:'cm',hint:`${a} + ${b} + ${a+b-1}`,ok:`${a} + ${b} + ${a+b-1} = ${2*(a+b)-1} cm`}])}}
}));

/* ── Ⅴ-6 삼각형의 합동 ── */
HG_TRACKS.register('congr',spec('congr',{
  owlScenes:[scene({cap:'장면 ① 완전히 포개어지는 두 삼각형에서 짝은?',svg:()=>G.triSVG({side:{AB:'6 cm'},ang:{B:'40°'}})+G.triSVG({N:['D','E','F'],fill:'#fdf3e6'}),key:'cg',
    intro:'△ABC를 옮겨서 △DEF에 꼭 맞게 포갰어요. A는 D에, B는 E에, C는 F에 겹쳐요.',pick:'변 AB와 겹치는 변을 골라 보세요.',
    choices:['DE','EF','DF'],ans:'DE',ok:'맞아요! A는 D, B는 E에 겹치니까 AB는 DE와 겹쳐요.',no:'A가 어디에, B가 어디에 겹치는지 따라가 봐요.',
    after:[{say:'완전히 포개어지는 두 도형을 <span class="kw">합동</span>이라 하고, △ABC ≡ △DEF로 써요.'},
      {say:'겹치는 짝을 <span class="kw">대응변</span>, <span class="kw">대응각</span>이라고 해요. 대응변의 길이, 대응각의 크기는 같아요.'},
      {say:'SSS · SAS · ASA면 합동',big:true,exp:'happy'}],
    ask:{key:'cgQ',q:'AB = DE, BC = EF, ∠B = ∠E이면 어떤 합동?',choices:['SAS 합동','SSS 합동','ASA 합동'],ans:'SAS 합동',hint:'변 두 개와 그 사이 각이에요.',
      hints:{'SSS 합동':'세 변이 아니라 두 변과 한 각이 주어졌어요.','ASA 합동':'각은 하나, 변이 둘이에요.'},errs:{'SSS 합동':'count','ASA 합동':'count'},ok:'두 변과 그 끼인각, SAS 합동이에요.'}})],
  owlSummary:['합동: 완전히 포개어지는 두 도형, △ABC ≡ △DEF (대응점 차례대로)','대응변의 길이와 대응각의 크기는 같아요','SSS(세 변) · SAS(두 변과 끼인각) · ASA(한 변과 양 끝 각)'],
  firstGuide:[
    guide('congr',1,{title:'삼각형의 합동 조건',problem:'△ABC와 △DEF에서 AB = DE, ∠A = ∠D, ∠B = ∠E일 때, 두 삼각형의 합동 조건을 구하시오.',fig:()=>G.triSVG({side:{AB:'AB'},ang:{A:'∠A',B:'∠B'}}),
      wantChips:['합동 조건','넓이','둘레'],wantAns:'합동 조건',givenChips:[{k:'a',t:'AB = DE',ok:true},{k:'b',t:'∠A = ∠D',ok:true},{k:'c',t:'∠B = ∠E',ok:true},{k:'t',t:'BC = EF',ok:false}],
      teacherEq:'∠A, ∠B는 변 AB의 <b>양 끝 각</b>이에요 → 한 변과 그 양 끝 각',pairQ:'SAS가 아닌 까닭은?',pairChoices:['변이 하나, 각이 둘이라서','각이 크지 않아서','삼각형이 둘이라서'],pairAns:'변이 하나, 각이 둘이라서',
      calcPrompt:'∠A = 50°, ∠B = 60°이면 ∠C는?',calcAns:70,calcTopic:'add',calcExplain:'180 − 50 − 60 = <b>70</b>°예요. 합동 조건은 한 변과 그 양 끝 각(ASA)이에요.'}),
    guide('congr',2,{title:'대응변과 대응각',problem:'△ABC ≡ △DEF이고 BC = 8 cm일 때, EF의 길이를 구하시오.',fig:()=>G.triSVG({side:{BC:'8 cm'}}),
      wantChips:['EF의 길이','DE의 길이','∠E'],wantAns:'EF의 길이',givenChips:[{k:'a',t:'△ABC ≡ △DEF',ok:true},{k:'b',t:'BC = 8 cm',ok:true},{k:'t',t:'AB = 8 cm',ok:false}],
      teacherEq:'≡ 양쪽 같은 자리 글자끼리 짝이에요 → B ↔ E, C ↔ F → EF는 BC와 대응',pairQ:'EF가 BC와 대응하는 까닭은?',pairChoices:['≡ 양쪽 같은 자리 글자끼리 짝이라서','E가 B 다음 글자라서','길이가 비슷해서'],pairAns:'≡ 양쪽 같은 자리 글자끼리 짝이라서',
      calcPrompt:'EF = ? (cm)',calcAns:8,calcTopic:'add',calcExplain:'대응변의 길이는 같으니 <b>8</b> cm예요.'})],
  worked:{
    1:{no:1,nm:'합동 조건',prob:'AB = DE, BC = EF, CA = FD일 때 △ABC와 △DEF는?',fig:()=>G.triSVG({side:{AB:'a',BC:'b',CA:'c'}}),steps:[
      {t:'① 주어진 것',hl:[],body:'변 3개'},{t:'② 조건',hl:[],body:'세 변이 각각 같아요'},{t:'③ 답',hl:[],body:'<b>SSS 합동</b>'}],pitfall:'⚠️ 세 각이 같은 것(AAA)은 합동 조건이 아니에요!'},
    2:{no:2,nm:'대응각',prob:'△ABC ≡ △PQR이고 ∠A = 70°, ∠B = 45°일 때 ∠R은?',fig:()=>G.triSVG({ang:{A:'70°',B:'45°'}}),steps:[
      {t:'① 대응',hl:[],body:'∠R ↔ ∠C'},{t:'② ∠C',hl:[],body:'180° − 70° − 45° = 65°'},{t:'③ 답',hl:[],body:'∠R = <b>65°</b>'}],pitfall:'⚠️ 대응하는 각을 글자 자리로 찾아요!'}},
  compoundList:[{id:'C1',nm:'복합 ① · 대응각 + 내각의 합',sub:'대응 찾기 → 180°에서 빼기'},{id:'C2',nm:'복합 ② · 대응변으로 둘레',sub:'대응변 → 둘레'}],
  genCompound:{
    C1:seed=>{const A=40+seed%30,B=50+seed%25;return cf('C1',[2,2],'① 대응각(유형 2) → ② 삼각형 내각의 합',`△ABC ≡ △DEF이고 ∠D = ${A}°, ∠E = ${B}°일 때 ∠C를 구하시오.`,()=>G.triSVG({ang:{A:'∠A',B:'∠B'}}),'∠C는?',
      [{tag:'1단계 · ∠A',q:'∠A는?',type:'num',ans:A,suffix:'°',hint:'∠A ↔ ∠D'},{tag:'2단계 · ∠C',q:'∠C는?',type:'num',ans:180-A-B,suffix:'°',hint:`∠B = ∠E = ${B}°`,ok:`180° − ${A}° − ${B}° = ${180-A-B}°`}])},
    C2:seed=>{const a=4+seed%5,b=5+seed%4,c=6+seed%3;return cf('C2',[2,2],'① 대응변 찾기(유형 2) → ② 둘레',`△ABC ≡ △DEF이고 DE = ${a} cm, EF = ${b} cm, CA = ${c} cm일 때, △ABC의 둘레를 구하시오.`,null,'둘레는?',
      [{tag:'1단계 · AB',q:'AB는?',type:'num',ans:a,suffix:'cm',hint:'AB ↔ DE'},{tag:'2단계 · 둘레',q:'둘레는?',type:'num',ans:a+b+c,suffix:'cm',hint:`BC = EF = ${b}`,ok:`${a} + ${b} + ${c} = ${a+b+c} cm`}])}}
}));

/* ── Ⅵ-1 다각형과 삼각형의 각 ── */
HG_TRACKS.register('pgon1',spec('pgon1',{
  owlScenes:[scene({cap:'장면 ① 삼각형의 세 각을 모으면?',svg:()=>G.triSVG({ang:{A:'50°',B:'60°',C:'?'}}),key:'pg',
    intro:'삼각형의 세 각을 오려서 한 점에 모아 보려고 해요.',pick:'세 각을 모으면 어떤 모양이 될지 예상해 골라 보세요.',
    choices:['한 직선(180°)','직각(90°)','한 바퀴(360°)'],ans:'한 직선(180°)',predict:true,ok:'좋은 예상이에요! 확인해 봐요.',no:'괜찮아요. 확인해 봐요.',
    after:[{say:'세 각을 모으면 한 직선, 평각이 돼요. 그래서 ∠C = 180° − 50° − 60° = 70°'},
      {say:'삼각형 세 내각의 합은 180°',big:true},
      {say:'한 변을 늘여서 생긴 각이 <span class="kw">외각</span>이에요. 외각은 이웃하지 않는 두 내각의 합과 같아요.',fig:()=>G.triSVG({ang:{A:'50°',C:'70°'},ext:'B',extLab:'120°'}),exp:'happy'}],
    ask:{key:'pgQ',q:'한 내각이 <b>110°</b>인 꼭짓점의 외각은?',choices:['70°','110°','250°'],ans:'70°',hint:'내각 + 외각 = 180°예요.',
      hints:{'110°':'내각과 외각은 합해서 한 직선이에요.','250°':'360°가 아니라 180°에서 빼요.'},errs:{'110°':'same','250°':'360'},ok:'180° − 110° = 70°예요.'}})],
  owlSummary:['다각형의 한 꼭짓점에서 내각 + 외각 = 180°','삼각형 세 내각의 합 = 180°','삼각형의 한 외각 = 이웃하지 않는 두 내각의 합'],
  firstGuide:[
    guide('pgon1',1,{title:'내각과 외각',problem:'△ABC에서 ∠A = 45°, ∠B = 75°일 때, ∠C의 크기를 구하시오.',fig:()=>G.triSVG({ang:{A:'45°',B:'75°',C:'x'}}),
      wantChips:['∠C의 크기','외각','변의 길이'],wantAns:'∠C의 크기',givenChips:[{k:'a',t:'∠A = 45°',ok:true},{k:'b',t:'∠B = 75°',ok:true},{k:'t',t:'∠C = 90°',ok:false}],
      teacherEq:'세 내각의 크기의 합은 180° → 180° − (45° + 75°)',pairQ:'180°에서 빼는 까닭은?',pairChoices:['세 내각을 모으면 평각이라서','삼각형이 세 개라서','외각이라서'],pairAns:'세 내각을 모으면 평각이라서',
      calcPrompt:'180 − 45 − 75 = ?',calcAns:60,calcTopic:'add',calcExplain:'<b>60</b>°예요.'}),
    guide('pgon1',2,{title:'삼각형의 외각',problem:'△ABC에서 ∠A = 55°, ∠C = 65°일 때, 꼭짓점 B의 외각의 크기를 구하시오.',fig:()=>G.triSVG({ang:{A:'55°',C:'65°'},ext:'B',extLab:'x'}),
      wantChips:['꼭짓점 B의 외각의 크기','∠B의 크기','∠A와 ∠C의 차'],wantAns:'꼭짓점 B의 외각의 크기',givenChips:[{k:'a',t:'∠A = 55°',ok:true},{k:'b',t:'∠C = 65°',ok:true},{k:'t',t:'∠B = 90°',ok:false}],
      teacherEq:'외각은 이웃하지 않는 두 내각의 합과 같아요 → 55° + 65°',pairQ:'∠B를 구하지 않아도 되는 까닭은?',pairChoices:['외각이 바로 두 내각의 합이라서','∠B가 없어서','∠B가 90°라서'],pairAns:'외각이 바로 두 내각의 합이라서',
      calcPrompt:'55 + 65 = ?',calcAns:120,calcTopic:'add',calcExplain:'<b>120</b>°예요. ∠B = 60°, 외각 = 180 − 60 = 120으로도 확인돼요.'})],
  worked:{
    1:{no:1,nm:'내각',prob:'세 내각의 크기의 비가 1 : 2 : 3인 삼각형의 가장 큰 내각은?',fig:E('1 : 2 : 3','합 180°'),steps:[
      {t:'① 한 몫',hl:[],body:'180° ÷ (1 + 2 + 3) = 30°'},{t:'② 가장 큰 각',hl:[],body:'30° × 3'},{t:'③ 답',hl:[],body:'<b>90°</b>'}],pitfall:'⚠️ 비의 합으로 먼저 나눠요!'},
    2:{no:2,nm:'외각',prob:'△ABC에서 ∠B의 외각이 130°, ∠A = 70°일 때 ∠C는?',fig:()=>G.triSVG({ang:{A:'70°',C:'x'},ext:'B',extLab:'130°'}),steps:[
      {t:'① 외각 성질',hl:[],body:'130° = ∠A + ∠C'},{t:'② 식',hl:[],body:'130 = 70 + x'},{t:'③ 답',hl:[],body:'<b>60°</b>'}],pitfall:'⚠️ 외각은 이웃한 내각 ∠B와 더하면 180°예요. 헷갈리지 않아요!'}},
  compoundList:[{id:'C1',nm:'복합 ① · 외각에서 내각',sub:'외각 성질 → 남은 내각'},{id:'C2',nm:'복합 ② · 이등변삼각형',sub:'두 밑각이 같아요 → 외각'}],
  genCompound:{
    C1:seed=>{const A=40+seed%30,ex=A+40+seed%30;return cf('C1',[2,1],'① 외각 성질(유형 2) → ② 내각의 합(유형 1)',`△ABC에서 ∠A = ${A}°, 꼭짓점 B의 외각이 ${ex}°일 때, ∠B를 구하시오.`,()=>G.triSVG({ang:{A:A+'°'},ext:'B',extLab:ex+'°'}),'∠B는?',
      [{tag:'1단계 · ∠C',q:'∠C는?',type:'num',ans:ex-A,suffix:'°',hint:`외각 = ∠A + ∠C`},{tag:'2단계 · ∠B',q:'∠B는?',type:'num',ans:180-ex,suffix:'°',hint:'내각 + 외각 = 180°',ok:`∠B = 180° − ${ex}° = ${180-ex}°`}])},
    C2:seed=>{const top=20+2*(seed%30),base=(180-top)/2;return cf('C2',[1,2],'① 이등변삼각형의 밑각(유형 1) → ② 외각(유형 2)',`AB = AC인 이등변삼각형 ABC에서 ∠A = ${top}°일 때, 꼭짓점 C의 외각을 구하시오.`,()=>G.triSVG({V:[[170,30],[60,170],[280,170]],ang:{A:top+'°'}}),'C의 외각은?',
      [{tag:'1단계 · 밑각',q:'∠B = ∠C는?',type:'num',ans:base,suffix:'°',hint:`(180 − ${top}) ÷ 2`},{tag:'2단계 · 외각',q:'C의 외각은?',type:'num',ans:180-base,suffix:'°',hint:'∠A + ∠B',ok:`${top}° + ${base}° = ${180-base}°`}])}}
}));

/* ── Ⅵ-2 다각형의 내각과 외각의 합 ── */
HG_TRACKS.register('pgon2',spec('pgon2',{
  owlScenes:[scene({cap:'장면 ① 오각형을 삼각형으로 나누면?',svg:()=>G.polySVG(5,{tri:true}),key:'ps',
    intro:'오각형의 한 꼭짓점에서 대각선을 그었어요.',pick:'삼각형이 몇 개 생겼는지 골라 보세요.',
    choices:['3개','4개','5개'],ans:'3개',ok:'맞아요! 꼭짓점 수보다 2 작은 3개예요.',no:'파란 점선으로 나뉜 조각을 하나씩 세어 봐요.',
    after:[{say:'삼각형 하나의 내각의 합이 180°라서 오각형의 내각의 합은 180° × 3 = 540°'},
      {say:'n각형의 내각의 합 = 180° × (n − 2)',big:true},
      {say:'외각의 합은 몇 각형이든 언제나 360°예요. 한 바퀴 돌아오니까요.',exp:'happy'}],
    ask:{key:'psQ',q:'<b>정육각형</b>의 한 외각의 크기는?',choices:['60°','120°','720°'],ans:'60°',hint:'외각의 합 360°를 6으로 나눠요.',
      hints:{'120°':'그건 한 내각이에요.','720°':'그건 내각의 합이에요.'},errs:{'120°':'inner','720°':'sum'},ok:'360° ÷ 6 = 60°예요.'}})],
  owlSummary:['n각형의 대각선의 개수 = n(n − 3) ÷ 2','n각형의 내각의 합 = 180° × (n − 2) · 외각의 합 = 360°','정n각형의 한 외각 = 360° ÷ n, 한 내각 = 180° − 한 외각'],
  firstGuide:[
    guide('pgon2',1,{title:'대각선의 개수',problem:'<b>칠각형</b>의 대각선의 개수를 구하시오.',fig:()=>G.polySVG(7,{diag:true}),
      wantChips:['대각선의 개수','변의 개수','꼭짓점의 개수'],wantAns:'대각선의 개수',givenChips:[{k:'a',t:'칠각형',mark:'<b>칠각형</b>',ok:true},{k:'t',t:'육각형',ok:false},{k:'u',t:'칠각뿔',ok:false}],
      teacherEq:'한 꼭짓점에서 7 − 3 = 4개씩, 꼭짓점이 7개 → 7 × 4를 2로 나눠요(두 번씩 세었으니까)',pairQ:'2로 나누는 까닭은?',pairChoices:['같은 대각선을 양 끝에서 두 번 세서','7이 홀수라서','반만 그려서'],pairAns:'같은 대각선을 양 끝에서 두 번 세서',
      calcPrompt:'7 × 4 ÷ 2 = ?',calcAns:14,calcTopic:'mul',calcExplain:'28 ÷ 2 = <b>14</b>개예요.'}),
    guide('pgon2',2,{title:'내각의 크기의 합',problem:'<b>팔각형</b>의 내각의 크기의 합을 구하시오.',fig:()=>G.polySVG(8,{tri:true}),
      wantChips:['내각의 크기의 합','외각의 크기의 합','한 내각의 크기'],wantAns:'내각의 크기의 합',givenChips:[{k:'a',t:'팔각형',mark:'<b>팔각형</b>',ok:true},{k:'t',t:'육각형',ok:false},{k:'u',t:'정팔면체',ok:false}],
      teacherEq:'한 꼭짓점에서 대각선을 그으면 삼각형 8 − 2 = 6개 → 180° × 6',pairQ:'8 − 2개인 까닭은?',pairChoices:['한 꼭짓점과 이웃한 두 꼭짓점에는 대각선을 못 그어서','8이 짝수라서','삼각형이 두 개 겹쳐서'],pairAns:'한 꼭짓점과 이웃한 두 꼭짓점에는 대각선을 못 그어서',
      calcPrompt:'180 × 6 = ?',calcAns:1080,calcTopic:'mul',calcExplain:'<b>1080</b>°예요.'}),
    guide('pgon2',3,{title:'정다각형의 한 내각 · 외각',problem:'<b>정십이각형</b>의 한 내각의 크기를 구하시오.',fig:()=>G.polySVG(12),
      wantChips:['한 내각의 크기','외각의 크기의 합','변의 개수'],wantAns:'한 내각의 크기',givenChips:[{k:'a',t:'정십이각형',mark:'<b>정십이각형</b>',ok:true},{k:'t',t:'정십각형',ok:false},{k:'u',t:'십이각뿔',ok:false}],
      teacherEq:'외각의 합은 360° → 한 외각 360° ÷ 12 → 한 내각 = 180° − 한 외각',pairQ:'외각부터 구하는 까닭은?',pairChoices:['외각의 합이 언제나 360°라 쉬워서','외각이 더 커서','내각은 못 구해서'],pairAns:'외각의 합이 언제나 360°라 쉬워서',
      calcPrompt:'360 ÷ 12 = ?',calcAns:30,calcTopic:'div',calcExplain:'<b>30</b>°, 그래서 한 내각은 180 − 30 = 150°예요.'})],
  worked:{
    1:{no:1,nm:'대각선',prob:'십각형의 대각선의 개수를 구하시오.',fig:()=>G.polySVG(10,{diag:true}),steps:[
      {t:'① 한 꼭짓점에서',hl:[],body:'10 − 3 = 7개'},{t:'② 모든 꼭짓점',hl:[],body:'10 × 7 = 70'},{t:'③ 두 번 셈',hl:[],body:'70 ÷ 2 = <b>35개</b>'}],pitfall:'⚠️ 2로 나누는 것을 빠뜨리기 쉬워요!'},
    2:{no:2,nm:'내각의 합',prob:'내각의 합이 1260°인 다각형은?',fig:E('180° × (n − 2) = 1260°'),steps:[
      {t:'① 식',hl:[],body:'180 × (n − 2) = 1260'},{t:'② 나누기',hl:[],body:'n − 2 = 7'},{t:'③ 답',hl:[],body:'n = 9, <b>구각형</b>'}],pitfall:'⚠️ n − 2 = 7에서 멈추지 말고 n을 구해요!'},
    3:{no:3,nm:'정다각형',prob:'한 외각이 40°인 정다각형은?',fig:E('360° ÷ n = 40°'),steps:[
      {t:'① 외각의 합',hl:[],body:'360°'},{t:'② 나누기',hl:[],body:'360 ÷ 40 = 9'},{t:'③ 답',hl:[],body:'<b>정구각형</b>'}],pitfall:'⚠️ 외각의 합은 몇 각형이든 360°예요!'}},
  compoundList:[{id:'C1',nm:'복합 ① · 대각선 수로 다각형 찾고 내각의 합',sub:'한 꼭짓점 대각선 → n → 내각의 합'},{id:'C2',nm:'복합 ② · 한 내각으로 대각선 수',sub:'한 외각 → n → 대각선'}],
  genCompound:{
    C1:seed=>{const n=6+seed%7;return cf('C1',[1,2],'① 대각선으로 n 찾기(유형 1) → ② 내각의 합(유형 2)',`한 꼭짓점에서 그을 수 있는 대각선이 <b>${n-3}개</b>인 다각형의 내각의 합을 구하시오.`,null,'내각의 합은?',
      [{tag:'1단계 · 몇 각형',q:'몇 각형인가요? (n = ?)',type:'num',ans:n,hint:`n − 3 = ${n-3}`},{tag:'2단계 · 내각의 합',q:'내각의 합은?',type:'num',ans:180*(n-2),suffix:'°',hint:`180° × (${n} − 2)`,ok:`180° × ${n-2} = ${180*(n-2)}°`}])},
    C2:seed=>{const n=[5,6,8,9,10,12][seed%6];return cf('C2',[3,1],'① 한 내각으로 n 찾기(유형 3) → ② 대각선(유형 1)',`한 내각의 크기가 <b>${180-360/n}°</b>인 정다각형의 대각선의 개수를 구하시오.`,null,'대각선은?',
      [{tag:'1단계 · n',q:'몇 각형인가요? (n = ?)',type:'num',ans:n,hint:`한 외각 = 180° − ${180-360/n}° = ${360/n}°, 360 ÷ ${360/n}`},{tag:'2단계 · 대각선',q:'대각선은 몇 개?',type:'num',ans:n*(n-3)/2,suffix:'개',hint:`${n} × ${n-3} ÷ 2`,ok:`${n*(n-3)/2}개`}])}}
}));
})();
