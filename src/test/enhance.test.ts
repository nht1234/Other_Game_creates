import { beforeEach, describe, expect, it } from 'vitest';
import { registerContent } from '../content/index.ts';
import { advance } from '../core/combat.ts';
import {
  act,
  canEnhanceSlot,
  choosePath,
  createGame,
  enhanceSlot,
  enterGate,
  equip,
  give,
  have,
  slotEnhanceCost,
  SAVE_VERSION,
} from '../core/game.ts';
import type { GameState } from '../core/game.ts';
import { BALANCE } from '../core/formulas.ts';
import {
  canEnhanceSkill,
  currentDerived,
  enhanceSkill,
  skillEnhanceable,
  skillLevelOf,
  toCombatant,
} from '../core/hunter.ts';
import { registry } from '../core/registry.ts';
import { migrate } from '../core/save.ts';

beforeEach(() => {
  registerContent({ force: true });
});

function newGame(seed = 'enh'): GameState {
  return createGame({ hunterName: '시험', classId: 'blade', seed });
}

describe('스킬 강화', () => {
  it('비용은 등급 기본값 × 다음 단계다 (E급: 1, 2, 3, 4)', () => {
    const g = newGame();
    g.hunter.skillPoints = 100;
    const costs: number[] = [];
    for (let i = 0; i < BALANCE.skillEnhance.maxLevel; i++) {
      costs.push(canEnhanceSkill(g.hunter, 'slash').cost ?? -1);
      expect(enhanceSkill(g.hunter, 'slash')).toBe(true);
    }
    expect(costs).toEqual([1, 2, 3, 4]);
    expect(g.hunter.skillPoints).toBe(100 - 10);
    expect(skillLevelOf(g.hunter, 'slash')).toBe(4);
  });

  it('최대 단계를 넘을 수 없고, 포인트가 모자라면 안 된다', () => {
    const g = newGame();
    g.hunter.skillPoints = 0;
    expect(canEnhanceSkill(g.hunter, 'slash').ok).toBe(false);
    g.hunter.skillPoints = 100;
    for (let i = 0; i < 4; i++) enhanceSkill(g.hunter, 'slash');
    expect(enhanceSkill(g.hunter, 'slash')).toBe(false);
    expect(canEnhanceSkill(g.hunter, 'slash').reason).toBe('최대 강화');
  });

  it('배우지 않은 스킬, 버프만 거는 스킬, 탐사 스킬은 강화할 수 없다', () => {
    const g = newGame();
    g.hunter.skillPoints = 100;
    expect(canEnhanceSkill(g.hunter, 'whirlwind').ok).toBe(false); // 미습득
    expect(skillEnhanceable(registry.skills.require('battle_cry'))).toBe(false); // 버프만
    expect(skillEnhanceable(registry.skills.require('sense_danger'))).toBe(false); // 탐사
    expect(skillEnhanceable(registry.skills.require('sword_mastery'))).toBe(true); // 패시브
  });

  it('강화한 액티브 스킬은 전투 개체에 위력 배율로 실린다', () => {
    const g = newGame();
    g.hunter.skillPoints = 100;
    enhanceSkill(g.hunter, 'slash');
    enhanceSkill(g.hunter, 'slash');
    const c = toCombatant(g.hunter);
    expect(c.skillPower?.slash).toBeCloseTo(1 + BALANCE.skillEnhance.powerPerLevel * 2);
  });

  it('같은 시드라면 강화한 쪽의 첫 타격 피해가 더 크다', () => {
    const firstHit = (level: number): number => {
      const g = newGame('enh-hit');
      g.hunter.skillPoints = 100;
      for (let i = 0; i < level; i++) enhanceSkill(g.hunter, 'slash');
      enterGate(g, 'gate_alley');
      choosePath(g, 0);
      const combat = g.run?.combat;
      if (!combat) throw new Error('전투가 시작되지 않았다');
      let guard = 0;
      while (combat.phase !== 'awaitingInput' && guard++ < 50) advance(combat);
      const from = combat.log.length;
      act(g, { type: 'skill', skillId: 'slash' }, { deferSettle: true });
      const hit = combat.log.slice(from).find((e) => e.type === 'damage' && e.actorId === 'player');
      return hit && hit.type === 'damage' ? hit.amount : 0;
    };
    const base = firstHit(0);
    const boosted = firstHit(4);
    expect(base).toBeGreaterThan(0);
    expect(boosted).toBeGreaterThan(base);
  });

  it('강화한 패시브는 보정치가 커진다', () => {
    const g = newGame();
    g.hunter.level = 10;
    g.hunter.skillPoints = 100;
    g.hunter.learnedSkills.push('sword_mastery');
    const before = currentDerived(g.hunter).atk;
    enhanceSkill(g.hunter, 'sword_mastery');
    enhanceSkill(g.hunter, 'sword_mastery');
    expect(currentDerived(g.hunter).atk).toBeGreaterThan(before);
  });
});

