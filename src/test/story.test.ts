import { beforeEach, describe, expect, it } from 'vitest';
import { registerContent } from '../content/index.ts';
import { createGame, enterGate, pendingStory, readChapter, reevaluate } from '../core/game.ts';
import type { GameState } from '../core/game.ts';
import { grantExp } from '../core/hunter.ts';
import { registry } from '../core/registry.ts';
import { migrate } from '../core/save.ts';
import {
  badPlaceholders,
  chapterUnlocked,
  chaptersOf,
  formatStoryText,
  parseLine,
  storyFlag,
  triggerWeight,
} from '../core/story.ts';
import { buildHunter, runGate } from '../sim/policy.ts';
import { expFor } from '../sim/policy.ts';

beforeEach(() => {
  registerContent({ force: true });
});

function newGame(classId = 'blade'): GameState {
  return createGame({ hunterName: '김인준', classId, seed: 'story-seed' });
}

describe('서사 콘텐츠', () => {
  it('모든 계열이 프롤로그부터 종장까지 여덟 장을 가진다', () => {
    for (const cls of registry.classes.all()) {
      const chapters = chaptersOf(cls.id);
      expect(chapters.length, cls.id).toBe(8);
      expect(chapters[0]?.trigger.kind).toBe('start');
      expect(chapters.at(-1)?.trigger).toEqual({ kind: 'clear', gateId: 'gate_calamity' });
    }
  });

  it('장 순서가 해금 순서와 맞는다 (뒤 장이 앞 장보다 먼저 열리지 않는다)', () => {
    for (const cls of registry.classes.all()) {
      const weights = chaptersOf(cls.id).map((c) => triggerWeight(c.trigger));
      expect(weights, cls.id).toEqual([...weights].sort((a, b) => a - b));
    }
  });

  it('본문에 잘못된 자리표시자나 고정 조사 표기가 없다', () => {
    for (const chapter of registry.stories.all()) {
      for (const p of chapter.body) {
        expect(badPlaceholders(p), chapter.id).toEqual([]);
        expect(p, chapter.id).not.toMatch(/은\(는\)|이\(가\)|을\(를\)|과\(와\)/);
        // {name:은/는} 이 이미 이름을 포함한다 — 앞에 {name} 을 또 붙이면 이름이 두 번 나온다
        expect(p, chapter.id).not.toContain('{name}{name:');
      }
    }
  });
});

