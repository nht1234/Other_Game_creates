/**
 * 직업별 서사 화면 조각.
 *
 * - StoryNotice: 허브(게이트 목록) 맨 위에 '새 기록' 카드
 * - Chronicle: 헌터 탭의 연대기 — 열린 장은 다시 읽고, 닫힌 장은 여는 조건만 보여 준다
 * - StoryReader: 한 장을 읽는 전체 화면
 *
 * 읽음 처리는 core/game.ts 의 readChapter 로만 한다.
 */

import { useEffect, useMemo, useState } from 'react';
import type { ArtRefs } from '../../core/art.ts';
import type { GameState } from '../../core/game.ts';
import { pendingStory, readChapter } from '../../core/game.ts';
import { registry } from '../../core/registry.ts';
import {
  chapterRead,
  chapterUnlocked,
  chaptersOf,
  formatStoryText,
  parseLine,
  triggerHint,
} from '../../core/story.ts';
import { usePrefs } from '../prefs.ts';
import { store } from '../store.ts';
import { Art } from './Art.tsx';

export function StoryNotice({ game }: { game: GameState }): React.ReactElement | null {
  const [reading, setReading] = useState<string | null>(null);
  const pending = pendingStory(game);
  const next = pending[0];

  return (
    <>
      {next && (
        <section className="panel story-notice">
          <div className="story-notice__mark" aria-hidden="true">
            {registry.classes.get(game.hunter.classId)?.glyph ?? '✦'}
          </div>
          <div className="story-notice__text">
            <span className="story-notice__kicker">
              새로운 기록{pending.length > 1 ? ` · ${pending.length}개` : ''}
            </span>
            <strong>
              {next.label} — {next.title}
            </strong>
          </div>
          <button type="button" className="btn btn--primary" onClick={() => setReading(next.id)}>
            읽기
          </button>
        </section>
      )}
      {reading && (
        <StoryReader
          game={game}
          chapterId={reading}
          onClose={() => setReading(null)}
          onNext={(id) => setReading(id)}
        />
      )}
    </>
  );
}

