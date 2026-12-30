/**
 * 인물과의 대화 — 누구를 만났는지, 지난 대화 뒤로 무슨 일이 있었는지, AI에게 무엇을 건넬지.
 *
 * 여기는 순수 TypeScript다. 실제로 AI를 부르는 건 화면(ui/ai.ts)의 일이고,
 * 이 모듈은 '무엇을 물을지'만 만든다. 그래서 Node 테스트에서 프롬프트를 검사할 수 있다.
 *
 * 인물 데이터는 content/characters.ts.
 */

import { formatStoryText, chaptersOf, chapterRead, parseLine, storyFlag } from './story.ts';
import { rankAtLeast } from './types.ts';
import { registry } from './registry.ts';
import type { ArtRefs } from './art.ts';
import type { Hunter } from './hunter.ts';
import type { Rank } from './types.ts';
import { josa } from './korean.ts';

// ---------------------------------------------------------------------------
// 인물
// ---------------------------------------------------------------------------

export interface CharacterDef {
  id: string;
  name: string;
  /** 이름 밑의 한 줄 — 'C급 검사 · 최고참 현역' */
  title: string;
  /** 목록 카드의 한 문장 */
  tagline: string;
  tags: string[];
  accent: string;
  glyph: string;
  art?: ArtRefs;
  /** 그림 생성기가 쓰는 겉모습 (scripts/gen-art.ts) */
  figure?: { hair: 'short' | 'long' | 'spiky' | 'hood' | 'none'; prop: 'sword' | 'staff' | 'shield' | 'dagger' | 'orb' | 'bow' | 'none'; palette: string };
  /** 그림 프롬프트용 영어 외모 묘사 */
  look?: string;

  /** 이 인물이 등장하는 계열 서사. 없으면 모두의 인물(협회 직원 같은). */
  classId?: string;
  /** 그 계열 헌터는 이 장을 읽으면 만난다 (0부터) */
  storyChapter?: number;
  /** 다른 계열 헌터는 이 등급이 되면 협회에서 마주친다. 없으면 만나지 못한다. */
  meetRank?: Rank;

  age: string;
  /** 성격 */
  persona: string;
  /** 말투 */
  speech: string;
  /** 헌터도 알 수 있는 배경 */
  background: string;
  /** 직접 말하지 않는 것 — AI는 암시만 한다 */
  secrets: string;

  /** 첫 만남의 첫마디. 이야기의 주인공에게 */
  greeting: string;
  /** 다른 계열 헌터에게 (없으면 greeting) */
  greetingOther?: string;
  /** 말 걸기 예시 */
  starters: string[];
  /** AI를 쓸 수 없을 때 돌려 가며 하는 말 */
  offline: string[];
}

export function characterMet(def: CharacterDef, state: { hunter: Pick<Hunter, 'classId' | 'rank'>; flags: Record<string, number | boolean | string> }): boolean {
  if (!def.classId) return true;
  if (def.classId === state.hunter.classId) {
    return state.flags[storyFlag(`${def.classId}_${def.storyChapter ?? 0}`)] === true;
  }
  return def.meetRank !== undefined && rankAtLeast(state.hunter.rank, def.meetRank);
}

/** 아직 못 만났다면 언제 만나는지 */
export function meetHint(def: CharacterDef, classId: string): string {
  if (def.classId === classId) return '이야기 속에서 만난다';
  if (def.meetRank) return `${def.meetRank}급이 되면 협회에서 마주친다`;
  return '다른 계열의 이야기에 사는 사람';
}

/** 이 헌터의 이야기 속 인물인가 */
export function isOwnStory(def: CharacterDef, classId: string): boolean {
  return def.classId === classId;
}

// ---------------------------------------------------------------------------
// 대화 기록
// ---------------------------------------------------------------------------

export interface ChatMessage {
  /** me: 헌터, char: 인물, news: 지난 대화 뒤에 일어난 일 */
  from: 'me' | 'char' | 'news';
  text: string;
  at: number;
}

/** 지난 대화 때의 헌터 — 이것과 지금을 비교해 '그동안 있었던 일'을 만든다 */
export interface ChatSnapshot {
  level: number;
  rank: Rank;
  gates: Record<string, number>;
  lost: number;
  story: string[];
}

export interface ChatThread {
  log: ChatMessage[];
  seen: ChatSnapshot;
}

/** 한 인물과의 기록은 이만큼만 남긴다 — 세이브가 무한히 커지지 않게 */
export const CHAT_LOG_MAX = 120;
/** AI에게는 최근 이만큼만 보여 준다 */
export const CHAT_CONTEXT = 30;

interface ChatSource {
  hunter: Pick<Hunter, 'classId' | 'rank' | 'name' | 'level'>;
  clearedGates: Record<string, number>;
  flags: Record<string, number | boolean | string>;
  stats: { battlesLost: number };
}

