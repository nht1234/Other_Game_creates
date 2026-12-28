/**
 * 아트 에셋 레이어.
 *
 * 목적: 지금은 그림이 한 장도 없어도 게임이 돌아가고,
 * 나중에 AI로 생성한 PNG / GIF / WebP / 스프라이트시트를 **코드 수정 없이**
 * public/assets/ 에 떨어뜨리고 매니페스트에만 등록하면 바로 살아나게 하는 것.
 *
 * 해상 순서:
 *   1) 매니페스트에 artKey가 있으면 그 에셋을 쓴다.
 *   2) 없으면 procedural placeholder(글리프 + 등급 색상)로 그린다.
 *
 * 매니페스트 위치: public/assets/manifest.json  (AssetManifest 형태)
 */

import type { Element, Rank } from './types.ts';

/** 아트가 쓰이는 자리. 자리마다 기대하는 비율이 다르다. */
export type ArtSlot =
  | 'portrait' // 초상화 1:1 — 헌터/몬스터 정보창
  | 'battler' // 전투 입상 3:4 — 전투 화면
  | 'icon' // 아이콘 1:1 — 스킬/아이템
  | 'scene' // 배경 16:9 — 게이트/층 배경
  | 'effect'; // 이펙트 — 스킬 연출

/** 한 장짜리 정지 이미지 */
export interface StillAsset {
  kind: 'still';
  src: string;
}

/**
 * GIF / APNG / 애니메이션 WebP 처럼 파일 자체가 움직이는 경우.
 * AI 생성 GIF를 그대로 꽂는 가장 쉬운 경로다.
 */
export interface AnimatedAsset {
  kind: 'animated';
  src: string;
  /** 루프 여부. 기본 true */
  loop?: boolean;
}

/**
 * 스프라이트시트. 프레임을 직접 제어해야 하는 연출(피격, 사망 등)에 쓴다.
 * 가로로 frames개가 나열된 시트를 기본으로 한다.
 */
export interface SpriteSheetAsset {
  kind: 'sheet';
  src: string;
  frameWidth: number;
  frameHeight: number;
  frames: number;
  fps: number;
  /** 시트가 여러 줄일 때의 열 개수. 기본은 frames (한 줄) */
  columns?: number;
  loop?: boolean;
}

export type ArtAsset = StillAsset | AnimatedAsset | SpriteSheetAsset;

/**
 * 하나의 artKey에 대해 상태별 에셋을 둘 수 있다.
 * 예: goblin.battler 의 idle은 GIF, hit은 시트.
 */
export type ArtStateKey = 'idle' | 'attack' | 'hit' | 'down' | 'cast';

export interface ArtEntry {
  /** 기본 에셋. 상태별 에셋이 없으면 이걸 쓴다. */
  default: ArtAsset;
  states?: Partial<Record<ArtStateKey, ArtAsset>>;
  /** 생성 프롬프트 기록용. 나중에 같은 화풍으로 재생성할 때 쓴다. */
  prompt?: string;
  /** 생성 출처 (모델명 등) */
  credit?: string;
  /**
   * 그림이 어디까지 담겼는지. 'bust' 면 상반신 — 전투 장면이 발밑 대신 소환진 위에 띄운다.
   * 없으면 전신으로 본다.
   */
  framing?: 'full' | 'bust';
  /** 그림 속 인물이 보는 방향. 전투 장면이 아군은 오른쪽, 적은 왼쪽을 보도록 뒤집는다. */
  facing?: 'left' | 'right' | 'front';
}

export interface AssetManifest {
  version: number;
  /** 모든 상대 경로의 기준. 기본 'assets/' */
  basePath?: string;
  entries: Record<string, ArtEntry>;
}

/** 콘텐츠 정의가 들고 다니는 아트 참조. 값은 매니페스트의 키. */
export type ArtRefs = Partial<Record<ArtSlot, string>>;

/** 그림이 없을 때 쓸 대체 표현 */
export interface ArtPlaceholder {
  /** 한두 글자 글리프 (이모지 또는 한글 초성) */
  glyph: string;
  /** 색상 톤의 기준 */
  tint: string;
}

// ---------------------------------------------------------------------------
// 레지스트리
// ---------------------------------------------------------------------------

const EMPTY_MANIFEST: AssetManifest = { version: 1, basePath: 'assets/', entries: {} };

export class AssetRegistry {
  private manifest: AssetManifest = EMPTY_MANIFEST;
  /** vite base (예: '/gate-hunter/') */
  private publicBase = '/';

