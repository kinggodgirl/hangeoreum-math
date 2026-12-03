/* ───────── 입체도형 교과서 유형·문제 유형(PTYPES) (T79에서 나눔) ───────── */
/* ───────── 교과서 유형 (지학사 중학교 수학 1, Ⅶ-01 다면체 · 211~216쪽, 240쪽) ─────────
   예전 문제 생성기(GEN.poly 등)는 그대로 두고, 교과서 유형을 섞은 새 생성기(…2)를 따로 둔다.
   복습 노트에 저장된 예전 문제(생성기 이름 + 씨앗)는 예전과 똑같이 다시 나온다. */
const TBP=p=>`<span class="tbtag">교과서 ${p}쪽 유형</span>`;
const GA='ㄱㄴㄷㄹㅁ';
const SHAPE_FACES={   // 면의 모양 (삼각형 / 사각형 묶음으로도 판단)
  '삼각기둥':['삼각형','직사각형'],'사각기둥':['직사각형'],'오각기둥':['오각형','직사각형'],'육각기둥':['육각형','직사각형'],
  '삼각뿔':['삼각형'],'사각뿔':['사각형','삼각형'],'오각뿔':['오각형','삼각형'],'육각뿔':['육각형','삼각형'],
  '삼각뿔대':['삼각형','사다리꼴'],'사각뿔대':['사각형','사다리꼴'],'오각뿔대':['오각형','사다리꼴'],
  '정사면체':['정삼각형'],'정육면체':['정사각형'],'정팔면체':['정삼각형']};
const isTri=f=>f==='삼각형'||f==='정삼각형',isQuad=f=>['사각형','직사각형','정사각형','사다리꼴'].includes(f);
/* 211쪽 1번: 몇 면체인지 말하고, 모서리와 꼭짓점의 개수 구하기 */
GEN.polyAll3=seed=>{const r=mulberry(seed);const tp=pick(r,['prism','pyramid','frustum']),Ty=TYPE[tp],n=ri(r,3,6),m=Ty.mk(n),F=Ty.F(n),E=Ty.E(n),V=Ty.V(n),pyr=tp==='pyramid';
  const nm=kn(n)+'각형';
  return{ptype:'poly:all3',title:`${TBP(211)}다음 다면체는 몇 면체인지 말하고, 모서리와 꼭짓점의 개수를 각각 구하시오.`,fig:solidFig(m),finalQ:'꼭짓점은 모두 몇 개인가요?',steps:[
    {tag:'밑면 찾기',hl:'base',q:`${T('밑면')}의 모양은?`,type:'choice',choices:shuffle(r,[n-1,n,n+1].filter(k=>k>=3).concat(n===3?[6]:[]).map(k=>kn(k)+'각형')),ans:nm,hint:pyr?'뾰족한 꼭짓점과 마주 보는 면이에요.':'위아래로 서로 평행한 두 면이에요.'},
    {tag:'면 세기 → ○면체',hl:'all',q:'면은 모두 몇 개이고, 몇 면체인가요?',type:'num',ans:F,suffix:'면체',hint:`밑면 ${pyr?1:2}개 + 옆면 ${n}개`,ok:`면이 ${F}개이므로 ${kn(F)}면체예요.`},
    {tag:'모서리 층마다 세기',hl:'Fe',q:'모서리는 모두 몇 개인가요?',type:'num',ans:E,suffix:'개',hint:pyr?`1층 둘레 ${n}개 + 층 사이(꼭대기로 가는 모서리) ${n}개`:`1층 둘레 ${n}개 + 2층 둘레 ${n}개 + 층 사이 ${n}개 → ${n} × 3`},
    {tag:'꼭짓점 층마다 세기',hl:'Fv',q:'꼭짓점은 모두 몇 개인가요?',type:'num',ans:V,suffix:'개',hint:pyr?`1층 ${n}개 + 2층(꼭대기) 1개`:`1층 ${n}개 + 2층 ${n}개 → ${n} × 2`,ok:`${kn(F)}면체 · 모서리 ${E}개 · 꼭짓점 ${V}개`}]}};
/* 215쪽 3번 · 240쪽 1번: 보기에서 면의 모양으로 고르기 */
GEN.polyFaces=seed=>{const r=mulberry(seed);
  const Q=pick(r,[
    {q:'삼각형 모양의 면을 포함하는 입체도형',t:fs=>fs.some(isTri),ask:'삼각형 모양의 면이 있나요?',p:215},
    {q:'모든 면이 삼각형인 다면체',t:fs=>fs.every(isTri),ask:'모든 면이 삼각형인가요?',p:240},
    {q:'사다리꼴 모양의 면을 포함하는 입체도형',t:fs=>fs.includes('사다리꼴'),ask:'사다리꼴 모양의 면이 있나요?',p:215},
    {q:'모든 면이 사각형인 다면체',t:fs=>fs.every(isQuad),ask:'모든 면이 사각형인가요?',p:240}]);
  let pool,yes;
  for(let k=0;k<30;k++){pool=shuffle(r,Object.keys(SHAPE_FACES)).slice(0,4);yes=pool.filter(nm=>Q.t(SHAPE_FACES[nm]));if(yes.length>=1&&yes.length<=3)break}
  const lab=pool.map((nm,i)=>GA[i]),ansSet=pool.map((nm,i)=>Q.t(SHAPE_FACES[nm])?lab[i]:null).filter(Boolean),ans=ansSet.join(', ');
  const subsets=[];for(let msk=1;msk<16;msk++){const s=lab.filter((_,i)=>msk&(1<<i));if(s.length<=3)subsets.push(s.join(', '))}
  const choices=shuffle(r,[ans,...shuffle(r,subsets.filter(s=>s!==ans)).slice(0,4)]);
  return{ptype:'poly:faces',title:`${TBP(Q.p)}다음 보기 중에서 ${Q.q}를 모두 고르시오.<div class="cond">${pool.map((nm,i)=>`${lab[i]}. ${nm}`).join('&emsp;&emsp;')}</div>`,fig:null,finalQ:'알맞은 것을 모두 고르면?',steps:[
    ...pool.map((nm,i)=>({tag:'보기 하나씩 확인하기',q:`${lab[i]}. ${josa(nm,'은','는')} ${Q.ask}`,type:'choice',choices:['예','아니요'],ans:Q.t(SHAPE_FACES[nm])?'예':'아니요',hint:`${nm}의 면: ${[...new Set(SHAPE_FACES[nm])].join(', ')}`,ok:`${nm}의 면은 ${[...new Set(SHAPE_FACES[nm])].join(', ')}이에요.`})),
    {tag:'모두 고르기',q:'알맞은 것을 모두 고르면?',type:'choice',choices,ans,hint:'위에서 "예"라고 답한 것만 골라요.'}]}};
