// [T135 · T233] 나눗셈 1단계(한 자리·구구단의 역)는 모두 구구단 꼬리표 기록, 2단계(두 자리)는 없음, 3단계(섞기)는 한 자리 문항에만 기록
export default function ({ sandbox, vm }) {
  const E = [], A = sandbox.HG_ADDF;
  if (!A) return ['HG_ADDF가 없어요'];
  const tg = s => A.tag({ q: s }).fact;
  if (tg('<span class="rm">42 ÷ 6</span>') !== '6x7') E.push('42 ÷ 6 → 구구단 6x7 칸');
  if (tg('<span class="rm">63 ÷ 9</span>') !== '7x9') E.push('63 ÷ 9 → 7x9 칸');
  if (tg('<span class="rm">84 ÷ 4</span>')) E.push('두 자리 몫(84 ÷ 4)은 꼬리표 없음');
  if (tg('<span class="rm">43 ÷ 6</span>')) E.push('나누어떨어지지 않으면 꼬리표 없음');
  const r = JSON.parse(vm.runInContext(`(()=>{const T=CALC.find(t=>t.id==='div'),o={};for(const L of [1,2,3]){let n=0,f=0,bad=0;for(let s=1;s<=40;s++){const q=calcQ(T,L,mulberry(s*7+L));n++;if(q.fact){f++;const [a,b]=q.fact.split('x').map(Number);if(a*b!==Number(String(q.q).replace(/<[^>]*>/g,'').split('÷')[0]))bad++}}o[L]={n,f,bad}}return JSON.stringify(o)})()`, sandbox));
  if (r[1].f !== r[1].n) E.push(`나눗셈 1단계(한 자리) 문제는 모두 구구단 꼬리표가 붙어야 해요(${JSON.stringify(r)})`);
  if (r[2].f) E.push(`나눗셈 2단계(두 자리)에는 꼬리표가 붙지 않아요(${JSON.stringify(r)})`);
  if (!(r[3].f > 0 && r[3].f < r[3].n)) E.push(`나눗셈 3단계(섞기)는 한 자리 문항에만 꼬리표가 붙어야 해요(${JSON.stringify(r)})`);
  if (r[1].bad || r[2].bad || r[3].bad) E.push('꼬리표 칸의 곱이 나뉘는 수와 같아야 해요');
  // 기록: 나눗셈으로 맞혀도 구구단 칸이 올라가요(별·복습 상자 규칙은 그대로)
  const lv = vm.runInContext(`(()=>{const keep=JSON.stringify(DB);DB._facts={};factRecord(fk(6,7),true,1500);const v=DB._facts['6x7'].lv;Object.keys(DB).forEach(k=>delete DB[k]);Object.assign(DB,JSON.parse(keep));return v})()`, sandbox);
  if (lv !== 2) E.push('나눗셈을 빠르게 맞히면 구구단 칸이 2(빠르게 맞힘)로');
  return E;
}
