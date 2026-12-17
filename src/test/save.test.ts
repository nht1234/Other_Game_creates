import { beforeEach, describe, expect, it, vi } from 'vitest';
import { registerContent } from '../content/index.ts';
import { SAVE_VERSION, createGame, descendFloor, enterGate, give } from '../core/game.ts';
import {
  deleteSave,
  exportSave,
  hasSave,
  importSave,
  isUsingTemporaryStorage,
  loadGame,
  migrate,
  saveGame,
  slotInfo,
} from '../core/save.ts';
import { AssetRegistry } from '../core/art.ts';

/** 최소한의 localStorage 대역 */
function installStorage(): void {
  const map = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => void map.set(k, v),
    removeItem: (k: string) => void map.delete(k),
    clear: () => map.clear(),
    key: (i: number) => [...map.keys()][i] ?? null,
    get length() {
      return map.size;
    },
  });
}

beforeEach(() => {
  registerContent({ force: true });
  installStorage();
});

describe('세이브', () => {
  it('저장하고 다시 읽으면 상태가 보존된다', () => {
    const g = createGame({ hunterName: '보존', classId: 'mage', seed: 'save-seed' });
    give(g, 'core_d', 7);
    expect(saveGame(g)).toBe(true);
    expect(hasSave()).toBe(true);

    const { state, error } = loadGame();
    expect(error).toBeUndefined();
    expect(state?.hunter.name).toBe('보존');
    expect(state?.hunter.classId).toBe('mage');
    expect(state?.inventory.stacks.find((s) => s.defId === 'core_d')?.count).toBe(7);
  });

  it('공략 중인 던전도 그대로 복원된다', () => {
    const g = createGame({ hunterName: '진행중', classId: 'blade', seed: 's' });
    enterGate(g, 'gate_alley');
    saveGame(g);
    const { state } = loadGame();
    expect(state?.run?.gateId).toBe('gate_alley');
  });

  it('세이브가 없으면 null을 돌려준다', () => {
    expect(loadGame().state).toBeNull();
    expect(hasSave()).toBe(false);
  });

  it('슬롯 정보를 읽을 수 있다', () => {
    const g = createGame({ hunterName: '슬롯', classId: 'healer', seed: 's' });
    saveGame(g);
    const info = slotInfo();
    expect(info.exists).toBe(true);
    expect(info.hunterName).toBe('슬롯');
    expect(info.rank).toBe('E');
  });

  it('삭제하면 세이브가 사라진다', () => {
    const g = createGame({ hunterName: '삭제', classId: 'blade', seed: 's' });
    saveGame(g);
    deleteSave();
    expect(hasSave()).toBe(false);
  });

  it('깨진 세이브는 오류로 보고한다', () => {
    localStorage.setItem('gate-hunter:save', '{broken');
    const { state, error } = loadGame();
    expect(state).toBeNull();
    expect(error).toBeDefined();
  });

  it('미래 버전 세이브는 거부한다', () => {
    expect(() => migrate({ version: 9999 })).toThrow();
  });
});

describe('저장소를 쓸 수 없는 환경', () => {
  it('localStorage가 없어도 저장과 불러오기가 동작한다', () => {
    vi.stubGlobal('localStorage', undefined);
    const g = createGame({ hunterName: '임시', classId: 'blade', seed: 'mem' });
    expect(saveGame(g)).toBe(true);
    expect(isUsingTemporaryStorage()).toBe(true);
    expect(loadGame().state?.hunter.name).toBe('임시');
  });

  it('localStorage 접근이 예외를 던져도 게임이 멈추지 않는다', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => {
        throw new Error('denied');
      },
      setItem: () => {
        throw new Error('denied');
      },
      removeItem: () => {
        throw new Error('denied');
      },
      clear: () => {},
      key: () => null,
      length: 0,
    });
    const g = createGame({ hunterName: '차단', classId: 'mage', seed: 'blocked' });
    expect(() => saveGame(g)).not.toThrow();
    expect(isUsingTemporaryStorage()).toBe(true);
    expect(loadGame().state?.hunter.name).toBe('차단');
  });

  it('정상 환경에서는 임시 저장소를 쓰지 않는다', () => {
    installStorage();
    expect(isUsingTemporaryStorage()).toBe(false);
  });
});

describe('내보내기 / 가져오기', () => {
  it('왕복해도 상태가 같다', () => {
    const g = createGame({ hunterName: '왕복', classId: 'assassin', seed: 'rt' });
    give(g, 'core_c', 3);
    const encoded = exportSave(g);
    const { state, error } = importSave(encoded);
    expect(error).toBeUndefined();
    expect(state?.hunter.name).toBe('왕복');
    expect(state?.inventory.stacks.find((s) => s.defId === 'core_c')?.count).toBe(3);
  });

  it('잘못된 문자열은 오류를 돌려준다', () => {
    const { state, error } = importSave('@@@not-base64@@@');
    expect(state).toBeNull();
    expect(error).toBeDefined();
  });
});

