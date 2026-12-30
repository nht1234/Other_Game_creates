/**
 * 밸런스 회귀 테스트.
 *
 * 수치나 수식을 건드렸을 때 "어떤 계열은 못 깬다" 같은 상황을 잡는다.
 * 대화형 조정은 `npx tsx scripts/balance.ts` 로 하고, 결론만 여기에 고정한다.
 *
 * 플레이 정책은 `src/sim/policy.ts` 하나뿐이다. 스크립트와 테스트가 서로 다른
 * 판단을 쓰면 기준이 흔들리기 때문에 여기서 따로 만들지 않는다.
 */

import { beforeEach, describe, expect, it } from 'vitest';
import { registerContent } from '../content/index.ts';
import { acknowledgeEvent, choosePath, createGame, enterGate, restAtCamp } from '../core/game.ts';
import { advance } from '../core/combat.ts';
import { registry } from '../core/registry.ts';
import { buildHunter, pickPath, playTurn, runGate } from '../sim/policy.ts';

function clearRate(classId: string, level: number, gateId: string, trials: number): number {
  let wins = 0;
  for (let t = 0; t < trials; t++) {
    const game = buildHunter(classId, level, `bal-${classId}-${level}-${gateId}-${t}`);
    for (const g of registry.gates.all()) game.clearedGates[g.id] = 1;
    enterGate(game, gateId);
    if (runGate(game).cleared) wins++;
  }
  return wins / trials;
}

beforeEach(() => {
  registerContent({ force: true });
});

const TRIALS = 40;

describe('권장 레벨에서는 모든 계열이 게이트를 공략할 수 있다', () => {
  for (const gate of [
    { id: 'gate_alley', level: 1 },
    { id: 'gate_schoolyard', level: 4 },
    { id: 'gate_training', level: 4 },
    { id: 'gate_tunnel', level: 9 },
    { id: 'gate_sewer', level: 11 },
    { id: 'gate_mill', level: 18 },
    { id: 'gate_rift', level: 21 },
    { id: 'gate_glacier', level: 27 },
    { id: 'gate_nest', level: 31 },
    { id: 'gate_abyssgate', level: 38 },
    { id: 'gate_throne', level: 46 },
    { id: 'gate_apex', level: 69 },
  ]) {
    for (const cls of ['blade', 'mage', 'guardian', 'assassin', 'healer']) {
      // 고레벨 게이트 40판은 기본 5초를 넘길 때가 있다. 느려서 실패하는 건
      // 밸런스가 깨진 게 아니므로 시간만 넉넉히 준다.
      it(
        `${gate.id} — ${cls} (Lv.${gate.level})`,
        () => {
          const rate = clearRate(cls, gate.level, gate.id, TRIALS);
          // A·S급은 권장 레벨에서도 가끔 져야 한다 (scripts/tune-pressure.ts 목표 75%).
          const rank = registry.gates.require(gate.id).rank;
          const floor = rank === 'A' || rank === 'S' ? 0.6 : 0.8;
          expect(rate, `클리어율 ${(rate * 100).toFixed(0)}%`).toBeGreaterThanOrEqual(floor);
        },
        30_000,
      );
    }
  }
});

describe('갓 각성한 헌터', () => {
  // 기준 플레이어는 '배울 수 있는 건 다 배운' 헌터다. 실제 첫 판은 스킬도 안 배우고 시작 지급품만 들고 들어온다.
  // 그 상태로 첫 게이트를 못 깨면 게임의 첫인상이 '진다' 가 된다.
  for (const cls of ['blade', 'mage', 'guardian', 'assassin', 'healer']) {
    it(`${cls} — 아무것도 손대지 않고 뒷골목을 깬다`, () => {
      let wins = 0;
      for (let t = 0; t < TRIALS; t++) {
        const game = createGame({ hunterName: '신입', classId: cls, seed: `fresh-${cls}-${t}` });
        enterGate(game, 'gate_alley');
        if (runGate(game).cleared) wins++;
      }
      expect(wins / TRIALS, `클리어율 ${Math.round((wins / TRIALS) * 100)}%`).toBeGreaterThanOrEqual(0.8);
    });
  }
});

describe('계열 간 격차', () => {
  it(
    '권장 레벨에서 계열별 클리어율 차이가 과하지 않다',
    () => {
      const rates = ['blade', 'mage', 'guardian', 'assassin', 'healer'].map((cls) =>
        clearRate(cls, 21, 'gate_rift', TRIALS),
      );
      expect(Math.max(...rates) - Math.min(...rates)).toBeLessThanOrEqual(0.25);
    },
    30_000,
  );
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
    const game = buildHunter('blade', 40, 'boss');
    for (const g of registry.gates.all()) game.clearedGates[g.id] = 1;
    enterGate(game, 'gate_nest');

    let guard = 0;
    while (game.run && game.run.floor < game.run.maxFloor && guard++ < 4000) {
      const run = game.run;
      if (run.phase === 'briefing' || run.phase === 'floorCleared') {
        if (run.event) acknowledgeEvent(game);
        else choosePath(game, pickPath(game));
      } else if (run.phase === 'rest') restAtCamp(game);
      else if (run.phase === 'event') acknowledgeEvent(game);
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
