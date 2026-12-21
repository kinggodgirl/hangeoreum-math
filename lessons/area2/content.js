/* [T78] 차시 area2 — 글(내용): 부엉 쌤 장면 말, 문항, 따라 풀기, 대표 예제, 핵심 정리 + 등록(HG_TRACKS.register).
 * 그림·조작·생성기는 lessons/_solid/parts.js · 같은 폴더 parts.js (먼저 불러요). 숫자를 바꾸면 옆 그림(fig) 숫자도 같이 바꿔요.
 */
(()=>{
'use strict';
const {figCyl3D,r1}=window.HG_LES._solid;
const {playRoll,twoCansSVG}=window.HG_LES.area2;

/* ── 6차시 area2 · 원기둥의 겉넓이 (T35) ── */
HG_TRACKS.register('area2',{
  kind:'proc',
  owlScenes:[
    {lv:1,cap:'장면 ① 원기둥을 펼치면?',svg:()=>figCyl3D(3,5,{hl:'all'}),
      play:HG_PICK({key:'net',at:0,predict:true,choices:['원 2개 + 직사각형 1개','원 1개 + 직사각형 1개','원 2개 + 삼각형 1개'],goal:'원기둥을 펼치면 어떤 도형들이 나올지 예상해 보세요',ans:'원 2개 + 직사각형 1개',ok:'예상이 맞았어요.',no:'돌려 보며 위, 아래, 옆을 하나씩 봐요.'}),beats:[
      {say:'원기둥을 쫙 펼치면 어떤 도형들이 나올까요? 돌려 보고 예상해 보세요.',task:'net'},   /* [T97] 예상 먼저 */
      {say:'원기둥을 펼치면 위아래 <span class="kw">원 2개</span>와 옆면 <span class="kw">직사각형 1개</span>예요. 겉넓이는 이 세 장을 모두 더해요.'}]},
    {lv:1,cap:'장면 ② 옆면을 굴려 찍으면 어떤 모양일까?',svg:()=>figCyl3D(3,5,{hl:'side'}),play:playRoll,beats:[
      '밑면의 반지름이 <span class="num">3 cm</span>, 높이가 <span class="num">5 cm</span>인 원기둥의 옆면에 물감을 바르고 바닥에 굴려 볼게요.',
      {say:'원기둥을 끌어서 굴려 보세요. 🎯 빨간 점이 다시 바닥에 닿으면 딱 한 바퀴예요.',task:'roll'},
      '한 바퀴 찍힌 자국이 바로 옆면을 펼친 모양, <b>직사각형</b>이에요. 세로는 <span class="kw">높이 5 cm</span>, 가로는 한 바퀴 굴린 거리, 곧 <span class="kw">밑면의 둘레</span>예요.',
      {say:'밑면의 둘레 = <span class="num">지름 × π</span> = 6π cm! 그래서 <b>옆넓이 = (밑면의 둘레) × (높이)</b> = 6π × 5 = <span class="num">30π cm²</span>예요.',exp:'happy'}],
      ask:{q:'밑면 반지름 3 cm, 높이 5 cm인 원기둥 전개도에서 옆면 직사각형의 가로는?',choices:['6π cm','3π cm','9π cm'],ans:'6π cm',hint:'옆면의 가로는 밑면 원의 둘레와 같아요. 둘레 = 지름 × π',ok:'맞아요. 가로 = 밑면 원의 둘레 = 6π cm예요.'}},
  ],
  owlSummary:['원기둥 겉넓이 = (밑넓이) × 2 + (옆넓이)','밑넓이 = 반둘레 × 반지름(r²π), 옆면 직사각형의 가로 = 밑면의 둘레(지름 × π)'],
  schemaQs:[
    {id:'arq2',q:'원기둥 전개도에서 옆면 직사각형의 가로는 무엇과 같나요?',fig:()=>figCyl3D(3,5,{hl:'baseEdge',noDims:true}),choices:['밑면의 둘레 (지름 × π)','밑면의 반지름','밑면의 넓이'],ans:'밑면의 둘레 (지름 × π)',hint:'밑면 원을 한 바퀴 감싸던 종이를 쫙 펼쳤어요.',why:'맞아요! 원기둥 옆넓이의 가로는 지름 × π예요.'},
    {id:'arq4',q:'원기둥의 겉넓이를 구할 때 <b>밑넓이</b>는 몇 번 더해야 하나요?',fig:()=>figCyl3D(3,5,{hl:'baseAsk',noDims:true}),choices:['2번 (위아래)','1번만'],ans:'2번 (위아래)',hint:'원기둥은 위와 아래에 똑같은 원이 있어요.',why:'맞아요! 기둥은 밑면이 2개라 밑넓이를 2번 더해요.'},
    {id:'arq6',q:'원기둥의 옆넓이를 구할 때 직사각형의 <b>세로</b>는 무엇인가요?',fig:()=>figCyl3D(3,5,{hl:'all',noDims:true}),choices:['원기둥의 높이','밑면의 반지름','밑면의 둘레'],ans:'원기둥의 높이',hint:'옆면을 펴면 위아래 길이는 그대로예요.',why:'맞아요! 옆넓이 = (밑면의 둘레) × (높이)예요.'}
  ],
  firstGuide:[
    {id:'afg2',tyNo:1,title:'원기둥 겉넓이',problem:'밑면의 반지름이 <b>3 cm</b>, 높이가 <b>5 cm</b>인 원기둥의 겉넓이를 구하시오.',fig:hl=>figCyl3D(3,5,{hl:(hl&&hl.length)?hl:'all'}),
      wantChips:['원기둥의 겉넓이','원기둥의 부피','밑면의 둘레'],wantAns:'원기둥의 겉넓이',wantHl:['all'],
      givenChips:[{k:'a',t:'반지름 3 cm',mark:'반지름이 <b>3 cm</b>',ok:true,hl:'base1'},{k:'b',t:'높이 5 cm',mark:'높이가 <b>5 cm</b>',ok:true,hl:'side'},{k:'t',t:'지름 3 cm',ok:false}],
      teacherEq:'밑넓이 9π가 2개, 옆면은 한 장으로 펴면 가로 6π(밑면 둘레) × 세로 5<br>→ (9π × 2) + (6π × 5)',pairQ:'옆넓이 <b>6π × 5</b>에서 6π는 어떻게 나왔나요?',pairChoices:['지름(3×2) × π = 밑면 둘레','반지름 × 5'],pairAns:'지름(3×2) × π = 밑면 둘레',
      calcPrompt:'18 + 30 = ? (π 앞 숫자)',calcAns:48,calcTopic:'pi',calcExplain:'18π + 30π = <b>48π cm²</b>예요.'},
  ],
  stratRows:[
    ['원기둥 겉넓이','r²π×2 + (지름×π)×h','반지름 → 지름×2 → 둘레×π → 옆넓이']
  ],
  worked:{
    1:{no:1,nm:'원기둥의 겉넓이',prob:'반지름 r, 높이 h인 원기둥 겉넓이',fig:hl=>figCyl3D(3,5,{hl:(hl&&hl.length)?hl:'all'}),steps:[{t:'① 밑넓이 = 반둘레 × 반지름',hl:['base'],body:'rπ × r = r²π (위아래 × 2)'},{t:'② 옆넓이 가로 = 지름 × π',hl:['side'],body:'2rπ × 높이'},{t:'③ 더하기',hl:['all'],body:'π끼리 계수를 더해요.'}],pitfall:'⚠️ 2πr²+2πrh 암기보다 전개도(밑 2개+큰 직사각형)로 풀어요!'}
  },
  compoundList:[
    {id:'C2',nm:'복합 ② · 옆넓이로 원기둥 높이 거꾸로 구하기',sub:'옆면 가로(밑면 둘레)를 먼저 구하고 옆넓이 ÷ 가로'},
    {id:'C1',nm:'복합 ① · 같은 부피 두 원기둥 캔 재료(겉넓이) 비교',sub:'지름을 반지름으로 바꿔 두 캔의 겉넓이를 각각 구해 차이 비교'}
  ],
  genCompound:{
    C2:seed=>{
      const r0=(seed*2654435761+3)>>>0,rad=[2,3,4,5][r0%4],h=[3,4,5,6][(r0>>>4)%4],circ=2*rad,side=circ*h;
      return{id:'C2',combo:[1,1],comboWhy:'① 옆면 직사각형의 가로 = 밑면의 둘레를 구하고 → ② 옆넓이 ÷ 가로로 높이 구하기(유형 1)',ptype:'area2:c2',
        title:`밑면의 반지름이 <b>${rad} cm</b>인 원기둥의 옆넓이가 <b>${side}π cm²</b>일 때, 이 원기둥의 높이를 구하시오.`,
        fig:figCyl3D(rad,'?'),finalQ:'원기둥의 높이는 몇 cm인가요?',
        steps:[
          {tag:'1단계 · 옆면의 가로 = 밑면의 둘레',q:`밑면의 둘레(지름 × π)는 몇 π cm인가요? (π 앞 숫자)`,type:'num',ans:circ,hint:'지름 = 반지름 × 2예요.'},
          {tag:'2단계 · 높이 = 옆넓이 ÷ 가로',q:`${side}π ÷ ${circ}π = ?`,type:'num',ans:h,suffix:'cm',hint:`${side} ÷ ${circ}`,ok:`높이는 ${h} cm예요.`}
        ]};
    },
    C1:seed=>{
      const r=(seed*1664525+1013904223)>>>0;
      const specs=[{d1:6,h1:24,d2:12,h2:6},{d1:4,h1:16,d2:8,h2:4},{d1:6,h1:16,d2:12,h2:4}];
      const sp=specs[r%specs.length],r1=sp.d1/2,r2=sp.d2/2,s1=2*r1*r1+sp.d1*sp.h1,s2=2*r2*r2+sp.d2*sp.h2,diff=Math.abs(s1-s2);
      return{id:'C1',combo:[1,1],comboWhy:'① 지름으로 원기둥 두 캔의 겉넓이를 각각 구하고(유형 1) → ② 두 넓이 차이 계산(유형 1)',ptype:'area2:c1',
        title:`부피가 같은 두 원기둥 캔 A(지름 ${sp.d1} cm, 높이 ${sp.h1} cm)와 B(지름 ${sp.d2} cm, 높이 ${sp.h2} cm)의 <b>겉넓이의 차</b>를 구하시오.`,
        fig:{svg:()=>twoCansSVG(sp.d1,sp.h1,sp.d2,sp.h2)},finalQ:'두 캔의 겉넓이의 차는 몇 cm²인가요?',
        steps:[
          {tag:'1단계 · 캔 A 겉넓이 (반지름 '+r1+')',q:`캔 A 겉넓이 = (${r1*r1}π×2) + (${sp.d1}π×${sp.h1}) = ?`,type:'pi',ans:s1,suffix:'cm²',hint:`${2*r1*r1} + ${sp.d1*sp.h1}π`},
          {tag:'2단계 · 캔 B 겉넓이',q:`캔 B(반지름 ${r2}) 겉넓이 = (${r2*r2}π×2) + (${sp.d2}π×${sp.h2}) = ?`,type:'pi',ans:s2,suffix:'cm²',hint:`${2*r2*r2} + ${sp.d2*sp.h2}π`},
          {tag:'3단계 · 두 겉넓이의 차',q:`|${s1}π − ${s2}π| = ?`,type:'pi',ans:diff,suffix:'cm²',hint:`큰 쪽에서 작은 쪽 빼기`,ok:`넓이 차는 ${diff}π cm²예요 (B가 재료가 적게 들어요!).`}
        ]};
    }
  },
  t3PracticeCids:['C1','C2'],
  /* [T125] 🌿 유형 1 계단(목표 문제 → 직행 또는 계단, 마지막 칸은 전개도로 구하기). 문제는 lessons/_solid/ladder-area.js */
  ladder:window.HG_LES._solidAreaLadder.area2
});
})();
