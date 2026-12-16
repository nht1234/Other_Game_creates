/** 전투 중 붙어 있는 상태이상 아이콘 줄 */

import type { ActiveEffect } from '../../core/effects.ts';
import { registry } from '../../core/registry.ts';

export function EffectIcons({ effects }: { effects: readonly ActiveEffect[] }): React.ReactElement | null {
  if (effects.length === 0) return null;
  return (
    <div className="effect-icons">
      {effects.map((effect) => {
        const def = registry.effects.get(effect.defId);
        if (!def) return null;
        const tone =
          def.kind === 'buff' || def.kind === 'hot' || def.kind === 'shield' ? 'good' : 'bad';
        return (
          <span
            key={effect.defId}
            className={`effect-icon effect-icon--${tone}`}
            title={`${def.name} — ${def.description} (남은 ${effect.remaining}턴${
              effect.stacks > 1 ? `, ${effect.stacks}중첩` : ''
            })`}
          >
            <span aria-hidden="true">{def.glyph ?? '•'}</span>
            {effect.stacks > 1 && <sub>{effect.stacks}</sub>}
            <small>{effect.remaining}</small>
          </span>
        );
      })}
    </div>
  );
}
