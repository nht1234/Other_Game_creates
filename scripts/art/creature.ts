/**
 * 몬스터 · 헌터 실루엣 생성기.
 *
 * 한 장씩 손으로 그리는 대신, 계열마다 "뼈대"를 하나씩 정의하고
 * 시드로 비율을 흔들어 개체를 만든다. 같은 id면 언제나 같은 그림이 나온다.
 *
 * 화풍: 거의 검은 실루엣 + 역광 테두리 + 속성색으로 빛나는 눈/코어.
 * 도시 판타지 게이트물의 "어둠 속에서 윤곽만 보이는 것" 느낌을 노린다.
 */

import type { Element, Rank } from '../../src/core/types.ts';
import type { RngState } from '../../src/core/rng.ts';
import { chance, createRng, float, int, pick } from '../../src/core/rng.ts';
import type { Palette } from './palette.ts';
import { paletteFor } from './palette.ts';
import type { Pt } from './shapes.ts';
import { P, blob, closedCurve, esc, limb, n, openCurve, poly, pt, spike } from './shapes.ts';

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
const GROUND = 636;
const MID = 256;

type HeadKind = 'round' | 'long' | 'horned' | 'hooded' | 'crest';

export interface CreatureSpec {
  id: string;
  name: string;
  family: MonsterFamily;
  rank: Rank;
  element: Element;
  /** 헌터 클래스는 무기를 들고 선다 */
  prop?: 'sword' | 'staff' | 'shield' | 'dagger' | 'orb';
  /** 머리 모양을 고정하고 싶을 때 (헌터 클래스처럼 늘 같아야 하는 것) */
  heads?: readonly HeadKind[];
}

interface Body {
  /** 어두운 실루엣 */
  dark: string[];
  /** 속성색으로 빛나는 것 — 눈, 코어, 날의 빛 */
  glow: string[];
  /** 역광으로 긁어주는 선 */
  lines: string[];
  /** 초상화가 쓸 머리 위치 */
  head: { x: number; y: number; r: number };
  /** 부유하는 존재는 발이 땅에 없다 */
  floats?: boolean;
}

// ---------------------------------------------------------------------------
// 계열별 뼈대
// ---------------------------------------------------------------------------

function eyePair(cx: number, cy: number, gap: number, r: number, tilt = 0): string[] {
  return [
    blobEye(cx - gap, cy + tilt, r),
    blobEye(cx + gap, cy - tilt, r),
  ];
}

function blobEye(x: number, y: number, r: number): string {
  return `M${n(x - r)} ${n(y)}Q${n(x)} ${n(y - r * 0.9)} ${n(x + r)} ${n(y)}Q${n(x)} ${n(y + r * 0.9)} ${n(x - r)} ${n(y)}Z`;
}

/** 머리 하나. 계열마다 다른 인상을 주는 가장 싼 방법이다. */
function drawHead(
  rng: RngState,
  dark: string[],
  glow: string[],
  x: number,
  y: number,
  r: number,
  kind: HeadKind,
): void {
  if (kind === 'long') {
    dark.push(blob(rng, x, y, r * 0.84, r * 1.22, 9, 0.08));
    dark.push(poly([pt(x - r * 0.5, y + r * 0.6), pt(x + r * 0.5, y + r * 0.6), pt(x, y + r * 1.5)]));
  } else if (kind === 'hooded') {
    dark.push(
      closedCurve([
        pt(x - r * 1.15, y + r * 1.1),
        pt(x - r * 1.05, y - r * 0.4),
        pt(x - r * 0.4, y - r * 1.25),
        pt(x + r * 0.4, y - r * 1.25),
        pt(x + r * 1.05, y - r * 0.4),
        pt(x + r * 1.15, y + r * 1.1),
        pt(x, y + r * 0.75),
      ]),
    );
  } else {
    dark.push(blob(rng, x, y, r, r * 1.06, 9, 0.08));
  }
  if (kind === 'horned') {
    for (const dir of [-1, 1]) {
      dark.push(
        spike(
          pt(x + dir * r * 0.62, y - r * 0.5),
          pt(x + dir * (r + float(rng, 18, 46)), y - r - float(rng, 22, 58)),
          11,
        ),
      );
    }
  }
  if (kind === 'crest') {
    const fins = int(rng, 3, 5);
    for (let i = 0; i < fins; i += 1) {
      const a = Math.PI * (0.25 + (i / (fins - 1)) * 0.5);
      dark.push(
        spike(
          pt(x - Math.cos(a) * r * 0.7, y - Math.sin(a) * r * 0.9),
          pt(x - Math.cos(a) * r * 1.3, y - Math.sin(a) * (r + float(rng, 26, 50))),
          7,
        ),
      );
    }
  }
  const eyeY = kind === 'hooded' ? y + r * 0.15 : y + r * 0.04;
  glow.push(...eyePair(x, eyeY, r * 0.4, r * 0.15, float(rng, -2, 2)));
}

