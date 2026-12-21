/* [T78] 차시 propg — 글(내용): 부엉 쌤 장면 말, 문항, 따라 풀기, 대표 예제, 핵심 정리 + 등록(HG_TRACKS.register).
 * 그림·조작·생성기는 lessons/_graph/parts.js (먼저 불러요). 숫자를 바꾸면 옆 그림(fig) 숫자도 같이 바꿔요.
 */
(()=>{
'use strict';
const {PROP_AN,PROP_AP,big,neg,owlPlane,pick_,playA,playPlot,rPick,rPlaneSVG,rRnd,t1FromSchema}=window.HG_LES._graph;

/* propg: 그래프가 정비례 그래프인지 → a의 부호 */
const R_GQ='그래프가 정비례 관계 y = ax의 그래프인지 고르시오.',R_GC=['정비례 그래프예요','정비례 그래프가 아니에요'],R_SQ='정비례 관계 y = ax의 그래프이다. a의 부호를 고르시오.',R_SC=['a > 0','a < 0'];
const propgRapid={n:9,kinds:9,q:R_GQ,choices:R_GC,check:[2,3,8],
  order(r){const g=[0,1,2,3,4,5,6];for(let i=g.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[g[i],g[j]]=[g[j],g[i]]}return g.concat(r()<0.5?[7,8]:[8,7])},
  make(k,seed){const r=rRnd(seed);
    if(k===0){const a=rPick(r,[1,2]);return{fig:rPlaneSVG({line:[a,0]}),ans:R_GC[0],why:'원점 O를 지나는 곧은 직선이에요. 정비례 그래프예요.'}}
    if(k===1){const a=rPick(r,[-1,-2]);return{fig:rPlaneSVG({line:[a,0]}),ans:R_GC[0],why:'오른쪽 아래로 내려가도 원점을 지나는 직선이면 정비례 그래프예요(a가 음수).'}}
    if(k===2){const a=rPick(r,[1,2,-1]),b=rPick(r,[1,2,-2]);return{fig:rPlaneSVG({line:[a,b]}),ans:R_GC[1],why:'곧은 직선이지만 원점 O를 지나지 않아요. 정비례 그래프는 꼭 원점을 지나요.'}}
    if(k===3){const a=rPick(r,[2,3,-2,-3]);return{fig:rPlaneSVG({inv:a}),ans:R_GC[1],why:'곡선 두 개이고 원점을 지나지 않아요. 반비례 그래프예요.'}}
    if(k===4){const a=rPick(r,[0.5,-0.5,1]);return{fig:rPlaneSVG({para:a}),ans:R_GC[1],why:'원점을 지나지만 휘어진 곡선이에요. 정비례 그래프는 곧은 직선이에요.'}}
    if(k===5){const a=rPick(r,[3,4]);return{fig:rPlaneSVG({line:[a,0]}),ans:R_GC[0],why:'가파르지만 원점을 지나는 곧은 직선이에요. 정비례 그래프예요.'}}
    if(k===6){const a=rPick(r,[-3,-0.5]);return{fig:rPlaneSVG({line:[a,0]}),ans:R_GC[0],why:'가파른 정도와 상관없이 원점을 지나는 직선이면 정비례 그래프예요.'}}
    if(k===7){const a=rPick(r,PROP_AP);return{q:R_SQ,choices:R_SC,fig:rPlaneSVG({line:[a,0]}),ans:R_SC[0],why:'오른쪽 위로 올라가요(제1·3사분면). a > 0이에요.'}}
    const a=rPick(r,PROP_AN);return{q:R_SQ,choices:R_SC,fig:rPlaneSVG({line:[a,0]}),ans:R_SC[1],why:'오른쪽 아래로 내려가요(제2·4사분면). a < 0이에요.'}}};

/* ── 4차시 propg · 정비례의 그래프 (개념형, T35) ── */
HG_TRACKS.register('propg',{
  kind:'concept',
  /* [T56] 조작 그림: 표의 점 직접 찍기 → 촘촘히 → '원점을 지나는 직선' 이름 · a를 바꿔 보며 사분면 찾기 · 직선을 점에 맞춰 a 찾기 → 대입 */
  owlScenes:[
    {lv:1,cap:'장면 ① 표의 점을 찍으면?',svg:()=>owlPlane({a:2,pts:[{x:1,y:2,lab:'(1,2)'},{x:2,y:4,lab:'(2,4)'}]}),play:(sl,c)=>playPlot(sl,c,{kind:'line',a:2,xs:[-2,-1,0,1,2]}),beats:[
      {say:'y = 2x의 표예요. 표의 x, y를 짝지으면 순서쌍이 돼요.'},
      {say:'표의 순서쌍을 좌표평면에 직접 찍어 보세요.',task:'plot'},
      {say:'x를 더 촘촘하게 잡아 점을 찍어 볼게요. 점들이 어떻게 늘어서나요?'},
      {say:'점들이 이어져 <span class="kw">원점 (0, 0)을 지나는 한 직선</span>이 돼요. 이것이 정비례 y = ax의 그래프예요.',exp:'happy',tag:{t:'정비례 그래프',on:'.opl-done circle:nth-child(4)',at:'right'}}]},
    {lv:1,cap:'장면 ② a를 바꾸면?',svg:()=>owlPlane({a:-2,pts:[{x:-1,y:2,lab:'(−1,2)'}]}),play:(sl,c)=>playA(sl,c,{kind:'line',as:[-3,-2,-1,1,2,3,4],start:2,R:4,st:26,task:'sign',goal:'🎯 a를 <b>양수</b>로도, <b>음수</b>로도 바꿔 보세요'}),beats:[
      {say:'y = ax의 a를 바꾸면 그래프가 어떻게 될까요?'},
      {say:'아래 버튼으로 a를 바꿔 보세요. 직선이 지나는 칸을 잘 봐요.',task:'sign'},
      {say:'a > 0이면 <span class="kw">오른쪽 위로</span>(제1·3사분면), a < 0이면 <span class="warn">오른쪽 아래로</span>(제2·4사분면) 가요. 어느 쪽이든 원점을 지나요.',exp:'happy'}],
      ask:{key:"signQ",q:"정비례 관계 <b>y = −2x</b>의 그래프는 어느 사분면을 지나나요?",choices:["제1사분면, 제3사분면", "제2사분면, 제4사분면", "제1사분면, 제2사분면", "제3사분면, 제4사분면"],ans:"제2사분면, 제4사분면",hint:"a = −2 < 0이면 원점을 지나 오른쪽 아래로 내려가요.",hints:{"제1사분면, 제3사분면": "제1·3사분면은 a가 양수일 때예요. 여기서 a = −2는 음수예요.", "제1사분면, 제2사분면": "정비례 그래프는 원점을 지나는 직선이라 마주 보는 두 칸을 지나요. 나란한 두 칸은 지날 수 없어요.", "제3사분면, 제4사분면": "원점을 지나는 직선은 마주 보는 두 칸(1·3 또는 2·4)을 지나요."},errs:{"제1사분면, 제3사분면": "sign", "제1사분면, 제2사분면": "adj", "제3사분면, 제4사분면": "adj"},ok:"맞아요. a가 음수이면 오른쪽 아래로 내려가는 직선이라 제2·4사분면을 지나요."}},
    {lv:1,cap:'장면 ③ 지나는 점으로 a 구하기',svg:()=>owlPlane({a:3,pts:[{x:1,y:3,lab:'(1, 3)'}]}),play:(sl,c)=>playA(sl,c,{kind:'line',as:[1,2,3,4,5],start:1,R:6,st:19,task:'hit',target:[2,6,3],goal:'🎯 a를 바꿔 직선이 <b>점 (2, 6)</b>을 지나게 해 보세요'}),beats:[
      {say:'정비례 그래프가 점 (2, 6)을 지나요. a는 얼마일까요?'},
      {say:'a를 바꿔 직선이 점을 지나게 맞춰 보세요.',task:'hit'},
      {say:'계산으로도 구할 수 있어요. <span class="kw">y = ax에 x = 2, y = 6을 넣으면</span> 6 = a × 2, 그래서 <b>a = 3</b>이에요.',exp:'happy'}]}
  ],
  owlSummary:['그래프: 원점 (0, 0)을 지나는 직선 (a>0 제1·3, a<0 제2·4)','지나는 점 (p, q)를 y = ax에 넣기 → q = a × p → a 구하기'],
  schemaQs:[
    /* [T256] 문제 글은 교과서 문체, 그림은 문제와 같은 그래프. '기울기'는 중1에서 배우지 않는 말이라 쓰지 않아요 */
    {id:'prq2',q:'정비례 관계 <b>y = −2x</b>의 그래프가 지나는 사분면을 고르시오.',fig:()=>rPlaneSVG({line:[-2,0]}),choices:['제1사분면, 제3사분면','제2사분면, 제4사분면'],ans:'제2사분면, 제4사분면',hint:'a = −2, 음수예요. 그래프가 오른쪽 아래로 내려가요.',why:'맞아요! a가 음수이면 제2사분면과 제4사분면을 지나요.'},
    {id:'prq3',q:'정비례 관계 y = ax의 그래프에 대한 설명으로 옳은 것을 고르시오.',fig:()=>rPlaneSVG({line:[2,0]}),choices:['항상 원점을 지나요','원점을 지나지 않을 수도 있어요'],ans:'항상 원점을 지나요',hint:'y = ax에 x = 0을 넣으면 y는 얼마인가요?',why:'맞아요! x = 0이면 y = 0이라 정비례 그래프는 꼭 원점을 지나요.'},
    {id:'prq6',q:'정비례 관계 <b>y = 2x</b>의 그래프의 모양을 고르시오.',fig:()=>rPlaneSVG({line:[2,0]}),choices:['오른쪽 위로 올라가요','오른쪽 아래로 내려가요'],ans:'오른쪽 위로 올라가요',hint:'a = 2, 양수예요.',why:'맞아요! a가 양수이면 오른쪽 위로 올라가는 직선이에요.'}
  ],
  firstGuide:[
    /* [T256] 기준 차시처럼: 그림은 문제와 같은 그래프와 점(이름만) · 주어진 것은 문제에 적힌 조건만(풀이 식은 풀이 줄에서) · 풀이 줄은 까닭까지만 */
    {id:'prfg3',tyNo:2,title:'지나는 점으로 a 구하기',problem:'정비례 관계 y = ax의 그래프가 점 <b>P(2, −4)</b>를 지날 때, a의 값을 구하시오.',fig:()=>owlPlane({nums:1,a:-2,pts:[{x:2,y:-4,lab:'P'}]}),
      wantChips:['a의 값','점 P의 x좌표','점 P의 y좌표'],wantAns:'a의 값',wantHl:[],
      givenChips:[{k:'a',t:'y = ax의 그래프',ok:true},{k:'b',t:'점 P(2, −4)를 지난다',mark:'점 <b>P(2, −4)</b>를 지날',ok:true},{k:'t',t:'점 P(−4, 2)를 지난다',ok:false}],
      teacherEq:'그래프가 점을 지나요 → y = ax에 그 점의 x, y를 넣어요',pairQ:'y = ax에 x = 2, y = −4를 넣은 식을 고르세요.',pairChoices:['−4 = a × 2','2 = a × (−4)'],pairAns:'−4 = a × 2',
      pairHead:'선생님 풀이를 보고 답해 봐요',calcPrompt:'−4 = a × 2에서 a의 값은?',calcAns:-2,calcTopic:'signmul',calcExplain:'−4 = a × 2이므로 a = (−4) ÷ 2 = <b>−2</b>예요.'}
  ],
  stratRows:[
    ['그래프 모양','원점 지나는 직선','a > 0 ↗ 제1·3사분면 / a < 0 ↘ 제2·4사분면'],
    ['지나는 점 (p, q)','대입 → a = q ÷ p','다른 점 구할 땐 구한 식 y=ax에 다시 대입']
  ],
  worked:{
    1:{no:1,nm:'정비례 그래프 성질',prob:'y = ax 그래프 사분면과 기울기',fig:()=>owlPlane({a:-1.5}),steps:[{t:'① 원점 지나는 직선',hl:[],body:'항상 (0, 0)을 지나요.'},{t:'② a 부호 확인',hl:[],body:'a>0 제1·3사분면 / a<0 제2·4사분면'},{t:'③ |a| 크기 비교',hl:[],body:'|a|가 클수록 y축에 가까워요.'}],pitfall:'⚠️ a가 음수일 때 |a|가 크면 -3x처럼 y축에 더 가파르게 붙어요!'},
    2:{no:2,nm:'지나는 점으로 a 구하기',prob:'점 (p, q)로 a 구하기',fig:()=>owlPlane({a:-2,pts:[{x:-1,y:2,lab:'(-1,2)'}]}),steps:[{t:'① 대입하기',hl:[],body:'q = a × p'},{t:'② a = q ÷ p 계산',hl:[],body:'부호 규칙 적용'},{t:'③ 검산',hl:[],body:'원래 점을 다시 넣어 맞는지 확인'}],pitfall:'⚠️ 반비례(a = xy)와 헷갈려 x랑 y를 곱하지 마세요!'}
  },
  compoundList:[
    {id:'C2',nm:'복합 ② · 한 점으로 식 구해 다른 두 점 미지수 구하기',sub:'(p,q)→a 구한 뒤 (m, b), (c, n) 대입해 b+c·bc 계산'},
    {id:'C3',nm:'복합 ③ · 삼각형 OAB 넓이 이등분하는 y=ax 구하기',sub:'삼각형 넓이의 1/2 교점을 구해 y=ax의 a 찾기'}
  ],
  genCompound:{
    C2:seed=>{
      const r=(seed*22695477+1)>>>0,a=pick_(r,[-3,-2,2,3]),px=pick_(r,[-2,2]),py=a*px,qx=pick_(r,[3,-3,4]),b=a*qx,ans=a+b;
      return{id:'C2',combo:[2,1],comboWhy:'① 지나는 점으로 먼저 a를 구하고(유형 2) → ② 완성된 식에 새 점을 넣어 b 구하기(유형 2)',ptype:'propg:c2',
        title:`정비례 관계 <b>y = ax</b>의 그래프가 두 점 <b>(${neg(px)}, ${neg(py)})</b>와 <b>(${neg(qx)}, b)</b>를 지날 때, <b>a + b</b>의 값을 구하시오.`,
        fig:{svg:()=>owlPlane({a:a>0?1.5:-1.5,pts:[{x:px,y:py>4?3:py<-4?-3:py,lab:'주어진 점'}]})},finalQ:'a + b의 값은?',
        steps:[
          {tag:'1단계 · a 구하기',q:`점 (${neg(px)}, ${neg(py)})를 y=ax에 넣으면 a = ?`,type:'sn',ans:a,ansText:neg(a),hint:`(${neg(py)}) ÷ (${neg(px)})`},
          {tag:'2단계 · b 구하고 a+b 계산',q:`y = ${neg(a)}x에 x=${neg(qx)}을 넣으면 b = ${neg(b)}예요. a + b = ?`,type:'sn',ans,ansText:neg(ans),hint:`(${neg(a)}) + (${neg(b)})`,ok:`a+b = ${neg(ans)}`}
        ]};
    },
    C3:seed=>{
      const r=(seed*1103515245+12345)>>>0,A=pick_(r,[4,6,8]),B=pick_(r,[4,6,8]),midX=A/2,midY=B/2,a=midY/midX;
      if(!Number.isInteger(a))return HG_TRACKS.specs.propg.genCompound.C3(seed+1);
      return{id:'C3',combo:[1,2],comboWhy:'① 직선 y=ax와 삼각형 교점(중점)을 파악하고(유형 1) → ② 교점 좌표로 a 구하기(유형 2)',ptype:'propg:c3',
        title:`세 점 O(0,0), A(${A},0), B(0,${B})를 꼭짓점으로 하는 삼각형 OAB의 넓이를 직선 <b>y = ax</b>가 선분 AB의 중점을 지나며 <b>이등분</b>할 때, 상수 <b>a</b>의 값을 구하시오.`,
        fig:{svg:()=>owlPlane({a:1,pts:[{x:3,y:0,lab:`A(${A},0)`},{x:0,y:3,lab:`B(0,${B})`}]})},finalQ:'a의 값은?',
        steps:[
          {tag:'1단계 · 선분 AB 중점의 좌표',q:`A(${A},0)과 B(0,${B})의 가운데 점 M의 좌표는 (${midX}, ?)예요. y좌표는 얼마인가요?`,type:'num',ans:midY,hint:`높이 ${B}의 절반`},
          {tag:'2단계 · 중점 대입해 a 구하기',q:`y = ax가 (${midX}, ${midY})를 지나므로 a = ${midY} ÷ ${midX} = ?`,type:'num',ans:a,hint:`${midY} ÷ ${midX}`,ok:`a = ${a}`}
        ]};
    }
  },
  t3PracticeCids:['C2','C3'],
  /* [T103] 🌿 유형 2(지나는 점으로 a 구하기)만 계단. 유형 1(사분면)은 판단형이라 예전 그대로. 문제는 lessons/_graph/ladder.js */
  ladder:window.HG_LES._graphLadder.propg
});
HG_TRACKS.specs.propg.schemaRapid=propgRapid;
HG_TRACKS.specs.propg.t1Check=t1FromSchema(HG_TRACKS.specs.propg.schemaQs).concat([big('t1pgbig','정비례 관계 y = ax의 그래프가 점 <b>(10, −30)</b>을 지날 때, a의 값을 고르시오.',()=>rPlaneSVG({line:[-3,0]}),['−3','3','−20','−300'],'−3','y = ax에 x = 10, y = −30을 넣어요 → −30 = a × 10','−30 = a × 10, 그래서 a = −3이에요. 오른쪽 아래로 내려가는 그래프와도 맞아요.')]);
})();
