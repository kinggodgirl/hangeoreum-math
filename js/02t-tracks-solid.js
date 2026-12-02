/* [T17·T25] 교과서 한 걸음 — Ⅶ. 입체도형의 성질 전 8차시 3×3 트랙 · 3D 뷰어/교과서 겨냥도 · 부엉 쌤 · 두걸음 복합 */
(()=>{
'use strict';

const INK='#1d2640',BL='#2a4d9e',BLs='#dbe5f7',HL='#e08a1e',HLs='#fde3c3',RD='#b83a3a',OK='#2b7a4b',GY='#94a3b8';
const MF="'Times New Roman',Times,serif",SF="'IBM Plex Sans KR',sans-serif";
const svgB=(w,h,s,lab)=>`<svg viewBox="0 0 ${w} ${h}" class="ct-svg" role="img" aria-label="${lab||'입체도형'}" style="font-family:${MF}">${s}</svg>`;
const tx=(x,y,t,c=INK,sz=14,sans=false)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" fill="${c}" ${sans?`font-family="${SF}" font-weight="700"`:''}>${t}</text>`;

/* ── 3D 메시 생성 & 교과서 오버레이 도우미 ── */
const range_=n=>[...Array(n).keys()];
function smoothFrustum(rBot,rTop,h,seg=48){
  const P0=regPoly(seg,rBot),P1=regPoly(seg,rTop);
  const V=[...P0.map(p=>[p[0],p[1],0]),...P1.map(p=>[p[0],p[1],h])];
  const F=[range_(seg).reverse(),range_(seg).map(i=>i+seg)],sm=[false,false];
  for(let i=0;i<seg;i++){const j=(i+1)%seg;F.push([i,j,j+seg,i+seg]);sm.push(true)}
  const m=makeMesh(V,F,{smooth:sm,curved:true});m.base=[0,1];return m;
}
function cutCubeMesh(a=1.6){
  const h=a/2,c=a*0.58;
  const V=[
    [-h,-h,0],[h,-h,0],[h,h,0],[-h,h,0],
    [-h,-h,a],[h,h,a],[-h,h,a],
    [h-c,-h,a],[h,-h+c,a],[h,-h,a-c]
  ];
  const F=[[0,3,2,1],[4,7,8,5,6],[0,1,9,7,4],[1,2,5,8,9],[2,3,6,5],[3,0,4,6],[7,9,8]];
  const m=makeMesh(V,F);m.cutFace=6;return m;
}
function sectorPrismMesh(r,thDeg,h,seg=24){
  const th=Math.min(180,Math.max(20,thDeg))*Math.PI/180;
  const a0=-Math.PI*0.72,P=[[0,0]];
  for(let i=0;i<=seg;i++){const t=a0+th*(i/seg);P.push([r*Math.cos(t),r*Math.sin(t)])}
  const N=P.length,V=[...P.map(p=>[p[0],p[1],0]),...P.map(p=>[p[0],p[1],h])];
  const F=[range_(N).reverse(),range_(N).map(i=>i+N)],sm=[false,false];
  for(let i=0;i<N;i++){const j=(i+1)%N;F.push([i,j,j+N,i+N]);sm.push(i>=1&&i<=seg)}
  const m=makeMesh(V,F,{smooth:sm,curved:true});m.base=[0,1];return m;
}
function rectPyrMesh(a,b,h){
  const hx=a/2,hy=b/2;
  return pyramid([[-hx,-hy],[hx,-hy],[hx,hy],[-hx,hy]],h);
}
function triPrismMesh(a,b,h){
  const cx=a/3,cy=b/3;
  return prism([[-cx,-cy],[a-cx,-cy],[-cx,b-cy]],h);
}
function boxMesh(a,b,h){
  const hx=a/2,hy=b/2;
  return prism([[-hx,-hy],[hx,-hy],[hx,hy],[-hx,hy]],h);
}
function dash3(ctx,vw,p0,p1,col=RD,lw=1.7){
  const A=vw.proj(p0),B=vw.proj(p1);
  ctx.save();ctx.setLineDash([5,4]);ctx.strokeStyle=col;ctx.lineWidth=lw;
  line(ctx,A,B);ctx.restore();
}
function afterAxis(ctx,vw,h){
  const A=vw.proj([0,0,-0.28]),B=vw.proj([0,0,h+0.42]);
  ctx.save();ctx.setLineDash([5,4]);ctx.strokeStyle=RD;ctx.lineWidth=1.9;
  line(ctx,A,B);ctx.setLineDash([]);
  ctx.beginPath();ctx.moveTo(B[0]-13,B[1]+8);ctx.bezierCurveTo(B[0]-13,B[1]+1,B[0]+13,B[1]+1,B[0]+13,B[1]+8);
  ctx.strokeStyle=RD;ctx.lineWidth=1.7;ctx.stroke();
  ctx.fillStyle=RD;ctx.beginPath();ctx.moveTo(B[0]+13,B[1]+10);ctx.lineTo(B[0]+8,B[1]+4);ctx.lineTo(B[0]+17,B[1]+4);ctx.closePath();ctx.fill();
  mtext(ctx,'l',B[0]+10,B[1]-4,{italic:true,size:17,color:RD});
  ctx.restore();
}
function drawCutPoly(ctx,vw,pts3){
  const P=pts3.map(p=>vw.proj(p));
  ctx.save();ctx.beginPath();P.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();
  ctx.fillStyle='rgba(247,201,127,0.75)';ctx.fill();
  ctx.strokeStyle=HL;ctx.lineWidth=2.4;ctx.lineJoin='round';ctx.stroke();ctx.restore();
}
function drawCutEllipse(ctx,vw,rad,z){
  const pts=[];for(let i=0;i<48;i++){const t=TAU*i/48;pts.push([rad*Math.cos(t),rad*Math.sin(t),z])}
  drawCutPoly(ctx,vw,pts);
}
function rightMark3(ctx,vw,O,uDir,vDir,sz=0.18){
  const P0=vw.proj(O),P1=vw.proj([O[0]+uDir[0]*sz,O[1]+uDir[1]*sz,O[2]+uDir[2]*sz]);
  const P2=vw.proj([O[0]+(uDir[0]+vDir[0])*sz,O[1]+(uDir[1]+vDir[1])*sz,O[2]+(uDir[2]+vDir[2])*sz]);
  const P3=vw.proj([O[0]+vDir[0]*sz,O[1]+vDir[1]*sz,O[2]+vDir[2]*sz]);
  ctx.save();ctx.strokeStyle=INK;ctx.lineWidth=1.3;
  ctx.beginPath();ctx.moveTo(P1[0],P1[1]);ctx.lineTo(P2[0],P2[1]);ctx.lineTo(P3[0],P3[1]);ctx.stroke();ctx.restore();
  void P0;
}

/* ── 공용 3D 그림 빌더 ── */
const figPolyDuo=()=>({items:[
  {mesh:SOLIDS.cube.mk(),cap:'다면체',yaw:-0.5,pitch:0.36,pad:0.38},
  {mesh:SOLIDS.cyl.mk(),cap:'회전체',yaw:-0.45,pitch:0.34,pad:0.38}
]});
/* [T31] 층으로 세기 표시: kind v·e·f, on=지금 세는 곳(주황, 깜빡), done=이미 센 곳(파랑). 곳 이름 lo=1층 · hi=2층 · bt=층 사이 */
const FLOOR_ON='#e08a1e',FLOOR_DONE={v:'#2a4d9e',e:'rgba(42,77,158,.55)',f:'#dbe5f7'},FLOOR_ONF='#fde3c3';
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
const baseEdgesHL=(v,m)=>{const K=new Set();(m.base||[]).forEach(fi=>{const f=m.F[fi];f.forEach((a,j)=>{const b=f[(j+1)%f.length];K.add(Math.min(a,b)+'-'+Math.max(a,b))})});v.ecol=k=>K.has(k)?'#e08a1e':null};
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
const figCutCube3D=(aLabel)=>{
  const a=1.6,m=cutCubeMesh(a);
  return{mesh:m,yaw:-0.5,pitch:0.36,pad:0.38,
    after:(ctx,vw)=>{
      if(vw.facing(m.N[6])>1e-6)drawCutPoly(ctx,vw,[m.V[7],m.V[9],m.V[8]]);
      if(aLabel)edgeLabel(ctx,vw,m.V[0],m.V[1],`${aLabel} cm`,{chip:vw.o.chip,off:13});
    }};
};

function figRotSolid3D(kind,opt={}){
  const r=opt.r||1.05,rTop=opt.rTop??0.55,h=opt.h||1.8;
  const mesh=kind==='cyl'?prism(regPoly(48,r),h,true):kind==='cone'?pyramid(regPoly(48,r),h,true):smoothFrustum(r,rTop,h,48);
  return{mesh,hl:opt.hl,yaw:opt.yaw??-0.42,pitch:opt.pitch??0.34,pad:opt.pad??0.34,cap:opt.cap,
    after:(ctx,vw)=>{
      if(opt.cut==='perp')drawCutEllipse(ctx,vw,kind==='cone'?r*0.52:kind==='frust'?(r+rTop)/2:r,h*0.52);
      else if(opt.cut==='perp2'){drawCutEllipse(ctx,vw,r*0.66,h*0.34);drawCutEllipse(ctx,vw,r*0.32,h*0.68)}
      else if(opt.cut==='axis'){
        if(kind==='cyl')drawCutPoly(ctx,vw,[[-r,0,0],[r,0,0],[r,0,h],[-r,0,h]]);
        else if(kind==='cone')drawCutPoly(ctx,vw,[[-r,0,0],[r,0,0],[0,0,h]]);
        else drawCutPoly(ctx,vw,[[-r,0,0],[r,0,0],[rTop,0,h],[-rTop,0,h]]);
      }
      if(opt.axis!==false)afterAxis(ctx,vw,h);
      if(opt.rLab&&!opt.noDims){
        const O=vw.proj([0,0,0]),Rp=vw.proj([r,0,0]);
        ctx.save();ctx.strokeStyle=BL;ctx.lineWidth=2.1;line(ctx,O,Rp);ctx.restore();
        lab(ctx,opt.rLab,(O[0]+Rp[0])/2,(O[1]+Rp[1])/2+14,{color:BL,chip:vw.o.chip,size:16});
      }
      if(opt.dLab&&!opt.noDims){
        const L=vw.proj([-r,0,0]),R=vw.proj([r,0,0]);
        ctx.save();ctx.strokeStyle=BL;ctx.lineWidth=2.1;line(ctx,L,R);ctx.restore();
        lab(ctx,opt.dLab,(L[0]+R[0])/2,(L[1]+R[1])/2+15,{color:BL,chip:vw.o.chip,size:16});
      }
      if(opt.hLab&&!opt.noDims){
        const B=vw.proj([r,0,0]),T=vw.proj([r,0,h]);
        lab(ctx,opt.hLab,Math.max(B[0],T[0])+26,(B[1]+T[1])/2,{color:INK,chip:vw.o.chip,size:16});
      }
    }};
}

function figCone3D(rNum,hNum,lNum,opt={}){
  const r=1.1,h=opt.tall?2.1:1.75;
  const mesh=pyramid(regPoly(48,r),h,true);
  return{mesh,hl:opt.hl,yaw:opt.yaw??-0.45,pitch:opt.pitch??0.32,pad:opt.pad??0.34,cap:opt.cap,
    after:(ctx,vw)=>{
      if(opt.noDims)return;
      const O=vw.proj([0,0,0]),Rp=vw.proj([r*Math.cos(-0.2),r*Math.sin(-0.2),0]);
      ctx.save();ctx.strokeStyle=opt.askR?HL:BL;ctx.lineWidth=2.2;line(ctx,O,Rp);
      ctx.beginPath();ctx.arc(O[0],O[1],3,0,TAU);ctx.fillStyle=INK;ctx.fill();ctx.restore();
      if(rNum!=null)lab(ctx,`${rNum} cm`,(O[0]+Rp[0])/2,(O[1]+Rp[1])/2+15,{color:opt.askR?HL:BL,chip:vw.o.chip,size:15});
      if(hNum!=null){
        dash3(ctx,vw,[0,0,0],[0,0,h],opt.askH?HL:BL,1.9);
        rightMark3(ctx,vw,[0,0,0],[1,0,0],[0,0,1],0.16);
        const M=vw.proj([0,0,h*0.48]);
        lab(ctx,hNum==='?'?'높이 ?':`높이 ${hNum} cm`,M[0]-36,M[1],{color:opt.askH?HL:BL,chip:vw.o.chip,size:14});
      }
      if(lNum!=null){
        let best=null;for(let k=0;k<48;k++){const t=TAU*k/48,p=vw.proj([r*Math.cos(t),r*Math.sin(t),0]);if(!best||p[0]>best.p[0])best={p,t}}
        const T=vw.proj([0,0,h]);
        if(opt.askL){ctx.save();ctx.strokeStyle=HL;ctx.lineWidth=3.4;line(ctx,T,best.p);ctx.restore()}
        lab(ctx,lNum==='?'?'모선 ?':`모선 ${lNum} cm`,(T[0]+best.p[0])/2+30,(T[1]+best.p[1])/2-4,{color:opt.askL?HL:HL,chip:vw.o.chip,size:15});
      }
    }};
}

function figFrustCone3D(R,rr,Hb,Hc,opt={}){
  const r1=1.22,r2=r1*(rr/R),hTot=2.1,hFr=hTot*((Hb-Hc)/Hb);
  const mesh=smoothFrustum(r1,r2,hFr,48);
  return{mesh,hl:opt.hl,yaw:-0.45,pitch:0.32,pad:0.30,
    after:(ctx,vw)=>{
      const Ap=vw.proj([0,0,hTot]);
      let left=null,right=null;
      for(let k=0;k<48;k++){const t=TAU*k/48,p=vw.proj([r2*Math.cos(t),r2*Math.sin(t),hFr]);if(!left||p[0]<left[0])left=p;if(!right||p[0]>right[0])right=p}
      ctx.save();ctx.setLineDash([5,4]);ctx.strokeStyle=GY;ctx.lineWidth=1.6;
      line(ctx,Ap,left);line(ctx,Ap,right);ctx.restore();
      if(opt.noDims)return;
      const Ob=vw.proj([0,0,0]),Rb=vw.proj([r1,0,0]),Ot=vw.proj([0,0,hFr]),Rt=vw.proj([r2,0,hFr]);
      ctx.save();ctx.strokeStyle=BL;ctx.lineWidth=2;line(ctx,Ob,Rb);line(ctx,Ot,Rt);ctx.restore();
      lab(ctx,`${R} cm`,(Ob[0]+Rb[0])/2,(Ob[1]+Rb[1])/2+14,{color:BL,chip:vw.o.chip,size:14});
      lab(ctx,`${rr} cm`,(Ot[0]+Rt[0])/2,(Ot[1]+Rt[1])/2-12,{color:BL,chip:vw.o.chip,size:14});
      dash3(ctx,vw,[0,0,0],[0,0,hTot],RD,1.5);
      lab(ctx,`위 ${Hc} cm`,left[0]-28,(Ap[1]+Ot[1])/2,{color:RD,chip:vw.o.chip,size:13});
      lab(ctx,`전체 ${Hb} cm`,right[0]+38,(Ap[1]+Ob[1])/2+8,{color:INK,chip:vw.o.chip,size:13});
    }};
}

function figPyr3D(a,b,hLabel,sLabel,opt={}){
  const sc=1.4/Math.max(a,b),aw=a*sc,bw=b*sc,hh=1.55;
  const m=rectPyrMesh(aw,bw,hh);
  return{mesh:m,hl:opt.hl,yaw:-0.52,pitch:0.35,pad:0.34,
    after:(ctx,vw)=>{
      if(opt.noDims)return;
      edgeLabel(ctx,vw,m.V[0],m.V[1],`${a} cm`,{chip:vw.o.chip,off:13});
      edgeLabel(ctx,vw,m.V[1],m.V[2],`${b} cm`,{chip:vw.o.chip,off:13});
      if(sLabel){
        const mx=0,my=-bw/2;
        dash3(ctx,vw,[0,0,hh],[mx,my,0],opt.askS?HL:RD,2.2);
        const M=vw.proj([mx,my/2,hh*0.5]);
        lab(ctx,opt.askS?`${sLabel} cm`:`옆면 높이 ${sLabel} cm`,M[0]-26,M[1],{color:opt.askS?HL:RD,chip:vw.o.chip,size:14});
      }
      if(hLabel){
        dash3(ctx,vw,[0,0,hh],[0,0,0],BL,2.1);
        rightMark3(ctx,vw,[0,0,0],[1,0,0],[0,0,1],0.16);
        const M=vw.proj([0,0,hh*0.48]);
        lab(ctx,`높이 ${hLabel} cm`,M[0]+34,M[1],{color:BL,chip:vw.o.chip,size:14});
      }
    }};
}

function figTriPrism3D(a,b,c,h,opt={}){
  const sc=1.6/Math.max(a,b,h),aw=a*sc,bw=b*sc,hh=h*sc;
  const m=triPrismMesh(aw,bw,hh);
  return{mesh:m,hl:opt.hl,yaw:0.62,pitch:0.46,pad:0.33,
    after:opt.noDims?undefined:(ctx,vw)=>{
      edgeLabel(ctx,vw,m.V[0],m.V[1],`${a} cm`,{chip:vw.o.chip,off:12});
      edgeLabel(ctx,vw,m.V[0],m.V[2],`${b} cm`,{chip:vw.o.chip,off:12});
      if(c)edgeLabel(ctx,vw,m.V[4],m.V[5],`${c} cm`,{chip:vw.o.chip,off:12});
      edgeLabel(ctx,vw,m.V[1],m.V[4],`${h} cm`,{chip:vw.o.chip,off:12});
    }};
}

function figBox3D(a,b,h,opt={}){
  const sc=1.55/Math.max(a,b,h),aw=a*sc,bw=b*sc,hh=h*sc;
  const m=boxMesh(aw,bw,hh);
  return{mesh:m,hl:opt.hl,yaw:-0.52,pitch:0.38,pad:0.35,cap:opt.cap,
    after:opt.noDims?undefined:(ctx,vw)=>{
      edgeLabel(ctx,vw,m.V[0],m.V[1],`${a} cm`,{chip:vw.o.chip,off:13});
      edgeLabel(ctx,vw,m.V[1],m.V[2],`${b} cm`,{chip:vw.o.chip,off:13});
      edgeLabel(ctx,vw,m.V[1],m.V[5],`${h} cm`,{chip:vw.o.chip,off:13});
    }};
}

function figCyl3D(r,h,opt={}){
  const sc=1.55/Math.max(r*1.5,h),rr=r*sc,hh=h==='?'?1.5:h*sc;
  const m=prism(regPoly(48,rr),hh,true);
  return{mesh:m,hl:opt.hl,yaw:0,pitch:0.34,pad:0.34,cap:opt.cap,
    after:opt.noDims?undefined:(ctx,vw)=>cylLabels(ctx,vw,rr,hh,`${r} cm`,h==='?'?'높이 ?':`${h} cm`)};
}

function figSectorPrism3D(r,thDeg,h,opt={}){
  const sc=1.6/Math.max(r,h),rr=r*sc,hh=h*sc;
  const m=sectorPrismMesh(rr,thDeg,hh);
  return{mesh:m,hl:opt.hl,yaw:-0.42,pitch:0.44,pad:0.34,
    after:opt.noDims?undefined:(ctx,vw)=>{
      const N=m.V.length/2;
      edgeLabel(ctx,vw,m.V[N],m.V[N+1],`${r} cm`,{chip:vw.o.chip,off:12});
      edgeLabel(ctx,vw,m.V[N-1],m.V[2*N-1],`${h} cm`,{chip:vw.o.chip,off:14});
      const C=vw.proj(m.V[N]),M=vw.proj(m.V[N+Math.floor((N-1)/2)]);
      lab(ctx,`${thDeg}°`,(C[0]*0.62+M[0]*0.38),(C[1]*0.62+M[1]*0.38),{color:HL,chip:vw.o.chip,size:14});
    }};
}

/* ── 교과서식 2D · 전개도 · 복합 SVG 도우미 (문제 그림 스포일러 없음) ── */
const figRegFan=(n,k,ok,quiz=false)=>{
  const fan=typeof fanSVG==='function'?fanSVG(n,k,152,{plain:quiz}).replace(/<svg[^>]*>|<\/svg>/g,''):`<circle cx="76" cy="76" r="45" fill="${ok?BLs:'#fbe9e9'}" stroke="${INK}" stroke-width="2"/>`;
  if(quiz)return svgB(220,164,`<g transform="translate(34,6)">${fan}</g>`,'한 꼭짓점에 모인 정다각형');
  return svgB(240,174,`<g transform="translate(44,0)">${fan}</g>${tx(120,162,`${n===3?'정삼각형':n===4?'정사각형':'정육각형'} ${k}개 합 = ${(n-2)*180/n*k}° ${ok?'< 360° ○':'(입체 ✕)'}`,ok?OK:RD,13,true)}`);
};

/* [T48] 정팔면체 전개도: 삼각형 격자 위 실제 전개도 + 접기(기하로 마주 보는 면 계산) + '접는 과정 보기' 3D 애니메이션 */
const OCT_PHI=Math.PI-Math.acos(-1/3); /* 이웃한 두 면을 접는 각(180° − 이면각) */
/* 칸 [c,r]: r줄 c번째 삼각형, (c+r+p)가 짝수면 위로 뾰족. 면 번호는 읽는 순서(위 줄부터 왼쪽→오른쪽) */
const OCT_NETS=[
  {p:0,cells:[[0,0],[0,1],[1,1],[2,1],[3,1],[4,1],[5,1],[5,2]]},
  {p:0,cells:[[0,0],[0,1],[1,1],[2,1],[3,1],[4,1],[5,1],[3,2]]},
  {p:1,cells:[[0,0],[1,0],[2,0],[3,0],[3,1],[4,1],[5,1],[6,1]]},
  {p:1,cells:[[0,0],[1,0],[0,1],[1,1],[2,1],[3,1],[2,2],[3,2]]},
  {p:0,cells:[[2,0],[3,0],[0,1],[1,1],[2,1],[3,1],[0,2],[1,2]]}
];
const octUp=(N,c,r)=>((c+r+N.p)%2+2)%2===0;
/* 한 변 1, 화면 좌표(y 아래로) */
function octTri(N,c,r){const h=Math.sqrt(3)/2,x=c/2;return octUp(N,c,r)?[[x,(r+1)*h],[x+1,(r+1)*h],[x+.5,r*h]]:[[x,r*h],[x+1,r*h],[x+.5,(r+1)*h]]}
function octHinges(N){const T=N.cells.map(([c,r])=>octTri(N,c,r)),K=p=>Math.round(p[0]*1e3)+','+Math.round(p[1]*1e3),n=T.length,par=Array(n).fill(-2),edge=[];par[0]=-1;const q=[0];
  while(q.length){const i=q.shift();for(let j=0;j<n;j++){if(par[j]!==-2)continue;const B=T[j].map(K),s=T[i].filter(p=>B.includes(K(p)));if(s.length!==2)continue;par[j]=i;edge[j]=s;q.push(j)}}
  return{T,par,edge,order:(()=>{const o=[0];for(let k=0;k<o.length;k++)for(let j=0;j<n;j++)if(par[j]===o[k])o.push(j);return o})()}}
const octMul=(A,B)=>{const C=[];for(let i=0;i<3;i++){for(let j=0;j<3;j++)C[i*4+j]=A[i*4]*B[j]+A[i*4+1]*B[4+j]+A[i*4+2]*B[8+j];C[i*4+3]=A[i*4]*B[3]+A[i*4+1]*B[7]+A[i*4+2]*B[11]+A[i*4+3]}return C};
function octRot(p,q,t){const L=Math.hypot(q[0]-p[0],q[1]-p[1]),x=(q[0]-p[0])/L,y=(q[1]-p[1])/L,c=Math.cos(t),s=Math.sin(t),k=1-c;
  const R=[c+x*x*k,x*y*k,y*s,x*y*k,c+y*y*k,-x*s,-y*s,x*s,c];
  return[R[0],R[1],R[2],p[0]-R[0]*p[0]-R[1]*p[1],R[3],R[4],R[5],p[1]-R[3]*p[0]-R[4]*p[1],R[6],R[7],R[8],-R[6]*p[0]-R[7]*p[1]]}
const octApp=(M,p)=>[M[0]*p[0]+M[1]*p[1]+M[3],M[4]*p[0]+M[5]*p[1]+M[7],M[8]*p[0]+M[9]*p[1]+M[11]];
/* t=0 펼친 전개도, t=1 다 접은 정팔면체. 3D 좌표(x, −y, z): 숫자 쓴 쪽(+z)이 바깥이 되게 아래(−z)로 접어요 */
function octFold(N,t){const H=N._h||(N._h=octHinges(N)),M=[];M[0]=[1,0,0,0,0,1,0,0,0,0,1,0];
  H.order.slice(1).forEach(j=>{const i=H.par[j],[a,b]=H.edge[j],cj=H.T[j].reduce((s,p)=>[s[0]+p[0]/3,s[1]+p[1]/3],[0,0]);
    const sg=Math.sign((b[0]-a[0])*(cj[1]-a[1])-(b[1]-a[1])*(cj[0]-a[0]));M[j]=octMul(M[i],octRot(a,b,-sg*t*OCT_PHI))});
  return H.T.map((tr,i)=>tr.map(p=>{const w=octApp(M[i],p);return[w[0],-w[1],w[2]]}))}
/* 다 접었을 때 각 면과 평행한(마주 보는) 면의 번호(0부터) */
function octOpp(N){if(N._opp)return N._opp;const F=octFold(N,1),C=F.map(f=>f.reduce((s,p)=>s.map((v,k)=>v+p[k]/3),[0,0,0])),O=C.reduce((s,c)=>s.map((v,k)=>v+c[k]/8),[0,0,0]);
  return N._opp=C.map(c=>{let best=-1,bd=1e9;C.forEach((d,j)=>{const e=Math.hypot(c[0]+d[0]-2*O[0],c[1]+d[1]-2*O[1],c[2]+d[2]-2*O[2]);if(e<bd){bd=e;best=j}});return best})}
/* 전개도 SVG(교과서식). ask: 묻는 면 번호(0부터, 파랑 = 주어진 것), -1이면 모두 같은 색. vis면 '접는 과정 보기' 버튼 */
function octNetSVG(ni,ask=-1,vis=false){
  const N=OCT_NETS[ni],s=46,m=10,h=Math.sqrt(3)/2,T=N.cells.map(([c,r])=>octTri(N,c,r));
  const W=Math.round((Math.max(...N.cells.map(c=>c[0]))/2+1)*s+2*m),Hh=Math.round((Math.max(...N.cells.map(c=>c[1]))+1)*h*s+2*m);
  const g=T.map((tr,i)=>{const P=tr.map(p=>[m+p[0]*s,m+p[1]*s]),cx=(P[0][0]+P[1][0]+P[2][0])/3,cy=(P[0][1]+P[1][1]+P[2][1])/3;
    return`<polygon points="${P.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' ')}" fill="${i===ask?BLs:'#fff'}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`+tx(cx.toFixed(1),(cy+5).toFixed(1),String(i+1),i===ask?BL:INK,15,true)}).join('');
  const svg=svgB(W,Hh,g,'정팔면체 전개도');
  return vis?`${svg}<div style="text-align:center;margin-top:6px"><button type="button" class="btn ghost oct-fold-btn" data-net="${ni}" data-ask="${ask}">▶ 접는 과정 보기</button></div>`:svg;
}
/* '접는 과정 보기': 전개도가 3D로 접혀 정팔면체가 되는 모습(끌어서 돌리기, 막대로 되감기) */
function octFoldMount(host,ni,ask){
  const N=OCT_NETS[ni],F0=octFold(N,0),F1=octFold(N,1);
  const cen=F=>{const a=F.flat();return[0,1,2].map(k=>(Math.min(...a.map(p=>p[k]))+Math.max(...a.map(p=>p[k])))/2)};
  const c0=cen(F0),c1=cen(F1),R=Math.max(...F0.flat().map(p=>Math.hypot(p[0]-c0[0],p[1]-c0[1]))),R1=Math.max(...F1.flat().map(p=>Math.hypot(p[0]-c1[0],p[1]-c1[1],p[2]-c1[2])))*1.25;
  const sgn=F0.map(f=>Math.sign((f[1][0]-f[0][0])*(f[2][1]-f[0][1])-(f[1][1]-f[0][1])*(f[2][0]-f[0][0])));
  host.innerHTML=`<div class="oct-fold" style="margin-top:8px;border:1px solid #d5dcea;border-radius:12px;padding:8px;background:#fff">
    <canvas aria-label="정팔면체 전개도 접기" style="width:100%;height:260px;display:block"></canvas>
    <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:6px"><button type="button" class="btn oct-go">▶ 접기</button>
    <input type="range" class="oct-t" min="0" max="100" value="0" aria-label="접은 정도" style="flex:1;min-width:120px"></div>
    <div class="fighint">끌어서 돌려 볼 수 있어요${ask>=0?` · <b style="color:${BL}">파란 면</b>이 면 ${ask+1}`:''}</div></div>`;
  const cv=$('canvas',host),go=$('.oct-go',host),rg=$('.oct-t',host),S={t:0,goal:0,from:0,t0:0};
  const L=[-0.35,-0.5,0.79];
  const v=new Viewer(cv,{pad:0.44,yaw:0,pitch:1.3,draw:(ctx,vw)=>{
    const e=S.t*S.t*(3-2*S.t),F=octFold(N,S.t);vw.cen=c0.map((c,k)=>c+(c1[k]-c)*e);vw.R=R+(R1-R)*e;
    if(!vw.userMoved){vw.yaw=-0.55*e+(S.t===1?(S.spin||0):0);vw.pitch=1.3-0.85*e}
    const it=F.map((f,i)=>{const a=f[1].map((x,k)=>x-f[0][k]),b=f[2].map((x,k)=>x-f[0][k]);let n=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
      const ln=Math.hypot(...n)||1;n=n.map(x=>x*sgn[i]/ln);const P=f.map(p=>vw.proj(p));return{i,P,n,d:P.reduce((s,p)=>s+p[2],0)/3}}).sort((a,b)=>a.d-b.d);
    it.forEach(({i,P,n})=>{const front=vw.facing(n)>0,lam=Math.max(0,front?n[0]*L[0]+n[1]*L[1]+n[2]*L[2]:0),k=0.84+0.16*lam;
      const base=front?(i===ask?[200,216,244]:[250,250,252]):[214,219,229];
      ctx.beginPath();P.forEach((p,j)=>j?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();
      ctx.fillStyle=`rgb(${base.map(c=>Math.min(255,Math.round(c*k+30*lam))).join(',')})`;ctx.fill();
      ctx.lineJoin='round';ctx.lineWidth=2.2;ctx.strokeStyle='#151a28';ctx.stroke();
      if(front&&vw.facing(n)>0.18){const x=(P[0][0]+P[1][0]+P[2][0])/3,y=(P[0][1]+P[1][1]+P[2][1])/3;ktext(ctx,String(i+1),x,y+1,{bold:true,size:17,color:i===ask?BL:'#1d2640'})}});
  }});
  v.R=R;v.cen=c0;v.scene=[{mesh:{c:c0,R}}];v.dirty=true;
  const sync=()=>{go.textContent=S.goal>=1?'◀ 펼치기':'▶ 접기'};
  v.tick=()=>{if(S.t===S.goal){if(S.t===1&&!v.userMoved&&!(typeof reduced!=='undefined'&&reduced)){S.spin=(S.spin||0)+0.01;v.dirty=true}return}const u=Math.min(1,(performance.now()-S.t0)/2600);S.t=(typeof reduced!=='undefined'&&reduced)?S.goal:S.from+(S.goal-S.from)*u;if(u>=1)S.t=S.goal;rg.value=Math.round(S.t*100);v.dirty=true};
  go.onclick=()=>{S.spin=0;S.from=S.t;S.goal=S.goal>=1?0:1;S.t0=performance.now();v.userMoved=false;sync()};
  rg.oninput=()=>{S.t=S.goal=S.from=rg.value/100;sync();v.dirty=true};
  go.onclick();return v;
}
if(typeof document!=='undefined'&&document.addEventListener&&!window._octFoldBound){window._octFoldBound=true;
  document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('.oct-fold-btn');if(!b)return;
    const wrap=b.parentNode;let box=wrap.nextElementSibling;
    if(box&&box.classList.contains('oct-fold-host')){box.remove();b.textContent='▶ 접는 과정 보기';return}
    box=document.createElement('div');box.className='oct-fold-host';wrap.after(box);octFoldMount(box,+b.dataset.net,+b.dataset.ask);b.textContent='접는 과정 닫기'})}
window.HG_OCT={NETS:OCT_NETS,fold:octFold,opp:octOpp};
/* 숫자 뒤 조사: 받침 있으면(1·3·6·7·8) 과/이, 없으면(2·4·5) 와/가 */
const octJo=(n,a,b)=>[0,1,3,6,7,8].includes(n%10)?a:b;
/* 복합 C2 문제 만들기(seed → 전개도 · 묻는 면 · 보기). 정답은 octOpp(접어서 계산)에서만 나와요 */
function octC2Data(seed){
  const r=(seed*22695477+1)>>>0,ni=(r>>>3)%OCT_NETS.length,N=OCT_NETS[ni],H=octHinges(N),O=octOpp(N),ask=(r>>>7)%8,ans=O[ask];
  const nb=[];H.par.forEach((p,j)=>{if(p===ask)nb.push(j);if(j===ask&&p>=0)nb.push(p)});
  const [ca,ra]=N.cells[ask],[cb,rb]=N.cells[ans];
  const row=ra===rb&&Math.abs(ca-cb)===3&&[1,2].every(k=>N.cells.some(([c,rr])=>rr===ra&&c===Math.min(ca,cb)+k));
  const pool=[...nb,...[0,1,2,3,4,5,6,7].filter(j=>j!==ask&&j!==ans&&!nb.includes(j)).sort((a,b)=>((a*7+r)%11)-((b*7+r)%11))].filter(j=>j!==ans);
  const ch=[ans,...[...new Set(pool)].slice(0,3)].sort((a,b)=>a-b).map(j=>`면 ${j+1}`);
  return{ni,ask,ans,row,choices:ch};
}

function planeRotSVG(kind,opt={}){
  const ax=108,y0=24,y1=174;
  let g='';
  if(kind==='rect'){
    const w=56,h=98,y=48;
    g=`<rect x="${ax}" y="${y}" width="${w}" height="${h}" fill="${BLs}" stroke="${INK}" stroke-width="2.2"/>`+
      `<rect x="${ax}" y="${y+h-10}" width="10" height="10" fill="none" stroke="${INK}" stroke-width="1.3"/>`;
    if(opt.r)g+=tx(ax+w/2,y+h+18,`${opt.r} cm`,BL,15);
    if(opt.h)g+=tx(ax+w+24,y+h/2+4,`${opt.h} cm`,INK,15);
  }else if(kind==='tri'){
    const w=58,h=96,y=48;
    g=`<polygon points="${ax},${y} ${ax},${y+h} ${ax+w},${y+h}" fill="${BLs}" stroke="${INK}" stroke-width="2.2"/>`+
      `<rect x="${ax}" y="${y+h-10}" width="10" height="10" fill="none" stroke="${INK}" stroke-width="1.3"/>`;
  }else if(kind==='trap'){
    g=`<polygon points="${ax},52 ${ax+34},52 ${ax+64},146 ${ax},146" fill="${BLs}" stroke="${INK}" stroke-width="2.2"/>`+
      `<rect x="${ax}" y="52" width="10" height="10" fill="none" stroke="${INK}" stroke-width="1.3"/>`+
      `<rect x="${ax}" y="136" width="10" height="10" fill="none" stroke="${INK}" stroke-width="1.3"/>`;
  }else if(kind==='gapRect'){
    const gp=36,w=42,h=92,y=50;
    g=`<rect x="${ax+gp}" y="${y}" width="${w}" height="${h}" fill="${BLs}" stroke="${INK}" stroke-width="2.2"/>`+
      `<line x1="${ax}" y1="${y+h}" x2="${ax+gp}" y2="${y+h}" stroke="${HL}" stroke-width="1.8" stroke-dasharray="4 3"/>`+
      tx(ax+gp/2,y+h+16,`${opt.gap} cm`,HL,14)+tx(ax+gp+w/2,y+h+16,`${opt.w} cm`,BL,14)+
      (opt.h?tx(ax+gp+w+22,y+h/2+4,`${opt.h} cm`,INK,14):'');
  }else if(kind==='house'){
    const w=56,ym=92,yb=146,yt=46;
    g=`<polygon points="${ax},${yt} ${ax+w},${ym} ${ax+w},${yb} ${ax},${yb}" fill="${BLs}" stroke="${INK}" stroke-width="2.2"/>`+
      `<line x1="${ax}" y1="${ym}" x2="${ax+w}" y2="${ym}" stroke="${INK}" stroke-width="1.3" stroke-dasharray="4 3"/>`+
      tx(ax+w/2,yb+18,`${opt.r} cm`,BL,15)+tx(ax+w+24,(ym+yb)/2+4,`${opt.h1} cm`,INK,14)+tx(ax+w+24,(yt+ym)/2+4,`${opt.h2} cm`,INK,14);
  }else if(kind==='gapTri'){
    const gp=34,w=54,h=88,y=54;
    g=`<polygon points="${ax+gp},${y} ${ax+gp},${y+h} ${ax+gp+w},${y+h}" fill="${BLs}" stroke="${INK}" stroke-width="2.2"/>`+
      `<rect x="${ax+gp}" y="${y+h-10}" width="10" height="10" fill="none" stroke="${INK}" stroke-width="1.3"/>`+
      tx(ax+gp+w/2,y+h+18,`${opt.b} cm`,BL,15)+tx(ax+gp-22,y+h/2+4,`${opt.h} cm`,INK,15);
  }else if(kind==='notchTrap'){
    g=`<polygon points="${ax},52 ${ax+32},52 ${ax+66},146 ${ax},146" fill="${BLs}" stroke="${INK}" stroke-width="2.2"/>`+
      `<polygon points="${ax},52 ${ax+32},52 ${ax},146" fill="#fff" stroke="${RD}" stroke-width="1.6" stroke-dasharray="4 3"/>`+
      tx(ax+16,44,`${opt.u} cm`,RD,14)+tx(ax+33,164,`${opt.d} cm`,BL,15)+tx(ax-24,102,`${opt.h} cm`,INK,15);
  }
  const axG=`<line x1="${ax}" y1="${y0}" x2="${ax}" y2="${y1}" stroke="${RD}" stroke-width="2" stroke-dasharray="5 4"/>`+
    `<path d="M ${ax-14} ${y0+9} C ${ax-14} ${y0+1},${ax+14} ${y0+1},${ax+14} ${y0+9}" fill="none" stroke="${RD}" stroke-width="1.7"/>`+
    `<polygon points="${ax+14},${y0+11} ${ax+9},${y0+5} ${ax+18},${y0+5}" fill="${RD}"/>`+
    `<text x="${ax+10}" y="${y0+2}" font-size="15" font-style="italic" fill="${RD}">l</text>`;
  return svgB(260,188,g+axG,'회전축과 평면도형');
}

function coneNetSVG(r,l,opt={}){
  const cx=135,cy=30,thDeg=Math.min(240,Math.max(58,360*(r/l))),th=thDeg*Math.PI/180;
  const R=78,a0=Math.PI/2-th/2,a1=Math.PI/2+th/2;
  const x0=cx+R*Math.cos(a0),y0=cy+R*Math.sin(a0),x1=cx+R*Math.cos(a1),y1=cy+R*Math.sin(a1);
  const rc=Math.max(16,Math.min(26,R*(r/l)*1.15)),ccy=cy+R+rc;
  const large=thDeg>180?1:0;
  let g=`<path d="M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${R} ${R} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${HLs}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`+
    `<circle cx="${cx}" cy="${ccy.toFixed(1)}" r="${rc.toFixed(1)}" fill="${BLs}" stroke="${INK}" stroke-width="2.1"/>`+
    `<line x1="${cx}" y1="${ccy.toFixed(1)}" x2="${(cx+rc).toFixed(1)}" y2="${ccy.toFixed(1)}" stroke="${BL}" stroke-width="1.8"/>`+
    `<circle cx="${cx}" cy="${ccy.toFixed(1)}" r="2.6" fill="${INK}"/>`+
    tx(cx+rc+16,ccy+4,`${r} cm`,BL,13)+tx((cx+x0)/2+26,(cy+y0)/2-2,`${l} cm`,HL,14);
  if(opt.askAng){
    const ar=22,ax0=cx+ar*Math.cos(a0),ay0=cy+ar*Math.sin(a0),ax1=cx+ar*Math.cos(a1),ay1=cy+ar*Math.sin(a1);
    g+=`<path d="M ${ax0.toFixed(1)} ${ay0.toFixed(1)} A ${ar} ${ar} 0 ${large} 1 ${ax1.toFixed(1)} ${ay1.toFixed(1)}" fill="none" stroke="${HL}" stroke-width="2.2"/>`+
      tx(cx,cy+ar+15,'?°',HL,15);
  }
  return svgB(270,Math.ceil(ccy+rc+14),g,'원뿔 전개도');
}

function lPrismSVG(W,D,wCut,dCut,h,opt={}){
  const g=`<polygon points="44,146 168,146 168,100 116,100 116,52 44,52" fill="${BLs}" stroke="${INK}" stroke-width="2.2"/>`+
    `<polygon points="116,52 146,30 74,30 44,52" fill="#dce7fb" stroke="${INK}" stroke-width="2"/>`+
    `<polygon points="116,52 146,30 146,78 116,100" fill="${HLs}" stroke="${INK}" stroke-width="2"/>`+
    `<polygon points="116,100 146,78 198,78 168,100" fill="#dce7fb" stroke="${INK}" stroke-width="2"/>`+
    `<polygon points="168,100 198,78 198,124 168,146" fill="#f7cf9c" stroke="${INK}" stroke-width="2"/>`+
    (opt.hlPerim?`<polyline points="116,52 116,100 168,100" fill="none" stroke="${HL}" stroke-width="3.6"/>`:'')+
    (opt.noLabels?'':tx(106,166,`${W}×${D} (잘린 ${wCut}×${dCut}) · 높이 ${h}`,INK,13,true));
  return svgB(250,180,g,'잘라 낸 L자 기둥');
}

function hollowCylTexSVG(R,rr,h){
  const cx=135,top=40,bot=144,rx=64,ri=30;
  const g=`<path d="M ${cx-rx} ${top} L ${cx-rx} ${bot} A ${rx} 15 0 0 0 ${cx+rx} ${bot} L ${cx+rx} ${top} Z" fill="#eef3fb" stroke="${INK}" stroke-width="2.2"/>`+
    `<ellipse cx="${cx}" cy="${top}" rx="${rx}" ry="15" fill="#dce7fb" stroke="${INK}" stroke-width="2"/>`+
    `<ellipse cx="${cx}" cy="${top}" rx="${ri}" ry="7.5" fill="#fff" stroke="${RD}" stroke-width="1.9"/>`+
    `<path d="M ${cx-ri} ${top} L ${cx-ri} ${bot-7} M ${cx+ri} ${top} L ${cx+ri} ${bot-7}" stroke="${RD}" stroke-width="1.3" stroke-dasharray="4 4"/>`+
    `<path d="M ${cx-rx} ${bot} A ${rx} 15 0 0 1 ${cx+rx} ${bot}" fill="none" stroke="${INK}" stroke-width="1.3" stroke-dasharray="4 4"/>`+
    tx(cx+rx+24,(top+bot)/2+4,`${h} cm`,INK,14)+tx(cx,172,`바깥 r=${R} cm · 안쪽 r=${rr} cm`,BL,13,true);
  return svgB(270,184,g,'구멍 뚫린 원기둥');
}

function cylConeAxisSVG(rad,hCyl,hCone){
  const cx=135,yb=146,ym=92,yt=38,rx=52;
  const g=`<path d="M ${cx-rx} ${ym} L ${cx-rx} ${yb} A ${rx} 13 0 0 0 ${cx+rx} ${yb} L ${cx+rx} ${ym} Z" fill="#eef3fb" stroke="${INK}" stroke-width="2.1"/>`+
    `<path d="M ${cx} ${yt} L ${cx-rx} ${ym} A ${rx} 13 0 0 0 ${cx+rx} ${ym} Z" fill="#f8fbff" stroke="${INK}" stroke-width="2.1"/>`+
    `<polygon points="${cx},${yt} ${cx-rx},${ym} ${cx-rx},${yb} ${cx+rx},${yb} ${cx+rx},${ym}" fill="${HLs}" fill-opacity="0.72" stroke="${HL}" stroke-width="2.3"/>`+
    `<line x1="${cx}" y1="20" x2="${cx}" y2="162" stroke="${RD}" stroke-width="1.8" stroke-dasharray="5 4"/>`+
    tx(cx+rx/2,yb+18,`r=${rad} cm`,BL,13)+tx(cx+rx+26,(ym+yb)/2+4,`${hCyl} cm`,INK,13)+tx(cx+rx+26,(yt+ym)/2+6,`${hCone} cm`,INK,13);
  return svgB(265,176,g,'원기둥+원뿔 단면');
}

function twoCansSVG(d1,h1,d2,h2){
  const g=`<path d="M 48 40 L 48 138 A 28 8 0 0 0 104 138 L 104 40 Z" fill="${BLs}" stroke="${INK}" stroke-width="2"/>`+
    `<ellipse cx="76" cy="40" rx="28" ry="8" fill="#f4f7fd" stroke="${INK}" stroke-width="2"/>`+
    tx(76,160,`A: 지름 ${d1}, h=${h1}`,BL,13,true)+
    `<path d="M 142 94 L 142 138 A 48 11 0 0 0 238 138 L 238 94 Z" fill="${HLs}" stroke="${INK}" stroke-width="2"/>`+
    `<ellipse cx="190" cy="94" rx="48" ry="11" fill="#fff7ea" stroke="${INK}" stroke-width="2"/>`+
    tx(190,160,`B: 지름 ${d2}, h=${h2}`,HL,13,true);
  return svgB(270,174,g,'두 원기둥 캔 비교');
}

function cubeGridSVG(n){
  const x0=76,y0=58,s=88,dx=34,dy=-22;let g='';
  g+=`<polygon points="${x0},${y0} ${x0+s},${y0} ${x0+s},${y0+s} ${x0},${y0+s}" fill="${BLs}" stroke="${INK}" stroke-width="2"/>`;
  g+=`<polygon points="${x0},${y0} ${x0+dx},${y0+dy} ${x0+s+dx},${y0+dy} ${x0+s},${y0}" fill="#dce7fb" stroke="${INK}" stroke-width="2"/>`;
  g+=`<polygon points="${x0+s},${y0} ${x0+s+dx},${y0+dy} ${x0+s+dx},${y0+s+dy} ${x0+s},${y0+s}" fill="${HLs}" stroke="${INK}" stroke-width="2"/>`;
  for(let i=1;i<n;i++){const t=i/n;
    g+=`<line x1="${x0+s*t}" y1="${y0}" x2="${x0+s*t}" y2="${y0+s}" stroke="${INK}" stroke-width="1.2"/>`;
    g+=`<line x1="${x0}" y1="${y0+s*t}" x2="${x0+s}" y2="${y0+s*t}" stroke="${INK}" stroke-width="1.2"/>`;
    g+=`<line x1="${x0+s*t}" y1="${y0}" x2="${x0+s*t+dx}" y2="${y0+dy}" stroke="${INK}" stroke-width="1.2"/>`;
    g+=`<line x1="${x0+dx*t}" y1="${y0+dy*t}" x2="${x0+s+dx*t}" y2="${y0+dy*t}" stroke="${INK}" stroke-width="1.2"/>`;
    g+=`<line x1="${x0+s+dx*t}" y1="${y0+dy*t}" x2="${x0+s+dx*t}" y2="${y0+s+dy*t}" stroke="${INK}" stroke-width="1.2"/>`;
    g+=`<line x1="${x0+s}" y1="${y0+s*t}" x2="${x0+s+dx}" y2="${y0+s*t+dy}" stroke="${INK}" stroke-width="1.2"/>`;
  }
  g+=tx(x0+s/2,y0+s+22,`한 모서리 ${n}개`,INK,14,true);
  return svgB(250,180,g,'연결큐브 정육면체');
}

function rectTwoAxesSVG(a,b){
  const g=`<rect x="86" y="42" width="96" height="86" fill="${BLs}" stroke="${INK}" stroke-width="2.2"/>`+
    `<line x1="86" y1="26" x2="86" y2="146" stroke="${RD}" stroke-width="1.9" stroke-dasharray="5 4"/>`+
    `<line x1="68" y1="128" x2="206" y2="128" stroke="${HL}" stroke-width="1.9" stroke-dasharray="5 4"/>`+
    tx(134,34,`가로 ${a} cm`,HL,14)+tx(134,148,`세로 축`,RD,13,true)+tx(206,88,`세로 ${b} cm`,INK,14);
  return svgB(260,168,g,'두 방향 회전 직사각형');
}

function twoGlassesSVG(dCone,dCyl,h){
  const r1=dCone>=10?42:28,r2=dCyl>=8?34:22;
  const g=`<path d="M ${72-r1} 44 L 72 138 L ${72+r1} 44 Z" fill="${HLs}" stroke="${INK}" stroke-width="2"/>`+
    `<ellipse cx="72" cy="44" rx="${r1}" ry="9" fill="#fff7ea" stroke="${INK}" stroke-width="2"/>`+
    tx(72,158,`원뿔 지름 ${dCone}`,HL,13,true)+
    `<path d="M ${188-r2} 44 L ${188-r2} 138 A ${r2} 8 0 0 0 ${188+r2} 138 L ${188+r2} 44 Z" fill="${BLs}" stroke="${INK}" stroke-width="2"/>`+
    `<ellipse cx="188" cy="44" rx="${r2}" ry="8" fill="#f4f7fd" stroke="${INK}" stroke-width="2"/>`+
    tx(188,158,`원기둥 지름 ${dCyl}`,BL,13,true)+tx(130,94,`높이 ${h}`,INK,13,true);
  return svgB(260,174,g,'원뿔 잔과 원기둥 잔');
}

/* [T31] poly 첫걸음 A 빠른 구별: 종류 0~5 다면체 O/X · 6~9 어느 가족 · 10 pq1 */
const POLY_OX=['다면체예요 (O)','다면체가 아니에요 (X)'],POLY_FAM=['각기둥','각뿔','각뿔대','셋 다 아닌 다면체'];
const POLY_KN=['','','','삼각','사각','오각','육각'];
const polyQ1='<small class="muted">1단계</small><br>이 입체도형은 <b>다면체</b>일까요?<br><small>다면체: <b>다각형</b>인 면으로만 둘러싸인 입체도형</small>';
const polyQ2='<small class="muted">2단계</small><br>이 입체도형은 다면체예요. <b>어느 가족</b>일까요?<br><small>밑면이 몇 개인지, 두 밑면의 크기가 같은지, 옆면이 어떤 모양인지 보세요.</small>';
const polyMesh=(mesh,yaw=-0.5,pitch=0.35)=>({mesh,yaw,pitch,pad:0.38});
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

/* [T41] regular 첫걸음 A 빠른 구별(선생님 요청: A의 목표는 스키마 만들기).
   정다면체(○)와 정다면체가 아닌 것(✕)을 나란히 돌려 보며 '무엇이 다른지' 스스로 찾게 해요.
   종류 0·1 면 비교(같은 색 면 = 똑같은 모양) → 2·3 꼭짓점 비교(같은 색 점 = 모인 면의 수가 같음) → 4 두 조건 정리 → 5~9 처음 보는 입체에 적용.
   '왜 5가지뿐인가(각의 합 < 360°)'는 🌿 한걸음 몫이라 여기서 묻지 않아요(부엉 쌤 장면 ② lv 2 · 대표 예제 4). */
const REGC_F=['#fde3c3','#cfe0fb','#cdeccf'],REGC_V=['#e08a1e','#2a4d9e','#2b7a4b'];
/* 면을 모양(변 길이 묶음)별로 칠해요: 가장 많은 모양 = 주황, 다른 모양 = 파랑·초록 */
const regFaceHL=(v,m)=>{
  const sig=m.F.map(f=>f.map((a,j)=>{const b=f[(j+1)%f.length];return Math.hypot(m.V[a][0]-m.V[b][0],m.V[a][1]-m.V[b][1],m.V[a][2]-m.V[b][2]).toFixed(2)}).sort().join(','));
  const cnt={};sig.forEach(s=>cnt[s]=(cnt[s]||0)+1);const ord=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]);
  v.fcol=i=>REGC_F[ord.indexOf(sig[i])%3];
};
/* 꼭짓점을 모인 면의 수별로 칠해요 */
const regDeg=m=>m.V.map((_,i)=>m.F.filter(f=>f.includes(i)).length);
const regVertHL=(v,m)=>{
  const d=regDeg(m),cnt={};d.forEach(x=>cnt[x]=(cnt[x]||0)+1);const ord=Object.keys(cnt).map(Number).sort((a,b)=>cnt[b]-cnt[a]||a-b);
  v.mode='v';v.vcol=i=>REGC_V[ord.indexOf(d[i])%3];
};
/* [T42] 모인 면이 deg개인 꼭짓점 중 지금 앞쪽에 보이는 하나를 골라 그 꼭짓점과 모인 면을 칠해요(돌려 놓아도 보이는 곳) */
const regFanHL=deg=>(v,m)=>{const d=regDeg(m);let best=-1,bz=-1e9;m.V.forEach((p,i)=>{if(d[i]!==deg)return;const z=v.proj(p)[2];if(z>bz){bz=z;best=i}});
  v.mode='v';v.vcol=i=>i===best?'#e08a1e':null;v.fcol=i=>m.F[i].includes(best)?'#f7c97f':null};