/** 어깨-팔꿈치-손. 관절이 하나만 있어도 사람처럼 보인다. */
function arm(
  dark: string[],
  shoulder: Pt,
  elbow: Pt,
  hand: Pt,
  w: number,
): void {
  dark.push(limb(shoulder, elbow, w, w * 0.72));
  dark.push(limb(elbow, hand, w * 0.72, w * 0.5));
  dark.push(blob0(hand.x, hand.y, w * 0.62));
}

function blob0(x: number, y: number, r: number): string {
  return `M${n(x - r)} ${n(y)}a${n(r)} ${n(r)} 0 1 0 ${n(r * 2)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-r * 2)} 0Z`;
}

interface HumanoidOpts {
  /** 고를 수 있는 머리 모양 */
  heads?: readonly HeadKind[];
  /** 너덜너덜한 자락을 달지 */
  tattered?: boolean;
  /** 앞으로 굽은 정도 */
  hunch?: number;
}

function humanoidBody(rng: RngState, spec: CreatureSpec, opts: HumanoidOpts = {}): Body {
  const bulk = float(rng, 0.78, 1.32);
  const lanky = float(rng, 0.86, 1.18);
  const lean = float(rng, -8, 8);

  const hunch = opts.hunch ?? 0;
  const headR = float(rng, 30, 44);
  const headY = float(rng, 146, 176) + hunch * 0.9;
  const shoulderY = headY + headR * 1.35 + 14;
  const shoulderW = (54 + bulk * 30) * 0.9;
  const waistY = shoulderY + float(rng, 104, 140) * lanky;
  const hipY = waistY + float(rng, 34, 54);
  const waistW = shoulderW * float(rng, 0.58, 0.8);
  const hipW = shoulderW * float(rng, 0.72, 0.94);
  const cx = MID + lean * 0.4;

  const dark: string[] = [];
  const glow: string[] = [];
  const lines: string[] = [];

  // 몸통 — 어깨에서 허리로 좁아졌다가 골반에서 다시 벌어진다
  dark.push(
    closedCurve([
      pt(cx - shoulderW, shoulderY),
      pt(cx - waistW, waistY),
      pt(cx - hipW, hipY),
      pt(cx + hipW, hipY),
      pt(cx + waistW, waistY),
      pt(cx + shoulderW, shoulderY),
      pt(cx, shoulderY - 16),
    ]),
  );
  const hx = MID + lean - hunch;
  dark.push(limb(pt(cx - 13, shoulderY - 6), pt(hx - 4, headY + headR * 0.9), 16, 13));

  const heads = opts.heads ?? spec.heads ?? (['round', 'long', 'horned', 'hooded', 'crest'] as const);
  const headKind = pick(rng, heads);
  drawHead(rng, dark, glow, hx, headY, headR, headKind);

  // 팔 — 한쪽은 내리고 한쪽은 앞으로 든다
  const armW = 17 * bulk;
  const reach = float(rng, 0, 1) > 0.45;
  arm(
    dark,
    pt(cx - shoulderW * 0.92, shoulderY + 10),
    pt(cx - shoulderW - float(rng, 10, 30), shoulderY + float(rng, 80, 108)),
    pt(cx - shoulderW - float(rng, 4, 34), waistY + float(rng, 20, 56)),
    armW,
  );
  const handR = reach
    ? pt(cx + shoulderW + float(rng, 30, 66), shoulderY + float(rng, 36, 78))
    : pt(cx + shoulderW + float(rng, 6, 30), waistY + float(rng, 16, 50));
  arm(
    dark,
    pt(cx + shoulderW * 0.92, shoulderY + 10),
    pt(cx + shoulderW + float(rng, 14, 34), shoulderY + float(rng, 72, 100)),
    handR,
    armW,
  );

  // 다리
  const stance = float(rng, 28, 48);
  const kneeY = hipY + float(rng, 90, 126) * lanky;
  for (const dir of [-1, 1]) {
    const hipX = MID + dir * hipW * 0.55;
    const kneeX = MID + dir * (stance * 0.7) + float(rng, -6, 6);
    const footX = MID + dir * stance;
    dark.push(limb(pt(hipX, hipY - 8), pt(kneeX, kneeY), 22 * bulk, 15 * bulk));
    dark.push(limb(pt(kneeX, kneeY), pt(footX, GROUND), 15 * bulk, 11));
    dark.push(
      poly([
        pt(footX - 16, GROUND - 2),
        pt(footX + 17, GROUND - 2),
        pt(footX + 20, GROUND + 12),
        pt(footX - 19, GROUND + 12),
      ]),
    );
  }

  // 외투 — 절반쯤은 입고 있다
  if (opts.tattered || float(rng, 0, 1) > 0.45) {
    const hemY = opts.tattered ? float(rng, 500, 600) : float(rng, 430, 540);
    const flare = hipW * float(rng, 1.3, 1.9);
    const hem: Pt[] = [pt(cx - shoulderW * 0.96, shoulderY + 12), pt(cx - flare, hemY)];
    for (let i = 0; i <= 6; i += 1) {
      hem.push(
        pt(
          cx - flare + (i / 6) * flare * 2,
          hemY + (i % 2 === 0 ? float(rng, -4, 10) : float(rng, 18, opts.tattered ? 76 : 40)),
        ),
      );
    }
    hem.push(pt(cx + flare, hemY), pt(cx + shoulderW * 0.96, shoulderY + 12));
    dark.push(poly(hem));
    lines.push(openCurve([pt(cx, shoulderY + 24), pt(cx + float(rng, -8, 8), hemY - 20)]));
  }

  lines.push(openCurve([pt(cx - shoulderW * 0.6, shoulderY + 18), pt(cx - 6, shoulderY + 64), pt(cx - 2, waistY - 10)]));
  addProp(spec, dark, glow, handR);
  return { dark, glow, lines, head: { x: hx, y: headY, r: headR } };
}