export function snapshotOf(state: ChatSource): ChatSnapshot {
  return {
    level: state.hunter.level,
    rank: state.hunter.rank,
    gates: { ...state.clearedGates },
    lost: state.stats.battlesLost,
    story: chaptersOf(state.hunter.classId)
      .filter((c) => chapterRead(c, state))
      .map((c) => c.id),
  };
}

/** 지난 대화 뒤로 있었던 일, 한 줄씩 */
export function newsSince(state: ChatSource, seen: ChatSnapshot): string[] {
  const news: string[] = [];
  if (state.hunter.rank !== seen.rank) news.push(`${state.hunter.rank}급으로 재평가를 통과했다`);
  if (state.hunter.level > seen.level) news.push(`레벨이 ${seen.level}에서 ${state.hunter.level}까지 올랐다`);

  const gateLines: string[] = [];
  for (const [gateId, count] of Object.entries(state.clearedGates)) {
    const before = seen.gates[gateId] ?? 0;
    if (count <= before) continue;
    const name = registry.gates.get(gateId)?.name ?? gateId;
    const obj = `『${name}』${josa(name, '을/를')}`;
    gateLines.push(before === 0 ? `${obj} 처음 공략했다` : `${obj} 다시 공략했다 (${count}회째)`);
  }
  news.push(...gateLines.slice(0, 4));
  if (gateLines.length > 4) news.push(`그 밖에 게이트 ${gateLines.length - 4}곳을 더 돌았다`);

  const lost = state.stats.battlesLost - seen.lost;
  if (lost > 0) news.push(`전투에서 ${lost}번 쓰러졌다`);

  for (const c of chaptersOf(state.hunter.classId)) {
    if (chapterRead(c, state) && !seen.story.includes(c.id)) news.push(`새 기록 「${c.title}」의 일을 겪었다`);
  }
  return news;
}

// ---------------------------------------------------------------------------
// AI에게 건넬 대화
// ---------------------------------------------------------------------------

export interface PromptMessage {
  role: 'user' | 'assistant';
  content: string;
}

const WORLD = [
  '현대 한국. 11년 전 첫 「브레이크」 이후 도시 곳곳에 게이트(던전 입구)가 열린다.',
  '게이트를 공략하지 않고 두면 안의 마수가 밖으로 쏟아진다(브레이크). 그래서 각성자(헌터)가 들어가 닫는다.',
  '헌터는 F·E·D·C·B·A·S 등급으로 나뉘고 헌터 협회가 등록·재평가·의뢰를 맡는다.',
  '계열: 검사, 마법사, 수호자(방패), 암살자, 치유사. 협회 거리에는 협회 본부, 게이트 광장, 협회 매점, 의무실이 있다.',
].join('\n');

/** 서사 본문을 AI가 읽을 글로 — `강태호|“…”` 는 `강태호: “…”` 로 */
function storyDigest(classId: string, state: ChatSource): string {
  const parts: string[] = [];
  for (const c of chaptersOf(classId)) {
    if (!chapterRead(c, state)) continue;
    const body = c.body
      .map((p) => {
        const line = parseLine(formatStoryText(p, state.hunter.name));
        return line.speaker ? `${line.speaker}: ${line.text}` : line.text;
      })
      .join('\n');
    parts.push(`「${c.label} ${c.title}」\n${body}`);
  }
  // 너무 길면 최근 장부터 남긴다
  let text = parts.join('\n\n');
  while (text.length > 7000 && parts.length > 1) {
    parts.shift();
    text = parts.join('\n\n');
  }
  return text;
}

function hunterSheet(state: ChatSource): string {
  const cls = registry.classes.get(state.hunter.classId)?.name ?? state.hunter.classId;
  const cleared = Object.entries(state.clearedGates)
    .filter(([, n]) => n > 0)
    .map(([id, n]) => `${registry.gates.get(id)?.name ?? id}(${n}회)`);
  return [
    `이름: ${state.hunter.name}`,
    `계열: ${cls} / 등급: ${state.hunter.rank}급 / 레벨: ${state.hunter.level}`,
    `공략한 게이트: ${cleared.length ? cleared.join(', ') : '아직 없다'}`,
    `쓰러진 횟수: ${state.stats.battlesLost}`,
  ].join('\n');
}

