/** 인벤토리 / 장비 / 상점 */

import { useState } from 'react';
import { SHOP_STOCK } from '../../content/index.ts';
import { RANK_TINT } from '../../core/art.ts';
import { buy, equip, healAtBase, sell, unequip, useItemOutOfCombat } from '../../core/game.ts';
import type { GameState } from '../../core/game.ts';
import { canEquip } from '../../core/hunter.ts';
import type { EquipSlot } from '../../core/items.ts';
import { EQUIP_SLOTS, SLOT_LABEL, fitsSlot } from '../../core/items.ts';
import { registry } from '../../core/registry.ts';
import { Chip, RankBadge } from '../components/Bars.tsx';
import { store } from '../store.ts';

type Tab = 'bag' | 'shop';

export function Inventory({ game }: { game: GameState }): React.ReactElement {
  const [tab, setTab] = useState<Tab>('bag');

  return (
    <div className="inventory">
      <header className="section-head">
        <h2>장비와 보급</h2>
        <Chip tone="good">보유 골드 {game.gold.toLocaleString()}</Chip>
      </header>

      <EquipmentPanel game={game} />

      <div className="tabs tabs--sub">
        <button
          type="button"
          className={`tab ${tab === 'bag' ? 'tab--active' : ''}`}
          onClick={() => setTab('bag')}
        >
          가방 ({game.inventory.stacks.length}/{game.inventory.capacity})
        </button>
        <button
          type="button"
          className={`tab ${tab === 'shop' ? 'tab--active' : ''}`}
          onClick={() => setTab('shop')}
        >
          협회 매점
        </button>
      </div>

      {tab === 'bag' ? <Bag game={game} /> : <Shop game={game} />}
    </div>
  );
}

function EquipmentPanel({ game }: { game: GameState }): React.ReactElement {
  const hunter = game.hunter;
  return (
    <div className="panel">
      <div className="section-head">
        <h3>착용 중</h3>
        <button
          type="button"
          className="btn btn--small"
          onClick={() => store.mutate(healAtBase)}
        >
          의무실에서 치료
        </button>
      </div>
      <div className="equip-grid">
        {EQUIP_SLOTS.map((slot) => {
          const itemId = hunter.equipment[slot];
          const def = itemId ? registry.items.get(itemId) : undefined;
          return (
            <div key={slot} className={`equip-slot ${def ? 'equip-slot--filled' : ''}`}>
              <span className="muted">{SLOT_LABEL[slot]}</span>
              {def ? (
                <>
                  <div className="gate-card__title">
                    <RankBadge rank={def.rank} size="sm" />
                    <strong>{def.name}</strong>
                  </div>
                  <button
                    type="button"
                    className="btn btn--tiny"
                    onClick={() => store.mutate((s) => unequip(s, slot))}
                  >
                    해제
                  </button>
                </>
              ) : (
                <span className="muted">비어 있음</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Bag({ game }: { game: GameState }): React.ReactElement {
  if (game.inventory.stacks.length === 0) {
    return <div className="panel panel--muted">가방이 비어 있습니다.</div>;
  }
  return (
    <div className="item-list">
      {game.inventory.stacks.map((stack, index) => {
        const def = registry.items.get(stack.defId);
        if (!def) return null;
        const equipTarget: EquipSlot | undefined = EQUIP_SLOTS.find(
          (slot) => fitsSlot(def, slot) && !game.hunter.equipment[slot],
        ) ?? EQUIP_SLOTS.find((slot) => fitsSlot(def, slot));
        const equipCheck = def.kind === 'equipment' ? canEquip(game.hunter, def) : null;

        return (
          <div
            key={`${stack.defId}-${index}`}
            className="item-row"
            style={{ '--rank-tint': RANK_TINT[def.rank] } as React.CSSProperties}
          >
            <span className="item-row__glyph" aria-hidden="true">
              {def.glyph ?? '📦'}
            </span>
            <div className="item-row__body">
              <div className="gate-card__title">
                <RankBadge rank={def.rank} size="sm" />
                <strong>{def.name}</strong>
                {stack.count > 1 && <span className="muted">×{stack.count}</span>}
              </div>
              <p className="muted">{def.description}</p>
            </div>
            <div className="item-row__actions">
              {def.kind === 'consumable' && !def.use?.battleOnly && (
                <button
                  type="button"
                  className="btn btn--tiny"
                  onClick={() => store.mutate((s) => useItemOutOfCombat(s, def.id))}
                >
                  사용
                </button>
              )}
              {def.kind === 'equipment' && equipTarget && (
                <button
                  type="button"
                  className="btn btn--tiny"
                  disabled={!equipCheck?.ok}
                  title={equipCheck?.ok ? undefined : equipCheck?.reason}
                  onClick={() => store.mutate((s) => equip(s, def.id, equipTarget))}
                >
                  장착
                </button>
              )}
              <button
                type="button"
                className="btn btn--tiny"
                onClick={() => store.mutate((s) => sell(s, def.id, 1))}
              >
                판매 {Math.max(1, Math.round(def.value * 0.4))}G
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Shop({ game }: { game: GameState }): React.ReactElement {
  return (
    <div className="item-list">
      {SHOP_STOCK.map((itemId) => {
        const def = registry.items.require(itemId);
        const affordable = game.gold >= def.value;
        return (
          <div
            key={itemId}
            className="item-row"
            style={{ '--rank-tint': RANK_TINT[def.rank] } as React.CSSProperties}
          >
            <span className="item-row__glyph" aria-hidden="true">
              {def.glyph ?? '📦'}
            </span>
            <div className="item-row__body">
              <div className="gate-card__title">
                <RankBadge rank={def.rank} size="sm" />
                <strong>{def.name}</strong>
              </div>
              <p className="muted">{def.description}</p>
            </div>
            <div className="item-row__actions">
              <button
                type="button"
                className="btn btn--tiny btn--primary"
                disabled={!affordable}
                onClick={() => store.mutate((s) => buy(s, itemId, 1))}
              >
                {def.value}G 구매
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
