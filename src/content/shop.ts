/**
 * 협회 매점 매물.
 *
 * 세 구역이 따로 열린다. 구역마다 열리는 조건이 다르다.
 *   rank   — 등급이 올라야 보인다. 그 등급의 표준 장비.
 *   level  — 레벨에 닿아야 보인다. 소모품.
 *   random — 레벨 6 이상에서, 귀환할 때마다 4개씩 새로 들어온다.
 *            미감정 장비는 D급이 되어야 섞여 나온다.
 */

import type { ShopGood } from '../core/shop.ts';

export const SHOP_GOODS: ShopGood[] = [
  // ── 등급 매물 ────────────────────────────────────────────────
  { id: 'r_e_suit', section: 'rank', itemId: 'a_field_suit', unlock: { rank: 'E' } },
  { id: 'r_e_ring', section: 'rank', itemId: 'acc_mana_ring', unlock: { rank: 'E' } },
  { id: 'r_e_sword', section: 'rank', itemId: 'w_training_sword', unlock: { rank: 'E' } },
  { id: 'r_d_hide', section: 'rank', itemId: 'a_beast_hide', unlock: { rank: 'D' } },
  { id: 'r_d_band', section: 'rank', itemId: 'acc_swift_band', unlock: { rank: 'D' } },
  { id: 'r_c_plate', section: 'rank', itemId: 'a_rune_plate', unlock: { rank: 'C' } },
  { id: 'r_c_badge', section: 'rank', itemId: 'acc_hunter_badge', unlock: { rank: 'C' } },
  { id: 'r_b_mantle', section: 'rank', itemId: 'a_void_mantle', unlock: { rank: 'B' } },
  { id: 'r_b_fang', section: 'rank', itemId: 'acc_predator_fang', unlock: { rank: 'B' } },
  { id: 'r_a_coat', section: 'rank', itemId: 'a_aegis_coat', unlock: { rank: 'A' } },
  { id: 'r_a_sigil', section: 'rank', itemId: 'acc_void_sigil', unlock: { rank: 'A' } },

  // ── 레벨 매물 ────────────────────────────────────────────────
  { id: 'l_small_hp', section: 'level', itemId: 'potion_small', unlock: { level: 1 } },
  { id: 'l_small_mp', section: 'level', itemId: 'mana_small', unlock: { level: 1 } },
  { id: 'l_mid_hp', section: 'level', itemId: 'potion_mid', unlock: { level: 4 } },
  { id: 'l_mid_mp', section: 'level', itemId: 'mana_mid', unlock: { level: 4 } },
  { id: 'l_stim', section: 'level', itemId: 'stim_attack', unlock: { level: 8 } },
  { id: 'l_high_hp', section: 'level', itemId: 'potion_high', unlock: { level: 14 } },
  { id: 'l_high_mp', section: 'level', itemId: 'mana_high', unlock: { level: 14 } },

  // ── 랜덤 매물 ────────────────────────────────────────────────
  { id: 'x_sword', section: 'random', itemId: 'unid_sword', unlock: { level: 6, rank: 'D' }, weight: 3 },
  { id: 'x_armor', section: 'random', itemId: 'unid_armor', unlock: { level: 6, rank: 'D' }, weight: 3 },
  { id: 'x_ring', section: 'random', itemId: 'unid_ring', unlock: { level: 6, rank: 'D' }, weight: 3 },
  { id: 'x_mid_hp', section: 'random', itemId: 'potion_mid', unlock: { level: 6 }, weight: 3 },
  { id: 'x_mid_mp', section: 'random', itemId: 'mana_mid', unlock: { level: 6 }, weight: 3 },
  { id: 'x_stim', section: 'random', itemId: 'stim_attack', unlock: { level: 6 }, weight: 2 },
];
