/* ───────── 게임: 꾸미기 상점(viewShop)·3D 모자·캡슐 뽑기·보물상자 보상 (T79에서 js/04-games.js에서 나눔) ───────── */
/* 꾸미기 상점: Kenney 3D 미니 캐릭터 + 프로필 프레임 + 형광펜 · 모은 포인트(누적)는 유지 */
const MINI_BASE='assets/mini-characters';
const RAR_NM={common:'일반',rare:'반짝',legend:'전설'};
const RAR_W={common:60,rare:30,legend:10};
const GACHA_COST=400,GACHA_MAX_DAY=2,GACHA_DUP_BACK=Math.floor(GACHA_COST/5); /* [T82] 중복이면 뽑기 값의 1/5을 돌려줘요(나누어떨어지지 않으면 버림) */
const SHOP=[
 {cat:'mini',nm:'3D 캐릭터',items:[
   {id:'fa',nm:'민지',f:'character-female-a',r:'common',p:0},
   {id:'ma',nm:'준호',f:'character-male-a',r:'common',p:0},
   {id:'fb',nm:'서연',f:'character-female-b',r:'common',p:500},
   {id:'mb',nm:'도윤',f:'character-male-b',r:'common',p:500},
   {id:'fc',nm:'하은',f:'character-female-c',r:'common',p:500},
   {id:'mc',nm:'시우',f:'character-male-c',r:'common',p:500},
   {id:'fd',nm:'지우',f:'character-female-d',r:'rare',p:800},
   {id:'md',nm:'예준',f:'character-male-d',r:'rare',p:800},
   {id:'fe',nm:'수아',f:'character-female-e',r:'rare',p:800},
   {id:'me',nm:'건우',f:'character-male-e',r:'rare',p:800},
   {id:'ff',nm:'별빛 소녀',f:'character-female-f',r:'legend',p:1400},
   {id:'mf',nm:'은하 소년',f:'character-male-f',r:'legend',p:1400}]},
 {cat:'frame',nm:'프로필 프레임',items:[
   {id:'none',nm:'기본',p:0,cls:'f-none'},
   {id:'sky',nm:'하늘 원',p:25,cls:'f-sky'},
   {id:'mint',nm:'민트 모눈',p:25,cls:'f-mint'},
   {id:'sakura',nm:'벚꽃 링',p:35,cls:'f-sakura'},
   {id:'night',nm:'밤하늘 별',p:55,cls:'f-night'},
   {id:'gold',nm:'반짝 골드',p:80,cls:'f-gold'},
   {id:'aura',nm:'무지개 오라',p:110,cls:'f-aura'},
   /* 보스 한정(bossOnly): 포인트로 못 사고, 보스 도전 보물상자에서만 나와요 */
   {id:'b-golem',nm:'골렘 강철 링',p:999,cls:'f-b-golem',bossOnly:'golem'},
   {id:'b-sphinx',nm:'스핑크스 황금 링',p:999,cls:'f-b-sphinx',bossOnly:'sphinx'},
   {id:'b-turtle',nm:'에메랄드 등껍질',p:999,cls:'f-b-turtle',bossOnly:'turtle'},
   {id:'b-witch',nm:'마녀의 마법진',p:999,cls:'f-b-witch',bossOnly:'witch'},
   {id:'b-drake',nm:'드래곤 불꽃 오라',p:999,cls:'f-b-drake',bossOnly:'drake'},
   {id:'b-king',nm:'대왕 로열 오라',p:999,cls:'f-b-king',bossOnly:'king'}]},
 {cat:'title',nm:'칭호',items:[
   {id:'none',nm:'칭호 없음',p:0},
   {id:'golem',nm:'골렘 분쇄자',p:999,bossOnly:'golem'},
   {id:'witch',nm:'마녀의 라이벌',p:999,bossOnly:'witch'},
   {id:'drake',nm:'드래곤 슬레이어',p:999,bossOnly:'drake'},
   {id:'king',nm:'이십면체 정복자',p:999,bossOnly:'king'}]},
 {cat:'hat',nm:'모자',items:[
   {id:'none',nm:'안 쓰기',p:0,ic:'🙂'},
   {id:'party',nm:'파티 고깔',p:300,ic:'🎉'},
   {id:'beanie',nm:'털모자',p:450,ic:'🧶'},
   {id:'cap',nm:'야구 모자',p:600,ic:'🧢'},
   {id:'grad',nm:'학사모',p:900,ic:'🎓'},
   {id:'wizard',nm:'마법사 모자',p:1200,ic:'🧙'},
   {id:'crown',nm:'왕관',p:1600,ic:'👑'}]},
 {cat:'hi',nm:'형광펜 색',items:[
   {id:'yellow',nm:'노랑',p:0,c:'#ffe680',s:'#fff6c7'},
   {id:'pink',nm:'분홍',p:40,c:'#ffb8d6',s:'#ffeaf3'},
   {id:'mint',nm:'민트',p:40,c:'#9ff0d0',s:'#e3fbf2'},
   {id:'sky',nm:'하늘',p:40,c:'#aee0ff',s:'#e6f5ff'},
   {id:'orange',nm:'주황',p:40,c:'#ffcb8e',s:'#fff0dd'}]}];
