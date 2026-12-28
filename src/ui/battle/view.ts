/**
 * 전투 연출용 화면 상태.
 *
 * 엔진은 명령 하나로 여러 턴을 한 번에 끝내버린다. 그대로 그리면
 * 결과만 툭 바뀌어서 전투가 로그 읽기가 된다.
 *
 * 그래서 UI는 엔진 상태를 직접 그리지 않고, 행동 직전의 스냅샷에서 출발해
 * 이벤트를 하나씩 되먹이며 '지금 보여줄 상태'를 따로 들고 간다.
 * 엔진은 건드리지 않는다. (core → ui 단방향)
 */

import type { CombatEvent, CombatState } from '../../core/combat.ts';
import { lookupSkill } from '../../core/combat.ts';
import { registry } from '../../core/registry.ts';
import { RANK_ORDER } from '../../core/types.ts';
import { maxHp, maxMp } from '../../core/combatant.ts';
import type { Combatant } from '../../core/combatant.ts';
import type { ActiveEffect } from '../../core/effects.ts';
import type { Element } from '../../core/types.ts';

/** 연출 중 개체 하나의 겉보기 상태 */
export interface VisualUnit {
  id: string;
  hp: number;
  mp: number;
  effects: ActiveEffect[];
  down: boolean;
  /** 지금 재생 중인 연출 */
  motion: UnitMotion;
  /** 방금 맞은 타격. key가 바뀔 때마다 화면이 다시 터뜨린다. */
  impact?: { key: number; element: Element; crit: boolean };
}

export type UnitMotion = 'idle' | 'act' | 'cast' | 'hit' | 'crit' | 'heal' | 'down' | 'miss';

/** 떠오르는 숫자/문구 */
export interface Popup {
  key: number;
  unitId: string;
  text: string;
  kind: 'damage' | 'crit' | 'heal' | 'miss' | 'mp' | 'effect' | 'resist';
  element?: Element;
}

/**
 * 화면 전체를 한 번 덮는 섬광.
 *
 * 치명타·격파·전투 종료처럼 '한 박자 쉬어 가야 하는' 순간에만 쓴다.
 * 평타마다 번쩍이면 금방 피곤해진다.
 */
export interface Flash {
  key: number;
  tone: 'crit' | 'down' | 'victory' | 'defeat';
  element?: Element;
}

/** 화면 한가운데에 잠깐 뜨는 큰 문구 (스킬명, 승리 등) */
export interface Banner {
  key: number;
  text: string;
  tone: 'skill' | 'victory' | 'defeat' | 'boss';
}

/**
 * 컷인 — 큰 기술을 쓰는 순간 화면을 가로지르는 띠.
 *
 *   skill    중간 기술: 초상화가 미끄러져 들어오고 기술명이 박힌다
 *   ultimate 필살기(A급 이상): 화면이 어두워지고 한 박자 멈춘다
 *   boss     보스 등장: 경고 띠와 보스 이름
 */
export type CutTier = 'none' | 'skill' | 'ultimate' | 'boss';

export interface CutIn {
  key: number;
  tier: Exclude<CutTier, 'none'>;
  actorId: string;
  side: 'party' | 'enemy';
  /** 띠에 크게 박히는 글자 (기술명이나 보스 이름) */
  title: string;
  element: Element;
}

/** 방금 꽂힌 타격 — 누가 누구를, 근접인지 원거리인지. 화면이 궤적·투사체를 그린다. */
export interface Hit {
  key: number;
  from: string;
  to: string;
  element: Element;
  crit: boolean;
  /** 시전 자세에서 나간 타격 — 투사체로 그린다 */
  ranged: boolean;
}

export interface BattleView {
  units: Record<string, VisualUnit>;
  /** 지금 행동 중인 개체 */
  actorId: string | null;
  popups: Popup[];
  banner: Banner | null;
  /** 화면 흔들림 세기 0~1 */
  shake: number;
  /** 방금 터진 섬광. key가 바뀔 때마다 다시 번쩍인다. */
  flash: Flash | null;
  /** 타격이 꽂히는 순간 아주 잠깐 멈춘다 (히트스톱) */
  hitstop: boolean;
  /** 지금까지 재생한 로그 개수. combat.log.length보다 작으면 아직 연출 중이다. */
  played: number;
  /** 재생 시점의 라운드. 엔진 값을 그대로 쓰면 연출보다 앞서간다. */
  round: number;
  /** 지금 재생 중인 컷인 — 다음 사건이 오면 걷힌다 */
  cutin: CutIn | null;
  /** 이 전투의 보스 (등장 연출용). 없으면 null */
  bossId: string | null;
  /** 방금 꽂힌 타격 */
  lastHit: Hit | null;
}

