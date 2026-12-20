/**
 * 난이도 곡선 측정.
 *
 *   npx tsx scripts/difficulty.ts                    # 현재 BALANCE.enemyPressure 로
 *   npx tsx scripts/difficulty.ts D=3:2,C=3:2 12     # D·C급 게이트 적 체력 ×3 공격 ×2, 칸당 12판
 *   npx tsx scripts/difficulty.ts --tier D D=3:2 12  # D급 게이트 전부를 계열별로 (등급 안에서도 편차가 크다)
 *   npx tsx scripts/difficulty.ts --classes "" 10      # 게이트 전부 × 계열 전부, 패배 원인과 전투 길이까지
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
const classesAt = argv.indexOf('--classes');
const CLASS_MODE = classesAt >= 0;
if (CLASS_MODE) argv.splice(classesAt, 1);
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

if (CLASS_MODE) {
  // 계열 편차 진단 — 어느 계열이 어디서, 왜 지는가
  interface Cell { rate: number; died: number; timeout: number; turns: number; lowHp: number }
  const cell = (classId: string, gateId: string, level: number): Cell => {
    let wins = 0, died = 0, timeout = 0, turns = 0, lowHp = 0;
    for (let t = 0; t < TRIALS; t++) {
      const game = buildHunter(classId, level, `cls-${classId}-${level}-${gateId}-${t}`);
      for (const g of registry.gates.all()) game.clearedGates[g.id] = 1;
      enterGate(game, gateId);
      const out = runGate(game);
      if (out.cleared) { wins++; turns += out.turns; lowHp += out.lowestHp; }
      else if (game.run) timeout++;
      else died++;
    }
    return { rate: wins / TRIALS, died, timeout, turns: wins ? turns / wins : 0, lowHp: wins ? lowHp / wins : 0 };
  };
  const sums: Record<string, { rate: number; turns: number; n: number; weak: string[] }> = {};
  for (const c of CLASSES) sums[c] = { rate: 0, turns: 0, n: 0, weak: [] };
  console.log(['게이트'.padEnd(18), ...CLASSES.map((c) => c.padStart(10))].join(''));
  for (const gate of registry.gates.all()) {
    const row = [`${gate.rank} ${gate.id}`.padEnd(18)];
    for (const c of CLASSES) {
      const x = cell(c, gate.id, gate.recommendedLevel);
      const s = sums[c]!;
      s.rate += x.rate; s.turns += x.turns; s.n++;
      if (x.rate < 0.9) s.weak.push(`${gate.id}(${Math.round(x.rate * 100)}%${x.died ? ` 사망${x.died}` : ''}${x.timeout ? ` 시간${x.timeout}` : ''})`);
      row.push(`${Math.round(x.rate * 100)}%`.padStart(6) + `/${Math.round(x.turns)}`.padStart(4));
    }
    console.log(row.join(''));
  }
  console.log('\n계열 요약 (클리어율 평균 / 이긴 판의 평균 턴 수 / 90% 아래인 게이트)');
  for (const c of CLASSES) {
    const s = sums[c]!;
    console.log(`${c.padEnd(9)} ${String(Math.round((s.rate / s.n) * 100)).padStart(3)}%  ${String(Math.round(s.turns / s.n)).padStart(4)}턴  ${s.weak.join(', ') || '-'}`);
  }
  process.exit(0);
}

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

console.log(['게이트'.padEnd(16), ...OFFSETS.map((o) => `권장${o === 0 ? '' : o}`.padStart(9)), '  최저 계열'].join(''));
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
