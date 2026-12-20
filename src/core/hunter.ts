/**
 * 헌터(플레이어) — 클래스, 성장, 전투 개체 변환.
 */

import type { ArtRefs } from './art.ts';
import type { Combatant } from './combatant.ts';
import { currentStats } from './combatant.ts';
import { BALANCE, expToNextLevel, skillPointsForLevel, statPointsForLevel } from './formulas.ts';
import type { EquipSlot, ItemDef, StatLine } from './items.ts';
import { EQUIP_SLOTS, derivedValue, fitsSlot } from './items.ts';
import { registry } from './registry.ts';
import { BASIC_ATTACK, DEFEND } from './skills.ts';
import type { SkillDef } from './skills.ts';
import type { DerivedStats, Rank, Stats, StatModifier } from './types.ts';
import { addStats, DERIVED_LABEL, makeStats, nextRank, RANK_ORDER } from './types.ts';

export interface HunterClassDef {
  id: string;
  name: string;
  /** 각성 시 보여줄 설명 */
  description: string;
  /** 한 줄 콘셉트 */
  tagline: string;
  /** 시작 스탯 */
  baseStats: Stats;
  /** 레벨업마다 자동으로 오르는 스탯 (자동 성장분) */
  growth: Partial<Stats>;
  startingSkills: string[];
  /** 이 클래스가 배울 수 있는 스킬 목록 */
  skillTree: string[];
  /** 전투 중 장착 가능한 스킬 수 */
  skillSlots?: number;
  art?: ArtRefs;
  glyph?: string;
}

export interface Hunter {
  id: string;
  name: string;
  classId: string;
  rank: Rank;
  level: number;
  exp: number;
  /** 다음 레벨까지 필요한 경험치 */
  expToNext: number;

  /** 클래스 기본 + 레벨 자동성장 */
  innateStats: Stats;
  /** 플레이어가 직접 찍은 스탯 */
  allocated: Stats;
  statPoints: number;
  skillPoints: number;

  learnedSkills: string[];
  /** 전투에서 쓸 수 있도록 장착한 스킬 */
  equippedSkills: string[];

  /** 슬롯 → 인벤토리 아이템 정의 ID (장비는 인벤토리에서 빠져나와 여기 들어간다) */
  equipment: Record<EquipSlot, string | null>;
  /** 스킬 ID → 강화 단계 (0이면 강화 안 함) */
  skillLevels: Record<string, number>;
  /** 슬롯 → 강화 단계. 장비가 아니라 자리에 붙는다. */
  slotLevels: Record<EquipSlot, number>;

  /** 던전 밖에서도 유지되는 현재 체력/마나 */
  hp: number;
  mp: number;
}

export function emptySlotLevels(): Record<EquipSlot, number> {
  return { weapon: 0, armor: 0, accessory1: 0, accessory2: 0 };
}

/** 보정치 전체에 배율을 곱한다. 강화에 쓴다. */
export function scaleModifier(mod: StatModifier, k: number): StatModifier {
  if (k === 1) return mod;
  const scale = (o: Record<string, number | undefined> | undefined) =>
    o ? Object.fromEntries(Object.entries(o).map(([key, v]) => [key, (v ?? 0) * k])) : undefined;
  return {
    flat: scale(mod.flat as Record<string, number | undefined> | undefined),
    pct: scale(mod.pct as Record<string, number | undefined> | undefined),
  } as StatModifier;
}

export function emptyEquipment(): Record<EquipSlot, string | null> {
  return { weapon: null, armor: null, accessory1: null, accessory2: null };
}

/** 새 헌터를 만든다. */
export function createHunter(params: {
  id: string;
  name: string;
  classId: string;
}): Hunter {
  const cls = registry.classes.require(params.classId);
  const hunter: Hunter = {
    id: params.id,
    name: params.name,
    classId: params.classId,
    rank: 'E',
    level: 1,
    exp: 0,
    expToNext: expToNextLevel(1),
    innateStats: makeStats(cls.baseStats),
    allocated: makeStats(),
    statPoints: 0,
    // 각성 직후 두 번째 스킬을 하나 고를 수 있게 한다
    skillPoints: 1,
    learnedSkills: [...cls.startingSkills],
    equippedSkills: cls.startingSkills.slice(0, cls.skillSlots ?? 4),
    equipment: emptyEquipment(),
    skillLevels: {},
    slotLevels: emptySlotLevels(),
    hp: 1,
    mp: 0,
  };
  const { derived } = hunterStats(hunter);
  hunter.hp = derived.maxHp;
  hunter.mp = derived.maxMp;
  return hunter;
}

