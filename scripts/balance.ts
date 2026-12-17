/**
 * 밸런스 시뮬레이터.
 *
 *   npx tsx scripts/balance.ts
 *   npx tsx scripts/balance.ts gate_sewer 9 200
 *
 * 지정한 레벨의 헌터가 게이트를 공략하는 과정을 여러 번 돌려 승률을 본다.
 * 수치를 고친 뒤 체감 대신 숫자로 확인하기 위한 도구.
 *
 * 플레이 판단은 `src/sim/policy.ts` 에 있다. 밸런스 회귀 테스트도 같은 걸 쓴다.
 */

import { registerContent } from '../src/content/index.ts';
import { enterGate } from '../src/core/game.ts';
import { registry } from '../src/core/registry.ts';
import { buildHunter, runGate, type RunOutcome } from '../src/sim/policy.ts';

function runOnce(classId: string, level: number, gateId: string, seed: string): RunOutcome {
  const game = buildHunter(classId, level, seed);
  for (const g of registry.gates.all()) game.clearedGates[g.id] = 1;
  enterGate(game, gateId);
  return runGate(game);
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
