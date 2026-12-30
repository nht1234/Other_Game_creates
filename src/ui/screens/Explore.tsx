/**
 * 게이트 탐험 — 층 하나를 장면으로 보여 준다.
 *
 * 게이트 그림 위에 헌터가 서 있고, 갈림길은 문·상자·모닥불 같은 물체로 놓인다.
 * 물체를 누르면 헌터가 그 앞까지 걸어간 뒤에 길이 정해진다.
 * 장소에서 일어난 일(보물·함정·휴식)은 장면 안의 대사창으로 띄운다.
 *
 * 상태는 전부 core/game.ts 함수로만 바꾼다. 걷는 동안의 위치는 이 화면만의 것이다.
 */

import { useEffect, useState } from 'react';
import { assets } from '../../core/art.ts';
import { NODE_LABEL } from '../../core/dungeon.ts';
import type { NodeKind, PathChoice, RunRewards } from '../../core/dungeon.ts';
import { abandonRun, acknowledgeEvent, choosePath, restAtCamp, searchCurrentFloor, senseOf } from '../../core/game.ts';
import type { GameState } from '../../core/game.ts';
import { registry } from '../../core/registry.ts';
import { Art } from '../components/Art.tsx';
import { Bar, Chip, RankBadge } from '../components/Bars.tsx';
import { usePrefs } from '../prefs.ts';
import { store } from '../store.ts';
import { currentDerived } from '../../core/hunter.ts';
import { GateFxLayer } from '../gateTheme.tsx';

interface Spot {
  x: number;
  y: number;
}

const HOME: Spot = { x: 17, y: 4 };

function nodeSpots(count: number): Spot[] {
  // 헌터는 왼쪽 아래, 길은 오른쪽으로 펼쳐진다. 가운데 길이 조금 더 멀다.
  const xs: Record<number, number[]> = { 1: [62], 2: [46, 80], 3: [40, 63, 86], 4: [36, 54, 72, 90] };
  const row = xs[count] ?? Array.from({ length: count }, (_, i) => 34 + (56 * i) / Math.max(1, count - 1));
  return row.map((x, i) => ({ x, y: 26 + (i % 2 === 1 ? 8 : 0) }));
}

const DANGER_LABEL = { safe: '조용함', risky: '위험', deadly: '치명적' } as const;