/* 212쪽 2번: 각뿔대(각기둥 · 각뿔) 표 완성하기 — 교과서처럼 곱셈 식으로 */
GEN.typesTable=seed=>{const r=mulberry(seed);const tp=pick(r,['frustum','frustum','prism','pyramid']),Ty=TYPE[tp],n=ri(r,3,8),m=Ty.mk(n),pyr=tp==='pyramid',nm=kn(n)+Ty.nm;
  return{ptype:'types:table',title:`${TBP(212)}${nm}에 대하여 밑면과 옆면의 모양, 꼭짓점 · 모서리 · 면의 개수를 구하시오.`,fig:solidFig(m),finalQ:'면의 개수는?',steps:[
    {tag:'밑면의 모양',hl:'base',q:'밑면의 모양은?',type:'choice',choices:shuffle(r,[n-1,n,n+1].filter(k=>k>=3).concat(n===3?[6]:[]).map(k=>kn(k)+'각형')),ans:kn(n)+'각형',hint:'이름의 앞부분이 밑면의 모양이에요.'},
    {tag:'옆면의 모양',hl:'side',q:'옆면의 모양은?',type:'choice',choices:['직사각형','삼각형','사다리꼴'],ans:Ty.side,hint:pyr?'옆면이 모두 한 꼭짓점에서 만나요.':tp==='frustum'?'마주 보는 한 쌍의 변이 평행한 사각형이에요.':'두 밑면이 합동이고 평행해요.'},
    {tag:'꼭짓점의 개수',hl:'Fv',q:'꼭짓점의 개수는?',type:'num',ans:Ty.V(n),suffix:'개',hint:pyr?`밑면의 꼭짓점 ${n}개 + 꼭대기 1개 = ${n} + 1`:`한 밑면의 꼭짓점 ${n}개가 두 층 → ${n} × 2`},
    {tag:'모서리의 개수',hl:'Fe',q:'모서리의 개수는?',type:'num',ans:Ty.E(n),suffix:'개',hint:pyr?`밑면 둘레 ${n}개 + 옆 모서리 ${n}개 → ${n} × 2`:`밑면 둘레 ${n}개가 두 층 + 옆 모서리 ${n}개 → ${n} × 3`},
    {tag:'면의 개수',hl:'all',q:'면의 개수는?',type:'num',ans:Ty.F(n),suffix:'개',hint:pyr?`옆면 ${n}개 + 밑면 1개 = ${n} + 1`:`옆면 ${n}개 + 밑면 2개 = ${n} + 2`,ok:`${nm}: 꼭짓점 ${Ty.V(n)}개, 모서리 ${Ty.E(n)}개, 면 ${Ty.F(n)}개`}]}};
/* 215쪽 5번: 면의 개수가 ○인 각뿔대의 모서리 a, 꼭짓점 b → b − a (또는 a + b) */
GEN.typesDiff=seed=>{const r=mulberry(seed);const tp=pick(r,['frustum','frustum','prism','pyramid']),Ty=TYPE[tp],n=ri(r,3,9),F=Ty.F(n),a=Ty.E(n),b=Ty.V(n),op=pick(r,['b-a','a+b','a-b']);
  const val=op==='b-a'?b-a:op==='a+b'?a+b:a-b,opTx={'b-a':'<i>b</i> − <i>a</i>','a+b':'<i>a</i> + <i>b</i>','a-b':'<i>a</i> − <i>b</i>'}[op],opNum={'b-a':`${b} − ${a}`,'a+b':`${a} + ${b}`,'a-b':`${a} − ${b}`}[op];
  return{ptype:'types:diff',title:`${TBP(215)}면의 개수가 ${F}인 ${Ty.nm}의 모서리의 개수를 <span class="math">a</span>, 꼭짓점의 개수를 <span class="math">b</span>라고 할 때, <span class="rm">${opTx}</span>의 값을 구하시오.`,fig:null,
    figAfter:{at:2,fig:solidFig(Ty.mk(n)),hl:'Fe',cap:`${kn(n)}${Ty.nm} · 모서리를 층별로 칠했어요`},finalQ:`<span class="rm">${opTx}</span>의 값은?`,steps:[
    {tag:'밑면 찾기 (면의 개수로)',q:`면의 개수가 ${F}인 ${Ty.nm}의 밑면은 몇 각형인가요?`,type:'num',ans:n,suffix:'각형',hint:tp==='pyramid'?`각뿔의 면 = 옆면 n개 + 밑면 1개. n + 1 = ${F}`:`면 = 옆면 n개 + 밑면 2개. n + 2 = ${F}`},
    {tag:'모서리 a',q:`<span class="math">a</span>: ${kn(n)}${Ty.nm}의 모서리의 개수는?`,type:'num',ans:a,suffix:'개',hint:tp==='pyramid'?`${n} × 2`:`${n} × 3`},
    {tag:'꼭짓점 b',q:`<span class="math">b</span>: ${kn(n)}${Ty.nm}의 꼭짓점의 개수는?`,type:'num',ans:b,suffix:'개',hint:tp==='pyramid'?`${n} + 1`:`${n} × 2`},
    {tag:'식에 넣어 계산하기',q:`<span class="rm">${opTx}</span>의 값은?`,type:'sn',ans:val,ansText:String(val).replace('-','−'),hint:`${opNum}`+(val<0?' (뺄 수가 더 크면 음수예요)':''),ok:`${opNum} = ${String(val).replace('-','−')}`}]}};
/* 215쪽 1번 · 212쪽: 설명이 맞으면 ○, 틀리면 × */
const TYPES_TF={t:['다각형 모양의 면으로만 둘러싸인 입체도형을 다면체라고 한다.','각뿔을 그 밑면에 평행한 평면으로 잘라서 생기는 두 다면체 중에서 각뿔이 아닌 쪽의 다면체를 각뿔대라고 한다.','각뿔대의 옆면은 모두 사다리꼴이다.','각뿔대의 두 밑면은 서로 평행하다.','각기둥의 옆면은 모두 직사각형이다.','오각뿔대는 칠면체이다.','육각뿔의 꼭짓점은 7개이다.','삼각기둥과 삼각뿔대는 모두 오면체이다.'],
  f:[['각뿔대의 두 밑면은 합동이다.','각뿔대의 두 밑면은 평행하지만 크기가 달라서 합동이 아니에요.'],['각뿔대의 옆면은 직사각형이다.','각뿔대의 옆면은 사다리꼴이에요.'],['원기둥은 다면체이다.','옆면이 곡면이라서 다면체가 아니에요.'],['각뿔을 어떤 평면으로 잘라도 각뿔대가 생긴다.','각뿔의 밑면에 평행한 평면으로 잘라야 각뿔대가 생겨요.'],['육각뿔의 모서리는 18개이다.','육각뿔의 모서리는 6 × 2 = 12개예요. 18개는 육각기둥이나 육각뿔대예요.'],['오각기둥은 오면체이다.','오각기둥의 면은 옆면 5개 + 밑면 2개 = 7개라서 칠면체예요.']]};
