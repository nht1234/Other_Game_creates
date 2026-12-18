/**
 * 만화 작화의 인체.
 *
 * 애니 비율(약 5.5등신)로 머리·몸통·팔다리를 세우고, 얼굴과 머리카락을 얹는다.
 * 팔다리는 사각형이 아니라 굵기가 변하는 `tube` 로 그린다. 그래야 손으로
 * 그린 선처럼 보인다.
 *
 * 좌표는 512×683 입상 기준이다. 초상화는 이 그림을 확대해서 쓴다.
 */

import type { Cel, Figure, Mark, Part, Stroke } from './ink.ts';
import { emptyFigure } from './ink.ts';
import { closedCurve, lock, n, openCurve, oval, poly, pt, tube } from './shapes.ts';

export const CX = 256;
export const HEAD_CY = 98;
export const HEAD_RX = 45;
export const HEAD_RY = 50;
export const CHIN = HEAD_CY + HEAD_RY * 1.14;
export const SHOULDER_Y = 188;
export const CHEST_Y = 242;
export const WAIST_Y = 300;
export const HIP_Y = 342;
export const KNEE_Y = 472;
export const ANKLE_Y = 606;
export const FOOT_Y = 638;

export interface FigurePalette {
  skin: Cel;
  hair: Cel;
  cloth: Cel;
  trim: Cel;
  /** 눈동자 */
  eye: string;
  /** 가장 밝은 빛 — 무기의 마력, 코어 */
  hot: string;
  accent: string;
  /** 모든 윤곽선의 기본색 */
  line: string;
}

export type HairStyle = 'short' | 'long' | 'spiky' | 'hood' | 'none';
export type FaceKind = 'human' | 'feral' | 'hollow' | 'skull' | 'none';
export type Prop = 'sword' | 'staff' | 'shield' | 'dagger' | 'orb' | 'bow' | 'none';

export interface HumanOpts {
  pal: FigurePalette;
  /** 덩치 0.85 ~ 1.3 */
  bulk?: number;
  /** 키 보정 0.92 ~ 1.08 */
  tall?: number;
  hair?: HairStyle;
  face?: FaceKind;
  prop?: Prop;
  /** 긴 외투 */
  coat?: boolean;
  /** 어깨·가슴 갑옷 */
  armor?: boolean;
  /** 앞으로 굽음 */
  hunch?: number;
  /** 머리 크기 배율. 1보다 크면 어려 보이고, 고블린처럼 읽힌다 */
  head?: number;
  /** 뾰족 귀 — 고블린·엘프·악마 */
  ears?: 'human' | 'long';
  /** 꼬리 */
  tail?: boolean;
}

/** 애니 두상 — 머리는 둥글고 턱은 좁다 */
export function headPath(cx: number, cy: number, rx: number, ry: number): string {
  const top = cy - ry;
  const chin = cy + ry * 1.14;
  return [
    `M${n(cx - rx)} ${n(cy - ry * 0.12)}`,
    `C${n(cx - rx)} ${n(cy - ry * 0.84)} ${n(cx - rx * 0.6)} ${n(top)} ${n(cx)} ${n(top)}`,
    `C${n(cx + rx * 0.6)} ${n(top)} ${n(cx + rx)} ${n(cy - ry * 0.84)} ${n(cx + rx)} ${n(cy - ry * 0.12)}`,
    `C${n(cx + rx)} ${n(cy + ry * 0.4)} ${n(cx + rx * 0.76)} ${n(cy + ry * 0.82)} ${n(cx + rx * 0.33)} ${n(chin - ry * 0.2)}`,
    `C${n(cx + rx * 0.16)} ${n(chin)} ${n(cx - rx * 0.16)} ${n(chin)} ${n(cx - rx * 0.33)} ${n(chin - ry * 0.2)}`,
    `C${n(cx - rx * 0.76)} ${n(cy + ry * 0.82)} ${n(cx - rx)} ${n(cy + ry * 0.4)} ${n(cx - rx)} ${n(cy - ry * 0.12)}`,
    'Z',
  ].join('');
}

