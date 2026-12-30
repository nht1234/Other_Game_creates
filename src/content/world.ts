/**
 * 거점 — 협회 거리.
 *
 * 게이트에서 돌아오면 서는 곳이다. 건물마다 들어가면 열리는 기능이 있다.
 * 자리(x, y, w, h)는 거리 그림(1024×576) 위의 백분율이다.
 *   x: 건물 가운데, y: 건물 밑동(아래에서부터), w·h: 너비·높이
 * 그림 생성기(scripts/art/gates.ts 의 hubSceneSvg)가 같은 숫자로 건물을 그리므로,
 * 여기만 고치면 그림과 누르는 자리가 함께 움직인다.
 *
 * AI 그림으로 바꿀 때도 이 배치를 지키면 된다 (docs/ART.md).
 */

import type { ArtRefs } from '../core/art.ts';
import type { GateUi } from '../core/dungeon.ts';

export type HubPlaceId = 'association' | 'portal' | 'shop' | 'infirmary';

export interface HubPlace {
  id: HubPlaceId;
  name: string;
  /** 이름표 밑의 한 줄 */
  hint: string;
  glyph: string;
  x: number;
  y: number;
  w: number;
  h: number;
  /** 이 건물 안(아래에서 올라오는 창)의 테마 — 게이트 테마와 같은 꼴 */
  ui?: GateUi;
}

export const HUB: { name: string; art: ArtRefs; glyph: string; ui: GateUi; places: HubPlace[] } = {
  name: '협회 거리',
  // 거리에 있는 동안 앱 전체가 입는 테마 — 해 질 녘 네온 거리
  ui: { frame: 'urban', fx: 'motes', accent: '#5aa2ff', accent2: '#ffcf4d', mood: '해 질 녘 협회 거리' },
  art: { scene: 'world/hub/scene' },
  glyph: '🏙',
  places: [
    { id: 'association', name: '헌터 협회', hint: '의뢰 · 새 기록', glyph: '🏛', x: 18, y: 30, w: 26, h: 62,
      ui: { frame: 'gothic', fx: 'none', accent: '#f4c95d', accent2: '#5aa2ff', font: 'serif', mood: '협회 본부' } },
    { id: 'portal', name: '게이트 광장', hint: '게이트 목록', glyph: '🌀', x: 50, y: 26, w: 22, h: 40,
      ui: { frame: 'urban', fx: 'none', accent: '#8ab4ff', accent2: '#facc15', mood: '통제 구역' } },
    { id: 'shop', name: '협회 매점', hint: '장비 · 보급품', glyph: '🏪', x: 73, y: 30, w: 18, h: 30,
      ui: { frame: 'urban', fx: 'none', accent: '#ff5fa8', accent2: '#22c55e', mood: '네온 간판' } },
    { id: 'infirmary', name: '의무실', hint: '치료', glyph: '🏥', x: 91, y: 30, w: 14, h: 34,
      ui: { frame: 'ice', fx: 'none', accent: '#ef4444', accent2: '#e0f2fe', mood: '하얀 진료실' } },
  ],
};
