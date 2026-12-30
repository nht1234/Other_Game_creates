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
  REST_RECOVERY,
  resolveCombatEnd,
  rollClearRewards,
  startRun,
} from './dungeon.ts';
import type { GateRun, PathSense, RunRewards } from './dungeon.ts';
import { isCombatNode, mergeRewards, rollPaths, searchFloor, takePath } from './dungeon.ts';
import type { EquipSlot, Inventory, ItemDef } from './items.ts';
import { SLOT_LABEL, addItem, countOf, createInventory, fitsSlot, removeItem, resolveAppraisal } from './items.ts';
import { baseStatsOf, canEquip, canRankUp, createHunter, currentDerived, grantExp, hasSkill, rankUp } from './hunter.ts';
import { advanceQuest, createQuestState, describeGoal, progressOf, rollVisit } from './quests.ts';
import type { QuestState } from './quests.ts';
import { RANDOM_SLOTS, createShopState, fixedShopOpenFor, rollRandomShop } from './shop.ts';
import type { ShopState } from './shop.ts';
import { registry } from './registry.ts';
import type { RngState } from './rng.ts';
import type { Rank } from './types.ts';
import { RANK_ORDER } from './types.ts';
import { createRng, int } from './rng.ts';
import { BALANCE } from './formulas.ts';
import { w } from './korean.ts';
import { chapterUnlocked, storyFlag, unreadChapters } from './story.ts';
import type { StoryChapter } from './story.ts';
import type { ChatThread } from './chat.ts';
import { CHAT_LOG_MAX, greetingFor, newsSince, snapshotOf } from './chat.ts';

export const SAVE_VERSION = 7;

/**
 * 경험치 급증 게이트 — '과포화'.
 *
 * D급 이상 게이트 중 몇 개가 마력으로 과포화되어 경험치가 크게 늘어난다.
 * 공략을 마치거나 게이트가 닫히면(실패/철수) 다시 뽑는다.
 * 어디가 터질지는 세이브 시드에 달려 있으므로, 같은 세이브에서는 재현된다.
 */
export const SURGE_MULT = 2.6;
export const SURGE_COUNT = 2;
const SURGE_MIN_RANK: Rank = 'D';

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
  /** 협회 의뢰 — 직원이 들고 온 의뢰와 진행 중인 의뢰 */
  quests: QuestState;
  /** 협회 매점 — 지금 나와 있는 랜덤 매물 */
  shop: ShopState;

  /** 게이트 ID → 클리어 횟수 */
  clearedGates: Record<string, number>;
  run: GateRun | null;
  /** 지금 경험치가 과포화된 게이트 ID들 */
  surgeGates: string[];

  /** 스토리/업적 플래그 */
  flags: Record<string, number | boolean | string>;
  /** 인물 ID → 대화 기록 */
  chats: Record<string, ChatThread>;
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
    quests: createQuestState(),
    shop: createShopState(),
    clearedGates: {},
    run: null,
    surgeGates: [],
    flags: {},
    chats: {},
    log: [],
    stats: {
      battlesWon: 0,
      battlesLost: 0,
      gatesCleared: 0,
      monstersSlain: 0,
      deepestFloor: 0,
    },
  };

  rollSurgeGates(state);
  refreshShop(state);

  // 시작 지급품
  for (const [itemId, count] of Object.entries(BALANCE.startKit)) give(state, itemId, count);
  note(state, `${state.hunter.name} — 각성 판정 완료. E급 헌터로 등록되었습니다.`);
  announceStory(state, new Set());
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

/** 과포화 게이트를 다시 뽑는다. D급 이상에서만 일어난다. */
export function rollSurgeGates(state: GameState): void {
  const pool = registry.gates
    .all()
    .filter((g) => RANK_ORDER[g.rank] >= RANK_ORDER[SURGE_MIN_RANK])
    .map((g) => g.id);
  if (pool.length === 0) {
    state.surgeGates = [];
    return;
  }
  const picked: string[] = [];
  const bag = [...pool];
  for (let i = 0; i < SURGE_COUNT && bag.length > 0; i += 1) {
    const [id] = bag.splice(int(state.rng, 0, bag.length - 1), 1);
    if (id) picked.push(id);
  }
  state.surgeGates = picked;
}

