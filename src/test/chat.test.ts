import { beforeEach, describe, expect, it } from 'vitest';
import { registerContent } from '../content/index.ts';
import { CHAT_LOG_MAX, characterMet, chatAttention, chatPrompt, newsSince, offlineReply, snapshotOf } from '../core/chat.ts';
import { SAVE_VERSION, chatOpen, chatPost, chatReset, createGame, readChapter } from '../core/game.ts';
import type { GameState } from '../core/game.ts';
import { registry } from '../core/registry.ts';
import { migrate } from '../core/save.ts';

function fresh(classId = 'blade'): GameState {
  return createGame({ hunterName: '하윤', classId, seed: 'chat-seed' });
}

const char = (id: string) => {
  const def = registry.characters.get(id);
  if (!def) throw new Error(id);
  return def;
};

beforeEach(() => registerContent({ force: true }));

describe('인물 데이터', () => {
  it('인물마다 첫마디·말 걸기 예시·준비된 대사가 있고, 콘텐츠 검사를 통과한다', () => {
    expect(registry.characters.all().length).toBeGreaterThanOrEqual(6);
    for (const c of registry.characters.all()) {
      expect(c.greeting.length, c.id).toBeGreaterThan(10);
      expect(c.starters.length, c.id).toBeGreaterThan(0);
      expect(c.offline.length, c.id).toBeGreaterThan(0);
      expect(c.accent, c.id).toMatch(/^#[0-9a-f]{6}$/i);
      expect(c.glyph, c.id).not.toBe('');
    }
  });

  it('계열마다 그 이야기 속 인물이 하나씩 있다', () => {
    for (const cls of registry.classes.all()) {
      expect(registry.characters.all().some((c) => c.classId === cls.id), cls.id).toBe(true);
    }
  });
});

describe('만남', () => {
  it('담당관은 처음부터, 내 이야기 속 인물은 그 장을 읽으면 만난다', () => {
    const g = fresh('blade');
    expect(characterMet(char('harin'), g)).toBe(true);
    expect(characterMet(char('taeho'), g)).toBe(false); // 3장에 나온다
    g.flags['story:blade_2'] = true;
    expect(characterMet(char('taeho'), g)).toBe(true);
  });

  it('다른 계열의 인물은 정해진 등급이 되면 협회에서 마주친다', () => {
    const g = fresh('blade');
    expect(characterMet(char('seojin'), g)).toBe(false);
    g.hunter.rank = 'D';
    expect(characterMet(char('seojin'), g)).toBe(true);
    expect(characterMet(char('ryu'), g)).toBe(false); // 류는 C급부터
    g.hunter.rank = 'C';
    expect(characterMet(char('ryu'), g)).toBe(true);
  });

  it('처음 만난 인물은 대화 탭에 표시된다', () => {
    const g = fresh('mage');
    expect(chatAttention(g)).toContain('harin');
    chatOpen(g, 'harin');
    expect(chatAttention(g)).not.toContain('harin');
  });
});

describe('대화 기록', () => {
  it('처음 열면 헌터 이름이 들어간 첫마디가 남는다', () => {
    const g = fresh();
    expect(chatOpen(g, 'harin')).toEqual([]);
    const log = g.chats.harin?.log ?? [];
    expect(log).toHaveLength(1);
    expect(log[0]?.from).toBe('char');
    expect(log[0]?.text).toContain('하윤 헌터님');
    expect(log[0]?.text).not.toContain('{name');
  });

  it('다른 계열 헌터에게는 다른 첫마디를 한다', () => {
    const blade = fresh('blade');
    const mage = fresh('mage');
    blade.flags['story:blade_2'] = true;
    mage.hunter.rank = 'D';
    chatOpen(blade, 'taeho');
    chatOpen(mage, 'taeho');
    expect(blade.chats.taeho?.log[0]?.text).toContain('칼집');
    expect(mage.chats.taeho?.log[0]?.text).not.toBe(blade.chats.taeho?.log[0]?.text);
  });

  it('지난 대화 뒤로 있었던 일을 한 줄로 남기고, 한 번만 남긴다', () => {
    const g = fresh();
    chatOpen(g, 'harin');
    g.clearedGates.gate_alley = 1;
    g.hunter.level = 4;
    g.stats.battlesLost = 1;
    const news = chatOpen(g, 'harin');
    expect(news.some((l) => l.includes('뒷골목') && l.includes('처음'))).toBe(true);
    expect(news.some((l) => l.includes('레벨'))).toBe(true);
    expect(news.some((l) => l.includes('쓰러졌다'))).toBe(true);
    expect(g.chats.harin?.log.at(-1)?.from).toBe('news');
    expect(chatOpen(g, 'harin')).toEqual([]);
  });

  it('새로 읽은 이야기도 소식이 된다', () => {
    const g = fresh('healer');
    chatOpen(g, 'harin');
    expect(readChapter(g, 'healer_0')).toBe(true);
    expect(newsSince(g, g.chats.harin!.seen).some((l) => l.includes('새 기록'))).toBe(true);
  });

  it('기록은 정해진 길이까지만 남는다', () => {
    const g = fresh();
    chatOpen(g, 'harin');
    for (let i = 0; i < CHAT_LOG_MAX + 30; i += 1) chatPost(g, 'harin', i % 2 ? 'char' : 'me', `말 ${i}`);
    expect(g.chats.harin?.log).toHaveLength(CHAT_LOG_MAX);
    expect(g.chats.harin?.log.at(-1)?.text).toBe(`말 ${CHAT_LOG_MAX + 29}`);
  });

  it('빈 말이나 없는 인물에게는 남기지 않는다', () => {
    const g = fresh();
    chatPost(g, 'harin', 'me', '   ');
    chatPost(g, 'nobody', 'me', '안녕');
    expect(g.chats.harin).toBeUndefined();
    expect(g.chats.nobody).toBeUndefined();
  });

  it('처음부터 다시 하면 기록이 사라진다', () => {
    const g = fresh();
    chatOpen(g, 'harin');
    chatPost(g, 'harin', 'me', '안녕하세요');
    chatReset(g, 'harin');
    expect(g.chats.harin).toBeUndefined();
  });
});

describe('AI에게 건네는 대화', () => {
  it('첫 메시지는 인물·세계·규칙을 담은 지시문이고, 마지막은 늘 헌터 쪽이다', () => {
    const g = fresh();
    chatOpen(g, 'harin');
    const prompt = chatPrompt(char('harin'), g, g.chats.harin!.log);
    expect(prompt[0]?.role).toBe('user');
    expect(prompt[0]?.content).toContain('유하린');
    expect(prompt[0]?.content).toContain('[규칙]');
    expect(prompt[0]?.content).toContain('하윤');
    expect(prompt.at(-1)?.role).toBe('user');
    // user / assistant 가 번갈아 온다
    for (let i = 1; i < prompt.length; i += 1) expect(prompt[i]?.role).not.toBe(prompt[i - 1]?.role);
  });

  it('소식은 [상황] 으로 건넨다', () => {
    const g = fresh();
    chatOpen(g, 'harin');
    g.clearedGates.gate_alley = 1;
    chatOpen(g, 'harin');
    const prompt = chatPrompt(char('harin'), g, g.chats.harin!.log);
    expect(prompt.at(-1)?.content).toContain('[상황]');
    expect(prompt.at(-1)?.content).toContain('뒷골목');
  });

  it('내 이야기 속 인물은 읽은 장까지만 안다', () => {
    const g = fresh('blade');
    for (const id of ['blade_0', 'blade_1', 'blade_2']) g.flags[`story:${id}`] = true;
    const text = chatPrompt(char('taeho'), g, [])[0]?.content ?? '';
    expect(text).toContain('[함께 겪은 일]');
    expect(text).toContain(registry.stories.get('blade_2')!.title);
    expect(text).not.toContain(registry.stories.get('blade_3')!.title);
    expect(text).not.toContain('{name');
  });

  it('다른 계열 헌터에게는 이야기 본문을 주지 않는다', () => {
    const g = fresh('mage');
    g.hunter.rank = 'D';
    g.flags['story:mage_0'] = true;
    const text = chatPrompt(char('taeho'), g, [])[0]?.content ?? '';
    expect(text).not.toContain('[함께 겪은 일]');
  });

  it('AI가 없을 때의 대답은 기록 길이로 정해진다 (결정적)', () => {
    const g = fresh();
    chatOpen(g, 'harin');
    const a = offlineReply(char('harin'), g.chats.harin!.log);
    expect(offlineReply(char('harin'), g.chats.harin!.log)).toBe(a);
    expect(char('harin').offline).toContain(a);
  });

  it('스냅숏은 지금 상태를 복사한다 (나중 변경에 끌려가지 않는다)', () => {
    const g = fresh();
    const snap = snapshotOf(g);
    g.clearedGates.gate_alley = 3;
    expect(snap.gates.gate_alley).toBeUndefined();
  });
});

describe('세이브', () => {
  it('대화가 생기기 전(v6) 세이브는 빈 대화 목록으로 올라온다', () => {
    const old = JSON.parse(JSON.stringify(fresh())) as Record<string, unknown>;
    delete old.chats;
    old.version = 6;
    const migrated = migrate(old);
    expect(migrated.version).toBe(SAVE_VERSION);
    expect(migrated.chats).toEqual({});
  });
});
