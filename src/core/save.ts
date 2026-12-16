/**
 * 세이브 / 로드.
 *
 * 저장소는 localStorage. 구조를 바꾸면 SAVE_VERSION을 올리고
 * MIGRATIONS에 변환 함수를 추가한다. 기존 세이브를 깨뜨리지 않는 것이 원칙.
 */

import type { GameState } from './game.ts';
import { SAVE_VERSION } from './game.ts';

const STORAGE_KEY = 'gate-hunter:save';
const BACKUP_KEY = 'gate-hunter:save:backup';

/** 버전 n → n+1 변환. 인덱스 n이 버전 n에서 n+1로 올리는 함수다. */
type Migration = (data: Record<string, unknown>) => Record<string, unknown>;

const MIGRATIONS: Record<number, Migration> = {
  // 예시:
  // 1: (data) => ({ ...data, newField: 0, version: 2 }),
};

export interface SaveSlotInfo {
  exists: boolean;
  version?: number;
  hunterName?: string;
  level?: number;
  rank?: string;
  updatedAt?: number;
}

function storage(): Storage | null {
  try {
    if (typeof localStorage === 'undefined') return null;
    // 사파리 프라이빗 모드 등에서 접근 자체가 던질 수 있다
    localStorage.getItem('__probe__');
    return localStorage;
  } catch {
    return null;
  }
}

export function saveGame(state: GameState): boolean {
  const store = storage();
  if (!store) return false;
  try {
    const previous = store.getItem(STORAGE_KEY);
    if (previous) store.setItem(BACKUP_KEY, previous);
    state.updatedAt = Date.now();
    store.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function loadGame(): { state: GameState | null; error?: string } {
  const store = storage();
  if (!store) return { state: null, error: '이 브라우저에서는 저장 기능을 쓸 수 없습니다' };
  const raw = store.getItem(STORAGE_KEY);
  if (!raw) return { state: null };
  try {
    return { state: migrate(JSON.parse(raw) as Record<string, unknown>) };
  } catch (e) {
    return { state: null, error: `세이브를 읽지 못했습니다: ${(e as Error).message}` };
  }
}

export function hasSave(): boolean {
  return !!storage()?.getItem(STORAGE_KEY);
}

export function deleteSave(): void {
  const store = storage();
  if (!store) return;
  const current = store.getItem(STORAGE_KEY);
  if (current) store.setItem(BACKUP_KEY, current);
  store.removeItem(STORAGE_KEY);
}

export function slotInfo(): SaveSlotInfo {
  const store = storage();
  const raw = store?.getItem(STORAGE_KEY);
  if (!raw) return { exists: false };
  try {
    const data = JSON.parse(raw) as GameState;
    return {
      exists: true,
      version: data.version,
      hunterName: data.hunter?.name,
      level: data.hunter?.level,
      rank: data.hunter?.rank,
      updatedAt: data.updatedAt,
    };
  } catch {
    return { exists: true };
  }
}

/** 버전을 현재까지 끌어올린다. */
export function migrate(data: Record<string, unknown>): GameState {
  let current = data;
  let version = typeof current.version === 'number' ? current.version : 1;

  while (version < SAVE_VERSION) {
    const step = MIGRATIONS[version];
    if (!step) {
      throw new Error(`버전 ${version} → ${version + 1} 마이그레이션이 없습니다`);
    }
    current = step(current);
    version = typeof current.version === 'number' ? current.version : version + 1;
  }

  if (version > SAVE_VERSION) {
    throw new Error('더 새로운 버전에서 만든 세이브입니다. 게임을 새로고침해 주세요.');
  }
  return current as unknown as GameState;
}

// ---------------------------------------------------------------------------
// 내보내기 / 가져오기 — 브라우저 저장소가 날아가도 복구할 수 있도록
// ---------------------------------------------------------------------------

export function exportSave(state: GameState): string {
  return btoa(encodeURIComponent(JSON.stringify(state)));
}

export function importSave(encoded: string): { state: GameState | null; error?: string } {
  try {
    const json = decodeURIComponent(atob(encoded.trim()));
    return { state: migrate(JSON.parse(json) as Record<string, unknown>) };
  } catch (e) {
    return { state: null, error: `가져오기 실패: ${(e as Error).message}` };
  }
}
