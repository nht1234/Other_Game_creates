import { beforeEach, describe, expect, it } from 'vitest';
import { registerContent } from '../content/index.ts';
import { registry, validateContent } from '../core/registry.ts';
import { RANK_ORDER } from '../core/types.ts';
import { EQUIP_SLOTS, fitsSlot } from '../core/items.ts';
import { spawnMonster } from '../core/monster.ts';
import { currentStats } from '../core/combatant.ts';

beforeEach(() => {
  registerContent({ force: true });
});

describe('콘텐츠 무결성', () => {
  it('참조 오류가 없다', () => {
    expect(validateContent()).toEqual([]);
  });

  it('모든 테이블에 항목이 들어 있다', () => {
    expect(registry.classes.size).toBeGreaterThan(0);
    expect(registry.skills.size).toBeGreaterThan(0);
    expect(registry.effects.size).toBeGreaterThan(0);
    expect(registry.items.size).toBeGreaterThan(0);
    expect(registry.monsters.size).toBeGreaterThan(0);
    expect(registry.gates.size).toBeGreaterThan(0);
  });

  it('ID가 중복되면 등록 시 예외가 난다', () => {
    expect(() => registry.effects.register(registry.effects.all()[0]!)).toThrow();
  });
});

describe('스킬 데이터 규약', () => {
  it('액티브 스킬은 대상과 위력 규칙을 지킨다', () => {
    for (const skill of registry.skills.all()) {
      if (skill.type !== 'active') continue;
      expect(skill.hits, `${skill.id}`).toBeGreaterThanOrEqual(0);
      expect(skill.mpCost, `${skill.id}`).toBeGreaterThanOrEqual(0);
      expect(skill.cooldown, `${skill.id}`).toBeGreaterThanOrEqual(0);
      // 피해가 있는 스킬은 타격 횟수가 1 이상이어야 한다
      if (skill.power > 0) expect(skill.hits, `${skill.id}`).toBeGreaterThanOrEqual(1);
    }
  });

  it('전투용 패시브 스킬은 보정치를 가진다', () => {
    // 탐사·감정 스킬(utility)은 전투 밖에서 쓰인다. 보정치가 없는 게 정상이다.
    for (const skill of registry.skills.all()) {
      if (skill.type !== 'passive' || skill.utility) continue;
      expect(skill.passive, `${skill.id}`).toBeDefined();
    }
  });

  it('선행 스킬의 등급이 후속 스킬보다 높지 않다', () => {
    for (const skill of registry.skills.all()) {
      for (const prereqId of skill.requires?.skills ?? []) {
        const prereq = registry.skills.require(prereqId);
        expect(
          RANK_ORDER[prereq.rank],
          `${skill.id} 의 선행 ${prereqId}`,
        ).toBeLessThanOrEqual(RANK_ORDER[skill.rank]);
      }
    }
  });
});

describe('클래스 데이터 규약', () => {
  it('시작 스킬은 스킬트리 안에 있고 액티브다', () => {
    for (const cls of registry.classes.all()) {
      for (const id of cls.startingSkills) {
        expect(cls.skillTree, `${cls.id}`).toContain(id);
        expect(registry.skills.require(id).type).toBe('active');
      }
    }
  });

  it('스킬트리에 액티브와 패시브가 모두 있다', () => {
    for (const cls of registry.classes.all()) {
      const types = cls.skillTree.map((id) => registry.skills.require(id).type);
      expect(types, `${cls.id}`).toContain('active');
      expect(types, `${cls.id}`).toContain('passive');
    }
  });

  it('시작 스탯 총합이 클래스 간에 비슷하다', () => {
    const totals = registry.classes.all().map((c) =>
      Object.values(c.baseStats).reduce((a, b) => a + b, 0),
    );
    expect(Math.max(...totals) - Math.min(...totals)).toBeLessThanOrEqual(2);
  });

  it('레벨업 자동 성장치 총합이 클래스 간에 같다', () => {
    const totals = registry.classes.all().map((c) =>
      Object.values(c.growth).reduce<number>((a, b) => a + (b ?? 0), 0),
    );
    expect(Math.max(...totals) - Math.min(...totals)).toBeLessThanOrEqual(1);
  });
});

describe('아이템 데이터 규약', () => {
  it('장비는 슬롯에 들어간다', () => {
    for (const item of registry.items.all()) {
      if (item.kind !== 'equipment') continue;
      expect(item.equip, `${item.id}`).toBeDefined();
      expect(EQUIP_SLOTS.some((slot) => fitsSlot(item, slot)), `${item.id}`).toBe(true);
      expect(item.stack, `${item.id}`).toBe(1);
    }
  });

  it('소모품은 효과를 가진다', () => {
    for (const item of registry.items.all()) {
      if (item.kind !== 'consumable') continue;
      expect(item.use, `${item.id}`).toBeDefined();
    }
  });

  it('등급이 높을수록 대체로 비싸다', () => {
    const cores = registry.items.all().filter((i) => i.kind === 'core');
    const sorted = [...cores].sort((a, b) => RANK_ORDER[a.rank] - RANK_ORDER[b.rank]);
    for (let i = 1; i < sorted.length; i++) {
      expect(sorted[i]!.value).toBeGreaterThan(sorted[i - 1]!.value);
    }
  });
});

