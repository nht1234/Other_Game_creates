/**
 * 게이트 배경 — 게이트마다 고유한 구도.
 *
 * 예전 생성기(scene.ts)는 모든 게이트를 "하늘 띠 + 능선 + 세로 균열"로 그렸다.
 * 하수도도 성당도 옥좌의 방도 바깥 풍경이 되어 버렸다.
 *
 * 여기서는 간단한 원근 카메라를 두고, 게이트마다 공간을 세운다.
 *   - 통로형: 터널·하수도·납골당·뒷골목 — 소실점으로 빨려 드는 고리들
 *   - 홀형: 창고·제분소·용광로·성당·옥좌 — 기둥 열과 안쪽 벽의 주인공
 *   - 동굴형: 빙결 균열·용의 둥지·심연의 입구 — 화면을 감싸는 바위 테두리
 *   - 풍경형: 공원·운동장·숲·채석장·사당·습지·절벽·공업 단지·요새·정점·재앙
 *
 * 공통 원칙
 *   - 빛은 하나. 균열(게이트)이 광원이고, 그쪽을 향한 면에만 밝은 테가 선다.
 *   - 멀수록 안개색에 가까워지고 선이 가늘어진다 (공기 원근).
 *   - 셀 채색: 흐림 없이 평면 + 선. 빛 웅덩이와 광선만 투명도로 겹친다.
 *   - 시드 난수만 쓴다. 같은 게이트는 늘 같은 그림이 나온다.
 */

import type { RngState } from '../../src/core/rng.ts';
import { createRng, float, int } from '../../src/core/rng.ts';
import type { Element, Rank } from '../../src/core/types.ts';
import { ELEMENT_HUE, RANK_POWER, hsl } from './palette.ts';
import { esc, n } from './shapes.ts';

export const GW = 1024;
export const GH = 576;

// ---------------------------------------------------------------------------
// 색
// ---------------------------------------------------------------------------

interface Mood {
  /** 가까운 면의 색상·채도·명도 */
  h: number;
  s: number;
  l: number;
  /** 안개(먼 곳)의 색상·채도·명도 */
  fh: number;
  fs: number;
  fl: number;
  /** 균열 빛의 색상 */
  light: number;
  /** 하늘 위·아래 (실외만) */
  skyTop?: [number, number, number];
  skyLow?: [number, number, number];
}

class Paint {
  constructor(
    readonly m: Mood,
    readonly power: number,
  ) {}

  /** 깊이 t(0 가까움 ~ 1 멀리)의 면 색. lift 는 명도 보정 */
  at(t: number, lift = 0): string {
    const k = Math.max(0, Math.min(1, t));
    const dh = ((this.m.fh - this.m.h + 540) % 360) - 180;
    return hsl(this.m.h + dh * k, this.m.s + (this.m.fs - this.m.s) * k, this.m.l + (this.m.fl - this.m.l) * k + lift);
  }

  /** 빛을 받은 면 */
  lit(t: number): string {
    return this.at(t, 12 + this.power * 6);
  }

  line(t = 0): string {
    return hsl(this.m.h, 40, Math.max(3, 5 + t * 14));
  }

  get glow(): string {
    return hsl(this.m.light, 88, 60 + this.power * 8);
  }

  get hot(): string {
    return hsl(this.m.light, 96, 86);
  }

  get fog(): string {
    return hsl(this.m.fh, this.m.fs, this.m.fl);
  }

  get rim(): string {
    return hsl(this.m.light, 80, 70);
  }
}

// ---------------------------------------------------------------------------
// 원근 카메라
// ---------------------------------------------------------------------------

interface Pt {
  x: number;
  y: number;
}

/**
 * 바닥 y=0, 눈높이 eye. x 는 좌우, z 는 깊이.
 * 화면 좌표 = 소실점 + (월드 / 깊이) × 초점거리.
 */
class Camera {
  constructor(
    readonly vx: number,
    readonly vy: number,
    readonly f: number,
    readonly eye: number,
    readonly near = 1,
    readonly far = 30,
  ) {}

  p(x: number, y: number, z: number): Pt {
    return { x: this.vx + (x * this.f) / z, y: this.vy + ((this.eye - y) * this.f) / z };
  }

  /** 깊이를 0~1 로 */
  t(z: number): number {
    return Math.max(0, Math.min(1, (z - this.near) / (this.far - this.near)));
  }

  /** 깊이에 맞는 크기 배율 */
  s(z: number): number {
    return this.f / z;
  }
}

// ---------------------------------------------------------------------------
// 그리기 도구
// ---------------------------------------------------------------------------

const poly = (pts: readonly Pt[]): string => `M${pts.map((p) => `${n(p.x)} ${n(p.y)}`).join('L')}Z`;

function path(d: string, fill: string, stroke = 'none', sw = 0, extra = ''): string {
  return `<path d="${d}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${n(sw)}" stroke-linejoin="round"` : ''}${extra}/>`;
}

function shape(pts: readonly Pt[], fill: string, stroke = 'none', sw = 0, extra = ''): string {
  return path(poly(pts), fill, stroke, sw, extra);
}

/** 화면에 그릴 조각 — 깊이가 큰 것부터 그린다 */
interface Piece {
  z: number;
  svg: string;
}

class Stage {
  readonly back: string[] = [];
  readonly pieces: Piece[] = [];
  readonly front: string[] = [];
  readonly defs: string[] = [];
  readonly fx: string[] = [];

  constructor(
    readonly rng: RngState,
    readonly paint: Paint,
    readonly cam: Camera,
  ) {}

  at(z: number, svg: string): void {
    this.pieces.push({ z, svg });
  }

  /** 깊이 z 의 선 굵기 */
  sw(z: number, base = 3.2): number {
    return Math.max(0.8, base * (1 - this.cam.t(z) * 0.75));
  }

  /** 깊이 z 의 사각 면. 네 꼭짓점은 월드 좌표 */
  quad(z: number, corners: [number, number, number][], fill: string, lineZ = z): void {
    const pts = corners.map(([x, y, zz]) => this.cam.p(x, y, zz));
    this.at(z, shape(pts, fill, this.paint.line(this.cam.t(lineZ)), this.sw(lineZ)));
  }

  /**
   * 상자 하나. 보이는 면(앞, 안쪽 옆, 위/아래)만 그린다.
   * litSide: 빛이 오는 쪽 (+1 오른쪽, -1 왼쪽, 0 정면)
   */
  box(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, litSide = 0, liftAll = 0): void {
    const t = this.cam.t(z0);
    const p = this.paint;
    const front = p.at(t, liftAll);
    const side = p.at(t, liftAll - 5);
    const top = p.at(t, liftAll + 6);
    const svg: string[] = [];
    const line = p.line(t);
    const sw = this.sw(z0);
    const P = (x: number, y: number, z: number) => this.cam.p(x, y, z);
    // 옆면: 상자가 소실점 왼쪽이면 오른쪽 면이 보인다
    const cx = (x0 + x1) / 2;
    if (cx < 0) {
      const lit = litSide > 0;
      svg.push(shape([P(x1, y0, z0), P(x1, y1, z0), P(x1, y1, z1), P(x1, y0, z1)], lit ? p.lit(t) : side, line, sw));
    } else if (cx > 0) {
      const lit = litSide < 0;
      svg.push(shape([P(x0, y0, z0), P(x0, y1, z0), P(x0, y1, z1), P(x0, y0, z1)], lit ? p.lit(t) : side, line, sw));
    }
    if (y1 < this.cam.eye) {
      svg.push(shape([P(x0, y1, z0), P(x1, y1, z0), P(x1, y1, z1), P(x0, y1, z1)], top, line, sw));
    } else if (y0 > this.cam.eye) {
      svg.push(shape([P(x0, y0, z0), P(x1, y0, z0), P(x1, y0, z1), P(x0, y0, z1)], side, line, sw));
    }
    svg.push(shape([P(x0, y0, z0), P(x1, y0, z0), P(x1, y1, z0), P(x0, y1, z0)], front, line, sw));
    this.at(z0, svg.join(''));
  }

  render(spec: GateSceneSpec, extraStyle = ''): string {
    const sorted = [...this.pieces].sort((a, b) => b.z - a.z).map((p) => p.svg);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${GW} ${GH}" width="${GW}" height="${GH}" role="img" aria-label="${esc(spec.name)}">
<title>${esc(spec.name)}</title>
<defs>
<radialGradient id="pool" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${this.paint.hot}" stop-opacity=".9"/><stop offset=".35" stop-color="${this.paint.glow}" stop-opacity=".45"/><stop offset="1" stop-color="${this.paint.glow}" stop-opacity="0"/></radialGradient>
<radialGradient id="vig" cx=".5" cy=".46" r=".72"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".62"/></radialGradient>
<linearGradient id="fogv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${this.paint.fog}" stop-opacity="0"/><stop offset=".5" stop-color="${this.paint.fog}" stop-opacity=".55"/><stop offset="1" stop-color="${this.paint.fog}" stop-opacity="0"/></linearGradient>
${this.defs.join('\n')}
</defs>
<style>
.pulse{animation:pulse 4.6s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
.beam{animation:beam 7s ease-in-out infinite}
.mote{fill:${this.paint.hot};animation:rise 10s ease-in-out infinite}
.m1{animation-duration:13s;animation-delay:-2s}.m2{animation-duration:16s;animation-delay:-5s}.m3{animation-duration:11s;animation-delay:-7s}
.flick{animation:flick 3.1s steps(2) infinite}
.drift{animation:drift 14s ease-in-out infinite}
@keyframes pulse{0%,100%{transform:scale(.94);opacity:.88}50%{transform:scale(1.06);opacity:1}}
@keyframes beam{0%,100%{opacity:.16}50%{opacity:.34}}
@keyframes rise{0%,100%{transform:translateY(8px);opacity:.2}50%{transform:translateY(-12px);opacity:.85}}
@keyframes flick{0%,100%{opacity:1}50%{opacity:.72}}
@keyframes drift{0%,100%{transform:translateX(-10px)}50%{transform:translateX(12px)}}
@media (prefers-reduced-motion:reduce){.pulse,.beam,.mote,.flick,.drift{animation:none}}
${extraStyle}
</style>
${this.back.join('\n')}
${sorted.join('\n')}
${this.fx.join('\n')}
${this.front.join('\n')}
<rect width="${GW}" height="${GH}" fill="url(#vig)"/>
</svg>
`;
  }
}

// ---------------------------------------------------------------------------
// 공통 효과
// ---------------------------------------------------------------------------

/** 빛 웅덩이 */
function pool(_st: Stage, x: number, y: number, rx: number, ry: number, opacity = 1): string {
  return `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="url(#pool)" opacity="${n(opacity)}"/>`;
}

/** 균열에서 뻗는 광선 — 투명한 쐐기 */
function beams(st: Stage, x: number, y: number, count: number, reach: number, spread = Math.PI * 2, base = -Math.PI / 2): string {
  const rng = st.rng;
  const out: string[] = [];
  for (let i = 0; i < count; i += 1) {
    const a = base + float(rng, -spread / 2, spread / 2);
    const w = float(rng, 0.04, 0.11);
    const len = reach * float(rng, 0.6, 1.1);
    out.push(
      shape(
        [
          { x, y },
          { x: x + Math.cos(a - w) * len, y: y + Math.sin(a - w) * len },
          { x: x + Math.cos(a + w) * len, y: y + Math.sin(a + w) * len },
        ],
        st.paint.hot,
      ),
    );
  }
  return `<g class="beam" opacity=".24">${out.join('')}</g>`;
}

/**
 * 찢어진 균열. 매끈한 렌즈가 아니라 들쭉날쭉한 틈.
 * vertical: 세로로 선 틈, 아니면 가로로 누운 틈(땅의 갈라짐).
 */
function tear(st: Stage, x: number, y: number, len: number, width: number, vertical = true, cls = 'pulse'): string {
  const rng = st.rng;
  const steps = 9;
  const left: Pt[] = [];
  const right: Pt[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const u = i / steps;
    const along = (u - 0.5) * len;
    const bulge = Math.sin(u * Math.PI) * width * (0.55 + float(rng, 0, 0.6));
    const jag = float(rng, -width * 0.25, width * 0.25);
    if (vertical) {
      left.push({ x: x - bulge + jag, y: y + along });
      right.push({ x: x + bulge + jag, y: y + along });
    } else {
      left.push({ x: x + along, y: y - bulge * 0.5 + jag * 0.4 });
      right.push({ x: x + along, y: y + bulge * 0.5 + jag * 0.4 });
    }
  }
  const outer = [...left, ...right.reverse()];
  const inner = outer.map((p) => ({ x: x + (p.x - x) * 0.45, y: y + (p.y - y) * (vertical ? 0.86 : 0.45) }));
  const p = st.paint;
  return `<g class="${cls}">${shape(outer, p.glow, p.line(0), 3)}${shape(inner, p.hot)}</g>`;
}

/** 둥근 문(포털) */
function portal(st: Stage, x: number, y: number, rx: number, ry: number): string {
  const p = st.paint;
  return `<g class="pulse"><ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${p.glow}" stroke="${p.line(0)}" stroke-width="3"/><ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx * 0.68)}" ry="${n(ry * 0.68)}" fill="${p.hot}"/><ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx * 0.32)}" ry="${n(ry * 0.32)}" fill="#fff" opacity=".85"/></g>`;
}

function motes(st: Stage, count: number, y0 = 40, y1 = GH - 30): string {
  const out: string[] = [];
  for (let i = 0; i < count; i += 1) {
    out.push(`<circle class="mote m${i % 4}" cx="${n(float(st.rng, 0, GW))}" cy="${n(float(st.rng, y0, y1))}" r="${n(float(st.rng, 1.2, 3.4))}"/>`);
  }
  return `<g>${out.join('')}</g>`;
}

/** 수평 안개 띠 */
function fogBand(y: number, h: number, opacity = 1, cls = ''): string {
  return `<rect${cls ? ` class="${cls}"` : ''} x="-40" y="${n(y - h / 2)}" width="${GW + 80}" height="${n(h)}" fill="url(#fogv)" opacity="${n(opacity)}"/>`;
}

function sky(st: Stage, top: string, low: string, horizon: number): void {
  st.defs.push(
    `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="${n(horizon / GH)}" stop-color="${low}"/><stop offset="1" stop-color="${low}"/></linearGradient>`,
  );
  st.back.push(`<rect width="${GW}" height="${GH}" fill="url(#sky)"/>`);
}

/** 능선 하나 — 바깥 풍경의 먼 산 */
function ridgeLine(rng: RngState, baseY: number, amp: number, steps: number, fill: string, line: string, sw: number): string {
  const pts: Pt[] = [{ x: -40, y: GH + 40 }, { x: -40, y: baseY }];
  for (let i = 0; i <= steps; i += 1) pts.push({ x: (i / steps) * (GW + 80) - 40, y: baseY + float(rng, -amp, amp) });
  pts.push({ x: GW + 40, y: baseY }, { x: GW + 40, y: GH + 40 });
  return shape(pts, fill, line, sw);
}

/** 별 */
function stars(rng: RngState, count: number, maxY: number, color = '#fff'): string {
  const out: string[] = [];
  for (let i = 0; i < count; i += 1) {
    out.push(`<circle cx="${n(float(rng, 0, GW))}" cy="${n(float(rng, 0, maxY))}" r="${n(float(rng, 0.6, 1.6))}"/>`);
  }
  return `<g fill="${color}" opacity=".55">${out.join('')}</g>`;
}

// ---------------------------------------------------------------------------
// 통로형 — 고리가 소실점으로 이어진다
// ---------------------------------------------------------------------------

interface CorridorOpts {
  /** 단면: arch(아치), box(사각), round(원통) */
  section: 'arch' | 'box' | 'round' | 'open';
  halfW: number;
  height: number;
  depth: number;
  step: number;
  /** 바닥 */
  floor: 'rails' | 'water' | 'channel' | 'plain' | 'asphalt';
  /** 벽 장식 */
  wall?: 'bricks' | 'niches' | 'cables' | 'facade' | 'pipes';
}

