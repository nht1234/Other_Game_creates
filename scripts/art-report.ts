/**
 * 아트 현황 리포트.
 *
 *   npx tsx scripts/art-report.ts              # 비어 있는 아트 키 목록
 *   npx tsx scripts/art-report.ts --prompts    # 그대로 붙여넣을 생성 프롬프트
 *   npx tsx scripts/art-report.ts --prompts battler   # 특정 슬롯만
 *   npx tsx scripts/art-report.ts --stub       # 비어 있는 키를 매니페스트에 틀만 추가
 *   npx tsx scripts/art-report.ts --pack       # docs/ART-PROMPTS.md 에 전체 프롬프트집 생성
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
  NEGATIVE,
  SLOT_SPEC,
  STYLE,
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

/**
 * 프롬프트집을 파일로 뽑는다.
 *
 * 비어 있는 키만이 아니라 **전부** 적는다. 지금 들어 있는 생성 SVG는
 * 임시물이고, 애니 그림으로 갈아끼울 대상이기 때문이다.
 * 키마다 '어떤 이름으로 저장할지'를 같이 적어서, 그대로 art-in/ 에 넣고
 * `npx tsx scripts/import-art.ts` 한 번이면 게임에 붙게 한다.
 */
function writePack(needed: Needed[]): void {
  const path = resolve(process.cwd(), 'docs/ART-PROMPTS.md');
  const lines: string[] = [];
  lines.push('# 아트 프롬프트집');
  lines.push('');
  lines.push('`npx tsx scripts/art-report.ts --pack` 이 만든 파일이다. 직접 고치지 말 것.');
  lines.push('');
  lines.push('## 쓰는 법');
  lines.push('');
  lines.push('1. 아래 프롬프트로 이미지를 만든다.');
  lines.push('2. **저장 이름** 그대로 `art-in/` 아래에 넣는다. 폴더를 살려도 되고');
  lines.push('   `monster__goblin__battler.png` 처럼 납작하게 넣어도 된다.');
  lines.push('3. `npx tsx scripts/import-art.ts` 를 돌린다.');
  lines.push('4. `npm run dev` 로 확인한다.');
  lines.push('');
  lines.push('한 번에 다 만들 필요 없다. 한 장만 넣어도 그 자리만 바뀐다.');
  lines.push('넣지 않은 자리는 생성 SVG가 계속 채운다.');
  lines.push('');
  lines.push('## 공통 스타일 (모든 프롬프트에 이미 붙어 있다)');
  lines.push('');
  lines.push('```');
  lines.push(STYLE);
  lines.push('```');
  lines.push('');
  lines.push('## 네거티브 프롬프트 (모델이 받는다면 같이 넣을 것)');
  lines.push('');
  lines.push('```');
  lines.push(NEGATIVE);
  lines.push('```');
  lines.push('');
  lines.push('## 화풍을 맞추는 요령');
  lines.push('');
  lines.push('- **같은 시드 / 같은 캐릭터 참조**로 한 인물의 입상과 초상을 뽑으면');
  lines.push('  두 그림이 같은 사람이 된다. 모델이 참조 이미지를 받으면 입상을 먼저');
  lines.push('  만들고 그걸 참조로 초상을 뽑는 편이 확실하다.');
  lines.push('- 입상(battler)은 **배경을 투명**으로 뽑아야 한다. 투명이 안 되면');
  lines.push('  단색 배경으로 뽑고 지운다. 배경이 남으면 전투 화면에 네모가 보인다.');
  lines.push('- 배경(scene)에는 **사람을 넣지 않는다.** 게이트 카드 배너로 쓰인다.');
  lines.push('- 움직이는 그림을 원하면 같은 자리에 GIF를 넣으면 된다. 코드 수정은');
  lines.push('  필요 없다 — 매니페스트가 알아서 `animated` 로 잡는다.');
  lines.push('');

  const bySlot = new Map<ArtSlot, Needed[]>();
  for (const n of needed) {
    const list = bySlot.get(n.slot) ?? [];
    list.push(n);
    bySlot.set(n.slot, list);
  }
  for (const [slot, list] of bySlot) {
    lines.push(`## ${slot} — ${SLOT_SPEC[slot]} (${list.length}장)`);
    lines.push('');
    for (const n of list) {
      lines.push(`### ${n.label}`);
      lines.push('');
      lines.push(`- 저장 이름: \`${n.key}.png\``);
      lines.push(`- 대상: ${n.hint}`);
      lines.push('');
      lines.push('```');
      lines.push(promptFor(slot, n.subject ?? n.label));
      lines.push('```');
      lines.push('');
    }
  }
  writeFileSync(path, `${lines.join('\n')}\n`);
  console.log(`프롬프트 ${needed.length}개를 ${path} 에 적었습니다.`);
  console.log('그림을 만들어 art-in/ 에 넣고 npx tsx scripts/import-art.ts 를 돌리세요.');
}

function main(): void {
  const needed = collect();
  const manifest = loadManifest();
  const missing = needed.filter((n) => !(n.key in manifest.entries));
  const present = needed.length - missing.length;

  console.log(`아트 키 ${needed.length}개 중 ${present}개 등록됨, ${missing.length}개 비어 있음\n`);

  if (process.argv.includes('--pack')) {
    writePack(needed);
    return;
  }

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
