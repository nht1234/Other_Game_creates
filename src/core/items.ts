/**
 * 아이템 / 장비 / 인벤토리.
 */

import type { ArtRefs } from './art.ts';
import type { EffectApplication } from './effects.ts';
import type { RngState } from './rng.ts';
import { pickWeighted } from './rng.ts';
import type { Rank, StatModifier } from './types.ts';

export type EquipSlot = 'weapon' | 'armor' | 'accessory1' | 'accessory2';

export const EQUIP_SLOTS: EquipSlot[] = ['weapon', 'armor', 'accessory1', 'accessory2'];

export const SLOT_LABEL: Record<EquipSlot, string> = {
  weapon: '무기',
  armor: '방어구',
  accessory1: '장신구 1',
  accessory2: '장신구 2',
};

/** 장비가 들어갈 수 있는 자리 분류 */
export type EquipKind = 'weapon' | 'armor' | 'accessory';

export type ItemKind = 'consumable' | 'equipment' | 'material' | 'core';

export interface ItemUse {
  /** 즉시 회복량 (고정) */
  healHp?: number;
  /** 최대 체력 비율 회복 0~1 */
  healHpRatio?: number;
  healMp?: number;
  healMpRatio?: number;
  /** 사용 시 거는 효과 */
  applies?: EffectApplication[];
  /** 전투 중에만 사용 가능 */
  battleOnly?: boolean;
  /** 사용 후 소모 여부. 기본 true */
  consumed?: boolean;
}

/**
 * 미감정 장비. 정체는 감정 전까지 숨겨져 있다.
 *
 * 감정하면 candidates 중 하나가 weight 비율로 뽑혀 그 장비가 된다.
 * 감정 전에는 착용할 수 없고, 값을 아는 사람에게만 제값을 받을 수 있다.
 */
export interface UnidentifiedInfo {
  candidates: { id: string; weight: number }[];
}

/** 감정 결과를 고른다. 같은 세이브 시드에서는 같은 결과가 나온다. */
export function resolveAppraisal(info: UnidentifiedInfo, rng: RngState): string {
  return pickWeighted(rng, info.candidates, (c) => c.weight).id;
}

export interface ItemDef {
  id: string;
  name: string;
  description: string;
  kind: ItemKind;
  rank: Rank;
  /** 한 칸에 쌓이는 최대 수량. 1이면 중첩 불가 */
  stack: number;
  /** 상점 판매가. 미감정이면 구매가이고, 팔 때는 sellPrice 가 따로 정한다. */
  value: number;
  /** 미감정 장비. 감정 스킬로 정체가 정해진다. */
  unidentified?: UnidentifiedInfo;
  /** 감정으로만 얻는 정체. 상점과 정책 판정에서 빠진다. */
  hidden?: boolean;
  /** kind가 equipment일 때 */
  equip?: {
    kind: EquipKind;
    modifier: StatModifier;
    /** 착용 조건 */
    requires?: { level?: number; rank?: Rank };
  };
  /** kind가 consumable일 때 */
  use?: ItemUse;
  art?: ArtRefs;
  glyph?: string;
}

/** 인벤토리에 실제로 들어 있는 묶음 */
export interface ItemStack {
  defId: string;
  count: number;
}

export interface Inventory {
  stacks: ItemStack[];
  /** 최대 칸 수 */
  capacity: number;
}

export function createInventory(capacity = 40): Inventory {
  return { stacks: [], capacity };
}

export function countOf(inv: Inventory, defId: string): number {
  return inv.stacks.reduce((sum, s) => (s.defId === defId ? sum + s.count : sum), 0);
}

/**
 * 아이템을 넣는다. 칸이 모자라면 넣지 못한 수량을 돌려준다.
 */
export function addItem(
  inv: Inventory,
  def: ItemDef,
  count: number,
): { added: number; overflow: number } {
  let remaining = count;
  const maxStack = Math.max(1, def.stack);

  // 기존 묶음부터 채운다
  for (const stack of inv.stacks) {
    if (remaining <= 0) break;
    if (stack.defId !== def.id) continue;
    const room = maxStack - stack.count;
    if (room <= 0) continue;
    const moved = Math.min(room, remaining);
    stack.count += moved;
    remaining -= moved;
  }

  // 새 칸을 연다
  while (remaining > 0 && inv.stacks.length < inv.capacity) {
    const moved = Math.min(maxStack, remaining);
    inv.stacks.push({ defId: def.id, count: moved });
    remaining -= moved;
  }

  return { added: count - remaining, overflow: remaining };
}

/** 아이템을 뺀다. 수량이 모자라면 아무것도 빼지 않고 false. */
export function removeItem(inv: Inventory, defId: string, count: number): boolean {
  if (countOf(inv, defId) < count) return false;
  let remaining = count;
  for (let i = inv.stacks.length - 1; i >= 0 && remaining > 0; i--) {
    const stack = inv.stacks[i] as ItemStack;
    if (stack.defId !== defId) continue;
    const taken = Math.min(stack.count, remaining);
    stack.count -= taken;
    remaining -= taken;
    if (stack.count <= 0) inv.stacks.splice(i, 1);
  }
  return true;
}

export function isFull(inv: Inventory): boolean {
  return inv.stacks.length >= inv.capacity;
}

/** 장비 아이템이 해당 슬롯에 들어갈 수 있는지 */
export function fitsSlot(def: ItemDef, slot: EquipSlot): boolean {
  if (def.kind !== 'equipment' || !def.equip) return false;
  if (slot === 'weapon') return def.equip.kind === 'weapon';
  if (slot === 'armor') return def.equip.kind === 'armor';
  return def.equip.kind === 'accessory';
}
