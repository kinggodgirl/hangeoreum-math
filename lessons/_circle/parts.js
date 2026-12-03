/* [T78] circle 단원 차시들이 같이 쓰는 그림·조작·생성기. 원래 js/02t-tracks-circle.js ([T16] 교과서 한 걸음 — Ⅵ. 평면도형의 성질 1차시(arc: 원과 부채꼴) · 3차시(sector: 부채꼴 호와 넓이))
 * 차시 하나에만 쓰는 그림·조작은 lessons/<차시>/parts.js, 글(장면 말·문제 글·등록)은 lessons/<차시>/content.js.
 * 내주는 것: window.HG_LES._circle */
(()=>{
'use strict';

const INK='#1d2640',BL='#2a4d9e',BLs='#dbe5f7',HL='#e08a1e',HLs='#fde3c3',RD='#b83a3a';
const MF="'Times New Roman',Times,serif";
const rad=a=>a*Math.PI/180,pol=(C,R,a)=>[C[0]+R*Math.cos(rad(a)),C[1]-R*Math.sin(rad(a))];
const f1=n=>Math.round(n*10)/10,pt=P=>`${f1(P[0])} ${f1(P[1])}`;
const svgB=(w,h,s,lab)=>`<svg viewBox="0 0 ${w} ${h}" class="ct-svg" role="img" aria-label="${lab||'원'}" style="font-family:${MF}">${s}</svg>`;
const arcD=(C,R,a0,a1)=>`M ${pt(pol(C,R,a0))} A ${R} ${R} 0 ${Math.abs(a1-a0)>180?1:0} 0 ${pt(pol(C,R,a1))}`;
const secD=(C,R,a0,a1)=>`M ${pt(C)} L ${pt(pol(C,R,a0))} A ${R} ${R} 0 ${Math.abs(a1-a0)>180?1:0} 0 ${pt(pol(C,R,a1))} Z`;
const ln=(P,Q,col=INK,w=2.4,d='')=>`<line x1="${f1(P[0])}" y1="${f1(P[1])}" x2="${f1(Q[0])}" y2="${f1(Q[1])}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${d?` stroke-dasharray="${d}"`:''}/>`;
const dot=(P,r=4,col=INK)=>`<circle cx="${f1(P[0])}" cy="${f1(P[1])}" r="${r}" fill="${col}"/>`;
const tx=(P,s,o={})=>`<text x="${f1(P[0])}" y="${f1(P[1])}" font-size="${o.size||17}" text-anchor="${o.anchor||'middle'}" dominant-baseline="central" fill="${o.col||INK}" ${o.sans?`font-family="'IBM Plex Sans KR',sans-serif" font-weight="700"`:''} stroke="#fff" stroke-width="3" paint-order="stroke">${s}</text>`;
/* ── [T21] 부엉 쌤 그림극 그림: <g data-b="n">는 n번째 줄에서 나타나고, class="dr" 선은 그려지듯 나타나요 ── */
const OB=(b,inner)=>`<g data-b="${b}">${inner}</g>`;
const drP=(d,col,w,o='')=>`<path class="dr" d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o}/>`;
const drL=(P,Q,col,w,o='')=>drP(`M ${pt(P)} L ${pt(Q)}`,col,w,o);

/* ── 3차시 sector 그림 도우미 ── */
function secFigS(R,rIn,th,opt={}){
  const C=[155,140],radR=86,a0=90-th/2,a1=90+th/2;
  /* [T23] 원 전체(360°): 부채꼴 경로는 시작점=끝점이라 그려지지 않아요 → 원으로 그리고 반지름(또는 지름)을 표시해요 */
  if(th>=360){
    let c=`<circle cx="${C[0]}" cy="${C[1]}" r="${radR}" fill="${opt.plain?'#eef2f8':opt.askPerim?'#fff7ec':HLs}" stroke="${opt.askPerim?HL:INK}" stroke-width="${opt.askPerim?5.5:2.4}"/>`;
    if(opt.dLab)c+=ln(pol(C,radR,180),pol(C,radR,0),BL,2.6)+dot(pol(C,radR,180),3.5)+dot(pol(C,radR,0),3.5)+tx([C[0],C[1]-16],opt.dLab,{sans:true,col:BL,size:15});
    else if(opt.rLab)c+=ln(C,pol(C,radR,0),BL,2.6)+dot(pol(C,radR,0),3.5)+tx([C[0]+radR/2,C[1]-16],opt.rLab,{sans:true,col:BL,size:15});
    c+=dot(C,4)+tx([C[0]-14,C[1]+16],'O',{size:16});
    return svgB(310,235,c,'원 그림');
  }
  /* [T20] askPerim: 둘레를 묻는 문제(테두리 전체 주황) · noAng: 중심각을 묻는 문제라 각도 숫자 숨김 */
  /* [T23] plain: 빠른 구별(글을 읽고 구할 것 고르기)이라 주황 없이 · askArc: 호의 길이를 물을 때 호만 주황 */
  const fillC=opt.plain?'#eef2f8':(opt.askPerim||opt.askArc)?'#fff7ec':HLs;
  let s=`<path d="${secD(C,radR,a0,a1)}" fill="${fillC}" stroke="${INK}" stroke-width="2.4"/>`;
  if(opt.askArc&&!rIn)s+=`<path d="${arcD(C,radR,a0,a1)}" fill="none" stroke="${HL}" stroke-width="5.5" stroke-linecap="round"/>`;
  if(rIn){const rr=radR*(rIn/R);s+=`<path d="${secD(C,rr,a0,a1)}" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
    if(opt.perim)s+=`<path d="${arcD(C,radR,a0,a1)}" fill="none" stroke="${BL}" stroke-width="4.5"/><path d="${arcD(C,rr,a0,a1)}" fill="none" stroke="${BL}" stroke-width="4"/>`+ln(pol(C,rr,a0),pol(C,radR,a0),RD,3.5)+ln(pol(C,rr,a1),pol(C,radR,a1),RD,3.5);
    if(opt.askPerim)s+=`<path d="${arcD(C,radR,a0,a1)}" fill="none" stroke="${HL}" stroke-width="5.5" stroke-linecap="round"/><path d="${arcD(C,rr,a0,a1)}" fill="none" stroke="${HL}" stroke-width="5.5" stroke-linecap="round"/>`+ln(pol(C,rr,a0),pol(C,radR,a0),HL,5.5)+ln(pol(C,rr,a1),pol(C,radR,a1),HL,5.5)}
  if(opt.arcLab)s+=tx(pol(C,radR+18,90),opt.arcLab,{sans:true,col:/\?/.test(opt.arcLab)?HL:BL,size:15});
  if(opt.rLab)s+=tx(pol(C,radR*0.55,a0-16),opt.rLab,{sans:true,col:BL,size:14});
  if(th&&!opt.noAng)s+=tx(pol(C,rIn?Math.min(32,radR*(rIn/R)*0.55):32,90),th+'°',{size:15,col:opt.rLab||opt.arcLab?BL:INK});
  return svgB(310,235,s,'부채꼴 그림');
}
  /* ── 3차시 sector:shade (자주 나오는 복합) 등록 ── */
  if(typeof GEN==='object'&&typeof PTYPES==='object'&&PTYPES.sector&&!GEN.sectorShade){
    GEN.sectorShade=seed=>{
      const r=(seed*1664525+1013904223)>>>0,rr=[2,4,6][r%3],R=2*rr,th=[60,90,180][(r>>>3)%3];
      const big=R*R*th/360,small=rr*rr*th/360,ans=big-small;
      const arcB=2*R*th/360,arcS=2*rr*th/360;
      return{ptype:'sector:shade',title:`중심각이 ${th}°이고 반지름이 ${R} cm인 큰 부채꼴에서 같은 중심을 가진 반지름 ${rr} cm인 작은 부채꼴을 뺐을 때 색칠한 부분의 <b>넓이</b>를 구하시오.`,
        fig:{svg:()=>`<div class="figbox">${secFigS(R,rr,th,{rLab:`${R} cm`})}</div>`},
        finalQ:'색칠한 부분의 넓이는 몇 cm²인가요?',steps:[
          {tag:'큰 부채꼴의 넓이',q:`반지름 ${R} cm, 중심각 ${th}°인 큰 부채꼴의 넓이는?`,type:'pi',ans:big,suffix:'cm²',hint:`원 넓이 ${R*R}π × (${th}/360)`},
          {tag:'작은 부채꼴의 넓이',q:`반지름 ${rr} cm, 중심각 ${th}°인 작은 부채꼴의 넓이는?`,type:'pi',ans:small,suffix:'cm²',hint:`원 넓이 ${rr*rr}π × (${th}/360)`},
          {tag:'큰 것 − 작은 것',q:`색칠한 넓이 = ${big}π − ${small}π = ?`,type:'pi',ans:ans,suffix:'cm²',hint:`${big} − ${small}에 π를 붙여요. (호의 합은 ${(arcB+arcS)}π + 양쪽 직선 ${2*(R-rr)} cm도 둘레에서 꼭 더해요!)`,ok:`${big}π − ${small}π = ${ans}π cm²`}]};
    };
    PTYPES.sector.push({no:6,nm:'색칠한 부분의 넓이 (큰 것 − 작은 것)',tb:'201쪽 · 자주 나오는 복합',key:'<b>큰 부채꼴 − 작은 부채꼴</b>로 넓이를 구하고, 둘레를 구할 땐 <b>곧은 선분 2개</b>도 빼먹지 마세요!',pt:['sector:shade'],src:['sectorShade']});
    GEN.ty_sector_6=seed=>GEN.sectorShade(seed);
    GEN.mix_sector=seed=>{const L=PTYPES.sector;return GEN[tyKey('sector',L[seed%L.length].no)](Math.floor(seed/L.length)+1)};
    LESSON_OF.ty_sector_6='sector';LESSON_OF.sectorShade='sector';
    PTYPE_NM['sector:shade']='3차시 · 색칠한 부분 넓이';
  }

window.HG_LES=window.HG_LES||{};
window.HG_LES._circle={BL,BLs,HL,HLs,INK,OB,RD,arcD,dot,drL,drP,f1,ln,pol,pt,rad,secD,secFigS,svgB,tx};
})();
