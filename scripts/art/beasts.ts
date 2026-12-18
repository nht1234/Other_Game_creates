/**
 * 사람이 아닌 것들의 작화.
 *
 * 전부 같은 규칙을 따른다. 덩어리는 `tube` 와 닫힌 곡선으로, 윤곽선은 굵게,
 * 음영은 셀로, 눈은 반드시 또렷하게. 눈이 없으면 생물로 보이지 않는다.
 *
 * 계열이 같아도 개체마다 비율이 달라야 한다. 그래서 뼈대 함수는 전부
 * 자세(`stance`)·목 길이·머리 크기·귀·꼬리를 인자로 받는다. 같은 늑대 뼈대로
 * 쥐도 곰도 나와야 한다.
 */

import type { Figure } from './ink.ts';
import { emptyFigure } from './ink.ts';
import type { FigurePalette } from './body.ts';
import { faceMarks, headPath } from './body.ts';
import type { Pt } from './shapes.ts';
import { closedCurve, lock, n, openCurve, oval, poly, pt, spike, tube } from './shapes.ts';

const GROUND = 636;

/** 그림과 그 머리 위치. 초상화가 어디를 확대할지 알아야 한다. */
export interface Anchored {
  fig: Figure;
  head: { x: number; y: number; r: number };
  /** 날개가 돋는 어깨. 용이 쓴다. */
  shoulder?: { x: number; y: number };
}

export interface BeastOpts {
  pal: FigurePalette;
  /** 덩치 */
  bulk?: number;
  /** 등급이 만드는 장식량 0~1 */
  power?: number;
  /** 0 낮고 긴 몸(쥐·개) ~ 1 높고 짧은 몸(곰·비룡) */
  stance?: number;
  /** 목 길이 배율 0.5 ~ 1.9 */
  neck?: number;
  /** 머리 크기 배율 */
  head?: number;
  /** 갈기 양 0~1 */
  mane?: number;
  ear?: 'point' | 'round' | 'fin';
  tail?: 'bush' | 'whip' | 'spike';
  /** 뿔 */
  horns?: boolean;
  /** 등줄기 가시 */
  spines?: boolean;
}

/** 짐승 얼굴 — 주둥이가 있어야 짐승으로 보인다 */
function muzzleHead(
  fig: Figure,
  pal: FigurePalette,
  hx: number,
  hy: number,
  r: number,
  faceDir: number,
  ear: 'point' | 'round' | 'fin',
  snout: number,
): void {
  fig.parts.push({ d: oval(hx, hy, r, r * 0.88), cel: pal.skin, w: 4.2 });
  // 주둥이
  const m = snout;
  fig.parts.push({
    d: closedCurve([
      pt(hx + faceDir * r * 0.2, hy - r * 0.34),
      pt(hx + faceDir * r * (0.5 + m), hy - r * 0.14),
      pt(hx + faceDir * r * (0.56 + m), hy + r * 0.34),
      pt(hx + faceDir * r * 0.2, hy + r * 0.62),
    ]),
    cel: pal.skin,
    w: 4,
  });
  // 코
  fig.marks.push({
    d: oval(hx + faceDir * r * (0.48 + m), hy - r * 0.04, r * 0.16, r * 0.13),
    fill: pal.line,
  });
  // 입과 송곳니
  fig.strokes.push({
    d: openCurve([
      pt(hx + faceDir * r * (0.42 + m), hy + r * 0.24),
      pt(hx + faceDir * r * 0.7, hy + r * 0.42),
      pt(hx + faceDir * r * 0.25, hy + r * 0.34),
    ]),
    color: pal.line,
    w: 3,
  });
  for (let i = 0; i < 2; i += 1) {
    const t = hx + faceDir * r * (0.26 + m - i * 0.3);
    fig.marks.push({
      d: poly([pt(t - 4, hy + r * 0.3), pt(t, hy + r * 0.6), pt(t + 4, hy + r * 0.3)]),
      fill: '#f1f4f8',
    });
  }
  // 귀 — 모양이 종을 가른다
  for (const side of [-1, 1]) {
    const root = pt(hx - faceDir * r * 0.16 + side * r * 0.3, hy - r * 0.68);
    if (ear === 'round') {
      fig.back.push({
        d: oval(root.x - faceDir * r * 0.14 + side * r * 0.2, root.y - r * 0.42, r * 0.34, r * 0.36),
        cel: pal.skin,
        w: 3.6,
      });
    } else if (ear === 'fin') {
      fig.back.push({
        d: closedCurve([
          pt(root.x, root.y),
          pt(root.x - faceDir * r * 0.5 + side * r * 0.2, root.y - r * 1.2),
          pt(root.x - faceDir * r * 1.1 + side * r * 0.5, root.y - r * 0.75),
          pt(root.x - faceDir * r * 0.75 + side * r * 0.4, root.y - r * 0.9),
          pt(root.x - faceDir * r * 0.9 + side * r * 0.5, root.y - r * 0.3),
        ]),
        cel: pal.skin,
        w: 3.4,
      });
    } else {
      fig.back.push({
        d: lock(
          root,
          pt(hx - faceDir * r * 0.5 + side * r * 0.52, hy - r * 1.6),
          r * 0.22,
          side * 4,
        ),
        cel: pal.skin,
        w: 3.6,
      });
    }
  }
  // 볼선 — 주둥이와 머리뼈를 가른다
  fig.strokes.push({
    d: openCurve([
      pt(hx + faceDir * r * 0.22, hy - r * 0.42),
      pt(hx + faceDir * r * 0.1, hy + r * 0.1),
      pt(hx + faceDir * r * 0.26, hy + r * 0.6),
    ]),
    color: pal.skin.line,
    w: 2.6,
    opacity: 0.7,
  });

  // 눈 — 주둥이 쪽을 본다
  const ex = hx + faceDir * r * 0.4;
  const ey = hy - r * 0.26;
  fig.marks.push({
    d: [
      `M${n(ex - faceDir * r * 0.26)} ${n(ey)}`,
      `Q${n(ex)} ${n(ey - r * 0.32)} ${n(ex + faceDir * r * 0.26)} ${n(ey - r * 0.04)}`,
      `Q${n(ex)} ${n(ey + r * 0.24)} ${n(ex - faceDir * r * 0.26)} ${n(ey)}`,
      'Z',
    ].join(''),
    fill: pal.hot,
    grad: { from: pal.eyeCel.deep, to: pal.hot },
    line: pal.line,
    w: 2.6,
  });
  fig.marks.push({ d: oval(ex, ey - r * 0.04, r * 0.06, r * 0.15), fill: pal.line });
  fig.marks.push({
    d: oval(ex - faceDir * r * 0.1, ey - r * 0.12, r * 0.06, r * 0.05),
    fill: '#ffffff',
    opacity: 0.9,
  });
  fig.strokes.push({
    d: openCurve([pt(ex - r * 0.34, ey - r * 0.36), pt(ex + r * 0.1, ey - r * 0.46)]),
    color: pal.line,
    w: 2.6,
  });
}