/* 정다면체가 아닌 입체(모든 면이 정다각형인 것도 있어요). 답이 하나로 정해지게 REG_NON_F는 꼭짓점마다 면 3개씩(조건 ②는 맞음), REG_NON_V는 면이 모두 합동인 정삼각형(조건 ①은 맞음)만 써요. */
const hexPrismEq=()=>prism(regPoly(6,0.9),0.9);                      /* 정육각형 2 + 정사각형 6 (꼭짓점마다 3개씩이라 조건 ②는 맞아요) */
const triPrismEq=()=>{const R=1.0;return prism(regPoly(3,R),R*Math.sqrt(3))}; /* 정삼각형 2 + 정사각형 3 */
function pentBipyr(R=1.15){const B=regPoly(5,R),a=2*R*Math.sin(Math.PI/5),h=Math.sqrt(a*a-R*R);
  const V=[...B.map(p=>[p[0],p[1],0]),[0,0,h],[0,0,-h]],F=[];for(let i=0;i<5;i++){const j=(i+1)%5;F.push([i,j,5],[j,i,6])}return makeMesh(V,F)}
const REG_NON_F=[{nm:'직육면체',mk:()=>cuboid(),why:'직육면체의 면은 <b>직사각형</b>이에요. 네 변의 길이가 같지 않아서 정다각형이 아니에요.'},
  {nm:'육각기둥',mk:hexPrismEq,why:'면이 모두 정다각형이지만 <b>정육각형과 정사각형</b>이 섞여 있어요. 모든 면이 <b>합동</b>(똑같은 모양)이어야 해요.'},
  {nm:'삼각기둥',mk:triPrismEq,why:'면이 모두 정다각형이지만 <b>정삼각형과 정사각형</b>이 섞여 있어요. 모든 면이 <b>합동</b>이어야 해요.'}];
const bipM=m=>(m.bip=true,m);
const REG_NON_V=[{nm:'삼각쌍뿔',mk:()=>bipM(bipyramid()),deg:'3개인 곳과 4개인 곳'},{nm:'오각쌍뿔',mk:()=>bipM(pentBipyr()),deg:'4개인 곳과 5개인 곳'}];
const REG_KEYS=['tet','cube','oct','dod','ico'];
const REG_PAIR=['면의 모양','꼭짓점에 모인 면의 수'];
const REG_COND=['모든 면이 합동인 정다각형이에요','각 꼭짓점에 모인 면의 수가 같아요','모든 면이 삼각형이에요','두 밑면이 평행해요'];
const REG_APPLY=['정다면체예요','아니에요 · 면이 모두 합동인 정다각형이 아니에요','아니에요 · 꼭짓점마다 모인 면의 수가 달라요'];
const regMesh=(mesh,hl,cap)=>({mesh,hl,cap,yaw:mesh.bip?-0.25:-0.5,pitch:mesh.bip?0.22:0.35,pad:0.38});
const regQPair=(what)=>`<small class="muted">1단계 · 비교하며 찾기</small><br>왼쪽은 <b>정다면체</b>, 오른쪽은 정다면체가 <b>아니에요</b>. 둘 다 돌려 보며 비교해요. <b>무엇이 다를까요?</b><br><small>${what}</small>`;
const regQApply='<small class="muted">3단계 · 처음 보는 입체</small><br>이 입체도형은 <b>정다면체</b>일까요?<br><small>면의 모양과 꼭짓점에 모인 면의 수를 하나씩 확인해요.</small>';
function regularRapid(k,seed){
  const r=(seed*2654435761)>>>0,S=key=>SOLIDS[key];
  switch(k){
    case 0:{const pair=r%2?['cube',REG_NON_F[0]]:['dod',{nm:'오각기둥',mk:()=>TYPE.prism.mk(5),why:'오각기둥은 밑면은 정오각형인데 옆면은 <b>직사각형</b>이에요.'}];
      return{fig:{items:[regMesh(S(pair[0]).mk(),regFaceHL,`${S(pair[0]).name} ○`),regMesh(pair[1].mk(),regFaceHL,`${pair[1].nm} ✕`)]},q:regQPair('같은 색 면 = 똑같은 모양의 면이에요.'),choices:REG_PAIR,ans:REG_PAIR[0],
        why:`${S(pair[0]).name}는 모든 면이 똑같은 정다각형이에요. ${pair[1].why} → 정다면체는 <b>모든 면이 합동인 정다각형</b>이어야 해요.`}}
    case 1:{const pair=r%2?['cube',REG_NON_F[1]]:['tet',REG_NON_F[2]];
      return{fig:{items:[regMesh(S(pair[0]).mk(),regFaceHL,`${S(pair[0]).name} ○`),regMesh(pair[1].mk(),regFaceHL,`${pair[1].nm} ✕`)]},q:regQPair('같은 색 면 = 똑같은 모양의 면이에요.'),choices:REG_PAIR,ans:REG_PAIR[0],
        why:`${S(pair[0]).name}는 면이 모두 똑같은 정다각형이에요. ${pair[1].why}`}}
    case 2:case 3:{const reg=k===2?'oct':'ico',non=REG_NON_V[k===2?0:1];
      return{fig:{items:[regMesh(S(reg).mk(),regVertHL,`${S(reg).name} ○`),regMesh(non.mk(),regVertHL,`${non.nm} ✕`)]},q:regQPair('두 입체 모두 면은 똑같은 정삼각형이에요. 같은 색 점 = 모인 면의 수가 같은 꼭짓점이에요.'),choices:REG_PAIR,ans:REG_PAIR[1],
        why:`면은 둘 다 합동인 정삼각형이에요. 그런데 ${non.nm}는 꼭짓점에 모인 면이 <b>${non.deg}</b>이 섞여 있어요. ${S(reg).name}는 모든 꼭짓점에 ${reg==='oct'?4:5}개씩! → 정다면체는 <b>각 꼭짓점에 모인 면의 수가 같아야</b> 해요.`}}
    case 4:return{fig:{items:[regMesh(S('cube').mk(),regFaceHL,'정육면체 ○'),regMesh(bipM(bipyramid()),regVertHL,'삼각쌍뿔 ✕')]},
      q:'<small class="muted">2단계 · 정리</small><br>비교하며 찾은 <b>정다면체의 조건</b>을 <b>모두</b> 골라요.',choices:REG_COND,both:REG_COND.slice(0,2),ans:REG_COND[0],bothMsg:'👍 맞아요! 조건이 <b>하나 더</b> 있어요. 나머지 하나도 골라 보세요.',
      why:'맞아요! 정다면체는 ① <b>모든 면이 합동인 정다각형</b>이고 ② <b>각 꼭짓점에 모인 면의 수가 같은</b> 다면체예요. 둘 중 하나라도 아니면 정다면체가 아니에요.'};
    case 5:case 8:{const key=REG_KEYS[(r+(k===8?2:0))%5],d=regDeg(S(key).mk())[0];
      return{fig:regMesh(S(key).mk(),null),q:regQApply,choices:REG_APPLY,ans:REG_APPLY[0],why:`${S(key).name}예요. 모든 면이 합동인 정다각형이고, 모든 꼭짓점에 면이 ${d}개씩 모여요. → 정다면체예요!`}}
    case 6:{const N=REG_NON_F[r%3];return{fig:regMesh(N.mk(),null),q:regQApply,choices:REG_APPLY,ans:REG_APPLY[1],why:`${N.nm}예요. ${N.why}`}}
    case 7:{const N=REG_NON_V[r%2];return{fig:regMesh(N.mk(),null),q:regQApply,choices:REG_APPLY,ans:REG_APPLY[2],why:`${N.nm}예요. 면은 모두 합동인 정삼각형이지만, 꼭짓점에 모인 면이 <b>${N.deg}</b>이 섞여 있어요.`}}
    default:return r%2?regularRapid(6,seed+1):regularRapid(7,seed+1);
  }
}

if(typeof HG_TRACKS!=='object')return;

/* ── 1차시 poly ── */
/* ── [T65] 부엉극장 직접 해 보기(입체): 쌓아 보고 · 부어 보고 → 이름 붙이기. 조작 도우미는 02t-tracks-cent.js의 window.HG_OPL ── */
const r1=n=>Math.round(n*10)/10;
function oplBar(slot){const rd=slot.querySelector('.opl-read');rd.insertAdjacentHTML('beforebegin','<div class="opl-abar"></div>');return slot.querySelector('.opl-abar')}
const oplBtn=(k,t,on)=>`<button type="button" class="opl-ab${on?' on':''}" data-k="${k}" style="font-family:${SF};font-size:14.5px">${t}</button>`;

/* volume 장면 ② 바닥이 ㄱ자 모양(한 층 7개)인 기둥을 한 층씩 쌓기 → 🎯 부피 맞추기 → (밑넓이) × (높이) */
function playStack(slot,ctl){
  const O=window.HG_OPL;if(!O){slot.innerHTML='';return{}}
  const CELLS=[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[0,2]],N=CELLS.length,S=22,cx=Math.cos(Math.PI/6)*S,sy=S/2,ox=160,oy=196;
  const F=O.plFrame(slot,svgB(320,250,`<rect width="320" height="250" fill="#fff" fill-opacity="0"/><g class="opl-cubes"></g>`,'쌓기나무로 기둥 쌓기'));
  const g=F.svg.querySelector('.opl-cubes'),bar=oplBar(slot);
  const P=(i,j,k)=>[ox+(i-j)*cx,oy+(i+j)*sy-k*S];
  const pts=a=>a.map(p=>`${r1(p[0])},${r1(p[1])}`).join(' ');
  let h=1,b=0,goal=4,seen=new Set([1]);const POOL=[3,4,5];
  const cube=(i,j,k,top)=>{const A=P(i,j,k+1),B=P(i+1,j,k+1),C=P(i+1,j+1,k+1),D=P(i,j+1,k+1),Bd=P(i+1,j,k),Cd=P(i+1,j+1,k),Dd=P(i,j+1,k);
    const col=top?HLs:BLs,st=top?HL:BL;
    return`<polygon points="${pts([A,B,C,D])}" fill="${top?'#fff3e0':'#eef3fb'}" stroke="${st}" stroke-width="1.2"/><polygon points="${pts([D,C,Cd,Dd])}" fill="${col}" stroke="${st}" stroke-width="1.2"/><polygon points="${pts([B,C,Cd,Bd])}" fill="${top?'#f6c98d':'#c3d3ef'}" stroke="${st}" stroke-width="1.2"/>`};
  const draw=()=>{let s='';const order=CELLS.slice().sort((p,q)=>(p[0]+p[1])-(q[0]+q[1]));
    for(let k=0;k<h;k++)order.forEach(([i,j])=>{s+=cube(i,j,k,k===h-1&&b>=1)});
    g.innerHTML=s;
    bar.innerHTML=b>=1?oplBtn('up','▲ 한 층 쌓기')+oplBtn('dn','▼ 한 층 빼기'):'';
    F.read.innerHTML=b===0?'바닥 한 층에 쌓기나무 <b class="opl-big">7개</b> (1개 = 1 cm³)':`한 층 <b class="opl-big">7개</b> × <b class="opl-big">${h}층</b> = <b class="opl-big">${7*h}개</b> → 부피 <b class="opl-big">${7*h} cm³</b>`+(b>=3?`<br>밑넓이 7 cm² × 높이 ${h} cm = ${7*h} cm³`:'');
    if(b===1&&!ctl.isDone('free')){seen.add(h);if(seen.size>=3){ctl.log('free',true);ctl.done('free');F.msg.innerHTML=O.PL_MSG('ok','한 층 쌓을 때마다 <b>7개씩</b> 늘었지요? 층수만 알면 바로 셀 수 있어요.')}}};
  const goalTxt=()=>`🎯 부피가 <b>${goal*7} cm³</b>가 되게 쌓아 보세요`;
  bar.addEventListener('click',e=>{const t=e.target.closest('[data-k]');if(!t||b<1)return;e.stopPropagation();
    h=Math.max(1,Math.min(6,h+(t.dataset.k==='up'?1:-1)));draw();
    if(b===2&&!ctl.isDone('vol')){if(h===goal){ctl.log('vol',true);ctl.done('vol');O.plSetGoal(F,'');F.msg.innerHTML=O.PL_MSG('ok',`맞아요! ${goal*7} ÷ 7 = ${goal}, 7개씩 <b>${goal}층</b>이에요.`)}
      else if(h>goal){ctl.log('vol',false,'over');F.msg.innerHTML=O.PL_MSG('bad',`💡 지금 ${7*h} cm³라 너무 많아요. 한 층에 7개씩이니 몇 층이면 될까요?`)}
      else F.msg.innerHTML=''}});
  bar.addEventListener('pointerdown',e=>e.stopPropagation());
  return{beat(nb){b=nb;if(b===0)h=1;if(b===2&&!ctl.isDone('vol')){h=1;goal=POOL[Math.floor(Math.random()*POOL.length)]}
    O.plSetGoal(F,b===1&&!ctl.isDone('free')?'🎯 ▲ ▼ 버튼으로 층을 쌓았다 뺐다 해 보세요':b===2&&!ctl.isDone('vol')?goalTxt():'');
    if(b===0||b===3)F.msg.innerHTML='';draw()}};
}

