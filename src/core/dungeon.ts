/**
 * 게이트(던전) — 층 구성, 조우 생성, 보상.
 *
 * 한 번의 공략은 GateRun 하나로 표현되고 세이브에 그대로 들어간다.
 * 중간에 브라우저를 닫아도 이어서 진행할 수 있다.
 */

import type { ArtRefs } from './art.ts';
import type { Combatant } from './combatant.ts';
import type { CombatState } from './combat.ts';
import { createCombat } from './combat.ts';
import type { DropEntry } from './monster.ts';
import { rollMonsterReward, spawnMonster } from './monster.ts';
import { registry } from './registry.ts';
import { BALANCE } from './formulas.ts';
import type { RngState } from './rng.ts';
import { chance, int, pick, pickWeighted, shuffle } from './rng.ts';
import type { Rank } from './types.ts';

/** 한 층에서 나올 수 있는 조우 구성 */
export interface EncounterEntry {
  /** 등장 몬스터 정의 ID 목록 */
  monsters: string[];
  /** 가중치. 클수록 자주 나온다. */
  weight: number;
  /** 이 조우가 등장할 수 있는 층 범위 */
  floors?: { min?: number; max?: number };
}

export interface GateRewards {
  exp?: number;
  gold?: number;
  items?: DropEntry[];
}

/**
 * 게이트 안에서의 화면 꾸밈 — 그 게이트에 들어가 있는 동안 UI 전체가 이 테마를 입는다.
 * 데이터일 뿐이다. 어떻게 그리는지는 UI(ui/anime.css) 몫이다.
 */
export type GateFrame = 'urban' | 'nature' | 'organic' | 'stone' | 'gothic' | 'ice' | 'metal' | 'tech' | 'void';
export type GateFx = 'none' | 'rain' | 'snow' | 'embers' | 'bubbles' | 'spores' | 'dust' | 'sparks' | 'shards' | 'motes' | 'fog';

export interface GateUi {
  /** 창·대사창·행동 막대의 테두리 모양 */
  frame: GateFrame;
  /** 장면 위를 떠다니는 것 */
  fx: GateFx;
  /** 주 강조색 · 보조 강조색 (#rrggbb) */
  accent: string;
  accent2: string;
  /** 제목 글꼴 — 성당·사당·옥좌는 명조, 기계·전기는 고정폭 */
  font?: 'sans' | 'serif' | 'mono';
  /** 목록 카드에 붙는 분위기 한마디 */
  mood: string;
}

export interface GateDef {
  id: string;
  name: string;
  /** 게이트 설명 — 공략 전 브리핑 */
  description: string;
  rank: Rank;
  /** 층 수. 마지막 층은 보스 층이다. */
  floors: number;
  /** 권장 레벨 */
  recommendedLevel: number;
  /** 입장 제한 레벨 */
  requiredLevel: number;
  encounters: EncounterEntry[];
  /** 보스 층에 등장할 몬스터 */
  boss: string[];
  /** 최초 클리어 보상 */
  clearRewards?: GateRewards;
  /**
   * 이 게이트만의 적 압박 배율 — 등급 배율(BALANCE.enemyPressure) 위에 곱한다.
   * 같은 등급 안에서도 첫 게이트와 마지막 게이트의 난이도 차가 크다 (기준 플레이어가
   * 그 등급 장비를 갖추기 전과 후). scripts/tune-pressure.ts 가 측정해서 정한다.
   */
  pressure?: { hp: number; dmg: number };
  /** 안전 구역이 갈림길에 나오는 빈도. 기본 0.25 기준으로 비례한다. */
  restChance?: number;
  /** 해금에 필요한 선행 게이트 */
  requires?: string[];
  /** 보물 노드에서 나올 수 있는 것. 없으면 등급 기본표를 쓴다. */
  treasures?: DropEntry[];
  /** 화면 테마. 없으면 기본 테마 */
  ui?: GateUi;
  art?: ArtRefs;
  glyph?: string;
}

/* ─────────────────── 갈림길 ─────────────────── */

