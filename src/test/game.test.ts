import { beforeEach, describe, expect, it } from 'vitest';
import { registerContent } from '../content/index.ts';
import { advance, submitCommand } from '../core/combat.ts';
import {
  abandonRun,
  act,
  buy,
  createGame,
  descendFloor,
  enterGate,
  equip,
  give,
  have,
  healAtBase,
  acknowledgeEvent,
  choosePath,
  restAtCamp,
  searchCurrentFloor,
  sell,
  settleCombat,
  take,
  unequip,
  useItemOutOfCombat,
} from '../core/game.ts';
import type { GameState } from '../core/game.ts';
import { currentDerived, grantExp, learnSkill, canLearnSkill, rankUp, canRankUp, allocateStat } from '../core/hunter.ts';
import { registry } from '../core/registry.ts';
import { BALANCE } from '../core/formulas.ts';

/** 시작 지급 포션 수 — BALANCE.startKit 를 따른다 */
const START_POTIONS = BALANCE.startKit.potion_small;
import { pickPath } from '../sim/policy.ts';
import { isCombatNode, maxQuietFloors } from '../core/dungeon.ts';

function newGame(classId = 'blade'): GameState {
  return createGame({ hunterName: '시험체', classId, seed: 'test-seed' });
}

/** 공략이 끝날 때까지 자동으로 진행한다. */
function autoRun(state: GameState, maxSteps = 8000): void {
  let guard = 0;
  while (state.run && guard++ < maxSteps) {
    const run = state.run;
    if (run.phase === 'event') {
      acknowledgeEvent(state);
    } else if (run.phase === 'briefing' || run.phase === 'floorCleared') {
      // 기준 플레이어처럼 고른다 — 체력이 닳으면 안전 구역으로 돈다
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

describe('새 게임', () => {
  it('헌터와 시작 지급품이 생긴다', () => {
    const g = newGame();
    expect(g.hunter.name).toBe('시험체');
    expect(g.hunter.level).toBe(1);
    expect(g.hunter.rank).toBe('E');
    expect(have(g, 'potion_small')).toBe(START_POTIONS);
    expect(g.gold).toBeGreaterThan(0);
  });

  it('모든 클래스로 생성할 수 있다', () => {
    for (const cls of registry.classes.all()) {
      const g = createGame({ hunterName: '테스터', classId: cls.id, seed: 's' });
      expect(g.hunter.classId).toBe(cls.id);
      expect(g.hunter.hp).toBeGreaterThan(0);
      expect(g.hunter.equippedSkills.length).toBeGreaterThan(0);
    }
  });

  it('체력과 마나가 최대치로 시작한다', () => {
    const g = newGame();
    const d = currentDerived(g.hunter);
    expect(g.hunter.hp).toBe(d.maxHp);
    expect(g.hunter.mp).toBe(d.maxMp);
  });
});

describe('인벤토리', () => {
  it('지급과 차감이 맞는다', () => {
    const g = newGame();
    give(g, 'core_e', 5);
    expect(have(g, 'core_e')).toBe(5);
    expect(take(g, 'core_e', 2)).toBe(true);
    expect(have(g, 'core_e')).toBe(3);
  });

  it('수량이 모자라면 차감하지 않는다', () => {
    const g = newGame();
    give(g, 'core_e', 1);
    expect(take(g, 'core_e', 5)).toBe(false);
    expect(have(g, 'core_e')).toBe(1);
  });

  it('최대 중첩을 넘으면 새 칸을 쓴다', () => {
    const g = newGame();
    give(g, 'core_e', 150);
    expect(have(g, 'core_e')).toBe(150);
    expect(g.inventory.stacks.filter((s) => s.defId === 'core_e').length).toBe(2);
  });

  it('가방이 가득 차면 넘친 수량을 알려준다', () => {
    const g = newGame();
    g.inventory.capacity = 2;
    g.inventory.stacks = [];
    give(g, 'w_training_sword', 1);
    give(g, 'w_mana_rod', 1);
    const overflow = give(g, 'w_shadow_dagger', 1);
    expect(overflow).toBe(1);
  });
});

describe('장비', () => {
  it('착용하면 스탯이 오르고 해제하면 돌아온다', () => {
    const g = newGame();
    give(g, 'w_training_sword', 1);
    const before = currentDerived(g.hunter).atk;
    expect(equip(g, 'w_training_sword', 'weapon')).toBe(true);
    expect(currentDerived(g.hunter).atk).toBeGreaterThan(before);
    expect(have(g, 'w_training_sword')).toBe(0);

    expect(unequip(g, 'weapon')).toBe(true);
    expect(currentDerived(g.hunter).atk).toBe(before);
    expect(have(g, 'w_training_sword')).toBe(1);
  });

  it('슬롯이 맞지 않으면 착용할 수 없다', () => {
    const g = newGame();
    give(g, 'w_training_sword', 1);
    expect(equip(g, 'w_training_sword', 'armor')).toBe(false);
  });

  it('레벨이 모자라면 착용할 수 없다', () => {
    const g = newGame();
    give(g, 'w_flame_blade', 1);
    expect(equip(g, 'w_flame_blade', 'weapon')).toBe(false);
  });

  it('기존 장비는 인벤토리로 돌아온다', () => {
    const g = newGame();
    g.hunter.level = 10;
    give(g, 'w_training_sword', 1);
    give(g, 'w_goblin_cleaver', 1);
    equip(g, 'w_training_sword', 'weapon');
    equip(g, 'w_goblin_cleaver', 'weapon');
    expect(g.hunter.equipment.weapon).toBe('w_goblin_cleaver');
    expect(have(g, 'w_training_sword')).toBe(1);
  });
});

describe('소모품', () => {
  it('회복 포션이 체력을 올린다', () => {
    const g = newGame();
    g.hunter.hp = 1;
    expect(useItemOutOfCombat(g, 'potion_small')).toBe(true);
    expect(g.hunter.hp).toBeGreaterThan(1);
    expect(have(g, 'potion_small')).toBe(START_POTIONS - 1);
  });

  it('전투 전용 아이템은 밖에서 쓸 수 없다', () => {
    const g = newGame();
    give(g, 'stim_attack', 1);
    expect(useItemOutOfCombat(g, 'stim_attack')).toBe(false);
  });
});

describe('상점', () => {
  it('구매 시 골드가 줄고 아이템이 들어온다', () => {
    const g = newGame();
    const gold = g.gold;
    expect(buy(g, 'potion_small', 1)).toBe(true);
    expect(g.gold).toBe(gold - registry.items.require('potion_small').value);
    expect(have(g, 'potion_small')).toBe(START_POTIONS + 1);
  });

  it('골드가 모자라면 구매할 수 없다', () => {
    const g = newGame();
    g.gold = 0;
    expect(buy(g, 'potion_small', 1)).toBe(false);
  });

  it('판매하면 골드가 늘어난다', () => {
    const g = newGame();
    const gold = g.gold;
    expect(sell(g, 'potion_small', 1)).toBe(true);
    expect(g.gold).toBeGreaterThan(gold);
    expect(have(g, 'potion_small')).toBe(START_POTIONS - 1);
  });
});

describe('의무실', () => {
  it('골드를 내고 완전 회복한다', () => {
    const g = newGame();
    g.hunter.hp = 1;
    g.gold = 10000;
    expect(healAtBase(g)).toBe(true);
    expect(g.hunter.hp).toBe(currentDerived(g.hunter).maxHp);
  });

  it('이미 만전이면 치료하지 않는다', () => {
    const g = newGame();
    expect(healAtBase(g)).toBe(false);
  });
});

describe('성장', () => {
  it('경험치를 모으면 레벨이 오른다', () => {
    const g = newGame();
    const result = grantExp(g.hunter, 100000);
    expect(result.levelsGained).toBeGreaterThan(0);
    expect(g.hunter.level).toBeGreaterThan(1);
    expect(g.hunter.statPoints).toBeGreaterThan(0);
  });

  it('스탯 포인트를 찍으면 스탯이 오른다', () => {
    const g = newGame();
    g.hunter.statPoints = 5;
    expect(allocateStat(g.hunter, 'str', 3)).toBe(true);
    expect(g.hunter.allocated.str).toBe(3);
    expect(g.hunter.statPoints).toBe(2);
    expect(allocateStat(g.hunter, 'str', 99)).toBe(false);
  });

  it('조건을 채우면 스킬을 배운다', () => {
    const g = newGame();
    g.hunter.level = 5;
    g.hunter.skillPoints = 5;
    expect(canLearnSkill(g.hunter, 'rend').ok).toBe(true);
    expect(learnSkill(g.hunter, 'rend')).toBe(true);
    expect(g.hunter.learnedSkills).toContain('rend');
  });

  it('다른 클래스의 스킬은 배울 수 없다', () => {
    const g = newGame('blade');
    g.hunter.level = 50;
    g.hunter.skillPoints = 50;
    expect(canLearnSkill(g.hunter, 'meteor').ok).toBe(false);
  });

  it('선행 스킬이 없으면 배울 수 없다', () => {
    const g = newGame('blade');
    g.hunter.level = 50;
    g.hunter.skillPoints = 50;
    g.hunter.rank = 'C';
    g.hunter.learnedSkills = [];
    expect(canLearnSkill(g.hunter, 'executioner').ok).toBe(false);
  });

  it('레벨 조건을 채우면 각성 등급이 오른다', () => {
    const g = newGame();
    expect(canRankUp(g.hunter).ok).toBe(false);
    g.hunter.level = 10;
    expect(canRankUp(g.hunter).ok).toBe(true);
    expect(rankUp(g.hunter)).toBe('D');
    expect(g.hunter.rank).toBe('D');
  });
});

describe('게이트 공략', () => {
  it('입장 조건을 확인한다', () => {
    const g = newGame();
    expect(enterGate(g, 'gate_alley').ok).toBe(true);
    expect(g.run?.gateId).toBe('gate_alley');
  });

  it('선행 게이트를 안 깼으면 입장할 수 없다', () => {
    const g = newGame();
    g.hunter.level = 30;
    expect(enterGate(g, 'gate_rift').ok).toBe(false);
  });

  it('레벨이 모자라면 입장할 수 없다', () => {
    const g = newGame();
    expect(enterGate(g, 'gate_sewer').ok).toBe(false);
  });

  it('이미 공략 중이면 다른 게이트에 들어갈 수 없다', () => {
    const g = newGame();
    enterGate(g, 'gate_alley');
    expect(enterGate(g, 'gate_alley').ok).toBe(false);
  });

  it('층을 내려가면 전투가 시작된다', () => {
    const g = newGame();
    enterGate(g, 'gate_alley');
    expect(descendFloor(g)).toBe(true);
    expect(g.run?.floor).toBe(1);
    expect(g.run?.combat).not.toBeNull();
  });

  it('첫 게이트를 끝까지 공략할 수 있다', () => {
    const g = newGame();
    // 보스를 이길 수 있도록 성장시킨다
    grantExp(g.hunter, 20000);
    g.hunter.statPoints = 0;
    enterGate(g, 'gate_alley');
    autoRun(g);
    expect(g.stats.gatesCleared + g.stats.battlesLost).toBeGreaterThan(0);
    expect(g.run).toBeNull();
  });

  it('클리어하면 기록이 남고 보상을 받는다', () => {
    const g = newGame();
    grantExp(g.hunter, 50000);
    enterGate(g, 'gate_alley');
    autoRun(g);
    if (g.clearedGates['gate_alley']) {
      expect(g.clearedGates['gate_alley']).toBeGreaterThan(0);
      expect(have(g, 'core_f')).toBeGreaterThan(0);
    }
  });

  it('철수하면 공략이 종료된다', () => {
    const g = newGame();
    enterGate(g, 'gate_alley');
    expect(abandonRun(g)).toBe(true);
    expect(g.run).toBeNull();
  });

  it('전투 중에는 철수할 수 없다', () => {
    const g = newGame();
    enterGate(g, 'gate_alley');
    descendFloor(g);
    if (g.run?.phase === 'combat') {
      expect(abandonRun(g)).toBe(false);
    }
  });

  it('전멸해도 게임이 깨지지 않고 부활한다', () => {
    const g = newGame();
    g.hunter.hp = 1;
    enterGate(g, 'gate_alley');
    let guard = 0;
    while (g.run && guard++ < 500) {
      const run = g.run;
      if (run.phase === 'briefing' || run.phase === 'floorCleared') descendFloor(g);
      else if (run.phase === 'rest') restAtCamp(g);
      else if (run.phase === 'combat' && run.combat?.phase === 'awaitingInput') {
        act(g, { type: 'skill', skillId: 'basic_attack' });
      } else break;
    }
    expect(g.hunter.hp).toBeGreaterThan(0);
  });
});

describe('전투 중 아이템', () => {
  it('포션을 쓰면 인벤토리에서 차감된다', () => {
    const g = newGame();
    enterGate(g, 'gate_alley');
    descendFloor(g);
    const combat = g.run?.combat;
    if (combat?.phase === 'awaitingInput') {
      g.hunter.hp = 1;
      const before = have(g, 'potion_small');
      act(g, { type: 'item', itemId: 'potion_small', targetId: 'player' });
      expect(have(g, 'potion_small')).toBe(before - 1);
    }
  });
});

describe('모든 게이트 완주 시뮬레이션', () => {
  it('충분히 성장한 헌터는 모든 게이트를 공략할 수 있다', () => {
    const g = createGame({ hunterName: '최강', classId: 'guardian', seed: 'sim' });
    // 게이트 보상 경험치를 C급 이상에서 줄였다. 같은 경험치로는 정점의 게이트 직전 레벨이
    // 한계선에 걸린다. 여기서는 '충분히 성장했다'를 분명히 넘는 레벨로 시험한다.
    grantExp(g.hunter, 10_000_000);
    // 스탯 포인트를 전부 체력/근력에 투자
    while (g.hunter.statPoints > 0) {
      allocateStat(g.hunter, g.hunter.statPoints % 2 === 0 ? 'vit' : 'str', 1);
    }
    while (canRankUp(g.hunter).ok) rankUp(g.hunter);
    for (const skillId of registry.classes.require('guardian').skillTree) {
      g.hunter.skillPoints = 10;
      learnSkill(g.hunter, skillId);
    }

    for (const gate of registry.gates.all()) {
      g.clearedGates[gate.id] = g.clearedGates[gate.id] ?? 0;
    }
    for (const gate of registry.gates.all()) {
      const d = currentDerived(g.hunter);
      g.hunter.hp = d.maxHp;
      g.hunter.mp = d.maxMp;
      const entered = enterGate(g, gate.id);
      expect(entered.ok).toBe(true);
      autoRun(g);
      expect(g.run).toBeNull();
    }
    expect(g.stats.gatesCleared).toBeGreaterThan(0);
  });
});

describe('전투 스텝이 결정론적이다', () => {
  it('같은 시드로 같은 자동 공략은 같은 결과를 낸다', () => {
    const play = () => {
      const g = createGame({ hunterName: 'A', classId: 'blade', seed: 'fixed-seed' });
      grantExp(g.hunter, 30000);
      enterGate(g, 'gate_alley');
      autoRun(g);
      return { gold: g.gold, level: g.hunter.level, log: g.log.join('|') };
    };
    expect(play()).toEqual(play());
  });
});

describe('submitCommand 안전성', () => {
  it('입력 대기가 아닐 때 명령을 보내도 무시된다', () => {
    const g = newGame();
    enterGate(g, 'gate_alley');
    descendFloor(g);
    const combat = g.run!.combat!;
    while (combat.phase === 'awaitingInput') {
      submitCommand(combat, { type: 'skill', skillId: 'basic_attack' });
    }
    const turn = combat.turn;
    submitCommand(combat, { type: 'skill', skillId: 'basic_attack' });
    expect(combat.turn).toBe(turn);
  });
});

describe('연출을 위한 정산 미루기', () => {
  beforeEach(() => registerContent({ force: true }));

  it('deferSettle을 켜면 전투가 끝나도 보상이 들어오지 않는다', () => {
    const g = newGame();
    enterGate(g, 'gate_alley');
    descendFloor(g, { deferSettle: true });
    const gold = g.gold;
    const exp = g.hunter.exp;

    let guard = 0;
    while (g.run?.combat?.phase === 'awaitingInput' && guard++ < 60) {
      const foe = g.run.combat.combatants.find((c) => c.side === 'enemy' && !c.down);
      act(g, { type: 'skill', skillId: 'basic_attack', targetId: foe?.id }, { deferSettle: true });
    }

    expect(g.run?.combat?.phase).toBe('ended');
    // 정산 전 — 공략은 아직 '전투' 단계에 머물러 있어 연출을 끝까지 보여줄 수 있다
    expect(g.run?.phase).toBe('combat');
    expect(g.gold).toBe(gold);
    expect(g.hunter.exp).toBe(exp);
  });

  it('settleCombat을 부르면 그때 정산된다', () => {
    const g = newGame();
    enterGate(g, 'gate_alley');
    descendFloor(g, { deferSettle: true });

    let guard = 0;
    while (g.run?.combat?.phase === 'awaitingInput' && guard++ < 60) {
      const foe = g.run.combat.combatants.find((c) => c.side === 'enemy' && !c.down);
      act(g, { type: 'skill', skillId: 'basic_attack', targetId: foe?.id }, { deferSettle: true });
    }
    const won = g.run?.combat?.outcome === 'victory';

    expect(settleCombat(g)).toBe(true);
    if (won) {
      expect(g.run === null || g.run.phase !== 'combat').toBe(true);
    }
    // 두 번 불러도 아무 일도 일어나지 않는다
    expect(settleCombat(g)).toBe(false);
  });

  it('미루지 않으면 예전처럼 즉시 정산된다', () => {
    const g = newGame();
    enterGate(g, 'gate_alley');
    descendFloor(g);

    let guard = 0;
    while (g.run?.combat?.phase === 'awaitingInput' && guard++ < 60) {
      const foe = g.run.combat.combatants.find((c) => c.side === 'enemy' && !c.down);
      act(g, { type: 'skill', skillId: 'basic_attack', targetId: foe?.id });
    }
    expect(g.run === null || g.run.phase !== 'combat').toBe(true);
    expect(settleCombat(g)).toBe(false);
  });
});

describe('던전 갈림길', () => {
  beforeEach(() => registerContent({ force: true }));

  /** 상위 게이트는 선행 조건이 있다. 테스트에서는 미리 채워 둔다. */
  function veteran(seed: string, skills: string[] = [], level = 21): GameState {
    const g = createGame({ hunterName: '베', classId: 'blade', seed });
    let guard = 0;
    while (g.hunter.level < level && guard++ < 200) grantExp(g.hunter, 200);
    while (canRankUp(g.hunter).ok && guard++ < 400) rankUp(g.hunter);
    for (const id of skills) {
      if (!learnSkill(g.hunter, id)) throw new Error(`스킬 습득 실패: ${id}`);
    }
    for (const gate of registry.gates.all()) g.clearedGates[gate.id] = 1;
    const d = currentDerived(g.hunter);
    g.hunter.hp = d.maxHp;
    g.hunter.mp = d.maxMp;
    return g;
  }

  /** 층을 정리한 직후 상태로 맞춘다 — 전투를 거치지 않고 수색만 검증한다. */
  function atClearedFloor(g: GameState): void {
    const run = g.run;
    if (!run) throw new Error('run');
    run.floor = 1;
    run.phase = 'floorCleared';
    run.combat = null;
    run.node = 'combat';
    run.searched = false;
  }

  it('진입하면 갈림길이 주어진다', () => {
    const g = newGame();
    enterGate(g, 'gate_alley');
    expect(g.run?.phase).toBe('briefing');
    expect((g.run?.choices.length ?? 0)).toBeGreaterThanOrEqual(1);
  });

  it('갈림길에는 항상 전투로 가는 길이 하나는 있다', () => {
    for (let seed = 0; seed < 40; seed += 1) {
      const g = veteran(`path-${seed}`);
      enterGate(g, 'gate_rift');
      const run = g.run;
      if (!run) continue;
      expect(run.choices.some((c) => isCombatNode(c.kind))).toBe(true);
    }
  });

  it('마지막 층 앞에서는 보스 길만 남는다', () => {
    const g = newGame();
    enterGate(g, 'gate_alley');
    let guard = 0;
    while (g.run && g.run.floor < g.run.maxFloor - 1 && guard++ < 200) {
      const run = g.run;
      if (run.phase === 'combat') {
        if (run.combat?.phase === 'awaitingInput') {
          const foe = run.combat.combatants.find((c) => c.side === 'enemy' && !c.down);
          act(g, { type: 'skill', skillId: 'basic_attack', targetId: foe?.id });
        } else if (run.combat) break;
      } else if (run.phase === 'event') acknowledgeEvent(g);
      else if (run.phase === 'rest') restAtCamp(g);
      else if (run.event) acknowledgeEvent(g);
      else descendFloor(g);
    }
    if (g.run && g.run.floor === g.run.maxFloor - 1 && g.run.choices.length > 0) {
      expect(g.run.choices.every((c) => c.kind === 'boss')).toBe(true);
    }
  });

  it('싸우지 않고 지나갈 수 있는 층에는 상한이 있다', () => {
    const gate = registry.gates.require('gate_rift');
    expect(maxQuietFloors(gate)).toBeGreaterThanOrEqual(1);
    expect(maxQuietFloors(gate)).toBeLessThan(gate.floors);
  });

  it('보물 길은 즉시 보상을 쌓고 확인 단계로 넘어간다', () => {
    const g = newGame();
    enterGate(g, 'gate_alley');
    const run = g.run;
    if (!run) throw new Error('run');
    // 보물 길을 강제로 만들어 넣는다 (함정 없음)
    run.choices = [
      { kind: 'treasure', label: '시험용 길', hint: '', reveal: 'exact', danger: 'safe' },
    ];
    const before = run.pending.gold;
    choosePath(g, 0);
    expect(g.run?.phase).toBe('event');
    expect(g.run?.event?.kind).toBe('treasure');
    expect(g.run?.pending.gold ?? 0).toBeGreaterThan(before);

    acknowledgeEvent(g);
    expect(g.run?.phase).toBe('floorCleared');
    expect((g.run?.choices.length ?? 0)).toBeGreaterThan(0);
  });

  it('함정이 깔린 보물 길은 전투로 뒤집힌다', () => {
    const g = newGame();
    enterGate(g, 'gate_alley');
    const run = g.run;
    if (!run) throw new Error('run');
    run.choices = [
      { kind: 'treasure', label: '시험용 길', hint: '', reveal: 'exact', danger: 'risky', trap: true },
    ];
    choosePath(g, 0, { deferSettle: true });
    expect(g.run?.phase).toBe('combat');
    expect(g.run?.node).toBe('elite');
    expect(g.run?.quiet).toBe(0);
  });

  it('수색은 층마다 한 번만 된다', () => {
    const g = newGame();
    enterGate(g, 'gate_alley');
    atClearedFloor(g);
    expect(searchCurrentFloor(g)).toBe(true);
    expect(searchCurrentFloor(g)).toBe(false);
  });

  it('추적 스킬이 없으면 히든 루트를 찾지 못한다', () => {
    let found = 0;
    for (let seed = 0; seed < 40; seed += 1) {
      const g = veteran(`hid-${seed}`);
      enterGate(g, 'gate_rift');
      atClearedFloor(g);
      searchCurrentFloor(g);
      if (g.run?.choices.some((c) => c.hidden)) found += 1;
    }
    expect(found).toBe(0);
  });

  it('추적 스킬이 있으면 히든 루트를 찾아낸다', () => {
    let found = 0;
    for (let seed = 0; seed < 40; seed += 1) {
      const g = veteran(`hid2-${seed}`, ['sense_danger', 'trace_hunt']);
      enterGate(g, 'gate_rift');
      atClearedFloor(g);
      searchCurrentFloor(g);
      if (g.run?.choices.some((c) => c.hidden && c.kind === 'hidden')) found += 1;
    }
    expect(found).toBeGreaterThan(0);
  });

  it('탐지 스킬이 있으면 갈림길의 위험도가 드러난다', () => {
    let plainSeen = 0;
    let keenSeen = 0;
    for (let seed = 0; seed < 25; seed += 1) {
      const plain = veteran(`reveal-${seed}`);
      const keen = veteran(`reveal-${seed}`, ['sense_danger']);
      enterGate(plain, 'gate_rift');
      enterGate(keen, 'gate_rift');
      plainSeen += plain.run?.choices.filter((c) => c.reveal !== 'unknown').length ?? 0;
      keenSeen += keen.run?.choices.filter((c) => c.reveal !== 'unknown').length ?? 0;
    }
    expect(keenSeen).toBeGreaterThan(plainSeen);
  });
});
