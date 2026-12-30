/**
 * 전투 수식을 한곳에 모아둔다.
 *
 * 밸런스 조정은 되도록 이 파일과 content/ 의 데이터만 고쳐서 해결한다.
 * 수식을 바꾸면 src/test/formulas.test.ts 의 기준값도 함께 갱신할 것.
 */

import type { DerivedStats, Element, Stats, StatModifier } from './types.ts';
import { STAT_KEYS } from './types.ts';
import type { RngState } from './rng.ts';
import { chance, variance } from './rng.ts';

/** 밸런스 상수. 숫자를 만질 때는 거의 항상 여기부터 본다. */
export const BALANCE = {
  /** 방어력 경감 계산의 기준값. 클수록 방어력이 약해진다. */
  mitigationBase: 60,
  /** 레벨 1당 방어 기준값 증가분 (고레벨 인플레 억제) */
  mitigationPerLevel: 6,
  /** 피해량 변동폭 ±10% */
  damageSpread: 0.1,
  /** 치명타 확률 상한 */
  critCap: 0.6,
  /** 회피율 상한 */
  dodgeCap: 0.5,
  /** 상태이상 저항 상한 */
  tenacityCap: 0.75,
  /** 속성 상성 배율 */
  weakMultiplier: 1.5,
  resistMultiplier: 0.6,
  immuneMultiplier: 0,
  /** 방어 태세 시 받는 피해 배율 */
  defendMultiplier: 0.5,
  /** 최소 피해량 (0 피해 방지) */
  minDamage: 1,
  /**
   * 게이트 등급별 처치 보상 배율 (경험치·골드).
   * 반복 공략에서 받는 처치 보상이 F~C급은 다음 레벨 필요치의 0.3~0.5 배인데,
   * B급 0.9, A급 2.6, S급 6.6 배까지 커졌다 (S급 한 번에 11레벨). C급 수준(약 0.45)에 맞춘다.
   * 골드는 쓸 곳(장비·슬롯 강화)이 B급 이후로 크게 늘지 않아 A·S만 줄인다.
   */
  runReward: {
    F: { exp: 1, gold: 1 },
    E: { exp: 1, gold: 1 },
    D: { exp: 1, gold: 1 },
    C: { exp: 1, gold: 1 },
    B: { exp: 0.5, gold: 1 },
    A: { exp: 0.18, gold: 0.6 },
    S: { exp: 0.07, gold: 0.3 },
    SS: { exp: 0.07, gold: 0.3 },
  },
  /**
   * 게이트 등급별 적 압박 — 그 게이트에서 나오는 적의 체력(hp)·공격(dmg) 배율.
   * 몬스터 데이터는 그대로 두고 등급 단위로만 조절하는 손잡이다. 속도·명중·회피는 건드리지 않는다.
   * 전역 배율 하나로는 안 된다. 등급마다 쉬운 정도가 달라서, D~B는 ×2.5 에도 100% 깨고
   * A·S는 ×1 에서 이미 한계에 가깝다. 값은 scripts/difficulty.ts 로 확인한다.
   */
  /**
   * 각성 직후 지급품.
   *
   * 기준 플레이어는 'F급 포션을 넉넉히 든' 헌터다. 실제 시작이 3개뿐이면 첫 게이트(뒷골목)에서
   * 수호자 28%·검사 25% 만 깼다 (스킬도 안 배운 갓 각성 헌터, 80판). 8개면 전 계열 90~100%.
   */
  startKit: { potion_small: 8, mana_small: 2 },
  enemyPressure: {
    // 각 등급에서 '가장 어려운 게이트'의 가장 약한 계열이 권장 레벨에서 80% 아래로 내려가지 않는 선.
    // 측정은 scripts/difficulty.ts --tier <등급>. 결과표는 docs/DESIGN.md "난이도 곡선".
    F: { hp: 1.6, dmg: 1.3, acc: 0 }, // 첫 게이트라 여유를 둔다 (치유사 92%)
    E: { hp: 1.6, dmg: 1.3, acc: 0 }, // 1.9 에서 폐채석장 수호자가 42% 로 무너진다
    D: { hp: 2.4, dmg: 1.7, acc: 0 }, // 가장 쉬웠던 등급. 2.7 에서 하수도 암살자가 67%
    C: { hp: 2.6, dmg: 1.8, acc: 0 }, // 2.8 에서 균열 지대 마법사가 83% — 여유를 둔다
    B: { hp: 2.4, dmg: 1.7, acc: 0 }, // 2.8 에서 심연의 입구 치유사가 67%
    // acc: 적 명중 보정. A급부터 검사·암살자는 회피가 상한(50%)이라 적 공격의 절반이 빗나갔다.
    A: { hp: 1, dmg: 1, acc: 0.25 }, // 게이트별 압박(gates.ts)이 대부분을 맡는다
    S: { hp: 1, dmg: 1, acc: 0.35 },
    SS: { hp: 1, dmg: 1, acc: 0.35 },
  },
  /**
   * 매점 장비 구매가 배율 (장비 등급별). 판매가는 그대로라 사고팔 때의 차이가 골드를 빨아들인다.
   *
   * 기준: 그 등급 장비 한 벌이 그 등급 게이트 한 번 클리어 골드의 절반쯤.
   * (B급 게이트 클리어 11,000~20,000G → B급 방어구 2,800 × 3 = 8,400G)
   * E 이하는 초반 수급 문제가 있었으므로 올리지 않는다. 소모품에는 적용하지 않는다.
   */
  shopMarkup: { F: 1, E: 1, D: 1.5, C: 2, B: 3, A: 4, S: 5, SS: 6 },
  /**
   * 스킬 강화 — 남는 스킬 포인트를 쓰는 곳.
   * 공격·회복 스킬은 위력이, 패시브는 보정치가 오른다. 버프만 거는 스킬과 탐사 스킬은 강화하지 않는다.
   * 다음 단계 비용 = 등급별 기본값 × 다음 단계 번호. (E급 끝까지 1+2+3+4 = 10SP, C급 20SP, A급 30SP)
   */
  skillEnhance: {
    maxLevel: 4,
    powerPerLevel: 0.08,
    passivePerLevel: 0.15,
    baseCost: { F: 1, E: 1, D: 1, C: 2, B: 2, A: 3, S: 3, SS: 3 },
  },
  /**
   * 장비 슬롯 강화 — 골드와 마석을 쓰는 곳.
   * 강화는 슬롯에 붙는다. 장비를 바꿔 끼워도 유지된다. 한 단계마다 그 슬롯 장비의 보정치가 5% 커진다.
   * 슬롯 하나를 끝까지 올리면 약 5만 골드, 네 슬롯이면 약 20만 골드. A·S급 게이트 수입에 맞춘 값이다.
   */
  slotEnhance: {
    maxLevel: 10,
    statPerLevel: 0.05,
    costs: [
      { gold: 200, coreId: 'core_f', count: 5 },
      { gold: 350, coreId: 'core_e', count: 3 },
      { gold: 600, coreId: 'core_e', count: 5 },
      { gold: 1000, coreId: 'core_d', count: 3 },
      { gold: 1700, coreId: 'core_d', count: 5 },
      { gold: 2800, coreId: 'core_c', count: 3 },
      { gold: 4600, coreId: 'core_c', count: 5 },
      { gold: 7500, coreId: 'core_b', count: 3 },
      { gold: 12000, coreId: 'core_b', count: 5 },
      { gold: 19000, coreId: 'core_a', count: 3 },
    ],
  },
} as const;