describe('장비 슬롯 강화', () => {
  it('단계마다 골드와 마석을 내고, 표에 적힌 대로 비싸진다', () => {
    const costs = BALANCE.slotEnhance.costs;
    expect(costs).toHaveLength(BALANCE.slotEnhance.maxLevel);
    for (let i = 1; i < costs.length; i++) {
      expect(costs[i]!.gold).toBeGreaterThan(costs[i - 1]!.gold);
    }
    for (const c of costs) expect(registry.items.has(c.coreId), c.coreId).toBe(true);
  });

  it('골드와 마석이 있어야 강화되고, 둘 다 빠져나간다', () => {
    const g = newGame();
    g.gold = 0;
    expect(canEnhanceSlot(g, 'weapon').ok).toBe(false);
    g.gold = 1000;
    expect(canEnhanceSlot(g, 'weapon').reason).toContain('마석');
    give(g, 'core_f', 10);
    const cost = slotEnhanceCost(g, 'weapon')!;
    expect(enhanceSlot(g, 'weapon')).toBe(true);
    expect(g.gold).toBe(1000 - cost.gold);
    expect(have(g, 'core_f')).toBe(10 - cost.count);
    expect(g.hunter.slotLevels.weapon).toBe(1);
  });

  it('강화한 자리의 장비 보정치가 커지고, 장비를 바꿔도 강화는 남는다', () => {
    const g = newGame();
    g.hunter.level = 10;
    give(g, 'w_training_sword', 1);
    equip(g, 'w_training_sword', 'weapon');
    const before = currentDerived(g.hunter).atk;

    g.hunter.slotLevels.weapon = 5;
    const boosted = currentDerived(g.hunter).atk;
    expect(boosted).toBeGreaterThan(before);

    give(g, 'w_goblin_cleaver', 1);
    equip(g, 'w_goblin_cleaver', 'weapon');
    expect(g.hunter.slotLevels.weapon).toBe(5);
  });

  it('최대 단계에서는 더 올라가지 않는다', () => {
    const g = newGame();
    g.hunter.slotLevels.armor = BALANCE.slotEnhance.maxLevel;
    g.gold = 1_000_000;
    expect(slotEnhanceCost(g, 'armor')).toBeNull();
    expect(enhanceSlot(g, 'armor')).toBe(false);
  });
});

describe('세이브 v5 → v6', () => {
  it('강화 기록이 없는 예전 헌터를 0단계로 채운다', () => {
    const g = newGame();
    const old = JSON.parse(JSON.stringify(g)) as Record<string, unknown>;
    const hunter = old.hunter as Record<string, unknown>;
    delete hunter.skillLevels;
    delete hunter.slotLevels;
    old.version = 5;
    const migrated = migrate(old);
    expect(migrated.version).toBe(SAVE_VERSION);
    expect(migrated.hunter.skillLevels).toEqual({});
    expect(migrated.hunter.slotLevels).toEqual({ weapon: 0, armor: 0, accessory1: 0, accessory2: 0 });
  });
});