const shopCat=c=>SHOP.find(x=>x.cat===c);
const shopItem=(c,id)=>{const C=shopCat(c);return C?(C.items.find(x=>x.id===id)||C.items[0]):null};
function shopState(){const S=OBJ(DB._shop);S.spent=NUM(S.spent);S.own=OBJ(S.own);S.eq=OBJ(S.eq);DB._shop=S;return S}
function owns(c,id){const C=shopCat(c),it=C&&C.items.find(x=>x.id===id);return!!it&&(it.p===0||!!shopState().own[c+':'+id])}
function myEq(){const S=shopState(),o={};SHOP.forEach(C=>{const id=S.eq[C.cat];o[C.cat]=(id&&owns(C.cat,id))?id:C.items[0].id});return o}
const balance=()=>Math.max(0,NUM(me().pts)-shopState().spent+bbLedger());
let themePreview=null;
function applyTheme(){const it=themePreview||shopItem('hi',myEq().hi),r=document.documentElement.style;r.setProperty('--hi',it.c);r.setProperty('--hi-soft',it.s)}
function equipItem(c,id){if(!owns(c,id))return false;shopState().eq[c]=id;save();applyTheme();return true}
function buyItem(c,id){const it=shopItem(c,id);if(!it||it.id!==id)return false;if(owns(c,id))return equipItem(c,id);
  if(it.bossOnly){toast('보스 도전 보물상자에서만 얻을 수 있어요.');return false}
  if(balance()<it.p){toast(`포인트가 ${it.p-balance()}만큼 모자라요.`);return false}
  const S=shopState();S.spent+=it.p;S.own[c+':'+id]=1;S.eq[c]=id;save();applyTheme();return true}

/* 2D PNG 썸네일(목록·보스전·숫자야구) & 3D <model-viewer>(상점·내 기록) 하이브리드 렌더러 */
function miniThumbHTML(it,size=88){const src=`${MINI_BASE}/previews/${it.f}.png`;
  return`<img class="mini-thumb" src="${src}" alt="${it.nm}" width="${size}" height="${size}" loading="lazy" onerror="this.outerHTML='<span class=\\'mini-fb\\' style=\\'width:${size}px;height:${size}px\\'>${it.nm}<small>3D 캐릭터</small></span>'">`}
function avatarThumb(eq,size=86){const it=shopItem('mini',eq&&eq.mini),fr=shopItem('frame',eq&&eq.frame);
  return`<span class="av-fr ${fr.cls}" style="width:${size+10}px;height:${size+10}px">${miniThumbHTML(it,size)}</span>`}