/**
 * 다리 한 짝 — 발까지.
 *
 * 직선으로 내리면 탁자 다리가 된다. 짐승 다리는 무릎과 비절에서 반대로 꺾인다.
 */
function leg(
  fig: Figure,
  pal: FigurePalette,
  x: number,
  top: number,
  w: number,
  far: boolean,
  hind: boolean,
): void {
  const h = GROUND - top;
  const cel = far ? pal.cloth : pal.skin;
  const target = far ? fig.back : fig.parts;
  const s = hind ? 1 : -1;
  target.push({
    d: tube(
      [
        pt(x, top),
        pt(x - s * w * 0.18, top + h * 0.34),
        pt(x + s * w * 0.95, top + h * 0.64),
        pt(x + s * w * 0.78, GROUND - 28),
        pt(x + s * w * 0.82, GROUND - 10),
      ],
      [w, w * 0.72, w * 0.4, w * 0.33, w * 0.3],
    ),
    cel,
    w: 4,
  });
  // 발
  const fx = x + s * w * 0.82;
  target.push({
    d: closedCurve([
      pt(fx - w * 0.52, GROUND - 18),
      pt(fx - w * 0.78, GROUND),
      pt(fx + w * 0.86, GROUND + 2),
      pt(fx + w * 0.62, GROUND - 20),
    ]),
    cel,
    w: 3.6,
  });
  if (!far) {
    // 발톱
    for (let i = 0; i < 3; i += 1) {
      const cxp = fx - w * 0.5 + i * w * 0.46;
      fig.marks.push({
        d: poly([pt(cxp, GROUND - 6), pt(cxp + w * 0.3, GROUND - 10), pt(cxp + w * 0.16, GROUND + 2)]),
        fill: pal.trim.base,
        line: pal.line,
        w: 2,
      });
    }
  }
}

