/* [T78] 차시 rotation — 글(내용): 부엉 쌤 장면 말, 문항, 따라 풀기, 대표 예제, 핵심 정리 + 등록(HG_TRACKS.register).
 * 그림·조작·생성기는 lessons/_solid/parts.js · 같은 폴더 parts.js (먼저 불러요). 숫자를 바꾸면 옆 그림(fig) 숫자도 같이 바꿔요.
 */
(()=>{
'use strict';
const {afterAxis,figRotSolid3D,planeRotSVG}=window.HG_LES._solid;
const {ROT_OX,rotCutFig,rotCutGo,rotRapid,rotShow,rotSpin,rotSweepFig}=window.HG_LES.rotation;

/* ── 3차시 rotation ── */
HG_TRACKS.register('rotation',{
  kind:'concept',
  owlScenes:[
    {lv:1,cap:'장면 ① 평면도형을 한 바퀴 돌리면?',svg:()=>rotSweepFig('rect',{auto:false}),
      play:HG_PICK({key:'sweep',at:1,predict:true,choices:['원기둥','원뿔','구'],goal:'한 바퀴 돌리면 무엇이 될지 예상해 보세요',ans:'원기둥',ok:'예상이 맞았어요. 정말 그런지 돌려 볼게요.',no:'이제 돌려서 확인해 볼게요.'}),beats:[
      {say:'<b>직사각형</b>의 한 변에 기준이 되는 직선 <span class="kw">회전축 <i>l</i></span>을 대요.',hl:rotShow('face'),tag:{t:'회전축',xy:[50,30],at:'left'}},
      {say:'이 직사각형을 회전축 둘레로 <b>한 바퀴</b> 돌리면 어떤 입체가 될까요? 예상해 보세요.',hl:rotShow('face'),task:'sweep'},   /* [T95] 예상 먼저 */
      {say:'회전축 둘레로 <b>한 바퀴</b> 돌려 볼까요? 지나간 자리가 입체로 남아요.',hl:rotShow('',true)},
      {say:'짠! 직사각형이 한 바퀴 돌아 <b>원기둥</b>이 됐어요.',hl:rotShow('')},
      {say:'평면도형을 한 직선 둘레로 돌려 만든 입체가 <span class="kw">회전체</span>예요.',hl:rotShow(''),big:true},   /* [T97] 이목 집중은 짧은 한 줄로 */
      {say:'이번엔 <b>직각삼각형</b>을 돌려요. 꼭대기가 뾰족한 <b>원뿔</b>이 돼요.',fig:()=>rotSweepFig('tri')},
      {say:'직각이 두 개인 <b>사다리꼴</b>을 돌리면? 위아래 원의 크기가 다른 <b>원뿔대</b>!',fig:()=>rotSweepFig('trap')},
      {say:'<b>반원</b>을 지름 둘레로 돌리면 공 모양 <b>구</b>가 돼요. 반구가 아니라 온전한 구예요!',fig:()=>rotSweepFig('semi',{pad:0.36})}
    ]},
    {lv:1,cap:'장면 ② 무엇을 축으로 돌렸을까?',svg:()=>rotSweepFig('tri',{start:TAU,auto:false}),
      play:HG_PICK({key:'gen',at:1,predict:true,choices:['기울어진 변','바닥 변','회전축에 붙은 변'],goal:'어느 변이 돌면서 옆면을 만들지 예상해 보세요',ans:'기울어진 변',ok:'예상이 맞았어요. 돌려서 확인해 봐요.',no:'이제 돌려서 확인해 봐요.'}),beats:[
      {say:'원뿔을 만든 직각삼각형을 다시 볼까요? 가운데 기준 직선이 <span class="kw">회전축</span>이에요.',hl:rotShow('axis')},
      {say:'삼각형의 세 변 중에서 돌면서 원뿔의 <b>옆면</b>을 만드는 변은 어느 것일까요?',hl:rotShow('axis'),task:'gen'},   /* [T97] 예상 먼저 */
      {say:'삼각형의 기울어진 변이 돌면서 <b>옆면</b>을 만들어요. 이 선분을 <span class="kw">모선</span>이라고 해요.',fig:()=>rotSweepFig('tri',{show:'gen',dur:3200})},
      {say:'옆면 어디에나 모선을 그을 수 있어요. 모선은 모두 길이가 같아요.',hl:rotShow('genAll')},
      {say:'원기둥은 세로 변이 돌아서 옆면이 돼요. 원기둥의 모선은 축과 나란해요.',fig:()=>rotSweepFig('rect',{show:'gen',dur:3200})}
    ]},
    {lv:1,cap:'장면 ③ 원뿔을 평행하게 자르면?',svg:()=>rotCutFig(),
      play:HG_PICK({key:'cut',at:1,predict:true,choices:['원','삼각형','사각형'],goal:'잘린 자리 모양을 예상해 보세요',ans:'원',ok:'예상이 맞았어요. 확인해 봐요.',no:'이제 잘린 자리를 확인해 봐요.'}),beats:[
      {say:'원뿔을 <b>밑면에 평행한 평면</b>으로 잘라 볼게요. 평면이 내려와요.',hl:rotCutGo('plane')},
      {say:'평면이 지나간 자리(단면)는 어떤 모양일까요?',hl:rotCutGo('plane'),task:'cut'},   /* [T97] 예상 먼저 */
      {say:'잘린 자리(단면)는 <b>원</b>이에요. 밑면보다 작은 원이죠.',hl:rotCutGo('plane')},
      {say:'위쪽 작은 원뿔을 들어 올리면, 아래에 남은 입체가 <span class="kw">원뿔대</span>예요. 두 밑면은 평행하지만 크기가 달라요.',hl:rotCutGo('lift')}
    ],ask:{q:'원뿔을 밑면에 평행한 평면으로 자를 때 생기는 입체 중 원뿔이 아닌 쪽은?',choices:['원뿔대','각뿔대','원기둥','구'],ans:'원뿔대',hint:'원뿔을 자르면 위쪽은 작은 원뿔, 아래쪽은 위아래 원의 크기가 다른 입체가 남아요.',ok:'맞아요. 위아래 원의 크기가 다른 원뿔대예요.'}},
    {lv:1,cap:'장면 ④ 돌려도 모양이 그대로일까?',svg:()=>({items:[{mesh:SOLIDS.cyl.mk(),cap:'원기둥',hl:rotSpin,after:(ctx,vw)=>afterAxis(ctx,vw,1.8)},{mesh:TYPE.prism.mk(6),cap:'육각기둥',hl:rotSpin,after:(ctx,vw)=>afterAxis(ctx,vw,1.7)}]}),
      play:HG_PICK({key:'spin',at:0,goal:'돌아도 모양이 그대로인 입체를 눌러 보세요',ans:0,ok:'맞아요! 원기둥은 돌아도 그대로예요.',no:'그 입체는 모서리가 왔다 갔다 해요. 다른 쪽을 눌러 봐요.'}),beats:[
      {say:'두 입체가 가운데 축 둘레로 돌고 있어요. 돌아도 모양이 <b>그대로</b>인 것은 어느 쪽일까요?',task:'spin'},   /* [T95] 보고 직접 고르기 */
      {say:'원기둥은 돌려도 모양이 그대로예요. 한 바퀴 돌려 만든 <b>회전체</b>라서 그래요.',tag:{t:'회전체',on:'.ct-3d-item:nth-child(1) .ct-3d-stage',at:'top',dy:42}},
      {say:'육각기둥은 모서리가 왔다 갔다 하며 모양이 바뀌어요. 면이 모두 평평한 다각형인 <b>다면체</b>이고, 회전체가 아니에요.',tag:{t:'다면체',on:'.ct-3d-item:nth-child(2) .ct-3d-stage',at:'top',dy:42}}
    ]},
    {lv:1,cap:'장면 ⑤ 축에서 떨어진 도형을 돌리면',svg:()=>rotSweepFig('gap',{auto:false}),
      play:HG_PICK({key:'gap',at:1,predict:true,choices:['가운데가 뚫린 원기둥','꽉 찬 원기둥','원뿔'],goal:'한 바퀴 돌리면 무엇이 될지 예상해 보세요',ans:'가운데가 뚫린 원기둥',ok:'예상이 맞았어요. 돌려서 확인해 봐요.',no:'이제 돌려서 확인해 봐요.'}),beats:[
      {say:'이번엔 직사각형이 회전축에서 <b>떨어져</b> 있어요.',hl:rotShow('face')},
      {say:'이 직사각형을 한 바퀴 돌리면 어떤 입체가 될까요?',hl:rotShow('face'),task:'gap'},   /* [T97] 예상 먼저 */
      {say:'한 바퀴 돌리면… 가운데에 <b>구멍</b>이 뚫린 원기둥이 돼요. 축과 도형 사이 빈틈이 구멍이 돼요.',hl:rotShow('',true)}
    ]}
  ],
  owlSummary:['평면도형을 회전축 둘레로 한 바퀴 → 직사각형 원기둥 / 직각삼각형 원뿔 / 사다리꼴 원뿔대 / 반원 구','옆면을 만드는 선분이 모선, 기준 직선이 회전축','원뿔을 밑면에 평행하게 자르면 원뿔대(두 밑면 평행 ○, 합동 ✕)','회전축에서 떨어진 도형을 돌리면 가운데 구멍이 뚫려요'],
  schemaRapid:{n:12,kinds:12,tab:'A. 회전체 구별하기',title:'회전체일까? 돌리면 무엇이 될까?',choices:ROT_OX,check:[7,10],
    order:rnd=>{const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
      return[...sh([sh([0,1]),sh([2,3]),sh([4,5])]).flat(),...sh([6,7]),...sh([8,9,10]),11]},
    make:rotRapid},
  t1Check:[
    {id:'t1rtq3',kind:'rtq3',q:'"원뿔대의 두 밑면은 서로 합동이다." 맞나요?',fig:()=>figRotSolid3D('frust',{hl:'baseAsk',axis:false}),choices:['아니요','맞아요'],ans:'아니요',hint:'위쪽 원이 아래쪽 원보다 작아요.',why:'맞아요! 원뿔대의 두 밑면은 크기가 달라 합동이 아니에요.'}
  ],
  schemaQs:[
    {id:'rtq1',q:'다음 중 <b>회전체</b>가 맞는지 고르세요: 원기둥 vs 사각기둥',fig:()=>({items:[{mesh:SOLIDS.cyl.mk(),cap:'원기둥'},{mesh:SOLIDS.cube.mk(),cap:'사각기둥'}]}),choices:['원기둥만 회전체','사각기둥만 회전체','둘 다 회전체'],ans:'원기둥만 회전체',hint:'평면도형 하나를 축 둘레로 돌려서 만들 수 있는 입체인지 생각해 봐요.',why:'맞아요! 원기둥·원뿔·원뿔대·구만 회전체예요.'},
    {id:'rtq2',q:'직각이 있는 사다리꼴을 직각이 두 개 붙은 변 둘레로 돌리면 무엇이 되나요?',fig:()=>planeRotSVG('trap'),choices:['원뿔대','원뿔','원기둥'],ans:'원뿔대',hint:'윗변과 아랫변 반지름 길이가 달라요.',why:'맞아요! 위아래 원 크기가 다른 원뿔대가 돼요.'},
    {id:'rtq3',q:'"원뿔대의 두 밑면은 서로 합동이다." 맞나요?',fig:()=>figRotSolid3D('frust',{hl:'baseAsk',axis:false}),choices:['아니요','맞아요'],ans:'아니요',hint:'위쪽 원이 아래쪽 원보다 작아요.',why:'아니에요! 원뿔대의 두 밑면은 크기가 달라 합동이 아니에요.'}
  ],
  firstGuide:[
    {id:'rtfg1',tyNo:2,title:'평면도형 돌려 회전체 찾기',problem:'가로 4 cm, 세로 6 cm인 <b>직사각형</b>을 세로를 축으로 1회전 시킬 때 생기는 회전체의 <b>밑면의 지름</b>을 구하시오.',fig:()=>planeRotSVG('rect',{r:4,h:6}),
       wantChips:['밑면의 지름','밑면의 반지름','회전체의 높이'],wantAns:'밑면의 지름',wantMark:'<b>밑면의 지름</b>',wantHl:[],
       givenChips:[{k:'a',t:'가로 4 cm',ok:true},{k:'b',t:'세로를 축으로 1회전',ok:true},{k:'t',t:'세로 6 cm',ok:false}],
       teacherEq:'세로를 축으로 돌리면 원기둥 → 축에서 떨어진 가로 4 cm = 밑면의 <b>반지름</b> → 지름 = 반지름 × 2',pairQ:'가로 4 cm는 원기둥 밑면에서 무엇이 되나요?',pairChoices:['밑면의 지름','밑면의 반지름','원기둥의 높이','밑면의 둘레'],pairAns:'밑면의 반지름',
       calcPrompt:'밑면의 지름 = 4 × 2 = ? (cm)',calcAns:8,calcTopic:'mul',calcExplain:'축에서 4 cm 떨어진 점이 돌면 반지름 4 cm인 원이 돼요. 반지름 4 cm → 지름 <b>8 cm</b>예요.'},
    {id:'rtfg2',tyNo:3,title:'돌리기 전 평면도형 찾기',problem:'밑면의 지름이 <b>10 cm</b>인 원뿔을 만들려고 직각삼각형을 1회전 시킨다. 이 직각삼각형의 밑변의 길이를 구하시오.',fig:()=>figRotSolid3D('cone',{dLab:'10 cm'}),
      wantChips:['직각삼각형의 밑변의 길이','모선의 길이','원뿔의 높이'],wantAns:'직각삼각형의 밑변의 길이',wantHl:[],
      givenChips:[{k:'a',t:'밑면의 지름이 10 cm',mark:'밑면의 지름이 <b>10 cm</b>',ok:true},{k:'b',t:'직각삼각형을 1회전',ok:true},{k:'t',t:'밑면의 반지름이 10 cm',ok:false}],
      teacherEq:'돌리기 전 밑변 = 원뿔의 반지름 = 10 ÷ 2',pairQ:'원뿔을 축으로 자른 것의 절반이 돌리기 전 도형이죠. 왜 ÷ 2를 하나요?',pairChoices:['지름이 양쪽 반지름 2개를 합친 거라서','높이가 2배라서'],pairAns:'지름이 양쪽 반지름 2개를 합친 거라서',
      calcPrompt:'10 ÷ 2 = ? (cm)',calcAns:5,calcTopic:'div',calcExplain:'지름 10 ÷ 2 = 반지름 <b>5 cm</b>예요.'},
    {id:'rtfg3',tyNo:1,title:'구멍 뚫린 회전체의 반지름 구하기',problem:'회전축에서 <b>2 cm</b> 떨어진 폭 <b>3 cm</b>인 직사각형을 1회전 시킬 때 생기는 회전체에서 바깥쪽 밑면의 반지름을 구하시오.',fig:()=>planeRotSVG('gapRect',{gap:2,w:3,h:6}),
      wantChips:['바깥쪽 밑면의 반지름','안쪽 밑면의 반지름','회전체의 높이'],wantAns:'바깥쪽 밑면의 반지름',wantHl:[],
      givenChips:[{k:'a',t:'회전축에서 2 cm 떨어짐',mark:'회전축에서 <b>2 cm</b> 떨어진',ok:true},{k:'b',t:'폭 3 cm',mark:'폭 <b>3 cm</b>',ok:true},{k:'t',t:'높이 6 cm',ok:false}],
      teacherEq:'바깥 반지름 = 축에서의 빈틈 2 + 폭 3',pairQ:'안쪽 구멍이 뚫린 원기둥에서 바깥 반지름은 어떻게 구하나요?',pairChoices:['빈틈 + 도형 폭','도형 폭 − 빈틈'],pairAns:'빈틈 + 도형 폭',
      calcPrompt:'2 + 3 = ? (cm)',calcAns:5,calcTopic:'add',calcExplain:'2 + 3 = <b>5 cm</b>예요.'}
  ],
  stratRows:[
    ['다면체 vs 회전체','굽은 면','직육면체·삼각뿔 ✕ / 원기둥·원뿔·원뿔대·구 ○'],
    ['회전 결과 찾기','돌린 끝점 궤적','축에 닿은 변은 중심, 바깥 꼭짓점은 원 테두리를 그려요'],
    ['돌리기 전 도형','반쪽 보기','원뿔→직각삼각형, 원뿔대→사다리꼴, 구→반원']
  ],
  worked:{
    1:{no:1,nm:'회전체 가려내기',prob:'다면체와 회전체를 구별하시오.',fig:()=>({items:[{mesh:SOLIDS.cyl.mk(),cap:'원기둥'},{mesh:SOLIDS.cube.mk(),cap:'정육면체'}]}),steps:[{t:'① 다각형 면만 있는지 보기',hl:[],body:'각기둥·각뿔·정다면체는 다면체(회전체 ✕)'},{t:'② 굽은 면 확인',hl:[],body:'원기둥·원뿔·원뿔대·구가 회전체예요.'},{t:'③ 구의 특징',hl:[],body:'구는 회전축이 무수히 많아요.'}],pitfall:'⚠️ 정다면체는 어느 것도 회전체가 아니에요!'},
    2:{no:2,nm:'회전체 만들기',prob:'평면도형을 직선 l 둘레로 1회전 시킨 결과 찾기',fig:()=>planeRotSVG('tri'),steps:[{t:'① 위아래 끝 모양',hl:[],body:'뾰족하면 원뿔, 똑같으면 원기둥, 다르면 원뿔대'},{t:'② 축과 떨어졌는지',hl:[],body:'떨어져 있으면 가운데 구멍이 뚫려요.'},{t:'③ 이름 결정',hl:[],body:'반원을 돌리면 반구가 아니라 온전한 구!'}],pitfall:'⚠️ 반원을 1회전 시키면 구가 되지, 반구가 아니에요!'},
    3:{no:3,nm:'돌리기 전 도형 찾기',prob:'회전체를 만들기 전 평면도형',fig:()=>figRotSolid3D('frust',{}),steps:[{t:'① 회전축 긋기',hl:[],body:'가운데 수직 축을 기준으로 반쪽을 봐요.'},{t:'② 반쪽 모양 읽기',hl:[],body:'원기둥→직사각형, 원뿔대→사다리꼴'},{t:'③ 치수는 지름의 반',hl:[],body:'가로 길이는 반지름이에요.'}],pitfall:'⚠️ 원뿔대의 반쪽은 직각이 두 개 있는 사다리꼴이에요!'},
    4:{no:4,nm:'회전체 성질 ○×',prob:'회전체·원뿔대·모선 설명 확인하기',fig:()=>figRotSolid3D('cone',{}),steps:[{t:'① 원뿔대 두 밑면',hl:[],body:'평행 ○, 합동 ✕'},{t:'② 구의 회전축',hl:[],body:'지름이 지나는 무수히 많은 직선 ○'},{t:'③ 모선의 뜻',hl:[],body:'옆면을 만드는 기울어진 선분'}],pitfall:'⚠️ 원뿔대의 두 밑면은 합동이 아니에요!'}
  },
  compoundList:[
    {id:'C1',nm:'종합 ① · 복합 평면도형 1회전 입체 모양 찾기',sub:'직사각형+삼각형을 돌렸을 때 조합 입체와 치수 찾기'},
    {id:'C2',nm:'종합 ② · 축에서 떨어진 도형 회전 치수 구하기',sub:'빈틈 거리와 도형 폭으로 안·바깥 반지름과 지름 계산'}
  ],
  genCompound:{
    C1:seed=>{
      const r=(seed*1664525+1013904223)>>>0,rad=3+(r%5),h1=4+(r>>>3)%5,h2=3+(r>>>6)%4;
      return{id:'C1',combo:[2,3],comboWhy:'① 복합 도형 회전 모양을 파악하고(유형 2) → ② 단면 반쪽의 치수 확인(유형 3)',ptype:'rotation:c1',
        title:`세로 ${h1} cm 위쪽에 높이 ${h2} cm 직각삼각형이 이어 붙은 오각형을 축 둘레로 1회전 시켰어요(반지름 ${rad} cm). 아래는 원기둥, 위는 <b>원뿔</b>일 때 전체 높이와 밑면 <b>지름</b>의 합을 구하시오.`,
        fig:{svg:()=>planeRotSVG('house',{r:rad,h1,h2})},finalQ:'(전체 높이) + (밑면 지름)은 몇 cm인가요?',
        steps:[
          {tag:'1단계 · 전체 높이',q:`아래 원기둥 높이(${h1}) + 위 원뿔 높이(${h2}) = ?`,type:'num',ans:h1+h2,suffix:'cm',hint:`${h1} + ${h2}`},
          {tag:'2단계 · 밑면 지름과 더하기',q:`밑면 지름은 ${2*rad} cm예요. 전체 높이와 지름의 합은?`,type:'num',ans:h1+h2+2*rad,suffix:'cm',hint:`${h1+h2} + ${2*rad}`,ok:`${h1+h2+2*rad} cm`}
        ]};
    },
    C2:seed=>{
      const r=(seed*22695477+1)>>>0,gap=2+(r%3),w=3+(r>>>3)%4,R=gap+w;
      return{id:'C2',combo:[2,4],comboWhy:'① 떨어진 도형 회전체를 살펴보고(유형 2) → ② 원뿔대·구멍 성질 적용(유형 4)',ptype:'rotation:c2',
        title:`회전축 <i>l</i>에서 <b>${gap} cm</b> 떨어져 있는 가로 ${w} cm 직사각형을 1회전 시켰을 때, 가운데 구멍 반지름과 바깥쪽 반지름의 합을 구하시오.`,
        fig:{svg:()=>planeRotSVG('gapRect',{gap,w})},finalQ:'(구멍 반지름) + (바깥 반지름)은 몇 cm인가요?',
        steps:[
          {tag:'1단계 · 바깥 반지름 구하기',q:`축에서 바깥 끝까지 거리 = ${gap} + ${w} = ?`,type:'num',ans:R,suffix:'cm',hint:`${gap} + ${w}`},
          {tag:'2단계 · 두 반지름 더하기',q:`안쪽 구멍 반지름(${gap}) + 바깥 반지름(${R}) = ?`,type:'num',ans:gap+R,suffix:'cm',hint:`${gap} + ${R}`,ok:`${gap+R} cm`}
        ]};
    }
  },
  t3PracticeCids:['C1','C2']
});
})();
