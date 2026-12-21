/* [T259] 🎬 짧은 설명 영상(선생님 2026-12-21): 그냥 틀어 주지 않고 멈춰서 먼저 예상 → 이어 보기 → 끝나면 연습으로. 고르는 길(작은 한 줄) */
import { existsSync, statSync } from 'node:fs';
export default function ({ sandbox, read }) {
  const E = [], H = sandbox.HG_CLIP;
  if (!H || typeof H.stopAt !== 'function' || typeof H.door !== 'function') return ['HG_CLIP이 없어요 — js/09y-clip.js'];
  for (const [id, C] of Object.entries(H.CLIPS)) {
    if (!existsSync(C.src)) { E.push(`${id}: 영상 파일이 없어요(${C.src})`); continue; }
    if (statSync(C.src).size > 3 * 1024 * 1024) E.push(`${id}: 영상은 3MB 이하로(공개 저장소 · 휴대폰 데이터)`);
    if (C.sec > 60) E.push(`${id}: 영상은 1분 안으로`);
    if (!C.stops.length) E.push(`${id}: 보기만 하는 영상은 안 돼요. 멈춰서 예상하는 곳이 하나는 있어야 해요`);
    let prev = 0;
    C.stops.forEach((s, i) => {
      if (!(s.at > prev && s.at < C.end)) E.push(`${id} 멈춤 ${i + 1}: 시각이 앞에서부터 차례가 아니에요`);
      prev = s.at;
      if (s.choices.length < 2 || s.choices.length > 4 || !s.choices[s.ans]) E.push(`${id} 멈춤 ${i + 1}: 보기는 2~4개, 바른 보기가 있어야 해요`);
      if (s.q.length > 40) E.push(`${id} 멈춤 ${i + 1}: 묻는 말은 휴대폰 두 줄 안(40자)`);
      if ([s.ok, s.no].some(t => t.includes(s.choices[s.ans]))) E.push(`${id} 멈춤 ${i + 1}: 고른 뒤 한 줄에 답을 적지 않아요(영상이 보여 줘요)`);
    });
    const a = C.stops[0].at;
    if (H.stopAt(id, a - 0.1, {}) !== -1 || H.stopAt(id, a, {}) !== 0 || H.stopAt(id, a + 1, { 0: 1 }) !== -1) E.push(`${id}: 멈추는 곳 규칙(stopAt)이 달라요`);
    if (!/class="calc-more/.test(H.door(id))) E.push(`${id}: 문은 작은 한 줄(.calc-more)`);
  }
  if (H.door('nope') !== '' || H.stopAt('nope', 9, {}) !== -1) E.push('없는 영상에는 문이 없어요');
  if (!/HG_CLIP\.door\(id\)/.test(read('js/05-calc-drill.js'))) E.push('기초 연산 칸 화면에 끼울 자리가 없어요(js/05-calc-drill.js)');
  return E;
}