function corridor(st: Stage, o: CorridorOpts): void {
  const { cam, paint: p, rng } = st;
  const zs: number[] = [];
  for (let z = o.depth; z >= cam.near + 0.3; z -= o.step) zs.push(z);
  const zFar = o.depth;

  // 바닥과 벽 면 (가장 먼 곳에서 카메라까지 한 장씩)
  const nearZ = cam.near + 0.05;
  const floorFill = o.floor === 'water' ? p.at(0.2, 4) : p.at(0.15);
  st.quad(zFar + 1, [[-o.halfW, 0, nearZ], [o.halfW, 0, nearZ], [o.halfW, 0, zFar], [-o.halfW, 0, zFar]], floorFill, nearZ);
  if (o.section !== 'open') {
    st.quad(zFar + 1, [[-o.halfW, 0, nearZ], [-o.halfW, o.height, nearZ], [-o.halfW, o.height, zFar], [-o.halfW, 0, zFar]], p.at(0.25, -2), nearZ);
    st.quad(zFar + 1, [[o.halfW, 0, nearZ], [o.halfW, o.height, nearZ], [o.halfW, o.height, zFar], [o.halfW, 0, zFar]], p.at(0.25, -2), nearZ);
    st.quad(zFar + 1, [[-o.halfW, o.height, nearZ], [o.halfW, o.height, nearZ], [o.halfW, o.height, zFar], [-o.halfW, o.height, zFar]], p.at(0.3, -6), nearZ);
  }

  // 바닥 처리
  if (o.floor === 'rails') {
    for (const rx of [-0.75, 0.75]) {
      const a = cam.p(rx, 0.05, nearZ);
      const b = cam.p(rx, 0.05, zFar);
      st.at(zFar + 0.5, `<path d="M${n(a.x)} ${n(a.y)}L${n(b.x)} ${n(b.y)}" stroke="${p.rim}" stroke-width="3" opacity=".7"/>`);
    }
    for (let z = zFar; z > nearZ + 0.4; z -= 0.6) {
      const a = cam.p(-1.1, 0, z);
      const b = cam.p(1.1, 0, z);
      st.at(z + 0.01, `<path d="M${n(a.x)} ${n(a.y)}L${n(b.x)} ${n(b.y)}" stroke="${p.line(cam.t(z))}" stroke-width="${n(st.sw(z, 4))}"/>`);
    }
  } else if (o.floor === 'water' || o.floor === 'channel') {
    const w = o.floor === 'water' ? o.halfW * 0.92 : o.halfW * 0.5;
    const pts = [cam.p(-w, 0.01, nearZ), cam.p(w, 0.01, nearZ), cam.p(w, 0.01, zFar), cam.p(-w, 0.01, zFar)];
    st.at(zFar + 0.6, shape(pts, p.at(0.1, 6), p.line(0.3), 2));
    const glints: string[] = [];
    for (let i = 0; i < 26; i += 1) {
      const z = float(rng, nearZ + 0.3, zFar);
      const x = float(rng, -w * 0.9, w * 0.9);
      const a = cam.p(x, 0.02, z);
      const len = cam.s(z) * float(rng, 0.2, 0.6);
      glints.push(`<rect x="${n(a.x - len / 2)}" y="${n(a.y)}" width="${n(len)}" height="${n(Math.max(1, cam.s(z) * 0.02))}" rx="1"/>`);
    }
    st.at(zFar + 0.55, `<g class="drift" fill="${p.glow}" opacity=".45">${glints.join('')}</g>`);
  } else if (o.floor === 'asphalt') {
    for (let z = zFar; z > nearZ + 0.4; z -= 1.4) {
      const a = cam.p(-0.04, 0, z);
      const b = cam.p(0.04, 0, z);
      const c = cam.p(0.04, 0, z - 0.6);
      const d = cam.p(-0.04, 0, z - 0.6);
      st.at(z, shape([a, b, c, d], p.at(cam.t(z), 18)));
    }
  }

  // 고리
  for (const z of zs) {
    const t = cam.t(z);
    const fill = p.at(t, 2);
    const line = p.line(t);
    const sw = st.sw(z, 3.6);
    const thick = 0.18;
    if (o.section === 'arch' || o.section === 'round') {
      const outer: Pt[] = [];
      const inner: Pt[] = [];
      const springY = o.section === 'round' ? o.height * 0.5 : o.height - o.halfW;
      outer.push(cam.p(-o.halfW - thick, 0, z));
      inner.push(cam.p(-o.halfW, 0, z));
      for (let i = 0; i <= 12; i += 1) {
        const a = Math.PI - (i / 12) * Math.PI;
        const ry = o.height - springY;
        outer.push(cam.p(Math.cos(a) * (o.halfW + thick), springY + Math.sin(a) * (ry + thick), z));
        inner.push(cam.p(Math.cos(a) * o.halfW, springY + Math.sin(a) * ry, z));
      }
      outer.push(cam.p(o.halfW + thick, 0, z));
      inner.push(cam.p(o.halfW, 0, z));
      st.at(z, shape([...outer, ...inner.reverse()], fill, line, sw));
    } else if (o.section === 'box') {
      const h = o.height;
      const w = o.halfW;
      const frame = [cam.p(-w - thick, 0, z), cam.p(-w - thick, h + thick, z), cam.p(w + thick, h + thick, z), cam.p(w + thick, 0, z), cam.p(w, 0, z), cam.p(w, h, z), cam.p(-w, h, z), cam.p(-w, 0, z)];
      st.at(z, shape(frame, fill, line, sw));
    }

    // 벽 장식
    const side = (sx: number) => (sx < 0 ? 1 : -1);
    if (o.wall === 'niches') {
      for (const sx of [-1, 1]) {
        for (const yy of [0.6, 1.3]) {
          const x = sx * o.halfW;
          const zz = z - o.step / 2;
          const a = cam.p(x, yy, zz - 0.3);
          const b = cam.p(x, yy + 0.45, zz - 0.3);
          const c = cam.p(x, yy + 0.45, zz + 0.3);
          const d = cam.p(x, yy, zz + 0.3);
          st.at(zz, shape([a, b, c, d], p.at(cam.t(zz), -8), line, sw * 0.6));
          // 해골 하나
          const m = cam.p(x - side(sx) * 0.01, yy + 0.18, zz);
          const r = cam.s(zz) * 0.09;
          st.at(zz - 0.01, `<circle cx="${n(m.x)}" cy="${n(m.y)}" r="${n(r)}" fill="${p.at(cam.t(zz), 30)}" stroke="${line}" stroke-width="${n(sw * 0.5)}"/>`);
        }
      }
    } else if (o.wall === 'cables') {
      for (const sx of [-1, 1]) {
        const a = cam.p(sx * o.halfW * 0.98, o.height * 0.7, z);
        const b = cam.p(sx * o.halfW * 0.98, o.height * 0.7, z - o.step);
        const mid = cam.p(sx * o.halfW * 0.98, o.height * 0.58, z - o.step / 2);
        st.at(z - 0.01, `<path d="M${n(a.x)} ${n(a.y)}Q${n(mid.x)} ${n(mid.y)} ${n(b.x)} ${n(b.y)}" fill="none" stroke="${line}" stroke-width="${n(sw * 0.8)}"/>`);
      }
    } else if (o.wall === 'pipes') {
      for (const sx of [-1, 1]) {
        const y = o.height * 0.82;
        const a = cam.p(sx * (o.halfW - 0.1), y, z);
        const b = cam.p(sx * (o.halfW - 0.1), y, z - o.step);
        st.at(z - 0.02, `<path d="M${n(a.x)} ${n(a.y)}L${n(b.x)} ${n(b.y)}" stroke="${p.at(t, 10)}" stroke-width="${n(cam.s(z) * 0.12)}" stroke-linecap="round"/>`);
      }
    }
  }
}

// ---------------------------------------------------------------------------
// 홀형 — 기둥 열과 안쪽 벽
// ---------------------------------------------------------------------------

function column(st: Stage, x: number, z: number, h: number, w: number, kind: 'square' | 'round' | 'gothic' | 'steel', litSide = 0): void {
  const { cam, paint: p } = st;
  const t = cam.t(z);
  if (kind === 'square' || kind === 'steel') {
    st.box(x - w / 2, x + w / 2, 0, h, z - w / 2, z + w / 2, litSide, kind === 'steel' ? 4 : 0);
    if (kind === 'steel') {
      // 대각 보강재
      const a = cam.p(x, h * 0.2, z);
      const b = cam.p(x, h * 0.8, z);
      st.at(z - w, `<path d="M${n(a.x - cam.s(z) * w / 2)} ${n(a.y)}L${n(b.x + cam.s(z) * w / 2)} ${n(b.y)}M${n(a.x + cam.s(z) * w / 2)} ${n(a.y)}L${n(b.x - cam.s(z) * w / 2)} ${n(b.y)}" stroke="${p.line(t)}" stroke-width="${n(st.sw(z, 2.4))}"/>`);
    }
    return;
  }
  const base = cam.p(x, 0, z);
  const top = cam.p(x, h, z);
  const r = (cam.s(z) * w) / 2;
  const svg: string[] = [];
  svg.push(`<rect x="${n(base.x - r)}" y="${n(top.y)}" width="${n(r * 2)}" height="${n(base.y - top.y)}" fill="${p.at(t)}" stroke="${p.line(t)}" stroke-width="${n(st.sw(z))}"/>`);
  // 빛 쪽 테
  const rimX = litSide >= 0 ? base.x + r * 0.45 : base.x - r * 0.75;
  svg.push(`<rect x="${n(rimX)}" y="${n(top.y + 2)}" width="${n(r * 0.3)}" height="${n(base.y - top.y - 4)}" fill="${p.lit(t)}"/>`);
  // 주두·주초
  svg.push(`<rect x="${n(base.x - r * 1.35)}" y="${n(top.y - r * 0.5)}" width="${n(r * 2.7)}" height="${n(r * 0.6)}" fill="${p.at(t, 4)}" stroke="${p.line(t)}" stroke-width="${n(st.sw(z, 2.4))}"/>`);
  svg.push(`<rect x="${n(base.x - r * 1.35)}" y="${n(base.y - r * 0.5)}" width="${n(r * 2.7)}" height="${n(r * 0.6)}" fill="${p.at(t, 4)}" stroke="${p.line(t)}" stroke-width="${n(st.sw(z, 2.4))}"/>`);
  if (kind === 'gothic') {
    // 기둥 위에서 갈라지는 늑골
    const head = cam.p(x, h, z);
    const span = cam.s(z) * 1.4;
    svg.push(`<path d="M${n(head.x)} ${n(head.y)}Q${n(head.x + span * 0.2)} ${n(head.y - span * 0.9)} ${n(head.x + (x < 0 ? span : -span))} ${n(head.y - span * 1.1)}" fill="none" stroke="${p.at(t, 2)}" stroke-width="${n(r * 0.9)}"/>`);
  }
  st.at(z, svg.join(''));
}

interface HallOpts {
  halfW: number;
  height: number;
  depth: number;
  colStep: number;
  colX: number;
  colKind: 'square' | 'round' | 'gothic' | 'steel';
  ceiling: 'beams' | 'vault' | 'none' | 'truss';
  floor: 'tiles' | 'boards' | 'stone' | 'grate';
}

function hall(st: Stage, o: HallOpts): void {
  const { cam, paint: p } = st;
  const nearZ = cam.near + 0.05;
  const zFar = o.depth;
  // 바닥
  st.quad(zFar + 2, [[-o.halfW, 0, nearZ], [o.halfW, 0, nearZ], [o.halfW, 0, zFar], [-o.halfW, 0, zFar]], p.at(0.18), nearZ);
  if (o.floor === 'tiles' || o.floor === 'stone' || o.floor === 'boards') {
    const lines: string[] = [];
    const step = o.floor === 'boards' ? 0.7 : 1.4;
    for (let x = -o.halfW; x <= o.halfW + 0.01; x += step) {
      const a = cam.p(x, 0, nearZ);
      const b = cam.p(x, 0, zFar);
      lines.push(`M${n(a.x)} ${n(a.y)}L${n(b.x)} ${n(b.y)}`);
    }
    if (o.floor !== 'boards') {
      for (let z = zFar; z > nearZ; z -= 1.4) {
        const a = cam.p(-o.halfW, 0, z);
        const b = cam.p(o.halfW, 0, z);
        lines.push(`M${n(a.x)} ${n(a.y)}L${n(b.x)} ${n(b.y)}`);
      }
    }
    st.at(zFar + 1.9, `<path d="${lines.join('')}" stroke="${p.line(0.4)}" stroke-width="1.4" opacity=".55"/>`);
  }
  // 벽·천장
  st.quad(zFar + 2, [[-o.halfW, 0, nearZ], [-o.halfW, o.height, nearZ], [-o.halfW, o.height, zFar], [-o.halfW, 0, zFar]], p.at(0.3, -3), nearZ);
  st.quad(zFar + 2, [[o.halfW, 0, nearZ], [o.halfW, o.height, nearZ], [o.halfW, o.height, zFar], [o.halfW, 0, zFar]], p.at(0.3, -3), nearZ);
  if (o.ceiling !== 'none') {
    st.quad(zFar + 2, [[-o.halfW, o.height, nearZ], [o.halfW, o.height, nearZ], [o.halfW, o.height, zFar], [-o.halfW, o.height, zFar]], p.at(0.35, -8), nearZ);
  }
  // 안쪽 벽
  st.quad(zFar + 1.5, [[-o.halfW, 0, zFar], [o.halfW, 0, zFar], [o.halfW, o.height, zFar], [-o.halfW, o.height, zFar]], p.at(0.7), zFar);
  // 기둥
  for (let z = zFar - o.colStep / 2; z > nearZ + 0.6; z -= o.colStep) {
    column(st, -o.colX, z, o.height, 0.5, o.colKind, 1);
    column(st, o.colX, z, o.height, 0.5, o.colKind, -1);
    if (o.ceiling === 'beams' || o.ceiling === 'truss') {
      const a = cam.p(-o.halfW, o.height - 0.25, z);
      const b = cam.p(o.halfW, o.height - 0.25, z);
      const th = cam.s(z) * 0.25;
      st.at(z - 0.3, `<rect x="${n(a.x)}" y="${n(a.y - th / 2)}" width="${n(b.x - a.x)}" height="${n(th)}" fill="${p.at(cam.t(z), 2)}" stroke="${p.line(cam.t(z))}" stroke-width="${n(st.sw(z, 2.4))}"/>`);
      if (o.ceiling === 'truss') {
        const mid = cam.p(0, o.height - 1.1, z);
        st.at(z - 0.31, `<path d="M${n(a.x)} ${n(a.y)}L${n(mid.x)} ${n(mid.y)}L${n(b.x)} ${n(b.y)}" fill="none" stroke="${p.line(cam.t(z))}" stroke-width="${n(st.sw(z, 2))}"/>`);
      }
    } else if (o.ceiling === 'vault') {
      const pts: Pt[] = [];
      for (let i = 0; i <= 10; i += 1) {
        const a = Math.PI - (i / 10) * Math.PI;
        pts.push(cam.p(Math.cos(a) * o.colX, o.height + Math.sin(a) * 1.6, z));
      }
      st.at(z - 0.3, `<path d="M${pts.map((q) => `${n(q.x)} ${n(q.y)}`).join('L')}" fill="none" stroke="${p.at(cam.t(z), 3)}" stroke-width="${n(cam.s(z) * 0.22)}"/><path d="M${pts.map((q) => `${n(q.x)} ${n(q.y)}`).join('L')}" fill="none" stroke="${p.line(cam.t(z))}" stroke-width="${n(st.sw(z, 1.6))}"/>`);
    }
  }
}

// ---------------------------------------------------------------------------
// 동굴형 — 화면을 감싸는 바위 테두리
// ---------------------------------------------------------------------------

function cavernFrame(st: Stage, fill: string, opts: { stalactites?: boolean; icy?: boolean } = {}): void {
  const rng = st.rng;
  const p = st.paint;
  const pts: Pt[] = [];
  // 위쪽 가장자리
  for (let i = 0; i <= 18; i += 1) {
    const x = (i / 18) * GW;
    const edge = Math.abs(i / 18 - 0.5) * 2;
    pts.push({ x, y: 30 + (1 - edge) * float(rng, 10, 60) + edge * 120 + float(rng, -14, 14) });
  }
  const top = [{ x: -10, y: -10 }, ...pts, { x: GW + 10, y: -10 }];
  const left: Pt[] = [{ x: -10, y: -10 }];
  for (let i = 0; i <= 8; i += 1) left.push({ x: float(rng, 40, 120) + Math.sin((i / 8) * Math.PI) * 30, y: (i / 8) * GH });
  left.push({ x: -10, y: GH + 10 });
  const right: Pt[] = [{ x: GW + 10, y: -10 }];
  for (let i = 0; i <= 8; i += 1) right.push({ x: GW - float(rng, 40, 120) - Math.sin((i / 8) * Math.PI) * 30, y: (i / 8) * GH });
  right.push({ x: GW + 10, y: GH + 10 });
  const line = p.line(0);
  const g: string[] = [shape(top, fill, line, 4), shape(left, fill, line, 4), shape(right, fill, line, 4)];
  if (opts.stalactites) {
    for (let i = 0; i < 16; i += 1) {
      const x = float(rng, 60, GW - 60);
      const baseY = 40 + float(rng, 10, 70);
      const w = float(rng, 10, 26);
      const h = float(rng, 40, 140);
      g.push(shape([{ x: x - w, y: baseY - 20 }, { x, y: baseY + h }, { x: x + w, y: baseY - 20 }], fill, line, 3));
      if (opts.icy) g.push(shape([{ x: x - w * 0.2, y: baseY }, { x, y: baseY + h * 0.9 }, { x: x + w * 0.35, y: baseY }], p.rim, 'none', 0, ' opacity=".55"'));
    }
  }
  st.front.push(`<g>${g.join('')}</g>`);
}

// ---------------------------------------------------------------------------
// 소품
// ---------------------------------------------------------------------------

/** 사람 실루엣 — 얼어붙은 헌터, 옥좌의 왕 등 */
function figure(st: Stage, x: number, z: number, h: number, fill: string, pose: 'stand' | 'reach' | 'seated' = 'stand'): string {
  const { cam } = st;
  const b = cam.p(x, 0, z);
  const s = cam.s(z) * h;
  const hx = b.x;
  const head = b.y - s * 0.9;
  const parts: string[] = [];
  const line = st.paint.line(cam.t(z));
  const sw = st.sw(z, 2.4);
  if (pose === 'seated') {
    parts.push(shape([{ x: hx - s * 0.18, y: b.y - s * 0.55 }, { x: hx + s * 0.18, y: b.y - s * 0.55 }, { x: hx + s * 0.22, y: b.y - s * 0.1 }, { x: hx + s * 0.1, y: b.y }, { x: hx - s * 0.1, y: b.y }, { x: hx - s * 0.22, y: b.y - s * 0.1 }], fill, line, sw));
    parts.push(shape([{ x: hx - s * 0.16, y: head + s * 0.12 }, { x: hx + s * 0.16, y: head + s * 0.12 }, { x: hx + s * 0.2, y: b.y - s * 0.5 }, { x: hx - s * 0.2, y: b.y - s * 0.5 }], fill, line, sw));
  } else {
    parts.push(shape([{ x: hx - s * 0.14, y: head + s * 0.13 }, { x: hx + s * 0.14, y: head + s * 0.13 }, { x: hx + s * 0.1, y: b.y - s * 0.45 }, { x: hx + s * 0.08, y: b.y }, { x: hx - s * 0.08, y: b.y }, { x: hx - s * 0.1, y: b.y - s * 0.45 }], fill, line, sw));
    if (pose === 'reach') parts.push(`<path d="M${n(hx + s * 0.1)} ${n(head + s * 0.2)}L${n(hx + s * 0.34)} ${n(head - s * 0.05)}" stroke="${fill}" stroke-width="${n(s * 0.07)}" stroke-linecap="round"/>`);
  }
  parts.push(`<circle cx="${n(hx)}" cy="${n(head)}" r="${n(s * 0.09)}" fill="${fill}" stroke="${line}" stroke-width="${n(sw)}"/>`);
  return parts.join('');
}

