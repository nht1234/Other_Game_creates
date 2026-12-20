/**
 * 턴제 전투 엔진.
 *
 * 행동 순서는 '행동 게이지' 방식이다. 매 틱마다 모든 생존자의 게이지가
 * speed만큼 차고, GAUGE_MAX를 넘긴 개체가 행동한다. 민첩이 높으면
 * 자연스럽게 턴을 더 자주 얻는다.
 *
 * 엔진은 Combatant만 알고 Hunter/Monster 원본은 모른다.
 * 모든 난수는 state.rng를 거치므로 같은 시드 + 같은 입력이면 결과가 같다.
 */

import type { Combatant } from './combatant.ts';
import {
  canAct,
  currentStats,
  dealDamage,
  heal as healCombatant,
  isAlive,
  maxMp,
  restoreMp,
  tickCooldowns,
} from './combatant.ts';
import type { ActiveEffect, EffectApplication } from './effects.ts';
import { applyEffect, tickDurations } from './effects.ts';
import { BALANCE, elementMultiplier, rollDamage, rollEffect, rollHit } from './formulas.ts';
import { registry } from './registry.ts';
import type { SkillDef } from './skills.ts';
import { BASIC_ATTACK, DEFEND } from './skills.ts';
import type { RngState } from './rng.ts';
import { chance, createRng, float, pick, shuffle } from './rng.ts';
import type { Element } from './types.ts';
import { josa, w } from './korean.ts';

export const GAUGE_MAX = 1000;
/** 무한 루프 방지용 상한 */
const MAX_TICKS = 100_000;

// ---------------------------------------------------------------------------
// 이벤트
// ---------------------------------------------------------------------------

export type CombatEvent =
  | { type: 'battle-start'; text: string }
  | { type: 'round'; round: number; text: string }
  | { type: 'turn-start'; actorId: string; text: string }
  | { type: 'skill'; actorId: string; skillId: string; text: string }
  | {
      type: 'damage';
      actorId: string;
      targetId: string;
      amount: number;
      crit: boolean;
      element: Element;
      text: string;
    }
  | { type: 'miss'; actorId: string; targetId: string; text: string }
  | { type: 'heal'; actorId: string; targetId: string; amount: number; text: string }
  | { type: 'mp'; actorId: string; amount: number; text: string }
  | { type: 'effect-applied'; targetId: string; effectId: string; text: string }
  | { type: 'effect-resisted'; targetId: string; effectId: string; text: string }
  | { type: 'effect-tick'; targetId: string; effectId: string; amount: number; text: string }
  | { type: 'effect-expired'; targetId: string; effectId: string; text: string }
  | { type: 'defend'; actorId: string; text: string }
  | { type: 'stunned'; actorId: string; text: string }
  | { type: 'down'; targetId: string; text: string }
  | { type: 'flee'; actorId: string; success: boolean; text: string }
  | { type: 'end'; outcome: CombatOutcome; text: string };

export type CombatOutcome = 'victory' | 'defeat' | 'fled';

export type CombatPhase = 'awaitingInput' | 'resolving' | 'ended';

export interface CombatState {
  rng: RngState;
  combatants: Combatant[];
  /**
   * 전투 시작 시점의 체력/마나.
   *
   * 엔진은 명령 하나로 여러 턴을 끝내므로, 화면이 과정을 되감아 보여주려면
   * 출발점이 필요하다. 전투 요약이나 리플레이에도 쓸 수 있다.
   */
  start: Record<string, { hp: number; mp: number }>;
  /** 지금 행동할 차례인 개체 */
  activeId: string | null;
  phase: CombatPhase;
  outcome: CombatOutcome | null;
  /** 누적 턴 수 */
  turn: number;
  /** 라운드 — 파티원 수 기준으로 환산한 대략적인 경과 */
  round: number;
  log: CombatEvent[];
  /** UI 연출용: 아직 재생하지 않은 이벤트의 시작 인덱스 */
  cursor: number;
}

export interface CombatCommand {
  type: 'skill' | 'item' | 'flee';
  skillId?: string;
  itemId?: string;
  targetId?: string;
}