/** 네 발 짐승 */
export function beastFigure(o: BeastOpts): Anchored {
  const pal = o.pal;
  const bulk = o.bulk ?? 1;
  const power = o.power ?? 0.3;
  const stance = o.stance ?? 0.35;
  const neckLen = (88 + stance * 54) * (o.neck ?? 1);
  const maneAmt = o.mane ?? 0.4;
  const fig = emptyFigure();

  const bx = 302;
  const by = 412 - stance * 52;
  const rx = (130 - stance * 32) * bulk;
  const ry = (58 + stance * 30) * bulk;
  const hr = (56 + stance * 10) * bulk * (o.head ?? 1);

  const nrx = bx - rx * 0.78;
  const nry = by - ry * 0.68;
  // 목이 짧으면 앞으로, 길면 위로. 전부 위로 세우면 전부 낙타가 된다.
  const ang = ((26 + Math.min(1, Math.max(0, (neckLen - 80) / 140)) * 34) * Math.PI) / 180;
  // 화폭 밖으로 머리가 나가면 목만 긴 그림이 된다. 주둥이와 뿔 자리를 남긴다.
  const hx = Math.max(hr * 1.95, nrx - Math.cos(ang) * neckLen);
  const hy = Math.max(hr * 1.8, nry - Math.sin(ang) * neckLen);

  // 먼 쪽 다리 둘
  leg(fig, pal, bx + rx * 0.46, by + ry * 0.25, 19 * bulk, true, true);
  leg(fig, pal, bx - rx * 0.46, by + ry * 0.25, 17 * bulk, true, false);

  // 꼬리
  const tail = o.tail ?? 'whip';
  if (tail === 'bush') {
    fig.back.push({
      d: tube(
        [pt(bx + rx * 0.88, by - ry * 0.3), pt(bx + rx * 1.3, by - ry * 1.0), pt(bx + rx * 1.42, by - ry * 2.0)],
        [20 * bulk, 26 * bulk, 6],
      ),
      cel: pal.hair,
      w: 3.8,
    });
  } else if (tail === 'spike') {
    fig.back.push({
      d: tube(
        [pt(bx + rx * 0.88, by - ry * 0.1), pt(bx + rx * 1.36, by - ry * 0.3), pt(bx + rx * 1.72, by - ry * 1.3)],
        [18 * bulk, 11 * bulk, 4],
      ),
      cel: pal.skin,
      w: 3.8,
    });
    fig.back.push({
      d: poly([
        pt(bx + rx * 1.72 - 16, by - ry * 1.26),
        pt(bx + rx * 1.74, by - ry * 1.94),
        pt(bx + rx * 1.72 + 18, by - ry * 1.22),
      ]),
      cel: pal.trim,
      w: 3.4,
    });
  } else {
    fig.back.push({
      d: tube(
        [pt(bx + rx * 0.9, by - ry * 0.2), pt(bx + rx * 1.26, by - ry * 0.86), pt(bx + rx * 1.34, by - ry * 1.9)],
        [15 * bulk, 9 * bulk, 3],
      ),
      cel: pal.skin,
      w: 3.8,
    });
  }

  // 몸통
  fig.parts.push({
    d: closedCurve([
      pt(bx - rx, by - ry * 0.2),
      pt(bx - rx * 0.6, by - ry * 1.05),
      pt(bx + rx * 0.25, by - ry * 1.12),
      pt(bx + rx * 0.88, by - ry * 0.74),
      pt(bx + rx, by + ry * 0.1),
      pt(bx + rx * 0.7, by + ry * 0.92),
      pt(bx - rx * 0.4, by + ry),
      pt(bx - rx * 0.92, by + ry * 0.5),
    ]),
    cel: pal.skin,
    w: 4.6,
  });

  // 목
  fig.parts.push({
    d: tube(
      [pt(nrx + 18, nry + 26), pt((nrx + hx) / 2, (nry + hy) / 2), pt(hx + (nrx - hx) * 0.2, hy + hr * 0.46)],
      [hr * 0.82, hr * 0.64, hr * 0.54],
    ),
    cel: pal.skin,
    w: 4.2,
  });

  // 가까운 쪽 다리 둘
  leg(fig, pal, bx + rx * 0.66, by + ry * 0.35, 22 * bulk, false, true);
  leg(fig, pal, bx - rx * 0.66, by + ry * 0.35, 20 * bulk, false, false);

  // 갈기 — 목을 따라 올라간다
  const mane = Math.round(maneAmt * (4 + power * 5));
  for (let i = 0; i < mane; i += 1) {
    const t = mane === 1 ? 0.5 : i / (mane - 1);
    const rootX = hx + (nrx - hx) * t + 24;
    const rootY = hy + (nry - hy) * t + 30;
    fig.back.push({
      d: lock(pt(rootX, rootY), pt(rootX - 28 - t * 20, rootY - 56 - t * 26), 16 - t * 4, -12),
      cel: pal.hair,
      w: 3.4,
    });
  }

  muzzleHead(fig, pal, hx, hy, hr, -1, o.ear ?? 'point', 1.18 - stance * 0.3);

  if (o.horns) {
    for (const side of [-1, 1]) {
      fig.front.push({
        d: lock(
          pt(hx + 6 + side * hr * 0.34, hy - hr * 0.72),
          pt(hx + 46 + side * hr * 0.55, hy - hr * (1.7 + power * 0.6)),
          9,
          14,
        ),
        cel: pal.trim,
        w: 3.4,
      });
    }
  }

  if (o.spines) {
    const count = 4 + Math.round(power * 5);
    for (let i = 0; i < count; i += 1) {
      const t = i / (count - 1);
      const sx = bx - rx * 0.6 + t * rx * 1.45;
      const sy = by - ry * (1.05 - Math.abs(t - 0.5) * 0.3);
      fig.back.push({
        d: spike(pt(sx, sy + 8), pt(sx + 10, sy - 24 - (1 - Math.abs(t - 0.5) * 1.4) * (20 + power * 20)), 7),
        cel: pal.trim,
        w: 3,
      });
    }
  }

  // 배 쪽 밝은 면
  fig.strokes.push({
    d: openCurve([pt(bx - rx * 0.6, by + ry * 0.55), pt(bx, by + ry * 0.72), pt(bx + rx * 0.6, by + ry * 0.4)]),
    color: pal.skin.line,
    w: 2.4,
    opacity: 0.6,
  });

  return { fig, head: { x: hx, y: hy, r: hr * 1.15 }, shoulder: { x: bx - rx * 0.3, y: by - ry * 0.92 } };
}