GEN.typesTF=seed=>{const r=mulberry(seed);const nf=ri(r,1,2),fs=shuffle(r,TYPES_TF.f).slice(0,nf),ts=shuffle(r,TYPES_TF.t).slice(0,3-nf);
  const items=shuffle(r,[...ts.map(t=>({s:t,ok:true})),...fs.map(([s,w])=>({s,ok:false,w}))]);
  return{ptype:'types:tf',title:`${TBP(215)}다음 설명이 맞으면 ○, 틀리면 × 하시오.<div class="cond">${items.map((x,i)=>`(${i+1}) ${x.s}`).join('<br>')}</div>`,fig:null,finalQ:items[2].s,steps:
    items.map((x,i)=>({tag:'○ × 판단하기',q:x.s,type:'choice',choices:['○','×'],ans:x.ok?'○':'×',hint:x.ok?'교과서의 뜻과 하나하나 비교해 보세요.':'낱말 하나가 틀렸어요. 개념 카드를 다시 보세요.',ok:x.ok?'맞는 설명이에요.':x.w}))}};
/* 214쪽 4번: 정다면체가 아닌 이유 */
GEN.regularWhy=seed=>{const r=mulberry(seed);const k=pick(r,['prism','bip']);
  const R3=1.05,m=k==='bip'?bipyramid():prism(regPoly(3,R3),R3*Math.sqrt(3));
  const reasons=['각 면이 모두 정다각형이지만, 합동이 아니다.','각 면이 모두 합동인 정삼각형이지만, 각 꼭짓점에 모인 면의 개수가 같지 않다.','면이 정다각형이 아니다.'];
  const ans=k==='bip'?reasons[1]:reasons[0];
  const steps=[{tag:'면의 모양 보기',hl:'A',q:'면은 모두 정다각형인가요?',type:'choice',choices:['예','아니요'],ans:'예',hint:k==='bip'?'면은 모두 정삼각형이에요.':'정삼각형 2개와 정사각형 3개로 되어 있어요.'},
    {tag:'면이 모두 합동인지',hl:'all',q:'면이 모두 합동인가요?',type:'choice',choices:['예','아니요'],ans:k==='bip'?'예':'아니요',hint:k==='bip'?'모든 면이 똑같은 정삼각형이에요.':'정삼각형과 정사각형은 모양이 달라요.'}];
  if(k==='bip')steps.push({tag:'꼭짓점에 모인 면 세기',hl:'V:3',q:'꼭대기 꼭짓점에 모인 면은 몇 개인가요?',type:'num',ans:3,suffix:'개',hint:'주황색 점 둘레의 칠한 면을 세어 보세요.'},
    {tag:'다른 꼭짓점과 비교',hl:'V:0',q:'가운데 꼭짓점에 모인 면은 몇 개인가요?',type:'num',ans:4,suffix:'개',hint:'위에 2개, 아래에 2개가 붙어 있어요. 그림을 돌려 보세요.',ok:'3개인 곳과 4개인 곳이 섞여 있어요.'});
  steps.push({tag:'이유 고르기',q:'이 다면체가 정다면체가 아닌 이유는?',type:'choice',choices:shuffle(r,reasons),ans,hint:'정다면체의 두 조건: ① 모든 면이 합동인 정다각형 ② 각 꼭짓점에 모인 면의 개수가 같다',ok:ans});
  return{ptype:'regular:why',title:`${TBP(214)}다음 다면체는 정다면체가 아니다. 그 이유를 고르시오.`,fig:solidFig(m,{pitch:k==='bip'?0.15:0.33}),finalQ:'정다면체가 아닌 이유는?',steps}};
/* 240쪽 2번: 조건을 모두 만족하는 정다면체의 모서리(꼭짓점) 개수 */
GEN.regularCondCount=seed=>{const r=mulberry(seed);const R=pick(r,REG),part=pick(r,['E','E','V']),same=REG.filter(x=>x.face===R.face).length;
  return{ptype:'regular:condcount',title:`${TBP(240)}다음 조건을 모두 만족시키는 정다면체의 ${PART[part]}의 개수를 구하시오.<div class="cond">(가) 각 면이 합동인 ${R.face}이다.<br>(나) 각 꼭짓점에 모인 면의 개수는 ${R.deg}이다.</div>`,fig:null,
    figAfter:{at:2,fig:solidFig(SOLIDS[R.k].mk()),hl:part==='E'?'E':'Fv',cap:R.nm},finalQ:`${josa(PART[part],'은','는')} 모두 몇 개인가요?`,steps:[
    {tag:'면 모양으로 후보 고르기',q:`면이 ${R.face}인 정다면체는 모두 몇 가지인가요?`,type:'num',ans:same,suffix:'가지',hint:'정삼각형: 정사면체 · 정팔면체 · 정이십면체 / 정사각형: 정육면체 / 정오각형: 정십이면체'},
    {tag:'정다면체 이름 찾기',q:'조건을 만족하는 정다면체는?',type:'choice',choices:REG.map(x=>x.nm),ans:R.nm,hint:`면이 ${R.face}이고 한 꼭짓점에 면이 ${R.deg}개 모이는 것`},
    {tag:'개수 구하기',q:`${R.nm}의 ${josa(PART[part],'은','는')} 몇 개인가요?`,type:'num',ans:R[part],suffix:'개',hint:`층으로 세어요: ${regFl(R.k,part)}`,ok:`${R.nm}의 ${josa(PART[part],'은','는')} ${R[part]}개예요.`}]}};
/* 섞은 생성기: 같이 풀기(…Step2) · 혼자 풀기(…2) */
GEN.polyStep2=seed=>{const r=mulberry(seed),k=pick(r,['all3','all3','faces','old']);return k==='all3'?GEN.polyAll3(seed+1):k==='faces'?GEN.polyFaces(seed+2):GEN.polyStep(seed+3)};
GEN.poly2=seed=>{const r=mulberry(seed),k=pick(r,['all3','faces','faces','old','old']);return k==='all3'?GEN.polyAll3(seed+1):k==='faces'?GEN.polyFaces(seed+2):GEN.poly(seed+3)};
GEN.typesStep2=seed=>{const r=mulberry(seed),k=pick(r,['table','table','diff','old']);return k==='table'?GEN.typesTable(seed+1):k==='diff'?GEN.typesDiff(seed+2):GEN.typesStep(seed+3)};
GEN.types2=seed=>{const r=mulberry(seed),k=pick(r,['table','diff','tf','tf','old','old']);return k==='table'?GEN.typesTable(seed+1):k==='diff'?GEN.typesDiff(seed+2):k==='tf'?GEN.typesTF(seed+4):GEN.types(seed+3)};
GEN.regularStep2=seed=>{const r=mulberry(seed),k=pick(r,['why','cc','old','old']);return k==='why'?GEN.regularWhy(seed+1):k==='cc'?GEN.regularCondCount(seed+2):GEN.regularStep(seed+3)};
GEN.regular2=seed=>{const r=mulberry(seed),k=pick(r,['why','cc','old','old','old']);return k==='why'?GEN.regularWhy(seed+1):k==='cc'?GEN.regularCondCount(seed+2):GEN.regular(seed+3)};
Object.assign(LESSON_OF,{polyStep2:'poly',poly2:'poly',typesStep2:'types',types2:'types',regularStep2:'regular',regular2:'regular'});
/* ───────── 문제 유형 (교과서 지학사 중학교 수학 1 · Ⅶ-01) ─────────
   차시마다 유형 4가지. 같이 풀기는 유형 하나씩, 혼자 풀기는 「유형별」 또는 「섞어서」.
   유형 생성기(ty_차시_번호)는 기존 생성기에서 그 유형의 문제만 골라 내요. 같은 씨앗 → 같은 문제. */