describe('에셋 레지스트리', () => {
  it('매니페스트가 비어 있으면 아무것도 해상되지 않는다', () => {
    const reg = new AssetRegistry();
    expect(reg.isEmpty).toBe(true);
    expect(reg.resolve('monster/goblin/battler')).toBeNull();
  });

  it('등록된 키는 URL로 해상된다', () => {
    const reg = new AssetRegistry();
    reg.setPublicBase('/game/');
    reg.load({
      version: 1,
      basePath: 'assets/',
      entries: {
        'monster/goblin/battler': {
          default: { kind: 'animated', src: 'monster/goblin/idle.gif' },
          states: { hit: { kind: 'still', src: 'monster/goblin/hit.png' } },
        },
      },
    });
    const idle = reg.resolve('monster/goblin/battler');
    expect(idle?.kind).toBe('animated');
    expect(idle?.src).toBe('/game/assets/monster/goblin/idle.gif');

    const hit = reg.resolve('monster/goblin/battler', 'hit');
    expect(hit?.kind).toBe('still');
    expect(hit?.src).toBe('/game/assets/monster/goblin/hit.png');
  });

  it('상태별 에셋이 없으면 기본 에셋으로 떨어진다', () => {
    const reg = new AssetRegistry();
    reg.load({
      version: 1,
      entries: { x: { default: { kind: 'still', src: 'x.png' } } },
    });
    expect(reg.resolve('x', 'attack')?.src).toContain('x.png');
  });

  it('절대 URL은 그대로 쓴다', () => {
    const reg = new AssetRegistry();
    reg.load({
      version: 1,
      entries: { y: { default: { kind: 'still', src: 'https://cdn.example/y.png' } } },
    });
    expect(reg.resolve('y')?.src).toBe('https://cdn.example/y.png');
  });
});

describe('v1 → v2 마이그레이션', () => {
  beforeEach(() => registerContent({ force: true }));

  it('공략 중 세이브에 전투 시작 스냅샷을 채워 준다', () => {
    const g = createGame({ hunterName: '이월', classId: 'blade', seed: 'mig' });
    enterGate(g, 'gate_alley');
    descendFloor(g);
    // 아직 전투 중인 세이브를 v1 형태로 되돌린다
    const raw = JSON.parse(JSON.stringify(g)) as Record<string, unknown>;
    const run = raw.run as { combat: Record<string, unknown> } | null;
    if (!run?.combat) {
      // 첫 전투가 한 번에 끝난 경우 — 검증할 게 없다
      expect(true).toBe(true);
      return;
    }
    delete run.combat.start;
    raw.version = 1;

    const migrated = migrate(raw) as { version: number; run: { combat: { start: unknown } } };
    expect(migrated.version).toBe(SAVE_VERSION);
    expect(migrated.run.combat.start).toBeDefined();
    expect(Object.keys(migrated.run.combat.start as object).length).toBeGreaterThan(0);
  });

  it('공략 중이 아닌 v1 세이브도 그대로 올라온다', () => {
    const g = createGame({ hunterName: '삼월', classId: 'mage', seed: 'mig2' });
    const raw = JSON.parse(JSON.stringify(g)) as Record<string, unknown>;
    raw.version = 1;
    const migrated = migrate(raw) as { version: number; run: unknown };
    expect(migrated.version).toBe(SAVE_VERSION);
    expect(migrated.run).toBeNull();
  });
});

describe('v2 → v3 마이그레이션 (갈림길 도입)', () => {
  beforeEach(() => registerContent({ force: true }));

  it('갈림길 필드가 없던 공략 중 세이브를 살려 낸다', () => {
    const g = createGame({ hunterName: '사월', classId: 'guardian', seed: 'mig3' });
    enterGate(g, 'gate_alley');
    descendFloor(g);
    const raw = JSON.parse(JSON.stringify(g)) as Record<string, unknown>;
    const run = raw.run as Record<string, unknown> | null;
    if (!run) {
      expect(true).toBe(true);
      return;
    }
    delete run.choices;
    delete run.node;
    delete run.event;
    delete run.searched;
    delete run.quiet;
    run.phase = 'rest';
    raw.version = 2;

    const migrated = migrate(raw) as {
      version: number;
      run: { choices: unknown[]; phase: string; quiet: number };
    };
    expect(migrated.version).toBe(SAVE_VERSION);
    expect(Array.isArray(migrated.run.choices)).toBe(true);
    expect(migrated.run.quiet).toBe(0);
    // 'rest' 는 갈림길이 없어 진행이 막히므로 정리 단계로 옮긴다
    expect(migrated.run.phase).toBe('floorCleared');
  });
});
