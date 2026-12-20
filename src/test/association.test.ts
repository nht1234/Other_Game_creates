import { beforeEach, describe, expect, it } from 'vitest';
import { registerContent } from '../content/index.ts';
import { advance } from '../core/combat.ts';
import {
  acceptQuest,
  act,
  appraise,
  buy,
  buyPrice,
  buyRandom,
  choosePath,
  claimQuest,
  createGame,
  declineQuest,
  enterGate,
  give,
  have,
  acknowledgeEvent,
  restAtCamp,
  sellPrice,
  sell,
  SAVE_VERSION,
} from '../core/game.ts';
import type { GameState } from '../core/game.ts';
import { canEquip, learnSkill } from '../core/hunter.ts';
import { advanceQuest, progressOf, questEligible, rollVisit, createQuestState } from '../core/quests.ts';
import type { QuestDef } from '../core/quests.ts';
import { registry } from '../core/registry.ts';
import { RANDOM_SLOTS, rollRandomShop, shopSections, unlockHint, goodUnlocked } from '../core/shop.ts';
import { createRng } from '../core/rng.ts';
import { migrate } from '../core/save.ts';
import { buildHunter, pickPath } from '../sim/policy.ts';

function newGame(): GameState {
  return createGame({ hunterName: '시험체', classId: 'blade', seed: 'assoc-seed' });
}

/** 공략이 끝날 때까지 자동으로 진행한다. (game.test.ts 와 같은 기준 플레이어) */
function autoRun(state: GameState, maxSteps = 8000): void {
  let guard = 0;
  while (state.run && guard++ < maxSteps) {
    const run = state.run;
    if (run.phase === 'event') {
      acknowledgeEvent(state);
    } else if (run.phase === 'briefing' || run.phase === 'floorCleared') {
      if (run.event) acknowledgeEvent(state);
      else choosePath(state, pickPath(state));
    } else if (run.phase === 'rest') {
      restAtCamp(state);
    } else if (run.phase === 'combat') {
      const combat = run.combat;
      if (!combat) break;
      if (combat.phase === 'awaitingInput') {
        act(state, { type: 'skill', skillId: 'basic_attack' });
      } else {
        advance(combat);
      }
    } else {
      break;
    }
  }
}

beforeEach(() => {
  registerContent({ force: true });
});

// ───────────────────────────────────────────────────────────────────────
describe('협회 의뢰 — 순수 규칙', () => {
  it('조건을 넘지 못한 의뢰는 뽑히지 않는다', () => {
    const g = newGame();
    const tunnel = registry.quests.require('q_tunnel') as QuestDef;
    expect(questEligible(tunnel, g.hunter, [])).toBe(false); // Lv.7 필요
    g.hunter.level = 7;
    expect(questEligible(tunnel, g.hunter, [])).toBe(true);
  });

  it('끝낸 반복 불가 의뢰는 다시 나오지 않고, 반복 의뢰는 나온다', () => {
    const g = newGame();
    const alley = registry.quests.require('q_alley');
    const goblin = registry.quests.require('q_goblin');
    expect(questEligible(alley, g.hunter, ['q_alley'])).toBe(false);
    expect(questEligible(goblin, g.hunter, ['q_goblin'])).toBe(true);
  });

  it('들고 있는 의뢰가 있으면 직원은 찾아오지 않는다', () => {
    const g = newGame();
    const state = createQuestState();
    state.active = { id: 'q_alley', progress: 0 };
    for (let seed = 1; seed < 50; seed += 1) {
      expect(rollVisit(createRng(seed), g.hunter, state)).toBeNull();
    }
  });

  it('직원은 가끔 찾아오고, 찾아온 의뢰는 조건을 만족한다', () => {
    const g = newGame();
    let visits = 0;
    for (let seed = 1; seed <= 200; seed += 1) {
      const offer = rollVisit(createRng(seed), g.hunter, createQuestState());
      if (offer) {
        visits += 1;
        expect(questEligible(registry.quests.require(offer), g.hunter, [])).toBe(true);
      }
    }
    expect(visits).toBeGreaterThan(40); // 대략 45%
    expect(visits).toBeLessThan(140);
  });

  it('처치 진행은 계열이 맞을 때만 오른다', () => {
    const goblin = registry.quests.require('q_goblin'); // 인간형 6마리
    const active = { id: goblin.id, progress: 0 };
    advanceQuest(active, { kind: 'slain', family: 'beast' });
    expect(active.progress).toBe(0);
    advanceQuest(active, { kind: 'slain', family: 'humanoid' });
    advanceQuest(active, { kind: 'slain', family: 'humanoid' });
    expect(active.progress).toBe(2);
  });

  it('납품 진행은 가방에 있는 수로 본다', () => {
    const g = newGame();
    const q = registry.quests.require('q_core_f');
    const active = { id: q.id, progress: 0 };
    give(g, 'core_f', 2);
    const p = progressOf(q, active, g.hunter, (id) => have(g, id));
    expect(p).toEqual({ current: 2, target: 3, ready: false });
    give(g, 'core_f', 5);
    expect(progressOf(q, active, g.hunter, (id) => have(g, id)).ready).toBe(true);
  });
});