/** 장비에서 나오는 보정 */
export function equipmentModifiers(hunter: Hunter): StatModifier[] {
  const mods: StatModifier[] = [];
  for (const slot of EQUIP_SLOTS) {
    const defId = hunter.equipment[slot];
    if (!defId) continue;
    const def = registry.items.get(defId);
    if (!def?.equip) continue;
    const level = hunter.slotLevels?.[slot] ?? 0;
    mods.push(scaleModifier(def.equip.modifier, 1 + BALANCE.slotEnhance.statPerLevel * level));
  }
  return mods;
}

/** 배운 패시브 스킬에서 나오는 보정 */
export function passiveModifiers(hunter: Hunter): StatModifier[] {
  const mods: StatModifier[] = [];
  for (const id of hunter.learnedSkills) {
    const skill = registry.skills.get(id);
    if (skill?.type !== 'passive' || !skill.passive) continue;
    const level = hunter.skillLevels?.[id] ?? 0;
    mods.push(scaleModifier(skill.passive, 1 + BALANCE.skillEnhance.passivePerLevel * level));
  }
  return mods;
}

/** 강화된 액티브 스킬의 위력 배율. 전투 개체에 실려 들어간다. */
function skillPowerOf(hunter: Hunter): Record<string, number> {
  const out: Record<string, number> = {};
  for (const [id, level] of Object.entries(hunter.skillLevels ?? {})) {
    if (level > 0) out[id] = 1 + BALANCE.skillEnhance.powerPerLevel * level;
  }
  return out;
}

export function allStaticModifiers(hunter: Hunter): StatModifier[] {
  return [...equipmentModifiers(hunter), ...passiveModifiers(hunter)];
}

export function baseStatsOf(hunter: Hunter): Stats {
  return addStats(hunter.innateStats, hunter.allocated);
}

/** 장비·패시브까지 반영한 2차 스탯만 꺼낸다. */
export function currentDerived(hunter: Hunter) {
  return hunterStats(hunter).derived;
}

export function hunterStats(hunter: Hunter) {
  const combatant = toCombatant(hunter, { instanceId: '__probe__', keepResources: true });
  return currentStats(combatant);
}

/** 헌터 → 전투 개체 */
export function toCombatant(
  hunter: Hunter,
  options: { instanceId?: string; keepResources?: boolean } = {},
): Combatant {
  const cls = registry.classes.get(hunter.classId);
  const combatant: Combatant = {
    id: options.instanceId ?? hunter.id,
    sourceId: hunter.id,
    name: hunter.name,
    side: 'party',
    rank: hunter.rank,
    level: hunter.level,
    baseStats: baseStatsOf(hunter),
    staticModifiers: allStaticModifiers(hunter),
    hp: hunter.hp,
    mp: hunter.mp,
    effects: [],
    cooldowns: {},
    skills: activeSkills(hunter),
    skillPower: skillPowerOf(hunter),
    weaknesses: [],
    resistances: [],
    immunities: [],
    gauge: 0,
    defending: false,
    down: hunter.hp <= 0,
    art: cls?.art,
    glyph: cls?.glyph,
  };
  if (!options.keepResources) {
    const { derived } = currentStats(combatant);
    combatant.hp = Math.min(hunter.hp, derived.maxHp);
    combatant.mp = Math.min(hunter.mp, derived.maxMp);
  }
  return combatant;
}

/** 전투가 끝난 뒤 체력/마나를 헌터에게 되돌린다. */
export function syncFromCombatant(hunter: Hunter, c: Combatant): void {
  hunter.hp = c.hp;
  hunter.mp = c.mp;
}

/** 장착한 액티브 스킬 + 항상 쓸 수 있는 기본 행동 */
export function activeSkills(hunter: Hunter): string[] {
  const equipped = hunter.equippedSkills.filter((id) => {
    const skill = registry.skills.get(id);
    return skill?.type === 'active';
  });
  return [BASIC_ATTACK.id, ...equipped, DEFEND.id];
}

export function skillSlotCount(hunter: Hunter): number {
  return registry.classes.get(hunter.classId)?.skillSlots ?? 4;
}

// ---------------------------------------------------------------------------
// 성장
// ---------------------------------------------------------------------------

export interface LevelUpResult {
  levelsGained: number;
  statPoints: number;
  skillPoints: number;
  newLevel: number;
}