function addProp(spec: CreatureSpec, dark: string[], glow: string[], hand: { x: number; y: number }): void {
  if (!spec.prop) return;
  if (spec.prop === 'sword') {
    dark.push(limb(pt(hand.x + 6, hand.y + 24), pt(hand.x + 34, hand.y - 250), 11, 5));
    glow.push(limb(pt(hand.x + 8, hand.y + 4), pt(hand.x + 33, hand.y - 244), 5, 2));
    dark.push(poly([pt(hand.x - 14, hand.y + 16), pt(hand.x + 28, hand.y + 10), pt(hand.x + 26, hand.y + 22), pt(hand.x - 12, hand.y + 28)]));
  } else if (spec.prop === 'staff') {
    dark.push(limb(pt(hand.x + 4, hand.y + 40), pt(hand.x + 14, hand.y - 268), 8, 6));
    glow.push(`M${n(hand.x + 14)} ${n(hand.y - 286)}m-20 0a20 20 0 1 0 40 0a20 20 0 1 0 -40 0Z`);
  } else if (spec.prop === 'shield') {
    dark.push(
      closedCurve([
        pt(hand.x - 4, hand.y - 86),
        pt(hand.x + 62, hand.y - 62),
        pt(hand.x + 66, hand.y + 34),
        pt(hand.x + 28, hand.y + 92),
        pt(hand.x - 8, hand.y + 36),
      ]),
    );
    glow.push(limb(pt(hand.x + 30, hand.y - 54), pt(hand.x + 30, hand.y + 58), 4, 4));
  } else if (spec.prop === 'dagger') {
    dark.push(limb(pt(hand.x - 2, hand.y + 18), pt(hand.x - 30, hand.y - 86), 9, 4));
    glow.push(limb(pt(hand.x - 4, hand.y + 6), pt(hand.x - 29, hand.y - 82), 4, 2));
  } else {
    glow.push(`M${n(hand.x + 4)} ${n(hand.y - 10)}m-26 0a26 26 0 1 0 52 0a26 26 0 1 0 -52 0Z`);
  }
}

/** 막질 날개 하나. 팔꿈치에서 꺾여 올라갔다가, 뒷단이 세 갈래로 늘어진다. */
function wing(ox: number, oy: number, dir: number, span: number, lift: number): string {
  const x = (t: number): number => ox + dir * span * t;
  return closedCurve([
    pt(x(0.08), oy - lift * 0.1),
    pt(x(0.52), oy - lift * 1),
    pt(x(1), oy - lift * 0.52),
    pt(x(0.74), oy - lift * 0.04),
    pt(x(0.86), oy + lift * 0.42),
    pt(x(0.52), oy + lift * 0.02),
    pt(x(0.58), oy + lift * 0.58),
    pt(x(0.2), oy + lift * 0.3),
  ]);
}