/* 기존 js/02-unit-solid.js(viewMe 등) 호환 래퍼 */
function avatarSVG(eq,size=120){return avatarThumb(eq,size)}
function mini3DHTML(it,size=210,frCls='f-none'){const glb=`${MINI_BASE}/glb/${it.f}.glb`,png=`${MINI_BASE}/previews/${it.f}.png`;
  return`<div class="av-fr ${frCls}" style="width:${size+14}px;height:${size+14}px;margin:0 auto"><div class="mv-box mv-inner" style="width:${size}px;height:${size}px"><model-viewer src="${glb}" poster="${png}" animation-name="idle" alt="${it.nm} 3D 캐릭터" autoplay auto-rotate camera-controls interaction-prompt="none" shadow-intensity="0.55" style="width:${size}px;height:${size}px"></model-viewer></div></div><div class="mv-hint">끌어서 돌려 볼 수 있어요</div>`}
/* 3D 모자: 캐릭터 GLB를 받아 head 뼈 아래에 모자 메시를 붙인 새 GLB(blob)를 만들어요 · 애니메이션 때 머리와 같이 움직여요 */
const HAT_CACHE={};
function hatParts(id,r){const P=[],C={red:[.93,.3,.36],pink:[1,.5,.7],yel:[1,.83,.25],blue:[.25,.45,.85],navy:[.13,.17,.32],ink:[.12,.12,.16],pur:[.45,.3,.75],gold:[1,.78,.2],wht:[.97,.97,.97],grn:[.3,.75,.55]};
  const lathe=(prof,col,o={})=>P.push({k:'lathe',prof,col:C[col],...o}),box=(sz,at,col,o={})=>P.push({k:'box',sz,at,col:C[col],...o});
  const ball=(rr,y,col,x=0,z=0)=>lathe([...Array(9)].map((_,i)=>{const t=-Math.PI/2+Math.PI*i/8;return[rr*Math.cos(t),y+rr*Math.sin(t)]}),col,{x,z});
  const dome=(R,H,col,n=8)=>lathe([...Array(n+1)].map((_,i)=>{const t=Math.PI/2*i/n;return[R*Math.cos(t),H*Math.sin(t)]}),col);
  if(id==='party'){const R=r*.55;lathe([[R,0],[0.012,0.4]],'pink');lathe([[R*1.02,0],[R*1.02,0.02],[R*.92,0.06]],'yel');ball(0.045,0.41,'yel')}
  if(id==='beanie'){dome(r*1.02,r*.8,'red');lathe([[r*1.07,-0.01],[r*1.07,0.07],[r*1.03,0.075]],'wht');ball(0.06,r*.8+0.04,'wht')}
  if(id==='cap'){dome(r*1.12,r*.7,'blue');box([r*1.5,0.018,0.2],[0,0.01,r*0.95+0.07],'blue');ball(0.025,r*.7,'blue')}
  if(id==='grad'){lathe([[r*.98,0],[r*.98,0.11],[0,0.11]],'ink');box([r*2.3,0.025,r*2.3],[0,0.12,0],'ink',{ry:Math.PI/4});box([0.02,0.14,0.02],[r*1.05,0.06,0],'yel');ball(0.022,0.135,'yel')}
  if(id==='wizard'){lathe([[r*1.75,0],[r*1.75,0.018],[r*.96,0.018]],'pur');lathe([[r*.96,0.018],[r*.6,0.3],[r*.3,0.48],[0.012,0.62]],'pur',{tilt:-0.18});lathe([[r*.98,0.02],[r*.9,0.1]],'yel')}
  if(id==='crown'){const R=r*.72;lathe([[R,0],[R,0.11]],'gold',{metal:.5});for(let k=0;k<5;k++){const t=2*Math.PI*k/5;lathe([[0.055,0.1],[0,0.2]],'gold',{x:R*.92*Math.sin(t),z:R*.92*Math.cos(t),metal:.5});ball(0.022,0.21,'red',R*.92*Math.sin(t),R*.92*Math.cos(t))}}
  return P}
