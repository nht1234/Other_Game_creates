/**
 * 게이트 배경 생성기.
 *
 * 16:9 한 장 안에 "여기가 어떤 곳인지"를 몇 겹의 실루엣으로 깐다.
 *   하늘 띠 → 구름 → 먼 능선 → 균열(빛) → 모티프 구조물 → 전경 바닥
 *
 * 화풍은 인물과 같다. **흐림 없이, 단을 끊어서, 색을 진하게.**
 * 애니 배경 하늘은 그라데이션이 아니라 몇 개의 평면 띠다. 멀수록 하늘색에
 * 가깝게 흐려지고(공기 원근), 가까울수록 진하고 윤곽선이 굵다.
 */

import type { RngState } from '../../src/core/rng.ts';
import { createRng, float, int } from '../../src/core/rng.ts';
import type { Element, Rank } from '../../src/core/types.ts';
import { hsl, ELEMENT_HUE, RANK_POWER } from './palette.ts';
import { P, esc, n, poly, pt } from './shapes.ts';

export const SW = 1024;
export const SH = 576;

export type Motif = 'city' | 'forest' | 'water' | 'industrial' | 'ruin' | 'ice' | 'cave' | 'void';

export interface SceneSpec {
  id: string;
  name: string;
  rank: Rank;
  motif: Motif;
  element: Element;
}

const MOTIF_HUE: Record<Motif, number> = {
  city: 214,
  forest: 134,
  water: 196,
  industrial: 26,
  ruin: 40,
  ice: 192,
  cave: 262,
  void: 282,
};

/** 지평선 높이 */
const HORIZON = Math.round(SH * 0.64);

interface Ink {
  /** 먼 산 — 하늘빛에 가깝게 흐려진다 */
  far: string;
  /** 모티프 구조물 */
  mid: string;
  /** 모티프의 밝은 윗면 */
  midLit: string;
  /** 전경 바닥 */
  near: string;
  /** 모든 윤곽선 */
  line: string;
  /** 하늘 세 띠 */
  sky: [string, string, string];
  accent: string;
  hot: string;
  power: number;
}

function inkFor(spec: SceneSpec): Ink {
  const h = MOTIF_HUE[spec.motif];
  const eh = ELEMENT_HUE[spec.element];
  const power = RANK_POWER[spec.rank];
  // 등급이 높을수록 하늘이 속성색으로 물든다
  const sh = h + (((eh - h + 540) % 360) - 180) * (0.25 + power * 0.3);
  return {
    far: hsl(sh + 6, 30, 30 + power * 4),
    mid: hsl(h - 4, 26, 20),
    midLit: hsl(h - 2, 30, 28),
    near: hsl(h - 8, 30, 12),
    line: hsl(h, 40, 7),
    sky: [hsl(sh - 14, 46, 20), hsl(sh, 50, 30), hsl(sh + 12, 56, 42)],
    accent: hsl(eh, 86, 58 + power * 6),
    hot: hsl(eh, 94, 80),
    power,
  };
}

/** 납작한 애니 구름 한 덩이 — 윗면만 밝다 */
function cloud(rng: RngState, x: number, y: number, w: number, ink: Ink): string {
  const lobes: string[] = [];
  const count = int(rng, 3, 6);
  for (let i = 0; i < count; i += 1) {
    const t = count === 1 ? 0.5 : i / (count - 1);
    const r = w * float(rng, 0.14, 0.26) * (1 - Math.abs(t - 0.5) * 0.7);
    lobes.push(`<ellipse cx="${n(x - w / 2 + t * w)}" cy="${n(y - r * 0.5)}" rx="${n(r * 1.3)}" ry="${n(r)}"/>`);
  }
  lobes.push(`<rect x="${n(x - w / 2)}" y="${n(y - w * 0.05)}" width="${n(w)}" height="${n(w * 0.09)}" rx="${n(w * 0.045)}"/>`);
  return (
    `<g fill="${ink.sky[2]}" opacity=".55">${lobes.join('')}</g>` +
    `<g fill="${hsl(0, 0, 100)}" opacity=".12" transform="translate(0 -5)">${lobes.join('')}</g>`
  );
}

