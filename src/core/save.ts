/**
 * 세이브 / 로드.
 *
 * 저장소는 localStorage. 구조를 바꾸면 SAVE_VERSION을 올리고
 * MIGRATIONS에 변환 함수를 추가한다. 기존 세이브를 깨뜨리지 않는 것이 원칙.
 */

import type { GameState } from './game.ts';
import { SAVE_VERSION } from './game.ts';
import { createQuestState } from './quests.ts';
import { createShopState } from './shop.ts';

const STORAGE_KEY = 'gate-hunter:save';
const BACKUP_KEY = 'gate-hunter:save:backup';

/** 버전 n → n+1 변환. 인덱스 n이 버전 n에서 n+1로 올리는 함수다. */
type Migration = (data: Record<string, unknown>) => Record<string, unknown>;

const MIGRATIONS: Record<number, Migration> = {
  /**
   * v6 → v7: 인물과의 대화가 생겼다. 빈 대화 목록을 넣는다.
   */
  6: (data) => ({ ...data, chats: data.chats ?? {}, version: 7 }),

  /**
   * v5 → v6: 스킬 강화와 장비 슬롯 강화가 생겼다. 헌터에 단계 기록을 0으로 채운다.
   */
  5: (data) => {
    const hunter = (data as { hunter?: Record<string, unknown> }).hunter;
    if (hunter) {
      hunter.skillLevels ??= {};
      hunter.slotLevels ??= { weapon: 0, armor: 0, accessory1: 0, accessory2: 0 };
    }
    return { ...data, version: 6 };
  },

  /**
   * v4 → v5: 협회 의뢰와 매점 랜덤 매물이 생겼다.
   * 예전 세이브에는 의뢰도 랜덤 매물도 없다. 빈 상태로 채워 둔다.
   * 랜덤 매물은 다음 귀환 때 새로 들어온다.
   */
  4: (data) => ({
    ...data,
    quests: data.quests ?? { offer: null, active: null, done: [] },
    shop: data.shop ?? { random: [] },
    version: 5,
  }),

  /**
   * v1 → v2: CombatState에 전투 시작 스냅샷(start)이 생겼다.
   * 공략 중에 저장된 세이브라면 현재 값으로 채운다. 그 전투의 연출 되감기만
   * 조금 부정확해질 뿐, 진행에는 영향이 없다.
   */
  1: (data) => {
    const run = (data as { run?: { combat?: Record<string, unknown> | null } }).run;
    const combat = run?.combat;
    if (combat && !combat.start) {
      const combatants = (combat.combatants ?? []) as { id: string; hp: number; mp: number }[];
      combat.start = Object.fromEntries(combatants.map((c) => [c.id, { hp: c.hp, mp: c.mp }]));
    }
    return { ...data, version: 2 };
  },

  /**
   * v2 → v3: 던전이 외길에서 갈림길로 바뀌었다.
   * 공략 중에 저장된 세이브에는 choices/node/event/searched 가 없다.
   * 갈림길은 비워 두고 phase 만 맞춰 둔다 — 다음 층으로 갈 때 새로 뽑힌다.
   */
  3: (data) => {
    const run = (data as { run?: Record<string, unknown> | null }).run;
    if (run) run.expMult ??= 1;
    return { ...data, surgeGates: [], version: 4 };
  },
  2: (data) => {
    const run = (data as { run?: Record<string, unknown> | null }).run;
    if (run) {
      run.choices ??= [];
      run.node ??= run.combat ? 'combat' : null;
      run.event ??= null;
      run.searched ??= true;
      run.quiet ??= 0;
      // 예전 'rest' 단계는 그대로 두면 갈림길이 없어 진행이 막힌다
      if (run.phase === 'rest') run.phase = 'floorCleared';
    }
    return { ...data, version: 3 };
  },
};

export interface SaveSlotInfo {
  exists: boolean;
  version?: number;
  hunterName?: string;
  level?: number;
  rank?: string;
  updatedAt?: number;
}

/**
 * localStorage를 못 쓰는 환경(사파리 프라이빗 모드, 샌드박스 iframe 등)을 위한 대체 저장소.
 * 탭을 닫으면 사라지지만, 그 전까지는 저장/불러오기가 평소처럼 동작한다.
 */
class MemoryStorage implements Storage {
  private map = new Map<string, string>();
  get length(): number {
    return this.map.size;
  }
  clear(): void {
    this.map.clear();
  }
  getItem(key: string): string | null {
    return this.map.get(key) ?? null;
  }
  key(index: number): string | null {
    return [...this.map.keys()][index] ?? null;
  }
  removeItem(key: string): void {
    this.map.delete(key);
  }
  setItem(key: string, value: string): void {
    this.map.set(key, value);
  }
}

let fallback: MemoryStorage | null = null;
let usingFallback = false;

/** 브라우저 저장소를 쓸 수 없어 메모리에만 보관 중인지 */
export function isUsingTemporaryStorage(): boolean {
  storage();
  return usingFallback;
}

function storage(): Storage {
  try {
    if (typeof localStorage === 'undefined') throw new Error('no localStorage');
    // 접근 자체가 던질 수 있어 읽기와 쓰기를 모두 시험한다
    const probe = 'gate-hunter:probe';
    localStorage.setItem(probe, '1');
    localStorage.removeItem(probe);
    usingFallback = false;
    return localStorage;
  } catch {
    usingFallback = true;
    fallback ??= new MemoryStorage();
    return fallback;
  }
}

export function saveGame(state: GameState): boolean {
  const store = storage();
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
  const raw = storage().getItem(STORAGE_KEY);
  if (!raw) return { state: null };
  try {
    return { state: migrate(JSON.parse(raw) as Record<string, unknown>) };
  } catch (e) {
    return { state: null, error: `세이브를 읽지 못했습니다: ${(e as Error).message}` };
  }
}

export function hasSave(): boolean {
  return storage().getItem(STORAGE_KEY) !== null;
}

export function deleteSave(): void {
  const store = storage();
  const current = store.getItem(STORAGE_KEY);
  if (current) store.setItem(BACKUP_KEY, current);
  store.removeItem(STORAGE_KEY);
}

export function slotInfo(): SaveSlotInfo {
  const raw = storage().getItem(STORAGE_KEY);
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
  return backfill(current);
}

/**
 * 빠진 최상위 필드를 기본값으로 채운다.
 *
 * 버전 번호가 맞아도 다른 빌드에서 내보낸 세이브에는 필드가 빠져 있을 수 있다.
 * 그대로 두면 첫 선택에서 `state.stats` 를 읽다가 터진다. 있는 값은 건드리지 않는다.
 */
function backfill(data: Record<string, unknown>): GameState {
  const d = data;
  d.clearedGates ??= {};
  d.surgeGates ??= [];
  d.flags ??= {};
  d.log ??= [];
  d.essence ??= 0;
  d.stats ??= {
    battlesWon: 0,
    battlesLost: 0,
    gatesCleared: 0,
    monstersSlain: 0,
    deepestFloor: 0,
  };
  d.quests ??= createQuestState();
  d.shop ??= createShopState();
  const hunter = d.hunter as Record<string, unknown> | undefined;
  if (hunter) {
    hunter.skillLevels ??= {};
    hunter.slotLevels ??= { weapon: 0, armor: 0, accessory1: 0, accessory2: 0 };
  }
  return d as unknown as GameState;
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
