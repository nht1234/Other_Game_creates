/**
 * 몬스터 · 헌터 작화 조립.
 *
 * 계열마다 뼈대를 하나씩 두고, 등급과 속성으로 색·장식·빛을 얹는다.
 * 시드는 키 이름이라 같은 id면 언제나 같은 그림이 나온다.
 *
 * 화풍: 굵은 잉크 윤곽선 + 2도 셀 음영 + 평면 채색. 일본 만화 작화를 노린다.
 */

import type { Element, Rank } from '../../src/core/types.ts';
import type { RngState } from '../../src/core/rng.ts';
import { chance, createRng, float, int, pick } from '../../src/core/rng.ts';
import type { Figure } from './ink.ts';
import { buildFigure, hsl } from './ink.ts';
import type { FigurePalette, HairStyle, Prop } from './body.ts';
import { CHIN, HEAD_CY, HEAD_RX, HEAD_RY, headAnchor, humanFigure } from './body.ts';
import { addHorns, addWings, beastFigure, dragonFigure, golemFigure, insectFigure, spiritFigure } from './beasts.ts';
import { RANK_POWER, classPalette, monsterPalette } from './palette.ts';
import { esc, n } from './shapes.ts';

export type MonsterFamily =
  | 'beast'
  | 'undead'
  | 'demon'
  | 'golem'
  | 'insect'
  | 'humanoid'
  | 'spirit'
  | 'dragon';

export const W = 512;
export const H = 683;

export interface CreatureSpec {
  id: string;
  name: string;
  family: MonsterFamily;
  rank: Rank;
  element: Element;
  /** 헌터 클래스는 무기를 든다 */
  prop?: Prop;
  /** 헌터 클래스처럼 머리 모양이 늘 같아야 할 때 */
  hair?: HairStyle;
  /** 헌터는 사람 색을 쓴다 */
  classId?: string;
}

interface Built {
  fig: Figure;
  /** 초상화가 확대할 머리 위치 */
  head: { x: number; y: number; r: number };
  /** 떠 있는 존재는 숨쉬기 대신 부유 */
  floats?: boolean;
  /** 발밑을 고정하고 전체를 키우거나 줄인다. 등급이 덩치로 읽혀야 한다. */
  scale?: number;
}

/** 발 닿는 자리. 확대·축소는 여기를 기준으로 한다. */
const FOOT = { x: 256, y: 636 };

function applyScale(head: Built['head'], scale: number): Built['head'] {
  return {
    x: FOOT.x + (head.x - FOOT.x) * scale,
    y: FOOT.y + (head.y - FOOT.y) * scale,
    r: head.r * scale,
  };
}

// ---------------------------------------------------------------------------

function paletteOf(spec: CreatureSpec, rng: RngState): FigurePalette {
  if (spec.classId) return classPalette(spec.classId);
  return monsterPalette(spec.family, spec.rank, spec.element, float(rng, -16, 16));
}

/** 이름에 남는 단서. 같은 계열 안에서 실루엣을 갈라야 할 때만 본다. */
function hints(id: string): { slime: boolean; moth: boolean; small: boolean } {
  return {
    slime: /slime|sludge|ooze|blob/.test(id),
    moth: /moth|wasp|fly|swarm/.test(id),
    small: /goblin|kobold|imp|rat|pup|whelp/.test(id),
  };
}