// ───────────────────────────────────────────────────────────────────────
describe('협회 의뢰 — 게임 흐름', () => {
  it('수락하면 진행 중이 되고, 거절하면 흔적 없이 사라진다', () => {
    const g = newGame();
    g.quests.offer = 'q_alley';
    expect(acceptQuest(g)).toBe(true);
    expect(g.quests.offer).toBeNull();
    expect(g.quests.active).toEqual({ id: 'q_alley', progress: 0 });

    g.quests.active = null;
    g.quests.offer = 'q_goblin';
    expect(declineQuest(g)).toBe(true);
    expect(g.quests.offer).toBeNull();
    expect(g.quests.active).toBeNull();
    expect(g.quests.done).toEqual([]);
  });

  it('진행 중인 의뢰가 있으면 새 의뢰를 받을 수 없다', () => {
    const g = newGame();
    g.quests.active = { id: 'q_alley', progress: 0 };
    g.quests.offer = 'q_goblin';
    expect(acceptQuest(g)).toBe(false);
    expect(g.quests.offer).toBe('q_goblin');
  });

  it('게이트를 클리어하면 클리어 의뢰가 쌓이고, 끝난 뒤에 보상을 받는다', () => {
    // 기준 플레이어(밸런스 판정과 같은 헌터)로 한다. 맨몸 Lv.1 은 뒷골목의 왕을 못 넘는다.
    const g = buildHunter('blade', 3, 'assoc-seed');
    g.quests.active = { id: 'q_alley', progress: 0 };
    const gold = g.gold;

    expect(enterGate(g, 'gate_alley').ok).toBe(true);
    autoRun(g);
    expect(g.run).toBeNull();
    expect(g.clearedGates.gate_alley).toBe(1);
    expect(g.quests.active?.progress).toBe(1);

    expect(claimQuest(g)).toBe(true);
    expect(g.quests.active).toBeNull();
    expect(g.quests.done).toContain('q_alley');
    expect(g.gold).toBeGreaterThan(gold + 100); // 보상 120G 이상
    expect(have(g, 'potion_small')).toBeGreaterThanOrEqual(2);
  });

  it('조건이 덜 찼으면 보상을 받을 수 없다', () => {
    const g = newGame();
    g.quests.active = { id: 'q_alley', progress: 0 };
    expect(claimQuest(g)).toBe(false);
    expect(g.quests.active).not.toBeNull();
  });

  it('납품 의뢰는 보상을 받을 때 물건을 거둬 간다', () => {
    const g = newGame();
    give(g, 'core_f', 4);
    g.quests.active = { id: 'q_core_f', progress: 0 };
    expect(claimQuest(g)).toBe(true);
    expect(have(g, 'core_f')).toBe(1);
    expect(g.quests.done).toContain('q_core_f'); // 반복 의뢰도 기록은 남는다
  });

  it('레벨 의뢰는 이미 넘은 레벨이면 바로 끝나 있다', () => {
    const g = newGame();
    g.hunter.level = 9;
    g.quests.active = { id: 'q_level8', progress: 0 };
    expect(claimQuest(g)).toBe(true);
    expect(g.quests.done).toEqual(['q_level8']);
    // 끝낸 반복 불가 의뢰는 다시 나오지 않는다
    expect(questEligible(registry.quests.require('q_level8'), g.hunter, g.quests.done)).toBe(false);
  });
});