/** 눈 한 짝. 만화 눈은 속눈썹이 굵고, 홍채에 하이라이트가 두 개 있다. */
function eye(
  ex: number,
  ey: number,
  rx: number,
  ry: number,
  pal: FigurePalette,
  marks: Mark[],
): void {
  marks.push({ d: oval(ex, ey, rx, ry), fill: '#f6f7fb' });
  marks.push({ d: oval(ex, ey + ry * 0.08, rx * 0.74, ry * 0.84), fill: pal.eye });
  marks.push({ d: oval(ex, ey + ry * 0.12, rx * 0.34, ry * 0.5), fill: pal.line });
  // 위 속눈썹 — 이 굵은 초승달 하나가 만화 눈을 만든다
  marks.push({
    d: [
      `M${n(ex - rx * 1.08)} ${n(ey - ry * 0.4)}`,
      `C${n(ex - rx * 0.72)} ${n(ey - ry * 1.42)} ${n(ex + rx * 0.72)} ${n(ey - ry * 1.42)} ${n(ex + rx * 1.06)} ${n(ey - ry * 0.46)}`,
      `C${n(ex + rx * 0.72)} ${n(ey - ry * 0.98)} ${n(ex - rx * 0.72)} ${n(ey - ry * 0.98)} ${n(ex - rx * 1.08)} ${n(ey - ry * 0.4)}`,
      'Z',
    ].join(''),
    fill: pal.line,
  });
  marks.push({ d: oval(ex - rx * 0.36, ey - ry * 0.34, rx * 0.26, ry * 0.22), fill: '#ffffff' });
  marks.push({ d: oval(ex + rx * 0.3, ey + ry * 0.42, rx * 0.14, ry * 0.12), fill: '#ffffff', opacity: 0.75 });
}

/** 짐승·악마의 눈 — 흰자 없이 빛나는 아몬드 */
function feralEye(ex: number, ey: number, rx: number, ry: number, pal: FigurePalette, marks: Mark[]): void {
  marks.push({
    d: [
      `M${n(ex - rx)} ${n(ey)}`,
      `Q${n(ex)} ${n(ey - ry * 1.25)} ${n(ex + rx)} ${n(ey - ry * 0.2)}`,
      `Q${n(ex)} ${n(ey + ry * 0.95)} ${n(ex - rx)} ${n(ey)}`,
      'Z',
    ].join(''),
    fill: pal.hot,
    line: pal.line,
    w: 2.4,
  });
  marks.push({ d: oval(ex + rx * 0.05, ey - ry * 0.1, rx * 0.2, ry * 0.62), fill: pal.line });
}