function hatGeom(pt){const pos=[],nor=[],idx=[];const seg=28,tl=pt.tilt||0,ry=pt.ry||0;
  const put=(x,y,z,nx,ny,nz)=>{if(tl)z+=tl*y*y*3;if(ry){const c=Math.cos(ry),s_=Math.sin(ry);[x,z]=[x*c+z*s_,-x*s_+z*c];[nx,nz]=[nx*c+nz*s_,-nx*s_+nz*c]}
    pos.push(x+(pt.x||0),y,z+(pt.z||0));nor.push(nx,ny,nz);return pos.length/3-1};
  if(pt.k==='lathe'){const pr=pt.prof;for(let i=0;i<pr.length-1;i++){const[r0,y0]=pr[i],[r1,y1]=pr[i+1];let nr=y1-y0,ny=-(r1-r0);const L=Math.hypot(nr,ny)||1;nr/=L;ny/=L;const base=pos.length/3;
      for(let j=0;j<=seg;j++){const t=2*Math.PI*j/seg,c=Math.cos(t),s_=Math.sin(t);put(r0*s_,y0,r0*c,nr*s_,ny,nr*c);put(r1*s_,y1,r1*c,nr*s_,ny,nr*c)}
      for(let j=0;j<seg;j++){const a=base+2*j;idx.push(a,a+2,a+1,a+1,a+2,a+3)}}}
  else{const[w,h,d]=pt.sz.map(v=>v/2),[cx,cy,cz]=pt.at;const F=[[[1,0,0],[0,1,0],[0,0,1]],[[-1,0,0],[0,1,0],[0,0,-1]],[[0,1,0],[0,0,1],[1,0,0]],[[0,-1,0],[0,0,-1],[1,0,0]],[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]]];
    for(const[n,u,v]of F){const b0=pos.length/3;for(const[su,sv]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const q=k=>n[k]*[w,h,d][k]+u[k]*su*[w,h,d][k]+v[k]*sv*[w,h,d][k];put(cx+q(0),cy+q(1),cz+q(2),n[0],n[1],n[2])}idx.push(b0,b0+1,b0+2,b0,b0+2,b0+3)}}
  return{pos,nor,idx}}
