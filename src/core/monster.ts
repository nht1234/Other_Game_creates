/**
 * 몬스터 정의와 전투 개체 생성.
 */

import type { ArtRefs } from './art.ts';
import type { AiProfile, Combatant } from './combatant.ts';
import { currentStats } from './combatant.ts';
import type { Element, Rank, StatModifier, Stats } from './types.ts';
import { BALANCE } from './formulas.ts';
import { makeStats } from './types.ts';
import type { RngState } from './rng.ts';
import { int } from './rng.ts';

export interface DropEntry {
  itemId: string;
  /** 드롭 확률 0~1 */
  chance: number;
  min?: number;
  max?: number;
}

/** 몬스터 계열. 의뢰 문구와 도감에서 쓴다. */
export type MonsterFamily = MonsterDef['family'];

export const FAMILY_LABEL: Record<MonsterFamily, string> = {
  beast: '야수형',
  undead: '언데드',
  demon: '악마형',
  golem: '골렘형',
  insect: '충류형',
  humanoid: '인간형',
  spirit: '정령형',
  dragon: '용족',
};

export interface MonsterDef {
  id: string;
  name: string;
  /** 도감용 설명 */
  description: string;
  rank: Rank;
  level: number;
  /** 몬스터 분류 — 특정 분류에 추가 피해를 주는 스킬 등에 쓰인다. */
  family: 'beast' | 'undead' | 'demon' | 'golem' | 'insect' | 'humanoid' | 'spirit' | 'dragon';
  stats: Stats;
  skills: string[];
  weaknesses?: Element[];
  resistances?: Element[];
  immunities?: Element[];
  /** 처치 시 경험치 */
  exp: number;
  /** 처치 시 골드 */
  gold: { min: number; max: number };
  drops?: DropEntry[];
  ai?: AiProfile;
  /** 보스 여부 — 상태이상 저항 보너스와 연출에 쓰인다. */
  boss?: boolean;
  art?: ArtRefs;
  glyph?: string;
}

const DEFAULT_AI: AiProfile = { behavior: 'aggressive', skillChance: 0.45 };

/** 게이트 등급별 난이도 손잡이 — 그 게이트의 적 모두에게 같은 비율로 붙는다 */
function enemyPressure(tier: Rank, gate?: { hp: number; dmg: number }): StatModifier {
  const p = BALANCE.enemyPressure[tier];
  const hp = p.hp * (gate?.hp ?? 1);
  const dmg = p.dmg * (gate?.dmg ?? 1);
  return { flat: { acc: (p as { acc?: number }).acc ?? 0 }, pct: { maxHp: hp - 1, atk: dmg - 1, mag: dmg - 1 } };
}

/** 몬스터 정의 → 전투 개체. levelBonus로 층수에 따른 강화를 준다. */
export function spawnMonster(
  def: MonsterDef,
  /** tier: 이 적이 나오는 게이트의 등급. 없으면 몬스터 자기 등급으로 본다. */
  options: {
    instanceId: string;
    levelBonus?: number;
    suffix?: string;
    tier?: Rank;
    /** 게이트 개별 압박 배율 (등급 배율 위에 곱한다) */
    gatePressure?: { hp: number; dmg: number };
  },
): Combatant {
  const level = def.level + (options.levelBonus ?? 0);
  // 층 보정은 1차 스탯에 비례해서 올린다 (레벨 1당 약 4%)
  const growth = 1 + (options.levelBonus ?? 0) * 0.04;
  const baseStats = makeStats({
    str: Math.round(def.stats.str * growth),
    agi: Math.round(def.stats.agi * growth),
    vit: Math.round(def.stats.vit * growth),
    int: Math.round(def.stats.int * growth),
    per: Math.round(def.stats.per * growth),
    wil: Math.round(def.stats.wil * growth),
  });

  const combatant: Combatant = {
    id: options.instanceId,
    sourceId: def.id,
    name: options.suffix ? `${def.name} ${options.suffix}` : def.name,
    side: 'enemy',
    rank: def.rank,
    level,
    baseStats,
    staticModifiers: [
      ...(def.boss ? [{ flat: { tenacity: 0.25 }, pct: { maxHp: 0.25 } }] : []),
      enemyPressure(options.tier ?? def.rank, options.gatePressure),
    ],
    hp: 0,
    mp: 0,
    effects: [],
    cooldowns: {},
    skills: [...def.skills],
    weaknesses: [...(def.weaknesses ?? [])],
    resistances: [...(def.resistances ?? [])],
    immunities: [...(def.immunities ?? [])],
    gauge: 0,
    defending: false,
    down: false,
    art: def.art,
    glyph: def.glyph,
    ai: def.ai ?? DEFAULT_AI,
  };

  const { derived } = currentStats(combatant);
  combatant.hp = derived.maxHp;
  combatant.mp = derived.maxMp;
  return combatant;
}

/** 처치 보상 */
export function rollMonsterReward(
  rng: RngState,
  def: MonsterDef,
  levelBonus = 0,
): { exp: number; gold: number } {
  const scale = 1 + levelBonus * 0.08;
  return {
    exp: Math.round(def.exp * scale),
    gold: Math.round(int(rng, def.gold.min, def.gold.max) * scale),
  };
}