export function faceMarks(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  pal: FigurePalette,
  kind: FaceKind,
): { marks: Mark[]; strokes: Stroke[] } {
  const marks: Mark[] = [];
  const strokes: Stroke[] = [];
  if (kind === 'none') return { marks, strokes };

  const ey = cy + ry * 0.32;
  const dx = rx * 0.42;
  const erx = rx * 0.26;
  const ery = rx * 0.3;

  if (kind === 'human') {
    eye(cx - dx, ey, erx, ery, pal, marks);
    eye(cx + dx, ey, erx, ery, pal, marks);
    for (const dir of [-1, 1]) {
      marks.push({
        d: lock(
          pt(cx + dir * (dx + erx * 0.9), ey - ery * 1.75),
          pt(cx + dir * (dx - erx * 0.8), ey - ery * 2.05),
          3.2,
          dir * 2,
        ),
        fill: pal.hair.shade,
      });
    }
    strokes.push({
      d: `M${n(cx + 4)} ${n(cy + ry * 0.58)}q-5 5 -9 5`,
      color: pal.skin.shade,
      w: 2.4,
    });
    strokes.push({
      d: `M${n(cx - 8)} ${n(cy + ry * 0.84)}q8 7 16 0`,
      color: pal.line,
      w: 2.6,
    });
  } else if (kind === 'feral') {
    feralEye(cx - dx, ey, erx * 1.1, ery, pal, marks);
    feralEye(cx + dx, ey, erx * 1.1, ery, pal, marks);
    // 송곳니
    marks.push({
      d: poly([
        pt(cx - 11, cy + ry * 0.76),
        pt(cx - 6, cy + ry * 0.98),
        pt(cx - 2, cy + ry * 0.76),
      ]),
      fill: '#f2f4f8',
    });
    marks.push({
      d: poly([pt(cx + 3, cy + ry * 0.76), pt(cx + 7, cy + ry * 0.96), pt(cx + 12, cy + ry * 0.76)]),
      fill: '#f2f4f8',
    });
    strokes.push({ d: `M${n(cx - 15)} ${n(cy + ry * 0.74)}h30`, color: pal.line, w: 3 });
  } else if (kind === 'skull') {
    // 해골 — 눈구멍이 깊고, 코가 없고, 이가 전부 드러난다
    for (const dir of [-1, 1]) {
      marks.push({
        d: [
          `M${n(cx + dir * dx - erx * 1.1)} ${n(ey - ery * 0.5)}`,
          `Q${n(cx + dir * dx)} ${n(ey - ery * 1.3)} ${n(cx + dir * dx + erx * 1.1)} ${n(ey - ery * 0.4)}`,
          `Q${n(cx + dir * dx + erx * 0.5)} ${n(ey + ery * 1.2)} ${n(cx + dir * dx - erx * 0.6)} ${n(ey + ery * 0.9)}`,
          'Z',
        ].join(''),
        fill: pal.line,
      });
      marks.push({ d: oval(cx + dir * dx, ey - ery * 0.1, erx * 0.34, ery * 0.34), fill: pal.hot });
    }
    marks.push({
      d: poly([pt(cx, cy + ry * 0.42), pt(cx + erx * 0.5, cy + ry * 0.74), pt(cx - erx * 0.5, cy + ry * 0.74)]),
      fill: pal.line,
    });
    // 이
    for (let i = -2; i <= 2; i += 1) {
      marks.push({
        d: poly([
          pt(cx + i * 7 - 2.6, cy + ry * 0.8),
          pt(cx + i * 7 + 2.6, cy + ry * 0.8),
          pt(cx + i * 7 + 2.6, cy + ry * 0.98),
          pt(cx + i * 7 - 2.6, cy + ry * 0.98),
        ]),
        fill: '#e9edf2',
        line: pal.line,
        w: 1.6,
      });
    }
  } else {
    // 텅 빈 눈구멍에 빛만 남은 것
    for (const dir of [-1, 1]) {
      marks.push({ d: oval(cx + dir * dx, ey, erx, ery * 1.1), fill: pal.line });
      marks.push({ d: oval(cx + dir * dx, ey, erx * 0.42, ery * 0.44), fill: pal.hot });
    }
  }
  return { marks, strokes };
}

/**
 * 머리카락.
 *
 * 핵심은 **두개골을 덮는 것**이다. 앞머리 다발만 얹으면 대머리에 판자를
 * 붙인 것처럼 보인다. 그래서 세 겹으로 간다.
 *   뒤 덩어리 → 머리를 덮는 캡 → 캡에서 흘러내리는 앞머리 다발
 */
function hairCap(cx: number, cy: number, rx: number, ry: number): string {
  const L = cx - rx * 1.06;
  const R = cx + rx * 1.06;
  const top = cy - ry * 1.12;
  return [
    `M${n(L)} ${n(cy + ry * 0.02)}`,
    `C${n(L - rx * 0.04)} ${n(cy - ry * 0.82)} ${n(cx - rx * 0.6)} ${n(top)} ${n(cx)} ${n(top)}`,
    `C${n(cx + rx * 0.6)} ${n(top)} ${n(R + rx * 0.04)} ${n(cy - ry * 0.82)} ${n(R)} ${n(cy + ry * 0.02)}`,
    // 머리선 — 가운데가 살짝 내려온다
    `C${n(cx + rx * 0.52)} ${n(cy - ry * 0.34)} ${n(cx - rx * 0.52)} ${n(cy - ry * 0.34)} ${n(L)} ${n(cy + ry * 0.02)}`,
    'Z',
  ].join('');
}