// ───────────────────────────────────────────────────────────────────────
describe('협회 매점 — 세 구역', () => {
  it('처음에는 등급·레벨 구역의 일부만 열려 있다', () => {
    const g = newGame();
    const [rank, level, random] = shopSections(g.hunter);
    expect(rank!.open.map((x) => x.itemId)).toContain('a_field_suit');
    expect(rank!.locked.length).toBeGreaterThan(0); // D급 이상은 잠겨 있다
    expect(level!.open.map((x) => x.itemId)).toContain('potion_small');
    expect(level!.open.map((x) => x.itemId)).not.toContain('potion_high');
    expect(random!.open).toEqual([]); // 랜덤은 Lv.6 부터
  });

  it('등급이 오르면 등급 매물이 늘고, 레벨이 오르면 레벨 매물이 늘어난다', () => {
    const g = newGame();
    g.hunter.level = 6;
    g.hunter.rank = 'D';
    const [rank, , random] = shopSections(g.hunter);
    expect(rank!.open.map((x) => x.itemId)).toContain('a_beast_hide');
    expect(random!.open.map((x) => x.itemId)).toEqual(
      expect.arrayContaining(['unid_sword', 'potion_mid']),
    );
  });

  it('잠긴 매물은 살 수 없다 — 등급 매물도 레벨 매물도', () => {
    const g = newGame();
    give(g, 'a_beast_hide', 0);
    g.gold = 99999;
    expect(buy(g, 'a_beast_hide', 1)).toBe(false); // D급 전
    expect(buy(g, 'potion_high', 1)).toBe(false); // Lv.14 전
    expect(buy(g, 'potion_small', 1)).toBe(true);
  });

  it('랜덤 매물은 한 번에 칸 수만큼, 같은 것은 한 번만 나온다', () => {
    const g = newGame();
    g.hunter.level = 12;
    g.hunter.rank = 'D';
    for (let seed = 1; seed <= 60; seed += 1) {
      const picked = rollRandomShop(createRng(seed), g.hunter, RANDOM_SLOTS);
      expect(picked.length).toBeLessThanOrEqual(RANDOM_SLOTS);
      expect(new Set(picked).size).toBe(picked.length);
    }
  });

  it('랜덤 매물을 사면 목록에서 빠지고 값만큼 깎인다', () => {
    const g = newGame();
    g.hunter.level = 6;
    g.hunter.rank = 'D';
    g.shop.random = ['potion_mid', 'unid_sword'];
    g.gold = 1000;
    expect(buyRandom(g, 1)).toBe(true);
    expect(g.shop.random).toEqual(['potion_mid']);
    expect(g.gold).toBe(1000 - buyPrice(registry.items.require('unid_sword')));
    expect(have(g, 'unid_sword')).toBe(1);
  });

  it('돈이 모자라면 랜덤 매물은 그대로 남는다', () => {
    const g = newGame();
    g.shop.random = ['unid_sword'];
    g.gold = 1;
    expect(buyRandom(g, 0)).toBe(false);
    expect(g.shop.random).toEqual(['unid_sword']);
  });

  it('미감정 장비는 감정 전에는 헐값에 팔린다', () => {
    const unid = registry.items.require('unid_sword');
    const keen = registry.items.require('w_sword_keen');
    expect(sellPrice(unid)).toBeLessThan(sellPrice(keen));
    const g = newGame();
    give(g, 'unid_sword', 1);
    const before = g.gold;
    expect(sell(g, 'unid_sword', 1)).toBe(true);
    expect(g.gold - before).toBe(sellPrice(unid));
  });
});

