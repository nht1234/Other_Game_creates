/**
 * 스킬 정의.
 *
 * 실제 스킬 목록은 content/skills.ts 에 데이터로 들어간다.
 * 새 스킬을 만들 때 이 파일을 고칠 일은 거의 없어야 한다.
 */

import type { EffectApplication } from './effects.ts';
import type { Element, Rank, StatModifier } from './types.ts';

export type TargetKind =
  | 'enemy' // 적 하나
  | 'allEnemies' // 적 전체
  | 'self' // 자신
  | 'ally' // 아군 하나 (자신 포함)
  | 'allAllies' // 아군 전체
  | 'randomEnemies'; // 무작위 적 n회

export interface SkillDef {
  id: string;
  name: string;
  description: string;
  /** 각성 등급 제한 */
  rank: Rank;
  type: 'active' | 'passive';
  element: Element;
  target: TargetKind;
  mpCost: number;
  /** 쿨타임(턴). 0이면 매 턴 사용 가능 */
  cooldown: number;
  /** 위력. 100이면 공격 스탯 1배. 0이면 피해 없음(버프/디버프 전용) */
  power: number;
  /** 타격 횟수. 각 타격마다 명중/치명타를 따로 굴린다. */
  hits: number;
  scaling: 'atk' | 'mag';
  /** 회복 스킬 여부 */
  heal?: boolean;
  /** 대상에게 걸 상태이상 */
  applies?: EffectApplication[];
  /** 패시브 스킬의 상시 보정 */
  passive?: StatModifier;
  /**
   * 전투 밖에서 쓰이는 능력.
   * - detect: 갈림길의 위험도를 읽어낸다
   * - track: 갈림길의 정체를 읽어내고, 수색으로 히든 루트를 찾는다
   * - appraise: 미감정 장비의 정체를 읽어낸다 (협회 매점의 랜덤 매물)
   */
  utility?: 'detect' | 'track' | 'appraise';
  /** 습득 조건 */
  requires?: {
    level?: number;
    /** 선행 스킬 */
    skills?: string[];
    /** 특정 클래스 전용 */
    classes?: string[];
  };
  /** 습득에 드는 스킬 포인트 */
  cost?: number;
  /** 아이콘 / 이펙트 아트 키 */
  art?: {
    icon?: string;
    effect?: string;
  };
  glyph?: string;
}

/** 기본 공격은 스킬 테이블에 없이 항상 쓸 수 있다. */
export const BASIC_ATTACK: SkillDef = {
  id: 'basic_attack',
  name: '기본 공격',
  description: '무기를 휘둘러 적 하나를 공격한다. 마나를 쓰지 않는다.',
  rank: 'E',
  type: 'active',
  element: 'physical',
  target: 'enemy',
  mpCost: 0,
  cooldown: 0,
  power: 100,
  hits: 1,
  scaling: 'atk',
  glyph: '⚔',
};

/** 방어 태세 — 피해를 절반으로 줄이고 마나를 약간 회복한다. */
export const DEFEND: SkillDef = {
  id: 'defend',
  name: '방어 태세',
  description: '자세를 낮춰 다음 턴까지 받는 피해를 줄이고 마나를 회복한다.',
  rank: 'E',
  type: 'active',
  element: 'physical',
  target: 'self',
  mpCost: 0,
  cooldown: 0,
  power: 0,
  hits: 0,
  scaling: 'atk',
  glyph: '🛡',
};

export function isDamaging(skill: SkillDef): boolean {
  return skill.power > 0 && !skill.heal;
}

export function targetsEnemies(skill: SkillDef): boolean {
  return skill.target === 'enemy' || skill.target === 'allEnemies' || skill.target === 'randomEnemies';
}

export function needsTargetChoice(skill: SkillDef): boolean {
  return skill.target === 'enemy' || skill.target === 'ally';
}