function hairParts(
  style: HairStyle,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  pal: FigurePalette,
): { back: Part[]; front: Part[]; strokes: Stroke[] } {
  const back: Part[] = [];
  const front: Part[] = [];
  const strokes: Stroke[] = [];
  if (style === 'none') return { back, front, strokes };

  if (style === 'hood') {
    // 후드는 머리카락 대신 천이 두개골을 덮는다
    back.push({
      d: closedCurve([
        pt(cx - rx * 1.46, cy + ry * 1.5),
        pt(cx - rx * 1.44, cy - ry * 0.5),
        pt(cx - rx * 0.86, cy - ry * 1.32),
        pt(cx, cy - ry * 1.48),
        pt(cx + rx * 0.86, cy - ry * 1.32),
        pt(cx + rx * 1.44, cy - ry * 0.5),
        pt(cx + rx * 1.46, cy + ry * 1.5),
        pt(cx + rx * 0.9, cy + ry * 1.1),
        pt(cx, cy + ry * 0.8),
        pt(cx - rx * 0.9, cy + ry * 1.1),
      ]),
      cel: pal.cloth,
      w: 4.6,
    });
    // 얼굴에 지는 후드 그늘
    front.push({
      d: [
        `M${n(cx - rx * 1.18)} ${n(cy - ry * 0.05)}`,
        `C${n(cx - rx * 1.22)} ${n(cy - ry * 0.9)} ${n(cx - rx * 0.66)} ${n(cy - ry * 1.26)} ${n(cx)} ${n(cy - ry * 1.26)}`,
        `C${n(cx + rx * 0.66)} ${n(cy - ry * 1.26)} ${n(cx + rx * 1.22)} ${n(cy - ry * 0.9)} ${n(cx + rx * 1.18)} ${n(cy - ry * 0.05)}`,
        `C${n(cx + rx * 0.56)} ${n(cy - ry * 0.3)} ${n(cx - rx * 0.56)} ${n(cy - ry * 0.3)} ${n(cx - rx * 1.14)} ${n(cy - ry * 0.05)}`,
        'Z',
      ].join(''),
      cel: pal.cloth,
      w: 4.2,
    });
    return { back, front, strokes };
  }

  // 1) 뒤 덩어리 — 긴머리는 어깨 아래까지
  const drop = style === 'long' ? ry * 2.8 : ry * 0.95;
  back.push({
    d: closedCurve([
      pt(cx - rx * 1.2, cy + drop * 0.55),
      pt(cx - rx * 1.24, cy - ry * 0.52),
      pt(cx - rx * 0.62, cy - ry * 1.34),
      pt(cx + rx * 0.62, cy - ry * 1.34),
      pt(cx + rx * 1.24, cy - ry * 0.52),
      pt(cx + rx * 1.2, cy + drop * 0.55),
      pt(cx + rx * 0.76, cy + drop * 0.34),
      pt(cx, cy + ry * 0.3),
      pt(cx - rx * 0.76, cy + drop * 0.34),
    ]),
    cel: pal.hair,
    w: 4.2,
  });

  // 2) 두개골을 덮는 캡
  front.push({ d: hairCap(cx, cy, rx, ry), cel: pal.hair, w: 4 });

  // 3) 캡에서 흘러내리는 앞머리 다발
  const tips = style === 'spiky' ? 6 : 4;
  for (let i = 0; i < tips; i += 1) {
    const t = (i + 0.5) / tips;
    const rootX = cx + (t - 0.5) * rx * 1.84;
    const away = t - 0.5;
    const tipX = rootX + away * rx * (style === 'spiky' ? 1.5 : 0.9);
    const tipY = cy + ry * (style === 'spiky' ? 0.08 : 0.3) - Math.abs(away) * ry * 0.44;
    front.push({
      d: lock(pt(rootX, cy - ry * 0.55), pt(tipX, tipY), rx * 0.25, away * 14),
      cel: pal.hair,
      w: 3.4,
    });
  }

  // 4) 옆머리 — 얼굴 윤곽을 따라 내려온다
  for (const dir of [-1, 1]) {
    front.push({
      d: lock(
        pt(cx + dir * rx * 0.98, cy - ry * 0.62),
        pt(cx + dir * rx * 1.1, cy + ry * (style === 'long' ? 2.1 : 1.05)),
        rx * 0.2,
        dir * 9,
      ),
      cel: pal.hair,
      w: 3.4,
    });
  }

  // 머리카락 결
  strokes.push({
    d: openCurve([
      pt(cx - rx * 0.56, cy - ry * 0.95),
      pt(cx - rx * 0.1, cy - ry * 1.12),
      pt(cx + rx * 0.5, cy - ry * 0.92),
    ]),
    color: pal.hair.line,
    w: 2.4,
    opacity: 0.55,
  });
  return { back, front, strokes };
}

