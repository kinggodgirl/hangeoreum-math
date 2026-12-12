/* [T78] 차시 poly — 글(내용): 부엉 쌤 장면 말, 문항, 따라 풀기, 대표 예제, 핵심 정리 + 등록(HG_TRACKS.register).
 * 그림·조작·생성기는 lessons/_solid/parts.js · 같은 폴더 parts.js (먼저 불러요). 숫자를 바꾸면 옆 그림(fig) 숫자도 같이 바꿔요.
 */
(()=>{
'use strict';
const {figCutCube3D}=window.HG_LES._solid;
const {POLY_OX,baseEdgesHL,figFrustum3D,figPolyDuo,figPolyFloors,figPolyQuiz1,floorHL,polyRapid}=window.HG_LES.poly;

HG_TRACKS.register('poly',{
  kind:'concept',
  owlScenes:[
    /* [T32] 박자마다 말이 가리키는 부분만 칠하고 깜빡여요(부엉 쌤 기본 원리). */
    {lv:1,cap:'장면 ① 면을 보고 어떻게 나눌까?',svg:figPolyDuo,
      play:HG_PICK({key:'curve',at:0,goal:'굽은 면이 있는 입체를 눌러 보세요',ans:1,ok:'맞아요! 캔은 옆면이 굽어 있어요.',no:'그 입체는 면이 모두 평평해요. 다른 쪽을 눌러 봐요.'}),beats:[
      {say:'두 입체 중 <b>굽은 면</b>이 있는 것은 어느 쪽일까요?',task:'curve'},   /* [T95] 말해 주기 전에 먼저 골라 보기 */
      {say:'상자를 보세요. 면이 모두 <span class="kw">다각형</span>(사각형)이에요.',hl:['A',null],tag:{t:'면이 모두 다각형',on:'.ct-3d-item:nth-child(1) .ct-3d-stage',at:'top',dy:42}},
      {say:'이렇게 <span class="kw">다각형인 면으로만</span> 둘러싸인 입체도형이 <b>다면체</b>예요!',hl:['all',null],big:true},
      {say:'캔(원기둥)의 옆면은 <span class="warn">굽은 면(곡면)</span>이에요.',hl:[null,'side'],tag:{t:'굽은 면',on:'.ct-3d-item:nth-child(2) .ct-3d-stage',at:'top',dy:42}},
      {say:'굽은 면이 <b>하나라도</b> 있으면 다면체가 아니에요. 공(구)도 마찬가지예요.',hl:[null,'side']}
    ]},
    {lv:1,cap:'장면 ② 각뿔을 밑면에 평행하게 자르면?',svg:()=>figFrustum3D(4,null,true),
      play:HG_PICK({key:'fbase',at:2,choices:['크기가 같아요','크기가 달라요'],goal:'돌려 보고 위아래 두 밑면을 비교해 보세요',ans:'크기가 달라요',ok:'맞아요! 위 밑면이 더 작아요.',no:'위 밑면과 아래 밑면을 나란히 놓고 다시 봐요.'}),beats:[
      {say:'각뿔을 <span class="kw">밑면에 평행한 평면</span>으로 싹둑 잘라요. 잘린 자리가 위 밑면이 돼요.',hl:'one'},
      {say:'뾰족한 쪽을 떼어 내고 남은 아래쪽 입체가 <b>각뿔대</b>예요!',hl:'A',big:true},
      {say:'위 밑면과 아래 밑면은 크기가 같을까요? 돌려 보고 골라요.',hl:baseEdgesHL,task:'fbase'},   /* [T97] 말해 주기 전에 먼저 */
      {say:'위아래 두 밑면은 평행하지만 <span class="warn">크기가 달라요</span>.',hl:baseEdgesHL},
      {say:'옆면은 모두 <span class="num">사다리꼴</span>이에요.',hl:'side'}
    ]},
    /* [T31] 선생님 의견: 지금 무엇을 세는지 보이게 박자마다 그 부분만 주황으로 깜빡이고, 센 곳은 파랑으로 남겨요. */
    {lv:1,cap:'장면 ③ 꼭짓점 · 모서리 · 면을 빠짐없이 세려면?',exp:'happy',svg:figPolyFloors,
      play:HG_PICK({key:'vmore',at:0,predict:true,goal:'꼭짓점이 더 많을 것 같은 입체를 눌러 보세요',ans:0,ok:'예상이 맞았어요. 층마다 세어서 확인해 봐요.',no:'이제 층마다 세어서 확인해 봐요.'}),beats:[
      {say:'오각기둥과 오각뿔 중 <b>꼭짓점</b>이 더 많은 것은 어느 쪽일까요? 예상해 보세요.',task:'vmore'},   /* [T95] 예상 먼저 */
      {say:'입체도형을 <span class="kw">층 건물</span>처럼 봐요. 먼저 <b>꼭짓점</b>! 아래 밑면, <span class="kw">1층</span>에 꼭짓점이 <span class="num">5</span>개 있어요.',hl:[floorHL('v',['lo']),floorHL('v',['lo'])]},
      {say:'이번엔 <span class="kw">2층</span>! 오각기둥은 2층에도 <span class="num">5</span>개라 5 + 5 = <span class="num">2n</span>. 오각뿔은 꼭대기 점 <span class="num">1</span>개뿐이라 5 + 1 = <span class="num">n+1</span>이에요.',hl:[floorHL('v',['hi'],['lo']),floorHL('v',['hi'],['lo'])]},
      {say:'<b>모서리</b>는 <span class="kw">1층 둘레</span> <span class="num">5</span>개부터 세요.',hl:[floorHL('e',['lo']),floorHL('e',['lo'])]},
      {say:'<span class="kw">2층 둘레</span>와 <span class="kw">층 사이</span> 기둥도 5개씩! 오각기둥은 5 × 3 = <span class="num">3n</span>. 오각뿔은 2층 둘레가 없어서 5 × 2 = <span class="num">2n</span>이에요.',hl:[floorHL('e',['hi','bt'],['lo']),floorHL('e',['hi','bt'],['lo'])]},
      {say:'<b>면</b>은 <span class="kw">1층 바닥</span>, <span class="kw">2층 지붕</span>, 둘레의 <span class="kw">벽</span> 5개! 오각기둥은 5 + 2 = <span class="num">n+2</span>, 오각뿔은 지붕이 없어 5 + 1 = <span class="num">n+1</span>이에요. 각뿔대는 각기둥처럼 세면 돼요.',hl:[floorHL('f',['bt'],['lo','hi']),floorHL('f',['bt'],['lo','hi'])]}
    ],
      ask:{q:'사각뿔대의 옆면 모양은 무엇일까요?',choices:['사다리꼴','직사각형','삼각형'],ans:'사다리꼴',hint:'위아래 변이 평행하지만 길이가 달라요.',ok:'맞아요! 각뿔대의 옆면은 모두 사다리꼴이에요.'}}
  ],
  owlSummary:['다각형 면으로만 둘러싸인 입체 = 다면체 (원기둥·원뿔·구 ✕)','각뿔대: 두 밑면 평행·합동 아님, 옆면=사다리꼴','n각기둥·n각뿔대: V=2n, E=3n, F=n+2 / n각뿔: V=n+1, E=2n, F=n+1'],
  schemaQs:[
    {id:'pq1',q:'원기둥과 직육면체 중 <b>다면체</b>는 어느 것인가요?',fig:figPolyQuiz1,choices:['직육면체','원기둥','둘 다 다면체'],ans:'직육면체',hint:'굽은 면(곡면)이 없는 입체를 골라요.',why:'맞아요! 직육면체는 모든 면이 직사각형(다각형)이므로 다면체예요.'},
    {id:'pq2',q:'<b>각뿔대</b>의 옆면 모양은 모두 무엇인가요?',fig:()=>figFrustum3D(4,'side'),choices:['사다리꼴','삼각형','직사각형'],ans:'사다리꼴',hint:'위 밑면과 아래 밑면의 크기가 달라요.',why:'맞아요! 각뿔대는 위아래 크기가 다르므로 옆면이 사다리꼴이에요.'},
    {id:'pq3',q:'"각뿔대의 두 밑면은 서로 합동이다." 맞나요?',fig:()=>figFrustum3D(5,'baseAsk'),choices:['아니요','맞아요'],ans:'아니요',hint:'평행하지만 크기가 달라요!',why:'아니에요! 각기둥만 두 밑면이 합동이고, 각뿔대는 크기가 달라요.'}
  ],
  /* [T31] 첫걸음 A(선생님 결정): 한걸음 유형 1 '무엇인지 가려내기'를 먼저 경험해 다면체 스키마를 만들어요.
     ① 다면체 O/X (각기둥↔원기둥, 각뿔↔원뿔 짝 + 구 · 각뿔대) → ② 다면체라면 어느 가족? → ③ pq1 정리(두 입체 비교).
     pq2 · pq3(각뿔대 옆면 · 밑면)는 개념을 본 뒤 첫걸음 마무리(t1Check)에서 풀어요. */
  schemaRapid:{n:11,kinds:11,title:'다면체일까? 어느 가족일까?',choices:POLY_OX,check:[3,8],
    order:rnd=>{const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
      return[...sh([sh([0,1]),sh([2,3])]).flat(),...sh([4,5]),...sh([6,7]),...sh([8,9]),10]},
    make:polyRapid},
  t1Check:[
    {id:'t1pq2',kind:'pq2',q:'<b>각뿔대</b>의 옆면 모양은 모두 무엇인가요?',fig:()=>figFrustum3D(4,'side'),choices:['사다리꼴','삼각형','직사각형','정사각형'],ans:'사다리꼴',hint:'위 밑면과 아래 밑면의 크기가 달라요. 그래서 옆면의 위 변과 아래 변 길이가 달라요.',why:'맞아요! 각뿔대는 위아래 크기가 다르므로 옆면이 사다리꼴이에요.'},
    {id:'t1pq3',kind:'pq3',q:'"각뿔대의 두 밑면은 서로 합동이다." 맞나요?',fig:()=>figFrustum3D(5,'baseAsk'),choices:['아니요','맞아요'],ans:'아니요',hint:'두 밑면은 평행하지만 크기가 달라요!',why:'맞아요! 각기둥만 두 밑면이 합동이고, 각뿔대는 크기가 달라요.'}
  ],
  firstGuide:[
    {id:'pfg1',tyNo:2,title:'유형 2 · 몇 면체인지 구하기',problem:'<b>육각뿔</b>은 몇 면체인지 구하시오.',fig:hl=>({mesh:TYPE.pyramid.mk(6),hl:(hl&&hl.length)?hl:'all',yaw:-0.5,pitch:0.35,pad:0.38}),
      wantChips:['면의 전체 개수 (○면체)','모서리 개수','밑면 둘레'],wantAns:'면의 전체 개수 (○면체)',wantHl:['all'],
      givenChips:[{k:'a',t:'밑면 육각형 (1개)',ok:true,hl:'base'},{k:'b',t:'옆면 삼각형 6개',ok:true,hl:'side'},{k:'t',t:'꼭짓점 12개',ok:false}],
      teacherEq:'(밑면 1개) + (옆면 n개) = 1 + 6',pairQ:'각뿔의 밑면은 몇 개인가요?',pairChoices:['1개 (아래만)','2개 (위아래)'],pairAns:'1개 (아래만)',
      calcPrompt:'1 + 6 = ? (면체)',calcAns:7,calcTopic:'add',calcExplain:'1 + 6 = 7 → <b>칠면체</b>예요.'},
    {id:'pfg2',tyNo:3,title:'유형 3 · 모서리·꼭짓점 세기',problem:'<b>오각기둥</b>의 모서리 개수를 구하시오.',fig:hl=>({mesh:TYPE.prism.mk(5),hl:(hl&&hl.length)?hl:'Fe',yaw:-0.5,pitch:0.34,pad:0.38}),
      wantChips:['오각기둥 모서리 개수','오각뿔 면 개수','겉넓이'],wantAns:'오각기둥 모서리 개수',wantHl:['E'],
      givenChips:[{k:'a',t:'밑면 오각형 (5변)',ok:true,hl:'baseEdge'},{k:'b',t:'1층+2층+층사이 = 3층',ok:true,hl:'Fe'},{k:'t',t:'각뿔대 사다리꼴',ok:false}],
      teacherEq:'5(1층) + 5(2층) + 5(층사이) = 5 × 3',pairQ:'왜 5에 <b>3</b>을 곱했나요?',pairChoices:['1층 둘레, 2층 둘레, 기둥 세로 3곳에 5개씩 있어서','면이 3개라서'],pairAns:'1층 둘레, 2층 둘레, 기둥 세로 3곳에 5개씩 있어서',
      calcPrompt:'5 × 3 = ? (개)',calcAns:15,calcTopic:'facts',calcExplain:'5 × 3 = <b>15개</b>예요.'},
    {id:'pfg3',tyNo:5,title:'유형 5 · 개수로 입체도형 거꾸로 찾기',problem:'모서리가 <b>18개</b>인 <b>각뿔대</b>는 몇 각뿔대인가요?',fig:hl=>({mesh:TYPE.frustum.mk(6),hl:(hl&&hl.length)?hl:'E',yaw:-0.5,pitch:0.35,pad:0.38}),
      wantChips:['밑면 변의 개수 n','면의 개수','옆넓이'],wantAns:'밑면 변의 개수 n',wantHl:['E'],
      givenChips:[{k:'a',t:'각뿔대 모서리 = 3n',ok:true,hl:'E'},{k:'b',t:'모서리 = 18개',ok:true,hl:'E'},{k:'t',t:'각뿔 모서리 = 2n',ok:false}],
      teacherEq:'3 × n = 18 → n = 18 ÷ 3',pairQ:'방정식 <b>3n = 18</b>에서 n을 구하려면 어떻게 하나요?',pairChoices:['18을 3으로 나눈다','18에서 3을 뺀다'],pairAns:'18을 3으로 나눈다',
      calcPrompt:'18 ÷ 3 = ? (각형)',calcAns:6,calcTopic:'eq',calcExplain:'n = 6 → <b>육각뿔대</b>예요.'}
  ],
  stratRows:[
    ['다면체 vs 아님','곡면 유무','모든 면이 다각형 ○ / 원기둥·원뿔·구 ✕'],
    ['n각기둥·각뿔·각뿔대 개수','층으로 세기','기둥·뿔대(2n,3n,n+2) / 각뿔(n+1,2n,n+1)'],
    ['면·모서리 개수로 도형 찾기','n 방정식 세우기','식 = 주어진 수 → n 구하기']
  ],
  worked:{
    1:{no:1,nm:'다면체 판단하기',prob:'다음 도형이 다면체인지 고르시오.',fig:()=>({items:[{mesh:SOLIDS.p3.mk(),cap:'삼각기둥'},{mesh:SOLIDS.cone.mk(),cap:'원뿔'}]}),steps:[{t:'① 굽은 면 찾기',hl:[],body:'곡면(둥근 면)이 있으면 다면체가 아니에요.'},{t:'② 모든 면 확인',hl:[],body:'모든 면이 다각형이면 다면체예요.'},{t:'③ 이름 확인',hl:[],body:'정다면체·각기둥·각뿔·각뿔대 모두 다면체예요.'}],pitfall:'⚠️ 원뿔·원기둥·구는 곡면이 있어 다면체가 아니에요!'},
    2:{no:2,nm:'몇 면체인지 구하기',prob:'삼각기둥과 오각뿔은 각각 몇 면체인지 구하시오.',fig:()=>({items:[{mesh:TYPE.prism.mk(3),hl:'all',cap:'삼각기둥'},{mesh:TYPE.pyramid.mk(5),hl:'all',cap:'오각뿔'}]}),steps:[{t:'① 밑면 개수',hl:['base'],body:'기둥·뿔대는 2개, 각뿔은 1개'},{t:'② 옆면 개수',hl:['side'],body:'밑면 변 개수 n개'},{t:'③ 더해서 ○면체',hl:['all'],body:'오각뿔: 1+5 = 6면체(육면체)'}],pitfall:'⚠️ 각뿔(n+1)을 기둥(n+2)처럼 2를 더하지 마세요!'},
    3:{no:3,nm:'모서리·꼭짓점 세기',prob:'오각기둥의 모서리·꼭짓점 개수',fig:()=>({mesh:TYPE.prism.mk(5),hl:'Fe',yaw:-0.5,pitch:0.34}),steps:[{t:'① 밑면 변 n',hl:['baseEdge'],body:'n = 5'},{t:'② 모서리',hl:['Fe'],body:'5×3 = 15개'},{t:'③ 꼭짓점',hl:['Fv'],body:'5×2 = 10개'}],pitfall:'⚠️ 오각뿔의 꼭짓점은 5+1=6개(층마다 주의)!'},
    4:{no:4,nm:'각뿔대 표 완성하기',prob:'사각뿔대의 꼭짓점·모서리·면·옆면',fig:()=>figFrustum3D(4,'all'),steps:[{t:'① 옆면 모양',hl:['side'],body:'사다리꼴'},{t:'② 두 밑면 관계',hl:['base'],body:'서로 평행 (합동 ✕)'},{t:'③ 개수',hl:['all'],body:'n=4 → 꼭 8, 모 12, 면 6'}],pitfall:'⚠️ 각뿔대의 두 밑면은 합동이 아니에요!'},
    5:{no:5,nm:'개수를 보고 입체도형 찾기',prob:'면이 8개인 각뿔대 찾기',fig:()=>figFrustum3D(6,'all'),steps:[{t:'① n으로 식 쓰기',hl:['all'],body:'각뿔대 면 = n + 2'},{t:'② 방정식 풀기',hl:['all'],body:'n + 2 = 8 → n = 6'},{t:'③ 이름 짓기',hl:['base'],body:'육각뿔대'}],pitfall:'⚠️ 각뿔대 면 공식 n+2와 각뿔 n+1을 구별해요!'}
  },
  compoundList:[
    {id:'C1',nm:'복합 ① · 면 개수로 도형을 거꾸로 찾아 차(b−a) 구하기',sub:'면=8인 각뿔대의 모서리 a, 꼭짓점 b 구해 b−a 계산'},
    {id:'C2',nm:'복합 ② · 직육면체 모서리 잘라 낸 상패 개수',sub:'한 꼭짓점을 자르면 면+1, 모서리+3, 꼭짓점+2 변화 세기'}
  ],
  genCompound:{
    C1:seed=>{
      const r=(seed*1664525+1013904223)>>>0,n=4+(r%5),F=n+2,a=3*n,b=2*n,ans=b-a;
      return{id:'C1',combo:[5,4],comboWhy:'① 면 개수로 n각뿔대를 거꾸로 찾고(유형 5) → ② 모서리·꼭짓점 식에 대입(유형 4)',ptype:'poly:c1',
        title:`면의 개수가 <b>${F}개</b>인 각뿔대의 모서리 개수를 a, 꼭짓점 개수를 b라고 할 때, <b>b − a</b>의 값을 구하시오.`,
        fig:solidFig(TYPE.frustum.mk(n)),finalQ:'b − a의 값은?',
        steps:[
          {tag:'1단계 · 밑면 n 구하기',q:`각뿔대의 면은 (n+2)개예요. n + 2 = ${F} → n은?`,type:'num',ans:n,suffix:'각형',hint:`${F} − 2`},
          {tag:'2단계 · a, b 구하고 빼기',q:`a=3×${n}=${a}, b=2×${n}=${b}예요. b − a = ${b} − ${a} = ?`,type:'sn',ans:ans,ansText:'−'+(-ans),hint:`${b} − ${a}`,ok:`${b} − ${a} = −${-ans}`}
        ]};
    },
    C2:seed=>{
      const r=(seed*22695477+1)>>>0,ask=['면','모서리','꼭짓점'][r%3],ans={면:7,모서리:15,꼭짓점:10}[ask];
      const josaAsk=ask==='면'?'면은':ask==='모서리'?'모서리는':'꼭짓점은';
      return{id:'C2',combo:[2,3],comboWhy:'① 원래 직육면체 면+1을 세고(유형 2) → ② 잘려 생긴 모서리·꼭짓점 층 세기(유형 3)',ptype:'poly:c2',
        title:`직육면체의 한 꼭짓점을 평면으로 잘라 낸 상패 모양 입체의 <b>${ask}</b>의 개수를 구하시오.`,
        fig:figCutCube3D(),finalQ:`이 입체의 ${ask}의 개수는?`,
        steps:[
          {tag:'1단계 · 자른 단면 확인',q:'한 꼭짓점을 평면으로 자르면 단면(삼각형)이 새로 몇 개 생기나요?',type:'num',ans:1,suffix:'개',hint:'잘린 자리를 그림에서 찾아 세어 봐요.'},
          {tag:'2단계 · 전체 개수 세기',q:`직육면체(면 6개, 모서리 12개, 꼭짓점 8개)에서 한 꼭짓점이 잘려 삼각형 모서리 3개·꼭짓점 3개(기존 1개→3개, 즉 +2)가 됐어요. ${josaAsk} 모두 몇 개인가요?`,type:'num',ans,suffix:'개',hint:'처음 개수에 새로 생긴 것은 더하고, 없어진 것은 빼요.',ok:`${josaAsk} ${ans}개예요!`}
        ]};
    }
  },
  t3PracticeCids:['C1','C2']
});
})();
