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
import type { RngState } from './rng.ts';
import { chance, int, pickWeighted } from './rng.ts';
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
  /** 층을 넘어갈 때 휴식 지점이 나올 확률 */
  restChance?: number;
  /** 해금에 필요한 선행 게이트 */
  requires?: string[];
  art?: ArtRefs;
  glyph?: string;
}

export type RunPhase =
  | 'briefing' // 입장 직후, 1층 진입 전
  | 'combat' // 전투 중
  | 'floorCleared' // 층 클리어, 다음 층 대기
  | 'rest' // 휴식 지점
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

export function startRun(gate: GateDef, now = Date.now()): GateRun {
  return {
    gateId: gate.id,
    floor: 0,
    maxFloor: gate.floors,
    phase: 'briefing',
    combat: null,
    pending: emptyRewards(),
    startedAt: now,
    journal: [`${gate.name} 진입`],
  };
}

export function isBossFloor(run: GateRun): boolean {
  return run.floor >= run.maxFloor;
}

/** 다음 층으로 내려가 전투를 만든다. */
export function descend(
  run: GateRun,
  gate: GateDef,
  party: Combatant[],
  rng: RngState,
): GateRun {
  run.floor += 1;
  const boss = run.floor >= gate.floors;
  // 보스는 자기 정의 레벨이 곧 설계 난이도다. 층 보정까지 얹으면 이중으로 세진다.
  const levelBonus = boss ? 0 : floorLevelBonus(gate, run.floor);

  const monsterIds = boss ? gate.boss : selectEncounter(gate, run.floor, rng);
  const enemies = monsterIds.map((id, index) =>
    spawnMonster(registry.monsters.require(id), {
      instanceId: `e${run.floor}_${index}`,
      levelBonus,
      suffix: monsterIds.filter((m) => m === id).length > 1 ? String.fromCharCode(65 + index) : undefined,
    }),
  );

  run.combat = createCombat(party, enemies, int(rng, 0, 2 ** 31 - 1));
  run.phase = 'combat';
  run.journal.push(
    boss
      ? `${run.floor}층 — 보스 ${enemies.map((e) => e.name).join(', ')} 출현`
      : `${run.floor}층 — ${enemies.map((e) => e.name).join(', ')}`,
  );
  return run;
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
export function resolveCombatEnd(run: GateRun, gate: GateDef, rng: RngState): GateRun {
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
  mergeRewards(run.pending, gained);
  run.journal.push(`${run.floor}층 정리 — 경험치 ${gained.exp}, 골드 ${gained.gold}`);

  if (run.floor >= gate.floors) {
    run.phase = 'cleared';
    run.combat = null;
    run.journal.push(`${gate.name} 공략 완료`);
    return run;
  }

  const restRoll = gate.restChance ?? 0.25;
  run.phase = chance(rng, restRoll) ? 'rest' : 'floorCleared';
  if (run.phase === 'rest') run.journal.push('안전 구역을 발견했다');
  run.combat = null;
  return run;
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
export const REST_RECOVERY = { hp: 0.35, mp: 0.4 } as const;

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
