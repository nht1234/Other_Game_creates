/** 전투 화면 */

import { useMemo } from 'react';
import { ELEMENT_TINT, RANK_TINT } from '../../core/art.ts';
import { ELEMENT_LABEL } from '../../core/types.ts';
import type { CombatEvent } from '../../core/combat.ts';
import { canUseSkill, lookupSkill } from '../../core/combat.ts';
import type { Combatant } from '../../core/combatant.ts';
import { currentStats, isAlive, totalShield } from '../../core/combatant.ts';
import { act } from '../../core/game.ts';
import type { GameState } from '../../core/game.ts';
import { registry } from '../../core/registry.ts';
import { needsTargetChoice } from '../../core/skills.ts';
import { Art } from '../components/Art.tsx';
import { Bar, Chip } from '../components/Bars.tsx';
import { EffectIcons } from '../components/EffectIcons.tsx';
import { store } from '../store.ts';

export function Battle({ game }: { game: GameState }): React.ReactElement | null {
  const run = game.run;
  const combat = run?.combat;
  if (!run || !combat) return null;

  const gate = registry.gates.get(run.gateId);
  const player = combat.combatants.find((c) => c.id === 'player');
  const enemies = combat.combatants.filter((c) => c.side === 'enemy');
  const awaiting = combat.phase === 'awaitingInput';
  const livingEnemies = enemies.filter(isAlive);
  const targetId = livingEnemies[0]?.id;

  const use = (skillId: string) => {
    const skill = lookupSkill(skillId);
    const needTarget = skill ? needsTargetChoice(skill) : true;
    store.mutate((s) =>
      act(s, { type: 'skill', skillId, targetId: needTarget ? targetId : undefined }),
    );
  };

  return (
    <div className="battle">
      <div className="battle__head">
        <div>
          <p className="eyebrow">
            {gate?.name} · {run.floor}층 / {run.maxFloor}층
          </p>
          <h2>{run.floor >= run.maxFloor ? '보스 조우' : '교전 중'}</h2>
        </div>
        <Chip tone="neutral">{combat.round}라운드</Chip>
      </div>

      <div className="battle__enemies">
        {enemies.map((enemy) => (
          <EnemyCard key={enemy.id} enemy={enemy} active={combat.activeId === enemy.id} />
        ))}
      </div>

      {player && <PlayerCard player={player} active={combat.activeId === 'player'} />}

      {awaiting && player ? (
        <ActionBar game={game} player={player} onUse={use} targetId={targetId} />
      ) : (
        <div className="panel panel--muted">
          {combat.phase === 'ended' ? '전투 종료' : '상대의 행동을 기다리는 중...'}
        </div>
      )}

      <BattleLog events={combat.log} />
    </div>
  );
}

function EnemyCard({ enemy, active }: { enemy: Combatant; active: boolean }): React.ReactElement {
  const { derived } = currentStats(enemy);
  const def = registry.monsters.get(enemy.sourceId);
  const shield = totalShield(enemy);
  return (
    <div
      className={[
        'combatant',
        'combatant--enemy',
        active ? 'combatant--active' : '',
        enemy.down ? 'combatant--down' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <Art
        refs={enemy.art}
        slot="battler"
        glyph={enemy.glyph ?? '👾'}
        tint={RANK_TINT[enemy.rank]}
        label={enemy.name}
        className="combatant__art"
      />
      <div className="combatant__body">
        <div className="combatant__title">
          <strong>{enemy.name}</strong>
          <span className="muted">Lv.{enemy.level}</span>
          {def?.boss && <Chip tone="bad">BOSS</Chip>}
        </div>
        <Bar value={enemy.hp} max={derived.maxHp} kind="hp" label="HP" />
        {shield > 0 && <Chip tone="good">보호막 {shield}</Chip>}
        <EffectIcons effects={enemy.effects} />
        {(enemy.weaknesses.length > 0 || enemy.resistances.length > 0) && (
          <div className="affinity">
            {enemy.weaknesses.map((e) => (
              <span key={`w-${e}`} className="affinity__weak" style={{ color: ELEMENT_TINT[e] }}>
                {ELEMENT_LABEL[e]} 약점
              </span>
            ))}
            {enemy.resistances.map((e) => (
              <span key={`r-${e}`} className="affinity__resist">
                {ELEMENT_LABEL[e]} 저항
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function PlayerCard({ player, active }: { player: Combatant; active: boolean }): React.ReactElement {
  const { derived } = currentStats(player);
  return (
    <div className={`combatant combatant--player ${active ? 'combatant--active' : ''}`}>
      <Art
        refs={player.art}
        slot="battler"
        glyph={player.glyph ?? '🧍'}
        tint={RANK_TINT[player.rank]}
        label={player.name}
        className="combatant__art"
      />
      <div className="combatant__body">
        <div className="combatant__title">
          <strong>{player.name}</strong>
          <span className="muted">Lv.{player.level}</span>
          {player.defending && <Chip tone="good">방어</Chip>}
        </div>
        <Bar value={player.hp} max={derived.maxHp} kind="hp" label="HP" />
        <Bar value={player.mp} max={derived.maxMp} kind="mp" label="MP" />
        <EffectIcons effects={player.effects} />
      </div>
    </div>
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
                store.mutate((s) => act(s, { type: 'item', itemId: def.id, targetId: 'player' }))
              }
            >
              {def.glyph} {def.name} ×{stack.count}
            </button>
          );
        })}
        <button
          type="button"
          className="btn btn--small btn--danger"
          onClick={() => store.mutate((s) => act(s, { type: 'flee' }))}
        >
          이탈 시도
        </button>
      </div>
      {targetId === undefined && <p className="muted">대상이 없습니다</p>}
    </div>
  );
}

function BattleLog({ events }: { events: readonly CombatEvent[] }): React.ReactElement {
  const recent = useMemo(() => events.slice(-14).reverse(), [events]);
  return (
    <div className="battle-log">
      {recent.map((event, i) => (
        <p key={`${events.length - i}`} className={`battle-log__line battle-log__line--${event.type}`}>
          {event.text}
        </p>
      ))}
    </div>
  );
}
