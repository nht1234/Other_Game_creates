/**
 * 라이트노벨 삽화 렌더러.
 *
 * 앞선 버전은 2도 셀 음영이었다. 그래서 "색깔만 입혀놓은 느낌"이 났다.
 * 라노벨 삽화를 만드는 건 네 가지다.
 *
 *   1. **3도 음영** — 기본 / 그늘 / 더 깊은 그늘. 두 단만 쓰면 색종이가 된다.
 *      그늘 안쪽에 한 단 더 어두운 면이 있어야 덩어리에 두께가 생긴다.
 *   2. **림 라이트** — 빛 반대편 윤곽에 밝은 테가 돈다. 삽화를 배경에서
 *      떼어내는 건 이 한 줄이다.
 *   3. **면 안의 그라데이션** — 기본색 면도 완전히 평평하지 않다. 위가 살짝
 *      밝고 아래로 가라앉는다.
 *   4. **잉크 선** — 모든 덩어리에 윤곽선. 이건 만화와 같다.
 *
 * 음영은 파트마다 clipPath를 하나씩 두고, 같은 모양을 좌상단으로 밀어
 * 덮는 방식으로 만든다. 빛은 언제나 왼쪽 위에서 온다.
 */

/** 한 덩어리의 색 여섯 벌 */
export interface Cel {
  /** 밝은 면 위쪽 */
  lit: string;
  base: string;
  shade: string;
  /** 그늘 속 한 단 더 — 접힌 안쪽, 가려진 곳 */
  deep: string;
  line: string;
  /** 빛 반대편 윤곽에 도는 밝은 테 */
  rim: string;
}

export function hsl(h: number, s: number, l: number, a = 1): string {
  const hue = ((h % 360) + 360) % 360;
  const sat = Math.max(0, Math.min(100, s));
  const lum = Math.max(0, Math.min(100, l));
  if (a >= 1) return `hsl(${Math.round(hue)} ${Math.round(sat)}% ${Math.round(lum)}%)`;
  return `hsl(${Math.round(hue)} ${Math.round(sat)}% ${Math.round(lum)}% / ${a})`;
}

/**
 * 색 하나에서 삽화 6색을 만든다.
 *
 * 그늘은 단순히 어둡게만 하지 않는다. 푸른 쪽으로 돌리고 채도를 올려야
 * 물감으로 칠한 그늘처럼 보인다. 반대로 밝은 면은 채도를 조금 빼야
 * 빛을 받은 것처럼 읽힌다.
 */
export function cel(h: number, s: number, l: number): Cel {
  return {
    lit: hsl(h - 5, Math.max(8, s - 8), Math.min(96, l + 10)),
    base: hsl(h, s, l),
    // 그늘은 붉은 쪽으로 조금만 돈다. 살색을 노랗게 떨어뜨리면 병든 얼굴이,
    // 너무 붉게 떨어뜨리면 화상 입은 얼굴이 된다.
    shade: hsl(h - 7, Math.min(92, s + 5), Math.max(6, l - 12)),
    deep: hsl(h - 13, Math.min(94, s + 9), Math.max(4, l - 21)),
    line: hsl(h + 4, Math.min(52, s * 0.5 + 10), Math.max(9, l * 0.2 + 5)),
    rim: hsl(h - 14, Math.min(70, s), Math.min(93, l + 34)),
  };
}

/** 선 하나 없이 평평하게 올리는 것 — 눈동자, 하이라이트, 빛 */
export interface Mark {
  d: string;
  fill: string;
  /** 위아래 그라데이션으로 채울 때 — 홍채에 쓴다 */
  grad?: { from: string; to: string };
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

/** 3도 음영이 들어가는 덩어리 */
export interface Part {
  d: string;
  cel: Cel;
  /** 윤곽선 굵기. 기본 4 */
  w?: number;
  /** 음영을 넣지 않을 때 (아주 작은 덩어리) */
  flat?: boolean;
  /** 림 라이트를 끌 때 — 안쪽에 묻히는 덩어리 */
  noRim?: boolean;
  /**
   * 음영 폭 배율. 기본 1.
   * 얼굴처럼 작고 둥근 덩어리에 기본값을 쓰면 뺨 절반이 그늘로 덮인다.
   */
  lightScale?: number;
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
/**
 * 림 라이트는 빛 반대편, 즉 오른쪽 아래 윤곽에 돈다.
 * 세게 넣으면 덩어리마다 유령 그림자가 생긴다. 윤곽을 겨우 넘는 정도로만.
 */
const RIM = { x: 3, y: 3 };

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

    // 0) 림 라이트 — 빛 반대편으로 살짝 민 밝은 실루엣. 윤곽선 바깥에 테가 남는다.
    if (!p.noRim && !p.flat) {
      body.push(
        `<use href="#${id}" fill="${p.cel.rim}" stroke="${p.cel.rim}" stroke-width="${w + 1.5}" stroke-linejoin="round" opacity=".34" transform="translate(${RIM.x} ${RIM.y})"/>`,
      );
    }

    // 1) 가장 깊은 그늘로 통째로 칠하고 윤곽선을 두른다
    body.push(
      `<use href="#${id}" fill="${p.cel.deep}" stroke="${p.cel.line}" stroke-width="${w}" stroke-linejoin="round"/>`,
    );
    if (p.flat) return;

    defs.push(`<clipPath id="${id}c"><use href="#${id}"/></clipPath>`);
    const ls = p.lightScale ?? 1;
    // 2) 그늘색을 조금 밀어 덮는다 → 어두운 쪽 가장자리에만 깊은 그늘이 남는다
    body.push(
      `<g clip-path="url(#${id}c)"><use href="#${id}" fill="${p.cel.shade}" transform="translate(${n1(LIGHT.x * 0.42 * ls)} ${n1(LIGHT.y * 0.42 * ls)})"/>`,
    );
    // 3) 기본색을 더 밀어 덮는다 → 경계가 딱 떨어지는 셀 음영
    defs.push(
      `<linearGradient id="${id}g" x1="0" y1="0" x2=".22" y2="1"><stop offset="0" stop-color="${p.cel.lit}"/><stop offset=".55" stop-color="${p.cel.base}"/><stop offset="1" stop-color="${p.cel.base}"/></linearGradient>`,
    );
    body.push(
      `<use href="#${id}" fill="url(#${id}g)" transform="translate(${n1(LIGHT.x * ls)} ${n1(LIGHT.y * ls)})"/></g>`,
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
    let fill = m.fill;
    if (m.grad) {
      const gid = `${prefix}m${seq}`;
      seq += 1;
      defs.push(
        `<linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${m.grad.from}"/><stop offset="1" stop-color="${m.grad.to}"/></linearGradient>`,
      );
      fill = `url(#${gid})`;
    }
    const attrs = [`d="${m.d}"`, `fill="${fill}"`];
    if (m.line) attrs.push(`stroke="${m.line}"`, `stroke-width="${m.w ?? 2.2}"`, 'stroke-linejoin="round"');
    if (m.opacity !== undefined) attrs.push(`opacity="${m.opacity}"`);
    body.push(`<path ${attrs.join(' ')}/>`);
  }

  return { defs: defs.join('\n'), body: body.join('\n') };
}

function n1(v: number): string {
  return (Math.round(v * 10) / 10).toString();
}
