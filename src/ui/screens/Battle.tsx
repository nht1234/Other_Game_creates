/**
 * 전투 화면 — 횡스크롤 장면.
 *
 * 게이트 그림을 무대 배경으로 깔고, 아군은 왼쪽·적은 오른쪽에 세운다.
 * 근접 기술은 상대 앞까지 달려가 베고, 다음 차례에 제자리로 돌아온다.
 * 마법은 제자리에서 시전하고 투사체가 날아간다.
 *
 * 엔진은 명령 하나로 전투를 끝내지만, 여기서는 usePlayback이 로그를
 * 시간순으로 되먹여 준다. 따라서 이 화면이 그리는 숫자는 엔진의 현재
 * 값이 아니라 '지금 보여줄 값'(view.units)이다.
 */

import { useEffect, useMemo, useState } from 'react';
import { assets, ELEMENT_TINT, hashTint, RANK_TINT } from '../../core/art.ts';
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
import { Bar } from '../components/Bars.tsx';
import { EffectIcons } from '../components/EffectIcons.tsx';
import { store } from '../store.ts';
import { BATTLE_SPEEDS, setPref, usePrefs } from '../prefs.ts';
import { usePlayback } from '../battle/usePlayback.ts';
import type { BattleView, CutIn, Hit, UnitMotion, VisualUnit } from '../battle/view.ts';
import { GateFxLayer } from '../gateTheme.tsx';

/** 무대 위 자리 (left %, bottom %). 위로 갈수록 멀다. */
interface Spot {
  x: number;
  y: number;
}

const PARTY_SPOTS: Spot[] = [{ x: 25, y: 20 }];

/** 적 수에 따른 진형 */
const ENEMY_SPOTS: Record<number, Spot[]> = {
  1: [{ x: 72, y: 12 }],
  2: [{ x: 64, y: 10 }, { x: 83, y: 22 }],
  3: [{ x: 62, y: 8 }, { x: 80, y: 24 }, { x: 87, y: 4 }],
  4: [{ x: 58, y: 8 }, { x: 74, y: 24 }, { x: 86, y: 6 }, { x: 90, y: 28 }],
};

function spotsFor(count: number): Spot[] {
  if (count <= 4) return ENEMY_SPOTS[Math.max(1, count)] ?? ENEMY_SPOTS[1]!;
  // 다섯 이상은 두 줄로 흩는다
  return Array.from({ length: count }, (_, i) => ({ x: 56 + (i % 3) * 15, y: 6 + Math.floor(i / 3) * 20 }));
}

