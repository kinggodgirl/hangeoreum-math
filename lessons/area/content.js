/* [T78] 차시 area — 글(내용): 부엉 쌤 장면 말, 문항, 따라 풀기, 대표 예제, 핵심 정리 + 등록(HG_TRACKS.register).
 * 그림·조작·생성기는 lessons/_solid/parts.js · 같은 폴더 parts.js (먼저 불러요). 숫자를 바꾸면 옆 그림(fig) 숫자도 같이 바꿔요.
 */
(()=>{
'use strict';
const {figBox3D,figTriPrism3D}=window.HG_LES._solid;
const {cubeGridSVG,lPrismSVG,playLNotch,playPrismRoll}=window.HG_LES.area;

/* ── 5차시 area · 각기둥의 겉넓이 (T35: 원기둥은 6차시 area2로) ── */
HG_TRACKS.register('area',{
  kind:'proc',
  compoundBridgeNo:2,
  owlScenes:[
    /* [T39] 🌱 첫 부분 '다시 떠올리기'(초등 직육면체의 겉넓이) */
    {lv:1,cap:'장면 ① 다시 떠올리기: 직육면체의 겉넓이는?',svg:()=>figBox3D(4,3,5,{hl:'all'}),
      play:HG_PICK({key:'side',at:1,predict:true,choices:['큰 직사각형 한 장','정사각형 네 장 따로','삼각형'],goal:'옆면 4개를 이어 붙이면 어떤 모양일까요?',ans:'큰 직사각형 한 장',ok:'예상이 맞았어요. 확인해 봐요.',no:'이제 이어 붙여서 확인해 봐요.'}),beats:[
      {say:'초등학교에서 배운 <b>직육면체</b>예요. <b>겉넓이</b>는 겉에 있는 면 <span class="num">6개</span>의 넓이를 모두 더한 거예요.',hl:'all'},
      {say:'위와 아래의 면은 크기가 같아요. 가로 4 × 세로 3 = <span class="num">12 cm²</span>짜리 면이 <span class="kw">2개</span>예요.',task:'side',hl:'base'},
      {say:'둘레를 감싼 면 4개는 옆에 있어요. 이 4개를 이어 붙이면 한 장의 큰 직사각형이 돼요.',hl:'side'},
      {say:'직육면체도 <b>기둥</b>이에요! 위아래 면이 <span class="kw">밑면</span>, 둘레의 면이 <span class="kw">옆면</span>이라서 <b>밑넓이 × 2 + 옆넓이</b>로 구해요.',hl:'all',exp:'happy'}]},
    {lv:1,cap:'장면 ② 옆면을 굴려 찍으면 어떤 모양일까?',svg:()=>figTriPrism3D(3,4,5,5,{hl:'all'}),play:playPrismRoll,beats:[
      '밑면이 세 변 3, 4, 5 cm인 직각삼각형이고 높이가 5 cm인 삼각기둥이에요. 옆면에 물감을 바르고 굴려 볼게요.',
      {say:'삼각기둥을 끌어서 굴려 보세요. 🎯 빨간 옆면이 다시 바닥에 닿으면 한 바퀴!',task:'roll'},
      '찍힌 옆면 3개를 이으면 한 장의 큰 <b>직사각형</b>! 세로는 높이 5 cm, 가로는 4 + 5 + 3 = 12 cm = <span class="kw">밑면의 둘레</span>예요.',
      {say:'그래서 옆넓이 = (밑면의 둘레) × (높이). 기둥의 겉넓이 = <span class="kw">밑넓이 × 2 + 옆넓이</span>예요!',exp:'happy'}],
      ask:{q:'기둥의 겉넓이를 구하는 바른 식은?',choices:['(밑넓이) × 2 + (옆넓이)','(밑넓이) + (옆넓이)','(밑넓이) × (높이)','(옆넓이) × 2'],ans:'(밑넓이) × 2 + (옆넓이)',hint:'기둥은 위아래에 밑면이 2개 있어요.',ok:'맞아요. 밑면 2개와 옆면을 모두 더해요.'}},
    {lv:3,cap:'장면 ③ L자로 잘라 낸 기둥의 겉넓이는?',svg:()=>lPrismSVG(6,5,2,2,4,{hlPerim:true}),play:playLNotch,beats:[
      '가로 6 cm, 세로 5 cm 직사각형에서 모서리를 잘라 낸 L자 밑면이에요. 이 기둥의 옆넓이를 구하려면 밑면의 둘레가 필요해요.',
      {say:'주황 점을 끌어 잘라 낸 크기를 바꿔 보세요. 밑넓이와 둘레는 어떻게 되나요?',task:'free'},
      '넓이는 줄어도 밑면의 둘레는 늘 <b>22 cm</b>! 안쪽 벽(주황)을 바깥으로 밀면 원래 직사각형의 테두리(회색 점선)와 딱 맞아요.',
      {say:'그래서 옆넓이 = 22 × (높이). 둘레를 셀 때 <span class="warn">잘라 낸 자리의 변을 빠뜨리지 않아요</span>!',exp:'warn'}]}
  ],
  owlSummary:['기둥 겉넓이 = (밑넓이) × 2 + (밑면의 둘레) × (높이)','삼각기둥: 삼각형 넓이 ÷ 2, 둘레는 세 변 모두 더하기'],
  schemaQs:[
    {id:'arq1',q:'삼각기둥의 겉넓이를 구할 때 <b>밑넓이</b>는 몇 번 더해야 하나요?',fig:()=>figTriPrism3D(3,4,5,5,{hl:'baseAsk',noDims:true}),choices:['2번 (위 · 아래)','1번만','3번'],ans:'2번 (위 · 아래)',hint:'기둥은 위와 아래에 합동인 밑면이 2개 있어요.',why:'맞아요! 기둥 겉넓이는 항상 밑넓이 × 2 + 옆넓이예요.'},
    {id:'arq3',q:'직육면체 모서리에서 작은 직육면체를 직각으로 잘라 내면 밑면의 <b>둘레</b>는 어떻게 될까요?',fig:()=>lPrismSVG(6,5,2,2,4,{noLabels:true}),choices:['원래와 똑같아요','반으로 줄어요','2배가 돼요'],ans:'원래와 똑같아요',hint:'파인 안쪽 가로·세로 변을 바깥으로 밀어 맞춰 보세요.',why:'맞아요! 모서리를 직각으로 파면 둘레가 그대로 유지돼요.'},
    {id:'arq5',q:'각기둥의 옆면을 한 장으로 펴면 직사각형의 <b>가로</b>는 무엇과 같나요?',fig:()=>figTriPrism3D(3,4,5,5,{hl:'all'}),choices:['밑면의 둘레','밑면의 넓이','높이'],ans:'밑면의 둘레',hint:'옆면이 밑면 테두리를 한 바퀴 감싸고 있어요.',why:'맞아요! 옆넓이 = (밑면의 둘레) × (높이)예요.'}
  ],
  firstGuide:[
    {id:'afg1',tyNo:1,title:'직육면체의 겉넓이',problem:'밑면이 가로 <b>4 cm</b>, 세로 <b>3 cm</b>이고 높이가 <b>5 cm</b>인 직육면체의 겉넓이를 구하시오.',fig:hl=>figBox3D(4,3,5,{hl:(hl&&hl.length)?hl:'all'}),
      wantChips:['직육면체의 겉넓이','직육면체의 부피','밑면의 둘레'],wantAns:'직육면체의 겉넓이',wantHl:['all'],
      givenChips:[{k:'a',t:'가로 4 cm',mark:'가로 <b>4 cm</b>',ok:true,hl:'base1'},{k:'b',t:'세로 3 cm',mark:'세로 <b>3 cm</b>',ok:true,hl:'baseEdge'},{k:'c',t:'높이 5 cm',mark:'높이가 <b>5 cm</b>',ok:true,hl:'side'},{k:'t',t:'반지름 4 cm',ok:false}],
      teacherEq:'밑넓이 4 × 3 = 12, 옆면은 한 장으로 펴면 가로 14(밑면 둘레) × 세로 5<br>→ 12 × 2 + 14 × 5',pairQ:'옆넓이 식 <b>14 × 5</b>에서 14는 무엇인가요?',pairChoices:['밑면의 둘레 (4+3+4+3)','밑면의 넓이'],pairAns:'밑면의 둘레 (4+3+4+3)',
      calcPrompt:'24 + 70 = ? (cm²)',calcAns:94,calcTopic:'surf',calcExplain:'24 + 70 = <b>94 cm²</b>예요.'},
    {id:'afg3',tyNo:2,title:'L자 기둥 겉넓이',problem:'가로 <b>6 cm</b>, 세로 <b>5 cm</b>인 직사각형의 한 귀퉁이에서 한 변이 <b>2 cm</b>인 정사각형을 잘라 낸 모양이 밑면이고 높이가 <b>4 cm</b>인 기둥의 겉넓이를 구하시오.',fig:()=>lPrismSVG(6,5,2,2,4),
      wantChips:['기둥의 겉넓이','기둥의 부피','밑넓이'],wantAns:'기둥의 겉넓이',wantHl:[],
      givenChips:[{k:'a',t:'가로 6 cm, 세로 5 cm',mark:'가로 <b>6 cm</b>, 세로 <b>5 cm</b>',ok:true},{k:'b',t:'한 변이 2 cm인 정사각형을 잘라 냄',mark:'한 변이 <b>2 cm</b>인 정사각형',ok:true},{k:'c',t:'높이 4 cm',mark:'높이가 <b>4 cm</b>',ok:true},{k:'t',t:'반지름 2 cm',ok:false}],
      teacherEq:'밑넓이 30 − 4 = 26, 밑면 둘레는 그대로 22<br>→ 26 × 2 + 22 × 4',pairQ:'밑면 둘레가 왜 원래대로 <b>22</b>인가요?',pairChoices:['파인 변을 밖으로 밀면 원래 직사각형 변과 같아져서','잘린 넓이가 4라서'],pairAns:'파인 변을 밖으로 밀면 원래 직사각형 변과 같아져서',
      calcPrompt:'52 + 88 = ? (cm²)',calcAns:140,calcTopic:'surf',calcExplain:'52 + 88 = <b>140 cm²</b>예요.'}
  ],
  stratRows:[
    ['각기둥 겉넓이','밑넓이×2 + 둘레×높이','삼각기둥 밑넓이 ÷ 2 주의, 세 변 모두 더하기'],
    ['L자 잘린 기둥','둘레 유지 함정','밑넓이는 빼지만, 모서리 직각 절단이면 둘레는 그대로!']
  ],
  worked:{
    1:{no:1,nm:'각기둥의 겉넓이',prob:'삼각기둥·직육면체의 겉넓이 구하기',fig:hl=>figTriPrism3D(3,4,5,5,{hl:(hl&&hl.length)?hl:'all'}),steps:[{t:'① 밑넓이 × 2',hl:['base'],body:'삼각형은 (밑변×높이÷2), 직사각형은 가로×세로'},{t:'② 밑면 둘레 × 높이',hl:['side'],body:'밑면의 모든 변을 더해 높이를 곱해요.'},{t:'③ 합산',hl:['all'],body:'두 값을 더하면 끝!'}],pitfall:'⚠️ 밑면 2개를 1개만 더하거나 빗변을 둘레에서 빼먹지 마세요!'},
    2:{no:2,nm:'잘라 낸 L자 기둥 겉넓이',prob:'모서리가 직각으로 잘린 기둥의 겉넓이',fig:()=>lPrismSVG(6,5,2,2,4),steps:[{t:'① 남은 밑넓이 × 2',hl:[],body:'전체 직사각형 − 잘린 작은 직사각형'},{t:'② 밑면 둘레는 원래대로',hl:[],body:'꺾인 안쪽 변을 밀어 원래 둘레 사용'},{t:'③ 더하기',hl:[],body:'남은 밑넓이×2 + 원래 둘레×높이'}],pitfall:'⚠️ 안쪽 벽면 2개가 생겨서 옆넓이가 줄지 않아요!'}
  },
  compoundList:[
    {id:'C3',nm:'복합 ② · 직각삼각형 밑면 삼각기둥 겉넓이',sub:'밑넓이 ÷ 2를 두 번, 옆넓이는 세 변의 합 × 높이'},
    {id:'C2',nm:'복합 ② · 정육면체 연결큐브 겉면만 두른 블록 개수',sub:'전체 큐브에서 속 안의 보이지 않는 정육면체 빼기'}
  ],
  genCompound:{
    C3:seed=>{
      const r0=(seed*2654435761+9)>>>0,[p,q,c]=[[3,4,5],[6,8,10]][r0%2],h=[4,5,6,7][(r0>>>4)%4],B=p*q/2,per=p+q+c,ans=B*2+per*h;
      return{id:'C3',combo:[1,1],comboWhy:'① 직각삼각형 밑넓이(÷ 2)를 두 번 더하고 → ② 세 변의 합 × 높이로 옆넓이(유형 1)',ptype:'area:c3',
        title:`밑면이 세 변의 길이가 <b>${p} cm, ${q} cm, ${c} cm</b>인 직각삼각형이고 높이가 <b>${h} cm</b>인 삼각기둥의 겉넓이를 구하시오.`,
        fig:figTriPrism3D(p,q,c,h,{hl:'all'}),finalQ:'삼각기둥의 겉넓이는 몇 cm²인가요?',
        steps:[
          {tag:'1단계 · 밑넓이 × 2',q:`(${p} × ${q} ÷ 2) × 2 = ?`,type:'num',ans:B*2,suffix:'cm²',hint:`삼각형 ${B} cm²가 위아래 2개`},
          {tag:'2단계 · 옆넓이 = 둘레 × 높이',q:`(${p} + ${q} + ${c}) × ${h} = ?`,type:'num',ans:per*h,suffix:'cm²',hint:`${per} × ${h}`},
          {tag:'3단계 · 겉넓이',q:`${B*2} + ${per*h} = ?`,type:'num',ans,suffix:'cm²',hint:'두 넓이 더하기',ok:`겉넓이는 ${ans} cm²예요.`}
        ]};
    },
    C2:seed=>{
      const r=(seed*22695477+1)>>>0,n=3+(r%3),inN=n-2,tot=n*n*n,inn=inN*inN*inN,ans=tot-inn;
      return{id:'C2',combo:[1,2],comboWhy:'① 큰 정육면체 구조를 파악하고(유형 1) → ② 보이지 않는 안쪽을 빼기(유형 2)',ptype:'area:c2',
        title:`한 모서리에 작은 큐브 <b>${n}개</b>씩 쌓은 정육면체에서 <b>겉면에 드러난 블록만</b> 남기고 속을 비우려 해요. 필요한 겉면 큐브 개수는?`,
        fig:{svg:()=>cubeGridSVG(n)},finalQ:'겉면을 두르는 데 필요한 큐브는 모두 몇 개인가요?',
        steps:[
          {tag:'1단계 · 전체 큐브 개수',q:`${n} × ${n} × ${n} = ?`,type:'num',ans:tot,suffix:'개',hint:`${n*n} × ${n}`},
          {tag:'2단계 · 속 안의 큐브 빼기',q:`양옆·위아래·앞뒤 1겹씩 빼면 안쪽은 (${inN}×${inN}×${inN} = ${inn})개예요. 전체 − 안쪽 = ?`,type:'num',ans,suffix:'개',hint:`${tot} − ${inn}`,ok:`${tot} − ${inn} = ${ans}개`}
        ]};
    }
  },
  t3PracticeCids:['C2','C3'],
  /* [T125] 🌿 유형 1 계단(목표 문제 → 직행 또는 계단, 마지막 칸은 전개도로 구하기). 문제는 lessons/_solid/ladder-area.js */
  ladder:window.HG_LES._solidAreaLadder.area
});
})();
