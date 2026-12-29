/* [T75] 한 걸음 수학 공용 약속(타입). 실행되지 않는 설명서예요.
 * TypeScript 검사기(tests/types.mjs)가 이 약속으로 JS 실수를 찾아요. 빌드·변환은 없어요.
 * 차시 등록 칸을 새로 만들면 여기와 tests/checks/02-track-spec.mjs 에 한 줄씩 넣어요.
 */

/** 🦉 부엉 쌤 장면의 박자(화면을 한 번 누를 때마다 한 줄) */
interface HGOwlTag { t: string; on?: string; xy?: [number, number]; at?: 'top' | 'bottom' | 'left' | 'right' | 'center'; dx?: number; dy?: number }
interface HGOwlBeat {
  /** 부엉 쌤 말(HTML) */
  say?: string;
  /** 과제 키: 조작 그림이 ctl.done(키)를 부를 때까지 다음으로 안 넘어가요 */
  task?: string;
  /** [T94] true면 그림을 흐리게 하고 이 말만 크게 가운데에(이름 붙이는 순간·핵심 한 줄). 과제(task) 박자에는 쓰지 않아요 */
  big?: boolean;
  /** [T94] 이름표: 말이 가리키는 자리에 붙는 짧은 이름. on = 그림 자리(.owl-fig-slot) 안 선택자, xy = 그림 자리 안 [가로%, 세로%], at = 붙는 쪽 */
  tag?: HGOwlTag | HGOwlTag[];
  /** 3D 그림에서 이 박자에 칠할 부분(그림이 여럿이면 배열) */
  hl?: any;
  /** 이 박자부터 바꿔 보여 줄 그림 함수 */
  fig?: any;
  exp?: any;
}

/** 🦉 부엉 쌤 장면 하나 */
interface HGOwlScene {
  /** 장면 제목(예: '장면 ① 수직선 위의 점') */
  cap: string;
  /** 걸음: 1 🌱 · 2 🌿 · 3 🌳 (없으면 🌱) */
  lv?: 1 | 2 | 3;
  /** 정지 그림(SVG 문자열/함수) 또는 3D 그림 */
  svg?: any;
  /** 조작 그림: play(slot, ctl). ctl.done(키)·ctl.log(키, 결과) */
  play?: (slot: any, ctl: any) => any;
  beats?: Array<HGOwlBeat | string>;
  /** 확인 질문(보기 4개, 오답별 hints·key·errs) */
  ask?: any;
  say?: string;
  exp?: any;
}

/** HG_TRACKS.register('차시id', spec) 의 spec: 3탭 × 3걸음 차시 내용 */
interface HGTrackSpec {
  /** 'concept' 개념형(생김새로 구별) · 'proc' 절차형(의미 해석·순서대로 계산) */
  kind: 'concept' | 'proc';
  /** 개념 보기의 부엉 쌤 장면들 */
  owlScenes: HGOwlScene[];
  /** 개념 보기 끝 핵심 정리 */
  owlSummary: any;
  /** 🌱 A 빠른 구별(그림 보고 연달아 고르기) */
  schemaRapid?: any;
  /** 🌱 맞을까? 아닐까? 손 문항(검증용으로도 남겨 둠) */
  schemaQs?: any[];
  /** 🌱 B 선생님과 따라 풀기 */
  firstGuide: any[];
  /** 🌱 차시 마무리 */
  t1Check?: any;
  /** 전략표 */
  stratRows?: any[];
  /** 🌿 대표 예제 */
  worked: any;
  /** 🌳 복합 문제 목록 */
  compoundList: any;
  /** 🌳 복합 문제 생성기 {C1(seed), C2(seed), …} */
  genCompound: Record<string, any>;
  t3PracticeCids?: any[];
  t2Order?: any;
  compoundBridgeNo?: any;
  /** 🌳 '어느 두 유형?' 고르기(기본 꺼짐) */
  comboPick?: boolean;
  t3MetaOpts?: any;
  /** 🌿 유형 익히기 계단(T101, js/02l-ladder.js): { 유형번호: { goal, ex, s2:[…], rev, mix? } } 모두 seed => 문제 */
  ladder?: Record<string, any>;
  /** 🌿 차시 마무리에 한 문제만 섞는 '그 개념이 아닌 문제'(T101): { label, gen(seed), rescue? } */
  ladderOdd?: Record<string, any>;
}