// ---------------------------------------------------------------------------
// 생성
// ---------------------------------------------------------------------------

export function createCombat(
  party: Combatant[],
  enemies: Combatant[],
  seed: string | number,
): CombatState {
  const combatants = [...party, ...enemies];
  const state: CombatState = {
    rng: createRng(seed),
    combatants,
    start: Object.fromEntries(combatants.map((c) => [c.id, { hp: c.hp, mp: c.mp }])),
    activeId: null,
    phase: 'resolving',
    outcome: null,
    turn: 0,
    round: 1,
    log: [],
    cursor: 0,
  };
  // 초기 게이지를 조금 흩뿌려 선공 순서에 변화를 준다
  for (const c of state.combatants) {
    c.gauge = Math.floor(currentStats(c).derived.speed * float(state.rng, 0.5, 1.5));
  }
  push(state, {
    type: 'battle-start',
    text: `전투 시작 — ${enemies.map((e) => e.name).join(', ')}`,
  });
  return state;
}

export function find(state: CombatState, id: string | null | undefined): Combatant | undefined {
  if (!id) return undefined;
  return state.combatants.find((c) => c.id === id);
}

export function partyOf(state: CombatState): Combatant[] {
  return state.combatants.filter((c) => c.side === 'party');
}
export function enemiesOf(state: CombatState): Combatant[] {
  return state.combatants.filter((c) => c.side === 'enemy');
}
export function aliveParty(state: CombatState): Combatant[] {
  return partyOf(state).filter(isAlive);
}
export function aliveEnemies(state: CombatState): Combatant[] {
  return enemiesOf(state).filter(isAlive);
}

/** 아직 UI가 재생하지 않은 이벤트를 꺼낸다. */
export function drainEvents(state: CombatState): CombatEvent[] {
  const events = state.log.slice(state.cursor);
  state.cursor = state.log.length;
  return events;
}

function push(state: CombatState, event: CombatEvent): void {
  state.log.push(event);
}

// ---------------------------------------------------------------------------
// 진행
// ---------------------------------------------------------------------------

/**
 * 플레이어 입력이 필요한 시점이나 전투 종료까지 진행한다.
 * 적 턴은 내부에서 AI가 알아서 처리한다.
 */
export function advance(state: CombatState): CombatState {
  if (isEnded(state)) return state;

  let ticks = 0;
  while (!isEnded(state)) {
    if (checkEnd(state)) break;

    if (state.activeId === null) {
      const next = chargeUntilReady(state);
      if (!next) break;
      state.activeId = next.id;
      beginTurn(state, next);
      // 턴 시작 처리 중 사망했을 수 있다
      if (!isAlive(next)) {
        endTurn(state, next);
        continue;
      }
      if (!canAct(next)) {
        push(state, { type: 'stunned', actorId: next.id, text: `${w(next.name, '은/는')} 움직일 수 없다!` });
        endTurn(state, next);
        continue;
      }
    }

    const actor = find(state, state.activeId);
    if (!actor) {
      state.activeId = null;
      continue;
    }

    if (actor.side === 'party') {
      state.phase = 'awaitingInput';
      return state;
    }

    // 적 턴
    const command = decideAiCommand(state, actor);
    executeCommand(state, actor, command);
    endTurn(state, actor);

    if (++ticks > MAX_TICKS) {
      throw new Error('[combat] 진행이 끝나지 않습니다 (무한 루프 방지)');
    }
  }
  return state;
}

/** 플레이어 명령을 처리하고 다음 입력 시점까지 진행한다. */
export function submitCommand(state: CombatState, command: CombatCommand): CombatState {
  if (state.phase !== 'awaitingInput') return state;
  const actor = find(state, state.activeId);
  if (!actor || actor.side !== 'party') return state;

  state.phase = 'resolving';
  executeCommand(state, actor, command);
  endTurn(state, actor);
  return advance(state);
}

/** 지금 행동 가능한 플레이어 개체 (UI가 조작 대상을 알기 위해) */
export function activeCombatant(state: CombatState): Combatant | undefined {
  return find(state, state.activeId);
}