async function hatGLB(file,hatId){const key=file+'|'+hatId;if(HAT_CACHE[key])return HAT_CACHE[key];
  const buf=await(await fetch(`${MINI_BASE}/glb/${file}.glb`)).arrayBuffer(),dv=new DataView(buf),jl=dv.getUint32(12,true);
  const J=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,20,jl))),binOff=20+jl+8,binLen=dv.getUint32(20+jl,true);
  (J.images||[]).forEach(im=>{if(im.uri&&!/^(data|blob|https?):/.test(im.uri))im.uri=new URL(`${MINI_BASE}/glb/${im.uri}`,location.href).href});
  const N=J.nodes,hi=N.findIndex(n=>n.name==='head'),hm=N.find(n=>n.name==='head-mesh');if(hi<0||!hm)throw new Error('no head');
  const pa=J.accessors[J.meshes[hm.mesh].primitives[0].attributes.POSITION];
  let hy=0,hz=0;const walk=(i,y,z)=>{const t=N[i].translation||[0,0,0];y+=t[1];z+=t[2];if(i===hi){hy=y;hz=z;return true}return(N[i].children||[]).some(c=>walk(c,y,z))};J.scenes[J.scene||0].nodes.forEach(i=>walk(i,0,0));
  const r=Math.min(pa.max[0],0.25)*1.06,top=pa.max[1]-hy,cz=(Math.max(pa.min[2],-0.2)+pa.max[2])/2-hz,sink=hatId==='crown'||hatId==='party'?0.03:0.13;
  const parts=hatParts(hatId,r),chunks=[];let off=binLen+((4-binLen%4)%4);const prims=[];
  const addView=(arr,T,target)=>{const b=new Uint8Array(new T(arr).buffer);const v={buffer:0,byteOffset:off,byteLength:b.length};if(target)v.target=target;chunks.push([off,b]);off+=b.length;off+=(4-off%4)%4;J.bufferViews.push(v);return J.bufferViews.length-1};
  for(const pt of parts){const g=hatGeom(pt),mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];for(let i=0;i<g.pos.length;i++){const k=i%3;mn[k]=Math.min(mn[k],g.pos[i]);mx[k]=Math.max(mx[k],g.pos[i])}
    const ap=J.accessors.push({bufferView:addView(g.pos,Float32Array,34962),componentType:5126,count:g.pos.length/3,type:'VEC3',min:mn,max:mx})-1;
    const an=J.accessors.push({bufferView:addView(g.nor,Float32Array,34962),componentType:5126,count:g.nor.length/3,type:'VEC3'})-1;
    const ai=J.accessors.push({bufferView:addView(g.idx,Uint16Array,34963),componentType:5123,count:g.idx.length,type:'SCALAR'})-1;
    const mi=J.materials.push({name:'hat',doubleSided:true,pbrMetallicRoughness:{baseColorFactor:[...pt.col,1],metallicFactor:pt.metal||0,roughnessFactor:pt.metal?0.35:0.8}})-1;
    prims.push({attributes:{POSITION:ap,NORMAL:an},indices:ai,material:mi})}
  const mesh=J.meshes.push({name:'hat',primitives:prims})-1,node=N.push({name:'hat',mesh,translation:[0,top-sink,cz]})-1;(N[hi].children=N[hi].children||[]).push(node);
  const bin=new Uint8Array(off);bin.set(new Uint8Array(buf,binOff,binLen),0);chunks.forEach(([o,b])=>bin.set(b,o));J.buffers[0].byteLength=off;
  let js=new TextEncoder().encode(JSON.stringify(J));const jp=(4-js.length%4)%4;if(jp){const t=new Uint8Array(js.length+jp).fill(32);t.set(js);js=t}
  const out=new Uint8Array(12+8+js.length+8+bin.length),o=new DataView(out.buffer);o.setUint32(0,0x46546C67,true);o.setUint32(4,2,true);o.setUint32(8,out.length,true);
  o.setUint32(12,js.length,true);o.setUint32(16,0x4E4F534A,true);out.set(js,20);o.setUint32(20+js.length,bin.length,true);o.setUint32(24+js.length,0x004E4942,true);out.set(bin,28+js.length);
  return HAT_CACHE[key]=URL.createObjectURL(new Blob([out],{type:'model/gltf-binary'}))}
function mountSpin(host,render,{speed=0.6}={}){
  if(host&&host.id==='avMe'){mountAvatar(host,()=>myEq(),160);return}
  let yaw=0.6,last=0;host.innerHTML=render(yaw);if(reduced)return;
  const tick=ts=>{if(!host.isConnected)return;if(ts-last>45){yaw+=Math.min(0.2,(ts-last)/1000*speed);last=ts;host.innerHTML=render(yaw)}requestAnimationFrame(tick)};
  requestAnimationFrame(ts=>{last=ts;requestAnimationFrame(tick)})}
function mountAvatar(host,getEq,size=210){let curKey='',token=0;
  function sync(){if(!host||!host.isConnected)return;const eq=getEq(),it=shopItem('mini',eq.mini),fr=shopItem('frame',eq.frame);
    const hat=eq.hat&&eq.hat!=='none'?eq.hat:'';const key=it.id+':'+fr.id+':'+hat+':'+eq.title;if(key===curKey)return;
    curKey=key;const myTok=++token;
    host.innerHTML=mini3DHTML(it,size,fr.cls)+titleChip(eq.title);const mv=$('model-viewer',host);
    if(mv)mv.addEventListener('error',()=>{if(token===myTok)host.innerHTML=avatarThumb(eq,size)});
    if(mv&&hat)hatGLB(it.f,hat).then(u=>{if(token===myTok&&mv.isConnected)mv.src=u}).catch(()=>{})}
  sync();return sync}