/** 박쥐 날개 한 짝 — 팔뼈 하나에서 손가락이 퍼지고 그 사이에 막이 걸린다 */
function batWing(
  fig: Figure,
  pal: FigurePalette,
  ax: number,
  ay: number,
  dir: number,
  span: number,
  lift: number,
): void {
  const wx = ax + dir * span * 0.34;
  const wy = ay - lift;
  const tips: Pt[] = [
    pt(wx + dir * span * 0.40, wy - lift * 0.30),
    pt(wx + dir * span * 0.62, wy + lift * 0.14),
    pt(wx + dir * span * 0.56, wy + lift * 0.64),
    pt(wx + dir * span * 0.26, wy + lift * 1.04),
  ];
  // 막 — 손가락 끝 사이가 손목 쪽으로 패인다
  const d: string[] = [`M${n(ax)} ${n(ay)}`, `L${n(wx)} ${n(wy)}`];
  const t0 = tips[0] as Pt;
  d.push(`L${n(t0.x)} ${n(t0.y)}`);
  for (let i = 1; i < tips.length; i += 1) {
    const a = tips[i - 1] as Pt;
    const b = tips[i] as Pt;
    const mx = (a.x + b.x) / 2 + (wx - (a.x + b.x) / 2) * 0.42;
    const my = (a.y + b.y) / 2 + (wy - (a.y + b.y) / 2) * 0.42;
    d.push(`Q${n(mx)} ${n(my)} ${n(b.x)} ${n(b.y)}`);
  }
  const last = tips[tips.length - 1] as Pt;
  d.push(`Q${n((last.x + ax) / 2 + dir * 20)} ${n((last.y + ay) / 2 + 20)} ${n(ax)} ${n(ay)}`);
  d.push('Z');
  fig.back.unshift({ d: d.join(''), cel: pal.cloth, w: 4.4 });

  // 뼈대
  fig.strokes.push({
    d: openCurve([pt(ax, ay), pt(ax + dir * span * 0.2, ay - lift * 0.62), pt(wx, wy)]),
    color: pal.cloth.line,
    w: 3.4,
  });
  for (const t of tips) {
    fig.strokes.push({ d: `M${n(wx)} ${n(wy)}L${n(t.x)} ${n(t.y)}`, color: pal.cloth.line, w: 2.8, opacity: 0.9 });
  }
  // 날개 발톱
  fig.marks.push({
    d: poly([pt(wx - dir * 4, wy + 10), pt(wx + dir * 26, wy - 18), pt(wx + dir * 2, wy - 12)]),
    fill: pal.trim.base,
    line: pal.line,
    w: 2.4,
  });
}

/** 용 — 긴 목, 큰 날개, 가시 등줄기 */
export function dragonFigure(o: BeastOpts): Anchored {
  const pal = o.pal;
  const bulk = o.bulk ?? 1;
  const power = o.power ?? 0.6;
  const built = beastFigure({
    ...o,
    stance: o.stance ?? 0.82,
    neck: o.neck ?? 1.55,
    mane: 0,
    ear: 'fin',
    tail: 'spike',
    horns: true,
    spines: true,
  });
  const span = (190 + power * 90) * bulk;
  const lift = (170 + power * 70) * bulk;
  const sx = built.shoulder?.x ?? 300;
  const sy = built.shoulder?.y ?? 352;
  // 가까운 쪽 날개는 뒤로 크게, 먼 쪽은 짧게 겹쳐 둔다
  batWing(built.fig, pal, sx + 18, sy + 10, 1, span, lift);
  batWing(built.fig, pal, sx - 28, sy, 1, span * 0.66, lift * 1.24);
  return built;
}