function hand(x: number, y: number, r: number): string {
  return oval(x, y, r, r * 1.15);
}

function shoe(x: number, y: number, dir: number, bulk: number): string {
  const w = 17 * bulk;
  return poly([
    pt(x - w, y - 26),
    pt(x + w, y - 26),
    pt(x + w + dir * w * 0.9, y + 2),
    pt(x + w + dir * w * 0.9, y + 14),
    pt(x - w - dir * w * 0.2, y + 14),
  ]);
}

/** 무기 — 들고 있는 손 위치를 받아서 그린다 */
function propParts(prop: Prop, hx: number, hy: number, pal: FigurePalette): { parts: Part[]; marks: Mark[] } {
  const parts: Part[] = [];
  const marks: Mark[] = [];
  if (prop === 'none') return { parts, marks };

  if (prop === 'sword') {
    // 자루가 손 한가운데를 지나가게 둔다
    parts.push({ d: tube([pt(hx + 2, hy + 22), pt(hx + 6, hy - 18)], [7, 7]), cel: pal.cloth, w: 3, flat: true });
    parts.push({
      d: poly([pt(hx - 20, hy - 20), pt(hx + 30, hy - 20), pt(hx + 28, hy - 34), pt(hx - 18, hy - 34)]),
      cel: pal.trim,
      w: 3.2,
    });
    parts.push({
      d: poly([
        pt(hx - 11, hy - 36),
        pt(hx + 23, hy - 36),
        pt(hx + 20, hy - 212),
        pt(hx + 6, hy - 244),
        pt(hx - 8, hy - 212),
      ]),
      cel: pal.trim,
      w: 3.6,
    });
    marks.push({
      d: poly([pt(hx + 3, hy - 42), pt(hx + 10, hy - 42), pt(hx + 9, hy - 212), pt(hx + 6, hy - 230), pt(hx + 4, hy - 212)]),
      fill: pal.hot,
      opacity: 0.85,
    });
  } else if (prop === 'staff') {
    parts.push({ d: tube([pt(hx + 2, hy + 48), pt(hx + 12, hy - 250)], [7, 6]), cel: pal.trim, w: 3.4 });
    parts.push({ d: oval(hx + 13, hy - 272, 22, 22), cel: pal.cloth, w: 3.6 });
    marks.push({ d: oval(hx + 13, hy - 272, 13, 13), fill: pal.hot });
    marks.push({ d: oval(hx + 8, hy - 278, 5, 4), fill: '#ffffff', opacity: 0.85 });
  } else if (prop === 'shield') {
    parts.push({
      d: closedCurve([
        pt(hx - 6, hy - 92),
        pt(hx + 64, hy - 70),
        pt(hx + 70, hy + 24),
        pt(hx + 30, hy + 96),
        pt(hx - 10, hy + 26),
      ]),
      cel: pal.trim,
      w: 4.4,
    });
    marks.push({
      d: poly([pt(hx + 26, hy - 56), pt(hx + 36, hy - 56), pt(hx + 36, hy + 56), pt(hx + 26, hy + 56)]),
      fill: pal.accent,
      opacity: 0.85,
    });
    marks.push({ d: oval(hx + 31, hy - 10, 16, 16), fill: pal.hot, opacity: 0.9 });
  } else if (prop === 'dagger') {
    parts.push({ d: tube([pt(hx - 1, hy + 20), pt(hx - 8, hy - 6)], [5, 5]), cel: pal.trim, w: 3, flat: true });
    parts.push({
      d: poly([pt(hx - 14, hy - 8), pt(hx - 1, hy - 10), pt(hx - 24, hy - 92), pt(hx - 30, hy - 60)]),
      cel: pal.cloth,
      w: 3.2,
    });
    marks.push({ d: poly([pt(hx - 11, hy - 14), pt(hx - 5, hy - 15), pt(hx - 24, hy - 86)]), fill: pal.hot, opacity: 0.85 });
  } else if (prop === 'orb') {
    parts.push({ d: oval(hx + 4, hy - 16, 26, 26), cel: pal.cloth, w: 3.6 });
    marks.push({ d: oval(hx + 4, hy - 16, 17, 17), fill: pal.hot });
    marks.push({ d: oval(hx - 3, hy - 24, 6, 5), fill: '#ffffff', opacity: 0.9 });
  } else if (prop === 'bow') {
    parts.push({
      d: tube(
        [pt(hx + 10, hy - 150), pt(hx - 20, hy - 40), pt(hx - 20, hy + 40), pt(hx + 10, hy + 150)],
        [5, 8, 8, 5],
      ),
      cel: pal.trim,
      w: 3,
    });
    marks.push({ d: `M${n(hx + 10)} ${n(hy - 150)}L${n(hx + 10)} ${n(hy + 150)}`, fill: 'none', line: pal.line, w: 2 });
  }
  return { parts, marks };
}

