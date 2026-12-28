/**
 * 전투 화면.
 *
 * 엔진은 명령 하나로 전투를 끝내지만, 여기서는 usePlayback이 로그를
 * 시간순으로 되먹여 준다. 따라서 이 화면이 그리는 숫자는 엔진의 현재
 * 값이 아니라 '지금 보여줄 값'(view.units)이다.
 */

import { useEffect, useMemo, useState } from 'react';
import { ELEMENT_TINT, hashTint, RANK_TINT } from '../../core/art.ts';
import { ELEMENT_LABEL } from '../../core/types.ts';
import type { CombatState } from '../../core/combat.ts';
import { canUseSkill, lookupSkill, previewTurnOrder } from '../../core/combat.ts';
import type { Combatant } from '../../core/combatant.ts';
import { currentStats, totalShield } from '../../core/combatant.ts';
import { act, settleCombat } from '../../core/game.ts';
import type { GameState } from '../../core/game.ts';
import { registry } from '../../core/registry.ts';
import { needsTargetChoice, targetsEnemies } from '../../core/skills.ts';
import { Art } from '../components/Art.tsx';
import { Bar, Chip } from '../components/Bars.tsx';
import { EffectIcons } from '../components/EffectIcons.tsx';
import { store } from '../store.ts';
import { BATTLE_SPEEDS, setPref, usePrefs } from '../prefs.ts';
import { usePlayback } from '../battle/usePlayback.ts';
import type { BattleView, CutIn, UnitMotion, VisualUnit } from '../battle/view.ts';

