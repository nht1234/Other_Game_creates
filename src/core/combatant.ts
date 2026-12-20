/**
 * 전투에 참가하는 개체.
 *
 * 헌터(플레이어)와 몬스터를 하나의 인터페이스로 다룬다.
 * 전투 엔진은 Hunter/Monster 원본을 모르고 Combatant만 본다.
 */

import type { ActiveEffect } from './effects.ts';
import { effectModifiers } from './effects.ts';
import { applyModifiers } from './formulas.ts';
import type { ArtRefs } from './art.ts';
import type { DerivedStats, Element, Rank, Stats, StatModifier } from './types.ts';
import { registry } from './registry.ts';

export type Side = 'party' | 'enemy';

export interface Combatant {
  /** 전투 내에서만 유효한 식별자 */
  id: string;
  /** 원본 정의 ID (몬스터) 또는 헌터 ID */
  sourceId: string;
  name: string;
  side: Side;
  rank: Rank;
  level: number;

  baseStats: Stats;
  /** 장비·패시브 등 전투 시작 시점에 고정된 보정 */
  staticModifiers: StatModifier[];

  hp: number;
  mp: number;

  effects: ActiveEffect[];
  /** 스킬 ID → 남은 쿨타임 */
  cooldowns: Record<string, number>;
  /** 사용 가능한 액티브 스킬 ID */
  skills: string[];
  /** 스킬 ID → 위력 배율 (스킬 강화). 없으면 1 */
  skillPower?: Record<string, number>;

  weaknesses: Element[];
  resistances: Element[];
  immunities: Element[];

  /** 행동 게이지. 100 이상이면 행동한다. */
  gauge: number;
  /** 방어 태세 여부 */
  defending: boolean;
  /** 사망 여부 */
  down: boolean;

  art?: ArtRefs;
  glyph?: string;
  /** 몬스터 AI 설정 */
  ai?: AiProfile;
}

export interface AiProfile {
  /** 'aggressive' 최대 피해, 'tactical' 상태이상 우선, 'support' 아군 보조 */
  behavior: 'aggressive' | 'tactical' | 'support' | 'random';
  /** 기본 공격 대신 스킬을 쓸 확률 */
  skillChance: number;
  /** 체력이 이 비율 이하로 떨어지면 광폭화 */
  enrageBelow?: number;
}

/** 현재 효과까지 반영한 실제 스탯 */
export function currentStats(c: Combatant): { stats: Stats; derived: DerivedStats } {
  const mods = [
    ...c.staticModifiers,
    ...effectModifiers(c.effects, (id) => registry.effects.get(id)),
  ];
  return applyModifiers(c.baseStats, c.level, mods);
}

export function maxHp(c: Combatant): number {
  return currentStats(c).derived.maxHp;
}

export function maxMp(c: Combatant): number {
  return currentStats(c).derived.maxMp;
}

export function hpRatio(c: Combatant): number {
  const max = maxHp(c);
  return max > 0 ? Math.max(0, Math.min(1, c.hp / max)) : 0;
}

export function isAlive(c: Combatant): boolean {
  return !c.down && c.hp > 0;
}

/** 행동 불가 상태인지 (기절·빙결 등) */
export function isControlled(c: Combatant): boolean {
  return c.effects.some((e) => registry.effects.get(e.defId)?.preventsAction);
}

export function canAct(c: Combatant): boolean {
  return isAlive(c) && !isControlled(c);
}

/** 보호막을 먼저 깎고 남은 피해를 돌려준다. */
export function absorbWithShield(c: Combatant, amount: number): number {
  let remaining = amount;
  for (const effect of c.effects) {
    if (remaining <= 0) break;
    if (effect.shield === undefined || effect.shield <= 0) continue;
    const absorbed = Math.min(effect.shield, remaining);
    effect.shield -= absorbed;
    remaining -= absorbed;
  }
  // 전부 소진된 보호막 효과는 제거
  for (let i = c.effects.length - 1; i >= 0; i--) {
    const effect = c.effects[i] as ActiveEffect;
    if (effect.shield !== undefined && effect.shield <= 0) {
      const def = registry.effects.get(effect.defId);
      if (def?.kind === 'shield') c.effects.splice(i, 1);
    }
  }
  return remaining;
}

export function totalShield(c: Combatant): number {
  return c.effects.reduce((sum, e) => sum + (e.shield ?? 0), 0);
}

/** 피해 적용. 실제로 깎인 체력을 돌려준다. */
export function dealDamage(c: Combatant, amount: number): number {
  const afterShield = absorbWithShield(c, amount);
  const before = c.hp;
  c.hp = Math.max(0, c.hp - afterShield);
  if (c.hp === 0) c.down = true;
  return before - c.hp;
}

/** 회복 적용. 실제로 회복된 양을 돌려준다. */
export function heal(c: Combatant, amount: number): number {
  if (!isAlive(c)) return 0;
  const max = maxHp(c);
  const before = c.hp;
  c.hp = Math.min(max, c.hp + amount);
  return c.hp - before;
}

export function restoreMp(c: Combatant, amount: number): number {
  const max = maxMp(c);
  const before = c.mp;
  c.mp = Math.min(max, Math.max(0, c.mp + amount));
  return c.mp - before;
}

export function tickCooldowns(c: Combatant): void {
  for (const key of Object.keys(c.cooldowns)) {
    const value = (c.cooldowns[key] ?? 0) - 1;
    if (value <= 0) delete c.cooldowns[key];
    else c.cooldowns[key] = value;
  }
}
