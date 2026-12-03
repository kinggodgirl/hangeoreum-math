/* ───────── 입체도형: 탐구 화면·정다면체 (T79에서 나눔) ───────── */
/* ───────── 탐구 ───────── */
const EXPLORE={};
EXPLORE.poly=body=>{
  actNav(body,'poly',[
    {key:'cls',t:'다면체일까, 아닐까?',lead:'돌아가는 입체도형을 보고 골라 보세요. 다 고르면 다면체가 아닌 것들의 공통점을 찾아봐요.',mount:(h,done)=>clsActivity(h,done)},
    {key:'face',t:'면의 모양 찾기',lead:'면을 하나 누르면 정면으로 돌아와 실제 모양을 보여 줘요. 모양 이름을 고르고 같은 모양의 면을 모두 찾아 <b>면 목록</b>을 완성해요.',mount:(h,done)=>faceActivity(h,['cube','p3','p5','y4','y6','f4','oct','ico','dod'],{onDone:k=>{done();award(3,'face:'+k)}})},
    {key:'floor',t:'몇 층 건물일까?',lead:'먼저 몇 층 건물인지 찾고, 층마다 꼭짓점 → 모서리 → 면을 눌러 세어요. 다 세면 층별로 더한 식이 완성돼요.',mount:(h,done)=>floorActivity(h,['cube','p3','p5','y4','y6','f4','oct','ico','dod'],{onDone:k=>{done();award(3,'floor:'+k)}})},
    {key:'reduce',t:'면은 몇 개까지 줄일 수 있을까?',lead:'면을 2개, 3개, 4개 이어 붙여 보세요. 공간을 빈틈없이 둘러싸려면 면이 몇 개 있어야 할까요?',mount:(h,done)=>reduceActivity(h,()=>{done();award(2,'reduce')})},
    {key:'lab',t:'더 탐구하기',lead:'수업 시간에 했던 「입체도형 탐구」 활동을 다시 해 볼 수 있어요. 끝까지 하면 결과 화면이 나와요.',mount:(h,done)=>{h.appendChild(labCards([1,3]));done()}}]);
};
function clsActivity(host,done){
  const order=shuffle(mulberry(newSeed()),['cube','cyl','p3','y4','sph','p5','cone','f4','oct','y6']);
  host.innerHTML=`<p style="margin-top:0;display:flex;gap:6px 14px;flex-wrap:wrap;align-items:center"><b class="clsScore">0 / ${order.length}</b><span class="cls-key"><i class="kp"></i>다면체</span><span class="cls-key"><i class="kn"></i>다면체가 아님</span><span class="cls-key">○ 맞힘 · ✕ 틀림</span></p><div class="cls-grid">${order.map(k=>`<div class="card cls" data-k="${k}"><canvas></canvas><div class="nm">${SOLIDS[k].name}</div><div class="two"><button type="button" data-a="1">다면체</button><button type="button" data-a="0">아니에요</button></div></div>`).join('')}</div><div class="clsEnd"></div>`;
  let score=0,answered=0;
  $$('.cls',host).forEach(c=>{const v=new Viewer($('canvas',c),{auto:true,pad:0.38,yaw:Math.random()*6,pitch:0.4});v.setMesh(SOLIDS[c.dataset.k].mk());
    $$('button',c).forEach(b=>b.onclick=()=>{const S=SOLIDS[c.dataset.k];const ok=(b.dataset.a==='1')===S.poly;c.classList.add(S.poly?'isP':'notP');c.appendChild(el(`<span class="mk" aria-label="${ok?'맞힘':'틀림'}">${ok?'○':'✕'}</span>`));if(ok)score++;answered++;
      v.setScene([{mesh:v.scene[0].mesh,st:{tint:S.poly?[201,216,245]:[247,214,176]}}]);
      $('.two',c).replaceWith(el(`<div class="why"><b>${S.poly?'다면체':'다면체가 아님'}</b> · ${S.poly?'모든 면이 다각형이에요.':S.why}${ok?'':`<br><small>내가 고른 답: ${b.dataset.a==='1'?'다면체':'아니에요'}</small>`}</div>`));$('.clsScore',host).textContent=`${score} / ${order.length}`;if(answered===order.length)ending()})});
  function ending(){const box=$('.clsEnd',host);box.innerHTML=`<div class="box" style="margin-top:18px"><b>생각 정리</b> · 다면체가 아닌 원기둥, 원뿔, 구의 공통점은 무엇일까요?<div class="choices">${shuffle(mulberry(7),['굽은 면(곡면)이 있다','꼭짓점이 많다','크기가 크다']).map(c=>`<button type="button">${c}</button>`).join('')}</div><div class="clsMsg flmsg" style="margin-top:8px"></div></div>`;
    $$('.choices button',box).forEach(b=>b.onclick=()=>{if(b.textContent.startsWith('굽은')){$('.clsMsg',box).innerHTML=`<span class="ok">맞아요! ${T('곡면')}이 하나라도 있으면 다각형으로만 둘러싸인 게 아니니 다면체가 아니에요.</span>`;done();award(5,'cls')}else{b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),400);$('.clsMsg',box).textContent='세 도형의 옆면이나 겉면을 다시 살펴보세요. 평평한가요, 굽었나요?'}})}
}
EXPLORE.types=body=>{
  actNav(body,'types',[
    {key:'face',t:'면 모양으로 이름 짓기',lead:'면 목록을 만들어 보면 옆면의 모양이 보여요. 옆면이 직사각형이면 각기둥, 삼각형이면 각뿔, 사다리꼴이면 각뿔대예요.',mount:(h,done)=>faceActivity(h,['p5','y4','f4','p3','y6','f5'],{onDone:k=>{done();award(3,'face:'+k)}})},
    {key:'rule',t:'n을 바꾸며 규칙 찾기',lead:'밑면의 변의 개수를 늘려 보며 표를 채워 보세요. 표에는 층별로 센 식이 들어가요. 어떤 규칙이 보이나요?',mount:(h,done)=>ruleActivity(h,done)},
    {key:'cut',t:'각뿔을 잘라 각뿔대 만들기',lead:'밑면에 평행한 평면으로 각뿔을 잘라 보세요.',mount:(h,done)=>cutActivity(h,done)},
    {key:'lab',t:'더 탐구하기',lead:'비스듬히 자르면 어떻게 될까요? 각기둥·각뿔·각뿔대가 아닌 도형도 섞여 있어요.',mount:(h,done)=>{h.appendChild(labCards([2,3]));done()}}]);
};
function ruleActivity(host,done){
  host.innerHTML=`<div class="explore"><div class="stage"><canvas class="tyCv"></canvas><span class="hint">끌어서 돌려 보세요</span></div>
    <div class="ctrl">
     <div class="seg tyType"><button type="button" class="on" data-t="prism">각기둥</button><button type="button" class="on" style="display:none"></button><button type="button" data-t="pyramid">각뿔</button><button type="button" data-t="frustum">각뿔대</button></div>
     <div><label class="cap" for="tyN">밑면: <span class="tyNm">삼각형</span></label><input type="range" id="tyN" class="tyN" min="3" max="10" value="3"></div>
     <div class="tablewrap"><table class="t ptable"><thead><tr><th>이름</th><th>면<br><small>지붕+벽+바닥</small></th><th>모서리<br><small>위층·사이·아래층</small></th><th>꼭짓점<br><small>층별</small></th></tr></thead><tbody class="tyBody"></tbody></table></div>
     <div class="tyMsg flmsg"></div>
    </div></div>`;
  const v=new Viewer($('.tyCv',host),{pad:0.40,auto:true});let tp='prism',n=3;const seen={prism:new Set(),pyramid:new Set(),frustum:new Set()};
  const draw=()=>{const Ty=TYPE[tp];v.setMesh(Ty.mk(n));seen[tp].add(n);$('.tyNm',host).textContent=kn(n)+'각형';
    $('.tyBody',host).innerHTML=range(8).map(i=>{const k=i+3,s=seen[tp].has(k);let cells;
      if(s){const I=floorInfo(Ty.mk(k));cells=['f','e','v'].map(q=>{const parts=I.G[q].map(g=>g.ids.length);return`<td><span class="rm">${parts.join('+')}</span> = <b class="rm">${parts.reduce((a,b)=>a+b,0)}</b></td>`}).join('')}
      else cells='<td class="q">?</td>'.repeat(3);
      return`<tr class="${k===n?'cur':''}"><td class="l">${kn(k)}${Ty.nm}</td>${cells}</tr>`}).join('');
    if(seen[tp].size>=5){$('.tyMsg',host).innerHTML=`<span class="ok">${josa(Ty.nm,'을','를')} 5개 이상 살펴봤어요. 밑면의 변이 하나 늘면 모서리는 몇 개씩 늘어나나요?</span>`;done();award(3,'rule:'+tp)}};
  $('.tyN',host).oninput=e=>{n=+e.target.value;draw()};
  $$('.tyType button',host).forEach(b=>b.onclick=()=>{$$('.tyType button',host).forEach(x=>x.classList.toggle('on',x===b));tp=b.dataset.t;$('.tyMsg',host).innerHTML='';draw()});
  draw();
}
function cutActivity(host,done){
  host.innerHTML=`<div class="explore"><div class="stage"><canvas class="cutCv"></canvas><span class="hint">끌어서 돌려 보세요</span></div>
    <div class="ctrl">
     <div><span class="cap">각뿔</span><div class="chips cutN">${[3,4,5,6].map(n=>`<button type="button" class="chip ${n===4?'on':''}" data-n="${n}">${kn(n)}각뿔</button>`).join('')}</div></div>
     <div><label class="cap" for="cutH">자르는 높이</label><input type="range" id="cutH" class="cutH" min="25" max="75" value="50"></div>
     <button type="button" class="btn primary cutGo">잘라서 떼어 내기</button>
     <div class="feedback info cutTxt">밑면에 평행한 평면으로 각뿔을 잘라 보세요.</div></div></div>`;
  let cn=4,k=0.5,sep=0,target=0;const H=1.9;
  const cv=new Viewer($('.cutCv',host),{pad:0.36,yaw:-0.5,pitch:0.32,between:(ctx,vw,i)=>{if(i===0&&sep<0.02){const R0=1.25*(1-k)*1.55;const z=H*k;const Q=[[-R0,-R0,z],[R0,-R0,z],[R0,R0,z],[-R0,R0,z]].map(p=>vw.proj(p));
      ctx.beginPath();Q.forEach((p,j)=>j?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fillStyle='rgba(42,77,158,.13)';ctx.fill();ctx.strokeStyle='rgba(42,77,158,.6)';ctx.lineWidth=1.5;ctx.stroke()}}});
  const build=()=>{const P=regPoly(cn,1.25,cn===4?Math.PI/4:undefined);const fr=frustum(P,1-k,H*k);const top=pyramid(P.map(p=>[p[0]*(1-k),p[1]*(1-k)]),H*(1-k));
    cv.setScene([{mesh:fr,st:{}},{mesh:top,off:[0,0,H*k+sep*0.9],st:{tint:[255,240,190]}}],{center:[0,0,H*0.55],R:1.75})};
  cv.tick=()=>{if(Math.abs(sep-target)>0.005){sep+=(target-sep)*0.12;build()}};
  $('.cutH',host).oninput=e=>{k=e.target.value/100;build()};
  const txt=()=>{$('.cutTxt',host).innerHTML=`아래쪽이 <b>${kn(cn)}각뿔대</b>, 위쪽은 작은 ${kn(cn)}각뿔이에요. 각뿔대의 두 밑면은 평행하지만 크기가 달라요. 옆면은 모두 사다리꼴이에요.`};
  $$('.cutN .chip',host).forEach(b=>b.onclick=()=>{$$('.cutN .chip',host).forEach(x=>x.classList.toggle('on',x===b));cn=+b.dataset.n;build();if(target>0)txt()});
  $('.cutGo',host).onclick=()=>{target=target>0?0:1;$('.cutGo',host).textContent=target>0?'다시 붙이기':'잘라서 떼어 내기';if(target>0){txt();done();award(2,'cut')}else $('.cutTxt',host).textContent='밑면에 평행한 평면으로 각뿔을 잘라 보세요.'};
  build();
}
EXPLORE.area=body=>{
  body.innerHTML=`<div class="card panel"><h2>전개도 펼치기</h2><p class="muted">파란 선은 밑면의 둘레예요. 펼치면 이 선이 어디로 가는지 따라가 보세요.</p>
   <div class="explore"><div class="stage"><canvas id="unCv"></canvas><span class="hint">끌어서 돌려 보세요</span></div>
    <div class="ctrl">
     <div class="chips" id="unShape">${Object.entries(UNF).map(([k,s],i)=>`<button type="button" class="chip ${i===0?'on':''}" data-k="${k}">${s.name}</button>`).join('')}</div>
     <div><label class="cap" for="unT">접기 ↔ 펼치기</label><input type="range" id="unT" min="0" max="100" value="0"></div>
     <button type="button" class="btn primary" id="unPlay">펼치기</button>
     <div class="box plain" id="unInfo" style="margin:0"></div></div></div></div>`;
  let key='tri';const U=unfoldViewer($('#unCv'),{shape:UNF[key],areas:true});let target=null;
  const info=()=>{const s=UNF[key],open=U.t>0.97;$('#unInfo').innerHTML=`<p style="margin:0 0 6px">${s.info.replace(/π/g,'<span class="rm">π</span>')}</p><p style="margin:0">옆면의 가로 = 밑면의 둘레<br><b class="rm">${s.perim}</b></p><p style="margin:6px 0 0">옆넓이 = 가로 × 세로(높이)<br><b class="rm">${s.lat}</b></p>`+(open?`<p style="margin:10px 0 0;padding-top:10px;border-top:1px dashed var(--line)"><b>전개도의 넓이를 모두 더하면 = 겉넓이</b><br><span class="rm">${s.areas.sum}</span> (cm²)</p>`:`<p class="muted" style="margin:10px 0 0;font-size:15px">끝까지 펼치면 면마다 넓이가 나타나요.</p>`)};
  const setT=t=>{U.t=t;$('#unT').value=Math.round(t*100);U.v.dirty=true;$('#unPlay').textContent=t>0.5?'다시 접기':'펼치기';if(t>=0.999)award(1,'net:'+key);if((t>0.97)!==U.wasOpen){U.wasOpen=t>0.97;info()}};
  $('#unT').oninput=e=>{target=null;setT(e.target.value/100)};
  U.v.tick=()=>{if(target!=null){const d=target-U.t;if(Math.abs(d)<0.004){setT(target);target=null}else setT(U.t+Math.sign(d)*Math.min(Math.abs(d),0.012))}};
  $('#unPlay').onclick=()=>{target=U.t>0.5?0:1;if(reduced){setT(target);target=null}};
  $$('#unShape .chip').forEach(b=>b.onclick=()=>{$$('#unShape .chip').forEach(x=>x.classList.toggle('on',x===b));key=b.dataset.k;U.v.userMoved=false;U.set(UNF[key]);setT(0);target=null;info()});
  info();
};

/* ───────── 3차시: 정다면체 ───────── */
const REG=[{k:'tet',nm:'정사면체',face:'정삼각형',n:3,deg:3,F:4,E:6,V:4},{k:'cube',nm:'정육면체',face:'정사각형',n:4,deg:3,F:6,E:12,V:8},{k:'oct',nm:'정팔면체',face:'정삼각형',n:3,deg:4,F:8,E:12,V:6},
  {k:'dod',nm:'정십이면체',face:'정오각형',n:5,deg:3,F:12,E:30,V:20},{k:'ico',nm:'정이십면체',face:'정삼각형',n:3,deg:5,F:20,E:30,V:12}];
const REG_FLOOR={tet:'1+3',cube:'4+4',oct:'1+4+1',dod:'5+5+5+5',ico:'1+5+5+1'};
/* [T43] 선생님 수업 방식: 모서리도 층으로(층 사이 + 층 둘레, 위층부터). 겹쳐 세기(÷2) 대신 */
const REG_FLOOR_E={tet:'3+3',cube:'4+4+4',oct:'4+4+4',dod:'5+5+10+5+5',ico:'5+5+10+5+5'};
const REG_FLOOR_EX={cube:['4+4','4+8+4'],oct:['4+4','1+4+1','4+8'],dod:['5+5+5+5','5+10+5','5+5+5+5+5'],ico:['5+5+5+5','5+10+5','5+5+5+5+5']};
const regFl=(k,part)=>(part==='E'?REG_FLOOR_E[k]:REG_FLOOR[k]).replace(/\+/g,' + ');
const REG_FLOOR_X={cube:['2+4+2','4+4+4'],oct:['2+4','1+3+1','4+4'],dod:['5+10+5','1+5+5+1','5+5+5'],ico:['1+5+1','5+5+5','1+10+1']};
const REG_OF={'3,3':'tet','3,4':'oct','3,5':'ico','4,3':'cube','5,3':'dod'};
const POLY_NM={3:'정삼각형',4:'정사각형',5:'정오각형',6:'정육각형'},inAng=n=>(n-2)*180/n;
function bipyramid(R=1.15){const B=regPoly(3,R),h=R*Math.SQRT2;const V=[...B.map(p=>[p[0],p[1],0]),[0,0,h],[0,0,-h]];
  const F=[];for(let i=0;i<3;i++){const j=(i+1)%3;F.push([i,j,3],[j,i,4])}return makeMesh(V,F)}
function topVertex(m){let b=0;m.V.forEach((p,i)=>{const s=p[2]-0.001*p[1],t=m.V[b][2]-0.001*m.V[b][1];if(s>t+1e-9)b=i});return b}
/* 한 꼭짓점에 정다각형 k개를 모은 그림 */
function fanSVG(n,k,size=240,opt={}){const O=size/2,a=inAng(n)*Math.PI/180,s=size*(n>=5?0.24:0.29),Rc=s/(2*Math.sin(Math.PI/n)),f=v=>v.toFixed(1),sum=inAng(n)*k;
  let g='';for(let j=0;j<k;j++){const th=-Math.PI/2+j*a,cx=O+Rc*Math.cos(th+a/2),cy=O+Rc*Math.sin(th+a/2),p0=th+a/2+Math.PI;
    const pts=range(n).map(i=>[cx+Rc*Math.cos(p0+2*Math.PI*i/n),cy+Rc*Math.sin(p0+2*Math.PI*i/n)]);
    g+=`<polygon points="${pts.map(p=>f(p[0])+','+f(p[1])).join(' ')}" fill="${FC[j%5]}" fill-opacity="${sum>360?0.62:0.9}" stroke="#1d2640" stroke-width="2" stroke-linejoin="round"/>`}
  if(sum<360&&!opt.plain){const r=s*0.75,t0=-Math.PI/2+k*a,t1=1.5*Math.PI,large=(t1-t0)>Math.PI?1:0;
    g+=`<path d="M${O} ${O} L${f(O+r*Math.cos(t0))} ${f(O+r*Math.sin(t0))} A${r} ${r} 0 ${large} 1 ${f(O+r*Math.cos(t1))} ${f(O+r*Math.sin(t1))} Z" fill="rgba(210,59,59,.14)" stroke="#d23b3b" stroke-width="1.6" stroke-dasharray="5 4"/>`;
    const tm=(t0+t1)/2;g+=`<text x="${f(O+r*0.62*Math.cos(tm))}" y="${f(O+r*0.62*Math.sin(tm)+5)}" text-anchor="middle" font-family="Times New Roman,serif" font-size="${size>150?17:13}" font-weight="700" fill="#b02a2a">${360-sum}°</text>`}
  g+=`<circle cx="${O}" cy="${O}" r="${size>150?5:3.5}" fill="#1d2640"/>`;
  return`<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="${POLY_NM[n]} ${k}개를 한 꼭짓점에 모은 그림, 각의 합 ${sum}도">${g}</svg>`}
function vtxFig(cv,mesh,marks,o={}){const v=new Viewer(cv,{auto:o.auto!==false,pad:0.40,yaw:o.yaw??-0.5,pitch:o.pitch??0.38});v.mode='v';
  v.vcol=i=>{const q=marks.find(x=>x.i===i);return q?q.c:null};if(marks[0]&&marks[0].f)v.fcol=i=>mesh.F[i].includes(marks[0].i)?marks[0].f:null;v.setMesh(mesh);return v}
CONCEPT.regular=body=>{
  body.innerHTML=foldPanel('정다면체',`<p class="lead">${T('정다면체')}가 되려면 무엇이 같아야 할까요? 정규 수업에서 ${T('정다각형')}을 떠올리며 함께 찾아요. <span class="muted">(수업 뒤에 1번을 펼쳐 확인하세요)</span></p>`,
   fold(1,'정다면체의 두 조건 (정규 수업 뒤에 펼쳐 보기)','수업에서 찾은 조건을 예시와 비예시로 확인해요',`<div class="trio">
      <div class="figbox"><canvas id="rgEx" style="height:230px"></canvas><div class="figcap"><b>정팔면체</b> · 정다면체예요<br>면: 모두 합동인 정삼각형<br>꼭짓점마다 면이 <b>4개</b>씩</div></div>
      <div class="figbox"><canvas id="rgNon" style="height:230px"></canvas><div class="figcap"><b>삼각쌍뿔</b> · 정다면체가 <b>아니에요</b><br>면: 모두 합동인 정삼각형<br>꼭짓점에 면이 <b style="color:#c0504d">3개</b>인 곳, <b style="color:#2a4d9e">4개</b>인 곳이 섞여 있어요</div></div>
      <div class="figbox"><canvas id="rgCub" style="height:230px"></canvas><div class="figcap"><b>직육면체</b> · 정다면체가 <b>아니에요</b><br>꼭짓점마다 면이 3개씩이지만<br>면이 <b style="color:#c0504d">직사각형</b> (정다각형 ✕)</div></div></div>
     <div class="box" style="margin-bottom:0"><b>정다면체</b>: ① 모든 면이 <b>합동인 정다각형</b>이고 ② <b>각 꼭짓점에 모인 면의 개수가 같은</b> 다면체<br><small>직육면체는 ①을, 삼각쌍뿔은 ②를 만족하지 않아요. 두 조건을 모두 확인해야 해요.</small></div>`)+
   fold(2,'정다면체는 다섯 가지','이름은 면의 개수로 지어요',`<div class="reg5">${REG.map(R=>`<div class="figbox"><canvas data-rg="${R.k}" style="height:170px"></canvas><div class="figcap"><b>${R.nm}</b><br>${R.face} · 꼭짓점마다 ${R.deg}개</div></div>`).join('')}</div>
     <p style="margin-bottom:0">면의 모양은 ${T('정삼각형')}, ${T('정사각형')}, 정오각형 세 가지뿐이에요. 정삼각형으로 된 것이 세 가지(정사면체, 정팔면체, 정이십면체)예요.</p>`)+
   fold(3,'왜 다섯 가지뿐일까?','한 꼭짓점에 모인 각의 합',`<p style="margin-top:0">입체가 되려면 한 꼭짓점에 면이 <b>3개 이상</b> 모이고, 그 각의 합이 <b>360°보다 작아야</b> 해요. 빨간 틈을 접어 올리면 입체가 돼요. 합이 360°이면 평평하게 깔리고, 넘으면 겹쳐요. 정다각형의 ${T('한 내각')}을 떠올려 보세요.</p>
     <div class="fan-grid">${[[3,3],[3,4],[3,5],[3,6],[4,3],[4,4],[5,3],[5,4],[6,3]].map(([n,k])=>{const s=inAng(n)*k,ok=s<360,R=REG.find(x=>x.k===REG_OF[n+','+k]);
       return`<div class="fan ${ok?'ok':'no'}">${fanSVG(n,k,128)}<b>${POLY_NM[n]} ${k}개</b><span class="rm">${inAng(n)}° × ${k} = ${s}°</span><small>${ok?`→ ${R.nm}`:s===360?'평평해요 ✕':'겹쳐요 ✕'}</small></div>`}).join('')}</div>
     <p style="margin-bottom:0">된다고 표시된 것이 딱 다섯 가지예요. 탐구에서 직접 모아 볼 수 있어요.</p>`)+
   fold(4,'몇 층 건물로 세기','정십이면체도 4층 건물',`<p style="margin-top:0">꼭짓점을 같은 높이끼리 묶어 층마다 세어 더해요. 정십이면체와 정이십면체는 <b>4층 건물</b>이에요.</p>
     <div class="reg5">${REG.map(R=>`<div class="figbox"><canvas data-rf="${R.k}" style="height:180px"></canvas><div class="figcap"><b>${R.nm}</b><br><span data-rfc="${R.k}"></span></div></div>`).join('')}</div>`)+
   fold(5,'개수 정리','층으로 세어 확인해요',`<div class="tablewrap"><table class="t regt"><thead><tr><th></th><th>모인<br>면</th><th>면</th><th>모서리</th><th>꼭짓점</th></tr></thead><tbody>
     ${REG.map(R=>`<tr><th>${R.nm}<br><small>${R.face}</small></th><td class="rm">${R.deg}</td><td class="rm">${R.F}</td><td class="rm">${R.E}</td><td class="rm">${R.V}</td></tr>`).join('')}</tbody></table></div>
     <p class="muted" style="margin:6px 0 0;font-size:14px">모인 면: 한 꼭짓점에 모인 면의 개수</p><p>표를 외우지 않아도 돼요. <b>층으로</b> 세면 돼요. 꼭짓점은 층마다 더하고, 모서리는 층 사이와 층 둘레를 위층부터 차례로 더해요.</p>
     <div class="box" style="margin-top:0">정이십면체: 꼭짓점 = ${M_('1 + 5 + 5 + 1 = 12')} · 모서리 = ${M_('5 + 5 + 10 + 5 + 5 = 30')} · 면 = 이름에 있는 ${M_('20')}</div>`));
  wireFolds(body,'regular');
  const oc=SOLIDS.oct.mk();vtxFig($('#rgEx',body),oc,[{i:4,c:'#e08a1e',f:'#f6d9b0'},{i:0,c:'#e08a1e'}]);
  figure($('#rgCub',body),{visual:true,mesh:cuboid(),pitch:0.36,pad:0.40});const bp=bipyramid();vtxFig($('#rgNon',body),bp,[{i:3,c:'#c0504d',f:'#efc6c4'},{i:0,c:'#2a4d9e'}]);
  $$('canvas[data-rg]',body).forEach(cv=>figure(cv,{visual:true,mesh:SOLIDS[cv.dataset.rg].mk(),pitch:0.36,pad:0.40}));
  $$('canvas[data-rf]',body).forEach(cv=>{const k=cv.dataset.rf,I=floorFig(cv,SOLIDS[k].mk(),'v');$(`[data-rfc="${k}"]`,body).innerHTML=`${I.lv.length}층 · `+floorCap(I,'v')});
};
/* 탐구: 한 꼭짓점에 모인 면 세기 (삼각쌍뿔 함정 포함) */
function vertexActivity(host,done){
  const Q=[{k:'tet',nm:'정사면체'},{k:'cube',nm:'정육면체'},{k:'oct',nm:'정팔면체'},{k:'ico',nm:'정이십면체'},{k:'dod',nm:'정십이면체'},{k:'bip',nm:'삼각쌍뿔',i:3},{k:'bip',nm:'삼각쌍뿔',i:0}];
  let idx=0;const ans=[];
  host.innerHTML=`<div class="explore"><div class="stage"><canvas class="vxCv"></canvas><span class="hint">끌어서 돌려 보세요</span></div><div class="ctrl"><p class="vxQ" style="margin-top:0"></p><div class="choices vxC"></div><div class="flmsg vxMsg"></div><div class="vxLog"></div></div></div>`;
  let v=null;
  function show(){const q=Q[idx];if(!q)return end();const m=q.k==='bip'?bipyramid():SOLIDS[q.k].mk(),t=q.i??topVertex(m);if(v&&v.destroy)v.destroy();
    $('.vxCv',host).replaceWith(el('<canvas class="vxCv"></canvas>'));v=vtxFig($('.vxCv',host),m,[{i:t,c:'#e08a1e',f:'#f6d9b0'}],{auto:false,yaw:-0.6,pitch:q.i===0?0.05:0.45});
    $('.vxQ',host).innerHTML=`<b>${q.nm}</b>${q.k==='bip'?` (${q.i===3?'꼭대기':'가운데'} 꼭짓점)`:''} · 주황색 꼭짓점에 모인 면은 몇 개인가요?`;$('.vxMsg',host).textContent='';
    $('.vxC',host).innerHTML=[3,4,5,6].map(n=>`<button type="button">${n}개</button>`).join('');
    const right=q.k==='bip'?(q.i===3?3:4):REG.find(R=>R.k===q.k).deg;
    $$('.vxC button',host).forEach(b=>b.onclick=()=>{if(parseInt(b.textContent)===right){ans.push({...q,deg:right});$('.vxLog',host).innerHTML=ans.map(a=>`<span class="chip">${a.nm}${a.k==='bip'?(a.i===3?'(꼭대기)':'(가운데)'):''} · ${a.deg}개</span>`).join(' ');idx++;setTimeout(show,450)}
      else{b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),400);$('.vxMsg',host).textContent='주황색으로 칠한 면을 하나씩 세어 보세요. 그림을 돌리면 뒤쪽도 보여요.'}})}
  function end(){$('.vxQ',host).innerHTML='<b>생각 정리</b> · 삼각쌍뿔은 모든 면이 합동인 정삼각형이에요. 그런데 정다면체일까요?';
    $('.vxC',host).innerHTML=['정다면체이다','정다면체가 아니다'].map(c=>`<button type="button">${c}</button>`).join('');
    $$('.vxC button',host).forEach(b=>b.onclick=()=>{if(b.textContent.endsWith('아니다')){$('.vxMsg',host).innerHTML=`<span class="ok">맞아요! 꼭짓점에 모인 면이 3개인 곳과 4개인 곳이 섞여 있어서 정다면체가 아니에요. 정다면체는 <b>모든 꼭짓점에 같은 개수</b>의 면이 모여요.</span>`;done();award(3,'vtx')}
      else{b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),400);$('.vxMsg',host).textContent='꼭대기 꼭짓점과 가운데 꼭짓점에 모인 면의 개수를 비교해 보세요.'}})}
  show()}