export function snapshot(state: CombatState): Record<string, VisualUnit> {
  const units: Record<string, VisualUnit> = {};
  for (const c of state.combatants) {
    units[c.id] = {
      id: c.id,
      hp: c.hp,
      mp: c.mp,
      effects: c.effects.map((e) => ({ ...e })),
      down: c.down,
      motion: 'idle',
    };
  }
  return units;
}

/** 엔진의 현재 상태를 그대로 비춘 화면 (연출 없음) */
export function emptyView(state: CombatState): BattleView {
  return {
    units: snapshot(state),
    actorId: state.activeId,
    popups: [],
    banner: null,
    shake: 0,
    flash: null,
    hitstop: false,
    played: state.log.length,
    round: state.round,
    cutin: null,
    bossId: bossOf(state),
    lastHit: null,
  };
}

/** 이 전투에서 등장 연출을 받을 보스 */
export function bossOf(state: CombatState): string | null {
  const boss = state.combatants.find((c) => c.side === 'enemy' && registry.monsters.get(c.sourceId)?.boss);
  return boss?.id ?? null;
}

/**
 * 이 사건에 컷인을 붙일지.
 *
 * 매 턴 띠가 지나가면 금방 지친다. 그래서
 *   - 아군: 재사용 대기 3턴 이상이거나 C급 이상 기술만. A급 이상은 필살기.
 *   - 적: 보스의 기술만.
 *   - 보스가 있는 전투의 시작은 보스 등장.
 */
export function cutInTier(
  event: CombatEvent,
  lookup: (id: string) => Combatant | undefined,
  bossId: string | null,
): CutTier {
  if (event.type === 'battle-start') return bossId ? 'boss' : 'none';
  if (event.type !== 'skill') return 'none';
  if (event.skillId === 'basic_attack' || event.skillId === 'defend') return 'none';
  const skill = lookupSkill(event.skillId);
  const actor = lookup(event.actorId);
  if (!skill || !actor) return 'none';
  if (actor.side === 'enemy') {
    return registry.monsters.get(actor.sourceId)?.boss ? 'skill' : 'none';
  }
  if (RANK_ORDER[skill.rank] >= RANK_ORDER.A) return 'ultimate';
  if (RANK_ORDER[skill.rank] >= RANK_ORDER.C || (skill.cooldown ?? 0) >= 3) return 'skill';
  return 'none';
}

/** 컷인이 차지하는 시간(ms, 1배속 기준) */
export const CUT_MS: Record<CutTier, number> = { none: 0, skill: 1050, ultimate: 1650, boss: 1900 };

/** 전투 시작 지점. 여기서부터 로그를 하나씩 되먹인다. */
export function startView(state: CombatState): BattleView {
  const units: Record<string, VisualUnit> = {};
  for (const c of state.combatants) {
    const at = state.start?.[c.id];
    units[c.id] = {
      id: c.id,
      hp: at?.hp ?? c.hp,
      mp: at?.mp ?? c.mp,
      effects: [],
      down: false,
      motion: 'idle',
    };
  }
  return {
    units,
    actorId: null,
    popups: [],
    banner: null,
    shake: 0,
    flash: null,
    hitstop: false,
    played: 0,
    round: 1,
    cutin: null,
    bossId: bossOf(state),
    lastHit: null,
  };
}

/**
 * 이벤트 하나가 화면에서 차지하는 시간(ms). speed로 전체를 줄이거나 늘린다.
 *
 * prev를 받는 이유는 연타 때문이다. 같은 대상에게 연속으로 꽂히는 타격은
 * 한 대 한 대 같은 간격을 주면 늘어진다. 뒤쪽을 짧게 끊어 한 묶음으로 읽히게 한다.
 */
export function durationOf(event: CombatEvent, prev?: CombatEvent, cut: CutTier = 'none'): number {
  if (cut !== 'none') return CUT_MS[cut];
  if (
    event.type === 'damage' &&
    prev?.type === 'damage' &&
    prev.targetId === event.targetId &&
    !event.crit
  ) {
    return 170;
  }
  switch (event.type) {
    case 'battle-start':
      return 500;
    case 'round':
      // 라운드 전환은 로그에만 남기고 화면은 멈추지 않는다
      return 0;
    case 'turn-start':
      return 180;
    case 'skill':
      return 420;
    case 'damage':
      return event.crit ? 520 : 320;
    case 'miss':
      return 320;
    case 'heal':
      return 360;
    case 'effect-applied':
    case 'effect-resisted':
      return 260;
    case 'effect-tick':
      return 320;
    case 'effect-expired':
      return 120;
    case 'defend':
      return 300;
    case 'stunned':
      return 420;
    case 'down':
      return 560;
    case 'mp':
      return 160;
    case 'flee':
      return 500;
    case 'end':
      // 결과를 한 박자 보여 주고 넘어간다
      return 1200;
    default:
      return 200;
  }
}