/** 곤충 */
export function insectFigure(o: BeastOpts & { moth?: boolean }): Anchored {
  const pal = o.pal;
  const bulk = o.bulk ?? 1;
  const power = o.power ?? 0.3;
  const fig = emptyFigure();

  const ax = 336;
  const ay = 416 - (o.stance ?? 0.3) * 40;
  const arx = 110 * bulk;
  const ary = (78 + (o.stance ?? 0.3) * 20) * bulk;
  const tx = ax - arx - 24;
  const ty = ay - 36;
  const hr = 42 * bulk * (o.head ?? 1);
  const hx = tx - 58 * bulk - hr;
  const hy = ty - 26;

  // 나방 날개 — 가슴에서 위로 두 쌍. 몸보다 밝아야 날개로 읽힌다.
  if (o.moth) {
    for (const [dir, up] of [
      [1, 1],
      [1, 0],
    ] as const) {
      void dir;
      const sp = (160 + power * 80) * bulk * (up ? 1 : 0.76);
      const wy = ty - (up ? 66 : 18);
      (up ? fig.front : fig.back).unshift({
        d: closedCurve([
          pt(tx + 6, wy),
          pt(tx + sp * 0.34, wy - sp * (up ? 0.72 : 0.3)),
          pt(tx + sp * 0.92, wy - sp * (up ? 0.56 : 0.12)),
          pt(tx + sp * 1.08, wy + sp * (up ? 0.04 : 0.3)),
          pt(tx + sp * 0.72, wy + sp * (up ? 0.3 : 0.52)),
          pt(tx + sp * 0.26, wy + sp * (up ? 0.26 : 0.34)),
        ]),
        cel: up ? pal.trim : pal.cloth,
        w: 4.2,
      });
      for (let i = 0; i < 3; i += 1) {
        const t = 0.2 + i * 0.3;
        fig.strokes.push({
          d: openCurve([
            pt(tx + 16, wy),
            pt(tx + sp * 0.5, wy - sp * (up ? 0.4 : 0.12) + sp * t * 0.4),
            pt(tx + sp * 0.96, wy - sp * (up ? 0.3 : 0.02) + sp * t * 0.5),
          ]),
          color: pal.trim.line,
          w: 2.4,
          opacity: 0.75,
        });
      }
      // 날개 무늬 눈
      fig.marks.push({
        d: oval(tx + sp * 0.72, wy - sp * (up ? 0.22 : -0.08), 16, 13),
        fill: pal.accent,
        opacity: 0.6,
      });
    }
  }

  // 다리 여섯 — 뒤 세 개는 뒤에
  const legRoot = [tx + 10, tx + 48, tx + 92];
  for (let i = 0; i < legRoot.length; i += 1) {
    const lx = legRoot[i] as number;
    for (const [depth, target] of [
      [0, fig.back],
      [1, fig.parts],
    ] as const) {
      const off = depth === 0 ? -16 : 10;
      target.push({
        d: tube(
          [
            pt(lx + off, ty + 24),
            pt(lx + off - 54 + i * 26, ty + 96),
            pt(lx + off - 86 + i * 44, GROUND),
          ],
          [10 * bulk, 7 * bulk, 4],
        ),
        cel: depth === 0 ? pal.cloth : pal.skin,
        w: 3.4,
      });
    }
  }

  // 배 — 마디
  fig.parts.push({ d: oval(ax, ay, arx, ary), cel: pal.skin, w: 4.6 });
  for (let i = 1; i < 4; i += 1) {
    const t = i / 4;
    fig.strokes.push({
      d: openCurve([
        pt(ax - arx + t * arx * 2, ay - ary * 0.92),
        pt(ax - arx * 0.9 + t * arx * 2, ay),
        pt(ax - arx + t * arx * 2, ay + ary * 0.92),
      ]),
      color: pal.skin.line,
      w: 2.8,
      opacity: 0.8,
    });
  }

  // 가슴
  fig.parts.push({ d: oval(tx, ty, 58 * bulk, 50 * bulk), cel: pal.cloth, w: 4.4 });
  if (o.moth) {
    for (let i = 0; i < 5; i += 1) {
      fig.strokes.push({
        d: openCurve([
          pt(tx - 50 + i * 24, ty - 46),
          pt(tx - 56 + i * 24, ty - 56),
        ]),
        color: pal.hair.base,
        w: 4,
        opacity: 0.9,
      });
    }
  }
  // 머리
  fig.parts.push({ d: oval(hx, hy, hr, hr * 0.86), cel: pal.cloth, w: 4.4 });

  // 큰턱
  for (const side of [-1, 1]) {
    fig.front.push({
      d: lock(
        pt(hx - hr * 0.5, hy + hr * (0.1 + side * 0.28)),
        pt(hx - hr * 1.7, hy + hr * (0.3 + side * 0.5)),
        8,
        side * 8,
      ),
      cel: pal.trim,
      w: 3.2,
    });
  }
  // 더듬이
  for (const side of [-1, 1]) {
    fig.back.push({
      d: tube(
        [
          pt(hx - hr * 0.2, hy - hr * 0.7),
          pt(hx - hr * 0.9, hy - hr * 1.7),
          pt(hx - hr * 1.9, hy - hr * 2.1 + side * 20),
        ],
        [6, 4, 2],
      ),
      cel: pal.trim,
      w: 2.8,
    });
  }
  // 겹눈
  for (const side of [-1, 1]) {
    const ex = hx - hr * 0.32;
    const ey = hy + side * hr * 0.36;
    fig.marks.push({ d: oval(ex, ey, hr * 0.34, hr * 0.3), fill: pal.hot, line: pal.line, w: 2.6 });
    fig.marks.push({ d: oval(ex - hr * 0.1, ey - hr * 0.08, hr * 0.11, hr * 0.1), fill: '#ffffff', opacity: 0.8 });
  }
  return { fig, head: { x: hx, y: hy, r: hr * 1.4 } };
}

