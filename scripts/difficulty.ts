/**
 * 난이도 곡선 측정.
 *
 *   npx tsx scripts/difficulty.ts                    # 현재 BALANCE.enemyPressure 로
 *   npx tsx scripts/difficulty.ts D=3:2,C=3:2 12     # D·C급 게이트 적 체력 ×3 공격 ×2, 칸당 12판
 *   npx tsx scripts/difficulty.ts --tier D D=3:2 12  # D급 게이트 전부를 계열별로 (등급 안에서도 편차가 크다)
 *
 * 등급마다 게이트 하나씩, 다섯 계열 모두, 권장 레벨 / -2 / -4 에서 클리어율을 잰다.
 * 기준 플레이어는 balance.ts 와 같은 src/sim/policy.ts 다.
 *
 * 목표 (docs/DESIGN.md "밸런스 확인"):
 *   - 권장 레벨에서 80% 이상, 그러나 '항상 100%'는 아니다
 *   - 권장 -2 에서는 뚫릴 수도 막힐 수도 있다
 *   - 권장 -4 에서는 대체로 막힌다
 */

import { registerContent } from '../src/content/index.ts';
import { BALANCE } from '../src/core/formulas.ts';
import { enterGate } from '../src/core/game.ts';
import { registry } from '../src/core/registry.ts';
import { buildHunter, runGate } from '../src/sim/policy.ts';

registerContent();

const argv = process.argv.slice(2);
const tierAt = argv.indexOf('--tier');
const TIER = tierAt >= 0 ? argv[tierAt + 1] : undefined;
if (tierAt >= 0) argv.splice(tierAt, 2);
const [overrideArg, trialsArg] = argv;
type Pressure = Record<string, { hp: number; dmg: number }>;
const pressure = BALANCE.enemyPressure as unknown as Pressure;
for (const part of (overrideArg ?? '').split(',').filter(Boolean)) {
  const [rank, pair] = part.split('=');
  const [hp, dmg] = (pair ?? '').split(':').map(Number);
  if (rank && pressure[rank] && hp && dmg) pressure[rank] = { hp, dmg };
}
const TRIALS = Number(trialsArg ?? 10);

const SAMPLE = ['gate_park', 'gate_quarry', 'gate_catacomb', 'gate_foundry', 'gate_citadel', 'gate_throne', 'gate_apex'];
const CLASSES = registry.classes.all().map((c) => c.id);
const OFFSETS = [0, -2, -4];

function clearRate(classId: string, level: number, gateId: string): number {
  let wins = 0;
  for (let t = 0; t < TRIALS; t++) {
    const game = buildHunter(classId, level, `diff-${classId}-${level}-${gateId}-${t}`);
    for (const g of registry.gates.all()) game.clearedGates[g.id] = 1;
    if (!enterGate(game, gateId).ok) return Number.NaN;
    if (runGate(game).cleared) wins++;
  }
  return wins / TRIALS;
}

const fmt = (r: string) => `${r} ${pressure[r]!.hp}/${pressure[r]!.dmg}`;
console.log(`적 압박(체력/공격): ${['F', 'E', 'D', 'C', 'B', 'A', 'S'].map(fmt).join('  ')}  칸당 ${TRIALS}판\n`);
console.log(['게이트'.padEnd(16), ...OFFSETS.map((o) => `권장${o === 0 ? '' : o}`.padStart(9)), '  최저 계열'].join(''));

if (TIER) {
  // 한 등급의 게이트 전부 — 가장 약한 계열의 권장 레벨 클리어율과, 권장-2 평균
  console.log(`${TIER}급 게이트 전부 (권장 레벨에서 가장 약한 계열 / 권장-2 평균)\n`);
  for (const gate of registry.gates.all().filter((g) => g.rank === TIER)) {
    const at = CLASSES.map((c) => ({ c, r: clearRate(c, gate.recommendedLevel, gate.id) }));
    const min = at.reduce((a, b) => (b.r < a.r ? b : a));
    const low = CLASSES.map((c) => clearRate(c, Math.max(1, gate.recommendedLevel - 2), gate.id)).filter((r) => !Number.isNaN(r));
    const lowAvg = low.length ? low.reduce((n, r) => n + r, 0) / low.length : Number.NaN;
    console.log(
      `${gate.id.padEnd(16)} Lv.${String(gate.recommendedLevel).padEnd(3)} 최저 ${min.c.padEnd(9)} ${String(Math.round(min.r * 100)).padStart(3)}%   ` +
        `권장-2 평균 ${Number.isNaN(lowAvg) ? ' 진입불가' : `${Math.round(lowAvg * 100)}%`.padStart(5)}`,
    );
  }
  process.exit(0);
}

for (const gateId of SAMPLE) {
  const gate = registry.gates.require(gateId);
  const cells: string[] = [];
  let worst = '';
  for (const off of OFFSETS) {
    const level = Math.max(1, gate.recommendedLevel + off);
    const rates = CLASSES.map((c) => ({ c, r: clearRate(c, level, gateId) })).filter((x) => !Number.isNaN(x.r));
    if (rates.length === 0) {
      cells.push('진입불가'.padStart(9));
      continue;
    }
    const avg = rates.reduce((n, x) => n + x.r, 0) / rates.length;
    const min = rates.reduce((a, b) => (b.r < a.r ? b : a));
    if (off === 0) worst = `${min.c} ${Math.round(min.r * 100)}%`;
    cells.push(`${Math.round(avg * 100)}%`.padStart(9));
  }
  console.log([`${gate.rank} ${gate.id}`.padEnd(16), ...cells, `  ${worst}`].join(''));
}