/* 탐구: 한 꼭짓점에 정다각형 모아 보기 → 다섯 가지 발견 */
function angleActivity(host,done){let n=3,k=3;const found=new Set();
  host.innerHTML=`<div class="ang"><div class="angFig"></div><div class="angCtrl">
    <div class="cap">면의 모양</div><div class="seg angPoly">${[3,4,5,6].map(q=>`<button type="button" data-n="${q}" class="${q===3?'on':''}">${POLY_NM[q]}<small> ${inAng(q)}°</small></button>`).join('')}</div>
    <div class="cap" style="margin-top:12px">한 꼭짓점에 모이는 면의 개수</div><div class="angK"><button type="button" data-d="-1" aria-label="하나 빼기">−</button><b class="rm angKv">3</b><span>개</span><button type="button" data-d="1" aria-label="하나 더하기">+</button></div>
    <div class="angMsg" aria-live="polite"></div><div class="angSolid"><canvas class="angCv"></canvas></div>
    <div class="cap" style="margin-top:10px">찾은 정다면체 <span class="angCnt rm">0</span> / 5</div><div class="angFound">${REG.map(R=>`<span class="chip off" data-k="${R.k}">?</span>`).join(' ')}</div></div></div>`;
  let sv=null;
  function draw(){$('.angKv',host).textContent=k;const a=inAng(n),s=a*k;$('.angFig',host).innerHTML=fanSVG(n,k,260);
    const m=$('.angMsg',host),key=REG_OF[n+','+k];
    if(s<360){const R=REG.find(x=>x.k===key);m.className='angMsg ok';m.innerHTML=`<span class="rm">${a}° × ${k} = ${s}°</span> → 360°보다 작아요. 남은 틈 <b class="rm">${360-s}°</b>를 접어 올리면 입체가 돼요!<br>이렇게 모이는 정다면체: <b>${R.nm}</b>`;
      found.add(key);const ch=$(`.angFound [data-k="${key}"]`,host);ch.classList.remove('off');ch.textContent=R.nm;$('.angCnt',host).textContent=found.size;
      $('.angSolid',host).style.display='';$('.angCv',host).replaceWith(el('<canvas class="angCv"></canvas>'));sv=new Viewer($('.angCv',host),{auto:true,pad:0.38,pitch:0.4});sv.setMesh(SOLIDS[key].mk());
      if(found.size===5){m.innerHTML+=`<div class="box" style="margin:10px 0 0"><b>다섯 가지를 모두 찾았어요!</b> 다른 경우는 각의 합이 360° 이상이라 입체가 될 수 없어요. 그래서 정다면체는 다섯 가지뿐이에요.</div>`;done();award(5,'angle')}}
    else{$('.angSolid',host).style.display='none';m.className='angMsg bad';m.innerHTML=s===360?`<span class="rm">${a}° × ${k} = 360°</span> → 딱 360°라서 평평하게 깔려요. 접어 올릴 틈이 없어서 입체가 안 돼요.`:`<span class="rm">${a}° × ${k} = ${s}°</span> → 360°를 넘어서 면끼리 겹쳐요. 한 꼭짓점에 모일 수 없어요.`}
    if(k<=3)$('.angK [data-d="-1"]',host).disabled=true;else $('.angK [data-d="-1"]',host).disabled=false;$('.angK [data-d="1"]',host).disabled=k>=6}
  $$('.angPoly button',host).forEach(b=>b.onclick=()=>{n=+b.dataset.n;$$('.angPoly button',host).forEach(x=>x.classList.toggle('on',x===b));draw()});
  $$('.angK button',host).forEach(b=>b.onclick=()=>{k=Math.min(6,Math.max(3,k+ +b.dataset.d));draw()});
  draw()}
