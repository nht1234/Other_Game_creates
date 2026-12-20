/** 스킬 화면 — 습득과 장착 */

import { ELEMENT_LABEL } from '../../core/types.ts';
import { ELEMENT_TINT } from '../../core/art.ts';
import { clampResources } from '../../core/game.ts';
import type { GameState } from '../../core/game.ts';
import {
  canEnhanceSkill,
  canLearnSkill,
  enhanceSkill,
  equipSkill,
  learnSkill,
  skillEnhanceable,
  skillLevelOf,
  skillSlotCount,
  unequipSkill,
} from '../../core/hunter.ts';
import { BALANCE } from '../../core/formulas.ts';
import { registry } from '../../core/registry.ts';
import { Chip, RankBadge } from '../components/Bars.tsx';
import { store } from '../store.ts';

export function Skills({ game }: { game: GameState }): React.ReactElement {
  const hunter = game.hunter;
  const cls = registry.classes.require(hunter.classId);
  const slots = skillSlotCount(hunter);

  return (
    <div className="skills">
      <header className="section-head">
        <h2>스킬</h2>
        <Chip tone={hunter.skillPoints > 0 ? 'good' : 'neutral'}>
          스킬 포인트 {hunter.skillPoints}
        </Chip>
      </header>

      <div className="panel">
        <div className="section-head">
          <h3>장착 슬롯</h3>
          <p className="muted">
            {hunter.equippedSkills.length} / {slots} — 전투 중 쓸 수 있는 액티브 스킬입니다.
          </p>
        </div>
        <div className="slot-row">
          {Array.from({ length: slots }, (_, i) => {
            const skillId = hunter.equippedSkills[i];
            const skill = skillId ? registry.skills.get(skillId) : undefined;
            return (
              <div key={i} className={`slot ${skill ? 'slot--filled' : ''}`}>
                {skill ? (
                  <>
                    <span className="slot__glyph" aria-hidden="true">
                      {skill.glyph ?? '✦'}
                    </span>
                    <span className="slot__name">{skill.name}</span>
                    <button
                      type="button"
                      className="btn btn--tiny"
                      onClick={() => store.mutate((s) => unequipSkill(s.hunter, skill.id))}
                    >
                      해제
                    </button>
                  </>
                ) : (
                  <span className="muted">비어 있음</span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="skill-tree">
        {cls.skillTree.map((skillId) => {
          const skill = registry.skills.require(skillId);
          const learned = hunter.learnedSkills.includes(skillId);
          const equipped = hunter.equippedSkills.includes(skillId);
          const check = canLearnSkill(hunter, skillId);
          return (
            <div
              key={skillId}
              className={`skill-card ${learned ? 'skill-card--learned' : ''}`}
              style={{ '--skill-tint': ELEMENT_TINT[skill.element] } as React.CSSProperties}
            >
              <div className="skill-card__head">
                <span className="skill-card__glyph" aria-hidden="true">
                  {skill.glyph ?? '✦'}
                </span>
                <div>
                  <div className="gate-card__title">
                    <RankBadge rank={skill.rank} size="sm" />
                    <strong>{skill.name}</strong>
                  </div>
                  <span className="muted">
                    {skill.type === 'passive' ? '패시브' : ELEMENT_LABEL[skill.element]}
                    {skill.type === 'active' && skill.power > 0 && ` · 위력 ${skill.power}`}
                    {skill.hits > 1 && ` · ${skill.hits}타`}
                  </span>
                </div>
              </div>
              <p className="muted">{skill.description}</p>
              <div className="gate-card__meta">
                {skill.mpCost > 0 && <Chip>MP {skill.mpCost}</Chip>}
                {skill.cooldown > 0 && <Chip>쿨 {skill.cooldown}턴</Chip>}
                <Chip>SP {skill.cost ?? 1}</Chip>
              </div>

              {learned && skillEnhanceable(skill) && (
                <SkillEnhanceRow skillId={skillId} game={game} />
              )}

              {learned ? (
                skill.type === 'active' && !equipped ? (
                  <button
                    type="button"
                    className="btn btn--small"
                    disabled={hunter.equippedSkills.length >= slots}
                    onClick={() => store.mutate((s) => equipSkill(s.hunter, skillId))}
                  >
                    {hunter.equippedSkills.length >= slots ? '슬롯 가득참' : '장착'}
                  </button>
                ) : (
                  <Chip tone="good">{equipped ? '장착 중' : '습득 완료'}</Chip>
                )
              ) : (
                <button
                  type="button"
                  className="btn btn--small btn--primary"
                  disabled={!check.ok}
                  onClick={() =>
                    store.mutate((s) => {
                      const ok = learnSkill(s.hunter, skillId);
                      if (ok) clampResources(s);
                      return ok;
                    })
                  }
                >
                  {check.ok ? '습득' : (check.reason ?? '불가')}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** 배운 스킬의 강화 단계와 다음 강화 버튼 */
function SkillEnhanceRow({ skillId, game }: { skillId: string; game: GameState }): React.ReactElement {
  const skill = registry.skills.require(skillId);
  const level = skillLevelOf(game.hunter, skillId);
  const max = BALANCE.skillEnhance.maxLevel;
  const check = canEnhanceSkill(game.hunter, skillId);
  const effect =
    skill.type === 'passive'
      ? `보정치 ×${(1 + BALANCE.skillEnhance.passivePerLevel * level).toFixed(2)}`
      : `위력 ${Math.round(skill.power * (1 + BALANCE.skillEnhance.powerPerLevel * level))}`;
  return (
    <div className="skill-enhance">
      <Chip tone={level > 0 ? 'good' : 'neutral'}>
        강화 +{level}/{max}
      </Chip>
      <span className="muted">{effect}</span>
      {level < max && (
        <button
          type="button"
          className="btn btn--tiny"
          disabled={!check.ok}
          title={check.ok ? undefined : check.reason}
          onClick={() =>
            store.mutate((s) => {
              const ok = enhanceSkill(s.hunter, skillId);
              if (ok) clampResources(s);
              return ok;
            })
          }
        >
          강화 · SP {check.cost ?? '-'}
        </button>
      )}
    </div>
  );
}
