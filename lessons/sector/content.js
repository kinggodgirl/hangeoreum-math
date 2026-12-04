/* [T78] 차시 sector — 글(내용): 부엉 쌤 장면 말, 문항, 따라 풀기, 대표 예제, 핵심 정리 + 등록(HG_TRACKS.register).
 * 그림·조작·생성기는 lessons/_circle/parts.js · 같은 폴더 parts.js (먼저 불러요). 숫자를 바꾸면 옆 그림(fig) 숫자도 같이 바꿔요.
 */
(()=>{
'use strict';
const {secFigS}=window.HG_LES._circle;
const {S1_CH,leafSVG,owlSecScene,pick,playSecPiece,sectorRapid,shuf,squareCornerSVG,t1Arc,t1Circ,t1Half}=window.HG_LES.sector;

  /* ── 3차시 sector 등록 ── */
  HG_TRACKS.register('sector',{
    kind:'proc',
    /* [T23] 복합 문제는 푸는 길이 여러 가지(예: C1은 유형 4→5도, 유형 3→2도 돼요)라 '어느 두 유형?' 고르기를 빼요 */
    comboPick:false,
    schemaRapid:{n:8,kinds:10,title:'무엇을 구할까요?',q:'이 문제에서 <b>구해야 하는 것</b>과 <b>답의 단위</b>를 고르세요.',
      choices:S1_CH,check:[2,3,4,5,8],make:(k,seed)=>sectorRapid(k,Math.floor(seed/10))},
    t1Check:[t1Circ(5),t1Arc(8),t1Half(3)],
    compoundBridgeNo:6,
    /* [T21] 부엉 쌤 그림극: 둘레를 펴 보고(π), 잘라 붙이고(넓이), 조각으로 나누고(중심각/360), 둘레를 한 바퀴 따라가요 */
    owlScenes:[
      {lv:1,cap:'장면 ① 다시 떠올리기: 원의 둘레 = 지름 × π',svg:()=>owlSecScene(1),
      play:HG_PICK({key:'times',at:1,predict:true,choices:['약 2배','약 3배','약 6배'],goal:'원의 둘레는 지름의 몇 배쯤일까요?',ans:'약 3배',ok:'좋은 예상이에요! 둘레를 펴서 확인해 봐요.',no:'이제 둘레를 펴서 확인해 봐요.'}),beats:[
        '초등학교에서 배운 <b>원의 둘레</b>를 다시 떠올려 봐요. 반지름이 <span class="num">6 cm</span>인 원이에요. 주황색 선이 원의 <b>둘레</b>예요.',
        {say:'중심 O를 지나는 지름은 6 × 2 = <span class="num">12 cm</span>예요.',task:'times'},
        '둘레를 쭉 펴서 지름과 비교해 보면 지름 3개보다 조금 더 길어요. 약 3.14배, 이 수가 <b>π</b>예요.',
        {say:'<b>둘레</b> 하면 <b>π</b>를 떠올려요! π는 <span class="kw">지름을 원의 둘레로 바꾸는 마법의 수</span>예요. 그래서 <b>원의 둘레 = 지름 × π</b>, 이 원의 둘레는 12 × π = <span class="num">12π cm</span>예요.',exp:'happy'}]},
      {lv:1,cap:'장면 ② 다시 떠올리기: 원의 넓이 = 반둘레 × 반지름',svg:()=>owlSecScene(2),
      play:HG_PICK({key:'shape',at:0,predict:true,choices:['직사각형','삼각형','원'],goal:'8조각을 위아래로 엇갈려 붙이면 어떤 모양에 가까울까요?',ans:'직사각형',ok:'좋은 예상이에요! 붙여서 확인해 봐요.',no:'이제 붙여서 확인해 봐요.'}),beats:[
        {say:'이번에는 <b>원의 넓이</b>를 다시 떠올려요. 원을 피자처럼 똑같이 8조각으로 잘라요.',task:'shape'},
        '조각을 위아래로 엇갈려 붙이면 직사각형에 가까워져요. 많이 자를수록 더 직사각형이 돼요.',
        '가로는 둘레의 반, 곧 <span class="kw">반둘레(반지름 × π)</span>이고 세로는 <span class="kw">반지름</span>이에요.',
        {say:'그래서 <b>원의 넓이 = 반둘레 × 반지름</b>이에요. 반지름이 6이면 6π × 6 = <span class="num">36π cm²</span>예요.',exp:'happy'}]},
      {lv:1,cap:'장면 ③ 부채꼴은 원의 (중심각/360) 조각',svg:()=>owlSecScene(3),play:playSecPiece,beats:[
        '장면 ①, ②의 원이에요. 반지름 <span class="num">6 cm</span>, 둘레 <span class="num">12π cm</span>, 넓이 <span class="num">36π cm²</span>예요.',
        {say:'빨간 점을 끌어서 부채꼴을 만들어 보세요. 원을 몇 조각 낸 것 중 1조각인지 보여요.',task:'free'},
        {say:'🎯 말한 조각이 되게 부채꼴을 만들어 보세요.',task:'piece'},
        '중심각이 60°면 원의 <span class="num">60/360</span>, 곧 6조각 중 1조각이에요. 그래서 호의 길이도 넓이도 <b>원 전체 × (중심각/360)</b>이에요.',
        {say:'이번엔 거꾸로! 🎯 호의 길이에 맞게 부채꼴을 만들어 보세요.',task:'arc'},
        {say:'넓이도 똑같이 원의 넓이 36π에 <span class="kw">중심각/360</span>을 곱하면 돼요. 60°면 36π × 60/360 = <b>6π cm²</b>예요.',exp:'happy'}]},
      {lv:2,cap:'장면 ④ 중심각을 모를 때: 호의 반 × 반지름',svg:()=>owlSecScene(4),beats:[
        '이번에는 중심각을 몰라요. 반지름 r와 호의 길이 l만 알아요.',
        '부채꼴도 잘게 잘라 엇갈려 붙이면 직사각형에 가까워져요.',
        '가로는 <span class="kw">호의 반(½ l)</span>, 세로는 <span class="kw">반지름 r</span>이에요. 그래서 <b>부채꼴의 넓이 = 호의 반 × 반지름</b>이에요.'],
        ask:{q:'반지름이 6 cm, 호의 길이가 4π cm인 부채꼴의 넓이는?',choices:['12π cm²','24π cm²','6π cm²','4π cm²'],ans:'12π cm²',hint:'호의 반(2π)에 반지름(6)을 곱해요.',ok:'맞아요! 호의 반 2π × 반지름 6 = 12π cm²예요.'}},
      {lv:2,cap:'장면 ⑤ 둘레는 한 바퀴 빙 둘러요',exp:'warn',svg:()=>owlSecScene(5),
      play:HG_PICK({key:'lines',at:0,predict:true,choices:['2개','3개','4개'],goal:'둘레는 선 몇 개로 이루어져 있을까요?',ans:'4개',ok:'좋은 예상이에요! 하나씩 따라가 봐요.',no:'이제 하나씩 따라가며 세어 봐요.'}),beats:[
        {say:'색칠한 도형의 <b>둘레</b>를 구해 볼게요. 둘레는 도형을 한 바퀴 빙 둘러싼 선이에요.',task:'lines'},
        '먼저 바깥쪽 <span class="kw">① 큰 호</span>를 따라가요.',
        '다음은 안쪽 <span class="kw">② 작은 호</span>예요.',
        {say:'마지막으로 <span class="warn">③, ④ 곧은 선분 2개</span>! 이걸 빼먹기 쉬워요. 둘레 = 큰 호 + 작은 호 + 선분 2개예요.',exp:'warn'}]}
    ],
    owlSummary:['둘레 하면 π! π는 지름을 원의 둘레로 바꾸는 마법의 수 → 원 둘레 = 지름 × π / 원 넓이 = 반둘레(rπ) × 반지름(r)','부채꼴 호·넓이 = 원 전체 × (중심각 / 360)','중심각 모를 때 부채꼴 넓이 = (호의 반) × (반지름)','색칠한 도형 둘레 = 모든 둥근 호 + 곧은 직선 변 모두 더하기!'],
    schemaQs:[
      {id:'ssq1',q:'이 부채꼴 모양 색칠 부분의 <b>둘레</b>를 구할 때 더해야 하는 선은?',fig:()=>secFigS(8,4,60,{askPerim:true}),choices:['큰 호 + 작은 호 + 양쪽 직선 2개','큰 호 − 작은 호','큰 호 + 작은 호만','큰 호 + 양쪽 직선 2개'],ans:'큰 호 + 작은 호 + 양쪽 직선 2개',hint:'둘레는 색칠한 부분을 둘러싼 바깥 경계 선 전체예요.',why:'맞아요! 둥근 호 2개와 양옆의 곧은 선분 2개를 모두 더해야 둘레예요.'},
      {id:'ssq2',q:'중심각을 모르고 <b>반지름 6 cm, 호 4π cm</b>만 알 때 부채꼴 넓이를 구하는 방법은?',fig:()=>secFigS(6,null,120,{arcLab:'호 4π',rLab:'6 cm'}),choices:['(호의 반) × 반지름 = 2π × 6','호 × 반지름 = 4π × 6','지름 × π','(호의 반) × 지름 = 2π × 12'],ans:'(호의 반) × 반지름 = 2π × 6',hint:'직사각형으로 바꾸면 가로가 "호의 반"이에요.',why:'맞아요! S = (호의 반) × 반지름으로 중심각 없이도 바로 구해요.'},
      {id:'ssq3',q:'한 변 6 cm 정사각형에서 사분원을 뺀 색칠 부분의 넓이는 어떻게 구할까요?',fig:()=>squareCornerSVG(6),choices:['정사각형 넓이 − 사분원 넓이','정사각형 넓이 + 사분원 넓이','정사각형 넓이 − 원 전체 넓이','사분원 넓이 − 정사각형 넓이'],ans:'정사각형 넓이 − 사분원 넓이',hint:'전체 네모에서 흰 부채꼴을 오려 내면 남는 부분이에요.',why:'맞아요! 전체 넓이에서 빈 부분을 빼면 돼요.'}
    ],
    firstGuide:[
      {id:'sfg1',tyNo:1,title:'유형 1 · 원의 둘레와 넓이',
        problem:'반지름의 길이가 <b>5 cm</b>인 원의 <b>둘레의 길이</b>를 구하시오.',
        fig:()=>secFigS(5,null,360,{rLab:'5 cm',askPerim:true}),wantChips:['원의 둘레의 길이','원의 넓이','중심각'],wantAns:'원의 둘레의 길이',wantHl:[],
        givenChips:[{k:'r',t:'반지름 5 cm',ok:true},{k:'f',t:'둘레 = 지름 × π',ok:true},{k:'t',t:'중심각 60°',ok:false}],
        teacherEq:'지름 = 5 × 2 = 10 → 둘레 = 지름 × π',pairQ:'둘레를 구할 때 반지름 5를 왜 먼저 2배 했나요?',
        pairChoices:['π는 지름을 둘레로 바꾸니까','넓이 공식을 쓰려고'],pairAns:'π는 지름을 둘레로 바꾸니까',
        calcPrompt:'원의 둘레의 길이는 몇 cm인가요? (π를 붙여 써요. 예: 8π)',calcAns:10,calcTopic:'pi',calcExplain:'지름 10 × π = <b>10π cm</b>예요.'},
      {id:'sfg2',tyNo:2,title:'유형 2 · 부채꼴 호의 길이',
        problem:'반지름이 <b>6 cm</b>, 중심각이 <b>60°</b>인 부채꼴의 <b>호의 길이</b>를 구하시오.',
        fig:()=>secFigS(6,null,60,{arcLab:'? cm',rLab:'6 cm',askArc:true}),wantChips:['부채꼴의 호의 길이','부채꼴의 넓이','지름'],wantAns:'부채꼴의 호의 길이',wantHl:[],
        givenChips:[{k:'r',t:'반지름 6 cm (지름 12)',ok:true},{k:'a',t:'중심각 60° (1/6 조각)',ok:true},{k:'t',t:'높이 8 cm',ok:false}],
        teacherEq:'원 둘레 12π × 60/360 = 12π × 1/6 = 2π',pairQ:'왜 원 둘레 12π에 <b>60/360</b>을 곱했나요?',
        pairChoices:['부채꼴은 원 전체 360° 중 60°만큼이라서','반지름이 6 cm라서'],pairAns:'부채꼴은 원 전체 360° 중 60°만큼이라서',
        calcPrompt:'호의 길이는 몇 cm인가요? (π를 붙여 써요. 예: 8π)',calcAns:2,calcTopic:'frac',calcExplain:'12π × 60/360 = 12π × 1/6 = <b>2π cm</b>예요.'},
      {id:'sfg3',tyNo:4,title:'유형 4 · 호의 길이로 부채꼴 넓이 구하기',
        problem:'반지름이 <b>5 cm</b>, 호의 길이가 <b>6π cm</b>인 부채꼴의 <b>넓이</b>를 구하시오.',
        fig:()=>secFigS(5,null,120,{arcLab:'6π cm',rLab:'5 cm'}),wantChips:['부채꼴의 넓이','중심각의 크기','원의 둘레'],wantAns:'부채꼴의 넓이',wantHl:[],
        givenChips:[{k:'r',t:'반지름 5 cm',ok:true},{k:'l',t:'호의 길이 6π cm',ok:true},{k:'t',t:'중심각 90°',ok:false}],
        teacherEq:'가로(호의 반 3π) × 세로(반지름 5) = 15π',pairQ:'식에서 <b>3π</b>는 어떻게 나온 수인가요?',
        pairChoices:['호의 길이 6π의 반','반지름 5의 반'],pairAns:'호의 길이 6π의 반',
        calcPrompt:'부채꼴의 넓이는 몇 cm²인가요? (π를 붙여 써요. 예: 8π)',calcAns:15,calcTopic:'pi',calcExplain:'(호의 반 3π) × (반지름 5) = <b>15π cm²</b>예요.'}
    ],
    stratRows:[
      ['반지름 r·중심각 x','원 전체 × x/360','둘레(지름×π) 또는 넓이(반둘레×반지름) × (x/360)'],
      ['중심각 모르고 r·호 l','직사각형 생각','(호의 반) × (반지름)'],
      ['반지름 r·호 l → 중심각','호 ÷ 원 둘레','360° × (호 / 원 둘레)'],
      ['색칠한 부분 둘레·넓이','전체 − 빈 부분','넓이는 빼기/더하기, 둘레는 직선 변까지 모두 더하기!']
    ],
    worked:{
      1:{no:1,nm:'원의 둘레와 넓이',prob:'반지름이 6 cm인 원의 둘레와 넓이를 구하시오.',fig:()=>secFigS(6,null,360,{rLab:'6 cm'}),
        steps:[{t:'① 둘레: 지름 × π',hl:[],body:'반지름 6 → 지름 <b>12 cm</b> → 둘레 <b>12π cm</b>'},{t:'② 넓이: 가로 = 반둘레',hl:[],body:'반둘레 = <b>6π cm</b>'},{t:'③ 가로 × 세로(반지름)',hl:[],body:'6π × 6 = <b>36π cm²</b>'}],
        pitfall:'⚠️ 자주 하는 실수: 넓이와 둘레 공식(12π vs 36π)을 바꾸어 쓰지 마세요!'},
      2:{no:2,nm:'반지름·중심각 → 호의 길이',prob:'반지름 6 cm, 중심각 60°인 부채꼴의 호의 길이는?',fig:()=>secFigS(6,null,60,{arcLab:'? cm',rLab:'6 cm',askArc:true}),
        steps:[{t:'① 원 전체 둘레',hl:[],body:'지름 12 × π = <b>12π cm</b>'},{t:'② 몇 분의 몇 조각?',hl:[],body:'60/360 = <b>1/6</b>'},{t:'③ 곱하기',hl:[],body:'12π × 1/6 = <b>2π cm</b>'}],
        pitfall:'⚠️ 자주 하는 실수: 답에 π를 빼먹지 않도록 꼭 확인해요!'},
      3:{no:3,nm:'반지름·중심각 → 넓이',prob:'반지름 6 cm, 중심각 60°인 부채꼴의 넓이는?',fig:()=>secFigS(6,null,60,{rLab:'6 cm'}),
        steps:[{t:'① 원 전체 넓이',hl:[],body:'가로 6π × 세로 6 = <b>36π cm²</b>'},{t:'② 몇 분의 몇 조각?',hl:[],body:'60/360 = <b>1/6</b>'},{t:'③ 곱하기',hl:[],body:'36π × 1/6 = <b>6π cm²</b>'}],
        pitfall:'⚠️ 자주 하는 실수: 둘레(12π)를 놓고 × 1/6 하면 호의 길이가 나와요.'},
      4:{no:4,nm:'호의 길이로 넓이 구하기',prob:'반지름 6 cm, 호 4π cm인 부채꼴의 넓이는?',fig:()=>secFigS(6,null,120,{arcLab:'4π cm',rLab:'6 cm'}),
        steps:[{t:'① 가로 = 호의 반',hl:[],body:'4π ÷ 2 = <b>2π cm</b>'},{t:'② 세로 = 반지름',hl:[],body:'<b>6 cm</b>'},{t:'③ 곱하기',hl:[],body:'2π × 6 = <b>12π cm²</b>'}],
        pitfall:'⚠️ 자주 하는 실수: ½(호의 반)을 잊고 4π × 6 = 24π로 쓰기 쉬워요!'},
      5:{no:5,nm:'호의 길이로 중심각 구하기',prob:'반지름 6 cm, 호 4π cm인 부채꼴의 중심각은?',fig:()=>secFigS(6,null,120,{arcLab:'4π cm',rLab:'6 cm'}),
        steps:[{t:'① 원 둘레 구하기',hl:[],body:'지름 12 × π = <b>12π cm</b>'},{t:'② 호 ÷ 원 둘레 약분',hl:[],body:'4π / 12π = <b>1/3</b>'},{t:'③ 360° × 분수',hl:[],body:'360° × 1/3 = <b>120°</b>'}],
        pitfall:'⚠️ 자주 하는 실수: 호의 반으로 나누지 말고 원래 호의 길이(4π)를 그대로 써요.'},
      6:{no:6,nm:'색칠한 부분의 넓이 (큰 것 − 작은 것)',prob:'반지름 8 cm, 4 cm, 중심각 90°인 두 부채꼴 사이 넓이',fig:()=>secFigS(8,4,90,{rLab:'8 cm'}),
        steps:[{t:'① 큰 부채꼴 넓이',hl:[],body:'64π × 90/360 = 64π × 1/4 = <b>16π cm²</b>'},{t:'② 작은 부채꼴 넓이',hl:[],body:'16π × 90/360 = 16π × 1/4 = <b>4π cm²</b>'},{t:'③ 빼기 (둘레는 직선도!)',hl:[],body:'16π − 4π = <b>12π cm²</b>'}],
        pitfall:'⚠️ 자주 하는 실수: 넓이는 빼고, 둘레를 물을 때는 작은 호도 <b>더하기</b> + 직선 2개도 더해요!'}
    },
    compoundList:[
      {id:'C1',nm:'복합 ① · 넓이로 호·중심각 거꾸로 구하기',sub:'반지름과 넓이로 호의 길이를 구하고 중심각까지 거꾸로 구하기'},
      {id:'C2',nm:'복합 ② · 색칠한 부분의 둘레',sub:'큰 호 + 작은 호 + 곧은 선분 2개'},
      {id:'C3',nm:'복합 ③ · 정사각형 − 사분원',sub:'전체에서 빈 부분 빼기'},
      {id:'C4',nm:'복합 ④ · 나뭇잎 모양의 넓이',sub:'사분원 2개 − 정사각형'}
    ],
    genCompound:{
      C1:seed=>{
        const r=(seed*1664525+1013904223)>>>0;
        const rr=[3,4,6][r%3],l=rr===3?pick(r,[2,4]):rr===4?pick(r,[2,4,6]):pick(r,[2,4,6]);
        const S=l*rr/2,ang=Math.round(360*l/(2*rr));
        if(!Number.isInteger(S)||ang>=360)return HG_TRACKS.specs.sector.genCompound.C1(seed+1);
        return{id:'C1',combo:[4,5],comboWhy:'① 호의 반 × 반지름 = 넓이 식으로 호를 찾고(유형 4) → ② 중심각 거꾸로 구하기(유형 5)',ptype:'sector:c1',
          title:`반지름이 <b>${rr} cm</b>이고 넓이가 <b>${S}π cm²</b>인 부채꼴의 호의 길이와 중심각의 크기를 차례로 구하시오.`,
          fig:{svg:()=>secFigS(rr,null,ang,{rLab:`${rr} cm`,noAng:true})},finalQ:'부채꼴의 중심각의 크기는 몇 도인가요?',
          steps:[
            {tag:'1단계 · 호의 반 구하기',q:`(호의 반) × ${rr} = ${S}π → 호의 반은?`,type:'pi',ans:l/2,suffix:'cm',hint:`${S} ÷ ${rr}π`},
            {tag:'2단계 · 호의 길이 구하기',q:'부채꼴의 호의 길이는?',type:'pi',ans:l,suffix:'cm',hint:`(${l/2}π) × 2`},
            {tag:'3단계 · 중심각 거꾸로 구하기',q:`호 ${l}π는 원 둘레 ${2*rr}π의 몇 분의 몇인가요? 중심각은 몇 도?`,type:'num',ans:ang,suffix:'°',hint:`360 × (${l} ÷ ${2*rr})`,ok:`호 ${l}π cm, 중심각 ${ang}°`}
          ]};
      },
      C2:seed=>{
        /* [T20] S7 둘레: 곧은 선분까지 빠짐없이 */
        const r=(seed*22695477+1)>>>0,rr=[2,4,6][r%3],R=2*rr,th=[90,180][(r>>>3)%2];
        const aB=R*th/180,aS=rr*th/180,sum=aB+aS,seg=2*(R-rr),piS=n=>n===1?'π':n+'π';
        const ans=`${piS(sum)} + ${seg}`;
        return{id:'C2',combo:[2,6],comboWhy:'① 큰 호와 작은 호의 길이를 각각 구하고(유형 2) → ② 색칠한 도형의 테두리를 빠짐없이 모으기(유형 6)',ptype:'sector:c2',
          title:`중심각의 크기가 ${th}°이고 반지름의 길이가 각각 ${R} cm, ${rr} cm인 두 부채꼴로 만든 색칠한 부분의 둘레의 길이를 구하시오.`,
          fig:{svg:()=>secFigS(R,rr,th,{askPerim:true})},finalQ:'색칠한 부분의 둘레의 길이는 몇 cm인가요?',
          steps:[
            {tag:'1단계 · 큰 호의 길이',q:`반지름 ${R} cm, 중심각 ${th}°인 큰 호의 길이는?`,type:'pi',ans:aB,suffix:'cm',hint:'원의 둘레(지름 × π)에 중심각/360을 곱해요.'},
            {tag:'2단계 · 작은 호의 길이',q:`반지름 ${rr} cm, 중심각 ${th}°인 작은 호의 길이는?`,type:'pi',ans:aS,suffix:'cm',hint:'큰 호와 같은 방법으로 구해요.'},
            {tag:'3단계 · 곧은 선분',q:'양쪽 곧은 선분 2개의 길이의 합은?',type:'num',ans:seg,suffix:'cm',hint:'곧은 선분 하나는 큰 반지름 − 작은 반지름이에요.'},
            {tag:'4단계 · 둘레 모으기',q:'색칠한 부분의 둘레의 길이는? (단위 cm)',type:'choice',choices:shuf(r,[ans,piS(sum),`${piS(aB-aS)} + ${seg}`,`${piS(sum)} + ${2*R}`]),ans,hint:'테두리를 한 바퀴 따라가며 굽은 선과 곧은 선을 모두 모아요.',ok:`큰 호 ${piS(aB)} + 작은 호 ${piS(aS)} + 곧은 선분 ${seg} cm = (${ans}) cm예요.`}
          ]};
      },
      C3:seed=>{
        /* [T20] S6 정사각형 − 사분원: 마지막 답까지 */
        const r=(seed*1103515245+12345)>>>0,a=[2,4,6,8][r%4],sq=a*a,qtr=sq/4,piS=n=>n===1?'π':n+'π';
        const ans=`${sq} − ${piS(qtr)}`;
        return{id:'C3',combo:[3,6],comboWhy:'① 사분원(90°)의 넓이를 구하고(유형 3) → ② 정사각형에서 빼기(유형 6)',ptype:'sector:c3',
          title:`한 변의 길이가 ${a} cm인 정사각형에서 한 꼭짓점을 중심으로 하고 반지름의 길이가 ${a} cm인 사분원을 뺀 색칠한 부분의 넓이를 구하시오.`,
          fig:{svg:()=>squareCornerSVG(a)},finalQ:'색칠한 부분의 넓이는 몇 cm²인가요?',
          steps:[
            {tag:'1단계 · 정사각형의 넓이',q:'정사각형의 넓이는?',type:'num',ans:sq,suffix:'cm²',hint:'한 변 × 한 변'},
            {tag:'2단계 · 사분원의 넓이',q:`반지름 ${a} cm, 중심각 90°인 사분원의 넓이는?`,type:'pi',ans:qtr,suffix:'cm²',hint:'원의 넓이를 4로 나눠요.'},
            {tag:'3단계 · 빼기',q:'색칠한 부분의 넓이는? (단위 cm²)',type:'choice',choices:shuf(r,[ans,`${sq} − ${piS(sq)}`,`${piS(qtr)} − ${sq}`,`${sq} + ${piS(qtr)}`]),ans,hint:'전체에서 비어 있는 부분을 빼요.',ok:`정사각형 ${sq} cm²에서 사분원 ${piS(qtr)} cm²를 빼서 (${ans}) cm²예요.`}
          ]};
      },
      C4:seed=>{
        /* [T20] S9 나뭇잎 = 사분원 2개 − 정사각형 */
        const r=(seed*1664525+1013904223)>>>0,a=[2,4,6,8][r%4],sq=a*a,q=sq/4,piS=n=>n===1?'π':n+'π';
        const ans=`${piS(2*q)} − ${sq}`;
        return{id:'C4',combo:[3,6],comboWhy:'① 사분원 하나의 넓이를 구하고(유형 3) → ② 겹친 부분 = 사분원 2개 − 정사각형(유형 6)',ptype:'sector:c4',
          title:`한 변의 길이가 ${a} cm인 정사각형 ABCD에서 두 꼭짓점 B, D를 각각 중심으로 하고 반지름의 길이가 ${a} cm인 사분원을 그렸다. 색칠한 부분의 넓이를 구하시오.`,
          fig:{svg:()=>leafSVG(a)},finalQ:'색칠한 부분의 넓이는 몇 cm²인가요?',
          steps:[
            {tag:'1단계 · 사분원 하나의 넓이',q:`반지름 ${a} cm인 사분원 하나의 넓이는?`,type:'pi',ans:q,suffix:'cm²',hint:'원의 넓이를 4로 나눠요.'},
            {tag:'2단계 · 정사각형의 넓이',q:'정사각형 ABCD의 넓이는?',type:'num',ans:sq,suffix:'cm²',hint:'한 변 × 한 변'},
            {tag:'3단계 · 겹친 부분 구하기',q:'두 사분원을 더하면 정사각형보다 색칠한 부분만큼 넘쳐요. 색칠한 부분의 넓이는? (단위 cm²)',type:'choice',choices:shuf(r,[ans,`${piS(4*q)} − ${sq}`,`${sq} − ${piS(q)}`,`${piS(2*q)} + ${sq}`]),ans,hint:'사분원 2개를 겹쳐 놓으면 겹친 부분이 두 번 세어져요.',ok:`사분원 2개(${piS(2*q)}) − 정사각형(${sq}) = (${ans}) cm²예요.`}
          ]};
      }
    },
    t3PracticeCids:['C2','C4'],
    /* [T105] 🌿 유형 1 ~ 4 계단(목표 문제 → 직행 또는 계단). 유형 5는 그 자체가 거꾸로 꼴이라 예전 그대로. 문제는 lessons/_circle/ladder.js */
    ladder:window.HG_LES._circleLadder.sector
  });
})();
