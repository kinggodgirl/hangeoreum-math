/* [T78] solid 단원 차시들이 같이 쓰는 그림·조작·생성기. 원래 js/02t-tracks-solid.js ([T17·T25] 교과서 한 걸음 — Ⅶ. 입체도형의 성질 전 8차시 3×3 트랙 · 3D 뷰어/교과서 겨냥도 · 부엉 쌤 · 두걸음 복합)
 * 차시 하나에만 쓰는 그림·조작은 lessons/<차시>/parts.js, 글(장면 말·문제 글·등록)은 lessons/<차시>/content.js.
 * 내주는 것: window.HG_LES._solid */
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
const POLY_KN=['','','','삼각','사각','오각','육각'];
const polyMesh=(mesh,yaw=-0.5,pitch=0.35)=>({mesh,yaw,pitch,pad:0.38});

if(typeof HG_TRACKS!=='object')return;

/* ── 1차시 poly ── */
/* ── [T65] 부엉극장 직접 해 보기(입체): 쌓아 보고 · 부어 보고 → 이름 붙이기. 조작 도우미는 lessons/cent/parts.js의 window.HG_OPL ── */
const r1=n=>Math.round(n*10)/10;
function oplBar(slot){const rd=slot.querySelector('.opl-read');rd.insertAdjacentHTML('beforebegin','<div class="opl-abar"></div>');return slot.querySelector('.opl-abar')}
const oplBtn=(k,t,on)=>`<button type="button" class="opl-ab${on?' on':''}" data-k="${k}" style="font-family:${SF};font-size:14.5px">${t}</button>`;

window.HG_LES=window.HG_LES||{};
window.HG_LES._solid={BL,BLs,GY,HL,HLs,INK,OCT_NETS,OK,POLY_KN,RD,SF,afterAxis,boxMesh,dash3,drawCutEllipse,figBox3D,figCone3D,figCutCube3D,figCyl3D,figFrustCone3D,figPyr3D,figRotSolid3D,figTriPrism3D,octHinges,octOpp,octTri,oplBar,oplBtn,planeRotSVG,polyMesh,r1,sectorPrismMesh,svgB,tx};
})();
