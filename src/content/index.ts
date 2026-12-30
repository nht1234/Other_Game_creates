/**
 * 콘텐츠 등록 지점.
 *
 * 새 콘텐츠 파일을 만들면 여기에 import + register 한 줄만 추가한다.
 * registerContent()는 앱 부팅 시, 그리고 각 테스트 앞에서 호출된다.
 */

import { clearRegistry, registry, validateContent } from '../core/registry.ts';
import { CLASSES } from './classes.ts';
import { EFFECTS } from './effects.ts';
import { GATES } from './gates.ts';
import { ITEMS } from './items.ts';
import { QUESTS } from './quests.ts';
import { SHOP_GOODS } from './shop.ts';
import { STORIES } from './stories.ts';
import { CHARACTERS } from './characters.ts';
import { MONSTERS } from './monsters.ts';
import { SKILLS } from './skills.ts';
import { TIER_SKILLS } from './skills-tier.ts';

let registered = false;

export function registerContent(options: { force?: boolean } = {}): void {
  if (registered && !options.force) return;
  clearRegistry();

  registry.effects.register(...EFFECTS);
  registry.skills.register(...SKILLS, ...TIER_SKILLS);
  registry.items.register(...ITEMS);
  registry.monsters.register(...MONSTERS);
  registry.gates.register(...GATES);
  registry.classes.register(...CLASSES);
  registry.quests.register(...QUESTS);
  registry.shopGoods.register(...SHOP_GOODS);
  registry.stories.register(...STORIES);
  registry.characters.register(...CHARACTERS);

  registered = true;
}

/** 부팅 시 콘텐츠 무결성을 확인한다. 문제가 있으면 콘솔에 남긴다. */
export function verifyContent(): string[] {
  const problems = validateContent();
  if (problems.length > 0) {
    console.error('[content] 콘텐츠 참조 오류:\n' + problems.map((p) => ` - ${p}`).join('\n'));
  }
  return problems;
}

export { CHARACTERS, CLASSES, EFFECTS, GATES, ITEMS, MONSTERS, QUESTS, SHOP_GOODS, SKILLS, STORIES };