/** 이 게이트의 경험치 배율. 과포화 상태면 SURGE_MULT. */
export function expMultOf(state: GameState, gateId: string): number {
  return state.surgeGates.includes(gateId) ? SURGE_MULT : 1;
}

export function enterGate(state: GameState, gateId: string): { ok: boolean; reason?: string } {
  if (state.run && !isRunOver(state.run)) {
    return { ok: false, reason: '이미 공략 중인 게이트가 있습니다' };
  }
  const gate = registry.gates.get(gateId);
  if (!gate) return { ok: false, reason: '존재하지 않는 게이트' };

  const check = canEnterGate(gate, state.hunter.level, state.clearedGates);
  if (!check.ok) return check;

  state.run = startRun(gate, state.rng, senseOf(state));
  state.run.expMult = expMultOf(state, gateId);
  if (state.run.expMult !== 1) {
    note(state, `${gate.name} — 마력 과포화 확인. 경험치가 크게 늘어난다`);
  }
  note(state, `${gate.name}에 진입했다`);
  return { ok: true };
}

/** 다음 층으로 내려간다. 전투가 시작되고, 적 선공이면 즉시 처리된다. */
/**
 * 헌터가 갈림길에서 읽어낼 수 있는 정보량.
 *
 * 감각(PER)이 기본이고, 탐지·추적 계열 스킬을 배웠으면 더 보인다.
 * 스킬은 utility 필드로 표시한다 — 전투에는 쓰이지 않는 쪽 능력이다.
 */
export function senseOf(state: GameState): PathSense {
  const sense: PathSense = { perception: baseStatsOf(state.hunter).per };
  for (const id of state.hunter.learnedSkills) {
    const utility = registry.skills.get(id)?.utility;
    if (utility === 'detect') sense.detect = true;
    if (utility === 'track') sense.track = true;
  }
  return sense;
}

/** 갈림길 하나를 골라 들어간다. */
export function choosePath(
  state: GameState,
  index: number,
  options: StepOptions = {},
): boolean {
  const run = state.run;
  if (!run) return false;
  if (run.phase !== 'briefing' && run.phase !== 'floorCleared') return false;
  if (!run.choices[index]) return false;

  const gate = registry.gates.require(run.gateId);
  const party = [toCombatant(state.hunter, { instanceId: 'player', keepResources: true })];
  takePath(run, gate, party, state.rng, index);
  if (run.combat) advance(run.combat);
  syncParty(state, run.combat);
  if (!options.deferSettle) afterCombatStep(state);
  state.stats.deepestFloor = Math.max(state.stats.deepestFloor, run.floor);
  return true;
}

/** 예전 외길 동작 — 전투 길을 자동으로 고른다. 시뮬레이터와 테스트가 쓴다. */
export function descendFloor(state: GameState, options: StepOptions = {}): boolean {
  const run = state.run;
  if (!run) return false;
  if (run.phase !== 'briefing' && run.phase !== 'floorCleared' && run.phase !== 'rest') return false;
  if (run.phase === 'rest') restAtCamp(state);

  // 평범한 전투 → 보스 → 그 외 전투 순. 정예를 덜컥 집지 않게 한다.
  let index = run.choices.findIndex((c) => c.kind === 'combat');
  if (index < 0) index = run.choices.findIndex((c) => c.kind === 'boss');
  if (index < 0) index = run.choices.findIndex((c) => isCombatNode(c.kind));
  return choosePath(state, index >= 0 ? index : 0, options);
}

/** 층을 수색한다. 층마다 한 번. */
export function searchCurrentFloor(state: GameState): boolean {
  const run = state.run;
  if (!run || run.phase !== 'floorCleared' || run.searched) return false;
  const gate = registry.gates.require(run.gateId);
  const event = searchFloor(run, gate, state.rng, senseOf(state));
  if (!event) return false;
  if (event.gained) {
    for (const [id, count] of Object.entries(event.gained.items)) {
      note(state, `${registry.items.get(id)?.name ?? id} ×${count} 회수`);
    }
  }
  return true;
}