const PTYPES={
  poly:[
    {no:1,nm:'다면체인지 판단하기',tb:'211쪽',key:'면이 모두 <b>다각형</b>이면 다면체. <b>굽은 면</b>이 하나라도 있으면 다면체가 아니에요.',pt:['poly:is'],src:['poly']},
    {no:2,nm:'몇 면체인지 구하기',tb:'211쪽 1번',key:'<b>밑면 개수 + 옆면 개수</b> = 면의 개수 → 면이 ○개면 <b>○면체</b>',pt:['poly:prism','poly:pyramid','types:name'],src:['polyStep','types']},
    {no:3,nm:'모서리 · 꼭짓점 세기',tb:'211쪽 1번',key:'<b>1층 · 2층 · 층 사이</b>로 나누어 세고 더해요.',pt:['poly:count','poly:all3','types:direct'],src:['polyAll3','poly','types']},
    {no:4,nm:'각뿔대 표 완성하기',tb:'212쪽 2번',key:'옆면: 각기둥 <b>직사각형</b> · 각뿔 <b>삼각형</b> · 각뿔대 <b>사다리꼴</b> / 밑면이 <span class="math">n</span>각형인 각뿔대: 꼭짓점 <b>2<span class="math">n</span></b> · 모서리 <b>3<span class="math">n</span></b> · 면 <b><span class="math">n</span>+2</b>',pt:['types:table','types:side'],src:['typesTable','types']},
    {no:5,nm:'개수를 보고 입체도형 찾기',tb:'215쪽 5번',key:'개수를 <span class="math">n</span>으로 나타낸 식 = 주어진 수 → <span class="math">n</span>을 구하면 <b>밑면이 <span class="math">n</span>각형</b>',pt:['types:prism','types:pyramid','types:frustum','types:diff'],src:['typesStep','typesDiff']},
    {no:6,nm:'면의 모양으로 고르기',tb:'215쪽 3번 · 240쪽 1번',key:'보기마다 <b>면의 모양을 모두</b> 떠올리고, 조건에 맞는지 하나씩 "예 / 아니요"로 확인해요.',pt:['poly:faces'],src:['polyFaces']},
    {no:7,nm:'뜻 · 성질 ○×',tb:'215쪽 1번',key:'다면체: 다각형인 면으로만 · 각뿔대: 밑면에 <b>평행하게</b> 자른 것, 두 밑면은 평행하지만 <b>합동이 아님</b>, 옆면은 <b>사다리꼴</b>',pt:['types:tf'],src:['typesTF']}],
  types:[
    {no:1,nm:'밑면 · 옆면의 모양',tb:'212쪽',key:'옆면: 각기둥은 <b>직사각형</b>, 각뿔은 <b>삼각형</b>, 각뿔대는 <b>사다리꼴</b>',pt:['types:side'],src:['types']},
    {no:2,nm:'꼭짓점 · 모서리 · 면의 개수',tb:'212쪽 2번',key:'밑면이 <span class="math">n</span>각형이면 — 각기둥·각뿔대: <b>2<span class="math">n</span> · 3<span class="math">n</span> · <span class="math">n</span>+2</b> / 각뿔: <b><span class="math">n</span>+1 · 2<span class="math">n</span> · <span class="math">n</span>+1</b> (꼭짓점 · 모서리 · 면)',pt:['types:table','types:direct','types:name'],src:['typesTable','types']},
    {no:3,nm:'개수를 보고 입체도형 찾기',tb:'215쪽 5번',key:'개수를 <span class="math">n</span>으로 나타낸 식 = 주어진 수 → <span class="math">n</span>을 구하면 <b>밑면이 <span class="math">n</span>각형</b>',pt:['types:prism','types:pyramid','types:frustum','types:diff'],src:['typesStep','typesDiff']},
    {no:4,nm:'뜻 · 성질 ○×',tb:'215쪽 1번',key:'각뿔대: 밑면에 <b>평행하게</b> 자른 것 · 두 밑면은 평행하지만 <b>합동이 아님</b> · 옆면은 <b>사다리꼴</b>',pt:['types:tf'],src:['typesTF']}],
  regular:[
    {no:1,nm:'정다면체가 아닌 이유',tb:'214쪽 4번',key:'두 조건 ① 모든 면이 <b>합동인 정다각형</b> ② 각 꼭짓점에 모인 <b>면의 개수가 같다</b> — 하나라도 어기면 정다면체가 아니에요.',pt:['regular:why'],src:['regularWhy']},
    {no:2,nm:'조건으로 정다면체 찾기',tb:'213쪽 · 240쪽 2번',key:'<b>면의 모양</b>으로 후보를 줄이고, <b>한 꼭짓점에 모인 면의 개수</b>로 하나를 고르기',pt:['regular:cond','regular:condcount'],src:['regularCondCount','regular']},
    {no:3,nm:'꼭짓점 · 모서리 · 면의 개수',tb:'214쪽 3번',key:'면: 이름에 있어요 · 꼭짓점: <b>층마다</b> 세어 더하기 · 모서리: <b>층 사이 + 층 둘레</b>를 위층부터',pt:['regular:count','regular:edge','regular:vertex','regular:floor','regular:sum'],src:['regularStep','regular']},
    {no:4,nm:'성질 ○× · 옳지 않은 것',tb:'215쪽 1번',key:'다섯 가지의 <b>면 모양</b>과 <b>한 꼭짓점에 모인 면의 개수</b>를 표로 떠올려 하나씩 확인해요.',pt:['regular:tf'],src:['regular']}]};
const tyKey=(lid,no)=>`ty_${lid}_${no}`;
const tyBanner=(T_,open)=>`<div class="tyb"><span class="tyn">유형 ${T_.no}</span><b>${T_.nm}</b><span class="tytb">${/쪽/.test(T_.tb)?'교과서 ':''}${T_.tb}</span></div>`+
  (open?`<div class="tykey"><span>핵심</span>${T_.key}</div>`:`<details class="tykey"><summary>핵심 보기</summary>${T_.key}</details>`);
Object.entries(PTYPES).forEach(([lid,list])=>list.forEach(T_=>{const g=tyKey(lid,T_.no);
  GEN[g]=seed=>{const src=T_.src[seed%T_.src.length];for(let t=0;t<400;t++){const P=GEN[src](seed*31+t*7919);if(T_.pt.includes(P.ptype))return P}return GEN[T_.src[0]](seed)};
  LESSON_OF[g]=lid}));