describe('대사 화자', () => {
  it('`이름|대사` 를 화자와 본문으로 나눈다', () => {
    expect(parseLine('강태호|“그거, 윤재 거다.”')).toEqual({ speaker: '강태호', text: '“그거, 윤재 거다.”' });
    expect(parseLine('{name}|“비켜.”')).toEqual({ speaker: '{name}', text: '“비켜.”' });
    expect(parseLine('그날 밤, 비가 왔다.')).toEqual({ speaker: null, text: '그날 밤, 비가 왔다.' });
  });

  it('따옴표로 시작하는 대사에는 모두 화자가 붙어 있다', () => {
    for (const chapter of registry.stories.all()) {
      for (const p of chapter.body) {
        expect(/^[“"「]/.test(p), `${chapter.id}: ${p.slice(0, 20)} — 화자 없음`).toBe(false);
      }
    }
  });

  it('장 배경은 있는 게이트다', () => {
    for (const chapter of registry.stories.all()) {
      expect(chapter.scene, chapter.id).toBeDefined();
      expect(registry.gates.has(chapter.scene ?? ''), chapter.id).toBe(true);
    }
  });
});

describe('자리표시자', () => {
  it('받침에 맞는 조사를 붙인다', () => {
    expect(formatStoryText('{name:은/는} 걸었다', '김인준')).toBe('김인준은 걸었다');
    expect(formatStoryText('{name:은/는} 걸었다', '서아')).toBe('서아는 걸었다');
    expect(formatStoryText('{name:이/가} {name:을/를}', '하늘')).toBe('하늘이 하늘을');
    expect(formatStoryText('{name}의 칼', '서아')).toBe('서아의 칼');
  });

  it('이름이 비어 있으면 헌터라고 부른다', () => {
    expect(formatStoryText('{name:은/는}', '  ')).toBe('헌터는');
  });
});

describe('해금과 읽음', () => {
  it('새 게임은 자기 계열의 프롤로그만 열려 있다', () => {
    const g = newGame('mage');
    const pending = pendingStory(g);
    expect(pending.map((c) => c.id)).toEqual(['mage_0']);
    expect(g.log.some((l) => l.includes('새로운 기록'))).toBe(true);
  });

  it('다른 계열의 장은 읽을 수 없다', () => {
    const g = newGame('blade');
    expect(readChapter(g, 'healer_0')).toBe(false);
    expect(g.flags[storyFlag('healer_0')]).toBeUndefined();
  });

  it('읽으면 새 기록에서 빠진다', () => {
    const g = newGame();
    expect(readChapter(g, 'blade_0')).toBe(true);
    expect(pendingStory(g)).toEqual([]);
  });

  it('아직 열리지 않은 장은 읽을 수 없다', () => {
    const g = newGame();
    expect(readChapter(g, 'blade_1')).toBe(false);
  });

  it('재평가로 등급이 오르면 그 등급의 장이 열리고 알림이 남는다', () => {
    const g = newGame();
    readChapter(g, 'blade_0');
    expect(reevaluate(g)).toBeNull(); // 레벨이 모자라면 아무 일도 없다

    grantExp(g.hunter, expFor(10));
    expect(reevaluate(g)).toBe('D');
    expect(pendingStory(g).map((c) => c.id)).toEqual(['blade_1']);
    expect(g.log.at(-1)).toContain('이름 없는 기록');
  });

  it('게이트 최초 공략으로 열리는 장이 있다', () => {
    const chapter = registry.stories.require('guardian_6');
    const ctx = { hunter: { classId: 'guardian', rank: 'S' as const, name: 'x' }, clearedGates: {}, flags: {} };
    expect(chapterUnlocked(chapter, ctx)).toBe(false);
    expect(chapterUnlocked(chapter, { ...ctx, clearedGates: { gate_apex: 1 } })).toBe(true);
  });

  it('공략을 마치면 새로 열린 장을 알린다', () => {
    const g = buildHunter('blade', 70, 'story-apex');
    // 입장 조건만 채운다. 정점·재앙 균열은 아직 안 깬 상태.
    for (const gate of registry.gates.all()) {
      if (gate.id !== 'gate_apex' && gate.id !== 'gate_calamity') g.clearedGates[gate.id] = 1;
    }
    for (const c of chaptersOf('blade')) if (chapterUnlocked(c, g)) readChapter(g, c.id);
    enterGate(g, 'gate_apex');
    const out = runGate(g);
    if (!out.cleared) return; // 진 판이면 열리지 않는 게 맞다
    expect(pendingStory(g).map((c) => c.id)).toEqual(['blade_6']);
    expect(g.log.some((l) => l.includes('문지기의 검로'))).toBe(true);
  });

  it('예전 세이브를 불러오면 이미 지나온 장이 한꺼번에 열린다 (세이브 구조는 그대로)', () => {
    const g = newGame('assassin');
    grantExp(g.hunter, expFor(50));
    reevaluate(g);
    reevaluate(g);
    reevaluate(g);
    reevaluate(g);
    expect(g.hunter.rank).toBe('A');
    delete g.flags[storyFlag('assassin_0')];
    const loaded = migrate(JSON.parse(JSON.stringify(g)));
    expect(pendingStory(loaded).map((c) => c.id)).toEqual(['assassin_0', 'assassin_1', 'assassin_2', 'assassin_3', 'assassin_4']);
  });
});
