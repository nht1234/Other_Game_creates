/**
 * 대화 — 이야기 속 인물들과 1:1 채팅.
 *
 * 기록은 게임 세이브(state.chats)에 남고, 대답은 ui/ai.ts 가 Claude 에게 받아 온다.
 * AI를 쓸 수 없는 곳에서는 인물이 준비된 대사로만 답한다 — 그래도 게임은 그대로 돈다.
 */

import { useEffect, useRef, useState } from 'react';
import { chatOpen, chatPost, chatReset } from '../../core/game.ts';
import type { GameState } from '../../core/game.ts';
import { characterMet, chatAttention, chatPrompt, meetHint, offlineReply } from '../../core/chat.ts';
import type { CharacterDef, ChatMessage } from '../../core/chat.ts';
import { registry } from '../../core/registry.ts';
import { Art } from '../components/Art.tsx';
import { AI_ERROR_TEXT, askCharacter, getSample } from '../ai.ts';
import type { AiError } from '../ai.ts';
import { store } from '../store.ts';

type AiState = 'checking' | 'on' | 'off';

function useAi(): AiState {
  const [ai, setAi] = useState<AiState>('checking');
  useEffect(() => {
    let live = true;
    void getSample().then((s) => live && setAi(s ? 'on' : 'off'));
    return () => {
      live = false;
    };
  }, []);
  return ai;
}

export function Chat({ game }: { game: GameState }): React.ReactElement {
  const [room, setRoom] = useState<string | null>(null);
  const ai = useAi();
  if (room) return <ChatRoom game={game} charId={room} ai={ai} onBack={() => setRoom(null)} />;

  const attention = new Set(chatAttention(game));
  const all = registry.characters.all();
  const met = all.filter((c) => characterMet(c, game));
  const locked = all.filter((c) => !characterMet(c, game));

  return (
    <div className="chat-home">
      <header className="chat-home__head">
        <div>
          <h2>대화</h2>
          <p className="muted">이야기 속 사람들에게 직접 말을 걸어 보세요. 게이트에서 돌아오면 먼저 말을 거는 사람도 있어요.</p>
        </div>
        <span className={`ai-pill ai-pill--${ai}`}>
          {ai === 'on' ? 'AI 대화' : ai === 'checking' ? '연결 중…' : '준비된 대사'}
        </span>
      </header>

      <div className="char-grid">
        {met.map((c) => (
          <CharacterCard key={c.id} def={c} last={lastLine(game, c.id)} fresh={attention.has(c.id) ? (game.chats[c.id] ? '소식' : 'NEW') : undefined} onOpen={() => setRoom(c.id)} />
        ))}
        {locked.map((c) => (
          <CharacterCard key={c.id} def={c} locked={meetHint(c, game.hunter.classId)} />
        ))}
      </div>
    </div>
  );
}

function lastLine(game: GameState, id: string): string | undefined {
  const log = game.chats[id]?.log;
  const m = log?.[log.length - 1];
  if (!m) return undefined;
  return stripNarration(m.text);
}

function stripNarration(text: string): string {
  const plain = text.replace(/\*[^*]*\*/g, ' ').replace(/\s+/g, ' ').trim();
  return plain || text.replace(/\*/g, '').trim();
}

function CharacterCard({
  def,
  last,
  fresh,
  locked,
  onOpen,
}: {
  def: CharacterDef;
  last?: string;
  fresh?: string;
  locked?: string;
  onOpen?: () => void;
}): React.ReactElement {
  return (
    <button
      type="button"
      className={`char-card ${locked ? 'char-card--locked' : ''}`}
      style={{ '--char': def.accent } as React.CSSProperties}
      disabled={!!locked}
      onClick={onOpen}
    >
      <div className="char-card__cover">
        <Art refs={def.art} slot="portrait" glyph={def.glyph} label={def.name} className="char-card__art" />
        {fresh && <span className="char-card__new">{fresh}</span>}
        <div className="char-card__name">
          <strong>{locked ? '???' : def.name}</strong>
          <span>{locked ? locked : def.title}</span>
        </div>
      </div>
      <div className="char-card__body">
        <p className="char-card__tagline">{locked ? '아직 만나지 못한 사람' : `“${def.tagline}”`}</p>
        {!locked && (
          <div className="char-card__tags">
            {def.tags.map((t) => (
              <span key={t} className="chip">
                #{t}
              </span>
            ))}
          </div>
        )}
        {last && <p className="char-card__last">{last}</p>}
      </div>
    </button>
  );
}