EXPLORE.regular=body=>{
  actNav(body,'regular',[
    {key:'face',t:'면의 모양 찾기',lead:'정다면체의 면을 눌러 실제 모양을 확인하고 면 목록을 만들어요. 모든 면이 같은 정다각형인지 보세요.',mount:(h,done)=>faceActivity(h,['tet','cube','oct','dod','ico'],{onDone:k=>{done();award(3,'face:'+k)}})},
    {key:'vtx',t:'꼭짓점에 모인 면 세기',lead:'주황색 꼭짓점에 모인 면을 세어요. 마지막에 함정이 하나 있어요.',mount:(h,done)=>vertexActivity(h,done)},
    {key:'angle',t:'꼭짓점에 정다각형 모아 보기',lead:'정다각형을 한 꼭짓점에 몇 개씩 모으면 입체가 될까요? 면의 모양과 개수를 바꿔 가며 정다면체를 모두 찾아보세요.',mount:(h,done)=>angleActivity(h,done)},
    {key:'floor',t:'몇 층 건물일까?',lead:'정다면체도 층으로 나누어 셀 수 있어요. 정십이면체와 정이십면체는 몇 층일까요?',mount:(h,done)=>floorActivity(h,['tet','cube','oct','dod','ico'],{onDone:k=>{done();award(3,'floor:'+k)}})}]);
};
/* 단계 문제와 연습 */
GEN.regularStep=seed=>{const r=mulberry(seed);const kind=pick(r,['edge','vertex','floor']);
  if(kind==='floor'){const rk=pick(r,['cube','oct','dod','ico']),R=REG.find(x=>x.k===rk),m=SOLIDS[R.k].mk(),fl=REG_FLOOR[R.k].split('+').length;
    return{ptype:'regular:floor',title:`다음 ${R.nm}의 꼭짓점의 개수를 구하시오.`,fig:solidFig(m),finalQ:'꼭짓점은 모두 몇 개인가요?',steps:[
      {tag:'몇 층 건물인지 찾기',hl:'Fv',q:'꼭짓점을 같은 높이끼리 묶으면 몇 층 건물인가요?',type:'choice',choices:['2층','3층','4층'],ans:fl+'층',hint:'같은 색 꼭짓점이 한 층이에요. 그림을 돌려서 높이를 비교해 보세요.'},
      {tag:'층마다 꼭짓점 세기',hl:'Fv',q:'위층부터 차례로 꼭짓점의 개수를 쓰면?',type:'choice',mathChoices:true,choices:shuffle(r,[REG_FLOOR[R.k],...REG_FLOOR_X[R.k]]),ans:REG_FLOOR[R.k],hint:'한 층씩 같은 색 점을 세어 보세요.'},
      {tag:'층별 개수 더하기',hl:'Fv',q:'꼭짓점은 모두 몇 개인가요?',type:'num',ans:R.V,suffix:'개',hint:`${REG_FLOOR[R.k].replace(/\+/g,' + ')}`,ok:`${R.nm}의 꼭짓점은 ${R.V}개예요.`}]}}
  const rk=pick(r,['cube','oct','dod','ico']),R=REG.find(x=>x.k===rk),m=SOLIDS[R.k].mk(),fl=REG_FLOOR[R.k].split('+').length;
  /* [T43] 모서리·꼭짓점 모두 층으로 세요(선생님 수업 방식). 정답(R.E·R.V)과 seed 순서는 예전과 같아요. */
  const floors={tag:'몇 층 건물인지 찾기',hl:'Fv',q:'꼭짓점을 같은 높이끼리 묶으면 몇 층 건물인가요?',type:'choice',choices:['2층','3층','4층'],ans:fl+'층',hint:'같은 색 꼭짓점이 한 층이에요. 그림을 돌려서 높이를 비교해 보세요.'};
  if(kind==='edge')return{ptype:'regular:edge',title:`다음 ${R.nm}의 모서리의 개수를 구하시오.`,fig:solidFig(m),finalQ:'모서리는 모두 몇 개인가요?',steps:[floors,
    {tag:'층 사이 · 층 둘레 모서리 세기',hl:'Fe',q:'위층부터 차례로 층 사이와 층 둘레의 모서리 개수를 쓰면?',type:'choice',mathChoices:true,choices:shuffle(r,[REG_FLOOR_E[R.k],...REG_FLOOR_EX[R.k]]),ans:REG_FLOOR_E[R.k],hint:'같은 색 모서리끼리 세어요. 층과 층을 잇는 모서리, 한 층을 도는 둘레 모서리를 차례로!'},
    {tag:'모두 더하기',hl:'Fe',q:'모서리는 모두 몇 개인가요?',type:'num',ans:R.E,suffix:'개',hint:regFl(R.k,'E'),ok:`${regFl(R.k,'E')} = ${R.E}, 모서리는 ${R.E}개예요.`}]};
  return{ptype:'regular:vertex',title:`다음 ${R.nm}의 꼭짓점의 개수를 구하시오.`,fig:solidFig(m),finalQ:'꼭짓점은 모두 몇 개인가요?',steps:[floors,
    {tag:'층마다 꼭짓점 세기',hl:'Fv',q:'위층부터 차례로 꼭짓점의 개수를 쓰면?',type:'choice',mathChoices:true,choices:shuffle(r,[REG_FLOOR[R.k],...REG_FLOOR_X[R.k]]),ans:REG_FLOOR[R.k],hint:'한 층씩 같은 색 점을 세어 보세요.'},
    {tag:'층별 개수 더하기',hl:'Fv',q:'꼭짓점은 모두 몇 개인가요?',type:'num',ans:R.V,suffix:'개',hint:regFl(R.k,'V'),ok:`${regFl(R.k,'V')} = ${R.V}, 꼭짓점은 ${R.V}개예요.`}]}};
