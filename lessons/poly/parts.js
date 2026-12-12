/* [T78] 차시 poly — 이 차시에만 쓰는 그림·조작·생성기. 같이 쓰는 것은 lessons/_solid/parts.js, 글은 같은 폴더 content.js.
 * 내주는 것: window.HG_LES.poly */
(()=>{
'use strict';
const {POLY_KN,RD,dash3,polyMesh}=window.HG_LES._solid;

/* ── 공용 3D 그림 빌더 ── */
const figPolyDuo=()=>({items:[
  {mesh:SOLIDS.cube.mk(),cap:'상자',yaw:-0.5,pitch:0.36,pad:0.38},   /* [T97] 이름('다면체')은 부엉 쌤이 붙이기 전에 보이지 않게 */
  {mesh:SOLIDS.cyl.mk(),cap:'캔',yaw:-0.45,pitch:0.34,pad:0.38}
]});
/* [T31] 층으로 세기 표시: kind v·e·f, on=지금 세는 곳(주황, 깜빡), done=이미 센 곳(파랑). 곳 이름 lo=1층 · hi=2층 · bt=층 사이 */
const FLOOR_ON='#bf5500',FLOOR_DONE={v:'#2a4d9e',e:'rgba(42,77,158,.55)',f:'#dbe5f7'},FLOOR_ONF='#fde3c3';
const floorHL=(kind,on,done=[])=>(v,m,inter)=>{
  if(typeof floorInfo!=='function')return;
  const I=floorInfo(m),top=I.n-1,ids=part=>{const g=I.G[kind].filter(g=>kind==='v'?(part==='lo'?g.key==='v0':g.key==='v'+top&&top>0)
      :kind==='e'?(part==='lo'?g.key==='in0':part==='hi'?g.key==='in'+top&&top>0:g.key[0]==='b')
      :(part==='lo'?g.key==='fl0':part==='hi'?g.key==='fl'+top&&top>0:g.key[0]==='w'));return new Set(g.flatMap(x=>x.ids))};
  const ON=new Set(on.flatMap(p=>[...ids(p)])),DN=new Set(done.flatMap(p=>[...ids(p)]));
  let lit=true;const col=x=>ON.has(x)?(lit?(kind==='f'?FLOOR_ONF:FLOOR_ON):null):DN.has(x)?FLOOR_DONE[kind]:null;
  if(kind==='v'){v.mode='v';v.vcol=col}else if(kind==='e')v.ecol=col;else v.fcol=col;
  (v._pulse||[]).forEach(clearTimeout);v._pulse=[];v._selfPulse=true;
  if(inter&&ON.size)for(let t=1;t<=6;t++)v._pulse.push(setTimeout(()=>{lit=t%2===0;v.dirty=true},230*t));
};
/* [T32] 두 밑면의 모서리만 주황(아래 밑면은 가려져도 굵은 선으로 보여요) */
const baseEdgesHL=(v,m)=>{const K=new Set();(m.base||[]).forEach(fi=>{const f=m.F[fi];f.forEach((a,j)=>{const b=f[(j+1)%f.length];K.add(Math.min(a,b)+'-'+Math.max(a,b))})});v.ecol=k=>K.has(k)?'#bf5500':null};
const figPolyFloors=()=>({items:[
  {mesh:TYPE.prism.mk(5),hl:floorHL('v',['lo']),cap:'오각기둥',yaw:-0.5,pitch:0.34,pad:0.38},
  {mesh:TYPE.pyramid.mk(5),hl:floorHL('v',['lo']),cap:'오각뿔',yaw:-0.5,pitch:0.34,pad:0.38}
]});
const figPolyQuiz1=()=>({items:[
  {mesh:cuboid(),cap:'직육면체',yaw:-0.52,pitch:0.38,pad:0.38},
  {mesh:SOLIDS.cyl.mk(),cap:'원기둥',yaw:-0.42,pitch:0.34,pad:0.38}
]});
const figFrustum3D=(n=4,hl='all',extApex=false)=>{
  const h=1.25,k=0.55,R=1.25;
  return{mesh:frustum(regPoly(n,R,n===4?Math.PI/4:undefined),k,h),hl,yaw:-0.5,pitch:0.35,pad:extApex?0.32:0.38,
    after:extApex?(ctx,vw)=>{
      const P=regPoly(n,R,n===4?Math.PI/4:undefined),ap=[0,0,h/(1-k)];
      P.forEach(p=>dash3(ctx,vw,[p[0]*k,p[1]*k,h],ap,RD,1.5));
    }:undefined};
};

/* [T31] poly 첫걸음 A 빠른 구별: 종류 0~5 다면체 O/X · 6~9 어느 가족 · 10 pq1 */
const POLY_OX=['다면체예요','다면체가 아니에요'],POLY_FAM=['각기둥','각뿔','각뿔대','셋 다 아닌 다면체'];   /* [T212] (O)/(X) 꼬리표 빼기(선생님 2026-12-12) */
const polyQ1='<small class="muted">1단계</small><br>이 입체도형은 <b>다면체</b>일까요?<br><small>다면체: <b>다각형</b>인 면으로만 둘러싸인 입체도형</small>';
const polyQ2='<small class="muted">2단계</small><br>이 입체도형은 다면체예요. <b>어느 가족</b>일까요?<br><small>밑면이 몇 개인지, 두 밑면의 크기가 같은지, 옆면이 어떤 모양인지 보세요.</small>';
function polyRapid(k,seed){
  const n=3+(((seed*2654435761)>>>0)%4),kn=POLY_KN[n];
  const ox=(mesh,isP,why)=>({fig:polyMesh(mesh),q:polyQ1,choices:POLY_OX,ans:POLY_OX[isP?0:1],why});
  const fam=(mesh,ans,why)=>({fig:polyMesh(mesh),q:polyQ2,choices:POLY_FAM,ans,why});
  switch(k){
    case 0:return ox(TYPE.prism.mk(n),true,`${kn}기둥은 밑면도 옆면도 모두 다각형이라서 다면체예요.`);
    case 1:return ox(SOLIDS.cyl.mk(),false,'원기둥은 옆면이 <b>굽은 면(곡면)</b>이라서 다면체가 아니에요. 각기둥과 모양은 닮았지만 굽은 면 하나 때문에 달라요!');
    case 2:return ox(TYPE.pyramid.mk(n),true,`${kn}뿔은 밑면은 ${kn}형, 옆면은 삼각형이라서 다면체예요.`);
    case 3:return ox(SOLIDS.cone.mk(),false,'원뿔은 밑면이 원이고 옆면이 <b>굽은 면(곡면)</b>이라서 다면체가 아니에요. 각뿔과 닮았지만 달라요!');
    case 4:return ox(SOLIDS.sph.mk(),false,'구는 전체가 <b>굽은 면(곡면)</b>이라서 다면체가 아니에요.');
    case 5:return ox(TYPE.frustum.mk(n),true,'처음 보는 모양이어도 괜찮아요. 굽은 면 없이 모든 면이 다각형이면 다면체예요.');
    case 6:return fam(TYPE.prism.mk(n),'각기둥',`밑면 2개가 <b>합동</b>(크기가 같음)이고 옆면이 직사각형이에요 → <b>${kn}기둥</b>`);
    case 7:return fam(TYPE.pyramid.mk(n),'각뿔',`밑면이 <b>1개</b>이고 옆면이 삼각형이에요 → <b>${kn}뿔</b>`);
    case 8:return fam(TYPE.frustum.mk(n),'각뿔대',`밑면 2개가 평행하지만 <b>크기가 달라요</b>. 옆면은 사다리꼴! 각뿔을 밑면에 평행하게 잘라 낸 이 모양을 <b>각뿔대</b>라고 해요 → <b>${kn}뿔대</b>`);
    case 9:{const S=SOLIDS[['oct','ico','dod'][seed%3]];
      return fam(S.mk(),'셋 다 아닌 다면체',`${S.name}는 모든 면이 다각형이라 다면체이지만, 밑면과 옆면으로 나눌 수 없어서 각기둥 · 각뿔 · 각뿔대가 아니에요.`)}
    default:return{fig:figPolyQuiz1(),q:'<small class="muted">정리</small><br>원기둥과 직육면체 중 <b>다면체</b>는 어느 것인가요?',choices:['직육면체','원기둥','둘 다 다면체','둘 다 다면체가 아니에요'],ans:'직육면체',why:'맞아요! 직육면체는 모든 면이 직사각형(다각형)이므로 다면체예요. 원기둥은 굽은 면이 있어서 아니에요.'};
  }
}

window.HG_LES=window.HG_LES||{};
window.HG_LES.poly={POLY_OX,baseEdgesHL,figFrustum3D,figPolyDuo,figPolyFloors,figPolyQuiz1,floorHL,polyRapid};
})();
