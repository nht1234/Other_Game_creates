/** 게이트 목록 / 공략 진행 화면 */

import { useState } from 'react';
import { GATES } from '../../content/index.ts';
import { RANK_TINT } from '../../core/art.ts';
import { NODE_LABEL, canEnterGate, knownMonsters, threatLabel } from '../../core/dungeon.ts';
import type { PathChoice, RunRewards } from '../../core/dungeon.ts';
import {
  SURGE_MULT,
  abandonRun,
  acceptQuest,
  acknowledgeEvent,
  choosePath,
  claimQuest,
  declineQuest,
  enterGate,
  have,
  restAtCamp,
  searchCurrentFloor,
  senseOf,
} from '../../core/game.ts';
import type { GameState } from '../../core/game.ts';
import { describeGoal, progressOf } from '../../core/quests.ts';
import type { QuestDef } from '../../core/quests.ts';
import { registry } from '../../core/registry.ts';
import { RANKS } from '../../core/types.ts';
import type { Rank } from '../../core/types.ts';
import { Art } from '../components/Art.tsx';
import { Chip, RankBadge } from '../components/Bars.tsx';
import { StoryNotice } from '../components/Story.tsx';
import { store } from '../store.ts';
import { Battle } from './Battle.tsx';

export function Gates({ game }: { game: GameState }): React.ReactElement {
  const run = game.run;

  if (run?.phase === 'combat') return <Battle game={game} />;
  if (run) return <RunProgress game={game} />;

  const open = GATES.filter((g) => canEnterGate(g, game.hunter.level, game.clearedGates).ok);
  const ranks = RANKS.filter((r) => GATES.some((g) => g.rank === r));

  return (
    <div className="gates">
      <header className="section-head">
        <h2>게이트 관측 목록</h2>
        <p className="muted">
          협회가 실시간으로 추적 중인 게이트입니다. 등급이 높을수록 보상도 위험도 커집니다.
          지금 진입 가능한 곳은 {open.length}곳입니다.
        </p>
        {game.surgeGates.length > 0 && (
          <p className="surge-note">
            ⚡ 마력 과포화 경보 —{' '}
            {game.surgeGates
              .map((id) => registry.gates.get(id)?.name ?? id)
              .join(', ')}
            . 경험치가 ×{SURGE_MULT} 로 들어옵니다.
          </p>
        )}
      </header>

      <StoryNotice game={game} />
      <AssociationPanel game={game} />

      {ranks.map((rank) => (
        <RankSection key={rank} rank={rank} game={game} />
      ))}
    </div>
  );
}

/**
 * 협회 의뢰 자리. 직원이 찾아왔으면 수락/거절을, 진행 중인 의뢰가 있으면 진행도를 보여 준다.
 * 둘 다 없으면 아무것도 그리지 않는다.
 */
function AssociationPanel({ game }: { game: GameState }): React.ReactElement | null {
  const offered = game.quests.offer ? registry.quests.get(game.quests.offer) : undefined;
  if (offered) {
    return (
      <section className="panel association association--offer">
        <div className="section-head">
          <h3>협회 직원이 찾아왔다</h3>
        </div>
        <p className="association__pitch">“{offered.pitch}”</p>
        <QuestBody def={offered} />
        <div className="association__actions">
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => store.mutate(acceptQuest)}
          >
            수락
          </button>
          <button type="button" className="btn" onClick={() => store.mutate(declineQuest)}>
            거절
          </button>
        </div>
      </section>
    );
  }

  const active = game.quests.active;
  const def = active ? registry.quests.get(active.id) : undefined;
  if (!active || !def) return null;

  const progress = progressOf(def, active, game.hunter, (id) => have(game, id));
  const pct = Math.min(100, Math.round((progress.current / Math.max(1, progress.target)) * 100));
  return (
    <section className="panel association">
      <div className="section-head">
        <h3>진행 중인 의뢰</h3>
        <span className="muted">
          {progress.current} / {progress.target}
        </span>
      </div>
      <QuestBody def={def} />
      <div className="quest-meter" aria-hidden="true">
        <div className="quest-meter__fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="association__actions">
        <button
          type="button"
          className="btn btn--primary"
          disabled={!progress.ready}
          onClick={() => store.mutate(claimQuest)}
        >
          {progress.ready ? '보상 받기' : '진행 중'}
        </button>
      </div>
    </section>
  );
}

