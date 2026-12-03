/* [T78] 차시 sector — 이 차시에만 쓰는 그림·조작·생성기. 같이 쓰는 것은 lessons/_circle/parts.js, 글은 같은 폴더 content.js.
 * 내주는 것: window.HG_LES.sector */
(()=>{
'use strict';
const {BL,BLs,HL,HLs,INK,OB,RD,arcD,dot,drL,drP,f1,ln,pol,pt,rad,secD,secFigS,svgB,tx}=window.HG_LES._circle;

/* [T21] 3차시 sector 부엉 쌤 그림극 그림 */
function owlSecScene(k){
  if(k===1){/* 원의 둘레 = 지름 × π, 둘레를 펴 보기 */
    const C=[170,88],R=46,d=2*R,L=Math.PI*d,x0=170-L/2,y=196;
    let s=OB(0,drP(`M ${C[0]+R} ${C[1]} A ${R} ${R} 0 1 0 ${C[0]-R} ${C[1]} A ${R} ${R} 0 1 0 ${C[0]+R} ${C[1]}`,HL,5)+dot(C,3.6)+tx([C[0]+14,C[1]+14],'O',{size:15}));
    s+=OB(1,drL(pol(C,R,180),pol(C,R,0),BL,4)+tx([C[0],C[1]-14],'지름 12 cm',{sans:true,size:13,col:BL}));
    s+=OB(2,drL([x0,y],[x0+L,y],HL,5)+[0,1,2].map(i=>`<g class="ob-pop">${ln([x0+i*d+3,y+18],[x0+(i+1)*d-3,y+18],BL,4)}</g>`).join('')+ln([x0+3*d+3,y+18],[x0+L,y+18],'#9fb3dd',4)+tx([x0+L/2,y-16],'둘레를 쭉 편 길이',{sans:true,size:13,col:HL})+tx([x0+L/2,y+38],'지름 3개와 조금 더 (약 3.14배)',{sans:true,size:13,col:BL}));
    return svgB(340,250,s,'원의 둘레를 펴서 지름과 비교하기');
  }
  if(k===2){/* 원을 잘라 붙여 직사각형 */
    const C=[70,96],R=50,n=8,t=360/n;
    let s=OB(0,[...Array(n)].map((_,i)=>`<path d="${secD(C,R,i*t,(i+1)*t)}" fill="${i%2?BLs:HLs}" stroke="${INK}" stroke-width="1.4"/>`).join('')+dot(C,3));
    const w=Math.PI*R/(n/2),x0=150,y0=66,h=R;let z='';
    for(let i=0;i<n;i++){const up=i%2===0,xl=x0+i*w/2,xr=xl+w,xm=(xl+xr)/2;
      z+=up?`<path d="M ${f1(xm)} ${y0} L ${f1(xr)} ${y0+h} Q ${f1(xm)} ${y0+h+8} ${f1(xl)} ${y0+h} Z" fill="${HLs}" stroke="${INK}" stroke-width="1.4"/>`
        :`<path d="M ${f1(xm)} ${y0+h} L ${f1(xl)} ${y0} Q ${f1(xm)} ${y0-8} ${f1(xr)} ${y0} Z" fill="${BLs}" stroke="${INK}" stroke-width="1.4"/>`}
    s+=OB(1,`<g class="ob-pop">${z}</g>`+tx([134,96],'→',{size:24}));
    const W=w*(n+1)/2;
    s+=OB(2,drL([x0,y0+h+26],[x0+W,y0+h+26],HL,4)+tx([x0+W/2,y0+h+42],'가로 = 반둘레 (반지름 × π)',{sans:true,size:12.5,col:HL})+drL([x0+W+10,y0],[x0+W+10,y0+h],BL,4)+tx([x0+W+14,y0+h/2],'반지름',{sans:true,size:12.5,col:BL,anchor:'start'}));
    s+=OB(3,`<g class="ob-pop">${tx([200,205],'원의 넓이 = 반둘레 × 반지름',{sans:true,size:16,col:INK})}</g>`);
    return svgB(400,230,s,'원을 잘라 붙여 직사각형 만들기');
  }
  if(k===3){/* 360 ÷ 60 = 6조각 중 1조각 */
    const C=[170,118],R=92;
    let s=`<circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="none" stroke="#9aa3b5" stroke-width="2"/>`+dot(C,3.6)+tx([C[0]+12,C[1]+16],'O',{size:15});
    s+=OB(0,ln(C,pol(C,R,60),INK,2.6)+ln(C,pol(C,R,120),INK,2.6)+drP(arcD(C,24,60,120),INK,2)+tx(pol(C,40,90),'60°',{size:14}));
    s+=OB(1,[180,240,300,0].map(a=>drL(C,pol(C,R,a),'#7c8aa8',2,' stroke-dasharray="5 5"')).join('')+[1,2,3,4,5,6].map(i=>`<g class="ob-pop">${tx(pol(C,R*0.78,90+(i-1)*60),i,{size:15,col:'#55607a'})}</g>`).join(''));
    s+=OB(2,drP(arcD(C,R,60,120),HL,6)+tx(pol(C,R+18,90),'호 = 12π × 60/360 = 2π',{sans:true,size:13,col:HL}));
    s+=OB(3,`<path d="${secD(C,R,60,120)}" fill="${HLs}" stroke="none" opacity=".9"/>`+ln(C,pol(C,R,60),INK,2.6)+ln(C,pol(C,R,120),INK,2.6)+`<path d="${arcD(C,R,60,120)}" fill="none" stroke="${HL}" stroke-width="6" stroke-linecap="round"/>`+`<g class="ob-pop">${tx([C[0],C[1]+R+20],'넓이 = 36π × 60/360 = 6π',{sans:true,size:13,col:'#9a5a12'})}</g>`);
    return svgB(340,250,s,'원을 6조각으로 나누기');
  }
  if(k===4){/* 부채꼴도 잘라 붙이면 직사각형 */
    const C=[80,150],R=100,a0=60,a1=120,n=6,t=(a1-a0)/n;
    let s=OB(0,[...Array(n)].map((_,i)=>`<path d="${secD(C,R,a0+i*t,a0+(i+1)*t)}" fill="${i%2?BLs:HLs}" stroke="${INK}" stroke-width="1.3"/>`).join('')+dot(C,3)+tx([C[0],C[1]+15],'O',{size:14})+tx(pol(C,R+14,90),'호 l',{size:14,col:BL})+tx(pol(C,R/2,52),'r',{size:15,col:BL}));
    const arcL=rad(a1-a0)*R,w=arcL/(n/2),x0=168,y0=48,h=R*0.9;let z='';
    for(let i=0;i<n;i++){const up=i%2===0,xl=x0+i*w/2,xr=xl+w,xm=(xl+xr)/2;
      z+=up?`<path d="M ${f1(xm)} ${f1(y0+h)} L ${f1(xl)} ${y0} Q ${f1(xm)} ${y0-5} ${f1(xr)} ${y0} Z" fill="${HLs}" stroke="${INK}" stroke-width="1.3"/>`
        :`<path d="M ${f1(xm)} ${y0} L ${f1(xr)} ${f1(y0+h)} Q ${f1(xm)} ${f1(y0+h+5)} ${f1(xl)} ${f1(y0+h)} Z" fill="${BLs}" stroke="${INK}" stroke-width="1.3"/>`}
    s+=OB(1,`<g class="ob-pop">${z}</g>`+tx([140,100],'→',{size:24}));
    const W=w*(n+1)/2;
    s+=OB(2,drL([x0,y0+h+20],[x0+W,y0+h+20],HL,4)+tx([x0+W/2,y0+h+36],'가로 = 호의 반 (½ l)',{sans:true,size:12.5,col:HL})+drL([x0+W+10,y0],[x0+W+10,y0+h],BL,4)+tx([x0+W+14,y0+h/2],'세로 = r',{sans:true,size:12.5,col:BL,anchor:'start'}));
    return svgB(370,210,s,'부채꼴을 잘라 붙여 직사각형 만들기');
  }
  /* k===5 색칠한 도형의 둘레: 큰 호 → 작은 호 → 곧은 선분 2개 */
  const C=[170,190],R=150,r=75,a0=60,a1=120;
  let s=`<path d="M ${pt(pol(C,r,a0))} L ${pt(pol(C,R,a0))} A ${R} ${R} 0 0 0 ${pt(pol(C,R,a1))} L ${pt(pol(C,r,a1))} A ${r} ${r} 0 0 1 ${pt(pol(C,r,a0))} Z" fill="${HLs}" stroke="${INK}" stroke-width="1.6"/>`+`<path d="${secD(C,r,a0,a1)}" fill="none" stroke="#b5bece" stroke-width="1.4" stroke-dasharray="4 5"/>`+dot(C,3.4)+tx([C[0]+14,C[1]-4],'O',{size:15});
  s+=OB(1,drP(arcD(C,R,a0,a1),BL,6)+tx(pol(C,R+14,90),'① 큰 호',{sans:true,size:13,col:BL}));
  s+=OB(2,drP(arcD(C,r,a0,a1),BL,6)+tx(pol(C,r-16,90),'② 작은 호',{sans:true,size:13,col:BL}));
  s+=OB(3,drL(pol(C,r,a0),pol(C,R,a0),RD,6)+drL(pol(C,r,a1),pol(C,R,a1),RD,6)+tx(pol(C,(R+r)/2+6,a0-9),'③ 4 cm',{sans:true,size:13,col:RD})+tx(pol(C,(R+r)/2+6,a1+9),'④ 4 cm',{sans:true,size:13,col:RD}));
  return svgB(340,215,s,'색칠한 도형의 둘레 차례로 따라가기');
}

function squareCornerSVG(a,plain){
  const g=`<rect x="65" y="30" width="150" height="150" fill="${plain?'#eef2f8':HLs}" stroke="${INK}" stroke-width="2.4"/>`+
    `<path d="M 65 180 L 65 30 A 150 150 0 0 1 215 180 Z" fill="#fff" stroke="${INK}" stroke-width="2"/>`+
    tx([140,196],`한 변 ${a} cm`,{sans:true,size:15,col:BL});
  return svgB(280,220,g,'정사각형에서 사분원 뺀 도형');
}
/* [T20] 나뭇잎 모양(S9): 정사각형 ABCD에서 B, D를 중심으로 하는 두 사분원이 겹친 부분 */
function leafSVG(a){
  const g=`<rect x="70" y="30" width="150" height="150" fill="#fff" stroke="${INK}" stroke-width="2.4"/>`+
    `<path d="M 70 30 A 150 150 0 0 1 220 180 A 150 150 0 0 1 70 30 Z" fill="${HLs}" stroke="${HL}" stroke-width="3"/>`+
    dot([70,30])+dot([70,180])+dot([220,180])+dot([220,30])+
    tx([58,22],'A',{size:16})+tx([58,190],'B',{size:16})+tx([232,190],'C',{size:16})+tx([232,22],'D',{size:16})+
    tx([145,200],`한 변 ${a} cm`,{sans:true,size:15,col:BL});
  return svgB(290,216,g,'정사각형 안의 나뭇잎 모양');
}
/* [T20] 첫걸음 구별하기(S1): 문제 문장을 읽고 구할 것과 단위를 함께 골라요 */
const S1_CH=['호의 길이 · cm','넓이 · cm²','둘레의 길이 · cm','중심각 · °','넓이 · cm','호의 길이 · cm²'];
function sectorRapid(k,seed){
  const r=[3,4,5,6,8,9][seed%6],th=[60,90,120,150,45][Math.floor(seed/6)%5],d=2*r,r3=[3,6,9][seed%3];
  const P=(t,f,ans,why)=>({fig:`<div style="font-size:17px;line-height:1.55;text-align:left;margin:0 0 8px;padding:10px 12px;border-radius:12px;background:#f6f8fc">${t}</div>${f}`,ans,why});
  const sec=o=>secFigS(r,null,th,Object.assign({plain:true},o));
  switch(k){
    case 0:return P(`반지름의 길이가 ${r} cm, 중심각의 크기가 ${th}°인 부채꼴의 호의 길이를 구하시오.`,sec({rLab:`${r} cm`}),S1_CH[0],'굽은 선의 <b>길이</b>를 구하니까 단위는 <b>cm</b>예요.');
    case 1:return P(`반지름의 길이가 ${r} cm, 중심각의 크기가 ${th}°인 부채꼴의 넓이를 구하시오.`,sec({rLab:`${r} cm`}),S1_CH[1],'색칠한 만큼의 <b>넓이</b>라서 단위는 <b>cm²</b>예요.');
    case 2:return P(`반지름의 길이가 ${r} cm, 중심각의 크기가 ${th}°인 부채꼴의 둘레의 길이를 구하시오.`,sec({rLab:`${r} cm`}),S1_CH[2],'테두리를 한 바퀴 잰 <b>둘레의 길이</b>라서 단위는 <b>cm</b>예요.');
    case 3:return P(`반지름의 길이가 ${r3} cm이고 호의 길이가 ${2*r3/3}π cm인 부채꼴의 넓이를 구하시오.`,secFigS(r3,null,120,{rLab:`${r3} cm`,arcLab:`${2*r3/3}π cm`,noAng:true,plain:true}),S1_CH[1],'문제에 cm가 나오지만 구하는 건 <b>넓이</b>라서 단위는 <b>cm²</b>예요.');
    case 4:return P(`반지름의 길이가 ${r} cm이고 넓이가 ${r}π cm²인 부채꼴의 호의 길이를 구하시오.`,secFigS(r,null,360/r,{rLab:`${r} cm`,noAng:true,plain:true}),S1_CH[0],'문제에 cm²가 나오지만 구하는 건 <b>호의 길이</b>라서 단위는 <b>cm</b>예요.');
    case 5:return P(`반지름의 길이가 ${r3} cm이고 호의 길이가 ${2*r3/3}π cm인 부채꼴의 중심각의 크기를 구하시오.`,secFigS(r3,null,120,{rLab:`${r3} cm`,arcLab:`${2*r3/3}π cm`,noAng:true,plain:true}),S1_CH[3],'<b>중심각의 크기</b>는 각도라서 단위는 <b>°(도)</b>예요.');
    case 6:return P(`지름의 길이가 ${d} cm인 원의 넓이를 구하시오.`,secFigS(r,null,360,{noAng:true,dLab:`${d} cm`,plain:true}),S1_CH[1],'원 안쪽 전체의 <b>넓이</b>라서 단위는 <b>cm²</b>예요.');
    case 7:return P(`반지름의 길이가 ${r} cm인 원의 둘레의 길이를 구하시오.`,secFigS(r,null,360,{noAng:true,rLab:`${r} cm`,plain:true}),S1_CH[2],'원 테두리 한 바퀴의 <b>길이</b>라서 단위는 <b>cm</b>예요.');
    case 8:return P(`그림과 같이 중심이 같은 두 부채꼴로 만든 색칠한 부분의 둘레의 길이를 구하시오.`,secFigS(2*r,r,90,{plain:true}),S1_CH[2],'색칠한 부분의 테두리 <b>둘레의 길이</b>라서 단위는 <b>cm</b>예요.');
    default:return P(`한 변의 길이가 ${d} cm인 정사각형에서 사분원을 뺀 색칠한 부분의 넓이를 구하시오.`,squareCornerSVG(d,true),S1_CH[1],'색칠한 부분의 <b>넓이</b>라서 단위는 <b>cm²</b>예요.');
  }
}

/* [T23] 첫걸음 차시 마무리: 유형 1·2·4 식 고르기(보기 4개, 틀리면 make로 숫자를 바꾼 비슷한 문제). 주황 = 구할 것 */
const shufS=(sd,arr)=>{const a=arr.slice();let x=(sd*2654435761)>>>0;for(let i=a.length-1;i>0;i--){x=(x*1103515245+12345)>>>0;const j=x%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
function t1Circ(sd){
  const r=[3,4,5,6,7,8,9][sd%7],ans=`${2*r} × π`;
  return{id:'t1c'+sd,kind:'circ',make:t1Circ,q:`반지름의 길이가 <b>${r} cm</b>인 원의 <b>둘레의 길이</b>를 구하는 식으로 옳은 것을 고르세요.`,
    fig:()=>secFigS(r,null,360,{rLab:`${r} cm`,askPerim:true}),
    choices:shufS(sd,[ans,`${r} × π`,`${r} × ${r} × π`,`${r} × 2`]),ans,
    hint:'둘레 하면 π! π는 지름을 둘레로 바꾸는 수예요. 먼저 지름을 구해요.',why:`지름 ${r} × 2 = ${2*r}에 π를 곱해요. 둘레 = <b>${2*r} × π = ${2*r}π cm</b>예요.`};
}
function t1Arc(sd){
  const r=[3,4,5,6,8,9][sd%6],th=[60,90,120,150][Math.floor(sd/6)%4],D=2*r,ans=`${D}π × ${th}/360`;
  return{id:'t1a'+sd,kind:'arc',make:t1Arc,q:`반지름의 길이가 <b>${r} cm</b>, 중심각의 크기가 <b>${th}°</b>인 부채꼴의 <b>호의 길이</b>를 구하는 식으로 옳은 것을 고르세요.`,
    fig:()=>secFigS(r,null,th,{rLab:`${r} cm`,arcLab:'? cm',askArc:true}),
    choices:shufS(sd,[ans,`${r*r}π × ${th}/360`,`${D}π × 360/${th}`,`${r}π × ${th}/360`]),ans,
    hint:'호의 길이는 원의 둘레(지름 × π)에서 중심각/360만큼이에요.',why:`원의 둘레 ${D}π에 ${th}/360을 곱해요. 식은 <b>${ans}</b>예요.`};
}
function t1Half(sd){
  const r=[3,4,5,6,8,9][sd%6],k=[2,4,6,8][Math.floor(sd/6)%4],P=n=>n===1?'π':n+'π',ans=`${P(k/2)} × ${r}`;
  return{id:'t1h'+sd,kind:'half',make:t1Half,q:`반지름의 길이가 <b>${r} cm</b>, 호의 길이가 <b>${k}π cm</b>인 부채꼴의 <b>넓이</b>를 구하는 식으로 옳은 것을 고르세요.`,
    fig:()=>secFigS(r,null,120,{rLab:`${r} cm`,arcLab:`${k}π cm`,noAng:true}),
    choices:shufS(sd,[ans,`${k}π × ${r}`,`${P(k/2)} × ${2*r}`,`${k}π × ${2*r}`]),ans,
    hint:'잘라 붙이면 직사각형! 가로는 호의 반, 세로는 반지름이에요.',why:`호의 반 ${P(k/2)} × 반지름 ${r}이라서 식은 <b>${ans}</b>예요.`};
}
  /* [T63] 장면 ③ 직접 해 보기: 빨간 점을 끌어 부채꼴을 만들면 '원을 몇 조각 낸 것 중 1조각'인지 → 🎯 조각 맞추기 → (중심각/360) 이름 → 🎯 호 길이 맞추기 */
  function playSecPiece(slot,ctl){
    const O=window.HG_OPL;if(!O){slot.innerHTML=owlSecScene(3);return{}}
    const C=[170,128],R=92,U=30;
    const F=O.plFrame(slot,svgB(340,250,`<rect width="340" height="250" fill="#fff" fill-opacity="0"/><circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="none" stroke="#b5bece" stroke-width="1.8"/><g class="opl-sec"></g>`+dot(C,3.6)+tx([C[0]-14,C[1]+14],'O',{size:16}),'빨간 점을 끌어서 부채꼴을 만들어 보세요'));
    const g=F.svg.querySelector('.opl-sec');
    const PIECE=[[4,90],[3,120],[6,60],[2,180],[12,30]],ARC=[2,3,4,6];
    let th=60,b=0,moved=false,seen=new Set([60]),pg=PIECE[0],ga=4;
    const nOf=a=>360%a===0?360/a:0;
    const draw=()=>{const H=pol(C,R,th),n=nOf(th);
      let s='';
      if(b>=1&&n)for(let k=1;k<n;k++)s+=ln(C,pol(C,R,k*th),'#8ea2c8',1.3,'4 4');
      s+=`<path d="${secD(C,R,0,th)}" fill="${BLs}" stroke="${INK}" stroke-width="2.2"/>`;
      if(b>=3)s+=`<path d="${arcD(C,R,0,th)}" fill="none" stroke="${HL}" stroke-width="5" stroke-linecap="round"/>`;
      s+=`<circle cx="${f1(H[0])}" cy="${f1(H[1])}" r="${b>=1?11:6}" fill="${RD}"/>`;
      s+=tx(pol(C,34,th/2),th+'°',{size:15});
      g.innerHTML=s;
      const fr=`<span class="opl-fr"><span>${th}</span><span>360</span></span>`;
      F.read.innerHTML=b===0?'반지름 6 cm · 원의 둘레 12π cm · 원의 넓이 36π cm²':
        (n?`원을 똑같이 <b class="opl-big">${n}조각</b> 낸 것 중 1조각`:`360 ÷ ${th}은 나누어떨어지지 않아요`)+(b>=3?` = 원의 ${fr}<br>호 = 12π × ${fr} = <b class="opl-big">${th/30}π cm</b> · 넓이 = 36π × ${fr} = <b class="opl-big">${th/10}π cm²</b>`:'');
      if(b===1&&!ctl.isDone('free')){seen.add(th);F.msg.innerHTML=`<div class="opl-list">만들어 본 중심각: ${[...seen].sort((a,c)=>a-c).map(v=>`<span class="on">${v}°</span>`).join('')}</div>`;
        if(seen.size>=3){ctl.log('free',true);ctl.done('free');F.msg.innerHTML=O.PL_MSG('ok','중심각이 작을수록 원을 <b>더 많은 조각</b>으로 나눈 것 중 1조각이에요. 60°면 6조각, 90°면 4조각이에요.')}}};
    const live=()=>b>=1;
    const goalTxt=()=>b===2?`🎯 원을 똑같이 <b>${pg[0]}조각</b> 낸 것 중 1조각이 되게 끌어 보세요`:`🎯 호의 길이가 <b>${ga}π cm</b>가 되게 끌어 보세요`;
    const judge=()=>{if(!moved)return;moved=false;
      if(b===2&&!ctl.isDone('piece')){
        if(th===pg[1]){ctl.log('piece',true);ctl.done('piece');O.plSetGoal(F,'');F.msg.innerHTML=O.PL_MSG('ok',`맞아요! 360 ÷ ${pg[0]} = ${th}이니까 중심각 ${th}°예요.`);return}
        const n=nOf(th),more=n?n<pg[0]:th>pg[1];ctl.log('piece',false,more?'big':'small');
        F.msg.innerHTML=O.PL_MSG('bad',`💡 지금은 ${n?n+'조각 중 1조각':'딱 나누어떨어지지 않는 조각'}이에요. 조각 수가 ${more?'더 많아지려면 중심각을 <b>줄여요</b>':'더 적어지려면 중심각을 <b>늘려요</b>'}. 이번엔 다른 조각으로 해 봐요.`);
        const nx=PIECE.filter(x=>x!==pg&&x[1]!==th);pg=nx[Math.floor(Math.random()*nx.length)];O.plSetGoal(F,goalTxt())}
      else if(b===4&&!ctl.isDone('arc')){const now=th/30;
        if(now===ga){ctl.log('arc',true);ctl.done('arc');O.plSetGoal(F,'');F.msg.innerHTML=O.PL_MSG('ok',`맞아요! 12π × ${th}/360 = ${ga}π, 원 둘레의 ${th}/360 조각이에요.`);return}
        ctl.log('arc',false,now<ga?'less':'more');
        F.msg.innerHTML=O.PL_MSG('bad',`💡 지금 호는 ${now}π cm예요. ${now<ga?'더 길게 하려면 중심각을 <b>늘려요</b>':'더 짧게 하려면 중심각을 <b>줄여요</b>'}. 이번엔 다른 길이로 해 봐요.`);
        const nx=ARC.filter(x=>x!==ga&&x!==now);ga=nx[Math.floor(Math.random()*nx.length)];O.plSetGoal(F,goalTxt())}};
    O.plPointer(F.svg,live,p=>{let a=Math.round(O.angOf(C,p)/U)*U;if(a<U||a>=360)return;if(a!==th){th=a;moved=true;draw()}},judge);
    return{beat(nb){b=nb;if(b===0)th=60;if((b===2&&!ctl.isDone('piece'))||(b===4&&!ctl.isDone('arc')))th=b===2?60:30;
      O.plTouch(F.svg,live());
      O.plSetGoal(F,b===1&&!ctl.isDone('free')?'🎯 빨간 점을 끌어서 부채꼴을 여러 가지로 만들어 보세요':(b===2&&!ctl.isDone('piece'))||(b===4&&!ctl.isDone('arc'))?goalTxt():'');
      if(b===0||b===3)F.msg.innerHTML='';
      draw()}};
  }
function shuf(r,arr){const a=arr.slice();let x=r>>>0;for(let i=a.length-1;i>0;i--){x=(x*1103515245+12345)>>>0;const j=x%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function pick(r,arr){return arr[r%arr.length]}

window.HG_LES=window.HG_LES||{};
window.HG_LES.sector={S1_CH,leafSVG,owlSecScene,pick,playSecPiece,sectorRapid,shuf,squareCornerSVG,t1Arc,t1Circ,t1Half};
})();