/* cone 장면 ① 밑면·높이가 같은 원뿔 컵으로 원기둥 그릇에 물 붓기: 먼저 짐작 → 부어 보기 → ⅓ */
function playPour(slot,ctl){
  const O=window.HG_OPL;if(!O){slot.innerHTML='';return{}}
  const L=46,R=126,T=56,Bt=206,H=Bt-T,ry=11,cl=190,cr=270;
  const F=O.plFrame(slot,svgB(320,250,`<rect width="320" height="250" fill="#fff" fill-opacity="0"/>
    <g class="opl-wat"></g>
    <path d="M${L} ${T} L${L} ${Bt}" stroke="${INK}" stroke-width="2.2"/><path d="M${R} ${T} L${R} ${Bt}" stroke="${INK}" stroke-width="2.2"/>
    <ellipse cx="${(L+R)/2}" cy="${T}" rx="${(R-L)/2}" ry="${ry}" fill="none" stroke="${INK}" stroke-width="2"/>
    <path d="M${L} ${Bt} A ${(R-L)/2} ${ry} 0 0 0 ${R} ${Bt}" fill="none" stroke="${INK}" stroke-width="2.2"/>
    <g class="opl-cone"></g>
    ${tx((L+R)/2,236,'원기둥 그릇',INK,13,true)}${tx((cl+cr)/2,236,'원뿔 컵',INK,13,true)}
<line x1="${L}" y1="${T-24}" x2="${cr}" y2="${T-24}" stroke="${GY}" stroke-width="0"/>${tx(158,T-26,'밑면도 높이도 같아요',GY,12,true)}`,'원뿔 컵으로 원기둥 그릇에 물 붓기'));
  const gw=F.svg.querySelector('.opl-wat'),gc=F.svg.querySelector('.opl-cone'),bar=oplBar(slot);
  let lv=0,b=0,guess=0,busy=false,coneFull=1;
  const drawW=fr=>{const y=Bt-H*fr;gw.innerHTML=fr<=0?'':`<path d="M${L} ${y} L${L} ${Bt} A ${(R-L)/2} ${ry} 0 0 0 ${R} ${Bt} L${R} ${y} Z" fill="#9cc3f0" opacity=".85"/><ellipse cx="${(L+R)/2}" cy="${y}" rx="${(R-L)/2}" ry="${ry}" fill="#c6dcf6" stroke="#6d9fd8" stroke-width="1.2"/>`+[1,2].map(k=>`<line x1="${L}" y1="${r1(Bt-H*k/3)}" x2="${L+10}" y2="${r1(Bt-H*k/3)}" stroke="${GY}" stroke-width="1.4"/>`).join('')};
  const drawC=f=>{const m=(cl+cr)/2,hw=(cr-cl)/2,yt=Bt-H*f,xw=hw*(yt-T)/H;
    gc.innerHTML=(f>0?`<path d="M${cl} ${Bt} L${r1(m-xw)} ${r1(yt)} L${r1(m+xw)} ${r1(yt)} L${cr} ${Bt} A ${hw} ${ry} 0 0 1 ${cl} ${Bt} Z" fill="#9cc3f0" opacity=".85"/>`:'')+
      `<path d="M${cl} ${Bt} L${m} ${T} L${cr} ${Bt}" fill="none" stroke="${INK}" stroke-width="2.2"/><ellipse cx="${m}" cy="${Bt}" rx="${hw}" ry="${ry}" fill="none" stroke="${INK}" stroke-width="2"/>`};
  const anim=(ms,fn,done)=>{if(ctl.reduce){fn(1);done();return}const t0=performance.now();const st=t=>{const k=Math.min(1,(t-t0)/ms);fn(k);if(k<1)requestAnimationFrame(st);else done()};requestAnimationFrame(st)};
  const paint=()=>{drawW(lv/3);drawC(coneFull);
    bar.innerHTML=b===1&&!ctl.isDone('guess')?'<span style="font:600 14px '+SF+'">몇 번?</span>'+[2,3,4,6].map(n=>oplBtn('g'+n,n+'번')).join(''):b>=2?oplBtn('pour','🥤 한 번 붓기',false)+(lv>0?oplBtn('reset','↺ 비우기'):''):'';
    F.read.innerHTML=b>=2?`부은 횟수 <b class="opl-big">${lv}번</b> · 그릇 ${lv>=3?'<b>가득!</b>':`${lv}/3만큼`}`:''};
  bar.addEventListener('pointerdown',e=>e.stopPropagation());
  bar.addEventListener('click',e=>{const t=e.target.closest('[data-k]');if(!t)return;e.stopPropagation();const k=t.dataset.k;
    if(k[0]==='g'&&b===1){guess=+k.slice(1);ctl.log('guess',guess===3,guess===3?null:'g'+guess);ctl.done('guess');O.plSetGoal(F,'');F.msg.innerHTML=O.PL_MSG('ok',`<b>${guess}번</b>이라고 짐작했어요. 이제 직접 부어서 확인해 봐요!`);paint();return}
    if(k==='reset'&&!busy){lv=0;coneFull=1;F.msg.innerHTML='';paint();return}
    if(k==='pour'&&!busy&&b>=2){if(lv>=3){F.msg.innerHTML=O.PL_MSG('bad','그릇이 벌써 가득 찼어요. ↺ 비우기를 누르면 다시 부을 수 있어요.');return}
      busy=true;const a=lv;
      anim(700,q=>{drawW((a+q)/3);drawC(1-q)},()=>{lv=a+1;anim(350,q=>drawC(q),()=>{coneFull=1;busy=false;paint();
        if(lv===3&&b===2&&!ctl.isDone('pour')){ctl.log('pour',true);ctl.done('pour');O.plSetGoal(F,'');
          F.msg.innerHTML=O.PL_MSG('ok',guess===3?'딱 <b>3번</b>에 가득 찼어요! 짐작이 맞았어요.':`딱 <b>3번</b>에 가득 찼어요! 짐작한 ${guess||'?'}번이 아니라 3번이에요.`)}})})}});
  return{beat(nb){b=nb;if(b<=1){lv=0;coneFull=1}
    O.plSetGoal(F,b===1&&!ctl.isDone('guess')?'🎯 원뿔 컵으로 몇 번 부으면 가득 찰까요? 먼저 짐작해서 골라요':b===2&&!ctl.isDone('pour')?'🎯 🥤 버튼으로 물을 부어 보세요':'');
    if(b===0)F.msg.innerHTML='';paint()}};
}

/* [T66] area2 장면 ② 옆면에 물감 바른 원기둥을 한 바퀴 굴리기 → 찍힌 직사각형의 가로 = 밑면의 둘레 */
function playRoll(slot,ctl){
  const O=window.HG_OPL;if(!O){slot.innerHTML='';return{}}
  const k=12,R=3*k,HT=5*k,x0=44,gy=118,cy=gy-R,FULL=2*Math.PI*R,ry0=150;
  const F=O.plFrame(slot,svgB(320,236,`<rect width="320" height="236" fill="#fff" fill-opacity="0"/>
    <line x1="${x0-R-4}" y1="${gy}" x2="${r1(x0+FULL+R)}" y2="${gy}" stroke="${INK}" stroke-width="1.6"/>
    <line x1="${x0}" y1="${gy+4}" x2="${x0}" y2="${ry0+HT+6}" stroke="${GY}" stroke-width="1" stroke-dasharray="3 4"/>
    <line x1="${r1(x0+FULL)}" y1="${gy+4}" x2="${r1(x0+FULL)}" y2="${ry0+HT+6}" stroke="${GY}" stroke-width="1" stroke-dasharray="3 4" class="opl-endl" style="display:none"/>
    <g class="opl-trk"></g><g class="opl-rl"></g>
    ${tx(26,ry0+HT/2+4,'5 cm',BL,12,true)}`,'원기둥을 굴려 옆면 자국 보기'));
  const gt=F.svg.querySelector('.opl-trk'),gr=F.svg.querySelector('.opl-rl'),endl=F.svg.querySelector('.opl-endl');
  let d=0,b=0,moved=false;
  const draw=()=>{const cx=x0+d,th=d/R,mx=cx-R*Math.sin(th),my=cy+R*Math.cos(th),full=d>=FULL-0.5;
    gt.innerHTML=(d>0?`<line x1="${x0}" y1="${gy}" x2="${r1(cx)}" y2="${gy}" stroke="${HL}" stroke-width="5" stroke-linecap="round"/><rect x="${x0}" y="${ry0}" width="${r1(d)}" height="${HT}" fill="${HLs}" stroke="${HL}" stroke-width="2"/>`:'')+
      (b>=2&&full?tx(r1(x0+FULL/2),ry0+HT/2+5,'밑면의 둘레 = 6π cm',HL,13,true):'');
    gr.innerHTML=`<circle cx="${r1(cx)}" cy="${cy}" r="${R}" fill="${BLs}" stroke="${INK}" stroke-width="2.2"/><line x1="${r1(cx)}" y1="${cy}" x2="${r1(mx)}" y2="${r1(my)}" stroke="${INK}" stroke-width="1.6"/><circle cx="${r1(cx)}" cy="${cy}" r="3" fill="${INK}"/><circle cx="${r1(mx)}" cy="${r1(my)}" r="${b===1&&!ctl.isDone('roll')?9:6}" fill="${RD}"/>`+(d<4?tx(r1(cx),cy-R-8,'반지름 3 cm',INK,11,true):'');
    endl.style.display=full?'':'none';
    const cm=d/k;
    F.read.innerHTML=b===0?'위: 옆에서 본 원기둥(밑면 원) · 아래: 바닥에 찍히는 자국':
      full?`한 바퀴 굴린 거리 약 <b class="opl-big">18.8 cm</b> = 지름 6 cm의 약 <b class="opl-big">3.14배</b>`+(b>=2?' = <b>6π cm</b>':''):`굴린 거리 약 <b class="opl-big">${(Math.round(cm*10)/10).toFixed(1)} cm</b>`};
  const live=()=>b>=1;
  const done=()=>{if(b===1&&!ctl.isDone('roll')&&d>=FULL-0.5){ctl.log('roll',true);ctl.done('roll');O.plSetGoal(F,'');F.msg.innerHTML=O.PL_MSG('ok','빨간 점이 다시 바닥에 닿았어요! 딱 <b>한 바퀴</b>예요. 찍힌 자국은 어떤 모양인가요?')}};
  O.plPointer(F.svg,live,p=>{let nd=Math.max(0,Math.min(FULL,p.x-x0));if(FULL-nd<10)nd=FULL;if(Math.abs(nd-d)>0.2){d=nd;moved=true;draw()}},()=>{if(!moved)return;moved=false;
    if(b===1&&!ctl.isDone('roll')){if(d>=FULL-0.5)done();else{ctl.log('roll',false,'short');F.msg.innerHTML=O.PL_MSG('bad','💡 빨간 점이 아직 바닥에 닿지 않았어요. 한 바퀴를 다 돌 때까지 더 굴려 봐요.')}}});
  return{beat(nb){b=nb;if(b===0)d=0;if(b>=2&&ctl.isDone('roll'))d=FULL;
    O.plTouch(F.svg,live());O.plSetGoal(F,b===1&&!ctl.isDone('roll')?'🎯 원기둥을 끌어서 빨간 점이 다시 바닥에 닿을 때까지 <b>한 바퀴</b> 굴려 보세요':'');
    if(b===0)F.msg.innerHTML='';draw()}};
}

/* [T67] conearea2 장면 ① 옆면에 물감 바른 원뿔을 꼭짓점 둘레로 한 바퀴 굴리기 → 찍힌 부채꼴의 호 = 밑면의 둘레 */
function playConeRoll(slot,ctl){
  const O=window.HG_OPL;if(!O){slot.innerHTML='';return{}}
  const k=20,L=6*k,RB=2*k,RS=RB/3,Ox=104,Oy=214,FULL=120,P=[Ox,Oy];
  const F=O.plFrame(slot,svgB(320,250,`<rect width="320" height="250" fill="#f7f9fc"/>
    <g class="opl-sec"></g><g class="opl-cn"></g>
    <circle cx="${Ox}" cy="${Oy}" r="4" fill="${INK}"/>${tx(Ox,Oy+22,'꼭짓점 (제자리)',INK,11.5,true)}`,'원뿔을 굴려 옆면 자국 보기'));
  const gs=F.svg.querySelector('.opl-sec'),gc=F.svg.querySelector('.opl-cn');
  let phi=0,b=0,moved=false;
  const pt=(r,a)=>[r1(Ox+r*Math.cos(a*Math.PI/180)),r1(Oy-r*Math.sin(a*Math.PI/180))];
  const draw=()=>{const full=phi>=FULL-0.01,psi=phi*3*Math.PI/180,cx=L-RS;
    const E=pt(L,phi),A=pt(L,0);
    let sec=phi>0.5?`<path d="M${Ox} ${Oy} L${A[0]} ${A[1]} A ${L} ${L} 0 0 0 ${E[0]} ${E[1]} Z" fill="${HLs}" stroke="${HL}" stroke-width="2"/>`:'';
    if(phi>0.5)sec+=`<path d="M${A[0]} ${A[1]} A ${L} ${L} 0 0 0 ${E[0]} ${E[1]}" fill="none" stroke="${HL}" stroke-width="5" stroke-linecap="round"/>`;
    if(b>=2&&full){const m=pt(L*0.55,FULL/2+18);sec+=tx(...pt(L*0.5,6),'모선 6 cm',BL,12,true)+tx(m[0],m[1],'부채꼴',HL,13,true)}
    if(b>=3&&full){const t=pt(L+40,22);sec+=tx(t[0],t[1],'호 = 4π cm',HL,13,true)}
    if(b>=4&&full){const c=pt(L+RB,FULL/2);sec+=`<circle cx="${c[0]}" cy="${c[1]}" r="${RB}" fill="${BLs}" stroke="${BL}" stroke-width="2"/>`+tx(c[0],c[1]+4,'밑면',BL,12,true)}
    gs.innerHTML=sec;
    const big=b===1&&!ctl.isDone('roll');
    gc.innerHTML=(b>=4&&full)?'':`<g transform="rotate(${r1(-phi)} ${Ox} ${Oy})">
      <path d="M${Ox} ${Oy} L${r1(Ox+cx)} ${Oy-RB} L${r1(Ox+cx)} ${Oy+RB} Z" fill="${BLs}" stroke="${INK}" stroke-width="2"/>
      <ellipse cx="${r1(Ox+cx)}" cy="${Oy}" rx="${r1(RS)}" ry="${RB}" fill="#dfe8f6" stroke="${INK}" stroke-width="2"/>
      <line x1="${Ox}" y1="${Oy}" x2="${Ox+L}" y2="${Oy}" stroke="${HL}" stroke-width="2" stroke-dasharray="4 3"/>
      <circle cx="${r1(Ox+cx+RS*Math.cos(psi))}" cy="${r1(Oy+RB*Math.sin(psi))}" r="${big?9:6}" fill="${RD}"/></g>`;
    const cm=L*phi*Math.PI/180/k;
    F.read.innerHTML=b===0?'위에서 내려다본 모습: 원뿔이 옆으로 누워 있어요 (밑면 반지름 2 cm, 모선 6 cm)':
      full?`바닥에 찍힌 호의 길이 약 <b class="opl-big">12.6 cm</b> = 밑면의 둘레(지름 4 cm × π)`+(b>=3?' = <b>4π cm</b>':''):`바닥에 찍힌 호의 길이 약 <b class="opl-big">${cm.toFixed(1)} cm</b>`};
  const live=()=>b===1;
  O.plPointer(F.svg,live,p=>{let a=O.angOf(P,p);if(a>240)a=0;a=Math.min(FULL,a);if(FULL-a<7)a=FULL;if(Math.abs(a-phi)>0.2){phi=a;moved=true;draw()}},()=>{if(!moved)return;moved=false;
    if(b===1&&!ctl.isDone('roll')){if(phi>=FULL-0.01){ctl.log('roll',true);ctl.done('roll');O.plSetGoal(F,'');O.plTouch(F.svg,false);F.msg.innerHTML=O.PL_MSG('ok','빨간 점이 다시 바닥에 닿았어요! 딱 <b>한 바퀴</b>예요. 찍힌 자국은 어떤 모양인가요?')}
      else{ctl.log('roll',false,'short');F.msg.innerHTML=O.PL_MSG('bad','💡 빨간 점이 아직 바닥에 닿지 않았어요. 꼭짓점은 그대로 두고 한 바퀴를 다 돌 때까지 더 굴려 봐요.')}}});
  return{beat(nb){b=nb;if(b===0)phi=0;if(b>=2&&ctl.isDone('roll'))phi=FULL;
    O.plTouch(F.svg,live()&&!ctl.isDone('roll'));O.plSetGoal(F,b===1&&!ctl.isDone('roll')?'🎯 원뿔을 끌어서 빨간 점이 다시 바닥에 닿을 때까지 <b>한 바퀴</b> 굴려 보세요':'');
    if(b===0)F.msg.innerHTML='';draw()}};
}

/* [T70] rotprop 장면 ①②: 회전체를 직접 잘라 보기. mode 'perp' = 회전축에 수직(칼을 위아래로) / 'axis' = 회전축을 품고(위에서 본 원에서 방향 돌리기) */
const RC_SOL={cyl:{nm:'원기둥',r:()=>3,sec:'직사각형'},cone:{nm:'원뿔',r:y=>4*(1-y/6),sec:'이등변삼각형'},frust:{nm:'원뿔대',r:y=>4-y/3,sec:'등변사다리꼴'},sph:{nm:'구',r:y=>Math.sqrt(Math.max(0,9-(y-3)*(y-3))),sec:'원'}};
function playRotCut(slot,ctl,mode){
  const O=window.HG_OPL;if(!O){slot.innerHTML='';return{}}
  const k=16,H=6,AX=90,BY=220,SX=246,SY=170;
  const F=O.plFrame(slot,svgB(320,250,`<rect width="320" height="250" fill="#fff" fill-opacity="0"/><g class="opl-l"></g><g class="opl-r"></g>`,mode==='perp'?'회전체를 회전축에 수직으로 잘라 보기':'회전체를 회전축을 품게 잘라 보기'));
  const gl=F.svg.querySelector('.opl-l'),gr=F.svg.querySelector('.opl-r'),bar=oplBar(slot);
  let sol='cone',b=0,yc=3,th=30,moved=false;const seenH=new Set(),seenS=new Set(['cone']);let tMin=30,tMax=30;
  const R=y=>RC_SOL[sol].r(y);
  const prof=(cx,by)=>{const L=[],Rr=[];for(let i=0;i<=24;i++){const y=H*i/24,r=R(y);L.push([cx-r*k,by-y*k]);Rr.push([cx+r*k,by-y*k])}return L.concat(Rr.reverse())};
  const pp=a=>a.map(q=>r1(q[0])+','+r1(q[1])).join(' ');
  const ell=(cx,y,r,st,fill,w)=>r<0.05?'':`<ellipse cx="${cx}" cy="${r1(y)}" rx="${r1(r*k)}" ry="${r1(r*k*0.28)}" fill="${fill||'none'}" stroke="${st}" stroke-width="${w||1.6}"/>`;
  const draw=()=>{
    if(mode==='perp'){const rc=R(yc),y=BY-yc*k;
      gl.innerHTML=`<line x1="${AX}" y1="${BY+14}" x2="${AX}" y2="${BY-H*k-14}" stroke="${GY}" stroke-width="1.2" stroke-dasharray="5 4"/>`+
        `<polygon points="${pp(prof(AX,BY))}" fill="${BLs}" stroke="${INK}" stroke-width="2"/>`+ell(AX,BY,R(0),INK)+ell(AX,BY-H*k,R(H),INK)+
        `<line x1="10" y1="${r1(y)}" x2="170" y2="${r1(y)}" stroke="${RD}" stroke-width="${b>=1?3:2}"/>`+ell(AX,y,rc,HL,HLs,2)+
        `<circle cx="14" cy="${r1(y)}" r="${b>=1?9:6}" fill="${RD}"/>`+tx(AX,BY+30,RC_SOL[sol].nm,INK,13,true);
      gr.innerHTML=tx(SX,48,'잘린 면 (위에서 본 모습)',INK,12,true)+(rc<0.05?tx(SX,SY,'점',HL,13,true):`<circle cx="${SX}" cy="${SY}" r="${r1(rc*k)}" fill="${HLs}" stroke="${HL}" stroke-width="2.4"/><line x1="${SX}" y1="${SY}" x2="${r1(SX+rc*k)}" y2="${SY}" stroke="${HL}" stroke-width="1.4"/><circle cx="${SX}" cy="${SY}" r="2.5" fill="${INK}"/>`);
      F.read.innerHTML=b===0?'왼쪽: 옆에서 본 회전체 · 빨간 선: 자르는 평면':`잘린 면: <b class="opl-big">원</b> · 반지름 약 <b class="opl-big">${rc.toFixed(1)} cm</b>`;
    }else{const Rm=Math.max(...[0,1,2,3,4,5,6].map(R)),cx=86,cy=150,t=th*Math.PI/180,dx=Math.cos(t)*(Rm*k+16),dy=-Math.sin(t)*(Rm*k+16);
      gl.innerHTML=tx(cx,48,'위에서 본 모습',INK,12,true)+`<circle cx="${cx}" cy="${cy}" r="${r1(Rm*k)}" fill="${BLs}" stroke="${INK}" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="3" fill="${INK}"/>`+
        `<line x1="${r1(cx-dx)}" y1="${r1(cy-dy)}" x2="${r1(cx+dx)}" y2="${r1(cy+dy)}" stroke="${RD}" stroke-width="3"/><circle cx="${r1(cx+dx)}" cy="${r1(cy+dy)}" r="${b>=1&&!ctl.isDone('turn')?9:6}" fill="${RD}"/>`+tx(cx,236,RC_SOL[sol].nm+' (가운데 점 = 회전축)',INK,11.5,true);
      const P=prof(SX,BY),half=b>=3;
      let r=tx(SX,48,'잘린 면',INK,12,true)+`<line x1="${SX}" y1="${BY+12}" x2="${SX}" y2="${BY-H*k-12}" stroke="${GY}" stroke-width="1.2" stroke-dasharray="5 4"/>`;
      if(half){const L=[[SX,BY]],Rr=[[SX,BY]];for(let i=0;i<=24;i++){const y=H*i/24;L.push([SX-R(y)*k,BY-y*k]);Rr.push([SX+R(y)*k,BY-y*k])}L.push([SX,BY-H*k]);Rr.push([SX,BY-H*k]);
        r+=`<polygon points="${pp(L)}" fill="${BLs}" stroke="${BL}" stroke-width="2"/><polygon points="${pp(Rr)}" fill="${HLs}" stroke="${HL}" stroke-width="2"/>`;
        const r0=R(0),yl=BY+14;if(r0>0.05)r+=`<line x1="${r1(SX-r0*k)}" y1="${yl}" x2="${r1(SX+r0*k)}" y2="${yl}" stroke="${INK}" stroke-width="1.3"/>`+tx(SX,yl+15,'지름 '+(2*r0)+' cm',INK,12,true)+tx(r1(SX+r0*k/2),BY-6,r0+' cm',HL,11,true);}
      else r+=`<polygon points="${pp(P)}" fill="${HLs}" stroke="${HL}" stroke-width="2.4"/>`+(b>=1?`<polygon points="${pp(P)}" fill="none" stroke="${GY}" stroke-width="1.4" stroke-dasharray="4 4"/>`:'');
      gr.innerHTML=r;
      F.read.innerHTML=b===0?'빨간 선: 회전축(가운데 점)을 지나는 자르는 평면':`자른 방향 <b class="opl-big">${Math.round(th)}°</b> · 잘린 면: <b class="opl-big">${RC_SOL[sol].sec}</b>`+(b>=1&&!half?' <small>(회색 점선 = 처음 자른 면)</small>':'');
    }
    bar.innerHTML=(mode==='perp'?b>=2:b>=4)?Object.keys(RC_SOL).map(q=>oplBtn(q,RC_SOL[q].nm,q===sol)).join(''):'';
  };
  const live=()=>mode==='perp'?(b===1||b===2||b>=4):(b===1||b>=4);
  bar.addEventListener('pointerdown',e=>e.stopPropagation());
  bar.addEventListener('click',e=>{const t=e.target.closest('[data-k]');if(!t)return;e.stopPropagation();if(mode==='perp'&&b===4&&!ctl.isDone('big'))return;sol=t.dataset.k;seenS.add(sol);draw();
    const key=mode==='perp'?'all':'kind',need=mode==='perp'?2:4;
    if(b===need&&!ctl.isDone(key)&&seenS.size>=4){ctl.log(key,true);ctl.done(key);O.plSetGoal(F,'');F.msg.innerHTML=O.PL_MSG('ok',mode==='perp'?'네 가지 모두 잘라 봤어요! 잘린 면은 모두 어떤 모양이었나요?':'원기둥 → 직사각형, 원뿔 → 이등변삼각형, 원뿔대 → 등변사다리꼴, 구 → 원. 모두 <b>선대칭도형</b>이에요!')}});
  O.plPointer(F.svg,live,p=>{
    if(mode==='perp'){let y=(BY-p.y)/k;y=Math.max(0.1,Math.min(H-0.1,y));if(b===4&&sol==='sph'&&Math.abs(y-3)<0.35)y=3;if(Math.abs(y-yc)>0.02){yc=y;moved=true;draw()}}
    else{const a=O.angOf([86,150],p)%180;if(Math.abs(a-th)>0.5){th=a;moved=true;if(b===1){tMin=Math.min(tMin,th);tMax=Math.max(tMax,th)}draw()}}},
    ()=>{if(!moved)return;moved=false;
      if(mode==='perp'){
        if(b===1&&!ctl.isDone('free')){seenH.add(Math.round(yc));if(seenH.size>=3){ctl.log('free',true);ctl.done('free');O.plSetGoal(F,'');F.msg.innerHTML=O.PL_MSG('ok','세 군데를 잘라 봤어요. 잘린 면은 늘 <b>원</b>이고, 위로 갈수록 작아졌어요.')}}
        if(b===4&&!ctl.isDone('big')){if(yc===3){ctl.log('big',true);ctl.done('big');O.plSetGoal(F,'');F.msg.innerHTML=O.PL_MSG('ok','맞아요! 구는 <b>한가운데</b>를 자를 때 원이 가장 커요. 반지름 3 cm = 구의 반지름!')}
          else{ctl.log('big',false,'off');F.msg.innerHTML=O.PL_MSG('bad','💡 원이 더 커지는 쪽으로 옮겨 봐요. 구는 어디가 가장 뚱뚱한가요?')}}}
      else if(b===1&&!ctl.isDone('turn')){if(tMax-tMin>=80){ctl.log('turn',true);ctl.done('turn');O.plSetGoal(F,'');F.msg.innerHTML=O.PL_MSG('ok','방향을 이만큼 돌려도 잘린 면이 회색 점선(처음 면)과 <b>딱 포개져요</b>!')}
        else F.msg.innerHTML=O.PL_MSG('bad','💡 조금 더 크게 돌려 봐요. 빨간 점을 원 둘레를 따라 끌어요.')}});
  return{beat(nb){b=nb;
    if(mode==='perp'){if(b===0){sol='cone';yc=3}if(b===4&&!ctl.isDone('big')){sol='sph';yc=1}
      O.plSetGoal(F,b===1&&!ctl.isDone('free')?'🎯 빨간 칼을 위아래로 끌어 <b>세 군데</b>를 잘라 보세요':b===2&&!ctl.isDone('all')?'🎯 아래 버튼으로 <b>네 회전체</b>를 모두 잘라 보세요':b===4&&!ctl.isDone('big')?'🎯 구에서 잘린 원이 <b>가장 크게</b> 되는 곳을 찾아 보세요':'')}
    else{if(b===0){sol='cone';th=30;tMin=tMax=30}if(b===3)sol='cone';
      O.plSetGoal(F,b===1&&!ctl.isDone('turn')?'🎯 빨간 점을 끌어 자르는 방향을 <b>크게</b> 돌려 보세요':b===4&&!ctl.isDone('kind')?'🎯 아래 버튼으로 <b>네 회전체</b>를 모두 잘라 보세요':'')}
    O.plTouch(F.svg,live());if(b===0)F.msg.innerHTML='';draw()}};
}

/* [T71] area 장면 ② 옆면에 물감 바른 삼각기둥을 한 바퀴 굴리기 → 찍힌 옆면 3개 = 가로가 밑면 둘레인 직사각형 */
function playPrismRoll(slot,ctl){
  const O=window.HG_OPL;if(!O){slot.innerHTML='';return{}}
  const k=17,x0=22,fy=104,sy=124,HT=5,V=[[0,0],[4,0],[0,3]],E=[4,5,3],S=[0,4,9],TOT=12;
  const F=O.plFrame(slot,svgB(320,250,`<rect width="320" height="250" fill="#fff" fill-opacity="0"/>
    <line x1="${x0-6}" y1="${fy}" x2="314" y2="${fy}" stroke="${INK}" stroke-width="1.6"/><g class="opl-st"></g><g class="opl-tr"></g>`,'삼각기둥을 굴려 옆면 자국 보기'));
  const gs=F.svg.querySelector('.opl-st'),gt=F.svg.querySelector('.opl-tr');
  let d=0,b=0,moved=false;
  const sub=(p,q)=>[p[0]-q[0],p[1]-q[1]],rot=(p,a,c)=>{const x=p[0]-c[0],y=p[1]-c[1],C=Math.cos(a),Sn=Math.sin(a);return[c[0]+x*C-y*Sn,c[1]+x*Sn+y*C]};
  const pose=(j,sx)=>{const a=V[j%3],e=sub(V[(j+1)%3],a),ang=Math.atan2(e[1],e[0]);return V.map(p=>{const q=rot(p,-ang,a);return[q[0]-a[0]+sx,q[1]-a[1]]})};
  const ext=j=>{const e1=sub(V[(j+1)%3],V[j%3]),e2=sub(V[(j+2)%3],V[(j+1)%3]);return Math.atan2(e1[0]*e2[1]-e1[1]*e2[0],e1[0]*e2[0]+e1[1]*e2[1])};
  const SX=x=>r1(x0+x*k),SY=y=>r1(fy-y*k);
  const draw=()=>{const full=d>=TOT-0.01;let j=d>=TOT?2:(d>=S[2]?2:d>=S[1]?1:0),f=Math.min(1,(d-S[j])/E[j]);
    const P=pose(j,S[j]).map(p=>rot(p,-ext(j)*f,[S[j]+E[j],0]));
    let st='';const W=['4 cm','5 cm','3 cm'];
    for(let i=0;i<3;i++)if(d>=S[i]-0.001&&(i>0||true)){const w=E[i];st+=`<rect x="${SX(S[i])}" y="${sy}" width="${r1(w*k)}" height="${HT*k}" fill="${i===0?'#f9d4cf':HLs}" stroke="${i===0?RD:HL}" stroke-width="2"/>`+tx(r1(x0+(S[i]+w/2)*k),sy+HT*k/2+5,W[i],i===0?RD:HL,12,true)}
    if(full)st+=`<rect x="${SX(12)}" y="${sy}" width="${4*k}" height="${HT*k}" fill="none" stroke="${RD}" stroke-width="1.6" stroke-dasharray="4 3"/>`;
    if(b>=2&&full)st+=`<line x1="${SX(0)}" y1="${sy+HT*k+12}" x2="${SX(12)}" y2="${sy+HT*k+12}" stroke="${INK}" stroke-width="1.3"/>`+tx(SX(6),sy+HT*k+28,'밑면의 둘레 4 + 5 + 3 = 12 cm',INK,12.5,true)+tx(x0-10,sy+HT*k/2+4,'5',BL,12,true);
    gs.innerHTML=st;
    const big=b===1&&!ctl.isDone('roll'),pts=P.map(p=>SX(p[0])+','+SY(p[1])).join(' ');
    gt.innerHTML=`<polygon points="${pts}" fill="${BLs}" stroke="${INK}" stroke-width="2.2"/><line x1="${SX(P[0][0])}" y1="${SY(P[0][1])}" x2="${SX(P[1][0])}" y2="${SY(P[1][1])}" stroke="${RD}" stroke-width="${big?6:4}" stroke-linecap="round"/>`;
    F.read.innerHTML=b===0?'위: 옆에서 본 삼각기둥(밑면 = 세 변 3, 4, 5 cm 직각삼각형) · 아래: 바닥에 찍히는 옆면':
      full?`찍힌 옆면 3개를 이으면 가로 <b class="opl-big">12 cm</b>, 세로 <b class="opl-big">5 cm</b>인 직사각형`+(b>=3?`<br>옆넓이 12 × 5 = 60 cm² · 겉넓이 = 6 × 2 + 60 = <b>72 cm²</b>`:''):`굴린 거리 <b class="opl-big">${d.toFixed(1)} cm</b>`};
  const live=()=>b===1&&!ctl.isDone('roll');
  O.plPointer(F.svg,live,p=>{let nd=Math.max(0,Math.min(TOT,(p.x-x0)/k-2));if(TOT-nd<0.5)nd=TOT;if(Math.abs(nd-d)>0.02){d=nd;moved=true;draw()}},()=>{if(!moved)return;moved=false;
    if(b===1&&!ctl.isDone('roll')){if(d>=TOT-0.01){ctl.log('roll',true);ctl.done('roll');O.plSetGoal(F,'');O.plTouch(F.svg,false);F.msg.innerHTML=O.PL_MSG('ok','빨간 옆면이 다시 바닥에 닿았어요! 딱 <b>한 바퀴</b>예요. 찍힌 옆면들을 보세요.')}
      else{ctl.log('roll',false,'short');F.msg.innerHTML=O.PL_MSG('bad','💡 빨간 옆면이 아직 다시 닿지 않았어요. 더 오른쪽으로 굴려 봐요.')}}});
  return{beat(nb){b=nb;if(b===0)d=0;if(b>=2&&ctl.isDone('roll'))d=TOT;
    O.plTouch(F.svg,live());O.plSetGoal(F,live()?'🎯 삼각기둥을 오른쪽으로 끌어 <b>빨간 옆면</b>이 다시 바닥에 닿을 때까지 굴려 보세요':'');
    if(b===0)F.msg.innerHTML='';draw()}};
}

