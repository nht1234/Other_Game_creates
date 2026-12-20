/**
 * 협회 의뢰 데이터.
 *
 * 게이트에서 돌아온 헌터를 협회 직원이 찾아온다. 조건을 넘은 의뢰 중에서
 * 가중치로 하나를 뽑는다. 반복 가능하지 않은 의뢰는 한 번 끝내면 다시 안 나온다.
 */

import type { QuestDef } from '../core/quests.ts';

export const QUESTS: QuestDef[] = [
  // ── F ~ E: 처음 시작하는 헌터에게 ─────────────────────────────
  {
    id: 'q_alley',
    title: '뒷골목 정리',
    pitch: '상가 뒤편 게이트가 또 열렸습니다. 한 번만 가 주시죠.',
    goal: { kind: 'clearGate', gateId: 'gate_alley' },
    reward: { gold: 120, items: { potion_small: 2 } },
  },
  {
    id: 'q_goblin',
    title: '인간형 토벌',
    pitch: '고블린 무리가 도심 근처까지 내려왔습니다. 몇 마리만 정리해 주세요.',
    goal: { kind: 'slay', family: 'humanoid', count: 6 },
    reward: { gold: 160, exp: 30 },
    repeatable: true,
  },
  {
    id: 'q_core_f',
    title: 'F급 마석 납품',
    pitch: '마석이 모자랍니다. 가져오시면 그 자리에서 정산해 드리겠습니다.',
    goal: { kind: 'collect', itemId: 'core_f', count: 3 },
    reward: { gold: 150 },
    repeatable: true,
  },
  {
    id: 'q_training',
    title: '신입 평가',
    pitch: '신입 헌터 평가용 게이트입니다. 기록을 남겨 주세요.',
    unlock: { level: 4 },
    goal: { kind: 'clearGate', gateId: 'gate_training' },
    reward: { gold: 220, items: { potion_mid: 1 } },
  },
  {
    id: 'q_level8',
    title: '레벨 점검',
    pitch: '등록 기록상 레벨이 낮습니다. 한 단계 올라와 주시죠.',
    unlock: { level: 3 },
    goal: { kind: 'reachLevel', level: 8 },
    reward: { gold: 120, items: { mana_small: 3 } },
  },

  // ── E ~ D: 중반 ───────────────────────────────────────────────
  {
    id: 'q_tunnel',
    title: '폐지하철 조사',
    pitch: '터널 안에서 뭔가 움직이고 있습니다. 확인해 주세요.',
    unlock: { level: 7 },
    goal: { kind: 'clearGate', gateId: 'gate_tunnel' },
    reward: { gold: 380, items: { stim_attack: 1 } },
  },
  {
    id: 'q_undead',
    title: '언데드 정화',
    pitch: '야간 순찰대가 언데드를 여러 번 보고했습니다.',
    unlock: { level: 7 },
    goal: { kind: 'slay', family: 'undead', count: 8 },
    reward: { gold: 300, exp: 60 },
    repeatable: true,
  },
  {
    id: 'q_sewer',
    title: '하수도 정화',
    pitch: '구 도심 하수도 게이트를 정리해야 합니다. 민간 피해가 나기 전에.',
    unlock: { rank: 'D' },
    goal: { kind: 'clearGate', gateId: 'gate_sewer' },
    reward: { gold: 600, items: { mana_mid: 2 } },
  },
  {
    id: 'q_core_d',
    title: 'D급 마석 납품',
    pitch: 'D급 마석 수요가 늘었습니다. 두 개면 충분합니다.',
    unlock: { rank: 'D' },
    goal: { kind: 'collect', itemId: 'core_d', count: 2 },
    reward: { gold: 700 },
    repeatable: true,
  },
  {
    id: 'q_beast',
    title: '야수 토벌',
    pitch: '야수형 마수가 게이트를 벗어나고 있습니다. 개체 수를 줄여 주세요.',
    unlock: { rank: 'D' },
    goal: { kind: 'slay', family: 'beast', count: 12 },
    reward: { gold: 720, exp: 90 },
    repeatable: true,
  },
];