/** 전투가 아닌 장소의 결과를 확인하고 다음 갈림길로 넘어간다. */
export function acknowledgeEvent(state: GameState): boolean {
  const run = state.run;
  if (!run) return false;
  if (run.phase === 'floorCleared' && run.event) {
    run.event = null;
    return true;
  }
  if (run.phase !== 'event') return false;
  const gate = registry.gates.require(run.gateId);
  run.event = null;
  run.phase = 'floorCleared';
  run.searched = true; // 전투가 없던 층은 수색할 것도 없다
  run.choices = rollPaths(gate, run, state.rng, senseOf(state));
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
  run.searched = true; // 안전 구역에는 뒤질 것이 없다
  run.choices = rollPaths(registry.gates.require(run.gateId), run, state.rng, senseOf(state));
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
  const fallen = run.combat.combatants.filter((c) => c.side === 'enemy' && c.down);
  const outcome = run.combat.outcome;

  resolveCombatEnd(run, gate, state.rng, senseOf(state));

  if (outcome === 'victory') {
    state.stats.battlesWon += 1;
    state.stats.monstersSlain += fallen.length;
    for (const c of fallen) {
      const family = registry.monsters.get(c.sourceId)?.family;
      if (family) advanceQuest(state.quests.active, { kind: 'slain', family });
    }
  } else if (outcome === 'defeat') {
    state.stats.battlesLost += 1;
  }

  if (run.phase === 'cleared') {
    const storyBefore = unreadIds(state);
    const first = !state.clearedGates[run.gateId];
    const clear = rollClearRewards(gate, state.rng);
    clear.exp = Math.round(clear.exp * (run.expMult ?? 1));
    if (first) mergeRewards(run.pending, clear);
    state.clearedGates[run.gateId] = (state.clearedGates[run.gateId] ?? 0) + 1;
    state.stats.gatesCleared += 1;
    advanceQuest(state.quests.active, { kind: 'clear', gateId: run.gateId });
    payout(state, run.pending, `${gate.name} 공략 완료`);
    if (first) note(state, `${gate.name} 최초 공략 보상을 받았다`);
    announceStory(state, storyBefore);
    state.run = null;
    rollSurgeGates(state);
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
    rollSurgeGates(state);
  } else if (run.phase === 'escaped') {
    const salvage: RunRewards = {
      exp: Math.floor(run.pending.exp * 0.6),
      gold: Math.floor(run.pending.gold * 0.6),
      items: run.pending.items,
    };
    payout(state, salvage, `${gate.name}에서 이탈했다`);
    state.run = null;
    rollSurgeGates(state);
  }

  if (run.phase === 'cleared' || run.phase === 'failed' || run.phase === 'escaped') {
    returnToHub(state);
  }
}

/**
 * 게이트에서 돌아왔다. 매점 매물을 갈아 끼우고, 협회 직원이 찾아올 수 있다.
 * 들고 있는 의뢰가 있거나 답하지 않은 의뢰가 있으면 찾아오지 않는다.
 */
function returnToHub(state: GameState): void {
  refreshShop(state);
  const offer = rollVisit(state.rng, state.hunter, state.quests);
  if (offer) {
    state.quests.offer = offer;
    note(state, '협회 직원이 찾아왔다 — 의뢰를 들고 왔다');
  }
}

function refreshShop(state: GameState): void {
  state.shop.random = rollRandomShop(state.rng, state.hunter, RANDOM_SLOTS);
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
  rollSurgeGates(state);
  returnToHub(state);
  return true;
}

// ---------------------------------------------------------------------------
// 거점
// ---------------------------------------------------------------------------

/** 협회 의무실 — 골드를 내고 완전 회복 */
/**
 * 의무실 요금표 — 등급별 기본료 + 회복 1포인트당 단가.
 *
 * 예전엔 등급과 무관하게 부족분 × 0.6 이었다. 그런데 최대 체력은 레벨을 따라
 * 쭉쭉 오르는데 저급 몬스터가 주는 골드는 그대로라, 신입일수록 치료 한 번에
 * 하루 벌이가 날아갔다. 회복할 돈이 없어서 포션도 못 사는 악순환.
 *
 * 그래서 단가를 등급에 묶었다. 낮은 등급에서는 거의 공짜에 가깝고,
 * 고등급으로 갈수록 비싸지지만 그때는 버는 돈도 자릿수가 다르다.
 */