/** 한 층에서 마주칠 수 있는 장소의 종류 */
export type NodeKind =
  | 'combat' // 일반 교전
  | 'elite' // 정예 — 강한 대신 보상이 크다
  | 'treasure' // 보물
  | 'empty' // 아무것도 없는 통로
  | 'rest' // 안전 구역
  | 'boss' // 보스
  | 'hidden'; // 히든 루트 — 수색으로만 열린다

/** 플레이어에게 공개된 정보 수준 */
export type RevealLevel =
  | 'unknown' // 아무것도 모른다
  | 'danger' // 위험도만 느껴진다
  | 'exact'; // 무엇이 있는지 안다

export type DangerTier = 'safe' | 'risky' | 'deadly';

export interface PathChoice {
  kind: NodeKind;
  /** 길 이름 */
  label: string;
  /** 분위기 한 줄 — 종류를 모를 때도 보인다 */
  hint: string;
  reveal: RevealLevel;
  danger: DangerTier;
  /** 수색으로 드러난 길 */
  hidden?: boolean;
  /**
   * 함정이 깔린 길.
   *
   * 조용해 보이는 길이 전부 안전하면 "회복하고 갈까"가 고민이 아니라 정답이 된다.
   * 그래서 일부는 기습·미믹으로 뒤집힌다. 위험 감지 계열 스킬이 있으면
   * 고르기 전에 느낄 수 있다 — 그게 그 스킬의 값어치다.
   */
  trap?: boolean;
}

/** 전투가 아닌 장소에서 일어난 일 */
export interface RunEvent {
  kind: NodeKind;
  title: string;
  text: string;
  /** 이 장소에서 얻은 것 */
  gained?: RunRewards;
}

export const NODE_LABEL: Record<NodeKind, string> = {
  combat: '교전',
  elite: '정예 개체',
  treasure: '보물',
  empty: '빈 통로',
  rest: '안전 구역',
  boss: '보스',
  hidden: '히든 루트',
};

/** 조용한 길이 뒤집힐 확률 */
const TRAP_CHANCE: Partial<Record<NodeKind, number>> = {
  treasure: 0.26,
  rest: 0.2,
  empty: 0.16,
};

const NODE_DANGER: Record<NodeKind, DangerTier> = {
  combat: 'risky',
  elite: 'deadly',
  treasure: 'safe',
  empty: 'safe',
  rest: 'safe',
  boss: 'deadly',
  hidden: 'deadly',
};

/** 정예·히든은 보상이 더 크다 */
const NODE_REWARD_MULT: Partial<Record<NodeKind, number>> = {
  elite: 1.7,
  hidden: 2.4,
};

/** 정예·히든은 몬스터 레벨이 더 높다 */
const NODE_LEVEL_BONUS: Partial<Record<NodeKind, number>> = {
  elite: 2,
  hidden: 4,
};

const PATH_LABELS = [
  '좁은 통로',
  '무너진 계단',
  '물이 고인 길',
  '곰팡이 낀 회랑',
  '불빛이 새는 틈',
  '바람이 부는 갱도',
  '깨진 석문',
  '피 냄새가 나는 길',
  '고요한 복도',
  '균열이 벌어진 벽',
];

/** 함정이 깔린 길은 종류와 상관없이 비슷한 위화감을 준다 */
const TRAP_HINTS = [
  '뭔가 어긋나 있다',
  '너무 조용하다',
  '먼지가 가라앉지 않았다',
  '공기가 미묘하게 따뜻하다',
];

const KIND_HINTS: Record<NodeKind, string[]> = {
  combat: ['발자국이 어지럽다', '무언가 긁은 자국이 있다', '숨죽인 기척이 느껴진다'],
  elite: ['공기가 무겁게 가라앉아 있다', '벽이 통째로 뜯겨 나갔다', '마력 농도가 비정상이다'],
  treasure: ['금속이 부딪히는 소리가 난다', '오래 손대지 않은 먼지가 쌓여 있다', '희미한 빛이 반사된다'],
  empty: ['아무 소리도 나지 않는다', '먼지만 가라앉아 있다', '지나간 흔적조차 없다'],
  rest: ['마력 농도가 옅다', '물 흐르는 소리가 들린다', '바람이 드나든다'],
  boss: ['안쪽에서 숨소리가 들린다', '문 너머가 울린다'],
  hidden: ['벽 뒤에 빈 공간이 있다', '지도에 없는 길이다'],
};

