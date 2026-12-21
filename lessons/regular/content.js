/* [T78] 차시 regular — 글(내용): 부엉 쌤 장면 말, 문항, 따라 풀기, 대표 예제, 핵심 정리 + 등록(HG_TRACKS.register).
 * 그림·조작·생성기는 lessons/_solid/parts.js · 같은 폴더 parts.js (먼저 불러요). 숫자를 바꾸면 옆 그림(fig) 숫자도 같이 바꿔요.
 */
(()=>{
'use strict';
const {REG_APPLY,bipM,figRegFan,hexPrismEq,octC2Data,octJo,octNetSVG,regFaceHL,regFanHL,regMesh,regVertHL,regularRapid}=window.HG_LES.regular;

/* ── 2차시 regular ── */
HG_TRACKS.register('regular',{
  kind:'concept',
  owlScenes:[
    /* [T42] 선생님 요청: 🌱 A에서 비교한 사례 그대로 부엉 쌤이 설명해요. 장면 ①은 박자마다 그림이 바뀌어요(박자 fig).
       ① 정육면체 vs 직육면체 → 정육면체 vs 육각기둥(면이 모두 정다각형이어도 합동이 아니면 ✕) → 조건 ①
       ② 정팔면체 vs 삼각쌍뿔: 꼭짓점 하나에 모인 면을 세어요 → 조건 ② */
    {lv:1,cap:'장면 ① 조건 하나 · 면은 어떤 모양일까?',svg:()=>({items:[regMesh(SOLIDS.cube.mk(),'A','정육면체'),regMesh(cuboid(),'A','직육면체')]}),
      play:HG_PICK({key:'same',at:0,goal:'면이 모두 똑같은 모양인 입체를 눌러 보세요',ans:0,ok:'맞아요! 여섯 면이 모두 똑같아요.',no:'그 입체는 길쭉한 면과 작은 면이 섞여 있어요. 다른 쪽을 눌러 봐요.'}),beats:[
      {say:'두 입체 중 면이 <b>모두 똑같은 모양</b>인 것은 어느 쪽일까요? 돌려 보고 골라요.',hl:['A','A'],task:'same'},   /* [T95] 말해 주기 전에 먼저 골라 보기 */
      {say:'<b>정육면체</b>와 <b>직육면체</b>를 비교해 봐요. 둘 다 면이 6개이고, 꼭짓점마다 면이 3개씩 모여요.',hl:['A','A']},
      {say:'정육면체의 면은 모두 <span class="kw">정사각형</span>이에요. 크기도 모양도 똑같아요. 이걸 <b>합동</b>이라고 해요.',hl:[regFaceHL,null],tag:{t:'모든 면이 합동',on:'.ct-3d-item:nth-child(1) .ct-3d-stage',at:'top',dy:42}},
      {say:'직육면체의 면은 <span class="warn">직사각형</span>이에요. 네 변의 길이가 같지 않아서 정다각형이 아니에요. 색이 다른 면은 모양도 달라요.',hl:[regFaceHL,regFaceHL],tag:{t:'정다각형이 아님',on:'.ct-3d-item:nth-child(2) .ct-3d-stage',at:'top',dy:42}},
      {fig:()=>({items:[regMesh(SOLIDS.cube.mk(),regFaceHL,'정육면체'),regMesh(hexPrismEq(),'A','육각기둥')]}),say:'이번엔 <b>육각기둥</b>! 면이 <span class="kw">정육각형</span>과 <span class="kw">정사각형</span>이라 모두 정다각형이에요.',hl:[null,'A']},
      {say:'그런데 모양이 <span class="warn">두 가지</span>예요. 모든 면이 합동이 아니라서 정다면체가 아니에요.',hl:[regFaceHL,regFaceHL],tag:{t:'면 모양이 두 가지',on:'.ct-3d-item:nth-child(2) .ct-3d-stage',at:'top',dy:42}},
      {say:'조건 ① 모든 면이 <span class="kw">합동인 정다각형</span>이어야 해요!',hl:[regFaceHL,null],big:true}
    ]},
    {lv:1,cap:'장면 ② 조건 둘 · 꼭짓점마다 면이 몇 개 모일까?',svg:()=>({items:[regMesh(SOLIDS.oct.mk(),'A','정팔면체'),regMesh(bipM(bipyramid()),'A','삼각쌍뿔')]}),
      play:HG_PICK({key:'vsame',at:1,predict:true,goal:'어느 꼭짓점이나 모인 면의 수가 같을 것 같은 입체를 눌러 보세요',ans:0,ok:'예상이 맞았어요. 하나씩 세어서 확인해 봐요.',no:'이제 하나씩 세어서 확인해 봐요.'}),beats:[
      {say:'<b>정팔면체</b>와 <b>삼각쌍뿔</b>은 면이 모두 똑같은 <span class="kw">정삼각형</span>이에요. 조건 ①은 둘 다 맞아요.',hl:['A','A']},
      {say:'그럼 <b>꼭짓점마다 모인 면의 수</b>가 어디서나 같은 것은 어느 쪽일까요? 돌려 보고 예상해 보세요.',hl:['A','A'],task:'vsame'},   /* [T95] 예상 먼저 */
      {say:'정팔면체 꼭대기 꼭짓점에 모인 면을 세어 봐요. 하나, 둘, 셋, 넷! <span class="num">4개</span>예요.',hl:['V:4',null]},
      {say:'정팔면체는 <b>어느 꼭짓점이든</b> 4개씩 모여요. 같은 색 점 = 모인 면의 수가 같은 꼭짓점이에요.',hl:[regVertHL,null],tag:{t:'어디서나 4개',on:'.ct-3d-item:nth-child(1) .ct-3d-stage',at:'top',dy:42}},
      {say:'삼각쌍뿔 꼭대기 꼭짓점에는 면이 <span class="num">3개</span> 모여요.',hl:[null,'V:3']},
      {say:'그런데 옆 꼭짓점에는 <span class="num">4개</span>가 모여요. 3개인 곳과 4개인 곳이 <span class="warn">섞여 있어요</span>!',hl:[null,regFanHL(4)],tag:{t:'3개와 4개가 섞임',on:'.ct-3d-item:nth-child(2) .ct-3d-stage',at:'top',dy:42}},
      {say:'조건 ② 각 꼭짓점에 <span class="kw">모인 면의 수가 같아야</span> 해요. 두 조건을 모두 지켜야 정다면체예요!',hl:[regVertHL,regVertHL],big:true}
    ],
      ask:{q:'모든 면이 합동인 정삼각형이지만, 꼭짓점마다 모인 면이 3개·4개로 다른 삼각쌍뿔은 정다면체일까요?',choices:['아니요 · 꼭짓점마다 모인 면의 수가 달라요','아니요 · 면이 합동이 아니에요','네 · 면이 모두 정삼각형이에요','네 · 꼭짓점이 5개뿐이에요'],ans:'아니요 · 꼭짓점마다 모인 면의 수가 달라요',hint:'두 번째 조건 "각 꼭짓점에 모인 면의 개수가 같다"를 확인해요!',ok:'맞아요! 두 조건 중 하나라도 어기면 정다면체가 아니에요.'}},
    /* [T42] 선생님 수업 방식: 겹쳐 세기(÷2) 대신 층으로 세요. */
    {lv:1,cap:'장면 ③ 꼭짓점 · 모서리 · 면을 빠짐없이 세려면?',exp:'happy',svg:()=>({items:[regMesh(SOLIDS.oct.mk(),'Fv','정팔면체'),regMesh(SOLIDS.ico.mk(),'Fv','정이십면체')]}),
      play:HG_PICK({key:'count',at:0,choices:['5개','6개','8개'],goal:'정팔면체를 돌려 보고 꼭짓점을 층마다 세어 보세요',ans:'6개',ok:'맞아요! 위에서부터 1 + 4 + 1 = 6개예요.',no:'같은 높이의 꼭짓점끼리 한 층씩 세어 봐요.'}),beats:[
      {say:'정다면체도 <span class="kw">층 건물</span>처럼 세어요. 같은 높이에 있는 꼭짓점끼리 한 층이에요.',task:'count',hl:['Fv','Fv']},
      {say:'정팔면체 <b>꼭짓점</b>은 위에서부터 1 + 4 + 1 = <span class="num">6개</span>예요.',hl:['Fv',null]},
      {say:'정이십면체 꼭짓점은 1 + 5 + 5 + 1 = <span class="num">12개</span>예요.',hl:[null,'Fv']},
      {say:'<b>모서리</b>도 층으로! <span class="kw">층 사이</span>와 <span class="kw">층 둘레</span>를 차례로 세어요. 정팔면체는 4 + 4 + 4 = <span class="num">12개</span>.',hl:['Fe',null]},
      {say:'정이십면체는 5 + 5 + 10 + 5 + 5 = <span class="num">30개</span>예요. 빠뜨리지 않게 위층부터 차례로!',hl:[null,'Fe']},
      {say:'<b>면</b>은 이름에 있어요! 정<b>팔</b>면체는 8개, 정<b>이십</b>면체는 20개예요.',hl:['A','A']}
    ]},
    {lv:2,cap:'장면 ④ 정다면체는 왜 5가지뿐일까?',say:'정육각형 3개를 모으면 <span class="warn">120° × 3 = 360°</span>라 평평하게 깔려요! 틈이 남아 접어 올리려면 각의 합이 <span class="num">360°보다 작아야</span> 해요.',svg:()=>figRegFan(6,3,false,false),
      ask:{q:'정삼각형 6개를 한 꼭짓점에 모으면 각의 합이 60° × 6 = 360°예요. 정다면체를 만들 수 있을까요?',choices:['만들 수 없어요 · 평평하게 깔려요','만들 수 있어요 · 정이십면체가 돼요','만들 수 있어요 · 정육면체가 돼요','만들 수 없어요 · 정삼각형은 안 돼요'],ans:'만들 수 없어요 · 평평하게 깔려요',hint:'360°가 되면 틈이 없어서 접어 올릴 수 없어요.',ok:'맞아요! 각의 합이 360°보다 작아야 입체가 돼요.'}},

  ],
  owlSummary:['두 조건: ① 모든 면 합동 정다각형 ② 각 꼭짓점에 모인 면의 수 같음','한 꼭짓점 각의 합 < 360° → 5종류(정4, 정6, 정8, 정12, 정20면체)뿐!','층으로 세기: 꼭짓점 = 층마다 더하기 · 모서리 = 층 사이 + 층 둘레 · 면 = 이름의 수'],
  schemaQs:[
    {id:'rq1',q:'직육면체는 모든 꼭짓점에 면이 3개씩 모이지만 정다면체가 아니에요. 왜일까요?',fig:()=>({mesh:cuboid(),hl:'A',yaw:-0.5,pitch:0.36}),choices:['모든 면이 정다각형이 아니라서','각의 합이 360°보다 작아서'],ans:'모든 면이 정다각형이 아니라서',hint:'직사각형은 네 변의 길이가 같지 않아요.',why:'아니에요! 조건 ①(모든 면이 합동인 정다각형)을 어겼어요.'},
    {id:'rq2',q:'정육각형 3개를 한 꼭짓점에 모으면 각의 합이 360°예요. 정다면체를 만들 수 있을까요?',fig:()=>figRegFan(6,3,false,true),choices:['만들 수 없어요','만들 수 있어요'],ans:'만들 수 없어요',hint:'360°면 바닥에 평평하게 깔려 입체로 접어 올릴 수 없어요.',why:'아니에요! 360°보다 작아야 틈을 접어 입체가 돼요.'},
    {id:'rq3',q:'정삼각형 4개를 한 꼭짓점에 모으면 각의 합이 240°(< 360°)예요. 어떤 정다면체가 되나요?',fig:()=>figRegFan(3,4,true,true),choices:['정팔면체','정사면체','정육면체'],ans:'정팔면체',hint:'정삼각형으로 된 정다면체들을 떠올리고, 한 꼭짓점에 면이 몇 개씩 모이는지 세어 봐요.',why:'맞아요! 한 꼭짓점에 정삼각형 4개가 모이면 정팔면체예요.'}
  ],
  /* [T41] 첫걸음 A = 비교하며 정다면체의 두 조건 찾기(스키마 만들기). 360° 문항(rq2·rq3)은 🌿 몫이라 🌱에서 빼요. */
  schemaRapid:{n:10,kinds:10,tab:'A. 정다면체의 조건 찾기',title:'정다면체는 무엇이 다를까?',choices:REG_APPLY,check:[5,6,7],
    order:rnd=>{const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
      return[...sh([0,1]),...sh([2,3]),4,...sh([5,6,7,8,9])]},
    make:regularRapid},
  t1Check:[
    {id:'t1rq1',kind:'rq1',q:'직육면체는 모든 꼭짓점에 면이 3개씩 모이지만 정다면체가 아니에요. 왜일까요?',fig:()=>({mesh:cuboid(),hl:'A',yaw:-0.5,pitch:0.36}),choices:['모든 면이 합동인 정다각형이 아니라서','꼭짓점마다 모인 면의 수가 달라서'],ans:'모든 면이 합동인 정다각형이 아니라서',hint:'직사각형은 네 변의 길이가 같지 않아요.',why:'맞아요! 조건 ①(모든 면이 합동인 정다각형)을 어겼어요.'}
  ],
  firstGuide:[
    /* [T44] 3단계: 108°×3(🌿 몫) 대신 면을 층으로 세어 이름(면의 수)을 확인해요. */
    {id:'rfg1',tyNo:2,title:'조건으로 정다면체 이름 찾기',problem:'모든 면이 합동인 <b>정오각형</b>이고, 한 꼭짓점에 모인 면이 <b>3개</b>인 정다면체를 찾으시오.',fig:hl=>({mesh:SOLIDS.dod.mk(),hl:(hl&&hl.length)?hl:'A',yaw:-0.45,pitch:0.35}),
      wantChips:['정다면체의 이름','모서리의 개수','꼭짓점의 개수'],wantAns:'정다면체의 이름',wantMark:'정다면체',wantHl:['Ff'],
      givenChips:[{k:'a',t:'면이 정오각형',mark:'<b>정오각형</b>',ok:true,hl:'A'},{k:'b',t:'한 꼭짓점에 모인 면이 3개',mark:'한 꼭짓점에 모인 면이 <b>3개</b>',ok:true,hl:'A'},{k:'t',t:'면이 정삼각형',ok:false}],
      teacherEq:'면을 층으로 세면 1(지붕) + 5(위쪽 벽) + 5(아래쪽 벽) + 1(바닥)<br>→ 면이 몇 개인지가 곧 이름이에요(정 ○ 면체)',
      pairQ:'식의 <b>5</b>는 어디서 왔나요? (같은 색 면을 세어 보세요)',
      pairChoices:['한 꼭짓점에 면이 3개씩 모여서','지붕 정오각형의 변마다 벽 면이 하나씩 붙어서','정오각형의 꼭짓점 5개를 센 것이라서','층이 5개라서'],
      pairAns:'지붕 정오각형의 변마다 벽 면이 하나씩 붙어서',
      calcPrompt:'1 + 5 + 5 + 1 = ? (면의 개수)',calcAns:12,calcTopic:'facts',calcExplain:'면이 12개이므로 이름은 <b>정십이면체</b>예요.'},
    /* [T42] 선생님 수업 방식대로 층으로 세요(겹쳐 세기 ÷2 대신). */
    {id:'rfg2',tyNo:3,title:'층으로 모서리 세기',problem:'<b>정팔면체</b>의 모서리의 개수를 구하시오.',fig:hl=>({mesh:SOLIDS.oct.mk(),hl:(hl&&hl.length)?hl:'Fe',yaw:-0.5,pitch:0.35,pad:0.38}),
      wantChips:['모서리의 개수','꼭짓점의 개수','면의 개수'],wantAns:'모서리의 개수',wantHl:['E'],
      givenChips:[{k:'a',t:'정팔면체',mark:'<b>정팔면체</b>',ok:true,hl:'Fe'},{k:'t',t:'정육면체',ok:false},{k:'u',t:'정사면체',ok:false}],
      teacherEq:'층으로 보면 꼭짓점이 1 + 4 + 1<br>→ 4(위 층 사이) + 4(가운데 둘레) + 4(아래 층 사이) = 4 × 3',pairQ:'왜 4에 <b>3</b>을 곱했나요?',pairChoices:['위 층 사이, 가운데 둘레, 아래 층 사이 3곳에 4개씩 있어서','면이 3개씩 모여서'],pairAns:'위 층 사이, 가운데 둘레, 아래 층 사이 3곳에 4개씩 있어서',
      calcPrompt:'4 × 3 = ? (개)',calcAns:12,calcTopic:'facts',calcExplain:'4 × 3 = <b>12개</b>예요.'},
    {id:'rfg3',tyNo:4,title:'한 꼭짓점에 모을 수 있을까?',problem:'정삼각형 <b>5개</b>를 한 꼭짓점에 모을 때, 모인 각의 크기의 합을 구하시오.',fig:()=>figRegFan(3,5,true,true),
      wantChips:['모인 각의 크기의 합','모서리의 개수','면의 개수'],wantAns:'모인 각의 크기의 합',wantHl:[],
      givenChips:[{k:'a',t:'정삼각형',ok:true},{k:'b',t:'5개',mark:'<b>5개</b>',ok:true},{k:'t',t:'정사각형',ok:false}],
      teacherEq:'정삼각형의 한 각은 60° → 60° × 5 (360°보다 작으면 입체가 돼요)',pairQ:'각의 합이 얼마보다 작아야 입체가 되나요?',pairChoices:['360°','180°'],pairAns:'360°',
      calcPrompt:'60 × 5 = ? (°)',calcAns:300,calcTopic:'facts',calcExplain:'300° < 360°이므로 <b>정이십면체</b>가 돼요.'}
  ],
  stratRows:[
    ['정다면체 판별','두 조건 모두 ○','① 합동 정다각형 ② 꼭짓점마다 모인 면 개수 같음'],
    ['모서리·꼭짓점 계산','층으로 세기','꼭짓점 = 층마다 더하기 / 모서리 = 층 사이 + 층 둘레'],
    ['왜 5가지만?','각의 합 < 360°','삼(3·4·5개), 사(3개), 오(3개) 딱 5개뿐']
  ],
  worked:{
    1:{no:1,nm:'정다면체인지 가려내기',prob:'다면체가 정다면체인지 두 조건으로 확인하기',fig:()=>({items:[{mesh:SOLIDS.cube.mk(),hl:'A',cap:'정육면체 ○'},{mesh:bipyramid(),hl:'V:3',cap:'삼각쌍뿔 ✕'}]}),steps:[{t:'① 면 모양 확인',hl:[],body:'모든 면이 똑같은(합동인) 정다각형인가?'},{t:'② 꼭짓점 확인',hl:[],body:'모든 꼭짓점에 모인 면의 개수가 같은가?'},{t:'③ 판정',hl:[],body:'둘 다 예일 때만 정다면체!'}],pitfall:'⚠️ 삼각쌍뿔처럼 ①은 맞지만 ②가 틀린 함정 조심!'},
    2:{no:2,nm:'이름 찾기',prob:'면의 모양과 모인 면의 개수로 정다면체 찾기',fig:()=>({mesh:SOLIDS.oct.mk(),hl:'V:4',yaw:-0.5,pitch:0.35}),steps:[{t:'① 면의 모양',hl:[],body:'정삼각형(3가지) / 정사각형(정6) / 정오각형(정12)'},{t:'② 모인 면 개수',hl:[],body:'3→사면체, 4→팔면체, 5→이십면체'},{t:'③ 이름 결정',hl:[],body:'정삼각형 + 4개 = 정팔면체'}],pitfall:'⚠️ 정팔면체(면 8)와 정육면체(모인 면 3) 헷갈리지 않기!'},
    3:{no:3,nm:'개수 구하기',prob:'정팔면체·정이십면체의 꼭짓점·모서리 개수 구하기',fig:()=>({items:[{mesh:SOLIDS.oct.mk(),hl:'Fv',cap:'정팔면체'},{mesh:SOLIDS.ico.mk(),hl:'Fv',cap:'정이십면체'}]}),steps:[{t:'① 층 나누기',hl:['Fv'],body:'같은 높이의 꼭짓점끼리 한 층 (정팔 1·4·1 / 정이십 1·5·5·1)'},{t:'② 꼭짓점은 층마다 더하기',hl:['Fv'],body:'정팔면체 1+4+1 = 6개, 정이십면체 1+5+5+1 = 12개'},{t:'③ 모서리는 층 사이 + 층 둘레',hl:['Fe'],body:'정팔면체 4+4+4 = 12개, 정이십면체 5+5+10+5+5 = 30개'}],pitfall:'⚠️ 위층부터 차례로! 층 사이 모서리를 빠뜨리기 쉬워요.'},
    4:{no:4,nm:'한 꼭짓점 모으기',prob:'정다각형 k개를 모아 입체 만들기',fig:()=>figRegFan(6,3,false,false),steps:[{t:'① 한 내각 확인',hl:[],body:'삼60° · 사90° · 오108° · 육120°'},{t:'② 곱해서 합 구하기',hl:[],body:'한 내각 × 개수'},{t:'③ 360°보다 작은지 비교',hl:[],body:'360° 이상이면 ✕'}],pitfall:'⚠️ 정삼각형 6개=360°, 정육각형 3개=360° 모두 불가!'},
    5:{no:5,nm:'성질 ○×',prob:'정다면체 설명 중 옳지 않은 것 고르기',fig:()=>({mesh:SOLIDS.ico.mk(),hl:'A',yaw:-0.5,pitch:0.35}),steps:[{t:'① 합동인 정다각형',hl:[],body:'"정다각형"만 쓰고 "합동" 빠뜨리면 ✕'},{t:'② 면·꼭짓점 표 대조',hl:[],body:'정팔면체 꼭짓점 6개, 정이십면체 면 정삼각형'},{t:'③ 옳지 않은 문장 고르기',hl:[],body:'하나씩 ○× 표시'}],pitfall:'⚠️ 정십이면체와 정이십면체는 모서리가 똑같이 30개예요 ○!'}
  },
  compoundList:[
    {id:'C1',nm:'복합 ① · 조건으로 정다면체 찾고 모서리·꼭짓점 구하기',sub:'조건(면+모인 면)으로 도형을 먼저 찾고 공식 계산'},
    {id:'C2',nm:'복합 ② · 정팔면체 전개도 접어 평행한 면·꼭짓점 찾기',sub:'삼각형 8개 전개도 머릿속에 접어 마주 보는 면 찾기'}
  ],
  genCompound:{
    C1:seed=>{
      const r=(seed*1664525+1013904223)>>>0;
      const list=[{face:'정삼각형',deg:4,nm:'정팔면체',F:8,n:3,E:12,V:6,fl:'4 + 4 + 4'},{face:'정오각형',deg:3,nm:'정십이면체',F:12,n:5,E:30,V:20,fl:'5 + 5 + 10 + 5 + 5'},{face:'정삼각형',deg:5,nm:'정이십면체',F:20,n:3,E:30,V:12,fl:'5 + 5 + 10 + 5 + 5'}];
      const R=list[r%list.length];
      return{id:'C1',combo:[2,3],comboWhy:'① 조건으로 정다면체 이름을 찾고(유형 2) → ② 층으로 모서리 세기(유형 3)',ptype:'regular:c1',
        title:`모든 면이 합동인 <b>${R.face}</b>이고 한 꼭짓점에 모인 면이 <b>${R.deg}개</b>인 정다면체의 <b>모서리</b> 개수를 구하시오.`,
        fig:{svg:()=>figRegFan(R.n,R.deg,true,true)},finalQ:'모서리는 모두 몇 개인가요?',
        steps:[
          {tag:'1단계 · 정다면체 이름',q:'조건을 만족하는 정다면체는?',type:'choice',choices:['정사면체','정육면체','정팔면체','정십이면체','정이십면체'],ans:R.nm,hint:`${R.face} + 모인 면 ${R.deg}개`},
          {tag:'2단계 · 모서리 개수 (층으로 세기)',q:`${R.nm}의 모서리를 층으로 세면? (층 사이와 층 둘레를 위층부터 차례로)`,type:'num',ans:R.E,suffix:'개',hint:`${R.fl}`,ok:`${R.nm}의 모서리는 ${R.E}개예요!`}
        ]};
    },
    C2:seed=>{
      /* [T48] 실제로 접히는 전개도 5가지 중 하나 + 접어서 계산한 마주 보는 면이 정답(예전 그림은 삼각형이 꼭짓점만 닿아 전개도가 아니었어요) */
      const r=(seed*22695477+1)>>>0,qType=r%2,D=octC2Data(seed),A=D.ask+1;
      const hint=D.row?`면 ${A}에서 한 줄로 이어진 삼각형 띠를 따라가 보세요. 사이에 면 2개를 두고 떨어진 면이 평행해요.`:`정팔면체에서 평행한 두 면은 꼭짓점을 하나도 함께 쓰지 않아요. '▶ 접는 과정 보기'로 접어 보며 찾아요.`;
      return{id:'C2',combo:[2,5],comboWhy:'① 정팔면체 모양 파악(유형 2) → ② 전개도를 접었을 때 성질 ○× 판단(유형 5)',ptype:'regular:c2',
        title:qType?`그림의 정팔면체 전개도를 접어 입체를 만들었을 때, <b>면 ${A}</b>${octJo(A,'과','와')} 평행한(마주 보는) 면을 찾으시오.`:'그림의 정팔면체 전개도를 접어 입체를 만들었을 때, 이 정팔면체의 <b>모서리 개수</b>를 구하시오.',
        fig:{svg:vis=>octNetSVG(D.ni,qType?D.ask:-1,!!vis)},finalQ:qType?`면 ${A}${octJo(A,'과','와')} 평행한 면은 몇 번 면인가요?`:'이 정팔면체의 모서리는 모두 몇 개인가요?',
        _oct:D,
        steps:[
          {tag:'1단계 · 한 꼭짓점에 모인 면',q:'정팔면체는 한 꼭짓점에 정삼각형이 몇 개씩 모이나요?',type:'num',ans:4,suffix:'개',hint:'정팔면체의 한 꼭짓점에는 4개의 면이 모여요.'},
          qType?{tag:'2단계 · 전개도 읽기',q:`전개도를 접으면 면 ${A}${octJo(A,'과','와')} 평행하게 마주 보는 면은 몇 번 면인가요?`,type:'choice',choices:D.choices,ans:`면 ${D.ans+1}`,hint,ok:`맞아요! 접으면 면 ${A}${octJo(A,'과','와')} 면 ${D.ans+1}${octJo(D.ans+1,'이','가')} 평행하게 마주 봐요. 바로 옆에 붙은 면은 평행할 수 없어요.`}
            :{tag:'2단계 · 모서리 개수',q:'정팔면체는 면이 8개예요. 모서리는 몇 개인가요?',type:'num',ans:12,suffix:'개',hint:'층으로 세면 4(위 층 사이) + 4(가운데 둘레) + 4(아래 층 사이)',ok:'정팔면체의 모서리는 12개예요!'}
        ]};
    }
  },
  t3PracticeCids:['C1','C2']
});
})();
