/** 인벤토리 / 장비 / 상점 */

import { useState } from 'react';
import { RANK_TINT } from '../../core/art.ts';
import {
  appraise,
  buy,
  buyPrice,
  buyRandom,
  canAppraise,
  equip,
  healAtBase,
  sell,
  sellPrice,
  unequip,
  useItemOutOfCombat,
} from '../../core/game.ts';
import type { GameState } from '../../core/game.ts';
import { canEquip } from '../../core/hunter.ts';
import type { EquipSlot } from '../../core/items.ts';
import { EQUIP_SLOTS, SLOT_LABEL, fitsSlot } from '../../core/items.ts';
import { registry } from '../../core/registry.ts';
import { shopSections, unlockHint } from '../../core/shop.ts';
import type { SectionView, ShopGood, ShopSection } from '../../core/shop.ts';
import { Chip, RankBadge } from '../components/Bars.tsx';
import { ItemStats } from '../components/ItemStats.tsx';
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
                  <ItemStats def={def} hunter={hunter} compare={false} />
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
        const unknown = !!def.unidentified;

        return (
          <div
            key={`${stack.defId}-${index}`}
            className={`item-row ${unknown ? 'item-row--unknown' : ''}`}
            style={{ '--rank-tint': RANK_TINT[def.rank] } as React.CSSProperties}
          >
            <span className="item-row__glyph" aria-hidden="true">
              {def.glyph ?? '📦'}
            </span>
            <div className="item-row__body">
              <div className="gate-card__title">
                <RankBadge rank={def.rank} size="sm" />
                <strong>{def.name}</strong>
                {unknown && <Chip tone="warn">미감정</Chip>}
                {stack.count > 1 && <span className="muted">×{stack.count}</span>}
              </div>
              <p className="muted">{def.description}</p>
              <ItemStats def={def} hunter={game.hunter} />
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
              {unknown && canAppraise(game) && (
                <button
                  type="button"
                  className="btn btn--tiny btn--primary"
                  onClick={() => store.mutate((s) => appraise(s, def.id))}
                >
                  감정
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
                title={unknown ? '정체를 모르는 물건이다. 감정하면 제값을 받는다.' : undefined}
                onClick={() => store.mutate((s) => sell(s, def.id, 1))}
              >
                판매 {sellPrice(def)}G
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

const SECTION_INFO: Record<ShopSection, { title: string; hint: string }> = {
  rank: { title: '등급 매물', hint: '등급이 오르면 그 등급의 표준 장비가 들어온다.' },
  level: { title: '레벨 매물', hint: '레벨이 오르면 더 센 소모품이 나온다.' },
  random: {
    title: '랜덤 매물',
    hint: '귀환할 때마다 새로 들어온다. 미감정 장비는 감정해야 정체가 드러난다.',
  },
};

function Shop({ game }: { game: GameState }): React.ReactElement {
  const sections = shopSections(game.hunter);
  return (
    <div className="shop">
      {sections.map((view) => (
        <ShopSectionView key={view.section} view={view} game={game} />
      ))}
    </div>
  );
}

function ShopSectionView({ view, game }: { view: SectionView; game: GameState }): React.ReactElement {
  const info = SECTION_INFO[view.section];
  const nothingOpen = view.open.length === 0;
  const firstLocked: ShopGood | undefined = view.locked[0];
  return (
    <section className="shop-section">
      <header className="section-head">
        <h3>{info.title}</h3>
        <span className="muted">{info.hint}</span>
      </header>
      <div className="item-list">
        {view.section === 'random' ? (
          <RandomGoods game={game} open={!nothingOpen} />
        ) : (
          view.open.map((good) => <FixedGoodRow key={good.id} good={good} game={game} />)
        )}
        {firstLocked && (
          <div className="panel panel--muted shop-locked">
            🔒 {unlockHint(firstLocked)} · {view.locked.length}종 더
          </div>
        )}
      </div>
    </section>
  );
}

function FixedGoodRow({ good, game }: { good: ShopGood; game: GameState }): React.ReactElement {
  const def = registry.items.require(good.itemId);
  const price = buyPrice(def);
  const affordable = game.gold >= price;
  return (
    <div className="item-row" style={{ '--rank-tint': RANK_TINT[def.rank] } as React.CSSProperties}>
      <span className="item-row__glyph" aria-hidden="true">
        {def.glyph ?? '📦'}
      </span>
      <div className="item-row__body">
        <div className="gate-card__title">
          <RankBadge rank={def.rank} size="sm" />
          <strong>{def.name}</strong>
        </div>
        <p className="muted">{def.description}</p>
        <ItemStats def={def} hunter={game.hunter} />
      </div>
      <div className="item-row__actions">
        <button
          type="button"
          className="btn btn--tiny btn--primary"
          disabled={!affordable}
          onClick={() => store.mutate((s) => buy(s, good.itemId, 1))}
        >
          {price.toLocaleString()}G 구매
        </button>
      </div>
    </div>
  );
}

function RandomGoods({ game, open }: { game: GameState; open: boolean }): React.ReactElement {
  if (!open) return <></>;
  if (game.shop.random.length === 0) {
    return (
      <div className="panel panel--muted">
        지금은 들어온 매물이 없다. 다음 귀환 때 새로 들어온다.
      </div>
    );
  }
  return (
    <>
      {game.shop.random.map((itemId, index) => {
        const def = registry.items.require(itemId);
        const price = buyPrice(def);
        const affordable = game.gold >= price;
        return (
          <div
            key={`${itemId}-${index}`}
            className={`item-row ${def.unidentified ? 'item-row--unknown' : ''}`}
            style={{ '--rank-tint': RANK_TINT[def.rank] } as React.CSSProperties}
          >
            <span className="item-row__glyph" aria-hidden="true">
              {def.glyph ?? '📦'}
            </span>
            <div className="item-row__body">
              <div className="gate-card__title">
                <RankBadge rank={def.rank} size="sm" />
                <strong>{def.name}</strong>
                {def.unidentified && <Chip tone="warn">미감정</Chip>}
              </div>
              <p className="muted">{def.description}</p>
              <ItemStats def={def} hunter={game.hunter} />
            </div>
            <div className="item-row__actions">
              <button
                type="button"
                className="btn btn--tiny btn--primary"
                disabled={!affordable}
                onClick={() => store.mutate((s) => buyRandom(s, index))}
              >
                {price.toLocaleString()}G 구매
              </button>
            </div>
          </div>
        );
      })}
    </>
  );
}
