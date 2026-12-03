/* [T95] 🦉 부엉극장 '골라 보기' — 보기만 하던 3D 장면에 직접 해 보기를 넣는 공용 조작
   쓰는 법(차시 content.js의 장면에): play:HG_PICK({key:'curve', at:0, goal:'굽은 면이 있는 입체를 눌러 보세요', ans:1, ok:'…', no:'…'})
     · key   과제 열쇠(그 박자에 task:'curve'). 기록은 DB[차시].owlPlay[key]
     · at    몇 번째 박자(0부터)에서 고르게 할지
     · goal  그림 위에 뜨는 한 줄(무엇을 누를지)
     · ans   정답: 그림 속 입체 순서(0부터) — 또는 choices를 줬으면 그 글
     · choices  ['원기둥','원뿔','구']처럼 주면 입체를 누르는 대신 그림 밑 버튼에서 골라요
     · predict:true  '예상해 보기' — 맞든 틀리든 한 번 고르면 넘어가요(뒤 박자가 확인해 줘요). 없으면 맞힐 때까지
     · ok / no  맞았을 때 / 틀렸을 때 한 줄
   원칙(선생님 결정): 알아낼 수 있는 것은 조작 먼저 → 이름 붙이기. 말로 알려 주기 전에 먼저 골라 보게 해요. */
(()=>{
'use strict';
const esc=s=>String(s==null?'':s);
function HG_PICK(cfg){
  cfg=cfg||{};
  return function(slot,ctl){
    const stage=slot.parentNode;
    let box=stage&&stage.querySelector('.owl-pick');
    if(!box&&stage){box=document.createElement('div');box.className='owl-pick';stage.insertBefore(box,slot.nextSibling)}
    let cur=-1,picked=null,good=false;
    const live=()=>cur===cfg.at&&!ctl.isDone(cfg.key);
    const draw=()=>{
      if(!box)return;
      const on=cur===cfg.at;
      box.hidden=!on;slot.classList.toggle('owl-pick-live',live()&&!cfg.choices);
      if(!on){box.innerHTML='';return}
      const done=ctl.isDone(cfg.key);
      const msg=picked==null?'':good?`<div class="feedback ok" role="status">${esc(cfg.ok||'맞아요!')}</div>`
        :`<div class="feedback ${cfg.predict?'':'no'}" role="status">${esc(cfg.no||(cfg.predict?'이제 확인해 봐요.':'다시 골라 봐요.'))}</div>`;
      box.innerHTML=`${done?'':`<div class="opl-goal">🎯 ${esc(cfg.goal||'눌러서 골라 보세요')}</div>`}
        ${cfg.choices?`<div class="choices owl-pick-ch">${cfg.choices.map((c,i)=>`<button type="button" class="choice${picked===c?(good?' correct':cfg.predict?' picked':' wrong'):''}" data-i="${i}"${done?' disabled':''}>${esc(c)}</button>`).join('')}</div>`:''}${msg}`;
      if(cfg.choices)box.querySelectorAll('.owl-pick-ch button').forEach(b=>{b.onclick=()=>choose(cfg.choices[+b.dataset.i])});
    };
    const choose=v=>{
      if(!live())return;
      picked=v;good=v===cfg.ans;
      ctl.log(cfg.key,good,good?'':'pick:'+v);
      if(good||cfg.predict)ctl.done(cfg.key);
      mark();draw();
    };
    /* 입체 누르기: 끌어서 돌리는 것과 구별하려고 거의 안 움직였을 때만 '누름'으로 봐요 */
    const items=()=>Array.prototype.slice.call(slot.querySelectorAll('.ct-3d-item'));
    const mark=()=>{if(cfg.choices)return;items().forEach((el,i)=>{el.classList.toggle('pick-ok',picked===i&&good);el.classList.toggle('pick-no',picked===i&&!good&&!cfg.predict);el.classList.toggle('pick-sel',picked===i&&!good&&!!cfg.predict)})};   /* 예상은 틀려도 빨간색으로 꾸짖지 않아요 */
    let down=null;
    slot.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY}});
    slot.addEventListener('pointerup',e=>{
      if(cfg.choices||!down||!live())return;
      const moved=Math.abs(e.clientX-down.x)+Math.abs(e.clientY-down.y);down=null;
      if(moved>10)return;
      const it=e.target&&e.target.closest?e.target.closest('.ct-3d-item'):null,i=it?items().indexOf(it):-1;
      if(i>=0)choose(i);
    });
    slot.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&live()&&!cfg.choices){const it=e.target&&e.target.closest?e.target.closest('.ct-3d-item'):null,i=it?items().indexOf(it):-1;if(i>=0){e.preventDefault();choose(i)}}});
    return{beat:b=>{cur=b;if(b!==cfg.at){picked=null;good=false}draw();mark()}};
  };
}
window.HG_PICK=HG_PICK;
})();