/* [T71] area 장면 ③ L자 밑면: 잘라 낸 모서리 크기를 바꿔도 둘레는 그대로 */
function playLNotch(slot,ctl){
  const O=window.HG_OPL;if(!O){slot.innerHTML='';return{}}
  const k=28,W=6,H=5,X=74,Y=50;
  const F=O.plFrame(slot,svgB(320,250,`<rect width="320" height="250" fill="#fff" fill-opacity="0"/><g class="opl-ln"></g>`,'L자 밑면의 둘레 보기'));
  const g=F.svg.querySelector('.opl-ln');let a=2,c=2,b=0,moved=false;const seen=new Set();
  const draw=()=>{const xs=X+(W-a)*k,yc=Y+c*k,R=X+W*k,B=Y+H*k;
    let h=`<polygon points="${X},${Y} ${xs},${Y} ${xs},${yc} ${R},${yc} ${R},${B} ${X},${B}" fill="${BLs}" stroke="${INK}" stroke-width="2.4"/>`;
    h+=`<polyline points="${xs},${Y} ${xs},${yc} ${R},${yc}" fill="none" stroke="${HL}" stroke-width="4" stroke-linecap="round"/>`;
    if(b>=2){h+=`<polyline points="${xs},${Y} ${R},${Y} ${R},${yc}" fill="none" stroke="${GY}" stroke-width="2" stroke-dasharray="5 4"/>`+
      `<line x1="${xs+4}" y1="${(Y+yc)/2}" x2="${R-6}" y2="${(Y+yc)/2}" stroke="${HL}" stroke-width="1.6" marker-end="url(#oplArr)"/><line x1="${(xs+R)/2}" y1="${yc-4}" x2="${(xs+R)/2}" y2="${Y+6}" stroke="${HL}" stroke-width="1.6" marker-end="url(#oplArr)"/>`}
    h+=`<defs><marker id="oplArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${HL}"/></marker></defs>`;
    h+=tx((X+R)/2,B+20,'6 cm',INK,12,true)+tx(X-18,(Y+B)/2+4,'5 cm',INK,12,true)+`<circle cx="${xs}" cy="${yc}" r="${b===1&&!ctl.isDone('free')?10:7}" fill="${HL}"/>`;
    g.innerHTML=h;
    F.read.innerHTML=b===0?'잘라 낸 부분: 가로 2 cm, 세로 2 cm':`잘라 낸 부분 ${a} × ${c} · 밑넓이 <b class="opl-big">${W*H-a*c} cm²</b> · 밑면의 둘레 <b class="opl-big">22 cm</b>`+(b>=3?' → 옆넓이 = 22 × (높이)':'')};
  const live=()=>b===1;
  O.plPointer(F.svg,live,p=>{const na=Math.max(1,Math.min(W-1,Math.round((X+W*k-p.x)/k))),nc=Math.max(1,Math.min(H-1,Math.round((p.y-Y)/k)));if(na!==a||nc!==c){a=na;c=nc;moved=true;draw()}},()=>{if(!moved)return;moved=false;
    if(b===1&&!ctl.isDone('free')){seen.add(a+'x'+c);if(seen.size>=3){ctl.log('free',true);ctl.done('free');O.plSetGoal(F,'');F.msg.innerHTML=O.PL_MSG('ok','세 가지로 잘라 봤어요. 넓이는 바뀌었는데 둘레는 어땠나요?')}}});
  return{beat(nb){b=nb;if(b===0){a=2;c=2}
    O.plTouch(F.svg,live());O.plSetGoal(F,b===1&&!ctl.isDone('free')?'🎯 주황 점을 끌어 잘라 낸 크기를 <b>세 가지</b>로 바꿔 보세요':'');
    if(b===0)F.msg.innerHTML='';draw()}};
}

/* [T72] conearea 장면 ① 위에서 본 정사각뿔의 옆면 4개를 펼치기 → 면 세기(밑면 1 · 옆면 4) → 겉넓이 */
function playPyrNet(slot,ctl){
  const O=window.HG_OPL;if(!O){slot.innerHTML='';return{}}
  const k=14,A=4,SL=5,cx=160,cy=118,h=A/2*k,B=Math.acos((A/2)/SL);
  const F=O.plFrame(slot,svgB(320,240,`<rect width="320" height="240" fill="#fff" fill-opacity="0"/><g class="opl-pn"></g>`,'정사각뿔 펼치기'));
  const g=F.svg.querySelector('.opl-pn');let t=0,b=0,moved=false;const hit=new Set();
  const D=[[0,1],[1,0],[0,-1],[-1,0]];
  const draw=()=>{const th=B+t*(Math.PI-B),off=SL*Math.cos(th)*k;/* off > 0: 안쪽(가운데 쪽), < 0: 바깥 */
    const big=b===1&&!ctl.isDone('open'),pick=b===2&&!ctl.isDone('count');
    let s='';const sq=`<rect x="${cx-h}" y="${cy-h}" width="${2*h}" height="${2*h}" data-f="0" fill="${hit.has('0')||b>=3?BLs:'#fff'}" stroke="${BL}" stroke-width="2.2" style="${pick?'cursor:pointer':''}"/>`;
    const tri=D.map(([dx,dy],i)=>{const mx=cx+dx*h,my=cy+dy*h,ax=mx-dx*off,ay=my-dy*off,px=-dy,py=dx;
      const p1=[mx+px*h,my+py*h],p2=[mx-px*h,my-py*h];
      return{i,pts:`${r1(p1[0])},${r1(p1[1])} ${r1(p2[0])},${r1(p2[1])} ${r1(ax)},${r1(ay)}`,ax,ay,mx,my}});
    tri.sort((a,c)=>(t<0.5?-1:1)*0);
    tri.forEach(q=>{const on=hit.has(String(q.i+1))||b>=3;s+=`<polygon points="${q.pts}" data-f="${q.i+1}" fill="${on?HLs:'#fff'}" fill-opacity="${t<0.02?0.6:0.92}" stroke="${HL}" stroke-width="2" style="${pick?'cursor:pointer':''}"/>`});
    s+=sq;const bt=tri[0];
    if(b<=1)s+=`<circle cx="${r1(bt.ax)}" cy="${r1(bt.ay)}" r="${big?10:6}" fill="${RD}"/>`;
    if(b>=4&&t>=0.99){s+=tx(cx,cy+5,'16 cm²',BL,12,true)+tx(cx,r1(cy+h+SL*k*0.36),'10 cm²',HL,12,true)+tx(cx,cy+h-6,'4 cm',INK,11,true)+`<line x1="${cx}" y1="${r1(cy+h+SL*k*0.48)}" x2="${cx}" y2="${r1(cy+h+SL*k)}" stroke="${INK}" stroke-width="1.2" stroke-dasharray="3 3"/>`+tx(r1(cx+22),r1(cy+h+SL*k*0.8),'5 cm',INK,11,true)}
    g.innerHTML=s;
    const n0=hit.has('0')?1:0,n1=[1,2,3,4].filter(i=>hit.has(String(i))).length;
    F.read.innerHTML=b===0?'가운데 사각형 = 밑면 · 주황 = 옆면(위에서 보면 꼭짓점에 모여 있어요)':
      b===2&&!ctl.isDone('count')?`센 면: 밑면 <b class="opl-big">${n0}</b>개 · 옆면 <b class="opl-big">${n1}</b>개`:
      b>=4?'겉넓이 = 밑넓이 16 + 옆넓이(4 × 5 ÷ 2 = 10) × 4 = <b class="opl-big">56 cm²</b>':`밑면 <b class="opl-big">1개</b>(정사각형) + 옆면 <b class="opl-big">4개</b>(삼각형)`;
  };
  const live=()=>b===1&&!ctl.isDone('open');
  O.plPointer(F.svg,live,p=>{const o=p.y-(cy+h),c=Math.max(-1,Math.min(1,-o/(SL*k)));let nt=(Math.acos(c)-B)/(Math.PI-B);nt=Math.max(0,Math.min(1,nt));if(nt>0.85)nt=1;if(Math.abs(nt-t)>0.004){t=nt;moved=true;draw()}},()=>{if(!moved)return;moved=false;
    if(b===1&&!ctl.isDone('open')){if(t>=1){ctl.log('open',true);ctl.done('open');O.plSetGoal(F,'');O.plTouch(F.svg,false);F.msg.innerHTML=O.PL_MSG('ok','다 펼쳤어요! 이게 정사각뿔의 <b>전개도</b>예요.')}else{ctl.log('open',false,'short');F.msg.innerHTML=O.PL_MSG('bad','💡 아직 덜 펼쳐졌어요. 빨간 점을 아래로 더 끌어 바닥에 납작하게 펼쳐요.')}}});
  F.svg.addEventListener('click',e=>{const f=e.target.closest('[data-f]');if(!f||b!==2||ctl.isDone('count'))return;e.stopPropagation();hit.add(f.dataset.f);draw();
    if(hit.size>=5){ctl.log('count',true);ctl.done('count');O.plSetGoal(F,'');F.msg.innerHTML=O.PL_MSG('ok','면은 모두 5개! <b>밑면 1개</b>와 옆면 삼각형 <b>4개</b>예요.')}});
  return{beat(nb){b=nb;if(b===0){t=0;hit.clear()}if(b>=2)t=1;
    O.plTouch(F.svg,live());O.plSetGoal(F,live()?'🎯 빨간 점을 아래로 끌어 옆면을 <b>바닥까지</b> 펼쳐 보세요':b===2&&!ctl.isDone('count')?'🎯 면을 하나씩 눌러 <b>모든 면</b>을 세어 보세요':'');
    if(b===0)F.msg.innerHTML='';draw()}};
}

/* [T72] conearea 장면 ② 밑면을 n각형으로 바꾸면 옆면 삼각형은 몇 개? (펼친 전개도) */
function playPyrN(slot,ctl){
  const O=window.HG_OPL;if(!O){slot.innerHTML='';return{}}
  const k=14,SD=3,SL=4,cx=160,cy=116,NM={3:'삼각뿔',4:'사각뿔',5:'오각뿔',6:'육각뿔'};
  const F=O.plFrame(slot,svgB(320,240,`<rect width="320" height="240" fill="#fff" fill-opacity="0"/><g class="opl-pq"></g>`,'n각뿔 전개도'));
  const g=F.svg.querySelector('.opl-pq'),bar=oplBar(slot);let n=4,b=0;const seen=new Set([4]);
  const draw=()=>{const R=SD/(2*Math.sin(Math.PI/n))*k,ap=SD/(2*Math.tan(Math.PI/n))*k,P=[];
    for(let i=0;i<n;i++){const a=-Math.PI/2+Math.PI/n+2*Math.PI*i/n;P.push([cx+R*Math.cos(a),cy+R*Math.sin(a)])}
    let h='';for(let i=0;i<n;i++){const p1=P[i],p2=P[(i+1)%n],mx=(p1[0]+p2[0])/2,my=(p1[1]+p2[1])/2,ux=(mx-cx)/ap,uy=(my-cy)/ap,ax=mx+ux*SL*k,ay=my+uy*SL*k;
      h+=`<polygon points="${r1(p1[0])},${r1(p1[1])} ${r1(p2[0])},${r1(p2[1])} ${r1(ax)},${r1(ay)}" fill="${HLs}" stroke="${HL}" stroke-width="2"/>`+tx(r1(mx+ux*SL*k*0.4),r1(my+uy*SL*k*0.4+4),String(i+1),HL,12,true)}
    h+=`<polygon points="${P.map(q=>r1(q[0])+','+r1(q[1])).join(' ')}" fill="${BLs}" stroke="${BL}" stroke-width="2.2"/>`+tx(cx,cy+4,'밑면',BL,12,true);
    g.innerHTML=h;bar.innerHTML=b>=1?[3,4,5,6].map(q=>oplBtn('n'+q,NM[q],q===n)).join(''):'';
    F.read.innerHTML=`${NM[n]}: 밑면 <b class="opl-big">1개</b> + 옆면 삼각형 <b class="opl-big">${n}개</b>`+(b>=2?` <small>(밑면의 변 ${n}개)</small>`:'')};
  bar.addEventListener('pointerdown',e=>e.stopPropagation());
  bar.addEventListener('click',e=>{const t=e.target.closest('[data-k]');if(!t)return;e.stopPropagation();n=+t.dataset.k.slice(1);seen.add(n);draw();
    if(b===1&&!ctl.isDone('kinds')&&seen.size>=3){ctl.log('kinds',true);ctl.done('kinds');O.plSetGoal(F,'');F.msg.innerHTML=O.PL_MSG('ok','밑면을 바꿀 때마다 옆면 수가 어떻게 바뀌었나요?')}});
  return{beat(nb){b=nb;O.plSetGoal(F,b===1&&!ctl.isDone('kinds')?'🎯 아래 버튼으로 밑면을 <b>세 가지</b>로 바꿔 보세요':'');if(b===0)F.msg.innerHTML='';draw()}};
}

/* [T73] volume 장면 ③ 원판(밑넓이 9π, 두께 1 cm)을 쌓아 원기둥 만들기 → 🎯 부피 → 구멍 뚫기(도넛 밑넓이 × 높이) */
function playDisc(slot,ctl){
  const O=window.HG_OPL;if(!O){slot.innerHTML='';return{}}
  const cx=160,by=206,RX=66,RY=18,IX=22,IY=6,LH=24;
  const F=O.plFrame(slot,svgB(320,240,`<rect width="320" height="240" fill="#fff" fill-opacity="0"/><g class="opl-dk"></g>`,'원판을 쌓아 원기둥 만들기'));
  const g=F.svg.querySelector('.opl-dk'),bar=oplBar(slot);
  let h=1,b=0,goal=4,hole=false;const seen=new Set([1]),POOL=[3,4,5];
  const draw=()=>{let s='';const top=by-h*LH;
    s+=`<path d="M${cx-RX} ${top} L${cx-RX} ${by} A ${RX} ${RY} 0 0 0 ${cx+RX} ${by} L${cx+RX} ${top}" fill="${BLs}" stroke="${INK}" stroke-width="2"/>`;
    for(let i=1;i<h;i++)s+=`<path d="M${cx-RX} ${by-i*LH} A ${RX} ${RY} 0 0 0 ${cx+RX} ${by-i*LH}" fill="none" stroke="${BL}" stroke-width="1.2" stroke-dasharray="4 3"/>`;
    s+=`<ellipse cx="${cx}" cy="${top}" rx="${RX}" ry="${RY}" fill="${b>=1&&b<3?'#fff3e0':'#dfe8f6'}" stroke="${b>=1&&b<3?HL:INK}" stroke-width="2"/>`;
    if(hole)s+=`<ellipse cx="${cx}" cy="${top}" rx="${IX}" ry="${IY}" fill="#fff" stroke="${INK}" stroke-width="1.8"/><path d="M${cx-IX} ${top} L${cx-IX} ${r1(top+Math.min(h*LH,40))}" stroke="${GY}" stroke-width="1.2" stroke-dasharray="3 3"/><path d="M${cx+IX} ${top} L${cx+IX} ${r1(top+Math.min(h*LH,40))}" stroke="${GY}" stroke-width="1.2" stroke-dasharray="3 3"/>`;
    s+=`<line x1="${cx}" y1="${top}" x2="${cx+RX}" y2="${top}" stroke="${INK}" stroke-width="1.2"/>`+tx(cx+RX/2,top-6,'3 cm',INK,11,true)+tx(cx+RX+26,r1((top+by)/2+4),h+' cm',BL,12,true);
    g.innerHTML=s;
    bar.innerHTML=(b>=1?oplBtn('up','▲ 한 장 더')+oplBtn('dn','▼ 한 장 빼기'):'')+(b>=4?oplBtn('hole',hole?'구멍 메우기':'🕳 구멍 뚫기',hole):'');
    const base=hole?8:9;
    F.read.innerHTML=b===0?'원판 1장: 밑넓이 3 × 3 × π = <b class="opl-big">9π cm²</b>, 두께 1 cm → 부피 9π cm³':
      hole?`밑넓이 (9π − π) = <b class="opl-big">8π</b> × 높이 ${h} = <b class="opl-big">${8*h}π cm³</b>`:`원판 <b class="opl-big">${h}장</b> → 부피 9π × ${h} = <b class="opl-big">${9*h}π cm³</b>`+(b>=3?' = (밑넓이) × (높이)':'');
    void base};
  bar.addEventListener('pointerdown',e=>e.stopPropagation());
  bar.addEventListener('click',e=>{const t=e.target.closest('[data-k]');if(!t)return;e.stopPropagation();const kk=t.dataset.k;
    if(kk==='hole'){hole=!hole;draw();if(hole&&b===4&&!ctl.isDone('hole')){ctl.log('hole',true);ctl.done('hole');O.plSetGoal(F,'');F.msg.innerHTML=O.PL_MSG('ok','구멍만큼 밑넓이가 줄었어요. <b>도넛 밑넓이 × 높이</b>!')}return}
    h=Math.max(1,Math.min(6,h+(kk==='up'?1:-1)));draw();
    if(b===1&&!ctl.isDone('free')){seen.add(h);if(seen.size>=3){ctl.log('free',true);ctl.done('free');O.plSetGoal(F,'');F.msg.innerHTML=O.PL_MSG('ok','한 장 쌓을 때마다 <b>9π씩</b> 늘었지요?')}}
    if(b===2&&!ctl.isDone('vol')){if(h===goal){ctl.log('vol',true);ctl.done('vol');O.plSetGoal(F,'');F.msg.innerHTML=O.PL_MSG('ok',`맞아요! ${goal*9}π ÷ 9π = ${goal}, 높이 <b>${goal} cm</b>예요.`)}
      else if(h>goal){ctl.log('vol',false,'over');F.msg.innerHTML=O.PL_MSG('bad',`💡 지금 ${9*h}π라 너무 많아요. 한 장에 9π씩이니 몇 장이면 될까요?`)}else F.msg.innerHTML=''}});
  return{beat(nb){b=nb;if(b===0){h=1;hole=false}if(b===2&&!ctl.isDone('vol')){h=1;goal=POOL[Math.floor(Math.random()*POOL.length)]}if(b===3)hole=false;
    O.plSetGoal(F,b===1&&!ctl.isDone('free')?'🎯 ▲ ▼ 버튼으로 원판을 쌓았다 뺐다 해 보세요':b===2&&!ctl.isDone('vol')?`🎯 부피가 <b>${goal*9}π cm³</b>가 되게 쌓아 보세요`:b===4&&!ctl.isDone('hole')?'🎯 🕳 버튼으로 가운데에 반지름 1 cm 구멍을 뚫어 보세요':'');
    if(b===0||b===3)F.msg.innerHTML='';draw()}};
}

/* [T73] cone 장면 ② 부피에 쓰는 높이 고르기(모선 ✕) → 원뿔을 평행하게 잘라 뿔대 = 큰 원뿔 − 작은 원뿔 */
function playFrust(slot,ctl){
  const O=window.HG_OPL;if(!O){slot.innerHTML='';return{}}
  const k=18,R=6,H=8,ax=130,ay=34,by=ay+H*k;
  const F=O.plFrame(slot,svgB(320,240,`<rect width="320" height="240" fill="#fff" fill-opacity="0"/><g class="opl-fc"></g>`,'원뿔 높이와 뿔대'));
  const g=F.svg.querySelector('.opl-fc');let b=0,hs=0,moved=false,picked='';
  const draw=()=>{let s='';const pick=b===1&&!ctl.isDone('h');
    const rs=R*hs/H,cy=ay+hs*k;
    if(hs>0&&b>=3){s+=`<path d="M${ax} ${ay} L${r1(ax-rs*k)} ${r1(cy)} L${r1(ax+rs*k)} ${r1(cy)} Z" fill="#f2f2f2" stroke="${GY}" stroke-width="1.6"/>`;
      s+=`<path d="M${r1(ax-rs*k)} ${r1(cy)} L${ax-R*k} ${by} A ${R*k} 20 0 0 0 ${ax+R*k} ${by} L${r1(ax+rs*k)} ${r1(cy)} Z" fill="${HLs}" stroke="${HL}" stroke-width="2"/><ellipse cx="${ax}" cy="${r1(cy)}" rx="${r1(rs*k)}" ry="${r1(20*rs/R)}" fill="#fde3c4" stroke="${HL}" stroke-width="1.8"/>`}
    else s+=`<path d="M${ax} ${ay} L${ax-R*k} ${by} A ${R*k} 20 0 0 0 ${ax+R*k} ${by} Z" fill="${BLs}" stroke="${INK}" stroke-width="2"/>`;
    s+=`<ellipse cx="${ax}" cy="${by}" rx="${R*k}" ry="20" fill="none" stroke="${INK}" stroke-width="1.6" stroke-dasharray="${hs>0&&b>=3?'':'0'}"/>`;
    const hOn=picked==='h'||b>=2,sOn=picked==='s';
    s+=`<line x1="${ax}" y1="${ay}" x2="${ax}" y2="${by}" stroke="${hOn?HL:GY}" stroke-width="${pick?8:hOn?3:2}" stroke-dasharray="${hOn?'':'5 4'}" data-seg="h" style="${pick?'cursor:pointer':''}" stroke-opacity="${pick?0.55:1}"/>`;
    s+=`<line x1="${ax}" y1="${ay}" x2="${ax+R*k}" y2="${by}" stroke="${sOn?RD:INK}" stroke-width="${pick?8:2}" data-seg="s" style="${pick?'cursor:pointer':''}" stroke-opacity="${pick?0.35:1}"/>`;
    if(pick)s+=`<line x1="${ax}" y1="${ay}" x2="${ax}" y2="${by}" stroke="${GY}" stroke-width="2" stroke-dasharray="5 4" pointer-events="none"/><line x1="${ax}" y1="${ay}" x2="${ax+R*k}" y2="${by}" stroke="${INK}" stroke-width="2" pointer-events="none"/>`;
    s+=`<line x1="${ax}" y1="${by}" x2="${ax+R*k}" y2="${by}" stroke="${INK}" stroke-width="1.3"/>`+tx(ax+R*k/2,by+16,'6 cm',INK,11.5,true)+tx(ax-14,r1((ay+by)/2+28),'8 cm',hOn?HL:GY,12,true)+tx(r1(ax+R*k*0.7+18),r1(ay+H*k*0.7),'10 cm',sOn?RD:INK,12,true);
    if(b>=3)s+=`<line x1="10" y1="${r1(cy)}" x2="300" y2="${r1(cy)}" stroke="${RD}" stroke-width="${b===3&&!ctl.isDone('cut')?3:2}"/><circle cx="292" cy="${r1(cy)}" r="${b===3&&!ctl.isDone('cut')?10:6}" fill="${RD}"/>`;
    g.innerHTML=s;
    const vs=rs*rs*hs/3;
    F.read.innerHTML=b<=1?'밑면의 반지름 6 cm · 선분 두 개: 8 cm, 10 cm':
      b===2?'큰 원뿔 부피 = 36π × <b class="opl-big">8</b> ÷ 3 = <b class="opl-big">96π cm³</b>':
      hs<=0?'큰 원뿔 96π cm³ · 빨간 칼을 끌어 잘라 보세요':`위 작은 원뿔: 높이 <b>${hs}</b> cm, 반지름 <b>${r1(rs)}</b> cm → <b class="opl-big">${r1(vs)}π</b> · 뿔대 = 96π − ${r1(vs)}π = <b class="opl-big">${r1(96-vs)}π cm³</b>`};
  F.svg.addEventListener('click',e=>{const sg=e.target.closest('[data-seg]');if(!sg||b!==1||ctl.isDone('h'))return;e.stopPropagation();picked=sg.dataset.seg;
    if(picked==='h'){ctl.log('h',true);ctl.done('h');O.plSetGoal(F,'');F.msg.innerHTML=O.PL_MSG('ok','맞아요! 꼭짓점에서 밑면에 <b>수직</b>으로 내린 8 cm가 높이예요.')}
    else{ctl.log('h',false,'slant');F.msg.innerHTML=O.PL_MSG('bad','💡 그건 비스듬한 <b>모선</b>이에요. 꼭짓점에서 밑면에 수직으로 내린 선을 찾아요.')}draw()});
  const live=()=>b===3&&!ctl.isDone('cut');
  O.plPointer(F.svg,live,p=>{const v=Math.max(1,Math.min(7,Math.round((p.y-ay)/k)));if(v!==hs){hs=v;moved=true;draw()}},()=>{if(!moved)return;moved=false;
    if(b===3&&!ctl.isDone('cut')){if(hs===4){ctl.log('cut',true);ctl.done('cut');O.plSetGoal(F,'');O.plTouch(F.svg,false);F.msg.innerHTML=O.PL_MSG('ok','딱 높이 4 cm! 작은 원뿔은 반지름 3 cm, 높이 4 cm예요.')}
      else{ctl.log('cut',false,hs<4?'high':'low');F.msg.innerHTML=O.PL_MSG('bad',`💡 지금 작은 원뿔의 높이는 ${hs} cm예요. 꼭짓점에서 4칸(4 cm) 내려온 곳을 찾아요.`)}}});
  return{beat(nb){b=nb;if(b<=2){hs=0}if(b===3&&!ctl.isDone('cut'))hs=2;if(b>=4)hs=4;if(b>=2&&!picked)picked='h';
    O.plTouch(F.svg,live());O.plSetGoal(F,b===1&&!ctl.isDone('h')?'🎯 부피에 쓰는 <b>높이</b>는 어느 선일까요? 선을 눌러 보세요':live()?'🎯 빨간 칼을 끌어 위의 작은 원뿔이 <b>높이 4 cm</b>가 되게 잘라 보세요':'');
    if(b===0){picked='';F.msg.innerHTML=''}draw()}};
}

HG_TRACKS.register('poly',{
  kind:'concept',
  owlScenes:[
    /* [T32] 박자마다 말이 가리키는 부분만 칠하고 깜빡여요(부엉 쌤 기본 원리). */
    {lv:1,cap:'장면 ① 다각형 면으로만 = 다면체',svg:figPolyDuo,beats:[
      {say:'상자를 보세요. 면이 모두 <span class="kw">다각형</span>(사각형)이에요.',hl:['A',null]},
      {say:'이렇게 <span class="kw">다각형인 면으로만</span> 둘러싸인 입체도형이 <b>다면체</b>예요!',hl:['all',null]},
      {say:'캔(원기둥)의 옆면은 <span class="warn">굽은 면(곡면)</span>이에요.',hl:[null,'side']},
      {say:'굽은 면이 <b>하나라도</b> 있으면 다면체가 아니에요. 공(구)도 마찬가지예요.',hl:[null,'side']}
    ]},
    {lv:1,cap:'장면 ② 각뿔대 = 밑면에 평행하게 싹둑',svg:()=>figFrustum3D(4,null,true),beats:[
      {say:'각뿔을 <span class="kw">밑면에 평행한 평면</span>으로 싹둑 잘라요. 잘린 자리가 위 밑면이 돼요.',hl:'one'},
      {say:'뾰족한 쪽을 떼어 내고 남은 아래쪽 입체가 <b>각뿔대</b>예요!',hl:'A'},
      {say:'위아래 두 밑면은 평행하지만 <span class="warn">크기가 달라요</span>.',hl:baseEdgesHL},
      {say:'옆면은 모두 <span class="num">사다리꼴</span>이에요.',hl:'side'}
    ]},
    /* [T31] 선생님 의견: 지금 무엇을 세는지 보이게 박자마다 그 부분만 주황으로 깜빡이고, 센 곳은 파랑으로 남겨요. */
    {lv:1,cap:'장면 ③ 층 건물로 세기 (1층·2층·층사이)',exp:'happy',svg:figPolyFloors,beats:[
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
          {tag:'1단계 · 자른 단면 확인',q:'한 꼭짓점을 평면으로 자르면 단면(삼각형)이 새로 몇 개 생기나요?',type:'num',ans:1,suffix:'개',hint:'자른 자리에 삼각형 면 1개가 새로 생겨요.'},
          {tag:'2단계 · 전체 개수 세기',q:`직육면체(면6, 모12, 꼭8)에서 한 꼭짓점이 잘려 삼각형 모서리 3개·꼭짓점 3개(기존 1개→3개, 즉 +2)가 됐어요. ${josaAsk} 모두 몇 개인가요?`,type:'num',ans,suffix:'개',hint:'면 6+1=7, 모서리 12+3=15, 꼭짓점 8−1+3=10',ok:`${josaAsk} ${ans}개예요!`}
        ]};
    }
  },
  t3PracticeCids:['C1','C2']
});

