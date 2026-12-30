/**
 * 거점 — 협회 거리.
 *
 * 거리 그림 위에 건물이 서 있고, 누르면 헌터가 그 앞까지 걸어간 뒤 그 기능이 열린다.
 *   헌터 협회 → 의뢰 · 새 기록      매점 → 장비 · 보급품
 *   의무실   → 치료                게이트 광장 → 아래 게이트 목록으로
 *
 * 건물 자리는 content/world.ts 에 있고, 거리 그림도 같은 숫자로 그려진다.
 */

import { useEffect, useRef, useState } from 'react';
import { HUB } from '../../content/world.ts';
import type { HubPlace, HubPlaceId } from '../../content/world.ts';
import { assets } from '../../core/art.ts';
import { canEnterGate } from '../../core/dungeon.ts';
import { healAtBase, healCost, pendingStory, SURGE_MULT } from '../../core/game.ts';
import type { GameState } from '../../core/game.ts';
import { currentDerived } from '../../core/hunter.ts';
import { registry } from '../../core/registry.ts';
import { Art } from '../components/Art.tsx';
import { StoryReader } from '../components/Story.tsx';
import { GateFxLayer, gateThemeClass, gateThemeVars } from '../gateTheme.tsx';
import { Bar } from '../components/Bars.tsx';
import { usePrefs } from '../prefs.ts';
import { store } from '../store.ts';
import { Shop } from './Inventory.tsx';

const HOME = { x: 50, y: 6 };

export function Hub({
  game,
  association,
  onPortal,
}: {
  game: GameState;
  /** 협회 안에서 보여 줄 것 (의뢰 · 새 기록) */
  association: React.ReactNode;
  /** 게이트 광장을 눌렀을 때 */
  onPortal: () => void;
}): React.ReactElement {
  const prefs = usePrefs();
  const [open, setOpen] = useState<HubPlaceId | null>(null);
  const [walkTo, setWalkTo] = useState<number | null>(null);
  const pan = useRef<HTMLDivElement>(null);
  const [reading, setReading] = useState<string | null>(null);
  const nextChapter = pendingStory(game)[0];
  const period = timeOfDay(new Date().getHours());

  // 좁은 화면에서는 거리가 옆으로 넘친다 — 처음엔 광장을 가운데에 둔다
  useEffect(() => {
    const el = pan.current;
    if (el) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
  }, []);
  const cls = registry.classes.get(game.hunter.classId);
  const meta = assets.meta(cls?.art?.battler);
  const derived = currentDerived(game.hunter);
  const hurt = game.hunter.hp < derived.maxHp || game.hunter.mp < derived.maxMp;
  const story = pendingStory(game).length;

  const badges: Partial<Record<HubPlaceId, string>> = {};
  if (game.quests.offer) badges.association = '의뢰!';
  else if (story > 0) badges.association = '새 기록';
  else if (game.quests.active) badges.association = '진행 중';
  if (hurt) badges.infirmary = '치료';
  const surgeOpen = game.surgeGates.filter((id) => {
    const gate = registry.gates.get(id);
    return gate && canEnterGate(gate, game.hunter.level, game.clearedGates).ok;
  });
  if (surgeOpen.length > 0) badges.portal = `⚡×${SURGE_MULT}`;

  useEffect(() => {
    if (walkTo === null) return;
    const id = setTimeout(() => setWalkTo(null), 900);
    return () => clearTimeout(id);
  }, [walkTo]);

  const visit = (place: HubPlace): void => {
    const el = pan.current;
    if (el && el.scrollWidth > el.clientWidth) {
      el.scrollTo({ left: (place.x / 100) * el.scrollWidth - el.clientWidth / 2, behavior: prefs.skipBattleAnim ? 'auto' : 'smooth' });
    }
    const go = () => (place.id === 'portal' ? onPortal() : setOpen(place.id));
    if (prefs.skipBattleAnim) {
      go();
      return;
    }
    setWalkTo(place.x);
    setTimeout(go, 620);
  };

  const heroX = walkTo ?? HOME.x;
  const facingLeft = walkTo !== null && walkTo < HOME.x;
  const baseFlip = meta.facing === 'left' ? -1 : 1;

  return (
    <>
      <div className={`stage scene2d hub hub--${period}`}>
        <div className="hub__pan" ref={pan}>
        <div className="scene2d__world hub__world">
          <Art refs={HUB.art} slot="scene" glyph={HUB.glyph} label={HUB.name} className="scene2d__bg hub__bg" />
          <span className="hub__sky" aria-hidden="true" />
          <GateFxLayer ui={HUB.ui} />

          {HUB.places.map((place) => (
            <button
              type="button"
              key={place.id}
              className={`hub__place hub__place--${place.id}`}
              style={{
                left: `${place.x - place.w / 2}%`,
                bottom: `${place.y}%`,
                width: `${place.w}%`,
                height: `${place.h}%`,
              }}
              onClick={() => visit(place)}
              aria-label={`${place.name} — ${place.hint}`}
            >
              <span className="hub__plate">
                <strong>{place.name}</strong>
                <em>{place.hint}</em>
              </span>
              {badges[place.id] && <span className="hub__badge">{badges[place.id]}</span>}
            </button>
          ))}

          <div
            className={['unit', 'unit--party', walkTo !== null ? 'unit--walk' : 'unit--idle', meta.framing === 'bust' ? 'unit--bust' : '']
              .filter(Boolean)
              .join(' ')}
            style={
              {
                left: `${heroX}%`,
                bottom: `${HOME.y}%`,
                zIndex: 60,
                '--depth': '0.95',
                '--flip': baseFlip * (facingLeft ? -1 : 1),
              } as React.CSSProperties
            }
          >
            <span className="unit__shadow" aria-hidden="true" />
            {meta.framing === 'bust' && <span className="unit__circle" aria-hidden="true" />}
            <span className="unit__sprite">
              <Art refs={cls?.art} slot="battler" glyph={cls?.glyph ?? '🧍'} label={game.hunter.name} className="unit__art" />
            </span>
          </div>
        </div>
        </div>

        <div className="scene2d__hud-top">
          <span className="scene2d__where">🏙 {HUB.name}</span>
        </div>
        {(['left', 'right'] as const).map((dir) => (
          <button
            type="button"
            key={dir}
            className={`hub__arrow hub__arrow--${dir}`}
            aria-label={dir === 'left' ? '거리 왼쪽 보기' : '거리 오른쪽 보기'}
            onClick={() => pan.current?.scrollBy({ left: (dir === 'left' ? -1 : 1) * (pan.current.clientWidth * 0.6), behavior: 'smooth' })}
          >
            {dir === 'left' ? '‹' : '›'}
          </button>
        ))}
        {/* 새 이야기가 열리면 협회 안에 숨기지 않고 거리 한가운데에 띄운다 */}
        {nextChapter && (
          <button type="button" className="hub__story" onClick={() => setReading(nextChapter.id)}>
            <span className="hub__story-kicker">새로운 기록 · {nextChapter.label}</span>
            <strong>{nextChapter.title}</strong>
            <span className="hub__story-go">읽기 ›</span>
          </button>
        )}

        <div className="explore__me hub__me">
          <Bar value={game.hunter.hp} max={derived.maxHp} kind="hp" compact />
          <Bar value={game.hunter.mp} max={derived.maxMp} kind="mp" compact />
        </div>
      </div>

      {reading && (
        <StoryReader game={game} chapterId={reading} onClose={() => setReading(null)} onNext={(id) => setReading(id)} />
      )}

      {open && (
        <Sheet place={HUB.places.find((p) => p.id === open)} onClose={() => setOpen(null)}>
          {open === 'association' && (
            <>
              {association}
              {!game.quests.offer && !game.quests.active && story === 0 && (
                <p className="muted">지금은 들어온 의뢰가 없다. 게이트에서 돌아오면 직원이 찾아올지도 모른다.</p>
              )}
            </>
          )}
          {open === 'shop' && <Shop game={game} />}
          {open === 'infirmary' && <Infirmary game={game} />}
        </Sheet>
      )}
    </>
  );
}

