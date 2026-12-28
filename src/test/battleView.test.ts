/**
 * 전투 연출 계층 테스트.
 *
 * 핵심은 "엔진을 건드리지 않고, 로그만으로 중간 상태를 복원할 수 있는가"다.
 * 시작 스냅샷에서 전체 로그를 되먹이면 엔진의 최종 상태와 같아져야 한다.
 */

import { beforeEach, describe, expect, it } from 'vitest';
import { registerContent } from '../content/index.ts';
import {
  advance,
  createCombat,
  find,
  GAUGE_MAX,
  previewTurnOrder,
  submitCommand,
  type CombatState,
} from '../core/combat.ts';
import type { Combatant } from '../core/combatant.ts';
import { currentStats } from '../core/combatant.ts';
import { spawnMonster } from '../core/monster.ts';
import { registry } from '../core/registry.ts';
import { makeStats } from '../core/types.ts';
import { applyEvent, cutInTier, durationOf, startView, syncToEngine } from '../ui/battle/view.ts';

function fighter(overrides: Partial<Combatant> = {}): Combatant {
  const c: Combatant = {
    id: 'player',
    sourceId: 'player',
    name: '테스트 헌터',
    side: 'party',
    rank: 'E',
    level: 10,
    baseStats: makeStats({ str: 20, agi: 14, vit: 20, int: 10, per: 12, wil: 10 }),
    staticModifiers: [],
    hp: 1,
    mp: 1,
    effects: [],
    cooldowns: {},
    skills: ['basic_attack', 'slash', 'defend'],
    weaknesses: [],
    resistances: [],
    immunities: [],
    gauge: 0,
    defending: false,
    down: false,
    ...overrides,
  };
  const { derived } = currentStats(c);
  c.hp = derived.maxHp;
  c.mp = derived.maxMp;
  return c;
}

function battle(): CombatState {
  const party = [fighter()];
  const enemies = [
    spawnMonster(registry.monsters.require('goblin'), { instanceId: 'e1' }),
    spawnMonster(registry.monsters.require('goblin'), { instanceId: 'e2' }),
  ];
  const state = createCombat(party, enemies, 'view-test');
  advance(state);
  return state;
}

describe('previewTurnOrder', () => {
  beforeEach(() => registerContent({ force: true }));

  it('요청한 개수만큼 순서를 내놓는다', () => {
    const state = battle();
    expect(previewTurnOrder(state, 6)).toHaveLength(6);
  });

  it('지금 행동 중인 개체가 맨 앞에 온다', () => {
    const state = battle();
    const order = previewTurnOrder(state, 4);
    expect(order[0]).toBe(state.activeId);
  });

  it('쓰러진 개체는 순서에 넣지 않는다', () => {
    const state = battle();
    const target = find(state, 'e1');
    if (target) {
      target.hp = 0;
      target.down = true;
    }
    expect(previewTurnOrder(state, 8)).not.toContain('e1');
  });

  it('빠른 쪽이 더 자주 나온다', () => {
    const party = [fighter({ baseStats: makeStats({ agi: 60, vit: 30 }) })];
    const enemies = [spawnMonster(registry.monsters.require('cave_rat'), { instanceId: 'e1' })];
    const state = createCombat(party, enemies, 'speed');
    const order = previewTurnOrder(state, 10);
    const mine = order.filter((id) => id === 'player').length;
    expect(mine).toBeGreaterThan(order.length - mine);
  });

  it('엔진 상태를 바꾸지 않는다', () => {
    const state = battle();
    const before = state.combatants.map((c) => `${c.id}:${c.gauge}`).join('|');
    previewTurnOrder(state, 20);
    expect(state.combatants.map((c) => `${c.id}:${c.gauge}`).join('|')).toBe(before);
  });

  it('끝난 전투에서는 빈 배열', () => {
    const state = battle();
    state.phase = 'ended';
    expect(previewTurnOrder(state)).toEqual([]);
  });
});

describe('전투 시작 스냅샷', () => {
  beforeEach(() => registerContent({ force: true }));

  it('createCombat이 모든 개체의 시작 체력/마나를 기록한다', () => {
    const state = battle();
    for (const c of state.combatants) {
      expect(state.start[c.id]).toBeDefined();
    }
  });

  it('첫 턴이 지나도 시작값은 그대로다', () => {
    const state = battle();
    const player = find(state, 'player');
    const startHp = state.start['player']?.hp ?? 0;
    if (player) player.hp -= 10;
    expect(state.start['player']?.hp).toBe(startHp);
    expect(player?.hp).toBe(startHp - 10);
  });
});

