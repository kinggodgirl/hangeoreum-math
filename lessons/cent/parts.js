/* [T08/T16 → T77] 2차시 「중심각과 호」(cent) — 그림·조작·문제 생성기(동작)
 * 장면 말·문제 글·대표 예제 같은 "글"은 같은 폴더 content.js에 있어요. 글만 고칠 땐 content.js만 열어요.
 * 여기서 content.js에 내주는 것: window.HG_LES.cent = { GEN_COMPOUND, T1_CHECK_POOL, ctRapidFig, ctThreeArcs, ctTwoSec, owlCentScene, playOverlap, playTimes } */
(()=>{
'use strict';

const INK='#1d2640',BL='#2a4d9e',BLs='#dbe5f7',HL='#e08a1e',HLs='#fde3c3',RD='#b83a3a';
const MF="'Times New Roman',Times,serif";
const rad=a=>a*Math.PI/180,pol=(C,R,a)=>[C[0]+R*Math.cos(rad(a)),C[1]-R*Math.sin(rad(a))];
const f1=n=>Math.round(n*10)/10,pt=P=>`${f1(P[0])} ${f1(P[1])}`;
const svgBox=(w,h,inner,lab)=>`<svg viewBox="0 0 ${w} ${h}" class="ct-svg" role="img" aria-label="${lab||'원 도형'}" style="font-family:${MF}">${inner}</svg>`;
const arcD=(C,R,a0,a1)=>`M ${pt(pol(C,R,a0))} A ${R} ${R} 0 ${Math.abs(a1-a0)>180?1:0} 0 ${pt(pol(C,R,a1))}`;
const secD=(C,R,a0,a1)=>`M ${pt(C)} L ${pt(pol(C,R,a0))} A ${R} ${R} 0 ${Math.abs(a1-a0)>180?1:0} 0 ${pt(pol(C,R,a1))} Z`;
const svgLn=(P,Q,col=INK,w=2.4,dash='')=>`<line x1="${f1(P[0])}" y1="${f1(P[1])}" x2="${f1(Q[0])}" y2="${f1(Q[1])}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${dash?` stroke-dasharray="${dash}"`:''}/>`;
const svgDot=(P,r=4,col=INK)=>`<circle cx="${f1(P[0])}" cy="${f1(P[1])}" r="${r}" fill="${col}"/>`;
const svgTx=(P,s,o={})=>`<text x="${f1(P[0])}" y="${f1(P[1])}" font-size="${o.size||18}" text-anchor="${o.anchor||'middle'}" dominant-baseline="central" fill="${o.col||INK}" ${o.sans?`font-family="'IBM Plex Sans KR',sans-serif" font-weight="700"`:''} ${o.it?'font-style="italic"':''} stroke="#fff" stroke-width="3.2" paint-order="stroke">${String(s).replace(/(^|[^A-Za-z])x(?![A-Za-z])/g,'$1<tspan font-style="italic" font-family="Times New Roman,serif">x</tspan>')}</text>`;
const svgAng=(C,a0,a1,lab,o={})=>{
  const r=o.r||24,mid=(a0+a1)/2,sp=Math.abs(a1-a0),lr=o.lr||(sp>=150?42:Math.min(72,Math.max(40,48/Math.max(0.35,Math.sin(sp*Math.PI/360)))));
  return`<path d="${arcD(C,r,a0,a1)}" fill="none" stroke="${o.col||INK}" stroke-width="${o.w||2}"/>`+(lab?svgTx(pol(C,lr,mid),lab,{size:o.size||17,col:o.col||INK}):'');
};

/* 교과서식 호의 길이 치수선: 연장선 2개 + 동심 실선 호 + 양끝 안쪽 화살표 + 가운데 글자 자리 (06c·02t 공용) */
function arcDim(C,R,a0,a1,label,opt={}){
  const col=opt.col||INK,sz=opt.size||16,rd=opt.rd||(R+24),ext=opt.ext||(R+32),span=a1-a0,mid=(a0+a1)/2;
  let s=svgLn(pol(C,R,a0),pol(C,ext,a0),col,1.5)+svgLn(pol(C,R,a1),pol(C,ext,a1),col,1.5);
  const arrow=(ang,dir)=>{
    const t=pol(C,rd,ang),ra=rad(ang),bx=dir*Math.sin(ra),by=dir*Math.cos(ra),nx=Math.cos(ra),ny=-Math.sin(ra);
    const L=9.2,W=3.1,N=7.0;
    const p1=[t[0]+bx*L+nx*W,t[1]+by*L+ny*W],p2=[t[0]+bx*N,t[1]+by*N],p3=[t[0]+bx*L-nx*W,t[1]+by*L-ny*W];
    return`<path d="M ${pt(t)} L ${pt(p1)} L ${pt(p2)} L ${pt(p3)} Z" fill="${col}"/>`;
  };
  s+=arrow(a0,-1)+arrow(a1,1);
  const tipDeg=(5.2/rd)*180/Math.PI;
  const plainLen=String(label||'').replace(/<[^>]+>/g,'').length;
  const tw=plainLen*sz*0.56+14,gapDeg=(tw/2/rd)*180/Math.PI;
  if(span/2>gapDeg+tipDeg+2.5){
    s+=`<path d="${arcD(C,rd,a0+tipDeg,mid-gapDeg)}" fill="none" stroke="${col}" stroke-width="1.5" stroke-linecap="round"/>`;
    s+=`<path d="${arcD(C,rd,mid+gapDeg,a1-tipDeg)}" fill="none" stroke="${col}" stroke-width="1.5" stroke-linecap="round"/>`;
    if(label)s+=svgTx(pol(C,rd,mid),label,{size:sz,sans:true,col});
  }else{
    if(span>2*tipDeg)s+=`<path d="${arcD(C,rd,a0+tipDeg,a1-tipDeg)}" fill="none" stroke="${col}" stroke-width="1.5" stroke-linecap="round"/>`;
    if(label)s+=svgTx(pol(C,rd+18,mid),label,{size:sz,sans:true,col});
  }
  return s;
}
function ctTwoSec(opt){
  const{a,b,l1,l2,mode='arc',hl=[],showChord=false,diffRadius=false,semi=false,lenMark=false}=opt;
  const has=k=>hl.includes(k);
  if(diffRadius){
    const c1=[100,145],r1=64,c2=[265,145],r2=88;
    const f=s=>`<circle cx="${s.c[0]}" cy="${s.c[1]}" r="${s.r}" fill="none" stroke="#9aa3b5" stroke-width="1.6"/>`+
      `<path d="${secD(s.c,s.r,20,20+s.deg)}" fill="${s.fill}" stroke="${INK}" stroke-width="2.2"/>`+
      `<path d="${arcD(s.c,s.r,20,20+s.deg)}" fill="none" stroke="${s.arcCol}" stroke-width="5" stroke-linecap="round"/>`+
      svgAng(s.c,20,20+s.deg,s.deg+'°',{col:s.angCol,size:15})+svgDot(s.c,3.5)+
      svgTx([s.c[0],s.c[1]+s.r+22],s.cap,{sans:true,size:13,col:INK});
    return svgBox(380,265,f({c:c1,r:r1,deg:a,fill:HLs,arcCol:HL,angCol:HL,cap:'작은 원'})+f({c:c2,r:r2,deg:b,fill:BLs,arcCol:BL,angCol:BL,cap:'큰 원'}),'크기가 다른 두 원');
  }
  const C=[190,145],R=90,gap=semi?0:24,A0=semi?180-a:90-(a+gap+b)/2,A1=A0+a,B0=A1+gap,B1=B0+b;
  let s=`<circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="none" stroke="#b5bece" stroke-width="1.8"/>`;
  if(semi)s+=svgLn(pol(C,R,180),pol(C,R,0),INK,2.6);
  const fill1=mode==='area'?(/x|\?/.test(String(l1||''))?HLs:BLs):'none',fill2=mode==='area'?(/x|\?/.test(String(l2||''))?HLs:BLs):'none';
  s+=`<path d="${secD(C,R,A0,A1)}" fill="${fill1}" stroke="${INK}" stroke-width="2.4"/>`;
  s+=`<path d="${secD(C,R,B0,B1)}" fill="${fill2}" stroke="${INK}" stroke-width="2.4"/>`;
  /* [T20] 주황 = 구할 것(x, ?), 파랑 = 주어진 것 */
  const askC=l=>/x|\?/.test(String(l||''))?HL:BL;
  if(mode==='arc'){
    s+=`<path d="${arcD(C,R,A0,A1)}" fill="none" stroke="${has('val1')?askC(l1):INK}" stroke-width="${has('val1')?6:3}" stroke-linecap="round"/>`;
    s+=`<path d="${arcD(C,R,B0,B1)}" fill="none" stroke="${has('val2')?askC(l2):INK}" stroke-width="${has('val2')?6:3}" stroke-linecap="round"/>`;
  }
  if(showChord){
    const P0=pol(C,R,A0),P1=pol(C,R,A1),P2=pol(C,R,A0+a/2);
    s+=svgLn(P0,P2,HL,3.2)+svgLn(P2,P1,HL,3.2)+svgLn(P0,P1,RD,3.5,'6 4');
    if(a>=60)s+=svgLn(C,P2,'#9aa3b5',1.3,'4 4');
  }
  s+=svgAng(C,A0,A1,a+'°',{col:has('ang1')?BL:INK,w:has('ang1')?3.2:2,size:16});
  s+=svgAng(C,B0,B1,opt.ang2||(b==null?'?°':b+'°'),{col:has('ang2')?(b==null||opt.ang2?HL:BL):INK,w:has('ang2')?3.2:2,size:16});   /* [T101] ang2: 둘째 각의 글자를 바꿔요(예: 'x°') */
  /* [cent 다듬기] lenMark: 교과서처럼 연장선 + 동심 실선 호 + 양끝 화살표 + 가운데 숫자로 '호의 길이'를 보여 줘요 */
  if(lenMark&&mode==='arc'){
    if(l1)s+=arcDim(C,R,A0,A1,l1,{col:has('val1')?askC(l1):INK,size:16});
    if(l2)s+=arcDim(C,R,B0,B1,l2,{col:has('val2')?askC(l2):INK,size:16});
  }else{
    if(l1)s+=svgTx(pol(C,R+24,(A0+A1)/2),l1,{size:16,sans:true,col:has('val1')?askC(l1):INK});
    if(l2)s+=svgTx(pol(C,R+24,(B0+B1)/2),l2,{size:16,sans:true,col:has('val2')?askC(l2):INK});
  }
  s+=svgDot(C,4)+svgTx([C[0],C[1]+16],'O',{size:16});
  return svgBox(380,285,s,'한 원 안의 두 부채꼴');
}

function ctThreeArcs(a,b,c,opt={}){
  const{want='AB',hl=[]}=opt;
  const C=[165,142],R=90,t=a+b+c,aA=115,aB=aA+360*a/t,aC=aB+360*b/t;
  const segs=[['AB',aA,aB],['BC',aB,aC],['CA',aC,aA+360]];
  let s=`<circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="none" stroke="#9aa3b5" stroke-width="2"/>`;
  segs.forEach(([nm,p0,p1])=>{
    const on=hl.includes(nm)||(hl.includes('want')&&nm===want);
    if(on){
      s+=`<path d="${secD(C,R,p0,p1)}" fill="${HLs}" stroke="${INK}" stroke-width="2.2"/>`;
      s+=`<path d="${arcD(C,R,p0,p1)}" fill="none" stroke="${HL}" stroke-width="5.5" stroke-linecap="round"/>`;
    }
    s+=svgLn(C,pol(C,R,p0),INK,1.6,'4 4');
  });
  const tg=segs.find(x=>x[0]===want);
  if(hl.includes('ang')&&tg)s+=svgAng(C,tg[1],tg[2],'?°',{col:HL,w:3});
  const others=segs.filter(x=>x!==tg).sort((u,v)=>(v[2]-v[1])-(u[2]-u[1]));
  const oAng=(others[0][1]+others[0][2])/2;
  s+=svgDot(pol(C,R,aA),4.5)+svgDot(pol(C,R,aB),4.5)+svgDot(pol(C,R,aC),4.5)+svgDot(C,4);
  s+=svgTx(pol(C,R+20,aA),'A',{it:true})+svgTx(pol(C,R+20,aB),'B',{it:true})+svgTx(pol(C,R+20,aC),'C',{it:true})+svgTx(pol(C,19,oAng),'O',{size:16});
  return svgBox(330,276,s,'원 위의 세 점');
}

function ctSliceStack(baseDeg,count,unitArc,opt={}){
  const C=[155,140],R=88,showChord=!!opt.showChord;
  let s=`<circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="none" stroke="#b5bece" stroke-width="1.6"/>`;
  for(let i=0;i<count;i++){
    const a0=20+i*baseDeg,a1=a0+baseDeg;
    s+=`<path d="${secD(C,R,a0,a1)}" fill="${i%2?BLs:HLs}" stroke="${INK}" stroke-width="2"/>`;
    s+=`<path d="${arcD(C,R,a0,a1)}" fill="none" stroke="${i%2?BL:HL}" stroke-width="4.5"/>`;
    if(showChord)s+=svgLn(pol(C,R,a0),pol(C,R,a1),HL,2.6);
    s+=svgTx(pol(C,R+20,(a0+a1)/2),`${unitArc}`,{size:13,sans:true,col:i%2?BL:HL});
  }
  if(showChord&&count>=2)s+=svgLn(pol(C,R,20),pol(C,R,20+count*baseDeg),RD,3.5,'6 4');
  s+=svgAng(C,20,20+count*baseDeg,`${baseDeg*count}°`,{col:INK,size:15})+svgDot(C,4);
  return svgBox(310,272,s,'부채꼴 조각 쌓기');
}

function ctIsosExtSVG(a,lDeg){
  /* [T20] 실제 비율: CO = 2R·cos a, 직선 C→D→E, ∠AOE = 3a. 주어진 호 BD = 파랑, 구할 호 AE = 주황 */
  const O=[232,170],R=84,B=pol(O,R,180),A=pol(O,R,0),D=pol(O,R,180-a),E=pol(O,R,3*a),Cx=[O[0]-2*R*Math.cos(rad(a)),O[1]];
  let s=`<path d="M ${pt(B)} A ${R} ${R} 0 1 1 ${pt(A)}" fill="none" stroke="#9aa3b5" stroke-width="2"/>`+
    svgLn(Cx,A,INK,2.2)+svgLn(Cx,E,INK,2.2)+svgLn(O,D,INK,1.8)+svgLn(O,E,INK,1.8)+
    `<path d="${arcD(O,R,180-a,180)}" fill="none" stroke="${BL}" stroke-width="5" stroke-linecap="round"/>`+
    `<path d="${arcD(O,R,0,3*a)}" fill="none" stroke="${HL}" stroke-width="6" stroke-linecap="round"/>`;
  s+=[O,D,E,B,A,Cx].map(P=>svgDot(P,3.6)).join('');
  s+=svgTx([O[0],O[1]+16],'O',{size:16})+svgTx(pol(O,R-16,180-a-8),'D',{it:true})+svgTx(pol(O,R+16,3*a),'E',{it:true})+svgTx([Cx[0]-6,Cx[1]+16],'C',{it:true})+svgTx([A[0]+6,A[1]+16],'A',{it:true})+svgTx([B[0]+2,B[1]+16],'B',{it:true});
  s+=svgAng(O,180-a,180,a+'°',{col:BL,size:14,r:20,lr:34});
  s+=svgTx(pol(O,R-24,180-a/2+2),`${lDeg} cm`,{size:14,sans:true,col:BL})+svgTx(pol(O,R+12,1.5*a),'? cm',{size:14,sans:true,col:HL,anchor:'start'});
  return svgBox(360,210,s,'반지름 이등변삼각형과 외각');
}
/* [T20] 반원에서 AC ∥ OD: D는 ∠BOD = b, C는 ∠BOC = 2b 자리 */
function ctParallelSVG(b,L){
  const O=[170,175],R=120,A=pol(O,R,180),B=pol(O,R,0),D=pol(O,R,b),Cc=pol(O,R,2*b);
  let s=`<path d="M ${pt(B)} A ${R} ${R} 0 0 0 ${pt(A)}" fill="none" stroke="#9aa3b5" stroke-width="2"/>`+svgLn(A,B,INK,2.4)+svgLn(O,D,INK,2.2)+svgLn(A,Cc,INK,2.2)+
    `<path d="${arcD(O,R,0,b)}" fill="none" stroke="${BL}" stroke-width="5" stroke-linecap="round"/>`+
    `<path d="${arcD(O,R,2*b,180)}" fill="none" stroke="${HL}" stroke-width="6" stroke-linecap="round"/>`;
  s+=[O,A,B,D,Cc].map(P=>svgDot(P,3.6)).join('');
  s+=svgTx([O[0],O[1]+16],'O',{size:16})+svgTx([A[0]-4,A[1]+16],'A',{it:true})+svgTx([B[0]+4,B[1]+16],'B',{it:true})+svgTx(pol(O,R+16,b),'D',{it:true})+svgTx(pol(O,R+16,2*b),'C',{it:true});
  s+=svgAng(O,0,b,b+'°',{col:BL,size:14,r:22,lr:38})+svgTx(pol(O,R+30,b/2),`${L} cm`,{size:14,sans:true,col:BL})+svgTx(pol(O,R+26,90+b),'? cm',{size:14,sans:true,col:HL});
  return svgBox(340,215,s,'반원에서 평행한 현과 반지름');
}


function makeC1(seed){
  const r=(seed*1664525+1013904223)>>>0;
  const sets=[[1,2,3],[1,3,2],[2,3,4],[2,2,5],[1,4,5],[2,3,5],[3,4,5],[3,3,6]];
  const[a,b,c]=sets[r%sets.length],t=a+b+c,one=360/t,targets=[['AB',a],['BC',b],['CA',c]],[wn,wv]=targets[(r>>>3)%3];
  const wantAng=one*wv,k=(one%3===0&&wantAng/3>=15&&(r>>>5)%2)?3:2,d=Math.round(wantAng/k),L=2+((r>>>7)%6),ans=L*k;
  return{id:'C1',combo:[3,1],comboWhy:'① 세 호의 비로 중심각을 먼저 구하고(유형 3) → ② 몇 배인지 적용(유형 1)',ptype:'cent:c1',
    title:`원 O에서 <span class="arcs">AB</span> : <span class="arcs">BC</span> : <span class="arcs">CA</span> = ${a} : ${b} : ${c}이고, 같은 원에서 중심각 ${d}°인 호가 ${L} cm일 때, <span class="arcs">${wn}</span>의 길이를 구하시오.`,
    fig:{svg:()=>ctThreeArcs(a,b,c,{want:wn,hl:['want']})},finalQ:`<span class="arcs">${wn}</span>의 길이는 몇 cm인가요?`,
    steps:[
      {tag:'1단계 · 목표 중심각 구하기',q:`전체 ${t}칸이 360°예요. <span class="arcs">${wn}</span>(${wv}칸)의 중심각은?`,type:'num',ans:wantAng,suffix:'°',hint:`(360 ÷ ${t}) × ${wv}`},
      {tag:'2단계 · 몇 배인지 적용하기',q:`${wantAng}°는 ${d}°의 ${k}배예요. <span class="arcs">${wn}</span>의 길이는?`,type:'num',ans,suffix:'cm',hint:`${L} × ${k}`,ok:`${L} × ${k} = ${ans} cm`}
    ]};
}

function makeC2(seed){
  const r=(seed*22695477+1)>>>0;
  const specs=[{abc:[2,3,4],want:'AB',wv:2,refAng:60,p:3,q:4},{abc:[1,3,5],want:'BC',wv:3,refAng:80,p:2,q:3},{abc:[3,4,5],want:'BC',wv:4,refAng:90,p:3,q:4},{abc:[2,3,5],want:'CA',wv:5,refAng:120,p:2,q:3},{abc:[3,4,8],want:'BC',wv:4,refAng:72,p:3,q:4}];
  const sp=specs[r%specs.length],[a,b,c]=sp.abc,t=a+b+c,one=360/t,wantAng=one*sp.wv,m=2+((r>>>4)%4),refVal=sp.p*m,ans=sp.q*m;
  return{id:'C2',combo:[3,2],comboWhy:'① 세 호의 비로 목표 중심각을 찾고(유형 3) → ② 중심각의 비로 넓이 구하기(유형 2)',ptype:'cent:c2',
    title:`원 O에서 <span class="arcs">AB</span> : <span class="arcs">BC</span> : <span class="arcs">CA</span> = ${a} : ${b} : ${c}이고, 중심각 ${sp.refAng}°인 부채꼴의 넓이가 ${refVal} cm²일 때, <span class="arcs">${sp.want}</span>에 대한 부채꼴의 넓이를 구하시오.`,
    fig:{svg:()=>ctThreeArcs(a,b,c,{want:sp.want,hl:['want','ang']})},finalQ:`<span class="arcs">${sp.want}</span>에 대한 부채꼴의 넓이는?`,
    steps:[
      {tag:'1단계 · 중심각 구하기',q:`<span class="arcs">${sp.want}</span>(${sp.wv}칸)의 중심각은?`,type:'num',ans:wantAng,suffix:'°',hint:`(360 ÷ ${t}) × ${sp.wv}`},
      {tag:'2단계 · 앞앞 뒤뒤 비교로 넓이 구하기',q:`${sp.refAng} : ${wantAng} = ${sp.p} : ${sp.q} = ${refVal} : <i>x</i>예요. 앞끼리 ${sp.p} × ${m} = ${refVal}이면 뒤끼리 <i>x</i>는?`,type:'num',ans,suffix:'cm²',hint:`${sp.q} × ${m}`,ok:`${sp.q} × ${m} = ${ans} cm²`}
    ]};
}

function makeC3(seed){
  const r=(seed*1103515245+12345)>>>0;
  const specs=[{a:72,b:108,p:2,q:3},{a:80,b:100,p:4,q:5},{a:54,b:126,p:3,q:7},{a:75,b:105,p:5,q:7},{a:108,b:72,p:3,q:2}];
  const sp=specs[r%specs.length],m=2+((r>>>4)%4),L=sp.p*m,ans=sp.q*m;
  return{id:'C3',combo:[4,2],comboWhy:'① 반원의 평각 180°로 빈 각을 구하고(유형 4) → ② 중심각의 비로 호 구하기(유형 2)',ptype:'cent:c3',
    title:`지름으로 만든 반원(180°)을 두 부채꼴로 나누었어요. 중심각 ${sp.a}°인 호의 길이가 ${L} cm일 때 나머지 호의 길이 <i>x</i>를 구하시오.`,
    fig:{svg:()=>ctTwoSec({a:sp.a,b:sp.b,l1:`${L} cm`,l2:'x cm',mode:'arc',semi:true,hl:['ang1','val1']})},finalQ:'나머지 호의 길이 <i>x</i>는 몇 cm인가요?',
    steps:[
      {tag:'1단계 · 반원 성질(180°)',q:`반원 180° − ${sp.a}° = ?`,type:'num',ans:sp.b,suffix:'°',hint:`180 − ${sp.a}`},
      {tag:'2단계 · 앞앞 뒤뒤 비교로 호 구하기',q:`${sp.a} : ${sp.b} = ${sp.p} : ${sp.q} = ${L} : <i>x</i>예요. 앞끼리 ${sp.p} × ${m} = ${L}이면 뒤끼리 <i>x</i>는?`,type:'num',ans,suffix:'cm',hint:`${sp.q} × ${m}`,ok:`${sp.q} × ${m} = ${ans} cm`}
    ]};
}

function makeC4(seed){
  const r=(seed*1664525+1013904223)>>>0;
  const a=[18,20,24,25,30][r%5],L=3+((r>>>4)%5),ans=3*L;
  return{id:'C4',combo:[4,1],comboWhy:'① 반지름이 같아 생긴 이등변삼각형과 외각으로 중심각 3배를 찾고(유형 4) → ② 호의 길이 몇 배 적용(유형 1)',ptype:'cent:c4',
    title:`그림과 같이 원 O의 지름 AB의 연장선과 현 DE의 연장선이 만나는 점을 C라 하자. CD = OD이고 ∠BOD = ${a}°, 호 BD의 길이가 ${L} cm일 때, 호 AE의 길이를 구하시오.`,
    fig:{svg:()=>ctIsosExtSVG(a,L)},finalQ:'호 AE의 길이는 몇 cm인가요?',
    steps:[
      {tag:'1단계 · 이등변삼각형 CDO의 외각',q:`CD = OD이므로 ∠DCO = ∠DOC = ${a}°예요. 삼각형 CDO의 외각 ∠ODE의 크기는?`,type:'num',ans:2*a,suffix:'°',hint:'삼각형의 한 외각은 이웃하지 않는 두 내각의 합이에요.'},
      {tag:'2단계 · 이등변삼각형 ODE와 외각으로 ∠AOE',q:`OD = OE이므로 ∠OED = ∠ODE예요. ∠AOE는 삼각형 OCE의 외각이에요. ∠AOE의 크기는?`,type:'num',ans:3*a,suffix:'°',hint:'외각 = 이웃하지 않는 두 내각(∠OCE + ∠OEC)의 합이에요.'},
      {tag:'3단계 · 몇 배로 호 구하기',q:`∠AOE는 ∠BOD의 몇 배인지 보고, 호 AE의 길이를 구하세요.`,type:'num',ans,suffix:'cm',hint:'중심각이 몇 배면 호의 길이도 몇 배예요.',ok:`∠AOE = ${3*a}°는 ${a}°의 3배라서 호 AE = ${L} × 3 = ${ans} cm예요.`}
    ]};
}

function makeC5(seed){
  /* [T20] (180 − 2b) ÷ b 가 자연수가 되는 b만 써요: 30 → 4배, 36 → 3배, 45 → 2배 */
  const r=(seed*22695477+1)>>>0,bDeg=[30,36,45][(r>>>2)%3],L=2+((r>>>5)%5),aoc=180-2*bDeg,k=aoc/bDeg,ans=k*L;
  return{id:'C5',combo:[4,2],comboWhy:'① 평행선의 동위각과 이등변삼각형으로 중심각을 찾고(유형 4) → ② 중심각이 몇 배인지로 호 계산(유형 1·2)',ptype:'cent:c5',
    title:`선분 AB를 지름으로 하는 반원 O에서 AC ∥ OD이고 ∠BOD = ${bDeg}°, 호 BD의 길이가 ${L} cm일 때, 호 AC의 길이를 구하시오.`,
    fig:{svg:()=>ctParallelSVG(bDeg,L)},
    finalQ:'호 AC의 길이는 몇 cm인가요?',
    steps:[
      {tag:'1단계 · 동위각으로 ∠OAC 찾기',q:`AC ∥ OD이므로 ∠OAC의 크기는?`,type:'num',ans:bDeg,suffix:'°',hint:'평행선에서 동위각의 크기는 같아요.'},
      {tag:'2단계 · 이등변삼각형 OAC의 중심각',q:`OA = OC(반지름)이므로 ∠OCA = ∠OAC예요. ∠AOC의 크기는?`,type:'num',ans:aoc,suffix:'°',hint:'삼각형의 세 각의 합은 180°예요.'},
      {tag:'3단계 · 몇 배인지로 호 구하기',q:`∠AOC는 ∠BOD의 몇 배인지 보고, 호 AC의 길이를 구하세요.`,type:'num',ans,suffix:'cm',hint:'중심각이 몇 배면 호의 길이도 몇 배예요.',ok:`∠AOC = ${aoc}°는 ${bDeg}°의 ${k}배라서 호 AC = ${L} × ${k} = ${ans} cm예요.`}
    ]};
}

const GEN_COMPOUND={C1:makeC1,C2:makeC2,C3:makeC3,C4:makeC4,C5:makeC5};

/* ── [T21] 부엉 쌤 그림극: <g data-b="n">는 n번째 줄에서 나타나요. class="dr" 선은 그려지듯, ob-rot은 돌아가며 나타나요 ── */
const OB=(b,inner)=>`<g data-b="${b}">${inner}</g>`;
const drP=(d,col,w,o='')=>`<path class="dr" d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o}/>`;
const drL=(P,Q,col,w,o='')=>drP(`M ${pt(P)} L ${pt(Q)}`,col,w,o);
const rot=(C,deg,inner)=>`<g class="ob-rot" style="transform-origin:${f1(C[0])}px ${f1(C[1])}px;--r0:${deg}deg">${inner}</g>`;
function owlCentScene(k){
  if(k===1){/* 같은 중심각은 돌려서 포개져요 (교과서 195쪽) */
    const C=[170,128],R=92,t=50,a0=200,b0=30;
    let s=`<circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="none" stroke="#b5bece" stroke-width="1.8"/>`+svgDot(C,3.6)+svgTx([C[0]+4,C[1]+18],'O',{size:16});
    s+=OB(0,`<path d="${secD(C,R,b0,b0+t)}" fill="${BLs}" stroke="${INK}" stroke-width="2.2"/>`+`<path d="${arcD(C,R,b0,b0+t)}" fill="none" stroke="${BL}" stroke-width="5" stroke-linecap="round"/>`+svgAng(C,b0,b0+t,t+'°',{col:BL,size:15,r:22,lr:42}));
    s+=OB(0,`<path d="${secD(C,R,a0,a0+t)}" fill="${HLs}" stroke="${INK}" stroke-width="2.2" opacity=".9"/>`+svgAng(C,a0,a0+t,t+'°',{col:HL,size:15,r:22,lr:42}));
    s+=OB(1,rot(C,-(a0-b0),`<path d="${secD(C,R,b0,b0+t)}" fill="${HLs}" fill-opacity=".45" stroke="${HL}" stroke-width="3"/>`));
    s+=OB(2,`<g class="ob-pop">${svgTx([C[0],C[1]+R+22],'호의 길이 같음 · 넓이 같음 · 현의 길이 같음',{sans:true,size:13,col:INK})}</g>`);
    return svgBox(340,250,s,'중심각이 같은 두 부채꼴을 돌려서 포개기');
  }
  if(k===2){/* 2배, 3배로 붙이기 */
    const C=[170,150],R=100,t=40,a0=70;
    let s=`<circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="none" stroke="#b5bece" stroke-width="1.8"/>`+svgDot(C,3.6)+svgTx([C[0],C[1]+18],'O',{size:16});
    const piece=(i,col)=>`<path d="${secD(C,R,a0+i*t,a0+(i+1)*t)}" fill="${col}" stroke="${INK}" stroke-width="2"/>`+`<path d="${arcD(C,R,a0+i*t,a0+(i+1)*t)}" fill="none" stroke="${BL}" stroke-width="5" stroke-linecap="round"/>`+svgTx(pol(C,R+18,a0+(i+.5)*t),'3 cm',{size:13,col:BL});
    s+=OB(0,piece(0,BLs)+svgAng(C,a0,a0+t,'40°',{col:INK,size:14,r:20,lr:40}));
    s+=OB(1,rot(C,t,piece(1,'#e8eefb')));
    s+=OB(2,rot(C,2*t,piece(2,BLs)));
    s+=OB(3,drP(arcD(C,R+30,a0,a0+3*t),HL,4)+`<g class="ob-pop">${svgTx([C[0],C[1]+R+26],'중심각 120° (3배) → 호 9 cm (3배)',{sans:true,size:14,col:HL})}</g>`);
    return svgBox(340,290,s,'40° 부채꼴을 2개, 3개 붙이기');
  }
  if(k===4){/* 현은 2배가 되지 않아요 */
    const C=[170,130],R=96,A=pol(C,R,205),Bp=pol(C,R,250),D=pol(C,R,295);
    let s=`<circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="none" stroke="#b5bece" stroke-width="1.8"/>`+svgDot(C,3.6)+svgTx([C[0],C[1]-18],'O',{size:16});
    s+=OB(0,svgLn(C,A,INK,2)+svgLn(C,Bp,INK,2)+svgAng(C,205,250,'45°',{size:13,r:20,lr:38})+drL(A,Bp,BL,5)+svgDot(A)+svgDot(Bp)+svgTx(pol(C,R+15,205),'A')+svgTx(pol(C,R+15,250),'B'));
    s+=OB(1,svgLn(C,D,INK,2)+svgAng(C,250,295,'45°',{size:13,r:20,lr:38})+drL(Bp,D,BL,5)+svgDot(D)+svgTx(pol(C,R+15,295),'C'));
    s+=OB(2,drL(A,D,HL,6)+`<g class="ob-pop">${svgTx([C[0],C[1]+R+24],'현 AC < 현 AB + 현 BC',{sans:true,size:15,col:HL})}</g>`);
    return svgBox(340,258,s,'중심각이 2배인 현 비교');
  }
  return'';
}
/* ── [T61] 부엉극장 직접 해 보기(T49 play 훅): 알아낼 수 있는 관계(포개짐·몇 배)는 조작 먼저 → 이름 붙이기 ── */
const PL_MSG=(cls,h)=>`<div class="opl-msg ${cls}">${h}</div>`;
const plPos=(svg,e)=>{const m=svg.getScreenCTM&&svg.getScreenCTM();if(!m)return null;const q=svg.createSVGPoint();q.x=e.clientX;q.y=e.clientY;return q.matrixTransform(m.inverse())};
function plPointer(svg,on,move,end){
  let drag=false;
  svg.addEventListener('pointerdown',e=>{if(!on())return;const p=plPos(svg,e);if(!p)return;drag=true;try{svg.setPointerCapture(e.pointerId)}catch(x){}e.preventDefault();move(p)});
  svg.addEventListener('pointermove',e=>{if(!drag)return;const p=plPos(svg,e);if(p)move(p)});
  const fin=()=>{if(!drag)return;drag=false;end()};
  svg.addEventListener('pointerup',fin);svg.addEventListener('pointercancel',fin);
}
function plFrame(slot,svgHTML){
  slot.innerHTML=`<div class="opl-goal" hidden></div>${svgHTML}<div class="opl-read"></div><div class="opl-msgs"></div>`;
  return{goal:slot.querySelector('.opl-goal'),svg:slot.querySelector('svg'),read:slot.querySelector('.opl-read'),msg:slot.querySelector('.opl-msgs')};
}
const plSetGoal=(F,h)=>{F.goal.hidden=!h;F.goal.innerHTML=h||''};
const plTouch=(svg,on)=>{svg.style.touchAction=on?'none':'';svg.classList.toggle('opl-live',!!on)};
const angOf=(C,p)=>{let a=Math.atan2(C[1]-p.y,p.x-C[0])*180/Math.PI;return(a+360)%360};
window.HG_OPL={PL_MSG,plPointer,plFrame,plSetGoal,plTouch,angOf};/* [T63] 원과 부채꼴 다른 차시(lessons/sector 등)도 같이 써요 */
const PLC=[170,128],PLR=92;
const plCircle=()=>`<rect width="340" height="250" fill="#fff" fill-opacity="0"/><circle cx="${PLC[0]}" cy="${PLC[1]}" r="${PLR}" fill="none" stroke="#b5bece" stroke-width="1.8"/>`;

/* 장면 ① 같은 중심각 50°인 주황 부채꼴을 끌어 돌려서 파란 부채꼴에 포개 보기 */
function playOverlap(slot,ctl){
  const C=PLC,R=PLR,t=50,b0=30;
  const F=plFrame(slot,svgBox(340,250,plCircle()+
    `<path d="${secD(C,R,b0,b0+t)}" fill="${BLs}" stroke="${INK}" stroke-width="2.2"/><path d="${arcD(C,R,b0,b0+t)}" fill="none" stroke="${BL}" stroke-width="5" stroke-linecap="round"/>`+svgAng(C,b0,b0+t,t+'°',{col:BL,size:15,r:22,lr:42})+
    `<g class="opl-or"></g>`+svgDot(C,3.6)+svgTx([C[0]+4,C[1]+18],'O',{size:16}),'주황 부채꼴을 끌어서 돌려 보세요'));
  const g=F.svg.querySelector('.opl-or');let s=200,b=0,moved=false,grab=null;
  const draw=()=>{const fit=s===b0;
    g.innerHTML=`<path d="${secD(C,R,s,s+t)}" fill="${HLs}" fill-opacity="${fit?.55:.9}" stroke="${HL}" stroke-width="${fit?3:2.2}"/>`+(fit?'':svgAng(C,s,s+t,t+'°',{col:HL,size:15,r:22,lr:42}))+
      (b===1&&!ctl.isDone('fit')?`<circle cx="${f1(pol(C,R*0.62,s+t/2)[0])}" cy="${f1(pol(C,R*0.62,s+t/2)[1])}" r="9" fill="${RD}" opacity=".85"/>`:'');
    F.read.innerHTML=b>=1?(fit?'<b>꼭 포개졌어요!</b>':`주황 부채꼴을 ${(((s-b0)%360)+360)%360>180?'시계 반대 방향':'시계 방향'}으로 돌려 봐요`):''};
  const live=()=>b===1&&!ctl.isDone('fit');
  plPointer(F.svg,live,p=>{const a=angOf(C,p);if(grab===null)grab=((a-s)%360+360)%360;let ns=Math.round(((a-grab)%360+360)%360/5)*5%360;if(ns!==s){s=ns;moved=true;draw()}},()=>{grab=null;
    if(!moved)return;moved=false;const d=Math.min(Math.abs(s-b0),360-Math.abs(s-b0));
    if(d<=12){s=b0;draw();ctl.log('fit',true);ctl.done('fit');plSetGoal(F,'');F.msg.innerHTML=PL_MSG('ok','중심각이 같으니 <b>꼭 포개져요</b>. 호의 끝도, 넓이도, 양 끝을 잇는 선분도 딱 맞아요.')}
    else if(d<=40)F.msg.innerHTML=PL_MSG('bad','💡 두 부채꼴이 아직 조금 어긋나요. 딱 겹칠 때까지 돌려 봐요.')});
  return{beat(nb){b=nb;if(b===0)s=200;plTouch(F.svg,live());plSetGoal(F,live()?'🎯 주황 부채꼴을 끌어서 파란 부채꼴 위에 포개 보세요':'');if(b===0)F.msg.innerHTML='';draw()}};
}

/* 장면 ② 중심각을 끌어서 바꾸면 호의 길이·넓이는? (30° 조각 = 호 2 cm). 뒤에서 현도 비교해요 */
function playTimes(slot,ctl){
  const C=PLC,R=PLR,U=30,L=2,RR=L*180/(Math.PI*U);/* 실제 반지름(cm) */
  const F=plFrame(slot,svgBox(340,250,plCircle()+`<g class="opl-sec"></g>`+svgDot(C,3.6)+svgTx([C[0]-14,C[1]+14],'O',{size:16}),'부채꼴의 빨간 점을 끌어서 중심각을 바꿔 보세요'));
  const g=F.svg.querySelector('.opl-sec');
  const POOL=[6,8,10,12];let th=30,b=0,moved=false,goal=8,seen=new Set([30]);
  const chord=a=>2*RR*Math.sin(a*Math.PI/360),c1=x=>(Math.round(x*10)/10).toFixed(1);
  const draw=()=>{const n=th/U,H=pol(C,R,th);
    let s=`<path d="${secD(C,R,0,th)}" fill="${BLs}" stroke="${INK}" stroke-width="2.2"/>`;
    if(b>=1)for(let k=1;k<n;k++)s+=svgLn(C,pol(C,R,k*U),'#8ea2c8',1.3,'4 4');
    s+=`<path d="${arcD(C,R,0,th)}" fill="none" stroke="${BL}" stroke-width="5" stroke-linecap="round"/>`+svgAng(C,0,th,th+'°',{col:INK,size:15,r:20,lr:th<60?46:40});
    if(b>=4)s+=svgLn(pol(C,R,0),H,HL,4);
    s+=`<circle cx="${f1(H[0])}" cy="${f1(H[1])}" r="${live()?11:6}" fill="${RD}"/>`;
    g.innerHTML=s;
    F.read.innerHTML=b===0?'':`중심각 <b class="opl-big">${th}°</b>${th>U?` (30°의 ${n}배)`:''} · 호의 길이 <b class="opl-big">${n*L} cm</b>`+(b>=3?` · 넓이 = 30° 조각 ${n}개`:'')+(b>=4?`<br>현(주황 선분)의 길이 약 <b class="opl-big">${c1(chord(th))} cm</b>`:'');
    if(b===1&&!ctl.isDone('free')){seen.add(th);F.msg.innerHTML=`<div class="opl-list">가 본 중심각: ${[...seen].sort((a,c)=>a-c).map(v=>`<span class="on">${v}°</span>`).join('')}</div>`;
      if(seen.size>=3&&[...seen].some(v=>v>=90)){ctl.log('free',true);ctl.done('free');F.msg.innerHTML=PL_MSG('ok','30° 조각이 하나 늘 때마다 호가 <b>2 cm씩</b> 늘었지요? 조각이 2개면 4 cm, 3개면 6 cm예요.')}}};
  const live=()=>b>=1;/* 과제를 마친 뒤에도 자유롭게 끌어 볼 수 있어요 */
  const goalTxt=()=>`🎯 빨간 점을 끌어서 호의 길이가 <b>${goal} cm</b>가 되게 해 보세요`;
  const judge=()=>{if(!moved)return;moved=false;
    if(b===2&&!ctl.isDone('arc')){const now=th/U*L;
      if(now===goal){ctl.log('arc',true);ctl.done('arc');plSetGoal(F,'');F.msg.innerHTML=PL_MSG('ok',`맞아요! 2 cm 조각이 ${goal/L}개라 중심각도 30°의 <b>${goal/L}배</b>인 ${th}°예요.`);draw();return}
      ctl.log('arc',false,now<goal?'less':'more');
      F.msg.innerHTML=PL_MSG('bad',`💡 지금 호는 ${now} cm예요. 2 cm짜리 조각이 몇 개 있어야 ${goal} cm가 될까요? 이번엔 다른 길이로 해 봐요.`);
      const nx=POOL.filter(x=>x!==goal&&x!==now);goal=nx[Math.floor(Math.random()*nx.length)];plSetGoal(F,goalTxt())}
    else if(b===4&&!ctl.isDone('chord')&&th===60){ctl.log('chord',true);ctl.done('chord');plSetGoal(F,'');
      F.msg.innerHTML=PL_MSG('ok',`중심각이 30° → 60°로 2배가 됐어요. 호는 2 cm → 4 cm로 2배인데, 현은 약 ${c1(chord(30))} cm → 약 ${c1(chord(60))} cm예요. 2배인 ${c1(2*chord(30))} cm보다 <b>짧아요</b>!`)}};
  plPointer(F.svg,live,p=>{let a=Math.round(angOf(C,p)/U)*U;if(a<U||a>=360)return;if(a!==th){th=a;moved=true;draw()}},judge);
  return{beat(nb){b=nb;
    if(b===0)th=30;if(b===4&&!ctl.isDone('chord'))th=30;if(b===3&&th>180)th=90;
    plTouch(F.svg,live());
    plSetGoal(F,b===1&&!ctl.isDone('free')?'🎯 빨간 점을 끌어서 중심각을 여러 가지로 바꿔 보세요':b===2&&!ctl.isDone('arc')?goalTxt():b===4&&!ctl.isDone('chord')?'🎯 주황 선분이 현이에요. 빨간 점을 끌어서 중심각을 <b>60°</b>로 바꿔 보세요':'');
    if(b===0||b===3)F.msg.innerHTML='';
    draw()}};
}
function ctRapidFig(k,seed){
  const TH=`stroke="${HL}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"`;
  const angs=k===5?[30,40,45,60,80,90]:[30,40,45,50,60,70,80,90],th=angs[seed%angs.length],R=70;
  const one=(C,t)=>{const a0=90-t/2,a1=90+t/2,P0=pol(C,R,a0),P1=pol(C,R,a1);
    let g=`<circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="none" stroke="#9aa3b5" stroke-width="1.8"/>`;
    const sec=`<path d="${secD(C,R,a0,a1)}"`;
    if(k===0)g+=`${sec} fill="none" stroke="${INK}" stroke-width="2"/><path d="${arcD(C,R,a0,a1)}" fill="none" ${TH}/>`;
    else if(k===1)g+=`${sec} fill="${HLs}" ${TH}/>`;
    else if(k===2)g+=`${sec} fill="none" stroke="#9aa3b5" stroke-width="1.6"/>`+`<path d="M ${pt(P0)} L ${pt(P1)}" ${TH}/>`;
    else if(k===3)g+=`${sec} fill="none" stroke="${INK}" stroke-width="2"/>`+`<path d="M ${pt(C)} L ${pt(P0)}" ${TH}/>`;
    else if(k===4)g+=`${sec} fill="none" ${TH}/>`;
    else g+=`${sec} fill="none" stroke="${INK}" stroke-width="1.6"/>`+`<path d="${arcD(C,R,a0,a1)} Z" fill="${HLs}" ${TH}/>`;
    g+=svgDot(P0,3.4)+svgDot(P1,3.4)+svgDot(C,3.6)+svgTx([C[0],C[1]+16],'O',{size:15})+svgAng(C,a0,a1,t+'°',{col:BL,size:15,r:18,lr:t>=150?30:Math.max(34,40/Math.sin(rad(t/2))*0.62)});
    return g};
  const g=one([95,112],th)+one([285,112],2*th)+svgTx([190,112],'→',{size:26,col:INK})+svgTx([190,140],'× 2',{size:15,sans:true,col:BL});
  return svgBox(380,205,g,'한 원에서 중심각이 2배인 두 부채꼴');
}
const shufBy=(sd,arr)=>{const a=arr.slice();let x=(sd*2654435761)>>>0;for(let i=a.length-1;i>0;i--){x=(x*1103515245+12345)>>>0;const j=x%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
/* [T20] 첫걸음 차시 마무리: 보기 4개, 틀리면 make로 숫자를 바꾼 비슷한 문제 */
function t1Given(sd){
  const pairs=[[30,60],[30,90],[40,80],[40,120],[45,90],[45,135],[60,120],[60,180]],[a,b]=pairs[sd%pairs.length],area=(sd>>>3)%2===1,L=2+(sd%5)*(area?2:1);
  const nm=area?'넓이':'호의 길이',other=area?'호의 길이':'넓이',u=area?'cm²':'cm';
  const ans=`중심각이 ${b}°인 부채꼴의 ${nm}`;
  return{id:'t1g'+sd,kind:'given',make:t1Given,q:`「한 원에서 중심각의 크기가 ${a}°인 부채꼴의 ${nm}가 ${L} ${u}일 때, 중심각의 크기가 ${b}°인 부채꼴의 ${nm}를 구하시오.」에서 <b>구해야 하는 것</b>을 고르세요.`,
    fig:()=>ctTwoSec({a,b,l1:`${L} ${u}`,l2:'',mode:area?'area':'arc',hl:['val1','ang1','ang2']}),
    choices:shufBy(sd,[ans,`중심각이 ${a}°인 부채꼴의 ${nm}`,`중심각이 ${b}°인 부채꼴의 ${other}`,'원 전체의 둘레']),ans,
    hint:'문장 맨 끝 "구하시오" 바로 앞을 봐요.',why:`문장 끝에서 구하라는 것을 찾았어요. 구할 것은 <b>${ans}</b>예요.`};
}
function t1Pair(sd){
  const pairs=[[40,100,6],[50,70,10],[60,80,9],[30,75,4],[45,60,12],[80,120,8],[40,60,8]],[a,b,v]=pairs[sd%pairs.length];
  const ans=`${a} : ${b} = ${v} : x`;
  return{id:'t1p'+sd,kind:'pair',make:t1Pair,q:`한 원에서 중심각의 크기가 <b>${a}°</b>인 부채꼴의 넓이가 <b>${v} cm²</b>이고, 중심각의 크기가 <b>${b}°</b>인 부채꼴의 넓이가 <i>x</i> cm²일 때, <i>x</i>를 구하는 식으로 옳은 것을 고르세요.`,
    fig:()=>ctTwoSec({a,b,l1:`${v} cm²`,l2:'x cm²',mode:'area',hl:['val1','val2','ang1','ang2']}),
    choices:shufBy(sd,[ans,`${a} : ${b} = x : ${v}`,`${a} : x = ${v} : ${b}`,`x = ${v} + (${b} − ${a})`]),ans,
    hint:'중심각끼리, 넓이끼리 같은 순서로 짝을 맞춰요.',why:`중심각 ${a} : ${b}와 넓이 ${v} : x를 같은 순서로 짝 지었어요.`};
}
function t1Three(sd){
  const sets=[[1,2,3],[2,3,4],[1,3,5],[2,3,5],[3,4,5],[1,2,6],[2,5,5],[1,4,7]],[a,b,c]=sets[sd%sets.length],t=a+b+c;
  const opts=[t,3,360];[c,b,a*b*c,t+1,t*2].forEach(x=>{if(opts.length<4&&!opts.includes(x))opts.push(x)});
  const ans=t+'칸';
  return{id:'t1t'+sd,kind:'three',make:t1Three,q:`원 O 위의 세 점 A, B, C에 대하여 호 AB : 호 BC : 호 CA = <b>${a} : ${b} : ${c}</b>일 때, 원 한 바퀴 360°는 모두 몇 칸으로 나누어 생각하는지 고르세요.`,
    fig:()=>ctThreeArcs(a,b,c,{want:'BC',hl:[]}),
    choices:shufBy(sd,opts.map(x=>x+'칸')),ans,
    hint:'세 호를 모두 이으면 원 한 바퀴예요.',why:`세 호를 모두 합치면 원 한 바퀴라서 ${a} + ${b} + ${c} = <b>${t}칸</b>이에요.`};
}
const T1_CHECK_POOL=[t1Given(5),t1Pair(3),t1Three(2)];

/* ── [T101] 🌿 계단 문제 (js/02l-ladder.js): 목표 문제 · 빈칸 예제 · 목표 꼴(커지는 방향 → 작아지는 방향) · 거꾸로 구하기 ──
   차시 마무리에 섞는 꼴은 예전 생성기 그대로예요(이미 목표 꼴이라서 mix:false). */
const LR=seed=>mulberry((seed>>>0)+211);
const X_='<i class="math">x</i>',TRY_HINT='어렵다면 아래 [단계로 배우기]를 눌러도 좋아요.';
const lfig=o=>({svg:()=>`<div class="figbox">${ctTwoSec(o)}</div>`});
const uOf=area=>area?{w:'넓이',u:'cm²'}:{w:'호의 길이',u:'cm'};
const secTitle=(a,b,L,area)=>{const{w,u}=uOf(area);return`그림과 같이 한 원에서 중심각의 크기가 ${a}°인 부채꼴의 ${w}가 ${L} ${u}일 때, 중심각의 크기가 ${b}°인 부채꼴의 ${w} ${X_} ${u}를 구하시오.`};
const revTitle=(a,L1,L2)=>`그림과 같이 한 원에서 중심각의 크기가 ${a}°인 부채꼴의 호의 길이가 ${L1} cm이고, 호의 길이가 ${L2} cm인 부채꼴의 중심각의 크기가 ${X_}°일 때, ${X_}의 값을 구하시오.`;
const REV_HINT='이번에는 호의 길이가 둘 다 주어졌고, 구하는 것은 중심각의 크기예요.';
/* 유형 1 · 몇 배 */
function mulNums(seed,kFix){const r=LR(seed);let sm,k;do{sm=pick(r,[20,30,40,45,60]);k=kFix||pick(r,[2,3,4])}while(sm*k>180);const m=ri(r,2,7);return{sm,k,big:sm*k,m,M:m*k}}
function mulProb(seed,dir,area,hint,kFix){const{sm,k,big,m,M}=mulNums(seed,kFix),up=dir==='up',a=up?sm:big,b=up?big:sm,L=up?m:M,x=up?M:m,{u}=uOf(area);
  return{ptype:'cent:mul',title:secTitle(a,b,L,area),fig:lfig({a,b,l1:`${L} ${u}`,l2:`x ${u}`,mode:area?'area':'arc',hl:['val1','val2'],lenMark:!area}),finalQ:`${X_}의 값은?`,
    calc:{base:'mult',explain:up?`${a} × ${k} = ${b}, 중심각이 ${k}배예요. 그래서 ${L} × ${k} = <b>${x}</b>예요.`:`${b} × ${k} = ${a}, 중심각이 ${k}배 차이예요. 그래서 ${X_} × ${k} = ${L}, ${X_} = <b>${x}</b>예요.`},steps:[
    {q:`${X_}의 값은?`,type:'num',ans:x,suffix:u,hint,ok:up?`${a} × ${k} = ${b} 이므로 ${L} × ${k} = ${x}`:`${b} × ${k} = ${a} 이므로 ${x} × ${k} = ${L}`}]}}
const c1Goal=seed=>mulProb(seed,'down',false,TRY_HINT);
const c1Up=seed=>{const{sm,big}=mulNums(seed);return mulProb(seed,'up',seed%2===0,`중심각이 몇 배인지 먼저 봐요: ${sm} × □ = ${big}`)};
const c1Down=seed=>{const{sm,big}=mulNums(seed);return mulProb(seed,'down',seed%2===0,`중심각이 몇 배인지 먼저 봐요: ${sm} × □ = ${big}. 작아질 때도 곱셈으로 써요.`)};
function c1Ex(seed){const{sm,big,m,M}=mulNums(seed,2);
  return{ptype:'cent:mul',exForm:true,title:secTitle(sm,big,m,false),fig:lfig({a:sm,b:big,l1:`${m} cm`,l2:'x cm',mode:'arc',hl:['val1','val2'],lenMark:true}),
    calc:{base:'mult',explain:`${sm} × 2 = ${big}, 중심각이 2배예요. 그래서 ${m} × 2 = <b>${M}</b>예요.`},steps:HG_LADDER.exParts(seed,[
    {rows:[['①','한 원에서 호의 길이는 <b>중심각에 정비례</b>'],['',`중심각: ${sm}° → ${big}°`]],ask:['②','중심각은 몇 배가 됐나요?'],right:'2배',wrong:['3배',`${big-sm}배`,'1/2배'],
      hint:`${sm}에 몇을 곱하면 ${big}이 되는지 봐요.`,ok:`${sm} × <b>2</b> = ${big}`},
    {rows:[['③','중심각이 <b>2배</b> → 호의 길이도 <b>같은 배</b>'],['',`${sm}°인 호는 ${m} cm`]],ask:['④',`${big}°인 호의 길이를 구하는 식은?`],right:`${m} × 2`,wrong:[`${m} + ${big-sm}`,`${m} + 2`,`${m} ÷ 2`],
      hint:'더하는 것이 아니라 같은 배를 곱해요.'}],
    {ask:['⑤',`x = ${m} × 2 = □`],ans:M,suffix:'cm',hint:`${m} × 2를 계산해요.`,ok:`${sm} × 2 = ${big} 이므로 ${m} × 2 = ${M}`})}}
function c1Rev(seed){const{sm,k,big,m,M}=mulNums(seed+5),up=seed%2===0,a=up?sm:big,xx=up?big:sm,L1=up?m:M,L2=up?M:m;
  return{ptype:'cent:mul',title:revTitle(a,L1,L2),fig:lfig({a,b:xx,l1:`${L1} cm`,l2:`${L2} cm`,ang2:'x°',mode:'arc',hl:['ang2'],lenMark:true}),steps:[
    {q:`${X_}의 값은?`,type:'num',ans:xx,suffix:'°',hint:REV_HINT,ok:up?`호의 길이가 ${k}배(${L1} × ${k} = ${L2})이므로 중심각도 ${k}배, ${a} × ${k} = ${xx}`:`호의 길이가 ${k}배 차이(${L2} × ${k} = ${L1})이므로 ${xx} × ${k} = ${a}`}]}}
/* 유형 2 · 비 */
const g2=(a,b)=>b?g2(b,a%b):a;
function ratNums(seed,easy){const r=LR(seed);let p,q,g;
  do{[p,q]=easy?pick(r,[[2,3],[3,4],[2,5],[3,5]]):[ri(r,2,9),ri(r,2,9)];g=easy?10:pick(r,[5,10,15,20])}while(p>=q||g2(p,q)!==1||q%p===0||p*g<20||(p+q)*g>240);
  const m=easy?pick(r,[2,3]):ri(r,2,5);return{p,q,g,m,a:p*g,b:q*g}}
function ratProb(seed,dir,hint){const{p,q,m,a,b}=ratNums(seed),up=dir==='up',A=up?a:b,B=up?b:a,L=(up?p:q)*m,x=(up?q:p)*m;
  return{ptype:'cent:ratio',title:secTitle(A,B,L,false),fig:lfig({a:A,b:B,l1:`${L} cm`,l2:'x cm',mode:'arc',hl:['val1','val2'],lenMark:true}),finalQ:`${X_}의 값은?`,
    calc:{topic:'ratio',explain:`${a} : ${b} = ${p} : ${q}예요. ${up?`${p} : ${q} = ${L} : ${X_}`:`${p} : ${q} = ${X_} : ${L}`}에서 ${up?`앞끼리 ${m}배(${p} × ${m} = ${L})이니 뒤도 ${m}배, ${q} × ${m}`:`뒤끼리 ${m}배(${q} × ${m} = ${L})이니 앞도 ${m}배, ${p} × ${m}`} = <b>${x}</b>예요.`},steps:[
    {q:`${X_}의 값은?`,type:'num',ans:x,suffix:'cm',hint,ok:`${a} : ${b} = ${p} : ${q}, ${X_} = ${x}`}]}}
const c2Goal=seed=>ratProb(seed,'up',TRY_HINT);
const c2Up=seed=>{const{a,b}=ratNums(seed);return ratProb(seed,'up',`먼저 중심각의 비를 가장 간단한 자연수의 비로 나타내요: ${a} : ${b}`)};
const c2Down=seed=>{const{a,b}=ratNums(seed);return ratProb(seed,'down',`먼저 중심각의 비를 가장 간단한 자연수의 비로 나타내요(작은 각부터): ${a} : ${b}`)};
function c2Ex(seed){const{p,q,m,a,b}=ratNums(seed,true),L=p*m,x=q*m;
  return{ptype:'cent:ratio',exForm:true,title:secTitle(a,b,L,false),fig:lfig({a,b,l1:`${L} cm`,l2:'x cm',mode:'arc',hl:['val1','val2'],lenMark:true}),
    calc:{topic:'ratio',explain:`${a} : ${b} = ${p} : ${q}이고, 앞끼리 ${m}배(${p} × ${m} = ${L})이니 뒤도 ${m}배예요. ${q} × ${m} = <b>${x}</b>예요.`},steps:HG_LADDER.exParts(seed,[
    {rows:[['①','호의 길이의 비 = <b>중심각의 비</b>'],['',`중심각의 비 ${a} : ${b} = <b>${p} : ${q}</b>`],['',`${a}°인 호가 ${L} cm, ${b}°인 호가 x cm`]],ask:['②','비례식은?'],right:`${p} : ${q} = ${L} : x`,wrong:[`${p} : ${q} = x : ${L}`,`${q} : ${p} = ${L} : x`],
      hint:`${p}(${a}°)의 짝은 ${L} cm, ${q}(${b}°)의 짝은 x예요. 같은 순서로 써요.`},
    {rows:[['③',`<b>${p} : ${q} = ${L} : x</b>`],['',`앞끼리: ${p} × <b>${m}</b> = ${L}`]],ask:['④','x를 구하는 식은?'],right:`${q} × ${m}`,wrong:[`${q} + ${L-p}`,`${L} × ${q}`,`${q} + ${m}`],
      hint:`앞이 ${m}배가 됐으니 뒤도 ${m}배예요.`}],
    {ask:['⑤',`x = ${q} × ${m} = □`],ans:x,suffix:'cm',hint:`${q} × ${m}의 값을 구해요.`,ok:`${p} : ${q} = ${L} : ${x}`})}}
function c2Rev(seed){const{p,q,g,m,a,b}=ratNums(seed+7),L1=p*m,L2=q*m;
  return{ptype:'cent:ratio',title:revTitle(a,L1,L2),fig:lfig({a,b,l1:`${L1} cm`,l2:`${L2} cm`,ang2:'x°',mode:'arc',hl:['ang2'],lenMark:true}),steps:[
    {q:`${X_}의 값은?`,type:'num',ans:b,suffix:'°',hint:REV_HINT,ok:`호의 길이의 비 ${L1} : ${L2} = ${p} : ${q}, 중심각도 ${p} : ${q}. ${p} × ${g} = ${a} 이므로 ${q} × ${g} = ${b}`}]}}
/* 유형 3 · 세 호의 비로 중심각 구하기 */
const arcS=s=>`<span class="arcs">${s}</span>`;
function c3Plain(seed,hint){const P=GEN.centThree(seed),S=P.steps,last=S[S.length-1];
  return{ptype:P.ptype,title:P.title,fig:P.fig,finalQ:P.finalQ,
    calc:{topic:'div',explain:`전체 ${S[0].ans}칸이에요. 1칸은 360 ÷ ${S[0].ans} = ${S[1].ans}°, 그래서 <b>${last.ans}°</b>예요.`},steps:[
    {q:P.finalQ,type:'num',ans:last.ans,suffix:'°',hint,ok:last.ok||`${last.ans}°`}]}}
const c3Goal=seed=>c3Plain(seed,TRY_HINT);
const c3S2=seed=>c3Plain(seed,'호의 비를 모두 더해 전체 칸 수부터 구해요.');
const TRI=[[1,2,3],[2,3,4],[1,3,5],[3,4,5],[2,3,5]];
function c3Ex(seed){const r=LR(seed),[a,b,c]=pick(r,[[1,2,3],[1,1,2],[2,3,4],[1,2,2]]),t=a+b+c,one=360/t;
  return{ptype:'cent:three',exForm:true,title:`그림의 원 O에서 ${arcS('AB')} : ${arcS('BC')} : ${arcS('CA')} = ${a} : ${b} : ${c}일 때, ${arcS('BC')}에 대한 중심각의 크기를 구하시오.`,fig:{svg:()=>`<div class="figbox">${ctThreeArcs(a,b,c,{want:'BC',hl:['want']})}</div>`},
    calc:{topic:'div',explain:`360 ÷ ${t} = ${one}, 그래서 ${one} × ${b} = <b>${one*b}</b>예요.`},steps:HG_LADDER.exParts(seed,[
    {rows:[['①',`호의 비 ${a} : ${b} : ${c}`],['',`→ 한 바퀴를 ${a} + ${b} + ${c} = <b>${t}칸</b>으로`]],ask:['②','1칸의 중심각을 구하는 식은?'],right:`360 ÷ ${t}`,wrong:[`180 ÷ ${t}`,`360 ÷ ${b}`,`360 × ${t}`],
      hint:`한 바퀴는 360°예요. 그것을 ${t}칸으로 똑같이 나눠요.`,ok:`1칸 = <b>${one}°</b>`},
    {rows:[['③',`1칸 = <b>${one}°</b>`],['',`${arcS('BC')}는 비에서 <b>${b}칸</b>`]],ask:['④',`${arcS('BC')}의 중심각을 구하는 식은?`],right:`${one} × ${b}`,wrong:[`${one} + ${b}`,`${one} × ${a}`,`${one} × ${c}`,`${one} ÷ ${b}`],
      hint:`1칸이 ${one}°이고 ${b}칸이에요.`}],
    {ask:['⑤',`${one} × ${b} = □`],ans:one*b,suffix:'°',hint:`${one} × ${b}`,ok:`${one} × ${b} = ${one*b}°`})}}
function c3Rev(seed){const r=LR(seed),[a,b,c]=pick(r,TRI),t=a+b+c,one=360/t,ok=`${a} : ${b} : ${c}`;
  return{ptype:'cent:three',title:`원 O에서 세 호 ${arcS('AB')}, ${arcS('BC')}, ${arcS('CA')}에 대한 중심각의 크기가 차례로 ${one*a}°, ${one*b}°, ${one*c}°일 때, ${arcS('AB')} : ${arcS('BC')} : ${arcS('CA')}를 가장 간단한 자연수의 비로 나타내시오.`,fig:{svg:()=>`<div class="figbox">${ctThreeArcs(a,b,c,{})}</div>`},steps:[
    {q:'세 호의 길이의 비는?',type:'choice',choices:shuffle(r,[ok,`${c} : ${b} : ${a}`,`${a} : ${c} : ${b}`,`${a+1} : ${b} : ${c}`]),ans:ok,hint:'이번에는 중심각이 주어졌고, 구하는 것은 호의 길이의 비예요.',ok:`호의 길이의 비는 중심각의 비와 같아요. ${one*a} : ${one*b} : ${one*c} = ${ok}`}]}}
/* 숫자 뒤 조사 맞추기: 12이에요 → 12예요, 3를 → 3을 (숫자를 읽었을 때 받침이 있는지로) */
const nj=s=>String(s).replace(/(\d)((?:<\/b>)?)(이에요|예요|으로|로|을|를|은|는|이|가)(?![가-힣])/g,(m,d,t,p)=>{const bat=/[013678]/.test(d),rl=/[178]/.test(d);
  const o=/요$/.test(p)?(bat?'이에요':'예요'):/로$/.test(p)?(bat&&!rl?'으로':'로'):/[을를]/.test(p)?(bat?'을':'를'):/[은는]/.test(p)?(bat?'은':'는'):(bat?'이':'가');return d+t+o});
const njProb=P=>{if(!P)return P;P.title=nj(P.title);if(P.finalQ)P.finalQ=nj(P.finalQ);P.steps.forEach(s=>{s.q=nj(s.q);if(s.hint)s.hint=nj(s.hint);if(s.ok)s.ok=nj(s.ok)});if(P.calc&&P.calc.explain)P.calc.explain=nj(P.calc.explain);return P};
const NJ=g=>seed=>njProb(g(seed));
const LADDER={
  1:{goal:NJ(c1Goal),mix:false,ex:NJ(c1Ex),s2:[NJ(c1Up),NJ(c1Down)],rev:NJ(c1Rev)},
  2:{goal:NJ(c2Goal),mix:false,ex:NJ(c2Ex),s2:[NJ(c2Up),NJ(c2Down)],rev:NJ(c2Rev)},
  3:{goal:NJ(c3Goal),mix:false,ex:NJ(c3Ex),s2:[NJ(c3S2)],rev:NJ(c3Rev)}};

window.HG_LES=window.HG_LES||{};
window.HG_LES.cent={GEN_COMPOUND,T1_CHECK_POOL,ctRapidFig,ctThreeArcs,ctTwoSec,owlCentScene,playOverlap,playTimes,LADDER};
})();
