/**
 * 게임 상태와 상위 API.
 *
 * UI는 이 파일의 함수만 호출한다. 전투 엔진이나 레지스트리를 직접 만지지 않는다.
 * 모든 함수는 state를 제자리에서 바꾸고 로그를 남긴다.
 */

import type { CombatCommand, CombatState } from './combat.ts';
import { advance, submitCommand } from './combat.ts';
import { syncFromCombatant, toCombatant } from './hunter.ts';
import type { Hunter } from './hunter.ts';
import {
  canEnterGate,
  descend,
  REST_RECOVERY,
  resolveCombatEnd,
  rollClearRewards,
  startRun,
} from './dungeon.ts';
import type { GateRun, RunRewards } from './dungeon.ts';
import { mergeRewards } from './dungeon.ts';
import type { EquipSlot, Inventory } from './items.ts';
import { addItem, countOf, createInventory, fitsSlot, removeItem } from './items.ts';
import { canEquip, createHunter, currentDerived, grantExp } from './hunter.ts';
import { registry } from './registry.ts';
import type { RngState } from './rng.ts';
import { createRng, int } from './rng.ts';
import { w } from './korean.ts';

export const SAVE_VERSION = 2;

export interface GameState {
  version: number;
  /** 세이브 고유 시드 — 모든 무작위는 여기서 파생된다 */
  seed: string;
  rng: RngState;
  createdAt: number;
  updatedAt: number;

  hunter: Hunter;
  inventory: Inventory;
  gold: number;
  /** 각성석 — 상위 콘텐츠 해금에 쓰는 재화 */
  essence: number;

  /** 게이트 ID → 클리어 횟수 */
  clearedGates: Record<string, number>;
  run: GateRun | null;

  /** 스토리/업적 플래그 */
  flags: Record<string, number | boolean | string>;
  /** 최근 알림 로그 (최대 200줄) */
  log: string[];
  stats: {
    battlesWon: number;
    battlesLost: number;
    gatesCleared: number;
    monstersSlain: number;
    deepestFloor: number;
  };
}

export interface NewGameParams {
  hunterName: string;
  classId: string;
  seed?: string;
}

export function createGame(params: NewGameParams): GameState {
  const seed = params.seed ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  const now = Date.now();
  const state: GameState = {
    version: SAVE_VERSION,
    seed,
    rng: createRng(seed),
    createdAt: now,
    updatedAt: now,
    hunter: createHunter({ id: 'player', name: params.hunterName, classId: params.classId }),
    inventory: createInventory(40),
    gold: 200,
    essence: 0,
    clearedGates: {},
    run: null,
    flags: {},
    log: [],
    stats: {
      battlesWon: 0,
      battlesLost: 0,
      gatesCleared: 0,
      monstersSlain: 0,
      deepestFloor: 0,
    },
  };

  // 시작 지급품
  give(state, 'potion_small', 3);
  give(state, 'mana_small', 2);
  note(state, `${state.hunter.name} — 각성 판정 완료. E급 헌터로 등록되었습니다.`);
  return state;
}

export function note(state: GameState, message: string): void {
  state.log.push(message);
  if (state.log.length > 200) state.log.splice(0, state.log.length - 200);
  state.updatedAt = Date.now();
}

// ---------------------------------------------------------------------------
// 인벤토리
// ---------------------------------------------------------------------------

/** 아이템 지급. 칸이 모자라면 넘친 수량을 돌려준다. */
export function give(state: GameState, itemId: string, count = 1): number {
  const def = registry.items.get(itemId);
  if (!def) return count;
  const { overflow } = addItem(state.inventory, def, count);
  if (overflow > 0) note(state, `가방이 가득 차 ${def.name} ${overflow}개를 놓쳤다`);
  return overflow;
}

export function take(state: GameState, itemId: string, count = 1): boolean {
  return removeItem(state.inventory, itemId, count);
}

export function have(state: GameState, itemId: string): number {
  return countOf(state.inventory, itemId);
}

