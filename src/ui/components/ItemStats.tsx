/** 장비 수치 — 장비 자체의 보정치와, 지금 장비와 바꿨을 때의 실제 변화 */

import type { Hunter } from '../../core/hunter.ts';
import { equipDelta, slotFor } from '../../core/hunter.ts';
import type { ItemDef, StatLine } from '../../core/items.ts';
import { SLOT_LABEL, modifierLines } from '../../core/items.ts';

function Chips({ lines, delta }: { lines: StatLine[]; delta?: boolean }): React.ReactElement {
  return (
    <>
      {lines.map((l) => (
        <span
          key={`${l.label}${l.value}`}
          className={[
            'stat-chip',
            l.negative ? 'stat-chip--neg' : '',
            delta && !l.negative ? 'stat-chip--up' : '',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {l.label} {l.value}
        </span>
      ))}
    </>
  );
}

/**
 * compare 가 켜져 있으면 '장착 시' 줄을 함께 보여 준다.
 * 착용 중인 장비 칸에서는 비교할 대상이 자기 자신이므로 끈다.
 */
export function ItemStats({
  def,
  hunter,
  compare = true,
}: {
  def: ItemDef;
  hunter: Hunter;
  compare?: boolean;
}): React.ReactElement | null {
  if (!def.equip) return null;
  if (def.unidentified) {
    return (
      <div className="item-stats">
        <span className="stat-chip stat-chip--unknown">정체 불명 · 감정해야 수치가 보인다</span>
      </div>
    );
  }

  const lines = modifierLines(def.equip.modifier);
  const req = def.equip.requires;
  const slot = compare ? slotFor(hunter, def) : undefined;
  const delta = slot ? equipDelta(hunter, def, slot) : [];
  const current = slot ? hunter.equipment[slot] : null;

  return (
    <div className="item-stats">
      <div className="stat-chips">
        <Chips lines={lines} />
        {req?.level && <span className="stat-chip stat-chip--req">Lv.{req.level} 필요</span>}
        {req?.rank && <span className="stat-chip stat-chip--req">{req.rank}급 이상</span>}
      </div>
      {slot && (
        <div className="stat-chips stat-delta">
          <span className="muted">{current ? `${SLOT_LABEL[slot]} 교체 시` : `${SLOT_LABEL[slot]}에 장착 시`}</span>
          {delta.length === 0 ? <span className="muted">변화 없음</span> : <Chips lines={delta} delta />}
        </div>
      )}
    </div>
  );
}