/** 경험치를 주고 레벨업을 처리한다. */
export function grantExp(hunter: Hunter, amount: number): LevelUpResult {
  const cls = registry.classes.require(hunter.classId);
  let levels = 0;
  let statPoints = 0;
  let skillPoints = 0;

  hunter.exp += Math.max(0, Math.round(amount));
  while (hunter.exp >= hunter.expToNext) {
    hunter.exp -= hunter.expToNext;
    hunter.level += 1;
    levels += 1;
    statPoints += statPointsForLevel(hunter.level);
    skillPoints += skillPointsForLevel(hunter.level);
    hunter.innateStats = addStats(hunter.innateStats, cls.growth);
    hunter.expToNext = expToNextLevel(hunter.level);
  }

  if (levels > 0) {
    hunter.statPoints += statPoints;
    hunter.skillPoints += skillPoints;
    // 레벨업 시 완전 회복
    const { derived } = hunterStats(hunter);
    hunter.hp = derived.maxHp;
    hunter.mp = derived.maxMp;
  }

  return { levelsGained: levels, statPoints, skillPoints, newLevel: hunter.level };
}

/** 스탯 포인트 투자 */
export function allocateStat(hunter: Hunter, key: keyof Stats, amount = 1): boolean {
  if (amount <= 0 || hunter.statPoints < amount) return false;
  hunter.allocated[key] += amount;
  hunter.statPoints -= amount;
  return true;
}

/** 스킬 습득 가능 여부와 사유 */
export function canLearnSkill(hunter: Hunter, skillId: string): { ok: boolean; reason?: string } {
  const skill = registry.skills.get(skillId);
  if (!skill) return { ok: false, reason: '존재하지 않는 스킬입니다' };
  if (hunter.learnedSkills.includes(skillId)) return { ok: false, reason: '이미 배운 스킬입니다' };

  const cls = registry.classes.require(hunter.classId);
  if (!cls.skillTree.includes(skillId)) {
    return { ok: false, reason: `${cls.name} 가 배울 수 없는 스킬입니다` };
  }
  if (RANK_ORDER[hunter.rank] < RANK_ORDER[skill.rank]) {
    return { ok: false, reason: `${skill.rank}급 이상 각성이 필요합니다` };
  }
  const req = skill.requires;
  if (req?.level && hunter.level < req.level) {
    return { ok: false, reason: `레벨 ${req.level} 이상 필요` };
  }
  for (const prereq of req?.skills ?? []) {
    if (!hunter.learnedSkills.includes(prereq)) {
      const name = registry.skills.get(prereq)?.name ?? prereq;
      return { ok: false, reason: `선행 스킬 '${name}' 필요` };
    }
  }
  const cost = skill.cost ?? 1;
  if (hunter.skillPoints < cost) {
    return { ok: false, reason: `스킬 포인트 ${cost} 필요` };
  }
  return { ok: true };
}

export function learnSkill(hunter: Hunter, skillId: string): boolean {
  if (!canLearnSkill(hunter, skillId).ok) return false;
  const skill = registry.skills.require(skillId);
  hunter.skillPoints -= skill.cost ?? 1;
  hunter.learnedSkills.push(skillId);
  // 액티브면 빈 슬롯에 자동 장착
  if (skill.type === 'active' && hunter.equippedSkills.length < skillSlotCount(hunter)) {
    hunter.equippedSkills.push(skillId);
  }
  return true;
}

// ---------------------------------------------------------------------------
// 스킬 강화 — 남는 스킬 포인트를 쓰는 곳
// ---------------------------------------------------------------------------

/** 강화로 달라지는 게 있는 스킬인지. 위력 있는 액티브와 보정치 있는 패시브만. */
export function skillEnhanceable(skill: SkillDef): boolean {
  if (skill.utility) return false;
  if (skill.type === 'passive') return !!skill.passive;
  return skill.power > 0;
}

export function skillLevelOf(hunter: Hunter, skillId: string): number {
  return hunter.skillLevels?.[skillId] ?? 0;
}

export function canEnhanceSkill(
  hunter: Hunter,
  skillId: string,
): { ok: boolean; reason?: string; cost?: number } {
  const skill = registry.skills.get(skillId);
  if (!skill) return { ok: false, reason: '존재하지 않는 스킬입니다' };
  if (!hunter.learnedSkills.includes(skillId)) return { ok: false, reason: '먼저 배워야 합니다' };
  if (!skillEnhanceable(skill)) return { ok: false, reason: '강화할 수 없는 스킬' };
  const level = skillLevelOf(hunter, skillId);
  if (level >= BALANCE.skillEnhance.maxLevel) return { ok: false, reason: '최대 강화' };
  const cost = BALANCE.skillEnhance.baseCost[skill.rank] * (level + 1);
  if (hunter.skillPoints < cost) return { ok: false, reason: `스킬 포인트 ${cost} 필요`, cost };
  return { ok: true, cost };
}

