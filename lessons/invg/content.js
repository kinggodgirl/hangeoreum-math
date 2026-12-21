/* [T78] 차시 invg — 글(내용): 부엉 쌤 장면 말, 문항, 따라 풀기, 대표 예제, 핵심 정리 + 등록(HG_TRACKS.register).
 * 그림·조작·생성기는 lessons/_graph/parts.js (먼저 불러요). 숫자를 바꾸면 옆 그림(fig) 숫자도 같이 바꿔요.
 */
(()=>{
'use strict';
const {big,neg,owlPlane,pick_,playA,playPlot,rPick,rPlaneSVG,rRnd,t1FromSchema}=window.HG_LES._graph;

/* invg: 그래프 모양 → 사분면 */
const R_IGC=['정비례 그래프','반비례 그래프','둘 다 아니에요'],R_IQ='반비례 관계의 그래프이다. 그래프가 지나는 사분면을 고르시오.',R_IQC=['제1·3사분면','제2·4사분면'];
const invgRapid={n:8,kinds:8,q:'그래프가 나타내는 관계를 고르시오.',choices:R_IGC,check:[3,4,7],
  order(r){const g=[0,1,2,3,4,5];for(let i=g.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[g[i],g[j]]=[g[j],g[i]]}return g.concat(r()<0.5?[6,7]:[7,6])},
  make(k,seed){const r=rRnd(seed);
    if(k===0){const a=rPick(r,[2,3,4]);return{fig:rPlaneSVG({inv:a}),ans:R_IGC[1],why:'축에 닿지 않는 매끄러운 곡선 한 쌍이에요. 반비례 그래프예요.'}}
    if(k===1){const a=rPick(r,[-2,-3,-4]);return{fig:rPlaneSVG({inv:a}),ans:R_IGC[1],why:'제2·4사분면에 있어도 곡선 한 쌍이면 반비례 그래프예요(a가 음수).'}}
    if(k===2){const a=rPick(r,[1,2,-1,-2]);return{fig:rPlaneSVG({line:[a,0]}),ans:R_IGC[0],why:'원점을 지나는 곧은 직선이에요. 정비례 그래프예요.'}}
    if(k===3){const a=rPick(r,[1,-1]),b=rPick(r,[2,-2]);return{fig:rPlaneSVG({line:[a,b]}),ans:R_IGC[2],why:'직선이지만 원점을 지나지 않아요. 곡선도 아니라서 둘 다 아니에요.'}}
    if(k===4){const a=rPick(r,[0.5,-0.5]);return{fig:rPlaneSVG({para:a}),ans:R_IGC[2],why:'곡선이지만 원점을 지나요. 반비례 그래프는 원점과 축을 절대 지나지 않아요.'}}
    if(k===5){const a=rPick(r,[-3,3]);return{fig:rPlaneSVG({line:[a,0]}),ans:R_IGC[0],why:'가파르지만 원점을 지나는 직선이에요. 정비례 그래프예요.'}}
    if(k===6){const a=rPick(r,[2,3,4]);return{q:R_IQ,choices:R_IQC,fig:rPlaneSVG({inv:a}),ans:R_IQC[0],why:'오른쪽 위 칸(제1사분면)과 왼쪽 아래 칸(제3사분면)에 있어요. a > 0이에요.'}}
    const a=rPick(r,[-2,-3,-4]);return{q:R_IQ,choices:R_IQC,fig:rPlaneSVG({inv:a}),ans:R_IQC[1],why:'왼쪽 위 칸(제2사분면)과 오른쪽 아래 칸(제4사분면)에 있어요. a < 0이에요.'}}};

/* ── 6차시 invg · 반비례의 그래프 (개념형, T35) ── */
HG_TRACKS.register('invg',{
  kind:'concept',
  /* [T56] 조작 그림: 표의 점 직접 찍기 → 촘촘히 → '곡선 한 쌍' 이름 · a를 바꿔 사분면 · 곡선을 점에 맞춰 a 찾기 → 대입 */
  owlScenes:[
    {lv:1,cap:'장면 ① 표의 점을 찍으면?',svg:()=>owlPlane({inv:4,pts:[{x:1,y:4,lab:'(1,4)'},{x:2,y:2,lab:'(2,2)'}]}),play:(sl,c)=>playPlot(sl,c,{kind:'inv',a:4,xs:[-4,-2,-1,1,2,4]}),beats:[
      {say:'y = 4/x의 표예요. 표의 x, y를 짝지으면 순서쌍이 돼요.'},
      {say:'표의 순서쌍을 좌표평면에 직접 찍어 보세요.',task:'plot'},
      {say:'x를 더 촘촘하게 잡아 점을 찍어 볼게요. 점들이 어떻게 늘어서나요?'},
      {say:'직선이 아니라 <span class="kw">매끄러운 곡선 한 쌍</span>이 돼요. x에 0을 넣을 수 없어서 <span class="warn">원점과 x축·y축을 만나지 않아요</span>.',exp:'happy',tag:{t:'반비례 그래프',on:'.opl-done circle:nth-child(4)',at:'right'}}]},
    {lv:1,cap:'장면 ② a를 바꾸면?',svg:()=>owlPlane({inv:-4}),play:(sl,c)=>playA(sl,c,{kind:'inv',as:[-6,-4,-2,2,4,6],start:4,R:5,st:21,task:'sign',goal:'🎯 a를 <b>양수</b>로도, <b>음수</b>로도 바꿔 보세요'}),beats:[
      {say:'y = a/x의 a를 바꾸면 곡선이 어떻게 될까요?'},
      {say:'아래 버튼으로 a를 바꿔 보세요. 곡선이 있는 칸을 잘 봐요.',task:'sign'},
      {say:'a > 0이면 <span class="kw">제1·3사분면</span>, a < 0이면 <span class="warn">제2·4사분면</span>에 곡선이 있어요. 어느 쪽이든 축에 닿지 않아요.',exp:'happy'}],
      ask:{key:"invgQ",q:"반비례 관계 <b>y = 6/x</b>의 그래프에 대해 바른 것은?",choices:["원점을 지나는 직선이에요", "x축과 만나요", "원점을 지나지 않아요", "제2·4사분면에 있어요"],ans:"원점을 지나지 않아요",hint:"x에 0을 넣을 수 있는지 생각해 봐요.",hints:{"원점을 지나는 직선이에요": "원점을 지나는 직선은 정비례 그래프예요. 반비례는 곡선이에요.", "x축과 만나요": "x축과 만나려면 y = 0이어야 하는데 6 ÷ x는 0이 될 수 없어요.", "제2·4사분면에 있어요": "a = 6은 양수라서 제1·3사분면에 있어요."},errs:{"원점을 지나는 직선이에요": "line", "x축과 만나요": "axis", "제2·4사분면에 있어요": "sign"},ok:"맞아요. x = 0을 넣을 수 없어서 원점과 두 축을 만나지 않는 곡선이에요."}},
    {lv:1,cap:'장면 ③ 지나는 점으로 a 구하기',svg:()=>owlPlane({inv:4,pts:[{x:2,y:2,lab:'(2, 2)'}]}),play:(sl,c)=>playA(sl,c,{kind:'inv',as:[2,4,6,8,10],start:2,R:6,st:19,task:'hit',target:[2,3,6],goal:'🎯 a를 바꿔 곡선이 <b>점 (2, 3)</b>을 지나게 해 보세요'}),beats:[
      {say:'반비례 그래프가 점 (2, 3)을 지나요. a는 얼마일까요?'},
      {say:'a를 바꿔 곡선이 점을 지나게 맞춰 보세요.',task:'hit'},
      {say:'계산으로도 구할 수 있어요. <span class="kw">y = a/x에 x = 2, y = 3을 넣으면</span> 3 = a ÷ 2, 그래서 <b>a = 6</b>이에요. (a = x × y = 2 × 3)',exp:'happy'}]}
  ],
  owlSummary:['그래프: 원점 안 지나고 축에 닿지 않는 한 쌍의 매끄러운 곡선 (a>0 제1·3, a<0 제2·4)','지나는 점 (p, q)를 y = a/x에 넣기 → q = a ÷ p → a = p × q'],
  schemaQs:[
    /* [T256] 문제 글은 교과서 문체, 그림은 문제와 같은 그래프 */
    {id:'iq2',q:'반비례 관계 <b>y = 4/x</b>의 그래프에 대한 설명으로 옳은 것을 고르시오.',fig:()=>rPlaneSVG({inv:4}),choices:['원점을 지나요','원점을 지나지 않아요'],ans:'원점을 지나지 않아요',hint:'y = 4/x에서 x 자리에 0을 넣을 수 있는지 생각해 봐요.',why:'맞아요! 0으로는 나눌 수 없어서 반비례 그래프는 원점을 지나지 않아요.'},
    {id:'iq3',q:'반비례 관계 <b>y = −4/x</b>의 그래프가 지나는 사분면을 고르시오.',fig:()=>rPlaneSVG({inv:-4}),choices:['제1사분면, 제3사분면','제2사분면, 제4사분면'],ans:'제2사분면, 제4사분면',hint:'a = −4, 음수예요. x와 y를 곱해 음수가 되려면 부호가 서로 달라야 해요.',why:'맞아요! 곱이 음수인 곳은 제2사분면 (−, +)와 제4사분면 (+, −)예요.'},
    {id:'iq6',q:'반비례 관계 <b>y = 4/x</b>의 그래프가 지나는 사분면을 고르시오.',fig:()=>rPlaneSVG({inv:4}),choices:['제1사분면, 제3사분면','제2사분면, 제4사분면'],ans:'제1사분면, 제3사분면',hint:'a = 4, 양수예요. x와 y를 곱해 양수가 되려면 부호가 같아야 해요.',why:'맞아요! a가 양수이면 제1사분면과 제3사분면을 지나요.'}
  ],
  firstGuide:[
    /* [T256] 기준 차시처럼: 그림은 문제와 같은 그래프와 점(이름만) · 주어진 것은 문제에 적힌 조건만 · 풀이 줄은 까닭까지만 */
    {id:'ifg3',tyNo:2,title:'지나는 점으로 a 구하기',problem:'반비례 관계 y = a/x의 그래프가 점 <b>P(−2, 2)</b>를 지날 때, a의 값을 구하시오.',fig:()=>owlPlane({nums:1,inv:-4,pts:[{x:-2,y:2,lab:'P'}]}),
      wantChips:['a의 값','점 P의 x좌표','점 P의 y좌표'],wantAns:'a의 값',wantHl:[],
      givenChips:[{k:'a',t:'y = a/x의 그래프',ok:true},{k:'b',t:'점 P(−2, 2)를 지난다',mark:'점 <b>P(−2, 2)</b>를 지날',ok:true},{k:'t',t:'원점을 지난다',ok:false}],
      teacherEq:'그래프가 점을 지나요 → y = a/x에 그 점의 x, y를 넣어요 → 2 = a ÷ (−2)',pairQ:'2 = a ÷ (−2)에서 a는 어떻게 구하나요?',pairChoices:['2 × (−2)','2 ÷ (−2)'],pairAns:'2 × (−2)',
      pairHead:'선생님 풀이를 보고 답해 봐요',calcPrompt:'a의 값은?',calcAns:-4,calcTopic:'signmul',calcExplain:'a = 2 × (−2) = <b>−4</b>예요.'}
  ],
  stratRows:[
    ['그래프 사분면','a의 부호 확인','a>0 제1·3사분면 / a<0 제2·4사분면'],
    ['지나는 점 (p, q)','a = p × q','xy = a에 다른 점의 좌표 대입해 찾기']
  ],
  worked:{
    1:{no:1,nm:'반비례 그래프 성질',prob:'y = a/x 그래프 사분면과 축 관계',fig:()=>owlPlane({inv:-4}),steps:[{t:'① 쌍곡선 모양',hl:[],body:'원점 안 지나고 축에 점점 가까워지지만 만나지 않음'},{t:'② 사분면 확인',hl:[],body:'a>0 (1·3사분면) / a<0 (2·4사분면)'},{t:'③ |a| 크기 비교',hl:[],body:'|a|가 클수록 원점에서 멀어져요!'}],pitfall:'⚠️ 정비례(|a| 클수록 y축 가까움)와 반대로, 반비례는 |a|가 클수록 원점에서 멀어져요!'},
    2:{no:2,nm:'지나는 점으로 a 구하기',prob:'점 (p, q)로 a 구하기',fig:()=>owlPlane({inv:-4,pts:[{x:2,y:-2,lab:'(p,q)'}]}),steps:[{t:'① a = p × q',hl:[],body:'반비례는 두 좌표의 곱이 바로 a!'},{t:'② 다른 점 확인',hl:[],body:'xy = a가 되는 점인지 곱해서 체크'},{t:'③ 부호 확인',hl:[],body:'(−)×(+) = (−), (−)×(−) = (+)'}],pitfall:'⚠️ 음수 좌표 두 개를 곱하면 양수(+)가 돼요!'}
  },
  compoundList:[
    {id:'C2',nm:'복합 ② · 정비례 y=mx와 반비례 y=a/x 교점 연결',sub:'정비례 직선 위 점으로 교점 찾고 반비례 a 구하기'},
    {id:'C3',nm:'복합 ③ · y=a/x 위 직사각형 넓이=|a| 활용',sub:'축에 내린 수선 직사각형 넓이로 a 거꾸로 구하기'}
  ],
  genCompound:{
    C2:seed=>{
      const r=(seed*22695477+1)>>>0,m=pick_(r,[2,3,-2,-3]),px=pick_(r,[2,3,-2]),py=m*px,a=px*py;
      return{id:'C2',combo:[2,1],comboWhy:'① 정비례 직선 위의 교점 y좌표를 찾고(유형 1) → ② 교점을 반비례 y=a/x에 대입해 a 계산(유형 2)',ptype:'invg:c2',
        title:`정비례 그래프 <b>y = ${neg(m)}x</b>와 반비례 그래프 <b>y = a/x</b>가 x좌표가 <b>${neg(px)}</b>인 점 P에서 만날 때, 상수 <b>a</b>의 값을 구하시오.`,
        fig:{svg:()=>owlPlane({a:m>0?1.5:-1.5,inv:a>0?4:-4,pts:[{x:px,y:py>4?3:py<-4?-3:py,lab:'교점 P'}]})},finalQ:'상수 a의 값은?',
        steps:[
          {tag:'1단계 · 교점 P의 y좌표 찾기',q:`점 P는 y = ${neg(m)}x 위의 점이에요. x = ${neg(px)}일 때 y = ?`,type:'sn',ans:py,ansText:neg(py),hint:`${neg(m)} × (${neg(px)})`},
          {tag:'2단계 · 반비례 a = x × y 구하기',q:`점 P(${neg(px)}, ${neg(py)})가 y = a/x 위에도 있으므로 a = (${neg(px)}) × (${neg(py)}) = ?`,type:'sn',ans:a,ansText:neg(a),hint:`두 좌표의 곱`,ok:`a = ${neg(a)}`}
        ]};
    },
    C3:seed=>{
      const r=(seed*1103515245+12345)>>>0,a=pick_(r,[12,18,24,36]),half=a/2,mult=[1,2,4][r%3];
      return{id:'C3',combo:[1,2],comboWhy:'① 그래프 위 점이 만드는 축 직사각형 성질 파악(유형 1) → ② 넓이=|a|로 a 구하기(유형 2)',ptype:'invg:c3',
        title:`제1사분면의 반비례 그래프 <b>y = a/x (a > 0)</b> 위의 한 점 P에서 x축, y축에 각각 수선을 그어 만든 직사각형의 넓이가 <b>${a}</b>일 때, <b>a</b>의 값(p × q = 넓이)을 구하시오.`,
        fig:{svg:()=>owlPlane({inv:4,pts:[{x:2,y:2,lab:'P(p,q)'}]})},finalQ:'양수 a의 값은?',
        steps:[
          {tag:'1단계 · 직사각형의 넓이 식',q:'점 P(p, q)에서 가로가 p, 세로가 q이면 직사각형 넓이는 p × q예요. 반비례 y=a/x에서 p × q는 무엇과 같나요?',type:'choice',choices:['상수 a','p + q','a ÷ 2'],ans:'상수 a',hint:'양변에 x를 곱하면 xy = a로 항상 일정해요!'},
          {tag:'2단계 · a 값 구하기',q:`따라서 양수 a의 값은?`,type:'num',ans:a,hint:`직사각형 넓이가 곧 a예요.`,ok:`어느 점을 잡아도 넓이 = a = ${a}예요!`}
        ]};
    }
  },
  t3PracticeCids:['C2','C3'],
  /* [T103] 🌿 유형 2(지나는 점으로 a 구하기)만 계단. 유형 1(사분면)은 판단형이라 예전 그대로. 문제는 lessons/_graph/ladder.js */
  ladder:window.HG_LES._graphLadder.invg
});
HG_TRACKS.specs.invg.schemaRapid=invgRapid;
HG_TRACKS.specs.invg.t1Check=t1FromSchema(HG_TRACKS.specs.invg.schemaQs).concat([big('t1igbig','반비례 관계 y = a/x의 그래프가 점 <b>(10, 6)</b>을 지날 때, a의 값을 고르시오.',()=>rPlaneSVG({inv:4}),['60','16','4','0.6'],'60','y = a/x에 x = 10, y = 6을 넣어요 → 6 = a ÷ 10','6 = a ÷ 10, 그래서 a = 6 × 10 = 60이에요.')]);
})();
