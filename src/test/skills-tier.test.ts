import { beforeEach, describe, expect, it } from 'vitest';
import { registerContent } from '../content/index.ts';
import { TIER_SKILLS, TIER_SKILL_IDS } from '../content/skills-tier.ts';
import { registry } from '../core/registry.ts';
import { RANKS } from '../core/types.ts';
import type { Rank } from '../core/types.ts';

beforeEach(() => {
  registerContent({ force: true });
});

/** 등급별 위력 상한. 이 위로 올리면 밸런스 정책의 선택이 바뀐다. */
const POWER_CAP: Record<Rank, number> = {
  F: 0,
  E: 110,
  D: 150,
  C: 220,
  B: 300,
  A: 340,
  S: 360,
  SS: 0,
};

describe('등급별 스킬 — 선택지', () => {
  it('계열마다 모든 등급에 고를 거리가 있다 (전투 밖 능력 제외)', () => {
    for (const cls of registry.classes.all()) {
      const counts = new Map<Rank, number>();
      for (const id of cls.skillTree) {
        const skill = registry.skills.require(id);
        if (skill.utility) continue;
        counts.set(skill.rank, (counts.get(skill.rank) ?? 0) + 1);
      }
      for (const rank of ['E', 'D', 'C', 'B', 'A', 'S'] as Rank[]) {
        expect(counts.get(rank) ?? 0, `${cls.id} ${rank}급`).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it('추가된 등급 스킬은 등급마다 2~3개씩이다', () => {
    for (const [clsId, ids] of Object.entries(TIER_SKILL_IDS)) {
      const counts = new Map<Rank, number>();
      for (const id of ids) {
        const rank = registry.skills.require(id).rank;
        counts.set(rank, (counts.get(rank) ?? 0) + 1);
      }
      for (const rank of ['E', 'D', 'C', 'B', 'A', 'S'] as Rank[]) {
        const n = counts.get(rank) ?? 0;
        expect(n, `${clsId} ${rank}급`).toBeGreaterThanOrEqual(2);
        expect(n, `${clsId} ${rank}급`).toBeLessThanOrEqual(3);
      }
    }
  });

  it('추가 스킬은 계열 스킬트리에 들어 있다', () => {
    for (const [clsId, ids] of Object.entries(TIER_SKILL_IDS)) {
      const tree = registry.classes.require(clsId).skillTree;
      for (const id of ids) expect(tree, `${clsId} → ${id}`).toContain(id);
    }
  });

  it('스킬 ID는 중복되지 않는다', () => {
    const all = registry.skills.all().map((s) => s.id);
    expect(new Set(all).size).toBe(all.length);
  });
});

describe('등급별 스킬 — 위력 대역', () => {
  it('추가된 공격 스킬은 등급 상한을 넘지 않는다', () => {
    for (const skill of TIER_SKILLS) {
      if (skill.type !== 'active' || skill.power === 0) continue;
      expect(skill.power, `${skill.id} (${skill.rank}급)`).toBeLessThanOrEqual(POWER_CAP[skill.rank]);
    }
  });

  it('추가된 자가 버프와 보호막은 위력이 0이다', () => {
    for (const skill of TIER_SKILLS) {
      const selfOnly = (skill.applies ?? []).length > 0 && skill.target === 'self';
      if (selfOnly) expect(skill.power, skill.id).toBe(0);
    }
  });

  it('추가된 패시브는 보정치를 가진다', () => {
    for (const skill of TIER_SKILLS) {
      if (skill.type !== 'passive') continue;
      expect(skill.passive, skill.id).toBeDefined();
    }
  });

  it('등급이 높을수록 소모 마나가 크다', () => {
    const avgMp = (rank: Rank): number => {
      const actives = TIER_SKILLS.filter((s) => s.type === 'active' && s.rank === rank);
      return actives.reduce((sum, s) => sum + s.mpCost, 0) / actives.length;
    };
    expect(avgMp('E')).toBeLessThan(avgMp('D'));
    expect(avgMp('D')).toBeLessThan(avgMp('C'));
    expect(avgMp('C')).toBeLessThan(avgMp('B'));
    expect(avgMp('B')).toBeLessThan(avgMp('A'));
    expect(avgMp('A')).toBeLessThan(avgMp('S'));
  });
});

describe('미감정 장비 — 게이트 보상', () => {
  it('미감정 장비가 게이트 보상에 들어 있다', () => {
    const withUnid = registry.gates
      .all()
      .filter((g) => (g.clearRewards?.items ?? []).some((i) => registry.items.get(i.itemId)?.unidentified));
    expect(withUnid.length).toBeGreaterThanOrEqual(5);
  });

  it('미감정 장비가 나올 확률은 낮다 (보상의 주인공이 되지 않게)', () => {
    for (const gate of registry.gates.all()) {
      for (const entry of gate.clearRewards?.items ?? []) {
        if (!registry.items.get(entry.itemId)?.unidentified) continue;
        expect(entry.chance, `${gate.id} ${entry.itemId}`).toBeLessThanOrEqual(0.4);
      }
    }
  });

  it('초반 F급 게이트에는 미감정 장비가 나오지 않는다', () => {
    for (const gate of registry.gates.all().filter((g) => g.rank === 'F')) {
      for (const entry of gate.clearRewards?.items ?? []) {
        expect(registry.items.get(entry.itemId)?.unidentified, gate.id).toBeUndefined();
      }
    }
    expect(RANKS.indexOf('F')).toBe(0);
  });
});
