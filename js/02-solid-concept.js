/* ───────── 입체도형: 개념 카드·탐구 활동(몇 층 건물·면의 모양·면 줄이기·활동 고르기) (T79에서 js/02-unit-solid.js에서 나눔) ───────── */
/* ───────── 개념 카드 ───────── */
const CONCEPT={};
const GC=['#2a4d9e','#bf5500','#3f9e6e','#b42335','#7b5ea7'];
const FC=['#c9d6f2','#f6d9b0','#c5e6d4','#efc6c4','#dccff0'];
function drawPlates(ctx,vw,base,I,labels){
  I.lv.forEach((z,f)=>{const ids=I.G.v.find(q=>q.key==='v'+f).ids;let cx=0,cy=0;ids.forEach(i=>{cx+=base.V[i][0];cy+=base.V[i][1]});cx/=ids.length;cy/=ids.length;
    const r=Math.max(0.28,...ids.map(i=>Math.hypot(base.V[i][0]-cx,base.V[i][1]-cy)))*1.18+0.18;
    const pts=range(40).map(q=>vw.proj([cx+r*Math.cos(TAU*q/40),cy+r*Math.sin(TAU*q/40),z]));
    if(!labels){ctx.beginPath();pts.forEach((p,j)=>j?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fillStyle='rgba(42,77,158,.07)';ctx.fill();ctx.setLineDash([5,4]);ctx.strokeStyle='rgba(42,77,158,.4)';ctx.lineWidth=1.3;ctx.stroke();ctx.setLineDash([])}
    else{const L=pts.reduce((a,p)=>p[0]<a[0]?p:a,pts[0]);ktext(ctx,`${f+1}층`,L[0]-6,L[1],{align:'right',bold:true,size:15,color:'#2a4d9e'})}})}
function floorFig(canvas,mesh,kind,o={}){
  const I=floorInfo(mesh);const gi=(k,id)=>I.G[k].findIndex(g=>g.ids.includes(id));
  const v=new Viewer(canvas,{interactive:false,yaw:o.yaw??-0.5,pitch:o.pitch??0.3,pad:o.pad??0.40,draw:(ctx,vw)=>{drawPlates(ctx,vw,mesh,I,false);vw.drawMesh(mesh);drawPlates(ctx,vw,mesh,I,true)}});
  if(kind==='v'){v.mode='v';v.vcol=i=>GC[gi('v',i)%5]}
  if(kind==='e')v.ecol=k=>GC[gi('e',k)%5]+'cc';
  if(kind==='f')v.fcol=i=>FC[gi('f',i)%5];
  v.setScene([{mesh}],{R:mesh.R*1.12});return I}
function floorCap(I,kind){const parts=I.G[kind].map((g,i)=>`<span style="color:${GC[i%5]};font-weight:700">${g.ids.length}</span>`);
  return `${KIND_NM[kind]} = <span class="rm">${parts.join(' + ')} = ${I.G[kind].reduce((a,g)=>a+g.ids.length,0)}</span>`}
function floorLegend(I,kind){return I.G[kind].map((g,i)=>`<span class="lg"><i style="background:${kind==='f'?FC[i%5]:GC[i%5]}"></i>${g.label}</span>`).join('')}
const fold=(i,title,tease,inner,open)=>`<details class="fold" data-i="${i}"${open?' open':''}><summary><span class="fn">${i}</span><span class="ft"><b>${title}</b><small>${tease}</small></span><span class="chev" aria-hidden="true"></span></summary><div class="fb">${inner}</div></details>`;
const foldPanel=(title,lead,folds)=>`<div class="card panel"><div class="fold-head"><h2>${title}</h2><div class="fold-tools"><button type="button" data-all="1">모두 펼치기</button><button type="button" data-all="0">모두 접기</button></div></div>${lead}<div class="folds">${folds}</div></div>`;
function wireFolds(body,id){
  const D=$$('details.fold',body);$$('.folds',body).forEach(f=>f.classList.add('cardmode'));$$('.fold-tools',body).forEach(t=>t.remove());
  D.forEach(d=>{d.open=false;$('summary',d).insertAdjacentHTML('beforeend','<span class="fold-x" aria-hidden="true">✕ 닫기</span>');
    d.addEventListener('toggle',()=>{if(d.open){D.forEach(o=>{if(o!==d)o.open=false});if(!$('.zoom-bg.fz'))document.body.appendChild(Object.assign(el('<div class="zoom-bg fz"></div>'),{onclick:()=>D.forEach(o=>o.open=false)}))}
      else if(!D.some(o=>o.open))$$('.zoom-bg.fz').forEach(b=>b.remove())})});
  if(!wireFolds.k){wireFolds.k=1;document.addEventListener('keydown',e=>{if(e.key==='Escape')$$('details.fold[open]').forEach(d=>d.open=false)});window.addEventListener('hashchange',()=>$$('.zoom-bg').forEach(b=>b.remove()))}
}
CONCEPT.poly=body=>{
  body.innerHTML=foldPanel('다면체',`<p class="lead">${T('다각형')}인 면으로만 둘러싸인 ${T('입체도형')}을 <b class="mark">다면체</b>라고 해요.</p>`,
   fold(1,'면 · 모서리 · 꼭짓점','다면체를 이루는 세 가지',`<div class="concept-grid">
     <div class="figbox"><canvas id="cCube" style="height:300px"></canvas></div>
     <ul class="defs">
       <li><b>면</b><span>다면체를 둘러싸고 있는 다각형</span></li>
       <li><b>모서리</b><span>다각형의 변. 면과 면이 만나는 선분</span></li>
       <li><b>꼭짓점</b><span>다각형의 꼭짓점. 모서리와 모서리가 만나는 점</span></li></ul></div>`,true)+
   fold(2,'면의 모양 살펴보기','어떤 다각형으로 이루어졌는지 먼저 봐요',`<p style="margin-top:0">다면체를 보면 먼저 <b>어떤 다각형으로 이루어졌는지</b> 살펴봐요. 그림에서는 비스듬히 보이기 때문에 실제 모양과 다르게 보일 수 있어요.</p>
     <div class="trio"><div class="figbox"><canvas id="cFace1" style="height:200px"></canvas><div class="figcap">비스듬히 보면<br>평행사변형처럼 보여요</div></div>
       <div class="figbox"><canvas id="cFace2" style="height:200px"></canvas><div class="figcap">정면에서 보면<br><b>직사각형</b>이에요</div></div>
       <div class="figbox"><div class="falist" id="cFaceList" style="padding:6px 4px"></div><div class="figcap">오각기둥의 <b>면 목록</b><br>면 7개 → 칠면체</div></div></div>
     <p class="muted" style="font-size:15px;margin-bottom:0">면 목록을 만들면 이름도 보여요. 옆면이 직사각형이면 각기둥, 삼각형이면 각뿔이에요. 탐구의 '면의 모양 찾기'에서 직접 해 볼 수 있어요.</p>`)+
   fold(3,'이름 짓기','면의 개수로 ○면체라고 불러요',`<p style="margin-top:0">면이 4개, 5개, 6개, …인 다면체를 각각 <b>사면체, 오면체, 육면체, …</b>라고 해요.</p>
     <div class="quad">${[['y3','삼각뿔',4],['y4','사각뿔',5],['cube','정육면체',6],['p5','오각기둥',7]].map(([k,n,f])=>`<div class="figbox"><canvas data-nm="${k}" style="height:170px"></canvas><div class="figcap">${n}<br>면 <b class="rm">${f}</b>개 → <b>${kn(f)}면체</b></div></div>`).join('')}</div>`)+
   fold(4,'세는 방법: 몇 층 건물?','같은 높이에 있는 꼭짓점끼리 한 층',`<p style="margin-top:0">입체도형을 건물이라고 생각하고, 먼저 <b>몇 층 건물</b>인지 찾아요. 그다음 층마다 세어 더해요.</p>
     <div class="trio">${['v','e','f'].map(k=>`<div class="figbox"><canvas data-fl="${k}" style="height:210px"></canvas><div class="figcap" data-cap="${k}"></div><div class="lgs" data-lg="${k}"></div></div>`).join('')}</div>
     <p class="muted" style="font-size:15px;margin-bottom:0">탐구에서 직접 눌러 세어 볼 수 있어요. 정십이면체 같은 4층 건물도 같은 방법으로 셀 수 있어요.</p>`)+
   fold(5,'다면체가 아닌 것','곡면이 있으면 다면체가 아니에요',`<p style="margin-top:0">${T('곡면')}이 있으면 다각형으로만 둘러싸인 게 아니니 다면체가 아니에요.</p>
     <div class="trio">${['cyl','cone','sph'].map(k=>`<div class="figbox"><canvas data-s="${k}" style="height:170px"></canvas><div class="figcap">${SOLIDS[k].name}</div></div>`).join('')}</div>`)+
   fold(6,'생각해 보기','면이 3개인 다면체도 있을까요?',`<p style="margin-top:0">면을 하나씩 줄여 가면 어디까지 줄일 수 있을까요? 면이 3개인 다면체도 있을까요? <span class="muted">(탐구에서 확인해 보세요)</span></p>
     <div class="quad">${[['cube','정육면체',6],['p3','삼각기둥',5]].map(([k,n,f])=>`<div class="figbox"><canvas data-nm="${k}" style="height:170px"></canvas><div class="figcap">${n} · 면 <b class="rm">${f}</b>개</div></div>`).join('')}
       <div class="qbox">?<span style="font-size:15px;font-family:var(--body)">면 4개?</span></div><div class="qbox">?<span style="font-size:15px;font-family:var(--body)">면 3개?</span></div></div>`));
  wireFolds(body,'poly');
  const cube=SOLIDS.cube.mk();
  figure($('#cCube'),{visual:true,mesh:cube,yaw:-0.5,pitch:0.42,pad:0.33,after:(ctx,v)=>{
    const top=cube.F[1];const P=top.map(i=>v.proj(cube.V[i]));ctx.beginPath();P.forEach((p,j)=>j?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fillStyle='rgba(255,226,102,.75)';ctx.fill();ctx.strokeStyle='#151a28';ctx.lineWidth=2.2;ctx.stroke();
    const fc=P.reduce((a,p)=>[a[0]+p[0]/4,a[1]+p[1]/4],[0,0]);ktext(ctx,'면',fc[0],fc[1],{bold:true,size:18});
    const fr=cube.N.map(n=>v.facing(n)>0);const Vs=cube.V.map(p=>v.proj(p));
    const vi=Vs.reduce((b,p,i)=>p[0]>Vs[b][0]?i:b,0);const VP=Vs[vi];ctx.beginPath();ctx.arc(VP[0],VP[1],7,0,TAU);ctx.fillStyle='#151a28';ctx.fill();ktext(ctx,'꼭짓점',VP[0]+14,VP[1]+2,{bold:true,size:17,align:'left'});
    const lo=Vs.reduce((b,p,i)=>p[1]>Vs[b][1]?i:b,0);const e=cube.E.find(e=>(e.a===lo||e.b===lo)&&Math.abs(cube.V[e.a][2]-cube.V[e.b][2])<1e-6&&e.f.some(fi=>fr[fi])&&(Vs[e.a===lo?e.b:e.a][0]<Vs[lo][0]));
    if(e){const A=Vs[e.a],B=Vs[e.b];ctx.strokeStyle='#e0a800';ctx.lineWidth=7;line(ctx,A,B);ctx.strokeStyle='#151a28';ctx.lineWidth=2.2;line(ctx,A,B);ktext(ctx,'모서리',(A[0]+B[0])/2-6,(A[1]+B[1])/2+24,{bold:true,size:17})}}});
  $$('canvas[data-s]',body).forEach(cv=>figure(cv,{visual:true,mesh:SOLIDS[cv.dataset.s].mk(),pitch:0.32,pad:0.38}));
  $$('canvas[data-nm]',body).forEach(cv=>{const k=cv.dataset.nm;figure(cv,{visual:true,mesh:k==='y3'?pyramid(regPoly(3,1.15),1.6):SOLIDS[k].mk(),pitch:0.32,pad:0.38})});
  {const m=SOLIDS.p5.mk();const f1=figure($('#cFace1',body),{visual:true,mesh:m,yaw:-0.5,pitch:0.35,pad:0.36});
   let fi=2,bd=9;for(let i=2;i<m.F.length;i++){const d=Math.abs(f1.facing(m.N[i])-0.5);if(f1.facing(m.N[i])>0.15&&d<bd){bd=d;fi=i}}f1.fcol=i=>i===fi?HL_SIDE:null;f1.dirty=true;
   const n=m.N[fi],a=faceOnAngles(n,0);const f2=figure($('#cFace2',body),{visual:true,mesh:m,yaw:a.yaw,pitch:a.pitch,pad:0.36});f2.fcol=i=>i===fi?HL_SIDE:null;
   const L=$('#cFaceList',body);L.innerHTML='<ul>'+[['정오각형',0,2],['직사각형',fi,5]].map(([nm,f,k],j)=>`<li><span class="ico" data-j="${j}"></span><b>${nm}</b><span class="rm cnt">${k}개</span></li>`).join('')+'</ul>';
   $$('.ico',L).forEach(sp=>{const j=+sp.dataset.j,f=j?fi:0;sp.appendChild(shapeIcon(face2D(m,f),40,j?HL_SIDE:HL_BASE))})}
  const cm=SOLIDS.cube.mk();$$('canvas[data-fl]',body).forEach(cv=>{const k=cv.dataset.fl,I=floorFig(cv,cm,k);$(`[data-cap="${k}"]`,body).innerHTML=floorCap(I,k);$(`[data-lg="${k}"]`,body).innerHTML=floorLegend(I,k)});
};
CONCEPT.types=body=>{
  body.innerHTML=foldPanel('각기둥, 각뿔, 각뿔대',`<p class="lead">${T('밑면')}이 ${T('n각형','<span class="math">n</span>각형')}일 때, <b class="mark">${T('옆면')}의 모양</b>으로 세 가지를 구별해요.</p>`,
   fold(1,'세 가지 입체도형','옆면이 직사각형 · 삼각형 · 사다리꼴',`<div class="trio">
     <div class="figbox"><canvas data-k="prism" style="height:200px"></canvas><div class="figcap"><b>오각기둥</b></div></div>
     <div class="figbox"><canvas data-k="pyramid" style="height:200px"></canvas><div class="figcap"><b>오각뿔</b></div></div>
     <div class="figbox"><canvas data-k="frustum" style="height:200px"></canvas><div class="figcap"><b>오각뿔대</b></div></div></div>
     <div class="trio" style="margin-top:12px">
     <p style="margin:0"><b>각기둥</b>: 두 밑면이 서로 ${T('평행')}하고 ${T('합동')}인 다각형이고, 옆면은 모두 직사각형</p>
     <p style="margin:0"><b>각뿔</b>: 밑면이 다각형 1개이고, 옆면은 모두 한 꼭짓점에서 만나는 삼각형</p>
     <p style="margin:0"><b>각뿔대</b>: 두 밑면이 평행하지만 합동이 아니고, 옆면은 모두 ${T('사다리꼴')}</p></div>`,true)+
   fold(2,'각뿔대는 어떻게 생길까?','각뿔을 밑면에 평행하게 자르면',`<p style="margin-top:0">각뿔을 밑면에 평행한 평면으로 자르면 두 입체도형이 생겨요. 그중 <b>각뿔이 아닌 쪽</b>이 각뿔대예요. 위쪽은 작은 각뿔이 돼요. <span class="muted">(탐구에서 직접 잘라 볼 수 있어요)</span></p>
     <div class="trio"><div class="figbox"><canvas id="cCut1" style="height:220px"></canvas><div class="figcap">① 밑면에 평행하게 자르기</div></div>
       <div class="figbox"><canvas id="cCut2" style="height:220px"></canvas><div class="figcap">② 떼어 내기</div></div>
       <div class="figbox"><canvas id="cCut3" style="height:220px"></canvas><div class="figcap">③ 남은 아래쪽 = <b>사각뿔대</b></div></div></div>`)+
   fold(3,'몇 층 건물로 생각하기','공식을 외우지 않아도 셀 수 있어요',`<p style="margin-top:0">셋 다 <b>2층 건물</b>이에요. 층마다 세어 더하면 개수가 나와요. 그림은 오각기둥, 오각뿔, 오각뿔대의 꼭짓점을 층별로 칠한 거예요.</p>
     <div class="trio" style="margin-bottom:14px">${['prism','pyramid','frustum'].map(k=>`<div class="figbox"><canvas data-tf="${k}" style="height:210px"></canvas><div class="figcap"><b>오${TYPE[k].nm}</b><br><span data-tcap="${k}"></span></div></div>`).join('')}</div>
     <div class="tablewrap"><table class="t"><thead><tr><th></th><th><span class="math">n</span>각기둥</th><th><span class="math">n</span>각뿔</th><th><span class="math">n</span>각뿔대</th></tr></thead><tbody>
       <tr><th>층별 꼭짓점</th><td class="rm"><i>n</i> + <i>n</i></td><td class="rm">1 + <i>n</i> <small class="muted">(꼭대기 층이 점 하나)</small></td><td class="rm"><i>n</i> + <i>n</i></td></tr>
       <tr><th>모서리<br><small class="muted">위층 · 사이 · 아래층</small></th><td class="rm"><i>n</i> + <i>n</i> + <i>n</i></td><td class="rm"><i>n</i> + <i>n</i> <small class="muted">(사이 · 아래층)</small></td><td class="rm"><i>n</i> + <i>n</i> + <i>n</i></td></tr>
       <tr><th>면<br><small class="muted">지붕 · 벽 · 바닥</small></th><td class="rm">1 + <i>n</i> + 1</td><td class="rm"><i>n</i> + 1 <small class="muted">(벽 · 바닥)</small></td><td class="rm">1 + <i>n</i> + 1</td></tr></tbody></table></div>`)+
   fold(4,'개수 정리 표','면 · 모서리 · 꼭짓점의 개수',`<div class="tablewrap"><table class="t"><thead><tr><th></th><th><span class="math">n</span>각기둥</th><th><span class="math">n</span>각뿔</th><th><span class="math">n</span>각뿔대</th></tr></thead><tbody>
     <tr><th>밑면</th><td>2개 (합동)</td><td>1개</td><td>2개 (합동 아님)</td></tr>
     <tr><th>옆면 모양</th><td>직사각형</td><td>삼각형</td><td>사다리꼴</td></tr>
     <tr><th>면의 개수</th><td class="rm"><i>n</i> + 2</td><td class="rm"><i>n</i> + 1</td><td class="rm"><i>n</i> + 2</td></tr>
     <tr><th>모서리의 개수</th><td class="rm">3<i>n</i></td><td class="rm">2<i>n</i></td><td class="rm">3<i>n</i></td></tr>
     <tr><th>꼭짓점의 개수</th><td class="rm">2<i>n</i></td><td class="rm"><i>n</i> + 1</td><td class="rm">2<i>n</i></td></tr></tbody></table></div>
     <p style="margin-bottom:8px">3번의 층별 식을 정리하면 이 표가 돼요. 예) <span class="rm"><i>n</i> + <i>n</i> + <i>n</i> = 3<i>n</i></span></p>
     <p class="muted" style="font-size:15px;margin:0 0 8px">밑면의 변이 하나 늘 때마다 모서리는 층마다 하나씩, 모두 3개 늘어요.</p>
     <div class="trio">${[3,4,5].map(n=>`<div class="figbox"><canvas data-pe="${n}" style="height:190px"></canvas><div class="figcap">${kn(n)}각기둥 · 모서리 <span class="rm" data-pcap="${n}"></span></div></div>`).join('')}</div>`));
  wireFolds(body,'types');
  $$('canvas[data-k]',body).forEach(cv=>figure(cv,{visual:true,mesh:TYPE[cv.dataset.k].mk(5),pitch:0.34,pad:0.40}));
  $$('canvas[data-tf]',body).forEach(cv=>{const k=cv.dataset.tf,I=floorFig(cv,TYPE[k].mk(5),'v');$(`[data-tcap="${k}"]`,body).innerHTML=floorCap(I,'v')});
  $$('canvas[data-pe]',body).forEach(cv=>{const n=+cv.dataset.pe,I=floorFig(cv,TYPE.prism.mk(n),'e');$(`[data-pcap="${n}"]`,body).innerHTML=I.G.e.map((g,i)=>`<span style="color:${GC[i]};font-weight:700">${g.ids.length}</span>`).join(' + ')+' = '+3*n});
  // 각뿔대 만들기 3단계 그림
  const P4=regPoly(4,1.25,Math.PI/4),H=1.9,k=0.5;
  const pyr=pyramid(P4,H),fr=frustum(P4,1-k,H*k),top=pyramid(P4.map(p=>[p[0]*(1-k),p[1]*(1-k)]),H*(1-k));
  const plane=(ctx,vw)=>{const R0=1.25*(1-k)*1.6,z=H*k;const Q=[[-R0,-R0,z],[R0,-R0,z],[R0,R0,z],[-R0,R0,z]].map(p=>vw.proj(p));ctx.beginPath();Q.forEach((p,j)=>j?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fillStyle='rgba(42,77,158,.15)';ctx.fill();ctx.strokeStyle='rgba(42,77,158,.7)';ctx.lineWidth=1.6;ctx.stroke()};
  const c1=new Viewer($('#cCut1',body),{interactive:false,yaw:-0.5,pitch:0.3,pad:0.34,after:plane});c1.setScene([{mesh:pyr}],{center:[0,0,H*0.55],R:1.75});
  const c2=new Viewer($('#cCut2',body),{interactive:false,yaw:-0.5,pitch:0.3,pad:0.34,after:(ctx,vw)=>{ktext(ctx,'작은 각뿔',vw.w*0.78,vw.h*0.16,{bold:true,size:15,color:'#8a6300'});ktext(ctx,'각뿔대',vw.w*0.8,vw.h*0.72,{bold:true,size:15,color:'#2a4d9e'})}});
  c2.setScene([{mesh:fr},{mesh:top,off:[0,0,H*k+0.75],st:{tint:[255,240,190]}}],{center:[0,0,H*0.7],R:2.0});
  const c3=new Viewer($('#cCut3',body),{interactive:false,yaw:-0.5,pitch:0.3,pad:0.34,after:(ctx,vw)=>{ktext(ctx,'두 밑면은 평행, 크기는 달라요',vw.w/2,vw.h-14,{size:13,color:'#5a6377'})}});
  c3.setScene([{mesh:fr}],{center:[0,0,H*0.35],R:1.6});
};
CONCEPT.area=body=>{
  body.innerHTML=foldPanel('기둥의 겉넓이',`<p class="lead">입체도형의 겉면 전체의 넓이를 <b class="mark">겉넓이</b>라고 해요. ${T('전개도')}의 넓이와 같아요.</p>
   <div class="box"><p class="formula">(기둥의 겉넓이) = (${T('밑넓이')}) × 2 + (${T('옆넓이')})</p></div>`,
   fold(1,'옆면을 펼치면 직사각형','가로는 밑면의 둘레, 세로는 높이',`<div class="concept-grid">
     <div class="figbox"><canvas id="cNet" style="height:300px"></canvas><div class="figcap">직육면체의 전개도</div></div>
     <div><ul class="defs"><li><b>가로</b><span>밑면의 ${T('둘레')}</span></li><li><b>세로</b><span>기둥의 높이</span></li></ul>
      <p class="formula" style="margin-top:12px">(옆넓이) = (밑면의 둘레) × (높이)</p></div></div>`,true)+
   fold(2,'원기둥이라면','밑면이 원일 때 쓰는 식',`<div class="concept-grid" style="margin-bottom:14px"><div class="figbox"><canvas id="cCyl" style="height:240px"></canvas><div class="figcap">반지름 <span class="math">r</span>, 높이 <span class="math">h</span>인 원기둥</div></div>
       <div class="figbox"><canvas id="cCylNet" style="height:240px"></canvas><div class="figcap">원기둥의 전개도 · 옆면은 직사각형</div></div></div><ul class="defs"><li><b>밑넓이</b><span>${T('원의 넓이')}: <span class="rm">π</span><span class="math">r</span><sup class="rm">2</sup></span></li>
       <li><b>밑면 둘레</b><span>${T('원의 둘레')}: <span class="rm">2π</span><span class="math">r</span></span></li></ul>
      <p style="margin-bottom:0">반지름이 <span class="math">r</span>, 높이가 <span class="math">h</span>이면 겉넓이는 <span class="rm">2π</span><span class="math">r</span><sup class="rm">2</sup> + <span class="rm">2π</span><i class="math">rh</i></p>`));
  wireFolds(body,'area');
  unfoldViewer($('#cNet'),{shape:UNF.box,t:1,labels:true});
  figure($('#cCyl',body),{visual:true,mesh:prism(regPoly(64,1.4),2.2,true),yaw:0,pitch:0.34,pad:0.33,after:(ctx,v)=>cylLabels(ctx,v,1.4,2.2,'r','h')});
  unfoldViewer($('#cCylNet',body),{shape:Object.assign({},UNF.cyl,{perimLabel:'가로 = 밑면의 둘레 = 2πr',hLabel:'h',inside:true,hItalic:true}),t:1,labels:true,pad:0.56});
};

/* ───────── 연동: 입체도형 탐구 ───────── */
const LAB_SRC='labs/polyhedron-lab.html';
const LAB_ACTS={1:{t:'활동 1 · 다면체일까?',d:'예시와 비예시 살펴보기 → 맞혀 보기 → 다면체의 뜻 만들기 → 도형 20개 분류'},
  2:{t:'활동 2 · 기둥·뿔·뿔대',d:'각뿔을 평행하게/비스듬히 자르기 → 윗면 크기 바꾸기 → 네 칸 분류(18개)'},
  3:{t:'활동 3 · 세어 보기',d:'도형 6개의 이름 짓기 → 면·모서리·꼭짓점 세기 → 결과 표'}};
function labCards(acts){
  const sec=el(`<div class="lab-acts">${acts.map(n=>`<button type="button" class="lab-act" data-act="${n}"><em>${LAB_ACTS[n].t.split(' · ')[0]}</em><b>${LAB_ACTS[n].t.split(' · ')[1]}</b><span>${LAB_ACTS[n].d}</span></button>`).join('')}</div>`);
  $$('.lab-act',sec).forEach(b=>b.onclick=()=>openLab(+b.dataset.act));return sec}
function openLab(n){const ov=$('#labov'),fr=$('#labFrame');fr.src=LAB_SRC+'#act'+n;ov.hidden=false;document.body.classList.add('locked');$('#labClose').focus()}
function closeLab(){$('#labov').hidden=true;document.body.classList.remove('locked')}
$('#labClose').onclick=closeLab;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#labov').hidden)closeLab()});

/* ───────── 몇 층 건물? 층으로 나누어 세기 ───────── */
function floorInfo(m){
  const zs=m.V.map(v=>v[2]).sort((a,b)=>a-b),lv=[];zs.forEach(z=>{if(!lv.length||z-lv[lv.length-1]>1e-4)lv.push(z)});
  const fi=m.V.map(v=>lv.findIndex(l=>Math.abs(l-v[2])<=1e-4));const top=lv.length-1;
  const G={v:[],e:[],f:[]};
  const add=(kind,key,label,z,id,floors)=>{let g=G[kind].find(g=>g.key===key);if(!g){g={key,label,z,floors,ids:[]};G[kind].push(g)}g.ids.push(id)};
  m.V.forEach((v,i)=>add('v','v'+fi[i],`${fi[i]+1}층`,lv[fi[i]],i,[fi[i]]));
  m.E.forEach(e=>{const a=fi[e.a],b=fi[e.b];if(a===b)add('e','in'+a,`${a+1}층 안`,lv[a],e.k,[a]);
    else{const lo=Math.min(a,b),hi=Math.max(a,b);add('e','bt'+lo+'-'+hi,`${lo+1}층과 ${hi+1}층 사이`,(lv[lo]+lv[hi])/2,e.k,[lo,hi])}});
  m.F.forEach((f,i)=>{const fs=f.map(k=>fi[k]),lo=Math.min(...fs),hi=Math.max(...fs);
    if(lo===hi)add('f','fl'+lo,lo===top?'지붕':lo===0?'바닥':`${lo+1}층 바닥`,lv[lo]+(lo===top?1e-3:-1e-3),i,[lo]);
    else add('f','w'+lo+'-'+hi,'벽',(lv[lo]+lv[hi])/2,i,range(hi-lo+1).map(q=>lo+q))});
  const walls=G.f.filter(g=>g.key[0]==='w');if(walls.length>1)walls.forEach(g=>{g.label=`벽 (${g.floors[0]+1}~${g.floors[g.floors.length-1]+1}층)`});
  ['v','e','f'].forEach(k=>G[k].sort((a,b)=>b.z-a.z));
  return{lv,fi,G,n:lv.length}}
const KIND_NM={v:'꼭짓점',e:'모서리',f:'면'};
const DIGIT_JONG={'0':21,'1':8,'2':0,'3':16,'4':0,'5':0,'6':1,'7':8,'8':8,'9':0};
function jong(w){const ch=String(w).slice(-1);if(ch in DIGIT_JONG)return DIGIT_JONG[ch];const c=ch.charCodeAt(0)-0xAC00;return(c>=0&&c<11172)?c%28:0}
function josa(w,a,b){return w+(jong(w)?a:b)}
function josaRo(w){const j=jong(w);return w+((j&&j!==8)?'으로':'로')}
const KIND_TIP={v:'같은 높이에 있는 꼭짓점끼리 한 층이에요.',e:'층 안 모서리는 바닥 둘레, 층 사이 모서리는 층과 층을 잇는 기둥이나 계단이에요.',f:'지붕과 바닥, 그리고 옆을 둘러싼 벽으로 나누어 세요.'};
const DONE_COL={v:'#7d9fe0',e:'rgba(125,159,224,.75)',f:'#d7e3fb'};
function floorActivity(host,keys,opt={}){
  host.innerHTML=`<div class="explore"><div class="stage"><canvas id="flCv" aria-label="층으로 나누어 셀 입체도형"></canvas><span class="hint">끌어서 돌리고, 눌러서 표시해요</span></div>
    <div class="ctrl">
      <div><span class="cap">입체도형</span><div class="chips" id="flShapes">${keys.map((k,i)=>`<button type="button" class="chip ${i===0?'on':''}" data-k="${k}">${SOLIDS[k].name}${['oct','ico','dod'].includes(k)?' <small>도전</small>':''}</button>`).join('')}</div></div>
      <ol class="flsteps" id="flSteps"></ol>
      <div class="fltask" id="flTask"></div>
      <div id="flBody"></div>
      <div class="fleq" id="flEq"></div>
      <div class="flSpread"><button type="button" class="btn ghost" id="flGap" aria-pressed="false">층별로 떼어 보기</button><small id="flGapNote"></small></div>
    </div></div>`;
  const PH=['floors','v','e','f','done'];
  const S={key:keys[0],base:null,info:null,ph:'floors',gi:0,found:{v:new Set(),e:new Set(),f:new Set()},doneG:{v:[],e:[],f:[]},gap:0,showFloors:false,msg:''};
  const v=new Viewer($('#flCv',host),{pad:0.34,yaw:-0.5,pitch:0.32,draw:(ctx,vw)=>drawAll(ctx,vw)});
  /* 층별로 떼어 보기: 층 사이를 같은 간격으로 크게 벌림 (gap 0→1 애니메이션) */
  const spD=()=>{const I=S.info,R=S.base.R;return I.n<2?0:Math.min(1.5*R,Math.max(1.2*R,2.6*R/(I.n-1)))};
  const lvZ=f=>{const I=S.info;return(1-S.gap)*I.lv[f]+S.gap*(I.lv[0]+f*spD())};
  const disp=()=>{const I=S.info;const V=S.base.V.map((p,i)=>[p[0],p[1],p[2]-I.lv[I.fi[i]]+lvZ(I.fi[i])]);return Object.assign({},S.base,{V})};
  const setScene=()=>{const m=disp(),I=S.info;const zmin=I.lv[0],zmax=Math.max(I.lv[I.n-1],I.lv[0]+(I.n-1)*spD());v.setScene([{mesh:m}],{center:[0,0,(zmax+zmin)/2],R:Math.max(S.base.R,(zmax-zmin)/2+0.2)*1.08});v.marks={f:new Set(),e:new Set(),v:new Set()};v.dirty=true};
  let spAnim=null;function spreadTo(t){const t0=S.gap,st=performance.now(),ms=reduced?1:480;cancelAnimationFrame(spAnim);
    const step=now=>{const k=Math.min(1,(now-st)/ms),e=k*k*(3-2*k);S.gap=t0+(t-t0)*e;setScene();if(k<1)spAnim=requestAnimationFrame(step)};spAnim=requestAnimationFrame(step);
    if(t>0&&v.pitch<0.45)v.flyTo(v.yaw,0.5,480);syncSpread()}
  function syncSpread(){const b=$('#flGap',host),on=S.spread;b.setAttribute('aria-pressed',on);b.classList.toggle('on',on);b.textContent=on?'원래 모양으로':'층별로 떼어 보기';
    b.disabled=S.ph==='f';$('#flGapNote',host).textContent=S.ph==='f'?'면은 원래 모양에서 세요.':on?'층 사이를 같은 간격으로 벌렸어요. 점선은 층과 층을 잇는 모서리예요.':''}
  const groupOfId=(kind,id)=>S.info.G[kind].findIndex(g=>g.ids.includes(id));
  v.vcol=i=>{if(S.ph==='floors')return null;if(S.found.v.has(i))return S.ph==='v'&&groupOfId('v',i)===S.gi?HI:DONE_COL.v;return null};
  v.ecol=k=>{if(S.found.e.has(k))return S.ph==='e'&&groupOfId('e',k)===S.gi?'rgba(255,210,40,.95)':DONE_COL.e;return null};
  v.fcol=i=>{if(S.found.f.has(i))return S.ph==='f'&&groupOfId('f',i)===S.gi?HI:DONE_COL.f;return null};
  v.onHit=(kind,id)=>{if(kind!==S.ph)return;const G=S.info.G[kind],g=G[S.gi];const gi=groupOfId(kind,id);
    if(gi===S.gi){toggle(S.found[kind],id);S.msg='';const n=g.ids.filter(x=>S.found[kind].has(x)).length;
      if(n===g.ids.length){S.doneG[kind].push(g.ids.length);S.msg=`<span class="ok">${g.label} ${KIND_NM[kind]} ${g.ids.length}개!</span>`;S.gi++;
        if(S.gi>=G.length){S.msg=`<span class="ok">${josa(KIND_NM[kind],'을','를')} 모두 셌어요.</span>`}render()}else render()}
    else if(S.doneG[kind].length>gi)S.msg='이미 센 층이에요.';
    else S.msg=`그건 <b>${G[gi].label}</b>의 ${KIND_NM[kind]}이에요. 지금은 <b>${g.label}</b>의 ${josa(KIND_NM[kind],'을','를')} 세요.`;
    if(gi!==S.gi)renderMsg()};
  function drawAll(ctx,vw){
    if(!S.info||!vw.scene.length)return;const m=vw.scene[0].mesh;const g=S.gap*0.45;const I=S.info;
    const act=S.ph!=='floors'&&S.ph!=='done'&&I.G[S.ph][S.gi]?I.G[S.ph][S.gi].floors:[];
    const plates=I.lv.map((z,f)=>{const ids=I.G.v.find(q=>q.key==='v'+f).ids;let cx=0,cy=0;ids.forEach(i=>{cx+=S.base.V[i][0];cy+=S.base.V[i][1]});cx/=ids.length;cy/=ids.length;
      const r=Math.max(0.28,...ids.map(i=>Math.hypot(S.base.V[i][0]-cx,S.base.V[i][1]-cy)))*1.18+0.18;
      const pts=range(40).map(q=>vw.proj([cx+r*Math.cos(TAU*q/40),cy+r*Math.sin(TAU*q/40),lvZ(f)]));return{f,pts}});
    const exploded=S.gap>0.02;
    if(S.showFloors||exploded)plates.forEach(({f,pts})=>{const on=act.includes(f);ctx.beginPath();pts.forEach((p,j)=>j?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();
      ctx.fillStyle=on?'rgba(255,226,102,.45)':'rgba(42,77,158,.07)';ctx.fill();ctx.setLineDash([5,4]);ctx.strokeStyle=on?'rgba(200,150,0,.8)':'rgba(42,77,158,.35)';ctx.lineWidth=1.4;ctx.stroke();ctx.setLineDash([])});
    if(exploded)drawExploded(ctx,vw,m,S.gap);else vw.drawMesh(m);
    if(S.showFloors||exploded)plates.forEach(({f,pts})=>{const L=pts.reduce((a,p)=>p[0]<a[0]?p:a,pts[0]);ktext(ctx,`${f+1}층`,L[0]-8,L[1],{align:'right',bold:true,size:16,color:act.includes(f)?'#8a6300':'#2a4d9e'})});
  }
  /* 떼어 본 모양: 면은 옅게, 층 안 모서리는 굵게, 층 사이 모서리는 점선, 꼭짓점은 모두 보이게 */
  function drawExploded(ctx,vw,m,t){const I=S.info,P=m.V.map(p=>vw.proj(p)),fa=Math.max(0,0.55*(1-t*1.6));
    if(fa>0){ctx.globalAlpha=fa;vw.drawMesh(m);ctx.globalAlpha=1}
    const same=e=>I.fi[e.a]===I.fi[e.b];
    m.E.forEach(e=>{if(same(e))return;const A=P[e.a],B=P[e.b],c=v.ecol(e.k);ctx.beginPath();ctx.moveTo(A[0],A[1]);ctx.lineTo(B[0],B[1]);
      if(c){ctx.strokeStyle=c;ctx.lineWidth=5;ctx.setLineDash([])}else{ctx.strokeStyle='rgba(29,38,64,.45)';ctx.lineWidth=1.6;ctx.setLineDash([6,5])}ctx.stroke();ctx.setLineDash([])});
    m.E.forEach(e=>{if(!same(e))return;const A=P[e.a],B=P[e.b],c=v.ecol(e.k);ctx.beginPath();ctx.moveTo(A[0],A[1]);ctx.lineTo(B[0],B[1]);ctx.strokeStyle=c||'#1d2640';ctx.lineWidth=c?5:2.4;ctx.stroke()});
    P.forEach((p,i)=>{const c=v.vcol(i);ctx.beginPath();ctx.arc(p[0],p[1],c?8.5:6,0,TAU);ctx.fillStyle=c||'#1d2640';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#fff';ctx.stroke()})}
  function eqLine(kind){const G=S.info.G[kind];const parts=G.map((g,i)=>i<S.doneG[kind].length?S.doneG[kind][i]:'?');const done=S.doneG[kind].length===G.length;
    return `<div class="${kind===S.ph?'cur':''}"><b>${KIND_NM[kind]}</b> = <span class="rm">${parts.join(' + ')}${done?' = '+parts.reduce((a,b)=>a+b,0):''}</span></div>`}
  function renderMsg(){const mb=$('#flMsg',host);if(mb)mb.innerHTML=S.msg}
  function render(){
    v.mode=S.ph==='floors'?'v':S.ph==='done'?null:S.ph;v.dirty=true;
    if(S.ph==='f'&&S.spread){S.spread=false;spreadTo(0)}syncSpread();
    const idx=PH.indexOf(S.ph);
    $('#flSteps',host).innerHTML=['몇 층?','꼭짓점','모서리','면'].map((t,i)=>`<li class="${i<idx?'done':i===idx?'on':''}">${t}</li>`).join('');
    const I=S.info,body=$('#flBody',host),task=$('#flTask',host);
    if(S.ph==='floors'){task.innerHTML='이 입체도형은 <b>몇 층 건물</b>인가요?<small>같은 높이에 있는 꼭짓점끼리 한 층이에요. 돌려서 옆에서 보면 잘 보여요.</small>';
      body.innerHTML=`<div class="choices">${[2,3,4,5].map(n=>`<button type="button" data-n="${n}">${n}층</button>`).join('')}</div><div id="flMsg" class="flmsg">${S.msg}</div>`;
      $$('button',body).forEach(b=>b.onclick=()=>{if(+b.dataset.n===I.n){S.showFloors=true;S.ph='v';S.gi=0;S.msg=`<span class="ok">맞아요! ${I.n}층 건물이에요. 아래부터 1층, 2층…</span>`;render()}else{b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),400);S.msg='옆에서 보이게 돌려 보세요. 꼭짓점이 몇 가지 높이에 있나요?';renderMsg()}})}
    else if(S.ph==='done'){task.innerHTML=`<b>${SOLIDS[S.key].name}</b>의 꼭짓점, 모서리, 면을 모두 셌어요!`;if(opt.onDone&&!S.reported){S.reported=true;opt.onDone(S.key)}
      const F=I.G.f.reduce((a,g)=>a+g.ids.length,0);let name='';
      if(I.n===2){const c=I.G.v.map(g=>g.ids.length);const rad=f=>{const ids=I.G.v.find(q=>q.key==='v'+f).ids;return Math.max(...ids.map(i=>Math.hypot(S.base.V[i][0],S.base.V[i][1])))};
        name=c[0]===1?'2층 건물인데 꼭대기 층이 점 하나 → <b>뿔</b>':Math.abs(rad(0)-rad(1))<1e-3?'2층 건물이고 두 층의 크기가 같아요 → <b>기둥</b>':'2층 건물이고 위층이 더 작아요 → <b>뿔대</b>'}
      body.innerHTML=`<div class="feedback ok">면이 ${F}개이니 <b>${kn(F)}면체</b>예요.${name?'<br>'+name:''}</div><div class="next-row" style="justify-content:flex-start"><button type="button" class="btn" id="flAgain">다시 세기</button><button type="button" class="btn primary" id="flNext">다른 도형 세기 →</button></div>`;
      $('#flAgain',host).onclick=()=>load(S.key);
      $('#flNext',host).onclick=()=>{const i=keys.indexOf(S.key);pickShape(keys[(i+1)%keys.length])}}
    else{const G=I.G[S.ph];
      if(S.gi>=G.length){task.innerHTML=`<b>${josa(KIND_NM[S.ph],'을','를')}</b> 모두 셌어요.`;const nx=PH[idx+1];
        body.innerHTML=`<div id="flMsg" class="flmsg">${S.msg}</div><button type="button" class="btn primary" id="flGo">${nx==='done'?'결과 보기':KIND_NM[nx]+' 세러 가기'} →</button>`;
        $('#flGo',host).onclick=()=>{S.ph=nx;S.gi=0;S.msg='';render()}}
      else{const g=G[S.gi];const n=g.ids.filter(x=>S.found[S.ph].has(x)).length;
        task.innerHTML=`<b class="hl">${g.label}</b>의 ${josa(KIND_NM[S.ph],'을','를')} 모두 눌러 보세요.<small>${KIND_TIP[S.ph]}</small>`;
        body.innerHTML=`<div class="counter">찾은 개수: <b>${n}</b>개</div><div id="flMsg" class="flmsg">${S.msg}</div>`}}
    $('#flEq',host).innerHTML=['v','e','f'].filter(k=>PH.indexOf(k)<=idx).map(eqLine).join('');
  }
  function load(k){S.key=k;S.reported=false;S.base=SOLIDS[k].mk();S.info=floorInfo(S.base);S.ph='floors';S.gi=0;S.found={v:new Set(),e:new Set(),f:new Set()};S.doneG={v:[],e:[],f:[]};S.showFloors=false;S.msg='';S.spread=false;S.gap=0;
    v.userMoved=false;v.yaw=-0.5;v.pitch=k==='dod'||k==='ico'?0.22:0.3;setScene();render()}
  function pickShape(k){$$('#flShapes .chip',host).forEach(x=>x.classList.toggle('on',x.dataset.k===k));load(k)}
  $$('#flShapes .chip',host).forEach(b=>b.onclick=()=>pickShape(b.dataset.k));
  $('#flGap',host).onclick=()=>{S.spread=!S.spread;spreadTo(S.spread?1:0)};
  load(keys[0]);
}


/* ───────── 면의 모양 찾기 (1단계: 어떤 다각형으로 이루어졌나) ───────── */
const v3={sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len:a=>Math.hypot(a[0],a[1],a[2])};
function face2D(m,fi){const P=m.F[fi].map(i=>m.V[i]),n=m.N[fi];const u0=v3.sub(P[1],P[0]),ul=v3.len(u0),u=u0.map(x=>x/ul),w=v3.cross(n,u);
  return P.map(p=>{const d=v3.sub(p,P[0]);return[v3.dot(d,u),v3.dot(d,w)]})}
function polyInfo(pts){const n=pts.length,L=[],A=[],D=[];
  for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n];L.push(Math.hypot(b[0]-a[0],b[1]-a[1]));D.push([b[0]-a[0],b[1]-a[1]])}
  for(let i=0;i<n;i++){const p=D[(i+n-1)%n],q=D[i];const ang=Math.PI-Math.acos(Math.max(-1,Math.min(1,(p[0]*q[0]+p[1]*q[1])/(Math.hypot(...p)*Math.hypot(...q)))));A.push(ang)}
  const mx=Math.max(...L),tol=1e-3*mx,eq=(x,y)=>Math.abs(x-y)<tol,eqL=L.every(x=>eq(x,L[0])),eqA=A.every(a=>Math.abs(a-A[0])<1e-3);
  const par=(i,j)=>{const a=D[i],b=D[j];return Math.abs(a[0]*b[1]-a[1]*b[0])<1e-3*Math.hypot(...a)*Math.hypot(...b)};
  const right=A.some(a=>Math.abs(a-Math.PI/2)<1e-3),allRight=A.every(a=>Math.abs(a-Math.PI/2)<1e-3);
  return{n,L,A,eqL,eqA,right,allRight,iso:n===3&&(eq(L[0],L[1])||eq(L[1],L[2])||eq(L[0],L[2])),p02:n===4&&par(0,2),p13:n===4&&par(1,3)}}
const SHAPE_NAMES=['정삼각형','이등변삼각형','직각삼각형','정사각형','직사각형','평행사변형','사다리꼴','정오각형','오각형','정육각형','육각형'];
function shapeTrue(name,I){switch(name){
  case'정삼각형':return I.n===3&&I.eqL;case'이등변삼각형':return I.n===3&&I.iso;case'직각삼각형':return I.n===3&&I.right;
  case'정사각형':return I.n===4&&I.allRight&&I.eqL;case'직사각형':return I.n===4&&I.allRight;case'평행사변형':return I.n===4&&I.p02&&I.p13;
  case'사다리꼴':return I.n===4&&(I.p02||I.p13);case'정오각형':return I.n===5&&I.eqL&&I.eqA;case'오각형':return I.n===5;
  case'정육각형':return I.n===6&&I.eqL&&I.eqA;case'육각형':return I.n===6}return false}
function shapeName(I){const order={3:['정삼각형','직각삼각형','이등변삼각형'],4:['정사각형','직사각형','평행사변형','사다리꼴'],5:['정오각형','오각형'],6:['정육각형','육각형']}[I.n]||[];
  return order.find(nm=>shapeTrue(nm,I))||({3:'삼각형',4:'사각형'}[I.n]||kn(I.n)+'각형')}
function shapeChoices(ans,I,r){const fam={3:['정삼각형','이등변삼각형','직각삼각형'],4:['정사각형','직사각형','평행사변형','사다리꼴'],5:['정오각형','오각형'],6:['정육각형','육각형']};
  const same=shuffle(r,(fam[I.n]||[]).filter(nm=>nm!==ans&&!shapeTrue(nm,I)));
  const other=shuffle(r,SHAPE_NAMES.filter(nm=>!shapeTrue(nm,I)&&!(fam[I.n]||[]).includes(nm)&&(nm.startsWith('정')||nm==='사다리꼴'||nm==='직사각형')));
  const pick3=[...same.slice(0,2),...other].slice(0,3);return shuffle(r,[ans,...pick3])}
const SHAPE_HINT={3:'변이 3개예요. 세 변의 길이를 비교해 보세요. 모두 같으면 정삼각형, 두 변만 같으면 이등변삼각형이에요.',
  4:'변이 4개예요. 네 각이 모두 직각인지, 마주 보는 변이 평행한지 살펴보세요.',5:'변이 5개예요. 변의 길이가 모두 같은지 보세요.',6:'변이 6개예요. 변의 길이가 모두 같은지 보세요.'};
const SOLID_KIND={cube:'cube',p3:'prism',p5:'prism',p6:'prism',y4:'pyramid',y6:'pyramid',f4:'frustum',f5:'frustum',oct:'regular',ico:'regular',dod:'regular'};
function shapeIcon(pts,size=46,col='#fff6c7'){const cv=document.createElement('canvas');const d=window.devicePixelRatio||1;cv.width=size*d;cv.height=size*d;cv.style.width=size+'px';cv.style.height=size+'px';
  const c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);let mnx=1e9,mny=1e9,mxx=-1e9,mxy=-1e9;pts.forEach(([x,y])=>{mnx=Math.min(mnx,x);mny=Math.min(mny,y);mxx=Math.max(mxx,x);mxy=Math.max(mxy,y)});
  const sc=(size-8)/Math.max(mxx-mnx,mxy-mny),ox=(size-(mxx-mnx)*sc)/2,oy=(size-(mxy-mny)*sc)/2;c.beginPath();pts.forEach(([x,y],i)=>{const X=ox+(x-mnx)*sc,Y=size-(oy+(y-mny)*sc);i?c.lineTo(X,Y):c.moveTo(X,Y)});c.closePath();
  c.fillStyle=col;c.fill();c.lineWidth=2;c.lineJoin='round';c.strokeStyle='#151a28';c.stroke();return cv}
function faceOnAngles(n,curYaw){const r=Math.hypot(n[0],n[1]);return{yaw:r<1e-6?curYaw:Math.atan2(-n[0],-n[1]),pitch:Math.atan2(n[2],r)}}
function faceActivity(host,keys,opt={}){
  host.innerHTML=`<div class="explore"><div class="stage"><canvas class="faCv" aria-label="면의 모양을 찾을 입체도형"></canvas><span class="hint">끌어서 돌리고, 면을 눌러요</span></div>
    <div class="ctrl">
      <div><span class="cap">입체도형</span><div class="chips faShapes">${keys.map((k,i)=>`<button type="button" class="chip ${i===0?'on':''}" data-k="${k}">${SOLIDS[k].name}${['oct','ico','dod'].includes(k)?' <small>도전</small>':''}</button>`).join('')}</div></div>
      <div class="fltask faTask"></div>
      <div class="faBody"></div>
      <div class="falist" aria-label="면 목록"></div>
    </div></div>`;
  const S={key:keys[0],m:null,info:[],groups:{},order:[],found:new Set(),cur:null,sel:null,ph:'pick',msg:'',tries:0};
  const v=new Viewer($('.faCv',host),{pad:0.36,yaw:-0.5,pitch:0.32,draw:(ctx,vw)=>{if(!S.m)return;vw.drawMesh(S.m);
    if(S.ph==='ask'&&S.sel!=null&&S.tries>0){const P=S.m.F[S.sel].map(i=>vw.proj(S.m.V[i]));P.forEach((p,i)=>{ctx.beginPath();ctx.arc(p[0],p[1],11,0,TAU);ctx.fillStyle='#1d2640';ctx.fill();ktext(ctx,String(i+1),p[0],p[1]+1,{size:12,bold:true,color:'#fff',halo:false})})}}});
  v.mode='f';
  const colorOf=nm=>FC[S.order.indexOf(nm)%5];
  v.fcol=i=>{if(i===S.sel&&S.ph==='ask')return HI;if(!S.found.has(i))return null;const nm=S.info[i].name;return nm===S.cur&&S.ph==='collect'?HI:colorOf(nm)};
  v.onHit=(kind,fi)=>{if(kind!=='f')return;
    if(S.ph==='pick'){if(S.found.has(fi)){S.msg='이미 면 목록에 넣은 면이에요. 아직 칠해지지 않은 면을 골라 보세요.';renderMsg();return}
      S.sel=fi;S.ph='ask';S.tries=0;S.msg='';const a=faceOnAngles(S.m.N[fi],v.yaw);v.flyTo(a.yaw,a.pitch);render()}
    else if(S.ph==='collect'){const nm=S.info[fi].name;
      if(S.found.has(fi)){S.msg=nm===S.cur?'이미 센 면이에요.':'이미 면 목록에 넣은 면이에요.';renderMsg();return}
      if(nm!==S.cur){S.msg=`그 면은 ${josa(S.cur,'이','가')} 아니에요. 돌려서 다른 면을 찾아보세요.`;renderMsg();return}
      S.found.add(fi);S.msg='';const g=S.groups[S.cur];const k=g.filter(x=>S.found.has(x)).length;
      if(k===g.length)finishGroup();else render()}};
  function finishGroup(){const g=S.groups[S.cur];S.msg=`<span class="ok">${S.cur} ${g.length}개를 면 목록에 넣었어요.</span>`;S.cur=null;
    if(S.found.size===S.m.F.length){S.ph='done';if(opt.onDone)opt.onDone(S.key)}else{S.ph='pick';v.flyTo(-0.5,0.32)}render()}
  function renderMsg(){const mb=$('.faMsg',host);if(mb)mb.innerHTML=S.msg}
  function listHTML(){const items=S.order.map(nm=>{const g=S.groups[nm],k=g.filter(x=>S.found.has(x)).length,done=k===g.length;
      return`<li class="${nm===S.cur?'cur':''}"><span class="ico" data-nm="${nm}"></span><b>${nm}</b><span class="rm cnt">${done?k+'개':k+'개 …'}</span></li>`}).join('');
    const total=S.found.size;return S.order.length?`<div class="cap">면 목록</div><ul>${items}</ul>`:`<div class="cap">면 목록</div><p class="muted" style="margin:0;font-size:15px">아직 비어 있어요. 면을 눌러 모양을 찾으면 여기에 쌓여요.</p>`}
  function render(){v.dirty=true;const task=$('.faTask',host),body=$('.faBody',host);
    if(S.ph==='pick'){task.innerHTML=`아직 칠해지지 않은 <b class="hl">면을 하나</b> 눌러 보세요.<small>${S.found.size?'뒤쪽이나 아래쪽에 숨은 면도 있어요. 돌려서 찾아보세요.':'누르면 그 면이 정면으로 돌아와서 실제 모양을 보여 줘요.'}</small>`;body.innerHTML=`<div class="flmsg faMsg">${S.msg}</div>`}
    else if(S.ph==='ask'){const I=S.info[S.sel],r=mulberry(S.sel*31+S.key.length*7);
      task.innerHTML=`노랗게 칠한 면이 <b>정면</b>으로 돌아왔어요. 이 면의 <b class="hl">실제 모양</b>은?<small>비스듬히 볼 때와 정면에서 볼 때 모양이 어떻게 다른지도 살펴보세요.</small>`;
      body.innerHTML=`<div class="choices faCh">${shapeChoices(I.name,I.poly,r).map(c=>`<button type="button">${c}</button>`).join('')}</div><div class="flmsg faMsg">${S.msg}</div>`;
      $$('.faCh button',body).forEach(b=>b.onclick=()=>{if(b.textContent===I.name){S.cur=I.name;if(!S.order.includes(I.name))S.order.push(I.name);S.found.add(S.sel);S.sel=null;S.ph='collect';S.msg=`<span class="ok">맞아요, ${I.name}!</span>`;
          const g=S.groups[S.cur];if(g.filter(x=>S.found.has(x)).length===g.length)finishGroup();else{v.flyTo(-0.5,0.32);render()}}
        else{S.tries++;b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),400);S.msg=`꼭짓점에 번호를 붙였어요. ${SHAPE_HINT[I.poly.n]||''}<br>${({3:[T('정삼각형'),T('이등변삼각형')],4:[T('정사각형'),T('직사각형'),T('사다리꼴')]}[I.poly.n]||[T('정다각형')]).join(' · ')}`;renderMsg();v.dirty=true}})}
    else if(S.ph==='collect'){const g=S.groups[S.cur],k=g.filter(x=>S.found.has(x)).length;
      task.innerHTML=`<b class="hl">${S.cur}</b>인 면을 모두 찾아 눌러 보세요.<small>같은 모양이면 크기가 달라도 같은 이름이에요. 찾은 개수: ${k}개</small>`;body.innerHTML=`<div class="flmsg faMsg">${S.msg}</div>`}
    else{const parts=S.order.map(nm=>`${nm} ${S.groups[nm].length}개`);const F=S.m.F.length;const kind=SOLID_KIND[S.key];
      const side=S.order.find(nm=>S.m.base&&S.groups[nm].some(fi=>!S.m.base.includes(fi)));
      const insight={prism:`옆면이 모두 ${side} → <b>각기둥</b>`,pyramid:`옆면이 모두 ${side} → <b>각뿔</b>`,frustum:`옆면이 모두 ${side} → <b>각뿔대</b>`,
        cube:'모든 면이 합동인 정사각형 → <b>정육면체</b> (사각기둥이기도 해요)',regular:`모든 면이 합동인 ${S.order[0]} → <b>정다면체</b>로 이어져요`}[kind]||'';
      task.innerHTML=`<b>${SOLIDS[S.key].name}</b>의 면 목록을 완성했어요!`;
      body.innerHTML=`<div class="feedback ok"><span class="rm">${parts.join(' + ')}</span><br>= 면 <b>${F}</b>개 → <b>${kn(F)}면체</b>${insight?'<br>'+insight:''}</div>
        <div class="next-row" style="justify-content:flex-start"><button type="button" class="btn faAgain">다시 하기</button><button type="button" class="btn primary faNext">다른 도형 →</button></div>
        <div class="dupbox"><button type="button" class="btn ghost faDup">응용 도전 · 면 목록으로 모서리 세기</button><div class="dupHost"></div></div>`;
      $('.faAgain',host).onclick=()=>load(S.key);$('.faNext',host).onclick=()=>{const i=keys.indexOf(S.key);pickShape(keys[(i+1)%keys.length])};
      $('.faDup',host).onclick=e=>{e.target.remove();dupChallenge($('.dupHost',host),S.m,S.order.map(nm=>({nm,k:S.groups[nm].length,n:S.info[S.groups[nm][0]].poly.n})),S.key)}}
    const L=$('.falist',host);L.innerHTML=listHTML();$$('.ico',L).forEach(sp=>{const nm=sp.dataset.nm,fi=S.groups[nm][0];sp.appendChild(shapeIcon(face2D(S.m,fi),40,colorOf(nm)))})}
  function load(k){S.key=k;S.m=SOLIDS[k].mk();S.info=S.m.F.map((f,i)=>{const pts=face2D(S.m,i),I=polyInfo(pts);return{pts,poly:I,name:shapeName(I)}});
    S.groups={};S.info.forEach((x,i)=>{(S.groups[x.name]=S.groups[x.name]||[]).push(i)});S.order=[];S.found=new Set();S.cur=null;S.sel=null;S.ph='pick';S.msg='';S.tries=0;
    v.anim=null;v.userMoved=false;v.yaw=-0.5;v.pitch=0.32;v.setScene([{mesh:S.m,st:{tint:[226,234,248]}}]);render()}
  function pickShape(k){$$('.faShapes .chip',host).forEach(x=>x.classList.toggle('on',x.dataset.k===k));load(k)}
  $$('.faShapes .chip',host).forEach(b=>b.onclick=()=>pickShape(b.dataset.k));
  load(keys[0]);
}

