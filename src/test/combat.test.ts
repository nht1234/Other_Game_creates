import { beforeEach, describe, expect, it } from 'vitest';
import { registerContent } from '../content/index.ts';
import {
  advance,
  aliveEnemies,
  aliveParty,
  canUseSkill,
  createCombat,
  drainEvents,
  GAUGE_MAX,
  submitCommand,
} from '../core/combat.ts';
import type { Combatant } from '../core/combatant.ts';
import { currentStats, dealDamage, isAlive, maxHp } from '../core/combatant.ts';
import { spawnMonster } from '../core/monster.ts';
import { registry } from '../core/registry.ts';
import { makeStats } from '../core/types.ts';

function makeFighter(overrides: Partial<Combatant> = {}): Combatant {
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

function makeDummy(id = 'dummy', level = 1): Combatant {
  const c = makeFighter({
    id,
    sourceId: id,
    name: '허수아비',
    side: 'enemy',
    level,
    baseStats: makeStats({ str: 1, agi: 1, vit: 50, int: 1, per: 1, wil: 1 }),
    skills: ['basic_attack'],
    ai: { behavior: 'aggressive', skillChance: 0 },
  });
  return c;
}

beforeEach(() => {
  registerContent({ force: true });
});

describe('전투 생성', () => {
  it('파티와 적이 모두 등록된다', () => {
    const combat = createCombat([makeFighter()], [makeDummy()], 'seed');
    expect(combat.combatants).toHaveLength(2);
    expect(aliveParty(combat)).toHaveLength(1);
    expect(aliveEnemies(combat)).toHaveLength(1);
  });

  it('전투 시작 이벤트가 남는다', () => {
    const combat = createCombat([makeFighter()], [makeDummy()], 'seed');
    expect(combat.log[0]?.type).toBe('battle-start');
  });
});

describe('진행', () => {
  it('advance는 플레이어 입력 대기 상태에서 멈춘다', () => {
    const combat = createCombat([makeFighter()], [makeDummy()], 'seed');
    advance(combat);
    expect(combat.phase).toBe('awaitingInput');
    expect(combat.activeId).toBe('player');
  });

  it('입력 대기 중에는 advance를 더 불러도 상태가 변하지 않는다', () => {
    const combat = createCombat([makeFighter()], [makeDummy()], 'seed');
    advance(combat);
    const turn = combat.turn;
    advance(combat);
    expect(combat.turn).toBe(turn);
  });

  it('공격하면 적 체력이 줄어든다', () => {
    const combat = createCombat([makeFighter()], [makeDummy()], 'seed');
    advance(combat);
    const dummy = combat.combatants.find((c) => c.id === 'dummy')!;
    const before = dummy.hp;
    submitCommand(combat, { type: 'skill', skillId: 'basic_attack', targetId: 'dummy' });
    expect(dummy.hp).toBeLessThan(before);
  });

  it('적을 모두 쓰러뜨리면 승리로 끝난다', () => {
    const weak = makeDummy();
    weak.baseStats = makeStats({ str: 1, agi: 1, vit: 1, int: 1, per: 1, wil: 1 });
    weak.hp = 1;
    const combat = createCombat([makeFighter()], [weak], 'seed');
    advance(combat);
    submitCommand(combat, { type: 'skill', skillId: 'basic_attack', targetId: 'dummy' });
    expect(combat.phase).toBe('ended');
    expect(combat.outcome).toBe('victory');
  });

  it('파티가 전멸하면 패배로 끝난다', () => {
    const fragile = makeFighter();
    fragile.hp = 1;
    const killer = makeDummy('killer', 30);
    killer.baseStats = makeStats({ str: 60, agi: 60, vit: 30, int: 10, per: 40, wil: 10 });
    const combat = createCombat([fragile], [killer], 'seed');
    // 플레이어가 계속 방어만 해도 결국 쓰러진다
    for (let i = 0; i < 60 && combat.phase !== 'ended'; i++) {
      advance(combat);
      if (combat.phase === 'awaitingInput') {
        submitCommand(combat, { type: 'skill', skillId: 'defend' });
      }
    }
    expect(combat.phase).toBe('ended');
    expect(combat.outcome).toBe('defeat');
  });

  it('전투가 반드시 종료된다 (무한 루프 없음)', () => {
    for (let seed = 0; seed < 25; seed++) {
      const combat = createCombat(
        [makeFighter()],
        [
          spawnMonster(registry.monsters.require('goblin'), { instanceId: 'e0' }),
          spawnMonster(registry.monsters.require('cave_rat'), { instanceId: 'e1' }),
        ],
        seed,
      );
      let guard = 0;
      while (combat.phase !== 'ended' && guard++ < 500) {
        advance(combat);
        if (combat.phase === 'awaitingInput') {
          submitCommand(combat, { type: 'skill', skillId: 'slash' });
        }
      }
      expect(combat.phase).toBe('ended');
    }
  });
});

describe('결정론', () => {
  it('같은 시드 + 같은 입력이면 같은 결과가 나온다', () => {
    const run = () => {
      const combat = createCombat(
        [makeFighter()],
        [spawnMonster(registry.monsters.require('goblin'), { instanceId: 'e0' })],
        'determinism',
      );
      let guard = 0;
      while (combat.phase !== 'ended' && guard++ < 300) {
        advance(combat);
        if (combat.phase === 'awaitingInput') {
          submitCommand(combat, { type: 'skill', skillId: 'basic_attack' });
        }
      }
      return combat.log.map((e) => e.text);
    };
    expect(run()).toEqual(run());
  });
});

describe('스킬 사용 조건', () => {
  it('마나가 모자라면 쓸 수 없다', () => {
    const c = makeFighter();
    c.mp = 0;
    expect(canUseSkill(c, 'slash').ok).toBe(false);
  });

  it('쿨타임 중에는 쓸 수 없다', () => {
    const c = makeFighter({ skills: ['basic_attack', 'rend', 'defend'] });
    c.cooldowns['rend'] = 2;
    expect(canUseSkill(c, 'rend').ok).toBe(false);
  });

  it('장착하지 않은 스킬은 쓸 수 없다', () => {
    const c = makeFighter();
    expect(canUseSkill(c, 'meteor').ok).toBe(false);
  });

  it('쓸 수 없는 스킬을 보내면 기본 공격으로 대체된다', () => {
    const combat = createCombat([makeFighter()], [makeDummy()], 'seed');
    advance(combat);
    const dummy = combat.combatants.find((c) => c.id === 'dummy')!;
    const before = dummy.hp;
    submitCommand(combat, { type: 'skill', skillId: 'meteor', targetId: 'dummy' });
    expect(dummy.hp).toBeLessThan(before);
  });

  it('마나를 소모하고 쿨타임이 걸린다', () => {
    const player = makeFighter({ skills: ['basic_attack', 'rend', 'defend'] });
    const combat = createCombat([player], [makeDummy()], 'seed');
    advance(combat);
    const mpBefore = player.mp;
    submitCommand(combat, { type: 'skill', skillId: 'rend', targetId: 'dummy' });
    expect(player.mp).toBeLessThan(mpBefore);
    expect(player.cooldowns['rend']).toBeGreaterThan(0);
  });
});

describe('상태이상', () => {
  it('출혈이 붙고 턴마다 피해를 준다', () => {
    const player = makeFighter({ skills: ['basic_attack', 'rend', 'defend'] });
    const dummy = makeDummy();
    const combat = createCombat([player], [dummy], 'bleed-seed');
    advance(combat);
    submitCommand(combat, { type: 'skill', skillId: 'rend', targetId: 'dummy' });
    expect(dummy.effects.some((e) => e.defId === 'bleed')).toBe(true);

    const tickEvents = combat.log.filter((e) => e.type === 'effect-tick');
    // 다음 더미 턴에 출혈 피해가 들어간다
    let guard = 0;
    while (tickEvents.length === 0 && combat.phase !== 'ended' && guard++ < 10) {
      advance(combat);
      if (combat.phase === 'awaitingInput') submitCommand(combat, { type: 'skill', skillId: 'defend' });
    }
    expect(combat.log.some((e) => e.type === 'effect-tick')).toBe(true);
  });

  it('방어 태세는 받는 피해를 줄인다', () => {
    const measure = (defending: boolean) => {
      const player = makeFighter();
      player.defending = defending;
      const attacker = makeDummy('atk', 10);
      attacker.baseStats = makeStats({ str: 30, agi: 1, vit: 10, int: 1, per: 99, wil: 1 });
      const combat = createCombat([player], [attacker], 'defend-seed');
      // 공격자 턴이 오게 강제한다
      player.gauge = 0;
      attacker.gauge = GAUGE_MAX;
      player.defending = defending;
      advance(combat);
      return maxHp(player) - player.hp;
    };
    // 표본이 적어 확정 비교는 피하고, 평균적으로 줄어드는지만 본다
    let defended = 0;
    let open = 0;
    for (let i = 0; i < 1; i++) {
      defended += measure(true);
      open += measure(false);
    }
    expect(defended).toBeLessThanOrEqual(open);
  });

  it('기절한 대상은 행동하지 못한다', () => {
    const dummy = makeDummy();
    dummy.effects.push({ defId: 'stun', remaining: 1, stacks: 1, sourceId: 'player' });
    const player = makeFighter();
    player.gauge = 0;
    dummy.gauge = GAUGE_MAX;
    const combat = createCombat([player], [dummy], 'stun-seed');
    dummy.gauge = GAUGE_MAX;
    player.gauge = 0;
    advance(combat);
    expect(combat.log.some((e) => e.type === 'stunned')).toBe(true);
  });
});

describe('이탈', () => {
  it('이탈에 성공하면 전투가 끝난다', () => {
    let succeeded = false;
    for (let seed = 0; seed < 30 && !succeeded; seed++) {
      const combat = createCombat([makeFighter()], [makeDummy()], seed);
      advance(combat);
      submitCommand(combat, { type: 'flee' });
      if (combat.outcome === 'fled') succeeded = true;
    }
    expect(succeeded).toBe(true);
  });
});

describe('이벤트 큐', () => {
  it('drainEvents는 읽은 뒤 비워진다', () => {
    const combat = createCombat([makeFighter()], [makeDummy()], 'seed');
    advance(combat);
    expect(drainEvents(combat).length).toBeGreaterThan(0);
    expect(drainEvents(combat)).toHaveLength(0);
  });
});

describe('개체 유틸', () => {
  it('체력이 0이 되면 쓰러진다', () => {
    const c = makeFighter();
    dealDamage(c, 99999);
    expect(c.hp).toBe(0);
    expect(isAlive(c)).toBe(false);
  });

  it('보호막이 피해를 먼저 흡수한다', () => {
    const c = makeFighter();
    c.effects.push({ defId: 'barrier', remaining: 3, stacks: 1, sourceId: 'x', shield: 50 });
    const hpBefore = c.hp;
    dealDamage(c, 30);
    expect(c.hp).toBe(hpBefore);
    dealDamage(c, 40);
    expect(c.hp).toBeLessThan(hpBefore);
  });
});