/* ── 2차시 regular ── */
HG_TRACKS.register('regular',{
  kind:'concept',
  owlScenes:[
    /* [T42] 선생님 요청: 🌱 A에서 비교한 사례 그대로 부엉 쌤이 설명해요. 장면 ①은 박자마다 그림이 바뀌어요(박자 fig).
       ① 정육면체 vs 직육면체 → 정육면체 vs 육각기둥(면이 모두 정다각형이어도 합동이 아니면 ✕) → 조건 ①
       ② 정팔면체 vs 삼각쌍뿔: 꼭짓점 하나에 모인 면을 세어요 → 조건 ② */
    {lv:1,cap:'장면 ① 조건 하나 · 면을 비교해요',svg:()=>({items:[regMesh(SOLIDS.cube.mk(),'A','정육면체'),regMesh(cuboid(),'A','직육면체')]}),beats:[
      {say:'<b>정육면체</b>와 <b>직육면체</b>를 비교해 봐요. 둘 다 면이 6개이고, 꼭짓점마다 면이 3개씩 모여요.',hl:['A','A']},
      {say:'정육면체의 면은 모두 <span class="kw">정사각형</span>이에요. 크기도 모양도 똑같아요. 이걸 <b>합동</b>이라고 해요.',hl:[regFaceHL,null]},
      {say:'직육면체의 면은 <span class="warn">직사각형</span>이에요. 네 변의 길이가 같지 않아서 정다각형이 아니에요. 색이 다른 면은 모양도 달라요.',hl:[regFaceHL,regFaceHL]},
      {fig:()=>({items:[regMesh(SOLIDS.cube.mk(),regFaceHL,'정육면체'),regMesh(hexPrismEq(),'A','육각기둥')]}),say:'이번엔 <b>육각기둥</b>! 면이 <span class="kw">정육각형</span>과 <span class="kw">정사각형</span>이라 모두 정다각형이에요.',hl:[null,'A']},
      {say:'그런데 모양이 <span class="warn">두 가지</span>예요. 모든 면이 합동이 아니라서 정다면체가 아니에요.',hl:[regFaceHL,regFaceHL]},
      {say:'조건 ① 모든 면이 <span class="kw">합동인 정다각형</span>이어야 해요!',hl:[regFaceHL,null]}
    ]},
    {lv:1,cap:'장면 ② 조건 둘 · 꼭짓점에 모인 면을 세어요',svg:()=>({items:[regMesh(SOLIDS.oct.mk(),'A','정팔면체'),regMesh(bipM(bipyramid()),'A','삼각쌍뿔')]}),beats:[
      {say:'<b>정팔면체</b>와 <b>삼각쌍뿔</b>은 면이 모두 똑같은 <span class="kw">정삼각형</span>이에요. 조건 ①은 둘 다 맞아요.',hl:['A','A']},
      {say:'정팔면체 꼭대기 꼭짓점에 모인 면을 세어 봐요. 하나, 둘, 셋, 넷! <span class="num">4개</span>예요.',hl:['V:4',null]},
      {say:'정팔면체는 <b>어느 꼭짓점이든</b> 4개씩 모여요. 같은 색 점 = 모인 면의 수가 같은 꼭짓점이에요.',hl:[regVertHL,null]},
      {say:'삼각쌍뿔 꼭대기 꼭짓점에는 면이 <span class="num">3개</span> 모여요.',hl:[null,'V:3']},
      {say:'그런데 옆 꼭짓점에는 <span class="num">4개</span>가 모여요. 3개인 곳과 4개인 곳이 <span class="warn">섞여 있어요</span>!',hl:[null,regFanHL(4)]},
      {say:'조건 ② 각 꼭짓점에 <span class="kw">모인 면의 수가 같아야</span> 해요. 두 조건을 모두 지켜야 정다면체예요!',hl:[regVertHL,regVertHL]}
    ],
      ask:{q:'모든 면이 합동인 정삼각형이지만, 꼭짓점마다 모인 면이 3개·4개로 다른 삼각쌍뿔은 정다면체일까요?',choices:['아니요 · 꼭짓점마다 모인 면의 수가 달라요','아니요 · 면이 합동이 아니에요','네 · 면이 모두 정삼각형이에요','네 · 꼭짓점이 5개뿐이에요'],ans:'아니요 · 꼭짓점마다 모인 면의 수가 달라요',hint:'두 번째 조건 "각 꼭짓점에 모인 면의 개수가 같다"를 확인해요!',ok:'맞아요! 두 조건 중 하나라도 어기면 정다면체가 아니에요.'}},
    /* [T42] 선생님 수업 방식: 겹쳐 세기(÷2) 대신 층으로 세요. */
    {lv:1,cap:'장면 ③ 층 건물로 세기',exp:'happy',svg:()=>({items:[regMesh(SOLIDS.oct.mk(),'Fv','정팔면체'),regMesh(SOLIDS.ico.mk(),'Fv','정이십면체')]}),beats:[
      {say:'정다면체도 <span class="kw">층 건물</span>처럼 세어요. 같은 높이에 있는 꼭짓점끼리 한 층이에요.',hl:['Fv','Fv']},
      {say:'정팔면체 <b>꼭짓점</b>은 위에서부터 1 + 4 + 1 = <span class="num">6개</span>예요.',hl:['Fv',null]},
      {say:'정이십면체 꼭짓점은 1 + 5 + 5 + 1 = <span class="num">12개</span>예요.',hl:[null,'Fv']},
      {say:'<b>모서리</b>도 층으로! <span class="kw">층 사이</span>와 <span class="kw">층 둘레</span>를 차례로 세어요. 정팔면체는 4 + 4 + 4 = <span class="num">12개</span>.',hl:['Fe',null]},
      {say:'정이십면체는 5 + 5 + 10 + 5 + 5 = <span class="num">30개</span>예요. 빠뜨리지 않게 위층부터 차례로!',hl:[null,'Fe']},
      {say:'<b>면</b>은 이름에 있어요! 정<b>팔</b>면체는 8개, 정<b>이십</b>면체는 20개예요.',hl:['A','A']}
    ]},
    {lv:2,cap:'장면 ④ 왜 5가지뿐일까? (각의 합 < 360°)',say:'정육각형 3개를 모으면 <span class="warn">120° × 3 = 360°</span>라 평평하게 깔려요! 틈이 남아 접어 올리려면 각의 합이 <span class="num">360°보다 작아야</span> 해요.',svg:()=>figRegFan(6,3,false,false),
      ask:{q:'정삼각형 6개를 한 꼭짓점에 모으면 각의 합이 60° × 6 = 360°예요. 정다면체를 만들 수 있을까요?',choices:['만들 수 없어요 · 평평하게 깔려요','만들 수 있어요 · 정이십면체가 돼요','만들 수 있어요 · 정육면체가 돼요','만들 수 없어요 · 정삼각형은 안 돼요'],ans:'만들 수 없어요 · 평평하게 깔려요',hint:'360°가 되면 틈이 없어서 접어 올릴 수 없어요.',ok:'맞아요! 각의 합이 360°보다 작아야 입체가 돼요.'}},

  ],
  owlSummary:['두 조건: ① 모든 면 합동 정다각형 ② 각 꼭짓점에 모인 면의 수 같음','한 꼭짓점 각의 합 < 360° → 5종류(정4, 정6, 정8, 정12, 정20면체)뿐!','층으로 세기: 꼭짓점 = 층마다 더하기 · 모서리 = 층 사이 + 층 둘레 · 면 = 이름의 수'],
  schemaQs:[
    {id:'rq1',q:'직육면체는 모든 꼭짓점에 면이 3개씩 모이지만 정다면체가 아니에요. 왜일까요?',fig:()=>({mesh:cuboid(),hl:'A',yaw:-0.5,pitch:0.36}),choices:['모든 면이 정다각형이 아니라서','각의 합이 360°보다 작아서'],ans:'모든 면이 정다각형이 아니라서',hint:'직사각형은 네 변의 길이가 같지 않아요.',why:'아니에요! 조건 ①(모든 면이 합동인 정다각형)을 어겼어요.'},
    {id:'rq2',q:'정육각형 3개를 한 꼭짓점에 모으면 각의 합이 360°예요. 정다면체를 만들 수 있을까요?',fig:()=>figRegFan(6,3,false,true),choices:['만들 수 없어요','만들 수 있어요'],ans:'만들 수 없어요',hint:'360°면 바닥에 평평하게 깔려 입체로 접어 올릴 수 없어요.',why:'아니에요! 360°보다 작아야 틈을 접어 입체가 돼요.'},
    {id:'rq3',q:'정삼각형 4개를 한 꼭짓점에 모으면 각의 합이 240°(< 360°)예요. 어떤 정다면체가 되나요?',fig:()=>figRegFan(3,4,true,true),choices:['정팔면체','정사면체','정육면체'],ans:'정팔면체',hint:'정삼각형 3개→정사면체, 4개→정팔면체, 5개→정이십면체!',why:'맞아요! 한 꼭짓점에 정삼각형 4개가 모이면 정팔면체예요.'}
  ],
  /* [T41] 첫걸음 A = 비교하며 정다면체의 두 조건 찾기(스키마 만들기). 360° 문항(rq2·rq3)은 🌿 몫이라 🌱에서 빼요. */
  schemaRapid:{n:10,kinds:10,tab:'A. 정다면체의 조건 찾기',title:'정다면체는 무엇이 다를까?',choices:REG_APPLY,check:[5,6,7],
    order:rnd=>{const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
      return[...sh([0,1]),...sh([2,3]),4,...sh([5,6,7,8,9])]},
    make:regularRapid},
  t1Check:[
    {id:'t1rq1',kind:'rq1',q:'직육면체는 모든 꼭짓점에 면이 3개씩 모이지만 정다면체가 아니에요. 왜일까요?',fig:()=>({mesh:cuboid(),hl:'A',yaw:-0.5,pitch:0.36}),choices:['모든 면이 합동인 정다각형이 아니라서','꼭짓점마다 모인 면의 수가 달라서'],ans:'모든 면이 합동인 정다각형이 아니라서',hint:'직사각형은 네 변의 길이가 같지 않아요.',why:'맞아요! 조건 ①(모든 면이 합동인 정다각형)을 어겼어요.'}
  ],
  firstGuide:[
    /* [T44] 3단계: 108°×3(🌿 몫) 대신 면을 층으로 세어 이름(면의 수)을 확인해요. */
    {id:'rfg1',tyNo:2,title:'유형 2 · 조건으로 정다면체 이름 찾기',problem:'모든 면이 합동인 <b>정오각형</b>이고, 한 꼭짓점에 모인 면이 <b>3개</b>인 정다면체를 찾으시오.',fig:hl=>({mesh:SOLIDS.dod.mk(),hl:(hl&&hl.length)?hl:'A',yaw:-0.45,pitch:0.35}),
      wantChips:['정다면체 이름','모서리 길이','겉넓이'],wantAns:'정다면체 이름',wantHl:['Ff'],
      givenChips:[{k:'a',t:'면=정오각형',ok:true,hl:'A'},{k:'b',t:'한 꼭짓점에 면 3개',ok:true,hl:'A'},{k:'t',t:'각뿔대',ok:false}],
      teacherEq:'면을 층으로 세면 1(지붕) + 5(위쪽 벽) + 5(아래쪽 벽) + 1(바닥)<br>→ 면이 몇 개인지가 곧 이름이에요(정 ○ 면체)',
      pairQ:'식의 <b>5</b>는 어디서 왔나요? (같은 색 면을 세어 보세요)',
      pairChoices:['한 꼭짓점에 면이 3개씩 모여서','지붕 정오각형의 변마다 벽 면이 하나씩 붙어서','정오각형의 꼭짓점 5개를 센 것이라서','층이 5개라서'],
      pairAns:'지붕 정오각형의 변마다 벽 면이 하나씩 붙어서',
      calcPrompt:'1 + 5 + 5 + 1 = ? (면의 개수)',calcAns:12,calcTopic:'facts',calcExplain:'면이 12개이므로 이름은 <b>정십이면체</b>예요.'},
    /* [T42] 선생님 수업 방식대로 층으로 세요(겹쳐 세기 ÷2 대신). */
    {id:'rfg2',tyNo:3,title:'유형 3 · 층으로 모서리 세기',problem:'<b>정팔면체</b>의 모서리 개수를 구하시오.',fig:hl=>({mesh:SOLIDS.oct.mk(),hl:(hl&&hl.length)?hl:'Fe',yaw:-0.5,pitch:0.35,pad:0.38}),
      wantChips:['모서리 개수','꼭짓점 개수','면의 개수'],wantAns:'모서리 개수',wantHl:['E'],
      givenChips:[{k:'a',t:'층 1 + 4 + 1 (가운데 층 꼭짓점 4개)',ok:true,hl:'Fv'},{k:'b',t:'위 층 사이 · 가운데 둘레 · 아래 층 사이',ok:true,hl:'Fe'},{k:'t',t:'면 8개',ok:false}],
      teacherEq:'4(위 층 사이) + 4(가운데 둘레) + 4(아래 층 사이) = 4 × 3',pairQ:'왜 4에 <b>3</b>을 곱했나요?',pairChoices:['위 층 사이, 가운데 둘레, 아래 층 사이 3곳에 4개씩 있어서','면이 3개씩 모여서'],pairAns:'위 층 사이, 가운데 둘레, 아래 층 사이 3곳에 4개씩 있어서',
      calcPrompt:'4 × 3 = ? (개)',calcAns:12,calcTopic:'facts',calcExplain:'4 × 3 = <b>12개</b>예요.'},
    {id:'rfg3',tyNo:4,title:'유형 4 · 한 꼭짓점에 모을 수 있을까?',problem:'정삼각형 <b>5개</b>를 한 꼭짓점에 모을 때 각의 합을 구하고 입체가 되는지 확인하시오.',fig:()=>figRegFan(3,5,true,true),
      wantChips:['모인 각의 합 (°)','둘레 길이','면의 수'],wantAns:'모인 각의 합 (°)',wantHl:[],
      givenChips:[{k:'a',t:'정삼각형 한 내각 60°',ok:true},{k:'b',t:'5개 모임',ok:true},{k:'t',t:'정사각형 90°',ok:false}],
      teacherEq:'60° × 5 = 300° < 360° → 정이십면체',pairQ:'각의 합이 얼마보다 작아야 입체가 되나요?',pairChoices:['360°','180°'],pairAns:'360°',
      calcPrompt:'60 × 5 = ? (°)',calcAns:300,calcTopic:'facts',calcExplain:'300° < 360°이므로 <b>정이십면체</b>가 돼요.'}
  ],
  stratRows:[
    ['정다면체 판별','두 조건 모두 ○','① 합동 정다각형 ② 꼭짓점마다 모인 면 개수 같음'],
    ['모서리·꼭짓점 계산','층으로 세기','꼭짓점 = 층마다 더하기 / 모서리 = 층 사이 + 층 둘레'],
    ['왜 5가지만?','각의 합 < 360°','삼(3·4·5개), 사(3개), 오(3개) 딱 5개뿐']
  ],
  worked:{
    1:{no:1,nm:'정다면체인지 가려내기',prob:'다면체가 정다면체인지 두 조건으로 확인하기',fig:()=>({items:[{mesh:SOLIDS.cube.mk(),hl:'A',cap:'정육면체 ○'},{mesh:bipyramid(),hl:'V:3',cap:'삼각쌍뿔 ✕'}]}),steps:[{t:'① 면 모양 확인',hl:[],body:'모든 면이 똑같은(합동인) 정다각형인가?'},{t:'② 꼭짓점 확인',hl:[],body:'모든 꼭짓점에 모인 면의 개수가 같은가?'},{t:'③ 판정',hl:[],body:'둘 다 예일 때만 정다면체!'}],pitfall:'⚠️ 삼각쌍뿔처럼 ①은 맞지만 ②가 틀린 함정 조심!'},
    2:{no:2,nm:'이름 찾기',prob:'면의 모양과 모인 면의 개수로 정다면체 찾기',fig:()=>({mesh:SOLIDS.oct.mk(),hl:'V:4',yaw:-0.5,pitch:0.35}),steps:[{t:'① 면의 모양',hl:[],body:'정삼각형(3가지) / 정사각형(정6) / 정오각형(정12)'},{t:'② 모인 면 개수',hl:[],body:'3→사면체, 4→팔면체, 5→이십면체'},{t:'③ 이름 결정',hl:[],body:'정삼각형 + 4개 = 정팔면체'}],pitfall:'⚠️ 정팔면체(면 8)와 정육면체(모인 면 3) 헷갈리지 않기!'},
    3:{no:3,nm:'개수 구하기',prob:'정팔면체·정이십면체의 꼭짓점·모서리 개수 구하기',fig:()=>({items:[{mesh:SOLIDS.oct.mk(),hl:'Fv',cap:'정팔면체'},{mesh:SOLIDS.ico.mk(),hl:'Fv',cap:'정이십면체'}]}),steps:[{t:'① 층 나누기',hl:['Fv'],body:'같은 높이의 꼭짓점끼리 한 층 (정팔 1·4·1 / 정이십 1·5·5·1)'},{t:'② 꼭짓점은 층마다 더하기',hl:['Fv'],body:'정팔면체 1+4+1 = 6개, 정이십면체 1+5+5+1 = 12개'},{t:'③ 모서리는 층 사이 + 층 둘레',hl:['Fe'],body:'정팔면체 4+4+4 = 12개, 정이십면체 5+5+10+5+5 = 30개'}],pitfall:'⚠️ 위층부터 차례로! 층 사이 모서리를 빠뜨리기 쉬워요.'},
    4:{no:4,nm:'한 꼭짓점 모으기',prob:'정다각형 k개를 모아 입체 만들기',fig:()=>figRegFan(6,3,false,false),steps:[{t:'① 한 내각 확인',hl:[],body:'삼60° · 사90° · 오108° · 육120°'},{t:'② 곱해서 합 구하기',hl:[],body:'한 내각 × 개수'},{t:'③ 360°보다 작은지 비교',hl:[],body:'360° 이상이면 ✕'}],pitfall:'⚠️ 정삼각형 6개=360°, 정육각형 3개=360° 모두 불가!'},
    5:{no:5,nm:'성질 ○×',prob:'정다면체 설명 중 옳지 않은 것 고르기',fig:()=>({mesh:SOLIDS.ico.mk(),hl:'A',yaw:-0.5,pitch:0.35}),steps:[{t:'① 합동인 정다각형',hl:[],body:'"정다각형"만 쓰고 "합동" 빠뜨리면 ✕'},{t:'② 면·꼭짓점 표 대조',hl:[],body:'정팔면체 꼭짓점 6개, 정이십면체 면 정삼각형'},{t:'③ 옳지 않은 문장 고르기',hl:[],body:'하나씩 ○× 표시'}],pitfall:'⚠️ 정십이면체와 정이십면체는 모서리가 똑같이 30개예요 ○!'}
  },
  compoundList:[
    {id:'C1',nm:'복합 ① · 조건으로 정다면체 찾고 모서리·꼭짓점 구하기',sub:'조건(면+모인 면)으로 도형을 먼저 찾고 공식 계산'},
    {id:'C2',nm:'복합 ② · 정팔면체 전개도 접어 평행한 면·꼭짓점 찾기',sub:'삼각형 8개 전개도 머릿속에 접어 마주 보는 면 찾기'}
  ],
  genCompound:{
    C1:seed=>{
      const r=(seed*1664525+1013904223)>>>0;
      const list=[{face:'정삼각형',deg:4,nm:'정팔면체',F:8,n:3,E:12,V:6,fl:'4 + 4 + 4'},{face:'정오각형',deg:3,nm:'정십이면체',F:12,n:5,E:30,V:20,fl:'5 + 5 + 10 + 5 + 5'},{face:'정삼각형',deg:5,nm:'정이십면체',F:20,n:3,E:30,V:12,fl:'5 + 5 + 10 + 5 + 5'}];
      const R=list[r%list.length];
      return{id:'C1',combo:[2,3],comboWhy:'① 조건으로 정다면체 이름을 찾고(유형 2) → ② 층으로 모서리 세기(유형 3)',ptype:'regular:c1',
        title:`모든 면이 합동인 <b>${R.face}</b>이고 한 꼭짓점에 모인 면이 <b>${R.deg}개</b>인 정다면체의 <b>모서리</b> 개수를 구하시오.`,
        fig:{svg:()=>figRegFan(R.n,R.deg,true,true)},finalQ:'모서리는 모두 몇 개인가요?',
        steps:[
          {tag:'1단계 · 정다면체 이름',q:'조건을 만족하는 정다면체는?',type:'choice',choices:['정사면체','정육면체','정팔면체','정십이면체','정이십면체'],ans:R.nm,hint:`${R.face} + 모인 면 ${R.deg}개`},
          {tag:'2단계 · 모서리 개수 (층으로 세기)',q:`${R.nm}의 모서리를 층으로 세면? (층 사이와 층 둘레를 위층부터 차례로)`,type:'num',ans:R.E,suffix:'개',hint:`${R.fl}`,ok:`${R.nm}의 모서리는 ${R.E}개예요!`}
        ]};
    },
    C2:seed=>{
      /* [T48] 실제로 접히는 전개도 5가지 중 하나 + 접어서 계산한 마주 보는 면이 정답(예전 그림은 삼각형이 꼭짓점만 닿아 전개도가 아니었어요) */
      const r=(seed*22695477+1)>>>0,qType=r%2,D=octC2Data(seed),A=D.ask+1;
      const hint=D.row?`면 ${A}에서 한 줄로 이어진 삼각형 띠를 따라가 보세요. 사이에 면 2개를 두고 떨어진 면이 평행해요.`:`정팔면체에서 평행한 두 면은 꼭짓점을 하나도 함께 쓰지 않아요. '▶ 접는 과정 보기'로 접어 보며 찾아요.`;
      return{id:'C2',combo:[2,5],comboWhy:'① 정팔면체 모양 파악(유형 2) → ② 전개도를 접었을 때 성질 ○× 판단(유형 5)',ptype:'regular:c2',
        title:qType?`그림의 정팔면체 전개도를 접어 입체를 만들었을 때, <b>면 ${A}</b>${octJo(A,'과','와')} 평행한(마주 보는) 면을 찾으시오.`:'그림의 정팔면체 전개도를 접어 입체를 만들었을 때, 이 정팔면체의 <b>모서리 개수</b>를 구하시오.',
        fig:{svg:vis=>octNetSVG(D.ni,qType?D.ask:-1,!!vis)},finalQ:qType?`면 ${A}${octJo(A,'과','와')} 평행한 면은 몇 번 면인가요?`:'이 정팔면체의 모서리는 모두 몇 개인가요?',
        _oct:D,
        steps:[
          {tag:'1단계 · 한 꼭짓점에 모인 면',q:'정팔면체는 한 꼭짓점에 정삼각형이 몇 개씩 모이나요?',type:'num',ans:4,suffix:'개',hint:'정팔면체의 한 꼭짓점에는 4개의 면이 모여요.'},
          qType?{tag:'2단계 · 전개도 읽기',q:`전개도를 접으면 면 ${A}${octJo(A,'과','와')} 평행하게 마주 보는 면은 몇 번 면인가요?`,type:'choice',choices:D.choices,ans:`면 ${D.ans+1}`,hint,ok:`맞아요! 접으면 면 ${A}${octJo(A,'과','와')} 면 ${D.ans+1}${octJo(D.ans+1,'이','가')} 평행하게 마주 봐요. 바로 옆에 붙은 면은 평행할 수 없어요.`}
            :{tag:'2단계 · 모서리 개수',q:'정팔면체는 면이 8개예요. 모서리는 몇 개인가요?',type:'num',ans:12,suffix:'개',hint:'층으로 세면 4(위 층 사이) + 4(가운데 둘레) + 4(아래 층 사이)',ok:'정팔면체의 모서리는 12개예요!'}
        ]};
    }
  },
  t3PracticeCids:['C1','C2']
});

/* [T45] rotation 첫걸음 A 빠른 구별(선생님 요청: 회전체인 것과 아닌 것을 보여 주며 고르기).
   ① 회전체 O/X 8장(원기둥↔각기둥, 원뿔↔각뿔, 원뿔대↔각뿔대 짝 + 구 · 반원기둥 함정) → ② 평면도형을 돌리면 무엇? 3장 → ③ 정리(두 입체 비교). */
const ROT_OX=['회전체예요 (O)','회전체가 아니에요 (X)'],ROT_NM=['원기둥','원뿔','원뿔대','구'];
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

/* ── 3차시 rotation ── */
HG_TRACKS.register('rotation',{
  kind:'concept',
  owlScenes:[
    {lv:1,cap:'장면 ① 한 바퀴 빙글! 평면도형이 입체가 돼요',svg:()=>rotSweepFig('rect',{auto:false}),beats:[
      {say:'<b>직사각형</b>의 한 변에 기준이 되는 직선 <span class="kw">회전축 <i>l</i></span>을 대요.',hl:rotShow('face')},
      {say:'회전축 둘레로 <b>한 바퀴</b> 돌려 볼까요? 지나간 자리가 입체로 남아요.',hl:rotShow('',true)},
      {say:'짠! 직사각형이 한 바퀴 돌아 <b>원기둥</b>이 됐어요. 이렇게 평면도형을 한 직선 둘레로 돌려 만든 입체가 <span class="kw">회전체</span>예요.',hl:rotShow('')},
      {say:'이번엔 <b>직각삼각형</b>을 돌려요. 꼭대기가 뾰족한 <b>원뿔</b>이 돼요.',fig:()=>rotSweepFig('tri')},
      {say:'직각이 두 개인 <b>사다리꼴</b>을 돌리면? 위아래 원의 크기가 다른 <b>원뿔대</b>!',fig:()=>rotSweepFig('trap')},
      {say:'<b>반원</b>을 지름 둘레로 돌리면 공 모양 <b>구</b>가 돼요. 반구가 아니라 온전한 구예요!',fig:()=>rotSweepFig('semi',{pad:0.36})}
    ]},
    {lv:1,cap:'장면 ② 모선과 회전축',svg:()=>rotSweepFig('tri',{start:TAU,auto:false}),beats:[
      {say:'원뿔을 만든 직각삼각형을 다시 볼까요? 가운데 기준 직선이 <span class="kw">회전축</span>이에요.',hl:rotShow('axis')},
      {say:'삼각형의 기울어진 변이 돌면서 <b>옆면</b>을 만들어요. 이 선분을 <span class="kw">모선</span>이라고 해요.',fig:()=>rotSweepFig('tri',{show:'gen',dur:3200})},
      {say:'옆면 어디에나 모선을 그을 수 있어요. 모선은 모두 길이가 같아요.',hl:rotShow('genAll')},
      {say:'원기둥은 세로 변이 돌아서 옆면이 돼요. 원기둥의 모선은 축과 나란해요.',fig:()=>rotSweepFig('rect',{show:'gen',dur:3200})}
    ]},
    {lv:1,cap:'장면 ③ 원뿔을 평행하게 자르면 원뿔대',svg:()=>rotCutFig(),beats:[
      {say:'원뿔을 <b>밑면에 평행한 평면</b>으로 잘라 볼게요. 평면이 내려와요.',hl:rotCutGo('plane')},
      {say:'잘린 자리(단면)는 <b>원</b>이에요. 밑면보다 작은 원이죠.',hl:rotCutGo('plane')},
      {say:'위쪽 작은 원뿔을 들어 올리면, 아래에 남은 입체가 <span class="kw">원뿔대</span>예요. 두 밑면은 평행하지만 크기가 달라요.',hl:rotCutGo('lift')}
    ],ask:{q:'원뿔을 밑면에 평행한 평면으로 자를 때 생기는 입체 중 원뿔이 아닌 쪽은?',choices:['원뿔대','각뿔대','원기둥','구'],ans:'원뿔대',hint:'원뿔을 자르면 위쪽은 작은 원뿔, 아래쪽은 위아래 원의 크기가 다른 입체가 남아요.',ok:'정확해요! 위아래 원의 크기가 다른 원뿔대예요.'}},
    {lv:1,cap:'장면 ④ 돌려도 모양이 그대로일까?',svg:()=>({items:[{mesh:SOLIDS.cyl.mk(),cap:'원기둥',hl:rotSpin,after:(ctx,vw)=>afterAxis(ctx,vw,1.8)},{mesh:TYPE.prism.mk(6),cap:'육각기둥',hl:rotSpin,after:(ctx,vw)=>afterAxis(ctx,vw,1.7)}]}),beats:[
      {say:'두 입체를 가운데 축 둘레로 빙글빙글 돌려 봐요.'},
      {say:'원기둥은 돌려도 모양이 그대로예요. 한 바퀴 돌려 만든 <b>회전체</b>라서 그래요.'},
      {say:'육각기둥은 모서리가 왔다 갔다 하며 모양이 바뀌어요. 면이 모두 평평한 다각형인 <b>다면체</b>이고, 회전체가 아니에요.'}
    ]},
    {lv:1,cap:'장면 ⑤ 축에서 떨어진 도형을 돌리면',svg:()=>rotSweepFig('gap',{auto:false}),beats:[
      {say:'이번엔 직사각형이 회전축에서 <b>떨어져</b> 있어요.',hl:rotShow('face')},
      {say:'한 바퀴 돌리면… 가운데에 <b>구멍</b>이 뚫린 원기둥이 돼요. 축과 도형 사이 빈틈이 구멍이 돼요.',hl:rotShow('',true)}
    ]}
  ],
  owlSummary:['평면도형을 회전축 둘레로 한 바퀴 → 직사각형 원기둥 / 직각삼각형 원뿔 / 사다리꼴 원뿔대 / 반원 구','옆면을 만드는 선분이 모선, 기준 직선이 회전축','원뿔을 밑면에 평행하게 자르면 원뿔대(두 밑면 평행 ○, 합동 ✕)','회전축에서 떨어진 도형을 돌리면 가운데 구멍이 뚫려요'],
  schemaRapid:{n:12,kinds:12,tab:'A. 회전체 구별하기',title:'회전체일까? 돌리면 무엇이 될까?',choices:ROT_OX,check:[7,10],
    order:rnd=>{const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
      return[...sh([sh([0,1]),sh([2,3]),sh([4,5])]).flat(),...sh([6,7]),...sh([8,9,10]),11]},
    make:rotRapid},
  t1Check:[
    {id:'t1rtq3',kind:'rtq3',q:'"원뿔대의 두 밑면은 서로 합동이다." 맞나요?',fig:()=>figRotSolid3D('frust',{hl:'baseAsk',axis:false}),choices:['아니요','맞아요'],ans:'아니요',hint:'위쪽 원이 아래쪽 원보다 작아요.',why:'맞아요! 원뿔대의 두 밑면은 크기가 달라 합동이 아니에요.'}
  ],
  schemaQs:[
    {id:'rtq1',q:'다음 중 <b>회전체</b>가 맞는지 고르세요: 원기둥 vs 사각기둥',fig:()=>({items:[{mesh:SOLIDS.cyl.mk(),cap:'원기둥'},{mesh:SOLIDS.cube.mk(),cap:'사각기둥'}]}),choices:['원기둥만 회전체','사각기둥만 회전체','둘 다 회전체'],ans:'원기둥만 회전체',hint:'직사각형을 돌려 만들 수 있는 것은 원기둥이에요.',why:'맞아요! 원기둥·원뿔·원뿔대·구만 회전체예요.'},
    {id:'rtq2',q:'직각이 있는 사다리꼴을 직각이 두 개 붙은 변 둘레로 돌리면 무엇이 되나요?',fig:()=>planeRotSVG('trap'),choices:['원뿔대','원뿔','원기둥'],ans:'원뿔대',hint:'윗변과 아랫변 반지름 길이가 달라요.',why:'맞아요! 위아래 원 크기가 다른 원뿔대가 돼요.'},
    {id:'rtq3',q:'"원뿔대의 두 밑면은 서로 합동이다." 맞나요?',fig:()=>figRotSolid3D('frust',{hl:'baseAsk',axis:false}),choices:['아니요','맞아요'],ans:'아니요',hint:'위쪽 원이 아래쪽 원보다 작아요.',why:'아니에요! 원뿔대의 두 밑면은 크기가 달라 합동이 아니에요.'}
  ],
  firstGuide:[
    {id:'rtfg1',tyNo:2,title:'유형 2 · 평면도형 돌려 회전체 찾기',problem:'가로 4 cm, 세로 6 cm인 <b>직사각형</b>을 세로를 축으로 1회전 시킬 때 생기는 회전체의 <b>밑면의 지름</b>을 구하시오.',fig:()=>planeRotSVG('rect',{r:4,h:6}),
       wantChips:['밑면의 지름 (cm)','옆면 넓이','회전축 길이'],wantAns:'밑면의 지름 (cm)',wantHl:[],
       givenChips:[{k:'a',t:'축(세로 6 cm)에 수직인 가로 4 cm',ok:true},{k:'b',t:'1회전 → 원기둥',ok:true},{k:'t',t:'각뿔대',ok:false}],
       teacherEq:'축에서 떨어진 가로 4 cm = 밑면의 <b>반지름</b> → 지름 = 반지름 × 2',pairQ:'가로 4 cm는 원기둥 밑면에서 무엇이 되나요?',pairChoices:['밑면의 지름','밑면의 반지름','원기둥의 높이','밑면의 둘레'],pairAns:'밑면의 반지름',
       calcPrompt:'밑면의 지름 = 4 × 2 = ? (cm)',calcAns:8,calcTopic:'mul',calcExplain:'축에서 4 cm 떨어진 점이 돌면 반지름 4 cm인 원이 돼요. 반지름 4 cm → 지름 <b>8 cm</b>예요.'},
    {id:'rtfg2',tyNo:3,title:'유형 3 · 돌리기 전 평면도형 찾기',problem:'밑면 지름이 <b>10 cm</b>인 원뿔을 만들기 위해 돌릴 직각삼각형의 밑변 길이는?',fig:()=>figRotSolid3D('cone',{dLab:'10 cm'}),
      wantChips:['직각삼각형 밑변(반지름)','모선','높이'],wantAns:'직각삼각형 밑변(반지름)',wantHl:[],
      givenChips:[{k:'a',t:'원뿔 밑면 지름 10 cm',ok:true},{k:'b',t:'지름 ÷ 2 = 반지름',ok:true},{k:'t',t:'정사각형',ok:false}],
      teacherEq:'돌리기 전 밑변 = 원뿔의 반지름 = 10 ÷ 2',pairQ:'원뿔을 축으로 자른 것의 절반이 돌리기 전 도형이죠. 왜 ÷ 2를 하나요?',pairChoices:['지름이 양쪽 반지름 2개를 합친 거라서','높이가 2배라서'],pairAns:'지름이 양쪽 반지름 2개를 합친 거라서',
      calcPrompt:'10 ÷ 2 = ? (cm)',calcAns:5,calcTopic:'div',calcExplain:'지름 10 ÷ 2 = 반지름 <b>5 cm</b>예요.'},
    {id:'rtfg3',tyNo:1,title:'유형 1 · 회전체 구별하기',problem:'회전축에서 2 cm 떨어진 폭 3 cm 직사각형을 1회전 시켰을 때, 바깥쪽 밑면 반지름은?',fig:()=>planeRotSVG('gapRect',{gap:2,w:3,h:6}),
      wantChips:['바깥쪽 반지름 (cm)','안쪽 구멍 지름','높이'],wantAns:'바깥쪽 반지름 (cm)',wantHl:[],
      givenChips:[{k:'a',t:'빈틈 거리 2 cm',ok:true},{k:'b',t:'도형 폭 3 cm',ok:true},{k:'t',t:'삼각기둥',ok:false}],
      teacherEq:'바깥 반지름 = 축에서의 빈틈 2 + 폭 3',pairQ:'안쪽 구멍이 뚫린 원기둥에서 바깥 반지름은 어떻게 구하나요?',pairChoices:['빈틈 + 도형 폭','도형 폭 − 빈틈'],pairAns:'빈틈 + 도형 폭',
      calcPrompt:'2 + 3 = ? (cm)',calcAns:5,calcTopic:'add',calcExplain:'2 + 3 = <b>5 cm</b>예요.'}
  ],
  stratRows:[
    ['다면체 vs 회전체','굽은 면','직육면체·삼각뿔 ✕ / 원기둥·원뿔·원뿔대·구 ○'],
    ['회전 결과 찾기','돌린 끝점 궤적','축에 닿은 변은 중심, 바깥 꼭짓점은 원 테두리를 그려요'],
    ['돌리기 전 도형','반쪽 보기','원뿔→직각삼각형, 원뿔대→사다리꼴, 구→반원']
  ],
  worked:{
    1:{no:1,nm:'회전체 가려내기',prob:'다면체와 회전체를 구별하시오.',fig:()=>({items:[{mesh:SOLIDS.cyl.mk(),cap:'원기둥'},{mesh:SOLIDS.cube.mk(),cap:'정육면체'}]}),steps:[{t:'① 다각형 면만 있는지 보기',hl:[],body:'각기둥·각뿔·정다면체는 다면체(회전체 ✕)'},{t:'② 굽은 면 확인',hl:[],body:'원기둥·원뿔·원뿔대·구가 회전체예요.'},{t:'③ 구의 특징',hl:[],body:'구는 회전축이 무수히 많아요.'}],pitfall:'⚠️ 정다면체는 어느 것도 회전체가 아니에요!'},
    2:{no:2,nm:'회전체 만들기',prob:'평면도형을 직선 l 둘레로 1회전 시킨 결과 찾기',fig:()=>planeRotSVG('tri'),steps:[{t:'① 위아래 끝 모양',hl:[],body:'뾰족하면 원뿔, 똑같으면 원기둥, 다르면 원뿔대'},{t:'② 축과 떨어졌는지',hl:[],body:'떨어져 있으면 가운데 구멍이 뚫려요.'},{t:'③ 이름 결정',hl:[],body:'반원을 돌리면 반구가 아니라 온전한 구!'}],pitfall:'⚠️ 반원을 1회전 시키면 구가 되지, 반구가 아니에요!'},
    3:{no:3,nm:'돌리기 전 도형 찾기',prob:'회전체를 만들기 전 평면도형',fig:()=>figRotSolid3D('frust',{}),steps:[{t:'① 회전축 긋기',hl:[],body:'가운데 수직 축을 기준으로 반쪽을 봐요.'},{t:'② 반쪽 모양 읽기',hl:[],body:'원기둥→직사각형, 원뿔대→사다리꼴'},{t:'③ 치수는 지름의 반',hl:[],body:'가로 길이는 반지름이에요.'}],pitfall:'⚠️ 원뿔대의 반쪽은 직각이 두 개 있는 사다리꼴이에요!'},
    4:{no:4,nm:'회전체 성질 ○×',prob:'회전체·원뿔대·모선 설명 확인하기',fig:()=>figRotSolid3D('cone',{}),steps:[{t:'① 원뿔대 두 밑면',hl:[],body:'평행 ○, 합동 ✕'},{t:'② 구의 회전축',hl:[],body:'지름이 지나는 무수히 많은 직선 ○'},{t:'③ 모선의 뜻',hl:[],body:'옆면을 만드는 기울어진 선분'}],pitfall:'⚠️ 원뿔대의 두 밑면은 합동이 아니에요!'}
  },
  compoundList:[
    {id:'C1',nm:'종합 ① · 복합 평면도형 1회전 입체 모양 찾기',sub:'직사각형+삼각형을 돌렸을 때 조합 입체와 치수 찾기'},
    {id:'C2',nm:'종합 ② · 축에서 떨어진 도형 회전 치수 구하기',sub:'빈틈 거리와 도형 폭으로 안·바깥 반지름과 지름 계산'}
  ],
  genCompound:{
    C1:seed=>{
      const r=(seed*1664525+1013904223)>>>0,rad=3+(r%5),h1=4+(r>>>3)%5,h2=3+(r>>>6)%4;
      return{id:'C1',combo:[2,3],comboWhy:'① 복합 도형 회전 모양을 파악하고(유형 2) → ② 단면 반쪽의 치수 확인(유형 3)',ptype:'rotation:c1',
        title:`세로 ${h1} cm 위쪽에 높이 ${h2} cm 직각삼각형이 이어 붙은 오각형을 축 둘레로 1회전 시켰어요(반지름 ${rad} cm). 아래는 원기둥, 위는 <b>원뿔</b>일 때 전체 높이와 밑면 <b>지름</b>의 합을 구하시오.`,
        fig:{svg:()=>planeRotSVG('house',{r:rad,h1,h2})},finalQ:'(전체 높이) + (밑면 지름)은 몇 cm인가요?',
        steps:[
          {tag:'1단계 · 전체 높이',q:`아래 원기둥 높이(${h1}) + 위 원뿔 높이(${h2}) = ?`,type:'num',ans:h1+h2,suffix:'cm',hint:`${h1} + ${h2}`},
          {tag:'2단계 · 밑면 지름과 더하기',q:`밑면 지름은 ${2*rad} cm예요. 전체 높이와 지름의 합은?`,type:'num',ans:h1+h2+2*rad,suffix:'cm',hint:`${h1+h2} + ${2*rad}`,ok:`${h1+h2+2*rad} cm`}
        ]};
    },
    C2:seed=>{
      const r=(seed*22695477+1)>>>0,gap=2+(r%3),w=3+(r>>>3)%4,R=gap+w;
      return{id:'C2',combo:[2,4],comboWhy:'① 떨어진 도형 회전체를 살펴보고(유형 2) → ② 원뿔대·구멍 성질 적용(유형 4)',ptype:'rotation:c2',
        title:`회전축 <i>l</i>에서 <b>${gap} cm</b> 떨어져 있는 가로 ${w} cm 직사각형을 1회전 시켰을 때, 가운데 구멍 반지름과 바깥쪽 반지름의 합을 구하시오.`,
        fig:{svg:()=>planeRotSVG('gapRect',{gap,w})},finalQ:'(구멍 반지름) + (바깥 반지름)은 몇 cm인가요?',
        steps:[
          {tag:'1단계 · 바깥 반지름 구하기',q:`축에서 바깥 끝까지 거리 = ${gap} + ${w} = ?`,type:'num',ans:R,suffix:'cm',hint:`${gap} + ${w}`},
          {tag:'2단계 · 두 반지름 더하기',q:`안쪽 구멍 반지름(${gap}) + 바깥 반지름(${R}) = ?`,type:'num',ans:gap+R,suffix:'cm',hint:`${gap} + ${R}`,ok:`${gap+R} cm`}
        ]};
    }
  },
  t3PracticeCids:['C1','C2']
});