/** 장비 착용. 기존 장비는 인벤토리로 돌아간다. */
export function equip(state: GameState, itemId: string, slot: EquipSlot): boolean {
  const def = registry.items.get(itemId);
  if (!def || !fitsSlot(def, slot)) return false;
  if (!canEquip(state.hunter, def).ok) return false;
  if (have(state, itemId) < 1) return false;

  const previous = state.hunter.equipment[slot];
  if (!take(state, itemId, 1)) return false;
  state.hunter.equipment[slot] = itemId;
  if (previous) give(state, previous, 1);

  clampResources(state);
  note(state, `${w(def.name, '을/를')} 장착했다`);
  return true;
}

export function unequip(state: GameState, slot: EquipSlot): boolean {
  const itemId = state.hunter.equipment[slot];
  if (!itemId) return false;
  state.hunter.equipment[slot] = null;
  give(state, itemId, 1);
  clampResources(state);
  return true;
}

/** 최대치가 줄었을 때 현재 체력/마나를 범위 안으로 되돌린다. */
export function clampResources(state: GameState): void {
  const derived = currentDerived(state.hunter);
  state.hunter.hp = Math.min(state.hunter.hp, derived.maxHp);
  state.hunter.mp = Math.min(state.hunter.mp, derived.maxMp);
}

/** 던전 밖에서 소모품 사용 */
export function useItemOutOfCombat(state: GameState, itemId: string): boolean {
  const def = registry.items.get(itemId);
  if (!def?.use || def.use.battleOnly) return false;
  if (have(state, itemId) < 1) return false;

  const derived = currentDerived(state.hunter);
  const hpAmount = (def.use.healHp ?? 0) + Math.round(derived.maxHp * (def.use.healHpRatio ?? 0));
  const mpAmount = (def.use.healMp ?? 0) + Math.round(derived.maxMp * (def.use.healMpRatio ?? 0));
  if (hpAmount <= 0 && mpAmount <= 0) return false;

  state.hunter.hp = Math.min(derived.maxHp, state.hunter.hp + hpAmount);
  state.hunter.mp = Math.min(derived.maxMp, state.hunter.mp + mpAmount);
  if (def.use.consumed !== false) take(state, itemId, 1);
  note(state, `${def.name} 사용 — 체력 +${hpAmount}, 마나 +${mpAmount}`);
  return true;
}

// ---------------------------------------------------------------------------
// 게이트 공략
// ---------------------------------------------------------------------------

export function enterGate(state: GameState, gateId: string): { ok: boolean; reason?: string } {
  if (state.run && !isRunOver(state.run)) {
    return { ok: false, reason: '이미 공략 중인 게이트가 있습니다' };
  }
  const gate = registry.gates.get(gateId);
  if (!gate) return { ok: false, reason: '존재하지 않는 게이트' };

  const check = canEnterGate(gate, state.hunter.level, state.clearedGates);
  if (!check.ok) return check;

  state.run = startRun(gate);
  note(state, `${gate.name}에 진입했다`);
  return { ok: true };
}

/** 다음 층으로 내려간다. 전투가 시작되고, 적 선공이면 즉시 처리된다. */
export function descendFloor(state: GameState, options: StepOptions = {}): boolean {
  const run = state.run;
  if (!run) return false;
  if (run.phase !== 'briefing' && run.phase !== 'floorCleared' && run.phase !== 'rest') return false;

  const gate = registry.gates.require(run.gateId);
  const party = [toCombatant(state.hunter, { instanceId: 'player', keepResources: true })];
  descend(run, gate, party, state.rng);
  if (run.combat) advance(run.combat);
  syncParty(state, run.combat);
  if (!options.deferSettle) afterCombatStep(state);
  state.stats.deepestFloor = Math.max(state.stats.deepestFloor, run.floor);
  return true;
}