export function Battle({ game }: { game: GameState }): React.ReactElement | null {
  const run = game.run;
  const combat = run?.combat ?? null;
  const prefs = usePrefs();
  const speed = prefs.skipBattleAnim ? 1000 : prefs.battleSpeed;
  const { view, playing, skip, cutMs } = usePlayback(combat, speed, prefs.cutIns && !prefs.skipBattleAnim);
  const [picked, setPicked] = useState<string | null>(null);
  const [showLog, setShowLog] = useState(false);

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
  const party = combat.combatants.filter((c) => c.side === 'party');
  const enemies = combat.combatants.filter((c) => c.side === 'enemy');
  const living = enemies.filter((e) => !(view.units[e.id]?.down ?? e.down));
  const awaiting = combat.phase === 'awaitingInput' && !playing;

  // 고른 대상이 쓰러졌으면 다음 상대로 넘긴다
  const targetId = (living.some((e) => e.id === picked) ? picked : living[0]?.id) ?? undefined;
  const target = enemies.find((e) => e.id === targetId);

  // 자리 배정 — 개체 ID → 무대 위 자리
  const spots: Record<string, Spot> = {};
  party.forEach((c, i) => (spots[c.id] = PARTY_SPOTS[i] ?? { x: 14 + i * 8, y: 10 + i * 14 }));
  const enemySpots = spotsFor(enemies.length);
  enemies.forEach((c, i) => (spots[c.id] = enemySpots[i] ?? { x: 75, y: 10 }));

  const use = (skillId: string): void => {
    const skill = lookupSkill(skillId);
    const needTarget = skill ? needsTargetChoice(skill) : true;
    const aimsAtFoe = skill ? targetsEnemies(skill) : true;
    const aim = needTarget ? (aimsAtFoe ? targetId : 'player') : undefined;
    store.mutate((s) => act(s, { type: 'skill', skillId, targetId: aim }, { deferSettle: true }));
  };

  /** 달려들 자리 — 아군은 겨냥한 적 앞, 적은 헌터 앞 */
  const lungeTo = (unit: Combatant): Spot | null => {
    const home = spots[unit.id];
    if (!home) return null;
    const foeId = unit.side === 'party' ? targetId : 'player';
    const foe = foeId ? spots[foeId] : undefined;
    if (!foe) return null;
    const gap = unit.side === 'party' ? -13 : 13;
    return { x: foe.x + gap, y: foe.y };
  };

  const shake = prefs.screenShake ? view.shake : 0;
  const boss = run.floor >= run.maxFloor;

  return (
    <div className="battle">
      {/* 연출 중 아무 데나 누르면 건너뛴다 */}
      <div
        className={[
          'stage',
          'scene2d',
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
        <div
          className="stage__shake scene2d__world"
          style={
            shake > 0
              ? ({
                  animationName: view.played % 2 === 0 ? 'shake-a' : 'shake-b',
                  animationDuration: `${Math.round(180 + shake * 180)}ms`,
                } as React.CSSProperties)
              : undefined
          }
        >
          <Art refs={gate?.art} slot="scene" glyph="" label={gate?.name ?? ''} className="scene2d__bg" />
          <span className="scene2d__floor" aria-hidden="true" />
          <GateFxLayer ui={gate?.ui} />

          {[...party, ...enemies]
            .slice()
            .sort((a, b) => (spots[b.id]?.y ?? 0) - (spots[a.id]?.y ?? 0))
            .map((unit) => (
              <Unit
                key={unit.id}
                unit={unit}
                view={view}
                home={spots[unit.id] ?? { x: 50, y: 10 }}
                lunge={lungeTo(unit)}
                selectable={awaiting && unit.side === 'enemy' && living.some((e) => e.id === unit.id)}
                selected={awaiting && targetId === unit.id}
                onSelect={() => setPicked(unit.id)}
                showNumbers={prefs.damageNumbers}
              />
            ))}

          {view.lastHit && <HitFx hit={view.lastHit} spots={spots} />}
        </div>

        {/* 위쪽 머리말 */}
        <div className="scene2d__hud-top">
          <span className="scene2d__where">
            {gate?.name} · {run.floor}/{run.maxFloor}층{boss ? ' · BOSS' : ''}
          </span>
          <span className="scene2d__round">R{view.round}</span>
        </div>
        <TurnOrder combat={combat} view={view} />

        {view.banner && (
          <div key={view.banner.key} className={`banner banner--${view.banner.tone}`} role="status">
            {view.banner.text}
          </div>
        )}

        {player && <PlayerHud unit={player} view={view} />}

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

      {target && awaiting && <TargetInfo unit={target} view={view} />}

      {awaiting && player ? (
        <ActionBar game={game} player={player} onUse={use} targetId={targetId} />
      ) : (
        <div className="action-bar action-bar--idle">
          <span className="spinner" aria-hidden="true" />
          {combat.phase === 'ended' ? '전투 종료' : '상대의 행동을 지켜보는 중'}
        </div>
      )}

      <div className="battle__foot">
        <SpeedControl />
        <button type="button" className="btn btn--small btn--ghost" onClick={() => setShowLog((v) => !v)} aria-expanded={showLog}>
          전투 기록 {showLog ? '▴' : '▾'}
        </button>
      </div>
      {showLog && <BattleLog combat={combat} played={view.played} />}
    </div>
  );
}

const MOTION_ART: Partial<Record<UnitMotion, 'attack' | 'hit' | 'down' | 'cast'>> = {
  act: 'attack',
  cast: 'cast',
  hit: 'hit',
  crit: 'hit',
  down: 'down',
};

/** 타격 불똥이 튀는 방향. 고르게 흩어 두면 터지는 느낌이 산다. */
const SPARK_ANGLES = [0, 52, 104, 156, 208, 260, 312];

/** 무대 위의 개체 하나 — 그림, 발밑 그림자, 작은 체력 바, 떠오르는 숫자 */
function Unit({
  unit,
  view,
  home,
  lunge,
  selectable,
  selected,
  onSelect,
  showNumbers,
}: {
  unit: Combatant;
  view: BattleView;
  home: Spot;
  lunge: Spot | null;
  selectable: boolean;
  selected: boolean;
  onSelect: () => void;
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
  const isBoss = !!def?.boss;
  const side = unit.side;
  const meta = assets.meta(unit.art?.battler);
  // 아군은 오른쪽, 적은 왼쪽을 보게 한다
  const flip = (side === 'party' && meta.facing === 'left') || (side === 'enemy' && meta.facing === 'right');
  const dashing = shown.motion === 'act' && lunge !== null;
  const at = dashing && lunge ? lunge : home;
  const depth = 1 - home.y / 90; // 멀수록 작다
  const popups = showNumbers ? view.popups.filter((p) => p.unitId === unit.id) : [];
  const hurt = shown.motion === 'hit' || shown.motion === 'crit';
  const hpPct = Math.max(0, Math.min(100, (shown.hp / Math.max(1, derived.maxHp)) * 100));

  const className = [
    'unit',
    `unit--${side}`,
    `unit--${shown.motion}`,
    meta.framing === 'bust' ? 'unit--bust' : '',
    isBoss ? 'unit--boss' : '',
    shown.down ? 'unit--down' : '',
    view.actorId === unit.id ? 'unit--acting' : '',
    selected ? 'unit--selected' : '',
    selectable ? 'unit--selectable' : '',
    dashing ? 'unit--dash' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const style = {
    left: `${at.x}%`,
    bottom: `${at.y}%`,
    zIndex: Math.round(100 - home.y),
    '--depth': depth.toFixed(3),
    '--flip': flip ? -1 : 1,
  } as React.CSSProperties;

  const body = (
    <>
      <span className="unit__shadow" aria-hidden="true" />
      {meta.framing === 'bust' && <span className="unit__circle" aria-hidden="true" />}
      <span className="unit__sprite">
        <Art
          refs={unit.art}
          slot="battler"
          state={MOTION_ART[shown.motion] ?? 'idle'}
          glyph={unit.glyph ?? (side === 'party' ? '🧍' : '👾')}
          tint={side === 'enemy' ? hashTint(unit.sourceId) : 'var(--accent)'}
          label={unit.name}
          className="unit__art"
          flash={hurt}
        />
      </span>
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
      {selected && <span className="unit__arrow" aria-hidden="true">▼</span>}
      {side === 'enemy' && !shown.down && (
        <span className="unit__tag">
          <span className="unit__name">
            {unit.name}
            {isBoss && <em> BOSS</em>}
          </span>
          <span className="unit__hp" aria-hidden="true">
            <i style={{ width: `${hpPct}%` }} />
          </span>
        </span>
      )}
      {shown.effects.length > 0 && !shown.down && (
        <span className="unit__effects">
          <EffectIcons effects={shown.effects} />
        </span>
      )}
      <span className="unit__popups" aria-hidden="true">
        {popups.map((p) => (
          <span
            key={p.key}
            className={`popup popup--${p.kind}`}
            style={p.element ? ({ '--popup-tint': ELEMENT_TINT[p.element] } as React.CSSProperties) : undefined}
          >
            {p.text}
          </span>
        ))}
      </span>
    </>
  );

  if (!selectable) {
    return (
      <div className={className} style={style}>
        {body}
      </div>
    );
  }
  return (
    <button
      type="button"
      className={className}
      style={style}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      aria-pressed={selected}
      aria-label={`${unit.name} 겨냥`}
    >
      {body}
    </button>
  );
}

/** 근접은 대상 위에 베기 궤적, 원거리는 시전자에서 대상까지 날아가는 빛 */
function HitFx({ hit, spots }: { hit: Hit; spots: Record<string, Spot> }): React.ReactElement | null {
  const from = spots[hit.from];
  const to = spots[hit.to];
  if (!to) return null;
  const tint = ELEMENT_TINT[hit.element];
  if (hit.ranged && from) {
    return (
      <span
        key={hit.key}
        className={`bolt ${hit.crit ? 'bolt--crit' : ''}`}
        style={
          {
            '--x0': `${from.x}%`,
            '--y0': `${from.y + 18}%`,
            '--x1': `${to.x}%`,
            '--y1': `${to.y + 18}%`,
            '--fx-tint': tint,
          } as React.CSSProperties
        }
        aria-hidden="true"
      />
    );
  }
  return (
    <span
      key={hit.key}
      className={`slash ${hit.crit ? 'slash--crit' : ''}`}
      style={{ left: `${to.x}%`, bottom: `${to.y + 14}%`, '--fx-tint': tint } as React.CSSProperties}
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 120">
        <path d="M14 96 Q58 6 112 20" />
        {hit.crit && <path className="slash__second" d="M10 30 Q64 34 104 108" />}
      </svg>
    </span>
  );
}

/** 왼쪽 아래 — 헌터 초상화와 체력·마나 */
function PlayerHud({ unit, view }: { unit: Combatant; view: BattleView }): React.ReactElement {
  const shown = view.units[unit.id];
  const { derived } = currentStats(unit);
  const hp = shown?.hp ?? unit.hp;
  const mp = shown?.mp ?? unit.mp;
  const shield = totalShield(unit);
  return (
    <div className="scene2d__player">
      <Art refs={unit.art} slot="portrait" glyph={unit.glyph ?? '🧍'} label={unit.name} className="scene2d__face" />
      <div className="scene2d__stats">
        <strong>
          {unit.name} <span>Lv.{unit.level}</span>
          {shield > 0 && <em className="scene2d__shield">막 {shield}</em>}
        </strong>
        <Bar value={hp} max={derived.maxHp} kind="hp" compact />
        <Bar value={mp} max={derived.maxMp} kind="mp" compact />
        <span className="scene2d__nums">
          HP {Math.max(0, Math.round(hp))} / {Math.round(derived.maxHp)} · MP {Math.round(mp)}
        </span>
      </div>
    </div>
  );
}

/** 겨냥한 적의 정보 — 약점·저항은 여기서만 보여 준다 */
function TargetInfo({ unit, view }: { unit: Combatant; view: BattleView }): React.ReactElement {
  const shown = view.units[unit.id];
  const { derived } = currentStats(unit);
  return (
    <div className="target-info">
      <span className="target-info__label">TARGET</span>
      <strong>
        {unit.name} <span className="muted">Lv.{unit.level}</span>
      </strong>
      <span className="target-info__hp">
        {Math.max(0, Math.round(shown?.hp ?? unit.hp))} / {Math.round(derived.maxHp)}
      </span>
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

/** 다가오는 행동 순서 — 무대 왼쪽 위의 작은 얼굴 줄 */
function TurnOrder({ combat, view }: { combat: CombatState; view: BattleView }): React.ReactElement | null {
  const order = useMemo(() => previewTurnOrder(combat, 6), [combat, combat.log.length]);
  if (order.length === 0) return null;
  return (
    <div className="turn-order scene2d__order" aria-label="행동 순서">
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

/** 아래 행동 막대 — 둥근 기술 버튼과 소모품 */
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
    <div className="action-bar action-bar--scene">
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
              className="skill-btn skill-orb"
              disabled={!check.ok}
              title={`${skill.description}${check.ok ? '' : ` — ${check.reason}`}`}
              onClick={() => onUse(skillId)}
              style={{ '--skill-tint': ELEMENT_TINT[skill.element] } as React.CSSProperties}
            >
              <span className="skill-orb__glyph" aria-hidden="true">
                {skill.glyph ?? '✦'}
              </span>
              <span className="skill-orb__name">{skill.name}</span>
              {skill.mpCost > 0 && <em className="skill-orb__mp">{skill.mpCost}</em>}
              {cd > 0 && <em className="skill-orb__cd">{cd}</em>}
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
              className="item-orb"
              title={`${def.name} — ${def.description}`}
              aria-label={`${def.name} 사용 (${stack.count}개)`}
              onClick={() =>
                store.mutate((s) =>
                  act(s, { type: 'item', itemId: def.id, targetId: 'player' }, { deferSettle: true }),
                )
              }
            >
              <span aria-hidden="true">{def.glyph}</span>
              <em>{stack.count}</em>
            </button>
          );
        })}
        <button
          type="button"
          className="btn btn--small btn--danger"
          onClick={() => store.mutate((s) => act(s, { type: 'flee' }, { deferSettle: true }))}
        >
          이탈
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
        .slice(-8)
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
