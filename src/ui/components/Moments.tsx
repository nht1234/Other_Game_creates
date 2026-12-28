/**
 * 화면 전환과 축하 연출.
 *
 *   gate       게이트 진입 — 사선 패널이 화면을 가르고 게이트 이름이 박힌다
 *   encounter  일반 전투 돌입 — 하얀 일섬과 ENCOUNTER (보스는 전투 화면의 컷인이 맡는다)
 *   level      레벨 업 — 빛살과 LEVEL UP
 *   rank       등급 상승 — 큰 등급 글자와 RANK UP
 *
 * 게임 상태를 바꾸지 않는다. 직전 상태와 비교해서 '방금 일어난 일'만 골라 띄운다.
 * 클릭을 막지 않으며(pointer-events 없음), 정해진 시간이 지나면 스스로 사라진다.
 */

import { useEffect, useRef, useState } from 'react';
import { RANK_TINT } from '../../core/art.ts';
import type { GameState } from '../../core/game.ts';
import { registry } from '../../core/registry.ts';
import type { Rank } from '../../core/types.ts';
import { usePrefs } from '../prefs.ts';

type MomentKind = 'gate' | 'encounter' | 'level' | 'rank';

interface Moment {
  key: number;
  kind: MomentKind;
  title: string;
  sub?: string;
  rank?: Rank;
}

const LIFETIME: Record<MomentKind, number> = { gate: 1300, encounter: 700, level: 1900, rank: 2600 };

interface Seen {
  level: number;
  rank: Rank;
  runStarted: number | null;
  combat: object | null;
}

let seq = 0;

export function Moments({ game }: { game: GameState }): React.ReactElement | null {
  const prefs = usePrefs();
  const prev = useRef<Seen | null>(null);
  const [queue, setQueue] = useState<Moment[]>([]);

  useEffect(() => {
    const run = game.run;
    const now: Seen = {
      level: game.hunter.level,
      rank: game.hunter.rank,
      runStarted: run?.startedAt ?? null,
      combat: run?.combat ?? null,
    };
    const before = prev.current;
    prev.current = now;
    if (!before) return; // 처음 그릴 때는 지난 일로 친다

    const add: Moment[] = [];
    if (run && now.runStarted !== before.runStarted) {
      const gate = registry.gates.get(run.gateId);
      add.push({ key: ++seq, kind: 'gate', title: gate?.name ?? '게이트', sub: `${gate?.rank ?? ''}급 게이트 · ${run.maxFloor}층`, rank: gate?.rank });
    } else if (run?.combat && now.combat !== before.combat && run.floor < run.maxFloor && !prefs.skipBattleAnim) {
      add.push({ key: ++seq, kind: 'encounter', title: 'ENCOUNTER' });
    }
    if (now.rank !== before.rank) {
      add.push({ key: ++seq, kind: 'rank', title: `${now.rank}`, sub: `${now.rank}급 헌터로 등록되었다`, rank: now.rank });
    } else if (now.level > before.level) {
      add.push({ key: ++seq, kind: 'level', title: 'LEVEL UP!', sub: `Lv.${before.level} → Lv.${now.level}` });
    }
    if (add.length) setQueue((q) => [...q, ...add].slice(-4));
  });

  const current = queue[0];
  useEffect(() => {
    if (!current) return;
    const id = setTimeout(() => setQueue((q) => q.slice(1)), LIFETIME[current.kind]);
    return () => clearTimeout(id);
  }, [current]);

  if (!current) return null;
  const tint = current.rank ? RANK_TINT[current.rank] : undefined;

  return (
    <div
      key={current.key}
      className={`moment moment--${current.kind}`}
      style={{ '--moment-ms': `${LIFETIME[current.kind]}ms`, ...(tint ? { '--moment-tint': tint } : {}) } as React.CSSProperties}
      aria-live="polite"
      role="status"
    >
      {current.kind === 'gate' && (
        <>
          <span className="moment__panel moment__panel--a" />
          <span className="moment__panel moment__panel--b" />
          <div className="moment__card">
            <span className="moment__kicker">GATE OPEN</span>
            <strong className="moment__title">{current.title}</strong>
            <span className="moment__sub">{current.sub}</span>
          </div>
        </>
      )}
      {current.kind === 'encounter' && (
        <>
          <span className="moment__slash" />
          <strong className="moment__title">{current.title}</strong>
        </>
      )}
      {(current.kind === 'level' || current.kind === 'rank') && (
        <>
          <span className="moment__rays" />
          <div className="moment__card">
            {current.kind === 'rank' && <span className="moment__kicker">RANK UP</span>}
            <strong className="moment__title">{current.title}</strong>
            <span className="moment__sub">{current.sub}</span>
          </div>
        </>
      )}
    </div>
  );
}