Object.keys(PTYPES).forEach(lid=>{GEN['mix_'+lid]=seed=>{const L=PTYPES[lid];return GEN[tyKey(lid,L[seed%L.length].no)](Math.floor(seed/L.length)+1)};LESSON_OF['mix_'+lid]=lid});
function typeOf(ptype,prefer){const P_=prefer&&PTYPES[prefer];if(P_)for(const T_ of P_)if(T_.pt.includes(ptype))return{lid:prefer,T:T_};for(const[lid,list]of Object.entries(PTYPES))for(const T_ of list)if(T_.pt.includes(ptype))return{lid,T:T_};return null}
/* ───────── 1차시 「다면체 · 각뿔대」 유형 5가지 (풀이 절차로 나눔) ─────────
   ① 무엇인지 가려내기 ② 이름 짓기(2가지) ③ 그림 보고 개수 세기 ④ 이름만 보고 개수 구하기 ⑤ 거꾸로 찾기 */
const FAM={prism:{nm:'각기둥',bases:2,cong:true},frustum:{nm:'각뿔대',bases:2,cong:false},pyramid:{nm:'각뿔',bases:1}};
const LAYER={ // 층 구조: [1층, 2층, 층 사이]
  V:(tp,n)=>[n,tp==='pyramid'?1:n,0],E:(tp,n)=>[n,tp==='pyramid'?0:n,n],F:(tp,n)=>[1,tp==='pyramid'?0:1,n]};
const PART_HL={V:'Fv',E:'Fe',F:'Ff'};
/* ① 가려내기: 다면체 O/X → O이면 각기둥 · 각뿔 · 각뿔대 · 셋 다 아닌 다면체 */
const SORT_OX=['O','X'],SORT_FAM=['각기둥','각뿔','각뿔대','셋 다 아닌 다면체'];
GEN.p5family=seed=>{const r=mulberry(seed),u=r();
  const title='다음 입체도형이 다면체인지 O, X로 답하고, 다면체라면 각기둥, 각뿔, 각뿔대, 셋 다 아닌 다면체 중 무엇인지 고르시오.';
  const ox=(isP,why)=>({tag:'다면체 O/X',gate:true,q:'이 입체도형은 다면체인가요?',type:'choice',choices:SORT_OX,ans:isP?'O':'X',
    hint:'굽은 면(곡면)이 있는지 살펴보세요. 모든 면이 다각형이면 다면체예요.',why});
  const fin=ans=>({q:'다면체인가요? 다면체라면 무엇인가요?',type:'choice',choices:['다면체 X',...SORT_FAM],ans});
  if(u<0.25){const S=SOLIDS[pick(r,['cyl','cone','sph'])];
    return{ptype:'poly:is',sig:'ox',title,fig:solidFig(S.mk()),final:fin('다면체 X'),steps:[Object.assign(ox(false,S.why),{ok:`${josa(S.name,'은','는')} 다면체가 아니에요.`})]}}
  if(u<0.4){const S=SOLIDS[pick(r,['oct','ico','dod'])];
    return{ptype:'poly:family',sig:'other',title,fig:solidFig(S.mk()),final:fin('셋 다 아닌 다면체'),steps:[ox(true,'모든 면이 다각형이라서 다면체예요.'),
      {tag:'무엇인지',q:'어떤 다면체인가요?',type:'choice',choices:SORT_FAM,ans:'셋 다 아닌 다면체',
       hint:'밑면이 될 만한 면이 있는지, 옆면이 직사각형 · 삼각형 · 사다리꼴로 둘러싸였는지 보세요.',why:`${josa(S.name,'은','는')} 밑면과 옆면으로 나눌 수 없어서 각기둥 · 각뿔 · 각뿔대가 아니에요.`,ok:`다면체이지만 셋 다 아니에요. (${S.name})`}]}}
  const tp=pick(r,['prism','pyramid','frustum']),n=ri(r,3,6),Ty=TYPE[tp],m=Ty.mk(n),F_=FAM[tp];
  return{ptype:'poly:family',sig:'fam',title,fig:solidFig(m),final:fin(F_.nm),steps:[ox(true,'모든 면이 다각형이라서 다면체예요.'),
    {tag:'무엇인지',hl:'base',q:'어떤 다면체인가요?',type:'choice',choices:SORT_FAM,ans:F_.nm,
     hint:'밑면이 몇 개인지, 두 밑면의 크기가 같은지, 옆면이 어떤 모양인지 보세요.',
     why:F_.bases===1?'밑면 1개 + 옆면 삼각형 → 각뿔':F_.cong?'밑면 2개가 합동 + 옆면 직사각형 → 각기둥':'밑면 2개가 크기가 다름 + 옆면 사다리꼴 → 각뿔대',ok:`다면체이고, ${F_.nm}이에요.`}]}};
/* ② 이름 짓기 2가지: 면의 개수로 · 모양으로 */
GEN.p5name2=seed=>{const r=mulberry(seed);const tp=pick(r,['prism','pyramid','frustum']),n=ri(r,3,7),Ty=TYPE[tp],m=Ty.mk(n),F=Ty.F(n),fam=FAM[tp].nm,nm=kn(n)+fam;
  const famCh=['각기둥','각뿔','각뿔대'];
  return{ptype:'poly:name2',title:'다음 다면체의 이름을 두 가지로 말하시오.<div class="cond">(1) 면의 개수로 짓는 이름&emsp;(2) 모양으로 짓는 이름</div>',fig:solidFig(m),finalQ:'모양으로 짓는 이름은?',steps:[
    {tag:'면 세기',hl:'all',q:'면은 모두 몇 개인가요?',type:'num',ans:F,suffix:'개',why:`밑면 ${FAM[tp].bases}개 + 옆면 ${n}개 = ${F}개`},
    {tag:'(1) 면의 개수로',q:'면의 개수로 짓는 이름은?',type:'num',ans:F,suffix:'면체',why:`면이 ${F}개 → ${kn(F)}면체`},
    {tag:'밑면 모양',hl:'base',q:`${T('밑면')}의 모양은?`,type:'choice',choices:shuffle(r,[n-1,n,n+1].filter(k=>k>=3).concat(n===3?[6]:[]).map(k=>kn(k)+'각형')),ans:kn(n)+'각형',why:`밑면의 변을 세면 ${n}개 → ${kn(n)}각형`},
    {tag:'가족 찾기',hl:'side',q:'각기둥, 각뿔, 각뿔대 중 무엇인가요?',type:'choice',choices:famCh,ans:fam,why:`옆면이 ${Ty.side} → ${fam}`},
    {tag:'(2) 모양으로',q:'모양으로 짓는 이름은?',type:'choice',choices:shuffle(r,[...new Set([nm,kn(n)+famCh.find(x=>x!==fam),kn(F)+fam,kn(n+1)+fam,kn(n)+famCh.filter(x=>x!==fam)[1]])].slice(0,4)),ans:nm,why:`밑면 ${kn(n)}각형 + ${fam} → ${nm}`,ok:`${kn(F)}면체이고, ${nm}${fam==='각뿔대'?'예요':'이에요'}.`}]}};