function beastBody(rng: RngState, _spec: CreatureSpec): Body {
  const dark: string[] = [];
  const glow: string[] = [];
  const lines: string[] = [];

  const bodyY = float(rng, 392, 424);
  const rx = float(rng, 108, 134);
  const ry = float(rng, 62, 82);
  const bx = MID + float(rng, 24, 48);

  // 몸통 + 어깨/엉덩이 근육
  dark.push(blob(rng, bx, bodyY, rx, ry, 10, 0.1));
  dark.push(blob(rng, bx - rx * 0.62, bodyY - ry * 0.35, ry * 0.86, ry * 0.8, 7, 0.1));
  dark.push(blob(rng, bx + rx * 0.66, bodyY - ry * 0.22, ry * 0.92, ry * 0.86, 7, 0.1));

  // 목과 머리 — 앞으로 낮게 뻗는다
  const headR = float(rng, 38, 50);
  const hx = bx - rx - float(rng, 44, 76);
  const hy = bodyY - float(rng, 46, 86);
  dark.push(limb(pt(bx - rx * 0.6, bodyY - ry * 0.5), pt(hx + headR * 0.6, hy + headR * 0.2), ry * 0.7, headR * 0.72, 10));
  dark.push(blob(rng, hx, hy, headR, headR * 0.8, 8, 0.08));
  // 주둥이
  dark.push(
    poly([
      pt(hx - headR * 0.2, hy - headR * 0.34),
      pt(hx - headR * 1.62, hy + headR * 0.1),
      pt(hx - headR * 1.5, hy + headR * 0.52),
      pt(hx - headR * 0.1, hy + headR * 0.6),
    ]),
  );
  // 귀 혹은 뿔
  for (const dir of [-1, 1]) {
    dark.push(
      spike(
        pt(hx + headR * 0.2 + dir * headR * 0.36, hy - headR * 0.6),
        pt(hx + float(rng, -6, 26) + dir * headR * 0.5, hy - headR - float(rng, 22, 54)),
        10,
      ),
    );
  }

  // 네 다리 — 무릎 하나씩
  const legs: Array<[number, number]> = [
    [bx - rx * 0.66, 19],
    [bx - rx * 0.34, 16],
    [bx + rx * 0.44, 18],
    [bx + rx * 0.76, 16],
  ];
  for (const [lx, w] of legs) {
    const kneeY = bodyY + ry * 0.75 + float(rng, 46, 76);
    const kneeX = lx + float(rng, -16, 16);
    dark.push(limb(pt(lx, bodyY + ry * 0.3), pt(kneeX, kneeY), w * 1.5, w));
    dark.push(limb(pt(kneeX, kneeY), pt(kneeX + float(rng, -12, 12), GROUND), w, w * 0.7));
  }

  // 꼬리
  dark.push(
    limb(
      pt(bx + rx * 0.92, bodyY - ry * 0.2),
      pt(bx + rx + float(rng, 46, 96), bodyY - float(rng, 50, 140)),
      18,
      3,
      float(rng, -34, 34),
    ),
  );

  glow.push(...eyePair(hx + headR * 0.1, hy - headR * 0.16, headR * 0.34, headR * 0.14, 3));
  lines.push(openCurve([pt(bx - rx * 0.8, bodyY - ry * 0.95), pt(bx, bodyY - ry * 1.05), pt(bx + rx * 0.8, bodyY - ry * 0.75)]));
  return { dark, glow, lines, head: { x: hx, y: hy, r: headR } };
}

function undeadBody(rng: RngState, spec: CreatureSpec): Body {
  const body = humanoidBody(rng, spec, {
    heads: ['hooded', 'long'],
    tattered: true,
    hunch: float(rng, 10, 28),
  });
  // 드러난 갈비뼈
  const { x, y, r } = body.head;
  for (let i = 0; i < 3; i += 1) {
    const ry = y + r * 2.4 + i * 24;
    body.lines.push(openCurve([pt(x - 42, ry), pt(x, ry + 10), pt(x + 42, ry)]));
  }
  return body;
}