function tree(st: Stage, x: number, z: number, h: number, kind: 'pine' | 'round' | 'dead' | 'giant', litSide = 0): void {
  const { cam, paint: p, rng } = st;
  const t = cam.t(z);
  const base = cam.p(x, 0, z);
  const s = cam.s(z) * h;
  const line = p.line(t);
  const sw = st.sw(z, 2.8);
  const fill = p.at(t, 2);
  const lit = p.lit(t);
  const parts: string[] = [];
  if (kind === 'pine') {
    parts.push(`<rect x="${n(base.x - s * 0.03)}" y="${n(base.y - s * 0.3)}" width="${n(s * 0.06)}" height="${n(s * 0.3)}" fill="${fill}" stroke="${line}" stroke-width="${n(sw)}"/>`);
    for (let i = 0; i < 4; i += 1) {
      const y = base.y - s * (0.25 + i * 0.2);
      const w = s * (0.3 - i * 0.06);
      parts.push(shape([{ x: base.x - w, y }, { x: base.x, y: y - s * 0.32 }, { x: base.x + w, y }], fill, line, sw));
      parts.push(shape([{ x: base.x + (litSide >= 0 ? 0 : -w * 0.6), y: y - 2 }, { x: base.x + (litSide >= 0 ? w * 0.1 : -w * 0.1), y: y - s * 0.28 }, { x: base.x + (litSide >= 0 ? w * 0.6 : 0), y: y - 2 }], lit, 'none', 0, ' opacity=".55"'));
    }
  } else if (kind === 'round') {
    parts.push(`<rect x="${n(base.x - s * 0.04)}" y="${n(base.y - s * 0.45)}" width="${n(s * 0.08)}" height="${n(s * 0.45)}" fill="${fill}" stroke="${line}" stroke-width="${n(sw)}"/>`);
    for (let i = 0; i < 4; i += 1) {
      const cx = base.x + float(rng, -0.2, 0.2) * s;
      const cy = base.y - s * float(rng, 0.55, 0.85);
      const r = s * float(rng, 0.16, 0.26);
      parts.push(`<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="${fill}" stroke="${line}" stroke-width="${n(sw)}"/>`);
    }
    parts.push(`<circle cx="${n(base.x + s * 0.08 * (litSide || 1))}" cy="${n(base.y - s * 0.8)}" r="${n(s * 0.12)}" fill="${lit}" opacity=".5"/>`);
  } else if (kind === 'dead') {
    const pts: string[] = [`M${n(base.x)} ${n(base.y)}L${n(base.x)} ${n(base.y - s * 0.7)}`];
    for (let i = 0; i < 5; i += 1) {
      const y = base.y - s * float(rng, 0.35, 0.75);
      const dir = i % 2 ? 1 : -1;
      pts.push(`M${n(base.x)} ${n(y)}L${n(base.x + dir * s * float(rng, 0.12, 0.3))} ${n(y - s * float(rng, 0.1, 0.25))}`);
    }
    parts.push(`<path d="${pts.join('')}" stroke="${line}" stroke-width="${n(Math.max(2, s * 0.035))}" stroke-linecap="round" fill="none"/>`);
    parts.push(`<path d="${pts.join('')}" stroke="${fill}" stroke-width="${n(Math.max(1, s * 0.02))}" stroke-linecap="round" fill="none"/>`);
  } else {
    // 거목 — 전경 프레이밍용 굵은 줄기
    const w = s * 0.12;
    parts.push(shape([{ x: base.x - w * 1.6, y: base.y + 4 }, { x: base.x - w, y: base.y - s * 0.2 }, { x: base.x - w * 0.9, y: -20 }, { x: base.x + w * 0.9, y: -20 }, { x: base.x + w, y: base.y - s * 0.2 }, { x: base.x + w * 1.7, y: base.y + 4 }], fill, line, sw * 1.3));
    parts.push(`<rect x="${n(base.x + (litSide >= 0 ? w * 0.4 : -w * 0.8))}" y="0" width="${n(w * 0.35)}" height="${n(base.y - s * 0.22)}" fill="${lit}" opacity=".6"/>`);
  }
  st.at(z, parts.join(''));
}

function crate(st: Stage, x: number, z: number, size: number, stack = 1): void {
  for (let i = 0; i < stack; i += 1) st.box(x - size / 2, x + size / 2, i * size, (i + 1) * size, z - size / 2, z + size / 2, 1, 2);
}

// ---------------------------------------------------------------------------
// 게이트별 세트
// ---------------------------------------------------------------------------

export interface GateSceneSpec {
  id: string;
  name: string;
  rank: Rank;
}

type Builder = (st: Stage) => void;

interface GateSet {
  mood: Mood;
  cam: [vx: number, vy: number, f: number, eye: number, near?: number, far?: number];
  build: Builder;
  /** 이 게이트 균열의 속성 — 빛 색은 mood.light 가 정한다 */
  element: Element;
}

const H = ELEMENT_HUE;