// ───────────────────────────────────────────────────────────────────────
describe('미감정 장비와 감정', () => {
  it('미감정 장비는 감정 전에는 착용할 수 없다', () => {
    const g = newGame();
    const unid = registry.items.require('unid_armor');
    const check = canEquip(g.hunter, unid);
    expect(check.ok).toBe(false);
    expect(check.reason).toContain('감정');
  });

  it('감정 스킬이 없으면 감정할 수 없다', () => {
    const g = newGame();
    give(g, 'unid_ring', 1);
    expect(appraise(g, 'unid_ring')).toBe(false);
    expect(have(g, 'unid_ring')).toBe(1);
  });

  it('감정하면 후보 중 하나가 되고, 그 뒤로는 착용할 수 있다', () => {
    const g = newGame();
    g.hunter.level = 8;
    g.hunter.rank = 'D';
    g.hunter.skillPoints = 5;
    expect(learnSkill(g.hunter, 'appraise')).toBe(true);

    give(g, 'unid_ring', 1);
    expect(appraise(g, 'unid_ring')).toBe(true);
    expect(have(g, 'unid_ring')).toBe(0);

    const candidates = registry.items.require('unid_ring').unidentified!.candidates.map((c) => c.id);
    const got = candidates.filter((id) => have(g, id) > 0);
    expect(got).toHaveLength(1);

    const result = registry.items.require(got[0]!);
    expect(result.hidden).toBe(true);
    expect(canEquip(g.hunter, result).ok).toBe(true);
  });

  it('같은 세이브 시드면 같은 정체가 나온다', () => {
    const run = (): string => {
      const g = newGame();
      g.hunter.level = 8;
      g.hunter.rank = 'D';
      g.hunter.skillPoints = 5;
      learnSkill(g.hunter, 'appraise');
      give(g, 'unid_armor', 1);
      appraise(g, 'unid_armor');
      return g.inventory.stacks.map((s) => s.defId).join(',');
    };
    expect(run()).toBe(run());
  });

  it('감정으로만 드러나는 정체는 상점 매물에 나오지 않는다', () => {
    const goods = registry.shopGoods.all().map((g) => g.itemId);
    for (const item of registry.items.all()) {
      if (item.hidden) expect(goods).not.toContain(item.id);
    }
  });
});

// ───────────────────────────────────────────────────────────────────────
describe('세이브 v4 → v5', () => {
  it('의뢰와 매점 상태가 없는 예전 세이브를 빈 상태로 채운다', () => {
    const g = newGame();
    const old = JSON.parse(JSON.stringify(g)) as Record<string, unknown>;
    delete old.quests;
    delete old.shop;
    old.version = 4;

    const migrated = migrate(old);
    expect(migrated.version).toBe(SAVE_VERSION); // v4 → v5 → 이후 버전까지 올라간다
    expect(migrated.quests).toEqual({ offer: null, active: null, done: [] });
    expect(migrated.shop).toEqual({ random: [] });
  });
});

describe('빠진 필드가 있는 세이브', () => {
  it('stats·quests·shop 이 없어도 불러오고, 첫 선택에서 터지지 않는다', () => {
    const g = buildHunter('blade', 3, 'partial-save');
    const raw = JSON.parse(JSON.stringify(g)) as Record<string, unknown>;
    delete raw.stats;
    delete raw.quests;
    delete raw.shop;
    raw.charter = {}; // 모르는 필드는 그대로 둔다
    const loaded = migrate(raw);
    expect(loaded.stats.gatesCleared).toBe(0);
    expect(loaded.quests.active).toBeNull();
    expect(loaded.shop.random).toEqual([]);
    expect(enterGate(loaded, 'gate_alley').ok).toBe(true);
    expect(() => choosePath(loaded, pickPath(loaded))).not.toThrow();
  });
});

// ───────────────────────────────────────────────────────────────────────
describe('매점 구역 잠금 문구', () => {
  it('잠긴 매물은 열리는 조건을 한 줄로 보여 준다', () => {
    const g = newGame();
    const locked = shopSections(g.hunter)[0]!.locked[0]!;
    expect(goodUnlocked(locked, g.hunter)).toBe(false);
    expect(unlockHint(locked)).toMatch(/급 각성 시 열린다/);
  });
});
