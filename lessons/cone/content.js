/* [T78] 차시 cone — 글(내용): 부엉 쌤 장면 말, 문항, 따라 풀기, 대표 예제, 핵심 정리 + 등록(HG_TRACKS.register).
 * 그림·조작·생성기는 lessons/_solid/parts.js · 같은 폴더 parts.js (먼저 불러요). 숫자를 바꾸면 옆 그림(fig) 숫자도 같이 바꿔요.
 */
(()=>{
'use strict';
const {figCone3D,figCutCube3D,figCyl3D,figFrustCone3D,figPyr3D,r1}=window.HG_LES._solid;
const {pick_,playFrust,playPour,twoGlassesSVG}=window.HG_LES.cone;

/* ── 10차시 cone ── */
HG_TRACKS.register('cone',{
  kind:'proc',
  compoundBridgeNo:4,
  owlScenes:[
    {lv:1,cap:'장면 ① 원뿔 컵으로 몇 번 부으면 가득 찰까?',svg:()=>({items:[figCyl3D(3,5,{cap:'원기둥',noDims:true}),figCone3D(3,5,null,{cap:'원뿔',noDims:true})]}),play:playPour,beats:[
      '원기둥 그릇과 원뿔 컵이 있어요. <span class="kw">밑면도 똑같고 높이도 똑같아요</span>.',
      {say:'원뿔 컵에 물을 가득 담아 원기둥 그릇에 부어요. 🎯 몇 번 부으면 가득 찰까요? 먼저 짐작해 보세요.',task:'guess'},
      {say:'이제 직접 부어 봐요! 🥤 버튼을 눌러요.',task:'pour'},
      {say:'딱 <span class="num">3번</span>이에요. 원뿔 부피는 원기둥의 <b>⅓</b>! 각뿔도 똑같아서 <b>(뿔의 부피) = (밑넓이) × (높이) ÷ 3</b>이에요.',exp:'happy'}]},
    {lv:1,cap:'장면 ② 모선이 아니라 수직 높이! · 뿔대는 큰 뿔 − 작은 뿔',svg:()=>figFrustCone3D(6,3,8,4),play:playFrust,beats:[
      '밑면의 반지름이 6 cm인 원뿔이에요. 그림에 8 cm, 10 cm인 선분이 있어요.',
      {say:'부피를 구할 때 쓰는 높이는 어느 선일까요? 그림에서 눌러 보세요.',task:'h'},
      '부피에는 <span class="warn">수직 높이</span> 8 cm를 써요(10 cm는 모선). 큰 원뿔 부피 = 36π × 8 ÷ 3 = 96π cm³.',
      {say:'빨간 칼을 끌어 원뿔을 밑면과 평행하게 잘라 보세요. 위에 작은 원뿔, 아래에 원뿔대가 생겨요.',task:'cut'},
      {say:'원뿔대 부피 = <span class="kw">큰 원뿔 − 작은 원뿔</span> = 96π − 12π = 84π cm³! 이렇게 빼면 실수가 없어요.',exp:'happy'}],
      ask:{q:'밑면의 반지름 3 cm, 높이 5 cm인 원뿔의 부피는?',choices:['15π cm³','45π cm³','30π cm³'],ans:'15π cm³',hint:'밑넓이(9π) × 높이(5)를 구한 뒤 ÷ 3을 꼭 해요!',ok:'정확해요! 45π ÷ 3 = 15π cm³예요.'}}
  ],
  owlSummary:['뿔의 부피 = (밑넓이) × (높이) ÷ 3 (÷ 3 잊지 마세요!)','원뿔 부피 = r²π × 높이 ÷ 3 (수직 높이 사용)','뿔대 부피 = 큰 뿔 부피 − 작은 뿔 부피'],
  schemaQs:[
    {id:'cq1',q:'밑넓이와 높이가 같은 원기둥 부피가 <b>30π cm³</b>일 때 원뿔 부피는?',fig:()=>({items:[figCyl3D(3,5,{cap:'원기둥 (30π)',noDims:true}),figCone3D(3,5,null,{cap:'원뿔 (?)',noDims:true})]}),choices:['10π cm³','30π cm³','90π cm³'],ans:'10π cm³',hint:'원뿔은 같은 원기둥의 1/3이에요.',why:'맞아요! 30π ÷ 3 = 10π cm³예요.'},
    {id:'cq2',q:'원뿔대의 부피를 구하려면 어떻게 계산할까요?',fig:()=>figFrustCone3D(6,3,8,4,{noDims:true}),choices:['큰 원뿔 부피 − 작은 원뿔 부피','(윗밑넓이+아랫밑넓이)×높이 ÷ 3'],ans:'큰 원뿔 부피 − 작은 원뿔 부피',hint:'자르기 전 큰 뿔에서 위쪽 뾰족한 작은 뿔을 빼요.',why:'맞아요! 큰 뿔 − 작은 뿔로 구해요.'},
    {id:'cq3',q:'뿔의 높이가 반지름 3 cm, 모선 5 cm, 수직 높이 4 cm로 주어졌을 때 부피 식에 넣는 높이는?',fig:()=>figCone3D(3,4,5),choices:['수직 높이 4 cm','모선 5 cm'],ans:'수직 높이 4 cm',hint:'부피는 바닥에서 꼭대기까지의 똑바른 높이를 써요.',why:'맞아요! 겉넓이는 모선, 부피는 수직 높이예요.'}
  ],
  firstGuide:[
    {id:'cfg1',tyNo:1,title:'유형 1 · 각뿔 부피 구하기',problem:'밑면이 <b>4 cm × 5 cm</b> 직사각형이고 높이가 <b>6 cm</b>인 사각뿔 부피는?',fig:hl=>figPyr3D(4,5,6,null,{hl:(hl&&hl.length)?hl:'base'}),
      wantChips:['사각뿔 부피 (cm³)','사각뿔 겉넓이','모서리 수'],wantAns:'사각뿔 부피 (cm³)',wantHl:['base'],
      givenChips:[{k:'a',t:'밑넓이 4×5 = 20',ok:true,hl:'base'},{k:'b',t:'높이 6 cm',ok:true,hl:'all'},{k:'c',t:'뿔이라 ÷ 3',ok:true},{k:'t',t:'사다리꼴',ok:false}],
      teacherEq:'(4 × 5) × 6 ÷ 3 = 120 ÷ 3',pairQ:'식 마지막에 왜 <b>÷ 3</b>을 붙였나요?',pairChoices:['뿔의 부피는 같은 기둥의 1/3이라서','밑면 변이 3개라서'],pairAns:'뿔의 부피는 같은 기둥의 1/3이라서',
      calcPrompt:'120 ÷ 3 = ? (cm³)',calcAns:40,calcTopic:'div',calcExplain:'120 ÷ 3 = <b>40 cm³</b>예요.'},
    {id:'cfg2',tyNo:2,title:'유형 2 · 원뿔 부피 구하기',problem:'밑면 반지름 <b>3 cm</b>, 높이 <b>7 cm</b>인 원뿔 부피(kπ cm³)에서 k를 구하시오.',fig:hl=>figCone3D(3,7,null,{hl:(hl&&hl.length)?hl:'base'}),
      wantChips:['원뿔 부피 (π 앞 숫자)','원뿔 겉넓이','전개도 중심각'],wantAns:'원뿔 부피 (π 앞 숫자)',wantHl:['base'],
      givenChips:[{k:'a',t:'원 밑넓이 9π',ok:true,hl:'base'},{k:'b',t:'높이 7 cm',ok:true,hl:'all'},{k:'c',t:'÷ 3',ok:true},{k:'t',t:'× 2',ok:false}],
      teacherEq:'9π × 7 ÷ 3 = 3π × 7',pairQ:'계산에서 9를 먼저 3으로 약분하면 어떻게 편해지나요?',pairChoices:['3 × 7만 하면 돼서 쉬워요','답이 커져요'],pairAns:'3 × 7만 하면 돼서 쉬워요',
      calcPrompt:'3 × 7 = ? (π 앞 숫자)',calcAns:21,calcTopic:'fracbase',calcExplain:'9π × 7 ÷ 3 = <b>21π cm³</b>예요.'},
    {id:'cfg3',tyNo:4,title:'유형 4 · 원뿔대 부피 구하기',problem:'큰 원뿔(r=6, h=8)에서 위쪽 작은 원뿔(r=3, h=4)을 잘라 낸 원뿔대 부피(kπ cm³)는?',fig:()=>figFrustCone3D(6,3,8,4),
      wantChips:['원뿔대 부피 (π 앞 숫자)','작은 원뿔 부피만','겉넓이'],wantAns:'원뿔대 부피 (π 앞 숫자)',wantHl:[],
      givenChips:[{k:'a',t:'큰 원뿔 36π×8÷3 = 96π',ok:true},{k:'b',t:'작은 원뿔 9π×4÷3 = 12π',ok:true},{k:'t',t:'두 부피 더하기',ok:false}],
      teacherEq:'큰 원뿔 96π − 작은 원뿔 12π',pairQ:'왜 큰 원뿔에서 작은 원뿔을 <b>뺐나요</b>?',pairChoices:['위쪽 작은 원뿔을 잘라 내고 남은 입체라서','작은 뿔이 아래에 있어서'],pairAns:'위쪽 작은 원뿔을 잘라 내고 남은 입체라서',
      calcPrompt:'96 − 12 = ? (π 앞 숫자)',calcAns:84,calcTopic:'sub',calcExplain:'96π − 12π = <b>84π cm³</b>예요.'}
  ],
  stratRows:[
    ['각뿔·원뿔 부피','(밑넓이 × 높이) ÷ 3','÷ 3 전 먼저 약분하면 훨씬 쉬워요'],
    ['부피 → 높이 거꾸로 구하기','부피 × 3 → ÷ 밑넓이','원기둥 부피로 되돌린 뒤 밑넓이로 나누기'],
    ['뿔대 부피','큰 뿔 − 작은 뿔','각각 (밑넓이×높이÷3) 구해서 빼기']
  ],
  worked:{
    1:{no:1,nm:'각뿔의 부피',prob:'사각뿔·삼각뿔 부피 구하기',fig:hl=>figPyr3D(4,5,6,null,{hl:(hl&&hl.length)?hl:'base'}),steps:[{t:'① 밑넓이',hl:['base'],body:'삼각형이면 ÷ 2 먼저!'},{t:'② × 높이',hl:['all'],body:'기둥 부피 계산'},{t:'③ ÷ 3',hl:['all'],body:'뿔이므로 반드시 ÷ 3!'}],pitfall:'⚠️ 삼각뿔에서 밑넓이 ÷ 2와 뿔 ÷ 3 둘 다 빠뜨리지 마세요!'},
    2:{no:2,nm:'원뿔의 부피',prob:'원뿔의 부피 구하기',fig:hl=>figCone3D(3,5,null,{hl:(hl&&hl.length)?hl:'base'}),steps:[{t:'① 원 밑넓이 r²π',hl:['base'],body:'반둘레 × 반지름'},{t:'② × 높이 ÷ 3',hl:['all'],body:'먼저 3으로 약분하면 계산이 간단해요.'},{t:'③ π 확인',hl:['all'],body:'계수 뒤에 π 붙이기'}],pitfall:'⚠️ 반지름 자리에 지름을 그대로 넣는 실수 주의!'},
    3:{no:3,nm:'뿔 높이 거꾸로 구하기',prob:'부피를 알 때 뿔의 높이 구하기',fig:hl=>figCone3D(3,'?',null,{askH:true,hl:(hl&&hl.length)?hl:'base'}),steps:[{t:'① × 3 해서 기둥으로',hl:['all'],body:'뿔 부피 × 3 = 같은 밑면 기둥 부피'},{t:'② ÷ 밑넓이',hl:['base'],body:'기둥 부피 ÷ 밑넓이 = 높이'},{t:'③ 검산',hl:['all'],body:'밑넓이 × 높이 ÷ 3 확인'}],pitfall:'⚠️ 3을 안 곱하고 바로 밑넓이로 나누면 답이 1/3로 작게 나와요!'},
    4:{no:4,nm:'뿔대의 부피',prob:'원뿔대·사각뿔대의 부피 구하기',fig:()=>figFrustCone3D(6,3,8,4),steps:[{t:'① 큰 뿔 부피',hl:[],body:'전체 반지름·전체 높이 사용'},{t:'② 작은 뿔 부피',hl:[],body:'잘린 위쪽 작은 뿔 계산'},{t:'③ 큰 뿔 − 작은 뿔',hl:[],body:'두 부피를 빼서 답 구하기'}],pitfall:'⚠️ 큰 뿔 높이는 "원뿔대 높이 + 위쪽 작은 높이" 전체예요!'}
  },
  compoundList:[
    {id:'C1',nm:'복합 ① · 원뿔 잔 vs 원기둥 잔 용량 비교',sub:'같은 높이·다른 지름일 때 부피 차 비교'},
    {id:'C2',nm:'복합 ② · 사다리꼴 회전체의 부피',sub:'원기둥+원뿔 또는 큰 원뿔−작은 원뿔로 부피 계산'},
    {id:'C3',nm:'복합 ③ · 잘라 낸 원뿔 · 정육면체 치즈 무게',sub:'원뿔에서 90° 잘라 남기기 / 정육면체에서 삼각뿔 절단'}
  ],
  genCompound:{
    C1:seed=>{
      const r=(seed*1664525+1013904223)>>>0,dCone=pick_(r,[6,12]),dCyl=dCone===12?8:4,h=pick_(r,[6,9,12]);
      const r1=dCone/2,r2=dCyl/2,vCone=r1*r1*h/3,vCyl=r2*r2*h,diff=Math.abs(vCyl-vCone);
      return{id:'C1',combo:[2,3],comboWhy:'① 지름→반지름으로 원뿔·원기둥 부피를 각각 구하고(유형 2) → ② 두 잔의 차이 비교(유형 3)',ptype:'cone:c1',
        title:`밑면 지름 <b>${dCone} cm</b>, 높이 <b>${h} cm</b>인 원뿔 잔과 밑면 지름 <b>${dCyl} cm</b>, 높이 <b>${h} cm</b>인 원기둥 잔 부피의 <b>차</b>를 구하시오.`,
        fig:{svg:()=>twoGlassesSVG(dCone,dCyl,h)},finalQ:'두 잔 부피의 차는 몇 cm³인가요?',
        steps:[
          {tag:'1단계 · 원뿔 잔 부피 (반지름 '+r1+')',q:`${r1*r1}π × ${h} ÷ 3 = ?`,type:'pi',ans:vCone,suffix:'cm³',hint:`지름 ${dCone}의 반지름은 ${r1} cm`},
          {tag:'2단계 · 원기둥 잔 부피 (반지름 '+r2+')',q:`${r2*r2}π × ${h} = ?`,type:'pi',ans:vCyl,suffix:'cm³',hint:`지름 ${dCyl}의 반지름은 ${r2} cm`},
          {tag:'3단계 · 부피 차 구하기',q:`|${vCyl}π − ${vCone}π| = ?`,type:'pi',ans:diff,suffix:'cm³',hint:`큰 쪽에서 작은 쪽 빼기`,ok:`부피 차는 ${diff}π cm³예요!`}
        ]};
    },
    C2:seed=>{
      const r=(seed*22695477+1)>>>0,specs=[[6,3,8,4],[6,3,6,3],[9,3,6,2]];
      const [R,rr,Hb,Hc]=specs[r%specs.length],vB=R*R*Hb/3,vC=rr*rr*Hc/3,ans=vB-vC;
      return{id:'C2',combo:[2,4],comboWhy:'① 큰 원뿔·작은 원뿔을 각각 구하고(유형 2) → ② 뿔대 부피 빼기(유형 4)',ptype:'cone:c2',
        title:`아랫변 ${R} cm, 윗변 ${rr} cm, 높이 ${Hb-Hc} cm인 직각사다리꼴을 1회전 시킨 원뿔대(전체 높이 ${Hb}, 위 잘린 높이 ${Hc})의 <b>부피</b>를 구하시오.`,
        fig:figFrustCone3D(R,rr,Hb,Hc),finalQ:'회전체의 부피는 몇 cm³인가요?',
        steps:[
          {tag:'1단계 · 큰 원뿔 부피',q:`반지름 ${R}, 전체 높이 ${Hb} 원뿔 부피 = ?`,type:'pi',ans:vB,suffix:'cm³',hint:`${R*R} × ${Hb} ÷ 3π`},
          {tag:'2단계 · 위쪽 작은 원뿔 빼기',q:`${vB}π − (${rr*rr}π×${Hc}÷3 = ${vC}π) = ?`,type:'pi',ans:ans,suffix:'cm³',hint:`${vB} − ${vC}π`,ok:`${ans}π cm³`}
        ]};
    },
    C3:seed=>{
      const r=(seed*1103515245+12345)>>>0,a=[3,6][r%2],vCube=a*a*a,vPyr=vCube/6,rem=vCube-vPyr;
      return{id:'C3',combo:[1,4],comboWhy:'① 삼각뿔 절단 부피를 구하고(유형 1) → ② 전체 정육면체에서 빼기(유형 4)',ptype:'cone:c3',
        title:`한 모서리가 <b>${a} cm</b>인 정육면체 모양의 치즈에서 한 꼭짓점과 이웃한 세 꼭짓점을 지나도록 삼각뿔 모양을 잘라 내었어요. <b>남은 치즈의 부피</b>를 구하시오.`,
        fig:figCutCube3D(a),finalQ:'남은 치즈의 부피는 몇 cm³인가요?',
        steps:[
          {tag:'1단계 · 정육면체 전체 부피',q:`${a} × ${a} × ${a} = ?`,type:'num',ans:vCube,suffix:'cm³',hint:`${a*a} × ${a}`},
          {tag:'2단계 · 잘라 낸 삼각뿔 부피 (전체 ÷ 6)',q:`삼각뿔 부피 = (${a}×${a}÷2) × ${a} ÷ 3 = ?`,type:'num',ans:vPyr,suffix:'cm³',hint:`${vCube} ÷ 6`},
          {tag:'3단계 · 남은 치즈 부피',q:`${vCube} − ${vPyr} = ?`,type:'num',ans:rem,suffix:'cm³',hint:`${vCube} − ${vPyr}`,ok:`${rem} cm³`}
        ]};
    }
  },
  t3PracticeCids:['C1','C2'],
  /* [T104] 🌿 유형 1 · 2만 계단(목표 문제 → 직행 또는 계단). 문제는 lessons/_solid/ladder.js */
  ladder:window.HG_LES._solidLadder.cone
});
})();
