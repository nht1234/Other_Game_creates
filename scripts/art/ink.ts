/**
 * 만화 작화 렌더러.
 *
 * 앞선 버전은 어두운 실루엣에 그라데이션을 깔았다. 그래서 "도형을 이어붙인 것"
 * 처럼 보였다. 만화 작화를 만드는 건 세 가지다.
 *
 *   1. 선 — 모든 덩어리에 잉크 윤곽선이 있다. 바깥은 굵고 안쪽은 가늘다.
 *   2. 셀 음영 — 그라데이션이 아니라 경계가 딱 떨어지는 2도 음영이다.
 *   3. 평면 채색 — 밝고 채도 있는 색을 면으로 칠한다. 검은 실루엣이 아니다.
 *
 * 음영은 파트마다 clipPath를 하나씩 두고, 같은 모양을 좌상단으로 조금 밀어
 * 기본색으로 덮는 방식으로 만든다. 빛이 왼쪽 위에서 오는 그림이 된다.
 */

/** 한 덩어리의 색 세 벌 — 기본 / 그늘 / 선 */
export interface Cel {
  base: string;
  shade: string;
  line: string;
}

export function hsl(h: number, s: number, l: number, a = 1): string {
  const hue = ((h % 360) + 360) % 360;
  const sat = Math.max(0, Math.min(100, s));
  const lum = Math.max(0, Math.min(100, l));
  if (a >= 1) return `hsl(${Math.round(hue)} ${Math.round(sat)}% ${Math.round(lum)}%)`;
  return `hsl(${Math.round(hue)} ${Math.round(sat)}% ${Math.round(lum)}% / ${a})`;
}

/**
 * 색 하나에서 셀 3색을 만든다.
 * 그늘은 단순히 어둡게만 하지 않는다. 푸른 쪽으로 돌리고 채도를 올려야
 * 물감으로 칠한 그늘처럼 보인다.
 */
export function cel(h: number, s: number, l: number): Cel {
  return {
    base: hsl(h, s, l),
    shade: hsl(h + 10, Math.min(96, s + 12), Math.max(6, l - 16)),
    line: hsl(h + 4, Math.min(52, s * 0.5 + 10), Math.max(9, l * 0.2 + 5)),
  };
}

/** 선 하나 없이 평평하게 올리는 것 — 눈동자, 하이라이트, 빛 */
export interface Mark {
  d: string;
  fill: string;
  /** 반투명하게 올릴 때 */
  opacity?: number;
  /** 이 마크에도 선을 두를지 */
  line?: string;
  w?: number;
}

/** 채우지 않고 긋기만 하는 선 — 옷 주름, 근육, 머리카락 결 */
export interface Stroke {
  d: string;
  color: string;
  w?: number;
  /** 끝을 뾰족하게 — 머리카락 결에 쓴다 */
  taper?: boolean;
  opacity?: number;
}

/** 셀 음영이 들어가는 덩어리 */
export interface Part {
  d: string;
  cel: Cel;
  /** 윤곽선 굵기. 기본 4 */
  w?: number;
  /** 음영을 넣지 않을 때 (아주 작은 덩어리) */
  flat?: boolean;
}

export interface Figure {
  /** 본체 뒤 — 뒷머리, 날개, 꼬리, 망토 */
  back: Part[];
  /** 본체 */
  parts: Part[];
  /** 본체 앞 — 앞머리, 장식, 무기 */
  front: Part[];
  /** 얼굴 등 평면 요소 */
  marks: Mark[];
  /** 선만 긋는 것 */
  strokes: Stroke[];
}

export function emptyFigure(): Figure {
  return { back: [], parts: [], front: [], marks: [], strokes: [] };
}

/** 빛이 들어오는 방향. 좌상단 고정 — 전부 같은 조명이어야 한 세계로 보인다. */
export const LIGHT = { x: -14, y: -12 };

interface Built {
  defs: string;
  body: string;
}

/**
 * Figure 를 SVG 조각으로 굽는다.
 * prefix 는 한 파일 안에서 id가 겹치지 않게 하는 접두사다.
 */
export function buildFigure(fig: Figure, prefix: string): Built {
  const defs: string[] = [];
  const body: string[] = [];
  let seq = 0;

  const drawPart = (p: Part): void => {
    const id = `${prefix}${seq}`;
    seq += 1;
    const w = p.w ?? 4;
    defs.push(`<path id="${id}" d="${p.d}"/>`);
    // 1) 그늘색으로 통째로 칠하고 윤곽선을 두른다
    body.push(
      `<use href="#${id}" fill="${p.cel.shade}" stroke="${p.cel.line}" stroke-width="${w}" stroke-linejoin="round"/>`,
    );
    if (p.flat) return;
    // 2) 같은 모양을 빛 쪽으로 밀어 기본색으로 덮는다 → 경계가 딱 떨어지는 셀 음영
    defs.push(`<clipPath id="${id}c"><use href="#${id}"/></clipPath>`);
    body.push(
      `<g clip-path="url(#${id}c)"><use href="#${id}" fill="${p.cel.base}" transform="translate(${LIGHT.x} ${LIGHT.y})"/></g>`,
    );
  };

  for (const p of fig.back) drawPart(p);
  for (const p of fig.parts) drawPart(p);

  for (const s of fig.strokes) {
    const attrs = [
      `d="${s.d}"`,
      'fill="none"',
      `stroke="${s.color}"`,
      `stroke-width="${s.w ?? 2.4}"`,
      'stroke-linecap="round"',
      'stroke-linejoin="round"',
    ];
    if (s.opacity !== undefined) attrs.push(`opacity="${s.opacity}"`);
    body.push(`<path ${attrs.join(' ')}/>`);
  }

  for (const p of fig.front) drawPart(p);

  for (const m of fig.marks) {
    const attrs = [`d="${m.d}"`, `fill="${m.fill}"`];
    if (m.line) attrs.push(`stroke="${m.line}"`, `stroke-width="${m.w ?? 2.2}"`, 'stroke-linejoin="round"');
    if (m.opacity !== undefined) attrs.push(`opacity="${m.opacity}"`);
    body.push(`<path ${attrs.join(' ')}/>`);
  }

  return { defs: defs.join('\n'), body: body.join('\n') };
}
