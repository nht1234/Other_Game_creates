/**
 * 아트 색 팔레트.
 *
 * 모든 그림이 한 세계에서 나온 것처럼 보이게 하는 장치다.
 * 색은 세 가지에서 나온다.
 *   - 계열(family)  → 몸의 기본 색상(hue)
 *   - 등급(rank)    → 밝기와 광량. 높을수록 더 강하게 빛난다.
 *   - 속성(element) → 눈/코어/이펙트의 강조색
 *
 * 전부 HSL로 계산한다. 숫자를 하나 바꾸면 세계 전체의 톤이 같이 바뀐다.
 */

import type { Element, Rank } from '../../src/core/types.ts';
import type { MonsterFamily } from './creature.ts';

export interface Palette {
  /** 가장 어두운 부분 — 실루엣의 바닥 */
  deep: string;
  /** 몸통 중간 톤 */
  body: string;
  /** 역광 테두리 */
  rim: string;
  /** 강조색 — 눈, 코어, 무기의 빛 */
  accent: string;
  /** 강조색의 밝은 쪽 — 빛의 심지 */
  hot: string;
  /** 배경에 깔리는 아우라 */
  aura: string;
  /** 등급이 만드는 광량 계수 0~1 */
  power: number;
}

const FAMILY_HUE: Record<MonsterFamily, number> = {
  humanoid: 26,
  beast: 20,
  undead: 142,
  demon: 350,
  golem: 34,
  insect: 74,
  spirit: 196,
  dragon: 8,
};

const ELEMENT_HUE: Record<Element, number> = {
  physical: 208,
  fire: 18,
  ice: 192,
  lightning: 48,
  earth: 32,
  shadow: 274,
  holy: 44,
  poison: 96,
};

/** 등급이 올라갈수록 빛이 세진다. 0~1 */
const RANK_POWER: Record<Rank, number> = {
  F: 0.12,
  E: 0.24,
  D: 0.38,
  C: 0.52,
  B: 0.66,
  A: 0.8,
  S: 0.92,
  SS: 1,
};

function hsl(h: number, s: number, l: number, a = 1): string {
  const hue = ((h % 360) + 360) % 360;
  if (a >= 1) return `hsl(${hue} ${Math.round(s)}% ${Math.round(l)}%)`;
  return `hsl(${hue} ${Math.round(s)}% ${Math.round(l)}% / ${a})`;
}

export function paletteFor(family: MonsterFamily, rank: Rank, element: Element): Palette {
  const h = FAMILY_HUE[family];
  const eh = ELEMENT_HUE[element];
  const power = RANK_POWER[rank];
  return {
    deep: hsl(h - 6, 26, 10 + power * 4),
    body: hsl(h, 23, 22 + power * 9),
    rim: hsl(h + 8, 40 + power * 18, 58 + power * 14),
    accent: hsl(eh, 78 + power * 18, 50 + power * 10),
    hot: hsl(eh, 88, 74 + power * 12),
    aura: hsl(eh, 90, 56, 0.16 + power * 0.22),
    power,
  };
}

/** 헌터 클래스는 계열 대신 직접 색을 쓴다. */
export const CLASS_ELEMENT: Record<string, Element> = {
  blade: 'physical',
  mage: 'fire',
  guardian: 'earth',
  assassin: 'shadow',
  healer: 'holy',
};

export { hsl, ELEMENT_HUE, FAMILY_HUE, RANK_POWER };
