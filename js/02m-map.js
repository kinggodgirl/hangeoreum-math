/* [T89] 중1 개념 지도 — 칸(개념)과 필수 바탕 연결의 원본
   · 칸은 '따로 틀릴 수 있는가'로 나눠요. 교과서(지학사 수학 1) 소주제가 기본 단위예요.
   · 바탕은 '없으면 못 하는' 것만, 칸마다 3개 이하(자동 검사).
   · 한 줄 = [칸 id, 이름, 단원(0 초등 바탕 · 1~8 대단원), '바탕 칸 id들(빈칸으로 구분)', 꼬리표]
     꼬리표: 'L:차시id' 앱에 차시가 있는 칸 · 'C' 앱 기초 연산 주제(칸 id = 주제 id) · 'M' 의미 바탕(계산이 아니라 개념 문항으로 확인) · '' 아직 내용 없음
   · 검토용 그림: 프로젝트의 화이트보드 「중1 개념 지도 초안」. 고칠 땐 여기 줄을 고치고 그림은 따로 맞춰요.
   · 쓰는 곳: 🌱로 내려갈 때 갈 바탕(HG_JUDGE). 앞으로 처음 배치 문항·교사 화면·오늘의 길잡이도 여기서 읽어요. */
(()=>{
'use strict';
const UNITS=['초등 바탕','Ⅰ 소인수분해','Ⅱ 정수와 유리수','Ⅲ 문자와 식','Ⅳ 좌표평면과 그래프','Ⅴ 기본 도형','Ⅵ 평면도형의 성질','Ⅶ 입체도형의 성질','Ⅷ 자료와 문제 해결'];
const ROWS=[
  /* 0 초등 바탕 */
  ['facts','곱셈구구',0,'','C'],
  ['div','나눗셈',0,'','C'],
  ['gcd','약수·배수 기초',0,'','C'],
  ['pow','제곱수·세제곱수',0,'','C'],
  ['place','자릿값',0,'','C'],
  ['order','계산 순서',0,'','C'],
  ['fracbase','분수의 뜻',0,'','C'],
  ['fracop','분수 덧셈·뺄셈',0,'','C'],
  ['frac','분수 곱하기',0,'','C'],
  ['fracdiv','분수 나누기',0,'','C'],
  ['fdconv','분수↔소수',0,'','C'],
  ['dec','소수 계산',0,'','C'],
  ['ratio','비 간단히 하기',0,'','C'],
  ['sub','식에 수 넣기',0,'','C'],
  ['eq','거꾸로 풀기',0,'','C'],
  ['area','넓이 공식',0,'','C'],
  ['pi','원주·원의 넓이',0,'','C'],
  ['ang0','각도 재기·계산',0,'',''],
  ['mean0','평균',0,'',''],
  ['eqsign','등호의 의미',0,'','M'],
  ['mult','곱셈적 추론 (몇 배)',0,'','M'],
  ['fracmag','분수의 크기',0,'','M'],
  ['boxvar','□를 쓴 식',0,'','M'],
  /* Ⅰ 소인수분해 */
  ['prime','소수와 합성수',1,'facts gcd','L:prime'],
  ['power','거듭제곱',1,'pow','L:prime'],
  ['pfac','소인수분해',1,'prime power div','L:pfac'],
  ['gcf','최대공약수',1,'pfac gcd','L:gcflcm'],
  ['lcm','최소공배수',1,'pfac gcd','L:gcflcm'],
  /* Ⅱ 정수와 유리수 */
  ['sign','양수와 음수',2,'','L:sign'],
  ['rational','정수·유리수의 분류',2,'sign fracbase',''],
  ['numline','수직선에 수 나타내기',2,'rational fracmag','L:numline'],
  ['abs','절댓값',2,'numline','L:abs'],
  ['cmp','수의 대소 관계',2,'numline abs',''],
  ['signed','부호가 있는 덧셈',2,'abs','C'],
  ['signsub','부호가 있는 뺄셈',2,'signed','C'],
  ['signmul','부호가 있는 곱셈·나눗셈',2,'abs facts','C'],
  ['iadd1','덧셈: 같은 부호',2,'abs fracop','L:iadd'],
  ['iadd2','덧셈: 다른 부호',2,'iadd1 cmp','L:iadd'],
  ['addlaw','덧셈의 계산 법칙',2,'iadd2',''],
  ['isub','뺄셈',2,'iadd2 signed','L:isub'],
  ['addsub','덧셈·뺄셈 혼합',2,'isub addlaw signsub',''],
  ['imul','곱셈과 부호 규칙',2,'abs frac signmul',''],
  ['mullaw','곱셈의 계산 법칙',2,'imul',''],
  ['ipow','음수의 거듭제곱',2,'imul power',''],
  ['dist','분배법칙',2,'imul iadd2',''],
  ['recip','역수',2,'frac',''],
  ['idiv','나눗셈',2,'imul recip fracdiv',''],
  ['imix','사칙 혼합 계산',2,'addsub idiv order',''],
  /* Ⅲ 문자와 식 */
  ['expr','문자로 식 나타내기',3,'boxvar',''],
  ['omit','곱셈·나눗셈 기호 생략',3,'expr recip',''],
  ['val1','식의 값: 양수 대입',3,'omit sub',''],
  ['val2','식의 값: 음수·분수 대입',3,'val1 ipow imix','L:xvar'],
  ['terms','항·계수·차수, 일차식',3,'omit','L:xlin'],
  ['linmd','일차식 × 수, ÷ 수',3,'terms dist','L:xlin'],
  ['like','동류항 정리',3,'terms addsub','L:xadd'],
  ['linas','일차식의 덧셈·뺄셈',3,'like linmd','L:xadd'],
  ['eqn','등식·방정식·해',3,'val2 eqsign','L:eqsol'],
  ['eqprop','등식의 성질',3,'eqn eq eqsign','L:eqpr'],
  ['transp','이항과 일차방정식 풀이',3,'eqprop like','L:lsolve'],
  ['solve2','괄호·분수 계수 방정식',3,'transp linas lcm','L:lsolve'],
  ['wordeq','일차방정식의 활용',3,'transp expr','L:lword'],
  /* Ⅳ 좌표평면과 그래프 */
  ['opair','순서쌍과 점의 좌표',4,'numline','L:coord'],
  ['quad','사분면',4,'opair sign','L:coord'],
  ['gdraw','상황을 그래프로',4,'opair','L:graph'],
  ['gread','그래프 해석',4,'gdraw','L:graph'],
  ['p1','정비례의 뜻',4,'mult ratio','L:prop'],
  ['p2','관계식 y=ax 세우기',4,'p1 expr','L:prop'],
  ['p3','비례상수 구하기',4,'p2 val1 eq','L:prop'],
  ['p4','y=ax 그래프 그리기',4,'p2 opair','L:propg'],
  ['p5','a의 부호와 그래프',4,'p4 quad signmul','L:propg'],
  ['p6','그래프에서 식 구하기',4,'p3 p4','L:propg'],
  ['i1','반비례의 뜻',4,'frac p1','L:inv'],
  ['i2','관계식 y=a/x 세우기',4,'i1 expr','L:inv'],
  ['i3','반비례: a 구하기',4,'i2 val1','L:inv'],
  ['i4','y=a/x 그래프 그리기',4,'i2 opair fracdiv','L:invg'],
  ['i5','반비례 그래프의 성질',4,'i4 quad signmul','L:invg'],
  /* Ⅴ 기본 도형 */
  ['plp','점·선·면, 교점·교선',5,'','L:pline'],
  ['line','직선·반직선·선분',5,'plp','L:pline'],
  ['mid','두 점 사이의 거리·중점',5,'line','L:pline'],
  ['angle','각과 각의 분류',5,'line ang0','L:bangle'],
  ['vert','맞꼭지각',5,'angle','L:bangle'],
  ['perp','직교·수선',5,'angle','L:bangle'],
  ['pos2','평면에서 위치 관계',5,'line','L:posr'],
  ['pos3','공간에서 위치 관계',5,'pos2 perp','L:posr'],
  ['corr','동위각과 엇각',5,'vert pos2','L:paral'],
  ['para','평행선의 성질',5,'corr','L:paral'],
  ['cons0','기본 작도',5,'line angle','L:tricon'],
  ['tricond','삼각형의 변과 각',5,'angle','L:tricon'],
  ['tricons','삼각형의 작도',5,'cons0 tricond','L:tricon'],
  ['cong','합동과 대응',5,'tricond','L:congr'],
  ['congc','삼각형의 합동 조건',5,'cong tricons','L:congr'],
  /* Ⅵ 평면도형의 성질 */
  ['polyia','다각형의 내각·외각',6,'angle','L:pgon1'],
  ['trisum','삼각형 내각·외각의 성질',6,'polyia para','L:pgon1'],
  ['diag','대각선의 개수',6,'polyia val1','L:pgon2'],
  ['insum','다각형 내각의 합',6,'trisum val1','L:pgon2'],
  ['exsum','다각형 외각의 합',6,'insum','L:pgon2'],
  ['regp','정다각형의 한 내각·외각',6,'insum exsum','L:pgon2'],
  ['arc','호·현·부채꼴·활꼴',6,'angle','L:arc'],
  ['cent','중심각과 호·넓이',6,'arc mult p1','L:cent'],
  ['chord','중심각과 현',6,'cent','L:cent'],
  ['seclen','부채꼴 호의 길이',6,'cent pi frac','L:sector'],
  ['secarea','부채꼴의 넓이',6,'cent pi frac','L:sector'],
  ['secrl','넓이 S=½rl',6,'seclen secarea','L:sector'],
  /* Ⅶ 입체도형의 성질 */
  ['poly','다면체',7,'plp','L:poly'],
  ['types','각기둥·각뿔·각뿔대',7,'poly','L:poly'],
  ['regular','정다면체',7,'types regp','L:regular'],
  ['rotation','회전체',7,'','L:rotation'],
  ['rotprop','회전체의 성질',7,'rotation','L:rotprop'],
  ['prismsa','각기둥의 겉넓이',7,'types area','L:area'],
  ['cylsa','원기둥의 겉넓이',7,'prismsa pi','L:area2'],
  ['prismv','기둥의 부피',7,'area pi','L:volume'],
  ['pyrsa','각뿔의 겉넓이',7,'types area','L:conearea'],
  ['conesa','원뿔의 겉넓이',7,'secarea pi','L:conearea2'],
  ['conev','뿔의 부피',7,'prismv frac','L:cone'],
  ['sphsa','구의 겉넓이',7,'pi pow',''],
  ['sphv','구의 부피',7,'pi pow frac',''],
  /* Ⅷ 자료와 문제 해결 */
  ['median','중앙값',8,'','L:repval'],
  ['mode','최빈값',8,'','L:repval'],
  ['choose','대푯값 고르기',8,'mean0 median mode','L:repval'],
  ['stem','줄기와 잎 그림',8,'place','L:stemlf'],
  ['freq','도수분포표',8,'','L:fdist'],
  ['hist','히스토그램',8,'freq','L:fdist'],
  ['fpoly','도수분포다각형',8,'hist','L:fdist'],
  ['rel','상대도수',8,'freq fdconv dec','L:relf'],
  ['relg','상대도수의 분포 그래프',8,'rel fpoly','L:relf'],
  ['proj','통계적 문제 해결',8,'choose hist',''],
];
/** @type {Record<string,{id:string,nm:string,u:number,pre:string[],les:string,calc:string,mean:boolean}>} */
const NODES={};
ROWS.forEach(r=>{const id=String(r[0]),pre=String(r[3]),tag=String(r[4]);NODES[id]={id,nm:String(r[1]),u:Number(r[2]),pre:pre?pre.split(' '):[],les:tag.startsWith('L:')?tag.slice(2):'',calc:tag==='C'?id:'',mean:tag==='M'}});
const ids=()=>Object.keys(NODES);
const node=id=>NODES[id]||null;
/** 그 차시에 속한 칸들 */
function ofLesson(lid){return ids().filter(k=>NODES[k].les===lid)}
/** 차시의 바탕: 지도를 거슬러 올라가며 처음 만나는 '내용이 있는 칸'(기초 연산 주제·다른 차시)과 의미 바탕. 가까운 것부터 */
function baseOf(lid){
  const calc=[],les=[],mean=[],seen=new Set(),own=ofLesson(lid);
  let q=own.slice();
  while(q.length){
    const nx=[];
    q.forEach(k=>NODES[k].pre.forEach(p=>{
      if(seen.has(p)||own.includes(p))return;seen.add(p);
      const n=NODES[p];if(!n)return;
      if(n.calc){if(!calc.includes(n.calc))calc.push(n.calc)}
      else if(n.les){if(n.les!==lid&&!les.includes(n.les))les.push(n.les)}
      else{if(n.mean)mean.push(p);nx.push(p)}
    }));
    q=nx;
  }
  return{calc,les,mean};
}
/** 아직 다지지 않은 가장 가까운 바탕 하나: {kind:'mean'|'calc'|'les', id, nm, href} 또는 null
 * @returns {{kind:'mean'|'calc'|'les',id:string,nm:string,href:string}|null} */
function weakBase(lid,dbObj){
  const d=dbObj&&typeof dbObj==='object'?dbObj:{},B=baseOf(lid);
  const cs=d._calc&&typeof d._calc==='object'?d._calc:{};
  const hasTopic=id=>typeof CALC==='undefined'||!Array.isArray(CALC)||CALC.some(t=>t.id===id);
  const HB=/** @type {any} */(window).HG_BASE;   /* [T90] 뜻을 보는 바탕이 먼저예요(문항이 있는 칸만) */
  const m=HB?B.mean.find(id=>HB.has(id)&&!HB.passed(d,id)):null;
  if(m)return{kind:'mean',id:m,nm:HB.TOPICS[m].short,href:'#base-'+m};
  const c=B.calc.find(id=>hasTopic(id)&&!(cs[id]&&Number(cs[id].stars)>=1));
  if(c){const T=typeof CALC!=='undefined'&&Array.isArray(CALC)?CALC.find(t=>t.id===c):null;return{kind:'calc',id:c,nm:(T&&T.nm)||(NODES[c]||{}).nm||c,href:'#calc-'+c}}   /* 이름은 학생이 보는 기초 연산 주제 이름으로 */
  const info=/** @type {any} */(window).lessonProgressInfo;
  const open=id=>typeof LESSONS==='undefined'||!Array.isArray(LESSONS)||LESSONS.some(l=>l.id===id);
  const l=B.les.find(id=>open(id)&&typeof info==='function'&&!info(id,d).isDone);
  if(l){const L=(typeof LESSONS!=='undefined'&&Array.isArray(LESSONS)&&LESSONS.find(x=>x.id===l))||{title:l};return{kind:'les',id:l,nm:L.title,href:'#'+l}}
  return null;
}
window.HG_CMAP={UNITS,NODES,ids,node,ofLesson,baseOf,weakBase};
})();
