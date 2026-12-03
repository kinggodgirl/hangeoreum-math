// [T82] 캡슐 뽑기 중복이면 뽑기 값의 1/5을 포인트로 돌려주는지(문구와 계산이 남아 있는지) 봐요.
export default function ({ read }) {
  const E = [];
  const s = read('js/04-games-shop.js');
  if (!/GACHA_DUP_BACK\s*=\s*Math\.floor\(GACHA_COST\s*\/\s*5\)/.test(s)) E.push('중복 환급 값(뽑기 값의 1/5)이 없어요 — js/04-games-shop.js');
  if (!s.includes("award(GACHA_DUP_BACK")) E.push('중복일 때 포인트를 돌려주는 award 호출이 없어요');
  if (!s.includes('포인트를 돌려받았어요')) E.push('결과 화면 문구 "…포인트를 돌려받았어요"가 사라졌어요(선생님 요청 2026-12-03)');
  return E;
}
