/* [T78] 차시 conearea — 이 차시에만 쓰는 그림·조작·생성기. 같이 쓰는 것은 lessons/_solid/parts.js, 글은 같은 폴더 content.js.
 * 내주는 것: window.HG_LES.conearea */
(()=>{
'use strict';
const {BL,BLs,HL,HLs,INK,RD,oplBar,oplBtn,r1,svgB,tx}=window.HG_LES._solid;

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

window.HG_LES=window.HG_LES||{};
window.HG_LES.conearea={playPyrN,playPyrNet};
})();