/** js/00-manifest.js */
interface HGManifest {
  scripts: string[];
  domOnly: string[];
  /** track: HG_TRACKS.register가 있는 파일(차시 폴더면 content.js) · parts: 그림·조작·생성기(먼저 불러요) · gen: 단원 문제 생성기 */
  lessons: Record<string, { track: string; gen: string; parts?: string; /** 단원이 같이 쓰는 그림·조작(lessons/_단원/parts.js) */ shared?: string }>;
  gens: Record<string, string>;
}

/** window.HG_TRACKS: 차시 등록과 엔진 도구 */
interface HGTracks {
  specs: Record<string, HGTrackSpec>;
  register(lid: string, spec: HGTrackSpec): void;
  [tool: string]: any;
}

interface Window {
  HG_MANIFEST: HGManifest;
  HG_TRACKS: HGTracks;
  /** 그 밖의 window.이름(차차 여기에 약속을 적어요) */
  [name: string]: any;
}
declare var HG_TRACKS: HGTracks;
declare var HG_MANIFEST: HGManifest;

/** window.HG_HOOKS: 화면 끼울 자리(js/01h-hooks.js, T76) */
interface HGHooks {
  /** slot: 'home' | 'me' · order: 작을수록 먼저(지금 home 10·20·30·40, me 20·30) */
  on(slot: 'home' | 'me' | string, fn: (app: any) => void, order?: number): void;
  run(slot: string, app: any): void;
  list(slot: string): number[];
}
declare var HG_HOOKS: HGHooks;

/** window.HG_PICK: 부엉극장 '골라 보기' 공용 조작(js/02p-pick-play.js, T95). 장면의 play 자리에 넣어요 */
declare function HG_PICK(cfg: { key: string; at: number; goal?: string; ans: number | string; choices?: string[]; predict?: boolean; ok?: string; no?: string }): (slot: any, ctl: any) => { beat(b: number): void };

/** window.HG_ROUTINE: 첫 화면 하루 루틴(js/09d-routine.js, T92) */
declare var HG_ROUTINE: {
  rows(db: any, curLid: string, mark?: any): { rt: string; done: boolean; more: boolean; t: string; s: string; href: string }[];
  baseTarget(db: any, curLid: string): { lid: string; any: boolean } | null;
  baseDone(db: any, id: string): boolean;
};

/** window.HG_PLACE: 처음 배치 — 차시 출발점 찾기(js/09p-place.js, T99) */
declare var HG_PLACE: {
  concepts(lid: string): { kind: 'mean' | 'calc' | 'les'; id: string; nm: string }[];
  items(lid: string, seed: number): { kind: 'pre' | 'std'; c: string; nm: string; prob: any }[];
  decide(res: { kind: string; c: string; ok: boolean }[]): { tr: 1 | 2 | 3; pre: [number, number]; std: [number, number]; weak: string };
  want(lid: string, db: any): boolean;
  record(db: any, lid: string, dec: any, d: string): any;
  offer(lid: string, app: any, body: any): void;
  summary(db: any): Record<string, any>;
};

/** window.HG_TMAP: 교사 화면 '우리 반 개념 지도'(js/03m-teacher-map.js, T100) */
declare var HG_TMAP: {
  cells(): { key: string; kind: 'mean' | 'calc' | 'les'; nm: string; u: number; cells: string[] }[];
  stateOf(db: any): Record<string, 'weak' | 'ok'>;
  collect(students: { sid: string; data: any }[]): Record<string, { weak: any[]; ok: any[] }>;
  tone(c: { weak: any[]; ok: any[] }, n: number): string;
  links(key: string): { pre: string[]; next: string[] };
  teacher(box: Element | null, students: any[], nm?: (s: any) => string): void;
};

/** window.HG_TJ: 교사 화면 '걸음 판정' 모음(js/03j-teacher-judge.js, T91) */
declare var HG_TJ: {
  collect(students: { sid: string; data: any }[]): { down: any[]; tr: any[]; ok: any[]; q: any[]; base: Record<string, { pass: any[]; fail: any[]; none: number }> };
  teacher(box: Element | null, students: any[], nm?: (s: any) => string): void;
  baseNm(id: string): string;
};

/** window.HG_BASE: 의미 바탕 다지기(js/02b-base.js, T90) */
declare var HG_BASE: {
  TOPICS: Record<string, { nm: string; short: string; n: number; need: number; gens: ((r: () => number) => any)[]; why: string }>;
  has(id: string): boolean;
  passed(db: any, id: string): boolean;
  record(db: any, id: string, ok: number, n: number, d: string): boolean;
  make(id: string, k: number, seed: number): any;
  view(id: string): void;
  summary(db: any): Record<string, any>;
};