interface KindWeight {
  kind: NodeKind;
  weight: number;
  /** 이 층 이상에서만 등장 */
  minFloor?: number;
}

const PATH_POOL: KindWeight[] = [
  { kind: 'combat', weight: 42 },
  { kind: 'elite', weight: 11, minFloor: 3 },
  { kind: 'treasure', weight: 19 },
  { kind: 'rest', weight: 14, minFloor: 2 },
  { kind: 'empty', weight: 14 },
];

/**
 * 다음 층의 갈림길을 뽑는다.
 *
 * 외길이면 "내려가기" 버튼을 누르는 일밖에 없다. 갈림길이 있으면
 * 매 층이 선택이 된다 — 회복하고 갈지, 보상을 노릴지, 싸움을 피할지.
 *
 * 무엇이 있는지는 기본적으로 알 수 없다. 감각(PER)이 높거나 탐지 스킬이
 * 있으면 위험도가, 추적 스킬까지 있으면 종류가 드러난다. 정보가 늘어날수록
 * 선택이 도박에서 판단으로 바뀐다.
 */
export function rollPaths(
  gate: GateDef,
  run: GateRun,
  rng: RngState,
  sense: PathSense = { perception: 0 },
): PathChoice[] {
  const nextFloor = run.floor + 1;

  // 마지막 층은 갈림길이 없다. 보스 방 하나뿐이다.
  if (nextFloor >= gate.floors) {
    return [
      {
        kind: 'boss',
        label: '봉인된 안쪽 문',
        hint: pick(rng, KIND_HINTS.boss),
        reveal: 'exact',
        danger: 'deadly',
      },
    ];
  }

  // 싸움을 계속 피해 갈 수 있으면 게이트가 보스전 하나로 쪼그라든다.
  // 조용한 길은 깊이에 비례한 횟수까지만 나온다.
  const quietLeft = maxQuietFloors(gate) - run.quiet;
  const restScale = (gate.restChance ?? 0.25) / 0.25;
  const pool = PATH_POOL.filter(
    (p) => nextFloor >= (p.minFloor ?? 1) && (quietLeft > 0 || isCombatNode(p.kind)),
  ).map((p) => (p.kind === 'rest' ? { ...p, weight: p.weight * restScale } : p));

  // 조용한 길만 뽑히면 공짜 층이 된다. 전투는 항상 선택지에 있어야 한다.
  const forcedCombat: KindWeight = { kind: 'combat', weight: 0 };
  const count = Math.min(pool.length, chance(rng, nextFloor >= 3 ? 0.55 : 0.3) ? 3 : 2);

  const picked: NodeKind[] = [];
  const remaining = [...pool];
  for (let i = 0; i < count && remaining.length > 0; i += 1) {
    const choice = pickWeighted(rng, remaining, (p) => p.weight);
    picked.push(choice.kind);
    remaining.splice(remaining.indexOf(choice), 1);
  }
  if (!picked.some(isCombatNode)) picked[picked.length - 1] = forcedCombat.kind;

  const labels = shuffle(rng, [...PATH_LABELS]);
  return picked.map((kind, i) => {
    const trap = chance(rng, TRAP_CHANCE[kind] ?? 0);
    const danger: DangerTier = trap ? 'risky' : NODE_DANGER[kind];
    return {
      kind,
      label: labels[i] ?? `${i + 1}번 길`,
      hint: trap ? pick(rng, TRAP_HINTS) : pick(rng, KIND_HINTS[kind]),
      reveal: revealFor(danger, rng, sense),
      danger,
      trap: trap || undefined,
    };
  });
}

export interface PathSense {
  /** 헌터의 감각 스탯 */
  perception: number;
  /** 위험 감지 계열 스킬 보유 */
  detect?: boolean;
  /** 흔적 추적 계열 스킬 보유 */
  track?: boolean;
}