export function Explore({ game }: { game: GameState }): React.ReactElement {
  const run = game.run!;
  const gate = registry.gates.require(run.gateId);
  const prefs = usePrefs();
  const sense = senseOf(game);
  const [walk, setWalk] = useState<{ to: Spot; index: number } | null>(null);
  const [showLog, setShowLog] = useState(false);
  const canSearch = run.phase === 'floorCleared' && !run.searched && !run.event;
  const showChoices = (run.phase === 'briefing' || run.phase === 'floorCleared') && !run.event && run.choices.length > 0;
  const spots = nodeSpots(run.choices.length);
  const cls = registry.classes.get(game.hunter.classId);
  const meta = assets.meta(cls?.art?.battler);
  const derived = currentDerived(game.hunter);

  // 층이 바뀌거나 사건이 뜨면 걷기를 끝낸다
  useEffect(() => {
    setWalk(null);
  }, [run.floor, run.phase, run.event]);

  const pick = (i: number): void => {
    if (walk) return;
    const go = () => store.mutate((s) => choosePath(s, i, { deferSettle: true }));
    if (prefs.skipBattleAnim) {
      go();
      return;
    }
    const to = spots[i] ?? HOME;
    setWalk({ to: { x: to.x, y: to.y - 6 }, index: i });
    setTimeout(go, 720);
  };

  const hero = walk?.to ?? HOME;
  const heroFlip = meta.facing === 'left' ? -1 : 1;
  const facingLeft = walk ? walk.to.x < HOME.x : false;

  return (
    <div className="explore">
      <div className="stage scene2d explore__scene" style={{ '--shift': `${(run.floor % 4) * -3}%` } as React.CSSProperties}>
        <div className="scene2d__world">
          <Art
            refs={gate.art}
            slot="scene"
            glyph=""
            label={gate.name}
            className="scene2d__bg explore__bg"
          />
          <span className="scene2d__floor" aria-hidden="true" />
          <GateFxLayer ui={gate.ui} />

          {showChoices &&
            run.choices.map((choice, i) => (
              <MapNode
                key={`${run.floor}-${i}-${choice.label}`}
                choice={choice}
                at={spots[i] ?? HOME}
                chosen={walk?.index === i}
                dim={walk !== null && walk.index !== i}
                onPick={() => pick(i)}
              />
            ))}

          {run.phase === 'rest' && <Campfire at={{ x: 64, y: 14 }} />}

          <div
            className={[
              'unit',
              'unit--party',
              walk ? 'unit--walk' : 'unit--idle',
              meta.framing === 'bust' ? 'unit--bust' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            style={
              {
                left: `${hero.x}%`,
                bottom: `${hero.y}%`,
                zIndex: 60,
                '--depth': (1 - hero.y / 90).toFixed(3),
                '--flip': heroFlip * (facingLeft ? -1 : 1),
              } as React.CSSProperties
            }
          >
            <span className="unit__shadow" aria-hidden="true" />
            {meta.framing === 'bust' && <span className="unit__circle" aria-hidden="true" />}
            <span className="unit__sprite">
              <Art refs={cls?.art} slot="battler" glyph={cls?.glyph ?? '🧍'} label={game.hunter.name} className="unit__art" />
            </span>
          </div>
        </div>

        {/* 머리말 — 게이트 이름과 층 */}
        <div className="scene2d__hud-top explore__hud">
          <span className="scene2d__where">
            <RankBadge rank={gate.rank} size="sm" /> {gate.name}
          </span>
          <span className="explore__floor">
            {run.floor} / {run.maxFloor}F{(run.expMult ?? 1) !== 1 ? ` · ⚡×${run.expMult}` : ''}
          </span>
        </div>
        <div className="explore__track" aria-label={`${run.floor}층 / ${run.maxFloor}층`}>
          {Array.from({ length: run.maxFloor }, (_, i) => (
            <span
              key={i}
              className={[
                i < run.floor ? 'is-done' : '',
                i === run.floor - 1 ? 'is-now' : '',
                i === run.maxFloor - 1 ? 'is-boss' : '',
              ]
                .filter(Boolean)
                .join(' ')}
            />
          ))}
        </div>

        <div className="explore__me">
          <Bar value={game.hunter.hp} max={derived.maxHp} kind="hp" compact />
          <Bar value={game.hunter.mp} max={derived.maxMp} kind="mp" compact />
        </div>

        {canSearch && (
          <button type="button" className="explore__search" onClick={() => store.mutate(searchCurrentFloor)} title={sense.track ? '흔적 추적 — 숨은 길을 찾을 수 있다' : '쓸 만한 것이 떨어져 있을지도 모른다'}>
            🔍<span>수색</span>
          </button>
        )}

        {/* 장면 안의 대사창 — 진입 · 사건 · 휴식 */}
        {run.event ? (
          <SceneBox title={run.event.title} kicker={NODE_LABEL[run.event.kind]}>
            <p>{run.event.text}</p>
            {run.event.gained && <Haul gained={run.event.gained} />}
            <button type="button" className="btn btn--primary" onClick={() => store.mutate(acknowledgeEvent)}>
              {run.phase === 'event' ? '계속' : '확인'}
            </button>
          </SceneBox>
        ) : run.phase === 'rest' ? (
          <SceneBox title="안전 구역" kicker="휴식">
            <p>마력 농도가 옅은 구역이다. 숨을 돌리면 체력과 마나를 일부 회복한다.</p>
            <button type="button" className="btn btn--primary" onClick={() => store.mutate(restAtCamp)}>
              🔥 휴식하기
            </button>
          </SceneBox>
        ) : run.phase === 'briefing' && run.floor === 0 ? (
          <SceneBox title={gate.name} kicker="진입" compact>
            <p>{gate.description}</p>
          </SceneBox>
        ) : showChoices && !walk ? (
          <p className="explore__prompt">
            {run.floor + 1 >= run.maxFloor ? '마지막 길 — 보스가 기다린다' : '어느 길로 갈까'}
            {!sense.detect && !sense.track ? ' · 길 너머가 보이지 않는다' : ''}
          </p>
        ) : null}
      </div>

      <div className="explore__foot">
        <div className="explore__haul">
          <Chip>EXP {run.pending.exp}</Chip>
          <Chip>◆ {run.pending.gold}</Chip>
          {Object.entries(run.pending.items).map(([id, count]) => (
            <Chip key={id}>
              {registry.items.get(id)?.glyph ?? '•'} {registry.items.get(id)?.name ?? id} ×{count}
            </Chip>
          ))}
        </div>
        <div className="explore__actions">
          <button type="button" className="btn btn--small btn--ghost" onClick={() => setShowLog((v) => !v)} aria-expanded={showLog}>
            기록 {showLog ? '▴' : '▾'}
          </button>
          <button type="button" className="btn btn--small btn--danger" onClick={() => store.mutate(abandonRun)}>
            철수 (보상 60%)
          </button>
        </div>
      </div>

      {showLog && (
        <div className="journal">
          {run.journal
            .slice(-12)
            .reverse()
            .map((line, i) => (
              <p key={`${run.journal.length - i}`} className="muted">
                {line}
              </p>
            ))}
        </div>
      )}
    </div>
  );
}

/** 갈림길 하나 — 종류를 알면 그 물체로, 모르면 문으로 */
function MapNode({
  choice,
  at,
  chosen,
  dim,
  onPick,
}: {
  choice: PathChoice;
  at: Spot;
  chosen: boolean;
  dim: boolean;
  onPick: () => void;
}): React.ReactElement {
  const known = choice.reveal === 'exact';
  const felt = choice.reveal !== 'unknown';
  const shape: NodeShape = known ? SHAPE_OF[choice.kind] : 'door';
  const danger = felt ? choice.danger : 'unknown';
  return (
    <button
      type="button"
      className={[
        'map-node',
        `map-node--${danger}`,
        `map-node--${shape}`,
        choice.hidden ? 'map-node--hidden' : '',
        chosen ? 'map-node--chosen' : '',
        dim ? 'map-node--dim' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      style={{ left: `${at.x}%`, bottom: `${at.y}%`, zIndex: Math.round(50 - at.y) } as React.CSSProperties}
      onClick={(e) => {
        e.stopPropagation();
        onPick();
      }}
      aria-label={`${choice.label} — ${choice.hint}${known ? ` (${NODE_LABEL[choice.kind]})` : ''}`}
    >
      <span className="map-node__obj" aria-hidden="true">
        <NodeArt shape={shape} known={known} />
      </span>
      <span className="map-node__label">
        <strong>{choice.label}</strong>
        <span className="map-node__tags">
          {known && <em>{NODE_LABEL[choice.kind]}</em>}
          {felt ? <em className={`tone-${choice.danger}`}>{DANGER_LABEL[choice.danger]}</em> : <em>???</em>}
          {choice.hidden && <em className="tone-hidden">히든</em>}
        </span>
      </span>
    </button>
  );
}

type NodeShape = 'door' | 'elite' | 'chest' | 'fire' | 'boss' | 'hole' | 'path';

const SHAPE_OF: Record<NodeKind, NodeShape> = {
  combat: 'door',
  elite: 'elite',
  treasure: 'chest',
  empty: 'path',
  rest: 'fire',
  boss: 'boss',
  hidden: 'hole',
};

/** 물체 그림 — 장면에 놓일 작은 SVG */
function NodeArt({ shape, known }: { shape: NodeShape; known: boolean }): React.ReactElement {
  switch (shape) {
    case 'chest':
      return (
        <svg viewBox="0 0 100 100">
          <ellipse cx="50" cy="90" rx="38" ry="7" fill="#0008" />
          <path d="M14 48h72v38H14z" fill="#7c4a1e" stroke="#1a0f06" strokeWidth="4" />
          <path d="M14 48c0-20 72-20 72 0z" fill="#9a5f28" stroke="#1a0f06" strokeWidth="4" />
          <path d="M14 56h72M44 48v38M56 48v38" stroke="#e8b04a" strokeWidth="5" />
          <rect x="44" y="54" width="12" height="12" rx="2" fill="#ffd977" stroke="#1a0f06" strokeWidth="3" />
          <circle className="map-node__twinkle" cx="72" cy="34" r="4" fill="#fff6c2" />
        </svg>
      );
    case 'fire':
      return (
        <svg viewBox="0 0 100 100">
          <ellipse cx="50" cy="90" rx="34" ry="7" fill="#0008" />
          <path d="M22 86l56-14M24 72l52 16" stroke="#3b2414" strokeWidth="8" strokeLinecap="round" />
          <path className="map-node__flame" d="M50 20c14 18 20 28 20 40a20 20 0 0 1-40 0c0-10 6-18 10-24 2 8 6 10 8 10-2-10 0-18 2-26z" fill="#f97316" stroke="#7c2d12" strokeWidth="3" />
          <path className="map-node__flame" d="M50 44c7 9 10 14 10 20a10 10 0 0 1-20 0c0-6 4-12 10-20z" fill="#fde68a" />
        </svg>
      );
    case 'boss':
      return (
        <svg viewBox="0 0 100 120">
          <ellipse cx="50" cy="112" rx="44" ry="7" fill="#0009" />
          <path d="M8 112V44a42 42 0 0 1 84 0v68z" fill="#1a0a10" stroke="#fbbf24" strokeWidth="5" />
          <path className="map-node__swirl" d="M18 110V46a32 32 0 0 1 64 0v64z" fill="url(#bossg)" />
          <defs>
            <radialGradient id="bossg" cx=".5" cy=".55" r=".6">
              <stop offset="0" stopColor="#fff" />
              <stop offset=".35" stopColor="#f87171" />
              <stop offset="1" stopColor="#450a0a" />
            </radialGradient>
          </defs>
          <path d="M34 26l8 10 8-14 8 14 8-10-4 18H38z" fill="#fbbf24" stroke="#1a0f06" strokeWidth="3" />
        </svg>
      );
    case 'elite':
      return (
        <svg viewBox="0 0 100 120">
          <ellipse cx="50" cy="112" rx="40" ry="7" fill="#0009" />
          <path d="M12 112V48a38 38 0 0 1 76 0v64z" fill="#140c12" stroke="#ef4444" strokeWidth="5" />
          <path className="map-node__swirl" d="M22 110V50a28 28 0 0 1 56 0v60z" fill="#7f1d1d" />
          <circle cx="50" cy="66" r="14" fill="#f5f5f4" stroke="#1a0f06" strokeWidth="3" />
          <circle cx="44" cy="64" r="4" fill="#1a0f06" />
          <circle cx="56" cy="64" r="4" fill="#1a0f06" />
          <path d="M44 80h12" stroke="#1a0f06" strokeWidth="3" />
        </svg>
      );
    case 'hole':
      return (
        <svg viewBox="0 0 100 100">
          <ellipse cx="50" cy="74" rx="42" ry="16" fill="#05030a" stroke="#a78bfa" strokeWidth="3" />
          <ellipse className="map-node__swirl" cx="50" cy="74" rx="30" ry="10" fill="#4c1d95" />
        </svg>
      );
    case 'path':
      return (
        <svg viewBox="0 0 100 100">
          <path d="M30 96L44 30h12l14 66z" fill="#ffffff14" stroke="#ffffff40" strokeWidth="2" />
          <path d="M50 40v10M50 62v10M50 84v8" stroke="#ffffff80" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 100 120">
          <ellipse cx="50" cy="112" rx="40" ry="7" fill="#0009" />
          <path d="M14 112V50a36 36 0 0 1 72 0v62z" fill="#161a26" stroke="#3a4560" strokeWidth="5" />
          <path className="map-node__swirl" d="M24 110V52a26 26 0 0 1 52 0v58z" fill="url(#doorg)" />
          <defs>
            <radialGradient id="doorg" cx=".5" cy=".6" r=".6">
              <stop offset="0" stopColor="var(--node-glow, #9fb4ff)" stopOpacity=".95" />
              <stop offset="1" stopColor="#0b0f1a" />
            </radialGradient>
          </defs>
          {!known && (
            <text x="50" y="90" textAnchor="middle" fontSize="34" fontWeight="900" fill="#ffffff" fillOpacity=".55">
              ?
            </text>
          )}
        </svg>
      );
  }
}

function Campfire({ at }: { at: Spot }): React.ReactElement {
  return (
    <span className="map-node map-node--safe map-node--fire map-node--static" style={{ left: `${at.x}%`, bottom: `${at.y}%`, zIndex: 40 }}>
      <span className="map-node__obj" aria-hidden="true">
        <NodeArt shape="fire" known />
      </span>
    </span>
  );
}

function SceneBox({
  title,
  kicker,
  compact,
  children,
}: {
  title: string;
  kicker: string;
  compact?: boolean;
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <div className={`scene-box ${compact ? 'scene-box--compact' : ''}`} role="dialog" aria-label={title}>
      <span className="scene-box__name">
        <em>{kicker}</em> {title}
      </span>
      <div className="scene-box__body">{children}</div>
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