describe('로그 되먹이기', () => {
  beforeEach(() => registerContent({ force: true }));

  it('시작 지점은 아직 아무 일도 일어나지 않은 상태다', () => {
    const state = battle();
    const view = startView(state);
    expect(view.played).toBe(0);
    expect(view.units['player']?.hp).toBe(state.start['player']?.hp);
    expect(view.units['player']?.effects).toEqual([]);
  });

  it('전체 로그를 되먹이면 엔진의 최종 체력과 일치한다', () => {
    const state = battle();
    // 전투가 끝날 때까지 평타만 친다
    let guard = 0;
    while (state.phase === 'awaitingInput' && guard++ < 50) {
      const foe = state.combatants.find((c) => c.side === 'enemy' && !c.down);
      submitCommand(state, {
        type: 'skill',
        skillId: 'basic_attack',
        targetId: foe?.id,
      });
    }

    let view = startView(state);
    for (const event of state.log) {
      view = applyEvent({ ...view, played: view.played + 1 }, event, (id) => find(state, id));
    }

    expect(view.played).toBe(state.log.length);
    for (const c of state.combatants) {
      expect(view.units[c.id]?.hp).toBe(c.hp);
      expect(view.units[c.id]?.down).toBe(c.down);
    }
  });

  it('피해 이벤트는 체력을 깎고 팝업을 남긴다', () => {
    const state = battle();
    let view = startView(state);
    const before = view.units['e1']?.hp ?? 0;
    view = applyEvent(
      view,
      {
        type: 'damage',
        actorId: 'player',
        targetId: 'e1',
        amount: 7,
        crit: false,
        element: 'physical',
        text: '7의 피해',
      },
      (id) => find(state, id),
    );
    expect(view.units['e1']?.hp).toBe(before - 7);
    expect(view.popups.at(-1)?.text).toBe('7');
    expect(view.shake).toBeGreaterThan(0);
  });

  it('회복은 최대 체력을 넘지 않는다', () => {
    const state = battle();
    let view = startView(state);
    view = applyEvent(
      view,
      { type: 'heal', actorId: 'player', targetId: 'player', amount: 9999, text: '회복' },
      (id) => find(state, id),
    );
    const max = currentStats(find(state, 'player') as Combatant).derived.maxHp;
    expect(view.units['player']?.hp).toBe(max);
  });

  it('체력은 0 아래로 내려가지 않는다', () => {
    const state = battle();
    let view = startView(state);
    view = applyEvent(
      view,
      {
        type: 'damage',
        actorId: 'e1',
        targetId: 'player',
        amount: 99999,
        crit: true,
        element: 'physical',
        text: '치명타',
      },
      (id) => find(state, id),
    );
    expect(view.units['player']?.hp).toBe(0);
  });

  it('syncToEngine은 누적 오차를 엔진 값으로 덮어쓴다', () => {
    const state = battle();
    let view = startView(state);
    const unit = view.units['player'];
    if (unit) view.units['player'] = { ...unit, hp: 3 };
    view = syncToEngine(view, state);
    expect(view.units['player']?.hp).toBe(find(state, 'player')?.hp);
    expect(view.played).toBe(state.log.length);
  });

  it('모든 이벤트 종류에 재생 시간이 있다', () => {
    const state = battle();
    submitCommand(state, { type: 'skill', skillId: 'basic_attack', targetId: 'e1' });
    for (const event of state.log) {
      expect(durationOf(event)).toBeGreaterThanOrEqual(0);
    }
  });

  it('게이지 최대치는 양수다', () => {
    expect(GAUGE_MAX).toBeGreaterThan(0);
  });
});

describe('컷인', () => {
  beforeEach(() => registerContent({ force: true }));

  const lookupOf = (units: Combatant[]) => (id: string) => units.find((u) => u.id === id);

  it('흔한 기술과 기본 공격에는 컷인이 없다', () => {
    const hero = fighter();
    const look = lookupOf([hero]);
    expect(cutInTier({ type: 'skill', actorId: 'player', skillId: 'basic_attack', text: '' }, look, null)).toBe('none');
    expect(cutInTier({ type: 'skill', actorId: 'player', skillId: 'slash', text: '' }, look, null)).toBe('none');
  });

  it('C급 이상 기술은 컷인, A급 이상은 필살기', () => {
    const hero = fighter({ skills: ['executioner', 'judgment_cut'] });
    const look = lookupOf([hero]);
    expect(cutInTier({ type: 'skill', actorId: 'player', skillId: 'executioner', text: '' }, look, null)).toBe('skill');
    expect(cutInTier({ type: 'skill', actorId: 'player', skillId: 'judgment_cut', text: '' }, look, null)).toBe('ultimate');
  });

  it('보스가 있으면 전투 시작이 보스 등장이 되고, 보스 기술에도 컷인이 붙는다', () => {
    const boss = spawnMonster(registry.monsters.require('gate_sovereign'), { instanceId: 'b1' });
    const mob = spawnMonster(registry.monsters.require('goblin'), { instanceId: 'm1' });
    const look = lookupOf([boss, mob]);
    expect(cutInTier({ type: 'battle-start', text: '' }, look, 'b1')).toBe('boss');
    expect(cutInTier({ type: 'battle-start', text: '' }, look, null)).toBe('none');
    const bossSkill = boss.skills.find((s) => s !== 'basic_attack') ?? 'basic_attack';
    expect(cutInTier({ type: 'skill', actorId: 'b1', skillId: bossSkill, text: '' }, look, 'b1')).toBe('skill');
    expect(cutInTier({ type: 'skill', actorId: 'm1', skillId: mob.skills[0] ?? 'basic_attack', text: '' }, look, 'b1')).toBe('none');
  });

  it('컷인이 붙은 사건은 그만큼 오래 보여 준다', () => {
    const event = { type: 'skill', actorId: 'player', skillId: 'judgment_cut', text: '' } as const;
    expect(durationOf(event, undefined, 'ultimate')).toBeGreaterThan(durationOf(event));
  });

  it('보스 전투의 시작 스냅샷은 보스를 기억하고, 엔진 동기화는 컷인을 걷는다', () => {
    const hero = fighter();
    const boss = spawnMonster(registry.monsters.require('gate_sovereign'), { instanceId: 'b1' });
    const state = createCombat([hero], [boss], 'cut-seed');
    const view = startView(state);
    expect(view.bossId).toBe('b1');
    const after = applyEvent(view, { type: 'battle-start', text: '보스' }, (id) => find(state, id));
    expect(after.cutin?.tier).toBe('boss');
    expect(syncToEngine(after, state).cutin).toBeNull();
  });
});