/** 감각이 좋을수록, 탐지 스킬이 있을수록 더 많이 보인다 */
function revealFor(danger: DangerTier, rng: RngState, sense: PathSense): RevealLevel {
  if (sense.track) return 'exact';
  const base = 0.06 + Math.max(0, sense.perception) * 0.018;
  const p = Math.min(0.92, sense.detect ? base + 0.55 : base);
  if (!chance(rng, p)) return 'unknown';
  // 위험한 쪽은 티가 더 잘 난다
  if (danger === 'deadly') return 'danger';
  return chance(rng, 0.7) ? 'danger' : 'unknown';
}

/** 전투 노드인가 */
export function isCombatNode(kind: NodeKind): boolean {
  return kind === 'combat' || kind === 'elite' || kind === 'boss' || kind === 'hidden';
}

export function nodeLevelBonus(kind: NodeKind): number {
  return NODE_LEVEL_BONUS[kind] ?? 0;
}

export function nodeRewardMult(kind: NodeKind): number {
  return NODE_REWARD_MULT[kind] ?? 1;
}

export type RunPhase =
  | 'briefing' // 입장 직후, 1층 진입 전
  | 'combat' // 전투 중
  | 'floorCleared' // 층 정리, 다음 갈림길 대기
  | 'rest' // 휴식 지점
  | 'event' // 전투가 아닌 장소의 결과 확인
  | 'cleared' // 공략 성공
  | 'failed' // 전멸
  | 'escaped'; // 이탈

export interface RunRewards {
  exp: number;
  gold: number;
  /** 아이템 정의 ID → 수량 */
  items: Record<string, number>;
}

export interface GateRun {
  gateId: string;
  /** 현재 층 (1부터) */
  floor: number;
  maxFloor: number;
  phase: RunPhase;
  /** 현재 전투. 전투 중이 아니면 null */
  combat: CombatState | null;
  /** 지금까지 쌓인 보상 — 공략 성공 시에만 지급된다 */
  pending: RunRewards;
  /** 공략 기록용 */
  startedAt: number;
  /** 층별 기록 로그 */
  journal: string[];
  /** 다음 층으로 가는 갈림길 */
  choices: PathChoice[];
  /** 지금 들어와 있는 장소의 종류 */
  node: NodeKind | null;
  /** 전투가 아닌 장소에서 일어난 일 — 확인 전까지 남는다 */
  event: RunEvent | null;
  /** 이번 층을 이미 수색했는지 */
  searched: boolean;
  /** 싸우지 않고 지나온 층 수 — 너무 많이 피해 갈 수 없게 센다 */
  quiet: number;
  /** 경험치 배율 — 과포화 게이트면 1보다 크다 */
  expMult?: number;
}

export function emptyRewards(): RunRewards {
  return { exp: 0, gold: 0, items: {} };
}

export function mergeRewards(into: RunRewards, from: RunRewards): RunRewards {
  into.exp += from.exp;
  into.gold += from.gold;
  for (const [id, count] of Object.entries(from.items)) {
    into.items[id] = (into.items[id] ?? 0) + count;
  }
  return into;
}

export function startRun(
  gate: GateDef,
  rng: RngState,
  sense: PathSense = { perception: 0 },
  now = Date.now(),
): GateRun {
  const run: GateRun = {
    gateId: gate.id,
    floor: 0,
    maxFloor: gate.floors,
    phase: 'briefing',
    combat: null,
    pending: emptyRewards(),
    startedAt: now,
    journal: [`${gate.name} 진입`],
    choices: [],
    node: null,
    event: null,
    searched: false,
    quiet: 0,
    expMult: 1,
  };
  run.choices = rollPaths(gate, run, rng, sense);
  return run;
}

export function isBossFloor(run: GateRun): boolean {
  return run.floor >= run.maxFloor;
}

/**
 * 갈림길 하나를 골라 그 장소로 들어간다.
 *
 * 전투 장소면 조우를 만들고, 아니면 그 자리에서 결과(run.event)를 만든다.
 * 어느 쪽이든 층은 1 올라간다 — 싸움을 피해 가도 깊이는 깊어진다.
 */