/** 휴식 지점에서 회복한다. */
export function restAtCamp(state: GameState): boolean {
  const run = state.run;
  if (run?.phase !== 'rest') return false;
  const derived = currentDerived(state.hunter);
  const hp = Math.round(derived.maxHp * REST_RECOVERY.hp);
  const mp = Math.round(derived.maxMp * REST_RECOVERY.mp);
  state.hunter.hp = Math.min(derived.maxHp, state.hunter.hp + hp);
  state.hunter.mp = Math.min(derived.maxMp, state.hunter.mp + mp);
  run.phase = 'floorCleared';
  run.journal.push(`휴식 — 체력 +${hp}, 마나 +${mp}`);
  note(state, `안전 구역에서 숨을 돌렸다 (체력 +${hp}, 마나 +${mp})`);
  return true;
}

/** 전투 중 플레이어 행동 */
export interface StepOptions {
  /**
   * 전투 종료 처리(보상 정산, 공략 종료)를 미룬다.
   *
   * 엔진은 명령 하나로 전투를 끝내버리므로, 그 자리에서 정산까지 하면
   * 화면은 마지막 일격을 보여줄 틈이 없다. 연출이 있는 UI는 이걸 켜고,
   * 재생이 끝난 뒤 settleCombat()을 부른다.
   */
  deferSettle?: boolean;
}

export function act(
  state: GameState,
  command: CombatCommand,
  options: StepOptions = {},
): boolean {
  const run = state.run;
  const combat = run?.combat;
  if (!run || !combat || combat.phase !== 'awaitingInput') return false;

  // 아이템 사용은 인벤토리에서도 차감한다
  if (command.type === 'item' && command.itemId) {
    if (have(state, command.itemId) < 1) return false;
    const def = registry.items.get(command.itemId);
    if (def?.use?.consumed !== false) take(state, command.itemId, 1);
  }

  submitCommand(combat, command);
  syncParty(state, combat);
  if (!options.deferSettle) afterCombatStep(state);
  return true;
}

/**
 * deferSettle로 미뤄둔 전투 종료 처리를 지금 끝낸다.
 * 끝낼 게 없으면 false.
 */
export function settleCombat(state: GameState): boolean {
  if (state.run?.combat?.phase !== 'ended') return false;
  afterCombatStep(state);
  return true;
}

function syncParty(state: GameState, combat: CombatState | null): void {
  if (!combat) return;
  const player = combat.combatants.find((c) => c.id === 'player');
  if (player) syncFromCombatant(state.hunter, player);
}

/** 전투가 끝났으면 보상/진행 상태를 정리한다. */
function afterCombatStep(state: GameState): void {
  const run = state.run;
  if (!run?.combat) return;
  if (run.combat.phase !== 'ended') return;

  const gate = registry.gates.require(run.gateId);
  const slain = run.combat.combatants.filter((c) => c.side === 'enemy' && c.down).length;
  const outcome = run.combat.outcome;

  resolveCombatEnd(run, gate, state.rng);

  if (outcome === 'victory') {
    state.stats.battlesWon += 1;
    state.stats.monstersSlain += slain;
  } else if (outcome === 'defeat') {
    state.stats.battlesLost += 1;
  }

  if (run.phase === 'cleared') {
    const first = !state.clearedGates[run.gateId];
    const clear = rollClearRewards(gate, state.rng);
    if (first) mergeRewards(run.pending, clear);
    state.clearedGates[run.gateId] = (state.clearedGates[run.gateId] ?? 0) + 1;
    state.stats.gatesCleared += 1;
    payout(state, run.pending, `${gate.name} 공략 완료`);
    if (first) note(state, `${gate.name} 최초 공략 보상을 받았다`);
    state.run = null;
  } else if (run.phase === 'failed') {
    // 전멸 — 보상의 일부만 건진다
    const salvage: RunRewards = {
      exp: Math.floor(run.pending.exp * 0.3),
      gold: Math.floor(run.pending.gold * 0.2),
      items: {},
    };
    payout(state, salvage, `${gate.name} 공략 실패 — 구조대에 의해 후송됐다`);
    reviveHunter(state);
    state.run = null;
  } else if (run.phase === 'escaped') {
    const salvage: RunRewards = {
      exp: Math.floor(run.pending.exp * 0.6),
      gold: Math.floor(run.pending.gold * 0.6),
      items: run.pending.items,
    };
    payout(state, salvage, `${gate.name}에서 이탈했다`);
    state.run = null;
  }
}