const SETS: Record<string, GateSet> = {
  // ── F급 ──────────────────────────────────────────────────────────────
  gate_alley: {
    element: 'shadow',
    mood: { h: 228, s: 22, l: 16, fh: 250, fs: 30, fl: 34, light: H.shadow },
    cam: [470, 300, 420, 1.6, 1, 22],
    build(st) {
      const { cam, paint: p, rng } = st;
      st.back.push(`<rect width="${GW}" height="${GH}" fill="${hsl(250, 34, 18)}"/>`, stars(rng, 30, 200));
      corridor(st, { section: 'open', halfW: 2.2, height: 6, depth: 20, step: 3, floor: 'asphalt' });
      // 양옆 건물 벽면 — 셔터, 실외기, 간판
      for (const sx of [-1, 1]) {
        const x = sx * 2.2;
        st.quad(25, [[x, 0, 1.05], [x, 7, 1.05], [x, 7, 20], [x, 0, 20]], p.at(0.2, -1), 1.05);
        for (let z = 18; z > 1.6; z -= 2.6) {
          // 셔터
          const a = cam.p(x, 0, z);
          const b = cam.p(x, 2.2, z);
          const c = cam.p(x, 2.2, z - 1.6);
          const d = cam.p(x, 0, z - 1.6);
          const slats: string[] = [];
          for (let k = 1; k < 8; k += 1) {
            const u = k / 8;
            const l1 = { x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u };
            const l2 = { x: d.x + (c.x - d.x) * u, y: d.y + (c.y - d.y) * u };
            slats.push(`M${n(l1.x)} ${n(l1.y)}L${n(l2.x)} ${n(l2.y)}`);
          }
          st.at(z, shape([a, b, c, d], p.at(cam.t(z), 6), p.line(cam.t(z)), st.sw(z)) + `<path d="${slats.join('')}" stroke="${p.line(cam.t(z))}" stroke-width="${n(st.sw(z, 1.2))}"/>`);
          // 실외기
          if (float(rng, 0, 1) > 0.35) {
            const y = float(rng, 3, 5.5);
            const zz = z - 0.8;
            const ix = x - sx * 0.5;
            st.box(Math.min(x, ix), Math.max(x, ix), y, y + 0.7, zz - 0.45, zz + 0.45, -sx, 4);
          }
          // 간판 불빛
          if (float(rng, 0, 1) > 0.55) {
            const y = float(rng, 2.6, 3.4);
            const q = [cam.p(x, y, z - 0.2), cam.p(x, y + 0.5, z - 0.2), cam.p(x, y + 0.5, z - 1.3), cam.p(x, y, z - 1.3)];
            st.at(z - 0.05, `<g class="flick">${shape(q, hsl(float(rng, 300, 360) % 360, 80, 55), p.line(0.2), st.sw(z, 1.4))}</g>`);
          }
        }
      }
      // 쌓인 상자
      crate(st, -1.5, 4.5, 0.7, 2);
      crate(st, -1.4, 5.3, 0.6, 1);
      crate(st, 1.6, 7.5, 0.6, 3);
      // 끝에 걸린 균열 — 두 벽 사이
      const c = cam.p(0, 2.2, 16);
      st.at(16.5, pool(st, c.x, c.y + 30, 220, 160, 0.8));
      st.at(16.4, tear(st, c.x, c.y, 120, 20));
      st.fx.push(motes(st, 14));
    },
  },

  gate_park: {
    element: 'earth',
    mood: { h: 150, s: 22, l: 16, fh: 24, fs: 50, fl: 46, light: 36, skyTop: [228, 46, 26], skyLow: [20, 70, 58] },
    cam: [512, 330, 380, 1.4, 1, 26],
    build(st) {
      const { cam, paint: p, rng } = st;
      sky(st, hsl(232, 44, 22), hsl(22, 76, 58), 330);
      // 아파트 단지
      const blocks: string[] = [];
      let x = -20;
      while (x < GW + 20) {
        const w = float(rng, 90, 150);
        const h = float(rng, 120, 210);
        blocks.push(`<rect x="${n(x)}" y="${n(330 - h)}" width="${n(w)}" height="${n(h + 10)}"/>`);
        for (let r = 0; r < 6; r += 1) for (let c = 0; c < 4; c += 1) if (float(rng, 0, 1) > 0.6) blocks.push(`<rect x="${n(x + 12 + c * (w - 24) / 4)}" y="${n(330 - h + 14 + r * 26)}" width="8" height="10" fill="${hsl(40, 90, 70)}"/>`);
        x += w + float(rng, 10, 40);
      }
      st.back.push(`<g fill="${p.at(0.85)}" stroke="${p.line(0.8)}" stroke-width="1.5">${blocks.join('')}</g>`);
      // 나무 줄
      for (let i = 0; i < 14; i += 1) tree(st, float(rng, -14, 14), float(rng, 14, 18), float(rng, 3.5, 5), 'round', 0);
      // 잔디/모래
      st.quad(30, [[-30, 0, 1.05], [30, 0, 1.05], [30, 0, 26], [-30, 0, 26]], p.at(0.2, 2), 1.05);
      const sand = [cam.p(-3, 0.01, 3.2), cam.p(3.2, 0.01, 3.2), cam.p(3.4, 0.01, 8.5), cam.p(-3.4, 0.01, 8.5)];
      st.at(26, shape(sand, hsl(36, 34, 40), p.line(0.2), 2));
      // 그네
      const sw = (xx: number, z: number) => {
        const tl = cam.p(xx - 1.6, 2.6, z);
        const tr = cam.p(xx + 1.6, 2.6, z);
        const bl = cam.p(xx - 1.9, 0, z);
        const br = cam.p(xx + 1.9, 0, z);
        const line = p.line(cam.t(z));
        const w2 = st.sw(z, 3.4);
        const seats: string[] = [];
        for (const sx of [-0.7, 0.7]) {
          const top = cam.p(xx + sx, 2.6, z);
          const seat = cam.p(xx + sx + 0.15, 0.6, z);
          seats.push(`<path d="M${n(top.x)} ${n(top.y)}L${n(seat.x)} ${n(seat.y)}" stroke="${line}" stroke-width="${n(w2 * 0.4)}"/><rect x="${n(seat.x - cam.s(z) * 0.3)}" y="${n(seat.y)}" width="${n(cam.s(z) * 0.6)}" height="${n(cam.s(z) * 0.08)}" fill="${hsl(8, 60, 42)}" stroke="${line}" stroke-width="${n(w2 * 0.4)}"/>`);
        }
        st.at(z, `<path d="M${n(bl.x)} ${n(bl.y)}L${n(tl.x)} ${n(tl.y)}L${n(tr.x)} ${n(tr.y)}L${n(br.x)} ${n(br.y)}" fill="none" stroke="${hsl(200, 40, 36)}" stroke-width="${n(w2 * 1.3)}"/>${seats.join('')}`);
      };
      sw(-4.4, 6.5);
      // 미끄럼틀
      st.box(4, 5, 0, 1.6, 9, 10, -1, 4);
      const ramp = [cam.p(4, 1.6, 9), cam.p(4, 1.6, 10), cam.p(1.6, 0.05, 10), cam.p(1.6, 0.05, 9)];
      st.at(8.95, shape(ramp, hsl(48, 80, 50), p.line(0.25), 2.4));
      const rail = [cam.p(4, 1.9, 9), cam.p(1.6, 0.35, 9)];
      st.at(8.94, `<path d="M${n(rail[0]!.x)} ${n(rail[0]!.y)}L${n(rail[1]!.x)} ${n(rail[1]!.y)}" stroke="${p.line(0.25)}" stroke-width="3"/>`);
      // 사다리
      const l1 = cam.p(5, 0, 10);
      const l2 = cam.p(5.6, 0, 10.6);
      const l3 = cam.p(5, 1.6, 10);
      st.at(10.7, `<path d="M${n(l1.x)} ${n(l1.y)}L${n(l3.x)} ${n(l3.y)}M${n(l2.x)} ${n(l2.y)}L${n(l3.x + 8)} ${n(l3.y)}" stroke="${hsl(200, 40, 36)}" stroke-width="4"/>`);
      // 모래밭을 가르는 균열
      const c = cam.p(0, 0.02, 5.6);
      st.at(5.5, pool(st, c.x, c.y, 300, 90));
      st.at(5.4, tear(st, c.x, c.y, 300, 26, false));
      st.fx.push(beams(st, c.x, c.y, 6, 260, Math.PI * 0.8), motes(st, 16));
    },
  },

  gate_depot: {
    element: 'earth',
    mood: { h: 32, s: 16, l: 14, fh: 36, fs: 26, fl: 30, light: H.earth },
    cam: [430, 310, 440, 1.6, 1, 24],
    build(st) {
      const { cam, paint: p, rng } = st;
      st.back.push(`<rect width="${GW}" height="${GH}" fill="${p.at(0.8, -6)}"/>`);
      hall(st, { halfW: 7, height: 6, depth: 22, colStep: 4, colX: 6.6, colKind: 'steel', ceiling: 'truss', floor: 'stone' });
      // 선반 열
      for (const sx of [-1, 1]) {
        for (let z = 20; z > 3; z -= 4) {
          const x0 = sx * 2.6;
          const x1 = sx * 4.2;
          for (let lv = 0; lv < 3; lv += 1) {
            st.box(Math.min(x0, x1), Math.max(x0, x1), lv * 1.3, lv * 1.3 + 0.12, z - 1.6, z + 1.6, -sx, 4);
            if (float(rng, 0, 1) > 0.25) crate(st, (x0 + x1) / 2 + float(rng, -0.3, 0.3), z + float(rng, -0.8, 0.8), 0.7, 1);
          }
        }
      }
      // 균열 — 선반 사이 통로 끝
      const c = cam.p(0, 2, 18);
      st.at(18.2, pool(st, c.x, c.y, 260, 200, 0.9));
      st.at(18.1, tear(st, c.x, c.y, 140, 26));
      st.fx.push(beams(st, c.x, c.y, 8, 340, Math.PI * 1.1), motes(st, 20));
      st.fx.push(fogBand(cam.p(0, 0.3, 10).y, 60, 0.5, 'drift'));
    },
  },

  gate_canal: {
    element: 'ice',
    mood: { h: 196, s: 20, l: 13, fh: 186, fs: 28, fl: 30, light: H.ice },
    cam: [512, 300, 420, 1.5, 1, 24],
    build(st) {
      const { cam, paint: p } = st;
      st.back.push(`<rect width="${GW}" height="${GH}" fill="${p.at(1, -4)}"/>`);
      corridor(st, { section: 'box', halfW: 3.4, height: 4.2, depth: 22, step: 3.2, floor: 'water', wall: 'pipes' });
      // 천장 격자창에서 떨어지는 빛
      for (const z of [6, 13]) {
        const a = cam.p(-0.8, 4.2, z);
        const b = cam.p(0.8, 4.2, z + 1);
        const fa = cam.p(-1.2, 0, z);
        const fb = cam.p(1.2, 0, z + 1);
        st.fx.push(`<g class="beam" opacity=".3">${shape([a, { x: b.x, y: a.y }, fb, { x: fa.x, y: fb.y }], hsl(190, 60, 86))}</g>`);
        st.at(z - 0.1, `<rect x="${n(a.x)}" y="${n(a.y - 4)}" width="${n(b.x - a.x)}" height="8" fill="${hsl(190, 60, 80)}" stroke="${p.line(cam.t(z))}" stroke-width="2"/>`);
        st.at(z - 0.2, pool(st, (fa.x + fb.x) / 2, fa.y, (fb.x - fa.x) * 0.7, 30, 0.6));
      }
      const c = cam.p(0, 1.8, 20);
      st.at(20.5, portal(st, c.x, c.y, 34, 52));
      st.fx.push(motes(st, 12));
    },
  },

  gate_schoolyard: {
    element: 'shadow',
    mood: { h: 34, s: 22, l: 18, fh: 268, fs: 30, fl: 36, light: H.shadow, skyTop: [262, 40, 16], skyLow: [284, 36, 40] },
    cam: [512, 330, 360, 1.5, 1, 30],
    build(st) {
      const { cam, paint: p, rng } = st;
      sky(st, hsl(256, 40, 14), hsl(290, 38, 38), 330);
      st.back.push(stars(rng, 40, 220));
      // 학교 건물
      const bx0 = cam.p(-12, 0, 24);
      const bx1 = cam.p(12, 7, 24);
      const win: string[] = [];
      for (let r = 0; r < 3; r += 1) for (let c = 0; c < 16; c += 1) {
        const wx = bx0.x + 18 + c * ((bx1.x - bx0.x - 36) / 16);
        const wy = bx1.y + 16 + r * ((bx0.y - bx1.y - 30) / 3);
        win.push(`<rect x="${n(wx)}" y="${n(wy)}" width="14" height="14" fill="${float(rng, 0, 1) > 0.88 ? hsl(H.shadow, 70, 64) : p.at(0.9, -8)}"/>`);
      }
      st.at(24, `<rect x="${n(bx0.x)}" y="${n(bx1.y)}" width="${n(bx1.x - bx0.x)}" height="${n(bx0.y - bx1.y)}" fill="${p.at(0.75)}" stroke="${p.line(0.7)}" stroke-width="2"/>${win.join('')}`);
      const clock = cam.p(0, 7.6, 24);
      st.at(23.9, `<rect x="${n(clock.x - 26)}" y="${n(clock.y - 30)}" width="52" height="40" fill="${p.at(0.75)}" stroke="${p.line(0.7)}" stroke-width="2"/><circle cx="${n(clock.x)}" cy="${n(clock.y - 10)}" r="12" fill="${p.at(0.6, 14)}" stroke="${p.line(0.7)}" stroke-width="2"/>`);
      // 운동장 바닥과 트랙
      st.quad(30, [[-30, 0, 1.05], [30, 0, 1.05], [30, 0, 30], [-30, 0, 30]], hsl(28, 26, 26), 1.05);
      const track: Pt[] = [];
      for (let i = 0; i <= 40; i += 1) {
        const a = (i / 40) * Math.PI * 2;
        track.push(cam.p(Math.cos(a) * 9, 0.01, 12 + Math.sin(a) * 6));
      }
      st.at(29, `<path d="${poly(track)}" fill="none" stroke="${hsl(10, 30, 44)}" stroke-width="10" opacity=".7"/><path d="${poly(track)}" fill="none" stroke="${hsl(0, 0, 80)}" stroke-width="1.6" stroke-dasharray="10 8" opacity=".5"/>`);
      // 녹슨 골대
      for (const [gx, gz] of [[-10, 12], [10, 12]] as const) {
        const a = cam.p(gx, 0, gz - 1.6);
        const b = cam.p(gx, 2.4, gz - 1.6);
        const c = cam.p(gx, 2.4, gz + 1.6);
        const d = cam.p(gx, 0, gz + 1.6);
        st.at(gz, `<path d="M${n(a.x)} ${n(a.y)}L${n(b.x)} ${n(b.y)}L${n(c.x)} ${n(c.y)}L${n(d.x)} ${n(d.y)}" fill="none" stroke="${hsl(18, 40, 34)}" stroke-width="${n(st.sw(gz, 5))}"/><path d="M${n(a.x)} ${n(a.y)}L${n(b.x)} ${n(b.y)}L${n(c.x)} ${n(c.y)}L${n(d.x)} ${n(d.y)}" fill="none" stroke="${p.line(0.3)}" stroke-width="1.4"/>`);
      }
      // 센터 서클 위 균열
      const circ: Pt[] = [];
      for (let i = 0; i <= 30; i += 1) {
        const a = (i / 30) * Math.PI * 2;
        circ.push(cam.p(Math.cos(a) * 2, 0.02, 12 + Math.sin(a) * 2));
      }
      st.at(28.5, `<path d="${poly(circ)}" fill="none" stroke="${hsl(0, 0, 80)}" stroke-width="2" opacity=".45"/>`);
      const r = cam.p(0, 3.4, 12);
      const ground = cam.p(0, 0, 12);
      st.at(12.2, pool(st, ground.x, ground.y, 260, 60));
      st.at(12.1, tear(st, r.x, r.y, 150, 30));
      st.fx.push(beams(st, r.x, r.y, 9, 300), motes(st, 18));
    },
  },

  // ── E급 ──────────────────────────────────────────────────────────────
  gate_training: {
    element: 'earth',
    mood: { h: 120, s: 24, l: 18, fh: 90, fs: 34, fl: 48, light: 52, skyTop: [200, 50, 56], skyLow: [70, 50, 74] },
    cam: [512, 320, 380, 1.5, 1, 26],
    build(st) {
      const { cam, paint: p, rng } = st;
      sky(st, hsl(200, 50, 58), hsl(64, 54, 78), 320);
      st.back.push(ridgeLine(rng, 300, 14, 10, p.at(0.95), p.line(0.9), 1.5));
      st.quad(30, [[-30, 0, 1.05], [30, 0, 1.05], [30, 0, 26], [-30, 0, 26]], p.at(0.25, 6), 1.05);
      // 가벼운 숲
      for (let i = 0; i < 26; i += 1) {
        const z = float(rng, 5, 24);
        const x = float(rng, -16, 16);
        if (Math.abs(x) < 1.8 && z < 14) continue;
        tree(st, x, z, float(rng, 3, 5), float(rng, 0, 1) > 0.5 ? 'round' : 'pine', x < 0 ? 1 : -1);
      }
      // 협회 표지목과 테이프
      const posts: Pt[] = [];
      for (let z = 3; z < 16; z += 2.2) {
        for (const sx of [-1.8, 1.8]) {
          const b = cam.p(sx, 0, z);
          const t = cam.p(sx, 1.2, z);
          st.at(z, `<rect x="${n(b.x - cam.s(z) * 0.06)}" y="${n(t.y)}" width="${n(cam.s(z) * 0.12)}" height="${n(b.y - t.y)}" fill="${hsl(40, 30, 70)}" stroke="${p.line(cam.t(z))}" stroke-width="${n(st.sw(z, 2))}"/><rect x="${n(b.x - cam.s(z) * 0.06)}" y="${n(t.y)}" width="${n(cam.s(z) * 0.12)}" height="${n(cam.s(z) * 0.18)}" fill="${hsl(14, 80, 52)}"/>`);
          posts.push(cam.p(sx, 1, z));
        }
      }
      for (const sx of [0, 1]) {
        const line = posts.filter((_, i) => i % 2 === sx);
        st.at(3, `<path d="M${line.map((q) => `${n(q.x)} ${n(q.y)}`).join('L')}" fill="none" stroke="${hsl(48, 90, 56)}" stroke-width="3" opacity=".9"/>`);
      }
      const c = cam.p(0, 1.8, 17);
      st.at(17.2, pool(st, c.x, c.y + 20, 200, 120, 0.6));
      st.at(17.1, portal(st, c.x, c.y, 28, 44));
      st.fx.push(motes(st, 10));
    },
  },

  gate_quarry: {
    element: 'earth',
    mood: { h: 30, s: 22, l: 20, fh: 28, fs: 36, fl: 50, light: 30, skyTop: [210, 30, 50], skyLow: [30, 50, 70] },
    cam: [512, 360, 360, 1.7, 1, 34],
    build(st) {
      const { cam, paint: p, rng } = st;
      sky(st, hsl(208, 30, 52), hsl(32, 46, 72), 380);
      // 계단식 채석장 — 바닥에 서서 보면 세 면이 계단처럼 솟는다
      const tiers = 5;
      const stepH = 2.2;
      const wAt = (i: number) => 5 + i * 3.4;
      const zAt = (i: number) => 12 + i * 4;
      for (let i = tiers - 1; i >= 0; i -= 1) {
        const y0 = i * stepH;
        const y1 = (i + 1) * stepH;
        const W = wAt(i);
        const Z = zAt(i);
        const t = cam.t(Z);
        const face = i % 2 ? p.at(t, 2) : p.at(t, -2);
        // 뒷벽과 두 옆벽
        st.quad(Z + 0.3, [[-W, y0, Z], [W, y0, Z], [W, y1, Z], [-W, y1, Z]], face, Z);
        st.quad(Z + 0.2, [[-W, y0, 1.05], [-W, y1, 1.05], [-W, y1, Z], [-W, y0, Z]], p.lit(t), Z);
        st.quad(Z + 0.2, [[W, y0, 1.05], [W, y1, 1.05], [W, y1, Z], [W, y0, Z]], face, Z);
        // 단의 윗면 (다음 단까지 물러난 선반)
        if (i < tiers - 1) {
          const W2 = wAt(i + 1);
          const Z2 = zAt(i + 1);
          st.quad(Z + 0.25, [[-W, y1, Z], [W, y1, Z], [W2, y1, Z2], [-W2, y1, Z2]], p.at(t, 8), Z);
          st.quad(Z + 0.25, [[-W, y1, 1.05], [-W, y1, Z], [-W2, y1, Z2], [-W2, y1, 1.05]], p.at(t, 8), Z);
          st.quad(Z + 0.25, [[W, y1, 1.05], [W, y1, Z], [W2, y1, Z2], [W2, y1, 1.05]], p.at(t, 8), Z);
        }
        // 갱도 입구
        if (i >= 1 && i <= 3) {
          for (const x of [float(rng, -W * 0.7, -W * 0.2), float(rng, W * 0.2, W * 0.7)]) {
            const m = cam.p(x, y0 + 0.05, Z - 0.01);
            const r = cam.s(Z) * 0.8;
            st.at(Z, `<path d="M${n(m.x - r)} ${n(m.y)}L${n(m.x - r)} ${n(m.y - r)}Q${n(m.x)} ${n(m.y - r * 2)} ${n(m.x + r)} ${n(m.y - r)}L${n(m.x + r)} ${n(m.y)}Z" fill="${hsl(20, 20, 6)}" stroke="${p.line(t)}" stroke-width="${n(st.sw(Z, 2.4))}"/><circle class="flick" cx="${n(m.x)}" cy="${n(m.y - r * 0.6)}" r="${n(r * 0.16)}" fill="${hsl(40, 90, 60)}"/>`);
          }
        }
        // 암벽 결
        const cracks: string[] = [];
        for (let k = 0; k < 10; k += 1) {
          const x = float(rng, -W, W);
          const q0 = cam.p(x, y0, Z);
          const q1 = cam.p(x + float(rng, -0.3, 0.3), y1, Z);
          cracks.push(`M${n(q0.x)} ${n(q0.y)}L${n(q1.x)} ${n(q1.y)}`);
        }
        st.at(Z - 0.005, `<path d="${cracks.join('')}" stroke="${p.line(t)}" stroke-width="1.2" opacity=".5"/>`);
      }
      // 버력 더미
      for (let k = 0; k < 5; k += 1) {
        const z = float(rng, 4, 10);
        const x = float(rng, -4, 4);
        const b = cam.p(x, 0, z);
        const s = cam.s(z) * float(rng, 1.2, 2.4);
        st.at(z, shape([{ x: b.x - s, y: b.y }, { x: b.x - s * 0.2, y: b.y - s * 0.6 }, { x: b.x + s * 0.3, y: b.y - s * 0.5 }, { x: b.x + s, y: b.y }], p.at(cam.t(z), 4), p.line(cam.t(z)), st.sw(z)));
      }
      st.quad(40, [[-5, 0, 1.05], [5, 0, 1.05], [5, 0, 12], [-5, 0, 12]], p.at(0.2, 4), 1.05);
      const c = cam.p(0, 1.6, 11.8);
      st.at(11.9, pool(st, c.x, c.y, 220, 160, 0.85));
      st.at(11.85, tear(st, c.x, c.y, 100, 18));
      st.fx.push(beams(st, c.x, c.y, 8, 300, Math.PI), fogBand(400, 80, 0.4, 'drift'));
    },
  },

  gate_shrine: {
    element: 'holy',
    mood: { h: 140, s: 16, l: 13, fh: 210, fs: 26, fl: 30, light: H.holy, skyTop: [228, 40, 12], skyLow: [210, 30, 30] },
    cam: [512, 320, 400, 1.6, 1, 26],
    build(st) {
      const { cam, paint: p, rng } = st;
      sky(st, hsl(230, 40, 12), hsl(208, 30, 30), 320);
      st.back.push(stars(rng, 50, 260), `<circle cx="820" cy="90" r="34" fill="${hsl(48, 60, 84)}" opacity=".85"/>`);
      st.back.push(ridgeLine(rng, 300, 30, 9, p.at(0.95), p.line(0.9), 1.5));
      st.quad(30, [[-30, 0, 1.05], [30, 0, 1.05], [30, 0, 26], [-30, 0, 26]], p.at(0.22), 1.05);
      // 돌계단
      for (let i = 0; i < 6; i += 1) st.box(-1.8, 1.8, 0, 0.18 * (i + 1), 3 + i * 0.6, 3.6 + i * 0.6, 0, 6);
      // 무너진 홍살문
      const gz = 9;
      const red = hsl(2, 54, 34);
      for (const gx of [-2.2, 2.2]) {
        const b = cam.p(gx, 0, gz);
        const t = cam.p(gx, 5, gz);
        st.at(gz, `<rect x="${n(b.x - cam.s(gz) * 0.12)}" y="${n(t.y)}" width="${n(cam.s(gz) * 0.24)}" height="${n(b.y - t.y)}" fill="${red}" stroke="${p.line(cam.t(gz))}" stroke-width="${n(st.sw(gz))}"/>`);
      }
      const l = cam.p(-2.6, 4.6, gz);
      const r = cam.p(2.6, 3.4, gz);
      st.at(gz - 0.01, `<path d="M${n(l.x)} ${n(l.y)}L${n(r.x)} ${n(r.y)}" stroke="${p.line(0.3)}" stroke-width="${n(cam.s(gz) * 0.24)}" stroke-linecap="round"/><path d="M${n(l.x)} ${n(l.y)}L${n(r.x)} ${n(r.y)}" stroke="${red}" stroke-width="${n(cam.s(gz) * 0.18)}" stroke-linecap="round"/>`);
      // 쓰러진 석등
      for (const [x, z, fallen] of [[-3.5, 6, true], [3.6, 6.5, false], [-4, 12, false], [4.2, 13, true]] as const) {
        if (fallen) {
          st.box(x - 0.9, x + 0.5, 0, 0.5, z - 0.25, z + 0.25, 0, 2);
        } else {
          st.box(x - 0.2, x + 0.2, 0, 1.2, z - 0.2, z + 0.2, x < 0 ? 1 : -1, 2);
          st.box(x - 0.35, x + 0.35, 1.2, 1.7, z - 0.35, z + 0.35, x < 0 ? 1 : -1, 4);
          const lamp = cam.p(x, 1.45, z - 0.36);
          st.at(z - 0.4, `<circle class="flick" cx="${n(lamp.x)}" cy="${n(lamp.y)}" r="${n(cam.s(z) * 0.12)}" fill="${hsl(44, 90, 70)}"/>`);
        }
      }
      // 사당 건물(무너진 지붕)
      st.box(-3, 3, 0, 2.6, 16, 19, 0, -2);
      const roof = [cam.p(-4, 2.6, 16), cam.p(0.5, 4.2, 16), cam.p(4, 2.4, 16), cam.p(2, 2.6, 16)];
      st.at(15.9, shape(roof, p.at(0.5, -4), p.line(0.5), 2.5));
      const c = cam.p(0, 1.5, 15.8);
      st.at(15.7, pool(st, c.x, c.y, 200, 130, 0.9));
      st.at(15.6, tear(st, c.x, c.y, 90, 18));
      // 나방
      const moths: string[] = [];
      for (let i = 0; i < 14; i += 1) {
        const x = float(rng, 280, 760);
        const y = float(rng, 200, 420);
        moths.push(`<path d="M${n(x)} ${n(y)}l-5 -4l1 6zM${n(x)} ${n(y)}l5 -4l-1 6z"/>`);
      }
      st.fx.push(`<g class="drift" fill="${hsl(44, 60, 80)}" opacity=".7">${moths.join('')}</g>`, motes(st, 10));
    },
  },

  gate_marsh: {
    element: 'poison',
    mood: { h: 120, s: 20, l: 12, fh: 96, fs: 22, fl: 40, light: H.poison, skyTop: [140, 18, 18], skyLow: [96, 20, 42] },
    cam: [512, 300, 400, 1.3, 1, 24],
    build(st) {
      const { cam, paint: p, rng } = st;
      sky(st, hsl(150, 18, 16), hsl(96, 22, 42), 300);
      // 검은 물
      st.quad(30, [[-30, 0, 1.05], [30, 0, 1.05], [30, 0, 24], [-30, 0, 24]], hsl(140, 22, 9), 1.05);
      // 갈대 둑과 죽은 나무
      for (let i = 0; i < 7; i += 1) {
        const z = 4 + i * 2.6;
        const x = (i % 2 ? 1 : -1) * float(rng, 2, 6);
        const b = cam.p(x, 0, z);
        const w = cam.s(z) * float(rng, 2, 3.5);
        st.at(z, shape([{ x: b.x - w, y: b.y + 2 }, { x: b.x - w * 0.6, y: b.y - cam.s(z) * 0.3 }, { x: b.x + w * 0.6, y: b.y - cam.s(z) * 0.32 }, { x: b.x + w, y: b.y + 2 }], p.at(cam.t(z), 2), p.line(cam.t(z)), st.sw(z)));
        const reeds: string[] = [];
        for (let k = 0; k < 9; k += 1) {
          const rx = b.x + float(rng, -w * 0.7, w * 0.7);
          const rh = cam.s(z) * float(rng, 0.8, 1.6);
          reeds.push(`M${n(rx)} ${n(b.y - cam.s(z) * 0.2)}q${n(float(rng, -4, 4))} ${n(-rh / 2)} ${n(float(rng, -8, 8))} ${n(-rh)}`);
        }
        st.at(z - 0.01, `<path d="${reeds.join('')}" stroke="${p.at(cam.t(z), 8)}" stroke-width="${n(st.sw(z, 2))}" fill="none"/>`);
        if (i % 2 === 0) tree(st, x + float(rng, -0.5, 0.5), z + 0.1, float(rng, 4, 6), 'dead');
      }
      // 반사
      const c = cam.p(0, 1.6, 18);
      st.at(18.2, pool(st, c.x, cam.p(0, 0, 18).y, 260, 40, 0.8));
      st.at(18.1, tear(st, c.x, c.y, 90, 16));
      st.at(18.05, `<g opacity=".35" transform="translate(0 ${n(2 * (cam.p(0, 0, 18).y - c.y))}) scale(1 -1) translate(0 ${n(-2 * c.y + 2 * c.y)})">${tear(st, c.x, c.y, 90, 16, true, '')}</g>`);
      // 짙은 안개 여러 겹
      for (let k = 0; k < 4; k += 1) st.fx.push(fogBand(300 + k * 50, 90, 0.75, 'drift'));
      st.fx.push(motes(st, 14, 200, 520));
    },
  },

  gate_tunnel: {
    element: 'lightning',
    mood: { h: 220, s: 12, l: 12, fh: 214, fs: 18, fl: 22, light: H.lightning },
    cam: [512, 300, 430, 1.6, 1, 26],
    build(st) {
      const { cam, paint: p } = st;
      st.back.push(`<rect width="${GW}" height="${GH}" fill="${hsl(220, 20, 4)}"/>`);
      corridor(st, { section: 'round', halfW: 2.6, height: 4.4, depth: 24, step: 2, floor: 'rails', wall: 'cables' });
      // 끊긴 비상등
      for (let z = 22; z > 2; z -= 4) {
        const l = cam.p(-2.4, 2.8, z);
        st.at(z - 0.03, `<rect class="flick" x="${n(l.x - 3)}" y="${n(l.y - 2)}" width="${n(Math.max(3, cam.s(z) * 0.18))}" height="${n(Math.max(2, cam.s(z) * 0.08))}" fill="${hsl(0, 80, 56)}"/>`);
      }
      // 어둠을 가르는 번개 균열 — 터널 저 끝
      const c = cam.p(0, 1.8, 23);
      st.at(23.5, pool(st, c.x, c.y, 150, 150, 0.7));
      st.at(23.4, tear(st, c.x, c.y, 70, 12));
      st.fx.push(`<path class="flick" d="M${n(c.x - 10)} ${n(c.y - 50)}l18 22l-14 4l22 30" stroke="${p.hot}" stroke-width="2.4" fill="none"/>`, motes(st, 8));
    },
  },

  // ── D급 ──────────────────────────────────────────────────────────────
  gate_sewer: {
    element: 'poison',
    mood: { h: 34, s: 18, l: 13, fh: 86, fs: 26, fl: 24, light: H.poison },
    cam: [512, 300, 430, 1.4, 1, 24],
    build(st) {
      const { cam, paint: p, rng } = st;
      st.back.push(`<rect width="${GW}" height="${GH}" fill="${hsl(80, 20, 6)}"/>`);
      corridor(st, { section: 'arch', halfW: 3, height: 4.4, depth: 22, step: 2.4, floor: 'channel', wall: 'bricks' });
      // 벽돌 줄눈
      const bricks: string[] = [];
      for (const sx of [-1, 1]) for (let y = 0.4; y < 2.8; y += 0.4) {
        const a = cam.p(sx * 3, y, 1.1);
        const b = cam.p(sx * 3, y, 22);
        bricks.push(`M${n(a.x)} ${n(a.y)}L${n(b.x)} ${n(b.y)}`);
      }
      st.at(23, `<path d="${bricks.join('')}" stroke="${p.line(0.3)}" stroke-width="1.2" opacity=".55"/>`);
      // 흘러내리는 점액
      for (let i = 0; i < 10; i += 1) {
        const z = float(rng, 2, 18);
        const sx = i % 2 ? 1 : -1;
        const a = cam.p(sx * 3, float(rng, 2.4, 3.4), z);
        const len = cam.s(z) * float(rng, 0.6, 1.6);
        st.at(z - 0.05, `<path d="M${n(a.x)} ${n(a.y)}l0 ${n(len)}" stroke="${hsl(H.poison, 70, 44)}" stroke-width="${n(Math.max(2, cam.s(z) * 0.06))}" stroke-linecap="round" opacity=".8"/>`);
      }
      const c = cam.p(0, 1.6, 20);
      st.at(20.5, pool(st, c.x, c.y + 20, 200, 160, 0.9));
      st.at(20.4, tear(st, c.x, c.y, 80, 16));
      st.fx.push(fogBand(cam.p(0, 0.2, 6).y, 70, 0.6, 'drift'), motes(st, 14));
    },
  },

  gate_forest: {
    element: 'earth',
    mood: { h: 128, s: 28, l: 12, fh: 110, fs: 30, fl: 34, light: 70, skyTop: [140, 30, 22], skyLow: [96, 40, 50] },
    cam: [512, 330, 400, 1.6, 1, 30],
    build(st) {
      const { cam, paint: p, rng } = st;
      sky(st, hsl(150, 30, 18), hsl(90, 40, 46), 330);
      st.quad(32, [[-32, 0, 1.05], [32, 0, 1.05], [32, 0, 30], [-32, 0, 30]], p.at(0.25), 1.05);
      // 깊은 숲 층
      for (let i = 0; i < 40; i += 1) {
        const z = float(rng, 8, 29);
        const x = float(rng, -20, 20);
        tree(st, x, z, float(rng, 6, 10), 'pine', x < 0 ? 1 : -1);
      }
      // 금줄 — 봉인의 새끼줄
      const rope: Pt[] = [];
      for (let k = 0; k <= 8; k += 1) rope.push(cam.p(-5 + k * 1.25, 1.4 + Math.sin(k) * 0.12, 6));
      const tassels: string[] = [];
      for (let k = 1; k < 8; k += 1) {
        const q = rope[k] as Pt;
        tassels.push(`<path d="M${n(q.x)} ${n(q.y)}l${n(float(rng, -3, 3))} 22" stroke="${hsl(48, 40, 80)}" stroke-width="3"/>`);
      }
      st.at(5.9, `<path d="M${rope.map((q) => `${n(q.x)} ${n(q.y)}`).join('L')}" stroke="${hsl(40, 34, 60)}" stroke-width="6" fill="none"/>${tassels.join('')}`);
      // 거목 프레이밍
      tree(st, -2.9, 2.6, 7, 'giant', 1);
      tree(st, 3.3, 3, 7, 'giant', -1);
      const c = cam.p(0, 2.2, 20);
      st.at(20.3, pool(st, c.x, c.y, 220, 200, 0.85));
      st.at(20.2, tear(st, c.x, c.y, 120, 22));
      st.fx.push(beams(st, c.x, c.y, 10, 380, Math.PI), fogBand(cam.p(0, 0.5, 12).y, 90, 0.55, 'drift'), motes(st, 22));
    },
  },

  gate_catacomb: {
    element: 'shadow',
    mood: { h: 36, s: 14, l: 14, fh: 270, fs: 18, fl: 22, light: H.shadow },
    cam: [512, 300, 420, 1.5, 1, 22],
    build(st) {
      const { cam, rng } = st;
      st.back.push(`<rect width="${GW}" height="${GH}" fill="${hsl(270, 20, 5)}"/>`);
      corridor(st, { section: 'arch', halfW: 2.4, height: 3.6, depth: 20, step: 2.2, floor: 'plain', wall: 'niches' });
      // 천장을 뒤덮은 거미줄
      const webs: string[] = [];
      for (let i = 0; i < 7; i += 1) {
        const z = float(rng, 2.5, 14);
        const cx = cam.p(float(rng, -1.6, 1.6), 3.5, z);
        const r = cam.s(z) * float(rng, 0.8, 1.5);
        for (let k = 0; k < 7; k += 1) {
          const a = (k / 7) * Math.PI;
          webs.push(`M${n(cx.x)} ${n(cx.y)}L${n(cx.x + Math.cos(a) * r)} ${n(cx.y + Math.sin(a) * r)}`);
        }
        for (let ring = 1; ring <= 3; ring += 1) {
          const rr = (r * ring) / 3.4;
          webs.push(`M${n(cx.x - rr)} ${n(cx.y)}A${n(rr)} ${n(rr * 0.8)} 0 0 0 ${n(cx.x + rr)} ${n(cx.y)}`);
        }
      }
      st.fx.push(`<path d="${webs.join('')}" stroke="${hsl(0, 0, 86)}" stroke-width="1" fill="none" opacity=".35"/>`);
      const c = cam.p(0, 1.4, 18);
      st.at(18.5, pool(st, c.x, c.y + 10, 160, 140, 0.9));
      st.at(18.4, tear(st, c.x, c.y, 70, 14));
      st.fx.push(motes(st, 10));
    },
  },

  gate_cliff: {
    element: 'lightning',
    mood: { h: 206, s: 22, l: 16, fh: 200, fs: 30, fl: 44, light: H.lightning, skyTop: [214, 36, 22], skyLow: [200, 30, 52] },
    cam: [420, 360, 380, 12, 1, 40],
    build(st) {
      const { paint: p, rng } = st;
      sky(st, hsl(216, 36, 20), hsl(200, 30, 54), 360);
      // 바다
      st.back.push(`<rect y="360" width="${GW}" height="${GH - 360}" fill="${hsl(206, 40, 26)}"/>`);
      const waves: string[] = [];
      for (let i = 0; i < 40; i += 1) {
        const y = float(rng, 370, GH);
        const x = float(rng, 0, GW);
        const w = (y - 340) * float(rng, 0.4, 1);
        waves.push(`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="2" rx="1"/>`);
      }
      st.back.push(`<g class="drift" fill="${hsl(190, 50, 80)}" opacity=".5">${waves.join('')}</g>`);
      // 절벽 — 오른쪽에서 솟는다
      const cliff: Pt[] = [{ x: GW + 20, y: GH + 20 }, { x: 560, y: GH + 20 }];
      for (let k = 0; k <= 10; k += 1) cliff.push({ x: 560 + k * 12 + float(rng, -16, 16), y: GH - k * 52 });
      cliff.push({ x: GW + 20, y: -20 });
      st.front.push(shape(cliff, p.at(0.1), p.line(0), 4));
      const ledges: string[] = [];
      for (let k = 0; k < 8; k += 1) {
        const y = float(rng, 40, GH - 40);
        const x = 600 + (GH - y) * 0.2 + float(rng, 0, 40);
        ledges.push(`<path d="M${n(x)} ${n(y)}l${n(float(rng, 80, 200))} ${n(float(rng, -6, 6))}" stroke="${p.lit(0.1)}" stroke-width="4" opacity=".6"/>`);
      }
      st.front.push(ledges.join(''));
      // 부서지는 파도
      st.front.push(`<path class="drift" d="M520 ${GH}q40 -60 90 -30q30 -50 70 -10" fill="${hsl(190, 40, 88)}" opacity=".7" stroke="${p.line(0.3)}" stroke-width="2"/>`);
      // 하늘의 균열과 번개
      st.fx.push(tear(st, 300, 170, 200, 26), beams(st, 300, 170, 10, 360));
      st.fx.push(`<path class="flick" d="M300 270l-30 60l24 -4l-36 80" stroke="${p.hot}" stroke-width="3" fill="none"/>`);
      // 날리는 깃털
      const feathers: string[] = [];
      for (let i = 0; i < 16; i += 1) {
        const x = float(rng, 60, 560);
        const y = float(rng, 60, 420);
        feathers.push(`<path d="M${n(x)} ${n(y)}q6 -10 14 -4q-6 2 -14 4z"/>`);
      }
      st.fx.push(`<g class="drift" fill="${hsl(0, 0, 92)}" opacity=".75">${feathers.join('')}</g>`);
    },
  },

  gate_mill: {
    element: 'earth',
    mood: { h: 34, s: 22, l: 15, fh: 40, fs: 30, fl: 40, light: 44 },
    cam: [470, 300, 420, 1.6, 1, 20],
    build(st) {
      const { cam, paint: p, rng } = st;
      st.back.push(`<rect width="${GW}" height="${GH}" fill="${p.at(1, -10)}"/>`);
      hall(st, { halfW: 6, height: 7, depth: 18, colStep: 4, colX: 5.5, colKind: 'square', ceiling: 'beams', floor: 'boards' });
      // 맷돌
      for (const [x, z] of [[-2.6, 8], [2.4, 12]] as const) {
        st.box(x - 1, x + 1, 0, 1, z - 1, z + 1, x < 0 ? 1 : -1, 2);
        const top = cam.p(x, 1.4, z);
        const r = cam.s(z) * 1.1;
        st.at(z - 1.1, `<ellipse cx="${n(top.x)}" cy="${n(top.y)}" rx="${n(r)}" ry="${n(r * 0.28)}" fill="${p.at(cam.t(z), 10)}" stroke="${p.line(cam.t(z))}" stroke-width="${n(st.sw(z))}"/><rect x="${n(top.x - r)}" y="${n(top.y)}" width="${n(r * 2)}" height="${n(r * 0.3)}" fill="${p.at(cam.t(z), 4)}" stroke="${p.line(cam.t(z))}" stroke-width="${n(st.sw(z))}"/>`);
        // 피대 — 천장의 축에서 내려온다
        const axle = cam.p(x, 6.4, z);
        st.at(z - 1.2, `<path d="M${n(top.x - r * 0.6)} ${n(top.y)}L${n(axle.x - 8)} ${n(axle.y)}M${n(top.x + r * 0.6)} ${n(top.y)}L${n(axle.x + 8)} ${n(axle.y)}" stroke="${hsl(30, 40, 28)}" stroke-width="${n(Math.max(3, cam.s(z) * 0.1))}"/><circle cx="${n(axle.x)}" cy="${n(axle.y)}" r="${n(cam.s(z) * 0.3)}" fill="${p.at(cam.t(z), 6)}" stroke="${p.line(cam.t(z))}" stroke-width="${n(st.sw(z))}"/>`);
      }
      // 긴 축
      const a = cam.p(-6, 6.4, 6);
      const b = cam.p(6, 6.4, 6);
      st.at(5.5, `<path d="M${n(a.x)} ${n(a.y)}L${n(b.x)} ${n(b.y)}" stroke="${p.line(0.2)}" stroke-width="10"/><path d="M${n(a.x)} ${n(a.y)}L${n(b.x)} ${n(b.y)}" stroke="${p.at(0.2, 10)}" stroke-width="6"/>`);
      // 높은 창에서 쏟아지는 빛과 밀가루 먼지
      const win = cam.p(6, 5, 14);
      st.fx.push(`<g class="beam" opacity=".3">${shape([win, { x: win.x - 10, y: win.y + 60 }, { x: win.x - 520, y: GH }, { x: win.x - 320, y: GH }], hsl(44, 80, 86))}</g>`);
      const dust: string[] = [];
      for (let i = 0; i < 60; i += 1) dust.push(`<circle cx="${n(float(rng, 300, 900))}" cy="${n(float(rng, 120, GH))}" r="${n(float(rng, 0.8, 2.2))}"/>`);
      st.fx.push(`<g class="drift" fill="${hsl(44, 60, 92)}" opacity=".55">${dust.join('')}</g>`);
      const c = cam.p(0, 2.6, 17.4);
      st.at(17.6, pool(st, c.x, c.y, 200, 200, 0.9));
      st.at(17.5, tear(st, c.x, c.y, 130, 22));
    },
  },

  // ── C급 ──────────────────────────────────────────────────────────────
  gate_rift: {
    element: 'lightning',
    mood: { h: 30, s: 16, l: 14, fh: 230, fs: 30, fl: 30, light: H.lightning, skyTop: [234, 40, 10], skyLow: [258, 34, 30] },
    cam: [512, 400, 360, 1.7, 1, 40],
    build(st) {
      const { cam, paint: p, rng } = st;
      sky(st, hsl(236, 40, 9), hsl(262, 32, 30), 400);
      // 하늘을 가로지르는 거대한 균열
      st.back.push(pool(st, 512, 150, 520, 220, 0.85));
      st.back.push(tear(st, 512, 150, 620, 60, false));
      st.fx.push(beams(st, 512, 150, 12, 420, Math.PI * 0.7, Math.PI / 2));
      // 죽은 공장들
      for (let i = 0; i < 9; i += 1) {
        const z = float(rng, 10, 32);
        const x = (i % 2 ? 1 : -1) * float(rng, 3, 18);
        const w = float(rng, 2, 4);
        const h = float(rng, 3, 8);
        st.box(x - w, x + w, 0, h, z - w, z + w, x < 0 ? 1 : -1, -2);
        if (float(rng, 0, 1) > 0.4) st.box(x + w * 0.3, x + w * 0.3 + 0.6, h, h + float(rng, 3, 6), z - 0.3, z + 0.3, x < 0 ? 1 : -1, 0);
      }
      // 갈라진 아스팔트
      st.quad(40, [[-40, 0, 1.05], [40, 0, 1.05], [40, 0, 40], [-40, 0, 40]], hsl(230, 10, 16), 1.05);
      const cracks: string[] = [];
      for (let i = 0; i < 9; i += 1) {
        let q = cam.p(float(rng, -6, 6), 0, float(rng, 2, 10));
        let d = `M${n(q.x)} ${n(q.y)}`;
        for (let k = 0; k < 5; k += 1) {
          q = { x: q.x + float(rng, -40, 40), y: q.y + float(rng, -14, 14) };
          d += `L${n(q.x)} ${n(q.y)}`;
        }
        cracks.push(d);
      }
      st.at(39, `<path d="${cracks.join('')}" stroke="${p.glow}" stroke-width="2" fill="none" opacity=".75"/>`);
      st.fx.push(`<path class="flick" d="M420 190l-24 70l20 -6l-30 90M640 200l20 60l-16 -2l26 80" stroke="${p.hot}" stroke-width="2.6" fill="none"/>`, motes(st, 20));
    },
  },

  gate_foundry: {
    element: 'fire',
    mood: { h: 18, s: 30, l: 12, fh: 20, fs: 50, fl: 26, light: H.fire },
    cam: [512, 300, 420, 2, 1, 22],
    build(st) {
      const { cam, paint: p, rng } = st;
      st.back.push(`<rect width="${GW}" height="${GH}" fill="${hsl(14, 40, 6)}"/>`);
      hall(st, { halfW: 8, height: 9, depth: 20, colStep: 5, colX: 7, colKind: 'steel', ceiling: 'truss', floor: 'grate' });
      // 용광로 — 안쪽 벽 앞의 거대한 원통
      const fz = 14;
      st.box(-3.4, 3.4, 0, 8.4, fz - 2, fz + 2, 0, 4);
      // 굴뚝
      st.box(-1.2, 1.2, 8.4, 12, fz - 1, fz + 1, 0, 2);
      const mouth = cam.p(0, 2.4, fz - 2.05);
      const mr = cam.s(fz) * 1.9;
      st.at(fz - 2.1, `<path class="pulse" d="M${n(mouth.x - mr)} ${n(mouth.y + mr * 0.5)}L${n(mouth.x - mr)} ${n(mouth.y)}Q${n(mouth.x)} ${n(mouth.y - mr)} ${n(mouth.x + mr)} ${n(mouth.y)}L${n(mouth.x + mr)} ${n(mouth.y + mr * 0.5)}Z" fill="${p.hot}" stroke="${p.line(0.3)}" stroke-width="3"/>`);
      // 쇳물 홈통
      const trough = [cam.p(-0.7, 0.4, fz - 2.1), cam.p(0.7, 0.4, fz - 2.1), cam.p(0.9, 0.05, 5), cam.p(-0.9, 0.05, 5)];
      const melt = [cam.p(-0.45, 0.42, fz - 2.1), cam.p(0.45, 0.42, fz - 2.1), cam.p(0.6, 0.07, 5), cam.p(-0.6, 0.07, 5)];
      st.at(5, shape(trough, p.at(0.2, 4), p.line(0.1), 3) + `<g class="flick">${shape(melt, p.glow)}</g>`);
      // 쇳물 웅덩이
      const mp = cam.p(0, 0.02, 4.4);
      st.at(4.3, `<ellipse cx="${n(mp.x)}" cy="${n(mp.y)}" rx="${n(cam.s(4.4) * 1.6)}" ry="${n(cam.s(4.4) * 0.3)}" fill="${p.glow}" stroke="${p.line(0.1)}" stroke-width="3"/><ellipse cx="${n(mp.x)}" cy="${n(mp.y)}" rx="${n(cam.s(4.4) * 1)}" ry="${n(cam.s(4.4) * 0.16)}" fill="${p.hot}"/>`);
      st.fx.push(pool(st, mp.x, mp.y, 420, 140, 0.8));
      // 갠트리 크레인
      const g1 = cam.p(-8, 7, 8);
      const g2 = cam.p(8, 7, 8);
      st.at(7.5, `<rect x="${n(g1.x)}" y="${n(g1.y - 14)}" width="${n(g2.x - g1.x)}" height="28" fill="${p.at(0.2, 6)}" stroke="${p.line(0.2)}" stroke-width="3"/><path d="M${n(g1.x)} ${n(g1.y - 14)}${Array.from({ length: 14 }, (_, k) => `l${n((g2.x - g1.x) / 14)} ${k % 2 ? -28 : 28}`).join('')}" stroke="${p.line(0.2)}" stroke-width="2" fill="none"/>`);
      const hook = cam.p(2, 7, 8);
      st.at(7.4, `<path d="M${n(hook.x)} ${n(hook.y + 14)}l0 120" stroke="${p.line(0.2)}" stroke-width="3"/><rect x="${n(hook.x - 26)}" y="${n(hook.y + 134)}" width="52" height="40" fill="${p.at(0.2, 4)}" stroke="${p.line(0.2)}" stroke-width="3"/>`);
      st.fx.push(pool(st, mouth.x, mouth.y + 80, 460, 260, 0.75));
      // 불티
      const sparks: string[] = [];
      for (let i = 0; i < 50; i += 1) sparks.push(`<circle class="mote m${i % 4}" cx="${n(float(rng, 200, 820))}" cy="${n(float(rng, 100, 520))}" r="${n(float(rng, 1, 2.6))}"/>`);
      st.fx.push(`<g>${sparks.join('')}</g>`);
      // 아지랑이
      st.fx.push(fogBand(200, 160, 0.35, 'drift'));
    },
  },

  gate_cathedral: {
    element: 'holy',
    mood: { h: 236, s: 20, l: 12, fh: 250, fs: 26, fl: 28, light: H.holy },
    cam: [512, 330, 400, 1.6, 1, 26],
    build(st) {
      const { cam, paint: p, rng } = st;
      st.back.push(`<rect width="${GW}" height="${GH}" fill="${hsl(240, 30, 6)}"/>`);
      hall(st, { halfW: 6, height: 9, depth: 24, colStep: 3.4, colX: 4, colKind: 'gothic', ceiling: 'vault', floor: 'tiles' });
      // 장미창 — 깨진 채로
      const rc = cam.p(0, 7, 23.9);
      const rr = cam.s(24) * 2.4;
      const petals: string[] = [];
      for (let k = 0; k < 12; k += 1) {
        const a = (k / 12) * Math.PI * 2;
        const hue = [H.holy, 210, 340, 140][k % 4] ?? H.holy;
        if (k === 3 || k === 4) continue; // 깨진 자리
        petals.push(`<path d="M${n(rc.x)} ${n(rc.y)}L${n(rc.x + Math.cos(a) * rr)} ${n(rc.y + Math.sin(a) * rr)}A${n(rr)} ${n(rr)} 0 0 1 ${n(rc.x + Math.cos(a + 0.52) * rr)} ${n(rc.y + Math.sin(a + 0.52) * rr)}Z" fill="${hsl(hue, 70, 56)}" stroke="${p.line(0.7)}" stroke-width="2"/>`);
      }
      st.at(23.8, `<circle cx="${n(rc.x)}" cy="${n(rc.y)}" r="${n(rr * 1.08)}" fill="${p.line(0.7)}"/><g class="flick">${petals.join('')}</g><circle cx="${n(rc.x)}" cy="${n(rc.y)}" r="${n(rr * 0.2)}" fill="${p.hot}"/>`);
      st.fx.push(`<g class="beam" opacity=".28">${shape([{ x: rc.x - rr * 0.5, y: rc.y }, { x: rc.x + rr * 0.5, y: rc.y }, { x: rc.x + 220, y: GH }, { x: rc.x - 220, y: GH }], p.hot)}</g>`);
      // 신도석
      for (let z = 4; z < 18; z += 1.4) {
        for (const sx of [-1, 1]) st.box(sx * 0.9, sx * 3.4, 0, 0.8, z - 0.25, z + 0.25, -sx, -2);
      }
      // 아직 타는 촛불
      const candles: string[] = [];
      for (let i = 0; i < 30; i += 1) {
        const z = float(rng, 3, 20);
        const x = (i % 2 ? 1 : -1) * float(rng, 3.6, 5.6);
        const b = cam.p(x, 0.9, z);
        const h = cam.s(z) * 0.3;
        candles.push(`<rect x="${n(b.x - 1.5)}" y="${n(b.y - h)}" width="3" height="${n(h)}" fill="${hsl(44, 30, 86)}"/><circle class="flick" cx="${n(b.x)}" cy="${n(b.y - h - 3)}" r="${n(Math.max(1.6, cam.s(z) * 0.05))}" fill="${hsl(40, 96, 66)}"/>`);
      }
      st.fx.push(candles.join(''));
      // 제단 위 균열
      const c = cam.p(0, 2.4, 21);
      st.at(21.3, pool(st, c.x, c.y, 200, 180, 0.9));
      st.at(21.2, tear(st, c.x, c.y, 110, 18));
      st.box(-1.6, 1.6, 0, 1.1, 20, 21, 0, 6);
      st.fx.push(motes(st, 16));
    },
  },

  gate_glacier: {
    element: 'ice',
    mood: { h: 200, s: 40, l: 22, fh: 196, fs: 50, fl: 62, light: H.ice },
    cam: [512, 320, 400, 1.6, 1, 26],
    build(st) {
      const { cam, paint: p, rng } = st;
      st.back.push(`<rect width="${GW}" height="${GH}" fill="${hsl(200, 50, 50)}"/>`);
      // 얼음 벽 결정
      for (let i = 0; i < 30; i += 1) {
        const z = float(rng, 6, 25);
        const sx = i % 2 ? 1 : -1;
        const x = sx * float(rng, 3, 9);
        const b = cam.p(x, 0, z);
        const s = cam.s(z) * float(rng, 2, 5);
        const lean = float(rng, -0.3, 0.3) * s;
        st.at(z, shape([{ x: b.x - s * 0.3, y: b.y }, { x: b.x + lean, y: b.y - s }, { x: b.x + s * 0.3, y: b.y }], p.at(cam.t(z)), p.line(cam.t(z)), st.sw(z)) + shape([{ x: b.x - s * 0.05, y: b.y }, { x: b.x + lean, y: b.y - s * 0.95 }, { x: b.x + s * 0.2, y: b.y }], p.lit(cam.t(z)), 'none', 0, ' opacity=".6"'));
      }
      st.quad(30, [[-30, 0, 1.05], [30, 0, 1.05], [30, 0, 26], [-30, 0, 26]], p.at(0.2, 18), 1.05);
      // 얼어붙은 사람들 — 죽은 자리에 선 채로
      for (const [x, z, pose] of [[-1.8, 7, 'reach'], [2.2, 9, 'stand'], [-0.6, 13, 'stand'], [1, 16, 'reach']] as const) {
        const iceFill = hsl(200, 40, 70);
        st.at(z, figure(st, x, z, 1.75, hsl(210, 24, 30), pose));
        const b = cam.p(x, 0, z);
        const s = cam.s(z) * 2;
        st.at(z - 0.01, `<path d="M${n(b.x - s * 0.28)} ${n(b.y)}L${n(b.x - s * 0.22)} ${n(b.y - s)}L${n(b.x + s * 0.24)} ${n(b.y - s * 1.06)}L${n(b.x + s * 0.3)} ${n(b.y)}Z" fill="${iceFill}" opacity=".45" stroke="${p.line(cam.t(z))}" stroke-width="${n(st.sw(z, 2))}"/>`);
      }
      const c = cam.p(0, 2.4, 22);
      st.at(22.2, pool(st, c.x, c.y, 220, 200, 0.9));
      st.at(22.1, tear(st, c.x, c.y, 130, 22));
      cavernFrame(st, p.at(0.05, 6), { stalactites: true, icy: true });
      // 눈보라
      const snow: string[] = [];
      for (let i = 0; i < 80; i += 1) snow.push(`<circle cx="${n(float(rng, 0, GW))}" cy="${n(float(rng, 0, GH))}" r="${n(float(rng, 0.8, 2.4))}"/>`);
      st.fx.push(`<g class="drift" fill="#fff" opacity=".7">${snow.join('')}</g>`);
    },
  },

  // ── B급 ──────────────────────────────────────────────────────────────
  gate_nest: {
    element: 'fire',
    mood: { h: 14, s: 30, l: 12, fh: 16, fs: 50, fl: 24, light: H.fire },
    cam: [512, 310, 380, 2.4, 1, 26],
    build(st) {
      const { cam, paint: p, rng } = st;
      st.back.push(`<rect width="${GW}" height="${GH}" fill="${hsl(10, 40, 7)}"/>`);
      st.quad(30, [[-30, 0, 1.05], [30, 0, 1.05], [30, 0, 26], [-30, 0, 26]], p.at(0.2), 1.05);
      // 용암 맥
      const veins: string[] = [];
      for (let i = 0; i < 12; i += 1) {
        let q = cam.p(float(rng, -8, 8), 0, float(rng, 2, 20));
        let d = `M${n(q.x)} ${n(q.y)}`;
        for (let k = 0; k < 6; k += 1) {
          q = { x: q.x + float(rng, -50, 50), y: q.y + float(rng, -8, 12) };
          d += `L${n(q.x)} ${n(q.y)}`;
        }
        veins.push(d);
      }
      st.at(25, `<path class="flick" d="${veins.join('')}" stroke="${p.glow}" stroke-width="4" fill="none"/><path d="${veins.join('')}" stroke="${p.hot}" stroke-width="1.4" fill="none"/>`);
      // 둥지 — 거대한 돌과 뼈로 엮인 원
      const nz = 13;
      const ring: Pt[] = [];
      const inner: Pt[] = [];
      for (let k = 0; k <= 24; k += 1) {
        const a = (k / 24) * Math.PI * 2;
        ring.push(cam.p(Math.cos(a) * 5, 0.8 + Math.sin(a * 3) * 0.2, nz + Math.sin(a) * 3));
        inner.push(cam.p(Math.cos(a) * 3.6, 0.3, nz + Math.sin(a) * 2.1));
      }
      st.at(nz + 3, shape(ring, p.at(cam.t(nz), 6), p.line(cam.t(nz)), st.sw(nz)) + shape(inner, p.at(cam.t(nz), -6), p.line(cam.t(nz)), st.sw(nz, 2)));
      // 깨진 알
      for (const [x, z] of [[-1.4, 12.6], [1.2, 13.4], [0, 14.4]] as const) {
        const b = cam.p(x, 0.4, z);
        const s = cam.s(z);
        st.at(z, `<path d="M${n(b.x - s * 0.5)} ${n(b.y)}Q${n(b.x - s * 0.55)} ${n(b.y - s * 1.2)} ${n(b.x)} ${n(b.y - s * 1.3)}Q${n(b.x + s * 0.55)} ${n(b.y - s * 1.2)} ${n(b.x + s * 0.5)} ${n(b.y)}Z" fill="${hsl(30, 30, 70)}" stroke="${p.line(cam.t(z))}" stroke-width="${n(st.sw(z))}"/><path d="M${n(b.x - s * 0.5)} ${n(b.y - s * 0.7)}l${n(s * 0.25)} ${n(-s * 0.2)}l${n(s * 0.2)} ${n(s * 0.25)}l${n(s * 0.22)} ${n(-s * 0.3)}l${n(s * 0.3)} ${n(s * 0.25)}" stroke="${p.line(cam.t(z))}" stroke-width="${n(st.sw(z, 2))}" fill="none"/>`);
      }
      // 발톱 자국
      const claws: string[] = [];
      for (const sx of [-1, 1]) {
        for (let k = 0; k < 4; k += 1) {
          const x0 = sx > 0 ? 840 : 120;
          claws.push(`<path d="M${n(x0 + k * 22 * sx)} ${n(130 + k * 8)}l${n(sx * 40)} 200" stroke="${p.hot}" stroke-width="5" opacity=".55"/>`);
        }
      }
      const c = cam.p(0, 3.4, 22);
      st.at(22.2, pool(st, c.x, c.y, 240, 200, 0.85));
      st.at(22.1, portal(st, c.x, c.y, 50, 70));
      st.fx.push(pool(st, 512, cam.p(0, 0, nz).y, 340, 80, 0.6));
      cavernFrame(st, p.at(0.05, -2), { stalactites: true });
      st.front.push(claws.join(''));
      st.fx.push(motes(st, 30));
    },
  },

  gate_citadel: {
    element: 'lightning',
    mood: { h: 222, s: 18, l: 22, fh: 210, fs: 40, fl: 66, light: H.lightning, skyTop: [222, 54, 40], skyLow: [200, 60, 80] },
    cam: [512, 420, 380, 2, 1, 40],
    build(st) {
      const { cam, paint: p, rng } = st;
      sky(st, hsl(224, 54, 36), hsl(204, 60, 82), 420);
      // 아래의 구름 바다
      const clouds: string[] = [];
      for (let i = 0; i < 18; i += 1) {
        const x = float(rng, -60, GW + 60);
        const y = float(rng, 430, GH + 20);
        const r = float(rng, 50, 120);
        clouds.push(`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(r * 1.6)}" ry="${n(r * 0.6)}"/>`);
      }
      st.back.push(`<g class="drift" fill="${hsl(210, 40, 94)}" stroke="${p.line(0.7)}" stroke-width="1.5">${clouds.join('')}</g>`);
      // 떠다니는 성곽 조각들
      const chunk = (x: number, y: number, z: number, w: number, h: number, crenel: boolean) => {
        st.box(x - w, x + w, y, y + h, z - w * 0.7, z + w * 0.7, x < 0 ? 1 : -1, 0);
        if (crenel) for (let k = -2; k <= 2; k += 1) st.box(x + k * w * 0.4 - w * 0.12, x + k * w * 0.4 + w * 0.12, y + h, y + h + w * 0.3, z - w * 0.7, z - w * 0.5, 0, 2);
        // 아래로 매달린 깨진 바위
        const b1 = cam.p(x - w, y, z - w * 0.7);
        const b2 = cam.p(x + w, y, z - w * 0.7);
        const tip = cam.p(x + float(rng, -w * 0.3, w * 0.3), y - h * 1.2, z);
        st.at(z + w, shape([b1, b2, tip], p.at(cam.t(z), -8), p.line(cam.t(z)), st.sw(z)));
      };
      chunk(-7, 3, 14, 3, 2.4, true);
      chunk(6, 4.5, 18, 2.4, 2, true);
      chunk(-2, 7, 26, 2, 1.6, false);
      chunk(10, 1, 10, 1.8, 1.4, false);
      chunk(0, -1, 9, 3.6, 1.6, true);
      // 탑
      st.box(-8.4, -6.8, 5.4, 11, 13.2, 14.8, 1, 2);
      const spire = [cam.p(-8.8, 11, 13.2), cam.p(-7.6, 13.6, 14), cam.p(-6.4, 11, 13.2)];
      st.at(13, shape(spire, p.at(0.4, -4), p.line(0.4), 2.4));
      st.fx.push(tear(st, 640, 150, 180, 26), beams(st, 640, 150, 9, 360), `<path class="flick" d="M640 240l-26 60l22 -6l-30 70" stroke="${p.hot}" stroke-width="3" fill="none"/>`);
    },
  },

  gate_abyssgate: {
    element: 'shadow',
    mood: { h: 262, s: 16, l: 9, fh: 270, fs: 26, fl: 18, light: 284 },
    cam: [512, 360, 340, 1.6, 1, 30],
    build(st) {
      const { cam, paint: p, rng } = st;
      st.back.push(`<rect width="${GW}" height="${GH}" fill="${hsl(266, 30, 4)}"/>`);
      st.quad(32, [[-30, 0, 1.05], [30, 0, 1.05], [30, 0, 30], [-30, 0, 30]], p.at(0.2, 2), 1.05);
      // 거대한 검은 문틀
      const dz = 20;
      st.box(-9, -5, 0, 20, dz - 1, dz + 1, 1, 0);
      st.box(5, 9, 0, 20, dz - 1, dz + 1, -1, 0);
      st.box(-9, 9, 20, 24, dz - 1, dz + 1, 0, 2);
      // 문틀의 룬
      const runes: string[] = [];
      for (let k = 0; k < 14; k += 1) {
        const side = k % 2 ? 7 : -7;
        const q = cam.p(side, 1.5 + (k >> 1) * 2.6, dz - 1.02);
        runes.push(`<path d="M${n(q.x - 6)} ${n(q.y)}l6 -9l6 9l-6 9z"/>`);
      }
      st.at(dz - 1.1, `<g class="flick" fill="${p.glow}">${runes.join('')}</g>`);
      // 문 너머: 아무것도 안 보이는 어둠
      const a = cam.p(-5, 0, dz);
      const b = cam.p(5, 20, dz);
      st.at(dz + 0.5, `<rect x="${n(a.x)}" y="${n(b.y)}" width="${n(b.x - a.x)}" height="${n(a.y - b.y)}" fill="#000"/>`);
      st.at(dz + 0.4, `<g class="pulse"><rect x="${n(a.x + 4)}" y="${n(b.y + 4)}" width="${n(b.x - a.x - 8)}" height="${n(a.y - b.y - 8)}" fill="none" stroke="${p.glow}" stroke-width="3" opacity=".7"/></g>`);
      // 계측 장비 — 협회의 측정탑
      for (const x of [-3, 3.4]) {
        st.box(x - 0.2, x + 0.2, 0, 2.4, 6 - 0.2, 6 + 0.2, x < 0 ? 1 : -1, 6);
        const top = cam.p(x, 2.5, 6);
        st.at(5.7, `<circle class="flick" cx="${n(top.x)}" cy="${n(top.y)}" r="${n(cam.s(6) * 0.14)}" fill="${hsl(0, 90, 60)}"/>`);
      }
      // 바닥으로 번지는 보랏빛
      st.fx.push(pool(st, 512, cam.p(0, 0, dz).y, 300, 50, 0.8));
      // 조그만 사람 실루엣 — 규모감
      st.at(9, figure(st, -0.6, 9, 1.75, hsl(260, 20, 14)));
      st.at(9.4, figure(st, 0.4, 9.4, 1.75, hsl(260, 20, 14)));
      st.fx.push(motes(st, 18, 100, 500), fogBand(cam.p(0, 0.3, 14).y, 90, 0.6, 'drift'));
      void rng;
    },
  },

  // ── A급 ──────────────────────────────────────────────────────────────
  gate_throne: {
    element: 'shadow',
    mood: { h: 280, s: 20, l: 10, fh: 300, fs: 26, fl: 24, light: 44 },
    cam: [512, 330, 400, 1.7, 1, 30],
    build(st) {
      const { cam, paint: p, rng } = st;
      st.back.push(`<rect width="${GW}" height="${GH}" fill="${hsl(290, 30, 5)}"/>`);
      hall(st, { halfW: 8, height: 12, depth: 28, colStep: 4, colX: 5, colKind: 'round', ceiling: 'none', floor: 'tiles' });
      // 붉은 융단
      st.quad(27, [[-1.4, 0.01, 1.05], [1.4, 0.01, 1.05], [1.4, 0.01, 24], [-1.4, 0.01, 24]], hsl(350, 50, 24), 1.05);
      // 찢어진 깃발
      for (let z = 22; z > 4; z -= 4) {
        for (const sx of [-1, 1]) {
          const top = cam.p(sx * 5, 10, z);
          const s = cam.s(z);
          const w = s * 0.9;
          const h = s * 4;
          st.at(z - 0.3, `<path d="M${n(top.x - w / 2)} ${n(top.y)}L${n(top.x + w / 2)} ${n(top.y)}L${n(top.x + w / 2)} ${n(top.y + h)}L${n(top.x + w * 0.1)} ${n(top.y + h * 0.82)}L${n(top.x - w * 0.2)} ${n(top.y + h * 0.95)}L${n(top.x - w / 2)} ${n(top.y + h * 0.7)}Z" fill="${hsl(350, 46, 26)}" stroke="${p.line(cam.t(z))}" stroke-width="${n(st.sw(z, 2))}"/><circle cx="${n(top.x)}" cy="${n(top.y + h * 0.3)}" r="${n(w * 0.22)}" fill="${hsl(44, 70, 54)}"/>`);
        }
      }
      // 옥좌와 계단
      const tz = 25;
      for (let i = 0; i < 4; i += 1) st.box(-3 + i * 0.4, 3 - i * 0.4, i * 0.4, (i + 1) * 0.4, tz - 2 + i * 0.4, tz + 2, 0, 4);
      st.box(-1.2, 1.2, 1.6, 2.4, tz - 0.4, tz + 0.6, 0, -4);
      const back = [cam.p(-1.4, 1.6, tz + 0.6), cam.p(-1.4, 5.4, tz + 0.6), cam.p(-0.5, 6.2, tz + 0.6), cam.p(0, 5.6, tz + 0.6), cam.p(0.5, 6.2, tz + 0.6), cam.p(1.4, 5.4, tz + 0.6), cam.p(1.4, 1.6, tz + 0.6)];
      st.at(tz + 0.5, shape(back, hsl(44, 50, 36), p.line(0.7), 2.4));
      // 아직 앉아 있는 왕관 쓴 형체
      st.at(tz - 0.5, figure(st, 0, tz - 0.2, 2.1, hsl(290, 20, 10), 'seated'));
      const crown = cam.p(0, 3.85, tz - 0.2);
      const cs = cam.s(tz) * 0.3;
      st.at(tz - 0.6, `<path d="M${n(crown.x - cs)} ${n(crown.y)}l0 ${n(-cs * 0.7)}l${n(cs * 0.5)} ${n(cs * 0.4)}l${n(cs * 0.5)} ${n(-cs * 0.6)}l${n(cs * 0.5)} ${n(cs * 0.6)}l${n(cs * 0.5)} ${n(-cs * 0.4)}l0 ${n(cs * 0.7)}z" fill="${hsl(44, 90, 60)}" stroke="${p.line(0.7)}" stroke-width="1.5"/>`);
      // 눈빛
      const eye = cam.p(0, 3.5, tz - 0.3);
      st.at(tz - 0.7, `<g class="flick"><circle cx="${n(eye.x - 3)}" cy="${n(eye.y)}" r="1.8" fill="${hsl(H.shadow, 90, 70)}"/><circle cx="${n(eye.x + 3)}" cy="${n(eye.y)}" r="1.8" fill="${hsl(H.shadow, 90, 70)}"/></g>`);
      // 옥좌 뒤의 균열
      const c = cam.p(0, 7.4, tz + 1.5);
      st.at(tz + 2, pool(st, c.x, c.y, 260, 240, 0.85));
      st.at(tz + 1.9, tear(st, c.x, c.y, 200, 34, true));
      st.fx.push(beams(st, c.x, c.y, 10, 420), motes(st, 18));
      void rng;
    },
  },

  gate_void: {
    element: 'shadow',
    mood: { h: 270, s: 26, l: 14, fh: 290, fs: 40, fl: 34, light: 300 },
    cam: [512, 288, 380, 1.6, 1, 34],
    build(st) {
      const { cam, paint: p, rng } = st;
      st.defs.push(`<radialGradient id="voidbg" cx=".5" cy=".5" r=".7"><stop offset="0" stop-color="${hsl(300, 50, 30)}"/><stop offset="1" stop-color="${hsl(262, 40, 4)}"/></radialGradient>`);
      st.back.push(`<rect width="${GW}" height="${GH}" fill="url(#voidbg)"/>`, stars(rng, 80, GH, hsl(300, 60, 86)));
      // 바닥도 지평선도 없이 떠 있는 건축 조각 — 복도의 잔해가 소실점으로 이어진다
      for (let z = 32; z > 2; z -= 2.2) {
        const t = cam.t(z);
        const rot = float(rng, -20, 20);
        const pieces = int(rng, 1, 3);
        for (let k = 0; k < pieces; k += 1) {
          const sx = k % 2 ? 1 : -1;
          const x = sx * float(rng, 2.4, 4.2);
          const y = float(rng, -1.5, 4.5);
          const base = cam.p(x, y, z);
          const s = cam.s(z);
          const w = s * float(rng, 0.8, 2.2);
          const h = s * float(rng, 0.3, 1.8);
          st.at(z, `<g transform="rotate(${n(rot)} ${n(base.x)} ${n(base.y)})"><rect x="${n(base.x - w / 2)}" y="${n(base.y - h)}" width="${n(w)}" height="${n(h)}" fill="${p.at(t)}" stroke="${p.line(t)}" stroke-width="${n(st.sw(z))}"/><rect x="${n(base.x - w / 2)}" y="${n(base.y - h)}" width="${n(w)}" height="${n(Math.max(2, h * 0.16))}" fill="${p.lit(t)}"/></g>`);
        }
        // 떠다니는 문틀 — 복도의 기억
        if (z % 6 < 2.2) {
          const a = cam.p(-2, -0.4, z);
          const b = cam.p(2, 4, z);
          st.at(z - 0.1, `<rect x="${n(a.x)}" y="${n(b.y)}" width="${n(b.x - a.x)}" height="${n(a.y - b.y)}" fill="none" stroke="${p.at(t, 6)}" stroke-width="${n(cam.s(z) * 0.24)}" transform="rotate(${n(rot * 0.3)} ${n((a.x + b.x) / 2)} ${n((a.y + b.y) / 2)})"/>`);
        }
      }
      // 서로 다른 시간을 가리키는 시계 바늘 조각
      const clocks: string[] = [];
      for (let i = 0; i < 5; i += 1) {
        const x = float(rng, 120, 900);
        const y = float(rng, 80, 480);
        const r = float(rng, 14, 30);
        const a1 = float(rng, 0, Math.PI * 2);
        const a2 = float(rng, 0, Math.PI * 2);
        clocks.push(`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="none" stroke="${p.rim}" stroke-width="2"/><path d="M${n(x)} ${n(y)}l${n(Math.cos(a1) * r * 0.8)} ${n(Math.sin(a1) * r * 0.8)}M${n(x)} ${n(y)}l${n(Math.cos(a2) * r * 0.5)} ${n(Math.sin(a2) * r * 0.5)}" stroke="${p.rim}" stroke-width="2"/>`);
      }
      st.fx.push(`<g class="drift" opacity=".5">${clocks.join('')}</g>`);
      st.fx.push(portal(st, 512, 288, 40, 40), beams(st, 512, 288, 14, 520), motes(st, 24));
    },
  },

  // ── S급 ──────────────────────────────────────────────────────────────
  gate_apex: {
    element: 'holy',
    mood: { h: 220, s: 20, l: 12, fh: 40, fs: 40, fl: 50, light: H.holy, skyTop: [234, 50, 10], skyLow: [36, 60, 50] },
    cam: [512, 470, 300, 30, 1, 60],
    build(st) {
      const { cam, paint: p, rng } = st;
      sky(st, hsl(236, 50, 9), hsl(34, 64, 52), 470);
      st.back.push(stars(rng, 70, 300));
      // 도시의 불빛 — 아주 작게, 아래로
      const city: string[] = [];
      let x = -10;
      while (x < GW + 10) {
        const w = float(rng, 10, 28);
        const h = float(rng, 12, 60);
        city.push(`<rect x="${n(x)}" y="${n(500 - h)}" width="${n(w)}" height="${n(h + 80)}"/>`);
        x += w + float(rng, 1, 6);
      }
      st.back.push(`<g fill="${p.at(0.4)}" stroke="${p.line(0.5)}" stroke-width="1">${city.join('')}</g>`);
      const lights: string[] = [];
      for (let i = 0; i < 160; i += 1) lights.push(`<rect x="${n(float(rng, 0, GW))}" y="${n(float(rng, 450, 560))}" width="2" height="2"/>`);
      st.back.push(`<g fill="${hsl(40, 90, 70)}" opacity=".7">${lights.join('')}</g>`);
      // 2km 통제구역 펜스 — 빈 원
      const fence: Pt[] = [];
      for (let i = 0; i <= 48; i += 1) {
        const a = (i / 48) * Math.PI * 2;
        fence.push({ x: 512 + Math.cos(a) * 340, y: 520 + Math.sin(a) * 40 });
      }
      st.back.push(`<path d="${poly(fence)}" fill="${hsl(220, 20, 8)}" stroke="${hsl(0, 80, 56)}" stroke-width="2" stroke-dasharray="6 6" opacity=".9"/>`);
      // 하늘에 선 거대한 균열 — 화면을 세로로 가른다
      st.back.push(pool(st, 512, 260, 560, 360, 0.95));
      st.fx.push(beams(st, 512, 260, 18, 700));
      st.fx.push(tear(st, 512, 250, 460, 80));
      // 균열 둘레의 떠오르는 파편
      const shards: string[] = [];
      for (let i = 0; i < 26; i += 1) {
        const a = float(rng, 0, Math.PI * 2);
        const r = float(rng, 100, 300);
        const sx = 512 + Math.cos(a) * r;
        const sy = 260 + Math.sin(a) * r * 0.9;
        const s = float(rng, 4, 14);
        shards.push(`<path d="M${n(sx)} ${n(sy - s)}l${n(s * 0.6)} ${n(s)}l${n(-s * 0.6)} ${n(s * 0.6)}l${n(-s * 0.5)} ${n(-s)}z"/>`);
      }
      st.fx.push(`<g class="drift" fill="${p.at(0.3, 10)}" stroke="${p.line(0.3)}" stroke-width="1.5">${shards.join('')}</g>`);
      // 전경 — 지켜보는 헌터들
      const ridge = [{ x: -20, y: GH + 20 }, { x: -20, y: 520 }, { x: 300, y: 540 }, { x: 420, y: 560 }, { x: 1044, y: 548 }, { x: 1044, y: GH + 20 }];
      st.front.push(shape(ridge, p.at(0, -4), p.line(0), 3));
      for (const [fx, h] of [[160, 74], [196, 70], [870, 80]] as const) {
        st.front.push(`<path d="M${fx - 9} 540L${fx - 7} ${540 - h * 0.62}L${fx + 7} ${540 - h * 0.62}L${fx + 9} 540Z" fill="${hsl(220, 30, 6)}"/><circle cx="${fx}" cy="${n(540 - h * 0.75)}" r="${n(h * 0.1)}" fill="${hsl(220, 30, 6)}"/>`);
      }
      void cam;
    },
  },

  gate_calamity: {
    element: 'fire',
    mood: { h: 8, s: 30, l: 12, fh: 14, fs: 60, fl: 30, light: H.fire, skyTop: [350, 50, 8], skyLow: [16, 70, 36] },
    cam: [512, 400, 340, 6, 1, 50],
    build(st) {
      const { cam, paint: p, rng } = st;
      sky(st, hsl(350, 50, 7), hsl(16, 70, 34), 400);
      // 빨려 드는 소용돌이 — 땅과 건물이 균열로 끌려간다
      const cx = 540;
      const cy = 220;
      const swirl: string[] = [];
      for (let k = 0; k < 7; k += 1) {
        const r0 = 60 + k * 70;
        const a0 = k * 0.9;
        let d = '';
        for (let i = 0; i <= 40; i += 1) {
          const a = a0 + (i / 40) * Math.PI * 1.6;
          const r = r0 * (1 - i / 60);
          const x = cx + Math.cos(a) * r * 1.4;
          const y = cy + Math.sin(a) * r * 0.6;
          d += `${i ? 'L' : 'M'}${n(x)} ${n(y)}`;
        }
        swirl.push(d);
      }
      st.back.push(`<path d="${swirl.join('')}" stroke="${p.glow}" stroke-width="5" fill="none" opacity=".35"/>`);
      st.back.push(pool(st, cx, cy, 620, 380, 1));
      // 찢어진 땅
      st.quad(60, [[-60, 0, 1.05], [60, 0, 1.05], [60, 0, 50], [-60, 0, 50]], p.at(0.25), 1.05);
      // 갈라진 땅 — 균열 바로 아래에서 앞으로 번져 온다
      const left: Pt[] = [];
      const right: Pt[] = [];
      for (let i = 0; i <= 12; i += 1) {
        const z = 46 - i * 3.4;
        const half = 0.4 + i * 0.38;
        left.push(cam.p(-half + float(rng, -0.3, 0.3), 0.01, z));
        right.push(cam.p(half + float(rng, -0.3, 0.3), 0.01, z));
      }
      const chasm = [...left, ...right.reverse()];
      const core = chasm.map((q) => ({ x: cam.vx + (q.x - cam.vx) * 0.35, y: q.y }));
      st.at(55, shape(chasm, p.glow, p.line(0.2), 3) + shape(core, p.hot));
      // 끌려 올라가는 건물 잔해
      const debris: string[] = [];
      for (let i = 0; i < 34; i += 1) {
        const t = float(rng, 0, 1);
        const a = float(rng, 0, Math.PI * 2);
        const r = 80 + t * 420;
        const x = cx + Math.cos(a) * r * 1.3;
        const y = cy + Math.sin(a) * r * 0.55 + t * 60;
        const w = 6 + t * 30;
        const h = 4 + t * 22;
        debris.push(`<rect x="${n(x - w / 2)}" y="${n(y - h / 2)}" width="${n(w)}" height="${n(h)}" transform="rotate(${n(float(rng, -60, 60))} ${n(x)} ${n(y)})"/>`);
      }
      st.fx.push(`<g class="drift" fill="${p.at(0.2, 4)}" stroke="${p.line(0.2)}" stroke-width="1.5">${debris.join('')}</g>`);
      // 하늘의 상처 — 세로로 크게, 벌어지는 중
      st.fx.push(tear(st, cx, cy, 420, 110), beams(st, cx, cy, 20, 760));
      // 기울어진 건물 — 균열 쪽으로
      for (const [x, z, lean] of [[-14, 18, 14], [16, 22, -16], [-24, 30, 10], [26, 34, -10]] as const) {
        const b = cam.p(x, 0, z);
        const s = cam.s(z);
        const w = s * 3;
        const h = s * float(rng, 8, 12);
        const winds: string[] = [];
        for (let r = 1; r < 6; r += 1) winds.push(`<rect x="${n(b.x - w * 0.3)}" y="${n(b.y - h * (r / 6))}" width="${n(w * 0.6)}" height="${n(Math.max(2, s * 0.3))}" fill="${p.glow}" opacity=".6"/>`);
        st.at(z, `<g transform="rotate(${lean} ${n(b.x)} ${n(b.y)})"><rect x="${n(b.x - w / 2)}" y="${n(b.y - h)}" width="${n(w)}" height="${n(h)}" fill="${p.at(cam.t(z))}" stroke="${p.line(cam.t(z))}" stroke-width="${n(st.sw(z))}"/>${winds.join('')}</g>`);
      }
      st.fx.push(motes(st, 36));
    },
  },
};