/**
 * 앞으로 행동할 순서를 미리 계산한다. 상태를 바꾸지 않는다.
 *
 * 행동 게이지 방식은 "누가 언제 움직이는지"가 눈에 보이지 않으면
 * 그냥 운에 맡기는 것처럼 느껴진다. UI가 순서를 보여주기 위한 함수다.
 *
 * 턴 중 속도가 바뀌는 효과까지는 반영하지 않는, 현재 시점 기준의 예측이다.
 */
export function previewTurnOrder(state: CombatState, count = 6): string[] {
  if (isEnded(state)) return [];

  const tracked = state.combatants
    .filter(isAlive)
    .map((c) => ({
      id: c.id,
      gauge: c.gauge,
      speed: Math.max(1, currentStats(c).derived.speed),
    }));
  if (tracked.length === 0) return [];

  // 이미 행동 차례인 개체가 있으면 그게 첫 순서다
  const order: string[] = [];
  if (state.activeId) {
    const active = tracked.find((t) => t.id === state.activeId);
    if (active) {
      order.push(active.id);
      active.gauge -= GAUGE_MAX;
    }
  }

  let guard = 0;
  while (order.length < count && guard++ < MAX_TICKS) {
    const ready = tracked.filter((t) => t.gauge >= GAUGE_MAX);
    if (ready.length > 0) {
      ready.sort((a, b) => b.gauge - a.gauge || b.speed - a.speed);
      const next = ready[0] as (typeof tracked)[number];
      order.push(next.id);
      next.gauge -= GAUGE_MAX;
      continue;
    }
    for (const t of tracked) t.gauge += t.speed;
  }
  return order;
}

function chargeUntilReady(state: CombatState): Combatant | undefined {
  let ticks = 0;
  while (ticks++ < MAX_TICKS) {
    const living = state.combatants.filter(isAlive);
    if (living.length === 0) return undefined;

    const ready = living.filter((c) => c.gauge >= GAUGE_MAX);
    if (ready.length > 0) {
      // 게이지가 가장 많이 찬 쪽 우선, 동률이면 속도순
      ready.sort((a, b) => {
        const diff = b.gauge - a.gauge;
        if (diff !== 0) return diff;
        return currentStats(b).derived.speed - currentStats(a).derived.speed;
      });
      return ready[0];
    }
    for (const c of living) {
      c.gauge += Math.max(1, currentStats(c).derived.speed);
    }
  }
  return undefined;
}

function beginTurn(state: CombatState, actor: Combatant): void {
  state.turn += 1;
  const partySize = Math.max(1, state.combatants.filter(isAlive).length);
  state.round = Math.floor(state.turn / partySize) + 1;
  actor.defending = false;
  tickCooldowns(actor);
  push(state, { type: 'turn-start', actorId: actor.id, text: `${actor.name}의 턴` });
  applyDotsAndHots(state, actor);
}

function endTurn(state: CombatState, actor: Combatant): void {
  const expired = tickDurations(actor.effects);
  for (const effect of expired) {
    const def = registry.effects.get(effect.defId);
    push(state, {
      type: 'effect-expired',
      targetId: actor.id,
      effectId: effect.defId,
      text: `${actor.name}의 '${def?.name ?? effect.defId}' 효과가 사라졌다`,
    });
  }
  actor.gauge -= GAUGE_MAX;
  state.activeId = null;
  checkEnd(state);
}

function applyDotsAndHots(state: CombatState, actor: Combatant): void {
  for (const effect of [...actor.effects]) {
    const def = registry.effects.get(effect.defId);
    if (!def?.tick) continue;
    const amount = effect.tickAmount ?? 0;
    if (amount <= 0) continue;

    if (def.tick.heal) {
      const healed = healCombatant(actor, amount);
      push(state, {
        type: 'effect-tick',
        targetId: actor.id,
        effectId: def.id,
        amount: healed,
        text: `${w(actor.name, '이/가')} '${def.name}'${josa(def.name, '으로/로')} ${healed} 회복했다`,
      });
    } else {
      const dealt = dealDamage(actor, amount * effect.stacks);
      push(state, {
        type: 'effect-tick',
        targetId: actor.id,
        effectId: def.id,
        amount: dealt,
        text: `${w(actor.name, '이/가')} '${def.name}'${josa(def.name, '으로/로')} ${dealt} 피해를 입었다`,
      });
      if (!isAlive(actor)) {
        push(state, { type: 'down', targetId: actor.id, text: `${w(actor.name, '이/가')} 쓰러졌다!` });
        return;
      }
    }
  }
}