/* ④ 이름만 보고 개수 구하기 (그림 없이 층을 떠올려요) */
GEN.p5byname=seed=>{const r=mulberry(seed);const tp=pick(r,['prism','pyramid','frustum']),n=ri(r,3,9),Ty=TYPE[tp],part=pick(r,['V','E','E','F']),L=LAYER[part](tp,n),tot=L[0]+L[1]+L[2],nm=kn(n)+FAM[tp].nm,P_=PART[part];
  const unitOf={V:'꼭짓점',E:'모서리',F:'면'}[part];
  const st=[{tag:'밑면 찾기',q:`${nm}의 밑면은 몇 각형인가요?`,type:'num',ans:n,suffix:'각형',why:`이름의 앞부분 "${kn(n)}"이 밑면의 모양이에요.`},
    {tag:'1층 세기',q:`1층(아래 밑면)의 ${josa(unitOf,'은','는')} 몇 개인가요?`,type:'num',ans:L[0],suffix:'개',why:part==='F'?'1층은 밑면 1개예요.':`밑면이 ${kn(n)}각형이라 ${unitOf} ${n}개`},
    {tag:'2층 세기',q:`2층(위)의 ${josa(unitOf,'은','는')} 몇 개인가요?`,type:'num',ans:L[1],suffix:'개',why:tp==='pyramid'?(part==='V'?'각뿔의 2층은 꼭대기 점 1개뿐이에요.':'각뿔의 2층은 점 하나라서 '+unitOf+'이 없어요.'):(part==='F'?'2층도 밑면 1개예요.':`2층도 ${kn(n)}각형이라 ${n}개`)}];
  if(part!=='V')st.push({tag:'층 사이 세기',q:`1층과 2층 사이의 ${josa(unitOf,'은','는')} 몇 개인가요?`,type:'num',ans:L[2],suffix:'개',why:part==='E'?`밑면의 꼭짓점마다 위로 올라가는 모서리가 1개씩 → ${n}개`:`밑면의 변마다 옆면이 1개씩 → ${n}개`});
  st.push({tag:'더하기',q:`${josa(P_,'은','는')} 모두 몇 개인가요?`,type:'num',ans:tot,suffix:'개',why:part==='V'?`${L[0]} + ${L[1]} = ${tot}`:`${L[0]} + ${L[1]} + ${L[2]} = ${tot}`,ok:`${nm}의 ${josa(P_,'은','는')} ${tot}개예요.`});
  return{ptype:'poly:byname',sig:part,title:`${nm}의 ${P_}의 개수를 구하시오.`,fig:null,figAfter:{at:1,fig:solidFig(Ty.mk(n)),hl:PART_HL[part],cap:`${nm} · ${josa(P_,'을','를')} 층별로 칠했어요`},finalQ:`${josa(P_,'은','는')} 모두 몇 개인가요?`,steps:st}};
/* ⑤ 거꾸로: 개수가 ○인 다면체를 모두 찾기 (각기둥·각뿔·각뿔대) */
GEN.p5findAll=seed=>{const r=mulberry(seed);const part=pick(r,['E','E','V','F']);
  const val=part==='E'?pick(r,[12,18,24]):part==='V'?pick(r,[8,10,12]):pick(r,[6,7,8]);
  const f={E:{prism:'3n',frustum:'3n',pyramid:'2n'},V:{prism:'2n',frustum:'2n',pyramid:'n + 1'},F:{prism:'n + 2',frustum:'n + 2',pyramid:'n + 1'}}[part];
  const solve=e=>e==='3n'?val/3:e==='2n'?val/2:e==='n + 1'?val-1:val-2;
  const res=['prism','frustum','pyramid'].map(tp=>({tp,n:solve(f[tp])})),names=res.map(x=>kn(x.n)+FAM[x.tp].nm),ans=names.join(', ');
  const wrong=[[res[0].n+1,'각기둥'],[res[2].n+1,'각뿔']].map(([k,fm])=>kn(k)+fm);
  const choices=shuffle(r,[ans,`${names[0]}, ${names[1]}`,`${names[0]}, ${names[1]}, ${wrong[1]}`,`${wrong[0]}, ${names[1]}, ${names[2]}`]);
  const nI=x=>x.replace('n','<span class="math">n</span>'),P_=PART[part];
  const steps=res.map((x,i)=>({tag:`${FAM[x.tp].nm}이라면`,q:`<span class="math">n</span>${FAM[x.tp].nm}의 ${josa(P_,'은','는')} ${nI(f[x.tp])}개예요. ${nI(f[x.tp])} = ${val}이면 <span class="math">n</span>은?`,type:'num',ans:x.n,why:`${nI(f[x.tp])} = ${val} → <span class="math">n</span> = ${x.n} → ${names[i]}`,ok:`${names[i]}`}));
  steps.push({tag:'모두 고르기',q:`${josa(P_,'이','가')} ${val}개인 다면체를 모두 고르면?`,type:'choice',choices,ans,why:'위에서 찾은 세 가지를 모두 골라요.'});
  return{ptype:'poly:findall',sig:part,title:`${P_}의 개수가 ${val}인 다면체를 각기둥, 각뿔, 각뿔대 중에서 모두 찾으시오.`,fig:null,finalQ:'모두 고르면?',steps}};
PTYPES.poly=[
  {no:1,nm:'무엇인지 가려내기',tb:'다면체 · 각기둥 · 각뿔 · 각뿔대',key:'① <b>굽은 면</b>이 있으면 다면체 X ② 다면체(O)라면 밑면 <b>개수</b> · <b>크기</b>, 옆면 <b>모양</b>으로 각기둥 · 각뿔 · 각뿔대, 어디에도 맞지 않으면 <b>셋 다 아닌 다면체</b>',pt:['poly:is','poly:family'],src:['p5family']},
  {no:2,nm:'이름 짓기 (2가지)',tb:'○면체 · ○각뿔대',key:'① 면을 세어 <b>○면체</b> ② 밑면 모양 + 가족 이름 → <b>○각뿔대</b>',pt:['poly:name2'],src:['p5name2']},
  {no:3,nm:'그림 보고 개수 세기',tb:'꼭짓점 · 모서리 · 면',key:'<b>1층 · 2층 · 층 사이</b>로 나누어 세고 더해요.',pt:['poly:count','poly:all3'],src:['polyAll3','poly']},
  {no:4,nm:'이름만 보고 개수 구하기',tb:'그림 없이',key:'이름에서 <b>밑면</b>과 <b>가족</b>을 찾고, 머릿속에 층을 그려 <b>1층 + 2층 + 층 사이</b>',pt:['poly:byname'],src:['p5byname']},
  {no:5,nm:'거꾸로 찾기',tb:'개수 → 도형',key:'개수를 <span class="math">n</span>으로 나타낸 식 = 주어진 수 → <span class="math">n</span>을 구하면 <b>밑면이 <span class="math">n</span>각형</b>',pt:['types:prism','types:pyramid','types:frustum','types:diff','poly:findall'],src:['typesStep','typesDiff','p5findAll']}];