/** SETS 에 없는 게이트가 생겨도 멈추지 않는다 — 등급에 맞는 기본 동굴 */
const FALLBACK: GateSet = {
  element: 'earth',
  mood: { h: 30, s: 16, l: 13, fh: 30, fs: 24, fl: 26, light: H.earth },
  cam: [512, 300, 420, 1.5, 1, 24],
  build(st) {
    st.back.push(`<rect width="${GW}" height="${GH}" fill="${st.paint.at(1, -6)}"/>`);
    corridor(st, { section: 'arch', halfW: 2.8, height: 4, depth: 22, step: 2.6, floor: 'plain' });
    const c = st.cam.p(0, 1.6, 20);
    st.at(20.5, pool(st, c.x, c.y, 180, 160, 0.9));
    st.at(20.4, tear(st, c.x, c.y, 80, 16));
  },
};

export function hasGateSet(id: string): boolean {
  return id in SETS;
}

export function gateElement(id: string): Element {
  return (SETS[id] ?? FALLBACK).element;
}

export function gateSceneSvg(spec: GateSceneSpec): string {
  const set = SETS[spec.id] ?? FALLBACK;
  const rng = createRng(`art3:${spec.id}:scene`);
  const paint = new Paint(set.mood, RANK_POWER[spec.rank]);
  const [vx, vy, f, eye, near, far] = set.cam;
  const st = new Stage(rng, paint, new Camera(vx, vy, f, eye, near, far));
  set.build(st);
  return st.render(spec);
}

