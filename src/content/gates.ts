/**
 * 게이트(던전) 데이터.
 *
 * 설계 기준:
 *   - F급 3~4층, E급 4~6층, D급 6~8층, C급 9~10층,
 *     B급 11~12층, A급 13~14층, S급 15~16층
 *   - 등급이 낮을수록 게이트 수가 많다. F·E·D는 다섯 개씩, 위로 갈수록 줄어든다.
 *   - requiredLevel은 '들어갈 수는 있는' 하한, recommendedLevel이 실제 적정선
 */

import type { GateDef } from '../core/dungeon.ts';

export const GATES: GateDef[] = [
  // =========================================================================
  // F급 — 도심 소형 게이트. 각성 직후 혼자서도 들어갈 수 있다.
  // =========================================================================
  {
    id: 'gate_alley',
    name: '뒷골목 소형 게이트',
    description:
      '상가 뒤편에 열린 손바닥만 한 게이트. 협회가 신규 헌터에게 ' +
      '가장 먼저 배정하는 현장이다. 죽는 사람도 가끔 나온다.',
    rank: 'F',
    floors: 3,
    requiredLevel: 1,
    recommendedLevel: 1,
    restChance: 0.35,
    encounters: [
      { monsters: ['slime_blob'], weight: 32 },
      { monsters: ['stray_hound'], weight: 30 },
      { monsters: ['slime_blob', 'slime_blob'], weight: 20, floors: { min: 2 } },
      { monsters: ['stray_hound', 'slime_blob'], weight: 18, floors: { min: 2 } },
    ],
    boss: ['alley_king'],
    clearRewards: {
      exp: 45,
      gold: 120,
      items: [
        { itemId: 'potion_small', chance: 1, min: 2, max: 3 },
        { itemId: 'core_f', chance: 1, min: 2, max: 4 },
      ],
    },
    ui: { frame: 'urban', fx: 'rain', accent: '#c084fc', accent2: '#22d3ee', mood: '네온 빗길' },
    art: { scene: 'gate/alley/scene' },
    glyph: '🚧',
  },
  {
    id: 'gate_park',
    name: '근린공원 균열',
    description:
      '놀이터 모래밭 한가운데가 갈라졌다. 깊이는 얕지만 ' +
      '주택가와 붙어 있어 우선 순위가 높다.',
    rank: 'F',
    floors: 3,
    requiredLevel: 1,
    recommendedLevel: 2,
    restChance: 0.3,
    requires: ['gate_alley'],
    encounters: [
      { monsters: ['moss_crawler'], weight: 30 },
      { monsters: ['stray_hound'], weight: 26 },
      { monsters: ['dust_wisp'], weight: 22, floors: { min: 2 } },
      { monsters: ['stray_hound', 'stray_hound'], weight: 20, floors: { min: 2 } },
    ],
    boss: ['alley_king'],
    clearRewards: {
      exp: 60,
      gold: 160,
      items: [
        { itemId: 'potion_small', chance: 1, min: 2, max: 3 },
        { itemId: 'core_f', chance: 1, min: 2, max: 5 },
      ],
    },
    pressure: { hp: 1.34, dmg: 1.19 }, // scripts/tune-pressure.ts
    ui: { frame: 'nature', fx: 'spores', accent: '#fbbf24', accent2: '#86efac', mood: '반딧불 놀이터' },
    art: { scene: 'gate/park/scene' },
    glyph: '🛝',
  },
  {
    id: 'gate_depot',
    name: '폐자재 창고',
    description:
      '철거를 앞둔 창고 안쪽에 생긴 게이트. 버려진 기계에 ' +
      '마력이 깃들어 제멋대로 움직인다.',
    rank: 'F',
    floors: 4,
    requiredLevel: 2,
    recommendedLevel: 3,
    restChance: 0.3,
    requires: ['gate_alley'],
    encounters: [
      { monsters: ['scrap_puppet'], weight: 30 },
      { monsters: ['moss_crawler'], weight: 24 },
      { monsters: ['scrap_puppet', 'slime_blob'], weight: 22, floors: { min: 2 } },
      { monsters: ['dust_wisp', 'moss_crawler'], weight: 20, floors: { min: 3 } },
    ],
    boss: ['sludge_mother'],
    clearRewards: {
      exp: 80,
      gold: 210,
      items: [
        { itemId: 'potion_small', chance: 1, min: 3, max: 4 },
        { itemId: 'core_f', chance: 1, min: 3, max: 6 },
      ],
    },
    pressure: { hp: 1.25, dmg: 1.14 }, // scripts/tune-pressure.ts
    ui: { frame: 'metal', fx: 'dust', accent: '#f59e0b', accent2: '#94a3b8', mood: '녹슨 창고' },
    art: { scene: 'gate/depot/scene' },
    glyph: '📦',
  },
  {
    id: 'gate_canal',
    name: '수로 하단',
    description:
      '빗물 수로 아래쪽. 물이 고인 자리마다 점액이 자라고 있다. ' +
      '냄새가 지독해 지원자가 잘 붙지 않는다.',
    rank: 'F',
    floors: 4,
    requiredLevel: 2,
    recommendedLevel: 3,
    restChance: 0.28,
    requires: ['gate_park'],
    encounters: [
      { monsters: ['slime_blob', 'slime_blob'], weight: 28 },
      { monsters: ['moss_crawler'], weight: 26 },
      { monsters: ['dust_wisp'], weight: 22 },
      { monsters: ['slime_blob', 'moss_crawler'], weight: 22, floors: { min: 2 } },
    ],
    boss: ['sludge_mother'],
    clearRewards: {
      exp: 95,
      gold: 240,
      items: [
        { itemId: 'mana_small', chance: 1, min: 2, max: 3 },
        { itemId: 'core_f', chance: 1, min: 3, max: 6 },
      ],
    },
    pressure: { hp: 1.49, dmg: 1.27 }, // scripts/tune-pressure.ts
    ui: { frame: 'stone', fx: 'bubbles', accent: '#22d3ee', accent2: '#0ea5e9', mood: '고인 물' },
    art: { scene: 'gate/canal/scene' },
    glyph: '🚰',
  },
  {
    id: 'gate_schoolyard',
    name: '폐교 운동장',
    description:
      '문 닫은 초등학교 운동장 한복판. 들개 무리가 자리를 잡았고, ' +
      '그중 하나가 눈에 띄게 커졌다.',
    rank: 'F',
    floors: 4,
    requiredLevel: 3,
    recommendedLevel: 4,
    restChance: 0.25,
    requires: ['gate_depot'],
    encounters: [
      { monsters: ['stray_hound', 'stray_hound'], weight: 30 },
      { monsters: ['scrap_puppet'], weight: 22 },
      { monsters: ['dust_wisp', 'dust_wisp'], weight: 20, floors: { min: 2 } },
      { monsters: ['stray_hound', 'moss_crawler', 'slime_blob'], weight: 18, floors: { min: 3 } },
    ],
    boss: ['alley_king'],
    clearRewards: {
      exp: 110,
      gold: 300,
      items: [
        { itemId: 'potion_small', chance: 1, min: 3, max: 5 },
        { itemId: 'core_f', chance: 1, min: 4, max: 7 },
        { itemId: 'acc_mana_ring', chance: 0.4 },
      ],
    },
    pressure: { hp: 1.94, dmg: 1.51 }, // scripts/tune-pressure.ts
    ui: { frame: 'urban', fx: 'dust', accent: '#a78bfa', accent2: '#f472b6', mood: '밤의 운동장' },
    art: { scene: 'gate/schoolyard/scene' },
    glyph: '🏫',
  },

  // =========================================================================
  // E급 — 정식 공략의 시작
  // =========================================================================
  {
    id: 'gate_training',
    name: '훈련용 게이트 · 수림',
    description:
      '협회가 신입 헌터 평가용으로 유지하는 저위험 게이트. ' +
      '고블린 몇 마리가 전부지만, 첫 실전이라는 사실은 변하지 않는다.',
    rank: 'E',
    floors: 4,
    requiredLevel: 3,
    recommendedLevel: 4,
    restChance: 0.3,
    requires: ['gate_schoolyard'],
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
    pressure: { hp: 1.74, dmg: 1.41 }, // scripts/tune-pressure.ts
    ui: { frame: 'nature', fx: 'spores', accent: '#a3e635', accent2: '#fde047', mood: '훈련장 숲' },
    art: { scene: 'gate/training/scene' },
    glyph: '🌲',
  },
  {
    id: 'gate_quarry',
    name: '폐채석장',
    description:
      '채굴이 끝난 뒤 방치된 채석장. 코볼트가 굴을 파고 들어앉았다. ' +
      '좁은 길목마다 조잡한 함정이 깔려 있다.',
    rank: 'E',
    floors: 5,
    requiredLevel: 4,
    recommendedLevel: 6,
    restChance: 0.28,
    requires: ['gate_training'],
    encounters: [
      { monsters: ['kobold'], weight: 30 },
      { monsters: ['cave_rat', 'cave_rat'], weight: 22 },
      { monsters: ['kobold', 'kobold'], weight: 24, floors: { min: 2 } },
      { monsters: ['kobold', 'goblin_archer'], weight: 20, floors: { min: 3 } },
      { monsters: ['kobold', 'kobold', 'cave_rat'], weight: 14, floors: { min: 4 } },
    ],
    boss: ['kobold_shaman'],
    clearRewards: {
      exp: 260,
      gold: 420,
      items: [
        { itemId: 'core_e', chance: 1, min: 3, max: 5 },
        { itemId: 'potion_small', chance: 1, min: 3, max: 5 },
      ],
    },
    pressure: { hp: 1.98, dmg: 1.54 }, // scripts/tune-pressure.ts
    ui: { frame: 'stone', fx: 'dust', accent: '#f59e0b', accent2: '#fcd34d', mood: '흙먼지' },
    art: { scene: 'gate/quarry/scene' },
    glyph: '⛏',
  },
  {
    id: 'gate_shrine',
    name: '무너진 사당',
    description:
      '산길 중턱의 오래된 사당 자리. 묘지 나방이 들끓고, ' +
      '밤이면 등불 없이는 한 걸음도 못 뗀다.',
    rank: 'E',
    floors: 5,
    requiredLevel: 5,
    recommendedLevel: 7,
    restChance: 0.3,
    requires: ['gate_training'],
    encounters: [
      { monsters: ['grave_moth'], weight: 30 },
      { monsters: ['ghoul'], weight: 20, floors: { min: 2 } },
      { monsters: ['grave_moth', 'grave_moth'], weight: 22, floors: { min: 2 } },
      { monsters: ['bog_hand'], weight: 20, floors: { min: 3 } },
      { monsters: ['grave_moth', 'bog_hand'], weight: 16, floors: { min: 4 } },
    ],
    boss: ['kobold_shaman'],
    clearRewards: {
      exp: 340,
      gold: 520,
      items: [
        { itemId: 'core_e', chance: 1, min: 3, max: 6 },
        { itemId: 'mana_small', chance: 1, min: 3, max: 5 },
        { itemId: 'acc_mana_ring', chance: 0.5 },
      ],
    },
    pressure: { hp: 2.28, dmg: 1.7 }, // scripts/tune-pressure.ts
    ui: { frame: 'stone', fx: 'motes', accent: '#fde68a', accent2: '#f87171', font: 'serif', mood: '등불과 나방' },
    art: { scene: 'gate/shrine/scene' },
    glyph: '⛩',
  },
  {
    id: 'gate_marsh',
    name: '안개 습지',
    description:
      '한 치 앞이 안 보이는 습지. 발밑에서 손이 올라온다는 보고가 ' +
      '반복적으로 접수됐고, 전부 사실이었다.',
    rank: 'E',
    floors: 5,
    requiredLevel: 6,
    recommendedLevel: 8,
    restChance: 0.22,
    requires: ['gate_quarry'],
    encounters: [
      { monsters: ['bog_hand'], weight: 30 },
      { monsters: ['sewer_slime'], weight: 22 },
      { monsters: ['bog_hand', 'bog_hand'], weight: 22, floors: { min: 2 } },
      { monsters: ['grave_moth', 'sewer_slime'], weight: 20, floors: { min: 3 } },
      { monsters: ['bog_hand', 'ghoul'], weight: 16, floors: { min: 4 } },
    ],
    boss: ['tunnel_horror'],
    clearRewards: {
      exp: 450,
      gold: 650,
      items: [
        { itemId: 'core_e', chance: 1, min: 4, max: 7 },
        { itemId: 'potion_small', chance: 1, min: 4, max: 6 },
        { itemId: 'a_field_suit', chance: 0.4 },
      ],
    },
    pressure: { hp: 2.13, dmg: 1.62 }, // scripts/tune-pressure.ts
    ui: { frame: 'organic', fx: 'fog', accent: '#84cc16', accent2: '#65a30d', mood: '짙은 안개' },
    art: { scene: 'gate/marsh/scene' },
    glyph: '🌫',
  },
  {
    id: 'gate_tunnel',
    name: '폐지하철 터널',
    description:
      '운행이 끊긴 구간에서 열린 게이트. 어둠 속에서 뭔가가 ' +
      '선로를 따라 움직인다. 조명을 켜면 멈춘다.',
    rank: 'E',
    floors: 6,
    requiredLevel: 7,
    recommendedLevel: 9,
    restChance: 0.22,
    requires: ['gate_shrine'],
    encounters: [
      { monsters: ['cave_rat', 'cave_rat', 'cave_rat'], weight: 26 },
      { monsters: ['bog_hand'], weight: 22 },
      { monsters: ['ghoul'], weight: 22, floors: { min: 2 } },
      { monsters: ['grave_moth', 'ghoul'], weight: 20, floors: { min: 3 } },
      { monsters: ['ghoul', 'ghoul'], weight: 16, floors: { min: 5 } },
    ],
    boss: ['tunnel_horror'],
    clearRewards: {
      exp: 600,
      gold: 820,
      items: [
        { itemId: 'core_e', chance: 1, min: 5, max: 8 },
        { itemId: 'potion_mid', chance: 1, min: 1, max: 2 },
        { itemId: 'w_goblin_cleaver', chance: 0.4 },
        { itemId: 'unid_armor', chance: 0.2 },

      ],
    },
    pressure: { hp: 2.03, dmg: 1.57 }, // scripts/tune-pressure.ts
    ui: { frame: 'tech', fx: 'sparks', accent: '#facc15', accent2: '#f87171', font: 'mono', mood: '끊긴 전선' },
    art: { scene: 'gate/tunnel/scene' },
    glyph: '🚇',
  },

  // =========================================================================
  // D급 — 상시 공략 대상
  // =========================================================================
  {
    id: 'gate_sewer',
    name: '구 도심 하수도',
    description:
      '도심 지하에서 열린 게이트. 산성 점액과 썩은 냄새가 가득하다. ' +
      '민간 피해가 우려되어 협회가 상시 공략 대상으로 지정했다.',
    rank: 'D',
    floors: 6,
    requiredLevel: 9,
    recommendedLevel: 11,
    restChance: 0.25,
    requires: ['gate_tunnel'],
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
      exp: 900,
      gold: 1100,
      items: [
        { itemId: 'a_beast_hide', chance: 1 },
        { itemId: 'potion_mid', chance: 1, min: 2, max: 3 },
        { itemId: 'core_d', chance: 1, min: 2, max: 4 },
        { itemId: 'unid_sword', chance: 0.35 },

      ],
    },
    pressure: { hp: 1.3, dmg: 1.16 }, // scripts/tune-pressure.ts
    ui: { frame: 'organic', fx: 'bubbles', accent: '#4ade80', accent2: '#a3e635', mood: '독성 점액' },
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
    requiredLevel: 10,
    recommendedLevel: 13,
    restChance: 0.3,
    requires: ['gate_tunnel'],
    encounters: [
      { monsters: ['dire_wolf'], weight: 30 },
      { monsters: ['cave_spider', 'cave_spider'], weight: 20 },
      { monsters: ['dire_wolf', 'dire_wolf'], weight: 24, floors: { min: 3 } },
      { monsters: ['bone_priest'], weight: 18, floors: { min: 2 } },
      { monsters: ['dire_wolf', 'bone_priest'], weight: 16, floors: { min: 4 } },
    ],
    boss: ['rot_knight'],
    clearRewards: {
      exp: 1100,
      gold: 1300,
      items: [
        { itemId: 'acc_swift_band', chance: 1 },
        { itemId: 'mat_beast_hide', chance: 1, min: 3, max: 6 },
        { itemId: 'unid_ring', chance: 0.35 },

      ],
    },
    pressure: { hp: 1.69, dmg: 1.38 }, // scripts/tune-pressure.ts
    ui: { frame: 'nature', fx: 'spores', accent: '#86efac', accent2: '#fbbf24', mood: '봉인된 숲' },
    art: { scene: 'gate/forest/scene' },
    glyph: '🌳',
  },
  {
    id: 'gate_catacomb',
    name: '지하 납골당',
    description:
      '재개발 터파기 중 드러난 납골당. 거미줄이 천장을 통째로 ' +
      '덮고 있고, 그 위에서 뭔가가 내려다본다.',
    rank: 'D',
    floors: 7,
    requiredLevel: 11,
    recommendedLevel: 14,
    restChance: 0.22,
    requires: ['gate_sewer'],
    encounters: [
      { monsters: ['cave_spider', 'cave_spider'], weight: 26 },
      { monsters: ['bone_priest'], weight: 22 },
      { monsters: ['ghoul', 'cave_spider'], weight: 22, floors: { min: 2 } },
      { monsters: ['lizardman'], weight: 20, floors: { min: 3 } },
      { monsters: ['bone_priest', 'ghoul', 'ghoul'], weight: 14, floors: { min: 5 } },
    ],
    boss: ['spider_matron'],
    clearRewards: {
      exp: 1500,
      gold: 1600,
      items: [
        { itemId: 'core_d', chance: 1, min: 3, max: 6 },
        { itemId: 'mat_venom_sac', chance: 1, min: 2, max: 4 },
        { itemId: 'potion_mid', chance: 1, min: 2, max: 3 },
        { itemId: 'unid_armor', chance: 0.35 },

      ],
    },
    pressure: { hp: 1.74, dmg: 1.41 }, // scripts/tune-pressure.ts
    ui: { frame: 'stone', fx: 'dust', accent: '#c4b5fd', accent2: '#e2e8f0', font: 'serif', mood: '뼈와 거미줄' },
    art: { scene: 'gate/catacomb/scene' },
    glyph: '⚱',
  },
  {
    id: 'gate_cliff',
    name: '바람의 절벽',
    description:
      '해안 절벽에 걸린 게이트. 하피 무리가 상승 기류를 타고 ' +
      '내려다보다 급강하한다. 추락 사고가 가장 많은 현장이다.',
    rank: 'D',
    floors: 8,
    requiredLevel: 13,
    recommendedLevel: 16,
    restChance: 0.25,
    requires: ['gate_forest'],
    encounters: [
      { monsters: ['harpy'], weight: 30 },
      { monsters: ['dire_wolf', 'dire_wolf'], weight: 20 },
      { monsters: ['harpy', 'harpy'], weight: 24, floors: { min: 3 } },
      { monsters: ['lizardman', 'harpy'], weight: 20, floors: { min: 4 } },
      { monsters: ['harpy', 'harpy', 'dire_wolf'], weight: 14, floors: { min: 6 } },
    ],
    boss: ['spider_matron'],
    clearRewards: {
      exp: 2000,
      gold: 2100,
      items: [
        { itemId: 'core_d', chance: 1, min: 4, max: 7 },
        { itemId: 'acc_swift_band', chance: 0.5 },
        { itemId: 'potion_mid', chance: 1, min: 2, max: 4 },
        { itemId: 'unid_sword', chance: 0.3 },
        { itemId: 'unid_ring', chance: 0.2 },

      ],
    },
    pressure: { hp: 1.54, dmg: 1.3 }, // scripts/tune-pressure.ts
    ui: { frame: 'stone', fx: 'rain', accent: '#facc15', accent2: '#60a5fa', mood: '폭풍 절벽' },
    art: { scene: 'gate/cliff/scene' },
    glyph: '🌊',
  },
  {
    id: 'gate_mill',
    name: '버려진 제분소',
    description:
      '30년 전 멈춘 제분소. 설비가 전부 돌아가고 있다는 신고가 ' +
      '들어왔고, 전력은 들어오지 않은 상태였다.',
    rank: 'D',
    floors: 8,
    requiredLevel: 15,
    recommendedLevel: 18,
    restChance: 0.2,
    requires: ['gate_catacomb'],
    encounters: [
      { monsters: ['lizardman', 'lizardman'], weight: 26 },
      { monsters: ['rot_knight'], weight: 12, floors: { min: 4 } },
      { monsters: ['bone_priest', 'lizardman'], weight: 22, floors: { min: 2 } },
      { monsters: ['harpy', 'cave_spider'], weight: 20 },
      { monsters: ['lizardman', 'lizardman', 'bone_priest'], weight: 16, floors: { min: 6 } },
    ],
    boss: ['mill_devourer'],
    clearRewards: {
      exp: 2600,
      gold: 2800,
      items: [
        { itemId: 'core_d', chance: 1, min: 5, max: 9 },
        { itemId: 'w_mana_rod', chance: 0.45 },
        { itemId: 'a_beast_hide', chance: 0.45 },
        { itemId: 'stim_attack', chance: 1, min: 1, max: 3 },
        { itemId: 'unid_armor', chance: 0.3 },
        { itemId: 'unid_sword', chance: 0.25 },

      ],
    },
    pressure: { hp: 1.64, dmg: 1.35 }, // scripts/tune-pressure.ts
    ui: { frame: 'stone', fx: 'dust', accent: '#fde68a', accent2: '#d97706', mood: '밀가루 먼지' },
    art: { scene: 'gate/mill/scene' },
    glyph: '⚙',
  },

  // =========================================================================
  // C급 — 기업과 국가가 눈독 들이는 등급
  // =========================================================================
  {
    id: 'gate_rift',
    name: '균열 지대 · 제3공업구',
    description:
      '폐쇄된 공업단지 한복판에 생긴 C급 균열. 악마형 마수가 확인되어 ' +
      '단독 공략은 권장되지 않는다. 그럼에도 보상은 압도적이다.',
    rank: 'C',
    floors: 9,
    requiredLevel: 17,
    recommendedLevel: 21,
    restChance: 0.22,
    requires: ['gate_mill'],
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
      exp: 3140,
      gold: 3400,
      items: [
        { itemId: 'acc_hunter_badge', chance: 1 },
        { itemId: 'potion_mid', chance: 1, min: 4, max: 6 },
        { itemId: 'core_c', chance: 1, min: 3, max: 5 },
        { itemId: 'unid_ring', chance: 0.2 },

      ],
    },
    pressure: { hp: 1.2, dmg: 1.11 }, // scripts/tune-pressure.ts
    ui: { frame: 'tech', fx: 'sparks', accent: '#facc15', accent2: '#818cf8', font: 'mono', mood: '방전 구역' },
    art: { scene: 'gate/rift/scene' },
    glyph: '🌀',
  },
  {
    id: 'gate_foundry',
    name: '용광로 폐구역',
    description:
      '제철소 폐구역에 열린 C급 게이트. 내부 온도가 측정 한계를 ' +
      '넘어 장비가 먼저 녹는다. 화염 저항 장비는 선택이 아니다.',
    rank: 'C',
    floors: 9,
    requiredLevel: 19,
    recommendedLevel: 23,
    restChance: 0.2,
    requires: ['gate_rift'],
    encounters: [
      { monsters: ['imp', 'imp'], weight: 26 },
      { monsters: ['stone_golem'], weight: 22 },
      { monsters: ['gargoyle'], weight: 22, floors: { min: 2 } },
      { monsters: ['abyss_hound', 'imp'], weight: 20, floors: { min: 3 } },
      { monsters: ['stone_golem', 'gargoyle'], weight: 16, floors: { min: 6 } },
    ],
    boss: ['ash_sovereign'],
    clearRewards: {
      exp: 3570,
      gold: 4200,
      items: [
        { itemId: 'core_c', chance: 1, min: 4, max: 7 },
        { itemId: 'potion_mid', chance: 1, min: 3, max: 5 },
        { itemId: 'a_rune_plate', chance: 0.45 },
        { itemId: 'unid_sword', chance: 0.2 },

      ],
    },
    pressure: { hp: 2.33, dmg: 1.73 }, // scripts/tune-pressure.ts
    ui: { frame: 'metal', fx: 'embers', accent: '#f97316', accent2: '#ef4444', mood: '쇳물과 불티' },
    art: { scene: 'gate/foundry/scene' },
    glyph: '🏭',
  },
  {
    id: 'gate_cathedral',
    name: '폐성당',
    description:
      '한밤중에 종이 울려 발견된 게이트. 안에서는 아직도 성가가 ' +
      '들리고, 노래하는 것들은 사람 모양이 아니다.',
    rank: 'C',
    floors: 10,
    requiredLevel: 21,
    recommendedLevel: 25,
    restChance: 0.25,
    requires: ['gate_rift'],
    encounters: [
      { monsters: ['gargoyle'], weight: 26 },
      { monsters: ['hex_witch'], weight: 22 },
      { monsters: ['gargoyle', 'hex_witch'], weight: 22, floors: { min: 3 } },
      { monsters: ['frost_revenant'], weight: 18, floors: { min: 4 } },
      { monsters: ['gargoyle', 'gargoyle', 'imp'], weight: 14, floors: { min: 7 } },
    ],
    boss: ['choir_abomination'],
    clearRewards: {
      exp: 4030,
      gold: 5400,
      items: [
        { itemId: 'core_c', chance: 1, min: 5, max: 8 },
        { itemId: 'mana_mid', chance: 1, min: 3, max: 5 },
        { itemId: 'acc_hunter_badge', chance: 0.45 },
        { itemId: 'unid_armor', chance: 0.2 },

      ],
    },
    pressure: { hp: 2.82, dmg: 2 }, // scripts/tune-pressure.ts
    ui: { frame: 'gothic', fx: 'motes', accent: '#fcd34d', accent2: '#a78bfa', font: 'serif', mood: '촛불과 장미창' },
    art: { scene: 'gate/cathedral/scene' },
    glyph: '⛪',
  },
  {
    id: 'gate_glacier',
    name: '빙결 균열',
    description:
      '한여름에 도로가 얼어붙어 발견됐다. 내부는 영하 60도로 ' +
      '유지되며, 얼어 죽은 선행 공략조가 그대로 서 있다.',
    rank: 'C',
    floors: 10,
    requiredLevel: 23,
    recommendedLevel: 27,
    restChance: 0.18,
    requires: ['gate_foundry'],
    encounters: [
      { monsters: ['frost_revenant'], weight: 28 },
      { monsters: ['abyss_hound', 'abyss_hound'], weight: 20 },
      { monsters: ['frost_revenant', 'hex_witch'], weight: 22, floors: { min: 3 } },
      { monsters: ['stone_golem', 'frost_revenant'], weight: 18, floors: { min: 5 } },
      { monsters: ['frost_revenant', 'frost_revenant'], weight: 14, floors: { min: 7 } },
    ],
    boss: ['choir_abomination'],
    clearRewards: {
      exp: 4500,
      gold: 6800,
      items: [
        { itemId: 'core_c', chance: 1, min: 6, max: 10 },
        { itemId: 'w_shadow_dagger', chance: 0.45 },
        { itemId: 'potion_mid', chance: 1, min: 4, max: 6 },
      ],
    },
    pressure: { hp: 3.31, dmg: 2.27 }, // scripts/tune-pressure.ts
    ui: { frame: 'ice', fx: 'snow', accent: '#7dd3fc', accent2: '#e0f2fe', mood: '영하 60도' },
    art: { scene: 'gate/glacier/scene' },
    glyph: '🧊',
  },

  // =========================================================================
  // B급 — 공략조 단위로 움직이는 등급
  // =========================================================================
  {
    id: 'gate_nest',
    name: '용의 둥지',
    description:
      '국내에서 확인된 가장 깊은 B급 게이트. 비룡이 서식하며, ' +
      '내부에서 확인된 열원은 기존 측정 장비의 한계를 넘었다.',
    rank: 'B',
    floors: 11,
    requiredLevel: 26,
    recommendedLevel: 31,
    restChance: 0.2,
    requires: ['gate_glacier'],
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
      exp: 5490,
      gold: 11000,
      items: [
        { itemId: 'elixir', chance: 1, min: 2, max: 3 },
        { itemId: 'core_b', chance: 1, min: 5, max: 8 },
      ],
    },
    pressure: { hp: 2.08, dmg: 1.6 }, // scripts/tune-pressure.ts
    ui: { frame: 'stone', fx: 'embers', accent: '#fb923c', accent2: '#dc2626', mood: '용암 둥지' },
    art: { scene: 'gate/nest/scene' },
    glyph: '🐉',
  },
  {
    id: 'gate_citadel',
    name: '공중 요새 잔해',
    description:
      '상공 300미터에 떠 있는 구조물. 어디서 왔는지는 아무도 모른다. ' +
      '진입은 헬기로 하고, 퇴각 수단은 각자 마련해야 한다.',
    rank: 'B',
    floors: 11,
    requiredLevel: 29,
    recommendedLevel: 34,
    restChance: 0.18,
    requires: ['gate_nest'],
    encounters: [
      { monsters: ['wyvern'], weight: 26 },
      { monsters: ['iron_colossus'], weight: 20, floors: { min: 2 } },
      { monsters: ['wyvern', 'drake'], weight: 22, floors: { min: 4 } },
      { monsters: ['iron_colossus', 'stone_golem'], weight: 18, floors: { min: 5 } },
      { monsters: ['wyvern', 'wyvern', 'abyss_hound'], weight: 14, floors: { min: 8 } },
    ],
    boss: ['storm_wyrm'],
    clearRewards: {
      exp: 6270,
      gold: 14000,
      items: [
        { itemId: 'core_b', chance: 1, min: 5, max: 9 },
        { itemId: 'mat_dragon_scale', chance: 1, min: 2, max: 5 },
        { itemId: 'acc_predator_fang', chance: 0.45 },
        { itemId: 'elixir', chance: 1, min: 1, max: 2 },
      ],
    },
    pressure: { hp: 2.77, dmg: 1.97 }, // scripts/tune-pressure.ts
    ui: { frame: 'stone', fx: 'fog', accent: '#93c5fd', accent2: '#facc15', mood: '구름 위 폐허' },
    art: { scene: 'gate/citadel/scene' },
    glyph: '🏰',
  },
  {
    id: 'gate_abyssgate',
    name: '심연의 입구',
    description:
      'B급으로 분류되어 있지만, 측정값은 계속 올라가는 중이다. ' +
      '이 문 너머부터는 A급 인가 없이 들어갈 수 없다.',
    rank: 'B',
    floors: 12,
    requiredLevel: 33,
    recommendedLevel: 38,
    restChance: 0.16,
    requires: ['gate_citadel'],
    encounters: [
      { monsters: ['drake', 'wyvern'], weight: 24 },
      { monsters: ['iron_colossus'], weight: 20 },
      { monsters: ['abyss_hound', 'abyss_hound', 'imp'], weight: 20 },
      { monsters: ['void_stalker'], weight: 16, floors: { min: 6 } },
      { monsters: ['drake', 'drake', 'iron_colossus'], weight: 14, floors: { min: 9 } },
    ],
    boss: ['abyss_gatekeeper'],
    clearRewards: {
      exp: 7360,
      gold: 20000,
      items: [
        { itemId: 'core_b', chance: 1, min: 7, max: 12 },
        { itemId: 'a_void_mantle', chance: 0.45 },
        { itemId: 'w_flame_blade', chance: 0.4 },
        { itemId: 'elixir', chance: 1, min: 2, max: 3 },
      ],
    },
    pressure: { hp: 2.28, dmg: 1.7 }, // scripts/tune-pressure.ts
    ui: { frame: 'void', fx: 'motes', accent: '#a855f7', accent2: '#ef4444', mood: '끝없는 어둠' },
    art: { scene: 'gate/abyssgate/scene' },
    glyph: '🕯',
  },

  // =========================================================================
  // A급 — 국가 단위 대응. 단독 공략 기록은 손에 꼽는다.
  // =========================================================================
  {
    id: 'gate_throne',
    name: '폐왕의 옥좌',
    description:
      '게이트 안에 나라 하나가 통째로 들어 있다. 이미 멸망한 나라이고, ' +
      '왕은 아직 옥좌에 앉아 있다.',
    rank: 'A',
    floors: 13,
    requiredLevel: 38,
    recommendedLevel: 46,
    restChance: 0.16,
    requires: ['gate_abyssgate'],
    encounters: [
      { monsters: ['blood_knight'], weight: 26 },
      { monsters: ['void_stalker'], weight: 22 },
      { monsters: ['blood_knight', 'void_stalker'], weight: 20, floors: { min: 4 } },
      { monsters: ['titan_shard'], weight: 18, floors: { min: 6 } },
      { monsters: ['blood_knight', 'blood_knight', 'seraph_husk'], weight: 14, floors: { min: 10 } },
    ],
    boss: ['fallen_king'],
    clearRewards: {
      exp: 9700,
      gold: 27000,
      items: [
        { itemId: 'core_a', chance: 1, min: 5, max: 9 },
        { itemId: 'w_abyss_edge', chance: 0.45 },
        { itemId: 'a_aegis_coat', chance: 0.45 },
        { itemId: 'potion_high', chance: 1, min: 3, max: 5 },
      ],
    },
    pressure: { hp: 3.02, dmg: 2.11 }, // scripts/tune-pressure.ts
    ui: { frame: 'gothic', fx: 'dust', accent: '#f59e0b', accent2: '#be123c', font: 'serif', mood: '죽은 왕국' },
    art: { scene: 'gate/throne/scene' },
    glyph: '🪑',
  },
  {
    id: 'gate_void',
    name: '공허의 회랑',
    description:
      '들어간 사람의 기록이 남지 않는 게이트. 돌아온 헌터들은 ' +
      '안에서 보낸 시간을 전부 다르게 기억한다.',
    rank: 'A',
    floors: 14,
    requiredLevel: 45,
    recommendedLevel: 52,
    restChance: 0.14,
    requires: ['gate_throne'],
    encounters: [
      { monsters: ['void_stalker', 'void_stalker'], weight: 24 },
      { monsters: ['seraph_husk'], weight: 22 },
      { monsters: ['titan_shard'], weight: 20 },
      { monsters: ['seraph_husk', 'void_stalker'], weight: 20, floors: { min: 5 } },
      { monsters: ['calamity_wraith'], weight: 12, floors: { min: 9 } },
      { monsters: ['titan_shard', 'blood_knight', 'void_stalker'], weight: 12, floors: { min: 11 } },
    ],
    boss: ['void_warden'],
    clearRewards: {
      exp: 11580,
      gold: 37000,
      items: [
        { itemId: 'core_a', chance: 1, min: 7, max: 12 },
        { itemId: 'acc_void_sigil', chance: 0.45 },
        { itemId: 'mat_void_shard', chance: 1, min: 3, max: 6 },
        { itemId: 'elixir', chance: 1, min: 2, max: 4 },
      ],
    },
    pressure: { hp: 5.28, dmg: 3.36 }, // scripts/tune-pressure.ts
    ui: { frame: 'void', fx: 'shards', accent: '#d946ef', accent2: '#22d3ee', mood: '어긋난 시간' },
    art: { scene: 'gate/void/scene' },
    glyph: '🌑',
  },

  // =========================================================================
  // S급 — 발생 자체가 국제 뉴스가 되는 등급
  // =========================================================================
  {
    id: 'gate_apex',
    name: '정점의 게이트',
    description:
      '국내에서 확인된 유일한 S급. 입구 반경 2km가 통제 구역이며, ' +
      '공략 허가는 아직 누구에게도 내려지지 않았다.',
    rank: 'S',
    floors: 15,
    requiredLevel: 55,
    recommendedLevel: 69,
    restChance: 0.3,
    requires: ['gate_void'],
    encounters: [
      { monsters: ['calamity_wraith'], weight: 24 },
      { monsters: ['dread_archon'], weight: 22, floors: { min: 3 } },
      { monsters: ['elder_drake'], weight: 16, floors: { min: 6 } },
      { monsters: ['dread_archon', 'calamity_wraith'], weight: 16, floors: { min: 8 } },
      { monsters: ['elder_drake', 'dread_archon'], weight: 10, floors: { min: 12 } },
    ],
    boss: ['gate_sovereign'],
    clearRewards: {
      exp: 17430,
      gold: 45000,
      items: [
        { itemId: 'core_s', chance: 1, min: 4, max: 8 },
        { itemId: 'w_sovereign_fang', chance: 0.4 },
        { itemId: 'a_calamity_shroud', chance: 0.4 },
        { itemId: 'elixir', chance: 1, min: 3, max: 5 },
      ],
    },
    pressure: { hp: 5.09, dmg: 3.25 }, // scripts/tune-pressure.ts
    ui: { frame: 'void', fx: 'shards', accent: '#fde047', accent2: '#ffffff', font: 'serif', mood: '정점의 빛' },
    art: { scene: 'gate/apex/scene' },
    glyph: '🜏',
  },
  {
    id: 'gate_calamity',
    name: '재앙 균열',
    description:
      '닫히지 않는 균열. 넓어지는 속도가 측정될 정도로 빠르다. ' +
      '여기서 실패하면 다음 기회는 없다는 뜻이다.',
    rank: 'S',
    floors: 16,
    requiredLevel: 65,
    recommendedLevel: 78,
    restChance: 0.12,
    requires: ['gate_apex'],
    encounters: [
      { monsters: ['dread_archon', 'calamity_wraith'], weight: 22 },
      { monsters: ['elder_drake'], weight: 20 },
      { monsters: ['gate_sovereign'], weight: 8, floors: { min: 12 } },
      { monsters: ['elder_drake', 'calamity_wraith'], weight: 18, floors: { min: 6 } },
      { monsters: ['dread_archon', 'dread_archon'], weight: 18, floors: { min: 8 } },
      { monsters: ['elder_drake', 'elder_drake'], weight: 12, floors: { min: 13 } },
    ],
    boss: ['world_ender'],
    clearRewards: {
      exp: 20810,
      gold: 72000,
      items: [
        { itemId: 'core_s', chance: 1, min: 8, max: 14 },
        { itemId: 'w_sovereign_fang', chance: 0.6 },
        { itemId: 'a_calamity_shroud', chance: 0.6 },
        { itemId: 'acc_crown_shard', chance: 0.6 },
        { itemId: 'elixir', chance: 1, min: 4, max: 6 },
      ],
    },
    pressure: { hp: 6.36, dmg: 3.95 }, // scripts/tune-pressure.ts
    ui: { frame: 'void', fx: 'embers', accent: '#f43f5e', accent2: '#f97316', mood: '세계의 상처' },
    art: { scene: 'gate/calamity/scene' },
    glyph: '🌌',
  },
];
