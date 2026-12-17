/** 체력/마나/경험치 바와 작은 표시용 컴포넌트들 */

import { useEffect, useRef, useState } from 'react';
import type { Rank } from '../../core/types.ts';
import { RANK_TINT } from '../../core/art.ts';

export function Bar({
  value,
  max,
  kind,
  label,
  compact,
}: {
  value: number;
  max: number;
  kind: 'hp' | 'mp' | 'exp' | 'gauge';
  label?: string;
  compact?: boolean;
}): React.ReactElement {
  const pct = max > 0 ? Math.max(0, Math.min(100, (value / max) * 100)) : 0;
  const ghost = useGhost(pct);
  return (
    <div className={`bar bar--${kind} ${compact ? 'bar--compact' : ''}`}>
      <div className="bar__track">
        {ghost > pct && <div className="bar__ghost" style={{ width: `${ghost}%` }} />}
        <div className="bar__fill" style={{ width: `${pct}%` }} />
      </div>
      {!compact && (
        <div className="bar__text">
          <span>{label}</span>
          <span>
            {Math.round(value)} / {Math.round(max)}
          </span>
        </div>
      )}
    </div>
  );
}

/**
 * 방금 깎인 만큼을 잠깐 남겨 두는 '잔상' 값.
 *
 * 숫자만 뚝 떨어지면 얼마나 맞았는지 눈이 못 따라간다.
 * 한 박자 뒤에 따라 내려오게 해서 피해량이 보이게 한다.
 */
function useGhost(pct: number): number {
  const [ghost, setGhost] = useState(pct);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    if (pct >= ghost) {
      setGhost(pct);
      return;
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setGhost(pct), 420);
    return () => clearTimeout(timer.current);
  }, [pct, ghost]);

  return ghost;
}

export function RankBadge({ rank, size }: { rank: Rank; size?: 'sm' | 'md' }): React.ReactElement {
  return (
    <span
      className={`rank-badge rank-badge--${size ?? 'md'}`}
      style={{ '--rank-tint': RANK_TINT[rank] } as React.CSSProperties}
    >
      {rank}
    </span>
  );
}

export function Chip({
  children,
  tone,
  title,
}: {
  children: React.ReactNode;
  tone?: 'neutral' | 'good' | 'bad' | 'warn';
  title?: string;
}): React.ReactElement {
  return (
    <span className={`chip chip--${tone ?? 'neutral'}`} title={title}>
      {children}
    </span>
  );
}
