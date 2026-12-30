/**
 * 화면 전환과 축하 연출.
 *
 *   gate       게이트 진입 — 사선 패널이 화면을 가르고 게이트 이름이 박힌다
 *   encounter  일반 전투 돌입 — 하얀 일섬과 ENCOUNTER (보스는 전투 화면의 컷인이 맡는다)
 *   level      레벨 업 — 빛살과 LEVEL UP
 *   rank       등급 상승 — 큰 등급 글자와 RANK UP
 *   clear      게이트 공략 완료 — GATE CLEAR 와 받은 보상
 *   fail       전멸 — 구조대 후송
 *   leave      철수 · 이탈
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

type MomentKind = 'gate' | 'encounter' | 'level' | 'rank' | 'clear' | 'fail' | 'leave';

interface Moment {
  key: number;
  kind: MomentKind;
  title: string;
  sub?: string;
  rank?: Rank;
}

const LIFETIME: Record<MomentKind, number> = { gate: 1300, encounter: 700, level: 1900, rank: 2600, clear: 2300, fail: 2000, leave: 1500 };

interface Seen {
  level: number;
  rank: Rank;
  runStarted: number | null;
  runGate: string | null;
  combat: object | null;
  cleared: number;
  lost: number;
}

/** 방금 정산된 보상 한 줄 — game.ts 의 payout 이 남긴 로그에서 읽는다 */
function lastHaul(log: readonly string[]): string | undefined {
  for (let i = log.length - 1; i >= Math.max(0, log.length - 6); i -= 1) {
    const m = /경험치 \+(\d+), 골드 \+(\d+)/.exec(log[i] ?? '');
    if (m && (m[1] !== "0" || m[2] !== "0")) return `EXP +${Number(m[1]).toLocaleString()} · ◆ +${Number(m[2]).toLocaleString()}`;
    if (m) return undefined;
  }
  return undefined;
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
      runGate: run?.gateId ?? null,
      combat: run?.combat ?? null,
      cleared: game.stats.gatesCleared,
      lost: game.stats.battlesLost,
    };
    const before = prev.current;
    prev.current = now;
    if (!before) return; // 처음 그릴 때는 지난 일로 친다

    const add: Moment[] = [];
    // 공략이 끝났다 — 어떻게 끝났는지는 통계가 말해 준다
    if (!run && before.runStarted !== null) {
      const gate = before.runGate ? registry.gates.get(before.runGate) : undefined;
      const haul = lastHaul(game.log);
      if (now.cleared > before.cleared) {
        add.push({ key: ++seq, kind: 'clear', title: 'GATE CLEAR', sub: [gate?.name, haul].filter(Boolean).join(' · '), rank: gate?.rank });
      } else if (now.lost > before.lost) {
        add.push({ key: ++seq, kind: 'fail', title: '구조대 후송', sub: [gate?.name ? `${gate.name} 공략 실패` : '', haul].filter(Boolean).join(' · ') });
      } else {
        add.push({ key: ++seq, kind: 'leave', title: '귀환', sub: [gate?.name ? `${gate.name}에서 물러났다` : '', haul].filter(Boolean).join(' · ') });
      }
    }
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
      {(current.kind === 'clear' || current.kind === 'fail' || current.kind === 'leave') && (
        <>
          {current.kind === 'clear' && <span className="moment__rays" />}
          <span className="moment__band" />
          <div className="moment__card">
            <strong className="moment__title">{current.title}</strong>
            {current.sub && <span className="moment__sub">{current.sub}</span>}
          </div>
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