function isEnded(state: CombatState): boolean {
  return state.phase === 'ended';
}

function checkEnd(state: CombatState): boolean {
  if (isEnded(state)) return true;
  if (aliveParty(state).length === 0) {
    finish(state, 'defeat');
    return true;
  }
  if (aliveEnemies(state).length === 0) {
    finish(state, 'victory');
    return true;
  }
  return false;
}

function finish(state: CombatState, outcome: CombatOutcome): void {
  state.phase = 'ended';
  state.outcome = outcome;
  state.activeId = null;
  const text =
    outcome === 'victory' ? '전투에서 승리했다!' : outcome === 'defeat' ? '쓰러졌다...' : '전투에서 이탈했다.';
  push(state, { type: 'end', outcome, text });
}

// ---------------------------------------------------------------------------
// 명령 처리
// ---------------------------------------------------------------------------

export function lookupSkill(id: string): SkillDef | undefined {
  if (id === BASIC_ATTACK.id) return BASIC_ATTACK;
  if (id === DEFEND.id) return DEFEND;
  return registry.skills.get(id);
}

/** 스킬 사용 가능 여부 */
export function canUseSkill(c: Combatant, skillId: string): { ok: boolean; reason?: string } {
  const skill = lookupSkill(skillId);
  if (!skill) return { ok: false, reason: '없는 스킬' };
  if (skill.type !== 'active') return { ok: false, reason: '패시브 스킬' };
  if (!c.skills.includes(skillId)) return { ok: false, reason: '장착하지 않은 스킬' };
  if (c.mp < skill.mpCost) return { ok: false, reason: '마나 부족' };
  if ((c.cooldowns[skillId] ?? 0) > 0) {
    return { ok: false, reason: `쿨타임 ${c.cooldowns[skillId]}턴` };
  }
  return { ok: true };
}

function executeCommand(state: CombatState, actor: Combatant, command: CombatCommand): void {
  switch (command.type) {
    case 'flee':
      tryFlee(state, actor);
      return;
    case 'item':
      useItem(state, actor, command.itemId, command.targetId);
      return;
    case 'skill': {
      const skillId = command.skillId ?? BASIC_ATTACK.id;
      const skill = lookupSkill(skillId);
      if (!skill || !canUseSkill(actor, skillId).ok) {
        // 쓸 수 없는 스킬이 들어오면 기본 공격으로 대체한다
        resolveSkill(state, actor, BASIC_ATTACK, command.targetId);
        return;
      }
      resolveSkill(state, actor, skill, command.targetId);
      return;
    }
  }
}

function tryFlee(state: CombatState, actor: Combatant): void {
  const ourSpeed = currentStats(actor).derived.speed;
  const theirSpeed =
    aliveEnemies(state).reduce((max, e) => Math.max(max, currentStats(e).derived.speed), 1);
  const p = Math.min(0.9, Math.max(0.15, 0.45 + (ourSpeed - theirSpeed) * 0.02));
  const success = chance(state.rng, p);
  push(state, {
    type: 'flee',
    actorId: actor.id,
    success,
    text: success ? `${w(actor.name, '이/가')} 이탈에 성공했다` : `${actor.name}의 이탈 실패!`,
  });
  if (success) finish(state, 'fled');
}

