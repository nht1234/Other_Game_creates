/**
 * SVG 도형 헬퍼.
 *
 * 아트 생성기가 쓰는 최소한의 기하 도구만 둔다.
 * 모든 좌표는 그냥 숫자고, 결과는 path의 `d` 문자열이다.
 */

import type { RngState } from '../../src/core/rng.ts';
import { float } from '../../src/core/rng.ts';

export interface Pt {
  x: number;
  y: number;
}

/** 소수점을 잘라 파일 크기를 줄인다. */
export function n(v: number): string {
  return (Math.round(v * 10) / 10).toString();
}

export function pt(x: number, y: number): Pt {
  return { x, y };
}

/**
 * 닫힌 곡선. Catmull-Rom 을 3차 베지어로 바꿔 부드럽게 잇는다.
 * 유기적인 실루엣(몸통, 머리, 점액 덩어리)의 기본이 된다.
 */
export function closedCurve(points: readonly Pt[], tension = 6): string {
  const len = points.length;
  if (len < 3) return '';
  const at = (i: number): Pt => points[((i % len) + len) % len] as Pt;
  let d = `M${n(at(0).x)} ${n(at(0).y)}`;
  for (let i = 0; i < len; i += 1) {
    const p0 = at(i - 1);
    const p1 = at(i);
    const p2 = at(i + 1);
    const p3 = at(i + 2);
    const c1 = pt(p1.x + (p2.x - p0.x) / tension, p1.y + (p2.y - p0.y) / tension);
    const c2 = pt(p2.x - (p3.x - p1.x) / tension, p2.y - (p3.y - p1.y) / tension);
    d += `C${n(c1.x)} ${n(c1.y)} ${n(c2.x)} ${n(c2.y)} ${n(p2.x)} ${n(p2.y)}`;
  }
  return `${d}Z`;
}

/** 열린 곡선 — 꼬리, 목, 덩굴처럼 이어지는 선에 쓴다. */
export function openCurve(points: readonly Pt[], tension = 6): string {
  const len = points.length;
  if (len < 2) return '';
  const at = (i: number): Pt => points[Math.max(0, Math.min(len - 1, i))] as Pt;
  let d = `M${n(at(0).x)} ${n(at(0).y)}`;
  for (let i = 0; i < len - 1; i += 1) {
    const p0 = at(i - 1);
    const p1 = at(i);
    const p2 = at(i + 1);
    const p3 = at(i + 2);
    const c1 = pt(p1.x + (p2.x - p0.x) / tension, p1.y + (p2.y - p0.y) / tension);
    const c2 = pt(p2.x - (p3.x - p1.x) / tension, p2.y - (p3.y - p1.y) / tension);
    d += `C${n(c1.x)} ${n(c1.y)} ${n(c2.x)} ${n(c2.y)} ${n(p2.x)} ${n(p2.y)}`;
  }
  return d;
}

/**
 * 타원을 기준으로 반지름을 흔든 덩어리.
 * 같은 시드면 같은 모양이 나오므로 몬스터마다 고유한 실루엣이 된다.
 */
export function blob(
  rng: RngState,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  steps = 9,
  jitter = 0.18,
): string {
  const points: Pt[] = [];
  for (let i = 0; i < steps; i += 1) {
    const a = (i / steps) * Math.PI * 2;
    const k = 1 + float(rng, -jitter, jitter);
    points.push(pt(cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k));
  }
  return closedCurve(points);
}

/** 끝으로 갈수록 가늘어지는 사지. 팔다리·뿔·촉수에 전부 쓴다. */
export function limb(a: Pt, b: Pt, wa: number, wb: number, bow = 0): string {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const mx = (a.x + b.x) / 2 + nx * bow;
  const my = (a.y + b.y) / 2 + ny * bow;
  const wm = (wa + wb) / 2;
  return [
    `M${n(a.x + nx * wa)} ${n(a.y + ny * wa)}`,
    `Q${n(mx + nx * wm)} ${n(my + ny * wm)} ${n(b.x + nx * wb)} ${n(b.y + ny * wb)}`,
    `L${n(b.x - nx * wb)} ${n(b.y - ny * wb)}`,
    `Q${n(mx - nx * wm)} ${n(my - ny * wm)} ${n(a.x - nx * wa)} ${n(a.y - ny * wa)}`,
    'Z',
  ].join('');
}

