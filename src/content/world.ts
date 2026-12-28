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
}

export const HUB: { name: string; art: ArtRefs; glyph: string; places: HubPlace[] } = {
  name: '협회 거리',
  art: { scene: 'world/hub/scene' },
  glyph: '🏙',
  places: [
    { id: 'association', name: '헌터 협회', hint: '의뢰 · 새 기록', glyph: '🏛', x: 18, y: 30, w: 26, h: 62 },
    { id: 'portal', name: '게이트 광장', hint: '게이트 목록', glyph: '🌀', x: 50, y: 26, w: 22, h: 40 },
    { id: 'shop', name: '협회 매점', hint: '장비 · 보급품', glyph: '🏪', x: 73, y: 30, w: 18, h: 30 },
    { id: 'infirmary', name: '의무실', hint: '치료', glyph: '🏥', x: 91, y: 30, w: 14, h: 34 },
  ],
};