/** 울퉁불퉁한 능선 하나 */
function ridge(rng: RngState, baseY: number, amp: number, steps = 14): string {
  const points = [pt(-40, SH + 40), pt(-40, baseY)];
  for (let i = 0; i <= steps; i += 1) {
    points.push(pt((i / steps) * (SW + 80) - 40, baseY + float(rng, -amp, amp)));
  }
  points.push(pt(SW + 40, baseY), pt(SW + 40, SH + 40));
  return P(poly(points));
}

// ---------------------------------------------------------------------------
// 모티프
// ---------------------------------------------------------------------------

function city(rng: RngState, ink: Ink): string {
  const out: string[] = [];
  const lights: string[] = [];
  let x = -20;
  while (x < SW + 20) {
    const w = float(rng, 48, 112);
    const h = float(rng, 70, 230);
    const top = HORIZON - h;
    out.push(P(poly([pt(x, HORIZON + 10), pt(x, top), pt(x + w, top), pt(x + w, HORIZON + 10)])));
    const cols = Math.max(1, Math.floor(w / 24));
    const rows = Math.max(1, Math.floor(h / 30));
    for (let c = 0; c < cols; c += 1) {
      for (let r = 0; r < rows; r += 1) {
        if (float(rng, 0, 1) > 0.82) {
          lights.push(
            `<rect x="${n(x + 8 + c * 24)}" y="${n(top + 12 + r * 30)}" width="7" height="11" />`,
          );
        }
      }
    }
    x += w + float(rng, 6, 22);
  }
  return `<g fill="${ink.mid}">${out.join('')}</g><g fill="${ink.accent}" opacity=".5">${lights.join('')}</g>`;
}

function forest(rng: RngState, ink: Ink): string {
  const out: string[] = [];
  for (let i = 0; i < 26; i += 1) {
    const x = float(rng, -30, SW + 30);
    const h = float(rng, 110, 260);
    const w = h * float(rng, 0.22, 0.34);
    const base = HORIZON + float(rng, -8, 26);
    const layers = int(rng, 3, 5);
    for (let l = 0; l < layers; l += 1) {
      const t = l / layers;
      const y = base - h * (0.3 + t * 0.7);
      const half = w * (1 - t * 0.6);
      out.push(P(poly([pt(x - half, y + h * 0.22), pt(x, y - h * 0.16), pt(x + half, y + h * 0.22)])));
    }
    out.push(P(poly([pt(x - 5, base), pt(x - 3, base - h * 0.4), pt(x + 3, base - h * 0.4), pt(x + 5, base)])));
  }
  return `<g fill="${ink.mid}">${out.join('')}</g>`;
}

function water(rng: RngState, ink: Ink): string {
  const streaks: string[] = [];
  for (let i = 0; i < 16; i += 1) {
    const y = HORIZON + float(rng, 10, SH - HORIZON - 10);
    const w = float(rng, 40, 220);
    const x = float(rng, 0, SW - w);
    streaks.push(`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="2" rx="1"/>`);
  }
  const rocks: string[] = [];
  for (let i = 0; i < 7; i += 1) {
    const x = float(rng, 0, SW);
    const w = float(rng, 30, 90);
    rocks.push(P(poly([pt(x - w, HORIZON + 22), pt(x - w * 0.5, HORIZON - float(rng, 10, 54)), pt(x + w * 0.6, HORIZON + 6), pt(x + w, HORIZON + 26)])));
  }
  return `<rect x="0" y="${HORIZON}" width="${SW}" height="${SH - HORIZON}" fill="${ink.mid}" opacity=".85"/><g fill="${ink.accent}" opacity=".3">${streaks.join('')}</g><g fill="${ink.near}">${rocks.join('')}</g>`;
}

