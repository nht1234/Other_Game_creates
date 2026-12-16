/**
 * 밸런스 회귀 테스트.
 *
 * 수치나 수식을 건드렸을 때 "어떤 계열은 못 깬다" 같은 상황을 잡는다.
 * 대화형 조정은 `npx tsx scripts/balance.ts` 로 하고, 결론만 여기에 고정한다.
 */

import { beforeEach, describe, expect, it } from 'vitest';
import { registerContent } from '../content/index.ts';
import { advance, canUseSkill, lookupSkill } from '../core/combat.ts';
import { act, createGame, descendFloor, enterGate, restAtCamp } from '../core/game.ts';
import type { GameState } from '../core/game.ts';
import {
  allocateStat,
  canRankUp,
  currentDerived,
  grantExp,
  learnSkill,
  rankUp,
} from '../core/hunter.ts';
import { registry } from '../core/registry.ts';
import { expToNextLevel } from '../core/formulas.ts';
import type { Stats } from '../core/types.ts';

const FOCUS: Record<string, (keyof Stats)[]> = {
  blade: ['str', 'vit', 'str', 'agi'],
  mage: ['int', 'wil', 'int', 'vit'],
  guardian: ['vit', 'str', 'vit', 'wil'],
  assassin: ['agi', 'per', 'agi', 'str'],
  healer: ['wil', 'int', 'vit', 'int'],
};

function expFor(level: number): number {
  let total = 0;
  for (let i = 1; i < level; i++) total += expToNextLevel(i);
  return total + 1;
}

function buildHunter(classId: string, level: number, seed: string): GameState {
  const game = createGame({ hunterName: '시뮬', classId, seed });
  if (level > 1) grantExp(game.hunter, expFor(level));
  const focus = FOCUS[classId] ?? ['str'];
  let i = 0;
  while (game.hunter.statPoints > 0) {
    allocateStat(game.hunter, focus[i++ % focus.length] as keyof Stats, 1);
  }
  while (canRankUp(game.hunter).ok) rankUp(game.hunter);
  for (const id of registry.classes.require(classId).skillTree) learnSkill(game.hunter, id);
  const d = currentDerived(game.hunter);
  game.hunter.hp = d.maxHp;
  game.hunter.mp = d.maxMp;
  return game;
}

/** 평범한 플레이어 수준의 전투 판단 */
function playTurn(game: GameState): void {
  const combat = game.run?.combat;
  if (!combat || combat.phase !== 'awaitingInput') return;
  const player = combat.combatants.find((c) => c.id === 'player');
  if (!player) return;

  const d = currentDerived(game.hunter);
  const hpRatio = player.hp / d.maxHp;

  if (hpRatio < 0.35) {
    for (const id of ['potion_mid', 'potion_small']) {
      if (game.inventory.stacks.some((s) => s.defId === id)) {
        act(game, { type: 'item', itemId: id, targetId: 'player' });
        return;
      }
    }
  }
  if (hpRatio < 0.45) {
    const healSkill = player.skills
      .map((id) => lookupSkill(id))
      .find((s) => s?.heal && canUseSkill(player, s.id).ok);
    if (healSkill) {
      act(game, { type: 'skill', skillId: healSkill.id, targetId: 'player' });
      return;
    }
  }
  const buff = player.skills
    .map((id) => lookupSkill(id))
    .find(
      (s) =>
        s &&
        s.id !== 'defend' &&
        s.power === 0 &&
        (s.applies ?? []).some((a) => a.to === 'self') &&
        canUseSkill(player, s.id).ok &&
        !(s.applies ?? [])
          .filter((a) => a.to === 'self')
          .every((a) => player.effects.some((e) => e.defId === a.effectId)),
    );
  if (buff) {
    act(game, { type: 'skill', skillId: buff.id });
    return;
  }
  if (player.mp < 8 && hpRatio > 0.5) {
    act(game, { type: 'skill', skillId: 'defend' });
    return;
  }
  const best = player.skills
    .map((id) => lookupSkill(id))
    .filter((s) => s && s.power > 0 && !s.heal && canUseSkill(player, s.id).ok)
    .sort((a, b) => (b?.power ?? 0) - (a?.power ?? 0))[0];
  act(game, { type: 'skill', skillId: best?.id ?? 'basic_attack' });
}

