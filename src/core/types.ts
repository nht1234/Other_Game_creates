/**
 * 게임 전역에서 공유하는 기본 타입.
 * 여기 있는 타입은 세이브 파일에 직렬화되므로 변경 시 save.ts의 마이그레이션을 함께 본다.
 */

/** 헌터·몬스터·게이트·아이템의 공통 등급 체계 */
export const RANKS = ['F', 'E', 'D', 'C', 'B', 'A', 'S', 'SS'] as const;
export type Rank = (typeof RANKS)[number];

export const RANK_ORDER: Record<Rank, number> = {
  F: 0,
  E: 1,
  D: 2,
  C: 3,
  B: 4,
  A: 5,
  S: 6,
  SS: 7,
};

/** 속성. 몬스터의 저항/약점과 스킬 피해 계산에 쓰인다. */
export const ELEMENTS = [
  'physical',
  'fire',
  'ice',
  'lightning',
  'earth',
  'shadow',
  'holy',
  'poison',
] as const;
export type Element = (typeof ELEMENTS)[number];

export const ELEMENT_LABEL: Record<Element, string> = {
  physical: '물리',
  fire: '화염',
  ice: '냉기',
  lightning: '뇌전',
  earth: '대지',
  shadow: '암흑',
  holy: '신성',
  poison: '독',
};

/** 1차 스탯 */
export const STAT_KEYS = ['str', 'agi', 'vit', 'int', 'per', 'wil'] as const;
export type StatKey = (typeof STAT_KEYS)[number];
export type Stats = Record<StatKey, number>;

export const STAT_LABEL: Record<StatKey, string> = {
  str: '근력',
  agi: '민첩',
  vit: '체력',
  int: '마력',
  per: '감각',
  wil: '의지',
};

/** 2차 스탯 표시 이름 — 장비 수치를 보여 줄 때 쓴다 */
export const DERIVED_LABEL: Record<keyof DerivedStats, string> = {
  maxHp: '최대 체력',
  maxMp: '최대 마나',
  atk: '공격력',
  mag: '마법 공격력',
  def: '방어력',
  res: '마법 저항',
  crit: '치명타 확률',
  critDmg: '치명타 피해',
  dodge: '회피율',
  acc: '명중률',
  speed: '속도',
  tenacity: '상태이상 저항',
};

export const STAT_DESC: Record<StatKey, string> = {
  str: '물리 공격력과 방어력에 관여한다.',
  agi: '행동 속도와 회피율을 올린다.',
  vit: '최대 체력과 방어력을 올린다.',
  int: '마법 공격력과 최대 마나를 올린다.',
  per: '치명타 확률과 명중률을 올린다.',
  wil: '마법 저항과 상태이상 저항을 올린다.',
};

/** 전투 계산에 실제로 쓰이는 2차 스탯 */
export interface DerivedStats {
  maxHp: number;
  maxMp: number;
  /** 물리 공격력 */
  atk: number;
  /** 마법 공격력 */
  mag: number;
  /** 물리 방어력 */
  def: number;
  /** 마법 저항력 */
  res: number;
  /** 치명타 확률 0~1 */
  crit: number;
  /** 치명타 배율 */
  critDmg: number;
  /** 회피율 0~1 */
  dodge: number;
  /** 명중률 0~1 이상 */
  acc: number;
  /** 행동 게이지 충전 속도 */
  speed: number;
  /** 상태이상 저항 0~1 */
  tenacity: number;
}

/** 스탯 수정치. 2차 스탯은 고정값(flat)과 비율(pct) 두 갈래로 쌓인다. */
export interface StatModifier {
  flat?: Partial<Stats & DerivedStats>;
  /** 1.0 = +100%. 합연산으로 누적된 뒤 한 번에 곱해진다. */
  pct?: Partial<DerivedStats>;
}

export const ZERO_STATS: Readonly<Stats> = Object.freeze({
  str: 0,
  agi: 0,
  vit: 0,
  int: 0,
  per: 0,
  wil: 0,
});

export function makeStats(partial: Partial<Stats> = {}): Stats {
  return { ...ZERO_STATS, ...partial };
}

export function addStats(a: Stats, b: Partial<Stats>): Stats {
  const out = { ...a };
  for (const key of STAT_KEYS) out[key] += b[key] ?? 0;
  return out;
}

export function sumStats(list: readonly Partial<Stats>[]): Stats {
  return list.reduce<Stats>((acc, s) => addStats(acc, s), makeStats());
}

export function rankAtLeast(rank: Rank, min: Rank): boolean {
  return RANK_ORDER[rank] >= RANK_ORDER[min];
}

export function nextRank(rank: Rank): Rank | null {
  const i = RANK_ORDER[rank];
  return (RANKS[i + 1] as Rank | undefined) ?? null;
}