/** 1차 스탯 + 레벨 → 2차 스탯 */
export function deriveStats(stats: Stats, level: number): DerivedStats {
  return {
    maxHp: Math.round(60 + stats.vit * 12 + level * 10),
    maxMp: Math.round(25 + stats.int * 6 + stats.wil * 4 + level * 2),
    atk: round1(4 + stats.str * 2.0 + stats.agi * 0.5),
    mag: round1(4 + stats.int * 2.2 + stats.wil * 0.3),
    def: round1(2 + stats.vit * 1.2 + stats.str * 0.4),
    res: round1(2 + stats.wil * 1.3 + stats.int * 0.4),
    crit: clamp(0.05 + stats.per * 0.004, 0, BALANCE.critCap),
    critDmg: round2(1.5 + stats.per * 0.004),
    dodge: clamp(0.02 + stats.agi * 0.003, 0, BALANCE.dodgeCap),
    acc: round2(0.9 + stats.per * 0.003),
    speed: round1(10 + stats.agi * 0.8),
    tenacity: clamp(stats.wil * 0.006, 0, BALANCE.tenacityCap),
  };
}

/** 여러 StatModifier를 하나로 합친다. flat은 더하고 pct는 더해서 모은다. */
export function mergeModifiers(mods: readonly StatModifier[]): Required<StatModifier> {
  const flat: Partial<Stats & DerivedStats> = {};
  const pct: Partial<DerivedStats> = {};
  for (const mod of mods) {
    for (const [key, value] of Object.entries(mod.flat ?? {})) {
      const k = key as keyof (Stats & DerivedStats);
      flat[k] = (flat[k] ?? 0) + (value as number);
    }
    for (const [key, value] of Object.entries(mod.pct ?? {})) {
      const k = key as keyof DerivedStats;
      pct[k] = (pct[k] ?? 0) + (value as number);
    }
  }
  return { flat, pct };
}

