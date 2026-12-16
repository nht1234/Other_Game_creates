/** 체력/마나/경험치 바와 작은 표시용 컴포넌트들 */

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
  return (
    <div className={`bar bar--${kind} ${compact ? 'bar--compact' : ''}`}>
      <div className="bar__track">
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