function clearRate(classId: string, level: number, gateId: string, trials: number): number {
  let wins = 0;
  for (let t = 0; t < trials; t++) {
    const game = buildHunter(classId, level, `bal-${classId}-${level}-${gateId}-${t}`);
    for (const g of registry.gates.all()) game.clearedGates[g.id] = 1;
    enterGate(game, gateId);

    let guard = 0;
    while (game.run && guard++ < 4000) {
      const run = game.run;
      if (run.phase === 'briefing' || run.phase === 'floorCleared') descendFloor(game);
      else if (run.phase === 'rest') restAtCamp(game);
      else if (run.phase === 'combat') {
        if (run.combat?.phase === 'awaitingInput') playTurn(game);
        else if (run.combat) advance(run.combat);
        else break;
      } else break;
    }
    if (game.stats.gatesCleared > 0) wins++;
  }
  return wins / trials;
}

beforeEach(() => {
  registerContent({ force: true });
});

const TRIALS = 40;

describe('권장 레벨에서는 모든 계열이 게이트를 공략할 수 있다', () => {
  for (const gate of [
    { id: 'gate_training', level: 2 },
    { id: 'gate_sewer', level: 9 },
    { id: 'gate_forest', level: 12 },
    { id: 'gate_rift', level: 20 },
    { id: 'gate_nest', level: 30 },
  ]) {
    for (const cls of ['blade', 'mage', 'guardian', 'assassin', 'healer']) {
      it(`${gate.id} — ${cls} (Lv.${gate.level})`, () => {
        const rate = clearRate(cls, gate.level, gate.id, TRIALS);
        expect(rate, `클리어율 ${(rate * 100).toFixed(0)}%`).toBeGreaterThanOrEqual(0.8);
      });
    }
  }
});

describe('계열 간 격차', () => {
  it('권장 레벨에서 계열별 클리어율 차이가 과하지 않다', () => {
    const rates = ['blade', 'mage', 'guardian', 'assassin', 'healer'].map((cls) =>
      clearRate(cls, 20, 'gate_rift', TRIALS),
    );
    expect(Math.max(...rates) - Math.min(...rates)).toBeLessThanOrEqual(0.25);
  });
});

describe('권장 레벨보다 한참 낮으면 쉽게 클리어되지 않는다', () => {
  it('Lv.1 헌터에게 B급 게이트는 무리다', () => {
    // 입장 제한을 무시하고 강제로 넣어도 깨지 못해야 한다
    const rate = clearRate('blade', 1, 'gate_nest', 10);
    expect(rate).toBeLessThan(0.2);
  });
});

describe('보스는 층 보정으로 이중 강화되지 않는다', () => {
  it('마지막 층 보스의 레벨이 정의 레벨과 같다', () => {
    const game = createGame({ hunterName: 'T', classId: 'blade', seed: 'boss' });
    grantExp(game.hunter, expFor(40));
    for (const g of registry.gates.all()) game.clearedGates[g.id] = 1;
    enterGate(game, 'gate_nest');

    let guard = 0;
    while (game.run && game.run.floor < game.run.maxFloor && guard++ < 4000) {
      const run = game.run;
      if (run.phase === 'briefing' || run.phase === 'floorCleared') descendFloor(game);
      else if (run.phase === 'rest') restAtCamp(game);
      else if (run.phase === 'combat') {
        if (run.combat?.phase === 'awaitingInput') playTurn(game);
        else if (run.combat) advance(run.combat);
        else break;
      } else break;
    }

    const boss = game.run?.combat?.combatants.find((c) => c.side === 'enemy');
    if (boss) {
      const def = registry.monsters.require(boss.sourceId);
      expect(boss.level).toBe(def.level);
    }
  });
});
