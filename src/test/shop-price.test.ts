import { beforeEach, describe, expect, it } from 'vitest';
import { registerContent } from '../content/index.ts';
import { buy, buyPrice, createGame, equip, give, sell, sellPrice } from '../core/game.ts';
import { BALANCE } from '../core/formulas.ts';
import { currentDerived, equipDelta, slotFor } from '../core/hunter.ts';
import { modifierLines } from '../core/items.ts';
import { registry } from '../core/registry.ts';

beforeEach(() => {
  registerContent({ force: true });
});

describe('매점 구매가 — 등급별 배율', () => {
  it('장비는 등급 배율이 붙는다', () => {
    for (const id of ['a_field_suit', 'a_beast_hide', 'a_rune_plate', 'a_void_mantle', 'a_aegis_coat']) {
      const def = registry.items.require(id);
      expect(buyPrice(def), id).toBe(Math.round(def.value * BALANCE.shopMarkup[def.rank]));
    }
  });

  it('등급이 높을수록 배율이 크다 (E 이하는 그대로)', () => {
    const m = BALANCE.shopMarkup;
    expect(m.F).toBe(1);
    expect(m.E).toBe(1);
    expect(m.D).toBeGreaterThan(m.E);
    expect(m.C).toBeGreaterThan(m.D);
    expect(m.B).toBeGreaterThan(m.C);
    expect(m.A).toBeGreaterThan(m.B);
    expect(m.S).toBeGreaterThan(m.A);
  });

  it('소모품과 재료에는 배율이 붙지 않는다', () => {
    for (const item of registry.items.all()) {
      if (item.kind === 'equipment') continue;
      expect(buyPrice(item), item.id).toBe(item.value);
    }
  });

  it('판매가는 배율과 상관없이 그대로다 — 사고팔면 골드가 빠진다', () => {
    const def = registry.items.require('a_void_mantle'); // B급
    expect(sellPrice(def)).toBe(Math.round(def.value * 0.4));
    expect(buyPrice(def) - sellPrice(def)).toBeGreaterThan(def.value * 2);
  });

  it('실제 구매에서 배율만큼 골드가 빠진다', () => {
    const g = createGame({ hunterName: '시험', classId: 'blade', seed: 'price' });
    g.hunter.level = 10;
    g.hunter.rank = 'D';
    g.gold = 10_000;
    const def = registry.items.require('a_beast_hide');
    expect(buy(g, 'a_beast_hide', 1)).toBe(true);
    expect(g.gold).toBe(10_000 - buyPrice(def));
    const before = g.gold;
    expect(sell(g, 'a_beast_hide', 1)).toBe(true);
    expect(g.gold - before).toBe(sellPrice(def));
  });

  it('그 등급 장비 한 벌은 그 등급 게이트 클리어 골드의 절반쯤이다', () => {
    for (const rank of ['D', 'C', 'B', 'A'] as const) {
      const gates = registry.gates.all().filter((x) => x.rank === rank);
      const avgGold = gates.reduce((n, x) => n + (x.clearRewards?.gold ?? 0), 0) / gates.length;
      const gear = registry.items
        .all()
        .filter((i) => i.kind === 'equipment' && i.rank === rank && !i.hidden && !i.unidentified);
      const avgPrice = gear.reduce((n, i) => n + buyPrice(i), 0) / gear.length;
      const ratio = avgPrice / avgGold;
      expect(ratio, `${rank}급 ${ratio.toFixed(2)}`).toBeGreaterThan(0.2);
      expect(ratio, `${rank}급 ${ratio.toFixed(2)}`).toBeLessThan(1.2);
    }
  });
});

describe('장비 수치 표시', () => {
  it('보정치를 읽을 수 있는 줄로 바꾼다', () => {
    const cleaver = registry.items.require('w_goblin_cleaver'); // atk 18, str 5, crit pct 0.1
    const lines = modifierLines(cleaver.equip!.modifier);
    expect(lines).toEqual(
      expect.arrayContaining([
        { label: '근력', value: '+5', negative: false },
        { label: '공격력', value: '+18', negative: false },
        { label: '치명타 확률', value: '+10%', negative: false },
      ]),
    );
  });

  it('고정 비율형은 %p, 음수는 음수로 표시한다', () => {
    const dagger = registry.items.require('w_shadow_dagger'); // crit flat 0.08
    expect(modifierLines(dagger.equip!.modifier)).toContainEqual({
      label: '치명타 확률',
      value: '+8%p',
      negative: false,
    });
    const cursed = registry.items.require('w_sword_cursed'); // wil -5
    expect(modifierLines(cursed.equip!.modifier)).toContainEqual({ label: '의지', value: '-5', negative: true });
  });

  it('빈 자리가 있으면 그 자리에 끼운다고 본다', () => {
    const g = createGame({ hunterName: '시험', classId: 'blade', seed: 'slot' });
    g.hunter.equipment.accessory1 = 'acc_mana_ring';
    expect(slotFor(g.hunter, registry.items.require('acc_swift_band'))).toBe('accessory2');
  });

  it('장착 시 변화량은 실제로 끼웠을 때의 차이와 같다', () => {
    const g = createGame({ hunterName: '시험', classId: 'blade', seed: 'delta' });
    g.hunter.level = 20;
    give(g, 'a_beast_hide', 1);
    equip(g, 'a_beast_hide', 'armor');
    const plate = registry.items.require('a_rune_plate');
    const delta = equipDelta(g.hunter, plate, 'armor');

    const before = currentDerived(g.hunter);
    give(g, 'a_rune_plate', 1);
    expect(equip(g, 'a_rune_plate', 'armor')).toBe(true);
    const after = currentDerived(g.hunter);

    const defLine = delta.find((l) => l.label === '방어력');
    expect(defLine?.value).toBe(`+${Math.round((after.def - before.def) * 10) / 10}`);
    expect(delta.every((l) => !l.negative)).toBe(true); // 판금이 가죽보다 다 낫다
  });

  it('미감정 장비는 수치를 비교하지 않는다 (보정치가 비어 있다)', () => {
    const unid = registry.items.require('unid_sword');
    expect(modifierLines(unid.equip!.modifier)).toEqual([]);
  });
});
