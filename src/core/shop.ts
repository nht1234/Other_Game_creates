/**
 * 협회 매점.
 *
 * 매물은 세 갈래로 따로 열린다.
 *   - 등급 매물: 헌터가 그 등급에 올라야 보인다. 항상 같은 물건이다.
 *   - 레벨 매물: 그 레벨에 닿아야 보인다. 소모품이 많다.
 *   - 랜덤 매물: 귀환할 때마다 몇 개씩 새로 들어온다. 미감정 장비가 섞여 나온다.
 *
 * 매물 목록은 content/shop.ts 에 있다. 여기서는 열림 판정과 추첨만 한다.
 */

import { registry } from './registry.ts';
import type { Hunter } from './hunter.ts';
import type { RngState } from './rng.ts';
import { pickWeighted } from './rng.ts';
import type { Rank } from './types.ts';
import { rankAtLeast } from './types.ts';

export type ShopSection = 'rank' | 'level' | 'random';

export const SHOP_SECTIONS: ShopSection[] = ['rank', 'level', 'random'];

export interface ShopGood {
  id: string;
  section: ShopSection;
  itemId: string;
  /** 모두 만족해야 열린다 */
  unlock: { rank?: Rank; level?: number };
  /** 랜덤 매물에서 뽑힐 가중치. 기본 1 */
  weight?: number;
}

export interface ShopState {
  /** 지금 랜덤 매물로 나와 있는 아이템 ID. 사면 빠진다. */
  random: string[];
}

/** 한 번에 나오는 랜덤 매물 수. 화면 배치에 맞춘 상수다. */
export const RANDOM_SLOTS = 4;

export function createShopState(): ShopState {
  return { random: [] };
}

export function goodUnlocked(good: ShopGood, hunter: Hunter): boolean {
  const u = good.unlock;
  if (u.level !== undefined && hunter.level < u.level) return false;
  if (u.rank !== undefined && !rankAtLeast(hunter.rank, u.rank)) return false;
  return true;
}

/** 아직 안 열린 매물의 조건을 한 줄로. */
export function unlockHint(good: ShopGood): string {
  const parts: string[] = [];
  if (good.unlock.rank) parts.push(`${good.unlock.rank}급 각성`);
  if (good.unlock.level !== undefined) parts.push(`Lv.${good.unlock.level}`);
  return `${parts.join(' · ')} 시 열린다`;
}

export interface SectionView {
  section: ShopSection;
  open: ShopGood[];
  /** 아직 안 열린 것. 조건이 가장 낮은 것부터. */
  locked: ShopGood[];
}

/** 화면이 그릴 순서대로 세 구역을 돌려준다. */
export function shopSections(hunter: Hunter): SectionView[] {
  const all = registry.shopGoods.all();
  return SHOP_SECTIONS.map((section) => {
    const goods = all.filter((g) => g.section === section);
    const open = goods.filter((g) => goodUnlocked(g, hunter));
    const locked = goods
      .filter((g) => !goodUnlocked(g, hunter))
      .sort((a, b) => (a.unlock.level ?? 0) - (b.unlock.level ?? 0));
    return { section, open, locked };
  });
}

/**
 * 이 아이템을 지금 고정 매물(등급·레벨)에서 살 수 있나.
 * 랜덤 매물은 목록에 올라와 있는 것만 산다. 여기서는 답하지 않는다.
 */
export function fixedShopOpenFor(hunter: Hunter, itemId: string): boolean {
  return registry.shopGoods
    .all()
    .some((g) => g.section !== 'random' && g.itemId === itemId && goodUnlocked(g, hunter));
}

/**
 * 랜덤 매물을 새로 뽑는다. 같은 아이템은 한 번만 나온다.
 * 열린 랜덤 매물이 칸 수보다 적으면 있는 만큼만 나온다.
 */
export function rollRandomShop(rng: RngState, hunter: Hunter, slots = RANDOM_SLOTS): string[] {
  let pool = registry.shopGoods
    .all()
    .filter((g) => g.section === 'random' && goodUnlocked(g, hunter));
  const picked: string[] = [];
  while (picked.length < slots && pool.length > 0) {
    const good = pickWeighted(rng, pool, (g) => g.weight ?? 1);
    picked.push(good.itemId);
    pool = pool.filter((g) => g.itemId !== good.itemId);
  }
  return picked;
}
