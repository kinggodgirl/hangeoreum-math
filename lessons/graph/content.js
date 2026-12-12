/* [T78] 차시 graph — 글(내용): 부엉 쌤 장면 말, 문항, 따라 풀기, 대표 예제, 핵심 정리 + 등록(HG_TRACKS.register).
 * 그림·조작·생성기는 lessons/_graph/parts.js · 같은 폴더 parts.js (먼저 불러요). 숫자를 바꾸면 옆 그림(fig) 숫자도 같이 바꿔요.
 */
(()=>{
'use strict';
const {pick_}=window.HG_LES._graph;
const {btStatic,owlWalkGraph,playBottle,playWalk,wkStatic}=window.HG_LES.graph;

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
  schemaQs:[
    {id:'gq1',q:'시간-거리 그래프에서 <b>가로로 평평한(수평)</b> 구간은 어떤 상태인가요?',fig:owlWalkGraph,choices:['멈춰서 쉬는 상태','가장 빠르게 달리는 상태'],ans:'멈춰서 쉬는 상태',hint:'시간은 흐르는데 거리가 늘거나 줄지 않았어요.',why:'맞아요! 거리가 변하지 않으면 정지해 있는 상태예요.'},
    {id:'gq2',q:'원기둥 모양 물병에 일정한 속도로 물을 넣으면 높이 그래프는 <b>곡선</b>일까요?',fig:owlWalkGraph,choices:['아니요, 곧은 직선이에요','위로 휘어진 곡선이에요'],ans:'아니요, 곧은 직선이에요',hint:'원기둥은 아래부터 위까지 폭이 똑같아요.',why:'아니에요! 폭이 변하지 않으므로 일정한 기울기의 직선이에요.'},
    {id:'gq3',q:'아래가 넓고 위로 갈수록 <b>좁아지는</b> 병은 물 높이가 점점 어떻게 변하나요?',fig:owlWalkGraph,choices:['점점 빠르게(가파르게) 올라가요','점점 느리게 올라가요'],ans:'점점 빠르게(가파르게) 올라가요',hint:'좁아질수록 같은 물 양으로도 높이가 많이 올라가요.',why:'맞아요! 갈수록 가파른 곡선이 그려져요.'}
  ],
  firstGuide:[
    {id:'gfg1',tyNo:2,title:'유형 2 · 정지한 시간 읽기',problem:'출발 후 <b>3분부터 7분까지</b> 거리 200 m 그대로 수평이었어요. 몇 분 동안 멈춰 있었나요?',fig:owlWalkGraph,
      wantChips:['멈춰 있던 시간 (분)','총 이동 거리','최고 속력'],wantAns:'멈춰 있던 시간 (분)',wantHl:[],
      givenChips:[{k:'a',t:'멈추기 시작 3분',ok:true},{k:'b',t:'다시 움직임 7분',ok:true},{k:'t',t:'거리 200 m',ok:false}],
      teacherEq:'7 − 3 = 4 (분)',pairQ:'왜 7에서 3을 뺐나요?',pairChoices:['시작 시각(3)부터 끝 시각(7)까지의 간격을 구하려고','거리 200을 나누려고'],pairAns:'시작 시각(3)부터 끝 시각(7)까지의 간격을 구하려고',
      calcPrompt:'7 − 3 = ? (분)',calcAns:4,calcTopic:'sub',calcExplain:'7 − 3 = <b>4분</b> 동안 쉬었어요.'},
    {id:'gfg2',tyNo:1,title:'유형 1 · 표로 변화 값 예측하기',problem:'1분마다 온도가 <b>4°C</b>씩 내려갈 때 <b>5분</b> 동안 총 몇 °C 내려가나요?',fig:owlWalkGraph,
      wantChips:['총 내려간 온도 (°C)','처음 온도','최고 시각'],wantAns:'총 내려간 온도 (°C)',wantHl:[],
      givenChips:[{k:'a',t:'1분당 4°C 변화',ok:true},{k:'b',t:'5분 동안',ok:true},{k:'t',t:'현재 20°C',ok:false}],
      teacherEq:'4 × 5 = 20 (°C)',pairQ:'왜 곱셈(4 × 5)을 했나요?',pairChoices:['매분 같은 양 4°C가 5번 쌓이니까','4분과 5분을 더해서'],pairAns:'매분 같은 양 4°C가 5번 쌓이니까',
      calcPrompt:'4 × 5 = ? (°C)',calcAns:20,calcTopic:'mul',calcExplain:'4 × 5 = <b>20°C</b>만큼 변해요.'},
    {id:'gfg3',tyNo:4,title:'유형 4 · 두 사람 추월 시각 구하기',problem:'30 m 앞선 동생(초속 3 m)을 형(초속 5 m)이 따라갈 때 몇 초 뒤에 따라잡나요?',fig:owlWalkGraph,
      wantChips:['따라잡는 시각 (초)','형 속력','동생 처음 위치'],wantAns:'따라잡는 시각 (초)',wantHl:[],
      givenChips:[{k:'a',t:'처음 거리 차 30 m',ok:true},{k:'b',t:'1초당 5−3 = 2 m 좁혀짐',ok:true},{k:'t',t:'5+3 = 8',ok:false}],
      teacherEq:'30 ÷ (5 − 3) = 30 ÷ 2',pairQ:'왜 속력 차이 <b>(5 − 3)</b>으로 나누었나요?',pairChoices:['매초 2 m씩 거리가 줄어드니까','둘의 거리를 더하려고'],pairAns:'매초 2 m씩 거리가 줄어드니까',
      calcPrompt:'30 ÷ 2 = ? (초)',calcAns:15,calcTopic:'div',calcExplain:'30 ÷ 2 = <b>15초</b> 뒤에 만나요.'}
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
})();
