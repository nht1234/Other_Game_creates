/**
 * 게이트별 적 압박 자동 조정.
 *
 *   npx tsx scripts/tune-pressure.ts            # 게이트 전부
 *   npx tsx scripts/tune-pressure.ts A S        # A·S급만
 *   npx tsx scripts/tune-pressure.ts A S 16     # 칸당 16판
 *
 * 게이트마다 배율 k 를 이분 탐색한다. 적 체력 ×k, 공격 ×(1 + 0.55·(k−1)).
 * '가장 약한 계열의 권장 레벨 클리어율 ≥ 85%' 를 지키는 가장 큰 k 를 찾고,
 * 넘친 몫의 10% 를 되돌려 여유를 둔다 (회귀 테스트는 판당 40회로 80% 를 본다).
 *
 * 결과는 gates.ts 의 pressure 필드에 그대로 옮겨 적는다. 등급 배율(BALANCE.enemyPressure)
 * 위에 곱해지는 값이다.
 */

import { registerContent } from '../src/content/index.ts';
import { enterGate } from '../src/core/game.ts';
import type { GateDef } from '../src/core/dungeon.ts';
import { registry } from '../src/core/registry.ts';
import { buildHunter, runGate } from '../src/sim/policy.ts';

registerContent();

const args = process.argv.slice(2);
const trialsArg = args.find((a) => /^\d+$/.test(a));
const TRIALS = Number(trialsArg ?? 12);
const RANKS = args.filter((a) => !/^\d+$/.test(a));
const TARGET = 0.85;
const CLASSES = registry.classes.all().map((c) => c.id);

const pairOf = (k: number) => ({ hp: round2(k), dmg: round2(1 + (k - 1) * 0.55) });
function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function weakest(gate: GateDef, k: number): number {
  (gate as { pressure?: { hp: number; dmg: number } }).pressure = pairOf(k);
  let worst = 1;
  for (const c of CLASSES) {
    let wins = 0;
    for (let t = 0; t < TRIALS; t++) {
      const g = buildHunter(c, gate.recommendedLevel, `tune-${gate.id}-${c}-${t}`);
      for (const x of registry.gates.all()) g.clearedGates[x.id] = 1;
      enterGate(g, gate.id);
      if (runGate(g).cleared) wins++;
    }
    worst = Math.min(worst, wins / TRIALS);
    if (worst < TARGET) break; // 이미 기준 아래면 더 볼 필요 없다
  }
  return worst;
}

const result: Record<string, { hp: number; dmg: number }> = {};
for (const gate of registry.gates.all()) {
  if (RANKS.length && !RANKS.includes(gate.rank)) continue;
  let lo = 1;
  let hi = 5;
  if (weakest(gate, lo) < TARGET) {
    result[gate.id] = pairOf(1);
    console.log(`${gate.id.padEnd(16)} 기본값에서 이미 기준 아래 — 그대로 둔다`);
    continue;
  }
  for (let i = 0; i < 6; i++) {
    const mid = (lo + hi) / 2;
    if (weakest(gate, mid) >= TARGET) lo = mid;
    else hi = mid;
  }
  const k = 1 + (lo - 1) * 0.9;
  result[gate.id] = pairOf(k);
  (gate as { pressure?: { hp: number; dmg: number } }).pressure = pairOf(k);
  console.log(`${gate.id.padEnd(16)} ${gate.rank} Lv.${String(gate.recommendedLevel).padEnd(3)} k=${k.toFixed(2)}  → 체력 ×${pairOf(k).hp} 공격 ×${pairOf(k).dmg}`);
}
console.log('\nJSON ' + JSON.stringify(result));
