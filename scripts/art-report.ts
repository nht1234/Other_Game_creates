/**
 * 아트 현황 리포트.
 *
 *   npx tsx scripts/art-report.ts            # 비어 있는 아트 키 목록
 *   npx tsx scripts/art-report.ts --stub     # 비어 있는 키를 매니페스트에 틀만 추가
 *
 * 콘텐츠가 요구하는 art 키를 전부 모아 public/assets/manifest.json 과 비교한다.
 * AI로 그림을 만들 때 "무엇을 몇 장 만들어야 하는지" 목록을 뽑는 용도다.
 */

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import type { AssetManifest, ArtRefs, ArtSlot } from '../src/core/art.ts';
import { registerContent } from '../src/content/index.ts';
import { registry } from '../src/core/registry.ts';

const MANIFEST_PATH = resolve(process.cwd(), 'public/assets/manifest.json');

interface Needed {
  key: string;
  slot: ArtSlot;
  owner: string;
  label: string;
  /** 생성 프롬프트 힌트 */
  hint: string;
}

function collect(): Needed[] {
  registerContent({ force: true });
  const out: Needed[] = [];

  const push = (refs: ArtRefs | undefined, owner: string, label: string, hint: string) => {
    for (const [slot, key] of Object.entries(refs ?? {})) {
      if (key) out.push({ key, slot: slot as ArtSlot, owner, label, hint });
    }
  };

  for (const cls of registry.classes.all()) {
    push(cls.art, `class:${cls.id}`, cls.name, `${cls.name} — ${cls.tagline}`);
  }
  for (const m of registry.monsters.all()) {
    push(
      m.art,
      `monster:${m.id}`,
      m.name,
      `${m.rank}급 ${m.family} "${m.name}" — ${m.description}`,
    );
  }
  for (const g of registry.gates.all()) {
    push(g.art, `gate:${g.id}`, g.name, `${g.rank}급 게이트 "${g.name}" — ${g.description}`);
  }
  for (const item of registry.items.all()) {
    push(item.art, `item:${item.id}`, item.name, `${item.name} — ${item.description}`);
  }
  for (const skill of registry.skills.all()) {
    push(skill.art, `skill:${skill.id}`, skill.name, `${skill.name} — ${skill.description}`);
  }
  return out;
}

function loadManifest(): AssetManifest {
  if (!existsSync(MANIFEST_PATH)) return { version: 1, basePath: 'assets/', entries: {} };
  return JSON.parse(readFileSync(MANIFEST_PATH, 'utf8')) as AssetManifest;
}

const SLOT_SPEC: Record<ArtSlot, string> = {
  portrait: '1:1 정사각, 512x512, 상반신',
  battler: '3:4 세로, 512x683, 전신, 배경 투명',
  icon: '1:1 정사각, 128x128, 단순한 실루엣',
  scene: '16:9 가로, 1024x576, 배경 일러스트',
  effect: '1:1 또는 애니메이션 GIF, 투명 배경',
};

function main(): void {
  const needed = collect();
  const manifest = loadManifest();
  const missing = needed.filter((n) => !(n.key in manifest.entries));
  const present = needed.length - missing.length;

  console.log(`아트 키 ${needed.length}개 중 ${present}개 등록됨, ${missing.length}개 비어 있음\n`);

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
        prompt: n.hint,
      };
    }
    writeFileSync(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`);
    console.log(`매니페스트에 ${missing.length}개 항목의 틀을 추가했습니다: ${MANIFEST_PATH}`);
    console.log('이제 같은 경로에 이미지 파일을 넣으면 됩니다.');
  }
}

main();