PTYPES.poly.forEach(T_=>{const g=tyKey('poly',T_.no);
  GEN[g]=seed=>{const src=T_.src[seed%T_.src.length];for(let t=0;t<400;t++){const P=GEN[src](seed*31+t*7919);if(T_.pt.includes(P.ptype))return P}return GEN[T_.src[0]](seed)};LESSON_OF[g]='poly'});
/* ───────── 2차시 「정다면체」 유형 5가지 (풀이 절차로 나눔) ─────────
   ① 정다면체인지 가려내기 ② 그림 · 조건으로 이름 찾기 ③ 개수 구하기(층으로 세기) ④ 한 꼭짓점에 모을 수 있을까 ⑤ 성질 ○×
   수업 시연(정다면체 2차시)과 같은 흐름: 정다각형 → 두 조건(직육면체 ✕ · 삼각쌍뿔 ✕) → 다섯 가지 → 층으로 세기 → 각의 합 */
const cuboid=()=>prism([[-1.25,-0.7],[1.25,-0.7],[1.25,0.7],[-1.25,0.7]],1.0);
const triPrism=()=>prism(regPoly(3,1.05),1.05*Math.sqrt(3));
const lowVertex=m=>{let b=0;m.V.forEach((p,i)=>{if(p[2]<m.V[b][2]-1e-9)b=i});return b};
const RG_NON={
  cuboid:{nm:'직육면체',mk:cuboid,c1:false,why1:'면이 <b>직사각형</b>이에요. 직사각형은 네 변의 길이가 같지 않아서 정다각형이 아니에요.'},
  tprism:{nm:'삼각기둥',mk:triPrism,c1:false,why1:'정삼각형과 정사각형이 섞여 있어요. 모양이 다르니 면이 모두 <b>합동</b>은 아니에요.'},
  bip:{nm:'삼각쌍뿔',mk:()=>bipyramid(),c1:true,top:3,other:0,pitch:0.3}};
const RG_FACE_WHY={tet:'정삼각형 4개',cube:'정사각형 6개',oct:'정삼각형 8개',dod:'정오각형 12개',ico:'정삼각형 20개'};
/* ① 정다면체인지 가려내기 */
GEN.rgIs=seed=>{const r=mulberry(seed),u=r();
  const isReg=u<0.5,key=isReg?pick(r,['tet','cube','oct','dod','ico']):pick(r,['cuboid','bip','bip','tprism']);
  const N=isReg?null:RG_NON[key],R=isReg?REG.find(x=>x.k===key):null,m=isReg?SOLIDS[key].mk():N.mk(),nm=isReg?R.nm:N.nm;
  const title='다음 다면체가 정다면체인지 O, X로 답하시오.<div class="cond">정다면체의 조건 ① 모든 면이 합동인 정다각형 ② 각 꼭짓점에 모인 면의 개수가 같다</div>';
  const fin=ans=>({q:'이 다면체는 정다면체인가요?',type:'choice',choices:['O','X'],ans});
  const c1=isReg||N.c1;
  const steps=[{tag:'조건 ① 면 보기',gate:true,hl:'A',q:'조건 ① 면이 모두 <b>합동인 정다각형</b>인가요?',type:'choice',choices:['예','아니요'],ans:c1?'예':'아니요',
    hint:'면 하나하나의 모양을 보세요. 변의 길이가 모두 같은 정다각형인지, 모든 면이 똑같은지 확인해요.',why:isReg?`면이 모두 ${RG_FACE_WHY[key]}예요.`:N.c1?'면이 모두 똑같은 정삼각형이에요.':N.why1}];
  if(!c1){steps.push({tag:'판단',q:'이 다면체는 정다면체인가요?',type:'choice',choices:['O','X'],ans:'X',why:'조건 ①을 만족하지 않으면 정다면체가 아니에요.',ok:`${josa(nm,'은','는')} 정다면체가 아니에요.`});
    return{ptype:'regular:is',sig:'c1',title,fig:solidFig(m),final:fin('X'),steps}}
  const t=isReg?topVertex(m):N.top,o=isReg?lowVertex(m):N.other,dt=isReg?R.deg:3,dob=isReg?R.deg:4;
  steps.push({tag:'조건 ② 위 꼭짓점',hl:'V:'+t,q:'주황색 꼭짓점에 모인 면은 몇 개인가요?',type:'num',ans:dt,suffix:'개',hint:'주황색 점 둘레의 칠한 면을 하나씩 세어 보세요. 그림을 돌리면 뒤쪽도 보여요.'},
    {tag:'조건 ② 다른 꼭짓점',hl:'V:'+o,q:`이번에는 ${isReg?'아래쪽':'가운데'} 꼭짓점이에요. 모인 면은 몇 개인가요?`,type:'num',ans:dob,suffix:'개',hint:isReg?'아래쪽 주황색 점 둘레를 세어 보세요.':'위에 2개, 아래에 2개가 붙어 있어요. 그림을 돌려 보세요.',why:dt===dob?`두 꼭짓점 모두 ${dt}개로 같아요.`:`위는 ${dt}개, 가운데는 ${dob}개로 달라요.`},
    {tag:'판단',q:'이 다면체는 정다면체인가요?',type:'choice',choices:['O','X'],ans:isReg?'O':'X',why:isReg?'조건 ①, ②를 모두 만족해요.':'면이 모두 합동인 정삼각형이어도 꼭짓점마다 모인 면의 개수가 다르면 정다면체가 아니에요.',ok:isReg?`${R.nm}, 정다면체예요.`:`${josa(nm,'은','는')} 정다면체가 아니에요.`});
  return{ptype:'regular:is',sig:'c2',title,fig:solidFig(m,{pitch:N&&N.pitch!=null?N.pitch:0.33}),final:fin(isReg?'O':'X'),steps}};
/* ② 그림 보고 이름 찾기 (면의 모양 → 모인 면 → 이름) */
GEN.rgName=seed=>{const r=mulberry(seed),R=pick(r,REG.filter(x=>x.k!=='tet'&&x.k!=='cube').concat(REG)),m=SOLIDS[R.k].mk(),t=topVertex(m);
  return{ptype:'regular:name',title:'다음 정다면체의 이름을 구하시오.',fig:solidFig(m),finalQ:'이 정다면체의 이름은?',steps:[
    {tag:'면의 모양',hl:'A',q:'면은 어떤 정다각형인가요?',type:'choice',choices:['정삼각형','정사각형','정오각형'],ans:R.face,hint:'면 하나의 변을 세어 보세요. 3개면 정삼각형, 4개면 정사각형, 5개면 정오각형이에요.'},
    {tag:'모인 면 세기',hl:'V:'+t,q:'주황색 꼭짓점에 모인 면은 몇 개인가요?',type:'num',ans:R.deg,suffix:'개',hint:'주황색 점 둘레의 칠한 면을 세어 보세요.'},
    {tag:'이름 찾기',q:'이 정다면체의 이름은?',type:'choice',choices:REG.map(x=>x.nm),ans:R.nm,hint:'정삼각형: 3개 → 정사면체, 4개 → 정팔면체, 5개 → 정이십면체 / 정사각형 → 정육면체 / 정오각형 → 정십이면체',why:`${R.face} · 모인 면 ${R.deg}개 → ${R.nm}`,ok:`${R.nm}예요. 면이 ${R.F}개라서 ${kn(R.F)}면체예요.`}]}};