export const HEAL_FEE: Record<Rank, { base: number; perPoint: number }> = {
  F: { base: 0, perPoint: 0.04 },
  E: { base: 4, perPoint: 0.08 },
  D: { base: 15, perPoint: 0.12 },
  C: { base: 45, perPoint: 0.16 },
  B: { base: 110, perPoint: 0.2 },
  A: { base: 240, perPoint: 0.24 },
  S: { base: 500, perPoint: 0.28 },
  SS: { base: 900, perPoint: 0.32 },
};

/** 지금 의무실에서 완전 회복하는 데 드는 돈. 회복할 게 없으면 0. */
export function healCost(state: GameState): number {
  const derived = currentDerived(state.hunter);
  const missing =
    Math.max(0, derived.maxHp - state.hunter.hp) + Math.max(0, derived.maxMp - state.hunter.mp);
  if (missing <= 0) return 0;
  const fee = HEAL_FEE[state.hunter.rank];
  return Math.max(1, Math.round(fee.base + missing * fee.perPoint));
}

export function healAtBase(state: GameState): boolean {
  const cost = healCost(state);
  if (cost <= 0) return false;
  if (state.gold < cost) {
    note(state, `치료비 ${cost} 골드가 부족하다`);
    return false;
  }
  const derived = currentDerived(state.hunter);
  state.gold -= cost;
  state.hunter.hp = derived.maxHp;
  state.hunter.mp = derived.maxMp;
  note(state, `의무실에서 치료받았다 (-${cost} 골드)`);
  return true;
}

/**
 * 매점에서 살 때의 값. 장비는 등급별 배율(BALANCE.shopMarkup)이 붙는다.
 * 소모품과 재료는 값 그대로다. 팔 때는 sellPrice 가 따로 정한다.
 */
export function buyPrice(def: ItemDef): number {
  const markup = def.kind === 'equipment' ? BALANCE.shopMarkup[def.rank] : 1;
  return Math.round(def.value * markup);
}

/** 매점에서 등급·레벨 매물을 산다. 아직 안 열린 것은 살 수 없다. */
export function buy(state: GameState, itemId: string, count = 1): boolean {
  const def = registry.items.get(itemId);
  if (!def) return false;
  if (!fixedShopOpenFor(state.hunter, itemId)) return false;
  const cost = buyPrice(def) * count;
  if (state.gold < cost) return false;
  state.gold -= cost;
  give(state, itemId, count);
  note(state, `${def.name} ${count}개 구매 (-${cost} 골드)`);
  return true;
}

/**
 * 팔 때 받는 값. 감정된 장비는 구매가의 40%, 미감정 장비는 헐값(20%)이다.
 * 정체를 모르는 물건을 제값에 넘길 사람은 없다.
 */
export function sellPrice(def: ItemDef): number {
  const rate = def.unidentified ? 0.2 : 0.4;
  return Math.max(1, Math.round(def.value * rate));
}

/** 상점에 판매 */
export function sell(state: GameState, itemId: string, count = 1): boolean {
  const def = registry.items.get(itemId);
  if (!def || have(state, itemId) < count) return false;
  if (!take(state, itemId, count)) return false;
  const gain = sellPrice(def) * count;
  state.gold += gain;
  note(state, `${def.name} ${count}개 판매 (+${gain} 골드)`);
  return true;
}

/** 랜덤 매물을 산다. index 는 화면에 보이는 순서다. 산 매물은 목록에서 빠진다. */
export function buyRandom(state: GameState, index: number): boolean {
  const itemId = state.shop.random[index];
  const def = itemId ? registry.items.get(itemId) : undefined;
  if (!def) return false;
  const price = buyPrice(def);
  if (state.gold < price) return false;
  state.gold -= price;
  state.shop.random.splice(index, 1);
  give(state, def.id, 1);
  note(state, `${def.name} 구매 (-${price} 골드)`);
  return true;
}

// ---------------------------------------------------------------------------
// 협회 의뢰
// ---------------------------------------------------------------------------

