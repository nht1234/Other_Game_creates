/** 게이트 목록 / 공략 진행 화면 */

import { useState } from 'react';
import { GATES } from '../../content/index.ts';
import { RANK_TINT } from '../../core/art.ts';
import { canEnterGate, knownMonsters, threatLabel } from '../../core/dungeon.ts';
import {
  SURGE_MULT,
  acceptQuest,
  claimQuest,
  declineQuest,
  enterGate,
  have,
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
import { Explore } from './Explore.tsx';
import { Hub } from './Hub.tsx';
import { gateThemeClass, gateThemeVars } from '../gateTheme.tsx';

export function Gates({ game }: { game: GameState }): React.ReactElement {
  const run = game.run;

  if (run?.phase === 'combat') return <Battle game={game} />;
  if (run) return <Explore game={game} />;

  const open = GATES.filter((g) => canEnterGate(g, game.hunter.level, game.clearedGates).ok);
  // 과포화 안내는 지금 들어갈 수 있는 곳만 — 못 가는 곳을 알려 봐야 헷갈린다
  const surgeOpen = open.filter((g) => game.surgeGates.includes(g.id));
  const ranks = RANKS.filter((r) => GATES.some((g) => g.rank === r));

  return (
    <div className="gates">
      <Hub
        game={game}
        association={
          <>
            <StoryNotice game={game} />
            <AssociationPanel game={game} />
          </>
        }
        onPortal={() => document.getElementById('gate-list')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
      />

      <header className="section-head" id="gate-list">
        <h2>게이트 광장</h2>
        <p className="muted">
          진입 가능 {open.length}곳
          {surgeOpen.length > 0 &&
            ` · ⚡ 과포화 ${surgeOpen.map((g) => g.name).join(', ')} (경험치 ×${SURGE_MULT})`}
        </p>
      </header>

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
                  gate.ui ? `gt-card ${gateThemeClass(gate.ui)}` : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                style={gateThemeVars(gate.ui)}
              >
                <div className="gate-card__frame">
                  <Art
                    refs={gate.art}
                    slot="scene"
                    glyph={gate.glyph}
                    tint={RANK_TINT[gate.rank]}
                    label={gate.name}
                    className="gate-card__art"
                  />
                  {gate.ui && <span className="gate-card__mood">{gate.ui.mood}</span>}
                </div>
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

