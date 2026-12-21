/* [T78] 차시 conearea2 — 글(내용): 부엉 쌤 장면 말, 문항, 따라 풀기, 대표 예제, 핵심 정리 + 등록(HG_TRACKS.register).
 * 그림·조작·생성기는 lessons/_solid/parts.js · 같은 폴더 parts.js (먼저 불러요). 숫자를 바꾸면 옆 그림(fig) 숫자도 같이 바꿔요.
 */
(()=>{
'use strict';
const {figCone3D,figFrustCone3D}=window.HG_LES._solid;
const {coneNetSVG,playConeRoll}=window.HG_LES.conearea2;

/* ── 9차시 conearea2 · 원뿔의 겉넓이 (T35) ── */
HG_TRACKS.register('conearea2',{
  kind:'proc',
  compoundBridgeNo:3,
  owlScenes:[
    {lv:1,cap:'장면 ① 원뿔 옆면을 굴려 찍으면 어떤 모양일까?',svg:()=>figCone3D(2,null,6,{hl:'all'}),play:playConeRoll,beats:[
      '밑면의 반지름이 2 cm, 모선이 6 cm인 원뿔의 옆면에 물감을 바르고 바닥에 눕혀요. 위에서 내려다본 모습이에요.',
      {say:'원뿔을 끌어서 굴려 보세요. 뾰족한 꼭짓점은 제자리예요. 🎯 빨간 점이 다시 바닥에 닿으면 딱 한 바퀴!',task:'roll'},
      '찍힌 자국은 <b>부채꼴</b>이에요! 부채꼴의 반지름은 바닥에 닿아 있던 <span class="kw">모선</span> 6 cm예요.',
      '부채꼴의 호는 밑면이 한 바퀴 굴러간 길이예요. 그래서 <b>부채꼴의 호 = 밑면의 둘레</b> = 지름 × π = <span class="num">4π cm</span>!',
      {say:'원뿔을 펼치면 밑면 <span class="kw">원 1개</span>와 옆면 <span class="kw">부채꼴 1개</span>예요. 호와 밑면 둘레가 딱 맞닿지요?',exp:'happy'}]},
    {lv:1,cap:'장면 ② 원뿔의 옆넓이는 어떻게 구할까?',say:'원뿔을 펼치면 옆면이 부채꼴! 부채꼴의 호 = 밑면 둘레(<span class="num">지름 × π</span>).<br>따라서 옆넓이 = <span class="num">(호의 반) × (모선)</span> = <span class="num">r × l × π</span>!',svg:()=>coneNetSVG(3,5),
      ask:{q:'밑면 반지름 4 cm, 높이 3 cm, 모선 5 cm인 원뿔의 겉넓이를 구할 때 <b>옆넓이</b>에 쓸 길이는?',choices:['모선 5 cm','높이 3 cm','지름 8 cm'],ans:'모선 5 cm',hint:'전개도를 펼쳤을 때 부채꼴의 반지름이 되는 기울어진 선분이에요!',ok:'맞아요. 겉넓이는 모선 5 cm를 써서 4π × 5 = 20π cm²예요.'}}
  ],
  owlSummary:['원뿔 겉넓이 = 밑넓이(r²π) + 옆넓이','옆면은 부채꼴! 부채꼴 호 = 밑면 둘레','원뿔 옆넓이 = (호의 반) × 모선 = r l π (높이 쓰지 않기!)'],
  schemaQs:[
    {id:'caq1',q:'원뿔의 겉넓이를 구할 때 <b>밑넓이</b>는 몇 번 더할까요?',fig:()=>figCone3D(3,null,5,{hl:'baseAsk',noDims:true}),choices:['1번만','2번 (위아래)'],ans:'1번만',hint:'원뿔은 아래에만 원이 1개 있어요.',why:'맞아요! 기둥만 2번, 뿔은 1번만 더해요.'},
    {id:'caq2',q:'원뿔에서 높이 8 cm, 모선 10 cm일 때 <b>옆넓이</b>를 구하려면 어느 길이를 쓰나요?',fig:()=>figCone3D(6,8,10),choices:['모선 10 cm','높이 8 cm'],ans:'모선 10 cm',hint:'펼친 전개도에서 부채꼴의 반지름은 모선이에요.',why:'맞아요! 겉넓이에는 반드시 모선 길이를 써요.'},
    {id:'caq3',q:'"원뿔 전개도에서 옆면은 삼각형이다." 맞나요?',fig:()=>figCone3D(4,null,8,{hl:'side',noDims:true}),choices:['아니요, 부채꼴이에요','맞아요, 삼각형이에요'],ans:'아니요, 부채꼴이에요',hint:'밑면 원을 감싸는 테두리가 굽은 호예요.',why:'아니에요! 원뿔의 옆면은 부채꼴, 각뿔의 옆면이 삼각형이에요.'}
  ],
  firstGuide:[
    {id:'cafg2',tyNo:1,title:'원뿔 겉넓이',problem:'밑면의 반지름이 <b>4 cm</b>, 모선의 길이가 <b>6 cm</b>인 원뿔의 겉넓이를 구하시오.',fig:hl=>figCone3D(4,null,6,{hl:(hl&&hl.length)?hl:'all'}),
      wantChips:['원뿔의 겉넓이','원뿔의 부피','부채꼴의 중심각'],wantAns:'원뿔의 겉넓이',wantHl:['all'],
      givenChips:[{k:'a',t:'반지름 4 cm',mark:'반지름이 <b>4 cm</b>',ok:true,hl:'base'},{k:'b',t:'모선 6 cm',mark:'모선의 길이가 <b>6 cm</b>',ok:true,hl:'side'},{k:'t',t:'높이 6 cm',ok:false}],
      teacherEq:'밑넓이 16π, 옆면 부채꼴은 가로(호의 반 4π) × 세로(모선 6)<br>→ 16π + (4π × 6)',pairQ:'옆넓이 <b>4π × 6</b>에서 4π는 무엇인가요?',pairChoices:['밑면 둘레(8π)의 반(=호의 반)','지름'],pairAns:'밑면 둘레(8π)의 반(=호의 반)',
      calcPrompt:'16 + 24 = ? (π 앞 숫자)',calcAns:40,calcTopic:'pi',calcExplain:'16π + 24π = <b>40π cm²</b>예요.'},
    {id:'cafg3',tyNo:2,title:'원뿔 전개도 부채꼴 중심각',problem:'밑면의 반지름이 <b>3 cm</b>, 모선의 길이가 <b>9 cm</b>인 원뿔의 전개도에서 옆면인 부채꼴의 중심각의 크기를 구하시오.',fig:()=>coneNetSVG(3,9,{askAng:true}),
      wantChips:['부채꼴의 중심각의 크기','원뿔의 겉넓이','원뿔의 부피'],wantAns:'부채꼴의 중심각의 크기',wantHl:[],
      givenChips:[{k:'a',t:'반지름 3 cm',mark:'반지름이 <b>3 cm</b>',ok:true},{k:'b',t:'모선 9 cm',mark:'모선의 길이가 <b>9 cm</b>',ok:true},{k:'t',t:'높이 9 cm',ok:false}],
      teacherEq:'부채꼴 호 = 밑면 둘레 6π, 큰 원 둘레 18π<br>→ 360° × (6π / 18π) = 360° × (1/3)',pairQ:'비율 <b>6π / 18π</b>를 약분하면 몇 분의 몇인가요?',pairChoices:['1/3','1/2'],pairAns:'1/3',
      calcPrompt:'360 ÷ 3 = ? (°)',calcAns:120,calcTopic:'frac',calcExplain:'360° × 1/3 = <b>120°</b>예요.'}
  ],
  stratRows:[
    ['원뿔 겉넓이','r²π + (호의 반)×모선','호 = 2rπ → 호의 반 = rπ → rπ×모선'],
    ['전개도 중심각','360° × (r / 모선)','밑면 둘레 / 큰 원 둘레 = r / 모선']
  ],
  worked:{
    1:{no:1,nm:'원뿔 겉넓이',prob:'밑면 반지름 r, 모선 l 원뿔 겉넓이',fig:hl=>figCone3D(4,null,6,{hl:(hl&&hl.length)?hl:'all'}),steps:[{t:'① 밑넓이 = r²π',hl:['base'],body:'반둘레 × 반지름'},{t:'② 옆넓이 = (호의 반) × 모선',hl:['side'],body:'rπ × 모선'},{t:'③ 더하기',hl:['all'],body:'두 값의 π 계수 합산'}],pitfall:'⚠️ 높이가 같이 주어지면 옆넓이엔 반드시 "모선"을 써요!'},
    2:{no:2,nm:'원뿔 전개도 중심각',prob:'밑면 반지름 r, 모선 l → 중심각',fig:()=>coneNetSVG(3,9,{askAng:true}),steps:[{t:'① 밑면 둘레',hl:[],body:'2rπ'},{t:'② 모선 원 둘레',hl:[],body:'2lπ'},{t:'③ 360° × 비율',hl:[],body:'360° × (r/l)'}],pitfall:'⚠️ 분모에 반지름이 아니라 "모선"이 들어가야 해요!'},
    3:{no:3,nm:'뿔대의 겉넓이',prob:'원뿔대·사각뿔대의 겉넓이 구하기',fig:hl=>figFrustCone3D(6,3,10,5,{hl:(hl&&hl.length)?hl:'all'}),steps:[{t:'① 위아래 두 밑넓이',hl:['base'],body:'크기가 다른 두 밑면 모두 더하기'},{t:'② 옆넓이',hl:['side'],body:'큰 부채꼴 − 작은 부채꼴 (또는 사다리꼴 4개)'},{t:'③ 합산',hl:['all'],body:'두 밑넓이 + 옆넓이'}],pitfall:'⚠️ 뿔대는 뿔과 달리 밑면이 2개(위+아래)예요!'}
  },
  compoundList:[
    {id:'C1',nm:'복합 ① · 모선과 높이 구별해 원뿔 겉넓이 구하기',sub:'높이와 모선이 함께 나올 때 모선을 골라 겉넓이 계산'},
    {id:'C3',nm:'복합 ③ · 원뿔 n바퀴 굴려 제자리 겉넓이',sub:'큰 원 둘레 = 밑면 둘레 × n으로 모선 찾고 겉넓이 구하기'}
  ],
  genCompound:{
    C1:seed=>{
      const r=(seed*1664525+1013904223)>>>0,specs=[[3,4,5],[6,8,10],[5,12,13]];
      const [rad,h,l]=specs[r%specs.length],B=rad*rad,L=rad*l,S=B+L;
      return{id:'C1',combo:[1,2],comboWhy:'① 높이·모선 중 모선을 골라 옆넓이 계산(유형 1) → ② 전개도 구조 연결(유형 2)',ptype:'conearea2:c1',
        title:`밑면 반지름 <b>${rad} cm</b>, 높이 <b>${h} cm</b>, 모선 <b>${l} cm</b>인 원뿔의 <b>겉넓이</b>를 구하시오.`,
        fig:figCone3D(rad,h,l),finalQ:'원뿔의 겉넓이는 몇 cm²인가요?',
        steps:[
          {tag:'1단계 · 옆넓이에 쓸 길이 고르기',q:'옆면 부채꼴의 반지름이 되는 길이는 높이('+h+')와 모선('+l+') 중 무엇인가요?',type:'num',ans:l,suffix:'cm',hint:'전개도를 펼쳤을 때 부채꼴의 반지름은 모선이에요!'},
          {tag:'2단계 · 밑넓이 + 옆넓이',q:`밑넓이(${B}π) + 옆넓이(${rad}π×${l}=${L}π) = ?`,type:'pi',ans:S,suffix:'cm²',hint:`${B} + ${L}π`,ok:`${S}π cm²`}
        ]};
    },
    C3:seed=>{
      const r=(seed*1103515245+12345)>>>0,rad=2+(r%4),k=2+(r>>>3)%3,l=rad*k,B=rad*rad,L=rad*l,S=B+L;
      return{id:'C3',combo:[2,1],comboWhy:'① 회전 수로 모선의 길이를 먼저 구하고(유형 2) → ② 원뿔 겉넓이 계산(유형 1)',ptype:'conearea2:c3',
        title:`밑면 반지름이 <b>${rad} cm</b>인 원뿔을 평면 위에서 꼭짓점을 고정하고 굴렸더니 딱 <b>${k}바퀴</b> 돌았을 때 제자리로 왔어요. 이 원뿔의 <b>겉넓이</b>를 구하시오.`,
        fig:figCone3D(rad,null,'?',{askL:true}),finalQ:'원뿔의 겉넓이는 몇 cm²인가요?',
        steps:[
          {tag:'1단계 · 모선의 길이 찾기',q:`모선 반지름 큰 원 둘레 = 밑면 둘레 × ${k}이므로 모선 l = ${rad} × ${k} = ?`,type:'num',ans:l,suffix:'cm',hint:`${rad} × ${k}`},
          {tag:'2단계 · 겉넓이 구하기',q:`밑넓이(${B}π) + 옆넓이(${rad}π×${l}=${L}π) = ?`,type:'pi',ans:S,suffix:'cm²',hint:`${B} + ${L}π`,ok:`${S}π cm²`}
        ]};
    }
  },
  t3PracticeCids:['C1','C3'],
  /* [T125] 🌿 유형 1 계단(목표 문제 → 직행 또는 계단, 마지막 칸은 전개도로 구하기). 문제는 lessons/_solid/ladder-area.js */
  ladder:window.HG_LES._solidAreaLadder.conearea2
});
})();
