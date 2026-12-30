/**
 * 게이트 테마 → 화면.
 *
 * 콘텐츠의 GateDef.ui(데이터)를 CSS 변수와 클래스로 바꾼다. 실제 모양은 ui/anime.css 의
 * `.gt--frame-*` · `.gate-fx--*` 가 그린다. 게이트에 들어가 있는 동안 앱 전체가 이 테마를 입는다
 * (상단 바·하단 탭·대사창·행동 막대·버튼까지 --accent 를 따른다).
 */

import type { GateUi } from '../core/dungeon.ts';

export function gateThemeClass(ui?: GateUi): string {
  if (!ui) return '';
  return ['gt', `gt--frame-${ui.frame}`, `gt--font-${ui.font ?? 'sans'}`].join(' ');
}

export function gateThemeVars(ui?: GateUi): React.CSSProperties {
  if (!ui) return {};
  return {
    '--accent': ui.accent,
    '--accent-2': ui.accent2,
    '--accent-soft': `${ui.accent}24`,
    '--gt-accent': ui.accent,
    '--gt-accent-2': ui.accent2,
  } as React.CSSProperties;
}

/** 장면 위를 떠다니는 것 — 무대(.scene2d__world) 안에 한 장 깐다 */
export function GateFxLayer({ ui }: { ui?: GateUi }): React.ReactElement | null {
  if (!ui || ui.fx === 'none') return null;
  return <span className={`gate-fx gate-fx--${ui.fx}`} aria-hidden="true" />;
}
