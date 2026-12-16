/** 헌터 정보 — 스탯 투자, 각성 등급 상승 */

import { RANK_TINT } from '../../core/art.ts';
import { clampResources } from '../../core/game.ts';
import type { GameState } from '../../core/game.ts';
import {
  allocateStat,
  canRankUp,
  currentDerived,
  rankUp,
  RANK_UP_LEVEL,
} from '../../core/hunter.ts';
import { registry } from '../../core/registry.ts';
import { STAT_DESC, STAT_KEYS, STAT_LABEL, nextRank } from '../../core/types.ts';
import { Art } from '../components/Art.tsx';
import { Bar, Chip, RankBadge } from '../components/Bars.tsx';
import { store } from '../store.ts';

export function Status({ game }: { game: GameState }): React.ReactElement {
  const hunter = game.hunter;
  const cls = registry.classes.require(hunter.classId);
  const derived = currentDerived(hunter);
  const rankCheck = canRankUp(hunter);
  const target = nextRank(hunter.rank);

  return (
    <div className="status">
      <div className="status__head">
        <Art
          refs={cls.art}
          slot="portrait"
          glyph={cls.glyph}
          tint={RANK_TINT[hunter.rank]}
          label={cls.name}
          className="status__portrait"
        />
        <div className="status__ident">
          <div className="gate-card__title">
            <RankBadge rank={hunter.rank} />
            <h2>{hunter.name}</h2>
          </div>
          <p className="muted">
            {cls.name} · Lv.{hunter.level}
          </p>
          <Bar value={hunter.hp} max={derived.maxHp} kind="hp" label="HP" />
          <Bar value={hunter.mp} max={derived.maxMp} kind="mp" label="MP" />
          <Bar value={hunter.exp} max={hunter.expToNext} kind="exp" label="EXP" />
        </div>
      </div>

      <div className="panel">
        <div className="section-head">
          <h3>각성 등급</h3>
          {target && (
            <p className="muted">
              다음 등급 {target} — 레벨 {RANK_UP_LEVEL[target]} 필요
            </p>
          )}
        </div>
        <button
          type="button"
          className={`btn ${rankCheck.ok ? 'btn--primary' : ''}`}
          disabled={!rankCheck.ok}
          onClick={() => {
            store.mutate((s) => {
              const result = rankUp(s.hunter);
              if (result) clampResources(s);
              return result;
            });
          }}
        >
          {rankCheck.ok ? `${target}급으로 재평가 받기` : (rankCheck.reason ?? '불가')}
        </button>
      </div>

      <div className="panel">
        <div className="section-head">
          <h3>스탯</h3>
          <Chip tone={hunter.statPoints > 0 ? 'good' : 'neutral'}>
            남은 포인트 {hunter.statPoints}
          </Chip>
        </div>
        <div className="stat-alloc">
          {STAT_KEYS.map((key) => (
            <div key={key} className="stat-alloc__row" title={STAT_DESC[key]}>
              <span className="stat-alloc__label">{STAT_LABEL[key]}</span>
              <span className="stat-alloc__value">
                {hunter.innateStats[key] + hunter.allocated[key]}
                {hunter.allocated[key] > 0 && (
                  <em className="stat-alloc__bonus"> (+{hunter.allocated[key]})</em>
                )}
              </span>
              <span className="stat-alloc__buttons">
                <button
                  type="button"
                  className="btn btn--tiny"
                  disabled={hunter.statPoints < 1}
                  onClick={() =>
                    store.mutate((s) => {
                      const ok = allocateStat(s.hunter, key, 1);
                      if (ok) clampResources(s);
                      return ok;
                    })
                  }
                >
                  +1
                </button>
                <button
                  type="button"
                  className="btn btn--tiny"
                  disabled={hunter.statPoints < 5}
                  onClick={() =>
                    store.mutate((s) => {
                      const ok = allocateStat(s.hunter, key, 5);
                      if (ok) clampResources(s);
                      return ok;
                    })
                  }
                >
                  +5
                </button>
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="panel">
        <h3>전투 수치</h3>
        <div className="stat-row stat-row--derived">
          <Derived label="물리 공격" value={derived.atk} />
          <Derived label="마법 공격" value={derived.mag} />
          <Derived label="방어력" value={derived.def} />
          <Derived label="마법 저항" value={derived.res} />
          <Derived label="치명타율" value={`${Math.round(derived.crit * 100)}%`} />
          <Derived label="치명 배율" value={`${derived.critDmg.toFixed(2)}x`} />
          <Derived label="회피율" value={`${Math.round(derived.dodge * 100)}%`} />
          <Derived label="명중률" value={`${Math.round(derived.acc * 100)}%`} />
          <Derived label="행동 속도" value={derived.speed} />
          <Derived label="상태이상 저항" value={`${Math.round(derived.tenacity * 100)}%`} />
        </div>
      </div>

      <div className="panel panel--muted">
        <h4>활동 기록</h4>
        <div className="gate-card__meta">
          <Chip>전투 승리 {game.stats.battlesWon}</Chip>
          <Chip>전투 패배 {game.stats.battlesLost}</Chip>
          <Chip>게이트 공략 {game.stats.gatesCleared}</Chip>
          <Chip>처치 {game.stats.monstersSlain}</Chip>
          <Chip>최심층 {game.stats.deepestFloor}층</Chip>
        </div>
      </div>
    </div>
  );
}

function Derived({ label, value }: { label: string; value: number | string }): React.ReactElement {
  return (
    <div className="stat-row__item">
      <span className="muted">{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