export function takePath(
  run: GateRun,
  gate: GateDef,
  party: Combatant[],
  rng: RngState,
  index: number,
): GateRun {
  const choice = run.choices[index];
  if (!choice) return run;

  run.floor += 1;
  run.node = choice.kind;
  run.choices = [];
  run.event = null;
  run.searched = false;

  if (isCombatNode(choice.kind)) {
    spawnEncounter(run, gate, party, rng, choice.kind);
    return run;
  }

  // 함정 — 조용한 길이 뒤집힌다. 피해 간 층으로 쳐주지 않는다.
  if (choice.trap) {
    const mimic = choice.kind === 'treasure';
    run.node = mimic ? 'elite' : 'combat';
    spawnEncounter(run, gate, party, rng, run.node);
    run.journal.push(
      mimic ? `${run.floor}층 — 보관함이 움직였다` : `${run.floor}층 — 기습당했다`,
    );
    return run;
  }

  run.quiet += 1;

  if (choice.kind === 'rest') {
    run.phase = 'rest';
    run.journal.push(`${run.floor}층 — 안전 구역`);
    return run;
  }

  if (choice.kind === 'treasure') {
    const gained = rollTreasure(gate, rng);
    mergeRewards(run.pending, gained);
    run.phase = 'event';
    run.event = {
      kind: 'treasure',
      title: '버려진 보관함',
      text: '이전에 들어왔던 누군가의 짐이다. 주인은 돌아가지 못했다.',
      gained,
    };
    run.journal.push(`${run.floor}층 — 보물 회수 (골드 ${gained.gold})`);
    return run;
  }

  // empty
  run.phase = 'event';
  run.event = {
    kind: 'empty',
    title: '아무것도 없다',
    text: '지나간 흔적조차 없는 통로다. 조용히 다음 층으로 내려간다.',
  };
  run.journal.push(`${run.floor}층 — 빈 통로`);
  return run;
}

/** 예전 외길 동작 — 전투 길을 자동으로 고른다. 시뮬레이터와 테스트가 쓴다. */
export function descend(
  run: GateRun,
  gate: GateDef,
  party: Combatant[],
  rng: RngState,
): GateRun {
  const index = run.choices.findIndex((c) => isCombatNode(c.kind));
  return takePath(run, gate, party, rng, index >= 0 ? index : 0);
}

function spawnEncounter(
  run: GateRun,
  gate: GateDef,
  party: Combatant[],
  rng: RngState,
  kind: NodeKind,
): void {
  const boss = kind === 'boss';
  // 보스는 자기 정의 레벨이 곧 설계 난이도다. 층 보정까지 얹으면 이중으로 세진다.
  const levelBonus = boss
    ? 0
    : floorLevelBonus(gate, run.floor) + nodeLevelBonus(kind);

  const monsterIds = boss ? gate.boss : selectEncounter(gate, run.floor, rng);
  const enemies = monsterIds.map((id, index) =>
    spawnMonster(registry.monsters.require(id), {
      instanceId: `e${run.floor}_${index}`,
      levelBonus,
      tier: gate.rank,
      gatePressure: gate.pressure,
      suffix: monsterIds.filter((m) => m === id).length > 1 ? String.fromCharCode(65 + index) : undefined,
    }),
  );

  run.combat = createCombat(party, enemies, int(rng, 0, 2 ** 31 - 1));
  run.phase = 'combat';
  const names = enemies.map((e) => e.name).join(', ');
  run.journal.push(
    boss
      ? `${run.floor}층 — 보스 ${names} 출현`
      : kind === 'combat'
        ? `${run.floor}층 — ${names}`
        : `${run.floor}층 — ${NODE_LABEL[kind]} ${names}`,
  );
}

/**
 * 층이 깊어질수록 일반 몬스터가 강해진다.
 *
 * 층마다 +1씩 쌓으면 깊은 게이트의 바닥층이 설계 의도보다 훨씬 강해진다.
 * 그래서 보정은 게이트 깊이에 비례한 상한(maxFloorBonus) 안에서
 * 첫 층 0 → 마지막 층 상한으로 선형 상승한다.
 *
 * 보스에게는 적용하지 않는다 — 보스의 정의 레벨이 곧 설계 난이도다 (descend 참고).
 */
