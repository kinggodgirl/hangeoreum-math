// [T86] 좌표 해전 서버 쏘기에서 jsonb 포함(@>)으로 맞음을 판정하지 않는지 봐요. @>는 순서를 안 따져서 (2,1)이 (1,2) 배에 맞았어요.
export default function ({ read }) {
  const E = [];
  for (const f of ['supabase/sea.sql', 'supabase/sea-hit-fix.sql']) {
    const s = read(f).replace(/--.*$/gm, '');
    if (/@>/.test(s)) E.push(`${f}: 맞음 판정에 @>를 쓰면 x, y 순서가 무시돼요. (c ->> 0)::int = p_x and (c ->> 1)::int = p_y 로 비교해요`);
    if (!/\(c ->> 0\)::int = p_x and \(c ->> 1\)::int = p_y/.test(s)) E.push(`${f}: 쏜 점과 배 칸을 x, y 하나씩 비교하는 줄이 없어요`);
  }
  return E;
}