function demonBody(rng: RngState, spec: CreatureSpec): Body {
  const base = humanoidBody(rng, spec, { heads: ['horned', 'crest'] });
  const { x, y, r } = base.head;
  const span = float(rng, 130, 190);
  const lift = float(rng, 110, 180);
  const wy = y + r * 2.6;
  for (const dir of [-1, 1]) {
    base.dark.unshift(wing(x + dir * r * 0.7, wy, dir, span, lift));
  }
  if (chance(rng, 0.5)) {
    base.dark.push(limb(pt(x, y + 330), pt(x + float(rng, 70, 130), y + float(rng, 250, 330)), 13, 3, 44));
  }
  return { ...base, head: { x, y, r } };
}

function golemBody(rng: RngState, _spec: CreatureSpec): Body {
  const bulk = float(rng, 1, 1.25);
  const dark: string[] = [];
  const glow: string[] = [];
  const lines: string[] = [];
  const torsoTop = float(rng, 200, 228);
  const torsoBot = float(rng, 400, 430);
  const halfW = 96 * bulk;

  dark.push(
    poly([
      pt(MID - halfW, torsoTop + 16),
      pt(MID - halfW * 0.7, torsoTop),
      pt(MID + halfW * 0.7, torsoTop),
      pt(MID + halfW, torsoTop + 16),
      pt(MID + halfW * 0.82, torsoBot),
      pt(MID - halfW * 0.82, torsoBot),
    ]),
  );
  const headR = float(rng, 30, 40);
  dark.push(poly([
    pt(MID - headR, torsoTop - 10),
    pt(MID - headR * 0.6, torsoTop - headR * 2),
    pt(MID + headR * 0.6, torsoTop - headR * 2),
    pt(MID + headR, torsoTop - 10),
  ]));
  for (const dir of [-1, 1]) {
    dark.push(blob(rng, MID + dir * (halfW + 12), torsoTop + 34, 42 * bulk, 36 * bulk, 7, 0.1));
    dark.push(limb(pt(MID + dir * (halfW + 16), torsoTop + 52), pt(MID + dir * (halfW + 36), torsoBot + 40), 30 * bulk, 22, dir * -10));
    dark.push(limb(pt(MID + dir * 46, torsoBot - 8), pt(MID + dir * 56, GROUND), 36 * bulk, 28));
    dark.push(poly([
      pt(MID + dir * 56 - 34, GROUND - 4),
      pt(MID + dir * 56 + 34, GROUND - 4),
      pt(MID + dir * 56 + 30, GROUND + 14),
      pt(MID + dir * 56 - 30, GROUND + 14),
    ]));
  }
  // 가슴의 코어와 균열
  const coreY = (torsoTop + torsoBot) / 2;
  glow.push(`M${n(MID)} ${n(coreY)}m-${n(22 * bulk)} 0a${n(22 * bulk)} ${n(22 * bulk)} 0 1 0 ${n(44 * bulk)} 0a${n(22 * bulk)} ${n(22 * bulk)} 0 1 0 -${n(44 * bulk)} 0Z`);
  for (let i = 0; i < 3; i += 1) {
    const a = float(rng, 0, Math.PI * 2);
    const len = float(rng, 40, 86);
    glow.push(limb(pt(MID + Math.cos(a) * 20, coreY + Math.sin(a) * 20), pt(MID + Math.cos(a) * len, coreY + Math.sin(a) * len), 4, 1));
  }
  glow.push(...eyePair(MID, torsoTop - headR, headR * 0.42, headR * 0.16));
  lines.push(openCurve([pt(MID - halfW * 0.8, torsoTop + 60), pt(MID + halfW * 0.6, torsoTop + 44)]));
  return { dark, glow, lines, head: { x: MID, y: torsoTop - headR, r: headR * 1.2 } };
}