export function floorLevelBonus(gate: GateDef, floor: number): number {
  const span = Math.max(1, gate.floors - 1);
  const progress = Math.min(1, Math.max(0, (floor - 1) / span));
  return Math.round(progress * maxFloorBonus(gate));
}

/**
 * 한 공략에서 싸우지 않고 지나갈 수 있는 층 수.
 *
 * 갈림길이 생기면서 "조용한 길만 골라 보스 앞까지 멀쩡하게 가기"가 가능해졌다.
 * 그러면 게이트가 보스전 하나로 줄어든다. 피해 갈 수는 있되, 끝까지는 못 피한다.
 */
export function maxQuietFloors(gate: GateDef): number {
  return Math.max(1, Math.floor((gate.floors - 1) / 3));
}

/** 마지막 층에서 붙는 최대 레벨 보정 */
export function maxFloorBonus(gate: GateDef): number {
  return Math.ceil(gate.floors / 3);
}

function selectEncounter(gate: GateDef, floor: number, rng: RngState): string[] {
  const pool = gate.encounters.filter((e) => {
    const min = e.floors?.min ?? 1;
    const max = e.floors?.max ?? Number.MAX_SAFE_INTEGER;
    return floor >= min && floor <= max;
  });
  const usable = pool.length > 0 ? pool : gate.encounters;
  if (usable.length === 0) return gate.boss;
  return pickWeighted(rng, usable, (e) => e.weight).monsters;
}

/**
 * 전투 승리 처리 — 보상을 모으고 다음 단계를 정한다.
 * 전투 결과 판정 자체는 combat 엔진이 이미 끝낸 상태여야 한다.
 */
export function resolveCombatEnd(
  run: GateRun,
  gate: GateDef,
  rng: RngState,
  sense: PathSense = { perception: 0 },
): GateRun {
  const combat = run.combat;
  if (!combat || combat.phase !== 'ended') return run;

  if (combat.outcome === 'defeat') {
    run.phase = 'failed';
    run.journal.push(`${run.floor}층에서 전멸`);
    return run;
  }
  if (combat.outcome === 'fled') {
    run.phase = 'escaped';
    run.journal.push(`${run.floor}층에서 이탈`);
    return run;
  }

  // 승리 — 쓰러진 적에서 보상 수집
  const gained = emptyRewards();
  for (const enemy of combat.combatants.filter((c) => c.side === 'enemy')) {
    const def = registry.monsters.get(enemy.sourceId);
    if (!def) continue;
    const levelBonus = enemy.level - def.level;
    const reward = rollMonsterReward(rng, def, levelBonus);
    gained.exp += reward.exp;
    gained.gold += reward.gold;
    for (const drop of def.drops ?? []) {
      if (!chance(rng, drop.chance)) continue;
      const count = int(rng, drop.min ?? 1, drop.max ?? 1);
      if (count > 0) gained.items[drop.itemId] = (gained.items[drop.itemId] ?? 0) + count;
    }
  }
  // 정예·히든은 더 센 만큼 더 준다
  const mult = nodeRewardMult(run.node ?? 'combat');
  if (mult !== 1) {
    gained.exp = Math.round(gained.exp * mult);
    gained.gold = Math.round(gained.gold * mult);
  }
  // 등급별 처치 보상 배율 — 높은 등급일수록 처치 보상이 레벨 곡선보다 훨씬 빨리 커졌다
  const scale = BALANCE.runReward[gate.rank];
  gained.exp = Math.round(gained.exp * scale.exp);
  gained.gold = Math.round(gained.gold * scale.gold);
  // 과포화 게이트는 경험치만 늘어난다 — 골드까지 늘면 경제가 무너진다
  if ((run.expMult ?? 1) !== 1) gained.exp = Math.round(gained.exp * (run.expMult ?? 1));
  mergeRewards(run.pending, gained);
  run.journal.push(`${run.floor}층 정리 — 경험치 ${gained.exp}, 골드 ${gained.gold}`);

  if (run.floor >= gate.floors) {
    run.phase = 'cleared';
    run.combat = null;
    run.journal.push(`${gate.name} 공략 완료`);
    return run;
  }

  run.phase = 'floorCleared';
  run.combat = null;
  run.searched = false;
  run.choices = rollPaths(gate, run, rng, sense);
  return run;
}