/* ── 4차시 rotprop ── */
HG_TRACKS.register('rotprop',{
  kind:'proc',
  owlScenes:[
    {lv:1,cap:'장면 ① 회전축에 수직으로 자르면?',svg:()=>figRotSolid3D('cone',{cut:'perp'}),play:(sl,c)=>playRotCut(sl,c,'perp'),beats:[
      '회전체를 <span class="kw">회전축에 수직인 평면</span>으로 잘라 볼게요. 빨간 칼을 위아래로 끌면 오른쪽에 잘린 면이 보여요.',
      {say:'원뿔을 여러 높이에서 잘라 보세요. 잘린 면이 어떻게 바뀌나요?',task:'free'},
      {say:'원기둥 · 원뿔대 · 구도 잘라 보세요.',task:'all'},
      '회전축에 수직으로 자르면 잘린 면의 경계는 <b>언제나 원</b>이에요! 크기는 자르는 위치마다 달라요(원기둥만 늘 같아요).',
      {say:'구에서 가장 큰 원은 어디를 자를 때 나올까요? 직접 찾아 보세요.',task:'big'},
      {say:'정리: 회전축에 <span class="kw">수직</span>으로 자르면 → 언제나 <span class="num">원</span>!',exp:'happy'}]},
    {lv:1,cap:'장면 ② 회전축을 품고 자르면?',svg:()=>figRotSolid3D('cone',{cut:'axis',rLab:'4 cm',hLab:'6 cm'}),play:(sl,c)=>playRotCut(sl,c,'axis'),beats:[
      '이번엔 <span class="kw">회전축을 품는 평면</span>으로 잘라요. 왼쪽은 원뿔을 위에서 본 모습, 빨간 선이 자르는 평면이에요.',
      {say:'자르는 방향을 이리저리 돌려 보세요. 잘린 면이 달라지나요?',task:'turn'},
      '어느 방향으로 잘라도 잘린 면은 모두 <b>합동</b>이에요!',
      '잘린 면의 반쪽(주황)은 돌리기 전 평면도형이에요. 회전축을 사이에 두고 양쪽이 똑같아서 <b>선대칭도형</b>이고, 가로는 반지름이 아니라 <span class="warn">지름(2r)</span> = 8 cm예요.',
      {say:'다른 회전체도 잘라 보세요. 어떤 모양이 나오나요?',task:'kind',exp:'happy'}],
      ask:{q:'밑면 반지름 5 cm, 높이 6 cm인 원뿔을 회전축 포함 평면으로 자른 삼각형의 밑변은?',choices:['10 cm (지름!)','5 cm','6 cm'],ans:'10 cm (지름!)',hint:'돌리기 전 직각삼각형 2개가 좌우 대칭으로 붙어 있어요.',ok:'맞아요! 5 × 2 = 10 cm가 단면의 밑변이에요.'}}
  ],
  owlSummary:['수직 단면: 항상 원 (원뿔·원뿔대는 크기가 다름)','회전축 포함 단면: 모두 합동 · 선대칭도형 · 밑변=지름(2r)','원기둥→직사각형 / 원뿔→이등변삼각형 / 원뿔대→등변사다리꼴 / 구→원'],
  schemaQs:[
    {id:'rpq1',q:'원뿔을 회전축에 <b>수직</b>인 평면으로 자른 단면들은 모두 크기가 같을까요?',fig:()=>figRotSolid3D('cone',{cut:'perp2'}),choices:['아니요, 위치마다 원의 크기가 달라요','모두 합동이에요'],ans:'아니요, 위치마다 원의 크기가 달라요',hint:'위쪽을 자를수록 작은 원이 나와요.',why:'아니에요! 회전축을 "포함"해 자를 때만 모두 합동이에요.'},
    {id:'rpq2',q:'원뿔을 <b>회전축을 포함</b>하는 평면으로 자른 단면은 항상 정삼각형일까요?',fig:()=>figRotSolid3D('cone',{cut:'axis',h:2.15,r:0.85}),choices:['아니요, 이등변삼각형이에요','항상 정삼각형이에요'],ans:'아니요, 이등변삼각형이에요',hint:'양쪽 모선의 길이만 항상 같아요.',why:'아니에요! 두 모선이 같은 이등변삼각형이에요.'},
    {id:'rpq3',q:'원뿔대를 회전축을 포함하는 평면으로 자르면 어떤 사각형이 나오나요?',fig:()=>figRotSolid3D('frust',{cut:'axis'}),choices:['등변사다리꼴','직사각형','마름모'],ans:'등변사다리꼴',hint:'양쪽 빗변(모선) 길이가 같은 사다리꼴이에요.',why:'맞아요! 원뿔대의 축 포함 단면은 등변사다리꼴이에요.'}
  ],
  firstGuide:[
    /* [T39] 🌱 B 따라 풀기(단면 넓이) — 선생님 말투: 공식처럼 설명하지 않고 '회전체를 머릿속에 그려 보게'(돌려 보는 3D → 단면 모양 → 넓이) */
    {id:'rpfg1',tyNo:1,title:'유형 1 · 회전축에 수직인 단면의 넓이',problem:'반지름이 <b>3 cm</b>인 원기둥을 회전축에 <b>수직</b>인 평면으로 잘랐어요. 단면의 넓이는? (π를 붙여 써요)',fig:()=>figRotSolid3D('cyl',{cut:'perp',rLab:'3 cm'}),
      wantChips:['단면의 넓이','단면의 둘레','원기둥의 높이'],wantAns:'단면의 넓이',wantHl:[],
      givenChips:[{k:'a',t:'회전축에 수직으로 자름',ok:true},{k:'b',t:'반지름 3 cm',ok:true},{k:'t',t:'지름 3 cm',ok:false}],
      teacherEq:'머릿속으로 원기둥을 돌려 보며 가로로 싹둑 → 단면은 원 → 원의 넓이 = 반둘레 3π × 반지름 3',pairQ:'가로로 자른 단면이 왜 <b>원</b>일까요?',pairChoices:['한 바퀴 돌린 자국이라 어디를 잘라도 둥그니까','원기둥 밑면이 사각형이라서'],pairAns:'한 바퀴 돌린 자국이라 어디를 잘라도 둥그니까',
      calcPrompt:'원의 넓이는 몇 cm²인가요? (3π × 3, π를 붙여 써요. 예: 8π)',calcAns:9,calcTopic:'pow',calcExplain:'3π × 3 = <b>9π cm²</b>예요.'},
    {id:'rpfg2',tyNo:2,title:'유형 2 · 회전축을 품은 단면 (원뿔)',problem:'반지름 <b>4 cm</b>, 높이 <b>6 cm</b>인 원뿔을 <b>회전축을 품은</b> 평면으로 잘랐어요. 단면의 넓이는?',fig:()=>figRotSolid3D('cone',{cut:'axis',rLab:'4 cm',hLab:'6 cm'}),
      wantChips:['단면의 넓이','밑면의 넓이','모선의 길이'],wantAns:'단면의 넓이',wantHl:[],
      givenChips:[{k:'a',t:'회전축을 품고 자름',ok:true},{k:'b',t:'반지름 4 cm',ok:true},{k:'c',t:'높이 6 cm',ok:true},{k:'t',t:'수직으로 자름',ok:false}],
      teacherEq:'머릿속으로 직각삼각형을 돌려 원뿔 → 축을 품고 자르면 직각삼각형 2개가 붙은 이등변삼각형 → 밑변 4 + 4 = 8 → 8 × 6 ÷ 2',pairQ:'단면의 밑변이 왜 4가 아니라 <b>8</b>일까요?',pairChoices:['축 양쪽에 반지름이 하나씩, 둘이 붙어 지름이 되니까','높이가 6이라서'],pairAns:'축 양쪽에 반지름이 하나씩, 둘이 붙어 지름이 되니까',
      calcPrompt:'8 × 6 ÷ 2 = ? (cm²)',calcAns:24,calcTopic:'area',calcExplain:'밑변 8 × 높이 6 ÷ 2 = <b>24 cm²</b>예요.'},
    {id:'rpfg3',tyNo:3,title:'유형 3 · 회전축을 품은 단면의 넓이 (원기둥)',problem:'반지름 <b>3 cm</b>, 높이 <b>7 cm</b>인 원기둥을 <b>회전축을 품은</b> 평면으로 잘랐어요. 단면의 넓이는?',fig:()=>figRotSolid3D('cyl',{cut:'axis',rLab:'3 cm',hLab:'7 cm'}),
      wantChips:['단면의 넓이','원의 둘레','원기둥의 부피'],wantAns:'단면의 넓이',wantHl:[],
      givenChips:[{k:'a',t:'회전축을 품고 자름',ok:true},{k:'b',t:'반지름 3 cm',ok:true},{k:'c',t:'높이 7 cm',ok:true},{k:'t',t:'모선 10 cm',ok:false}],
      teacherEq:'머릿속으로 직사각형을 돌려 원기둥 → 축을 품고 자르면 직사각형 2개가 붙은 큰 직사각형 → 가로 3 + 3 = 6 → 6 × 7',pairQ:'단면의 가로가 왜 3이 아니라 <b>6</b>일까요?',pairChoices:['축 양쪽에 반지름이 하나씩, 둘이 붙어 지름이 되니까','원기둥이 2개라서'],pairAns:'축 양쪽에 반지름이 하나씩, 둘이 붙어 지름이 되니까',
      calcPrompt:'6 × 7 = ? (cm²)',calcAns:42,calcTopic:'area',calcExplain:'가로 6 × 세로 7 = <b>42 cm²</b>예요.'}
  ],
  stratRows:[
    ['수직으로 자름','언제나 원','반지름을 보고 원의 넓이(r²π) 또는 둘레(2rπ)'],
    ['회전축 포함','선대칭 · 밑변=2r','원기둥 직사각(2rh) · 원뿔 삼각(2rh÷2=rh) · 원뿔대 사다리꼴'],
    ['떨어진 도형 단면','원래 도형 × 2','축 기준 좌우에 똑같이 2개 나타남!']
  ],
  worked:{
    1:{no:1,nm:'수직 단면',prob:'회전축에 수직인 평면으로 자른 단면의 모양과 넓이',fig:()=>figRotSolid3D('cyl',{cut:'perp'}),steps:[{t:'① 모양 확인',hl:[],body:'어느 회전체든 수직 단면은 항상 <b>원</b>이에요.'},{t:'② 원기둥 vs 원뿔',hl:[],body:'원기둥은 모두 합동, 원뿔은 높이에 따라 크기 다름.'},{t:'③ 넓이 구하기',hl:[],body:'반둘레 × 반지름 = r²π'}],pitfall:'⚠️ 구를 제외하면 축 방향을 잘 봐야 해요!'},
    2:{no:2,nm:'축 포함 단면 모양',prob:'회전축을 포함하는 단면의 모양 찾기',fig:()=>figRotSolid3D('cone',{cut:'axis'}),steps:[{t:'① 원기둥',hl:[],body:'직사각형'},{t:'② 원뿔',hl:[],body:'이등변삼각형 (정삼각형 ✕)'},{t:'③ 원뿔대 · 구',hl:[],body:'원뿔대=등변사다리꼴, 구=원'}],pitfall:'⚠️ 축을 포함해 자르면 어느 회전체든 선대칭이고 합동이에요!'},
    3:{no:3,nm:'축 포함 단면의 넓이',prob:'원기둥·원뿔·원뿔대의 축 포함 단면 넓이 구하기',fig:()=>figRotSolid3D('cyl',{cut:'axis',rLab:'4 cm',hLab:'6 cm'}),steps:[{t:'① 지름 구하기 (2r)',hl:[],body:'단면의 가로/밑변은 반지름 × 2!'},{t:'② 도형 공식 적용',hl:[],body:'직사각형(×), 삼각형(÷2), 사다리꼴(윗+아랫 ×h ÷2)'},{t:'③ 단위 확인',hl:[],body:'넓이이므로 cm²'}],pitfall:'⚠️ 반지름을 그대로 밑변에 넣고 2배 안 하는 실수 조심!'},
    4:{no:4,nm:'성질 ○×',prob:'단면 성질 중 옳지 않은 것 고르기',fig:()=>figRotSolid3D('frust',{cut:'axis'}),steps:[{t:'① 수직 vs 축 포함 구분',hl:[],body:'문장에서 "수직"인지 "포함"인지 밑줄!'},{t:'② 합동 여부',hl:[],body:'축 포함만 모두 합동 (원뿔 수직은 합동 ✕)'},{t:'③ 가장 큰 단면',hl:[],body:'구는 중심을 지날 때 단면 원이 가장 커요.'}],pitfall:'⚠️ 원뿔 수직 단면이 모두 합동이라는 오답에 속지 마세요!'}
  },
  compoundList:[
    {id:'C1',nm:'복합 ① · 축에서 떨어진 도형 단면 넓이 × 2',sub:'회전축과 떨어진 직각삼각형을 돌린 단면 = 삼각형 넓이 × 2'},
    {id:'C2',nm:'복합 ② · 원기둥+원뿔 복합 회전체 단면 넓이',sub:'지름 2r로 환산해 직사각형 + 삼각형 합산'},
    {id:'C3',nm:'복합 ③ · 사다리꼴−삼각형 파인 회전체 단면',sub:'사다리꼴에서 삼각형 뺀 넓이 × 2배 대칭 합'}
  ],
  genCompound:{
    C1:seed=>{
      const r=(seed*1664525+1013904223)>>>0,b=ri_(r,3,7),h=ri_(r>>4,4,8);const validH=(b*h)%2===0?h:h+1,tri=b*validH/2,ans=tri*2;
      return{id:'C1',combo:[2,3],comboWhy:'① 축 포함 선대칭 단면을 떠올려 2개임을 파악(유형 2) → ② 삼각형 넓이×2(유형 3)',ptype:'rotprop:c1',
        title:`회전축에서 떨어져 있는 밑변 ${b} cm, 높이 ${validH} cm인 직각삼각형을 1회전 시킨 입체를 <b>회전축을 포함하는 평면</b>으로 자른 단면의 넓이를 구하시오.`,
        fig:{svg:()=>planeRotSVG('gapTri',{b,h:validH})},finalQ:'단면 전체의 넓이는 몇 cm²인가요?',
        steps:[
          {tag:'1단계 · 한쪽 직각삼각형 넓이',q:`한쪽 직각삼각형의 넓이는? (${b} × ${validH} ÷ 2)`,type:'num',ans:tri,suffix:'cm²',hint:`${b} × ${validH} ÷ 2`},
          {tag:'2단계 · 좌우 선대칭 → × 2',q:`회전축을 품고 자르면 좌우에 똑같이 2개가 나타나요. 전체 단면 넓이는?`,type:'num',ans,suffix:'cm²',hint:`${tri} × 2`,ok:`${tri} × 2 = ${ans} cm²`}
        ]};
    },
    C2:seed=>{
      const r=(seed*22695477+1)>>>0,rad=ri_(r,3,6),hCyl=ri_(r>>4,4,7),hCone=ri_(r>>8,3,6),d=2*rad;
      const validHC=(d*hCone)%2===0?hCone:hCone+1,aRect=d*hCyl,aTri=d*validHC/2,ans=aRect+aTri;
      return{id:'C2',combo:[2,3],comboWhy:'① 아래 직사각형 + 위 이등변삼각형 모양 파악(유형 2) → ② 지름 2r로 넓이 합(유형 3)',ptype:'rotprop:c2',
        title:`밑면 반지름 ${rad} cm, 높이 ${hCyl} cm 원기둥 위에 높이 ${validHC} cm 원뿔을 얹은 입체를 <b>회전축을 포함</b>하는 평면으로 자른 단면의 넓이를 구하시오.`,
        fig:{svg:()=>cylConeAxisSVG(rad,hCyl,validHC)},finalQ:'단면의 전체 넓이는 몇 cm²인가요?',
        steps:[
          {tag:'1단계 · 아래 직사각형 넓이 (지름 × 높이)',q:`지름은 ${d} cm예요. 아래 직사각형 넓이는? (${d} × ${hCyl})`,type:'num',ans:aRect,suffix:'cm²',hint:`${d} × ${hCyl}`},
          {tag:'2단계 · 위 삼각형 넓이 더하기',q:`위 삼각형 넓이는 ${d} × ${validHC} ÷ 2 = ${aTri} cm²예요. 합계는?`,type:'num',ans,suffix:'cm²',hint:`${aRect} + ${aTri}`,ok:`${aRect} + ${aTri} = ${ans} cm²`}
        ]};
    },
    C3:seed=>{
      const r=(seed*1103515245+12345)>>>0,u=2+(r%3),d=u+3,h=4+(r>>>4)%4;
      const trap=((u+d)*h)%2===0?(u+d)*h/2:((u+d)*(h+1)/2),realH=((u+d)*h)%2===0?h:h+1;
      const cutTri=u*realH/2,half=trap-cutTri,ans=half*2;
      if(!Number.isInteger(cutTri)||ans<=0)return HG_TRACKS.specs.rotprop.genCompound.C3(seed+1);
      return{id:'C3',combo:[2,3],comboWhy:'① 좌우 대칭 단면 2쪽 확인(유형 2) → ② 사다리꼴 − 삼각형 넓이 × 2(유형 3)',ptype:'rotprop:c3',
        title:`윗변 ${u} cm, 아랫변 ${d} cm, 높이 ${realH} cm인 직각사다리꼴에서 윗변이 구멍(삼각형 밑변 ${u}, 높이 ${realH})으로 파인 도형을 돌렸어요. 축 포함 단면 넓이는?`,
        fig:{svg:()=>planeRotSVG('notchTrap',{u,d,h:realH})},finalQ:'단면 전체 넓이는 몇 cm²인가요?',
        steps:[
          {tag:'1단계 · 한쪽 도형 넓이',q:`한쪽 넓이 = 사다리꼴(${trap}) − 파인 삼각형(${cutTri}) = ?`,type:'num',ans:half,suffix:'cm²',hint:`${trap} − ${cutTri}`},
          {tag:'2단계 · 축 대칭 2배',q:`양쪽 2배를 한 전체 단면 넓이는?`,type:'num',ans,suffix:'cm²',hint:`${half} × 2`,ok:`${ans} cm²`}
        ]};
    }
  },
  t3PracticeCids:['C1','C2']
});

/* ── 5차시 area · 각기둥의 겉넓이 (T35: 원기둥은 6차시 area2로) ── */
HG_TRACKS.register('area',{
  kind:'proc',
  compoundBridgeNo:2,
  owlScenes:[
    /* [T39] 🌱 첫 부분 '다시 떠올리기'(초등 직육면체의 겉넓이) */
    {lv:1,cap:'장면 ① 다시 떠올리기: 직육면체의 겉넓이',svg:()=>figBox3D(4,3,5,{hl:'all'}),beats:[
      {say:'초등학교에서 배운 <b>직육면체</b>예요. <b>겉넓이</b>는 겉에 있는 면 <span class="num">6개</span>의 넓이를 모두 더한 거예요.',hl:'all'},
      {say:'위와 아래의 면은 크기가 같아요. 가로 4 × 세로 3 = <span class="num">12 cm²</span>짜리 면이 <span class="kw">2개</span>예요.',hl:'base'},
      {say:'둘레를 감싼 면 4개는 옆에 있어요. 이 4개를 이어 붙이면 한 장의 큰 직사각형이 돼요.',hl:'side'},
      {say:'직육면체도 <b>기둥</b>이에요! 위아래 면이 <span class="kw">밑면</span>, 둘레의 면이 <span class="kw">옆면</span>이라서 <b>밑넓이 × 2 + 옆넓이</b>로 구해요.',hl:'all',exp:'happy'}]},
    {lv:1,cap:'장면 ② 옆면을 굴려 찍으면 한 장의 직사각형!',svg:()=>figTriPrism3D(3,4,5,5,{hl:'all'}),play:playPrismRoll,beats:[
      '밑면이 세 변 3, 4, 5 cm인 직각삼각형이고 높이가 5 cm인 삼각기둥이에요. 옆면에 물감을 바르고 굴려 볼게요.',
      {say:'삼각기둥을 끌어서 굴려 보세요. 🎯 빨간 옆면이 다시 바닥에 닿으면 한 바퀴!',task:'roll'},
      '찍힌 옆면 3개를 이으면 한 장의 큰 <b>직사각형</b>! 세로는 높이 5 cm, 가로는 4 + 5 + 3 = 12 cm = <span class="kw">밑면의 둘레</span>예요.',
      {say:'그래서 옆넓이 = (밑면의 둘레) × (높이). 기둥의 겉넓이 = <span class="kw">밑넓이 × 2 + 옆넓이</span>예요!',exp:'happy'}],
      ask:{q:'기둥의 겉넓이를 구하는 바른 식은?',choices:['(밑넓이) × 2 + (옆넓이)','(밑넓이) + (옆넓이)','(밑넓이) × (높이)','(옆넓이) × 2'],ans:'(밑넓이) × 2 + (옆넓이)',hint:'기둥은 위아래에 밑면이 2개 있어요.',ok:'정확해요! 밑면 2개와 옆면을 모두 더해요.'}},
    {lv:3,cap:'장면 ③ L자로 잘라 낸 기둥 함정!',svg:()=>lPrismSVG(6,5,2,2,4,{hlPerim:true}),play:playLNotch,beats:[
      '가로 6 cm, 세로 5 cm 직사각형에서 모서리를 잘라 낸 L자 밑면이에요. 이 기둥의 옆넓이를 구하려면 밑면의 둘레가 필요해요.',
      {say:'주황 점을 끌어 잘라 낸 크기를 바꿔 보세요. 밑넓이와 둘레는 어떻게 되나요?',task:'free'},
      '넓이는 줄어도 밑면의 둘레는 늘 <b>22 cm</b>! 안쪽 벽(주황)을 바깥으로 밀면 원래 직사각형의 테두리(회색 점선)와 딱 맞아요.',
      {say:'그래서 옆넓이 = 22 × (높이). 둘레를 셀 때 <span class="warn">잘라 낸 자리의 변을 빠뜨리지 않아요</span>!',exp:'warn'}]}
  ],
  owlSummary:['기둥 겉넓이 = (밑넓이) × 2 + (밑면의 둘레) × (높이)','삼각기둥: 삼각형 넓이 ÷ 2, 둘레는 세 변 모두 더하기'],
  schemaQs:[
    {id:'arq1',q:'삼각기둥의 겉넓이를 구할 때 <b>밑넓이</b>는 몇 번 더해야 하나요?',fig:()=>figTriPrism3D(3,4,5,5,{hl:'baseAsk',noDims:true}),choices:['2번 (위 · 아래)','1번만','3번'],ans:'2번 (위 · 아래)',hint:'기둥은 위와 아래에 합동인 밑면이 2개 있어요.',why:'맞아요! 기둥 겉넓이는 항상 밑넓이 × 2 + 옆넓이예요.'},
    {id:'arq3',q:'직육면체 모서리에서 작은 직육면체를 직각으로 잘라 내면 밑면의 <b>둘레</b>는 어떻게 될까요?',fig:()=>lPrismSVG(6,5,2,2,4,{noLabels:true}),choices:['원래와 똑같아요 (함정 주의!)','반으로 줄어요','2배가 돼요'],ans:'원래와 똑같아요 (함정 주의!)',hint:'파인 안쪽 가로·세로 변을 바깥으로 밀어 맞춰 보세요.',why:'맞아요! 모서리를 직각으로 파면 둘레가 그대로 유지돼요.'},
    {id:'arq5',q:'각기둥의 옆면을 한 장으로 펴면 직사각형의 <b>가로</b>는 무엇과 같나요?',fig:()=>figTriPrism3D(3,4,5,5,{hl:'all'}),choices:['밑면의 둘레','밑면의 넓이','높이'],ans:'밑면의 둘레',hint:'옆면이 밑면 테두리를 한 바퀴 감싸고 있어요.',why:'맞아요! 옆넓이 = (밑면의 둘레) × (높이)예요.'}
  ],
  firstGuide:[
    {id:'afg1',tyNo:1,title:'유형 1 · 직육면체·삼각기둥 겉넓이',problem:'밑면이 가로 <b>4 cm</b>, 세로 <b>3 cm</b>이고 높이가 <b>5 cm</b>인 직육면체의 겉넓이를 구하시오.',fig:hl=>figBox3D(4,3,5,{hl:(hl&&hl.length)?hl:'all'}),
      wantChips:['직육면체 전체 겉넓이','밑면 둘레만','부피'],wantAns:'직육면체 전체 겉넓이',wantHl:['all'],
      givenChips:[{k:'a',t:'밑넓이 4×3 = 12',ok:true,hl:'base1'},{k:'b',t:'둘레 2×(4+3) = 14',ok:true,hl:'baseEdge'},{k:'c',t:'높이 5 cm',ok:true,hl:'side'},{k:'t',t:'반지름 4 cm',ok:false}],
      teacherEq:'12 × 2 + 14 × 5 = 24 + 70',pairQ:'옆넓이 식 <b>14 × 5</b>에서 14는 무엇인가요?',pairChoices:['밑면의 둘레 (4+3+4+3)','밑면의 넓이'],pairAns:'밑면의 둘레 (4+3+4+3)',
      calcPrompt:'24 + 70 = ? (cm²)',calcAns:94,calcTopic:'surf',calcExplain:'24 + 70 = <b>94 cm²</b>예요.'},
    {id:'afg3',tyNo:2,title:'유형 2 · L자 기둥 겉넓이',problem:'가로 6, 세로 5 직사각형 모서리에서 2×2를 잘라 낸 높이 4인 기둥 겉넓이는?',fig:()=>lPrismSVG(6,5,2,2,4),
      wantChips:['잘린 기둥 전체 겉넓이','밑넓이만','부피'],wantAns:'잘린 기둥 전체 겉넓이',wantHl:[],
      givenChips:[{k:'a',t:'남은 밑넓이 30−4 = 26',ok:true},{k:'b',t:'둘레 그대로 22, 높이 4',ok:true},{k:'t',t:'둘레에서 8 빼기',ok:false}],
      teacherEq:'26 × 2 + 22 × 4 = 52 + 88',pairQ:'밑면 둘레가 왜 원래대로 <b>22</b>인가요?',pairChoices:['파인 변을 밖으로 밀면 원래 직사각형 변과 같아져서','잘린 넓이가 4라서'],pairAns:'파인 변을 밖으로 밀면 원래 직사각형 변과 같아져서',
      calcPrompt:'52 + 88 = ? (cm²)',calcAns:140,calcTopic:'surf',calcExplain:'52 + 88 = <b>140 cm²</b>예요.'}
  ],
  stratRows:[
    ['각기둥 겉넓이','밑넓이×2 + 둘레×높이','삼각기둥 밑넓이 ÷ 2 주의, 세 변 모두 더하기'],
    ['L자 잘린 기둥','둘레 유지 함정','밑넓이는 빼지만, 모서리 직각 절단이면 둘레는 그대로!']
  ],
  worked:{
    1:{no:1,nm:'각기둥의 겉넓이',prob:'삼각기둥·직육면체의 겉넓이 구하기',fig:hl=>figTriPrism3D(3,4,5,5,{hl:(hl&&hl.length)?hl:'all'}),steps:[{t:'① 밑넓이 × 2',hl:['base'],body:'삼각형은 (밑변×높이÷2), 직사각형은 가로×세로'},{t:'② 밑면 둘레 × 높이',hl:['side'],body:'밑면의 모든 변을 더해 높이를 곱해요.'},{t:'③ 합산',hl:['all'],body:'두 값을 더하면 끝!'}],pitfall:'⚠️ 밑면 2개를 1개만 더하거나 빗변을 둘레에서 빼먹지 마세요!'},
    2:{no:2,nm:'잘라 낸 L자 기둥 겉넓이',prob:'모서리가 직각으로 잘린 기둥의 겉넓이',fig:()=>lPrismSVG(6,5,2,2,4),steps:[{t:'① 남은 밑넓이 × 2',hl:[],body:'전체 직사각형 − 잘린 작은 직사각형'},{t:'② 밑면 둘레는 원래대로',hl:[],body:'꺾인 안쪽 변을 밀어 원래 둘레 사용'},{t:'③ 더하기',hl:[],body:'남은 밑넓이×2 + 원래 둘레×높이'}],pitfall:'⚠️ 안쪽 벽면 2개가 생겨서 옆넓이가 줄지 않아요!'}
  },
  compoundList:[
    {id:'C3',nm:'복합 ② · 직각삼각형 밑면 삼각기둥 겉넓이',sub:'밑넓이 ÷ 2를 두 번, 옆넓이는 세 변의 합 × 높이'},
    {id:'C2',nm:'복합 ② · 정육면체 연결큐브 겉면만 두른 블록 개수',sub:'전체 큐브에서 속 안의 보이지 않는 정육면체 빼기'}
  ],
  genCompound:{
    C3:seed=>{
      const r0=(seed*2654435761+9)>>>0,[p,q,c]=[[3,4,5],[6,8,10]][r0%2],h=[4,5,6,7][(r0>>>4)%4],B=p*q/2,per=p+q+c,ans=B*2+per*h;
      return{id:'C3',combo:[1,1],comboWhy:'① 직각삼각형 밑넓이(÷ 2)를 두 번 더하고 → ② 세 변의 합 × 높이로 옆넓이(유형 1)',ptype:'area:c3',
        title:`밑면이 세 변의 길이가 <b>${p} cm, ${q} cm, ${c} cm</b>인 직각삼각형이고 높이가 <b>${h} cm</b>인 삼각기둥의 겉넓이를 구하시오.`,
        fig:figTriPrism3D(p,q,c,h,{hl:'all'}),finalQ:'삼각기둥의 겉넓이는 몇 cm²인가요?',
        steps:[
          {tag:'1단계 · 밑넓이 × 2',q:`(${p} × ${q} ÷ 2) × 2 = ?`,type:'num',ans:B*2,suffix:'cm²',hint:`삼각형 ${B} cm²가 위아래 2개`},
          {tag:'2단계 · 옆넓이 = 둘레 × 높이',q:`(${p} + ${q} + ${c}) × ${h} = ?`,type:'num',ans:per*h,suffix:'cm²',hint:`${per} × ${h}`},
          {tag:'3단계 · 겉넓이',q:`${B*2} + ${per*h} = ?`,type:'num',ans,suffix:'cm²',hint:'두 넓이 더하기',ok:`겉넓이는 ${ans} cm²예요.`}
        ]};
    },
    C2:seed=>{
      const r=(seed*22695477+1)>>>0,n=3+(r%3),inN=n-2,tot=n*n*n,inn=inN*inN*inN,ans=tot-inn;
      return{id:'C2',combo:[1,2],comboWhy:'① 큰 정육면체 구조를 파악하고(유형 1) → ② 보이지 않는 안쪽을 빼기(유형 2)',ptype:'area:c2',
        title:`한 모서리에 작은 큐브 <b>${n}개</b>씩 쌓은 정육면체에서 <b>겉면에 드러난 블록만</b> 남기고 속을 비우려 해요. 필요한 겉면 큐브 개수는?`,
        fig:{svg:()=>cubeGridSVG(n)},finalQ:'겉면을 두르는 데 필요한 큐브는 모두 몇 개인가요?',
        steps:[
          {tag:'1단계 · 전체 큐브 개수',q:`${n} × ${n} × ${n} = ?`,type:'num',ans:tot,suffix:'개',hint:`${n*n} × ${n}`},
          {tag:'2단계 · 속 안의 큐브 빼기',q:`양옆·위아래·앞뒤 1겹씩 빼면 안쪽은 (${inN}×${inN}×${inN} = ${inn})개예요. 전체 − 안쪽 = ?`,type:'num',ans,suffix:'개',hint:`${tot} − ${inn}`,ok:`${tot} − ${inn} = ${ans}개`}
        ]};
    }
  },
  t3PracticeCids:['C2','C3']
});

