/* [T78] 차시 rotprop — 글(내용): 부엉 쌤 장면 말, 문항, 따라 풀기, 대표 예제, 핵심 정리 + 등록(HG_TRACKS.register).
 * 그림·조작·생성기는 lessons/_solid/parts.js · 같은 폴더 parts.js (먼저 불러요). 숫자를 바꾸면 옆 그림(fig) 숫자도 같이 바꿔요.
 */
(()=>{
'use strict';
const {figRotSolid3D,planeRotSVG}=window.HG_LES._solid;
const {cylConeAxisSVG,playRotCut,ri_}=window.HG_LES.rotprop;

/* ── 4차시 rotprop ── */
HG_TRACKS.register('rotprop',{
  kind:'proc',
  owlScenes:[
    {lv:1,cap:'장면 ① 회전축에 수직으로 자르면?',svg:()=>figRotSolid3D('cone',{cut:'perp'}),play:(sl,c)=>playRotCut(sl,c,'perp'),beats:[
      '회전체를 <span class="kw">회전축에 수직인 평면</span>으로 잘라 볼게요. 빨간 칼을 위아래로 끌면 오른쪽에 잘린 면이 보여요.',
      {say:'원뿔을 여러 높이에서 잘라 보세요. 잘린 면이 어떻게 바뀌나요?',task:'free'},
      {say:'원기둥 · 원뿔대 · 구도 잘라 보세요.',task:'all'},
      '회전축에 수직으로 자르면 잘린 면의 경계는 <b>언제나 원</b>이에요! 크기는 자르는 위치마다 달라요(원기둥만 늘 같아요).',
      {say:'구에서 가장 큰 원은 어디를 자를 때 나올까요? 직접 찾아 보세요.',task:'big'},
      {say:'정리: 회전축에 <span class="kw">수직</span>으로 자르면 → 언제나 <span class="num">원</span>!',exp:'happy'}]},
    {lv:1,cap:'장면 ② 회전축을 품고 자르면?',svg:()=>figRotSolid3D('cone',{cut:'axis',rLab:'4 cm',hLab:'6 cm'}),play:(sl,c)=>playRotCut(sl,c,'axis'),beats:[
      '이번엔 <span class="kw">회전축을 품는 평면</span>으로 잘라요. 왼쪽은 원뿔을 위에서 본 모습, 빨간 선이 자르는 평면이에요.',
      {say:'자르는 방향을 이리저리 돌려 보세요. 잘린 면이 달라지나요?',task:'turn'},
      '어느 방향으로 잘라도 잘린 면은 모두 <b>합동</b>이에요!',
      '잘린 면의 반쪽(주황)은 돌리기 전 평면도형이에요. 회전축을 사이에 두고 양쪽이 똑같아서 <b>선대칭도형</b>이고, 가로는 반지름이 아니라 <span class="warn">지름(2r)</span> = 8 cm예요.',
      {say:'다른 회전체도 잘라 보세요. 어떤 모양이 나오나요?',task:'kind',exp:'happy'}],
      ask:{q:'밑면 반지름 5 cm, 높이 6 cm인 원뿔을 회전축 포함 평면으로 자른 삼각형의 밑변은?',choices:['10 cm','5 cm','6 cm'],ans:'10 cm',hint:'돌리기 전 직각삼각형 2개가 좌우 대칭으로 붙어 있어요.',ok:'맞아요! 5 × 2 = 10 cm가 단면의 밑변이에요.'}}
  ],
  owlSummary:['수직 단면: 항상 원 (원뿔·원뿔대는 크기가 다름)','회전축 포함 단면: 모두 합동 · 선대칭도형 · 밑변=지름(2r)','원기둥→직사각형 / 원뿔→이등변삼각형 / 원뿔대→등변사다리꼴 / 구→원'],
  schemaQs:[
    {id:'rpq1',q:'원뿔을 회전축에 <b>수직</b>인 평면으로 자른 단면들은 모두 크기가 같을까요?',fig:()=>figRotSolid3D('cone',{cut:'perp2'}),choices:['아니요, 위치마다 원의 크기가 달라요','모두 합동이에요'],ans:'아니요, 위치마다 원의 크기가 달라요',hint:'위쪽을 자를수록 작은 원이 나와요.',why:'아니에요! 회전축을 "포함"해 자를 때만 모두 합동이에요.'},
    {id:'rpq2',q:'원뿔을 <b>회전축을 포함</b>하는 평면으로 자른 단면은 항상 정삼각형일까요?',fig:()=>figRotSolid3D('cone',{cut:'axis',h:2.15,r:0.85}),choices:['아니요, 이등변삼각형이에요','항상 정삼각형이에요'],ans:'아니요, 이등변삼각형이에요',hint:'양쪽 모선의 길이만 항상 같아요.',why:'아니에요! 두 모선이 같은 이등변삼각형이에요.'},
    {id:'rpq3',q:'원뿔대를 회전축을 포함하는 평면으로 자르면 어떤 사각형이 나오나요?',fig:()=>figRotSolid3D('frust',{cut:'axis'}),choices:['등변사다리꼴','직사각형','마름모'],ans:'등변사다리꼴',hint:'잘린 면의 양쪽 빗변(모선) 길이를 비교해 봐요.',why:'맞아요! 원뿔대의 축 포함 단면은 등변사다리꼴이에요.'}
  ],
  firstGuide:[
    /* [T39] 🌱 B 따라 풀기(단면 넓이) — 선생님 말투: 공식처럼 설명하지 않고 '회전체를 머릿속에 그려 보게'(돌려 보는 3D → 단면 모양 → 넓이) */
    {id:'rpfg1',tyNo:1,title:'회전축에 수직인 단면의 넓이',problem:'반지름이 <b>3 cm</b>인 원기둥을 회전축에 <b>수직</b>인 평면으로 자를 때 생기는 단면의 넓이를 구하시오.',fig:()=>figRotSolid3D('cyl',{cut:'perp',rLab:'3 cm'}),
      wantChips:['단면의 넓이','단면의 둘레','원기둥의 높이'],wantAns:'단면의 넓이',wantHl:[],
      givenChips:[{k:'a',t:'회전축에 수직으로 자름',mark:'회전축에 <b>수직</b>인 평면으로 자를',ok:true},{k:'b',t:'반지름 3 cm',mark:'반지름이 <b>3 cm</b>',ok:true},{k:'t',t:'지름 3 cm',ok:false}],
      teacherEq:'머릿속으로 원기둥을 돌려 보며 가로로 싹둑 → 단면은 원 → 원의 넓이 = 반둘레 3π × 반지름 3',pairQ:'가로로 자른 단면이 왜 <b>원</b>일까요?',pairChoices:['한 바퀴 돌린 자국이라 어디를 잘라도 둥그니까','원기둥 밑면이 사각형이라서'],pairAns:'한 바퀴 돌린 자국이라 어디를 잘라도 둥그니까',
      calcPrompt:'원의 넓이는 몇 cm²인가요? (3π × 3, π를 붙여 써요. 예: 8π)',calcAns:9,calcTopic:'pow',calcExplain:'3π × 3 = <b>9π cm²</b>예요.'},
    {id:'rpfg2',tyNo:2,title:'회전축을 품은 단면 (원뿔)',problem:'밑면의 반지름이 <b>4 cm</b>, 높이가 <b>6 cm</b>인 원뿔을 <b>회전축을 품은</b> 평면으로 자를 때 생기는 단면의 넓이를 구하시오.',fig:()=>figRotSolid3D('cone',{cut:'axis',rLab:'4 cm',hLab:'6 cm'}),
      wantChips:['단면의 넓이','밑면의 넓이','모선의 길이'],wantAns:'단면의 넓이',wantHl:[],
      givenChips:[{k:'a',t:'회전축을 품고 자름',mark:'<b>회전축을 품은</b> 평면으로 자를',ok:true},{k:'b',t:'반지름 4 cm',mark:'반지름이 <b>4 cm</b>',ok:true},{k:'c',t:'높이 6 cm',mark:'높이가 <b>6 cm</b>',ok:true},{k:'t',t:'모선 6 cm',ok:false}],
      teacherEq:'머릿속으로 직각삼각형을 돌려 원뿔 → 축을 품고 자르면 직각삼각형 2개가 붙은 이등변삼각형 → 밑변 4 + 4 = 8 → 8 × 6 ÷ 2',pairQ:'단면의 밑변이 왜 4가 아니라 <b>8</b>일까요?',pairChoices:['축 양쪽에 반지름이 하나씩, 둘이 붙어 지름이 되니까','높이가 6이라서'],pairAns:'축 양쪽에 반지름이 하나씩, 둘이 붙어 지름이 되니까',
      calcPrompt:'8 × 6 ÷ 2 = ? (cm²)',calcAns:24,calcTopic:'area',calcExplain:'밑변 8 × 높이 6 ÷ 2 = <b>24 cm²</b>예요.'},
    {id:'rpfg3',tyNo:3,title:'회전축을 품은 단면의 넓이 (원기둥)',problem:'밑면의 반지름이 <b>3 cm</b>, 높이가 <b>7 cm</b>인 원기둥을 <b>회전축을 품은</b> 평면으로 자를 때 생기는 단면의 넓이를 구하시오.',fig:()=>figRotSolid3D('cyl',{cut:'axis',rLab:'3 cm',hLab:'7 cm'}),
      wantChips:['단면의 넓이','원의 둘레','원기둥의 부피'],wantAns:'단면의 넓이',wantHl:[],
      givenChips:[{k:'a',t:'회전축을 품고 자름',mark:'<b>회전축을 품은</b> 평면으로 자를',ok:true},{k:'b',t:'반지름 3 cm',mark:'반지름이 <b>3 cm</b>',ok:true},{k:'c',t:'높이 7 cm',mark:'높이가 <b>7 cm</b>',ok:true},{k:'t',t:'모선 7 cm',ok:false}],
      teacherEq:'머릿속으로 직사각형을 돌려 원기둥 → 축을 품고 자르면 직사각형 2개가 붙은 큰 직사각형 → 가로 3 + 3 = 6 → 6 × 7',pairQ:'단면의 가로가 왜 3이 아니라 <b>6</b>일까요?',pairChoices:['축 양쪽에 반지름이 하나씩, 둘이 붙어 지름이 되니까','원기둥이 2개라서'],pairAns:'축 양쪽에 반지름이 하나씩, 둘이 붙어 지름이 되니까',
      calcPrompt:'6 × 7 = ? (cm²)',calcAns:42,calcTopic:'area',calcExplain:'가로 6 × 세로 7 = <b>42 cm²</b>예요.'}
  ],
  stratRows:[
    ['수직으로 자름','언제나 원','반지름을 보고 원의 넓이(r²π) 또는 둘레(2rπ)'],
    ['회전축 포함','선대칭 · 밑변=2r','원기둥 직사각(2rh) · 원뿔 삼각(2rh÷2=rh) · 원뿔대 사다리꼴'],
    ['떨어진 도형 단면','원래 도형 × 2','축 기준 좌우에 똑같이 2개 나타남!']
  ],
  worked:{
    1:{no:1,nm:'수직 단면',prob:'회전축에 수직인 평면으로 자른 단면의 모양과 넓이',fig:()=>figRotSolid3D('cyl',{cut:'perp'}),steps:[{t:'① 모양 확인',hl:[],body:'어느 회전체든 수직 단면은 항상 <b>원</b>이에요.'},{t:'② 원기둥 vs 원뿔',hl:[],body:'원기둥은 모두 합동, 원뿔은 높이에 따라 크기 다름.'},{t:'③ 넓이 구하기',hl:[],body:'반둘레 × 반지름 = r²π'}],pitfall:'⚠️ 구를 제외하면 축 방향을 잘 봐야 해요!'},
    2:{no:2,nm:'축 포함 단면 모양',prob:'회전축을 포함하는 단면의 모양 찾기',fig:()=>figRotSolid3D('cone',{cut:'axis'}),steps:[{t:'① 원기둥',hl:[],body:'직사각형'},{t:'② 원뿔',hl:[],body:'이등변삼각형 (정삼각형 ✕)'},{t:'③ 원뿔대 · 구',hl:[],body:'원뿔대=등변사다리꼴, 구=원'}],pitfall:'⚠️ 축을 포함해 자르면 어느 회전체든 선대칭이고 합동이에요!'},
    3:{no:3,nm:'축 포함 단면의 넓이',prob:'원기둥·원뿔·원뿔대의 축 포함 단면 넓이 구하기',fig:()=>figRotSolid3D('cyl',{cut:'axis',rLab:'4 cm',hLab:'6 cm'}),steps:[{t:'① 지름 구하기 (2r)',hl:[],body:'단면의 가로/밑변은 반지름 × 2!'},{t:'② 도형 공식 적용',hl:[],body:'직사각형(×), 삼각형(÷2), 사다리꼴(윗+아랫 ×h ÷2)'},{t:'③ 단위 확인',hl:[],body:'넓이이므로 cm²'}],pitfall:'⚠️ 반지름을 그대로 밑변에 넣고 2배 안 하는 실수 조심!'},
    4:{no:4,nm:'성질 ○×',prob:'단면 성질 중 옳지 않은 것 고르기',fig:()=>figRotSolid3D('frust',{cut:'axis'}),steps:[{t:'① 수직 vs 축 포함 구분',hl:[],body:'문장에서 "수직"인지 "포함"인지 밑줄!'},{t:'② 합동 여부',hl:[],body:'축 포함만 모두 합동 (원뿔 수직은 합동 ✕)'},{t:'③ 가장 큰 단면',hl:[],body:'구는 중심을 지날 때 단면 원이 가장 커요.'}],pitfall:'⚠️ 원뿔 수직 단면이 모두 합동이라는 오답에 속지 마세요!'}
  },
  compoundList:[
    {id:'C1',nm:'복합 ① · 축에서 떨어진 도형 단면 넓이 × 2',sub:'회전축과 떨어진 직각삼각형을 돌린 단면 = 삼각형 넓이 × 2'},
    {id:'C2',nm:'복합 ② · 원기둥+원뿔 복합 회전체 단면 넓이',sub:'지름 2r로 환산해 직사각형 + 삼각형 합산'},
    {id:'C3',nm:'복합 ③ · 사다리꼴−삼각형 파인 회전체 단면',sub:'사다리꼴에서 삼각형 뺀 넓이 × 2배 대칭 합'}
  ],
  genCompound:{
    C1:seed=>{
      const r=(seed*1664525+1013904223)>>>0,b=ri_(r,3,7),h=ri_(r>>4,4,8);const validH=(b*h)%2===0?h:h+1,tri=b*validH/2,ans=tri*2;
      return{id:'C1',combo:[2,3],comboWhy:'① 축 포함 선대칭 단면을 떠올려 2개임을 파악(유형 2) → ② 삼각형 넓이×2(유형 3)',ptype:'rotprop:c1',
        title:`회전축에서 떨어져 있는 밑변 ${b} cm, 높이 ${validH} cm인 직각삼각형을 1회전 시킨 입체를 <b>회전축을 포함하는 평면</b>으로 자른 단면의 넓이를 구하시오.`,
        fig:{svg:()=>planeRotSVG('gapTri',{b,h:validH})},finalQ:'단면 전체의 넓이는 몇 cm²인가요?',
        steps:[
          {tag:'1단계 · 한쪽 직각삼각형 넓이',q:`한쪽 직각삼각형의 넓이는? (${b} × ${validH} ÷ 2)`,type:'num',ans:tri,suffix:'cm²',hint:`${b} × ${validH} ÷ 2`},
          {tag:'2단계 · 좌우 선대칭 → × 2',q:`회전축을 품고 자르면 좌우에 똑같이 2개가 나타나요. 전체 단면 넓이는?`,type:'num',ans,suffix:'cm²',hint:`${tri} × 2`,ok:`${tri} × 2 = ${ans} cm²`}
        ]};
    },
    C2:seed=>{
      const r=(seed*22695477+1)>>>0,rad=ri_(r,3,6),hCyl=ri_(r>>4,4,7),hCone=ri_(r>>8,3,6),d=2*rad;
      const validHC=(d*hCone)%2===0?hCone:hCone+1,aRect=d*hCyl,aTri=d*validHC/2,ans=aRect+aTri;
      return{id:'C2',combo:[2,3],comboWhy:'① 아래 직사각형 + 위 이등변삼각형 모양 파악(유형 2) → ② 지름 2r로 넓이 합(유형 3)',ptype:'rotprop:c2',
        title:`밑면 반지름 ${rad} cm, 높이 ${hCyl} cm 원기둥 위에 높이 ${validHC} cm 원뿔을 얹은 입체를 <b>회전축을 포함</b>하는 평면으로 자른 단면의 넓이를 구하시오.`,
        fig:{svg:()=>cylConeAxisSVG(rad,hCyl,validHC)},finalQ:'단면의 전체 넓이는 몇 cm²인가요?',
        steps:[
          {tag:'1단계 · 아래 직사각형 넓이 (지름 × 높이)',q:`지름은 ${d} cm예요. 아래 직사각형 넓이는? (${d} × ${hCyl})`,type:'num',ans:aRect,suffix:'cm²',hint:`${d} × ${hCyl}`},
          {tag:'2단계 · 위 삼각형 넓이 더하기',q:`위 삼각형 넓이는 ${d} × ${validHC} ÷ 2 = ${aTri} cm²예요. 합계는?`,type:'num',ans,suffix:'cm²',hint:`${aRect} + ${aTri}`,ok:`${aRect} + ${aTri} = ${ans} cm²`}
        ]};
    },
    C3:seed=>{
      const r=(seed*1103515245+12345)>>>0,u=2+(r%3),d=u+3,h=4+(r>>>4)%4;
      const trap=((u+d)*h)%2===0?(u+d)*h/2:((u+d)*(h+1)/2),realH=((u+d)*h)%2===0?h:h+1;
      const cutTri=u*realH/2,half=trap-cutTri,ans=half*2;
      if(!Number.isInteger(cutTri)||ans<=0)return HG_TRACKS.specs.rotprop.genCompound.C3(seed+1);
      return{id:'C3',combo:[2,3],comboWhy:'① 좌우 대칭 단면 2쪽 확인(유형 2) → ② 사다리꼴 − 삼각형 넓이 × 2(유형 3)',ptype:'rotprop:c3',
        title:`윗변 ${u} cm, 아랫변 ${d} cm, 높이 ${realH} cm인 직각사다리꼴에서 윗변이 구멍(삼각형 밑변 ${u}, 높이 ${realH})으로 파인 도형을 돌렸어요. 축 포함 단면 넓이는?`,
        fig:{svg:()=>planeRotSVG('notchTrap',{u,d,h:realH})},finalQ:'단면 전체 넓이는 몇 cm²인가요?',
        steps:[
          {tag:'1단계 · 한쪽 도형 넓이',q:`한쪽 넓이 = 사다리꼴(${trap}) − 파인 삼각형(${cutTri}) = ?`,type:'num',ans:half,suffix:'cm²',hint:`${trap} − ${cutTri}`},
          {tag:'2단계 · 축 대칭 2배',q:`양쪽 2배를 한 전체 단면 넓이는?`,type:'num',ans,suffix:'cm²',hint:`${half} × 2`,ok:`${ans} cm²`}
        ]};
    }
  },
  t3PracticeCids:['C1','C2']
});
})();
