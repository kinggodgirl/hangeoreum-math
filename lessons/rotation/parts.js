/* [T78] 차시 rotation — 이 차시에만 쓰는 그림·조작·생성기. 같이 쓰는 것은 lessons/_solid/parts.js, 글은 같은 폴더 content.js.
 * 내주는 것: window.HG_LES.rotation */
(()=>{
'use strict';
const {HL,POLY_KN,afterAxis,drawCutEllipse,figRotSolid3D,planeRotSVG,polyMesh,sectorPrismMesh}=window.HG_LES._solid;

/* [T45] rotation 첫걸음 A 빠른 구별(선생님 요청: 회전체인 것과 아닌 것을 보여 주며 고르기).
   ① 회전체 O/X 8장(원기둥↔각기둥, 원뿔↔각뿔, 원뿔대↔각뿔대 짝 + 구 · 반원기둥 함정) → ② 평면도형을 돌리면 무엇? 3장 → ③ 정리(두 입체 비교). */
const ROT_OX=['회전체예요','회전체가 아니에요'],ROT_NM=['원기둥','원뿔','원뿔대','구'];   /* [T212] (O)/(X) 꼬리표 빼기(선생님 2026-12-12) */
const rotQ1='<small class="muted">1단계</small><br>이 입체도형은 <b>회전체</b>일까요?<br><small>회전체: 평면도형을 한 직선(회전축) 둘레로 <b>한 바퀴 돌려</b> 만든 입체도형</small>';
const rotQ2='<small class="muted">2단계</small><br>이 평면도형을 직선 <i>l</i> 둘레로 <b>한 바퀴</b> 돌리면 어떤 회전체가 될까요?';
function rotRapid(k,seed){
  const u=((seed*2654435761)>>>0),n=3+(u%4),kn=POLY_KN[n],r=0.9+((u>>>4)%4)*0.08,h=1.5+((u>>>8)%4)*0.15;
  const ox=(fig,isR,why)=>({fig,q:rotQ1,choices:ROT_OX,ans:ROT_OX[isR?0:1],why});
  const nm=(fig,ans,why)=>({fig,q:rotQ2,choices:ROT_NM,ans,why});
  switch(k){
    case 0:return ox(figRotSolid3D('cyl',{r,h,axis:false}),true,'원기둥은 <b>직사각형</b>을 한 변 둘레로 한 바퀴 돌려 만든 회전체예요.');
    case 1:return ox(polyMesh(TYPE.prism.mk(n)),false,`${kn}기둥은 옆면이 평평한 직사각형이에요. 어떤 평면도형을 돌려도 모서리가 있는 ${kn}기둥은 만들 수 없어요. 원기둥과 닮았지만 회전체가 아니에요!`);
    case 2:return ox(figRotSolid3D('cone',{r,h,axis:false}),true,'원뿔은 <b>직각삼각형</b>을 직각을 낀 한 변 둘레로 한 바퀴 돌려 만든 회전체예요.');
    case 3:return ox(polyMesh(TYPE.pyramid.mk(n)),false,`${kn}뿔은 밑면이 ${kn}형이고 옆면이 평평한 삼각형이에요. 돌려서 만든 모양이 아니라 회전체가 아니에요. 원뿔과 닮았지만 달라요!`);
    case 4:return ox(figRotSolid3D('frust',{r,h,axis:false}),true,'원뿔대는 <b>직각이 두 개인 사다리꼴</b>을 한 바퀴 돌려 만든 회전체예요.');
    case 5:return ox(polyMesh(TYPE.frustum.mk(n)),false,`${kn}뿔대는 밑면이 ${kn}형인 다면체예요. 위아래가 다른 크기라 원뿔대와 닮았지만, 돌려서 만든 모양이 아니라 회전체가 아니에요.`);
    case 6:return ox(polyMesh(SOLIDS.sph.mk()),true,'구는 <b>반원</b>을 지름 둘레로 한 바퀴 돌려 만든 회전체예요.');
    case 7:return ox(polyMesh(sectorPrismMesh(1.1,180,1.6)),false,'굽은 면이 있어도 회전체가 아닐 수 있어요! 위에서 내려다보면 원이 아니라 <b>반원</b>이에요. 한 바퀴 돌려 만든 모양이면 위에서 볼 때 원이 돼요.');
    case 8:return nm(planeRotSVG('rect'),'원기둥','직사각형을 한 변 둘레로 돌리면 위아래 원의 크기가 같은 <b>원기둥</b>이 돼요.');
    case 9:return nm(planeRotSVG('tri'),'원뿔','직각삼각형을 돌리면 꼭대기가 뾰족한 <b>원뿔</b>이 돼요.');
    case 10:return nm(planeRotSVG('trap'),'원뿔대','직각이 두 개인 사다리꼴을 돌리면 위아래 원의 크기가 다른 <b>원뿔대</b>가 돼요.');
    default:return{fig:{items:[{mesh:SOLIDS.cone.mk(),cap:'원뿔'},{mesh:SOLIDS.y4.mk(),cap:'사각뿔'}]},q:'<small class="muted">정리</small><br>원뿔과 사각뿔 중 <b>회전체</b>는 어느 것인가요?',choices:['원뿔','사각뿔','둘 다 회전체','둘 다 회전체가 아니에요'],ans:'원뿔',why:'맞아요! 원뿔은 직각삼각형을 돌려 만든 회전체예요. 사각뿔은 면이 모두 평평한 다각형인 다면체예요.'};
  }
}

/* [T46] 회전체 부엉 쌤: 평면도형이 회전축 둘레로 '실제로 도는' 모습과 평행한 평면으로 '자르는' 모습(선생님 보고: 움직임으로 보여 줘야 이해해요).
   revMesh(prof,th): (반지름 r, 높이 z) 평면도형 prof(반시계 방향)를 축(z) 둘레로 th만큼 돌린 입체. th<2π면 앞뒤에 평면도형 면이 남아요.
   rotSweepFig: 한 바퀴 도는 애니메이션(지나간 자리가 입체로 남고, 지금 평면도형은 주황). 박자 hl은 m._S(상태)를 바꿔 같은 그림에서 표시만 바꿔요. */
function revMesh(prof,th){
  const full=th>=TAU-1e-6,N=full?48:Math.max(1,Math.ceil(th/TAU*48)),K=full?N:N+1,V=[],id=prof.map(()=>[]);
  prof.forEach(([r,z],i)=>{if(r<1e-9){const k=V.length;V.push([0,0,z]);for(let j=0;j<K;j++)id[i][j]=k}
    else for(let j=0;j<K;j++){const a=th*j/N;id[i][j]=V.length;V.push([r*Math.cos(a),r*Math.sin(a),z])}});
  const dd=f=>f.filter((x,i)=>x!==f[(i+f.length-1)%f.length]);
  const F=[],sm=[],hard=[],n=prof.length,key=(a,b)=>Math.min(a,b)+'-'+Math.max(a,b);
  for(let i=0;i<n;i++){const i2=(i+1)%n;if(prof[i][0]<1e-9&&prof[i2][0]<1e-9)continue;
    for(let j=0;j<N;j++){const j2=full?(j+1)%N:j+1,f=dd([id[i][j],id[i][j2],id[i2][j2],id[i2][j]]);if(f.length>=3){F.push(f);sm.push(true)}}}
  prof.forEach(([r,,c],i)=>{if(r>1e-9&&c!=='s')for(let j=0;j<N;j++)hard.push(key(id[i][j],id[i][full?(j+1)%N:j+1]))});
  if(!full){F.push(dd(prof.map((_,i)=>id[i][0])));sm.push(false);F.push(dd(prof.map((_,i)=>id[i][N])).reverse());sm.push(false)}
  const m=makeMesh(V,F,{smooth:sm,hard,curved:true});m.N=F.map(f=>faceNormal(V,f,null));return m;
}
const ROT_PROF={
  rect:()=>[[0,0],[1,0],[1,1.8],[0,1.8]],
  tri:()=>[[0,0],[1.1,0],[0,1.8]],
  trap:()=>[[0,0],[1.1,0],[0.55,1.6],[0,1.6]],
  semi:()=>{const R=1.05,P=[];for(let k=0;k<=16;k++){const f=Math.PI-Math.PI*k/16;P.push([R*Math.sin(f),R-R*Math.cos(f),k===0||k===16?'':'s'])}return P},
  gap:()=>[[0.55,0],[1.15,0],[1.15,1.5],[0.55,1.5]]
};
const ROT_EASE=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
function rotSweepFig(kind,o={}){
  const prof=ROT_PROF[kind](),H=Math.max(...prof.map(p=>p[1])),fullM=revMesh(prof,TAU);
  const S={th:o.start??0,goal:o.start??0,t0:0,from:0,show:o.show||'',dur:o.dur||2600};
  const meshAt=th=>revMesh(prof,Math.max(0.06,th));
  const m=meshAt(S.th);m._S=S;m._prof=prof;
  const at=(p,th)=>[p[0]*Math.cos(th),p[0]*Math.sin(th),p[1]];
  const after=(ctx,vw)=>{
    afterAxis(ctx,vw,H);
    if(S.th<TAU-1e-3||S.show==='face'){const P=prof.map(p=>vw.proj(at(p,S.th)));ctx.save();ctx.beginPath();P.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();
      ctx.fillStyle='rgba(247,201,127,0.62)';ctx.fill();ctx.strokeStyle=HL;ctx.lineWidth=2.6;ctx.lineJoin='round';ctx.stroke();ctx.restore()}
    if(S.show==='gen'||S.show==='genAll'){const i=prof.findIndex((p,k)=>{const q=prof[(k+1)%prof.length];return p[0]>1e-9&&Math.abs(q[1]-p[1])>1e-6&&(o.gen==null||k===o.gen)});
      if(i>=0){const q=prof[(i+1)%prof.length];ctx.save();ctx.lineCap='round';ctx.strokeStyle=HL;ctx.lineWidth=6;
        const ths=S.show==='genAll'?[0,1,2,3,4,5,6,7].map(k=>S.th+TAU*k/8):[S.th];ths.forEach(t=>line(ctx,vw.proj(at(prof[i],t)),vw.proj(at(q,t))));ctx.restore()}}
    if(S.show==='axis'){const A=vw.proj([0,0,-0.28]),B=vw.proj([0,0,H+0.42]);ctx.save();ctx.strokeStyle=HL;ctx.lineWidth=5;ctx.lineCap='round';line(ctx,A,B);ctx.restore()}
  };
  const hl=(v,mm)=>{v._selfPulse=true;const st=mm._S;
    v.tick=()=>{if(st.th===st.goal)return;const t=Math.min(1,(performance.now()-st.t0)/st.dur);st.th=(typeof reduced!=='undefined'&&reduced)?st.goal:st.from+(st.goal-st.from)*ROT_EASE(t);if(t>=1)st.th=st.goal;
      v.setScene([{mesh:meshAt(st.th),st:{tint:[236,239,245]}}],{R:fullM.R,center:fullM.c});v.dirty=true};
    if(o.auto!==false&&st.goal<TAU){st.from=st.th;st.goal=TAU;st.t0=performance.now()}
  };
  return{mesh:m,hl,after,R:fullM.R,center:fullM.c,yaw:o.yaw??-0.5,pitch:o.pitch??0.32,pad:o.pad??0.34,cap:o.cap};
}
/* 같은 그림에서 표시만 바꾸는 박자 hl(돌기는 끝까지 이어져요) */
const rotShow=(show,spin)=>(v,m)=>{v._selfPulse=true;if(m._S){m._S.show=show;if(spin&&m._S.goal<TAU){m._S.from=m._S.th;m._S.goal=TAU;m._S.t0=performance.now()}}v.dirty=true};
/* 원뿔을 밑면에 평행한 평면으로 자르기: 평면이 내려와 자르고(단면 원 주황), 위쪽 작은 원뿔이 들려 올라가요. */
function rotCutFig(){
  const R=1.1,H=1.9,c=0.85,rc=R*(1-c/H),coneM=revMesh([[0,0],[R,0],[0,H]],TAU),frM=revMesh([[0,0],[R,0],[rc,c],[0,c]],TAU),topM=revMesh([[0,c],[rc,c],[0,H]],TAU);
  const S={z:H+0.35,lift:0,phase:'plane',t0:performance.now()};
  const m=revMesh([[0,0],[R,0],[0,H]],TAU);m._S=S;
  const after=(ctx,vw)=>{
    if(S.phase!=='done'){const z=S.z,w=R*1.55,P=[[-w,-w,z],[w,-w,z],[w,w,z],[-w,w,z]].map(p=>vw.proj(p));ctx.save();ctx.beginPath();P.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();
      ctx.fillStyle='rgba(42,77,158,0.16)';ctx.fill();ctx.strokeStyle='#2a4d9e';ctx.lineWidth=1.6;ctx.stroke();ctx.restore()}
    if(S.z<H)drawCutEllipse(ctx,vw,R*(1-Math.min(S.z,H)/H),Math.min(S.z,H));
  };
  const hl=(v,mm)=>{v._selfPulse=true;const st=mm._S;
    v.tick=()=>{const t=Math.min(1,(performance.now()-st.t0)/1800),e=(typeof reduced!=='undefined'&&reduced)?1:ROT_EASE(t);
      if(st.phase==='plane'){st.z=H+0.35-(H+0.35-c)*e;v.dirty=true}
      else if(st.phase==='lift'){st.lift=0.75*e;v.setScene([{mesh:frM,st:{tint:[236,239,245]}},{mesh:topM,off:[0,0,st.lift],st:{tint:[236,239,245]}}],{R:coneM.R*1.12,center:[0,0,H*0.62]});v.dirty=true}};
  };
  return{mesh:m,hl,after,R:coneM.R*1.12,center:[0,0,H*0.62],yaw:-0.5,pitch:0.3,pad:0.34};
}
const rotCutGo=ph=>(v,m)=>{v._selfPulse=true;const st=m._S;if(st&&st.phase!==ph){st.phase=ph;st.t0=performance.now();if(ph==='lift')st.z=0.85}v.dirty=true};
/* 회전체 vs 다면체: 세운 축 둘레로 빙글빙글 돌리면 원기둥은 모양이 그대로, 각기둥은 모서리가 왔다 갔다 */
const rotSpin=(v,m)=>{v._selfPulse=true;v.tick=()=>{if(v.dragging)return;v.yaw+=(typeof reduced!=='undefined'&&reduced)?0:0.025;v.dirty=true}};

window.HG_LES=window.HG_LES||{};
window.HG_LES.rotation={ROT_OX,rotCutFig,rotCutGo,rotRapid,rotShow,rotSpin,rotSweepFig};
})();
