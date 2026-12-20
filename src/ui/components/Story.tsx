/**
 * 직업별 서사 화면 조각.
 *
 * - StoryNotice: 허브(게이트 목록) 맨 위에 '새 기록' 카드
 * - Chronicle: 헌터 탭의 연대기 — 열린 장은 다시 읽고, 닫힌 장은 여는 조건만 보여 준다
 * - StoryReader: 한 장을 읽는 전체 화면
 *
 * 읽음 처리는 core/game.ts 의 readChapter 로만 한다.
 */

import { useEffect, useState } from 'react';
import type { GameState } from '../../core/game.ts';
import { pendingStory, readChapter } from '../../core/game.ts';
import { registry } from '../../core/registry.ts';
import {
  chapterRead,
  chapterUnlocked,
  chaptersOf,
  formatStoryText,
  triggerHint,
} from '../../core/story.ts';
import { store } from '../store.ts';

/** 대사로 그릴 문단인지 — 따옴표로 시작한다 */
function isDialogue(text: string): boolean {
  return /^[“"「]/.test(text.trim());
}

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

  // 열자마자 읽은 것으로 친다. 끝까지 안 내려도 연대기에서 다시 읽을 수 있다.
  useEffect(() => {
    store.mutate((s) => readChapter(s, chapterId));
  }, [chapterId]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!chapter) return null;
  const cls = registry.classes.get(chapter.classId);
  const next = pendingStory(game).find((c) => c.id !== chapterId);

  return (
    <div className="story-reader" role="dialog" aria-modal="true" aria-label={chapter.title}>
      <article className="story-reader__page" key={chapter.id}>
        <header className="story-reader__head">
          <span className="story-reader__class">
            {cls?.glyph} {cls?.name} · {chapter.label}
          </span>
          <h2 className="story-reader__title">{chapter.title}</h2>
        </header>
        <div className="story-reader__body">
          {chapter.body.map((p, i) => {
            const text = formatStoryText(p, game.hunter.name);
            return (
              <p
                key={i}
                className={isDialogue(text) ? 'story-reader__line story-reader__line--say' : 'story-reader__line'}
                style={{ animationDelay: `${Math.min(i, 8) * 90}ms` }}
              >
                {text}
              </p>
            );
          })}
        </div>
        <footer className="story-reader__foot">
          <button type="button" className="btn" onClick={onClose}>
            닫기
          </button>
          {next && (
            <button type="button" className="btn btn--primary" onClick={() => onNext(next.id)}>
              다음 기록 — {next.title}
            </button>
          )}
        </footer>
      </article>
    </div>
  );
}
