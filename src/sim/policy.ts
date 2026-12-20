/**
 * 시뮬레이션용 기준 플레이어.
 *
 * "평범한 사람이라면 이렇게 하겠지" 수준의 판단을 코드로 적어 둔 것이다.
 * 밸런스 숫자는 이 정책이 뚫는지 못 뚫는지로 판정하므로, 스크립트와 테스트가
 * 서로 다른 정책을 쓰면 기준 자체가 흔들린다. 그래서 한 곳에만 둔다.
 *
 * core 를 건드리지 않는 순수 TypeScript다. Node 에서 그대로 돈다.
 */

import { advance, canUseSkill, lookupSkill } from '../core/combat.ts';
import { isCombatNode, type NodeKind } from '../core/dungeon.ts';
import type { GameState } from '../core/game.ts';
import {
  act,
  choosePath,
  createGame,
  equip,
  give,
  restAtCamp,
  acknowledgeEvent,
  searchCurrentFloor,
} from '../core/game.ts';
import { EQUIP_SLOTS, fitsSlot } from '../core/items.ts';
import { canEquip, enhanceSkill } from '../core/hunter.ts';
import {
  allocateStat,
  canRankUp,
  currentDerived,
  grantExp,
  learnSkill,
  rankUp,
} from '../core/hunter.ts';
import { expToNextLevel } from '../core/formulas.ts';
import { registry } from '../core/registry.ts';
import type { SkillDef } from '../core/skills.ts';
import { RANK_ORDER, type Stats } from '../core/types.ts';

/** 클래스별 스탯 분배 성향 */
export const FOCUS: Record<string, (keyof Stats)[]> = {
  blade: ['str', 'vit', 'str', 'agi'],
  mage: ['int', 'wil', 'int', 'vit'],
  guardian: ['vit', 'str', 'vit', 'wil'],
  assassin: ['agi', 'per', 'agi', 'str'],
  healer: ['wil', 'int', 'vit', 'int'],
};

/** 전투 한 턴 */
export function playTurn(game: GameState): void {
  const combat = game.run?.combat;
  if (!combat || combat.phase !== 'awaitingInput') return;
  const player = combat.combatants.find((c) => c.id === 'player');
  if (!player) return;

  const d = currentDerived(game.hunter);
  const hpRatio = player.hp / d.maxHp;

  // 위험하면 포션
  if (hpRatio < 0.35) {
    for (const id of ['potion_high', 'potion_mid', 'potion_small']) {
      if (game.inventory.stacks.some((s) => s.defId === id)) {
        act(game, { type: 'item', itemId: id, targetId: 'player' });
        return;
      }
    }
  }
  // 회복 스킬이 있으면 쓴다
  if (hpRatio < 0.45) {
    const healSkill = player.skills
      .map((id) => lookupSkill(id))
      .find((s) => s?.heal && canUseSkill(player, s.id).ok);
    if (healSkill) {
      act(game, { type: 'skill', skillId: healSkill.id, targetId: 'player' });
      return;
    }
  }
  // 아직 안 걸린 자기 버프가 있으면 먼저 건다
  const buff = player.skills
    .map((id) => lookupSkill(id))
    .find(
      (s) =>
        s &&
        s.id !== 'defend' &&
        s.power === 0 &&
        (s.applies ?? []).some((a) => a.to === 'self') &&
        canUseSkill(player, s.id).ok &&
        !(s.applies ?? [])
          .filter((a) => a.to === 'self')
          .every((a) => player.effects.some((e) => e.defId === a.effectId)),
    );
  if (buff) {
    act(game, { type: 'skill', skillId: buff.id });
    return;
  }

  // 마나가 바닥이면 방어 태세로 회복
  if (player.mp < 8 && hpRatio > 0.5) {
    act(game, { type: 'skill', skillId: 'defend' });
    return;
  }

  const best = player.skills
    .map((id) => lookupSkill(id))
    .filter((s) => s && s.power > 0 && !s.heal && canUseSkill(player, s.id).ok)
    .sort((a, b) => (b?.power ?? 0) - (a?.power ?? 0))[0];

  act(game, { type: 'skill', skillId: best?.id ?? 'basic_attack' });
}

/**
 * 갈림길에서 어디로 갈지.
 *
 * 상한 체력이 깎여 있으면 안전 구역을 먼저 찾고, 멀쩡하면 싸운다.
 * 정예는 여유가 있을 때만 건드린다. 밸런스 판정이 "싸움을 피해 다니면
 * 다 깬다"가 되지 않도록, 멀쩡할 때는 전투를 고르게 둔 것이다.
 */
