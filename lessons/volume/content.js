/* [T78] 차시 volume — 글(내용): 부엉 쌤 장면 말, 문항, 따라 풀기, 대표 예제, 핵심 정리 + 등록(HG_TRACKS.register).
 * 그림·조작·생성기는 lessons/_solid/parts.js · 같은 폴더 parts.js (먼저 불러요). 숫자를 바꾸면 옆 그림(fig) 숫자도 같이 바꿔요.
 */
(()=>{
'use strict';
const {boxMesh,figBox3D,figCyl3D,figTriPrism3D}=window.HG_LES._solid;
const {figSectorPrism3D,hollowCylTexSVG,playDisc,playStack,rectTwoAxesSVG}=window.HG_LES.volume;

/* ── 7차시 volume ── */
HG_TRACKS.register('volume',{
  kind:'proc',
  compoundBridgeNo:4,
  owlScenes:[
    /* [T39] 🌱 첫 부분 '다시 떠올리기'(초등 직육면체의 부피) */
    {lv:1,cap:'장면 ① 다시 떠올리기: 직육면체의 부피',svg:()=>figBox3D(4,3,5,{hl:'base1'}),
      play:HG_PICK({key:'layer',at:0,predict:true,choices:['7개','12개','60개'],goal:'바닥 한 층에 쌓기나무가 몇 개 깔릴지 예상해 보세요',ans:'12개',ok:'좋은 예상이에요! 세어서 확인해 봐요.',no:'이제 한 줄씩 세어서 확인해 봐요.'}),beats:[
      {say:'초등학교에서 배운 <b>직육면체의 부피</b>를 다시 떠올려요. 부피는 <span class="kw">1 cm³ 쌓기나무</span>가 몇 개 들어가는지예요.',task:'layer',hl:'base1'},
      {say:'바닥 한 층에 가로 4개 × 세로 3개 = <span class="num">12개</span>가 깔려요. 이게 바닥의 넓이 12 cm²와 같아요.',hl:'base1'},
      {say:'이 층을 높이만큼 <span class="num">5층</span> 쌓으면 12 × 5 = <span class="num">60개</span>, 곧 <b>60 cm³</b>예요.',hl:'all'},
      {say:'가로 × 세로가 바로 <span class="kw">밑넓이</span>! 그래서 <b>부피 = 밑넓이 × 높이</b>예요. 이 생각이 모든 기둥에 그대로 쓰여요.',hl:'base1',exp:'happy'}]},
    {lv:1,cap:'장면 ② 바닥이 어떤 모양이어도 층으로 쌓아요',svg:()=>figBox3D(4,3,5,{hl:'base1'}),play:playStack,beats:[
      '이번엔 바닥이 <span class="kw">ㄱ자 모양</span>인 기둥이에요. 가로 × 세로로는 셀 수 없어요. 바닥 한 층에 쌓기나무가 <span class="num">7개</span>예요.',
      {say:'▲ ▼ 버튼으로 층을 쌓았다 뺐다 해 보세요. 쌓기나무 수가 어떻게 바뀌나요?',task:'free'},
      {say:'이번엔 거꾸로! 🎯 말한 부피가 되게 쌓아 보세요.',task:'vol'},
      {say:'바닥이 어떤 모양이어도 <b>(한 층의 개수) × (층수)</b>, 곧 <b>(밑넓이) × (높이)</b>가 부피예요. 모든 기둥에 쓸 수 있어요!',exp:'happy'}]},
    {lv:1,cap:'장면 ③ 원판을 쌓으면 원기둥!',svg:()=>figCyl3D(3,5,{hl:'base1'}),play:playDisc,beats:[
      '반지름 3 cm, 두께 1 cm인 원판이에요. 원판 1장의 부피 = 밑넓이 9π × 1 = 9π cm³예요.',
      {say:'원판을 쌓았다 뺐다 해 보세요. 부피는 어떻게 늘어나나요?',task:'free'},
      {say:'목표 부피가 되게 쌓아 보세요.',task:'vol'},
      '원기둥도 기둥이에요! 부피 = 밑면 원의 넓이 <span class="num">(r²π)</span> × <b>높이</b>.',
      {say:'가운데에 구멍을 뚫으면 부피는 어떻게 구할까요? 직접 뚫어 보세요.',task:'hole',exp:'happy'}],
      ask:{q:'구멍이 뚫린 원기둥 부피를 구할 때 바른 식은?',choices:['(바깥 밑넓이 − 안쪽 밑넓이) × 높이','바깥 밑넓이 × 높이 + 안쪽','겉넓이 × 높이'],ans:'(바깥 밑넓이 − 안쪽 밑넓이) × 높이',hint:'구멍이 뚫렸으므로 바닥 도넛 넓이를 구해 높이를 곱해요!',ok:'정확해요! 도넛 밑넓이에 높이를 곱하면 돼요.'}}
  ],
  owlSummary:['모든 기둥의 부피 = (밑넓이) × (높이)','겉넓이(cm²)와 부피(cm³) 공식 섞지 않기!','구멍 뚫리거나 잘린 기둥: (남은 밑넓이) × (높이)'],
  schemaQs:[
    {id:'vq1',q:'밑넓이가 같고 높이가 <b>2배</b>가 되면 기둥의 부피는 몇 배가 되나요?',fig:()=>({items:[{mesh:boxMesh(1.1,0.9,1.0),hl:'base1',cap:'높이 h',yaw:-0.5,pitch:0.36},{mesh:boxMesh(1.1,0.9,2.0),hl:'base1',cap:'높이 2h',yaw:-0.5,pitch:0.36}]}),choices:['2배','4배','변함없다'],ans:'2배',hint:'밑넓이 × (높이×2)를 생각해 보세요.',why:'맞아요! 높이가 2배면 부피도 2배예요.'},
    {id:'vq2',q:'원기둥의 부피가 더 크면 겉넓이도 <b>항상</b> 더 클까요?',fig:()=>figCyl3D(3,5,{noDims:true}),choices:['아니요, 모양에 따라 겉넓이는 작을 수도 있어요','부피가 크면 항상 겉넓이도 커요'],ans:'아니요, 모양에 따라 겉넓이는 작을 수도 있어요',hint:'납작하고 긴 상자 vs 정육면체 가까운 상자를 비교해 보세요.',why:'아니에요! 부피와 겉넓이는 항상 같은 순서로 크지 않아요.'},
    {id:'vq3',q:'부채꼴 기둥(케이크 한 조각)의 부피를 구하려면 밑넓이는 무엇의 넓이일까요?',fig:()=>figSectorPrism3D(6,120,5,{hl:'baseAsk',noDims:true}),choices:['부채꼴의 넓이','직사각형 넓이','원 전체 둘레'],ans:'부채꼴의 넓이',hint:'바닥에 닿는 면 모양이 부채꼴이에요.',why:'맞아요! 부채꼴 넓이 × 높이로 구해요.'}
  ],
  firstGuide:[
    {id:'vfg1',tyNo:1,title:'유형 1 · 각기둥 부피 구하기',problem:'밑면이 직각을 낀 두 변 <b>4 cm</b>, <b>6 cm</b>인 직각삼각형이고 높이가 <b>5 cm</b>인 삼각기둥 부피는?',fig:hl=>figTriPrism3D(4,6,null,5,{hl:(hl&&hl.length)?hl:'base1'}),
      wantChips:['삼각기둥 부피 (cm³)','삼각기둥 겉넓이','둘레'],wantAns:'삼각기둥 부피 (cm³)',wantHl:['base1'],
      givenChips:[{k:'a',t:'삼각형 밑넓이 4×6÷2 = 12',ok:true,hl:'base1'},{k:'b',t:'높이 5 cm',ok:true,hl:'side'},{k:'t',t:'4+6 = 10',ok:false}],
      teacherEq:'(4 × 6 ÷ 2) × 5 = 12 × 5',pairQ:'삼각기둥 밑넓이를 구할 때 왜 ÷ 2를 하나요?',pairChoices:['밑면이 삼각형이라서','기둥이라서'],pairAns:'밑면이 삼각형이라서',
      calcPrompt:'12 × 5 = ? (cm³)',calcAns:60,calcTopic:'mul',calcExplain:'12 × 5 = <b>60 cm³</b>예요.'},
    {id:'vfg2',tyNo:2,title:'유형 2 · 원기둥 부피 구하기',problem:'반지름 <b>4 cm</b>, 높이 <b>5 cm</b>인 원기둥 부피(kπ cm³)에서 k를 구하시오.',fig:hl=>figCyl3D(4,5,{hl:(hl&&hl.length)?hl:'base1'}),
      wantChips:['원기둥 부피 (π 앞 숫자)','원기둥 겉넓이','지름'],wantAns:'원기둥 부피 (π 앞 숫자)',wantHl:['base1'],
      givenChips:[{k:'a',t:'밑넓이 4π × 4 = 16π',ok:true,hl:'base1'},{k:'b',t:'높이 5 cm',ok:true,hl:'side'},{k:'t',t:'둘레 8π × 2',ok:false}],
      teacherEq:'(4π × 4) × 5 = 16π × 5',pairQ:'식에서 <b>16π</b>는 무엇의 값인가요?',pairChoices:['밑면 원의 넓이','원 둘레'],pairAns:'밑면 원의 넓이',
      calcPrompt:'16 × 5 = ? (π 앞 숫자)',calcAns:80,calcTopic:'pi',calcExplain:'16π × 5 = <b>80π cm³</b>예요.'},
    {id:'vfg3',tyNo:4,title:'유형 4 · 구멍 뚫린 원기둥 부피',problem:'바깥 반지름 5 cm, 안쪽 반지름 3 cm, 높이 4 cm인 구멍 뚫린 원기둥 부피(kπ cm³)는?',fig:()=>hollowCylTexSVG(5,3,4),
      wantChips:['남은 원기둥 부피 (π 앞 숫자)','안쪽 구멍 부피','겉넓이'],wantAns:'남은 원기둥 부피 (π 앞 숫자)',wantHl:[],
      givenChips:[{k:'a',t:'바깥 밑넓이 25π',ok:true},{k:'b',t:'구멍 밑넓이 9π',ok:true},{k:'c',t:'높이 4 cm',ok:true},{k:'t',t:'둘레 10π',ok:false}],
      teacherEq:'(25π − 9π) × 4 = 16π × 4',pairQ:'25π에서 9π를 왜 뺐나요?',pairChoices:['가운데 구멍 크기만큼 밑넓이가 비어 있어서','반지름을 2배 해서'],pairAns:'가운데 구멍 크기만큼 밑넓이가 비어 있어서',
      calcPrompt:'16 × 4 = ? (π 앞 숫자)',calcAns:64,calcTopic:'mul',calcExplain:'16π × 4 = <b>64π cm³</b>예요.'}
  ],
  stratRows:[
    ['각기둥 부피','밑넓이 × 높이','직사각형(×) · 삼각형(÷2) · 사다리꼴((윗+아랫)×h÷2)'],
    ['원기둥 부피','r²π × 높이','반둘레 × 반지름으로 밑넓이 먼저!'],
    ['잘린·구멍 기둥','큰 기둥 − 작은 기둥','남은 밑넓이에 높이를 곱해도 같아요']
  ],
  worked:{
    1:{no:1,nm:'각기둥의 부피',prob:'각기둥의 부피 구하기',fig:hl=>figTriPrism3D(4,6,null,5,{hl:(hl&&hl.length)?hl:'base1'}),steps:[{t:'① 밑넓이 구하기',hl:['base1'],body:'삼각형은 ÷ 2 꼭 하기!'},{t:'② 높이 곱하기',hl:['side'],body:'밑넓이 × 높이'},{t:'③ 단위 cm³',hl:['all'],body:'부피는 세제곱 단위예요.'}],pitfall:'⚠️ 겉넓이처럼 밑넓이에 × 2 하지 마세요!'},
    2:{no:2,nm:'원기둥의 부피',prob:'원기둥의 부피 구하기',fig:hl=>figCyl3D(4,5,{hl:(hl&&hl.length)?hl:'base1'}),steps:[{t:'① 원 밑넓이',hl:['base1'],body:'반둘레(rπ) × 반지름(r)'},{t:'② 높이 곱하기',hl:['side'],body:'r²π × 높이'},{t:'③ π 빼먹지 않기',hl:['all'],body:'숫자 뒤에 π를 붙여요.'}],pitfall:'⚠️ 지름(2r)이 주어지면 반으로 나눠 반지름부터 구해요!'},
    3:{no:3,nm:'높이 거꾸로 구하기',prob:'부피로 높이 거꾸로 구하기',fig:hl=>figCyl3D(3,'?',{hl:(hl&&hl.length)?hl:'base1'}),steps:[{t:'① 밑넓이 구하기',hl:['base1'],body:'알려 준 치수로 밑넓이 먼저 계산'},{t:'② 부피 ÷ 밑넓이',hl:['side'],body:'부피를 밑넓이로 나누면 높이!'},{t:'③ 검산하기',hl:['all'],body:'밑넓이 × 높이 = 부피인지 확인'}],pitfall:'⚠️ π로 나눌 때는 양쪽 π가 약분되어 높이에는 π가 없어요!'},
    4:{no:4,nm:'잘라 낸 기둥 부피',prob:'구멍 뚫린/잘린 기둥의 부피',fig:()=>hollowCylTexSVG(5,3,4),steps:[{t:'① 남은 밑넓이 구하기',hl:[],body:'바깥 밑넓이 − 잘린 밑넓이'},{t:'② 높이 곱하기',hl:[],body:'남은 밑넓이 × 높이'},{t:'③ 큰 기둥 − 작은 기둥과 같음',hl:[],body:'둘 중 편한 방법을 써요.'}],pitfall:'⚠️ 뚫린 원기둥에서 반지름끼리 먼저 빼고 제곱하면 ✕! 각각 제곱 후 빼요.'}
  },
  compoundList:[
    {id:'C1',nm:'복합 ① · 부채꼴 기둥(케이크 조각) 부피',sub:'부채꼴 밑넓이 구하고 높이 곱하기'},
    {id:'C2',nm:'복합 ② · 직사각형 두 변 축 회전 부피 차 |V−W|',sub:'가로 축(r=세로, h=가로)과 세로 축(r=가로, h=세로) 부피 비교'}
  ],
  genCompound:{
    C1:seed=>{
      const r=(seed*1664525+1013904223)>>>0;
      const specs=[[6,120,5],[6,90,6],[4,90,7],[3,120,8],[6,60,9]];
      const [rad,th,h]=specs[r%specs.length],base=rad*rad*th/360,V=base*h;
      return{id:'C1',combo:[2,1],comboWhy:'① 부채꼴 밑넓이(원의 일부)를 구하고(유형 2) → ② 높이 곱해 부피 계산(유형 1)',ptype:'volume:c1',
        title:`밑면이 반지름 <b>${rad} cm</b>, 중심각 <b>${th}°</b>인 부채꼴이고 높이가 <b>${h} cm</b>인 부채꼴 기둥의 <b>부피</b>를 구하시오.`,
        fig:figSectorPrism3D(rad,th,h,{hl:'base1'}),finalQ:'부채꼴 기둥의 부피는 몇 cm³인가요?',
        steps:[
          {tag:'1단계 · 부채꼴 밑넓이',q:`반지름 ${rad} cm, 중심각 ${th}°인 부채꼴 밑넓이는? (${rad*rad}π × ${th}/360)`,type:'pi',ans:base,suffix:'cm²',hint:`${rad*rad} ÷ ${360/th}π`},
          {tag:'2단계 · 부피 = 밑넓이 × 높이',q:`${base}π × ${h} = ?`,type:'pi',ans:V,suffix:'cm³',hint:`${base} × ${h}π`,ok:`${V}π cm³`}
        ]};
    },
    C2:seed=>{
      const r=(seed*22695477+1)>>>0,specs=[[4,6],[3,6],[4,8],[5,8],[6,9]];
      const [a,b]=specs[r%specs.length],vHor=b*b*a,vVer=a*a*b,diff=Math.abs(vHor-vVer);
      return{id:'C2',combo:[2,4],comboWhy:'① 두 방향 원기둥 부피를 각각 구하고(유형 2) → ② 두 부피 차이 계산(유형 4)',ptype:'volume:c2',
        title:`가로 <b>${a} cm</b>, 세로 <b>${b} cm</b>인 직사각형을 가로를 축으로 1회전 시킨 부피 V, 세로를 축으로 1회전 시킨 부피 W의 차 <b>V − W</b>를 구하시오.`,
        fig:{svg:()=>rectTwoAxesSVG(a,b)},finalQ:'V − W의 값은 몇 cm³인가요?',
        steps:[
          {tag:'1단계 · 가로를 축(반지름 '+b+', 높이 '+a+') 부피 V',q:`V = ${b*b}π × ${a} = ?`,type:'pi',ans:vHor,suffix:'cm³',hint:`반지름이 ${b} cm, 높이가 ${a} cm예요.`},
          {tag:'2단계 · 세로를 축(반지름 '+a+', 높이 '+b+') 부피 W',q:`W = ${a*a}π × ${b} = ?`,type:'pi',ans:vVer,suffix:'cm³',hint:`반지름이 ${a} cm, 높이가 ${b} cm예요.`},
          {tag:'3단계 · 두 부피의 차 V − W',q:`${vHor}π − ${vVer}π = ?`,type:'pi',ans:diff,suffix:'cm³',hint:`${vHor} − ${vVer}π`,ok:`두 부피의 차는 ${diff}π cm³예요!`}
        ]};
    }
  },
  t3PracticeCids:['C1','C2'],
  /* [T104] 🌿 유형 1 · 2만 계단(목표 문제 → 직행 또는 계단). 문제는 lessons/_solid/ladder.js */
  ladder:window.HG_LES._solidLadder.volume
});
})();