/** 각진 다각형 — 바위, 금속, 건물처럼 딱딱한 것들 */
export function poly(points: readonly Pt[]): string {
  if (points.length === 0) return '';
  const first = points[0] as Pt;
  let d = `M${n(first.x)} ${n(first.y)}`;
  for (let i = 1; i < points.length; i += 1) {
    const p = points[i] as Pt;
    d += `L${n(p.x)} ${n(p.y)}`;
  }
  return `${d}Z`;
}

/** 뾰족한 삼각형. 뿔, 가시, 이빨. */
export function spike(base: Pt, tip: Pt, width: number): string {
  const dx = tip.x - base.x;
  const dy = tip.y - base.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len) * width;
  const ny = (dx / len) * width;
  return poly([pt(base.x + nx, base.y + ny), tip, pt(base.x - nx, base.y - ny)]);
}

/** XML 특수문자 escape — 설명문을 <title> 에 넣을 때 쓴다. */
export function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** path 요소로 감싼다. g 안에 그대로 넣으면 아무것도 안 보인다. */
export function P(d: string): string {
  return d ? `<path d="${d}"/>` : '';
}

/**
 * 폴리라인을 따라 굵기가 변하는 매끈한 덩어리.
 * 팔다리·목·꼬리처럼 "흐르는" 형태는 전부 이걸로 그린다.
 * 사각형을 이어붙이면 로봇처럼 보이지만, 이건 손으로 그린 선처럼 보인다.
 */
export function tube(points: readonly Pt[], halfWidths: readonly number[]): string {
  const len = points.length;
  if (len < 2) return '';
  const at = (i: number): Pt => points[Math.max(0, Math.min(len - 1, i))] as Pt;
  const wAt = (i: number): number =>
    halfWidths[Math.max(0, Math.min(halfWidths.length - 1, i))] as number;

  const left: Pt[] = [];
  const right: Pt[] = [];
  for (let i = 0; i < len; i += 1) {
    const prev = at(i - 1);
    const next = at(i + 1);
    const dx = next.x - prev.x;
    const dy = next.y - prev.y;
    const m = Math.hypot(dx, dy) || 1;
    const nx = -dy / m;
    const ny = dx / m;
    const w = wAt(i);
    left.push(pt(at(i).x + nx * w, at(i).y + ny * w));
    right.push(pt(at(i).x - nx * w, at(i).y - ny * w));
  }

  const endW = wAt(len - 1);
  const startW = wAt(0);
  const l0 = left[0] as Pt;
  const r0 = right[0] as Pt;
  const rN = right[len - 1] as Pt;

  let d = openCurve(left);
  // 끝은 둥글게 — 손끝, 발끝, 꼬리 끝
  d += `A${n(endW)} ${n(endW)} 0 0 1 ${n(rN.x)} ${n(rN.y)}`;
  d += openCurve([...right].reverse()).replace(/^M[^C]*/, '');
  d += `A${n(startW)} ${n(startW)} 0 0 1 ${n(l0.x)} ${n(l0.y)}`;
  void r0;
  return `${d}Z`;
}

/**
 * 끝이 뾰족한 다발. 머리카락 한 가닥, 깃털, 불꽃 혀.
 * 만화 머리카락은 이 모양을 여러 개 겹쳐서 만든다.
 */
export function lock(root: Pt, tip: Pt, width: number, bow = 0): string {
  const dx = tip.x - root.x;
  const dy = tip.y - root.y;
  const m = Math.hypot(dx, dy) || 1;
  const nx = -dy / m;
  const ny = dx / m;
  const mx = (root.x + tip.x) / 2 + nx * bow;
  const my = (root.y + tip.y) / 2 + ny * bow;
  return [
    `M${n(root.x + nx * width)} ${n(root.y + ny * width)}`,
    `Q${n(mx + nx * width * 0.9)} ${n(my + ny * width * 0.9)} ${n(tip.x)} ${n(tip.y)}`,
    `Q${n(mx - nx * width * 0.5)} ${n(my - ny * width * 0.5)} ${n(root.x - nx * width)} ${n(root.y - ny * width)}`,
    'Z',
  ].join('');
}

/** 타원 하나. 눈동자, 하이라이트, 코어. */
export function oval(cx: number, cy: number, rx: number, ry: number): string {
  return `M${n(cx - rx)} ${n(cy)}a${n(rx)} ${n(ry)} 0 1 0 ${n(rx * 2)} 0a${n(rx)} ${n(ry)} 0 1 0 ${n(-rx * 2)} 0Z`;
}