function payout(state: GameState, rewards: RunRewards, headline: string): void {
  state.gold += rewards.gold;
  for (const [itemId, count] of Object.entries(rewards.items)) give(state, itemId, count);
  const result = grantExp(state.hunter, rewards.exp);
  note(state, `${headline} — 경험치 +${rewards.exp}, 골드 +${rewards.gold}`);
  if (result.levelsGained > 0) {
    note(
      state,
      `레벨 업! Lv.${result.newLevel} (스탯 포인트 +${result.statPoints}, 스킬 포인트 +${result.skillPoints})`,
    );
  }
}

/** 전멸 후 부활 — 체력 30%로 복귀 */
function reviveHunter(state: GameState): void {
  const derived = currentDerived(state.hunter);
  state.hunter.hp = Math.max(1, Math.round(derived.maxHp * 0.3));
  state.hunter.mp = Math.round(derived.maxMp * 0.3);
}

export function isRunOver(run: GateRun): boolean {
  return run.phase === 'cleared' || run.phase === 'failed' || run.phase === 'escaped';
}

/** 공략을 포기하고 밖으로 나간다 (전투 중에는 불가) */
export function abandonRun(state: GameState): boolean {
  const run = state.run;
  if (!run || run.phase === 'combat') return false;
  const gate = registry.gates.get(run.gateId);
  const salvage: RunRewards = {
    exp: Math.floor(run.pending.exp * 0.6),
    gold: Math.floor(run.pending.gold * 0.6),
    items: run.pending.items,
  };
  payout(state, salvage, `${gate?.name ?? '게이트'}에서 철수했다`);
  state.run = null;
  return true;
}

// ---------------------------------------------------------------------------
// 거점
// ---------------------------------------------------------------------------

/** 협회 의무실 — 골드를 내고 완전 회복 */
export function healAtBase(state: GameState): boolean {
  const derived = currentDerived(state.hunter);
  const missing = derived.maxHp - state.hunter.hp + (derived.maxMp - state.hunter.mp);
  if (missing <= 0) return false;
  const cost = Math.max(10, Math.round(missing * 0.6));
  if (state.gold < cost) {
    note(state, `치료비 ${cost} 골드가 부족하다`);
    return false;
  }
  state.gold -= cost;
  state.hunter.hp = derived.maxHp;
  state.hunter.mp = derived.maxMp;
  note(state, `의무실에서 치료받았다 (-${cost} 골드)`);
  return true;
}

/** 상점에서 구매 */
export function buy(state: GameState, itemId: string, count = 1): boolean {
  const def = registry.items.get(itemId);
  if (!def) return false;
  const cost = def.value * count;
  if (state.gold < cost) return false;
  state.gold -= cost;
  give(state, itemId, count);
  note(state, `${def.name} ${count}개 구매 (-${cost} 골드)`);
  return true;
}

/** 상점에 판매 — 구매가의 40% */
export function sell(state: GameState, itemId: string, count = 1): boolean {
  const def = registry.items.get(itemId);
  if (!def || have(state, itemId) < count) return false;
  if (!take(state, itemId, count)) return false;
  const gain = Math.max(1, Math.round(def.value * 0.4)) * count;
  state.gold += gain;
  note(state, `${def.name} ${count}개 판매 (+${gain} 골드)`);
  return true;
}

/** 세이브에 넣기 전 파생 상태를 정리한다. */
export function touch(state: GameState): GameState {
  state.updatedAt = Date.now();
  return state;
}

/** 전투 난수를 위한 새 시드 */
export function nextSeed(state: GameState): number {
  return int(state.rng, 0, 2 ** 31 - 1);
}
