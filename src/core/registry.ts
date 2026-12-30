/**
 * 콘텐츠 레지스트리.
 *
 * 몬스터·스킬·아이템·효과·게이트·클래스 정의를 ID로 찾아 쓴다.
 * 콘텐츠 추가 = content/ 에 데이터 한 줄 추가 + register 호출. 엔진은 건드리지 않는다.
 */

import type { EffectDef } from './effects.ts';
import type { SkillDef } from './skills.ts';
import type { MonsterDef } from './monster.ts';
import type { ItemDef } from './items.ts';
import type { GateDef } from './dungeon.ts';
import type { HunterClassDef } from './hunter.ts';
import type { QuestDef } from './quests.ts';
import type { ShopGood } from './shop.ts';
import type { StoryChapter } from './story.ts';
import type { CharacterDef } from './chat.ts';

export class Table<T extends { id: string }> {
  private map = new Map<string, T>();

  constructor(readonly label: string) {}

  register(...defs: T[]): this {
    for (const def of defs) {
      if (this.map.has(def.id)) {
        throw new Error(`[registry] ${this.label} ID 중복: ${def.id}`);
      }
      this.map.set(def.id, def);
    }
    return this;
  }

  get(id: string | undefined): T | undefined {
    return id ? this.map.get(id) : undefined;
  }

  /** 없으면 예외. 콘텐츠 오타를 조기에 잡기 위한 용도. */
  require(id: string): T {
    const def = this.map.get(id);
    if (!def) throw new Error(`[registry] ${this.label} 정의를 찾을 수 없습니다: ${id}`);
    return def;
  }

  has(id: string | undefined): boolean {
    return !!id && this.map.has(id);
  }

  all(): T[] {
    return [...this.map.values()];
  }

  get size(): number {
    return this.map.size;
  }

  clear(): void {
    this.map.clear();
  }
}

export const registry = {
  skills: new Table<SkillDef>('스킬'),
  effects: new Table<EffectDef>('상태이상'),
  monsters: new Table<MonsterDef>('몬스터'),
  items: new Table<ItemDef>('아이템'),
  gates: new Table<GateDef>('게이트'),
  classes: new Table<HunterClassDef>('클래스'),
  quests: new Table<QuestDef>('협회 의뢰'),
  shopGoods: new Table<ShopGood>('매점 매물'),
  stories: new Table<StoryChapter>('서사'),
  characters: new Table<CharacterDef>('인물'),
};

export function clearRegistry(): void {
  for (const table of Object.values(registry)) table.clear();
}

/**
 * 콘텐츠 간 참조 무결성을 검사한다.
 * 개발 중 오타 때문에 런타임에서 터지는 걸 막는다. 테스트와 부팅 시 호출한다.
 */