/** window.HG_DEEP: 📖 개념 자세히 배우기(js/09k-deep.js, T140). 내용은 lessons/<차시>/deep.js */
declare var HG_DEEP: {
  register(lid: string, spec: { intro?: string; secs: { q: string; key: string; steps: any[] }[] }): void;
  has(lid: string): boolean;
  state(rec: any, total: number): { done: number; total: number; next: number; all: boolean };
  record(db: any, lid: string, si: number, ok: number, n: number, day: string, total: number): boolean;
  afterWrong(onAlt: boolean, hasAlt: boolean): 'alt' | 'solve';
  parse(h: string): [string, number | undefined] | null;
  route(h: string): boolean;
  entry(body: Element | null, lid: string): void;
  view(lid: string, si?: number): void;
  SPECS: Record<string, any>;
};

/** window.HG_CMAP: 중1 개념 지도(js/02m-map.js, T89). 칸과 필수 바탕 연결의 원본 */
declare var HG_CMAP: {
  UNITS: string[];
  NODES: Record<string, { id: string; nm: string; u: number; pre: string[]; les: string; calc: string; mean: boolean }>;
  ofLesson(lid: string): string[];
  baseOf(lid: string): { calc: string[]; les: string[]; mean: string[] };
  weakBase(lid: string, db: any): { kind: 'mean' | 'calc' | 'les'; id: string; nm: string; href: string } | null;
  [k: string]: any;
};

/** window.HG_JUDGE: 걸음 판정(js/02j-judge.js, T88). 엔진이 끼울 자리에서 불러요 */
declare var HG_JUDGE: {
  qualifies(results: { status: string }[]): boolean;
  stateOf(p: any): '' | 'q' | 'try' | 'ok';
  isOpen(p: any, unitTrack: number): boolean;
  pill(lid: string, track: number, host?: Element | null): boolean;
  locked(lid: string, track: number): boolean;
  rescue(body: Element, lid: string, cfg: any, item: any): boolean;
  /** [T211] 한걸음 문제를 마칠 때: 안내 없이 3번 연속 틀림 · 한 문제에서 정답 확인 2번이면 첫걸음으로 내리고 host에 안내 화면 */
  slip(host: Element | null, lid: string, a: { free?: boolean; ok?: boolean; revealed?: number[] | number }): boolean;
  t2Pass(lid: string, results: any[]): void;
  canChallenge(lid: string, finishedTrack: number): boolean;
  canUnit(unit: string, nextTrack: number): boolean;
  review(lid: string, passed: boolean, date?: string): void;
  summary(db: any): Record<string, string>;
  [k: string]: any;
};

/** window.HG_LADDER: 🌿 유형 익히기 '목표 문제 → 직행 또는 계단'(js/02l-ladder.js, T101) */
declare var HG_LADDER: {
  ladderOf(spec: any, no: number | string): any;
  stages(L: any): string[];
  key(lid: string, no: number | string, st: string): string;
  oddKey(lid: string): string;
  recOf(p: any, no: number | string): any;
  direct(R: any, d: string): string;
  toLadder(R: any): number;
  advance(R: any, L: any, d: string): string;
  isDone(p: any, no: number | string): boolean;
  sync(): number;
  practice(lid: string, spec: any, items: any[]): any[];
  mount(host: Element, lid: string, spec: any, no: number, ctx: any): boolean;
  summary(p: any): Record<string, any>;
  revKey(lid: string, no: number | string): string;
  collectAll(students: any[]): { direct: number; ladder: number; help: any[]; mid: any[] };
  teacherHTML(students: any[], nm?: (s: any) => string): string;
  njProb(P: any): any;
    /** [T109] 빈칸 예제 모양: [[번호, 글], …], [번호, 물음] → 단계 q HTML */
    exHTML(rows: [string, string][] | null, ask?: [string, string]): string;
    /** [T112] 빈칸 예제 칸: 고르기 칸들 + 마지막 계산 칸 */
    exParts(seed: number, parts: any[], fin: any): any[];
};

/** window.HG_LHOME: 차시 첫 화면 '지금 할 일' (js/09l-lesson-home.js, T114) */
declare var HG_LHOME: {
  next(a: any): any;
  card(a: any): string;
  bind(root: any, id: string): void;
  takeType(lid: string): number;
  typeDone(p: any, no: number): boolean;
};
/** window.HG_JUMP: 테스트 계정(1-20-50) 전용 바로 가기 #go=차시.걸음.탭.유형.칸 (js/09j-jump.js, T105) */
declare var HG_JUMP: {
  parse(hash: string): { lid: string; tr: number; tab: string; no: number; st: string } | null;
  ladderState(L: any, st: string): { st: number; done?: string } | null;
  takeType(lid: string): number;
  /** [T110] 서버 기록 합친 뒤 바로 가기 차시의 걸음·계단 칸을 이 기기 값으로 */
  keepLocal(before: any): void;
  /** [T118] 테스트 도구가 되돌린 맨 위 칸: 30분 동안 서버와 합쳐도 이 기기 값 */
  holdKeys(keys: string[]): void;
  go(): boolean;
};

