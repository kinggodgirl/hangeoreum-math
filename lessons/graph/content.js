/* [T78] 차시 graph — 글(내용): 부엉 쌤 장면 말, 문항, 따라 풀기, 대표 예제, 핵심 정리 + 등록(HG_TRACKS.register).
 * 그림·조작·생성기는 lessons/_graph/parts.js · 같은 폴더 parts.js (먼저 불러요). 숫자를 바꾸면 옆 그림(fig) 숫자도 같이 바꿔요.
 */
(()=>{
'use strict';
const {pick_}=window.HG_LES._graph;
const {btStatic,owlWalkGraph,playBottle,playWalk,segGraph,wkStatic}=window.HG_LES.graph;
const {t1FromSchema}=window.HG_LES._graph;

/* [T256] 🌱 그래프 그림: 가로 시간(분), 세로 집에서 떨어진 거리(m) */
const GX=[1,2,3,4,5,6,7,8],GY3=[100,200,300];
const G_A={pts:[[0,0],[3,300],[5,300],[8,0]],T:8,D:300,xs:GX,ys:GY3},G_B={pts:[[0,0],[2,200],[6,200],[8,0]],T:8,D:300,xs:GX,ys:GY3},
  G_C={pts:[[0,0],[3,300],[7,300],[10,0]],T:10,D:300,xs:[1,2,3,4,5,6,7,8,9,10],ys:GY3};
/* 구별하기(능력 G1): 주황 구간에서 거리가 어떻게 변하는지. 함정 = 높은 곳의 수평(높으면 증가) · 높은 곳에서 시작하는 내리막 · 낮은 곳의 오르막 */
const G_CH=['증가한다','감소한다','변하지 않는다'];
const G_SH=[[[0,0],[3,300],[5,300],[8,0]],[[0,100],[2,100],[5,300],[8,300]],[[0,300],[3,100],[6,100],[8,200]],[[0,0],[2,200],[6,200],[8,100]]];
const G_K=[[0,0,0,'왼쪽에서 오른쪽으로 갈 때 선이 위로 올라가요. 거리가 늘어나요.'],[0,1,2,'높은 곳에 있어도 선이 수평이면 거리는 그대로예요.'],[0,2,1,'선이 오른쪽 아래로 내려가요. 거리가 줄어들어요.'],
  [1,0,2,'선이 수평이에요. 시간이 흘러도 거리는 그대로예요.'],[2,0,1,'높은 곳에서 시작해도 선이 아래로 내려가면 줄어드는 거예요.'],[2,2,0,'낮은 곳에 있어도 선이 위로 올라가면 늘어나는 거예요.'],
  [3,1,2,'선이 수평이에요. 거리는 그대로예요.'],[3,2,1,'선이 오른쪽 아래로 내려가요. 거리가 줄어들어요.']];
const graphRapid={n:6,kinds:8,q:'<b>주황색으로 표시한 부분</b>에서 거리는 어떻게 변하는지 고르시오.',choices:G_CH,check:[1,4,5],
  make(k,seed){const [sh,sg,an,why]=G_K[k],m=seed%2?2:1;return{fig:segGraph({pts:G_SH[sh].map(([t,d])=>[t,d*m]),T:8,D:300*m,xs:GX,ys:GY3.map(v=>v*m),seg:sg}),ans:G_CH[an],why}}};

/* ── 2차시 graph ── */
HG_TRACKS.register('graph',{
  kind:'proc',
  /* [T54] 조작 그림: 약속(가로·세로의 뜻)은 먼저 알려 주고, 선 모양 ↔ 움직임은 직접 움직여 본 뒤 이름 붙이기 */
  owlScenes:[
    {lv:1,cap:'장면 ① 그래프로 움직임을 읽으려면?',svg:wkStatic,play:playWalk,beats:[
      {say:'이 그래프의 가로는 <span class="kw">시간</span>, 세로는 <span class="kw">집에서 떨어진 거리</span>예요. 그래프 위 점 하나는 "그 시각에 집에서 얼마나 떨어져 있었나"를 알려 줘요.'},
      {say:'빨간 점을 끌어 시간을 움직여 보세요. 위의 아이가 어떻게 움직이나요?',task:'walk'},
      {say:'선이 <span class="kw">오른쪽 위로</span> 가면 집에서 멀어지고(증가), <b>수평</b>이면 멈춰 있고, <span class="warn">오른쪽 아래로</span> 가면 돌아와요(감소).'},
      {say:'이제 그래프만 보고 찾아봐요. 🎯 구간을 그래프에서 눌러 보세요.',task:'seg',exp:'happy'}],
      ask:{key:'stopQ',q:'자전거를 타고 가다가 2분 동안 멈췄어요. 멈춘 2분 동안 시간-거리 그래프는 어떤 모양일까요?',choices:['오른쪽 위로 올라가는 선','수평인 선','오른쪽 아래로 내려가는 선','세로로 곧게 선 선'],ans:'수평인 선',
        hint:'멈춰 있으면 시간은 흐르지만 거리는 그대로예요.',
        hints:{'오른쪽 위로 올라가는 선':'올라가는 선은 거리가 늘 때예요. 멈춰 있으면 거리가 늘지 않아요.','오른쪽 아래로 내려가는 선':'내려가는 선은 집으로 돌아올 때예요. 멈추면 거리가 그대로예요.','세로로 곧게 선 선':'세로선은 시간이 안 흐르는데 거리만 바뀐다는 뜻이라 일어날 수 없어요. 2분 동안 시간은 흘러요.'},
        errs:{'오른쪽 위로 올라가는 선':'up','오른쪽 아래로 내려가는 선':'down','세로로 곧게 선 선':'vert'},
        ok:'맞아요! 시간은 흐르는데 거리는 그대로라서 수평인 선이에요.'}},
    {lv:2,cap:'장면 ② 물병 모양에 따라 물 높이는 어떻게 변할까?',svg:btStatic,play:playBottle,beats:[
      {say:'물병에 물을 <b>일정하게</b> 넣어요. 그래프의 가로는 <span class="kw">시간</span>, 세로는 <span class="kw">물의 높이</span>예요.'},
      {say:'병 ①은 아래부터 위까지 폭이 같아요. 점을 끌어 물을 채워 보세요.',task:'fillA'},
      {say:'병 ②는 아래가 넓고 위가 좁아요. 다시 채워 보세요. 무엇이 다른가요?',task:'fillB'},
      {say:'<span class="kw">넓은 곳</span>은 천천히(완만하게), <span class="kw">좁은 곳</span>은 빠르게(가파르게) 올라가요. 폭이 같으면 곧은 직선이에요.',exp:'happy'}],
      ask:{key:'bottleQ',q:'아래가 좁고 위로 갈수록 넓어지는 병에 물을 일정하게 넣으면 물 높이는 어떻게 올라갈까요?',choices:['처음엔 빠르게, 점점 느리게','처음엔 느리게, 점점 빠르게','늘 같은 빠르기로','올라가다가 멈춰요'],ans:'처음엔 빠르게, 점점 느리게',
        hint:'좁은 곳에서는 빠르게, 넓은 곳에서는 천천히 올라가요.',
        hints:{'처음엔 느리게, 점점 빠르게':'거꾸로 생각했어요. 처음(아래)이 좁으니 물 높이가 빠르게 올라가요.','늘 같은 빠르기로':'늘 같은 빠르기는 병 ①처럼 폭이 같을 때예요. 이 병은 폭이 바뀌어요.','올라가다가 멈춰요':'물을 계속 넣으니 높이는 멈추지 않아요. 빠르기만 바뀌어요.'},
        errs:{'처음엔 느리게, 점점 빠르게':'rev','늘 같은 빠르기로':'same','올라가다가 멈춰요':'stop'},
        ok:'맞아요! 아래(좁은 곳)는 빠르게, 위(넓은 곳)로 갈수록 천천히 올라가요.'}}
  ],
  owlSummary:['가로 = 시간, 세로 = 양 · 그래프 위 점 하나 = 그 시각의 양','오른쪽 위(증가) · 수평(변화 없음/멈춤) · 오른쪽 아래(감소)','물병: 넓은 곳은 완만하게, 좁은 곳은 가파르게, 폭이 같으면 곧은 직선'],
  /* [T256] 좌표 기준(총정리 2-1 라)대로 🌱 글을 새로 짰어요(선생님 검토 전 초안). 능력 코드 G1: 그림은 눈금이 있는 그래프, 문제 글만 읽고는 답할 수 없게, 보기는 늘 같은 순서.
     마무리 고정 문항 = 값 읽기 · 멈춰 있던 시간(끝 시각만 읽는 생각) · 물병 */
  schemaQs:[
    {id:'gq1',q:'그래프에서 출발한 지 <b>2분</b> 후 집에서 떨어진 거리를 고르시오.',fig:()=>segGraph(Object.assign({},G_A,{at:2})),figWhy:()=>segGraph(Object.assign({},G_A,{at:2,atShow:1})),choices:['100 m','200 m','300 m'],ans:'200 m',hint:'가로축 2에서 위로 올라가 그래프와 만나는 점을 찾고, 그 점에서 왼쪽으로 가서 세로축 눈금을 읽어요.',why:'맞아요! 가로축 2에서 올라가 만난 점의 높이가 200이에요.'},
    {id:'gq2',q:'그래프에서 <b>멈춰 있던 시간</b>은 몇 분인지 고르시오.',fig:()=>segGraph(G_B),figWhy:()=>segGraph(Object.assign({},G_B,{hl:['s','e','rest']})),choices:['2분','4분','6분'],ans:'4분',hint:'수평인 구간이 멈춰 있던 때예요. 몇 분에 시작해서 몇 분에 끝났나요?',why:'맞아요! 2분에 멈춰서 6분에 다시 걸었으니 6 − 2 = 4분이에요.'},
    {id:'gq3',q:'아래가 넓고 위가 좁은 병에 물을 일정하게 넣을 때, 물의 높이가 올라가는 빠르기를 고르시오.',fig:btStatic,choices:['점점 빨라진다','점점 느려진다','늘 같다'],ans:'점점 빨라진다',hint:'좁은 곳에서는 같은 양의 물로도 높이가 많이 올라가요.',why:'맞아요! 위로 갈수록 좁아져서 물의 높이가 점점 빠르게 올라가요.'}
  ],
  firstGuide:[
    /* [T256] 기준 차시처럼: 제목은 이름만 · 교과서 문체 · 그림은 문제와 같은 그래프(눈금) · 풀이 줄은 까닭까지만. 두 사람이 만나는 때(능력 G5)는 🌳 능력이라 🌱 따라 풀기에서 뺐어요 */
    {id:'gfg3',tyNo:2,soloKey:'2v',title:'그래프에서 값 읽기',problem:'그래프는 민지가 집에서 출발한 뒤 시간에 따라 집에서 떨어진 거리를 나타낸 것이다. 출발한 지 <b>2분</b> 후 <b>집에서 떨어진 거리</b>는 몇 m인지 구하시오.',fig:()=>segGraph(Object.assign({},G_A,{at:2})),
      wantChips:['집에서 떨어진 거리','걸린 시간','멈춰 있던 시간'],wantAns:'집에서 떨어진 거리',wantMark:'<b>집에서 떨어진 거리</b>',wantHl:[],
      givenChips:[{k:'a',t:'출발한 지 2분 후',mark:'출발한 지 <b>2분</b> 후',ok:true},{k:'t',t:'출발한 지 3분 후',ok:false},{k:'u',t:'집에서 2 m',ok:false}],
      teacherEq:'가로축 2에서 위로 → 그래프와 만난 점 → 왼쪽으로 가서 세로축 눈금',pairQ:'시간은 어느 축에서 찾나요?',pairChoices:['가로축','세로축'],pairAns:'가로축',
      pairHead:'선생님 풀이를 보고 답해 봐요',calcHead:'답을 넣어 보세요',calcPrompt:'집에서 떨어진 거리는 몇 m인가요?',calcAns:200,calcTopic:'sub',calcExplain:'가로축 2에서 올라가 만난 점의 높이는 <b>200</b>, 200 m예요.',
      solo:seed=>{const [t,d]=[[1,100],[7,100],[4,200],[5,200]][seed%4];
        return{ptype:'graph:read',title:`그래프에서 출발한 지 <b>${t}분</b> 후 집에서 떨어진 거리는 몇 m인지 구하시오.`,fig:{svg:()=>`<div class="figbox">${segGraph(Object.assign({},G_B,{at:t}))}</div>`},
          steps:[{q:'집에서 떨어진 거리는 몇 m인가요?',type:'num',ans:d,suffix:'m',hint:`가로축 ${t}에서 위로 올라가 그래프와 만나는 점을 찾고, 그 점의 높이를 세로축에서 읽어요.`,ok:`가로축 ${t}에서 올라가 만난 점의 높이는 ${d} m예요.`}]}}},
    {id:'gfg1',tyNo:2,title:'멈춰 있던 시간 구하기',problem:'그래프는 민지가 집에서 출발한 뒤 시간에 따라 집에서 떨어진 거리를 나타낸 것이다. 민지가 <b>멈춰 있던 시간</b>은 몇 분인지 구하시오.',fig:hl=>segGraph(Object.assign({},G_C,{hl})),
      wantChips:['멈춰 있던 시간','집에서 떨어진 거리','집에 돌아온 때'],wantAns:'멈춰 있던 시간',wantMark:'<b>멈춰 있던 시간</b>',wantHl:[],doneHl:['s','e','rest'],
      givenChips:[{k:'a',t:'3분에 멈췄다',ok:true,hl:'s'},{k:'b',t:'7분에 다시 걸었다',ok:true,hl:'e'},{k:'t',t:'0분에 멈췄다',ok:false}],
      teacherEq:'멈춰 있던 시간 → (다시 걸은 때) − (멈춘 때)',pairQ:'알맞은 식을 고르세요.',pairChoices:['7 − 3','7 + 3','7'],pairAns:'7 − 3',
      pairHead:'선생님 풀이를 보고 답해 봐요',calcPrompt:'멈춰 있던 시간은 몇 분인가요?',calcAns:4,calcTopic:'sub',calcExplain:'7 − 3 = <b>4</b>, 4분 동안 멈춰 있었어요.'},
    {id:'gfg2',tyNo:1,title:'일정하게 변하는 양 구하기',problem:'물통에 물을 넣으면 물의 높이가 1분에 <b>4 cm</b>씩 올라간다. <b>5분</b> 후 물의 높이를 구하시오.',fig:()=>window.HG_LES.prop.ldTab([1,5],[4,'?']),
      wantChips:['5분 후 물의 높이','1분 후 물의 높이','물을 넣은 시간'],wantAns:'5분 후 물의 높이',wantMark:'<b>5분</b> 후 물의 높이',wantHl:[],
      givenChips:[{k:'a',t:'1분에 4 cm',mark:'1분에 <b>4 cm</b>',ok:true},{k:'b',t:'5분',mark:'<b>5분</b>',ok:true},{k:'t',t:'1분에 5 cm',ok:false}],
      teacherEq:'1분에 4 cm씩 → 5분이면 4 cm가 5번',pairQ:'알맞은 식을 고르세요.',pairChoices:['4 × 5','4 + 5'],pairAns:'4 × 5',
      pairHead:'선생님 풀이를 보고 답해 봐요',calcPrompt:'5분 후 물의 높이는 몇 cm인가요?',calcAns:20,calcTopic:'mul',calcExplain:'4 × 5 = <b>20</b>, 20 cm예요.'}
  ],
  stratRows:[
    ['구간 읽기','기울기(방향)','↗ 증가 / → 수평(변화 0) / ↘ 감소'],
    ['용기와 물 높이','폭 넓이 보기','넓으면 완만, 좁으면 가파름, 일정하면 직선'],
    ['두 그래프 비교','교점 · 간격','만난 점 = 같은 시각에 위치 같음']
  ],
  worked:{
    1:{no:1,nm:'변화 읽고 값 구하기',prob:'표나 문장에서 일정한 변화량 계산하기',fig:owlWalkGraph,steps:[{t:'① 1단위당 변화량',hl:[],body:'1분(또는 1시간)당 얼마나 변하는지 확인'},{t:'② 시간 곱하기',hl:[],body:'변화량 × 경과 시간'},{t:'③ 처음 값과 합치기',hl:[],body:'출발 값이 0이 아니면 더하거나 빼기'}],pitfall:'⚠️ 0이 아닌 값에서 시작할 때 처음 값을 잊지 마세요!'},
    2:{no:2,nm:'그래프 구간 읽기',prob:'그래프에서 정지·감소·최댓값 읽기',fig:owlWalkGraph,steps:[{t:'① 가로선(수평) 찾기',hl:[],body:'끝 시각 − 시작 시각 = 멈춘 시간'},{t:'② 가장 높은 점 읽기',hl:[],body:'y축 눈금과 그때 x축 시각 읽기'},{t:'③ 내려가는 구간 확인',hl:[],body:'감소한 총 시간 계산'}],pitfall:'⚠️ 끝 시각만 읽고 시작 시각을 안 빼는 실수 조심!'},
    3:{no:3,nm:'용기와 그래프 짝짓기',prob:'병의 단면 모양 보고 물 높이 그래프 고르기',fig:owlWalkGraph,steps:[{t:'① 아래쪽 폭 보기',hl:[],body:'넓은 곳은 천천히(완만)'},{t:'② 위쪽 폭 보기',hl:[],body:'좁은 곳은 빠르게(가파름)'},{t:'③ 2단 모양 체크',hl:[],body:'폭이 갑자기 바뀌면 꺾이는 직선'}],pitfall:'⚠️ 넓음=완만, 좁음=가파름! 반대로 짝짓지 마세요.'},
    4:{no:4,nm:'두 그래프 교점·추월',prob:'두 사람의 그래프에서 만나는 시각 찾기',fig:owlWalkGraph,steps:[{t:'① 1초당 거리 차 계산',hl:[],body:'빠른 속력 − 느린 속력'},{t:'② 처음 거리 ÷ 속력 차',hl:[],body:'만나는 데 걸리는 시간 구하기'},{t:'③ 만나는 위치 확인',hl:[],body:'빠른 속력 × 시간'}],pitfall:'⚠️ 두 속력을 더하는 게 아니라 "추격"이므로 빼야 해요!'}
  },
  compoundList:[
    {id:'C1',nm:'복합 ① · 2단 폭이 다른 용기 높이 그래프',sub:'아래 넓은 직선 + 위 좁은 직선 꺾이는 변화율 비교'},
    {id:'C2',nm:'복합 ② · 주기 운동 · 두 그래프 비교',sub:'관람차 최댓값과 감소 구간 또는 두 이동 그래프 교점'}
  ],
  genCompound:{
    C1:seed=>{
      const r=(seed*1664525+1013904223)>>>0,v1=2+(r%3),v2=v1*2,t1=3+(r>>>3)%3,t2=2+(r>>>6)%3,ans=v1*t1+v2*t2;
      return{id:'C1',combo:[3,1],comboWhy:'① 2단 용기의 위·아래 폭 차이를 파악(유형 3) → ② 각 구간의 높이 합 계산(유형 1)',ptype:'graph:c1',
        title:`아래쪽 넓은 칸은 1분에 <b>${v1} cm</b>씩 ${t1}분 동안 차고, 위쪽 좁은 칸은 1분에 <b>${v2} cm</b>씩 ${t2}분 동안 차는 2단 물통이 있어요. ${t1+t2}분 후 물의 전체 높이는?`,
        fig:{svg:owlWalkGraph},finalQ:`${t1+t2}분 후 물의 총 높이는 몇 cm인가요?`,
        steps:[
          {tag:'1단계 · 아래쪽 넓은 구간 높이',q:`처음 ${t1}분 동안 올라간 높이는? (${v1} × ${t1})`,type:'num',ans:v1*t1,suffix:'cm',hint:`${v1} × ${t1}`},
          {tag:'2단계 · 위쪽 좁은 구간 더해 전체 높이',q:`뒤의 ${t2}분(${v2}×${t2}=${v2*t2} cm)을 더한 총 높이는?`,type:'num',ans,suffix:'cm',hint:`${v1*t1} + ${v2*t2}`,ok:`${v1*t1} + ${v2*t2} = ${ans} cm`}
        ]};
    },
    C2:seed=>{
      const r=(seed*22695477+1)>>>0,gap=20+10*(r%3),vSlow=3+(r>>>3)%3,vFast=vSlow+pick_(r>>>6,[2,5]);
      const tMeet=gap/(vFast-vSlow);if(!Number.isInteger(tMeet))return HG_TRACKS.specs.graph.genCompound.C2(seed+1);
      const dMeet=vFast*tMeet;
      return{id:'C2',combo:[2,4],comboWhy:'① 두 그래프의 출발 조건·구간을 읽고(유형 2) → ② 교점(추월 시각과 위치) 계산(유형 4)',ptype:'graph:c2',
        title:`집 앞에서 ${gap} m 떨어진 지점부터 걸어가는 형(초속 ${vSlow} m)을 동생(초속 ${vFast} m)이 집에서 뒤따라갈 때, 만나는 지점은 집에서 <b>몇 m</b> 떨어진 곳인가요?`,
        fig:{svg:owlWalkGraph},finalQ:'만나는 지점은 집에서 몇 m 떨어져 있나요?',
        steps:[
          {tag:'1단계 · 만나는 시각 구하기',q:`1초마다 ${vFast-vSlow} m씩 좁혀져요. ${gap} m 차이를 따라잡는 시각은 몇 초 후?`,type:'num',ans:tMeet,suffix:'초',hint:`${gap} ÷ ${vFast-vSlow}`},
          {tag:'2단계 · 만나는 거리 구하기',q:`집에서 출발한 동생이 ${tMeet}초 동안 간 거리는? (${vFast} × ${tMeet})`,type:'num',ans:dMeet,suffix:'m',hint:`${vFast} × ${tMeet}`,ok:`${tMeet}초 후 ${dMeet} m에서 만나요!`}
        ]};
    }
  },
  t3PracticeCids:['C1','C2']
});
HG_TRACKS.specs.graph.schemaRapid=graphRapid;
HG_TRACKS.specs.graph.t1Check=t1FromSchema(HG_TRACKS.specs.graph.schemaQs).map((q,i)=>Object.assign(q,{figWhy:HG_TRACKS.specs.graph.schemaQs[i].figWhy}));
})();