export function validateContent(): string[] {
  const problems: string[] = [];
  const note = (msg: string) => problems.push(msg);

  for (const c of registry.characters.all()) {
    if (c.classId && !registry.classes.has(c.classId)) note(`인물 '${c.id}' 의 계열 '${c.classId}' 가 없습니다`);
    if (c.classId && !registry.stories.has(`${c.classId}_${c.storyChapter ?? 0}`)) {
      note(`인물 '${c.id}' 가 등장하는 장 '${c.classId}_${c.storyChapter ?? 0}' 이 없습니다`);
    }
  }

  for (const skill of registry.skills.all()) {
    for (const app of skill.applies ?? []) {
      if (!registry.effects.has(app.effectId)) {
        note(`스킬 '${skill.id}' 가 없는 상태이상 '${app.effectId}' 를 참조합니다`);
      }
    }
    for (const req of skill.requires?.skills ?? []) {
      if (!registry.skills.has(req)) {
        note(`스킬 '${skill.id}' 의 선행 스킬 '${req}' 가 없습니다`);
      }
    }
    for (const cls of skill.requires?.classes ?? []) {
      if (!registry.classes.has(cls)) {
        note(`스킬 '${skill.id}' 가 없는 클래스 '${cls}' 를 참조합니다`);
      }
    }
  }

  for (const monster of registry.monsters.all()) {
    for (const skillId of monster.skills) {
      if (!registry.skills.has(skillId)) {
        note(`몬스터 '${monster.id}' 가 없는 스킬 '${skillId}' 를 참조합니다`);
      }
    }
    for (const drop of monster.drops ?? []) {
      if (!registry.items.has(drop.itemId)) {
        note(`몬스터 '${monster.id}' 의 드롭 아이템 '${drop.itemId}' 가 없습니다`);
      }
    }
  }

  for (const chapter of registry.stories.all()) {
    if (!registry.classes.has(chapter.classId)) {
      note(`서사 '${chapter.id}' 가 없는 클래스 '${chapter.classId}' 를 참조합니다`);
    }
    if (chapter.trigger.kind === 'clear' && !registry.gates.has(chapter.trigger.gateId)) {
      note(`서사 '${chapter.id}' 가 없는 게이트 '${chapter.trigger.gateId}' 를 참조합니다`);
    }
  }

  for (const gate of registry.gates.all()) {
    for (const entry of gate.encounters) {
      for (const id of entry.monsters) {
        if (!registry.monsters.has(id)) {
          note(`게이트 '${gate.id}' 가 없는 몬스터 '${id}' 를 참조합니다`);
        }
      }
    }
    for (const id of gate.boss) {
      if (!registry.monsters.has(id)) {
        note(`게이트 '${gate.id}' 의 보스 '${id}' 가 없습니다`);
      }
    }
    for (const drop of gate.clearRewards?.items ?? []) {
      if (!registry.items.has(drop.itemId)) {
        note(`게이트 '${gate.id}' 의 보상 아이템 '${drop.itemId}' 가 없습니다`);
      }
    }
  }

  for (const cls of registry.classes.all()) {
    for (const id of cls.startingSkills) {
      if (!registry.skills.has(id)) {
        note(`클래스 '${cls.id}' 의 시작 스킬 '${id}' 가 없습니다`);
      }
    }
    for (const id of cls.skillTree) {
      if (!registry.skills.has(id)) {
        note(`클래스 '${cls.id}' 의 스킬트리 항목 '${id}' 가 없습니다`);
      }
    }
  }

  for (const item of registry.items.all()) {
    for (const app of item.use?.applies ?? []) {
      if (!registry.effects.has(app.effectId)) {
        note(`아이템 '${item.id}' 가 없는 상태이상 '${app.effectId}' 를 참조합니다`);
      }
    }
    for (const cand of item.unidentified?.candidates ?? []) {
      const target = registry.items.get(cand.id);
      if (!target) {
        note(`미감정 '${item.id}' 의 후보 '${cand.id}' 가 없습니다`);
      } else if (!target.hidden) {
        note(`미감정 '${item.id}' 의 후보 '${cand.id}' 는 hidden 이어야 합니다 (상점에 새지 않도록)`);
      }
    }
  }

  for (const quest of registry.quests.all()) {
    const goal = quest.goal;
    if (goal.kind === 'clearGate' && goal.gateId && !registry.gates.has(goal.gateId)) {
      note(`의뢰 '${quest.id}' 가 없는 게이트 '${goal.gateId}' 를 참조합니다`);
    }
    if (goal.kind === 'collect' && !registry.items.has(goal.itemId)) {
      note(`의뢰 '${quest.id}' 가 없는 아이템 '${goal.itemId}' 를 참조합니다`);
    }
    for (const id of Object.keys(quest.reward.items ?? {})) {
      if (!registry.items.has(id)) {
        note(`의뢰 '${quest.id}' 의 보상 아이템 '${id}' 가 없습니다`);
      }
    }
  }

  for (const good of registry.shopGoods.all()) {
    if (!registry.items.has(good.itemId)) {
      note(`매물 '${good.id}' 가 없는 아이템 '${good.itemId}' 를 참조합니다`);
    }
    const item = registry.items.get(good.itemId);
    if (item?.unidentified && good.section !== 'random') {
      note(`매물 '${good.id}' 는 미감정 장비이므로 랜덤 매물이어야 합니다`);
    }
    if (item?.hidden) {
      note(`매물 '${good.id}' 는 hidden 아이템을 팔 수 없습니다`);
    }
  }

  return problems;
}