function industrial(rng: RngState, ink: Ink): string {
  const out: string[] = [];
  const glow: string[] = [];
  for (let i = 0; i < 5; i += 1) {
    const x = float(rng, 40, SW - 40);
    const h = float(rng, 130, 290);
    const w = float(rng, 26, 46);
    out.push(P(poly([pt(x, HORIZON + 10), pt(x + 3, HORIZON - h), pt(x + w - 3, HORIZON - h), pt(x + w, HORIZON + 10)])));
    out.push(P(poly([pt(x - 6, HORIZON - h), pt(x + w + 6, HORIZON - h), pt(x + w + 4, HORIZON - h - 12), pt(x - 4, HORIZON - h - 12)])));
  }
  // 배관
  for (let i = 0; i < 4; i += 1) {
    const y = HORIZON - float(rng, 20, 150);
    out.push(`<rect x="-20" y="${n(y)}" width="${SW + 40}" height="${n(float(rng, 9, 18))}" rx="4"/>`);
    for (let j = 0; j < 6; j += 1) {
      const x = float(rng, 0, SW);
      out.push(`<rect x="${n(x)}" y="${n(y - 5)}" width="12" height="${n(float(rng, 20, 30))}" rx="2"/>`);
    }
    if (float(rng, 0, 1) > 0.55) glow.push(`<circle cx="${n(float(rng, 60, SW - 60))}" cy="${n(y + 6)}" r="4"/>`);
  }
  return `<g fill="${ink.mid}">${out.join('')}</g><g fill="${ink.accent}" opacity=".7">${glow.join('')}</g>`;
}

function ruin(rng: RngState, ink: Ink): string {
  const out: string[] = [];
  for (let i = 0; i < 7; i += 1) {
    const x = float(rng, -20, SW + 20);
    const h = float(rng, 90, 250);
    const w = float(rng, 22, 40);
    const broken = float(rng, 0, 1) > 0.4;
    const top = HORIZON - h;
    out.push(P(poly([pt(x, HORIZON + 10), pt(x + 2, top + (broken ? float(rng, 10, 40) : 0)), pt(x + w, top), pt(x + w + 2, HORIZON + 10)])));
    out.push(`<rect x="${n(x - 8)}" y="${n(HORIZON - 4)}" width="${n(w + 18)}" height="14" rx="2"/>`);
    if (!broken) {
      out.push(
        `<path d="M${n(x + w)} ${n(top + 10)}Q${n(x + w + 52)} ${n(top - 24)} ${n(x + w + 104)} ${n(top + 10)}L${n(x + w + 104)} ${n(top + 30)}Q${n(x + w + 52)} ${n(top - 2)} ${n(x + w)} ${n(top + 30)}Z"/>`,
      );
    }
  }
  return `<g fill="${ink.mid}">${out.join('')}</g>`;
}

function ice(rng: RngState, ink: Ink): string {
  const out: string[] = [];
  for (let i = 0; i < 16; i += 1) {
    const x = float(rng, -20, SW + 20);
    const h = float(rng, 60, 240);
    const w = float(rng, 20, 64);
    out.push(P(poly([pt(x - w, HORIZON + 16), pt(x + float(rng, -16, 16), HORIZON - h), pt(x + w, HORIZON + 16)])));
  }
  return `<g fill="${ink.mid}">${out.join('')}</g><g fill="${ink.accent}" opacity=".18">${out.slice(0, 6).join('')}</g>`;
}

function cave(rng: RngState, ink: Ink): string {
  const out: string[] = [];
  for (let i = 0; i < 18; i += 1) {
    const x = float(rng, -20, SW + 20);
    const h = float(rng, 50, 190);
    const w = float(rng, 10, 32);
    out.push(P(poly([pt(x - w, -10), pt(x, h), pt(x + w, -10)])));
  }
  for (let i = 0; i < 10; i += 1) {
    const x = float(rng, -20, SW + 20);
    const h = float(rng, 30, 120);
    const w = float(rng, 10, 30);
    out.push(P(poly([pt(x - w, HORIZON + 20), pt(x, HORIZON + 20 - h), pt(x + w, HORIZON + 20)])));
  }
  return `<g fill="${ink.mid}">${out.join('')}</g>`;
}

function voidMotif(rng: RngState, ink: Ink): string {
  const out: string[] = [];
  const glow: string[] = [];
  for (let i = 0; i < 11; i += 1) {
    const x = float(rng, 20, SW - 20);
    const y = float(rng, 60, SH - 60);
    const w = float(rng, 40, 170);
    const h = float(rng, 8, 26);
    const tilt = float(rng, -14, 14);
    out.push(
      `<g transform="rotate(${n(tilt)} ${n(x)} ${n(y)})"><rect x="${n(x - w / 2)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="3"/></g>`,
    );
    if (float(rng, 0, 1) > 0.6) glow.push(`<circle cx="${n(x)}" cy="${n(y - 6)}" r="${n(float(rng, 2, 5))}"/>`);
  }
  return `<g fill="${ink.mid}">${out.join('')}</g><g fill="${ink.hot}" opacity=".6">${glow.join('')}</g>`;
}

