/** 게이트 목록 / 공략 진행 화면 */

import { GATES } from '../../content/index.ts';
import { RANK_TINT } from '../../core/art.ts';
import { canEnterGate, knownMonsters, threatLabel } from '../../core/dungeon.ts';
import { abandonRun, descendFloor, enterGate, restAtCamp } from '../../core/game.ts';
import type { GameState } from '../../core/game.ts';
import { registry } from '../../core/registry.ts';
import { Art } from '../components/Art.tsx';
import { Chip, RankBadge } from '../components/Bars.tsx';
import { store } from '../store.ts';
import { Battle } from './Battle.tsx';

export function Gates({ game }: { game: GameState }): React.ReactElement {
  const run = game.run;

  if (run?.phase === 'combat') return <Battle game={game} />;
  if (run) return <RunProgress game={game} />;

  return (
    <div className="gates">
      <header className="section-head">
        <h2>게이트 관측 목록</h2>
        <p className="muted">
          협회가 실시간으로 추적 중인 게이트입니다. 등급이 높을수록 보상도 위험도 커집니다.
        </p>
      </header>

      <div className="gate-list">
        {GATES.map((gate) => {
          const check = canEnterGate(gate, game.hunter.level, game.clearedGates);
          const clears = game.clearedGates[gate.id] ?? 0;
          return (
            <div key={gate.id} className={`gate-card ${check.ok ? '' : 'gate-card--locked'}`}>
              <Art
                refs={gate.art}
                slot="scene"
                glyph={gate.glyph}
                tint={RANK_TINT[gate.rank]}
                label={gate.name}
                className="gate-card__art"
              />
              <div className="gate-card__body">
                <div className="gate-card__title">
                  <RankBadge rank={gate.rank} />
                  <strong>{gate.name}</strong>
                  {clears > 0 && <Chip tone="good">클리어 {clears}회</Chip>}
                </div>
                <p className="muted">{gate.description}</p>
                <div className="gate-card__meta">
                  <Chip>{gate.floors}층</Chip>
                  <Chip>권장 Lv.{gate.recommendedLevel}</Chip>
                  <Chip tone={threatTone(gate.recommendedLevel - game.hunter.level)}>
                    {threatLabel(gate, game.hunter.level)}
                  </Chip>
                </div>
                <p className="gate-card__monsters muted">
                  확인된 개체:{' '}
                  {knownMonsters(gate)
                    .map((id) => registry.monsters.get(id)?.name ?? id)
                    .join(', ')}
                </p>
                {check.ok ? (
                  <button
                    type="button"
                    className="btn btn--primary"
                    onClick={() => store.mutate((s) => enterGate(s, gate.id))}
                  >
                    진입
                  </button>
                ) : (
                  <p className="locked-reason">🔒 {check.reason}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function threatTone(diff: number): 'good' | 'warn' | 'bad' | 'neutral' {
  if (diff >= 5) return 'bad';
  if (diff >= 1) return 'warn';
  if (diff >= -5) return 'neutral';
  return 'good';
}

function RunProgress({ game }: { game: GameState }): React.ReactElement {
  const run = game.run!;
  const gate = registry.gates.require(run.gateId);
  const bossNext = run.floor + 1 >= run.maxFloor;

  return (
    <div className="run-progress">
      <header className="section-head">
        <div className="gate-card__title">
          <RankBadge rank={gate.rank} />
          <h2>{gate.name}</h2>
        </div>
        <p className="muted">
          {run.floor}층 / {run.maxFloor}층 진행 중
        </p>
      </header>

      <div className="floor-track" role="list">
        {Array.from({ length: run.maxFloor }, (_, i) => (
          <span
            key={i}
            role="listitem"
            className={[
              'floor-track__cell',
              i < run.floor ? 'floor-track__cell--done' : '',
              i === run.floor - 1 ? 'floor-track__cell--current' : '',
              i === run.maxFloor - 1 ? 'floor-track__cell--boss' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            title={`${i + 1}층${i === run.maxFloor - 1 ? ' (보스)' : ''}`}
          />
        ))}
      </div>

      <div className="panel">
        <h3>
          {run.phase === 'briefing' && '진입 직후'}
          {run.phase === 'floorCleared' && `${run.floor}층 정리 완료`}
          {run.phase === 'rest' && '안전 구역'}
        </h3>
        <p className="muted">
          {run.phase === 'briefing' && '게이트 안쪽은 아직 조용합니다. 내려갈 준비를 하세요.'}
          {run.phase === 'floorCleared' &&
            (bossNext
              ? '다음 층에서 게이트의 주인이 기다리고 있습니다.'
              : '다음 층으로 내려갈 수 있습니다.')}
          {run.phase === 'rest' &&
            '마력 농도가 옅은 구역입니다. 여기서 숨을 돌리면 체력과 마나를 일부 회복합니다.'}
        </p>

        <div className="panel__actions">
          {run.phase === 'rest' && (
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => store.mutate(restAtCamp)}
            >
              휴식하기
            </button>
          )}
          <button
            type="button"
            className={`btn ${run.phase === 'rest' ? 'btn--ghost' : 'btn--primary'}`}
            onClick={() => store.mutate(descendFloor)}
          >
            {bossNext ? '보스 층으로 내려가기' : `${run.floor + 1}층으로 내려가기`}
          </button>
          <button type="button" className="btn btn--danger" onClick={() => store.mutate(abandonRun)}>
            철수 (보상 60%)
          </button>
        </div>
      </div>

      <div className="panel panel--muted">
        <h4>누적 보상</h4>
        <div className="gate-card__meta">
          <Chip>경험치 {run.pending.exp}</Chip>
          <Chip>골드 {run.pending.gold}</Chip>
          {Object.entries(run.pending.items).map(([id, count]) => (
            <Chip key={id}>
              {registry.items.get(id)?.name ?? id} ×{count}
            </Chip>
          ))}
        </div>
      </div>

      <div className="journal">
        <h4>공략 기록</h4>
        {run.journal
          .slice(-12)
          .reverse()
          .map((line, i) => (
            <p key={`${run.journal.length - i}`} className="muted">
              {line}
            </p>
          ))}
      </div>
    </div>
  );
}