/**
 * 최종 스탯 계산.
 * 1차 스탯 flat 보정 → 2차 스탯 파생 → 2차 스탯 flat 보정 → pct 보정 순서.
 */
export function applyModifiers(
  baseStats: Stats,
  level: number,
  mods: readonly StatModifier[],
): { stats: Stats; derived: DerivedStats } {
  const { flat, pct } = mergeModifiers(mods);

  const stats = { ...baseStats };
  for (const key of STAT_KEYS) {
    stats[key] = Math.max(0, stats[key] + (flat[key] ?? 0));
  }

  const derived = deriveStats(stats, level);
  for (const key of Object.keys(derived) as (keyof DerivedStats)[]) {
    const withFlat = derived[key] + (flat[key] ?? 0);
    const scaled = withFlat * (1 + (pct[key] ?? 0));
    derived[key] = isRatio(key) ? clampRatio(key, scaled) : Math.max(0, round1(scaled));
  }
  derived.maxHp = Math.max(1, Math.round(derived.maxHp));
  derived.maxMp = Math.max(0, Math.round(derived.maxMp));

  return { stats, derived };
}

const RATIO_KEYS = new Set<keyof DerivedStats>(['crit', 'dodge', 'acc', 'tenacity']);
function isRatio(key: keyof DerivedStats): boolean {
  return RATIO_KEYS.has(key);
}
function clampRatio(key: keyof DerivedStats, value: number): number {
  const cap =
    key === 'crit'
      ? BALANCE.critCap
      : key === 'dodge'
        ? BALANCE.dodgeCap
        : key === 'tenacity'
          ? BALANCE.tenacityCap
          : 2;
  return round2(clamp(value, 0, cap));
}

/** 속성 상성 배율 */
export function elementMultiplier(
  element: Element,
  weaknesses: readonly Element[] = [],
  resistances: readonly Element[] = [],
  immunities: readonly Element[] = [],
): number {
  if (immunities.includes(element)) return BALANCE.immuneMultiplier;
  let mult = 1;
  if (weaknesses.includes(element)) mult *= BALANCE.weakMultiplier;
  if (resistances.includes(element)) mult *= BALANCE.resistMultiplier;
  return mult;
}

/** 방어력에 의한 피해 경감률 0~1 */
export function mitigation(defense: number, attackerLevel: number): number {
  const k = BALANCE.mitigationBase + attackerLevel * BALANCE.mitigationPerLevel;
  return defense / (defense + k);
}

export interface DamageInput {
  /** 스킬 위력. 100이면 공격 스탯 1배 */
  power: number;
  /** 공격 스탯 (atk 또는 mag) */
  attackStat: number;
  /** 방어 스탯 (def 또는 res) */
  defenseStat: number;
  attackerLevel: number;
  critChance: number;
  critMultiplier: number;
  elementMultiplier: number;
  /** 방어 태세 등 추가 배율 */
  extraMultiplier?: number;
}

export interface DamageResult {
  amount: number;
  crit: boolean;
}

export function rollDamage(rng: RngState, input: DamageInput): DamageResult {
  const crit = chance(rng, input.critChance);
  const base = (input.power / 100) * input.attackStat;
  const afterDef = base * (1 - mitigation(input.defenseStat, input.attackerLevel));
  const amount =
    afterDef *
    variance(rng, BALANCE.damageSpread) *
    (crit ? input.critMultiplier : 1) *
    input.elementMultiplier *
    (input.extraMultiplier ?? 1);

  if (input.elementMultiplier === 0) return { amount: 0, crit: false };
  return { amount: Math.max(BALANCE.minDamage, Math.round(amount)), crit };
}

/** 명중 판정. 명중률 대비 회피율. */
export function rollHit(rng: RngState, accuracy: number, dodgeRate: number): boolean {
  const hitChance = clamp(accuracy - dodgeRate, 0.05, 0.99);
  return chance(rng, hitChance);
}

/** 상태이상 적중 판정. 기본 확률에서 대상의 저항을 뺀다. */
export function rollEffect(rng: RngState, baseChance: number, tenacity: number): boolean {
  return chance(rng, clamp(baseChance * (1 - tenacity), 0, 1));
}

/** 레벨 n → n+1 에 필요한 경험치 */
export function expToNextLevel(level: number): number {
  return Math.round(50 * Math.pow(level, 1.45) + 50);
}

/** 레벨업 시 지급되는 스탯 포인트 */
export function statPointsForLevel(level: number): number {
  return level % 5 === 0 ? 7 : 5;
}

/** 레벨업 시 지급되는 스킬 포인트 */
export function skillPointsForLevel(level: number): number {
  return level % 3 === 0 ? 2 : 1;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
export function round1(value: number): number {
  return Math.round(value * 10) / 10;
}
export function round2(value: number): number {
  return Math.round(value * 100) / 100;
}
