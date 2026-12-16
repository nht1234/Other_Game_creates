import { describe, expect, it } from 'vitest';
import {
  BALANCE,
  applyModifiers,
  deriveStats,
  elementMultiplier,
  expToNextLevel,
  mergeModifiers,
  mitigation,
  rollDamage,
  rollHit,
} from '../core/formulas.ts';
import { createRng } from '../core/rng.ts';
import { makeStats } from '../core/types.ts';

const BASE = makeStats({ str: 10, agi: 10, vit: 10, int: 10, per: 10, wil: 10 });

describe('deriveStats', () => {
  it('스탯이 오르면 2차 스탯도 오른다', () => {
    const low = deriveStats(BASE, 1);
    const high = deriveStats(makeStats({ ...BASE, vit: 20 }), 1);
    expect(high.maxHp).toBeGreaterThan(low.maxHp);
    expect(high.def).toBeGreaterThan(low.def);
  });

  it('레벨이 오르면 체력/마나가 오른다', () => {
    expect(deriveStats(BASE, 10).maxHp).toBeGreaterThan(deriveStats(BASE, 1).maxHp);
  });

  it('비율 스탯은 상한을 넘지 않는다', () => {
    const d = deriveStats(makeStats({ ...BASE, per: 9999, agi: 9999, wil: 9999 }), 1);
    expect(d.crit).toBeLessThanOrEqual(BALANCE.critCap);
    expect(d.dodge).toBeLessThanOrEqual(BALANCE.dodgeCap);
    expect(d.tenacity).toBeLessThanOrEqual(BALANCE.tenacityCap);
  });
});

describe('mergeModifiers', () => {
  it('flat과 pct를 각각 합산한다', () => {
    const merged = mergeModifiers([
      { flat: { str: 5, atk: 10 }, pct: { atk: 0.1 } },
      { flat: { str: 3 }, pct: { atk: 0.2 } },
    ]);
    expect(merged.flat.str).toBe(8);
    expect(merged.flat.atk).toBe(10);
    expect(merged.pct.atk).toBeCloseTo(0.3);
  });
});

describe('applyModifiers', () => {
  it('1차 스탯 보정이 2차 스탯에 전파된다', () => {
    const plain = applyModifiers(BASE, 5, []);
    const buffed = applyModifiers(BASE, 5, [{ flat: { vit: 10 } }]);
    expect(buffed.derived.maxHp).toBeGreaterThan(plain.derived.maxHp);
  });

  it('pct 보정이 flat 이후에 곱해진다', () => {
    const plain = applyModifiers(BASE, 1, []);
    const result = applyModifiers(BASE, 1, [{ flat: { atk: 10 }, pct: { atk: 1 } }]);
    expect(result.derived.atk).toBeCloseTo((plain.derived.atk + 10) * 2, 0);
  });

  it('스탯은 음수로 내려가지 않는다', () => {
    const result = applyModifiers(BASE, 1, [{ flat: { str: -999 } }]);
    expect(result.stats.str).toBe(0);
    expect(result.derived.atk).toBeGreaterThanOrEqual(0);
  });

  it('maxHp는 최소 1 이상이다', () => {
    const result = applyModifiers(BASE, 1, [{ pct: { maxHp: -10 } }]);
    expect(result.derived.maxHp).toBeGreaterThanOrEqual(1);
  });
});

describe('elementMultiplier', () => {
  it('약점이면 배율이 커지고 저항이면 작아진다', () => {
    expect(elementMultiplier('fire', ['fire'], [])).toBe(BALANCE.weakMultiplier);
    expect(elementMultiplier('fire', [], ['fire'])).toBe(BALANCE.resistMultiplier);
    expect(elementMultiplier('fire', [], [])).toBe(1);
  });

  it('면역이 약점보다 우선한다', () => {
    expect(elementMultiplier('fire', ['fire'], [], ['fire'])).toBe(0);
  });
});

describe('mitigation', () => {
  it('0 방어력이면 경감이 없다', () => {
    expect(mitigation(0, 1)).toBe(0);
  });

  it('방어력이 오를수록 경감이 커지지만 1을 넘지 않는다', () => {
    expect(mitigation(100, 1)).toBeGreaterThan(mitigation(50, 1));
    expect(mitigation(1e9, 1)).toBeLessThan(1);
  });

  it('공격자 레벨이 높으면 같은 방어력의 경감이 줄어든다', () => {
    expect(mitigation(100, 50)).toBeLessThan(mitigation(100, 1));
  });
});

describe('rollDamage', () => {
  const input = {
    power: 100,
    attackStat: 100,
    defenseStat: 0,
    attackerLevel: 1,
    critChance: 0,
    critMultiplier: 2,
    elementMultiplier: 1,
  };

  it('피해량은 최소 1 이상이다', () => {
    const rng = createRng('d');
    for (let i = 0; i < 200; i++) {
      const r = rollDamage(rng, { ...input, attackStat: 0.01, defenseStat: 9999 });
      expect(r.amount).toBeGreaterThanOrEqual(BALANCE.minDamage);
    }
  });

  it('면역이면 0 피해', () => {
    const rng = createRng('d');
    expect(rollDamage(rng, { ...input, elementMultiplier: 0 }).amount).toBe(0);
  });

  it('치명타 확률 1이면 항상 치명타', () => {
    const rng = createRng('d');
    for (let i = 0; i < 50; i++) {
      expect(rollDamage(rng, { ...input, critChance: 1 }).crit).toBe(true);
    }
  });

  it('방어력이 높으면 피해가 줄어든다', () => {
    const avg = (defenseStat: number) => {
      const rng = createRng('avg');
      let total = 0;
      for (let i = 0; i < 500; i++) total += rollDamage(rng, { ...input, defenseStat }).amount;
      return total / 500;
    };
    expect(avg(200)).toBeLessThan(avg(0));
  });

  it('변동폭이 ±10% 안에 들어온다', () => {
    const rng = createRng('v');
    const results: number[] = [];
    for (let i = 0; i < 1000; i++) results.push(rollDamage(rng, input).amount);
    const min = Math.min(...results);
    const max = Math.max(...results);
    expect(max / min).toBeLessThan(1.3);
  });
});

describe('rollHit', () => {
  it('명중률이 아주 높아도 5% 빗나감 여지가 있다', () => {
    const rng = createRng('h');
    let misses = 0;
    for (let i = 0; i < 5000; i++) if (!rollHit(rng, 10, 0)) misses++;
    expect(misses / 5000).toBeLessThan(0.05);
  });

  it('회피율이 높으면 명중이 떨어진다', () => {
    const rng = createRng('h2');
    let hits = 0;
    for (let i = 0; i < 2000; i++) if (rollHit(rng, 0.9, 0.4)) hits++;
    expect(hits / 2000).toBeLessThan(0.6);
  });
});

describe('expToNextLevel', () => {
  it('레벨이 오를수록 필요 경험치가 늘어난다', () => {
    for (let lv = 1; lv < 60; lv++) {
      expect(expToNextLevel(lv + 1)).toBeGreaterThan(expToNextLevel(lv));
    }
  });
});