/**
 * 보물 노드 기본표.
 *
 * 게이트가 treasures 를 따로 주면 그걸 쓰고, 없으면 등급에 맞는 이 표를 쓴다.
 * 새 게이트를 추가할 때마다 보물표를 적지 않아도 되게 하려는 것이다.
 */
const TREASURE_TABLE: Record<Rank, DropEntry[]> = {
  F: [
    { itemId: 'potion_small', chance: 0.7, min: 1, max: 2 },
    { itemId: 'mana_small', chance: 0.35 },
    { itemId: 'core_e', chance: 0.4 },
  ],
  E: [
    { itemId: 'potion_small', chance: 0.75, min: 1, max: 3 },
    { itemId: 'mana_small', chance: 0.45 },
    { itemId: 'core_e', chance: 0.6, min: 1, max: 2 },
  ],
  D: [
    { itemId: 'potion_small', chance: 0.6, min: 2, max: 3 },
    { itemId: 'mana_small', chance: 0.5 },
    { itemId: 'core_d', chance: 0.55 },
    { itemId: 'stim_attack', chance: 0.18 },
  ],
  C: [
    { itemId: 'potion_mid', chance: 0.6, min: 1, max: 2 },
    { itemId: 'mana_mid', chance: 0.45 },
    { itemId: 'core_c', chance: 0.55 },
    { itemId: 'stim_attack', chance: 0.25 },
  ],
  B: [
    { itemId: 'potion_mid', chance: 0.7, min: 1, max: 3 },
    { itemId: 'mana_mid', chance: 0.55 },
    { itemId: 'core_b', chance: 0.5 },
    { itemId: 'elixir', chance: 0.12 },
  ],
  A: [
    { itemId: 'potion_mid', chance: 0.8, min: 2, max: 3 },
    { itemId: 'mana_mid', chance: 0.6 },
    { itemId: 'core_b', chance: 0.7, min: 1, max: 2 },
    { itemId: 'elixir', chance: 0.25 },
  ],
  S: [
    { itemId: 'potion_mid', chance: 0.9, min: 2, max: 4 },
    { itemId: 'mana_mid', chance: 0.7, min: 1, max: 2 },
    { itemId: 'core_b', chance: 0.9, min: 2, max: 3 },
    { itemId: 'elixir', chance: 0.4 },
  ],
  SS: [
    { itemId: 'potion_mid', chance: 1, min: 3, max: 5 },
    { itemId: 'mana_mid', chance: 0.8, min: 2, max: 3 },
    { itemId: 'core_b', chance: 1, min: 3, max: 5 },
    { itemId: 'elixir', chance: 0.6 },
  ],
};

/** 등급이 높을수록 보관함에 든 돈도 많다 */
const TREASURE_GOLD: Record<Rank, [number, number]> = {
  F: [12, 35],
  E: [25, 60],
  D: [60, 140],
  C: [150, 330],
  B: [350, 760],
  A: [800, 1700],
  S: [1800, 3600],
  SS: [4000, 8000],
};

export function rollTreasure(gate: GateDef, rng: RngState): RunRewards {
  const out = emptyRewards();
  const [lo, hi] = TREASURE_GOLD[gate.rank];
  out.gold += int(rng, lo, hi);
  for (const drop of gate.treasures ?? TREASURE_TABLE[gate.rank]) {
    if (!chance(rng, drop.chance)) continue;
    const count = int(rng, drop.min ?? 1, drop.max ?? 1);
    if (count > 0) out.items[drop.itemId] = (out.items[drop.itemId] ?? 0) + count;
  }
  return out;
}

/**
 * 층을 수색한다. 층마다 한 번.
 *
 * 그냥 뒤지면 떨어진 물건 정도가 나온다. 흔적 추적 계열 스킬이 있으면
 * 지도에 없는 길을 찾아낼 수 있다 — 그게 히든 루트다.
 */