function buildCreature(spec: CreatureSpec, rng: RngState): Built {
  const pal = paletteOf(spec, rng);
  const power = RANK_POWER[spec.rank];
  const bulk = float(rng, 0.9, 1.14);
  const hint = hints(spec.id);
  // 등급이 덩치로 보여야 한다. F급 잡졸과 SS급이 같은 크기로 서 있으면 안 된다.
  const scale = spec.classId ? 1 : 0.86 + power * 0.28;

  switch (spec.family) {
    case 'beast': {
      const built = beastFigure({
        pal,
        bulk,
        power,
        stance: float(rng, 0, 0.8),
        neck: float(rng, 0.65, 1.35),
        head: float(rng, 0.9, 1.18),
        mane: float(rng, 0, 1),
        ear: pick(rng, ['point', 'round', 'fin'] as const),
        tail: pick(rng, ['bush', 'whip', 'spike'] as const),
        horns: chance(rng, 0.25 + power * 0.4),
        spines: chance(rng, 0.2 + power * 0.4),
      });
      return { ...built, head: applyScale(built.head, scale), scale };
    }
    case 'dragon': {
      const built = dragonFigure({
        pal,
        bulk,
        power,
        stance: float(rng, 0.68, 0.95),
        neck: float(rng, 1.3, 1.85),
        head: float(rng, 0.92, 1.1),
      });
      return { ...built, head: applyScale(built.head, scale), scale };
    }
    case 'insect': {
      const built = insectFigure({
        pal,
        bulk,
        power,
        stance: float(rng, 0.1, 0.7),
        head: float(rng, 0.85, 1.2),
        moth: hint.moth || chance(rng, 0.25),
      });
      return { ...built, head: applyScale(built.head, scale), scale };
    }
    case 'spirit': {
      const built = spiritFigure({
        pal,
        bulk,
        power,
        blob: hint.slime,
      });
      return {
        ...built,
        head: applyScale(built.head, scale),
        scale,
        floats: !hint.slime,
      };
    }
    case 'golem': {
      const built = golemFigure({
        pal,
        bulk,
        power,
        stance: float(rng, 0.05, 0.95),
        head: float(rng, 0.85, 1.2),
      });
      return { ...built, head: applyScale(built.head, scale), scale };
    }
    case 'undead': {
      // 언데드는 셋으로 갈린다. 전부 같은 두건을 씌우면 일곱이 한 놈이 된다.
      const kind = pick(rng, ['wraith', 'skeleton', 'ghoul'] as const);
      const hunch = kind === 'ghoul' ? float(rng, 20, 34) : float(rng, 2, 14);
      const headScale = kind === 'skeleton' ? float(rng, 0.94, 1.02) : float(rng, 0.92, 1.08);
      const fig = humanFigure({
        pal,
        bulk: bulk * (kind === 'skeleton' ? 0.76 : 0.94),
        head: headScale,
        hair: kind === 'wraith' ? 'hood' : kind === 'ghoul' ? 'long' : 'none',
        face: kind === 'skeleton' ? 'skull' : kind === 'ghoul' ? 'feral' : 'hollow',
        coat: kind === 'wraith',
        armor: kind === 'skeleton' && chance(rng, 0.5),
        hunch,
        prop: chance(rng, kind === 'skeleton' ? 0.6 : 0.3) ? 'sword' : 'none',
      });
      return { fig, head: applyScale(headAnchor(hunch, headScale), scale), scale };
    }
    case 'demon': {
      const headScale = float(rng, 0.88, 1.04);
      const fig = humanFigure({
        pal,
        bulk: bulk * 1.05,
        head: headScale,
        hair: pick(rng, ['spiky', 'long', 'none'] as const),
        face: 'feral',
        ears: chance(rng, 0.5) ? 'long' : 'human',
        tail: chance(rng, 0.6),
        coat: chance(rng, 0.4),
        armor: chance(rng, 0.4 + power * 0.3),
        prop: chance(rng, 0.4) ? 'sword' : 'none',
      });
      addWings(fig, pal, 256, 250, power);
      addHorns(fig, pal, 256, HEAD_CY, HEAD_RY * headScale, power);
      return { fig, head: applyScale(headAnchor(0, headScale), scale), scale };
    }
    default: {
      // 인간형: 약한 것은 작고 머리가 크다(고블린), 강한 것은 길쭉하고 당당하다
      const squat = spec.classId ? 0 : hint.small ? 1 : Math.max(0, 0.8 - power);
      const headScale = spec.classId ? 1 : 1 + squat * 0.3;
      const fig = humanFigure({
        pal,
        bulk: bulk * (1 - squat * 0.08),
        head: headScale,
        hunch: squat * 12,
        hair: spec.hair ?? pick(rng, ['short', 'spiky', 'long', 'hood'] as const),
        face: spec.classId ? 'human' : chance(rng, 0.55) ? 'feral' : 'human',
        ears: !spec.classId && chance(rng, 0.55) ? 'long' : 'human',
        tail: !spec.classId && chance(rng, 0.3),
        coat: spec.classId ? chance(rng, 0.6) : chance(rng, 0.45),
        armor: chance(rng, 0.3 + power * 0.3),
        prop: spec.prop ?? (chance(rng, 0.5) ? 'sword' : 'none'),
      });
      if (!spec.classId && chance(rng, 0.25 + power * 0.3)) {
        addHorns(fig, pal, 256, HEAD_CY, HEAD_RY * headScale, power * 0.6);
      }
      const squatScale = spec.classId ? 1 : scale * (1 - squat * 0.12);
      return {
        fig,
        head: applyScale(headAnchor(squat * 12, headScale), squatScale),
        scale: squatScale,
      };
    }
  }
}