function useItem(
  state: CombatState,
  actor: Combatant,
  itemId: string | undefined,
  targetId: string | undefined,
): void {
  const def = registry.items.get(itemId);
  if (!def?.use) {
    push(state, { type: 'skill', actorId: actor.id, skillId: 'item', text: `${w(actor.name, '은/는')} 머뭇거렸다` });
    return;
  }
  const target = find(state, targetId) ?? actor;
  push(state, {
    type: 'skill',
    actorId: actor.id,
    skillId: def.id,
    text: `${w(actor.name, '이/가')} ${w(def.name, '을/를')} 사용했다`,
  });

  const { derived } = currentStats(target);
  const hpAmount = (def.use.healHp ?? 0) + Math.round(derived.maxHp * (def.use.healHpRatio ?? 0));
  if (hpAmount > 0) {
    const healed = healCombatant(target, hpAmount);
    push(state, {
      type: 'heal',
      actorId: actor.id,
      targetId: target.id,
      amount: healed,
      text: `${w(target.name, '이/가')} ${healed} 회복했다`,
    });
  }
  const mpAmount = (def.use.healMp ?? 0) + Math.round(derived.maxMp * (def.use.healMpRatio ?? 0));
  if (mpAmount > 0) {
    const restored = restoreMp(target, mpAmount);
    push(state, {
      type: 'mp',
      actorId: target.id,
      amount: restored,
      text: `${target.name}의 마나가 ${restored} 회복됐다`,
    });
  }
  for (const app of def.use.applies ?? []) {
    tryApplyEffect(state, actor, app.to === 'self' ? actor : target, app, 0);
  }
}

/** 스킬 하나를 끝까지 처리한다. */
export function resolveSkill(
  state: CombatState,
  actor: Combatant,
  skill: SkillDef,
  targetId: string | undefined,
): void {
  // 자원 소모
  if (skill.mpCost > 0) actor.mp = Math.max(0, actor.mp - skill.mpCost);
  if (skill.cooldown > 0) actor.cooldowns[skill.id] = skill.cooldown + 1;

  push(state, {
    type: 'skill',
    actorId: actor.id,
    skillId: skill.id,
    text: `${actor.name} — ${skill.name}`,
  });

  if (skill.id === DEFEND.id) {
    actor.defending = true;
    const restored = restoreMp(actor, Math.round(maxMp(actor) * 0.12));
    push(state, { type: 'defend', actorId: actor.id, text: `${w(actor.name, '이/가')} 방어 태세를 갖췄다` });
    if (restored > 0) {
      push(state, {
        type: 'mp',
        actorId: actor.id,
        amount: restored,
        text: `마나를 ${restored} 회복했다`,
      });
    }
    return;
  }

  const targets = resolveTargets(state, actor, skill, targetId);
  const attacker = currentStats(actor);
  // 스킬 강화 — 위력에만 곱한다. 마나·쿨타임·상태이상은 그대로다.
  const boost = actor.skillPower?.[skill.id] ?? 1;
  const powered = boost === 1 ? skill : { ...skill, power: skill.power * boost };

  for (const target of targets) {
    if (skill.power > 0 && !skill.heal) {
      for (let hit = 0; hit < Math.max(1, skill.hits); hit++) {
        if (!isAlive(target)) break;
        strike(state, actor, target, powered, attacker.derived);
      }
    } else if (skill.heal && skill.power > 0) {
      const amount = Math.round((powered.power / 100) * attacker.derived.mag);
      const healed = healCombatant(target, amount);
      push(state, {
        type: 'heal',
        actorId: actor.id,
        targetId: target.id,
        amount: healed,
        text: `${w(target.name, '이/가')} ${healed} 회복했다`,
      });
    }

    for (const app of skill.applies ?? []) {
      const recipient = app.to === 'self' ? actor : target;
      if (!isAlive(recipient)) continue;
      const scale = skill.scaling === 'mag' ? attacker.derived.mag : attacker.derived.atk;
      tryApplyEffect(state, actor, recipient, app, scale);
    }
  }

  // 대상이 없는 자기 버프 스킬
  if (targets.length === 0) {
    for (const app of skill.applies ?? []) {
      const scale = skill.scaling === 'mag' ? attacker.derived.mag : attacker.derived.atk;
      tryApplyEffect(state, actor, actor, app, scale);
    }
  }
}