const MOTIFS: Record<Motif, (rng: RngState, ink: Ink) => string> = {
  city,
  forest,
  water,
  industrial,
  ruin,
  ice,
  cave,
  void: voidMotif,
};

// ---------------------------------------------------------------------------

export function sceneSvg(spec: SceneSpec): string {
  const rng = createRng(`art2:${spec.id}:scene`);
  const ink = inkFor(spec);

  const riftX = float(rng, SW * 0.3, SW * 0.7);
  const riftTop = float(rng, 30, 110);
  const riftBot = HORIZON + float(rng, -20, 30);
  const riftMid = (riftTop + riftBot) / 2;
  const riftW = float(rng, 20, 48) * (0.7 + ink.power * 0.7);

  // 하늘 띠 — 그라데이션이 아니라 단을 끊는다
  const bandA = float(rng, SH * 0.18, SH * 0.3);
  const bandB = float(rng, SH * 0.4, SH * 0.52);

  const clouds: string[] = [];
  for (let i = 0; i < 3; i += 1) {
    clouds.push(
      cloud(rng, float(rng, 60, SW - 60), float(rng, 70, bandB), float(rng, 190, 360), ink),
    );
  }

  const motes: string[] = [];
  for (let i = 0; i < 16; i += 1) {
    motes.push(
      `<circle class="mote m${i % 6}" cx="${n(float(rng, 0, SW))}" cy="${n(float(rng, 60, SH - 30))}" r="${n(float(rng, 1.4, 3.4))}"/>`,
    );
  }

  // 구조물은 두 번 그린다. 아래는 밝은 면, 위는 본색을 빛 반대쪽으로 밀어서
  // 왼쪽 위에만 밝은 테가 남게 한다. 인물의 셀 음영과 같은 원리다.
  const motifSeed = `art2:${spec.id}:motif`;

  // 균열에서 뻗는 광선 — 흐림 대신 투명한 쐐기로 그린다
  const rays: string[] = [];
  for (let i = 0; i < 7; i += 1) {
    const spread = float(rng, 26, 120);
    const len = float(rng, 90, 260);
    rays.push(
      P(
        poly([
          pt(riftX, riftMid),
          pt(riftX - spread, riftMid - len),
          pt(riftX - spread + float(rng, 10, 40), riftMid - len),
        ]),
      ),
    );
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SW} ${SH}" width="${SW}" height="${SH}" role="img" aria-label="${esc(spec.name)}">
<title>${esc(spec.name)}</title>
<defs>
<radialGradient id="glowg" cx=".5" cy=".5" r=".5">
<stop offset="0" stop-color="${ink.hot}" stop-opacity="${n(0.55 + ink.power * 0.3)}"/>
<stop offset=".62" stop-color="${ink.accent}" stop-opacity=".34"/>
<stop offset="1" stop-color="${ink.accent}" stop-opacity="0"/>
</radialGradient>
</defs>
<style>
.rift{animation:rift 4.6s ease-in-out infinite;transform-origin:${n(riftX)}px ${n(riftMid)}px}
.rays{animation:rays 7s ease-in-out infinite;transform-origin:${n(riftX)}px ${n(riftMid)}px}
.mote{fill:${ink.hot};opacity:.6;animation:rise 9s ease-in-out infinite}
.m1{animation-duration:12s;animation-delay:-2s}
.m2{animation-duration:15s;animation-delay:-5s}
.m3{animation-duration:11s;animation-delay:-7s}
.m4{animation-duration:17s;animation-delay:-3s}
.m5{animation-duration:13s;animation-delay:-9s}
@keyframes rift{0%,100%{transform:scaleX(.88);opacity:.9}50%{transform:scaleX(1.14);opacity:1}}
@keyframes rays{0%,100%{opacity:.18}50%{opacity:.4}}
@keyframes rise{0%,100%{transform:translateY(8px);opacity:.25}50%{transform:translateY(-10px);opacity:.8}}
@media (prefers-reduced-motion:reduce){.rift,.rays,.mote{animation:none}}
</style>
<rect width="${SW}" height="${SH}" fill="${ink.sky[0]}"/>
<rect y="${n(bandA)}" width="${SW}" height="${n(SH - bandA)}" fill="${ink.sky[1]}"/>
<rect y="${n(bandB)}" width="${SW}" height="${n(SH - bandB)}" fill="${ink.sky[2]}"/>
<g>${clouds.join('')}</g>
<ellipse cx="${n(riftX)}" cy="${n(riftMid)}" rx="${n(250 + ink.power * 130)}" ry="${n(190 + ink.power * 100)}" fill="url(#glowg)"/>
<g class="rays" fill="${ink.hot}" opacity=".26">${rays.join('')}</g>
<g fill="${ink.far}" stroke="${ink.line}" stroke-width="3" stroke-linejoin="round">${ridge(rng, HORIZON - float(rng, 50, 120), float(rng, 16, 44))}</g>
<g class="rift">
<path d="M${n(riftX)} ${n(riftTop)}Q${n(riftX + riftW)} ${n(riftMid)} ${n(riftX)} ${n(riftBot)}Q${n(riftX - riftW)} ${n(riftMid)} ${n(riftX)} ${n(riftTop)}Z" fill="${ink.accent}" opacity=".7"/>
<path d="M${n(riftX)} ${n(riftTop + 14)}Q${n(riftX + riftW * 0.42)} ${n(riftMid)} ${n(riftX)} ${n(riftBot - 14)}Q${n(riftX - riftW * 0.42)} ${n(riftMid)} ${n(riftX)} ${n(riftTop + 14)}Z" fill="${ink.hot}"/>
</g>
<g stroke="${ink.line}" stroke-width="3.4" stroke-linejoin="round">${MOTIFS[spec.motif](createRng(motifSeed), { ...ink, mid: ink.midLit })}</g>
<g transform="translate(9 8)">${MOTIFS[spec.motif](createRng(motifSeed), ink)}</g>
<g fill="${ink.near}" stroke="${ink.line}" stroke-width="4" stroke-linejoin="round">${ridge(rng, HORIZON + float(rng, 24, 64), float(rng, 6, 18), 9)}</g>
<g>${motes.join('')}</g>
</svg>
`;
}

/** 게이트마다 어떤 풍경인지. 이름과 설명을 보고 고른 것이다. */
export const GATE_SCENE: Record<string, { motif: Motif; element: Element }> = {
  gate_alley: { motif: 'city', element: 'shadow' },
  gate_park: { motif: 'forest', element: 'earth' },
  gate_depot: { motif: 'industrial', element: 'earth' },
  gate_canal: { motif: 'water', element: 'ice' },
  gate_schoolyard: { motif: 'city', element: 'shadow' },
  gate_training: { motif: 'forest', element: 'earth' },
  gate_quarry: { motif: 'industrial', element: 'earth' },
  gate_shrine: { motif: 'ruin', element: 'holy' },
  gate_marsh: { motif: 'water', element: 'poison' },
  gate_tunnel: { motif: 'cave', element: 'lightning' },
  gate_sewer: { motif: 'cave', element: 'poison' },
  gate_forest: { motif: 'forest', element: 'earth' },
  gate_catacomb: { motif: 'ruin', element: 'shadow' },
  gate_cliff: { motif: 'water', element: 'lightning' },
  gate_mill: { motif: 'industrial', element: 'earth' },
  gate_rift: { motif: 'industrial', element: 'lightning' },
  gate_foundry: { motif: 'industrial', element: 'fire' },
  gate_cathedral: { motif: 'ruin', element: 'holy' },
  gate_glacier: { motif: 'ice', element: 'ice' },
  gate_nest: { motif: 'cave', element: 'fire' },
  gate_citadel: { motif: 'ruin', element: 'lightning' },
  gate_abyssgate: { motif: 'void', element: 'shadow' },
  gate_throne: { motif: 'ruin', element: 'shadow' },
  gate_void: { motif: 'void', element: 'shadow' },
  gate_apex: { motif: 'void', element: 'holy' },
  gate_calamity: { motif: 'void', element: 'fire' },
};
