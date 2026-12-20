/**
 * 협회 의뢰.
 *
 * 게이트에서 돌아온 헌터를 협회 직원이 찾아온다. 의뢰를 수락하면 하나를
 * 진행하고, 끝나면 협회에서 보상을 받는다.
 *
 * 이 파일은 게임 상태를 모른다. 지급·회수·알림은 game.ts 가 한다.
 * 여기서는 '이 의뢰가 지금 떠도 되나', '얼마나 진행됐나'만 답한다.
 */

import { registry } from './registry.ts';
import type { Hunter } from './hunter.ts';
import type { RngState } from './rng.ts';
import { chance, pickWeighted } from './rng.ts';
import { FAMILY_LABEL } from './monster.ts';
import type { MonsterFamily } from './monster.ts';
import type { Rank } from './types.ts';
import { rankAtLeast } from './types.ts';

export type QuestGoal =
  /** 게이트 클리어. gateId 가 없으면 아무 게이트나 된다. */
  | { kind: 'clearGate'; gateId?: string }
  /** 몬스터 처치. family 가 없으면 아무 계열이나 된다. */
  | { kind: 'slay'; family?: MonsterFamily; count: number }
  /** 아이템 납품. 수락 후 가방에 있어야 하며, 보상을 받을 때 회수된다. */
  | { kind: 'collect'; itemId: string; count: number }
  /** 레벨 도달 */
  | { kind: 'reachLevel'; level: number };

export interface QuestDef {
  id: string;
  title: string;
  /** 직원이 찾아와서 하는 말 */
  pitch: string;
  /** 이 조건을 넘어야 찾아올 수 있다 */
  unlock?: { rank?: Rank; level?: number };
  goal: QuestGoal;
  reward: { gold: number; exp?: number; items?: Record<string, number> };
  /** 끝낸 뒤에도 다시 나올 수 있는지 */
  repeatable?: boolean;
  /** 뽑힐 가중치. 기본 1 */
  weight?: number;
}

export interface ActiveQuest {
  id: string;
  /** clearGate / slay 의 누적 진행치. collect / reachLevel 은 지금 값으로 본다. */
  progress: number;
}

export interface QuestState {
  /** 직원이 들고 온 의뢰. 아직 답하지 않았다. */
  offer: string | null;
  active: ActiveQuest | null;
  /** 끝낸 의뢰 ID */
  done: string[];
}

/** 귀환할 때마다 직원이 찾아올 확률 */
export const VISIT_CHANCE = 0.45;

export function createQuestState(): QuestState {
  return { offer: null, active: null, done: [] };
}

export function questEligible(def: QuestDef, hunter: Hunter, done: readonly string[]): boolean {
  if (!def.repeatable && done.includes(def.id)) return false;
  const unlock = def.unlock;
  if (unlock?.level !== undefined && hunter.level < unlock.level) return false;
  if (unlock?.rank !== undefined && !rankAtLeast(hunter.rank, unlock.rank)) return false;
  return true;
}

/**
 * 직원이 이번 귀환에 찾아오는지, 온다면 어떤 의뢰를 들고 오는지 정한다.
 * 이미 들고 있는 의뢰가 있으면 찾아오지 않는다.
 */
export function rollVisit(rng: RngState, hunter: Hunter, state: QuestState): string | null {
  if (state.offer || state.active) return null;
  if (!chance(rng, VISIT_CHANCE)) return null;
  const eligible = registry.quests.all().filter((q) => questEligible(q, hunter, state.done));
  if (eligible.length === 0) return null;
  return pickWeighted(rng, eligible, (q) => q.weight ?? 1).id;
}

export interface QuestProgress {
  current: number;
  target: number;
  ready: boolean;
}

/**
 * 진행도. have 는 아이템을 가방에서 세는 함수다.
 * 게이트·처치는 쌓인 값을, 납품·레벨은 지금 상태를 본다.
 */
export function progressOf(
  def: QuestDef,
  active: ActiveQuest,
  hunter: Hunter,
  have: (itemId: string) => number,
): QuestProgress {
  const goal = def.goal;
  let current: number;
  let target: number;
  switch (goal.kind) {
    case 'clearGate':
      current = active.progress;
      target = 1;
      break;
    case 'slay':
      current = active.progress;
      target = goal.count;
      break;
    case 'collect':
      current = Math.min(have(goal.itemId), goal.count);
      target = goal.count;
      break;
    case 'reachLevel':
      current = Math.min(hunter.level, goal.level);
      target = goal.level;
      break;
  }
  return { current, target, ready: current >= target };
}

export type QuestEvent =
  | { kind: 'clear'; gateId: string }
  | { kind: 'slain'; family: MonsterFamily };

/** 게이트 클리어나 처치가 일어났을 때 진행치를 올린다. */
export function advanceQuest(active: ActiveQuest | null, event: QuestEvent): void {
  if (!active) return;
  const def = registry.quests.get(active.id);
  if (!def) return;
  const goal = def.goal;
  if (event.kind === 'clear' && goal.kind === 'clearGate') {
    if (!goal.gateId || goal.gateId === event.gateId) active.progress += 1;
  }
  if (event.kind === 'slain' && goal.kind === 'slay') {
    if (!goal.family || goal.family === event.family) active.progress += 1;
  }
}

/** 목표를 한 줄로. 의뢰 카드와 로그에 쓴다. */
export function describeGoal(goal: QuestGoal): string {
  switch (goal.kind) {
    case 'clearGate': {
      const name = goal.gateId ? (registry.gates.get(goal.gateId)?.name ?? goal.gateId) : '아무 게이트';
      return `${name} 클리어`;
    }
    case 'slay': {
      const who = goal.family ? FAMILY_LABEL[goal.family] : '아무 몬스터';
      return `${who} ${goal.count}마리 처치`;
    }
    case 'collect': {
      const name = registry.items.get(goal.itemId)?.name ?? goal.itemId;
      return `${name} ${goal.count}개 납품`;
    }
    case 'reachLevel':
      return `Lv.${goal.level} 달성`;
  }
}