const REG_TF={t:['정다면체는 다섯 가지뿐이다.','정육면체의 면은 모두 정사각형이다.','정팔면체의 한 꼭짓점에 모인 면은 4개이다.','정십이면체의 면은 정오각형이다.','정사면체의 모서리는 6개이다.','정이십면체의 꼭짓점은 12개이다.','면의 모양이 정삼각형인 정다면체는 세 가지이다.','정십이면체와 정이십면체는 모서리의 개수가 같다.'],
  f:[['다면체 중에서 각 면이 정다각형이고, 각 꼭짓점에 모인 면의 개수가 같은 다면체를 정다면체라고 한다.','각 면이 모두 "합동인" 정다각형이어야 해요. (교과서 215쪽 1번)'],['정이십면체의 면은 정오각형이다.','정이십면체의 면은 정삼각형이에요.'],['정육면체의 한 꼭짓점에 모인 면은 4개이다.','정육면체는 한 꼭짓점에 면이 3개 모여요.'],['면의 모양이 정육각형인 정다면체도 있다.','정육각형 3개를 모으면 120° × 3 = 360°라서 평평해져요.'],['정팔면체의 꼭짓점은 8개이다.','정팔면체의 꼭짓점은 6개예요. (1 + 4 + 1)'],['정사면체의 면은 정사각형이다.','정사면체의 면은 정삼각형이에요.'],['모든 면이 합동인 정삼각형이면 항상 정다면체이다.','삼각쌍뿔처럼 꼭짓점마다 모인 면의 개수가 다르면 정다면체가 아니에요.']]};