/* ④ 한 꼭짓점에 모을 수 있을까? (각의 합 < 360°) */
const RG_FAN=[[3,3],[3,4],[3,5],[3,6],[4,3],[4,4],[5,3],[5,4],[6,3],[3,3],[3,4],[3,5],[4,3],[5,3]];  /* 만들 수 있는 경우를 두 번씩 */
GEN.rgFan=seed=>{const r=mulberry(seed),[n,k]=pick(r,RG_FAN),a=inAng(n),s=a*k,key=REG_OF[n+','+k],R=key?REG.find(x=>x.k===key):null;
  const cmp=s<360?'360°보다 작다':s===360?'360°와 같다':'360°보다 크다';
  const steps=[{tag:'한 내각',q:`${POLY_NM[n]}의 한 내각은 몇 도인가요?`,type:'choice',choices:['60°','90°','108°','120°'],ans:a+'°',hint:'정삼각형 60° · 정사각형 90° · 정오각형 108° · 정육각형 120°'},
    {tag:'각의 합',q:`${k}개를 한 꼭짓점에 모으면 각의 합은 몇 도인가요?`,type:'num',ans:s,suffix:'°',hint:`${a}° × ${k} = ${Array(k).fill(a+'°').join(' + ')}`},
    {tag:'360°와 비교',gate:true,q:'각의 합을 360°와 비교하면?',type:'choice',choices:['360°보다 작다','360°와 같다','360°보다 크다'],ans:cmp,hint:`${s}°와 360°를 비교해 보세요.`,why:s<360?`틈이 ${360-s}° 남아요. 틈을 접어 올리면 뾰족한 꼭짓점이 돼요.`:s===360?'틈이 없어서 평평하게 깔려요.':'360°를 넘어서 면끼리 겹쳐요.'}];
  if(R)steps.push({tag:'정다면체 찾기',q:'접어 올리면 어떤 정다면체의 꼭짓점이 되나요?',type:'choice',choices:REG.map(x=>x.nm),ans:R.nm,hint:`면이 ${R.face}이고 한 꼭짓점에 ${k}개가 모이는 정다면체`,ok:`${R.nm}예요.`});
  else steps.push({tag:'입체가 될까',q:'한 꼭짓점에 모아 입체를 만들 수 있나요?',type:'choice',choices:['만들 수 있다','만들 수 없다'],ans:'만들 수 없다',why:s===360?'360°이면 평평해서 입체의 꼭짓점이 될 수 없어요.':'360°를 넘으면 겹쳐서 모을 수 없어요.',ok:'입체를 만들 수 없어요.'});
  return{ptype:'regular:fan',title:`${POLY_NM[n]} ${k}개를 한 꼭짓점에 모았어요. 접어 올려 입체를 만들 수 있는지 알아보시오.<div class="cond" style="text-align:center">${fanSVG(n,k,170,{plain:true})}</div>`,fig:null,
    final:{q:'입체를 만들 수 있나요? 있다면 어떤 정다면체인가요?',type:'choice',choices:['만들 수 없다',...REG.map(x=>x.nm)],ans:R?R.nm:'만들 수 없다'},steps}};
/* ⑤ 성질 ○×: 설명을 하나씩 ○ ×로 확인한 뒤 옳지 않은 것 고르기 (215쪽 1번) */
GEN.rgTF=seed=>{const r=mulberry(seed),[fs,why]=pick(r,REG_TF.f),ts=shuffle(r,REG_TF.t.slice()).slice(0,3),all=shuffle(r,[...ts,fs]),bad=all.indexOf(fs);
  const steps=all.map((x,i)=>({tag:`${CIRC[i]} 확인`,q:`${CIRC[i]} ${x}`,type:'choice',choices:['○','×'],ans:x===fs?'×':'○',hint:'면의 모양 · 한 꼭짓점에 모인 면 · 면, 모서리, 꼭짓점의 개수 표를 떠올려 보세요.',why:x===fs?why:'맞는 설명이에요.'}));
  steps.push({tag:'옳지 않은 것',q:'옳지 않은 것은?',type:'choice',choices:CIRC.slice(0,4),ans:CIRC[bad],why:`${CIRC[bad]}만 ×예요.`,ok:why});
  return{ptype:'regular:tf',title:`${TBP(215)}다음 중 정다면체에 대한 설명으로 <u>옳지 않은</u> 것은?<div class="cond">${all.map((x,i)=>CIRC[i]+' '+x).join('<br>')}</div>`,fig:null,finalQ:'옳지 않은 것은?',steps}};
PTYPES.regular=[
  {no:1,nm:'정다면체인지 가려내기',tb:'213쪽 · 214쪽 4번',key:'① 면이 모두 <b>합동인 정다각형</b>인가? ② <b>꼭짓점마다</b> 모인 면의 개수가 같은가? 둘 다 예 → 정다면체 O',pt:['regular:is','regular:why'],src:['rgIs','rgIs','regularWhy']},
  {no:2,nm:'이름 찾기',tb:'213쪽 · 240쪽 2번',key:'<b>면의 모양</b>으로 후보를 줄이고, <b>한 꼭짓점에 모인 면의 개수</b>로 하나를 골라요.',pt:['regular:name','regular:cond'],src:['rgName','rgName','regular']},
  {no:3,nm:'꼭짓점 · 모서리 · 면의 개수',tb:'214쪽 3번',key:'면: 이름에 있어요 · 꼭짓점: <b>층마다</b> 세어 더하기 · 모서리: <b>층 사이 + 층 둘레</b>를 위층부터',pt:['regular:floor','regular:edge','regular:vertex','regular:count','regular:condcount','regular:sum'],src:['regularStep','regularStep','regularCondCount','regular']},
  {no:4,nm:'한 꼭짓점에 모을 수 있을까?',tb:'왜 다섯 가지뿐일까',key:'한 꼭짓점에 모인 각의 합이 <b>360°보다 작아야</b> 접어 올려 입체가 돼요.',pt:['regular:fan'],src:['rgFan']},
  {no:5,nm:'성질 ○× · 옳지 않은 것',tb:'215쪽 1번',key:'설명을 <b>하나씩 ○ ×</b>로 확인하고, ×인 것을 골라요. 면 모양 · 모인 면 · 개수 표를 떠올려요.',pt:['regular:tf'],src:['rgTF']}];
PTYPES.regular.forEach(T_=>{const g=tyKey('regular',T_.no);
  GEN[g]=seed=>{const src=T_.src[seed%T_.src.length];for(let t=0;t<400;t++){const P=GEN[src](seed*31+t*7919);if(T_.pt.includes(P.ptype))return P}return GEN[T_.src[0]](seed)};LESSON_OF[g]='regular'});

const stripTB=s=>s.replace(/<span class="tbtag">[^<]*<\/span>/g,'');


