// [T75] 차시 등록(HG_TRACKS.register) 모양 검사. 칸 이름 오타·빠진 칸을 잡아요.
// 칸 뜻은 types/hg.d.ts 의 HGTrackSpec 주석을 봐요. 새 칸을 엔진에 만들면 두 곳(여기 KEYS, hg.d.ts)에 한 줄씩.
const KEYS = {
  kind: 'string', owlScenes: 'array', owlSummary: 'any', schemaQs: 'array', schemaRapid: 'object',
  firstGuide: 'array', t1Check: 'any', stratRows: 'array', worked: 'any', compoundList: 'any',
  genCompound: 'object', t3PracticeCids: 'array', t2Order: 'any', compoundBridgeNo: 'any',
  comboPick: 'boolean', t3MetaOpts: 'any', ladder: 'object', ladderOdd: 'object',
};
const NEED = ['kind', 'owlScenes', 'owlSummary', 'firstGuide', 'worked', 'compoundList', 'genCompound'];
const SCENE = new Set(['lv', 'cap', 'svg', 'play', 'beats', 'ask', 'exp', 'say', 'fig', 'hl']);
const BEAT = new Set(['say', 'task', 'exp', 'hl', 'fig', 'big', 'tag']);
const typ = v => Array.isArray(v) ? 'array' : typeof v;

export default function ({ T }) {
  const E = [];
  for (const [id, sp] of Object.entries(T.HG_TRACKS.specs)) {
    for (const k of Object.keys(sp)) {
      if (!(k in KEYS)) { E.push(`${id}: 모르는 칸 '${k}' (오타? 새 칸이면 tests/checks/02-track-spec.mjs·types/hg.d.ts에 추가)`); continue; }
      if (KEYS[k] !== 'any' && typ(sp[k]) !== KEYS[k]) E.push(`${id}.${k}: ${KEYS[k]}여야 하는데 ${typ(sp[k])}`);
    }
    NEED.forEach(k => { if (!(k in sp)) E.push(`${id}: 꼭 있어야 할 칸 '${k}'이 없어요`); });
    if (!['concept', 'proc'].includes(sp.kind)) E.push(`${id}.kind는 'concept' 또는 'proc'`);
    (sp.owlScenes || []).forEach((sc, i) => {
      Object.keys(sc).forEach(k => { if (!SCENE.has(k)) E.push(`${id} 장면 ${i + 1}: 모르는 칸 '${k}'`); });
      if (typeof sc.cap !== 'string') E.push(`${id} 장면 ${i + 1}: cap(장면 제목)이 없어요`);
      if (sc.lv != null && ![1, 2, 3].includes(sc.lv)) E.push(`${id} 장면 ${i + 1}: lv는 1·2·3`);
      (sc.beats || []).forEach((b, j) => {
        if (b && typeof b === 'object') Object.keys(b).forEach(k => { if (!BEAT.has(k)) E.push(`${id} 장면 ${i + 1} 박자 ${j + 1}: 모르는 칸 '${k}'`); });
        if (b && b.task && typeof sc.play !== 'function') E.push(`${id} 장면 ${i + 1}: 과제 박자(task)가 있는데 조작 그림(play)이 없어요`);
      });
    });
  }
  return E;
}
