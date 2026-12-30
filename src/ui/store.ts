/**
 * 게임 상태 저장소.
 *
 * React 바깥에서 GameState를 들고 있고, 변경될 때마다 구독자에게 알린다.
 * 엔진은 상태를 제자리에서 바꾸므로 버전 카운터로 리렌더를 유발한다.
 */

import { useSyncExternalStore } from 'react';
import type { GameState, NewGameParams } from '../core/game.ts';
import { createGame } from '../core/game.ts';
import { loadGame, saveGame } from '../core/save.ts';

type Listener = () => void;

let state: GameState | null = null;
let version = 0;
const listeners = new Set<Listener>();

/** 자동 저장 디바운스 */
let saveTimer: ReturnType<typeof setTimeout> | null = null;
const AUTOSAVE_DELAY = 600;

function emit(): void {
  version += 1;
  for (const listener of listeners) listener();
  scheduleSave();
}

function scheduleSave(): void {
  if (!state) return;
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    if (state) saveGame(state);
    saveTimer = null;
  }, AUTOSAVE_DELAY);
}

export const store = {
  subscribe(listener: Listener): () => void {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot(): number {
    return version;
  },
  get(): GameState | null {
    return state;
  },
  /** 엔진 호출을 감싸 리렌더를 보장한다. */
  mutate<T>(fn: (state: GameState) => T): T | undefined {
    if (!state) return undefined;
    const result = fn(state);
    emit();
    return result;
  },
  set(next: GameState | null): void {
    state = next;
    emit();
  },
  startNew(params: NewGameParams): GameState {
    state = createGame(params);
    emit();
    return state;
  },
  loadFromStorage(): { ok: boolean; error?: string } {
    const { state: loaded, error } = loadGame();
    if (loaded) {
      state = loaded;
      emit();
      return { ok: true };
    }
    return { ok: false, error: error ?? '' };
  },
  saveNow(): boolean {
    if (!state) return false;
    return saveGame(state);
  },
  /** 기다리는 자동 저장이 있으면 지금 한다 — 탭을 닫거나 숨길 때 */
  flush(): void {
    if (!saveTimer) return;
    clearTimeout(saveTimer);
    saveTimer = null;
    if (state) saveGame(state);
  },
};

/** 컴포넌트에서 현재 게임 상태를 구독한다. */
export function useGame(): GameState | null {
  useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
  return store.get();
}

/** 상태가 반드시 있어야 하는 화면에서 쓴다. */
export function useGameRequired(): GameState {
  const game = useGame();
  if (!game) throw new Error('게임 상태가 없습니다');
  return game;
}
