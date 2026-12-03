/* [T78] 차시 arc — 이 차시에만 쓰는 그림·조작·생성기. 같이 쓰는 것은 lessons/_circle/parts.js, 글은 같은 폴더 content.js.
 * 내주는 것: window.HG_LES.arc */
(()=>{
'use strict';
const {BL,BLs,HL,HLs,INK,OB,RD,arcD,dot,drL,drP,f1,ln,pol,pt,secD,svgB,tx}=window.HG_LES._circle;

/* ── 1차시 arc 그림 도우미 ── */
/* [T20] 문제 그림(quiz): 해설 글자 없이 점·도형·주황 표시만 그려요(규칙 총정리 4절). */
function arcQuiz(kind){
  const C=[150,130],R=86,A=pol(C,R,145),B=pol(C,R,35),TH=`stroke="${HL}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"`;
  let s=`<circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="none" stroke="#9aa3b5" stroke-width="2"/>`;
  if(kind==='chord')s+=`<path d="M ${pt(A)} L ${pt(B)}" ${TH}/>`+dot(A)+dot(B);
  else if(kind==='diam'){const D=pol(C,R,215);s+=`<path d="M ${pt(B)} L ${pt(D)}" ${TH}/>`+dot(B)+dot(D)}
  else if(kind==='non_sec'){const Q=[150,175];s+=`<path d="M ${pt(Q)} L ${pt(A)} A ${R} ${R} 0 0 1 ${pt(B)} Z" fill="${HLs}" ${TH}/>`+dot(Q,4)}
  else if(kind==='semi')s+=`<path d="${secD(C,R,0,180)}" fill="${HLs}" ${TH}/>`;
  s+=dot(C,4)+tx([C[0],C[1]+(kind==='semi'?18:16)],'O',{size:16});
  return svgB(300,232,s,'원 O');
}
/* [T20] 빠른 구별 추가 종류: 10 반원(부채꼴이면서 활꼴), 11 중심각이 180°보다 큰 부채꼴
   [T21] 반원은 두 이름(both)을 모두 골라야 넘어가요. 어느 쪽을 먼저 골라도 똑같이 '하나 더' 안내가 나와요. */
function arcExtraRapid(k,seed){
  const C=[150,140],R=100,a0=(seed*37)%360,TH=`stroke="${HL}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"`;
  const span=k===10?180:200+(seed*13)%50,a1=a0+span;
  let s=`<circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="none" stroke="${INK}" stroke-width="2.4"/>`+`<path d="${secD(C,R,a0,a1)}" fill="${HLs}" ${TH}/>`;
  s+=dot(pol(C,R,a0),4.5)+dot(pol(C,R,a1),4.5)+dot(C)+tx(pol(C,22,a0+span/2+180),'O',{size:20});
  const fig=svgB(300,280,s,'원 O');
  return k===10?{fig,ans:'부채꼴',both:['부채꼴','활꼴'],why:'반원은 반지름 2개와 호로 둘러싸여서 <b>부채꼴</b>이고, 현(지름)과 호로 둘러싸여서 <b>활꼴</b>이기도 해요.'}
    :{fig,ans:'부채꼴',why:'중심각이 180°보다 커도 두 반지름과 호로 둘러싸이면 <b>부채꼴</b>이에요.',also:null};
}
const popDot=(P,r=4.5,col=INK)=>`<circle class="ob-pop" cx="${f1(P[0])}" cy="${f1(P[1])}" r="${r}" fill="${col}"/>`;
/* 호 기호: 글자 위에 굽은 선 (교과서 기호 ⌒AB) */
const arcSymSVG=(P,s,o={})=>{const sz=o.size||22,w=sz*0.36*s.length+6,y=P[1]-sz*0.62;
  return tx(P,s,{size:sz,col:o.col||INK})+`<path d="M ${f1(P[0]-w/2)} ${f1(y+5)} Q ${f1(P[0])} ${f1(y-6)} ${f1(P[0]+w/2)} ${f1(y+5)}" fill="none" stroke="${o.col||INK}" stroke-width="2.2" stroke-linecap="round"/>`};
const OW_C=[160,124],OW_R=88,OW_A=145,OW_B=35;
function owArcBase(o={}){const C=OW_C,R=OW_R,A=pol(C,R,OW_A),B=pol(C,R,OW_B);
  return`<circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="none" stroke="#9aa3b5" stroke-width="2"/>`+(o.noAB?'':dot(A,4.5)+dot(B,4.5)+tx(pol(C,R+16,OW_A),'A')+tx(pol(C,R+16,OW_B),'B'))+dot(C,4)+tx([C[0],C[1]+17],'O',{size:16})}
function owlArcScene(k){
  const C=OW_C,R=OW_R,A=pol(C,R,OW_A),B=pol(C,R,OW_B),W=320,H=258;
  let s='';
  if(k===1){/* 호 AB와 기호 */
    s+=OB(0,drP(`M ${C[0]+R} ${C[1]} A ${R} ${R} 0 1 0 ${C[0]-R} ${C[1]} A ${R} ${R} 0 1 0 ${C[0]+R} ${C[1]}`,INK,2.2)+dot(C,4)+tx([C[0],C[1]+17],'O',{size:16}));
    s+=OB(1,popDot(A)+popDot(B)+tx(pol(C,R+16,OW_A),'A')+tx(pol(C,R+16,OW_B),'B'));
    s+=OB(2,drP(arcD(C,R,OW_B,OW_A),HL,7)+tx(pol(C,R-22,90),'호 AB',{sans:true,col:HL,size:15}));
    s+=OB(3,`<rect x="200" y="214" width="112" height="38" rx="9" fill="#fff8eb" stroke="${HL}" stroke-width="1.6"/>`+tx([232,234],'기호',{sans:true,size:13,col:'#9a5a12'})+arcSymSVG([278,236],'AB',{size:21,col:HL}));
    const P=pol(C,R,270);
    s+=OB(4,drP(arcD(C,R,OW_A,OW_B+360),BL,4.5,' stroke-dasharray="2 9"')+popDot(P,4.5,BL)+tx(pol(C,R+15,270),'C',{col:BL}));
  }else if(k===2){/* 현과 지름 */
    s+=OB(0,owArcBase()+`<path d="${arcD(C,R,OW_B,OW_A)}" fill="none" stroke="#e7c9a0" stroke-width="5" stroke-linecap="round"/>`);
    s+=OB(1,drL(A,B,HL,6)+tx([C[0],A[1]-14],'현 AB',{sans:true,col:HL,size:15}));
    const Ps=[300,255].map(a=>pol(C,R,a));
    s+=OB(2,Ps.map(P=>drL(B,P,'#7c8aa8',3)+dot(P,4,'#7c8aa8')).join(''));
    const D=pol(C,R,OW_B+180);
    s+=OB(3,drL(B,D,BL,6)+popDot(D,4.5,BL)+tx([D[0]-30,D[1]+2],'지름',{sans:true,col:BL,size:15}));
  }else if(k===3){/* 부채꼴과 중심각 */
    s+=OB(0,owArcBase());
    s+=OB(1,drL(C,A,INK,3.2)+drL(C,B,INK,3.2)+tx([C[0]-58,C[1]-12],'반지름',{sans:true,size:13,col:'#55607a'})+tx([C[0]+58,C[1]-12],'반지름',{sans:true,size:13,col:'#55607a'}));
    s+=OB(2,`<path d="${secD(C,R,OW_B,OW_A)}" fill="${HLs}" stroke="none" opacity=".85"/>`+ln(C,A,INK,3.2)+ln(C,B,INK,3.2)+drP(arcD(C,R,OW_B,OW_A),HL,6)+tx(pol(C,R*0.76,90),'부채꼴 AOB',{sans:true,col:'#9a5a12',size:14}));
    s+=OB(3,drP(arcD(C,26,OW_B,OW_A),BL,3)+tx(pol(C,42,90),'중심각',{sans:true,col:BL,size:13}));
  }else if(k===4){/* 활꼴 */
    s+=owArcBase();
    s+=OB(0,drL(A,B,INK,3.4)+tx([C[0],A[1]+15],'현 AB',{sans:true,size:13,col:'#55607a'}));
    s+=OB(1,`<path d="${arcD(C,R,OW_B,OW_A)} Z" fill="${BLs}" stroke="none"/>`+ln(A,B,INK,3.4)+drP(arcD(C,R,OW_B,OW_A),HL,6)+tx([C[0],C[1]-R+26],'활꼴',{sans:true,col:BL,size:15}));
    s+=OB(2,`<g class="ob-pop">${tx([62,232],'부채꼴 = 반지름 2개 + 호',{sans:true,size:13,col:'#9a5a12',anchor:'start'})}</g>`+`<g class="ob-pop">${tx([62,252],'활꼴 = 현 + 호',{sans:true,size:13,col:BL,anchor:'start'})}</g>`);
  }else if(k===5){/* 부채꼴이 아닌 경우 */
    const Q=[C[0]-6,C[1]+52];
    s+=owArcBase({noAB:false});
    s+=OB(0,`<path d="M ${pt(Q)} L ${pt(A)} A ${R} ${R} 0 0 1 ${pt(B)} Z" fill="${HLs}" stroke="none"/>`+drL(Q,A,HL,5)+drL(Q,B,HL,5)+drP(`M ${pt(B)} A ${R} ${R} 0 0 0 ${pt(A)}`,HL,5)+popDot(Q,4.5,RD)+tx([Q[0]+16,Q[1]+8],'P',{col:RD}));
    s+=OB(1,drL(C,A,RD,2.4,' stroke-dasharray="5 6"')+drL(C,B,RD,2.4,' stroke-dasharray="5 6"')+`<g class="ob-pop">${tx([C[0],C[1]+R+20],'꼭짓점이 O가 아니에요!',{sans:true,col:RD,size:14})}</g>`);
  }else{/* 반원 */
    const L=pol(C,R,180),Rt=pol(C,R,0);
    s+=`<circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="none" stroke="#9aa3b5" stroke-width="2"/>`;
    s+=OB(0,`<path d="${secD(C,R,0,180)}" fill="#e5f4ea" stroke="none"/>`+drP(arcD(C,R,0,180),HL,6)+ln(L,Rt,INK,2.6)+dot(L,4.5)+dot(Rt,4.5)+dot(C,4)+tx([L[0]-14,L[1]],'A')+tx([Rt[0]+14,Rt[1]],'B')+tx([C[0],C[1]+17],'O',{size:16})+drP(arcD(C,22,0,180),INK,2)+tx([C[0],C[1]-36],'180°',{size:15}));
    s+=OB(1,drL(C,L,BL,6)+drL(C,Rt,BL,6)+tx([C[0]-44,C[1]+20],'반지름',{sans:true,col:BL,size:13})+tx([C[0]+44,C[1]+20],'반지름',{sans:true,col:BL,size:13})+`<g class="ob-pop">${tx([C[0],C[1]+R+4],'반지름 2개 + 호 → 부채꼴',{sans:true,col:BL,size:14})}</g>`);
    s+=OB(2,drL(L,Rt,'#2b7a4b',7)+`<g class="ob-pop">${tx([C[0],C[1]+R+26],'현(지름) + 호 → 활꼴',{sans:true,col:'#2b7a4b',size:14})}</g>`);
  }
  return svgB(W,H+(k===6?10:0),s,'원과 부채꼴 그림극');
}
/* [T64] 장면 ② 직접 해 보기: 현의 뜻(약속)은 먼저 → 점 P를 끌어 가장 긴 현을 스스로 찾고 → '지름' 이름 붙이기 */
function playLongChord(slot,ctl){
  const O=window.HG_OPL;if(!O){slot.innerHTML=owlArcScene(2);return{}}
  const C=OW_C,R=OW_R,B=pol(C,R,OW_B),RC=4,OPP=OW_B+180;/* 반지름 4 cm로 길이 읽기 */
  const F=O.plFrame(slot,svgB(320,258,`<rect width="320" height="258" fill="#fff" fill-opacity="0"/><circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="none" stroke="#9aa3b5" stroke-width="2"/><g class="opl-best"></g><g class="opl-ch"></g>`+dot(B,4.5)+tx(pol(C,R+16,OW_B),'B')+dot(C,4)+tx([C[0]-12,C[1]+16],'O',{size:16}),'점 P를 끌어서 현의 길이를 바꿔 보세요'));
  const g=F.svg.querySelector('.opl-ch'),gb=F.svg.querySelector('.opl-best');
  let a=OW_A,b=0,moved=false,best=0,bestA=null;
  const len=x=>2*RC*Math.abs(Math.sin((x-OW_B)*Math.PI/360)),c1=x=>(Math.round(x*10)/10).toFixed(1);
  const isD=()=>Math.abs(((a-OPP)%360+540)%360-180)<1;
  const draw=()=>{const P=pol(C,R,a),d=isD()&&b>=3;
    gb.innerHTML=b===2&&bestA!=null&&bestA!==a?ln(B,pol(C,R,bestA),'#c3cad8',3,'5 5'):'';
    g.innerHTML=(b>=1?ln(B,P,d?BL:HL,6):'')+`<circle cx="${f1(P[0])}" cy="${f1(P[1])}" r="${b===2||b>=3?10:5}" fill="${RD}"/>`+tx(pol(C,R+16,a),'P',{col:RD})+(d?tx([C[0]+(P[0]<C[0]?-6:6),C[1]-16],'지름',{sans:true,col:BL,size:14}):'');
    F.read.innerHTML=b===0?'':`현 BP의 길이 약 <b class="opl-big">${c1(len(a))} cm</b>`+(b===2&&best?` · 지금까지 가장 긴 현 약 ${c1(best)} cm`:'')+' <small style="color:#5b6478">(반지름 4 cm)</small>'};
  const live=()=>b>=2;
  const judge=()=>{if(!moved)return;moved=false;const L=len(a);if(L>best+1e-9){best=L;bestA=a}
    if(b!==2||ctl.isDone('long'))return;
    if(Math.abs(((a-OPP)%360+540)%360-180)<=10){a=OPP;ctl.log('long',true);ctl.done('long');O.plSetGoal(F,'');F.msg.innerHTML=O.PL_MSG('ok',`약 ${c1(len(a))} cm, 반지름의 2배예요! 이때 현 BP가 어디를 지나는지 보세요. <b>원의 중심 O</b>를 지나요.`);draw();return}
    ctl.log('long',false,'short');
    F.msg.innerHTML=O.PL_MSG('bad',`💡 약 ${c1(L)} cm예요. 더 길게 만들 수 있을까요? 점 P를 B에서 <b>더 멀리</b> 옮겨 봐요.`)};
  O.plPointer(F.svg,live,p=>{let x=Math.round(O.angOf(C,p)/5)*5%360;if(Math.abs(((x-OW_B)%360+540)%360-180)>=178)return;if(x!==a){a=x;moved=true;draw()}},judge);
  return{beat(nb){b=nb;if(b<=1||(b===2&&!ctl.isDone('long')))a=OW_A;if(b===3&&!isD())a=OPP;
    O.plTouch(F.svg,live());O.plSetGoal(F,b===2&&!ctl.isDone('long')?'🎯 점 P를 끌어서 <b>가장 긴 현</b>을 만들어 보세요':'');
    if(b<2)F.msg.innerHTML='';draw()}};
}
function arcFig(kind,o){
  if(o&&o.quiz)return arcQuiz(kind);
  const C=[150,130],R=86,A=pol(C,R,145),B=pol(C,R,35);
  let s=`<circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="none" stroke="#9aa3b5" stroke-width="2"/>`;
  if(kind==='arc'){s+=`<path d="${arcD(C,R,35,145)}" fill="none" stroke="${HL}" stroke-width="6" stroke-linecap="round"/>`+dot(A)+dot(B)+tx([150,24],'호 AB (굽은 선)',{sans:true,col:HL,size:15})}
  else if(kind==='chord'){s+=ln(A,B,BL,4.5)+dot(A)+dot(B)+tx([150,74],'현 AB (곧은 선분)',{sans:true,col:BL,size:15})}
  else if(kind==='diam'){const D=pol(C,R,215);s+=ln(B,D,BL,4.5)+dot(B)+dot(D)+tx([150,145],'지름 = 중심 지나는 현',{sans:true,col:BL,size:14})}
  else if(kind==='sector'){s+=`<path d="${secD(C,R,35,145)}" fill="${HLs}" stroke="${INK}" stroke-width="2.4"/>`+tx([150,72],'반지름 2개 + 호',{sans:true,col:HL,size:14})}
  else if(kind==='seg'){s+=`<path d="${arcD(C,R,35,145)} Z" fill="${BLs}" stroke="${INK}" stroke-width="2.4"/>`+tx([150,62],'현 + 호 (활꼴)',{sans:true,col:BL,size:14})}
  else if(kind==='non_sec'){const Q=[150,175];s+=`<path d="M ${pt(Q)} L ${pt(A)} A ${R} ${R} 0 0 1 ${pt(B)} Z" fill="#fbe9e9" stroke="${RD}" stroke-width="2.6"/>`+dot(Q,4.5,RD)+tx([150,192],'중심 O가 아님!',{sans:true,col:RD,size:13})}
  else if(kind==='semi'){s+=`<path d="${secD(C,R,0,180)}" fill="#e5f4ea" stroke="${INK}" stroke-width="2.5"/>`+tx([150,86],'반원 (180°)',{sans:true,col:'#2b7a4b',size:15})}
  s+=dot(C,4)+tx([C[0],C[1]+16],'O',{size:15});
  return svgB(300,246,s,'원과 부채꼴 그림');
}

window.HG_LES=window.HG_LES||{};
window.HG_LES.arc={arcExtraRapid,arcFig,owlArcScene,playLongChord};
})();