export function pickPath(game: GameState): number {
  const run = game.run;
  if (!run || run.choices.length === 0) return 0;
  const d = currentDerived(game.hunter);
  const hp = game.hunter.hp / d.maxHp;
  const mp = d.maxMp > 0 ? game.hunter.mp / d.maxMp : 1;

  // 위험이 드러난 길은 피한다. 안 보이면 모르고 밟는다 — 그게 탐지 스킬의 값어치다.
  const safe = (i: number): boolean => {
    const c = run.choices[i];
    return !!c && !(c.reveal !== 'unknown' && c.danger !== 'safe' && !isCombatNode(c.kind));
  };
  const find = (kind: NodeKind): number =>
    run.choices.findIndex((c, i) => c.kind === kind && safe(i));

  if (hp < 0.6 || mp < 0.3) {
    const rest = find('rest');
    if (rest >= 0) return rest;
    const treasure = find('treasure');
    if (treasure >= 0) return treasure;
    const empty = find('empty');
    if (empty >= 0) return empty;
  }

  // 정예는 선택 사항이다. 기준 플레이어는 굳이 찾아가지 않는다 —
  // 밸런스 판정은 평범한 경로를 기준으로 해야 한다.
  const combat = find('combat');
  if (combat >= 0) return combat;
  const boss = find('boss');
  if (boss >= 0) return boss;
  const any = run.choices.findIndex((c) => isCombatNode(c.kind));
  return any >= 0 ? any : 0;
}

export interface RunOutcome {
  cleared: boolean;
  floorReached: number;
  /** 공략 중 가장 낮았던 체력 비율 */
  lowestHp: number;
  turns: number;
}

/** 게이트 하나를 끝까지(혹은 전멸까지) 돌린다 */
export function runGate(game: GameState, maxTurns = 4000): RunOutcome {
  let turns = 0;
  let deepest = 0;
  let lowestHp = 1;

  while (game.run && turns++ < maxTurns) {
    const run = game.run;
    deepest = Math.max(deepest, run.floor);
    lowestHp = Math.min(lowestHp, game.hunter.hp / currentDerived(game.hunter).maxHp);

    switch (run.phase) {
      case 'briefing':
      case 'floorCleared':
        if (run.event) {
          acknowledgeEvent(game);
        } else if (!run.searched && searchCurrentFloor(game)) {
          // 수색 결과는 다음 바퀴에서 확인한다
        } else {
          choosePath(game, pickPath(game));
        }
        break;
      case 'rest':
        restAtCamp(game);
        break;
      case 'event':
        acknowledgeEvent(game);
        break;
      case 'combat':
        if (run.combat?.phase === 'awaitingInput') playTurn(game);
        else if (run.combat) advance(run.combat);
        else return done();
        break;
      default:
        return done();
    }
  }
  return done();

  function done(): RunOutcome {
    return {
      // clearedGates 는 선행 조건을 우회하려고 미리 채워 두므로 믿으면 안 된다.
      // 이번 공략으로 깼는지는 stats 로만 판단한다.
      cleared: game.stats.gatesCleared > 0,
      floorReached: deepest,
      lowestHp,
      turns,
    };
  }
}

/** 해당 레벨까지 키우고 배울 수 있는 건 다 배운 헌터 */
export function buildHunter(classId: string, level: number, seed: string): GameState {
  const game = createGame({ hunterName: '시뮬', classId, seed });
  if (level > 1) grantExp(game.hunter, expFor(level));
  const focus = FOCUS[classId] ?? ['str'];
  let i = 0;
  while (game.hunter.statPoints > 0) {
    allocateStat(game.hunter, focus[i++ % focus.length] as keyof Stats, 1);
  }
  while (canRankUp(game.hunter).ok) rankUp(game.hunter);
  for (const id of registry.classes.require(classId).skillTree) learnSkill(game.hunter, id);
  loadout(game);
  outfit(game);
  enhance(game);
  const d = currentDerived(game.hunter);
  game.hunter.hp = d.maxHp;
  game.hunter.mp = d.maxMp;
  return game;
}

/**
 * 그 레벨이면 당연히 골랐을 스킬 구성.
 *
 * 배우는 순서대로 빈 칸에 꽂으면 첫 네 개(시작 스킬 근처)에서 영영 바뀌지 않는다.
 * 실제 플레이어는 새 등급 스킬을 배우면 바로 바꿔 낀다 (S급 세이브: 베기 · 처형 · 철의 영역 · 군주의 일격).
 * 기준 플레이어가 하위 스킬만 쓰면 상위 게이트 난이도를 실제보다 훨씬 약한 헌터로 재게 된다.
 *
 * - 시작 스킬은 남긴다 (재사용 대기 없는 주력기, 치유사는 회복).
 * - 자기 강화 스킬은 가장 높은 등급 하나.
 * - 나머지는 공격 스킬을 등급 높은 순, 같은 등급이면 위력 순으로.
 * 이 정책이 실제로 쓰지 못하는 스킬(아군 대상 강화 등)은 고르지 않는다.
 */