/* 캡슐 뽑기: 포인트 뽑기는 중복 없음 · 오늘의 계산 완료 시 무료 1회(무료는 이미 가진 캐릭터도 나올 수 있음 → T82: 뽑기 값의 1/5 돌려줌) · 하루 최대 2회 */
function gachaInfo(){const S=shopState(),t=today(),pool=shopCat('mini').items.filter(it=>it.p>0&&!owns('mini',it.id));
  const used=S.gachaDay===t?NUM(S.gachaCnt):0,drillDone=NUM(dayState().c.drill)>0||OBJ(DB._drill).last===t;
  const free=drillDone&&S.freeGachaDay!==t&&pool.length>0&&used<GACHA_MAX_DAY;
  return{pool,used,left:Math.max(0,GACHA_MAX_DAY-used),free,tix:bonusLeft(),total:shopCat('mini').items.filter(it=>it.p>0).length}}
/* 보스 도전 보물상자에서 받은 것: 늘어나기만 하는 개수(Got/Used)로 저장해야 기기끼리 합칠 때(큰 값 우선) 되살아나지 않아요 */
const bonusLeft=()=>{const S=shopState();return Math.max(0,NUM(S.bonusGot)-NUM(S.bonusUsed))};
const shieldLeft=()=>{const S=shopState();return Math.max(0,NUM(S.shieldGot)-NUM(S.shieldUsed))};
function pullGacha(useTix){const g=gachaInfo();if(!g.pool.length)return{err:'all'};
  if(useTix){if(g.tix<=0)return{err:'tix'};const S=shopState();S.bonusUsed=NUM(S.bonusUsed)+1;const ws=g.pool.map(it=>RAR_W[it.r]||30);let roll=Math.random()*ws.reduce((a,b)=>a+b,0),won=g.pool[g.pool.length-1];
    for(let i=0;i<g.pool.length;i++){roll-=ws[i];if(roll<=0){won=g.pool[i];break}}S.own['mini:'+won.id]=1;save();return{won,free:true,dup:false,tix:true}}
  if(g.left<=0)return{err:'limit'};
  if(!g.free&&balance()<GACHA_COST)return{err:'pts',need:GACHA_COST-balance()};
  const S=shopState(),t=today();if(S.gachaDay!==t){S.gachaDay=t;S.gachaCnt=0}
  if(g.free)S.freeGachaDay=t;else S.spent+=GACHA_COST;
  S.gachaCnt=NUM(S.gachaCnt)+1;
  const pool=g.free?shopCat('mini').items.filter(it=>it.p>0):g.pool;
  const ws=pool.map(it=>RAR_W[it.r]||30);let roll=Math.random()*ws.reduce((a,b)=>a+b,0),won=pool[pool.length-1];
  for(let i=0;i<pool.length;i++){roll-=ws[i];if(roll<=0){won=pool[i];break}}
  const dup=owns('mini',won.id);S.own['mini:'+won.id]=1;save();
  /* [T82] 중복(지금은 무료 뽑기에서만 나옴) → 포인트 돌려주기. 하루 무료 1회라 날짜 열쇠로 한 번만 */
  const back=dup&&award(GACHA_DUP_BACK,'gdup:'+t+':'+S.gachaCnt,'이미 있는 캐릭터라 포인트를 돌려받았어요')?GACHA_DUP_BACK:0;
  return{won,free:g.free,dup,back}}

