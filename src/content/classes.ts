/**
 * 헌터 클래스(각성 직업) 데이터.
 *
 * art 키는 public/assets/manifest.json 에 같은 이름으로 등록하면
 * 플레이스홀더 대신 실제 그림이 나온다. (지금은 전부 비어 있어도 정상)
 */

import type { HunterClassDef } from '../core/hunter.ts';
import { makeStats } from '../core/types.ts';

export const CLASSES: HunterClassDef[] = [
  {
    id: 'blade',
    name: '검사',
    tagline: '마력을 칼날에 싣는 근접 전투 특화 각성자',
    description:
      '가장 흔하면서도 가장 믿음직한 각성 계열. 무기에 마력을 흘려보내 적을 베어낸다. ' +
      '공격과 생존의 균형이 좋아 첫 게이트 공략에 무난하다.',
    baseStats: makeStats({ str: 14, agi: 10, vit: 12, int: 6, per: 10, wil: 8 }),
    growth: { str: 2, agi: 1, vit: 2, per: 1 },
    startingSkills: ['slash'],
    skillTree: ['slash', 'rend', 'whirlwind', 'battle_cry', 'executioner', 'sword_mastery', 'sense_danger', 'trace_hunt', 'appraise',
      'pierce_bleed', 'feint', 'focus_breath', 'sweep_guard', 'tendon_cut', 'iron_grip', 'reaping', 'second_wind', 'unbroken_edge', 'sword_dance', 'judgment_cut', 'iron_domain', 'sovereign_slash', 'peak_sense',
    ],
    skillSlots: 4,
    art: { portrait: 'class/blade/portrait', battler: 'class/blade/battler' },
    glyph: '⚔',
  },
  {
    id: 'mage',
    name: '마법사',
    tagline: '원소를 직접 구현하는 고화력 원거리 각성자',
    description:
      '마나 회로가 유독 발달한 각성자. 화염·냉기·뇌전을 현실에 끌어온다. ' +
      '화력은 최상급이지만 맷집이 약해 마나 관리가 생명이다.',
    baseStats: makeStats({ str: 5, agi: 9, vit: 9, int: 16, per: 10, wil: 11 }),
    growth: { int: 3, wil: 1, vit: 1, agi: 1 },
    startingSkills: ['fire_bolt'],
    skillTree: ['fire_bolt', 'ice_shard', 'chain_lightning', 'frost_nova', 'meteor', 'mana_flow', 'sense_danger', 'trace_hunt', 'appraise',
      'flash_blind', 'ember_mark', 'mana_veil', 'frost_chain', 'hex_breach', 'mana_refine', 'thunder_field', 'ice_shell', 'star_fall', 'burning_sky', 'void_gate', 'overload', 'world_ash', 'wisdom_peak',
    ],
    skillSlots: 4,
    art: { portrait: 'class/mage/portrait', battler: 'class/mage/battler' },
    glyph: '🔥',
  },
  {
    id: 'guardian',
    name: '수호자',
    tagline: '파티의 벽. 피해를 받아내고 버티는 각성자',
    description:
      '마력을 밖이 아니라 안으로 둘러 몸 자체를 요새로 만드는 계열. ' +
      '혼자서도 좀처럼 죽지 않아 고위 게이트 장기전에 강하다.',
    baseStats: makeStats({ str: 12, agi: 6, vit: 18, int: 6, per: 7, wil: 11 }),
    // 의지 대신 민첩 — 가장 느린 계열이라 행동 횟수가 검사의 40% 였다.
    growth: { vit: 3, str: 2, agi: 1 },
    startingSkills: ['shield_bash'],
    skillTree: ['shield_bash', 'iron_will', 'guard_barrier', 'earth_smash', 'last_stand', 'fortitude', 'sense_danger', 'trace_hunt', 'appraise',
      'shove', 'brace', 'minor_regen', 'counter_fist', 'barrier_wall', 'sturdy_frame', 'ram_charge', 'oath', 'unmoved', 'ground_fury', 'bastion', 'iron_storm', 'immortal_wall', 'last_bastion',
    ],
    skillSlots: 4,
    art: { portrait: 'class/guardian/portrait', battler: 'class/guardian/battler' },
    glyph: '🛡',
  },
  {
    id: 'assassin',
    name: '암살자',
    tagline: '한 번에 끝내는 치명타 특화 각성자',
    description:
      '그림자와 속도를 다루는 계열. 맞으면 끝장나지만, 애초에 맞지 않고 ' +
      '먼저 끝낸다는 발상으로 싸운다. 치명타가 터지는 순간의 폭발력은 최고다.',
    baseStats: makeStats({ str: 11, agi: 17, vit: 9, int: 5, per: 13, wil: 5 }),
    // 체력 성장이 없어 Lv.25 이후 체력이 오히려 줄었다. 민첩·감각은 이미 회피·치명 상한에 닿는다.
    growth: { agi: 2, per: 1, str: 1, vit: 2 },
    startingSkills: ['shadow_step'],
    skillTree: ['shadow_step', 'venom_blade', 'sharpen', 'thousand_cuts', 'void_strike', 'predator', 'sense_danger', 'trace_hunt', 'appraise',
      'hidden_blade', 'smoke_bomb', 'quick_step', 'venom_dab', 'ankle_slash', 'keen_eyes', 'death_mark', 'shadow_veil', 'toxic_cloud', 'assassinate', 'bloodletting', 'phantom_step', 'grave_cut', 'killers_instinct',
    ],
    skillSlots: 4,
    art: { portrait: 'class/assassin/portrait', battler: 'class/assassin/battler' },
    glyph: '🌑',
  },
  {
    id: 'healer',
    name: '치유사',
    tagline: '파티를 살려내는 희귀 지원 각성자',
    description:
      '생명력을 직접 다루는 극희귀 계열. 협회가 가장 비싸게 모셔가는 직군이다. ' +
      '혼자서는 느리지만, 어떤 게이트든 끝까지 버텨낸다.',
    baseStats: makeStats({ str: 6, agi: 8, vit: 11, int: 14, per: 8, wil: 13 }),
    // '느리지만 안 죽는다' 인데 체력이 마법사 수준이었다. 의지(마법 저항)는 이미 넘치게 높았다.
    growth: { int: 2, wil: 2, vit: 1, agi: 1 },
    // 회복만 들고 시작하면 Lv.1 공격이 공격력 32짜리 기본 공격뿐이다.
    startingSkills: ['mend', 'holy_smite'],
    skillTree: ['mend', 'holy_smite', 'renewal', 'weaken_curse', 'sanctuary', 'divine_grace', 'sense_danger', 'trace_hunt', 'appraise',
      'light_shard', 'ward_light', 'quiet_prayer', 'purify_mark', 'halo_guard', 'serene_mind', 'blessing_wave', 'holy_thorn', 'miracle_light', 'judgment_rain', 'sanctum_dome', 'final_prayer', 'archangel_mercy', 'saint_grace',
    ],
    skillSlots: 4,
    art: { portrait: 'class/healer/portrait', battler: 'class/healer/battler' },
    glyph: '✨',
  },
];