function loadout(game: GameState): void {
  const hunter = game.hunter;
  const cls = registry.classes.require(hunter.classId);
  const slots = cls.skillSlots ?? 4;
  const learned = hunter.learnedSkills
    .map((id) => registry.skills.get(id))
    .filter((s): s is SkillDef => !!s && s.type === 'active');
  const score = (s: SkillDef) => RANK_ORDER[s.rank] * 1000 + s.power;
  const selfBuff = (s: SkillDef) => s.power === 0 && (s.applies ?? []).some((a) => a.to === 'self');

  const picked: string[] = cls.startingSkills.filter((id) => learned.some((s) => s.id === id));
  const buff = learned.filter((s) => selfBuff(s) && !picked.includes(s.id)).sort((a, b) => score(b) - score(a))[0];
  if (buff && picked.length < slots) picked.push(buff.id);
  for (const s of learned.filter((x) => x.power > 0 && !x.heal).sort((a, b) => score(b) - score(a))) {
    if (picked.length >= slots) break;
    if (!picked.includes(s.id)) picked.push(s.id);
  }
  hunter.equippedSkills = picked.slice(0, slots);
}

/**
 * 그 레벨이면 당연히 갖추고 있을 장비와 소모품을 쥐여 준다.
 *
 * 맨몸 헌터를 기준으로 삼으면 상위 게이트는 영원히 "불가능"으로 나온다.
 * 실제 플레이어는 아래 등급 게이트에서 장비를 주워 올라오므로,
 * 밸런스 판정도 그 상태를 기준으로 해야 맞다.
 */
function outfit(game: GameState): void {
  const owned = ownableRanks(game.hunter.level);
  // 감정으로만 드러나는 정체와 미감정 장비는 '당연히 갖고 있는 것'이 아니다.
  const equipment = registry.items
    .all()
    .filter((d) => d.kind === 'equipment' && d.equip && owned.has(d.rank))
    .filter((d) => !d.hidden && !d.unidentified);
  for (const slot of EQUIP_SLOTS) {
    const best = equipment
      .filter((d) => fitsSlot(d, slot) && canEquip(game.hunter, d).ok)
      .filter((d) => !Object.values(game.hunter.equipment).includes(d.id))
      .sort((a, b) => (b.value ?? 0) - (a.value ?? 0))[0];
    if (!best) continue;
    give(game, best.id, 1);
    equip(game, best.id, slot);
  }
  // 소모품도 손에 넣을 수 있는 등급까지만 챙긴다
  for (const id of ['potion_small', 'potion_mid', 'potion_high']) {
    const def = registry.items.get(id);
    if (def && owned.has(def.rank)) give(game, id, 5);
  }
  for (const id of ['mana_small', 'mana_mid', 'mana_high']) {
    const def = registry.items.get(id);
    if (def && owned.has(def.rank)) give(game, id, 3);
  }
}

/**
 * 그 레벨이면 당연히 해 뒀을 강화.
 *
 * 실제 플레이어는 골드가 넉넉해서 슬롯을 금방 끝까지 올린다 (S급 세이브: 네 슬롯 모두 +10).
 * 기준 플레이어가 강화를 안 하면 난이도 판정이 실제보다 훨씬 약한 헌터를 기준으로 하게 된다.
 *
 * 슬롯: 손에 넣을 수 있는 마석 등급까지 올린다 (강화 비용표의 마석 등급을 따른다).
 *   F → +1, E → +3, D → +5, C → +7, B → +9, A 이상 → +10
 * 스킬: 배우고 남은 스킬 포인트를 장착 스킬과 패시브에 고르게 나눠 강화한다.
 */
function enhance(game: GameState): void {
  const owned = ownableRanks(game.hunter.level);
  const slotLevel = owned.has('A') ? 10 : owned.has('B') ? 9 : owned.has('C') ? 7 : owned.has('D') ? 5 : owned.has('E') ? 3 : 1;
  for (const slot of EQUIP_SLOTS) game.hunter.slotLevels[slot] = slotLevel;

  const targets = [
    ...game.hunter.equippedSkills,
    ...game.hunter.learnedSkills.filter((id) => registry.skills.get(id)?.type === 'passive'),
  ];
  let progressed = true;
  while (progressed) {
    progressed = false;
    for (const id of targets) if (enhanceSkill(game.hunter, id)) progressed = true;
  }
}

/**
 * 이 레벨의 헌터가 이미 손에 넣었을 법한 아이템 등급.
 *
 * 장비는 그 등급 게이트에서 떨어진다. 그러니 '권장 레벨을 이미 넘긴 등급'의
 * 물건만 들고 있다고 본다. 지금 들어가는 게이트에서 나오는 장비를 미리
 * 입혀 두면 판정이 순환해서 의미가 없다.
 */
function ownableRanks(level: number): Set<string> {
  const ranks = new Set<string>();
  for (const gate of registry.gates.all()) {
    if (gate.recommendedLevel < level) ranks.add(gate.rank);
  }
  ranks.add('F');
  return ranks;
}

export function expFor(level: number): number {
  let total = 0;
  for (let lv = 1; lv < level; lv += 1) total += expToNextLevel(lv);
  return total;
}