export function Chronicle({ game }: { game: GameState }): React.ReactElement {
  const [reading, setReading] = useState<string | null>(null);
  const chapters = chaptersOf(game.hunter.classId);
  const opened = chapters.filter((c) => chapterUnlocked(c, game)).length;

  return (
    <div className="panel">
      <div className="section-head">
        <h3>연대기</h3>
        <p className="muted">
          {opened} / {chapters.length} 장
        </p>
      </div>
      <ol className="chronicle">
        {chapters.map((c) => {
          const unlocked = chapterUnlocked(c, game);
          const unread = unlocked && !chapterRead(c, game);
          return (
            <li key={c.id}>
              <button
                type="button"
                className={`chronicle__row ${unlocked ? '' : 'chronicle__row--locked'}`}
                disabled={!unlocked}
                onClick={() => setReading(c.id)}
              >
                <span className="chronicle__label">{c.label}</span>
                <span className="chronicle__title">{unlocked ? c.title : '봉인된 기록'}</span>
                <span className="chronicle__meta">
                  {unread ? <em className="chronicle__new">새 기록</em> : unlocked ? '' : triggerHint(c.trigger)}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      {reading && (
        <StoryReader
          game={game}
          chapterId={reading}
          onClose={() => setReading(null)}
          onNext={(id) => setReading(id)}
        />
      )}
    </div>
  );
}

/** 화자 → 그림. 헌터는 계열 초상화, 게이트의 주인은 보스 그림, 나머지는 실루엣 */
function speakerArt(speaker: string | null, game: GameState): { refs?: ArtRefs; glyph: string; side: 'left' | 'right' } {
  const cls = registry.classes.get(game.hunter.classId);
  if (speaker === null || speaker === '{name}') return { refs: cls?.art, glyph: cls?.glyph ?? '🧍', side: 'left' };
  if (speaker === '게이트의 주인') {
    const boss = registry.monsters.get('gate_sovereign');
    return { refs: boss?.art, glyph: boss?.glyph ?? '🜏', side: 'right' };
  }
  return { glyph: speaker.slice(0, 1), side: 'right' };
}

/** 한 글자씩 나오는 속도(ms). 쉼표·마침표 뒤에서는 조금 쉰다. */
const TYPE_MS = 28;

/**
 * 한 장을 비주얼노벨처럼 읽는다.
 *
 * - 배경: 그 장의 게이트 그림. 천천히 다가온다.
 * - 입상: 헌터는 왼쪽, 말하는 상대는 오른쪽. 말하지 않는 쪽은 어둡게.
 * - 대사창: 이름표 + 한 글자씩. 누르면 문장 끝까지, 한 번 더 누르면 다음 문단.
 * - 자동 / 기록 / 건너뛰기. Esc 로 닫는다.
 *
 * 열자마자 읽은 것으로 친다. 중간에 닫아도 연대기에서 다시 읽을 수 있다.
 */
export function StoryReader({
  game,
  chapterId,
  onClose,
  onNext,
}: {
  game: GameState;
  chapterId: string;
  onClose: () => void;
  onNext: (id: string) => void;
}): React.ReactElement | null {
  const chapter = registry.stories.get(chapterId);
  const prefs = usePrefs();
  const reduced = useReducedMotion();
  const instant = !prefs.typewriter || reduced;

  const lines = useMemo(
    () =>
      (chapter?.body ?? []).map((p) => {
        const line = parseLine(p);
        return {
          speaker: line.speaker === '{name}' ? '{name}' : line.speaker,
          shownName: line.speaker === '{name}' ? game.hunter.name : line.speaker,
          text: formatStoryText(line.text, game.hunter.name),
        };
      }),
    [chapter, game.hunter.name],
  );

  const [title, setTitle] = useState(true);
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState(0);
  const [auto, setAuto] = useState(false);
  const [showLog, setShowLog] = useState(false);
  const done = index >= lines.length;
  const line = lines[Math.min(index, lines.length - 1)];
  const full = line?.text.length ?? 0;
  const complete = instant || typed >= full;

  useEffect(() => {
    store.mutate((s) => readChapter(s, chapterId));
    setTitle(true);
    setIndex(0);
    setTyped(0);
    setShowLog(false);
  }, [chapterId]);

  // 장 제목 카드는 잠깐만
  useEffect(() => {
    if (!title) return;
    const id = setTimeout(() => setTitle(false), reduced ? 300 : 1500);
    return () => clearTimeout(id);
  }, [title, reduced]);

  // 타이핑
  useEffect(() => {
    if (title || done || complete || !line) return;
    const ch = line.text[typed - 1] ?? '';
    const pause = /[.,!?…。]/.test(ch) ? TYPE_MS * 6 : TYPE_MS;
    const id = setTimeout(() => setTyped((t) => t + 1), pause);
    return () => clearTimeout(id);
  }, [title, done, complete, typed, line]);

  // 자동 넘김
  useEffect(() => {
    if (!auto || title || done || !complete || showLog) return;
    const id = setTimeout(() => advance(), 1400 + full * 22);
    return () => clearTimeout(id);
  }, [auto, title, done, complete, index, showLog]);

  function advance(): void {
    if (title) {
      setTitle(false);
      return;
    }
    if (done) return;
    if (!complete) {
      setTyped(full);
      return;
    }
    setIndex((i) => i + 1);
    setTyped(0);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (showLog) setShowLog(false);
        else onClose();
      } else if ((e.key === 'Enter' || e.key === ' ') && !showLog) {
        e.preventDefault();
        advance();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!chapter) return null;
  const cls = registry.classes.get(chapter.classId);
  const next = pendingStory(game).find((c) => c.id !== chapterId);
  const scene = chapter.scene ? registry.gates.get(chapter.scene) : undefined;
  const speaking = done ? null : (line?.speaker ?? null);
  const hero = speakerArt('{name}', game);
  const other = speaking && speaking !== '{name}' ? speakerArt(speaking, game) : null;
  const isSay = !!line && (line.speaker !== null || /^[“"「]/.test(line.text.trim()));
  const visible = line ? (complete ? line.text : line.text.slice(0, typed)) : '';

  return (
    <div className="vn" role="dialog" aria-modal="true" aria-label={chapter.title}>
      <div className="vn__bg" aria-hidden="true">
        <Art refs={scene?.art} slot="scene" glyph={cls?.glyph} label={scene?.name ?? ''} className="vn__scene" />
      </div>

      <div className="vn__stage" onClick={advance}>
        <div className={`vn__actor vn__actor--left ${speaking === '{name}' || speaking === null ? 'vn__actor--on' : ''}`}>
          <Art refs={hero.refs} slot="battler" glyph={hero.glyph} label={game.hunter.name} className="vn__portrait" />
        </div>
        {other && (
          <div key={speaking ?? ''} className="vn__actor vn__actor--right vn__actor--on">
            {other.refs ? (
              <Art refs={other.refs} slot="battler" glyph={other.glyph} label={speaking ?? ''} className="vn__portrait" />
            ) : (
              <Silhouette name={speaking ?? ''} />
            )}
          </div>
        )}

        {title && (
          <div className="vn__title" aria-live="polite">
            <span className="vn__title-kicker">
              {cls?.glyph} {cls?.name} · {chapter.label}
            </span>
            <strong className="vn__title-main">{chapter.title}</strong>
          </div>
        )}

        {!title && !done && line && (
          <div className={`vn__box ${isSay ? 'vn__box--say' : 'vn__box--narration'}`}>
            {line.shownName && <span className="vn__name">{line.shownName}</span>}
            <p className="vn__text">
              {visible}
              {complete && <span className="vn__caret" aria-hidden="true">▼</span>}
            </p>
            <span className="vn__progress" aria-hidden="true">
              {index + 1} / {lines.length}
            </span>
          </div>
        )}

        {!title && done && (
          <div className="vn__end" onClick={(e) => e.stopPropagation()}>
            <span className="vn__title-kicker">
              {chapter.label} 끝
            </span>
            <strong className="vn__end-title">{chapter.title}</strong>
            <div className="vn__end-actions">
              <button type="button" className="btn" onClick={onClose}>
                닫기
              </button>
              {next && (
                <button type="button" className="btn btn--primary" onClick={() => onNext(next.id)}>
                  다음 기록 — {next.title}
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="vn__controls">
        <button type="button" className={`vn__ctl ${auto ? 'vn__ctl--on' : ''}`} onClick={() => setAuto((a) => !a)} aria-pressed={auto}>
          자동
        </button>
        <button type="button" className="vn__ctl" onClick={() => setShowLog(true)}>
          기록
        </button>
        <button
          type="button"
          className="vn__ctl"
          onClick={() => {
            setTitle(false);
            setIndex(lines.length);
          }}
        >
          건너뛰기
        </button>
        <button type="button" className="vn__ctl" onClick={onClose} aria-label="닫기">
          ✕
        </button>
      </div>

      {showLog && (
        <div className="vn__log" onClick={() => setShowLog(false)}>
          <div className="vn__log-page" onClick={(e) => e.stopPropagation()}>
            <header className="section-head">
              <h3>
                {chapter.label} — {chapter.title}
              </h3>
              <button type="button" className="btn btn--small" onClick={() => setShowLog(false)}>
                닫기
              </button>
            </header>
            {lines.slice(0, Math.min(lines.length, index + 1)).map((l, i) => (
              <p key={i} className={l.shownName ? 'vn__log-say' : 'vn__log-line'}>
                {l.shownName && <strong>{l.shownName}</strong>}
                {l.text}
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/** 그림이 없는 인물 — 머리와 어깨 실루엣. 이름마다 테두리 빛 색이 다르다. */
function Silhouette({ name }: { name: string }): React.ReactElement {
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) % 360;
  const rim = `hsl(${h} 70% 62%)`;
  return (
    <svg className="vn__silhouette" viewBox="0 0 200 300" role="img" aria-label={name}>
      <defs>
        <linearGradient id={`sil-${h}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d2333" />
          <stop offset="1" stopColor="#0a0c12" />
        </linearGradient>
      </defs>
      <path
        d="M20 300C20 222 42 178 82 160L84 122Q100 134 116 122L118 160C158 178 180 222 180 300ZM100 36C126 36 144 56 144 82S126 128 100 128 56 108 56 82 74 36 100 36Z"
        fill={`url(#sil-${h})`}
        stroke={rim}
        strokeWidth="2.5"
        strokeOpacity=".75"
      />
      <text x="100" y="240" textAnchor="middle" fontSize="44" fontWeight="900" fill={rim} fillOpacity=".35">
        {name.slice(0, 1)}
      </text>
    </svg>
  );
}

function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );
  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setReduced(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return reduced;
}