let popupSeq = 0;

/**
 * 이벤트 하나를 화면 상태에 반영한다.
 * 새 객체를 돌려주므로 React가 변화를 알아챈다.
 */
export function applyEvent(
  view: BattleView,
  event: CombatEvent,
  lookup: (id: string) => Combatant | undefined,
): BattleView {
  const units = { ...view.units };
  const tier = cutInTier(event, lookup, view.bossId);
  let cutin: CutIn | null = null;
  let lastHit = view.lastHit;
  const popups = [...view.popups];
  let banner = view.banner;
  let actorId = view.actorId;
  let round = view.round;
  let shake = 0;
  let flash: Flash | null = null;
  let hitstop = false;

  const touch = (id: string, change: Partial<VisualUnit>): void => {
    const unit = units[id];
    if (!unit) return;
    units[id] = { ...unit, ...change };
  };
  const popup = (p: Omit<Popup, 'key'>): void => {
    popups.push({ ...p, key: ++popupSeq });
  };

  switch (event.type) {
    case 'battle-start': {
      banner = { key: ++popupSeq, text: event.text, tone: 'boss' };
      const boss = view.bossId ? lookup(view.bossId) : undefined;
      if (tier === 'boss' && boss) {
        cutin = { key: ++popupSeq, tier: 'boss', actorId: boss.id, side: 'enemy', title: boss.name, element: 'shadow' };
        banner = null;
      }
      break;
    }

    case 'round':
      round = event.round;
      break;

    case 'turn-start':
      actorId = event.actorId;
      // 배너는 한 턴까지만 남긴다. 계속 띄워 두면 방금 일어난 일처럼 보인다.
      banner = null;
      // 이전 연출 잔상을 지운다
      for (const id of Object.keys(units)) {
        const unit = units[id] as VisualUnit;
        if (unit.motion !== 'idle' && unit.motion !== 'down') {
          units[id] = { ...unit, motion: 'idle', impact: undefined };
        } else if (unit.impact) {
          units[id] = { ...unit, impact: undefined };
        }
      }
      break;

    case 'skill': {
      actorId = event.actorId;
      const skill = event.skillId;
      const physical = skill === 'basic_attack';
      touch(event.actorId, { motion: physical ? 'act' : 'cast' });
      // 기본 공격처럼 흔한 행동까지 배너를 띄우면 피로하다
      if (skill !== 'basic_attack' && skill !== 'defend') {
        banner = { key: ++popupSeq, text: event.text, tone: 'skill' };
      }
      const actor = lookup(event.actorId);
      const def = lookupSkill(skill);
      if (tier !== 'none' && tier !== 'boss' && actor && def) {
        cutin = { key: ++popupSeq, tier, actorId: actor.id, side: actor.side, title: def.name, element: def.element };
        // 컷인이 기술명을 크게 보여 주므로 작은 배너는 겹쳐 띄우지 않는다
        banner = null;
      }
      break;
    }

    case 'damage': {
      const source = units[event.actorId];
      lastHit = {
        key: ++popupSeq,
        from: event.actorId,
        to: event.targetId,
        element: event.element,
        crit: event.crit,
        ranged: source?.motion === 'cast',
      };
      const unit = units[event.targetId];
      if (unit) {
        units[event.targetId] = {
          ...unit,
          hp: Math.max(0, unit.hp - event.amount),
          motion: event.crit ? 'crit' : 'hit',
          impact: { key: ++popupSeq, element: event.element, crit: event.crit },
        };
      }
      popup({
        unitId: event.targetId,
        text: String(event.amount),
        kind: event.crit ? 'crit' : 'damage',
        element: event.element,
      });
      shake = event.crit ? 0.9 : Math.min(0.5, 0.15 + event.amount / 400);
      hitstop = true;
      if (event.crit) flash = { key: ++popupSeq, tone: 'crit', element: event.element };
      break;
    }

    case 'miss':
      touch(event.targetId, { motion: 'miss' });
      popup({ unitId: event.targetId, text: 'MISS', kind: 'miss' });
      break;

    case 'heal': {
      const unit = units[event.targetId];
      if (unit) {
        units[event.targetId] = {
          ...unit,
          hp: clampHp(unit.hp + event.amount, event.targetId, lookup),
          motion: 'heal',
        };
      }
      if (event.amount > 0) {
        popup({ unitId: event.targetId, text: `+${event.amount}`, kind: 'heal' });
      }
      break;
    }

    case 'mp': {
      const unit = units[event.actorId];
      if (unit) {
        const live = lookup(event.actorId);
        const cap = live ? maxMp(live) : unit.mp + event.amount;
        units[event.actorId] = {
          ...unit,
          mp: Math.max(0, Math.min(cap, unit.mp + event.amount)),
        };
      }
      break;
    }

    case 'effect-applied': {
      const unit = units[event.targetId];
      const live = lookup(event.targetId);
      if (unit) {
        const applied = live?.effects.find((e) => e.defId === event.effectId);
        const next = applied
          ? { ...applied }
          : { defId: event.effectId, remaining: 1, stacks: 1, sourceId: '' };
        const rest = unit.effects.filter((e) => e.defId !== event.effectId);
        units[event.targetId] = { ...unit, effects: [...rest, next] };
      }
      popup({ unitId: event.targetId, text: effectLabel(event.effectId), kind: 'effect' });
      break;
    }

    case 'effect-resisted':
      popup({ unitId: event.targetId, text: '저항', kind: 'resist' });
      break;

    case 'effect-tick': {
      const unit = units[event.targetId];
      if (!unit) break;
      const healing = /회복/.test(event.text);
      units[event.targetId] = {
        ...unit,
        hp: healing
          ? clampHp(unit.hp + event.amount, event.targetId, lookup)
          : Math.max(0, unit.hp - event.amount),
        motion: healing ? 'heal' : 'hit',
      };
      popup({
        unitId: event.targetId,
        text: healing ? `+${event.amount}` : String(event.amount),
        kind: healing ? 'heal' : 'damage',
      });
      break;
    }

    case 'effect-expired': {
      const unit = units[event.targetId];
      if (unit) {
        units[event.targetId] = {
          ...unit,
          effects: unit.effects.filter((e) => e.defId !== event.effectId),
        };
      }
      break;
    }

    case 'defend':
      touch(event.actorId, { motion: 'act' });
      break;

    case 'stunned':
      popup({ unitId: event.actorId, text: '행동 불가', kind: 'effect' });
      break;

    case 'down':
      touch(event.targetId, { motion: 'down', down: true, hp: 0 });
      shake = 0.6;
      flash = { key: ++popupSeq, tone: 'down' };
      break;

    case 'flee':
      popup({ unitId: event.actorId, text: event.success ? '이탈 성공' : '이탈 실패', kind: 'effect' });
      break;

    case 'end':
      banner = {
        key: ++popupSeq,
        text: event.text,
        tone: event.outcome === 'victory' ? 'victory' : 'defeat',
      };
      flash = {
        key: ++popupSeq,
        tone: event.outcome === 'victory' ? 'victory' : 'defeat',
      };
      actorId = null;
      break;
  }

  // 섬광은 새로 난 것만 남긴다. 그대로 끌고 가면 계속 번쩍인다.
  return { ...view, units, popups, banner, actorId, round, shake, flash, hitstop, cutin, lastHit };
}