/** 정령 — 다리가 없다. 떠 있고, 아래는 흩어진다. */
export function spiritFigure(o: BeastOpts & { blob?: boolean }): Anchored {
  const pal = o.pal;
  const bulk = o.bulk ?? 1;
  const power = o.power ?? 0.3;
  const fig = emptyFigure();

  if (o.blob) return slimeFigure(o);

  const cx = 256;
  const cy = 300;
  const rx = 118 * bulk;
  const ry = 132 * bulk;

  // 몸 — 위는 둥글고 아래는 너울거린다
  const pts: Pt[] = [
    pt(cx - rx, cy + ry * 0.3),
    pt(cx - rx * 0.86, cy - ry * 0.72),
    pt(cx, cy - ry),
    pt(cx + rx * 0.86, cy - ry * 0.72),
    pt(cx + rx, cy + ry * 0.3),
    pt(cx + rx * 0.72, cy + ry * 1.15),
    pt(cx + rx * 0.42, cy + ry * 0.72),
    pt(cx + rx * 0.14, cy + ry * 1.32),
    pt(cx - rx * 0.16, cy + ry * 0.78),
    pt(cx - rx * 0.46, cy + ry * 1.24),
    pt(cx - rx * 0.74, cy + ry * 0.78),
  ];
  fig.parts.push({ d: closedCurve(pts), cel: pal.skin, w: 4.6 });

  // 팔처럼 뻗은 자락
  for (const dir of [-1, 1]) {
    fig.back.push({
      d: tube(
        [
          pt(cx + dir * rx * 0.76, cy - ry * 0.1),
          pt(cx + dir * rx * 1.3, cy + ry * 0.3),
          pt(cx + dir * rx * 1.44, cy + ry * 0.9),
        ],
        [22 * bulk, 14 * bulk, 3],
      ),
      cel: pal.cloth,
      w: 3.8,
    });
  }

  // 두건처럼 드리운 윗자락 — 얼굴에 그늘을 만든다
  fig.front.push({
    d: closedCurve([
      pt(cx - rx * 0.96, cy - ry * 0.22),
      pt(cx - rx * 0.82, cy - ry * 0.86),
      pt(cx, cy - ry * 1.04),
      pt(cx + rx * 0.82, cy - ry * 0.86),
      pt(cx + rx * 0.96, cy - ry * 0.22),
      pt(cx + rx * 0.4, cy - ry * 0.46),
      pt(cx - rx * 0.4, cy - ry * 0.46),
    ]),
    cel: pal.cloth,
    w: 4,
  });

  // 얼굴
  const f = faceMarks(cx, cy - ry * 0.3, rx * 0.56, ry * 0.4, pal, 'hollow');
  fig.marks.push(...f.marks);
  fig.strokes.push(...f.strokes);

  // 핵
  fig.marks.push({ d: oval(cx, cy + ry * 0.35, 20 * bulk, 20 * bulk), fill: pal.hot, opacity: 0.9 });
  fig.marks.push({ d: oval(cx - 6, cy + ry * 0.31, 7, 6), fill: '#ffffff', opacity: 0.85 });

  // 떠다니는 조각
  const bits = 2 + Math.round(power * 4);
  for (let i = 0; i < bits; i += 1) {
    const a = (i / bits) * Math.PI * 2;
    fig.marks.push({
      d: oval(cx + Math.cos(a) * rx * 1.35, cy + Math.sin(a) * ry * 0.95, 7 - i * 0.6, 7 - i * 0.6),
      fill: pal.hot,
      opacity: 0.7,
    });
  }
  return { fig, head: { x: cx, y: cy - ry * 0.3, r: rx * 0.9 } };
}