/* 응용: 면 목록에서 모서리·꼭짓점 구하기 (두 면이 모서리 하나를 함께 쓴다) */
function dupChallenge(host,m,list,key){
  const sum=list.reduce((a,x)=>a+x.n*x.k,0),E=m.E.length,Vn=m.V.length;
  const deg=m.V.map((_,i)=>m.F.filter(f=>f.includes(i)).length),uni=deg.every(d=>d===deg[0]);
  const parts=list.map(x=>`${x.nm} ${x.k}개 → <span class="rm">${x.n} × ${x.k} = ${x.n*x.k}</span>`).join('<br>');
  const steps=[{q:`면 목록에 있는 다각형의 <b>변</b>을 모두 더하면 몇 개인가요?`,type:'num',ans:sum,suffix:'개',hint:parts,ok:`변을 모두 더하면 ${sum}개`},
    {q:`모서리 하나에는 면 <b>두 개</b>가 붙어 있어요. 그래서 변을 셀 때 모서리마다 두 번씩 셌어요. 모서리는 몇 개인가요?`,type:'num',ans:E,suffix:'개',hint:`(변의 합) ÷ 2 = ${sum} ÷ 2`,ok:`${sum} ÷ 2 = ${E}`}];
  if(uni)steps.push({q:`꼭짓점 하나에는 면이 <b>${deg[0]}개</b>씩 모여요. 다각형의 꼭짓점을 모두 더하면 ${sum}개예요. 꼭짓점은 몇 개인가요?`,type:'num',ans:Vn,suffix:'개',hint:`${sum} ÷ ${deg[0]}`,ok:`${sum} ÷ ${deg[0]} = ${Vn}`});
  renderProblem(host,{title:'면 목록만 보고 모서리'+(uni?'와 꼭짓점':'')+'의 개수를 구해 보세요.',fig:null,steps},{mode:'steps',onDone:({good,box})=>{
    box.insertAdjacentHTML('afterbegin',`<span style="flex-basis:100%">${uni?'층으로 나누어 센 결과와 같은지 확인해 보세요.':'각뿔은 꼭대기 꼭짓점에만 면이 많이 모여서, 꼭짓점은 층으로 세는 편이 쉬워요.'}</span>`);if(good)award(3,'dup:'+key)}});
}