export function enhanceSkill(hunter: Hunter, skillId: string): boolean {
  const check = canEnhanceSkill(hunter, skillId);
  if (!check.ok || check.cost === undefined) return false;
  hunter.skillPoints -= check.cost;
  hunter.skillLevels ??= {};
  hunter.skillLevels[skillId] = skillLevelOf(hunter, skillId) + 1;
  return true;
}

export function equipSkill(hunter: Hunter, skillId: string): boolean {
  if (!hunter.learnedSkills.includes(skillId)) return false;
  if (hunter.equippedSkills.includes(skillId)) return false;
  if (registry.skills.get(skillId)?.type !== 'active') return false;
  if (hunter.equippedSkills.length >= skillSlotCount(hunter)) return false;
  hunter.equippedSkills.push(skillId);
  return true;
}

export function unequipSkill(hunter: Hunter, skillId: string): boolean {
  const i = hunter.equippedSkills.indexOf(skillId);
  if (i < 0) return false;
  hunter.equippedSkills.splice(i, 1);
  return true;
}

/** 각성 등급 상승 조건 */
export const RANK_UP_LEVEL: Record<Rank, number> = {
  // F는 게이트 최하 등급 전용이다. 헌터는 E급으로 각성한다.
  F: 1,
  E: 1,
  D: 10,
  C: 20,
  B: 32,
  A: 46,
  S: 62,
  SS: 80,
};

export function canRankUp(hunter: Hunter): { ok: boolean; reason?: string; target?: Rank } {
  const target = nextRank(hunter.rank);
  if (!target) return { ok: false, reason: '이미 최고 등급입니다' };
  const required = RANK_UP_LEVEL[target];
  if (hunter.level < required) {
    return { ok: false, reason: `레벨 ${required} 이상 필요`, target };
  }
  return { ok: true, target };
}

/** 등급 상승. 보너스 스탯 포인트를 준다. */
export function rankUp(hunter: Hunter): Rank | null {
  const check = canRankUp(hunter);
  if (!check.ok || !check.target) return null;
  hunter.rank = check.target;
  hunter.statPoints += 10;
  hunter.skillPoints += 2;
  return check.target;
}

/** 장비 착용 가능 여부 */
/** 이 장비를 끼울 자리. 빈 자리가 먼저, 없으면 첫 번째로 맞는 자리. */
export function slotFor(hunter: Hunter, def: ItemDef): EquipSlot | undefined {
  return (
    EQUIP_SLOTS.find((slot) => fitsSlot(def, slot) && !hunter.equipment[slot]) ??
    EQUIP_SLOTS.find((slot) => fitsSlot(def, slot))
  );
}

/**
 * 이 장비를 그 자리에 끼우면 실제 2차 스탯이 얼마나 바뀌는지.
 * 장비 자체의 수치가 아니라, 지금 끼고 있는 것과 바꿨을 때의 차이다.
 */
export function equipDelta(hunter: Hunter, def: ItemDef, slot: EquipSlot): StatLine[] {
  const before = currentDerived(hunter);
  const after = currentDerived({ ...hunter, equipment: { ...hunter.equipment, [slot]: def.id } });
  const lines: StatLine[] = [];
  for (const key of Object.keys(DERIVED_LABEL) as (keyof DerivedStats)[]) {
    const d = after[key] - before[key];
    if (Math.abs(d) < 1e-6) continue;
    lines.push({ label: DERIVED_LABEL[key], value: derivedValue(key, d), negative: d < 0 });
  }
  return lines;
}

export function hasSkill(hunter: Hunter, skillId: string): boolean {
  return hunter.learnedSkills.includes(skillId);
}

export function canEquip(hunter: Hunter, def: ItemDef): { ok: boolean; reason?: string } {
  if (def.kind !== 'equipment' || !def.equip) return { ok: false, reason: '장비가 아닙니다' };
  if (def.unidentified) return { ok: false, reason: '감정 전에는 착용할 수 없습니다' };
  const req = def.equip.requires;
  if (req?.level && hunter.level < req.level) {
    return { ok: false, reason: `레벨 ${req.level} 이상 필요` };
  }
  if (req?.rank && RANK_ORDER[hunter.rank] < RANK_ORDER[req.rank]) {
    return { ok: false, reason: `${req.rank}급 이상 각성 필요` };
  }
  return { ok: true };
}