// ---------------------------------------------------------------------------

const ANIM = `
.bob{animation:breathe 3.8s ease-in-out infinite;transform-origin:256px 640px}
.drift{animation:drift 5.4s ease-in-out infinite;transform-origin:256px 340px}
@keyframes breathe{0%,100%{transform:translateY(0) scaleY(1)}50%{transform:translateY(-6px) scaleY(1.012)}}
@keyframes drift{0%,100%{transform:translateY(-9px) rotate(-.5deg)}50%{transform:translateY(11px) rotate(.5deg)}}
@media (prefers-reduced-motion:reduce){.bob,.drift{animation:none}}
`;

export function battlerSvg(spec: CreatureSpec): string {
  const rng = createRng(`art2:${spec.id}:battler`);
  const built = buildCreature(spec, rng);
  const { defs, body } = buildFigure(built.fig, 'b');
  const power = RANK_POWER[spec.rank];
  const glowHue = spec.classId ? 210 : 280;
  // 상위 등급만 뒤에 옅은 후광을 깐다. 전부 깔면 지저분해진다.
  const halo =
    power >= 0.6
      ? `<ellipse cx="256" cy="330" rx="210" ry="270" fill="url(#halo)"/>`
      : '';
  const haloDef =
    power >= 0.6
      ? `<radialGradient id="halo" cx=".5" cy=".5" r=".5"><stop offset=".55" stop-color="${hsl(glowHue, 80, 60, 0)}"/><stop offset="1" stop-color="${hsl(glowHue, 80, 60, 0.001)}"/></radialGradient>`
      : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(spec.name)}">
<title>${esc(spec.name)}</title>
<defs>
${haloDef}
${defs}
</defs>
<style>${ANIM}</style>
${halo}
<g class="${built.floats ? 'drift' : 'bob'}">
<g transform="translate(${n(FOOT.x)} ${n(FOOT.y)}) scale(${n(built.scale ?? 1)}) translate(${n(-FOOT.x)} ${n(-FOOT.y)})">
${body}
</g>
</g>
</svg>
`;
}

export function portraitSvg(spec: CreatureSpec): string {
  const rng = createRng(`art2:${spec.id}:battler`); // 입상과 같은 개체를 그린다
  const built = buildCreature(spec, rng);
  const { defs, body } = buildFigure(built.fig, 'p');
  const pal = paletteOf(spec, createRng(`art2:${spec.id}:battler`));
  const S = 512;
  const head = built.head;
  // 가슴 위까지 담기게 머리 반지름 기준으로 배율을 잡는다
  const zoom = Math.max(1, Math.min(2, 82 / Math.max(30, head.r)));
  const tx = S / 2 - head.x * zoom;
  const ty = S * 0.42 - head.y * zoom;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}" width="${S}" height="${S}" role="img" aria-label="${esc(spec.name)}">
<title>${esc(spec.name)}</title>
<defs>
<linearGradient id="pbg" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="${pal.accent}" stop-opacity=".28"/>
<stop offset="1" stop-color="hsl(224 24% 9%)"/>
</linearGradient>
<clipPath id="pclip"><rect x="0" y="0" width="${S}" height="${S}" rx="16"/></clipPath>
${defs}
</defs>
<rect width="${S}" height="${S}" rx="16" fill="url(#pbg)"/>
<g clip-path="url(#pclip)"><g transform="translate(${n(tx)} ${n(ty)}) scale(${n(zoom)})">
<g transform="translate(${n(FOOT.x)} ${n(FOOT.y)}) scale(${n(built.scale ?? 1)}) translate(${n(-FOOT.x)} ${n(-FOOT.y)})">
${body}
</g>
</g></g>
<rect x="1.5" y="1.5" width="${S - 3}" height="${S - 3}" rx="16" fill="none" stroke="${pal.accent}" stroke-opacity=".45" stroke-width="3"/>
</svg>
`;
}

export { CHIN, HEAD_RX, int };