/* ───────── 면은 몇 개까지 줄일 수 있을까? ───────── */
function reduceActivity(host,onDone){
  host.innerHTML=`<div class="explore"><div class="stage"><canvas class="rdCv" aria-label="면의 개수를 줄여 보는 그림"></canvas><span class="hint">끌어서 돌려 보세요</span></div>
    <div class="ctrl"><div><span class="cap">면을 몇 개 이어 붙일까요?</span><div class="seg rdSeg"><button type="button" data-n="2">면 2개</button><button type="button" data-n="3">면 3개</button><button type="button" data-n="4">면 4개</button></div></div>
      <div class="feedback info rdTxt"></div><p class="muted" style="margin:0;font-size:15px">진한 색은 면의 <b>안쪽</b>이에요. 안쪽이 보인다는 건 어딘가 뚫려 있다는 뜻이에요.</p></div></div>`;
  const P=regPoly(3,1.2),H=1.75;const base=pyramid(P,H);const V=base.V,cen=base.c;
  const S={n:3,th:0,target:0,reported:false};
  const TXT={2:'면 2개는 책처럼 펼쳐질 뿐이에요. 안쪽 공간을 둘러싸지 못해요.',3:'면 3개를 이어 붙이면 아래가 뚫린 텐트가 돼요. 아래에서 올려다보면 속(진한 색)이 다 보여요. 아직 다면체가 아니에요.',
    4:'아래 면을 붙이니 빈틈없이 막혔어요! 면이 4개인 <b>사면체(삼각뿔)</b>가 가장 적은 면으로 만들 수 있는 다면체예요. 그래서 면이 3개인 다면체는 없어요.'};
  const rotBase=p=>{const a=V[0],ax=v3.sub(V[1],a),al=v3.len(ax),u=ax.map(x=>x/al);const d=v3.sub(p,a),k=v3.dot(d,u),par=u.map(x=>x*k),perp=v3.sub(d,par),f=Math.PI-S.th,c=Math.cos(f),s=Math.sin(f),cr=v3.cross(u,perp);
    return[a[0]+par[0]+perp[0]*c-cr[0]*s,a[1]+par[1]+perp[1]*c-cr[1]*s,a[2]+par[2]+perp[2]*c-cr[2]*s]};
  const poly=(ctx,P2,fill,stroke,dash)=>{ctx.beginPath();P2.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.setLineDash(dash||[]);ctx.lineJoin='round';ctx.lineWidth=dash?1.6:2.4;ctx.strokeStyle=stroke;ctx.stroke();ctx.setLineDash([])}};
  const v=new Viewer($('.rdCv',host),{pad:0.36,yaw:-0.5,pitch:-0.62,draw:(ctx,vw)=>{
    const sides=[[0,1,3],[1,2,3],[2,0,3]],polys=sides.slice(0,S.n===2?2:3).map(f=>f.map(i=>V[i]));
    if(S.n<4)poly(ctx,[V[0],V[1],V[2]].map(p=>vw.proj(p)),null,'#7a86a3',[6,5]);
    if(S.n===2)poly(ctx,[V[2],V[0],V[3]].map(p=>vw.proj(p)),null,'#7a86a3',[6,5]);
    if(S.n===4)polys.push([V[0],V[1],rotBase(V[2])]);
    const items=polys.map(pts=>{const Pp=pts.map(p=>vw.proj(p));let n=v3.cross(v3.sub(pts[1],pts[0]),v3.sub(pts[2],pts[0]));const c=pts.reduce((q,p)=>[q[0]+p[0]/3,q[1]+p[1]/3,q[2]+p[2]/3],[0,0,0]);
      if(v3.dot(n,v3.sub(c,cen))<0)n=n.map(x=>-x);const L=v3.len(n);n=n.map(x=>x/L);return{Pp,out:vw.facing(n)>0,d:Pp.reduce((a,p)=>a+p[2],0)/3}}).sort((a,b)=>a.d-b.d);
    items.forEach(({Pp,out})=>poly(ctx,Pp,out?'rgba(219,230,250,.97)':'rgba(112,136,190,.97)','#151a28'));
    if(S.n===3){const C=vw.proj([cen[0],cen[1],0]);chip(ctx,'뚫린 곳',C[0],C[1],{bg:'#fff6c7',border:'#b88a00',size:15})}
    if(S.n===4&&S.th>3.1)chip(ctx,'빈틈없이 막혔어요 → 사면체',vw.w/2,26,{bg:'#e5f4ea',border:'#2b7a4b',color:'#2b7a4b',size:15})}});
  v.setScene([{mesh:base}],{R:1.5,center:[cen[0],cen[1],H*0.32]});
  v.tick=()=>{if(S.n===4&&Math.abs(S.th-S.target)>0.002){S.th+=Math.sign(S.target-S.th)*Math.min(Math.abs(S.target-S.th),reduced?9:0.04);v.dirty=true;if(S.th>3.1&&!S.reported){S.reported=true;onDone&&onDone()}}};
  const set=n=>{S.n=n;$$('.rdSeg button',host).forEach(b=>b.classList.toggle('on',+b.dataset.n===n));$('.rdTxt',host).innerHTML=TXT[n];if(n===4){S.th=0;S.target=Math.PI}v.dirty=true};
  $$('.rdSeg button',host).forEach(b=>b.onclick=()=>set(+b.dataset.n));set(3);
}

