/**
 * 아트 현황 리포트.
 *
 *   npx tsx scripts/art-report.ts              # 비어 있는 아트 키 목록
 *   npx tsx scripts/art-report.ts --prompts    # 그대로 붙여넣을 생성 프롬프트
 *   npx tsx scripts/art-report.ts --prompts battler   # 특정 슬롯만
 *   npx tsx scripts/art-report.ts --stub       # 비어 있는 키를 매니페스트에 틀만 추가
 *
 * 콘텐츠가 요구하는 art 키를 전부 모아 public/assets/manifest.json 과 비교한다.
 * AI로 그림을 만들 때 "무엇을 몇 장 만들어야 하는지" 목록을 뽑는 용도다.
 */

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import type { AssetManifest, ArtRefs, ArtSlot } from '../src/core/art.ts';
import { registerContent } from '../src/content/index.ts';
import { registry } from '../src/core/registry.ts';
import {
  CLASS_SUBJECT,
  FAMILY_SUBJECT,
  SLOT_SPEC,
  promptFor,
} from './art/prompt.ts';

const MANIFEST_PATH = resolve(process.cwd(), 'public/assets/manifest.json');

interface Needed {
  key: string;
  slot: ArtSlot;
  owner: string;
  label: string;
  /** 생성 프롬프트 힌트 */
  hint: string;
  /** 영어 프롬프트용 소재 */
  subject?: string;
}

function collect(): Needed[] {
  registerContent({ force: true });
  const out: Needed[] = [];

  const push = (
    refs: ArtRefs | undefined,
    owner: string,
    label: string,
    hint: string,
    subject?: string,
  ) => {
    for (const [slot, key] of Object.entries(refs ?? {})) {
      if (key) out.push({ key, slot: slot as ArtSlot, owner, label, hint, subject });
    }
  };

  for (const cls of registry.classes.all()) {
    push(
      cls.art,
      `class:${cls.id}`,
      cls.name,
      `${cls.name} — ${cls.tagline}`,
      `${CLASS_SUBJECT[cls.id] ?? 'awakened hunter'}, modern-day South Korean gate hunter`,
    );
  }
  for (const m of registry.monsters.all()) {
    push(
      m.art,
      `monster:${m.id}`,
      m.name,
      `${m.rank}급 ${m.family} "${m.name}" — ${m.description}`,
      `${FAMILY_SUBJECT[m.family] ?? m.family} called "${m.name}", rank ${m.rank} dungeon monster`,
    );
  }
  for (const g of registry.gates.all()) {
    push(
      g.art,
      `gate:${g.id}`,
      g.name,
      `${g.rank}급 게이트 "${g.name}" — ${g.description}`,
      `interior of a rank-${g.rank} dungeon called "${g.name}"`,
    );
  }
  for (const item of registry.items.all()) {
    push(
      item.art,
      `item:${item.id}`,
      item.name,
      `${item.name} — ${item.description}`,
      `game inventory item: ${item.name}`,
    );
  }
  for (const skill of registry.skills.all()) {
    push(
      skill.art,
      `skill:${skill.id}`,
      skill.name,
      `${skill.name} — ${skill.description}`,
      `${skill.element} element combat effect: ${skill.name}`,
    );
  }
  return out;
}

function loadManifest(): AssetManifest {
  if (!existsSync(MANIFEST_PATH)) return { version: 1, basePath: 'assets/', entries: {} };
  return JSON.parse(readFileSync(MANIFEST_PATH, 'utf8')) as AssetManifest;
}

function main(): void {
  const needed = collect();
  const manifest = loadManifest();
  const missing = needed.filter((n) => !(n.key in manifest.entries));
  const present = needed.length - missing.length;

  console.log(`아트 키 ${needed.length}개 중 ${present}개 등록됨, ${missing.length}개 비어 있음\n`);

  const promptsAt = process.argv.indexOf('--prompts');
  if (promptsAt >= 0) {
    const only = process.argv[promptsAt + 1];
    const slots = (
      only && only in SLOT_SPEC ? [only as ArtSlot] : (Object.keys(SLOT_SPEC) as ArtSlot[])
    );
    console.log('# 생성 프롬프트');
    console.log('# 키마다 한 장씩 만들어 public/assets/<키>.png 로 저장한 뒤');
    console.log('# npx tsx scripts/art-report.ts --stub 을 돌리면 매니페스트에 등록됩니다.\n');
    for (const slot of slots) {
      const list = missing.filter((n) => n.slot === slot);
      if (list.length === 0) continue;
      console.log(`## ${slot} — ${SLOT_SPEC[slot]}`);
      for (const n of list) {
        console.log(`\n[${n.key}]`);
        console.log(promptFor(slot, n.subject ?? n.label));
      }
      console.log('');
    }
    return;
  }

  if (missing.length > 0) {
    const bySlot = new Map<ArtSlot, Needed[]>();
    for (const n of missing) {
      const list = bySlot.get(n.slot) ?? [];
      list.push(n);
      bySlot.set(n.slot, list);
    }
    for (const [slot, list] of bySlot) {
      console.log(`── ${slot} (${SLOT_SPEC[slot]}) — ${list.length}개`);
      for (const n of list) console.log(`   ${n.key}\n      ${n.hint}`);
      console.log('');
    }
  }

  if (process.argv.includes('--stub')) {
    for (const n of missing) {
      manifest.entries[n.key] = {
        default: { kind: 'still', src: `${n.key}.png` },
        prompt: promptFor(n.slot, n.subject ?? n.label),
      };
    }
    writeFileSync(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`);
    console.log(`매니페스트에 ${missing.length}개 항목의 틀을 추가했습니다: ${MANIFEST_PATH}`);
    console.log('이제 같은 경로에 이미지 파일을 넣으면 됩니다.');
  }
}

main();