/* ── 6차시 area2 · 원기둥의 겉넓이 (T35) ── */
HG_TRACKS.register('area2',{
  kind:'proc',
  owlScenes:[
    {lv:1,cap:'장면 ① 원기둥 전개도 = 원 2개 + 직사각형 1개',say:'원기둥을 펼치면 위아래 <span class="kw">원 2개</span>와 옆면 <span class="kw">직사각형 1개</span>예요. 겉넓이는 이 세 장을 모두 더해요.',svg:()=>figCyl3D(3,5,{hl:'all'})},
    {lv:1,cap:'장면 ② 옆면을 굴려 찍으면 직사각형!',svg:()=>figCyl3D(3,5,{hl:'side'}),play:playRoll,beats:[
      '밑면의 반지름이 <span class="num">3 cm</span>, 높이가 <span class="num">5 cm</span>인 원기둥의 옆면에 물감을 바르고 바닥에 굴려 볼게요.',
      {say:'원기둥을 끌어서 굴려 보세요. 🎯 빨간 점이 다시 바닥에 닿으면 딱 한 바퀴예요.',task:'roll'},
      '한 바퀴 찍힌 자국이 바로 옆면을 펼친 모양, <b>직사각형</b>이에요. 세로는 <span class="kw">높이 5 cm</span>, 가로는 한 바퀴 굴린 거리, 곧 <span class="kw">밑면의 둘레</span>예요.',
      {say:'밑면의 둘레 = <span class="num">지름 × π</span> = 6π cm! 그래서 <b>옆넓이 = (밑면의 둘레) × (높이)</b> = 6π × 5 = <span class="num">30π cm²</span>예요.',exp:'happy'}],
      ask:{q:'밑면 반지름 3 cm, 높이 5 cm인 원기둥 전개도에서 옆면 직사각형의 가로는?',choices:['6π cm','3π cm','9π cm'],ans:'6π cm',hint:'지름 × π = (3 × 2) × π예요!',ok:'정확해요! 가로 = 밑면 원의 둘레 = 6π cm예요.'}},
  ],
  owlSummary:['원기둥 겉넓이 = (밑넓이) × 2 + (옆넓이)','밑넓이 = 반둘레 × 반지름(r²π), 옆면 직사각형의 가로 = 밑면의 둘레(지름 × π)'],
  schemaQs:[
    {id:'arq2',q:'원기둥 전개도에서 옆면 직사각형의 가로는 무엇과 같나요?',fig:()=>figCyl3D(3,5,{hl:'baseEdge',noDims:true}),choices:['밑면의 둘레 (지름 × π)','밑면의 반지름','밑면의 넓이'],ans:'밑면의 둘레 (지름 × π)',hint:'밑면 원을 한 바퀴 감싸던 종이를 쫙 펼쳤어요.',why:'맞아요! 원기둥 옆넓이의 가로는 지름 × π예요.'},
    {id:'arq4',q:'원기둥의 겉넓이를 구할 때 <b>밑넓이</b>는 몇 번 더해야 하나요?',fig:()=>figCyl3D(3,5,{hl:'baseAsk',noDims:true}),choices:['2번 (위아래)','1번만'],ans:'2번 (위아래)',hint:'원기둥은 위와 아래에 똑같은 원이 있어요.',why:'맞아요! 기둥은 밑면이 2개라 밑넓이를 2번 더해요.'},
    {id:'arq6',q:'원기둥의 옆넓이를 구할 때 직사각형의 <b>세로</b>는 무엇인가요?',fig:()=>figCyl3D(3,5,{hl:'all',noDims:true}),choices:['원기둥의 높이','밑면의 반지름','밑면의 둘레'],ans:'원기둥의 높이',hint:'옆면을 펴면 위아래 길이는 그대로예요.',why:'맞아요! 옆넓이 = (밑면의 둘레) × (높이)예요.'}
  ],
  firstGuide:[
    {id:'afg2',tyNo:1,title:'유형 1 · 원기둥 겉넓이',problem:'반지름 <b>3 cm</b>, 높이 <b>5 cm</b>인 원기둥의 겉넓이(kπ cm²)에서 k를 구하시오.',fig:hl=>figCyl3D(3,5,{hl:(hl&&hl.length)?hl:'all'}),
      wantChips:['원기둥 겉넓이 (π 앞 숫자)','원기둥 부피','모선'],wantAns:'원기둥 겉넓이 (π 앞 숫자)',wantHl:['all'],
      givenChips:[{k:'a',t:'밑넓이 9π × 2 = 18π',ok:true,hl:'base1'},{k:'b',t:'옆넓이 6π × 5 = 30π',ok:true,hl:'side'},{k:'t',t:'삼각형 나누기 2',ok:false}],
      teacherEq:'(9π × 2) + (6π × 5) = 18π + 30π',pairQ:'옆넓이 <b>6π × 5</b>에서 6π는 어떻게 나왔나요?',pairChoices:['지름(3×2) × π = 밑면 둘레','반지름 × 5'],pairAns:'지름(3×2) × π = 밑면 둘레',
      calcPrompt:'18 + 30 = ? (π 앞 숫자)',calcAns:48,calcTopic:'pi',calcExplain:'18π + 30π = <b>48π cm²</b>예요.'},
  ],
  stratRows:[
    ['원기둥 겉넓이','r²π×2 + (지름×π)×h','반지름 → 지름×2 → 둘레×π → 옆넓이']
  ],
  worked:{
    1:{no:1,nm:'원기둥의 겉넓이',prob:'반지름 r, 높이 h인 원기둥 겉넓이',fig:hl=>figCyl3D(3,5,{hl:(hl&&hl.length)?hl:'all'}),steps:[{t:'① 밑넓이 = 반둘레 × 반지름',hl:['base'],body:'rπ × r = r²π (위아래 × 2)'},{t:'② 옆넓이 가로 = 지름 × π',hl:['side'],body:'2rπ × 높이'},{t:'③ 더하기',hl:['all'],body:'π끼리 계수를 더해요.'}],pitfall:'⚠️ 2πr²+2πrh 암기보다 전개도(밑 2개+큰 직사각형)로 풀어요!'}
  },
  compoundList:[
    {id:'C2',nm:'복합 ② · 옆넓이로 원기둥 높이 거꾸로 구하기',sub:'옆면 가로(밑면 둘레)를 먼저 구하고 옆넓이 ÷ 가로'},
    {id:'C1',nm:'복합 ① · 같은 부피 두 원기둥 캔 재료(겉넓이) 비교',sub:'지름을 반지름으로 바꿔 두 캔의 겉넓이를 각각 구해 차이 비교'}
  ],
  genCompound:{
    C2:seed=>{
      const r0=(seed*2654435761+3)>>>0,rad=[2,3,4,5][r0%4],h=[3,4,5,6][(r0>>>4)%4],circ=2*rad,side=circ*h;
      return{id:'C2',combo:[1,1],comboWhy:'① 옆면 직사각형의 가로 = 밑면의 둘레를 구하고 → ② 옆넓이 ÷ 가로로 높이 구하기(유형 1)',ptype:'area2:c2',
        title:`밑면의 반지름이 <b>${rad} cm</b>인 원기둥의 옆넓이가 <b>${side}π cm²</b>일 때, 이 원기둥의 높이를 구하시오.`,
        fig:figCyl3D(rad,'?'),finalQ:'원기둥의 높이는 몇 cm인가요?',
        steps:[
          {tag:'1단계 · 옆면의 가로 = 밑면의 둘레',q:`밑면의 둘레(지름 × π)는 몇 π cm인가요? (π 앞 숫자)`,type:'num',ans:circ,hint:`지름 ${circ} × π`},
          {tag:'2단계 · 높이 = 옆넓이 ÷ 가로',q:`${side}π ÷ ${circ}π = ?`,type:'num',ans:h,suffix:'cm',hint:`${side} ÷ ${circ}`,ok:`높이는 ${h} cm예요.`}
        ]};
    },
    C1:seed=>{
      const r=(seed*1664525+1013904223)>>>0;
      const specs=[{d1:6,h1:24,d2:12,h2:6},{d1:4,h1:16,d2:8,h2:4},{d1:6,h1:16,d2:12,h2:4}];
      const sp=specs[r%specs.length],r1=sp.d1/2,r2=sp.d2/2,s1=2*r1*r1+sp.d1*sp.h1,s2=2*r2*r2+sp.d2*sp.h2,diff=Math.abs(s1-s2);
      return{id:'C1',combo:[1,1],comboWhy:'① 지름으로 원기둥 두 캔의 겉넓이를 각각 구하고(유형 1) → ② 두 넓이 차이 계산(유형 1)',ptype:'area2:c1',
        title:`부피가 같은 두 원기둥 캔 A(지름 ${sp.d1} cm, 높이 ${sp.h1} cm)와 B(지름 ${sp.d2} cm, 높이 ${sp.h2} cm)의 <b>겉넓이의 차</b>를 구하시오.`,
        fig:{svg:()=>twoCansSVG(sp.d1,sp.h1,sp.d2,sp.h2)},finalQ:'두 캔의 겉넓이의 차는 몇 cm²인가요?',
        steps:[
          {tag:'1단계 · 캔 A 겉넓이 (반지름 '+r1+')',q:`캔 A 겉넓이 = (${r1*r1}π×2) + (${sp.d1}π×${sp.h1}) = ?`,type:'pi',ans:s1,suffix:'cm²',hint:`${2*r1*r1} + ${sp.d1*sp.h1}π`},
          {tag:'2단계 · 캔 B 겉넓이',q:`캔 B(반지름 ${r2}) 겉넓이 = (${r2*r2}π×2) + (${sp.d2}π×${sp.h2}) = ?`,type:'pi',ans:s2,suffix:'cm²',hint:`${2*r2*r2} + ${sp.d2*sp.h2}π`},
          {tag:'3단계 · 두 겉넓이의 차',q:`|${s1}π − ${s2}π| = ?`,type:'pi',ans:diff,suffix:'cm²',hint:`큰 쪽에서 작은 쪽 빼기`,ok:`넓이 차는 ${diff}π cm²예요 (B가 재료가 적게 들어요!).`}
        ]};
    }
  },
  t3PracticeCids:['C1','C2']
});

/* ── 7차시 volume ── */
HG_TRACKS.register('volume',{
  kind:'proc',
  compoundBridgeNo:4,
  owlScenes:[
    /* [T39] 🌱 첫 부분 '다시 떠올리기'(초등 직육면체의 부피) */
    {lv:1,cap:'장면 ① 다시 떠올리기: 직육면체의 부피',svg:()=>figBox3D(4,3,5,{hl:'base1'}),beats:[
      {say:'초등학교에서 배운 <b>직육면체의 부피</b>를 다시 떠올려요. 부피는 <span class="kw">1 cm³ 쌓기나무</span>가 몇 개 들어가는지예요.',hl:'base1'},
      {say:'바닥 한 층에 가로 4개 × 세로 3개 = <span class="num">12개</span>가 깔려요. 이게 바닥의 넓이 12 cm²와 같아요.',hl:'base1'},
      {say:'이 층을 높이만큼 <span class="num">5층</span> 쌓으면 12 × 5 = <span class="num">60개</span>, 곧 <b>60 cm³</b>예요.',hl:'all'},
      {say:'가로 × 세로가 바로 <span class="kw">밑넓이</span>! 그래서 <b>부피 = 밑넓이 × 높이</b>예요. 이 생각이 모든 기둥에 그대로 쓰여요.',hl:'base1',exp:'happy'}]},
    {lv:1,cap:'장면 ② 바닥이 어떤 모양이어도 층으로 쌓아요',svg:()=>figBox3D(4,3,5,{hl:'base1'}),play:playStack,beats:[
      '이번엔 바닥이 <span class="kw">ㄱ자 모양</span>인 기둥이에요. 가로 × 세로로는 셀 수 없어요. 바닥 한 층에 쌓기나무가 <span class="num">7개</span>예요.',
      {say:'▲ ▼ 버튼으로 층을 쌓았다 뺐다 해 보세요. 쌓기나무 수가 어떻게 바뀌나요?',task:'free'},
      {say:'이번엔 거꾸로! 🎯 말한 부피가 되게 쌓아 보세요.',task:'vol'},
      {say:'바닥이 어떤 모양이어도 <b>(한 층의 개수) × (층수)</b>, 곧 <b>(밑넓이) × (높이)</b>가 부피예요. 모든 기둥에 쓸 수 있어요!',exp:'happy'}]},
    {lv:1,cap:'장면 ③ 원판을 쌓으면 원기둥!',svg:()=>figCyl3D(3,5,{hl:'base1'}),play:playDisc,beats:[
      '반지름 3 cm, 두께 1 cm인 원판이에요. 원판 1장의 부피 = 밑넓이 9π × 1 = 9π cm³예요.',
      {say:'원판을 쌓았다 뺐다 해 보세요. 부피는 어떻게 늘어나나요?',task:'free'},
      {say:'목표 부피가 되게 쌓아 보세요.',task:'vol'},
      '원기둥도 기둥이에요! 부피 = 밑면 원의 넓이 <span class="num">(r²π)</span> × <b>높이</b>.',
      {say:'가운데에 구멍을 뚫으면 부피는 어떻게 구할까요? 직접 뚫어 보세요.',task:'hole',exp:'happy'}],
      ask:{q:'구멍이 뚫린 원기둥 부피를 구할 때 바른 식은?',choices:['(바깥 밑넓이 − 안쪽 밑넓이) × 높이','바깥 밑넓이 × 높이 + 안쪽','겉넓이 × 높이'],ans:'(바깥 밑넓이 − 안쪽 밑넓이) × 높이',hint:'구멍이 뚫렸으므로 바닥 도넛 넓이를 구해 높이를 곱해요!',ok:'정확해요! 도넛 밑넓이에 높이를 곱하면 돼요.'}}
  ],
  owlSummary:['모든 기둥의 부피 = (밑넓이) × (높이)','겉넓이(cm²)와 부피(cm³) 공식 섞지 않기!','구멍 뚫리거나 잘린 기둥: (남은 밑넓이) × (높이)'],
  schemaQs:[
    {id:'vq1',q:'밑넓이가 같고 높이가 <b>2배</b>가 되면 기둥의 부피는 몇 배가 되나요?',fig:()=>({items:[{mesh:boxMesh(1.1,0.9,1.0),hl:'base1',cap:'높이 h',yaw:-0.5,pitch:0.36},{mesh:boxMesh(1.1,0.9,2.0),hl:'base1',cap:'높이 2h',yaw:-0.5,pitch:0.36}]}),choices:['2배','4배','변함없다'],ans:'2배',hint:'밑넓이 × (높이×2)를 생각해 보세요.',why:'맞아요! 높이가 2배면 부피도 2배예요.'},
    {id:'vq2',q:'원기둥의 부피가 더 크면 겉넓이도 <b>항상</b> 더 클까요?',fig:()=>figCyl3D(3,5,{noDims:true}),choices:['아니요, 모양에 따라 겉넓이는 작을 수도 있어요','부피가 크면 항상 겉넓이도 커요'],ans:'아니요, 모양에 따라 겉넓이는 작을 수도 있어요',hint:'납작하고 긴 상자 vs 정육면체 가까운 상자를 비교해 보세요.',why:'아니에요! 부피와 겉넓이는 항상 같은 순서로 크지 않아요.'},
    {id:'vq3',q:'부채꼴 기둥(케이크 한 조각)의 부피를 구하려면 밑넓이는 무엇의 넓이일까요?',fig:()=>figSectorPrism3D(6,120,5,{hl:'baseAsk',noDims:true}),choices:['부채꼴의 넓이','직사각형 넓이','원 전체 둘레'],ans:'부채꼴의 넓이',hint:'바닥에 닿는 면 모양이 부채꼴이에요.',why:'맞아요! 부채꼴 넓이 × 높이로 구해요.'}
  ],
  firstGuide:[
    {id:'vfg1',tyNo:1,title:'유형 1 · 각기둥 부피 구하기',problem:'밑면이 직각을 낀 두 변 <b>4 cm</b>, <b>6 cm</b>인 직각삼각형이고 높이가 <b>5 cm</b>인 삼각기둥 부피는?',fig:hl=>figTriPrism3D(4,6,null,5,{hl:(hl&&hl.length)?hl:'base1'}),
      wantChips:['삼각기둥 부피 (cm³)','삼각기둥 겉넓이','둘레'],wantAns:'삼각기둥 부피 (cm³)',wantHl:['base1'],
      givenChips:[{k:'a',t:'삼각형 밑넓이 4×6÷2 = 12',ok:true,hl:'base1'},{k:'b',t:'높이 5 cm',ok:true,hl:'side'},{k:'t',t:'4+6 = 10',ok:false}],
      teacherEq:'(4 × 6 ÷ 2) × 5 = 12 × 5',pairQ:'삼각기둥 밑넓이를 구할 때 왜 ÷ 2를 하나요?',pairChoices:['밑면이 삼각형이라서','기둥이라서'],pairAns:'밑면이 삼각형이라서',
      calcPrompt:'12 × 5 = ? (cm³)',calcAns:60,calcTopic:'mul',calcExplain:'12 × 5 = <b>60 cm³</b>예요.'},
    {id:'vfg2',tyNo:2,title:'유형 2 · 원기둥 부피 구하기',problem:'반지름 <b>4 cm</b>, 높이 <b>5 cm</b>인 원기둥 부피(kπ cm³)에서 k를 구하시오.',fig:hl=>figCyl3D(4,5,{hl:(hl&&hl.length)?hl:'base1'}),
      wantChips:['원기둥 부피 (π 앞 숫자)','원기둥 겉넓이','지름'],wantAns:'원기둥 부피 (π 앞 숫자)',wantHl:['base1'],
      givenChips:[{k:'a',t:'밑넓이 4π × 4 = 16π',ok:true,hl:'base1'},{k:'b',t:'높이 5 cm',ok:true,hl:'side'},{k:'t',t:'둘레 8π × 2',ok:false}],
      teacherEq:'(4π × 4) × 5 = 16π × 5',pairQ:'식에서 <b>16π</b>는 무엇의 값인가요?',pairChoices:['밑면 원의 넓이','원 둘레'],pairAns:'밑면 원의 넓이',
      calcPrompt:'16 × 5 = ? (π 앞 숫자)',calcAns:80,calcTopic:'pi',calcExplain:'16π × 5 = <b>80π cm³</b>예요.'},
    {id:'vfg3',tyNo:4,title:'유형 4 · 구멍 뚫린 원기둥 부피',problem:'바깥 반지름 5 cm, 안쪽 반지름 3 cm, 높이 4 cm인 구멍 뚫린 원기둥 부피(kπ cm³)는?',fig:()=>hollowCylTexSVG(5,3,4),
      wantChips:['남은 원기둥 부피 (π 앞 숫자)','안쪽 구멍 부피','겉넓이'],wantAns:'남은 원기둥 부피 (π 앞 숫자)',wantHl:[],
      givenChips:[{k:'a',t:'바깥 밑넓이 25π',ok:true},{k:'b',t:'구멍 밑넓이 9π',ok:true},{k:'c',t:'높이 4 cm',ok:true},{k:'t',t:'둘레 10π',ok:false}],
      teacherEq:'(25π − 9π) × 4 = 16π × 4',pairQ:'25π에서 9π를 왜 뺐나요?',pairChoices:['가운데 구멍 크기만큼 밑넓이가 비어 있어서','반지름을 2배 해서'],pairAns:'가운데 구멍 크기만큼 밑넓이가 비어 있어서',
      calcPrompt:'16 × 4 = ? (π 앞 숫자)',calcAns:64,calcTopic:'mul',calcExplain:'16π × 4 = <b>64π cm³</b>예요.'}
  ],
  stratRows:[
    ['각기둥 부피','밑넓이 × 높이','직사각형(×) · 삼각형(÷2) · 사다리꼴((윗+아랫)×h÷2)'],
    ['원기둥 부피','r²π × 높이','반둘레 × 반지름으로 밑넓이 먼저!'],
    ['잘린·구멍 기둥','큰 기둥 − 작은 기둥','남은 밑넓이에 높이를 곱해도 같아요']
  ],
  worked:{
    1:{no:1,nm:'각기둥의 부피',prob:'각기둥의 부피 구하기',fig:hl=>figTriPrism3D(4,6,null,5,{hl:(hl&&hl.length)?hl:'base1'}),steps:[{t:'① 밑넓이 구하기',hl:['base1'],body:'삼각형은 ÷ 2 꼭 하기!'},{t:'② 높이 곱하기',hl:['side'],body:'밑넓이 × 높이'},{t:'③ 단위 cm³',hl:['all'],body:'부피는 세제곱 단위예요.'}],pitfall:'⚠️ 겉넓이처럼 밑넓이에 × 2 하지 마세요!'},
    2:{no:2,nm:'원기둥의 부피',prob:'원기둥의 부피 구하기',fig:hl=>figCyl3D(4,5,{hl:(hl&&hl.length)?hl:'base1'}),steps:[{t:'① 원 밑넓이',hl:['base1'],body:'반둘레(rπ) × 반지름(r)'},{t:'② 높이 곱하기',hl:['side'],body:'r²π × 높이'},{t:'③ π 빼먹지 않기',hl:['all'],body:'숫자 뒤에 π를 붙여요.'}],pitfall:'⚠️ 지름(2r)이 주어지면 반으로 나눠 반지름부터 구해요!'},
    3:{no:3,nm:'높이 거꾸로 구하기',prob:'부피로 높이 거꾸로 구하기',fig:hl=>figCyl3D(3,'?',{hl:(hl&&hl.length)?hl:'base1'}),steps:[{t:'① 밑넓이 구하기',hl:['base1'],body:'알려 준 치수로 밑넓이 먼저 계산'},{t:'② 부피 ÷ 밑넓이',hl:['side'],body:'부피를 밑넓이로 나누면 높이!'},{t:'③ 검산하기',hl:['all'],body:'밑넓이 × 높이 = 부피인지 확인'}],pitfall:'⚠️ π로 나눌 때는 양쪽 π가 약분되어 높이에는 π가 없어요!'},
    4:{no:4,nm:'잘라 낸 기둥 부피',prob:'구멍 뚫린/잘린 기둥의 부피',fig:()=>hollowCylTexSVG(5,3,4),steps:[{t:'① 남은 밑넓이 구하기',hl:[],body:'바깥 밑넓이 − 잘린 밑넓이'},{t:'② 높이 곱하기',hl:[],body:'남은 밑넓이 × 높이'},{t:'③ 큰 기둥 − 작은 기둥과 같음',hl:[],body:'둘 중 편한 방법을 써요.'}],pitfall:'⚠️ 뚫린 원기둥에서 반지름끼리 먼저 빼고 제곱하면 ✕! 각각 제곱 후 빼요.'}
  },
  compoundList:[
    {id:'C1',nm:'복합 ① · 부채꼴 기둥(케이크 조각) 부피',sub:'부채꼴 밑넓이 구하고 높이 곱하기'},
    {id:'C2',nm:'복합 ② · 직사각형 두 변 축 회전 부피 차 |V−W|',sub:'가로 축(r=세로, h=가로)과 세로 축(r=가로, h=세로) 부피 비교'}
  ],
  genCompound:{
    C1:seed=>{
      const r=(seed*1664525+1013904223)>>>0;
      const specs=[[6,120,5],[6,90,6],[4,90,7],[3,120,8],[6,60,9]];
      const [rad,th,h]=specs[r%specs.length],base=rad*rad*th/360,V=base*h;
      return{id:'C1',combo:[2,1],comboWhy:'① 부채꼴 밑넓이(원의 일부)를 구하고(유형 2) → ② 높이 곱해 부피 계산(유형 1)',ptype:'volume:c1',
        title:`밑면이 반지름 <b>${rad} cm</b>, 중심각 <b>${th}°</b>인 부채꼴이고 높이가 <b>${h} cm</b>인 부채꼴 기둥의 <b>부피</b>를 구하시오.`,
        fig:figSectorPrism3D(rad,th,h,{hl:'base1'}),finalQ:'부채꼴 기둥의 부피는 몇 cm³인가요?',
        steps:[
          {tag:'1단계 · 부채꼴 밑넓이',q:`반지름 ${rad} cm, 중심각 ${th}°인 부채꼴 밑넓이는? (${rad*rad}π × ${th}/360)`,type:'pi',ans:base,suffix:'cm²',hint:`${rad*rad} ÷ ${360/th}π`},
          {tag:'2단계 · 부피 = 밑넓이 × 높이',q:`${base}π × ${h} = ?`,type:'pi',ans:V,suffix:'cm³',hint:`${base} × ${h}π`,ok:`${V}π cm³`}
        ]};
    },
    C2:seed=>{
      const r=(seed*22695477+1)>>>0,specs=[[4,6],[3,6],[4,8],[5,8],[6,9]];
      const [a,b]=specs[r%specs.length],vHor=b*b*a,vVer=a*a*b,diff=Math.abs(vHor-vVer);
      return{id:'C2',combo:[2,4],comboWhy:'① 두 방향 원기둥 부피를 각각 구하고(유형 2) → ② 두 부피 차이 계산(유형 4)',ptype:'volume:c2',
        title:`가로 <b>${a} cm</b>, 세로 <b>${b} cm</b>인 직사각형을 가로를 축으로 1회전 시킨 부피 V, 세로를 축으로 1회전 시킨 부피 W의 차 <b>V − W</b>를 구하시오.`,
        fig:{svg:()=>rectTwoAxesSVG(a,b)},finalQ:'V − W의 값은 몇 cm³인가요?',
        steps:[
          {tag:'1단계 · 가로를 축(반지름 '+b+', 높이 '+a+') 부피 V',q:`V = ${b*b}π × ${a} = ?`,type:'pi',ans:vHor,suffix:'cm³',hint:`반지름이 ${b} cm, 높이가 ${a} cm예요.`},
          {tag:'2단계 · 세로를 축(반지름 '+a+', 높이 '+b+') 부피 W',q:`W = ${a*a}π × ${b} = ?`,type:'pi',ans:vVer,suffix:'cm³',hint:`반지름이 ${a} cm, 높이가 ${b} cm예요.`},
          {tag:'3단계 · 두 부피의 차 V − W',q:`${vHor}π − ${vVer}π = ?`,type:'pi',ans:diff,suffix:'cm³',hint:`${vHor} − ${vVer}π`,ok:`두 부피의 차는 ${diff}π cm³예요!`}
        ]};
    }
  },
  t3PracticeCids:['C1','C2']
});

/* ── 8차시 conearea · 각뿔의 겉넓이 (T35: 원뿔은 9차시 conearea2로) ── */
HG_TRACKS.register('conearea',{
  kind:'proc',
  owlScenes:[
    {lv:1,cap:'장면 ① 정사각뿔을 펼쳐 면 세기',svg:()=>figPyr3D(4,4,null,5,{hl:'all'}),play:playPyrNet,beats:[
      '밑면이 한 변 4 cm인 정사각형, 옆면이 높이 5 cm인 삼각형으로 된 정사각뿔을 위에서 내려다봤어요.',
      {say:'빨간 점을 끌어 옆면을 바닥까지 펼쳐 보세요.',task:'open'},
      {say:'펼친 전개도에서 면을 하나씩 눌러 세어 보세요. 밑면은 몇 개인가요?',task:'count'},
      '기둥은 밑면이 2개였지만 뿔은 <span class="kw">밑면이 1개뿐</span>! 그래서 <b>(뿔의 겉넓이) = (밑넓이) + (옆넓이)</b>예요.',
      {say:'옆면 삼각형 1개는 4 × 5 ÷ 2 = 10 cm², 4개면 40 cm². 밑넓이 16 cm²를 더하면 겉넓이 56 cm²!',exp:'happy'}]},
    {lv:1,cap:'장면 ② 밑면이 바뀌면 옆면은 몇 개?',svg:()=>figPyr3D(4,4,null,5,{hl:'all'}),play:playPyrN,beats:[
      '이번엔 밑면 모양을 바꿔 볼게요. 펼친 전개도로 보면 세기 쉬워요.',
      {say:'버튼으로 밑면을 삼각형 · 오각형 · 육각형으로 바꿔 보세요. 옆면 삼각형은 몇 개가 되나요?',task:'kinds'},
      '옆면 삼각형의 수 = <span class="kw">밑면의 변의 수</span>! n각뿔은 옆면이 n개, 밑면은 언제나 <b>1개</b>예요.',
      {say:'그래서 각뿔의 겉넓이 = <b>밑넓이 + 옆면 삼각형 n개의 넓이</b>예요.',exp:'happy'}],
      ask:{q:'정사각뿔의 겉넓이를 구하는 바른 식은?',choices:['밑넓이 + 삼각형 넓이 × 4','밑넓이 × 2 + 삼각형 넓이 × 4','밑넓이 + 삼각형 넓이','삼각형 넓이 × 4'],ans:'밑넓이 + 삼각형 넓이 × 4',hint:'뿔은 밑면이 1개, 옆면 삼각형은 4개예요.',ok:'정확해요! 밑넓이 1번 + 옆면 삼각형 4개예요.'}}
  ],
  owlSummary:['뿔 겉넓이 = 밑넓이(1개!) + 옆넓이','정사각뿔 옆넓이 = 삼각형 1개(÷2) × 4'],
  schemaQs:[
    {id:'caq4',q:'정사각뿔의 겉넓이를 구할 때 <b>밑넓이</b>는 몇 번 더할까요?',fig:()=>figPyr3D(4,4,null,5,{hl:'all'}),choices:['1번만','2번 (위아래)'],ans:'1번만',hint:'뿔은 아래에만 밑면이 1개 있어요.',why:'맞아요! 기둥만 2번, 뿔은 1번만 더해요.'},
    {id:'caq5',q:'정사각뿔의 옆면은 어떤 도형이 몇 개 있나요?',fig:()=>figPyr3D(4,4,null,5,{hl:'all'}),choices:['삼각형 4개','사각형 4개'],ans:'삼각형 4개',hint:'꼭짓점에서 밑면의 네 변으로 면이 내려와요.',why:'맞아요! 밑면의 변 4개마다 삼각형이 하나씩 있어요.'},
    {id:'caq6',q:'옆면 삼각형 1개의 넓이는 (밑변) × (높이)에 무엇을 더 해야 하나요?',fig:()=>figPyr3D(4,4,null,5,{hl:'all'}),choices:['÷ 2','× 2'],ans:'÷ 2',hint:'삼각형은 직사각형의 반이에요.',why:'맞아요! 삼각형 넓이는 ÷ 2를 꼭 해요.'}
  ],
  firstGuide:[
    {id:'cafg1',tyNo:1,title:'유형 1 · 정사각뿔 겉넓이',problem:'밑면이 한 변 <b>4 cm</b>인 정사각형, 옆면 삼각형 높이가 <b>5 cm</b>인 정사각뿔의 겉넓이는?',fig:hl=>figPyr3D(4,4,null,5,{hl:(hl&&hl.length)?hl:'all'}),
      wantChips:['정사각뿔 겉넓이','밑넓이만','부피'],wantAns:'정사각뿔 겉넓이',wantHl:['all'],
      givenChips:[{k:'a',t:'밑넓이 4×4 = 16',ok:true,hl:'base'},{k:'b',t:'삼각형 1개 4×5÷2 = 10',ok:true,hl:'side'},{k:'c',t:'옆면 4개 = 40',ok:true,hl:'side'},{k:'t',t:'밑넓이 × 2',ok:false}],
      teacherEq:'16 + (10 × 4) = 16 + 40',pairQ:'삼각형 10에 왜 <b>4</b>를 곱하고, 밑넓이 16은 1번만 더하나요?',pairChoices:['사각뿔은 옆면 4개, 밑면 1개니까','정육면체라서'],pairAns:'사각뿔은 옆면 4개, 밑면 1개니까',
      calcPrompt:'16 + 40 = ? (cm²)',calcAns:56,calcTopic:'surf',calcExplain:'16 + 40 = <b>56 cm²</b>예요.'},
  ],
  stratRows:[
    ['정사각뿔 겉넓이','밑 1개 + 삼각형 × 4','삼각형 넓이 ÷ 2 빼먹지 않기']
  ],
  worked:{
    1:{no:1,nm:'정사각뿔 겉넓이',prob:'정사각뿔 겉넓이 구하기',fig:hl=>figPyr3D(4,4,null,5,{hl:(hl&&hl.length)?hl:'all'}),steps:[{t:'① 밑넓이 (1개)',hl:['base'],body:'한 변 × 한 변'},{t:'② 삼각형 × 4',hl:['side'],body:'(밑변 × 옆면 높이 ÷ 2) × 4'},{t:'③ 더하기',hl:['all'],body:'밑넓이 + 옆넓이'}],pitfall:'⚠️ 삼각형 ÷ 2와 밑면 1개를 헷갈리지 마세요!'}
  },
  compoundList:[
    {id:'C3',nm:'복합 ② · 밑면 없는 정사각뿔 텐트의 천 넓이',sub:'밑넓이는 빼고 옆면 삼각형 4개만 더하기'},
    {id:'C2',nm:'복합 ② · 정사각뿔 겉넓이로 옆면 높이 거꾸로 구하기',sub:'겉넓이에서 밑넓이를 빼고 삼각형 높이 구하기'}
  ],
  genCompound:{
    C3:seed=>{
      const r0=(seed*2654435761+5)>>>0,a=[4,6,8][r0%3],sh=[5,6,7,9][(r0>>>4)%4],tri=a*sh/2,ans=tri*4;
      return{id:'C3',combo:[1,1],comboWhy:'① 옆면 삼각형 1개 넓이를 구하고 → ② 4개를 더하되 밑넓이는 넣지 않기(유형 1)',ptype:'conearea:c3',
        title:`밑면이 한 변 <b>${a} m</b>인 정사각형이고 옆면 삼각형의 높이가 <b>${sh} m</b>인 정사각뿔 모양 텐트를 만들어요. 바닥 없이 옆면만 천으로 만들 때 필요한 천의 넓이를 구하시오.`,
        fig:figPyr3D(a,a,null,sh,{hl:'all'}),finalQ:'필요한 천의 넓이는 몇 m²인가요?',
        steps:[
          {tag:'1단계 · 옆면 삼각형 1개',q:`${a} × ${sh} ÷ 2 = ?`,type:'num',ans:tri,suffix:'m²',hint:'삼각형은 ÷ 2'},
          {tag:'2단계 · 삼각형 4개 (바닥 없음)',q:`${tri} × 4 = ?`,type:'num',ans,suffix:'m²',hint:`${tri} × 4`,ok:`천은 ${ans} m²가 필요해요.`}
        ]};
    },
    C2:seed=>{
      const r=(seed*22695477+1)>>>0,a=[6,8,10][r%3],sh=4+(r>>>3)%5,validSh=(a*sh)%2===0?sh:sh+1;
      const B=a*a,S=B+4*(a*validSh/2),side=S-B;
      return{id:'C2',combo:[1,1],comboWhy:'① 정사각뿔 전체 겉넓이에서 밑넓이를 빼고(유형 1) → ② 방정식으로 높이 거꾸로 구하기(유형 4)',ptype:'conearea:c2',
        title:`밑면 한 변이 <b>${a} cm</b>이고 겉넓이가 <b>${S} cm²</b>인 정사각뿔의 <b>옆면 삼각형 높이 x</b>를 구하시오.`,
        fig:figPyr3D(a,a,null,'x',{askS:true}),finalQ:'옆면 삼각형의 높이 x는 몇 cm인가요?',
        steps:[
          {tag:'1단계 · 옆넓이 구하기',q:`전체 겉넓이(${S}) − 밑넓이(${B}) = ?`,type:'num',ans:side,suffix:'cm²',hint:`${S} − ${B}`},
          {tag:'2단계 · 삼각형 높이 x 구하기',q:`삼각형 1개 넓이는 ${side}÷4 = ${side/4} cm²예요. (${a} × x ÷ 2 = ${side/4}) → x는?`,type:'num',ans:validSh,suffix:'cm',hint:`(${side/4} × 2) ÷ ${a}`,ok:`x = ${validSh} cm`}
        ]};
    }
  },
  t3PracticeCids:['C2','C3']
});