/* ───────── 탐구 활동 고르기 ───────── */
function actNav(body,id,acts){
  const p=prog(id);p.acts=p.acts||{};let cur=acts.some(a=>a.key===p.lastAct)?p.lastAct:acts[0].key;
  body.innerHTML=`<div class="actnav" role="tablist" aria-label="탐구 활동">${acts.map((a,i)=>`<button type="button" role="tab" data-k="${a.key}"><span class="an">${p.acts[a.key]?CHECK:i+1}</span><span class="at">${a.t}</span></button>`).join('')}</div><div class="card panel actHost"></div>`;
  const mark=k=>{if(!p.acts[k]){p.acts[k]=true;save()}const b=$(`.actnav button[data-k="${k}"] .an`,body);if(b)b.innerHTML=CHECK;$(`.actnav button[data-k="${k}"]`,body)?.classList.add('done')};
  const show=k=>{cur=k;p.lastAct=k;save();$$('.actnav button',body).forEach(b=>{const on=b.dataset.k===k;b.classList.toggle('on',on);b.setAttribute('aria-selected',on);if(p.acts[b.dataset.k])b.classList.add('done')});
    const i=acts.findIndex(a=>a.key===k),a=acts[i],host=$('.actHost',body);host.innerHTML=`<h2>${a.t}</h2>${a.lead?`<p class="muted">${a.lead}</p>`:''}<div class="actIn"></div>`;
    a.mount($('.actIn',host),()=>mark(k));
    if(i<acts.length-1){const nb=el(`<div class="next-row" style="justify-content:flex-start;margin-top:22px"><button type="button" class="btn">다음 활동: ${acts[i+1].t} →</button></div>`);$('button',nb).onclick=()=>{show(acts[i+1].key);body.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'})};host.appendChild(nb)}};
  $$('.actnav button',body).forEach(b=>b.onclick=()=>show(b.dataset.k));show(cur);
}

