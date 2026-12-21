/* [T78] 차시 inv — 글(내용): 부엉 쌤 장면 말, 문항, 따라 풀기, 대표 예제, 핵심 정리 + 등록(HG_TRACKS.register).
 * 그림·조작·생성기는 lessons/_graph/parts.js · 같은 폴더 parts.js (먼저 불러요). 숫자를 바꾸면 옆 그림(fig) 숫자도 같이 바꿔요.
 */
(()=>{
'use strict';
const {INV_A,PROP_A,R_PI,ax_,big,owlPlane,pick_,rEqSVG,rPick,rRnd,rTabSVG,t1FromSchema,timesTabSVG}=window.HG_LES._graph;
const {playCandy,playRect}=window.HG_LES.inv;
const LD=window.HG_LES._graphLadder;

/* inv: 정비례 / 반비례 / 둘 다 아님 */
const invRapid={n:10,kinds:10,q:'x와 y 사이의 관계를 고르시오.',choices:R_PI,check:[2,7,8],
  make(k,seed){const r=rRnd(seed),a=rPick(r,INV_A),xs=[1,2,3,4];
    if(k===0)return{fig:rEqSVG(['y = ',{fr:[String(a),'x']}]),ans:R_PI[1],why:`x가 아래(분모)에 있는 y = a/x 꼴이에요. 반비례예요.`};
    if(k===1)return{fig:rEqSVG(['y = −',{fr:[String(a),'x']}]),ans:R_PI[1],why:`a가 음수(−${a})여도 y = a/x 꼴이면 반비례예요.`};
    if(k===2)return{fig:rEqSVG([`xy = ${a}`]),ans:R_PI[1],why:`두 수의 곱 x × y가 ${a}로 늘 같아요. y = ${a}/x 인 반비례예요.`};
    if(k===3){const b=12,xx=[1,2,3,4];return{fig:rTabSVG(xx,xx.map(x=>b/x)),ans:R_PI[1],why:`위아래를 곱하면 1 × 12 = 2 × 6 = 3 × 4 = 4 × 3 = 12로 늘 같아요. 반비례예요.`}}
    if(k===4){const p=rPick(r,PROP_A);return{fig:rEqSVG([`y = ${ax_(p)}`]),ans:R_PI[0],why:'y = (수) × x 꼴이에요. 정비례예요.'}}
    if(k===5){const p=rPick(r,[2,3,4]);return{fig:rTabSVG(xs,xs.map(x=>p*x)),ans:R_PI[0],why:`x가 2배·3배가 되면 y도 2배·3배예요. y = ${p}x인 정비례예요.`}}
    if(k===6){const b=rPick(r,[2,3,5]);return{fig:rEqSVG([`y = x + ${b}`]),ans:R_PI[2],why:`+ ${b}가 붙어 있어요. 곱도 일정하지 않고 2배도 아니라서 둘 다 아니에요.`}}
    if(k===7){const s=rPick(r,[10,12]);return{fig:rEqSVG([`x + y = ${s}`]),ans:R_PI[2],why:`두 수의 '합'이 ${s}로 같아요. 반비례는 '곱'이 같아야 해요. 둘 다 아니에요.`}}
    if(k===8){const s=rPick(r,[8,10]);return{fig:rTabSVG(xs,xs.map(x=>s-x)),ans:R_PI[2],why:`y가 줄어들지만 곱이 같지 않아요(1 × ${s-1}, 2 × ${s-2}). 합 x + y = ${s}가 같아요. 둘 다 아니에요.`}}
    const d=rPick(r,[2,3]);return{fig:rEqSVG(['y = ',{fr:['x',String(d)]}]),ans:R_PI[0],why:`분수 모양이지만 x가 위(분자)에 있어요. y = 1/${d} × x 라서 정비례예요.`}}};

/* ── 5차시 inv · 반비례의 뜻과 식 (개념형, T35) ── */
HG_TRACKS.register('inv',{
  kind:'concept',
  /* [T56] 조작 그림: 넓이 12인 직사각형의 가로를 바꿔 표 채우기 → '반비례' 이름 → 곱 = a. 합이 같은 사탕 나누기(비사례) 비교 */
  owlScenes:[
    {lv:1,cap:'장면 ① 넓이가 같은 직사각형은 어떻게 변할까?',svg:()=>owlPlane({inv:4,pts:[{x:1,y:4,lab:'1×4=4'},{x:2,y:2,lab:'2×2=4'}]}),play:playRect,beats:[
      {say:'넓이가 12인 직사각형이에요. 가로를 <span class="kw">x</span>, 세로를 <span class="kw">y</span>라고 할게요.'},
      {say:'빨간 꼭짓점을 끌어 가로를 바꿔 보세요. 세로는 어떻게 바뀌나요?',task:'rect'},
      {say:'x가 2배, 3배가 될 때 y는 ½배, ⅓배가 되는 관계를 <span class="kw">반비례</span>라고 해요.',exp:'happy'},
      {say:'가로 × 세로는 늘 넓이 12! 그래서 <b>y = 12 ÷ x</b>예요. 이렇게 곱 x × y가 일정한 <span class="kw">y = a/x</span> 꼴이면 반비례이고, a = x × y예요.'}],
      ask:{key:"invQ",q:"다음 중 y가 x에 <b>반비례</b>하는 관계는?",choices:["x + y = 20", "y = 20x", "x × y = 20", "y = x − 20"],ans:"x × y = 20",hint:"두 수의 곱(xy)이 일정한 것을 찾아요!",hints:{"x + y = 20": "합이 20으로 같은 관계예요. 반비례는 곱이 같아야 해요.", "y = 20x": "y = 20x는 x가 2배일 때 y도 2배인 정비례예요.", "y = x − 20": "수를 빼는 관계는 2배·½배가 되지 않아요. 곱이 일정한지 봐요."},errs:{"x + y = 20": "sum", "y = 20x": "prop", "y = x − 20": "sub"},ok:"맞아요. x × y = 20이면 y = 20/x가 되어 반비례예요."}},
    {lv:1,cap:'장면 ② 합이 같으면?',svg:()=>owlPlane({a:-1}),play:playCandy,beats:[
      {say:'사탕 12개를 형과 동생이 나눠 가져요. 형의 몫을 x, 동생의 몫을 y라고 할게요.'},
      {say:'형의 몫을 바꿔 보세요. x가 2배일 때 y는 ½배가 되나요?',task:'candy'},
      {say:'1개 → 2개일 때 동생은 11개 → 10개. <span class="warn">½배가 아니에요</span>. 늘 같은 건 곱이 아니라 합(x + y = 12)이라서 반비례가 아니에요.',exp:'warn'}]}
  ],
  owlSummary:['반비례: x가 2배, 3배 → y는 ½배, ⅓배 · 식 y = a/x','곱 x × y가 늘 a로 같아요 · 합 x + y가 같은 건 반비례가 아니에요'],
  schemaQs:[
    /* [T256] 문제 글은 교과서 문체, 보기는 늘 같은 순서 · 까닭 없이, 그림은 문제와 같은 식 */
    {id:'iq1',q:'x와 y 사이의 관계를 고르시오.',fig:()=>rEqSVG(['x + y = 12']),choices:R_PI,ans:R_PI[2],hint:'반비례는 두 수의 곱이 늘 같아요. 이 식은 무엇이 늘 같은가요?',why:'맞아요! 합이 같을 뿐 곱은 같지 않아요. 정비례도 반비례도 아니에요.'},
    {id:'iq4',q:'x와 y 사이의 관계를 고르시오.',fig:()=>rEqSVG(['xy = 18']),choices:R_PI,ans:R_PI[1],hint:'두 수의 곱이 늘 18로 같아요.',why:'맞아요! 곱이 늘 같으면 y = 18/x, 반비례예요.'},
    {id:'iq5',q:'x와 y 사이의 관계를 고르시오.',fig:()=>rEqSVG(['y = 5x']),choices:R_PI,ans:R_PI[0],hint:'x가 2배가 되면 y는 어떻게 되나요?',why:'맞아요! x가 2배가 되면 y도 2배가 되는 정비례예요.'}
  ],
  firstGuide:[
    /* [T60] 정비례(T58)처럼 🌱은 '몇 배 비교': x가 2배 → 반비례니까 y는 2로 나눠요(½배) */
    /* [T256] 기준 차시처럼: 제목은 이름만 · 문제 글은 교과서 문체 · 보기는 이 차시까지 배운 말만 · 고른 것은 문제 글에 색 · 풀이 줄은 까닭까지만 */
    {id:'ifg1',tyNo:1,title:'반비례 표 채우기',problem:'y가 x에 <b>반비례</b>하고 x = 3일 때 y = 8이다. x = 6일 때 y의 값을 구하시오.',fig:()=>timesTabSVG(3,6,8,'÷'),
      wantChips:['x = 6일 때 y의 값','x = 3일 때 y의 값','a의 값'],wantAns:'x = 6일 때 y의 값',wantHl:[],
      givenChips:[{k:'a',t:'y가 x에 반비례',mark:'y가 x에 <b>반비례</b>',ok:true},{k:'b',t:'x = 3일 때 y = 8',ok:true},{k:'t',t:'y가 x에 정비례',ok:false}],
      teacherEq:'x가 3 → 6, <b>2배</b>가 됐어요',pairQ:'x가 2배가 되면 반비례하는 y는 어떻게 되나요?',pairChoices:['y도 2배가 돼요','y는 2로 나눠요','y에서 2를 빼요'],pairAns:'y는 2로 나눠요',
      pairHead:'선생님 풀이를 보고 답해 봐요',calcPrompt:'x = 6일 때 y의 값은?',calcAns:4,calcTopic:'div',calcExplain:'x가 2배가 되면 y는 2로 나눠서 8 ÷ 2 = <b>4</b>예요. 확인: 3 × 8 = 6 × 4 = 24로 곱이 같아요.'},
    {id:'ifg2',tyNo:2,title:'반비례 식으로 값 구하기',problem:'사탕 <b>36개</b>를 x명에게 똑같이 나누어 줄 때 한 사람이 받는 사탕을 y개라 하자. <b>9명</b>에게 나누어 줄 때 한 사람이 받는 사탕의 개수를 구하시오.',fig:()=>window.HG_LES.prop.ldTab([1,9],[36,'?']),
      wantChips:['한 사람이 받는 사탕의 개수','전체 사탕의 개수','사람 수'],wantAns:'한 사람이 받는 사탕의 개수',wantHl:[],
      givenChips:[{k:'a',t:'사탕 36개',mark:'사탕 <b>36개</b>',ok:true},{k:'b',t:'9명',mark:'<b>9명</b>',ok:true},{k:'t',t:'사탕 9개',ok:false}],
      teacherEq:'36개를 x명이 똑같이 → 한 사람이 36 ÷ x개 → y = 36/x',pairQ:'y = 36/x에서 x 자리에 넣을 수는 무엇인가요?',pairChoices:['9','36'],pairAns:'9',
      pairHead:'선생님 풀이를 보고 답해 봐요',calcPrompt:'한 사람이 받는 사탕은 몇 개인가요?',calcAns:4,calcTopic:'div',calcExplain:'y = 36/x에 x = 9를 넣으면 y = 36 ÷ 9 = <b>4</b>, 4개씩 받아요.'},
  ],
  stratRows:[
    ['반비례 판별','x × y = a 일정!','x+y=a (✕) · y=a/x (○) · x=0 축 안 만남'],
  ],
  worked:{
    /* [T122] 대표 예제는 실제 숫자로 푼 풀이 · 계단과 같은 순서(x × y 먼저) · 그림은 문제와 같은 꼴(표) */
    1:{no:1,nm:'반비례 표 빈칸',prob:'x = 2일 때 y = 12예요. x = 6일 때 y의 값은?',fig:()=>window.HG_LES.prop.ldTab([2,6],[12,'?']),steps:[{t:'① 늘 같은 것 찾기',hl:[],body:'반비례이면 <b>x × y</b>가 늘 같아요 → 2 × 12 = <b>24</b>'},{t:'② x 자리에 넣기',hl:[],body:'6 × y = 24'},{t:'③ 나눗셈으로 구하기',hl:[],body:'y = 24 ÷ 6 = <b>4</b> (확인: 6 × 4 = 24)'}],pitfall:'⚠️ x × y가 아니라 y ÷ x를 하면 정비례와 섞여 틀려요!'},
    2:{no:2,nm:'반비례 식 활용',prob:'넓이가 36 cm²인 직사각형의 가로가 4 cm일 때 세로는?',fig:()=>window.HG_LES.prop.ldTab([1,4],[36,'?']),steps:[{t:'① 곱이 같은 양 찾기',hl:[],body:'가로 × 세로 = 넓이 → <b>x × y = 36</b> (반비례)'},{t:'② 관계식',hl:[],body:'<b>y = 36/x</b> (36 ÷ x라는 뜻)'},{t:'③ x 자리에 넣기',hl:[],body:'x = 4 → y = 36 ÷ 4 = <b>9</b> (cm)'}],pitfall:'⚠️ x가 늘 때 y가 줄어도, 더해서 같은 관계(합이 같음)는 반비례가 아니에요!'}
  },
  compoundList:[
    {id:'C4',nm:'복합 ② · 한 쌍으로 a 구하고 거꾸로 x 구하기',sub:'x × y = a로 a를 구한 뒤 y가 주어졌을 때 x 찾기'},
    {id:'C1',nm:'복합 ① · 압력-부피(톱니바퀴) 반비례 그래프 활용',sub:'한 점으로 a=xy 찾고 다른 조건의 값 구하기'}
  ],
  genCompound:{
    C4:seed=>{
      const r=(seed*2654435761+11)>>>0,a=pick_(r,[12,18,24,36]),x1=pick_(r>>>4,[2,3].filter(v=>a%v===0)),y1=a/x1,ys=[2,3,4,6].filter(v=>a%v===0&&v!==y1),y2=ys[(r>>>8)%ys.length],x2=a/y2;
      return{id:'C4',combo:[1,2],comboWhy:'① 한 쌍의 곱으로 a를 구하고(유형 1) → ② 식에 y를 넣어 x 구하기(유형 2)',ptype:'inv:c4',
        title:`y가 x에 반비례하고 x = <b>${x1}</b>일 때 y = <b>${y1}</b>이에요. y = <b>${y2}</b>일 때 x의 값을 구하시오.`,
        fig:{svg:()=>owlPlane({inv:4,pts:[{x:2,y:2,lab:`(${x1}, ${y1})`}]})},finalQ:`y = ${y2}일 때 x의 값은?`,
        steps:[
          {tag:'1단계 · a = x × y',q:`a = ${x1} × ${y1} = ?`,type:'num',ans:a,hint:`${x1} × ${y1}`},
          {tag:'2단계 · x 구하기',q:`x × ${y2} = ${a} → x = ?`,type:'num',ans:x2,hint:`${a} ÷ ${y2}`,ok:`x = ${x2}`}
        ]};
    },
    C1:seed=>{
      const r=(seed*1664525+1013904223)>>>0,a=pick_(r,[60,80,120]),p1=pick_(r,[2,4,5]),v1=a/p1,p2=pick_(r,[3,6,10].filter(x=>a%x===0&&x!==p1)),v2=a/p2;
      return{id:'C1',combo:[1,2],comboWhy:'① 그래프 위의 점으로 일정한 곱 a=xy 구하고(유형 1) → ② 새 조건 대입해 값 계산(유형 2)',ptype:'inv:c1',
        title:`기체 압력 x 기압과 부피 y cm³가 반비례하고, x = ${p1}일 때 y = ${v1}이에요. 압력이 <b>${p2} 기압</b>일 때 부피는 몇 cm³인가요?`,
        fig:{svg:()=>owlPlane({inv:4,pts:[{x:2,y:2,lab:`(${p1},${v1})`}]})},finalQ:`${p2} 기압일 때 부피는 몇 cm³인가요?`,
        steps:[
          {tag:'1단계 · a = x × y 구하기',q:`압력 × 부피 = ${p1} × ${v1} = ?`,type:'num',ans:a,hint:`${p1} × ${v1}`},
          {tag:'2단계 · 새 부피 구하기',q:`y = ${a} ÷ ${p2} = ?`,type:'num',ans:v2,suffix:'cm³',hint:`${a} ÷ ${p2}`,ok:`부피는 ${v2} cm³예요.`}
        ]};
    }
  },
  t3PracticeCids:['C1','C4'],
  /* [T103] 🌿 유형 익히기: 목표 문제 → 직행 또는 계단. 문제는 lessons/_graph/ladder.js */
  ladder:LD.inv,
  ladderOdd:LD.invOdd
});
HG_TRACKS.specs.inv.schemaRapid=invRapid;
HG_TRACKS.specs.inv.t1Check=t1FromSchema(HG_TRACKS.specs.inv.schemaQs).concat([big('t1ivbig','y가 x에 반비례하고 x = <b>12</b>일 때 y = <b>3</b>이다. y = a/x에서 a의 값을 고르시오.',()=>rTabSVG([12],[3]),['36','4','15','1/4'],'36','y = a/x에 넣어요 → 3 = a ÷ 12','y = a/x에 넣으면 3 = a ÷ 12, 그래서 a = 3 × 12 = 36이에요.')]);
})();