function strike(
  state: CombatState,
  actor: Combatant,
  target: Combatant,
  skill: SkillDef,
  attackerDerived: ReturnType<typeof currentStats>['derived'],
): void {
  const defender = currentStats(target);
  if (!rollHit(state.rng, attackerDerived.acc, defender.derived.dodge)) {
    push(state, {
      type: 'miss',
      actorId: actor.id,
      targetId: target.id,
      text: `${w(target.name, '이/가')} 공격을 피했다`,
    });
    return;
  }

  const physical = skill.scaling === 'atk';
  const result = rollDamage(state.rng, {
    power: skill.power / Math.max(1, skill.hits),
    attackStat: physical ? attackerDerived.atk : attackerDerived.mag,
    defenseStat: physical ? defender.derived.def : defender.derived.res,
    attackerLevel: actor.level,
    critChance: attackerDerived.crit,
    critMultiplier: attackerDerived.critDmg,
    elementMultiplier: elementMultiplier(
      skill.element,
      target.weaknesses,
      target.resistances,
      target.immunities,
    ),
    extraMultiplier: target.defending ? BALANCE.defendMultiplier : 1,
  });

  const dealt = dealDamage(target, result.amount);
  push(state, {
    type: 'damage',
    actorId: actor.id,
    targetId: target.id,
    amount: dealt,
    crit: result.crit,
    element: skill.element,
    text: `${target.name}에게 ${dealt} 피해${result.crit ? ' (치명타!)' : ''}`,
  });

  if (!isAlive(target)) {
    push(state, { type: 'down', targetId: target.id, text: `${w(target.name, '이/가')} 쓰러졌다!` });
  }
}

function tryApplyEffect(
  state: CombatState,
  source: Combatant,
  target: Combatant,
  app: EffectApplication,
  scaleStat: number,
): void {
  const def = registry.effects.get(app.effectId);
  if (!def) return;

  const resistable = def.kind === 'debuff' || def.kind === 'dot' || def.kind === 'control';
  const tenacity = resistable ? currentStats(target).derived.tenacity : 0;
  if (!rollEffect(state.rng, app.chance, tenacity)) {
    push(state, {
      type: 'effect-resisted',
      targetId: target.id,
      effectId: def.id,
      text: `${w(target.name, '이/가')} '${def.name}'${josa(def.name, '을/를')} 저항했다`,
    });
    return;
  }

  const instance: Omit<ActiveEffect, 'defId'> = {
    remaining: app.duration ?? def.duration,
    stacks: app.stacks ?? 1,
    sourceId: source.id,
  };

  if (def.tick) {
    const base =
      def.tick.scaling === 'maxHp'
        ? currentStats(target).derived.maxHp
        : def.tick.scaling === 'mag'
          ? currentStats(source).derived.mag
          : scaleStat || currentStats(source).derived.atk;
    instance.tickAmount = Math.max(1, Math.round((def.tick.power / 100) * base));
  }
  if (def.kind === 'shield' && def.modifier?.flat?.maxHp) {
    instance.shield = def.modifier.flat.maxHp;
  }

  if (applyEffect(target.effects, def, instance)) {
    push(state, {
      type: 'effect-applied',
      targetId: target.id,
      effectId: def.id,
      text: `${target.name}에게 '${def.name}' 적용`,
    });
  }
}

function resolveTargets(
  state: CombatState,
  actor: Combatant,
  skill: SkillDef,
  targetId: string | undefined,
): Combatant[] {
  const foes = state.combatants.filter((c) => c.side !== actor.side && isAlive(c));
  const allies = state.combatants.filter((c) => c.side === actor.side && isAlive(c));

  switch (skill.target) {
    case 'self':
      return [actor];
    case 'allEnemies':
      return foes;
    case 'allAllies':
      return allies;
    case 'randomEnemies': {
      if (foes.length === 0) return [];
      const picks: Combatant[] = [];
      for (let i = 0; i < Math.max(1, skill.hits); i++) picks.push(pick(state.rng, foes));
      return picks;
    }
    case 'ally': {
      const chosen = find(state, targetId);
      if (chosen && chosen.side === actor.side && isAlive(chosen)) return [chosen];
      // 체력 비율이 가장 낮은 아군
      return allies.length > 0
        ? [allies.reduce((low, c) => (hpFraction(c) < hpFraction(low) ? c : low))]
        : [actor];
    }
    case 'enemy':
    default: {
      const chosen = find(state, targetId);
      if (chosen && chosen.side !== actor.side && isAlive(chosen)) return [chosen];
      return foes.length > 0 ? [pick(state.rng, foes)] : [];
    }
  }
}

