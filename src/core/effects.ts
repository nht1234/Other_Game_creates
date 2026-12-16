/**
 * 상태이상 / 버프 / 디버프.
 *
 * 정의(EffectDef)는 content/ 에 데이터로 두고,
 * 전투 중 붙은 실제 인스턴스는 ActiveEffect로 관리한다.
 */

import type { DerivedStats, Element, Stats, StatModifier } from './types.ts';

export type EffectKind =
  | 'buff' // 이로운 효과
  | 'debuff' // 해로운 효과
  | 'dot' // 지속 피해
  | 'hot' // 지속 회복
  | 'control' // 행동 불가 (기절/빙결 등)
  | 'shield'; // 피해 흡수

/** 중첩 규칙 */
export type StackRule =
  | 'refresh' // 같은 효과가 다시 붙으면 지속시간만 갱신
  | 'stack' // 중첩 수를 올린다 (maxStacks까지)
  | 'ignore'; // 이미 있으면 무시

export interface EffectDef {
  id: string;
  name: string;
  description: string;
  kind: EffectKind;
  /** 기본 지속 턴 수 */
  duration: number;
  stackRule: StackRule;
  maxStacks?: number;
  /** 스탯 보정. 중첩 수만큼 곱해져서 적용된다. */
  modifier?: StatModifier;
  /** 턴마다 들어가는 피해/회복 */
  tick?: {
    /** 시전자의 공격 스탯 기준 위력. 100 = 1배 */
    power: number;
    element: Element;
    scaling: 'atk' | 'mag' | 'maxHp';
    /** true면 회복 */
    heal?: boolean;
  };
  /** 행동 불가 여부 */
  preventsAction?: boolean;
  /** 아이콘 아트 키 */
  art?: string;
  /** 표시용 글리프 (아트가 없을 때) */
  glyph?: string;
}

/** 전투 중 실제로 붙어 있는 효과 */
export interface ActiveEffect {
  defId: string;
  /** 남은 턴 수 */
  remaining: number;
  stacks: number;
  /** 시전자 전투 ID */
  sourceId: string;
  /** 시전 시점에 고정된 틱 피해량 (스냅샷). 시전자가 죽어도 유지된다. */
  tickAmount?: number;
  /** 보호막 잔량 */
  shield?: number;
}

/** 스킬이 효과를 거는 방식 */
export interface EffectApplication {
  effectId: string;
  /** 적용 확률 0~1. 대상의 tenacity로 감소한다. */
  chance: number;
  /** 정의값을 덮어쓸 지속시간 */
  duration?: number;
  /** 한 번에 붙는 중첩 수 */
  stacks?: number;
  /** 'enemy' 대상 스킬이어도 자신에게 거는 버프를 섞을 수 있다. */
  to?: 'target' | 'self';
}

/**
 * 효과 목록을 StatModifier 배열로 바꾼다.
 * 중첩 수만큼 보정치가 선형으로 커진다.
 */
export function effectModifiers(
  effects: readonly ActiveEffect[],
  lookup: (id: string) => EffectDef | undefined,
): StatModifier[] {
  const out: StatModifier[] = [];
  for (const effect of effects) {
    const def = lookup(effect.defId);
    if (!def?.modifier) continue;
    out.push(scaleModifier(def.modifier, effect.stacks));
  }
  return out;
}

export function scaleModifier(mod: StatModifier, factor: number): StatModifier {
  if (factor === 1) return mod;
  const flat: Partial<Stats & DerivedStats> = {};
  const pct: Partial<DerivedStats> = {};
  for (const [k, v] of Object.entries(mod.flat ?? {})) {
    flat[k as keyof (Stats & DerivedStats)] = (v as number) * factor;
  }
  for (const [k, v] of Object.entries(mod.pct ?? {})) {
    pct[k as keyof DerivedStats] = (v as number) * factor;
  }
  return { flat, pct };
}

/**
 * 효과를 붙인다. 중첩 규칙에 따라 기존 효과를 갱신하거나 새로 추가한다.
 * 반환값은 실제로 적용되었는지 여부.
 */
export function applyEffect(
  list: ActiveEffect[],
  def: EffectDef,
  instance: Omit<ActiveEffect, 'defId'>,
): boolean {
  const existing = list.find((e) => e.defId === def.id);
  if (!existing) {
    list.push({ defId: def.id, ...instance });
    return true;
  }
  switch (def.stackRule) {
    case 'ignore':
      return false;
    case 'refresh':
      existing.remaining = Math.max(existing.remaining, instance.remaining);
      existing.sourceId = instance.sourceId;
      if (instance.tickAmount !== undefined) existing.tickAmount = instance.tickAmount;
      if (instance.shield !== undefined) {
        existing.shield = Math.max(existing.shield ?? 0, instance.shield);
      }
      return true;
    case 'stack': {
      const max = def.maxStacks ?? 99;
      existing.stacks = Math.min(max, existing.stacks + instance.stacks);
      existing.remaining = Math.max(existing.remaining, instance.remaining);
      if (instance.shield !== undefined) {
        existing.shield = (existing.shield ?? 0) + instance.shield;
      }
      return true;
    }
  }
}

/** 턴 종료 시 지속시간을 1 줄이고, 만료된 효과를 걷어낸다. */
export function tickDurations(list: ActiveEffect[]): ActiveEffect[] {
  const expired: ActiveEffect[] = [];
  for (let i = list.length - 1; i >= 0; i--) {
    const effect = list[i] as ActiveEffect;
    effect.remaining -= 1;
    if (effect.remaining <= 0) {
      expired.push(effect);
      list.splice(i, 1);
    }
  }
  return expired;
}