function viewShop(){
  crumbs.innerHTML=`<span class="sep">›</span><a href="#me">내 기록</a><span class="sep">›</span><span>꾸미기 상점</span>`;
  let cat='mini',preview=null,gachaBusy=false;
  app.innerHTML=`<div class="unit-head"><div><h1>꾸미기 상점</h1><p>포인트로 내 3D 캐릭터와 프로필을 꾸며요. 물건을 사도 <b>모은 포인트 기록은 줄지 않고</b>, 쓸 수 있는 포인트만 줄어요.</p></div></div>
   <div class="card panel gacha-card" id="gachaBox"></div>
   <div class="card panel shop"><div class="shop-top"><div class="av-stage" id="avBig"></div><div class="shop-info"><div class="stat"><small>쓸 수 있는 포인트</small><b class="rm" id="bal"></b></div><div class="shop-act" id="shopAct" aria-live="polite"></div></div></div>
   <div class="seg shopTabs" role="tablist">${SHOP.map(C=>`<button type="button" data-c="${C.cat}" role="tab">${C.nm}</button>`).join('')}</div><div class="shop-grid" id="shopGrid"></div></div>`;
  const eqNow=()=>{const e=myEq();if(preview&&preview.cat!=='hi')e[preview.cat]=preview.id;return e};
  const syncAv=mountAvatar($('#avBig',app),eqNow,210);
  function drawGacha(resHTML=''){const g=gachaInfo(),got=g.total-g.pool.length,box=$('#gachaBox',app);
    const btnTxt=!g.pool.length?'모든 3D 캐릭터를 모았어요 🎉':g.left<=0?`오늘 뽑기 완료 (${GACHA_MAX_DAY}/${GACHA_MAX_DAY})`:g.free?'🎁 오늘의 계산 무료 뽑기!':`🎁 캡슐 뽑기 (${GACHA_COST}포인트)`;
    const dis=!g.pool.length||g.left<=0||(!g.free&&balance()<GACHA_COST)||gachaBusy;
    box.innerHTML=`<div class="gacha-head"><h2>🎁 3D 미니 캐릭터 캡슐 뽑기</h2><button type="button" class="btn primary gachaGo" ${dis?'disabled':''}>${btnTxt}</button>${g.tix&&g.pool.length?`<button type="button" class="btn gachaTix" ${gachaBusy?'disabled':''}>🎟️ 보스 뽑기권 쓰기 (${g.tix}장)</button>`:''}</div>
      <p class="gacha-meta"><b>포인트 뽑기는 중복 없음!</b> 아직 없는 캐릭터만 나와요 · 무료 뽑기는 가진 캐릭터가 또 나올 수도 있어요(그때는 <b class="rm">${GACHA_DUP_BACK}포인트</b>를 돌려받아요) · 모은 캐릭터 <b class="rm">${got}/${g.total}</b> · 오늘 남은 횟수 <b class="rm">${g.left}/${GACHA_MAX_DAY}</b>${g.free?' · <b style="color:var(--ok)">오늘의 계산 완료 무료권 사용 가능!</b>':' · 오늘의 계산을 끝내면 하루 1회 무료!'}</p>
      ${resHTML?`<div class="gacha-stage">${resHTML}</div>`:''}`;
    const gb=$('.gachaGo',box),gt=$('.gachaTix',box);
    const go=useTix=>{if(gachaBusy)return;gachaBusy=true;drawGacha('<div class="gacha-cap" aria-hidden="true">💊</div><p class="muted" style="margin:6px 0 0">캡슐이 열리고 있어요…</p>');
      setTimeout(()=>{const r=pullGacha(useTix);gachaBusy=false;
        if(r.err){drawGacha(`<p class="muted">${r.err==='pts'?`포인트가 ${r.need}만큼 모자라요.`:r.err==='limit'?'오늘 뽑기 횟수를 다 썼어요. 내일 다시 뽑아요!':r.err==='tix'?'보스 뽑기권이 없어요.':'이미 모든 캐릭터를 모았어요!'}</p>`);return}
        const w=r.won;if(r.dup)toast(`앗, 이미 가진 ‘${w.nm}’가 나왔어요. 대신 ${r.back||GACHA_DUP_BACK}포인트를 돌려받았어요!`);else celebrate(`${RAR_NM[w.r]} 캐릭터 ‘${w.nm}’를 얻었어요!`);
        drawGacha(`<div class="gacha-res"><span class="rar ${w.r}">${RAR_NM[w.r]}</span><h3 style="margin:4px 0 8px">${w.nm}${r.dup?' <small class="muted">(이미 있어요)</small>':''}</h3>${mini3DHTML(w,170,shopItem('frame',myEq().frame).cls)}${r.dup?`<p class="gacha-back" style="margin:8px 0 0;font-weight:700;color:var(--ok)">💰 이미 있는 캐릭터라 ${r.back||GACHA_DUP_BACK}포인트를 돌려받았어요</p>`:''}<p style="margin:10px 0 0"><button type="button" class="btn primary gEquip">바로 장착하기</button></p></div>`);
        const ge=$('.gEquip',box);if(ge)ge.onclick=()=>{equipItem('mini',w.id);setPreview(null);toast(`${w.nm} 캐릭터로 바꿨어요!`);drawGacha('')};
        draw()},reduced?0:650)};
    if(gb)gb.onclick=()=>go(false);if(gt)gt.onclick=()=>go(true)}
  function setPreview(p){preview=p;themePreview=p&&p.cat==='hi'?shopItem('hi',p.id):null;applyTheme();syncAv();draw()}
  function draw(){$('#bal',app).textContent=balance();$$('.shopTabs button',app).forEach(b=>{const on=b.dataset.c===cat;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});
    const C=shopCat(cat),E=myEq();
    $('#shopGrid',app).innerHTML=C.items.map(it=>{const own=owns(cat,it.id),on=E[cat]===it.id,sel=preview&&preview.cat===cat&&preview.id===it.id;
      const pic=cat==='hat'?`<span class="hat-ic">${it.ic}</span>`:cat==='hi'?`<span class="hi-sw"><span style="background:linear-gradient(transparent 52%,${it.c} 52%)">형광펜</span></span>`:cat==='frame'?`<span class="av-fr ${it.cls} fr-sw"></span>`:cat==='title'?`<span class="ti-chip">${it.id==='none'?'—':'🏅 '+it.nm}</span>`:miniThumbHTML(it,88);
      const badge=it.r?`<span class="rar ${it.r}">${RAR_NM[it.r]}</span>`:'';
      return`<button type="button" class="shop-item ${on?'on':''} ${sel?'sel':''}" data-id="${it.id}" aria-pressed="${!!sel}">${badge}<span class="pic">${pic}</span><b>${it.nm}</b><small>${on?'쓰는 중':own?'가지고 있음':it.bossOnly?'🔒 보스 상자 한정':it.p+' 포인트'}</small></button>`}).join('');
    $$('#shopGrid .shop-item',app).forEach(b=>b.onclick=()=>setPreview({cat,id:b.dataset.id}));act();if(!gachaBusy&&!$('.gacha-res',app))drawGacha()}
  function act(){const A=$('#shopAct',app);if(!preview){A.innerHTML='<span class="muted">아래에서 고르면 위 캐릭터에 먼저 입혀 볼 수 있어요.</span>';return}
    const it=shopItem(preview.cat,preview.id),own=owns(preview.cat,preview.id),on=myEq()[preview.cat]===preview.id;
    if(on){A.innerHTML=`<b>${it.nm}</b> <span class="muted">· 쓰는 중이에요</span>`;return}
    if(own){A.innerHTML=`<b>${it.nm}</b> <button type="button" class="btn primary">이걸로 바꾸기</button>`;$('button',A).onclick=()=>{equipItem(preview.cat,preview.id);setPreview(null);toast('바꿨어요!')};return}
    if(it.bossOnly){const b=BOSSES.find(x=>x.id===it.bossOnly);A.innerHTML=`<b>${it.nm}</b> <span class="muted">· 포인트로는 못 사요. <a href="#boss">보스 도전</a>에서 ${b?josa(b.nm,'을','를')+' 물리치고 ':''}보물상자를 열면 나올 수 있어요.</span>`;return}
    const lack=it.p-balance();
    A.innerHTML=`<b>${it.nm}</b> · <b class="rm">${it.p}</b> 포인트 ${lack>0?`<span class="muted">· ${lack}포인트 더 모으면 살 수 있어요</span>`:'<button type="button" class="btn primary">사기</button>'}`;
    const bb=$('button',A);if(bb)bb.onclick=()=>{if(buyItem(preview.cat,preview.id)){setPreview(null);celebrate(`${josa(it.nm,'을','를')} 샀어요!`)}}}
  $$('.shopTabs button',app).forEach(b=>b.onclick=()=>{cat=b.dataset.c;setPreview(null)});draw();refreshLedger().then(L=>{if(L&&$('#bal',app))draw()})}