/** 슬라임 — 바닥에 퍼진 반구. 정령과 실루엣이 달라야 한다. */
function slimeFigure(o: BeastOpts): Anchored {
  const pal = o.pal;
  const bulk = o.bulk ?? 1;
  const power = o.power ?? 0.3;
  const fig = emptyFigure();

  const cx = 256;
  const base = GROUND - 6;
  const rx = 176 * bulk;
  const ry = 170 * bulk;
  const top = base - ry;

  fig.parts.push({
    d: closedCurve([
      pt(cx - rx, base),
      pt(cx - rx * 0.98, base - ry * 0.52),
      pt(cx - rx * 0.52, top + ry * 0.04),
      pt(cx + rx * 0.2, top - ry * 0.06),
      pt(cx + rx * 0.86, base - ry * 0.56),
      pt(cx + rx * 1.04, base - ry * 0.1),
      pt(cx + rx * 0.98, base),
      pt(cx, base + 6),
    ]),
    cel: pal.skin,
    w: 4.8,
  });

  // 흘러내리는 방울
  for (const [dx, len] of [
    [-0.56, 0.3],
    [0.3, 0.46],
    [0.78, 0.22],
  ] as const) {
    fig.front.push({
      d: closedCurve([
        pt(cx + rx * dx - 20, top + ry * 0.1),
        pt(cx + rx * dx - 16, top + ry * (0.1 + len)),
        pt(cx + rx * dx, top + ry * (0.18 + len)),
        pt(cx + rx * dx + 16, top + ry * (0.1 + len)),
        pt(cx + rx * dx + 20, top + ry * 0.08),
      ]),
      cel: pal.skin,
      w: 3.6,
    });
  }

  // 속에 뜬 핵과 기포
  fig.marks.push({ d: oval(cx + 6, base - ry * 0.42, 26 * bulk, 24 * bulk), fill: pal.hot, opacity: 0.9 });
  fig.marks.push({ d: oval(cx - 2, base - ry * 0.48, 9, 8), fill: '#ffffff', opacity: 0.85 });
  const bubbles = 3 + Math.round(power * 4);
  for (let i = 0; i < bubbles; i += 1) {
    const a = (i / bubbles) * Math.PI * 2;
    fig.marks.push({
      d: oval(cx + Math.cos(a) * rx * 0.52, base - ry * 0.45 + Math.sin(a) * ry * 0.26, 9 - i * 0.7, 9 - i * 0.7),
      fill: pal.accent,
      opacity: 0.55,
    });
  }

  // 눈 — 이게 있어야 덩어리가 아니라 생물이다
  const f = faceMarks(cx, base - ry * 0.72, rx * 0.42, ry * 0.3, pal, 'hollow');
  fig.marks.push(...f.marks);

  // 표면 하이라이트
  fig.marks.push({
    d: closedCurve([
      pt(cx - rx * 0.56, base - ry * 0.68),
      pt(cx - rx * 0.3, base - ry * 0.86),
      pt(cx - rx * 0.06, base - ry * 0.78),
      pt(cx - rx * 0.32, base - ry * 0.62),
    ]),
    fill: '#ffffff',
    opacity: 0.22,
  });

  return { fig, head: { x: cx, y: base - ry * 0.6, r: rx * 0.8 } };
}