const CIRC=['①','②','③','④','⑤'];
GEN.regular=seed=>{const r=mulberry(seed);const k=pick(r,['step','step','cond','count','sum','tf']);
  if(k==='step')return GEN.regularStep(seed+7);
  if(k==='cond'){const R=pick(r,REG),same=REG.filter(x=>x.face===R.face).length;
    return{ptype:'regular:cond',title:`다음 조건을 모두 만족하는 정다면체를 고르시오.<div class="cond">(가) 모든 면이 합동인 ${R.face}이다.<br>(나) 한 꼭짓점에 모인 면의 개수는 ${R.deg}개이다.</div>`,fig:null,finalQ:'조건을 만족하는 정다면체는?',steps:[
      {tag:'면 모양으로 후보 고르기',q:`면이 ${R.face}인 정다면체는 모두 몇 가지인가요?`,type:'num',ans:same,suffix:'가지',hint:'정삼각형: 정사면체·정팔면체·정이십면체 / 정사각형: 정육면체 / 정오각형: 정십이면체'},
      {tag:'꼭짓점에 모인 면으로 구별하기',q:'조건을 만족하는 정다면체는?',type:'choice',choices:REG.map(x=>x.nm),ans:R.nm,hint:`면이 ${R.face}인 것 중에서 한 꼭짓점에 면이 ${R.deg}개 모이는 것을 찾아요.`,ok:`${R.nm}예요.`}]}}
  if(k==='count'){const R=pick(r,REG),part=pick(r,['F','E','V']),m=SOLIDS[R.k].mk();
    return{ptype:'regular:count',title:`다음 그림의 정다면체의 ${PART[part]}의 개수를 구하시오.`,fig:solidFig(m),finalQ:`${josa(PART[part],'은','는')} 모두 몇 개인가요?`,steps:[
      {tag:'그림 보고 이름 찾기',q:'이 정다면체의 이름은?',type:'choice',choices:REG.map(x=>x.nm),ans:R.nm,hint:'면의 모양과 한 꼭짓점에 모인 면의 개수를 보세요.'},
      {tag:'개수 구하기',q:`${josa(PART[part],'은','는')} 모두 몇 개인가요?`,type:'num',ans:R[part],suffix:'개',hint:part==='F'?`이름에 답이 있어요.`:`층으로 세어요: ${regFl(R.k,part)}`,ok:`${R.nm}의 ${josa(PART[part],'은','는')} ${R[part]}개예요.`}]}}
  if(k==='sum'){const[A,B]=shuffle(r,REG.slice()).slice(0,2),pa=pick(r,['F','E','V']),pb=pick(r,['F','E','V']);
    return{ptype:'regular:sum',title:`${A.nm}의 ${PART[pa]}의 개수를 <span class="math">a</span>, ${B.nm}의 ${PART[pb]}의 개수를 <span class="math">b</span>라 할 때, <span class="rm"><i>a</i> + <i>b</i></span>의 값을 구하시오.`,fig:null,finalQ:'<span class="rm"><i>a</i> + <i>b</i></span>의 값은?',steps:[
      {tag:'첫째 정다면체의 개수',q:`<span class="math">a</span>: ${A.nm}의 ${josa(PART[pa],'은','는')} 몇 개인가요?`,type:'num',ans:A[pa],suffix:'개',hint:pa==='F'?'이름에 답이 있어요.':`층으로 세어요: ${regFl(A.k,pa)}`},
      {tag:'둘째 정다면체의 개수',q:`<span class="math">b</span>: ${B.nm}의 ${josa(PART[pb],'은','는')} 몇 개인가요?`,type:'num',ans:B[pb],suffix:'개',hint:pb==='F'?'이름에 답이 있어요.':`층으로 세어요: ${regFl(B.k,pb)}`},
      {tag:'더하기',q:'<span class="rm"><i>a</i> + <i>b</i></span>의 값은?',type:'num',ans:A[pa]+B[pb],hint:`${A[pa]} + ${B[pb]}`}]}}
  const[fs,why]=pick(r,REG_TF.f),ts=shuffle(r,REG_TF.t.slice()).slice(0,4),all=shuffle(r,[...ts,fs]),lab=all.map((x,i)=>CIRC[i]+' '+x);
  return{ptype:'regular:tf',title:'다음 중 정다면체에 대한 설명으로 <u>옳지 않은</u> 것은?',fig:null,steps:[{q:'옳지 않은 것을 고르세요.',type:'choice',choices:lab,ans:lab[all.indexOf(fs)],hint:'개념 카드의 표와 "왜 다섯 가지뿐일까?"를 떠올려 보세요.',ok:why}]}};

STEPGEN.regular=GEN.regularStep;



