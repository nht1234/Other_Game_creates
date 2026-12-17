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