/** 골렘 — 깎아낸 돌덩이. 선이 각지고, 가슴에 코어가 있다. */
export function golemFigure(o: BeastOpts): Anchored {
  const pal = o.pal;
  const bulk = o.bulk ?? 1;
  const power = o.power ?? 0.4;
  const stance = o.stance ?? 0.5;
  const fig = emptyFigure();

  const cx = 256;
  // stance 가 낮으면 땅딸막하고, 높으면 길쭉하다
  const topY = 232 - stance * 70;
  const botY = 430 - stance * 20;
  const hw = (116 - stance * 22) * bulk;
  const hs = (1.18 - stance * 0.36) * (o.head ?? 1);

  // 다리
  for (const dir of [-1, 1]) {
    fig.parts.push({
      d: poly([
        pt(cx + dir * 30 - 34, botY - 10),
        pt(cx + dir * 30 + 34, botY - 10),
        pt(cx + dir * 42 + 30, GROUND - 6),
        pt(cx + dir * 42 - 36, GROUND - 6),
      ]),
      cel: pal.cloth,
      w: 4.6,
    });
    fig.parts.push({
      d: poly([
        pt(cx + dir * 42 - 44, GROUND - 10),
        pt(cx + dir * 42 + 38, GROUND - 10),
        pt(cx + dir * 42 + 34, GROUND + 12),
        pt(cx + dir * 42 - 48, GROUND + 12),
      ]),
      cel: pal.trim,
      w: 4.2,
    });
  }

  // 몸통 — 아래가 좁은 사다리꼴
  fig.parts.push({
    d: poly([
      pt(cx - hw, topY + 18),
      pt(cx - hw * 0.72, topY - 6),
      pt(cx + hw * 0.72, topY - 6),
      pt(cx + hw, topY + 18),
      pt(cx + hw * 0.78, botY),
      pt(cx - hw * 0.78, botY),
    ]),
    cel: pal.skin,
    w: 5,
  });

  // 어깨 바위와 팔 — 어깨는 몸통에 물리고, 팔은 어깨 속에서 시작한다
  for (const dir of [-1, 1]) {
    const ax = cx + dir * (hw + 26);
    fig.parts.push({
      d: poly([
        pt(cx + dir * (hw - 30), topY - 14),
        pt(cx + dir * (hw + 58), topY + 6),
        pt(cx + dir * (hw + 50), topY + 78),
        pt(cx + dir * (hw - 34), topY + 54),
      ]),
      cel: pal.trim,
      w: 4.6,
    });
    fig.parts.push({
      d: tube(
        [
          pt(ax, topY + 20),
          pt(ax + dir * 24, (topY + botY) / 2),
          pt(ax + dir * 20, botY + 30),
        ],
        [34 * bulk, 27 * bulk, 23 * bulk],
      ),
      cel: pal.skin,
      w: 4.4,
    });
    fig.parts.push({ d: oval(ax + dir * 20, botY + 56, 30 * bulk, 26 * bulk), cel: pal.trim, w: 4.2 });
  }

  // 머리 — 투구처럼
  const hhw = 36 * hs;
  const hhh = 52 * hs;
  fig.parts.push({
    d: poly([
      pt(cx - hhw, topY + 14),
      pt(cx - hhw * 0.72, topY + 8 - hhh),
      pt(cx + hhw * 0.72, topY + 8 - hhh),
      pt(cx + hhw, topY + 14),
    ]),
    cel: pal.trim,
    w: 4.4,
  });
  // 바이저 틈에서 새는 빛
  fig.marks.push({
    d: poly([
      pt(cx - hhw * 0.66, topY + 8 - hhh * 0.6),
      pt(cx + hhw * 0.66, topY + 8 - hhh * 0.6),
      pt(cx + hhw * 0.6, topY + 8 - hhh * 0.34),
      pt(cx - hhw * 0.6, topY + 8 - hhh * 0.34),
    ]),
    fill: pal.hot,
  });

  // 떠 있는 어깨 돌 — 상위 등급만
  if (power >= 0.55) {
    for (const dir of [-1, 1]) {
      fig.back.push({
        d: poly([
          pt(cx + dir * (hw + 86), topY - 86),
          pt(cx + dir * (hw + 126), topY - 60),
          pt(cx + dir * (hw + 102), topY - 18),
          pt(cx + dir * (hw + 68), topY - 46),
        ]),
        cel: pal.trim,
        w: 4,
      });
    }
  }

  // 코어와 균열
  const coreY = (topY + botY) / 2;
  fig.marks.push({ d: oval(cx, coreY, 26 * bulk, 26 * bulk), fill: pal.hot, line: pal.line, w: 3 });
  fig.marks.push({ d: oval(cx - 8, coreY - 8, 8, 7), fill: '#ffffff', opacity: 0.8 });
  const cracks = 2 + Math.round(power * 3);
  for (let i = 0; i < cracks; i += 1) {
    const a = Math.PI * (0.2 + (i / cracks) * 1.6);
    fig.strokes.push({
      d: openCurve([
        pt(cx + Math.cos(a) * 28, coreY + Math.sin(a) * 28),
        pt(cx + Math.cos(a) * 56, coreY + Math.sin(a) * 50),
        pt(cx + Math.cos(a) * 78, coreY + Math.sin(a) * 84),
      ]),
      color: pal.accent,
      w: 3,
      opacity: 0.9,
    });
  }
  // 돌 결
  fig.strokes.push({
    d: openCurve([pt(cx - hw * 0.7, topY + 60), pt(cx + hw * 0.2, topY + 46), pt(cx + hw * 0.7, topY + 70)]),
    color: pal.skin.line,
    w: 2.6,
    opacity: 0.7,
  });
  return { fig, head: { x: cx, y: topY + 8 - hhh * 0.5, r: hhh * 0.8 } };
}

/** 머리에 뿔을 더한다 — 인간형 바탕의 악마·용인에 쓴다 */
export function addHorns(
  fig: Figure,
  pal: FigurePalette,
  hx: number,
  hy: number,
  r: number,
  power: number,
): void {
  for (const dir of [-1, 1]) {
    fig.front.push({
      d: lock(
        pt(hx + dir * r * 0.72, hy - r * 0.52),
        pt(hx + dir * (r * 1.3 + power * 20), hy - r * (1.5 + power * 0.5)),
        r * 0.17,
        dir * 14,
      ),
      cel: pal.trim,
      w: 3.6,
    });
  }
}

/** 등 뒤 날개 — 인간형 악마용 */
export function addWings(fig: Figure, pal: FigurePalette, cx: number, cy: number, power: number): void {
  const span = 160 + power * 90;
  const lift = 120 + power * 70;
  batWing(fig, pal, cx + 26, cy, 1, span, lift);
  batWing(fig, pal, cx - 26, cy, -1, span, lift);
}

export { headPath };