/**
 * 사람 형태 하나.
 * 몬스터 중 인간형·언데드·악마도 이걸 바탕으로 뿔이나 날개를 덧붙인다.
 */
export function humanFigure(o: HumanOpts): Figure {
  const pal = o.pal;
  const bulk = o.bulk ?? 1;
  const tall = o.tall ?? 1;
  const hunch = o.hunch ?? 0;
  const fig = emptyFigure();

  const sh = SHOULDER_Y + hunch * 0.5;
  const sw = 86 * bulk;
  const hipY = HIP_Y * tall;
  const kneeY = KNEE_Y * tall;
  const ankleY = Math.min(ANKLE_Y, ANKLE_Y * tall);
  const hs = o.head ?? 1;
  const hrx = HEAD_RX * hs;
  const hry = HEAD_RY * hs;
  const headCx = CX - hunch * 0.8;
  const headCy = HEAD_CY + hry * 1.14 - HEAD_RY * 1.14 + hunch * 0.6;
  const chinY = headCy + hry * 1.14;

  // 다리
  for (const dir of [-1, 1]) {
    fig.parts.push({
      d: tube(
        [
          pt(CX + dir * sw * 0.42, hipY - 10),
          pt(CX + dir * sw * 0.46, (hipY + kneeY) / 2),
          pt(CX + dir * sw * 0.5, kneeY),
          pt(CX + dir * sw * 0.52, ankleY),
        ],
        [29 * bulk, 23 * bulk, 18 * bulk, 12 * bulk],
      ),
      cel: pal.cloth,
      w: 4,
    });
    fig.parts.push({ d: shoe(CX + dir * sw * 0.52, FOOT_Y - 8, dir, bulk), cel: pal.cloth, w: 4 });
    fig.marks.push({
      d: poly([
        pt(CX + dir * sw * 0.52 - 17 * bulk - dir * 3.4 * bulk, FOOT_Y + 1),
        pt(CX + dir * sw * 0.52 + 17 * bulk + dir * 15.3 * bulk, FOOT_Y + 1),
        pt(CX + dir * sw * 0.52 + 17 * bulk + dir * 15.3 * bulk, FOOT_Y + 6),
        pt(CX + dir * sw * 0.52 - 17 * bulk - dir * 3.4 * bulk, FOOT_Y + 6),
      ]),
      fill: pal.trim.base,
      line: pal.line,
      w: 2,
    });
  }

  // 몸통
  fig.parts.push({
    d: closedCurve([
      pt(CX - sw, sh + 4),
      pt(CX - sw * 0.96, CHEST_Y),
      pt(CX - sw * 0.6, WAIST_Y),
      pt(CX - sw * 0.82, hipY),
      pt(CX - sw * 0.64, hipY + 26),
      pt(CX + sw * 0.64, hipY + 26),
      pt(CX + sw * 0.82, hipY),
      pt(CX + sw * 0.6, WAIST_Y),
      pt(CX + sw * 0.96, CHEST_Y),
      pt(CX + sw, sh + 4),
      pt(CX, sh - 16),
    ]),
    cel: pal.cloth,
    w: 4.4,
  });

  // 목 — 턱 밑에서 어깨로 벌어진다
  fig.parts.push({
    d: poly([
      pt(headCx - 13 * bulk, chinY - 14),
      pt(headCx + 13 * bulk, chinY - 14),
      pt(CX + 17 * bulk, sh - 2),
      pt(CX - 17 * bulk, sh - 2),
    ]),
    cel: pal.skin,
    w: 3.6,
  });

  // 팔 — 왼팔은 내리고 오른팔은 무기를 든다
  const leftHand = pt(CX - sw - 34, WAIST_Y + 76);
  fig.parts.push({
    d: tube(
      [pt(CX - sw * 0.9, sh + 10), pt(CX - sw - 26, CHEST_Y + 46), pt(leftHand.x, leftHand.y - 14)],
      [22 * bulk, 17 * bulk, 12 * bulk],
    ),
    cel: pal.cloth,
    w: 4,
  });
  fig.parts.push({ d: hand(leftHand.x, leftHand.y, 13 * bulk), cel: pal.skin, w: 3.4 });

  const rightHand = pt(CX + sw + 34, WAIST_Y + 52);
  fig.parts.push({
    d: tube(
      [pt(CX + sw * 0.9, sh + 10), pt(CX + sw + 30, CHEST_Y + 40), pt(rightHand.x, rightHand.y - 12)],
      [22 * bulk, 17 * bulk, 12 * bulk],
    ),
    cel: pal.cloth,
    w: 4,
  });

  // 어깨 갑옷
  if (o.armor) {
    for (const dir of [-1, 1]) {
      fig.parts.push({
        d: closedCurve([
          pt(CX + dir * sw * 1.3, sh + 30),
          pt(CX + dir * sw * 1.12, sh - 16),
          pt(CX + dir * sw * 0.5, sh - 26),
          pt(CX + dir * sw * 0.45, sh + 16),
        ]),
        cel: pal.trim,
        w: 4.2,
      });
    }
    fig.strokes.push({
      d: openCurve([pt(CX - sw * 0.5, CHEST_Y - 6), pt(CX, CHEST_Y + 10), pt(CX + sw * 0.5, CHEST_Y - 6)]),
      color: pal.cloth.line,
      w: 2.6,
    });
  }

  // 외투 — 허리 아래로 퍼진다
  if (o.coat) {
    const hem = hipY + 190;
    const flare = sw * 1.5;
    fig.back.push({
      d: closedCurve([
        pt(CX - sw * 0.92, sh + 18),
        pt(CX - sw * 0.7, WAIST_Y),
        pt(CX - flare, hem - 30),
        pt(CX - flare * 0.78, hem + 16),
        pt(CX - sw * 0.3, hem - 40),
        pt(CX, hem + 6),
        pt(CX + sw * 0.3, hem - 40),
        pt(CX + flare * 0.78, hem + 16),
        pt(CX + flare, hem - 30),
        pt(CX + sw * 0.7, WAIST_Y),
        pt(CX + sw * 0.92, sh + 18),
      ]),
      cel: pal.cloth,
      w: 4.4,
    });
    fig.strokes.push({
      d: openCurve([pt(CX - sw * 0.36, WAIST_Y + 30), pt(CX - sw * 0.5, hem - 40)]),
      color: pal.cloth.line,
      w: 2.4,
      opacity: 0.75,
    });
    fig.strokes.push({
      d: openCurve([pt(CX + sw * 0.36, WAIST_Y + 30), pt(CX + sw * 0.52, hem - 40)]),
      color: pal.cloth.line,
      w: 2.4,
      opacity: 0.75,
    });
  }

  // 깃 — 목 아래 V자. 이것 하나로 맨몸이 아니라 '옷을 입은' 것으로 읽힌다
  fig.front.push({
    d: poly([
      pt(CX - 30 * bulk, sh - 6),
      pt(CX - 13 * bulk, sh - 10),
      pt(CX, sh + 34),
      pt(CX + 13 * bulk, sh - 10),
      pt(CX + 30 * bulk, sh - 6),
      pt(CX + 21 * bulk, sh + 20),
      pt(CX, sh + 52),
      pt(CX - 21 * bulk, sh + 20),
    ]),
    cel: pal.trim,
    w: 3.4,
  });
  fig.strokes.push({
    d: openCurve([pt(CX, sh + 52), pt(CX + 2, WAIST_Y)]),
    color: pal.cloth.line,
    w: 2.6,
    opacity: 0.8,
  });
  // 어깨 솔기
  for (const dir of [-1, 1]) {
    fig.strokes.push({
      d: openCurve([
        pt(CX + dir * sw * 0.52, sh - 6),
        pt(CX + dir * sw * 0.8, sh + 24),
        pt(CX + dir * sw * 0.9, sh + 58),
      ]),
      color: pal.cloth.line,
      w: 2.4,
      opacity: 0.7,
    });
  }

  // 허리띠
  fig.parts.push({
    d: poly([
      pt(CX - sw * 0.68, WAIST_Y + 6),
      pt(CX + sw * 0.68, WAIST_Y + 6),
      pt(CX + sw * 0.72, WAIST_Y + 26),
      pt(CX - sw * 0.72, WAIST_Y + 26),
    ]),
    cel: pal.trim,
    w: 3.4,
  });
  fig.marks.push({
    d: poly([
      pt(CX - 11, WAIST_Y + 7),
      pt(CX + 11, WAIST_Y + 7),
      pt(CX + 11, WAIST_Y + 25),
      pt(CX - 11, WAIST_Y + 25),
    ]),
    fill: pal.accent,
    line: pal.line,
    w: 2.4,
  });

  // 머리
  fig.parts.push({ d: headPath(headCx, headCy, hrx, hry), cel: pal.skin, w: 4.2 });
  for (const dir of [-1, 1]) {
    if (o.ears === 'long') {
      // 뾰족 귀는 뒤로 길게 뻗는다
      fig.back.push({
        d: lock(
          pt(headCx + dir * hrx * 0.86, headCy + hry * 0.24),
          pt(headCx + dir * hrx * 1.9, headCy - hry * 0.52),
          hry * 0.17,
          dir * -8,
        ),
        cel: pal.skin,
        w: 3.4,
      });
    } else {
      fig.parts.push({
        d: oval(headCx + dir * hrx * 0.93, headCy + hry * 0.22, 5, 9),
        cel: pal.skin,
        w: 3,
        flat: true,
      });
    }
  }

  // 꼬리
  if (o.tail) {
    fig.back.push({
      d: tube(
        [pt(CX + sw * 0.5, hipY + 10), pt(CX + sw * 1.5, hipY + 70), pt(CX + sw * 1.9, hipY - 40)],
        [15 * bulk, 10 * bulk, 3],
      ),
      cel: pal.skin,
      w: 3.6,
    });
  }

  const hairKind = o.hair ?? 'short';
  const h = hairParts(hairKind, headCx, headCy, hrx, hry, pal);
  fig.back.push(...h.back);
  fig.front.push(...h.front);
  fig.strokes.push(...h.strokes);

  const f = faceMarks(headCx, headCy, hrx, hry, pal, o.face ?? 'human');
  fig.marks.push(...f.marks);
  fig.strokes.push(...f.strokes);

  const prop = propParts(o.prop ?? 'none', rightHand.x, rightHand.y, pal);
  fig.front.push(...prop.parts);
  fig.front.push({ d: hand(rightHand.x, rightHand.y, 13 * bulk), cel: pal.skin, w: 3.4 });
  fig.marks.push(...prop.marks);

  return fig;
}

/** 이 그림의 머리 위치 — 초상화가 어디를 확대할지 정할 때 쓴다 */
export function headAnchor(hunch = 0, head = 1): { x: number; y: number; r: number } {
  const hry = HEAD_RY * head;
  return { x: CX - hunch * 0.8, y: HEAD_CY + hry * 1.14 - HEAD_RY * 1.14 + hunch * 0.6, r: hry };
}