function insectBody(rng: RngState, _spec: CreatureSpec): Body {
  const dark: string[] = [];
  const glow: string[] = [];
  const lines: string[] = [];
  const abX = MID + float(rng, 40, 70);
  const abY = float(rng, 400, 436);
  const abR = float(rng, 96, 122);
  const thX = abX - abR - 16;
  const thY = abY - float(rng, 30, 56);
  const hdX = thX - float(rng, 58, 76);
  const hdY = thY - float(rng, 18, 40);
  const hdR = float(rng, 34, 44);

  dark.push(blob(rng, abX, abY, abR, abR * 0.78, 10, 0.1));
  dark.push(blob(rng, thX, thY, 58, 50, 8, 0.1));
  dark.push(blob(rng, hdX, hdY, hdR, hdR * 0.86, 8, 0.08));
  for (let i = 0; i < 6; i += 1) {
    const side = i % 2 === 0 ? -1 : 1;
    const along = thX + (i / 2) * 44 - 10;
    const knee = pt(along + side * float(rng, 30, 56), thY + float(rng, 40, 72));
    dark.push(limb(pt(along, thY + 22), knee, 10, 7));
    dark.push(limb(knee, pt(knee.x + side * float(rng, 18, 40), GROUND), 7, 4));
  }
  for (const dir of [-1, 1]) {
    dark.push(limb(pt(hdX + 6, hdY - hdR * 0.6), pt(hdX - float(rng, 30, 60), hdY - hdR - float(rng, 50, 92) + dir * 14), 6, 2, dir * 26));
  }
  // 큰턱
  dark.push(spike(pt(hdX - hdR * 0.5, hdY + 10), pt(hdX - hdR - 34, hdY + float(rng, 10, 30)), 9));
  dark.push(spike(pt(hdX - hdR * 0.5, hdY + 22), pt(hdX - hdR - 28, hdY + float(rng, 34, 52)), 8));
  glow.push(...eyePair(hdX - 2, hdY - 4, hdR * 0.44, hdR * 0.2, 4));
  for (let i = 0; i < 3; i += 1) {
    lines.push(openCurve([pt(abX - abR * 0.6 + i * 34, abY - abR * 0.7), pt(abX - abR * 0.5 + i * 34, abY + abR * 0.6)]));
  }
  return { dark, glow, lines, head: { x: hdX, y: hdY, r: hdR } };
}

function spiritBody(rng: RngState, _spec: CreatureSpec): Body {
  const dark: string[] = [];
  const glow: string[] = [];
  const lines: string[] = [];
  const cy = float(rng, 300, 340);
  const rx = float(rng, 104, 130);
  const ry = float(rng, 118, 150);
  dark.push(blob(rng, MID, cy, rx, ry, 11, 0.22));
  // 아래로 흩어지는 자락
  const tails = int(rng, 3, 5);
  for (let i = 0; i < tails; i += 1) {
    const x = MID - rx * 0.7 + (i / Math.max(1, tails - 1)) * rx * 1.4;
    dark.push(
      limb(pt(x, cy + ry * 0.7), pt(x + float(rng, -40, 40), cy + ry + float(rng, 90, 210)), float(rng, 18, 34), 3, float(rng, -26, 26)),
    );
  }
  // 머리 쪽 응어리
  const hy = cy - ry * 0.45;
  glow.push(...eyePair(MID, hy, rx * 0.26, rx * 0.1, 3));
  glow.push(`M${n(MID)} ${n(cy + 10)}m-18 0a18 18 0 1 0 36 0a18 18 0 1 0 -36 0Z`);
  for (let i = 0; i < 3; i += 1) {
    const r = rx * (0.5 + i * 0.22);
    lines.push(`M${n(MID - r)} ${n(cy)}a${n(r)} ${n(r * 0.5)} 0 1 0 ${n(r * 2)} 0`);
  }
  return { dark, glow, lines, head: { x: MID, y: hy, r: rx * 0.5 }, floats: true };
}

