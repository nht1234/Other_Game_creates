/**
 * 아트 렌더러.
 *
 * - 매니페스트에 에셋이 있으면: 정지 이미지 / GIF·WebP / 스프라이트시트를 그린다.
 * - 없으면: 글리프 + 등급 색상으로 된 플레이스홀더를 그린다.
 *
 * 즉 AI로 만든 그림을 public/assets/ 에 넣고 manifest.json 에 등록하기만 하면
 * 이 컴포넌트를 쓰는 모든 화면이 한꺼번에 살아난다.
 */

import { useEffect, useRef, useState } from 'react';
import type { ArtRefs, ArtSlot, ArtStateKey, SpriteSheetAsset } from '../../core/art.ts';
import { assets } from '../../core/art.ts';

export interface ArtProps {
  /** 콘텐츠 정의의 art 객체 */
  refs?: ArtRefs;
  slot: ArtSlot;
  /** 연출 상태 */
  state?: ArtStateKey;
  /** 그림이 없을 때 보여줄 글리프 */
  glyph?: string;
  /** 플레이스홀더 색상 */
  tint?: string;
  /** 접근성 라벨 */
  label?: string;
  className?: string;
  /** 피격 등 일회성 연출 중인지 — CSS 애니메이션 트리거 */
  flash?: boolean;
}

export function Art({
  refs,
  slot,
  state = 'idle',
  glyph,
  tint,
  label,
  className,
  flash,
}: ArtProps): React.ReactElement {
  const key = refs?.[slot];
  const asset = assets.resolve(key, state);
  const classes = ['art', `art--${slot}`, flash ? 'art--flash' : '', className ?? '']
    .filter(Boolean)
    .join(' ');

  if (!asset) {
    return (
      <div
        className={`${classes} art--placeholder`}
        style={{ '--art-tint': tint ?? '#6b7280' } as React.CSSProperties}
        role="img"
        aria-label={label ?? '이미지 없음'}
        data-art-key={key ?? 'none'}
      >
        <span className="art__glyph" aria-hidden="true">
          {glyph ?? '?'}
        </span>
      </div>
    );
  }

  if (asset.kind === 'sheet') {
    return <SpriteSheet asset={asset} className={classes} label={label} />;
  }

  // still / animated 모두 <img> 로 처리된다. GIF·APNG·애니메이션 WebP는 브라우저가 알아서 재생한다.
  return (
    <img
      className={classes}
      src={asset.src}
      alt={label ?? ''}
      loading="lazy"
      decoding="async"
      draggable={false}
    />
  );
}

/** 스프라이트시트를 background-position 으로 돌린다. */
function SpriteSheet({
  asset,
  className,
  label,
}: {
  asset: SpriteSheetAsset;
  className: string;
  label?: string;
}): React.ReactElement {
  const [frame, setFrame] = useState(0);
  const raf = useRef<number | null>(null);
  const last = useRef(0);

  useEffect(() => {
    const interval = 1000 / Math.max(1, asset.fps);
    const tick = (now: number) => {
      if (now - last.current >= interval) {
        last.current = now;
        setFrame((f) => {
          const next = f + 1;
          if (next >= asset.frames) return asset.loop === false ? asset.frames - 1 : 0;
          return next;
        });
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => {
      if (raf.current !== null) cancelAnimationFrame(raf.current);
    };
  }, [asset.fps, asset.frames, asset.loop]);

  const columns = asset.columns ?? asset.frames;
  const col = frame % columns;
  const row = Math.floor(frame / columns);

  return (
    <div
      className={`${className} art--sheet`}
      role="img"
      aria-label={label ?? ''}
      style={{
        backgroundImage: `url(${asset.src})`,
        backgroundPosition: `-${col * asset.frameWidth}px -${row * asset.frameHeight}px`,
        width: asset.frameWidth,
        height: asset.frameHeight,
      }}
    />
  );
}