/** 찾아온 직원의 의뢰를 받는다. 진행 중인 의뢰가 있으면 받을 수 없다. */
export function acceptQuest(state: GameState): boolean {
  const id = state.quests.offer;
  const def = id ? registry.quests.get(id) : undefined;
  if (!id || !def || state.quests.active) return false;
  state.quests.offer = null;
  state.quests.active = { id, progress: 0 };
  note(state, `의뢰 수락 — ${def.title}: ${describeGoal(def.goal)}`);
  return true;
}

/** 찾아온 직원의 의뢰를 거절한다. 불이익은 없다. */
export function declineQuest(state: GameState): boolean {
  const id = state.quests.offer;
  if (!id) return false;
  const def = registry.quests.get(id);
  state.quests.offer = null;
  note(state, `의뢰를 거절했다${def ? ` — ${def.title}` : ''}`);
  return true;
}

/** 끝난 의뢰의 보상을 받는다. 납품 의뢰는 이때 물건을 거둬 간다. */
export function claimQuest(state: GameState): boolean {
  const active = state.quests.active;
  const def = active ? registry.quests.get(active.id) : undefined;
  if (!active || !def) return false;
  const progress = progressOf(def, active, state.hunter, (id) => have(state, id));
  if (!progress.ready) return false;
  if (def.goal.kind === 'collect') take(state, def.goal.itemId, def.goal.count);
  state.quests.active = null;
  if (!state.quests.done.includes(def.id)) state.quests.done.push(def.id);
  payout(
    state,
    { exp: def.reward.exp ?? 0, gold: def.reward.gold, items: def.reward.items ?? {} },
    `${def.title} 의뢰 완료`,
  );
  return true;
}

// ---------------------------------------------------------------------------
// 미감정 장비
// ---------------------------------------------------------------------------

/** 감정 스킬을 배웠는지. 미감정 장비의 정체를 읽을 수 있는 유일한 길이다. */
export function canAppraise(state: GameState): boolean {
  return hasSkill(state.hunter, 'appraise');
}

/**
 * 미감정 장비 하나의 정체를 읽는다. 후보 중 하나로 바뀐다.
 * 감정은 되돌릴 수 없고, 같은 세이브 시드에서는 같은 결과가 나온다.
 */
export function appraise(state: GameState, itemId: string): boolean {
  const def = registry.items.get(itemId);
  if (!def?.unidentified || !canAppraise(state)) return false;
  if (have(state, itemId) < 1) return false;

  const resultId = resolveAppraisal(def.unidentified, state.rng);
  const result = registry.items.require(resultId);
  take(state, itemId, 1);
  give(state, resultId, 1);
  note(state, `${def.name} 감정 결과: ${result.name}`);
  return true;
}

// ---------------------------------------------------------------------------
// 장비 슬롯 강화 — 골드와 마석을 쓰는 곳
// ---------------------------------------------------------------------------

/** 다음 단계 강화 비용. 최대 단계면 null. */
export function slotEnhanceCost(
  state: GameState,
  slot: EquipSlot,
): { gold: number; coreId: string; count: number } | null {
  const level = state.hunter.slotLevels?.[slot] ?? 0;
  return BALANCE.slotEnhance.costs[level] ?? null;
}

export function canEnhanceSlot(state: GameState, slot: EquipSlot): { ok: boolean; reason?: string } {
  const cost = slotEnhanceCost(state, slot);
  if (!cost) return { ok: false, reason: '최대 강화' };
  if (state.gold < cost.gold) return { ok: false, reason: `골드 ${cost.gold.toLocaleString()} 필요` };
  if (have(state, cost.coreId) < cost.count) {
    const name = registry.items.get(cost.coreId)?.name ?? cost.coreId;
    return { ok: false, reason: `${name} ${cost.count}개 필요` };
  }
  return { ok: true };
}

/**
 * 슬롯 강화. 골드와 마석을 내고 한 단계 올린다. 실패는 없다.
 * 강화는 자리에 붙으므로, 나중에 더 좋은 장비로 바꿔도 그대로 남는다.
 */
export function enhanceSlot(state: GameState, slot: EquipSlot): boolean {
  const cost = slotEnhanceCost(state, slot);
  if (!cost || !canEnhanceSlot(state, slot).ok) return false;
  state.gold -= cost.gold;
  take(state, cost.coreId, cost.count);
  state.hunter.slotLevels ??= { weapon: 0, armor: 0, accessory1: 0, accessory2: 0 };
  state.hunter.slotLevels[slot] = (state.hunter.slotLevels[slot] ?? 0) + 1;
  clampResources(state);
  note(state, `${SLOT_LABEL[slot]} 슬롯 강화 +${state.hunter.slotLevels[slot]} (-${cost.gold.toLocaleString()} 골드)`);
  return true;
}