function dragonBody(rng: RngState, _spec: CreatureSpec): Body {
  const dark: string[] = [];
  const glow: string[] = [];
  const lines: string[] = [];

  const bodyY = float(rng, 406, 440);
  const rx = float(rng, 112, 136);
  const ry = float(rng, 74, 92);
  const bx = MID + float(rng, 30, 56);
  const headR = float(rng, 34, 44);
  const hx = float(rng, 110, 150);
  const hy = float(rng, 196, 240);

  // 날개 — 몸 뒤
  const span = float(rng, 150, 205);
  const lift = float(rng, 150, 215);
  for (const dir of [-1, 1]) {
    dark.push(wing(bx + dir * rx * 0.3, bodyY - ry * 0.6, dir, span, lift));
  }

  dark.push(blob(rng, bx, bodyY, rx, ry, 10, 0.08));
  // 목 — 가슴에서 머리까지 휘어 올라간다
  dark.push(limb(pt(bx - rx * 0.62, bodyY - ry * 0.4), pt(hx + headR * 0.5, hy + headR * 0.7), ry * 0.66, headR * 0.6, 34));
  dark.push(blob(rng, hx, hy, headR, headR * 0.76, 8, 0.06));
  dark.push(
    poly([
      pt(hx - headR * 0.3, hy - headR * 0.3),
      pt(hx - headR * 1.8, hy + headR * 0.16),
      pt(hx - headR * 1.66, hy + headR * 0.56),
      pt(hx - headR * 0.2, hy + headR * 0.6),
    ]),
  );
  // 뒤로 젖힌 뿔
  for (const dir of [0, 1]) {
    dark.push(
      spike(
        pt(hx + headR * 0.3, hy - headR * 0.44 + dir * headR * 0.36),
        pt(hx + headR + float(rng, 24, 52), hy - headR - float(rng, 10, 40) + dir * headR * 0.5),
        9,
      ),
    );
  }

  // 다리
  for (const [x, w] of [
    [bx - rx * 0.5, 24],
    [bx + rx * 0.52, 22],
  ] as const) {
    const kneeY = bodyY + ry * 0.8 + float(rng, 40, 64);
    dark.push(limb(pt(x, bodyY + ry * 0.4), pt(x + float(rng, -14, 14), kneeY), w * 1.5, w));
    dark.push(limb(pt(x + float(rng, -14, 14), kneeY), pt(x + float(rng, -18, 18), GROUND), w, w * 0.7));
  }

  // 꼬리
  dark.push(limb(pt(bx + rx * 0.9, bodyY), pt(bx + rx + float(rng, 70, 120), bodyY - float(rng, 30, 130)), 22, 3, float(rng, -40, 40)));

  // 등줄기와 목의 불빛
  const ridge: Pt[] = [];
  for (let i = 0; i <= 5; i += 1) ridge.push(pt(bx - rx * 0.7 + (i / 5) * rx * 1.5, bodyY - ry - float(rng, 0, 12)));
  lines.push(openCurve(ridge));
  glow.push(...eyePair(hx + headR * 0.05, hy - headR * 0.14, headR * 0.32, headR * 0.14, 3));
  glow.push(blob0(hx + headR * 0.9, hy + headR * 0.95, headR * 0.3));
  return { dark, glow, lines, head: { x: hx, y: hy, r: headR } };
}

const BUILDERS: Record<MonsterFamily, (rng: RngState, spec: CreatureSpec) => Body> = {
  humanoid: humanoidBody,
  beast: beastBody,
  undead: undeadBody,
  demon: demonBody,
  golem: golemBody,
  insect: insectBody,
  spirit: spiritBody,
  dragon: dragonBody,
};

// ---------------------------------------------------------------------------
// 조립
// ---------------------------------------------------------------------------

/** 등급이 높으면 뒤에 후광을 더 깐다. */
function crown(rng: RngState, pal: Palette, head: { x: number; y: number; r: number }): string {
  if (pal.power < 0.6) return '';
  const spikes: string[] = [];
  const count = int(rng, 5, 8);
  for (let i = 0; i < count; i += 1) {
    const a = Math.PI + (i / (count - 1)) * Math.PI;
    const len = head.r * float(rng, 1.3, 2.1);
    spikes.push(
      spike(
        pt(head.x + Math.cos(a) * head.r * 0.9, head.y + Math.sin(a) * head.r * 0.9),
        pt(head.x + Math.cos(a) * len, head.y + Math.sin(a) * len),
        5,
      ),
    );
  }
  return spikes.map(P).join('');
}

function paths(list: readonly string[]): string {
  return list.map(P).join('');
}

export function battlerSvg(spec: CreatureSpec): string {
  const rng = createRng(`art:${spec.id}:battler`);
  const pal = paletteFor(spec.family, spec.rank, spec.element);
  const body = BUILDERS[spec.family](rng, spec);
  const ring = crown(rng, pal, body.head);
  const anim = body.floats ? 'drift' : 'breathe';
  const blurAmount = 6 + pal.power * 10;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(spec.name)}">