/** *별표* 부분은 회색 지문으로 */
function ChatText({ text }: { text: string }): React.ReactElement {
  const parts = text.split(/(\*[^*]+\*)/g).filter((p) => p.length > 0);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('*') && p.endsWith('*') && p.length > 2 ? (
          <span key={i} className="chat-narr">
            {p.slice(1, -1)}
          </span>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

function ChatRoom({
  game,
  charId,
  ai,
  onBack,
}: {
  game: GameState;
  charId: string;
  ai: AiState;
  onBack: () => void;
}): React.ReactElement | null {
  const def = registry.characters.get(charId);
  const [input, setInput] = useState('');
  const [draft, setDraft] = useState<string | null>(null);
  const [error, setError] = useState<AiError | null>(null);
  const opened = useRef(false);
  const list = useRef<HTMLDivElement>(null);
  /** 대답을 받아 올 차례 — 늘어날 때마다 한 번 받아 온다 */
  const [ask, setAsk] = useState(0);
  const log: ChatMessage[] = game.chats[charId]?.log ?? [];
  const busy = draft !== null;

  // 들어올 때 한 번 — 처음이면 첫마디, 아니면 그동안의 소식을 남기고 인물이 먼저 말을 건다
  useEffect(() => {
    if (opened.current) return;
    opened.current = true;
    const news = store.mutate((s) => chatOpen(s, charId)) ?? [];
    if (news.length > 0) setAsk((n) => n + 1);
  }, [charId]);

  // 대답 하나 — 화면을 떠나면 받던 대답은 버린다
  useEffect(() => {
    if (ask === 0 || !def) return;
    const ctrl = new AbortController();
    setError(null);
    setDraft('');
    void (async () => {
      const sample = await getSample();
      const now = store.get();
      if (!now || ctrl.signal.aborted) return;
      const thread = now.chats[charId];
      let text = '';
      let err: AiError | undefined;
      if (!sample) {
        // 준비된 대사 — 잠깐 '입력 중'을 보여 주고 답한다
        await new Promise((r) => setTimeout(r, 700));
        text = offlineReply(def, thread?.log ?? []);
      } else {
        const res = await askCharacter(sample, chatPrompt(def, now, thread?.log ?? []), (t) => !ctrl.signal.aborted && setDraft(t), ctrl.signal);
        text = res.text;
        err = res.error;
      }
      if (ctrl.signal.aborted) return;
      setDraft(null);
      if (text.trim()) store.mutate((s) => chatPost(s, charId, 'char', text));
      if (err) setError(err);
    })();
    return () => {
      ctrl.abort();
      setDraft(null);
    };
  }, [ask, charId, def]);

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: 'smooth' });
  }, [log.length, draft]);

  if (!def) return null;

  const send = (text: string) => {
    const body = text.trim();
    if (!body || busy) return;
    store.mutate((s) => chatPost(s, charId, 'me', body));
    setInput('');
    setAsk((n) => n + 1);
  };
  const mine = log.filter((m) => m.from === 'me').length;

  return (
    <div className="chat-room" style={{ '--char': def.accent } as React.CSSProperties} role="dialog" aria-label={`${def.name}와의 대화`}>
      <header className="chat-room__head">
        <button type="button" className="chat-room__back" onClick={onBack} aria-label="뒤로">
          ‹
        </button>
        <Art refs={def.art} slot="portrait" glyph={def.glyph} label={def.name} className="chat-avatar" />
        <div className="chat-room__who">
          <strong>{def.name}</strong>
          <span>{busy ? '입력 중…' : def.title}</span>
        </div>
        <button
          type="button"
          className="btn btn--small btn--ghost"
          disabled={busy}
          onClick={() => {
            if (!window.confirm(`${def.name}와의 대화 기록을 지울까요? 처음 만난 것처럼 돌아갑니다.`)) return;
            store.mutate((s) => {
              chatReset(s, charId);
              chatOpen(s, charId);
            });
          }}
        >
          처음부터
        </button>
      </header>

      <div className="chat-room__list" ref={list}>
        <div className="chat-intro">
          <Art refs={def.art} slot="portrait" glyph={def.glyph} label={def.name} className="chat-intro__art" />
          <strong>{def.name}</strong>
          <span>{def.title}</span>
          <p>“{def.tagline}”</p>
          {ai === 'off' && <em className="chat-intro__note">AI 대화는 Claude 아티팩트에서 열린 게임에서만 켜져요. 지금은 준비된 대사로만 대답해요.</em>}
        </div>

        {log.map((m, i) =>
          m.from === 'news' ? (
            <div key={i} className="chat-news">
              <span>그동안</span>
              {m.text.split('\n').map((l) => (
                <p key={l}>{l}</p>
              ))}
            </div>
          ) : m.from === 'me' ? (
            <div key={i} className="chat-msg chat-msg--me">
              <div className="chat-bubble">{m.text}</div>
            </div>
          ) : (
            <div key={i} className="chat-msg chat-msg--char">
              <Art refs={def.art} slot="portrait" glyph={def.glyph} label={def.name} className="chat-avatar chat-avatar--small" />
              <div>
                <span className="chat-msg__name">{def.name}</span>
                <div className="chat-bubble">
                  <ChatText text={m.text} />
                </div>
              </div>
            </div>
          ),
        )}

        {busy && (
          <div className="chat-msg chat-msg--char">
            <Art refs={def.art} slot="portrait" glyph={def.glyph} label={def.name} className="chat-avatar chat-avatar--small" />
            <div>
              <span className="chat-msg__name">{def.name}</span>
              <div className="chat-bubble">{draft ? <ChatText text={draft} /> : <span className="chat-typing" aria-label="입력 중"><i /><i /><i /></span>}</div>
            </div>
          </div>
        )}

        {error && (
          <div className="chat-error">
            <p>{AI_ERROR_TEXT[error]}</p>
            <button type="button" className="btn btn--small" onClick={() => setAsk((n) => n + 1)}>
              다시 받기
            </button>
          </div>
        )}
      </div>

      <footer className="chat-room__foot">
        {mine < 2 && !busy && (
          <div className="chat-starters">
            {def.starters.map((s) => (
              <button key={s} type="button" className="chip chat-starter" onClick={() => send(s)}>
                {s}
              </button>
            ))}
          </div>
        )}
        <form
          className="chat-input"
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
        >
          <textarea
            value={input}
            rows={1}
            maxLength={500}
            placeholder={`${def.name}에게 말 걸기`}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                send(input);
              }
            }}
          />
          <button type="submit" className="chat-send" disabled={busy || !input.trim()} aria-label="보내기">
            ↑
          </button>
        </form>
      </footer>
    </div>
  );
}
