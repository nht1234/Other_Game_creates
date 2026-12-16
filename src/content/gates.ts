/**
 * 게이트(던전) 데이터.
 *
 * 설계 기준:
 *   - E급 3~5층, D급 6~8층, C급 8~10층, B급 10~12층
 *   - requiredLevel은 '들어갈 수는 있는' 하한, recommendedLevel이 실제 적정선
 */

import type { GateDef } from '../core/dungeon.ts';

export const GATES: GateDef[] = [
  {
    id: 'gate_training',
    name: '훈련용 게이트 · 수림',
    description:
      '협회가 신입 헌터 평가용으로 유지하는 저위험 게이트. ' +
      '고블린 몇 마리가 전부지만, 첫 실전이라는 사실은 변하지 않는다.',
    rank: 'E',
    floors: 4,
    requiredLevel: 1,
    recommendedLevel: 2,
    restChance: 0.3,
    encounters: [
      { monsters: ['goblin'], weight: 30 },
      { monsters: ['cave_rat'], weight: 25 },
      { monsters: ['goblin', 'cave_rat'], weight: 20, floors: { min: 2 } },
      { monsters: ['goblin', 'goblin_archer'], weight: 18, floors: { min: 2 } },
      { monsters: ['goblin', 'goblin', 'goblin_archer'], weight: 12, floors: { min: 3 } },
    ],
    boss: ['goblin_chief'],
    clearRewards: {
      exp: 120,
      gold: 250,
      items: [
        { itemId: 'w_training_sword', chance: 1 },
        { itemId: 'a_field_suit', chance: 1 },
        { itemId: 'potion_small', chance: 1, min: 3, max: 3 },
      ],
    },
    art: { scene: 'gate/training/scene' },
    glyph: '🌲',
  },
  {
    id: 'gate_sewer',
    name: '구 도심 하수도',
    description:
      '도심 지하에서 열린 게이트. 산성 점액과 썩은 냄새가 가득하다. ' +
      '민간 피해가 우려되어 협회가 상시 공략 대상으로 지정했다.',
    rank: 'D',
    floors: 6,
    requiredLevel: 6,
    recommendedLevel: 9,
    restChance: 0.25,
    requires: ['gate_training'],
    encounters: [
      { monsters: ['sewer_slime'], weight: 28 },
      { monsters: ['cave_rat', 'cave_rat'], weight: 22 },
      { monsters: ['cave_spider'], weight: 24 },
      { monsters: ['ghoul'], weight: 24, floors: { min: 2 } },
      { monsters: ['sewer_slime', 'cave_spider'], weight: 18, floors: { min: 3 } },
      { monsters: ['ghoul', 'ghoul'], weight: 14, floors: { min: 4 } },
    ],
    boss: ['rot_knight'],
    clearRewards: {
      exp: 400,
      gold: 700,
      items: [
        { itemId: 'a_beast_hide', chance: 1 },
        { itemId: 'potion_mid', chance: 1, min: 2, max: 3 },
        { itemId: 'core_d', chance: 1, min: 2, max: 4 },
      ],
    },
    art: { scene: 'gate/sewer/scene' },
    glyph: '🕳',
  },
  {
    id: 'gate_forest',
    name: '봉인된 수림지대',
    description:
      '교외 산지에 자리잡은 중형 게이트. 마랑 무리가 영역을 넓히고 있어 ' +
      '주변 마을 소개령이 내려졌다.',
    rank: 'D',
    floors: 7,
    requiredLevel: 8,
    recommendedLevel: 12,
    restChance: 0.3,
    requires: ['gate_training'],
    encounters: [
      { monsters: ['dire_wolf'], weight: 30 },
      { monsters: ['cave_spider', 'cave_spider'], weight: 20 },
      { monsters: ['dire_wolf', 'dire_wolf'], weight: 24, floors: { min: 3 } },
      { monsters: ['bone_priest'], weight: 18, floors: { min: 2 } },
      { monsters: ['dire_wolf', 'bone_priest'], weight: 16, floors: { min: 4 } },
    ],
    boss: ['rot_knight'],
    clearRewards: {
      exp: 520,
      gold: 850,
      items: [
        { itemId: 'acc_swift_band', chance: 1 },
        { itemId: 'mat_beast_hide', chance: 1, min: 3, max: 6 },
      ],
    },
    art: { scene: 'gate/forest/scene' },
    glyph: '🌳',
  },
  {
    id: 'gate_rift',
    name: '균열 지대 · 제3공업구',
    description:
      '폐쇄된 공업단지 한복판에 생긴 C급 균열. 악마형 마수가 확인되어 ' +
      '단독 공략은 권장되지 않는다. 그럼에도 보상은 압도적이다.',
    rank: 'C',
    floors: 9,
    requiredLevel: 15,
    recommendedLevel: 20,
    restChance: 0.22,
    requires: ['gate_sewer'],
    encounters: [
      { monsters: ['imp'], weight: 26 },
      { monsters: ['hex_witch'], weight: 22 },
      { monsters: ['abyss_hound'], weight: 24, floors: { min: 2 } },
      { monsters: ['imp', 'imp'], weight: 20, floors: { min: 3 } },
      { monsters: ['stone_golem'], weight: 18, floors: { min: 4 } },
      { monsters: ['abyss_hound', 'hex_witch'], weight: 16, floors: { min: 5 } },
      { monsters: ['imp', 'imp', 'hex_witch'], weight: 12, floors: { min: 6 } },
    ],
    boss: ['rift_warden'],
    clearRewards: {
      exp: 1500,
      gold: 2200,
      items: [
        { itemId: 'acc_hunter_badge', chance: 1 },
        { itemId: 'potion_mid', chance: 1, min: 4, max: 6 },
        { itemId: 'core_c', chance: 1, min: 3, max: 5 },
      ],
    },
    art: { scene: 'gate/rift/scene' },
    glyph: '🌀',
  },
  {
    id: 'gate_nest',
    name: '용의 둥지',
    description:
      '국내에서 확인된 가장 깊은 B급 게이트. 비룡이 서식하며, ' +
      '내부에서 확인된 열원은 기존 측정 장비의 한계를 넘었다.',
    rank: 'B',
    floors: 11,
    requiredLevel: 24,
    recommendedLevel: 30,
    restChance: 0.2,
    requires: ['gate_rift'],
    encounters: [
      { monsters: ['drake'], weight: 28 },
      { monsters: ['abyss_hound', 'abyss_hound'], weight: 20 },
      { monsters: ['stone_golem', 'imp'], weight: 20, floors: { min: 2 } },
      { monsters: ['drake', 'imp'], weight: 22, floors: { min: 3 } },
      { monsters: ['drake', 'drake'], weight: 18, floors: { min: 6 } },
      { monsters: ['drake', 'hex_witch', 'abyss_hound'], weight: 14, floors: { min: 8 } },
    ],
    boss: ['flame_tyrant'],
    clearRewards: {
      exp: 5000,
      gold: 8000,
      items: [
        { itemId: 'elixir', chance: 1, min: 2, max: 3 },
        { itemId: 'core_b', chance: 1, min: 5, max: 8 },
      ],
    },
    art: { scene: 'gate/nest/scene' },
    glyph: '🐉',
  },
];
