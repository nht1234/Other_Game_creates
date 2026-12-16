/**
 * 밸런스 시뮬레이터.
 *
 *   npx tsx scripts/balance.ts
 *   npx tsx scripts/balance.ts gate_sewer 9 200
 *
 * 지정한 레벨의 헌터가 게이트를 공략하는 과정을 여러 번 돌려 승률을 본다.
 * 수치를 고친 뒤 체감 대신 숫자로 확인하기 위한 도구.
 */

import { registerContent } from '../src/content/index.ts';
import { advance } from '../src/core/combat.ts';
import type { GameState } from '../src/core/game.ts';
import { act, createGame, descendFloor, enterGate, restAtCamp } from '../src/core/game.ts';
import { canUseSkill, lookupSkill } from '../src/core/combat.ts';
import { allocateStat, canRankUp, currentDerived, grantExp, learnSkill, rankUp } from '../src/core/hunter.ts';
import { registry } from '../src/core/registry.ts';
import type { Stats } from '../src/core/types.ts';

/** 클래스별 스탯 분배 성향 */
const FOCUS: Record<string, (keyof Stats)[]> = {
  blade: ['str', 'vit', 'str', 'agi'],
  mage: ['int', 'wil', 'int', 'vit'],
  guardian: ['vit', 'str', 'vit', 'wil'],
  assassin: ['agi', 'per', 'agi', 'str'],
  healer: ['wil', 'int', 'vit', 'int'],
};

/** 평범한 플레이어라면 이렇게 할 것이다, 수준의 정책 */
function playTurn(game: GameState): void {
  const combat = game.run?.combat;
  if (!combat || combat.phase !== 'awaitingInput') return;
  const player = combat.combatants.find((c) => c.id === 'player');
  if (!player) return;

  const d = currentDerived(game.hunter);
  const hpRatio = player.hp / d.maxHp;

  // 위험하면 포션
  if (hpRatio < 0.35) {
    for (const id of ['potion_mid', 'potion_small']) {
      if (game.inventory.stacks.some((s) => s.defId === id)) {
        act(game, { type: 'item', itemId: id, targetId: 'player' });
        return;
      }
    }
  }
  // 회복 스킬이 있으면 쓴다
  if (hpRatio < 0.45) {
    const healSkill = player.skills
      .map((id) => lookupSkill(id))
      .find((s) => s?.heal && canUseSkill(player, s.id).ok);
    if (healSkill) {
      act(game, { type: 'skill', skillId: healSkill.id, targetId: 'player' });
      return;
    }
  }
  // 아직 안 걸린 자기 버프가 있으면 먼저 건다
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

  // 마나가 바닥이면 방어 태세로 회복
  if (player.mp < 8 && hpRatio > 0.5) {
    act(game, { type: 'skill', skillId: 'defend' });
    return;
  }

  // 가장 기대 피해가 큰 스킬
  const best = player.skills
    .map((id) => lookupSkill(id))
    .filter((s) => s && s.power > 0 && !s.heal && canUseSkill(player, s.id).ok)
    .sort((a, b) => (b!.power ?? 0) - (a!.power ?? 0))[0];

  act(game, { type: 'skill', skillId: best?.id ?? 'basic_attack' });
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
  // 배울 수 있는 스킬은 전부 배운다
  for (const id of registry.classes.require(classId).skillTree) learnSkill(game.hunter, id);
  const d = currentDerived(game.hunter);
  game.hunter.hp = d.maxHp;
  game.hunter.mp = d.maxMp;
  return game;
}

function expFor(level: number): number {
  let total = 0;
  for (let i = 1; i < level; i++) total += Math.round(50 * Math.pow(i, 1.45) + 50);
  return total + 1;
}

interface Result {
  cleared: boolean;
  floorReached: number;
  /** 공략 중 가장 낮았던 체력 비율 */
  lowestHp: number;
  turns: number;
}

function runOnce(classId: string, level: number, gateId: string, seed: string): Result {
  const game = buildHunter(classId, level, seed);
  for (const g of registry.gates.all()) game.clearedGates[g.id] = 1;
  enterGate(game, gateId);

  let turns = 0;
  let deepest = 0;
  let lowestHp = 1;
  while (game.run && turns++ < 4000) {
    const run = game.run;
    deepest = Math.max(deepest, run.floor);
    const maxHp = currentDerived(game.hunter).maxHp;
    lowestHp = Math.min(lowestHp, game.hunter.hp / maxHp);
    if (run.phase === 'briefing' || run.phase === 'floorCleared') descendFloor(game);
    else if (run.phase === 'rest') restAtCamp(game);
    else if (run.phase === 'combat') {
      if (run.combat?.phase === 'awaitingInput') playTurn(game);
      else if (run.combat) advance(run.combat);
      else break;
    } else break;
  }

  return {
    cleared: (game.clearedGates[gateId] ?? 0) > 1 || game.stats.gatesCleared > 0,
    floorReached: deepest,
    lowestHp,
    turns,
  };
}

function simulate(gateId: string, level: number, trials: number): void {
  const gate = registry.gates.require(gateId);
  console.log(`\n── ${gate.name} (${gate.rank}급, ${gate.floors}층, 권장 Lv.${gate.recommendedLevel})  헌터 Lv.${level}  ${trials}회`);
  for (const cls of registry.classes.all()) {
    let wins = 0;
    let floors = 0;
    let hp = 0;
    for (let i = 0; i < trials; i++) {
      const r = runOnce(cls.id, level, gateId, `sim-${cls.id}-${level}-${i}`);
      if (r.cleared) {
        wins++;
        hp += r.lowestHp;
      }
      floors += r.floorReached;
    }
    const rate = (wins / trials) * 100;
    const bar = '█'.repeat(Math.round(rate / 5)).padEnd(20, '·');
    console.log(
      `   ${cls.name.padEnd(4)} ${bar} ${rate.toFixed(0).padStart(3)}%  ` +
        `평균 도달 ${(floors / trials).toFixed(1)}층` +
        (wins > 0 ? `  클리어 시 최저 HP ${((hp / wins) * 100).toFixed(0)}%` : ''),
    );
  }
}

function main(): void {
  registerContent({ force: true });
  const [gateArg, levelArg, trialsArg] = process.argv.slice(2);
  const trials = Number(trialsArg ?? 120);

  if (gateArg) {
    simulate(gateArg, Number(levelArg ?? 1), trials);
    return;
  }

  // 기본: 각 게이트를 권장 레벨 -2 / 권장 / +3 으로 돌려본다
  for (const gate of registry.gates.all()) {
    for (const level of [
      Math.max(1, gate.recommendedLevel - 2),
      gate.recommendedLevel,
      gate.recommendedLevel + 3,
    ]) {
      simulate(gate.id, level, trials);
    }
  }
}

main();
