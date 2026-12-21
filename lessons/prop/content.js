/* [T78] 차시 prop — 글(내용): 부엉 쌤 장면 말, 문항, 따라 풀기, 대표 예제, 핵심 정리 + 등록(HG_TRACKS.register).
 * 그림·조작·생성기는 lessons/_graph/parts.js · 같은 폴더 parts.js (먼저 불러요). 숫자를 바꾸면 옆 그림(fig) 숫자도 같이 바꿔요.
 */
(()=>{
'use strict';
const {INV_A,PROP_AN,PROP_AP,R_EQ,ax_,big,neg,owlPlane,pick_,rEqSVG,rPick,rRnd,rTabSVG,t1FromSchema,timesTabSVG}=window.HG_LES._graph;
const {playApple,playBag,LADDER,LADDER_ODD}=window.HG_LES.prop;

/* prop: 식·표가 정비례인지 (사례 6 : 비사례 4) */
const propRapid={n:10,kinds:10,q:'y가 x에 정비례하는지 고르시오.',choices:R_EQ,check:[2,5,7],
  make(k,seed){const r=rRnd(seed),xs=[1,2,3,4];
    if(k===0){const a=rPick(r,PROP_AP);return{fig:rEqSVG([`y = ${ax_(a)}`]),ans:R_EQ[0],why:`y = (수) × x 꼴이에요. a = ${a}인 정비례예요.`}}
    if(k===1){const a=rPick(r,PROP_AN);return{fig:rEqSVG([`y = ${ax_(a)}`]),ans:R_EQ[0],why:`a가 음수(${neg(a)})여도 y = ax 꼴이면 정비례예요.`}}
    if(k===2){const d=rPick(r,[2,3,4]);return{fig:rEqSVG(['y = ',{fr:['x',String(d)]}]),ans:R_EQ[0],why:`x가 위(분자)에 있어요. y = ${'1/'+d} × x 라서 정비례예요. x가 아래(분모)에 있을 때만 반비례예요.`}}
    if(k===3){const a=rPick(r,PROP_AP);return{fig:rTabSVG(xs,xs.map(x=>a*x)),ans:R_EQ[0],why:`x가 1일 때 y가 ${a}, x가 2배·3배가 되면 y도 2배·3배예요. y = ${a}x예요.`}}
    if(k===4){const a=rPick(r,PROP_AN);return{fig:rTabSVG(xs,xs.map(x=>a*x)),ans:R_EQ[0],why:`y가 줄어들어도 x가 2배일 때 y도 2배(${neg(a)} → ${neg(2*a)})예요. y = ${ax_(a)}인 정비례예요.`}}
    if(k===5){const a=rPick(r,[1,2,3]),b=rPick(r,[1,2,3,5]);return{fig:rEqSVG([`y = ${ax_(a)} + ${b}`]),ans:R_EQ[1],why:`+ ${b}가 붙어 있어요. x = 1을 넣으면 ${a+b}, x = 2를 넣으면 ${2*a+b}라서 2배가 안 돼요.`}}
    if(k===6){const a=rPick(r,INV_A);return{fig:rEqSVG(['y = ',{fr:[String(a),'x']}]),ans:R_EQ[1],why:`x가 아래(분모)에 있어요. x가 커지면 y가 작아지는 반비례예요.`}}
    if(k===7){const b=rPick(r,[1,2,3]);return{fig:rTabSVG(xs,xs.map(x=>x+b)),ans:R_EQ[1],why:`x가 1에서 2로 2배가 될 때 y는 ${1+b}에서 ${2+b}로, 2배가 아니에요. 늘어난다고 다 정비례는 아니에요.`}}
    if(k===8){const a=rPick(r,[-1,1]);return{fig:rEqSVG([`y = ${ax_(a)}`]),ans:R_EQ[0],why:`y = ${a===1?'1':'−1'} × x 예요. 수 1은 쓰지 않을 뿐, y = ax 꼴이라 정비례예요.`}}
    const a=12;return{fig:rTabSVG(xs,[12,6,4,3]),ans:R_EQ[1],why:`x가 2배가 될 때 y는 ½배가 돼요(12 → 6). 곱 x × y = ${a}로 같은 반비례예요.`}}};

/* ── 3차시 prop · 정비례의 뜻과 식 (개념형, T35) ── */
HG_TRACKS.register('prop',{
  kind:'concept',
  /* [T56] 조작 그림: 문자 x, y의 뜻은 먼저 → 사과 수를 바꿔 표를 채운 뒤 '정비례' 이름 붙이기 → 식 y = ax. 봉투 값이 더해지면(비사례) 직접 비교 */
  owlScenes:[
    {lv:1,cap:'장면 ① 사과 수가 늘면 값은?',svg:()=>owlPlane({a:2,pts:[{x:1,y:2,lab:'(1,2)'},{x:2,y:4,lab:'(2,4)'}]}),play:playApple,beats:[
      {say:'사과 한 개는 200원이에요. 사과 수를 <span class="kw">x</span>, 값을 <span class="kw">y</span>라고 할게요.'},
      {say:'빨간 점을 끌어 사과 수를 바꿔 보세요. 값은 어떻게 바뀌나요?',task:'apples'},
      {say:'표에서 볼까요? 사과 수가 2배, 3배가 되면 값도 2배, 3배가 돼요.'},
      {say:'x가 2배, 3배가 될 때 y도 2배, 3배가 되는 관계를 <span class="kw">정비례</span>라고 해요.',exp:'happy',big:true},
      {say:'값 = 200 × 사과 수, 그래서 <b>y = 200x</b>예요. x가 1일 때의 y(200)가 바로 a예요. 이렇게 <span class="kw">y = ax</span> 꼴이면 정비례예요.',tag:{t:'a',on:'.opl-tbl tr:nth-child(3) td:nth-child(2)',at:'bottom'}}]},
    {lv:1,cap:'장면 ② 봉투 값이 더해지면?',svg:()=>owlPlane({a:2}),play:playBag,beats:[
      {say:'이번엔 사과 값에 <b>봉투 값 100원</b>이 더해져요.'},
      {say:'사과 수를 바꿔 보세요. x가 2배일 때 y도 2배가 되나요?',task:'bag'},
      {say:'1개 300원, 2개 500원! <span class="warn">2배가 아니에요</span>. y = 200x + 100처럼 수가 더해지면 정비례가 아니에요.',exp:'warn'}],
      ask:{key:"propQ",q:"다음 중 y가 x에 정비례하지 <b>않는</b> 식은?",choices:["y = 3x", "y = −2x", "y = x + 3", "y = 5x"],ans:"y = x + 3",hint:"x가 2배가 될 때 y도 2배가 되는지 x = 1, 2를 넣어 확인해 봐요.",hints:{"y = 3x": "y = 3x는 x = 1이면 3, x = 2이면 6이라 2배가 돼요. 정비례예요.", "y = −2x": "a가 음수여도 y = ax 꼴이면 정비례예요. −2 → −4로 2배가 돼요.", "y = 5x": "y = 5x는 y = ax 꼴이라 정비례예요."},errs:{"y = 3x": "pos", "y = −2x": "neg", "y = 5x": "pos"},ok:"맞아요. y = x + 3은 x가 2배가 되어도 y가 2배가 되지 않아 정비례가 아니에요."}}
  ],
  owlSummary:['정비례: x가 2배, 3배 → y도 2배, 3배 · 식 y = ax (a ≠ 0)','x = 1일 때의 y 값이 바로 a · y = ax + b처럼 수가 더해지면 정비례가 아니에요'],
  schemaQs:[
    /* [T256] 기준 차시(순서쌍과 좌표)처럼: 문제 글은 교과서 문체, 보기는 늘 같은 순서 · 까닭 없이, 그림은 문제와 같은 식(그래프는 다음 차시) */
    {id:'prq1',q:'y가 x에 정비례하는지 고르시오.',fig:()=>rEqSVG(['y = x + 5']),choices:R_EQ,ans:R_EQ[1],hint:'x = 1이면 y = 6, x = 2이면 y = 7이에요. x가 2배일 때 y는 2배가 아니에요.',why:'맞아요! + 5가 붙으면 x가 2배가 되어도 y는 2배가 안 돼요.'},
    {id:'prq4',q:'y가 x에 정비례하는지 고르시오.',fig:()=>rEqSVG(['y = 4x']),choices:R_EQ,ans:R_EQ[0],hint:'x = 1, 2, 3을 넣으면 y = 4, 8, 12예요. x가 2배, 3배일 때 y도 2배, 3배예요.',why:'맞아요! y = ax 꼴이라 x가 2배가 되면 y도 2배가 돼요.'},
    {id:'prq5',q:'y가 x에 정비례하는지 고르시오.',fig:()=>rEqSVG(['y = ',{fr:['3','x']}]),choices:R_EQ,ans:R_EQ[1],hint:'x가 1에서 3으로 3배가 되면 y는 3에서 1로 줄어들어요.',why:'맞아요! x로 나누는 꼴은 x가 커질수록 y가 작아져요.'}
  ],
  firstGuide:[
    /* [T58] 선생님 보고: 🌱에서는 y = ax 대입보다 '몇 배' 비교가 쉬워요 → x가 몇 배 → y도 그만큼 */
    /* [T256] 기준 차시처럼: 제목은 이름만 · 문제 글은 교과서 문체 · 보기는 이 차시까지 배운 말만 · 고른 것은 문제 글에 색(wantMark · mark) · 풀이 줄은 까닭까지만(답은 넷째 줄에서 학생이) */
    {id:'prfg1',tyNo:1,title:'정비례 표 채우기',problem:'y가 x에 <b>정비례</b>하고 x = 2일 때 y = 10이다. x = 6일 때 y의 값을 구하시오.',fig:()=>timesTabSVG(2,6,10),
      wantChips:['x = 6일 때 y의 값','x = 2일 때 y의 값','a의 값'],wantAns:'x = 6일 때 y의 값',wantHl:[],
      givenChips:[{k:'a',t:'y가 x에 정비례',mark:'y가 x에 <b>정비례</b>',ok:true},{k:'b',t:'x = 2일 때 y = 10',ok:true},{k:'t',t:'x = 10일 때 y = 2',ok:false}],
      teacherEq:'정비례 → x가 몇 배가 되면 y도 그만큼 몇 배가 돼요',pairQ:'x가 2에서 6이 되면 몇 배가 된 건가요?',pairChoices:['6 − 2 = 4배','6 ÷ 2 = 3배','6 × 2 = 12배'],pairAns:'6 ÷ 2 = 3배',
      pairHead:'선생님 풀이를 보고 답해 봐요',calcPrompt:'x = 6일 때 y의 값은?',calcAns:30,calcTopic:'mul',calcExplain:'x가 3배가 되면 y도 3배, 10 × 3 = <b>30</b>이에요.'},
    {id:'prfg2',tyNo:2,title:'정비례 식으로 값 구하기',problem:'자전거가 1시간에 <b>8 km</b>씩 갈 때, x시간 동안 간 거리를 y km라 하자. <b>7시간</b> 동안 간 거리를 구하시오.',fig:()=>window.HG_LES.prop.ldTab([1,7],[8,'?']),
      wantChips:['7시간 동안 간 거리','1시간에 가는 거리','걸린 시간'],wantAns:'7시간 동안 간 거리',wantMark:'<b>7시간</b> 동안 간 거리',wantHl:[],
      givenChips:[{k:'a',t:'1시간에 8 km',mark:'1시간에 <b>8 km</b>',ok:true},{k:'b',t:'7시간',mark:'<b>7시간</b>',ok:true},{k:'t',t:'1시간에 7 km',ok:false}],
      teacherEq:'1시간에 8 km씩 → x시간에 8 × x km → y = 8x',pairQ:'y = 8x에서 x 자리에 넣을 수는 무엇인가요?',pairChoices:['7','8'],pairAns:'7',
      pairHead:'선생님 풀이를 보고 답해 봐요',calcPrompt:'7시간 동안 간 거리는 몇 km인가요?',calcAns:56,calcTopic:'sub',calcExplain:'y = 8x에 x = 7을 넣으면 y = 8 × 7 = <b>56</b>, 56 km예요.'},
  ],
  stratRows:[
    ['정비례 식 판별','y = ax (상수항 0)','y=x+2(✕), y=3/x(✕), y=ax(○)'],
    ['실생활 식 세우기','1당 변화량 = a','단위(km→m, 시간→분) 먼저 통일하기!']
  ],
  worked:{
    /* [T122] 대표 예제는 실제 숫자로 푼 풀이 · 계단과 같은 순서(a 먼저 구하기) · 그림은 문제와 같은 꼴(표) */
    1:{no:1,nm:'정비례 표 빈칸',prob:'x = 2일 때 y = 10이에요. x = 6일 때 y의 값은?',fig:()=>window.HG_LES.prop.ldTab([2,6],[10,'?']),steps:[{t:'① 관계식의 꼴',hl:[],body:'정비례이면 y는 늘 x의 a배 → <b>y = ax</b>'},{t:'② a 구하기',hl:[],body:'x = 2, y = 10을 넣으면 10 = a × 2 → <b>a = 5</b>'},{t:'③ x 자리에 넣기',hl:[],body:'y = 5x에 x = 6 → y = 5 × 6 = <b>30</b>'}],pitfall:'⚠️ 옆 칸과의 차이(6 − 2 = 4)를 더하면 안 돼요. 먼저 a = y ÷ x를 구해요!'},
    2:{no:2,nm:'정비례 식 활용',prob:'3시간에 180 km를 가는 기차는 5시간 동안 몇 km를 갈까요?',fig:()=>window.HG_LES.prop.ldTab([3,5],[180,'?']),steps:[{t:'① 1시간에 가는 거리',hl:[],body:'180 ÷ 3 = 60 → 1시간에 <b>60 km</b> (이것이 a)'},{t:'② 관계식',hl:[],body:'x시간에 y km → <b>y = 60x</b>'},{t:'③ x 자리에 넣기',hl:[],body:'x = 5 → y = 60 × 5 = <b>300</b> (km)'}],pitfall:'⚠️ 180 × 5처럼 보이는 수를 바로 곱하면 안 돼요. 먼저 1시간에 가는 거리를 구해요!'}
  },
  compoundList:[
    {id:'C4',nm:'복합 ② · 표의 한 쌍으로 식 세우고 다른 값 구하기',sub:'x, y 한 쌍으로 a를 구한 뒤 y = ax에 새 x 넣기'},
    {id:'C1',nm:'복합 ① · 단위 변환 포함 정비례 식·값 구하기',sub:'분속 m와 총 거리 km의 단위를 맞춘 뒤 시간 계산'}
  ],
  genCompound:{
    C4:seed=>{
      const r=(seed*2654435761+7)>>>0,a=pick_(r,[2,3,4,5,6]),x1=pick_(r>>>4,[2,3,4]),x2=pick_(r>>>8,[5,6,7]),y1=a*x1,y2=a*x2;
      return{id:'C4',combo:[1,2],comboWhy:'① 표의 한 쌍으로 a를 구하고(유형 1) → ② 식 y = ax에 새 x를 넣어 값 구하기(유형 2)',ptype:'prop:c4',
        title:`y가 x에 정비례하고 x = <b>${x1}</b>일 때 y = <b>${y1}</b>이에요. x = <b>${x2}</b>일 때 y의 값을 구하시오.`,
        fig:{svg:()=>owlPlane({a:2,pts:[{x:1,y:2,lab:`(${x1}, ${y1})`}]})},finalQ:`x = ${x2}일 때 y의 값은?`,
        steps:[
          {tag:'1단계 · y = ax에 넣어 a 구하기',q:`${y1} = a × ${x1} → a = ?`,type:'num',ans:a,hint:`${y1} ÷ ${x1}`},
          {tag:'2단계 · 새 x 넣기',q:`y = ${a} × ${x2} = ?`,type:'num',ans:y2,hint:`${a} × ${x2}`,ok:`y = ${y2}`}
        ]};
    },
    C1:seed=>{
      const r=(seed*1664525+1013904223)>>>0,v=pick_(r,[200,300,400,500]),mins=pick_(r,[10,12,15,20]),distM=v*mins,distKm=distM/1000;
      return{id:'C1',combo:[2,1],comboWhy:'① km를 m로 바꾸어 비례 식 y=vx를 세우고(유형 2) → ② 정비례 표·값 계산(유형 1)',ptype:'prop:c1',
        title:`분속 <b>${v} m</b>로 달리는 자전거가 x분 동안 달린 거리를 y m라 할 때, 총 <b>${distKm} km</b> 도로를 완주하는 데 몇 분이 걸리나요?`,
        fig:{svg:()=>owlPlane({a:2})},finalQ:'완주하는 데 걸리는 시간은 몇 분인가요?',
        steps:[
          {tag:'1단계 · 단위 변환 (km → m)',q:`${distKm} km는 몇 m인가요? (× 1000)`,type:'num',ans:distM,suffix:'m',hint:`1 km = 1000 m → ${distKm} × 1000`},
          {tag:'2단계 · 식 y='+v+'x에 넣어 시간 구하기',q:`${v}x = ${distM} → x는 몇 분인가요?`,type:'num',ans:mins,suffix:'분',hint:`${distM} ÷ ${v}`,ok:`${mins}분 걸려요!`}
        ]};
    }
  },
  t3PracticeCids:['C1','C4'],
  /* [T101] 🌿 유형 익히기: 목표 문제 → 직행 또는 계단(빈칸 예제 → 목표 꼴 → 거꾸로 구하기). 문제는 parts.js */
  ladder:LADDER,
  ladderOdd:LADDER_ODD
});
HG_TRACKS.specs.prop.schemaRapid=propRapid;
HG_TRACKS.specs.prop.t1Check=t1FromSchema(HG_TRACKS.specs.prop.schemaQs).concat([big('t1prbig','y가 x에 정비례하고 x = <b>12</b>일 때 y = <b>36</b>이다. y = ax에서 a의 값을 고르시오.',()=>rTabSVG([12],[36]),['3','24','48','1/3'],'3','y = ax에 x, y를 넣어요 → 36 = a × 12','y = ax에 넣으면 36 = a × 12, 그래서 a = 3이에요. 숫자가 커도 넣는 방법은 똑같아요.')]);
})();