  setPublicBase(base: string): void {
    this.publicBase = base.endsWith('/') ? base : `${base}/`;
  }

  load(manifest: AssetManifest): void {
    this.manifest = { ...EMPTY_MANIFEST, ...manifest };
  }

  /** 비어 있으면 아직 아트가 하나도 없다는 뜻 */
  get isEmpty(): boolean {
    return Object.keys(this.manifest.entries).length === 0;
  }

  has(key: string | undefined): boolean {
    return !!key && key in this.manifest.entries;
  }

  entry(key: string | undefined): ArtEntry | null {
    if (!key) return null;
    return this.manifest.entries[key] ?? null;
  }

  /** 그림의 틀(전신/상반신)과 방향 — 매니페스트에 없으면 전신·정면 */
  meta(key: string | undefined): { framing: 'full' | 'bust'; facing: 'left' | 'right' | 'front' } {
    const entry = this.entry(key);
    return { framing: entry?.framing ?? 'full', facing: entry?.facing ?? 'front' };
  }

  /**
   * artKey와 상태로 실제 에셋을 찾는다.
   * 상태별 에셋이 없으면 default로, 그마저 없으면 null로 떨어진다.
   */
  resolve(key: string | undefined, state: ArtStateKey = 'idle'): ArtAsset | null {
    const entry = this.entry(key);
    if (!entry) return null;
    const asset = entry.states?.[state] ?? entry.default;
    return asset ? this.withResolvedSrc(asset) : null;
  }

  private withResolvedSrc(asset: ArtAsset): ArtAsset {
    return { ...asset, src: this.url(asset.src) };
  }

  /** 매니페스트의 상대 경로 → 실제 요청 가능한 URL */
  url(src: string): string {
    if (/^(https?:)?\/\//.test(src) || src.startsWith('data:')) return src;
    const base = this.manifest.basePath ?? 'assets/';
    const rel = src.startsWith(base) ? src : `${base}${src.replace(/^\/+/, '')}`;
    return `${this.publicBase}${rel.replace(/^\/+/, '')}`;
  }

  /** 등록된 키 목록 — 어떤 아트가 아직 비었는지 점검할 때 쓴다. */
  keys(): string[] {
    return Object.keys(this.manifest.entries);
  }
}

/** 전역 레지스트리. UI와 콘텐츠가 함께 바라본다. */
export const assets = new AssetRegistry();

/**
 * 매니페스트를 비동기로 읽어온다.
 * 파일이 없거나 깨져 있어도 게임은 플레이스홀더로 정상 동작해야 한다.
 */
export async function loadAssetManifest(publicBase = '/'): Promise<AssetManifest> {
  assets.setPublicBase(publicBase);
  try {
    const res = await fetch(assets.url('manifest.json'), { cache: 'no-cache' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = (await res.json()) as AssetManifest;
    if (typeof json !== 'object' || json === null || typeof json.entries !== 'object') {
      throw new Error('매니페스트 형식이 올바르지 않습니다');
    }
    assets.load(json);
    return json;
  } catch {
    assets.load(EMPTY_MANIFEST);
    return EMPTY_MANIFEST;
  }
}

// ---------------------------------------------------------------------------
// 플레이스홀더 색상
// ---------------------------------------------------------------------------

export const RANK_TINT: Record<Rank, string> = {
  F: '#6b7280',
  E: '#8b94a3',
  D: '#5ec07a',
  C: '#4aa3e8',
  B: '#9a6ef0',
  A: '#f0a33c',
  S: '#f05a5a',
  SS: '#f5e05a',
};

export const ELEMENT_TINT: Record<Element, string> = {
  physical: '#b9c0cc',
  fire: '#ff7a45',
  ice: '#5fd0f5',
  lightning: '#ffd84d',
  earth: '#c08a52',
  shadow: '#9b6ff0',
  holy: '#ffe9a8',
  poison: '#86d24a',
};

/**
 * 아이디에서 안정적인 색을 뽑는다.
 *
 * 그림이 아직 없을 때 모든 몬스터가 똑같은 회색 상자로 보이면 구분이 안 된다.
 * 같은 몬스터는 늘 같은 색을 갖도록 해 두면, 플레이스홀더만으로도
 * "아까 그놈"을 알아볼 수 있다.
 */
export function hashTint(seed: string, saturation = 62, lightness = 58): string {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const hue = Math.abs(h) % 360;
  return `hsl(${hue} ${saturation}% ${lightness}%)`;
}