/** 세이브에 넣기 전 파생 상태를 정리한다. */
// ---------------------------------------------------------------------------
// 등급 재평가와 직업별 서사
// ---------------------------------------------------------------------------

/**
 * 협회 재평가. 조건을 채웠으면 등급을 올리고, 그 등급의 서사가 열린다.
 * 화면은 hunter.rankUp 을 직접 부르지 말고 이걸 부른다.
 */
export function reevaluate(state: GameState): Rank | null {
  if (!canRankUp(state.hunter).ok) return null;
  const before = unreadIds(state);
  const rank = rankUp(state.hunter);
  if (!rank) return null;
  clampResources(state);
  note(state, `협회 재평가 통과 — ${rank}급 헌터로 등록되었다 (스탯 포인트 +10, 스킬 포인트 +2)`);
  announceStory(state, before);
  return rank;
}

/** 열렸지만 아직 읽지 않은 장 */
export function pendingStory(state: GameState): StoryChapter[] {
  return unreadChapters(state);
}

// ---------------------------------------------------------------------------
// 인물과의 대화 — 기록만 여기서. AI 호출은 화면(ui/ai.ts)의 일이다.
// ---------------------------------------------------------------------------

/**
 * 대화창을 연다. 처음이면 첫마디를 남기고, 아니면 지난 대화 뒤로 있었던 일을 한 줄로 남긴다.
 * 돌려주는 값: 새로 생긴 소식 (없으면 빈 배열). 소식이 있으면 화면이 인물의 반응을 받아 온다.
 */
export function chatOpen(state: GameState, charId: string): string[] {
  const def = registry.characters.get(charId);
  if (!def) return [];
  const thread = state.chats[charId];
  if (!thread) {
    state.chats[charId] = {
      log: [{ from: 'char', text: greetingFor(def, state), at: Date.now() }],
      seen: snapshotOf(state),
    };
    return [];
  }
  const news = newsSince(state, thread.seen);
  thread.seen = snapshotOf(state);
  if (news.length > 0) chatPost(state, charId, 'news', news.join('\n'));
  return news;
}

/** 대화 한 줄을 남긴다 */
export function chatPost(state: GameState, charId: string, from: 'me' | 'char' | 'news', text: string): void {
  const body = text.trim();
  if (!body || !registry.characters.get(charId)) return;
  const thread = (state.chats[charId] ??= { log: [], seen: snapshotOf(state) });
  thread.log.push({ from, text: body.slice(0, 2000), at: Date.now() });
  if (thread.log.length > CHAT_LOG_MAX) thread.log.splice(0, thread.log.length - CHAT_LOG_MAX);
  state.updatedAt = Date.now();
}

/** 대화 기록을 지운다 (처음 만난 것처럼) */
export function chatReset(state: GameState, charId: string): void {
  delete state.chats[charId];
}

/** 장을 읽었다. 열리지 않은 장은 읽을 수 없다. */
export function readChapter(state: GameState, chapterId: string): boolean {
  const chapter = registry.stories.get(chapterId);
  if (!chapter || !chapterUnlocked(chapter, state)) return false;
  state.flags[storyFlag(chapter.id)] = true;
  state.updatedAt = Date.now();
  return true;
}

function unreadIds(state: GameState): Set<string> {
  return new Set(unreadChapters(state).map((c) => c.id));
}

/** 이번에 새로 열린 장을 알린다 */
function announceStory(state: GameState, before: Set<string>): void {
  for (const chapter of unreadChapters(state)) {
    if (!before.has(chapter.id)) note(state, `새로운 기록 — 『${chapter.title}』`);
  }
}

export function touch(state: GameState): GameState {
  state.updatedAt = Date.now();
  return state;
}

/** 전투 난수를 위한 새 시드 */
export function nextSeed(state: GameState): number {
  return int(state.rng, 0, 2 ** 31 - 1);
}
