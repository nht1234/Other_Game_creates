/**
 * 직업별 서사.
 *
 * 계열마다 따로 흘러가는 이야기를 장(chapter) 단위로 둔다. 각 장은 조건을 채우면
 * '새 기록'으로 열리고, 읽으면 연대기에 남는다.
 *
 * 읽음 여부는 GameState.flags 에 `story:<장 ID>` 로 남긴다. 그래서 세이브 구조는
 * 바뀌지 않는다. 열렸는지는 저장하지 않고 매번 지금 상태로 계산한다 —
 * 예전 세이브를 불러와도 이미 지나온 장은 바로 열린다.
 *
 * 이 파일은 DOM 도 React 도 모른다. 본문 데이터는 content/stories.ts 에 있다.
 */

import { w } from './korean.ts';
import { registry } from './registry.ts';
import type { Hunter } from './hunter.ts';
import type { Rank } from './types.ts';
import { RANK_ORDER, rankAtLeast } from './types.ts';

export type StoryTrigger =
  /** 각성 직후 — 프롤로그 */
  | { kind: 'start' }
  /** 협회 재평가로 이 등급에 올랐을 때 */
  | { kind: 'rank'; rank: Rank }
  /** 이 게이트를 처음 공략했을 때 */
  | { kind: 'clear'; gateId: string };

export interface StoryChapter {
  id: string;
  classId: string;
  /** 같은 계열 안에서의 순서. 연대기는 이 순서로 늘어선다. */
  order: number;
  /** '1장' 같은 머리말 */
  label: string;
  title: string;
  trigger: StoryTrigger;
  /**
   * 문단들. `{name}` 은 헌터 이름, `{name:은/는}` 처럼 쓰면 받침에 맞는 조사가 붙는다.
   * 따옴표(“ 또는 「)로 시작하는 문단은 대사로 그린다.
   */
  body: string[];
  /** 배경으로 깔 게이트 ID — 비주얼노벨 화면이 그 게이트의 그림을 쓴다 */
  scene?: string;
}

/** 한 문단을 화자와 본문으로 나눈다. `강태호|“…”` → { speaker: '강태호', text: '“…”' } */
export interface StoryLine {
  speaker: string | null;
  text: string;
}

const SPEAKER = /^([^|“"「\n]{1,16})\|([\s\S]*)$/;

export function parseLine(paragraph: string): StoryLine {
  const m = SPEAKER.exec(paragraph);
  if (!m) return { speaker: null, text: paragraph };
  return { speaker: (m[1] ?? '').trim() || null, text: m[2] ?? '' };
}

/** 이 상태에서 열렸는지 판단하는 데 필요한 것만 */
export interface StoryContext {
  hunter: Pick<Hunter, 'classId' | 'rank' | 'name'>;
  clearedGates: Record<string, number>;
  flags: Record<string, number | boolean | string>;
}

export const STORY_FLAG_PREFIX = 'story:';

export function storyFlag(chapterId: string): string {
  return `${STORY_FLAG_PREFIX}${chapterId}`;
}

/** 이 계열의 장 전부, 순서대로 */
export function chaptersOf(classId: string): StoryChapter[] {
  return registry.stories
    .all()
    .filter((c) => c.classId === classId)
    .sort((a, b) => a.order - b.order);
}

export function chapterUnlocked(chapter: StoryChapter, ctx: StoryContext): boolean {
  if (chapter.classId !== ctx.hunter.classId) return false;
  const t = chapter.trigger;
  switch (t.kind) {
    case 'start':
      return true;
    case 'rank':
      return rankAtLeast(ctx.hunter.rank, t.rank);
    case 'clear':
      return (ctx.clearedGates[t.gateId] ?? 0) > 0;
  }
}

export function chapterRead(chapter: StoryChapter, ctx: Pick<StoryContext, 'flags'>): boolean {
  return ctx.flags[storyFlag(chapter.id)] === true;
}

/** 열렸지만 아직 읽지 않은 장, 순서대로 */
export function unreadChapters(ctx: StoryContext): StoryChapter[] {
  return chaptersOf(ctx.hunter.classId).filter((c) => chapterUnlocked(c, ctx) && !chapterRead(c, ctx));
}

/** 아직 열리지 않은 장이 어떻게 열리는지 — 연대기에 힌트로 보여 준다 */
export function triggerHint(trigger: StoryTrigger): string {
  switch (trigger.kind) {
    case 'start':
      return '각성';
    case 'rank':
      return `${trigger.rank}급 재평가`;
    case 'clear': {
      const gate = registry.gates.get(trigger.gateId);
      return `${gate?.name ?? trigger.gateId} 최초 공략`;
    }
  }
}

const PLACEHOLDER = /\{name(?::([^}]+))?\}/g;

/** 본문의 자리표시자를 헌터 이름으로 채운다 */
export function formatStoryText(text: string, hunterName: string): string {
  const name = hunterName.trim() || '헌터';
  return text.replace(PLACEHOLDER, (_m, pair?: string) => {
    if (!pair) return name;
    const [withB, withoutB] = pair.split('/');
    if (withB === undefined || withoutB === undefined) return name;
    return w(name, [withB, withoutB] as [string, string]);
  });
}

/** 본문에 쓰인 자리표시자 중 잘못된 것 — 콘텐츠 검사용 */
export function badPlaceholders(text: string): string[] {
  const bad: string[] = [];
  for (const m of text.matchAll(/\{[^}]*\}/g)) {
    const token = m[0];
    if (token === '{name}') continue;
    const pair = /^\{name:([^/}]+)\/([^/}]+)\}$/.exec(token);
    if (!pair) bad.push(token);
  }
  return bad;
}

/** 등급 장이 등급 순서와 맞게 놓였는지 확인할 때 쓴다 */
export function triggerWeight(trigger: StoryTrigger): number {
  switch (trigger.kind) {
    case 'start':
      return 0;
    case 'rank':
      return RANK_ORDER[trigger.rank] * 10;
    case 'clear': {
      const gate = registry.gates.get(trigger.gateId);
      return gate ? RANK_ORDER[gate.rank] * 10 + 5 : 999;
    }
  }
}
