/**
 * 엔진 로그를 시간에 맞춰 되먹이는 훅.
 *
 * 엔진은 명령 하나로 아군 턴부터 적의 반격까지 한 번에 끝낸다.
 * 이 훅은 그 결과를 바로 그리지 않고, 로그를 하나씩 꺼내 화면 상태에
 * 반영하면서 사이사이 시간을 둔다. 엔진 상태는 건드리지 않는다.
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { find, type CombatState } from '../../core/combat.ts';
import {
  applyEvent,
  durationOf,
  startView,
  syncToEngine,
  prunePopups,
  type BattleView,
} from './view.ts';

const MAX_POPUPS = 12;

const BLANK: BattleView = {
  units: {},
  actorId: null,
  popups: [],
  banner: null,
  shake: 0,
  flash: null,
  hitstop: false,
  played: 0,
  round: 1,
};

export interface Playback {
  view: BattleView;
  /** 아직 보여줄 로그가 남아 있다 — 이 동안은 입력을 받지 않는다 */
  playing: boolean;
  /** 남은 연출을 건너뛰고 결과로 점프한다 */
  skip: () => void;
}

export function usePlayback(combat: CombatState | null, speed: number): Playback {
  const [view, setView] = useState<BattleView>(BLANK);
  const cursor = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const live = useRef(false);
  const rate = useRef(speed);
  rate.current = Math.max(0.1, speed);

  const logLength = combat?.log.length ?? 0;

  // 새 전투가 열리면 시작 지점으로 되돌린다
  useEffect(() => {
    live.current = false;
    clearTimeout(timer.current);
    cursor.current = 0;
    setView(combat ? startView(combat) : BLANK);
  }, [combat]);

  useEffect(() => {
    if (!combat) return;
    if (cursor.current >= logLength) return;

    live.current = true;
    const lookup = (id: string) => find(combat, id);

    const step = (): void => {
      if (!live.current) return;
      const event = combat.log[cursor.current];
      if (!event) {
        live.current = false;
        setView((v) => syncToEngine(v, combat));
        return;
      }
      cursor.current += 1;
      const at = cursor.current;
      setView((v) => prunePopups(applyEvent({ ...v, played: at }, event, lookup), MAX_POPUPS));
      const prev = cursor.current >= 2 ? combat.log[cursor.current - 2] : undefined;
      timer.current = setTimeout(step, durationOf(event, prev) / rate.current);
    };

    step();
    return () => {
      live.current = false;
      clearTimeout(timer.current);
    };
  }, [combat, logLength]);

  const skip = useCallback(() => {
    if (!combat) return;
    live.current = false;
    clearTimeout(timer.current);
    cursor.current = combat.log.length;
    setView((v) => syncToEngine(v, combat));
  }, [combat]);

  return { view, playing: view.played < logLength, skip };
}