<title>${esc(spec.name)}</title>
<defs>
<linearGradient id="bd" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="${pal.body}"/><stop offset=".62" stop-color="${pal.deep}"/><stop offset="1" stop-color="${pal.deep}"/>
</linearGradient>
<radialGradient id="au" cx=".5" cy=".46" r=".5">
<stop offset="0" stop-color="${pal.aura}"/><stop offset="1" stop-color="${pal.accent}" stop-opacity="0"/>
</radialGradient>
<filter id="gl" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="${n(blurAmount)}"/></filter>
</defs>
<style>
.bob{animation:breathe 3.6s ease-in-out infinite;transform-origin:${MID}px ${GROUND}px}
.drift{animation:drift 5.2s ease-in-out infinite;transform-origin:${MID}px ${Math.round(H / 2)}px}
.pulse{animation:pulse 2.4s ease-in-out infinite}
.halo{animation:halo 4s ease-in-out infinite}
@keyframes breathe{0%,100%{transform:translateY(0) scaleY(1)}50%{transform:translateY(-7px) scaleY(1.015)}}
@keyframes drift{0%,100%{transform:translateY(-10px) rotate(-.6deg)}50%{transform:translateY(12px) rotate(.6deg)}}
@keyframes pulse{0%,100%{opacity:.82}50%{opacity:1}}
@keyframes halo{0%,100%{opacity:.5;transform:scale(1)}50%{opacity:.9;transform:scale(1.06)}}
@media (prefers-reduced-motion:reduce){.bob,.drift,.pulse,.halo{animation:none}}
</style>
<ellipse class="halo" cx="${MID}" cy="${Math.round(H * 0.45)}" rx="${Math.round(W * 0.46)}" ry="${Math.round(H * 0.4)}" fill="url(#au)" style="transform-origin:${MID}px ${Math.round(H * 0.45)}px"/>
<g class="${anim === 'drift' ? 'drift' : 'bob'}">
<g filter="url(#gl)" fill="${pal.accent}" opacity="${n(0.35 + pal.power * 0.4)}">${paths(body.glow)}</g>
<g fill="url(#bd)" stroke="${pal.rim}" stroke-width="2" stroke-opacity="${n(0.28 + pal.power * 0.3)}" stroke-linejoin="round">${paths(body.dark)}${ring}</g>
<g fill="none" stroke="${pal.rim}" stroke-width="1.6" stroke-opacity="${n(0.2 + pal.power * 0.22)}" stroke-linecap="round">${paths(body.lines)}</g>
<g class="pulse" fill="${pal.hot}">${paths(body.glow)}</g>
</g>
</svg>
`;
}

export function portraitSvg(spec: CreatureSpec): string {
  const rng = createRng(`art:${spec.id}:portrait`);
  const pal = paletteFor(spec.family, spec.rank, spec.element);
  // 초상화는 얼굴만 본다. 무기가 프레임 밖에서 삐져나오면 지저분하다.
  const body = BUILDERS[spec.family](rng, { ...spec, prop: undefined });
  const S = 512;
  // 머리를 화면 가운데로 끌어와 가슴까지 보이게 확대한다.
  const zoom = Math.min(2.6, Math.max(1.5, 150 / Math.max(28, body.head.r)));
  const tx = S / 2 - body.head.x * zoom;
  const ty = S * 0.44 - body.head.y * zoom;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}" width="${S}" height="${S}" role="img" aria-label="${esc(spec.name)}">
<title>${esc(spec.name)}</title>
<defs>
<radialGradient id="bg" cx=".5" cy=".38" r=".75">
<stop offset="0" stop-color="${pal.aura}"/><stop offset=".55" stop-color="hsl(220 18% 7%)"/><stop offset="1" stop-color="hsl(220 20% 4%)"/>
</radialGradient>
<linearGradient id="bd" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="${pal.body}"/><stop offset="1" stop-color="${pal.deep}"/>
</linearGradient>
<filter id="gl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${n(5 + pal.power * 8)}"/></filter>
<clipPath id="cp"><rect x="0" y="0" width="${S}" height="${S}" rx="18"/></clipPath>
</defs>
<style>
.pulse{animation:pulse 2.4s ease-in-out infinite}
@keyframes pulse{0%,100%{opacity:.8}50%{opacity:1}}
@media (prefers-reduced-motion:reduce){.pulse{animation:none}}
</style>
<rect width="${S}" height="${S}" rx="18" fill="url(#bg)"/>
<g clip-path="url(#cp)"><g transform="translate(${n(tx)} ${n(ty)}) scale(${n(zoom)})">
<g filter="url(#gl)" fill="${pal.accent}" opacity="${n(0.4 + pal.power * 0.4)}">${paths(body.glow)}</g>
<g fill="url(#bd)" stroke="${pal.rim}" stroke-width="${n(2 / zoom)}" stroke-opacity="${n(0.3 + pal.power * 0.3)}" stroke-linejoin="round">${paths(body.dark)}</g>
<g fill="none" stroke="${pal.rim}" stroke-width="${n(1.6 / zoom)}" stroke-opacity="${n(0.22 + pal.power * 0.2)}" stroke-linecap="round">${paths(body.lines)}</g>
<g class="pulse" fill="${pal.hot}">${paths(body.glow)}</g>
</g></g>
<rect x="1" y="1" width="${S - 2}" height="${S - 2}" rx="18" fill="none" stroke="${pal.rim}" stroke-opacity=".3"/>
</svg>
`;
}