/** 의뢰의 제목·목표·보상. 수락 전과 진행 중에 같은 모양으로 보인다. */
function QuestBody({ def }: { def: QuestDef }): React.ReactElement {
  const items = Object.entries(def.reward.items ?? {});
  return (
    <>
      <div className="gate-card__title">
        <strong>{def.title}</strong>
        {def.repeatable && <Chip>반복 의뢰</Chip>}
      </div>
      <p className="muted">목표: {describeGoal(def.goal)}</p>
      <div className="gate-card__meta">
        <Chip tone="good">보상 {def.reward.gold.toLocaleString()} G</Chip>
        {(def.reward.exp ?? 0) > 0 && <Chip>경험치 {def.reward.exp}</Chip>}
        {items.map(([id, n]) => (
          <Chip key={id}>
            {registry.items.get(id)?.name ?? id} ×{n}
          </Chip>
        ))}
      </div>
    </>
  );
}

/** 등급 하나치 게이트 묶음. 깬 곳이 쌓이면 접어 둘 수 있다. */
function RankSection({ rank, game }: { rank: Rank; game: GameState }): React.ReactElement {
  const gates = GATES.filter((g) => g.rank === rank);
  const openCount = gates.filter(
    (g) => canEnterGate(g, game.hunter.level, game.clearedGates).ok,
  ).length;
  // 직접 접기 전까지는 '들어갈 수 있는 곳이 있으면 펼친다'를 따라간다.
  // 레벨이 올라 새 등급이 열리면 알아서 펼쳐진다.
  const [override, setOverride] = useState<boolean | null>(null);
  const folded = override ?? openCount === 0;

  return (
    <section className="rank-section">
      <button type="button" className="rank-section__head" onClick={() => setOverride(!folded)}>
        <RankBadge rank={rank} />
        <strong>{rank}급 게이트</strong>
        <span className="muted">
          {gates.length}곳 중 {openCount}곳 진입 가능
        </span>
        <span className="rank-section__fold">{folded ? '▾' : '▴'}</span>
      </button>

      {!folded && (
        <div className="gate-list">
          {gates.map((gate) => {
            const check = canEnterGate(gate, game.hunter.level, game.clearedGates);
            const clears = game.clearedGates[gate.id] ?? 0;
            const surging = game.surgeGates.includes(gate.id);
            return (
              <div
                key={gate.id}
                className={[
                  'gate-card',
                  check.ok ? '' : 'gate-card--locked',
                  surging ? 'gate-card--surge' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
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
                    {surging && <Chip tone="warn">⚡ 경험치 ×{SURGE_MULT}</Chip>}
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
      )}
    </section>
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
  const sense = senseOf(game);
  const canSearch = run.phase === 'floorCleared' && !run.searched;
  const showChoices =
    (run.phase === 'briefing' || run.phase === 'floorCleared') && !run.event && run.choices.length > 0;

  return (
    <div className="run-progress">
      <header className="section-head">
        <div className="gate-card__title">
          <RankBadge rank={gate.rank} />
          <h2>{gate.name}</h2>
          {(run.expMult ?? 1) !== 1 && <Chip tone="warn">⚡ 경험치 ×{run.expMult}</Chip>}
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

      {run.phase === 'briefing' && (
        <div className="panel panel--muted">
          <h3>진입 직후</h3>
          <p className="muted">{gate.description}</p>
        </div>
      )}

      {run.event && <EventPanel event={run.event} phase={run.phase} />}

      {run.phase === 'rest' && (
        <div className="panel">
          <h3>안전 구역</h3>
          <p className="muted">
            마력 농도가 옅은 구역입니다. 여기서 숨을 돌리면 체력과 마나를 일부 회복합니다.
          </p>
          <div className="panel__actions">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => store.mutate(restAtCamp)}
            >
              휴식하기
            </button>
          </div>
        </div>
      )}

      {canSearch && (
        <div className="panel panel--muted">
          <div className="search-row">
            <div>
              <strong>주변을 수색한다</strong>
              <p className="muted">
                {sense.track
                  ? '흔적 추적 — 지도에 없는 길을 찾아낼 수 있습니다.'
                  : '쓸 만한 것이 떨어져 있을지도 모릅니다.'}
              </p>
            </div>
            <button
              type="button"
              className="btn btn--small"
              onClick={() => store.mutate(searchCurrentFloor)}
            >
              🔍 수색
            </button>
          </div>
        </div>
      )}

      {showChoices && (
        <div className="paths">
          <div className="paths__head">
            <h3>{run.floor + 1 >= run.maxFloor ? '마지막 길' : '어느 길로 갈까'}</h3>
            {!sense.detect && !sense.track && (
              <p className="muted">
                감각이 닿지 않습니다. 탐지 계열 스킬을 배우면 길 너머가 보입니다.
              </p>
            )}
          </div>
          {run.choices.map((choice, i) => (
            <PathCard
              key={`${run.floor}-${i}-${choice.label}`}
              choice={choice}
              onPick={() => store.mutate((s) => choosePath(s, i, { deferSettle: true }))}
            />
          ))}
        </div>
      )}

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
        <div className="panel__actions">
          <button type="button" className="btn btn--danger btn--small" onClick={() => store.mutate(abandonRun)}>
            철수 (보상 60%)
          </button>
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

const DANGER_LABEL = { safe: '조용함', risky: '위험', deadly: '치명적' } as const;

function PathCard({
  choice,
  onPick,
}: {
  choice: PathChoice;
  onPick: () => void;
}): React.ReactElement {
  const known = choice.reveal === 'exact';
  const felt = choice.reveal !== 'unknown';
  return (
    <button
      type="button"
      className={[
        'path-card',
        `path-card--${felt ? choice.danger : 'unknown'}`,
        choice.hidden ? 'path-card--hidden' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      onClick={onPick}
    >
      <span className="path-card__glyph" aria-hidden="true">
        {known ? NODE_GLYPH[choice.kind] : felt ? '❔' : '🚪'}
      </span>
      <span className="path-card__body">
        <strong>{choice.label}</strong>
        <em>{choice.hint}</em>
        <span className="path-card__tags">
          {known && <Chip>{NODE_LABEL[choice.kind]}</Chip>}
          {felt && (
            <Chip tone={choice.danger === 'safe' ? 'good' : choice.danger === 'risky' ? 'warn' : 'bad'}>
              {DANGER_LABEL[choice.danger]}
            </Chip>
          )}
          {!felt && <Chip>알 수 없음</Chip>}
          {choice.hidden && <Chip tone="warn">히든</Chip>}
        </span>
      </span>
    </button>
  );
}

const NODE_GLYPH: Record<string, string> = {
  combat: '⚔',
  elite: '💀',
  treasure: '🧰',
  empty: '·',
  rest: '🔥',
  boss: '👑',
  hidden: '🕳',
};

function EventPanel({
  event,
  phase,
}: {
  event: NonNullable<GameState['run']>['event'];
  phase: string;
}): React.ReactElement | null {
  if (!event) return null;
  return (
    <div className="panel panel--notice">
      <h3>
        {NODE_GLYPH[event.kind] ?? '•'} {event.title}
      </h3>
      <p className="muted">{event.text}</p>
      {event.gained && <Haul gained={event.gained} />}
      <div className="panel__actions">
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => store.mutate(acknowledgeEvent)}
        >
          {phase === 'event' ? '계속' : '확인'}
        </button>
      </div>
    </div>
  );
}

function Haul({ gained }: { gained: RunRewards }): React.ReactElement {
  const items = Object.entries(gained.items);
  return (
    <div className="gate-card__meta">
      {gained.gold > 0 && <Chip tone="good">골드 +{gained.gold}</Chip>}
      {gained.exp > 0 && <Chip tone="good">경험치 +{gained.exp}</Chip>}
      {items.map(([id, count]) => (
        <Chip key={id} tone="good">
          {registry.items.get(id)?.name ?? id} ×{count}
        </Chip>
      ))}
      {gained.gold === 0 && gained.exp === 0 && items.length === 0 && <Chip>소득 없음</Chip>}
    </div>
  );
}