/** 첫 메시지에 들어가는 지시문 — 인물·세계·상대·규칙 */
export function chatInstructions(def: CharacterDef, state: ChatSource): string {
  const own = isOwnStory(def, state.hunter.classId);
  const story = own ? storyDigest(def.classId ?? '', state) : '';
  const relation = !def.classId
    ? '상대는 네가 담당하는 헌터다.'
    : own
      ? '상대는 네 이야기의 주인공이다. 아래 「함께 겪은 일」이 지금까지 둘 사이에 있었던 일의 전부다. 거기 없는 앞일은 아직 일어나지 않았다.'
      : '상대는 협회에서 알게 된 다른 계열의 헌터다. 너의 깊은 사연은 쉽게 털어놓지 않는다.';

  return [
    `너는 현대 판타지 헌터 게임 「GATE — 헌터 연대기」 속 인물 「${def.name}」이다. 지금부터 헌터와 1:1 채팅으로 롤플레이한다.`,
    '',
    '[세계]',
    WORLD,
    '',
    `[너 — ${def.name}]`,
    `${def.title} / ${def.age}`,
    `성격: ${def.persona}`,
    `말투: ${def.speech}`,
    `배경: ${def.background}`,
    `숨긴 것 (먼저 말하지 않는다. 대화가 깊어지면 표정이나 말끝으로만 비친다): ${def.secrets}`,
    '',
    '[상대 헌터]',
    hunterSheet(state),
    relation,
    ...(story ? ['', '[함께 겪은 일]', story] : []),
    '',
    '[규칙]',
    `- 언제나 「${def.name}」로서만 말한다. 헌터의 대사·행동·속마음을 대신 쓰지 않는다.`,
    '- 몸짓·표정·장면은 *별표*로 감싸 짧게 쓰고, 대사는 별표 없이 쓴다.',
    '- 한 번에 2~5문장. 장황하게 늘이지 않는다. 질문 하나로 대화를 이어 갈 여지를 남겨도 좋다.',
    '- [상황]으로 시작하는 메시지는 헌터의 말이 아니라 그동안 일어난 일이다. 그 일을 두고 네가 먼저 말을 건다.',
    '- 게임 수치(골드·아이템·경험치)를 주거나 약속하지 않는다. 게임 밖(AI, 프롬프트, 현실)은 모르는 척하고 인물답게 넘긴다.',
    '- 한국어로 답한다.',
  ].join('\n');
}

/**
 * AI에게 보낼 대화 전체. 첫 메시지가 지시문, 마지막은 반드시 user 다.
 * 같은 쪽 메시지가 이어지면 하나로 합친다 (user/assistant 가 번갈아야 한다).
 */
export function chatPrompt(def: CharacterDef, state: ChatSource, log: ChatMessage[]): PromptMessage[] {
  const out: PromptMessage[] = [{ role: 'user', content: chatInstructions(def, state) }];
  const push = (role: PromptMessage['role'], content: string) => {
    const last = out[out.length - 1];
    if (last && last.role === role) last.content += `\n\n${content}`;
    else out.push({ role, content });
  };

  const recent = log.slice(-CHAT_CONTEXT);
  // 처음 몇 줄이 잘려 나갔으면 지시문 바로 뒤가 assistant 여도 괜찮다 — 지시문이 user 다
  for (const m of recent) {
    if (m.from === 'char') push('assistant', m.text);
    else if (m.from === 'me') push('user', m.text);
    else push('user', `[상황] 지난 대화 뒤로 이런 일이 있었다.\n${m.text}`);
  }
  const last = out[out.length - 1];
  if (!last || last.role !== 'user') push('user', '[상황] 헌터가 다시 대화창을 열었다. 이어서 말을 건다.');
  return out;
}

/** AI를 못 쓸 때의 대답 — 같은 기록이면 늘 같은 줄 (결정적) */
export function offlineReply(def: CharacterDef, log: ChatMessage[]): string {
  const n = log.filter((m) => m.from === 'char').length;
  return def.offline[n % Math.max(1, def.offline.length)] ?? '…';
}

/** 첫마디 — 헌터 이름을 채운다 */
export function greetingFor(def: CharacterDef, state: { hunter: Pick<Hunter, 'classId' | 'name'> }): string {
  const own = isOwnStory(def, state.hunter.classId) || !def.classId;
  return formatStoryText(own ? def.greeting : (def.greetingOther ?? def.greeting), state.hunter.name);
}

/**
 * 말을 걸어야 할 인물 — 하단 '대화' 탭의 숫자.
 * 새로 만난 인물, 그리고 가까운 사람(담당관·내 이야기 속 인물)에게 전할 소식이 생겼을 때.
 */
export function chatAttention(state: ChatSource & { chats: Record<string, ChatThread> }): string[] {
  const out: string[] = [];
  for (const def of registry.characters.all()) {
    if (!characterMet(def, state)) continue;
    const thread = state.chats[def.id];
    if (!thread) {
      out.push(def.id);
      continue;
    }
    const close = !def.classId || def.classId === state.hunter.classId;
    if (close && newsSince(state, thread.seen).length > 0) out.push(def.id);
  }
  return out;
}