/** 재생이 끝난 뒤 엔진의 최종 상태로 맞춘다. 누적 오차를 여기서 정리한다. */
export function syncToEngine(view: BattleView, state: CombatState): BattleView {
  return {
    ...view,
    units: snapshot(state),
    actorId: state.activeId,
    shake: 0,
    flash: null,
    hitstop: false,
    played: state.log.length,
    round: state.round,
    cutin: null,
    lastHit: null,
  };
}

/** 오래된 팝업을 걷어낸다. */
export function prunePopups(view: BattleView, keep: number): BattleView {
  if (view.popups.length <= keep) return view;
  return { ...view, popups: view.popups.slice(-keep) };
}

function clampHp(
  value: number,
  id: string,
  lookup: (id: string) => Combatant | undefined,
): number {
  const live = lookup(id);
  const cap = live ? maxHp(live) : value;
  return Math.max(0, Math.min(cap, value));
}

function effectLabel(effectId: string): string {
  return EFFECT_NAMES[effectId] ?? effectId;
}

/**
 * 팝업에 쓸 짧은 이름. 레지스트리를 거치지 않고 바로 꺼낼 수 있게 둔다.
 * 여기 없으면 ID가 그대로 보이므로, 새 상태이상을 추가하면 같이 적는다.
 */
const EFFECT_NAMES: Record<string, string> = {
  bleed: '출혈',
  burn: '화상',
  poisoned: '중독',
  stun: '기절',
  frozen: '빙결',
  atk_up: '공격↑',
  def_up: '방어↑',
  haste: '가속',
  focus: '집중',
  regen: '재생',
  barrier: '보호막',
  atk_down: '공격↓',
  def_down: '방어↓',
  slow: '둔화',
  blind: '실명',
  curse: '저주',
};