export function Battle({ game }: { game: GameState }): React.ReactElement | null {
  const run = game.run;
  const combat = run?.combat ?? null;
  const prefs = usePrefs();
  const speed = prefs.skipBattleAnim ? 1000 : prefs.battleSpeed;
  const { view, playing, skip, cutMs } = usePlayback(combat, speed, prefs.cutIns && !prefs.skipBattleAnim);
  const [picked, setPicked] = useState<string | null>(null);

  // 연출이 끝난 뒤에야 보상을 정산한다 (act는 deferSettle로 미뤄 뒀다)
  useEffect(() => {
    if (playing) return;
    if (combat?.phase !== 'ended') return;
    const id = setTimeout(() => store.mutate((s) => settleCombat(s)), 240);
    return () => clearTimeout(id);
  }, [playing, combat?.phase, combat]);

  if (!run || !combat) return null;

  const gate = registry.gates.get(run.gateId);
  const player = combat.combatants.find((c) => c.id === 'player');
  const enemies = combat.combatants.filter((c) => c.side === 'enemy');
  const living = enemies.filter((e) => !(view.units[e.id]?.down ?? e.down));
  const awaiting = combat.phase === 'awaitingInput' && !playing;

  // 고른 대상이 쓰러졌으면 다음 상대로 넘긴다
  const targetId =
    (living.some((e) => e.id === picked) ? picked : living[0]?.id) ?? undefined;

  const use = (skillId: string): void => {
    const skill = lookupSkill(skillId);
    const needTarget = skill ? needsTargetChoice(skill) : true;
    const aimsAtFoe = skill ? targetsEnemies(skill) : true;
    const aim = needTarget ? (aimsAtFoe ? targetId : 'player') : undefined;
    store.mutate((s) => act(s, { type: 'skill', skillId, targetId: aim }, { deferSettle: true }));
  };

  const shake = prefs.screenShake ? view.shake : 0;

  return (
    <div className="battle">
      <div className="battle__head">
        <div>
          <p className="eyebrow">
            {gate?.name} · {run.floor}층 / {run.maxFloor}층
          </p>
          <h2>{run.floor >= run.maxFloor ? '보스 조우' : '교전 중'}</h2>
        </div>
        <div className="battle__head-right">
          <Chip tone="neutral">{view.round}라운드</Chip>
          <SpeedControl />
        </div>
      </div>

      <TurnOrder combat={combat} view={view} />

      {/* 연출 중 아무 데나 누르면 건너뛴다 */}
      <div
        className={[
          'stage',
          playing ? 'stage--playing' : '',
          view.hitstop && prefs.screenShake ? 'stage--hitstop' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        style={{ '--shake': shake } as React.CSSProperties}
        onClick={playing ? skip : undefined}
        role={playing ? 'button' : undefined}
        tabIndex={playing ? 0 : undefined}
        aria-label={playing ? '연출 건너뛰기' : undefined}
        onKeyDown={(e) => {
          if (playing && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            skip();
          }
        }}
      >
        {/*
          흔들림은 리마운트 없이 다시 틀어야 한다 (리마운트하면 팝업 애니메이션이 끊긴다).
          같은 모양의 키프레임 둘을 번갈아 지정해 재생을 강제한다.
        */}
        <div
          className="stage__shake"
          style={
            shake > 0
              ? ({
                  animationName: view.played % 2 === 0 ? 'shake-a' : 'shake-b',
                  animationDuration: `${Math.round(180 + shake * 180)}ms`,
                } as React.CSSProperties)
              : undefined
          }
        >
          <div className="stage__enemies">
            {enemies.map((enemy) => (
              <Battler
                key={enemy.id}
                unit={enemy}
                view={view}
                side="enemy"
                selectable={awaiting && living.some((e) => e.id === enemy.id)}
                selected={targetId === enemy.id}
                onSelect={() => setPicked(enemy.id)}
                showNumbers={prefs.damageNumbers}
              />
            ))}
          </div>

          <div className="stage__mid">
            {view.banner && (
              <div
                key={view.banner.key}
                className={`banner banner--${view.banner.tone}`}
                role="status"
              >
                {view.banner.text}
              </div>
            )}
          </div>

          {player && (
            <div className="stage__player">
              <Battler
                unit={player}
                view={view}
                side="party"
                selectable={false}
                selected={false}
                showNumbers={prefs.damageNumbers}
              />
            </div>
          )}
        </div>

        {prefs.screenShake && view.flash && (
          <span
            key={view.flash.key}
            className={`flash flash--${view.flash.tone}`}
            style={
              view.flash.element
                ? ({ '--flash-tint': ELEMENT_TINT[view.flash.element] } as React.CSSProperties)
                : undefined
            }
            aria-hidden="true"
          />
        )}

        {view.cutin && playing && (
          <CutInLayer cut={view.cutin} unit={combat.combatants.find((c) => c.id === view.cutin?.actorId)} ms={cutMs} />
        )}

        {playing && <span className="stage__skip">탭하면 건너뜀</span>}
      </div>

      {awaiting && player ? (
        <ActionBar game={game} player={player} onUse={use} targetId={targetId} />
      ) : (
        <div className="action-bar action-bar--idle">
          <span className="spinner" aria-hidden="true" />
          {combat.phase === 'ended' ? '전투 종료' : '상대의 행동을 지켜보는 중'}
        </div>
      )}

      <BattleLog combat={combat} played={view.played} />
    </div>
  );
}

/**
 * 컷인 — 기술명이 박힌 띠가 화면을 가로지른다.
 *
 * 길이는 재생 시간(ms)에 맞춘다. 배속을 올리면 같이 빨라지고, 즉시 모드나
 * 설정에서 끄면 아예 그리지 않는다. 엔진은 아무것도 모른다.
 */
function CutInLayer({ cut, unit, ms }: { cut: CutIn; unit?: Combatant; ms: number }): React.ReactElement {
  const tint = ELEMENT_TINT[cut.element];
  const label = cut.tier === 'boss' ? 'WARNING' : cut.tier === 'ultimate' ? '필살' : cut.side === 'enemy' ? '적의 기술' : 'SKILL';
  return (
    <div
      key={cut.key}
      className={`cutin cutin--${cut.tier} cutin--${cut.side}`}
      style={{ '--cut-ms': `${Math.max(240, Math.round(ms))}ms`, '--cut-tint': tint } as React.CSSProperties}
      aria-hidden="true"
    >
      {cut.tier === 'ultimate' && <span className="cutin__dim" />}
      {cut.tier === 'boss' && (
        <>
          <span className="cutin__tape cutin__tape--top">{'WARNING · BOSS · '.repeat(8)}</span>
          <span className="cutin__tape cutin__tape--bottom">{'WARNING · BOSS · '.repeat(8)}</span>
        </>
      )}
      <div className="cutin__band">
        <span className="cutin__lines" />
        {unit && (
          <Art
            refs={unit.art}
            slot="portrait"
            glyph={unit.glyph ?? (unit.side === 'party' ? '🧍' : '👾')}
            tint={unit.side === 'enemy' ? hashTint(unit.sourceId) : 'var(--accent)'}
            label={unit.name}
            className="cutin__face"
          />
        )}
        <div className="cutin__text">
          <span className="cutin__label">{label}</span>
          <strong className="cutin__title">{cut.title}</strong>
          {unit && cut.tier !== 'boss' && <span className="cutin__who">{unit.name}</span>}
        </div>
      </div>
    </div>
  );
}

function SpeedControl(): React.ReactElement {
  const prefs = usePrefs();
  return (
    <div className="speed-control" role="group" aria-label="연출 속도">
      {BATTLE_SPEEDS.map((s) => (
        <button
          type="button"
          key={s}
          className={`speed-control__btn ${
            !prefs.skipBattleAnim && prefs.battleSpeed === s ? 'speed-control__btn--on' : ''
          }`}
          onClick={() => {
            setPref('skipBattleAnim', false);
            setPref('battleSpeed', s);
          }}
        >
          {s}×
        </button>
      ))}
      <button
        type="button"
        className={`speed-control__btn ${prefs.skipBattleAnim ? 'speed-control__btn--on' : ''}`}
        title="연출 없이 결과만 봅니다"
        onClick={() => setPref('skipBattleAnim', !prefs.skipBattleAnim)}
      >
        즉시
      </button>
    </div>
  );
}

/** 다가오는 행동 순서. 행동 게이지를 미리 돌려 본 결과다. */
function TurnOrder({ combat, view }: { combat: CombatState; view: BattleView }): React.ReactElement | null {
  const order = useMemo(() => previewTurnOrder(combat, 7), [combat, combat.log.length]);
  if (order.length === 0) return null;
  return (
    <div className="turn-order" aria-label="행동 순서">
      <span className="turn-order__label">순서</span>
      {order.map((id, i) => {
        const unit = combat.combatants.find((c) => c.id === id);
        if (!unit) return null;
        const acting = i === 0 || view.actorId === id;
        return (
          <span
            key={`${id}-${i}`}
            className={[
              'turn-order__slot',
              unit.side === 'party' ? 'turn-order__slot--ally' : 'turn-order__slot--foe',
              i === 0 ? 'turn-order__slot--now' : '',
              acting ? 'turn-order__slot--acting' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            title={`${unit.name}${i === 0 ? ' — 지금' : ''}`}
            style={{ '--slot-tint': RANK_TINT[unit.rank] } as React.CSSProperties}
          >
            <Art
              refs={unit.art}
              slot="portrait"
              glyph={unit.glyph ?? (unit.side === 'party' ? '🧍' : '👾')}
              tint={RANK_TINT[unit.rank]}
              label={unit.name}
              className="turn-order__face"
            />
          </span>
        );
      })}
    </div>
  );
}

/** 타격 불똥이 튀는 방향. 고르게 흩어 두면 터지는 느낌이 산다. */
const SPARK_ANGLES = [0, 52, 104, 156, 208, 260, 312];

const MOTION_ART: Partial<Record<UnitMotion, 'attack' | 'hit' | 'down' | 'cast'>> = {
  act: 'attack',
  cast: 'cast',
  hit: 'hit',
  crit: 'hit',
  down: 'down',
};

function Battler({
  unit,
  view,
  side,
  selectable,
  selected,
  onSelect,
  showNumbers,
}: {
  unit: Combatant;
  view: BattleView;
  side: 'party' | 'enemy';
  selectable: boolean;
  selected: boolean;
  onSelect?: () => void;
  showNumbers: boolean;
}): React.ReactElement {
  const shown: VisualUnit = view.units[unit.id] ?? {
    id: unit.id,
    hp: unit.hp,
    mp: unit.mp,
    effects: unit.effects,
    down: unit.down,
    motion: 'idle',
  };
  const { derived } = currentStats(unit);
  const def = registry.monsters.get(unit.sourceId);
  const shield = totalShield(unit);
  const popups = showNumbers ? view.popups.filter((p) => p.unitId === unit.id) : [];
  const acting = view.actorId === unit.id;
  const hurt = shown.motion === 'hit' || shown.motion === 'crit';

  const className = [
    'battler',
    `battler--${side}`,
    `battler--${shown.motion}`,
    shown.down ? 'battler--down' : '',
    acting ? 'battler--acting' : '',
    selected ? 'battler--selected' : '',
    selectable ? 'battler--selectable' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const body = (
    <>
      <div className="battler__figure">
        <Art
          refs={unit.art}
          slot="battler"
          state={MOTION_ART[shown.motion] ?? 'idle'}
          glyph={unit.glyph ?? (side === 'party' ? '🧍' : '👾')}
          tint={side === 'enemy' ? hashTint(unit.sourceId) : 'var(--accent)'}
          label={unit.name}
          className="battler__art"
          flash={hurt}
        />
        {selected && <span className="battler__reticle" aria-hidden="true" />}
        {shown.impact && (
          <span
            key={shown.impact.key}
            className={`burst ${shown.impact.crit ? 'burst--crit' : ''}`}
            style={{ '--burst-tint': ELEMENT_TINT[shown.impact.element] } as React.CSSProperties}
            aria-hidden="true"
          >
            {SPARK_ANGLES.map((deg) => (
              <i key={deg} className="spark" style={{ '--spark-deg': `${deg}deg` } as React.CSSProperties} />
            ))}
          </span>
        )}
        <div className="battler__popups" aria-hidden="true">
          {popups.map((p) => (
            <span
              key={p.key}
              className={`popup popup--${p.kind}`}
              style={
                p.element ? ({ '--popup-tint': ELEMENT_TINT[p.element] } as React.CSSProperties) : undefined
              }
            >
              {p.text}
            </span>
          ))}
        </div>
      </div>

      <div className="battler__info">
        <div className="battler__title">
          <strong>{unit.name}</strong>
          <span className="muted">Lv.{unit.level}</span>
          {def?.boss && <Chip tone="bad">BOSS</Chip>}
          {unit.defending && <Chip tone="good">방어</Chip>}
        </div>
        <Bar value={shown.hp} max={derived.maxHp} kind="hp" compact />
        {side === 'party' && <Bar value={shown.mp} max={derived.maxMp} kind="mp" compact />}
        <div className="battler__meta">
          <span className="battler__hp-text">
            {Math.max(0, Math.round(shown.hp))} / {Math.round(derived.maxHp)}
          </span>
          {shield > 0 && <Chip tone="good">막 {shield}</Chip>}
        </div>
        <EffectIcons effects={shown.effects} />
        {(unit.weaknesses.length > 0 || unit.resistances.length > 0) && (
          <div className="affinity">
            {unit.weaknesses.map((e) => (
              <span key={`w-${e}`} className="affinity__weak" style={{ color: ELEMENT_TINT[e] }}>
                {ELEMENT_LABEL[e]} 약점
              </span>
            ))}
            {unit.resistances.map((e) => (
              <span key={`r-${e}`} className="affinity__resist">
                {ELEMENT_LABEL[e]} 저항
              </span>
            ))}
          </div>
        )}
      </div>
    </>
  );

  if (!selectable) return <div className={className}>{body}</div>;
  return (
    <button
      type="button"
      className={className}
      onClick={(e) => {
        e.stopPropagation();
        onSelect?.();
      }}
      aria-pressed={selected}
      aria-label={`${unit.name} 겨냥`}
    >
      {body}
    </button>
  );
}

function ActionBar({
  game,
  player,
  onUse,
  targetId,
}: {
  game: GameState;
  player: Combatant;
  onUse: (skillId: string) => void;
  targetId?: string;
}): React.ReactElement {
  const potions = game.inventory.stacks.filter((s) => {
    const def = registry.items.get(s.defId);
    return def?.kind === 'consumable';
  });

  return (
    <div className="action-bar">
      <div className="action-bar__skills">
        {player.skills.map((skillId) => {
          const skill = lookupSkill(skillId);
          if (!skill) return null;
          const check = canUseSkill(player, skillId);
          const cd = player.cooldowns[skillId] ?? 0;
          return (
            <button
              type="button"
              key={skillId}
              className="skill-btn"
              disabled={!check.ok}
              title={`${skill.description}${check.ok ? '' : ` — ${check.reason}`}`}
              onClick={() => onUse(skillId)}
              style={{ '--skill-tint': ELEMENT_TINT[skill.element] } as React.CSSProperties}
            >
              <span className="skill-btn__glyph" aria-hidden="true">
                {skill.glyph ?? '✦'}
              </span>
              <span className="skill-btn__name">{skill.name}</span>
              <span className="skill-btn__meta">
                {skill.mpCost > 0 && <em>MP {skill.mpCost}</em>}
                {cd > 0 && <em>CD {cd}</em>}
              </span>
            </button>
          );
        })}
      </div>

      <div className="action-bar__row">
        {potions.map((stack) => {
          const def = registry.items.require(stack.defId);
          return (
            <button
              type="button"
              key={stack.defId}
              className="btn btn--small"
              title={def.description}
              onClick={() =>
                store.mutate((s) =>
                  act(s, { type: 'item', itemId: def.id, targetId: 'player' }, { deferSettle: true }),
                )
              }
            >
              {def.glyph} {def.name} ×{stack.count}
            </button>
          );
        })}
        <button
          type="button"
          className="btn btn--small btn--danger"
          onClick={() => store.mutate((s) => act(s, { type: 'flee' }, { deferSettle: true }))}
        >
          이탈 시도
        </button>
      </div>
      {targetId === undefined && <p className="muted">대상이 없습니다</p>}
    </div>
  );
}

/** 지금까지 재생한 데까지만 보여준다. 연출보다 로그가 앞서가면 김이 샌다. */
function BattleLog({ combat, played }: { combat: CombatState; played: number }): React.ReactElement {
  const recent = useMemo(
    () =>
      combat.log
        .slice(0, played)
        .slice(-6)
        .map((event, i) => ({ event, key: played - i })),
    [combat, played],
  );
  return (
    <div className="battle-log">
      {recent
        .slice()
        .reverse()
        .map(({ event, key }) => (
          <p key={key} className={`battle-log__line battle-log__line--${event.type}`}>
            {event.text}
          </p>
        ))}
    </div>
  );
}