/** 연산 앱에서 옮긴 기능(T134~T142, 2026-12-11). 자세한 모양은 각 파일 맨 위 설명 */
/** window.HG_ADDF: 덧셈·뺄셈 사실 표 + 문제 꼬리표(js/05f-add-facts.js, T134·T135) */
declare var HG_ADDF: { record(k: string, ok: boolean, ms: number): void; tag<Q>(q: Q): Q; mix(out: any[], r: () => number, count: number, nf?: number, dueN?: number, focus?: any): any[]; card(): string; known(D?: any): number; teacherHTML(D: any): string; [k: string]: any };
/** window.HG_FIRM: 기초 연산 '단단히 익힘' 표시(js/05m-calc-firm.js, T136) */
declare var HG_FIRM: { mark(id: string): string; note(id: string): string; teacherHTML(D: any): string; [k: string]: any };
/** window.HG_CSIG: 교사 '기초 연산 도움 신호'(js/05t-calc-signal.js, T138) */
declare var HG_CSIG: { ms(k: string, ok: boolean, ms: number): void; onPractice(id: string, L: number, pct: number): void; weekOf(d: string): string; [k: string]: any };
/** window.HG_ASSIGN: 교사가 오늘의 계산 주제 정하기(js/05a-calc-assign.js, T137) */
declare var HG_ASSIGN: { focus(): any; isFocus(T: any): boolean; [k: string]: any };
/** window.HG_WEEK: 학생이 고르는 주간 목표(js/09k-week-goal.js, T139) */
declare var HG_WEEK: { done(): any; [k: string]: any };
/** window.HG_GROW: 내 기록 '처음과 지금'(js/09m-me-growth.js, T142) */
declare var HG_GROW: { first(id: string, L: number, pct: number): void; [k: string]: any };
/** [T157] 떠 있는 ✋ 도움 단추 하나(js/09u-help.js): 손 들기 · 🙋 모르겠어요 · ⚑ 이상해요 */
declare var HG_HELP: { items(o: any): { k: string; t: string; s: string }[]; sync(): void; open(): any; close(): void };
/** [T224] 공부법 칭찬 한마디(js/09v-habit.js): line('daily'|'again'|'fix', 연속 일수) · done(rep, good, wrongs) → 'fix' 한마디 또는 '' */
declare var HG_HABIT: { line(kind: string, n?: number): string; done(rep: any, good: boolean, wrongs: number): string };
/** window.HG_MOVE: 부드러운 움직임 도구(js/02w-move.js, T259) */
declare var HG_MOVE: { reduce(): boolean; ease(p: number): number; mix(from: any, to: any, p: number): any; tween(from: any, to: any, ms: number, step: (v: any) => void): Promise<void>; wait(ms: number): Promise<void>; sector(cx: number, cy: number, r: number, a0: number, a1: number): string; roll(el: Element | null, text: string): void };
/** window.HG_SEE: 🦉 그림으로 먼저 보기(js/09x-see.js, T262). 기초 연산 칸의 뜻을 직접 해 보는 한 장면 */
declare var HG_SEE: { SCENES: any; MODEL: any; modelOf(id: string): string; wrongLine(q: any): string; afterWrong(host: any, q: any, v?: any, next?: (() => void)): void; solve(q: any, v: any, next?: (() => void)): boolean; way(body: any, T: any, onDone: (r?: any) => void, opt?: any): boolean; shell(nm: string, fig: string, beats: number, cls?: string): any; calc?: any; add(id: string, sc: any): void; has(id: string): boolean; door(id: string): string; open(id: string, onDone?: (() => void) | null, opt?: any): void; close(): void; hopAct(n: number, want: number, dir: number): string; cancel(a: number, b: number): { pairs: number; left: number; txt: string } };
/** [T268] 답을 만들어야 넘어가는 그림극 도구(js/09y-make.js)와 분수 막대(js/09y-make-frac.js, frac = 화면 없는 함수). 문제의 q.fr = {P:[[분자,분모],[분자,분모]], op:'+'|'−'} */
declare var HG_MAKE: { open(o: { nm: string; fig: string; beats: number; onDone?: any }, run: () => any): void; frac: any; [k: string]: any };
/** [T233] 기초 연산 별 규칙·작업기억 바로 떠올리기(js/05u-calc-auto.js) */
declare var HG_AUTO: { FAST_MS: number; CORE: Record<string, number[]>; rule(id: string, L: number): { count: number; need: number; isLast: boolean }; isCore(id: string): boolean; isAuto(id: string, L: number): boolean; quickSet(id: string, r: () => number, count?: number): any[]; recordFast(id: string, L: number, fast: number, total: number): any; quickBest(id: string): number | null; summaryHTML(fast: number, total: number, fastFixed: number, rec: any): string; [k: string]: any };
/** [T234] 기초 연산 헷갈리는 계산 구별하기(js/05v-calc-mix.js) */
declare var HG_MIX: { PACKS: any[]; buildSet(packId: string, r: () => number, count?: number): any[]; view(sub?: string): void; ladderRow(pathKey: string): string; recOf(id: string): any; isReady(P: any): boolean; [k: string]: any };
/** [T205] 시작점 찾기 3판(js/05d-calc-diag.js) */
declare var HG_DIAG: {
  SKIP: Set<string>; DEC_IDS: Set<string>; CORE_VERIFY: Record<string, string>; ASK_LV: Record<string, number>;
  FACT_N: number; MAX_Q: number; PATH_MAX: number; FACT_LIMIT: number;
  diagPaths(): { k: string; nm: string; ic: string; ids: string[] }[];
  keyMs(warm: any[]): number;
  presses(q: any): number;
  think(ms: number, q: any, k: number, away: boolean): number | null;
  makeItem(tid: string, lv: number, r: () => number, usedQs?: Set<string>): any;
  factPool(r: () => number): any[];
  analyzePath(ids: string[], entries: any[], bottomUp: boolean, canSpendExtra: boolean, verifyId?: string): { done: boolean; stop: string | null; passMax: number; failMin: number; estLimit: number; nextIdx: number | null; confirm: boolean };
  next(log: any[], paths?: any[]): any;
  factEval(factLog: any[]): Record<string, { state: 'ok' | 'slow' | 'bad'; ok: number; n: number; fast: number; avg: number | null }>;
  result(log: any[], k: number, d: string, paths?: any[]): any;
  apply(R: any, stateOf: (id: string) => any, lvN: (id: string) => number, dayAfter: (n: number) => string): void;
  isSlowNeed(id: string, D?: any): boolean;
  isSlowDue(id: string, D?: any, t?: string): boolean;
  slowBaseIds(D?: any): string[];
  mixSlow(out: any[], r: () => number, count: number, nf?: number, due?: any[], focus?: any, D?: any): any[];
  onDrillDone(resMap: any, D?: any): void;
  onEstMiss(id: string, D?: any): boolean;
  retestDue(D?: any, t?: string): boolean;
  collect(students: any[], paths?: any[]): any;
  teacher(box: Element | null, students: any[], nameFn?: (s: any) => string, onOpenStu?: (sid: string) => void): void;
  stuHTML(data: any): string;
  view(): void;
  [k: string]: any;
};
/** [T249] 기초 연산 연결 지도 단일 원본(js/05-calc-map.js) */
declare var HG_CALCMAP: {
  STRANDS: { k: string; nm: string; ic: string; col: string; d: string }[];
  GRADES: { k: string; nm: string }[];
  LAYER_NM: Record<'fact' | 'proc' | 'struct', string>;
  NODES: Record<string, { id: string; strand: string; diagPath: string; sh: string; grade: string; gLabel: string; layer: 'fact' | 'proc' | 'struct'; roots: string[]; parents: string[]; siblings: string[]; verify: boolean; mix: string | null; bugs: { k: string; msg: string; to: string }[] }>;
  ORDER: string[];
  get(id: string): any;
  paths(): { k: string; nm: string; ic: string; d: string; ids: string[] }[];
  pathCol(): Record<string, string>;
  preTable(): Record<string, string[]>;
  shortTable(): Record<string, string>;
  parents(id: string): string[];
  children(id: string): string[];
  ancestors(id: string): Set<string>;
  siblings(id: string): string[];
  siblingPairs(): [string, string][];
  roots(id: string): string[];
  inGrade(id: string, g: string): boolean;
  mixTopics(packId: string): string[];
  mixPackOf(id: string): string | null;
  coreVerify(pathList?: { k: string; ids: string[] }[]): Record<string, string>;
  bugsOf(id: string): { k: string; msg: string; to: string }[];
};