describe('몬스터 데이터 규약', () => {
  it('소환하면 체력이 가득 찬 상태로 나온다', () => {
    for (const def of registry.monsters.all()) {
      const m = spawnMonster(def, { instanceId: 'x' });
      expect(m.hp, `${def.id}`).toBe(currentStats(m).derived.maxHp);
      expect(m.hp, `${def.id}`).toBeGreaterThan(0);
    }
  });

  it('층 보정이 붙으면 더 강해진다', () => {
    for (const def of registry.monsters.all()) {
      const base = spawnMonster(def, { instanceId: 'a' });
      const boosted = spawnMonster(def, { instanceId: 'b', levelBonus: 5 });
      expect(boosted.level, `${def.id}`).toBeGreaterThan(base.level);
      expect(boosted.hp, `${def.id}`).toBeGreaterThanOrEqual(base.hp);
    }
  });

  it('보스는 같은 등급의 일반 몬스터보다 경험치가 많다', () => {
    // 등급을 섞어 비교하면 F급 보스가 S급 잡몹에 밀린다. 등급 안에서 본다.
    const bosses = registry.monsters.all().filter((m) => m.boss);
    expect(bosses.length).toBeGreaterThan(0);
    for (const rank of new Set(bosses.map((m) => m.rank))) {
      const sameRank = registry.monsters.all().filter((m) => m.rank === rank);
      const normals = sameRank.filter((m) => !m.boss);
      if (normals.length === 0) continue;
      const minBossExp = Math.min(...sameRank.filter((m) => m.boss).map((m) => m.exp));
      const maxNormalExp = Math.max(...normals.map((m) => m.exp));
      expect(minBossExp, `${rank}급`).toBeGreaterThan(maxNormalExp);
    }
  });

  it('약점과 저항이 겹치지 않는다', () => {
    for (const def of registry.monsters.all()) {
      for (const w of def.weaknesses ?? []) {
        expect(def.resistances ?? [], `${def.id}`).not.toContain(w);
      }
    }
  });
});

describe('게이트 데이터 규약', () => {
  it('층 수와 레벨 조건이 등급 순서를 따른다', () => {
    const gates = [...registry.gates.all()].sort(
      (a, b) => RANK_ORDER[a.rank] - RANK_ORDER[b.rank],
    );
    for (let i = 1; i < gates.length; i++) {
      expect(gates[i]!.requiredLevel).toBeGreaterThanOrEqual(gates[i - 1]!.requiredLevel);
    }
  });

  it('권장 레벨이 입장 제한 레벨 이상이다', () => {
    for (const gate of registry.gates.all()) {
      expect(gate.recommendedLevel, `${gate.id}`).toBeGreaterThanOrEqual(gate.requiredLevel);
    }
  });

  it('모든 층에서 뽑을 수 있는 조우가 존재한다', () => {
    for (const gate of registry.gates.all()) {
      for (let floor = 1; floor < gate.floors; floor++) {
        const pool = gate.encounters.filter((e) => {
          const min = e.floors?.min ?? 1;
          const max = e.floors?.max ?? Number.MAX_SAFE_INTEGER;
          return floor >= min && floor <= max;
        });
        expect(pool.length, `${gate.id} ${floor}층`).toBeGreaterThan(0);
      }
    }
  });

  it('보스가 지정되어 있다', () => {
    for (const gate of registry.gates.all()) {
      expect(gate.boss.length, `${gate.id}`).toBeGreaterThan(0);
      for (const id of gate.boss) {
        expect(registry.monsters.require(id).boss, `${gate.id} 보스 ${id}`).toBe(true);
      }
    }
  });

  it('선행 게이트가 자기 자신이 아니다', () => {
    for (const gate of registry.gates.all()) {
      expect(gate.requires ?? []).not.toContain(gate.id);
    }
  });
});

describe('게이트 화면 테마', () => {
  it('모든 게이트가 테마를 갖고, 색은 #rrggbb 다', () => {
    registerContent({ force: true });
    for (const gate of registry.gates.all()) {
      expect(gate.ui, gate.id).toBeDefined();
      expect(gate.ui?.accent, gate.id).toMatch(/^#[0-9a-f]{6}$/i);
      expect(gate.ui?.accent2, gate.id).toMatch(/^#[0-9a-f]{6}$/i);
      expect((gate.ui?.mood ?? '').length, gate.id).toBeGreaterThan(0);
    }
  });

  it('같은 등급 안에서 이웃한 게이트끼리 테마가 똑같지 않다', () => {
    registerContent({ force: true });
    const gates = registry.gates.all();
    for (let i = 1; i < gates.length; i += 1) {
      const a = gates[i - 1]?.ui;
      const b = gates[i]?.ui;
      if (!a || !b || gates[i - 1]?.rank !== gates[i]?.rank) continue;
      expect(`${a.frame}/${a.fx}/${a.accent}`, gates[i]?.id).not.toBe(`${b.frame}/${b.fx}/${b.accent}`);
    }
  });
});

