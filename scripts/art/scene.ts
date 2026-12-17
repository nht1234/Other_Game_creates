/**
 * 게이트 배경 생성기.
 *
 * 16:9 한 장 안에 "여기가 어떤 곳인지"를 몇 겹의 실루엣으로 깐다.
 *   하늘 → 먼 능선 → 균열(빛) → 모티프 구조물 → 안개 → 전경 바닥
 * 균열이 숨 쉬듯 밝아지고 입자가 떠다녀서, 정지 화면이 아니라 '공간'처럼 보인다.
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
  far: string;
  mid: string;
  near: string;
  accent: string;
  hot: string;
  power: number;
}

function inkFor(spec: SceneSpec): Ink {
  const h = MOTIF_HUE[spec.motif];
  const eh = ELEMENT_HUE[spec.element];
  const power = RANK_POWER[spec.rank];
  return {
    far: hsl(h, 18, 16 + power * 4),
    mid: hsl(h, 20, 10 + power * 3),
    near: hsl(h - 4, 22, 5),
    accent: hsl(eh, 84, 52 + power * 8),
    hot: hsl(eh, 92, 76),
    power,
  };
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
  const rng = createRng(`art:${spec.id}:scene`);
  const ink = inkFor(spec);
  const h = MOTIF_HUE[spec.motif];

  const riftX = float(rng, SW * 0.3, SW * 0.7);
  const riftTop = float(rng, 40, 130);
  const riftBot = HORIZON + float(rng, -10, 40);
  const riftW = float(rng, 22, 54) * (0.7 + ink.power * 0.7);

  const fog: string[] = [];
  for (let i = 0; i < 4; i += 1) {
    const y = HORIZON - float(rng, -40, 150);
    fog.push(
      `<ellipse class="fog f${i}" cx="${n(float(rng, 100, SW - 100))}" cy="${n(y)}" rx="${n(float(rng, 220, 420))}" ry="${n(float(rng, 22, 54))}"/>`,
    );
  }

  const motes: string[] = [];
  for (let i = 0; i < 18; i += 1) {
    const x = float(rng, 0, SW);
    const y = float(rng, 60, SH - 30);
    motes.push(
      `<circle class="mote m${i % 6}" cx="${n(x)}" cy="${n(y)}" r="${n(float(rng, 1.2, 3.2))}"/>`,
    );
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SW} ${SH}" width="${SW}" height="${SH}" role="img" aria-label="${esc(spec.name)}">
<title>${esc(spec.name)}</title>
<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="${hsl(h - 10, 26, 6)}"/>
<stop offset=".58" stop-color="${hsl(h, 22, 11)}"/>
<stop offset="1" stop-color="${hsl(h + 6, 18, 5)}"/>
</linearGradient>
<radialGradient id="glowg" cx=".5" cy=".5" r=".5">
<stop offset="0" stop-color="${ink.accent}" stop-opacity="${n(0.5 + ink.power * 0.35)}"/>
<stop offset="1" stop-color="${ink.accent}" stop-opacity="0"/>
</radialGradient>
<linearGradient id="riftg" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="${ink.accent}" stop-opacity=".1"/>
<stop offset=".5" stop-color="${ink.hot}" stop-opacity=".95"/>
<stop offset="1" stop-color="${ink.accent}" stop-opacity=".15"/>
</linearGradient>
<filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${n(16 + ink.power * 14)}"/></filter>
</defs>
<style>
.rift{animation:rift 4.6s ease-in-out infinite;transform-origin:${n(riftX)}px ${n((riftTop + riftBot) / 2)}px}
.fog{fill:${hsl(h, 14, 62)};opacity:.05;animation:slide 26s linear infinite}
.f1{animation-duration:34s;animation-direction:reverse}
.f2{animation-duration:42s}
.f3{animation-duration:30s;animation-direction:reverse}
.mote{fill:${ink.hot};opacity:.5;animation:rise 9s ease-in-out infinite}
.m1{animation-duration:12s;animation-delay:-2s}
.m2{animation-duration:15s;animation-delay:-5s}
.m3{animation-duration:11s;animation-delay:-7s}
.m4{animation-duration:17s;animation-delay:-3s}
.m5{animation-duration:13s;animation-delay:-9s}
@keyframes rift{0%,100%{transform:scaleX(.9);opacity:.85}50%{transform:scaleX(1.12);opacity:1}}
@keyframes slide{0%{transform:translateX(-80px)}100%{transform:translateX(80px)}}
@keyframes rise{0%,100%{transform:translateY(8px);opacity:.25}50%{transform:translateY(-10px);opacity:.75}}
@media (prefers-reduced-motion:reduce){.rift,.fog,.mote{animation:none}}
</style>
<rect width="${SW}" height="${SH}" fill="url(#sky)"/>
<ellipse cx="${n(riftX)}" cy="${n((riftTop + riftBot) / 2)}" rx="${n(260 + ink.power * 120)}" ry="${n(200 + ink.power * 90)}" fill="url(#glowg)"/>
<g fill="${ink.far}" opacity=".85">${ridge(rng, HORIZON - float(rng, 40, 110), float(rng, 14, 40))}</g>
<g class="rift">
<path d="M${n(riftX)} ${n(riftTop)}Q${n(riftX + riftW)} ${n((riftTop + riftBot) / 2)} ${n(riftX)} ${n(riftBot)}Q${n(riftX - riftW)} ${n((riftTop + riftBot) / 2)} ${n(riftX)} ${n(riftTop)}Z" fill="url(#riftg)" filter="url(#soft)"/>
<path d="M${n(riftX)} ${n(riftTop)}Q${n(riftX + riftW * 0.45)} ${n((riftTop + riftBot) / 2)} ${n(riftX)} ${n(riftBot)}Q${n(riftX - riftW * 0.45)} ${n((riftTop + riftBot) / 2)} ${n(riftX)} ${n(riftTop)}Z" fill="url(#riftg)"/>
</g>
${MOTIFS[spec.motif](rng, ink)}
<g>${fog.join('')}</g>
<g fill="${ink.near}">${ridge(rng, HORIZON + float(rng, 20, 60), float(rng, 6, 18), 9)}</g>
<g>${motes.join('')}</g>
<rect width="${SW}" height="${SH}" fill="none" stroke="${ink.accent}" stroke-opacity=".12"/>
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
