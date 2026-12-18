/**
 * 색 설계.
 *
 * 만화 채색은 "면마다 고유색 + 그 색의 그늘" 이다. 그래서 색을 하나씩
 * 정하는 게 아니라 `cel()` 로 세 벌(기본·그늘·선)을 한꺼번에 만든다.
 *
 * 몬스터 색은 세 가지에서 나온다.
 *   계열  → 살/털/껍질의 기본 색상
 *   등급  → 채도와 장식. 높을수록 화려하고 빛이 세다.
 *   속성  → 눈빛과 이펙트의 강조색
 */

import type { Element, Rank } from '../../src/core/types.ts';
import type { Cel } from './ink.ts';
import { cel, hsl } from './ink.ts';
import type { FigurePalette } from './body.ts';
import type { MonsterFamily } from './creature.ts';

export const ELEMENT_HUE: Record<Element, number> = {
  physical: 206,
  fire: 16,
  ice: 190,
  lightning: 46,
  earth: 32,
  shadow: 278,
  holy: 44,
  poison: 98,
};

/** 등급이 올라갈수록 빛이 세고 장식이 붙는다. 0~1 */
export const RANK_POWER: Record<Rank, number> = {
  F: 0.1,
  E: 0.22,
  D: 0.36,
  C: 0.5,
  B: 0.64,
  A: 0.78,
  S: 0.9,
  SS: 1,
};

interface FamilySkin {
  /** 살 / 털 / 껍질 */
  skin: [number, number, number];
  /** 옷 / 갑피 */
  cloth: [number, number, number];
  /** 금속 · 뿔 · 발톱 */
  trim: [number, number, number];
  /** 머리카락 · 갈기 */
  hair: [number, number, number];
}

const FAMILY_SKIN: Record<MonsterFamily, FamilySkin> = {
  humanoid: { skin: [88, 26, 50], cloth: [24, 30, 34], trim: [36, 22, 46], hair: [18, 34, 24] },
  beast: { skin: [26, 32, 42], cloth: [26, 28, 32], trim: [40, 16, 70], hair: [20, 30, 28] },
  undead: { skin: [146, 14, 60], cloth: [222, 12, 34], trim: [40, 14, 62], hair: [210, 8, 44] },
  demon: { skin: [354, 46, 48], cloth: [296, 32, 26], trim: [38, 44, 54], hair: [344, 30, 16] },
  golem: { skin: [32, 14, 46], cloth: [28, 12, 34], trim: [34, 26, 56], hair: [30, 10, 38] },
  insect: { skin: [84, 38, 36], cloth: [78, 30, 26], trim: [56, 40, 58], hair: [70, 26, 30] },
  spirit: { skin: [196, 46, 56], cloth: [206, 40, 44], trim: [190, 50, 72], hair: [200, 40, 50] },
  dragon: { skin: [8, 40, 40], cloth: [12, 34, 30], trim: [42, 34, 58], hair: [6, 36, 26] },
};

/** 같은 계열 안에서도 개체마다 색이 조금씩 달라야 "아까 그놈"이 구분된다. */
function shift(base: [number, number, number], dh: number, ds: number, dl: number): Cel {
  return cel(base[0] + dh, base[1] + ds, base[2] + dl);
}

/** 두 색상환 각도를 짧은 쪽으로 섞는다 */
function mixHue(a: number, b: number, t: number): number {
  let d = ((b - a) % 360 + 540) % 360 - 180;
  return a + d * t;
}

/**
 * 속성을 몸 색에 섞는다.
 *
 * 계열만으로 색을 정하면 짐승 일곱 마리가 전부 같은 갈색으로 나온다.
 * 얼음 늑대는 푸르고 불 늑대는 붉어야 한 화면에 세워도 구분이 된다.
 */
function blend(
  base: [number, number, number],
  eh: number,
  t: number,
  dh: number,
  ds: number,
  dl: number,
): Cel {
  return cel(mixHue(base[0], eh, t) + dh, base[1] + ds + t * 14, base[2] + dl);
}

export function monsterPalette(
  family: MonsterFamily,
  rank: Rank,
  element: Element,
  hueJitter = 0,
): FigurePalette {
  const f = FAMILY_SKIN[family];
  const power = RANK_POWER[rank];
  const eh = ELEMENT_HUE[element];
  // 등급이 높을수록 채도가 오르고 살짝 어두워진다 — 더 '진한' 존재로 보인다
  const ds = power * 10;
  const dl = -power * 5;
  // 물리 속성은 섞을 색이 없다. 그때만 계열 고유색 그대로 간다.
  const t = element === 'physical' ? 0 : 0.42;
  return {
    skin: blend(f.skin, eh, t, hueJitter, ds, dl),
    cloth: blend(f.cloth, eh, t * 0.7, hueJitter * 0.6, ds, dl),
    trim: shift(f.trim, hueJitter * 0.3, ds * 0.5, dl * 0.4),
    hair: blend(f.hair, eh, t * 0.85, hueJitter * 0.8, ds, dl),
    eye: hsl(eh, 86, 54),
    eyeCel: cel(eh, 86, 52),
    hot: hsl(eh, 92, 66 + power * 8),
    accent: hsl(eh, 80, 48),
    line: hsl(f.skin[0] + 10, 30, 12),
  };
}

/** 헌터는 사람이다. 살색을 쓰고, 직업마다 옷 색이 다르다. */
export function classPalette(id: string): FigurePalette {
  const skin = cel(26, 46, 76);
  const table: Record<string, { cloth: Cel; trim: Cel; hair: Cel; eh: number }> = {
    blade: { cloth: cel(222, 18, 24), trim: cel(210, 12, 58), hair: cel(220, 16, 20), eh: 206 },
    mage: { cloth: cel(268, 34, 32), trim: cel(44, 56, 60), hair: cel(300, 24, 34), eh: 16 },
    guardian: { cloth: cel(210, 14, 32), trim: cel(205, 20, 60), hair: cel(32, 30, 28), eh: 32 },
    assassin: { cloth: cel(276, 22, 18), trim: cel(280, 26, 44), hair: cel(270, 14, 18), eh: 278 },
    healer: { cloth: cel(48, 24, 76), trim: cel(44, 62, 56), hair: cel(40, 44, 58), eh: 44 },
  };
  const t = table[id] ?? table.blade;
  if (!t) throw new Error(`알 수 없는 클래스: ${id}`);
  return {
    skin,
    cloth: t.cloth,
    trim: t.trim,
    hair: t.hair,
    eye: hsl(t.eh, 70, 48),
    eyeCel: cel(t.eh, 74, 48),
    hot: hsl(t.eh, 92, 68),
    accent: hsl(t.eh, 84, 54),
    line: hsl(250, 22, 13),
  };
}

export const CLASS_ELEMENT: Record<string, Element> = {
  blade: 'physical',
  mage: 'fire',
  guardian: 'earth',
  assassin: 'shadow',
  healer: 'holy',
};

export { hsl };