function Infirmary({ game }: { game: GameState }): React.ReactElement {
  const derived = currentDerived(game.hunter);
  const cost = healCost(game);
  return (
    <div className="infirmary">
      <Bar value={game.hunter.hp} max={derived.maxHp} kind="hp" label="HP" />
      <Bar value={game.hunter.mp} max={derived.maxMp} kind="mp" label="MP" />
      <button
        type="button"
        className="btn btn--primary btn--wide"
        disabled={cost === 0 || game.gold < cost}
        onClick={() => store.mutate(healAtBase)}
      >
        {cost === 0 ? '다친 곳이 없다' : `치료받기 — ${cost.toLocaleString()} G`}
      </button>
    </div>
  );
}

/** 아래에서 올라오는 창 — 건물 안 */
/** 지금 시각으로 거리의 분위기를 고른다 — 화면만의 일이라 게임 상태와 무관하다 */
function timeOfDay(hour: number): 'dawn' | 'day' | 'dusk' | 'night' {
  if (hour >= 5 && hour < 9) return 'dawn';
  if (hour >= 9 && hour < 17) return 'day';
  if (hour >= 17 && hour < 20) return 'dusk';
  return 'night';
}

function Sheet({ place, onClose, children }: { place?: HubPlace; onClose: () => void; children: React.ReactNode }): React.ReactElement {
  const title = place?.name ?? '';
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div
      className={`sheet ${gateThemeClass(place?.ui)} sheet--${place?.id ?? 'none'}`}
      style={gateThemeVars(place?.ui)}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div className="sheet__page" onClick={(e) => e.stopPropagation()}>
        <header className="sheet__head">
          <span className="sheet__emblem" aria-hidden="true">{place?.glyph}</span>
          <div className="sheet__title">
            <h2>{title}</h2>
            {place?.ui?.mood && <span>{place.ui.mood}</span>}
          </div>
          <button type="button" className="btn btn--small" onClick={onClose}>
            나가기
          </button>
        </header>
        <div className="sheet__body">{children}</div>
      </div>
    </div>
  );
}