function hpFraction(c: Combatant): number {
  const max = currentStats(c).derived.maxHp;
  return max > 0 ? c.hp / max : 0;
}

// ---------------------------------------------------------------------------
// 적 AI
// ---------------------------------------------------------------------------

function decideAiCommand(state: CombatState, actor: Combatant): CombatCommand {
  const profile = actor.ai ?? { behavior: 'aggressive' as const, skillChance: 0.45 };
  const foes = state.combatants.filter((c) => c.side !== actor.side && isAlive(c));
  const allies = state.combatants.filter((c) => c.side === actor.side && isAlive(c));
  if (foes.length === 0) return { type: 'skill', skillId: BASIC_ATTACK.id };

  const usable = actor.skills
    .filter((id) => id !== DEFEND.id && id !== BASIC_ATTACK.id)
    .filter((id) => canUseSkill(actor, id).ok)
    .map((id) => lookupSkill(id))
    .filter((s): s is SkillDef => !!s);

  const enraged =
    profile.enrageBelow !== undefined && hpFraction(actor) <= profile.enrageBelow;
  const skillChance = Math.min(1, profile.skillChance + (enraged ? 0.35 : 0));

  if (usable.length > 0 && chance(state.rng, skillChance)) {
    const skill = chooseSkill(state, profile.behavior, usable, allies);
    const target = chooseTarget(state, profile.behavior, skill, foes, allies);
    return { type: 'skill', skillId: skill.id, targetId: target?.id };
  }

  const target = chooseTarget(state, profile.behavior, BASIC_ATTACK, foes, allies);
  return { type: 'skill', skillId: BASIC_ATTACK.id, targetId: target?.id };
}

function chooseSkill(
  state: CombatState,
  behavior: NonNullable<Combatant['ai']>['behavior'],
  usable: SkillDef[],
  allies: Combatant[],
): SkillDef {
  if (behavior === 'support') {
    const wounded = allies.find((a) => hpFraction(a) < 0.6);
    const healSkill = usable.find((s) => s.heal);
    if (wounded && healSkill) return healSkill;
  }
  if (behavior === 'tactical') {
    const debuff = usable.find((s) => (s.applies ?? []).length > 0);
    if (debuff && chance(state.rng, 0.6)) return debuff;
  }
  if (behavior === 'random') return pick(state.rng, usable);
  // aggressive — 위력이 가장 높은 스킬
  const sorted = shuffle(state.rng, usable).sort(
    (a, b) => b.power * Math.max(1, b.hits) - a.power * Math.max(1, a.hits),
  );
  return sorted[0] ?? pick(state.rng, usable);
}

function chooseTarget(
  state: CombatState,
  behavior: NonNullable<Combatant['ai']>['behavior'],
  skill: SkillDef,
  foes: Combatant[],
  allies: Combatant[],
): Combatant | undefined {
  if (skill.target === 'self') return undefined;
  if (skill.target === 'ally' || skill.target === 'allAllies' || skill.heal) {
    return allies.length > 0
      ? allies.reduce((low, c) => (hpFraction(c) < hpFraction(low) ? c : low))
      : undefined;
  }
  if (foes.length === 0) return undefined;
  switch (behavior) {
    case 'tactical':
      // 가장 위협적인 대상 (공격력 기준)
      return foes.reduce((best, c) =>
        currentStats(c).derived.atk > currentStats(best).derived.atk ? c : best,
      );
    case 'random':
      return pick(state.rng, foes);
    default:
      // 마무리 가능한 대상 우선
      return foes.reduce((low, c) => (hpFraction(c) < hpFraction(low) ? c : low));
  }
}