export function searchFloor(
  run: GateRun,
  gate: GateDef,
  rng: RngState,
  sense: PathSense = { perception: 0 },
): RunEvent | null {
  if (run.searched) return null;
  if (run.phase !== 'floorCleared') return null;
  run.searched = true;

  const skill = 0.08 + Math.max(0, sense.perception) * 0.012;

  // 히든 루트는 추적 스킬이 있어야만 찾는다
  if (sense.track && run.floor < gate.floors - 1 && chance(rng, Math.min(0.55, 0.22 + skill))) {
    const hidden: PathChoice = {
      kind: 'hidden',
      label: '지도에 없는 길',
      hint: '벽 뒤로 바람이 빠져나간다',
      reveal: 'exact',
      danger: 'deadly',
      hidden: true,
    };
    run.choices = [hidden, ...run.choices];
    const event: RunEvent = {
      kind: 'hidden',
      title: '숨겨진 통로를 찾았다',
      text: '벽 하나가 통째로 가짜였다. 안쪽에서 짙은 마력이 새어 나온다. 위험한 만큼 값질 것이다.',
    };
    run.journal.push(`${run.floor}층 — 히든 루트 발견`);
    run.event = event;
    return event;
  }

  if (chance(rng, Math.min(0.75, 0.3 + skill))) {
    const gained = rollTreasure(gate, rng);
    // 수색으로 줍는 건 보관함을 통째로 여는 것보다 적다
    gained.gold = Math.round(gained.gold * 0.4);
    mergeRewards(run.pending, gained);
    const event: RunEvent = {
      kind: 'treasure',
      title: '수색 성과',
      text: '쓰러진 개체들이 깔고 있던 것들을 챙겼다.',
      gained,
    };
    run.journal.push(`${run.floor}층 수색 — 골드 ${gained.gold}`);
    run.event = event;
    return event;
  }

  const event: RunEvent = {
    kind: 'empty',
    title: '수색 실패',
    text: '먼지만 날렸다. 쓸 만한 건 없다.',
  };
  run.journal.push(`${run.floor}층 수색 — 소득 없음`);
  run.event = event;
  return event;
}

/** 최초 클리어 보상 */
export function rollClearRewards(gate: GateDef, rng: RngState): RunRewards {
  const out = emptyRewards();
  const r = gate.clearRewards;
  if (!r) return out;
  out.exp += r.exp ?? 0;
  out.gold += r.gold ?? 0;
  for (const drop of r.items ?? []) {
    if (!chance(rng, drop.chance)) continue;
    const count = int(rng, drop.min ?? 1, drop.max ?? 1);
    if (count > 0) out.items[drop.itemId] = (out.items[drop.itemId] ?? 0) + count;
  }
  return out;
}

/** 입장 가능 여부 */
export function canEnterGate(
  gate: GateDef,
  hunterLevel: number,
  clearedGates: Record<string, number>,
): { ok: boolean; reason?: string } {
  if (hunterLevel < gate.requiredLevel) {
    return { ok: false, reason: `레벨 ${gate.requiredLevel} 이상 필요` };
  }
  for (const id of gate.requires ?? []) {
    if (!clearedGates[id]) {
      const name = registry.gates.get(id)?.name ?? id;
      return { ok: false, reason: `'${name}' 선행 공략 필요` };
    }
  }
  return { ok: true };
}

/** 휴식 지점에서 회복되는 양 (최대치 대비 비율) */
export const REST_RECOVERY = { hp: 0.32, mp: 0.38 } as const;

/** 게이트 난이도 한줄 평가 */
export function threatLabel(gate: GateDef, hunterLevel: number): string {
  const diff = gate.recommendedLevel - hunterLevel;
  if (diff >= 10) return '절망적';
  if (diff >= 5) return '위험';
  if (diff >= 1) return '버거움';
  if (diff >= -4) return '적정';
  if (diff >= -10) return '수월함';
  return '여유';
}

/** 조우 테이블 미리보기 (브리핑 화면용) */
export function knownMonsters(gate: GateDef): string[] {
  const ids = new Set<string>();
  for (const e of gate.encounters) for (const id of e.monsters) ids.add(id);
  return [...ids];
}