/* ── 9차시 conearea2 · 원뿔의 겉넓이 (T35) ── */
HG_TRACKS.register('conearea2',{
  kind:'proc',
  compoundBridgeNo:3,
  owlScenes:[
    {lv:1,cap:'장면 ① 원뿔 옆면을 굴려 찍으면 부채꼴!',svg:()=>figCone3D(2,null,6,{hl:'all'}),play:playConeRoll,beats:[
      '밑면의 반지름이 2 cm, 모선이 6 cm인 원뿔의 옆면에 물감을 바르고 바닥에 눕혀요. 위에서 내려다본 모습이에요.',
      {say:'원뿔을 끌어서 굴려 보세요. 뾰족한 꼭짓점은 제자리예요. 🎯 빨간 점이 다시 바닥에 닿으면 딱 한 바퀴!',task:'roll'},
      '찍힌 자국은 <b>부채꼴</b>이에요! 부채꼴의 반지름은 바닥에 닿아 있던 <span class="kw">모선</span> 6 cm예요.',
      '부채꼴의 호는 밑면이 한 바퀴 굴러간 길이예요. 그래서 <b>부채꼴의 호 = 밑면의 둘레</b> = 지름 × π = <span class="num">4π cm</span>!',
      {say:'원뿔을 펼치면 밑면 <span class="kw">원 1개</span>와 옆면 <span class="kw">부채꼴 1개</span>예요. 호와 밑면 둘레가 딱 맞닿지요?',exp:'happy'}]},
    {lv:1,cap:'장면 ② 원뿔 옆넓이 = (호의 반) × 모선!',say:'원뿔을 펼치면 옆면이 부채꼴! 부채꼴의 호 = 밑면 둘레(<span class="num">지름 × π</span>).<br>따라서 옆넓이 = <span class="num">(호의 반) × (모선)</span> = <span class="num">r × l × π</span>!',svg:()=>coneNetSVG(3,5),
      ask:{q:'밑면 반지름 4 cm, 높이 3 cm, 모선 5 cm인 원뿔의 겉넓이를 구할 때 <b>옆넓이</b>에 쓸 길이는?',choices:['모선 5 cm','높이 3 cm','지름 8 cm'],ans:'모선 5 cm',hint:'전개도를 펼쳤을 때 부채꼴의 반지름이 되는 기울어진 선분이에요!',ok:'정확해요! 겉넓이는 모선 5 cm를 써서 4π × 5 = 20π cm²예요.'}}
  ],
  owlSummary:['원뿔 겉넓이 = 밑넓이(r²π) + 옆넓이','옆면은 부채꼴! 부채꼴 호 = 밑면 둘레','원뿔 옆넓이 = (호의 반) × 모선 = r l π (높이 쓰지 않기!)'],
  schemaQs:[
    {id:'caq1',q:'원뿔의 겉넓이를 구할 때 <b>밑넓이</b>는 몇 번 더할까요?',fig:()=>figCone3D(3,null,5,{hl:'baseAsk',noDims:true}),choices:['1번만','2번 (위아래)'],ans:'1번만',hint:'원뿔은 아래에만 원이 1개 있어요.',why:'맞아요! 기둥만 2번, 뿔은 1번만 더해요.'},
    {id:'caq2',q:'원뿔에서 높이 8 cm, 모선 10 cm일 때 <b>옆넓이</b>를 구하려면 어느 길이를 쓰나요?',fig:()=>figCone3D(6,8,10),choices:['모선 10 cm','높이 8 cm'],ans:'모선 10 cm',hint:'펼친 전개도에서 부채꼴의 반지름은 모선이에요.',why:'맞아요! 겉넓이에는 반드시 모선 길이를 써요.'},
    {id:'caq3',q:'"원뿔 전개도에서 옆면은 삼각형이다." 맞나요?',fig:()=>figCone3D(4,null,8,{hl:'side',noDims:true}),choices:['아니요, 부채꼴이에요','맞아요, 삼각형이에요'],ans:'아니요, 부채꼴이에요',hint:'밑면 원을 감싸는 테두리가 굽은 호예요.',why:'아니에요! 원뿔의 옆면은 부채꼴, 각뿔의 옆면이 삼각형이에요.'}
  ],
  firstGuide:[
    {id:'cafg2',tyNo:1,title:'유형 1 · 원뿔 겉넓이',problem:'밑면 반지름 <b>4 cm</b>, 모선 <b>6 cm</b>인 원뿔의 겉넓이(kπ cm²)에서 k를 구하시오.',fig:hl=>figCone3D(4,null,6,{hl:(hl&&hl.length)?hl:'all'}),
      wantChips:['원뿔 겉넓이 (π 앞 숫자)','부채꼴 중심각','원뿔 부피'],wantAns:'원뿔 겉넓이 (π 앞 숫자)',wantHl:['all'],
      givenChips:[{k:'a',t:'밑넓이 16π',ok:true,hl:'base'},{k:'b',t:'옆넓이 4π × 6 = 24π',ok:true,hl:'side'},{k:'t',t:'밑넓이 16π × 2',ok:false}],
      teacherEq:'16π + (4π × 6) = 16π + 24π',pairQ:'옆넓이 <b>4π × 6</b>에서 4π는 무엇인가요?',pairChoices:['밑면 둘레(8π)의 반(=호의 반)','지름'],pairAns:'밑면 둘레(8π)의 반(=호의 반)',
      calcPrompt:'16 + 24 = ? (π 앞 숫자)',calcAns:40,calcTopic:'pi',calcExplain:'16π + 24π = <b>40π cm²</b>예요.'},
    {id:'cafg3',tyNo:2,title:'유형 2 · 원뿔 전개도 부채꼴 중심각',problem:'밑면 반지름 <b>3 cm</b>, 모선 <b>9 cm</b>인 원뿔의 옆면 부채꼴 중심각은?',fig:()=>coneNetSVG(3,9,{askAng:true}),
      wantChips:['옆면 부채꼴 중심각 (°)','겉넓이','부피'],wantAns:'옆면 부채꼴 중심각 (°)',wantHl:[],
      givenChips:[{k:'a',t:'밑면 둘레 6π cm',ok:true},{k:'b',t:'큰 원 둘레 18π cm',ok:true},{k:'t',t:'삼각형 넓이',ok:false}],
      teacherEq:'360° × (6π / 18π) = 360° × (1/3)',pairQ:'비율 <b>6π / 18π</b>를 약분하면 몇 분의 몇인가요?',pairChoices:['1/3','1/2'],pairAns:'1/3',
      calcPrompt:'360 ÷ 3 = ? (°)',calcAns:120,calcTopic:'frac',calcExplain:'360° × 1/3 = <b>120°</b>예요.'}
  ],
  stratRows:[
    ['원뿔 겉넓이','r²π + (호의 반)×모선','호 = 2rπ → 호의 반 = rπ → rπ×모선'],
    ['전개도 중심각','360° × (r / 모선)','밑면 둘레 / 큰 원 둘레 = r / 모선']
  ],
  worked:{
    1:{no:1,nm:'원뿔 겉넓이',prob:'밑면 반지름 r, 모선 l 원뿔 겉넓이',fig:hl=>figCone3D(4,null,6,{hl:(hl&&hl.length)?hl:'all'}),steps:[{t:'① 밑넓이 = r²π',hl:['base'],body:'반둘레 × 반지름'},{t:'② 옆넓이 = (호의 반) × 모선',hl:['side'],body:'rπ × 모선'},{t:'③ 더하기',hl:['all'],body:'두 값의 π 계수 합산'}],pitfall:'⚠️ 높이가 같이 주어지면 옆넓이엔 반드시 "모선"을 써요!'},
    2:{no:2,nm:'원뿔 전개도 중심각',prob:'밑면 반지름 r, 모선 l → 중심각',fig:()=>coneNetSVG(3,9,{askAng:true}),steps:[{t:'① 밑면 둘레',hl:[],body:'2rπ'},{t:'② 모선 원 둘레',hl:[],body:'2lπ'},{t:'③ 360° × 비율',hl:[],body:'360° × (r/l)'}],pitfall:'⚠️ 분모에 반지름이 아니라 "모선"이 들어가야 해요!'},
    3:{no:3,nm:'뿔대의 겉넓이',prob:'원뿔대·사각뿔대의 겉넓이 구하기',fig:hl=>figFrustCone3D(6,3,10,5,{hl:(hl&&hl.length)?hl:'all'}),steps:[{t:'① 위아래 두 밑넓이',hl:['base'],body:'크기가 다른 두 밑면 모두 더하기'},{t:'② 옆넓이',hl:['side'],body:'큰 부채꼴 − 작은 부채꼴 (또는 사다리꼴 4개)'},{t:'③ 합산',hl:['all'],body:'두 밑넓이 + 옆넓이'}],pitfall:'⚠️ 뿔대는 뿔과 달리 밑면이 2개(위+아래)예요!'}
  },
  compoundList:[
    {id:'C1',nm:'복합 ① · 모선과 높이 구별해 원뿔 겉넓이 구하기',sub:'높이와 모선이 함께 나올 때 모선을 골라 겉넓이 계산'},
    {id:'C3',nm:'복합 ③ · 원뿔 n바퀴 굴려 제자리 겉넓이',sub:'큰 원 둘레 = 밑면 둘레 × n으로 모선 찾고 겉넓이 구하기'}
  ],
  genCompound:{
    C1:seed=>{
      const r=(seed*1664525+1013904223)>>>0,specs=[[3,4,5],[6,8,10],[5,12,13]];
      const [rad,h,l]=specs[r%specs.length],B=rad*rad,L=rad*l,S=B+L;
      return{id:'C1',combo:[1,2],comboWhy:'① 높이·모선 중 모선을 골라 옆넓이 계산(유형 1) → ② 전개도 구조 연결(유형 2)',ptype:'conearea2:c1',
        title:`밑면 반지름 <b>${rad} cm</b>, 높이 <b>${h} cm</b>, 모선 <b>${l} cm</b>인 원뿔의 <b>겉넓이</b>를 구하시오.`,
        fig:figCone3D(rad,h,l),finalQ:'원뿔의 겉넓이는 몇 cm²인가요?',
        steps:[
          {tag:'1단계 · 옆넓이에 쓸 길이 고르기',q:'옆면 부채꼴의 반지름이 되는 길이는 높이('+h+')와 모선('+l+') 중 무엇인가요?',type:'num',ans:l,suffix:'cm',hint:'전개도를 펼쳤을 때 부채꼴의 반지름은 모선이에요!'},
          {tag:'2단계 · 밑넓이 + 옆넓이',q:`밑넓이(${B}π) + 옆넓이(${rad}π×${l}=${L}π) = ?`,type:'pi',ans:S,suffix:'cm²',hint:`${B} + ${L}π`,ok:`${S}π cm²`}
        ]};
    },
    C3:seed=>{
      const r=(seed*1103515245+12345)>>>0,rad=2+(r%4),k=2+(r>>>3)%3,l=rad*k,B=rad*rad,L=rad*l,S=B+L;
      return{id:'C3',combo:[2,1],comboWhy:'① 회전 수로 모선의 길이를 먼저 구하고(유형 2) → ② 원뿔 겉넓이 계산(유형 1)',ptype:'conearea2:c3',
        title:`밑면 반지름이 <b>${rad} cm</b>인 원뿔을 평면 위에서 꼭짓점을 고정하고 굴렸더니 딱 <b>${k}바퀴</b> 돌았을 때 제자리로 왔어요. 이 원뿔의 <b>겉넓이</b>를 구하시오.`,
        fig:figCone3D(rad,null,'?',{askL:true}),finalQ:'원뿔의 겉넓이는 몇 cm²인가요?',
        steps:[
          {tag:'1단계 · 모선의 길이 찾기',q:`모선 반지름 큰 원 둘레 = 밑면 둘레 × ${k}이므로 모선 l = ${rad} × ${k} = ?`,type:'num',ans:l,suffix:'cm',hint:`${rad} × ${k}`},
          {tag:'2단계 · 겉넓이 구하기',q:`밑넓이(${B}π) + 옆넓이(${rad}π×${l}=${L}π) = ?`,type:'pi',ans:S,suffix:'cm²',hint:`${B} + ${L}π`,ok:`${S}π cm²`}
        ]};
    }
  },
  t3PracticeCids:['C1','C3']
});

/* ── 10차시 cone ── */
HG_TRACKS.register('cone',{
  kind:'proc',
  compoundBridgeNo:4,
  owlScenes:[
    {lv:1,cap:'장면 ① 원뿔 컵으로 몇 번 부으면 가득 찰까?',svg:()=>({items:[figCyl3D(3,5,{cap:'원기둥',noDims:true}),figCone3D(3,5,null,{cap:'원뿔',noDims:true})]}),play:playPour,beats:[
      '원기둥 그릇과 원뿔 컵이 있어요. <span class="kw">밑면도 똑같고 높이도 똑같아요</span>.',
      {say:'원뿔 컵에 물을 가득 담아 원기둥 그릇에 부어요. 🎯 몇 번 부으면 가득 찰까요? 먼저 짐작해 보세요.',task:'guess'},
      {say:'이제 직접 부어 봐요! 🥤 버튼을 눌러요.',task:'pour'},
      {say:'딱 <span class="num">3번</span>이에요. 원뿔 부피는 원기둥의 <b>⅓</b>! 각뿔도 똑같아서 <b>(뿔의 부피) = (밑넓이) × (높이) ÷ 3</b>이에요.',exp:'happy'}]},
    {lv:1,cap:'장면 ② 모선이 아니라 수직 높이! · 뿔대는 큰 뿔 − 작은 뿔',svg:()=>figFrustCone3D(6,3,8,4),play:playFrust,beats:[
      '밑면의 반지름이 6 cm인 원뿔이에요. 그림에 8 cm, 10 cm인 선분이 있어요.',
      {say:'부피를 구할 때 쓰는 높이는 어느 선일까요? 그림에서 눌러 보세요.',task:'h'},
      '부피에는 <span class="warn">수직 높이</span> 8 cm를 써요(10 cm는 모선). 큰 원뿔 부피 = 36π × 8 ÷ 3 = 96π cm³.',
      {say:'빨간 칼을 끌어 원뿔을 밑면과 평행하게 잘라 보세요. 위에 작은 원뿔, 아래에 원뿔대가 생겨요.',task:'cut'},
      {say:'원뿔대 부피 = <span class="kw">큰 원뿔 − 작은 원뿔</span> = 96π − 12π = 84π cm³! 이렇게 빼면 실수가 없어요.',exp:'happy'}],
      ask:{q:'밑면의 반지름 3 cm, 높이 5 cm인 원뿔의 부피는?',choices:['15π cm³','45π cm³','30π cm³'],ans:'15π cm³',hint:'밑넓이(9π) × 높이(5)를 구한 뒤 ÷ 3을 꼭 해요!',ok:'정확해요! 45π ÷ 3 = 15π cm³예요.'}}
  ],
  owlSummary:['뿔의 부피 = (밑넓이) × (높이) ÷ 3 (÷ 3 잊지 마세요!)','원뿔 부피 = r²π × 높이 ÷ 3 (수직 높이 사용)','뿔대 부피 = 큰 뿔 부피 − 작은 뿔 부피'],
  schemaQs:[
    {id:'cq1',q:'밑넓이와 높이가 같은 원기둥 부피가 <b>30π cm³</b>일 때 원뿔 부피는?',fig:()=>({items:[figCyl3D(3,5,{cap:'원기둥 (30π)',noDims:true}),figCone3D(3,5,null,{cap:'원뿔 (?)',noDims:true})]}),choices:['10π cm³','30π cm³','90π cm³'],ans:'10π cm³',hint:'원뿔은 같은 원기둥의 1/3이에요.',why:'맞아요! 30π ÷ 3 = 10π cm³예요.'},
    {id:'cq2',q:'원뿔대의 부피를 구하려면 어떻게 계산할까요?',fig:()=>figFrustCone3D(6,3,8,4,{noDims:true}),choices:['큰 원뿔 부피 − 작은 원뿔 부피','(윗밑넓이+아랫밑넓이)×높이 ÷ 3'],ans:'큰 원뿔 부피 − 작은 원뿔 부피',hint:'자르기 전 큰 뿔에서 위쪽 뾰족한 작은 뿔을 빼요.',why:'맞아요! 큰 뿔 − 작은 뿔로 구해요.'},
    {id:'cq3',q:'뿔의 높이가 반지름 3 cm, 모선 5 cm, 수직 높이 4 cm로 주어졌을 때 부피 식에 넣는 높이는?',fig:()=>figCone3D(3,4,5),choices:['수직 높이 4 cm','모선 5 cm'],ans:'수직 높이 4 cm',hint:'부피는 바닥에서 꼭대기까지의 똑바른 높이를 써요.',why:'맞아요! 겉넓이는 모선, 부피는 수직 높이예요.'}
  ],
  firstGuide:[
    {id:'cfg1',tyNo:1,title:'유형 1 · 각뿔 부피 구하기',problem:'밑면이 <b>4 cm × 5 cm</b> 직사각형이고 높이가 <b>6 cm</b>인 사각뿔 부피는?',fig:hl=>figPyr3D(4,5,6,null,{hl:(hl&&hl.length)?hl:'base'}),
      wantChips:['사각뿔 부피 (cm³)','사각뿔 겉넓이','모서리 수'],wantAns:'사각뿔 부피 (cm³)',wantHl:['base'],
      givenChips:[{k:'a',t:'밑넓이 4×5 = 20',ok:true,hl:'base'},{k:'b',t:'높이 6 cm',ok:true,hl:'all'},{k:'c',t:'뿔이라 ÷ 3',ok:true},{k:'t',t:'사다리꼴',ok:false}],
      teacherEq:'(4 × 5) × 6 ÷ 3 = 120 ÷ 3',pairQ:'식 마지막에 왜 <b>÷ 3</b>을 붙였나요?',pairChoices:['뿔의 부피는 같은 기둥의 1/3이라서','밑면 변이 3개라서'],pairAns:'뿔의 부피는 같은 기둥의 1/3이라서',
      calcPrompt:'120 ÷ 3 = ? (cm³)',calcAns:40,calcTopic:'div',calcExplain:'120 ÷ 3 = <b>40 cm³</b>예요.'},
    {id:'cfg2',tyNo:2,title:'유형 2 · 원뿔 부피 구하기',problem:'밑면 반지름 <b>3 cm</b>, 높이 <b>7 cm</b>인 원뿔 부피(kπ cm³)에서 k를 구하시오.',fig:hl=>figCone3D(3,7,null,{hl:(hl&&hl.length)?hl:'base'}),
      wantChips:['원뿔 부피 (π 앞 숫자)','원뿔 겉넓이','전개도 중심각'],wantAns:'원뿔 부피 (π 앞 숫자)',wantHl:['base'],
      givenChips:[{k:'a',t:'원 밑넓이 9π',ok:true,hl:'base'},{k:'b',t:'높이 7 cm',ok:true,hl:'all'},{k:'c',t:'÷ 3',ok:true},{k:'t',t:'× 2',ok:false}],
      teacherEq:'9π × 7 ÷ 3 = 3π × 7',pairQ:'계산에서 9를 먼저 3으로 약분하면 어떻게 편해지나요?',pairChoices:['3 × 7만 하면 돼서 쉬워요','답이 커져요'],pairAns:'3 × 7만 하면 돼서 쉬워요',
      calcPrompt:'3 × 7 = ? (π 앞 숫자)',calcAns:21,calcTopic:'fracbase',calcExplain:'9π × 7 ÷ 3 = <b>21π cm³</b>예요.'},
    {id:'cfg3',tyNo:4,title:'유형 4 · 원뿔대 부피 구하기',problem:'큰 원뿔(r=6, h=8)에서 위쪽 작은 원뿔(r=3, h=4)을 잘라 낸 원뿔대 부피(kπ cm³)는?',fig:()=>figFrustCone3D(6,3,8,4),
      wantChips:['원뿔대 부피 (π 앞 숫자)','작은 원뿔 부피만','겉넓이'],wantAns:'원뿔대 부피 (π 앞 숫자)',wantHl:[],
      givenChips:[{k:'a',t:'큰 원뿔 36π×8÷3 = 96π',ok:true},{k:'b',t:'작은 원뿔 9π×4÷3 = 12π',ok:true},{k:'t',t:'두 부피 더하기',ok:false}],
      teacherEq:'큰 원뿔 96π − 작은 원뿔 12π',pairQ:'왜 큰 원뿔에서 작은 원뿔을 <b>뺐나요</b>?',pairChoices:['위쪽 작은 원뿔을 잘라 내고 남은 입체라서','작은 뿔이 아래에 있어서'],pairAns:'위쪽 작은 원뿔을 잘라 내고 남은 입체라서',
      calcPrompt:'96 − 12 = ? (π 앞 숫자)',calcAns:84,calcTopic:'sub',calcExplain:'96π − 12π = <b>84π cm³</b>예요.'}
  ],
  stratRows:[
    ['각뿔·원뿔 부피','(밑넓이 × 높이) ÷ 3','÷ 3 전 먼저 약분하면 훨씬 쉬워요'],
    ['부피 → 높이 거꾸로 구하기','부피 × 3 → ÷ 밑넓이','원기둥 부피로 되돌린 뒤 밑넓이로 나누기'],
    ['뿔대 부피','큰 뿔 − 작은 뿔','각각 (밑넓이×높이÷3) 구해서 빼기']
  ],
  worked:{
    1:{no:1,nm:'각뿔의 부피',prob:'사각뿔·삼각뿔 부피 구하기',fig:hl=>figPyr3D(4,5,6,null,{hl:(hl&&hl.length)?hl:'base'}),steps:[{t:'① 밑넓이',hl:['base'],body:'삼각형이면 ÷ 2 먼저!'},{t:'② × 높이',hl:['all'],body:'기둥 부피 계산'},{t:'③ ÷ 3',hl:['all'],body:'뿔이므로 반드시 ÷ 3!'}],pitfall:'⚠️ 삼각뿔에서 밑넓이 ÷ 2와 뿔 ÷ 3 둘 다 빠뜨리지 마세요!'},
    2:{no:2,nm:'원뿔의 부피',prob:'원뿔의 부피 구하기',fig:hl=>figCone3D(3,5,null,{hl:(hl&&hl.length)?hl:'base'}),steps:[{t:'① 원 밑넓이 r²π',hl:['base'],body:'반둘레 × 반지름'},{t:'② × 높이 ÷ 3',hl:['all'],body:'먼저 3으로 약분하면 계산이 간단해요.'},{t:'③ π 확인',hl:['all'],body:'계수 뒤에 π 붙이기'}],pitfall:'⚠️ 반지름 자리에 지름을 그대로 넣는 실수 주의!'},
    3:{no:3,nm:'뿔 높이 거꾸로 구하기',prob:'부피를 알 때 뿔의 높이 구하기',fig:hl=>figCone3D(3,'?',null,{askH:true,hl:(hl&&hl.length)?hl:'base'}),steps:[{t:'① × 3 해서 기둥으로',hl:['all'],body:'뿔 부피 × 3 = 같은 밑면 기둥 부피'},{t:'② ÷ 밑넓이',hl:['base'],body:'기둥 부피 ÷ 밑넓이 = 높이'},{t:'③ 검산',hl:['all'],body:'밑넓이 × 높이 ÷ 3 확인'}],pitfall:'⚠️ 3을 안 곱하고 바로 밑넓이로 나누면 답이 1/3로 작게 나와요!'},
    4:{no:4,nm:'뿔대의 부피',prob:'원뿔대·사각뿔대의 부피 구하기',fig:()=>figFrustCone3D(6,3,8,4),steps:[{t:'① 큰 뿔 부피',hl:[],body:'전체 반지름·전체 높이 사용'},{t:'② 작은 뿔 부피',hl:[],body:'잘린 위쪽 작은 뿔 계산'},{t:'③ 큰 뿔 − 작은 뿔',hl:[],body:'두 부피를 빼서 답 구하기'}],pitfall:'⚠️ 큰 뿔 높이는 "원뿔대 높이 + 위쪽 작은 높이" 전체예요!'}
  },
  compoundList:[
    {id:'C1',nm:'복합 ① · 원뿔 잔 vs 원기둥 잔 용량 비교',sub:'같은 높이·다른 지름일 때 부피 차 비교'},
    {id:'C2',nm:'복합 ② · 사다리꼴 회전체의 부피',sub:'원기둥+원뿔 또는 큰 원뿔−작은 원뿔로 부피 계산'},
    {id:'C3',nm:'복합 ③ · 잘라 낸 원뿔 · 정육면체 치즈 무게',sub:'원뿔에서 90° 잘라 남기기 / 정육면체에서 삼각뿔 절단'}
  ],
  genCompound:{
    C1:seed=>{
      const r=(seed*1664525+1013904223)>>>0,dCone=pick_(r,[6,12]),dCyl=dCone===12?8:4,h=pick_(r,[6,9,12]);
      const r1=dCone/2,r2=dCyl/2,vCone=r1*r1*h/3,vCyl=r2*r2*h,diff=Math.abs(vCyl-vCone);
      return{id:'C1',combo:[2,3],comboWhy:'① 지름→반지름으로 원뿔·원기둥 부피를 각각 구하고(유형 2) → ② 두 잔의 차이 비교(유형 3)',ptype:'cone:c1',
        title:`밑면 지름 <b>${dCone} cm</b>, 높이 <b>${h} cm</b>인 원뿔 잔과 밑면 지름 <b>${dCyl} cm</b>, 높이 <b>${h} cm</b>인 원기둥 잔 부피의 <b>차</b>를 구하시오.`,
        fig:{svg:()=>twoGlassesSVG(dCone,dCyl,h)},finalQ:'두 잔 부피의 차는 몇 cm³인가요?',
        steps:[
          {tag:'1단계 · 원뿔 잔 부피 (반지름 '+r1+')',q:`${r1*r1}π × ${h} ÷ 3 = ?`,type:'pi',ans:vCone,suffix:'cm³',hint:`지름 ${dCone}의 반지름은 ${r1} cm`},
          {tag:'2단계 · 원기둥 잔 부피 (반지름 '+r2+')',q:`${r2*r2}π × ${h} = ?`,type:'pi',ans:vCyl,suffix:'cm³',hint:`지름 ${dCyl}의 반지름은 ${r2} cm`},
          {tag:'3단계 · 부피 차 구하기',q:`|${vCyl}π − ${vCone}π| = ?`,type:'pi',ans:diff,suffix:'cm³',hint:`큰 쪽에서 작은 쪽 빼기`,ok:`부피 차는 ${diff}π cm³예요!`}
        ]};
    },
    C2:seed=>{
      const r=(seed*22695477+1)>>>0,specs=[[6,3,8,4],[6,3,6,3],[9,3,6,2]];
      const [R,rr,Hb,Hc]=specs[r%specs.length],vB=R*R*Hb/3,vC=rr*rr*Hc/3,ans=vB-vC;
      return{id:'C2',combo:[2,4],comboWhy:'① 큰 원뿔·작은 원뿔을 각각 구하고(유형 2) → ② 뿔대 부피 빼기(유형 4)',ptype:'cone:c2',
        title:`아랫변 ${R} cm, 윗변 ${rr} cm, 높이 ${Hb-Hc} cm인 직각사다리꼴을 1회전 시킨 원뿔대(전체 높이 ${Hb}, 위 잘린 높이 ${Hc})의 <b>부피</b>를 구하시오.`,
        fig:figFrustCone3D(R,rr,Hb,Hc),finalQ:'회전체의 부피는 몇 cm³인가요?',
        steps:[
          {tag:'1단계 · 큰 원뿔 부피',q:`반지름 ${R}, 전체 높이 ${Hb} 원뿔 부피 = ?`,type:'pi',ans:vB,suffix:'cm³',hint:`${R*R} × ${Hb} ÷ 3π`},
          {tag:'2단계 · 위쪽 작은 원뿔 빼기',q:`${vB}π − (${rr*rr}π×${Hc}÷3 = ${vC}π) = ?`,type:'pi',ans:ans,suffix:'cm³',hint:`${vB} − ${vC}π`,ok:`${ans}π cm³`}
        ]};
    },
    C3:seed=>{
      const r=(seed*1103515245+12345)>>>0,a=[3,6][r%2],vCube=a*a*a,vPyr=vCube/6,rem=vCube-vPyr;
      return{id:'C3',combo:[1,4],comboWhy:'① 삼각뿔 절단 부피를 구하고(유형 1) → ② 전체 정육면체에서 빼기(유형 4)',ptype:'cone:c3',
        title:`한 모서리가 <b>${a} cm</b>인 정육면체 모양의 치즈에서 한 꼭짓점과 이웃한 세 꼭짓점을 지나도록 삼각뿔 모양을 잘라 내었어요. <b>남은 치즈의 부피</b>를 구하시오.`,
        fig:figCutCube3D(a),finalQ:'남은 치즈의 부피는 몇 cm³인가요?',
        steps:[
          {tag:'1단계 · 정육면체 전체 부피',q:`${a} × ${a} × ${a} = ?`,type:'num',ans:vCube,suffix:'cm³',hint:`${a*a} × ${a}`},
          {tag:'2단계 · 잘라 낸 삼각뿔 부피 (전체 ÷ 6)',q:`삼각뿔 부피 = (${a}×${a}÷2) × ${a} ÷ 3 = ?`,type:'num',ans:vPyr,suffix:'cm³',hint:`${vCube} ÷ 6`},
          {tag:'3단계 · 남은 치즈 부피',q:`${vCube} − ${vPyr} = ?`,type:'num',ans:rem,suffix:'cm³',hint:`${vCube} − ${vPyr}`,ok:`${rem} cm³`}
        ]};
    }
  },
  t3PracticeCids:['C1','C2']
});

function ri_(r,a,b){return a+(r%(b-a+1))}
function pick_(r,arr){return arr[r%arr.length]}
})();