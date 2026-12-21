/* [T78] 차시 conearea — 글(내용): 부엉 쌤 장면 말, 문항, 따라 풀기, 대표 예제, 핵심 정리 + 등록(HG_TRACKS.register).
 * 그림·조작·생성기는 lessons/_solid/parts.js · 같은 폴더 parts.js (먼저 불러요). 숫자를 바꾸면 옆 그림(fig) 숫자도 같이 바꿔요.
 */
(()=>{
'use strict';
const {figPyr3D}=window.HG_LES._solid;
const {playPyrN,playPyrNet}=window.HG_LES.conearea;

/* ── 8차시 conearea · 각뿔의 겉넓이 (T35: 원뿔은 9차시 conearea2로) ── */
HG_TRACKS.register('conearea',{
  kind:'proc',
  owlScenes:[
    {lv:1,cap:'장면 ① 정사각뿔을 펼치면 면이 몇 개일까?',svg:()=>figPyr3D(4,4,null,5,{hl:'all'}),play:playPyrNet,beats:[
      '밑면이 한 변 4 cm인 정사각형, 옆면이 높이 5 cm인 삼각형으로 된 정사각뿔을 위에서 내려다봤어요.',
      {say:'빨간 점을 끌어 옆면을 바닥까지 펼쳐 보세요.',task:'open'},
      {say:'펼친 전개도에서 면을 하나씩 눌러 세어 보세요. 밑면은 몇 개인가요?',task:'count'},
      '기둥은 밑면이 2개였지만 뿔은 <span class="kw">밑면이 1개뿐</span>! 그래서 <b>(뿔의 겉넓이) = (밑넓이) + (옆넓이)</b>예요.',
      {say:'옆면 삼각형 1개는 4 × 5 ÷ 2 = 10 cm², 4개면 40 cm². 밑넓이 16 cm²를 더하면 겉넓이 56 cm²!',exp:'happy'}]},
    {lv:1,cap:'장면 ② 밑면이 바뀌면 옆면은 몇 개?',svg:()=>figPyr3D(4,4,null,5,{hl:'all'}),play:playPyrN,beats:[
      '이번엔 밑면 모양을 바꿔 볼게요. 펼친 전개도로 보면 세기 쉬워요.',
      {say:'버튼으로 밑면을 삼각형 · 오각형 · 육각형으로 바꿔 보세요. 옆면 삼각형은 몇 개가 되나요?',task:'kinds'},
      '옆면 삼각형의 수 = <span class="kw">밑면의 변의 수</span>! n각뿔은 옆면이 n개, 밑면은 언제나 <b>1개</b>예요.',
      {say:'그래서 각뿔의 겉넓이 = <b>밑넓이 + 옆면 삼각형 n개의 넓이</b>예요.',exp:'happy'}],
      ask:{q:'정사각뿔의 겉넓이를 구하는 바른 식은?',choices:['밑넓이 + 삼각형 넓이 × 4','밑넓이 × 2 + 삼각형 넓이 × 4','밑넓이 + 삼각형 넓이','삼각형 넓이 × 4'],ans:'밑넓이 + 삼각형 넓이 × 4',hint:'뿔은 밑면이 1개, 옆면 삼각형은 4개예요.',ok:'맞아요. 밑넓이 1번 + 옆면 삼각형 4개예요.'}}
  ],
  owlSummary:['뿔 겉넓이 = 밑넓이(1개!) + 옆넓이','정사각뿔 옆넓이 = 삼각형 1개(÷2) × 4'],
  schemaQs:[
    {id:'caq4',q:'정사각뿔의 겉넓이를 구할 때 <b>밑넓이</b>는 몇 번 더할까요?',fig:()=>figPyr3D(4,4,null,5,{hl:'all'}),choices:['1번만','2번 (위아래)'],ans:'1번만',hint:'뿔은 아래에만 밑면이 1개 있어요.',why:'맞아요! 기둥만 2번, 뿔은 1번만 더해요.'},
    {id:'caq5',q:'정사각뿔의 옆면은 어떤 도형이 몇 개 있나요?',fig:()=>figPyr3D(4,4,null,5,{hl:'all'}),choices:['삼각형 4개','사각형 4개'],ans:'삼각형 4개',hint:'꼭짓점에서 밑면의 네 변으로 면이 내려와요.',why:'맞아요! 밑면의 변 4개마다 삼각형이 하나씩 있어요.'},
    {id:'caq6',q:'옆면 삼각형 1개의 넓이는 (밑변) × (높이)에 무엇을 더 해야 하나요?',fig:()=>figPyr3D(4,4,null,5,{hl:'all'}),choices:['÷ 2','× 2'],ans:'÷ 2',hint:'밑변과 높이가 같은 직사각형과 넓이를 비교해 봐요.',why:'맞아요! 삼각형 넓이는 ÷ 2를 꼭 해요.'}
  ],
  firstGuide:[
    {id:'cafg1',tyNo:1,title:'정사각뿔 겉넓이',problem:'밑면이 한 변의 길이가 <b>4 cm</b>인 정사각형이고, 옆면인 삼각형의 높이가 <b>5 cm</b>인 정사각뿔의 겉넓이를 구하시오.',fig:hl=>figPyr3D(4,4,null,5,{hl:(hl&&hl.length)?hl:'all'}),
      wantChips:['정사각뿔의 겉넓이','정사각뿔의 부피','밑넓이'],wantAns:'정사각뿔의 겉넓이',wantHl:['all'],
      givenChips:[{k:'a',t:'밑면의 한 변 4 cm',mark:'한 변의 길이가 <b>4 cm</b>',ok:true,hl:'base'},{k:'b',t:'옆면 삼각형의 높이 5 cm',mark:'삼각형의 높이가 <b>5 cm</b>',ok:true,hl:'side'},{k:'t',t:'정사각뿔의 높이 5 cm',ok:false}],
      teacherEq:'밑넓이 4 × 4 = 16, 옆면 삼각형 하나 4 × 5 ÷ 2 = 10<br>→ 16 + (10 × 4)',pairQ:'삼각형 10에 왜 <b>4</b>를 곱하고, 밑넓이 16은 1번만 더하나요?',pairChoices:['사각뿔은 옆면 4개, 밑면 1개니까','정육면체라서'],pairAns:'사각뿔은 옆면 4개, 밑면 1개니까',
      calcPrompt:'16 + 40 = ? (cm²)',calcAns:56,calcTopic:'surf',calcExplain:'16 + 40 = <b>56 cm²</b>예요.'},
  ],
  stratRows:[
    ['정사각뿔 겉넓이','밑 1개 + 삼각형 × 4','삼각형 넓이 ÷ 2 빼먹지 않기']
  ],
  worked:{
    1:{no:1,nm:'정사각뿔 겉넓이',prob:'정사각뿔 겉넓이 구하기',fig:hl=>figPyr3D(4,4,null,5,{hl:(hl&&hl.length)?hl:'all'}),steps:[{t:'① 밑넓이 (1개)',hl:['base'],body:'한 변 × 한 변'},{t:'② 삼각형 × 4',hl:['side'],body:'(밑변 × 옆면 높이 ÷ 2) × 4'},{t:'③ 더하기',hl:['all'],body:'밑넓이 + 옆넓이'}],pitfall:'⚠️ 삼각형 ÷ 2와 밑면 1개를 헷갈리지 마세요!'}
  },
  compoundList:[
    {id:'C3',nm:'복합 ② · 밑면 없는 정사각뿔 텐트의 천 넓이',sub:'밑넓이는 빼고 옆면 삼각형 4개만 더하기'},
    {id:'C2',nm:'복합 ② · 정사각뿔 겉넓이로 옆면 높이 거꾸로 구하기',sub:'겉넓이에서 밑넓이를 빼고 삼각형 높이 구하기'}
  ],
  genCompound:{
    C3:seed=>{
      const r0=(seed*2654435761+5)>>>0,a=[4,6,8][r0%3],sh=[5,6,7,9][(r0>>>4)%4],tri=a*sh/2,ans=tri*4;
      return{id:'C3',combo:[1,1],comboWhy:'① 옆면 삼각형 1개 넓이를 구하고 → ② 4개를 더하되 밑넓이는 넣지 않기(유형 1)',ptype:'conearea:c3',
        title:`밑면이 한 변 <b>${a} m</b>인 정사각형이고 옆면 삼각형의 높이가 <b>${sh} m</b>인 정사각뿔 모양 텐트를 만들어요. 바닥 없이 옆면만 천으로 만들 때 필요한 천의 넓이를 구하시오.`,
        fig:figPyr3D(a,a,null,sh,{hl:'all'}),finalQ:'필요한 천의 넓이는 몇 m²인가요?',
        steps:[
          {tag:'1단계 · 옆면 삼각형 1개',q:`${a} × ${sh} ÷ 2 = ?`,type:'num',ans:tri,suffix:'m²',hint:'삼각형은 ÷ 2'},
          {tag:'2단계 · 삼각형 4개 (바닥 없음)',q:`${tri} × 4 = ?`,type:'num',ans,suffix:'m²',hint:`${tri} × 4`,ok:`천은 ${ans} m²가 필요해요.`}
        ]};
    },
    C2:seed=>{
      const r=(seed*22695477+1)>>>0,a=[6,8,10][r%3],sh=4+(r>>>3)%5,validSh=(a*sh)%2===0?sh:sh+1;
      const B=a*a,S=B+4*(a*validSh/2),side=S-B;
      return{id:'C2',combo:[1,1],comboWhy:'① 정사각뿔 전체 겉넓이에서 밑넓이를 빼고(유형 1) → ② 방정식으로 높이 거꾸로 구하기(유형 4)',ptype:'conearea:c2',
        title:`밑면 한 변이 <b>${a} cm</b>이고 겉넓이가 <b>${S} cm²</b>인 정사각뿔의 <b>옆면 삼각형 높이 x</b>를 구하시오.`,
        fig:figPyr3D(a,a,null,'x',{askS:true}),finalQ:'옆면 삼각형의 높이 x는 몇 cm인가요?',
        steps:[
          {tag:'1단계 · 옆넓이 구하기',q:`전체 겉넓이(${S}) − 밑넓이(${B}) = ?`,type:'num',ans:side,suffix:'cm²',hint:`${S} − ${B}`},
          {tag:'2단계 · 삼각형 높이 x 구하기',q:`삼각형 1개 넓이는 ${side}÷4 = ${side/4} cm²예요. (${a} × x ÷ 2 = ${side/4}) → x는?`,type:'num',ans:validSh,suffix:'cm',hint:`(${side/4} × 2) ÷ ${a}`,ok:`x = ${validSh} cm`}
        ]};
    }
  },
  t3PracticeCids:['C2','C3'],
  /* [T125] 🌿 유형 1 계단(목표 문제 → 직행 또는 계단, 마지막 칸은 전개도로 구하기). 문제는 lessons/_solid/ladder-area.js */
  ladder:window.HG_LES._solidAreaLadder.conearea
});
})();
