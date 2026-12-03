/* [T78] 차시 rotprop — 이 차시에만 쓰는 그림·조작·생성기. 같이 쓰는 것은 lessons/_solid/parts.js, 글은 같은 폴더 content.js.
 * 내주는 것: window.HG_LES.rotprop */
(()=>{
'use strict';
const {BL,BLs,GY,HL,HLs,INK,RD,oplBar,oplBtn,r1,svgB,tx}=window.HG_LES._solid;

function cylConeAxisSVG(rad,hCyl,hCone){
  const cx=135,yb=146,ym=92,yt=38,rx=52;
  const g=`<path d="M ${cx-rx} ${ym} L ${cx-rx} ${yb} A ${rx} 13 0 0 0 ${cx+rx} ${yb} L ${cx+rx} ${ym} Z" fill="#eef3fb" stroke="${INK}" stroke-width="2.1"/>`+
    `<path d="M ${cx} ${yt} L ${cx-rx} ${ym} A ${rx} 13 0 0 0 ${cx+rx} ${ym} Z" fill="#f8fbff" stroke="${INK}" stroke-width="2.1"/>`+
    `<polygon points="${cx},${yt} ${cx-rx},${ym} ${cx-rx},${yb} ${cx+rx},${yb} ${cx+rx},${ym}" fill="${HLs}" fill-opacity="0.72" stroke="${HL}" stroke-width="2.3"/>`+
    `<line x1="${cx}" y1="20" x2="${cx}" y2="162" stroke="${RD}" stroke-width="1.8" stroke-dasharray="5 4"/>`+
    tx(cx+rx/2,yb+18,`r=${rad} cm`,BL,13)+tx(cx+rx+26,(ym+yb)/2+4,`${hCyl} cm`,INK,13)+tx(cx+rx+26,(yt+ym)/2+6,`${hCone} cm`,INK,13);
  return svgB(265,176,g,'원기둥+원뿔 단면');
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

function ri_(r,a,b){return a+(r%(b-a+1))}

window.HG_LES=window.HG_LES||{};
window.HG_LES.rotprop={cylConeAxisSVG,playRotCut,ri_};
})();
