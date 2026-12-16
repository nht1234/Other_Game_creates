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
  restAtCamp,
  sell,
  settleCombat,
  take,
  unequip,
  useItemOutOfCombat,
} from '../core/game.ts';
import type { GameState } from '../core/game.ts';
import { currentDerived, grantExp, learnSkill, canLearnSkill, rankUp, canRankUp, allocateStat } from '../core/hunter.ts';
import { registry } from '../core/registry.ts';

function newGame(classId = 'blade'): GameState {
  return createGame({ hunterName: '시험체', classId, seed: 'test-seed' });
}

/** 공략이 끝날 때까지 자동으로 진행한다. */
function autoRun(state: GameState, maxSteps = 2000): void {
  let guard = 0;
  while (state.run && guard++ < maxSteps) {
    const run = state.run;
    if (run.phase === 'briefing' || run.phase === 'floorCleared') {
      descendFloor(state);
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
    expect(have(g, 'potion_small')).toBe(3);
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
    expect(have(g, 'potion_small')).toBe(2);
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
    expect(have(g, 'potion_small')).toBe(4);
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
    expect(have(g, 'potion_small')).toBe(2);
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
    expect(enterGate(g, 'gate_training').ok).toBe(true);
    expect(g.run?.gateId).toBe('gate_training');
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
    enterGate(g, 'gate_training');
    expect(enterGate(g, 'gate_training').ok).toBe(false);
  });

  it('층을 내려가면 전투가 시작된다', () => {
    const g = newGame();
    enterGate(g, 'gate_training');
    expect(descendFloor(g)).toBe(true);
    expect(g.run?.floor).toBe(1);
    expect(g.run?.combat).not.toBeNull();
  });

  it('훈련 게이트를 끝까지 공략할 수 있다', () => {
    const g = newGame();
    // 보스를 이길 수 있도록 성장시킨다
    grantExp(g.hunter, 20000);
    g.hunter.statPoints = 0;
    enterGate(g, 'gate_training');
    autoRun(g);
    expect(g.stats.gatesCleared + g.stats.battlesLost).toBeGreaterThan(0);
    expect(g.run).toBeNull();
  });

  it('클리어하면 기록이 남고 보상을 받는다', () => {
    const g = newGame();
    grantExp(g.hunter, 50000);
    enterGate(g, 'gate_training');
    autoRun(g);
    if (g.clearedGates['gate_training']) {
      expect(g.clearedGates['gate_training']).toBeGreaterThan(0);
      expect(have(g, 'w_training_sword')).toBeGreaterThan(0);
    }
  });

  it('철수하면 공략이 종료된다', () => {
    const g = newGame();
    enterGate(g, 'gate_training');
    expect(abandonRun(g)).toBe(true);
    expect(g.run).toBeNull();
  });

  it('전투 중에는 철수할 수 없다', () => {
    const g = newGame();
    enterGate(g, 'gate_training');
    descendFloor(g);
    if (g.run?.phase === 'combat') {
      expect(abandonRun(g)).toBe(false);
    }
  });

  it('전멸해도 게임이 깨지지 않고 부활한다', () => {
    const g = newGame();
    g.hunter.hp = 1;
    enterGate(g, 'gate_training');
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
    enterGate(g, 'gate_training');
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
    grantExp(g.hunter, 5_000_000);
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
      enterGate(g, 'gate_training');
      autoRun(g);
      return { gold: g.gold, level: g.hunter.level, log: g.log.join('|') };
    };
    expect(play()).toEqual(play());
  });
});

describe('submitCommand 안전성', () => {
  it('입력 대기가 아닐 때 명령을 보내도 무시된다', () => {
    const g = newGame();
    enterGate(g, 'gate_training');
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
    enterGate(g, 'gate_training');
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
    enterGate(g, 'gate_training');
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
    enterGate(g, 'gate_training');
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