// ---------------------------------------------------------------------------
// 거점 — 협회 거리
// ---------------------------------------------------------------------------

export interface HubPlaceSpec {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * 협회 거리 그림. 건물 자리는 content/world.ts 의 숫자를 그대로 쓴다.
 * 글자 간판은 넣지 않는다 — 글꼴이 없는 기기에서 깨진다. 이름은 화면이 이름표로 붙인다.
 */
export function hubSceneSvg(places: readonly HubPlaceSpec[]): string {
  const rng = createRng('art3:hub:scene');
  const W = GW;
  const H = GH;
  const px = (pct: number) => (pct / 100) * W;
  const py = (pctFromBottom: number) => H - (pctFromBottom / 100) * H;
  const line = '#0b0a14';
  const parts: string[] = [];

  // 하늘 — 해 질 녘
  parts.push(`<defs>
<linearGradient id="hsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1440"/><stop offset=".45" stop-color="#5b2a6e"/><stop offset=".72" stop-color="#e0735a"/><stop offset="1" stop-color="#f6b26b"/></linearGradient>
<linearGradient id="hground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3350"/><stop offset="1" stop-color="#15121f"/></linearGradient>
<radialGradient id="hglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffffff" stop-opacity=".95"/><stop offset=".35" stop-color="#8ab4ff" stop-opacity=".6"/><stop offset="1" stop-color="#5a7cff" stop-opacity="0"/></radialGradient>
<linearGradient id="hglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2d4a7a"/><stop offset="1" stop-color="#14203a"/></linearGradient>
</defs>`);
  parts.push(`<rect width="${W}" height="${H}" fill="url(#hsky)"/>`);
  parts.push(stars(rng, 40, 140, '#fff'));
  parts.push(`<circle cx="840" cy="250" r="54" fill="#ffd9a0" opacity=".55"/>`);

  // 먼 빌딩 숲
  const far: string[] = [];
  const lights: string[] = [];
  let x = -10;
  while (x < W + 10) {
    const w = float(rng, 40, 90);
    const h = float(rng, 80, 210);
    far.push(`<rect x="${n(x)}" y="${n(330 - h)}" width="${n(w)}" height="${n(h + 80)}"/>`);
    for (let r = 0; r < h / 22; r += 1) for (let c = 0; c < w / 18; c += 1) if (float(rng, 0, 1) > 0.72) lights.push(`<rect x="${n(x + 6 + c * 18)}" y="${n(330 - h + 8 + r * 22)}" width="6" height="8"/>`);
    x += w + float(rng, 2, 14);
  }
  parts.push(`<g fill="#3b2a55" opacity=".85">${far.join('')}</g><g fill="#ffd27a" opacity=".55">${lights.join('')}</g>`);

  // 광장 바닥 — 소실점을 향한 줄눈
  const base = py(30);
  parts.push(`<rect y="${n(base - 6)}" width="${W}" height="${n(H - base + 6)}" fill="url(#hground)"/>`);
  const grid: string[] = [];
  for (let i = -8; i <= 8; i += 1) grid.push(`M${n(W / 2 + i * 40)} ${n(base)}L${n(W / 2 + i * 190)} ${H}`);
  for (let k = 1; k < 6; k += 1) {
    const y = base + (H - base) * (k / 6) ** 1.4;
    grid.push(`M0 ${n(y)}L${W} ${n(y)}`);
  }
  parts.push(`<path d="${grid.join('')}" stroke="#ffffff14" stroke-width="2"/>`);
  parts.push(`<rect y="${n(base - 8)}" width="${W}" height="10" fill="#1f1a2e" stroke="${line}" stroke-width="2"/>`);

  const at = (id: string) => places.find((p) => p.id === id);

  // 협회 본부 — 유리 탑과 문장
  const a = at('association');
  if (a) {
    const l = px(a.x - a.w / 2);
    const r = px(a.x + a.w / 2);
    const t = py(a.y + a.h);
    const b = py(a.y);
    const w = r - l;
    const win: string[] = [];
    for (let row = 0; row < 12; row += 1) {
      for (let col = 0; col < 7; col += 1) {
        const lit = float(rng, 0, 1) > 0.55;
        win.push(`<rect x="${n(l + 16 + col * ((w - 32) / 7))}" y="${n(t + 70 + row * 22)}" width="${n((w - 32) / 7 - 6)}" height="14" fill="${lit ? '#ffe2a6' : '#1d2c4c'}" opacity="${lit ? 0.9 : 1}"/>`);
      }
    }
    parts.push(`<g>
<path d="M${n(l)} ${n(b)}L${n(l)} ${n(t + 40)}L${n(l + w * 0.5)} ${n(t)}L${n(r)} ${n(t + 40)}L${n(r)} ${n(b)}Z" fill="url(#hglass)" stroke="${line}" stroke-width="4"/>
<path d="M${n(l + w * 0.5)} ${n(t)}L${n(r)} ${n(t + 40)}L${n(r)} ${n(b)}L${n(l + w * 0.62)} ${n(b)}Z" fill="#0c1426" opacity=".45"/>
${win.join('')}
<circle cx="${n(l + w / 2)}" cy="${n(t + 44)}" r="24" fill="#f4c95d" stroke="${line}" stroke-width="4"/>
<path d="M${n(l + w / 2)} ${n(t + 26)}l0 36M${n(l + w / 2 - 12)} ${n(t + 50)}l24 0" stroke="${line}" stroke-width="5" stroke-linecap="round"/>
<rect x="${n(l + w / 2 - 34)}" y="${n(b - 56)}" width="68" height="56" fill="#ffe9b8" stroke="${line}" stroke-width="4"/>
<path d="M${n(l + w / 2)} ${n(b - 56)}v56" stroke="${line}" stroke-width="3"/>
<rect x="${n(l + w / 2 - 54)}" y="${n(b - 74)}" width="108" height="16" fill="#2b3f6b" stroke="${line}" stroke-width="3"/>
<path d="M${n(l + 10)} ${n(t + 60)}v${n(b - t - 80)}M${n(r - 10)} ${n(t + 60)}v${n(b - t - 80)}" stroke="#5aa2ff" stroke-width="3" opacity=".7"/>
</g>`);
  }

  // 게이트 광장 — 결계 기둥 사이에 선 균열
  const g = at('portal');
  if (g) {
    const cx = px(g.x);
    const b = py(g.y);
    const t = py(g.y + g.h);
    const hw = px(g.w) / 2;
    parts.push(`<ellipse cx="${n(cx)}" cy="${n(b)}" rx="${n(hw * 1.05)}" ry="20" fill="#272140" stroke="${line}" stroke-width="4"/>
<ellipse cx="${n(cx)}" cy="${n(b - 4)}" rx="${n(hw * 0.8)}" ry="12" fill="#5a7cff" opacity=".45"/>
<ellipse cx="${n(cx)}" cy="${n((t + b) / 2)}" rx="${n(hw * 1.5)}" ry="${n((b - t) * 0.8)}" fill="url(#hglow)"/>`);
    for (const sx of [-1, 1]) {
      const bx = cx + sx * hw * 0.95;
      parts.push(`<rect x="${n(bx - 9)}" y="${n(t + 30)}" width="18" height="${n(b - t - 30)}" fill="#2d2944" stroke="${line}" stroke-width="3"/><rect x="${n(bx - 13)}" y="${n(t + 22)}" width="26" height="12" fill="#3d3860" stroke="${line}" stroke-width="3"/><circle cx="${n(bx)}" cy="${n(t + 16)}" r="7" fill="#9fd0ff"/>`);
    }
    // 균열 — 들쭉날쭉한 세로 틈
    const left: string[] = [];
    const right: string[] = [];
    for (let i = 0; i <= 10; i += 1) {
      const u = i / 10;
      const y = t + 24 + u * (b - t - 40);
      const bulge = Math.sin(u * Math.PI) * hw * 0.42 + float(rng, -6, 6);
      left.push(`${n(cx - bulge)} ${n(y)}`);
      right.unshift(`${n(cx + bulge * 0.9)} ${n(y)}`);
    }
    parts.push(`<path class="pulse" d="M${left.join('L')}L${right.join('L')}Z" fill="#8ab4ff" stroke="${line}" stroke-width="3"/>`);
    parts.push(`<path class="pulse" d="M${n(cx)} ${n(t + 40)}Q${n(cx + hw * 0.18)} ${n((t + b) / 2)} ${n(cx)} ${n(b - 26)}Q${n(cx - hw * 0.18)} ${n((t + b) / 2)} ${n(cx)} ${n(t + 40)}Z" fill="#fff"/>`);
    // 통제선
    parts.push(`<path d="M${n(cx - hw * 1.25)} ${n(b + 10)}L${n(cx + hw * 1.25)} ${n(b + 10)}" stroke="#facc15" stroke-width="7" stroke-dasharray="16 12"/>`);
  }

  // 매점 — 줄무늬 차양과 진열창
  const s = at('shop');
  if (s) {
    const l = px(s.x - s.w / 2);
    const r = px(s.x + s.w / 2);
    const t = py(s.y + s.h);
    const b = py(s.y);
    const w = r - l;
    const stripes: string[] = [];
    for (let i = 0; i < 8; i += 1) stripes.push(`<path d="M${n(l - 10 + (i * (w + 20)) / 8)} ${n(t + 52)}l${n((w + 20) / 8)} 0l-6 34l${n(-(w + 20) / 8 + 12)} 0z" fill="${i % 2 ? '#f8fafc' : '#22c55e'}" stroke="${line}" stroke-width="2"/>`);
    const bottles: string[] = [];
    for (let i = 0; i < 5; i += 1) {
      const bx = l + 26 + i * ((w - 52) / 4);
      const hue = [0, 210, 130, 45, 280][i] ?? 0;
      bottles.push(`<path d="M${n(bx - 7)} ${n(b - 34)}h14v-10h-4v-8h-6v8h-4z" fill="hsl(${hue} 80% 55%)" stroke="${line}" stroke-width="2"/>`);
    }
    parts.push(`<g>
<rect x="${n(l)}" y="${n(t)}" width="${n(w)}" height="${n(b - t)}" fill="#c98a5a" stroke="${line}" stroke-width="4"/>
<rect x="${n(l)}" y="${n(t)}" width="${n(w)}" height="24" fill="#8b5a3a" stroke="${line}" stroke-width="3"/>
<rect x="${n(l + 20)}" y="${n(t + 30)}" width="${n(w - 40)}" height="20" rx="4" fill="#ff5fa8" stroke="${line}" stroke-width="3" class="flick"/>
${stripes.join('')}
<rect x="${n(l + 14)}" y="${n(t + 96)}" width="${n(w - 28)}" height="${n(b - t - 104)}" fill="#ffe6b0" stroke="${line}" stroke-width="3"/>
<rect x="${n(l + 14)}" y="${n(b - 34)}" width="${n(w - 28)}" height="6" fill="#8b5a3a"/>
${bottles.join('')}
</g>`);
  }

  // 의무실 — 하얀 건물과 붉은 십자
  const m = at('infirmary');
  if (m) {
    const l = px(m.x - m.w / 2);
    const r = px(m.x + m.w / 2);
    const t = py(m.y + m.h);
    const b = py(m.y);
    const w = r - l;
    const cx = l + w / 2;
    parts.push(`<g>
<rect x="${n(l)}" y="${n(t)}" width="${n(w)}" height="${n(b - t)}" fill="#e8ecf4" stroke="${line}" stroke-width="4"/>
<rect x="${n(l)}" y="${n(t)}" width="${n(w)}" height="18" fill="#b8c2d6" stroke="${line}" stroke-width="3"/>
<rect x="${n(cx - 26)}" y="${n(t + 34)}" width="52" height="52" rx="8" fill="#fff" stroke="${line}" stroke-width="3"/>
<path d="M${n(cx - 8)} ${n(t + 42)}h16v14h14v16h-14v14h-16v-14h-14v-16h14z" fill="#ef4444" stroke="${line}" stroke-width="2" class="flick"/>
<rect x="${n(l + 12)}" y="${n(t + 100)}" width="${n(w / 2 - 18)}" height="34" fill="#9ec5ff" stroke="${line}" stroke-width="3"/>
<rect x="${n(cx + 6)}" y="${n(t + 100)}" width="${n(w / 2 - 18)}" height="34" fill="#9ec5ff" stroke="${line}" stroke-width="3"/>
<rect x="${n(cx - 20)}" y="${n(b - 50)}" width="40" height="50" fill="#cfe3ff" stroke="${line}" stroke-width="3"/>
</g>`);
  }

  // 가로등 · 지나가는 사람들
  for (const lx of [330, 640, 990]) {
    parts.push(`<path d="M${lx} ${n(base)}v-120q0-14 14-14h18" stroke="${line}" stroke-width="6" fill="none"/><circle cx="${lx + 34}" cy="${n(base - 128)}" r="9" fill="#fff1c2" class="flick"/><circle cx="${lx + 34}" cy="${n(base - 128)}" r="30" fill="#fff1c2" opacity=".18"/>`);
  }
  const folk: string[] = [];
  for (let i = 0; i < 7; i += 1) {
    const fx = float(rng, 40, W - 40);
    const fy = base + float(rng, 26, 120);
    const s2 = 0.6 + (fy - base) / 200;
    folk.push(`<g transform="translate(${n(fx)} ${n(fy)}) scale(${n(s2)})"><circle cx="0" cy="-58" r="9"/><path d="M-11 -46h22l4 46h-30z"/></g>`);
  }
  parts.push(`<g fill="#0d0b17" opacity=".8">${folk.join('')}</g>`);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="협회 거리">
<title>협회 거리</title>
<style>
.pulse{animation:pulse 3.6s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
.flick{animation:flick 3.1s steps(2) infinite}
@keyframes pulse{0%,100%{transform:scale(.95);opacity:.9}50%{transform:scale(1.05);opacity:1}}
@keyframes flick{0%,100%{opacity:1}50%{opacity:.7}}
@media (prefers-reduced-motion:reduce){.pulse,.flick{animation:none}}
</style>
${parts.join('\n')}
</svg>
`;
}
