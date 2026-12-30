/**
 * 아트 생성기.
 *
 *   npx tsx scripts/gen-art.ts            # 비어 있는 키만 채운다
 *   npx tsx scripts/gen-art.ts --force    # 생성본을 전부 다시 만든다 (사람 그림은 건드리지 않음)
 *   npx tsx scripts/gen-art.ts --only monster/goblin
 *   npx tsx scripts/gen-art.ts --clean    # 생성본을 지운다
 *
 * 콘텐츠가 요구하는 art 키를 전부 모아 SVG를 그려 public/assets/ 에 떨어뜨리고
 * manifest.json 에 등록한다. 시드가 키 이름이므로 같은 콘텐츠는 언제나 같은 그림이다.
 *
 * 사람이 그린 그림이나 이미지 모델로 만든 PNG/GIF 를 같은 키에 올리면
 * 그 항목은 건드리지 않는다(credit 으로 구분한다). 즉 이 생성본은
 * "진짜 아트가 올 때까지 자리를 지키는 그림"이면서, 그 자체로 쓸 만해야 한다.
 */

import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import type { ArtRefs, ArtSlot, AssetManifest } from '../src/core/art.ts';
import type { Build } from './art/prompt.ts';
import { registerContent } from '../src/content/index.ts';
import { registry } from '../src/core/registry.ts';
import type { Element, Rank } from '../src/core/types.ts';
import type { CreatureSpec, MonsterFamily } from './art/creature.ts';
import { battlerSvg, portraitSvg } from './art/creature.ts';
import { CLASS_ELEMENT } from './art/palette.ts';
import {
  classSubject,
  gateSubject,
  monsterSubject,
  buildOf,
  promptFor,
  type SubjectKind,
} from './art/prompt.ts';
import type { Motif } from './art/scene.ts';
import { GATE_SCENE } from './art/scene.ts';
import { gateSceneSvg, hubSceneSvg } from './art/gates.ts';
import { HUB } from '../src/content/world.ts';

const ASSET_DIR = resolve(process.cwd(), 'public/assets');
const MANIFEST_PATH = resolve(ASSET_DIR, 'manifest.json');

/** 이 문자열이 credit 에 있으면 생성기가 만든 것 — 마음대로 덮어써도 된다. */
const CREDIT = 'procedural svg · scripts/gen-art.ts';

interface Job {
  key: string;
  slot: ArtSlot;
  svg: () => string;
  prompt: string;
}

const CLASS_HAIR: Record<string, CreatureSpec['hair']> = {
  blade: 'short',
  mage: 'hood',
  guardian: 'short',
  assassin: 'hood',
  healer: 'long',
};

const CLASS_PROP: Record<string, CreatureSpec['prop']> = {
  blade: 'sword',
  mage: 'staff',
  guardian: 'shield',
  assassin: 'dagger',
  healer: 'orb',
};

/** 몬스터가 '쓰는' 속성. 스킬이 있으면 첫 스킬에서, 없으면 계열 기본값. */
const FAMILY_ELEMENT: Record<MonsterFamily, Element> = {
  humanoid: 'physical',
  beast: 'physical',
  undead: 'shadow',
  demon: 'fire',
  golem: 'earth',
  insect: 'poison',
  spirit: 'ice',
  dragon: 'fire',
};

function monsterElement(skills: readonly string[], family: MonsterFamily): Element {
  for (const id of skills) {
    const skill = registry.skills.get(id);
    if (skill && skill.element !== 'physical') return skill.element;
  }
  return FAMILY_ELEMENT[family];
}

function collect(): Job[] {
  registerContent({ force: true });
  const jobs: Job[] = [];

  const add = (
    refs: ArtRefs | undefined,
    make: (slot: ArtSlot) => string | null,
    subject: string,
    kind: SubjectKind,
    build?: Build,
  ): void => {
    for (const [slot, key] of Object.entries(refs ?? {})) {
      if (!key) continue;
      const s = slot as ArtSlot;
      const svg = () => make(s);
      jobs.push({
        key,
        slot: s,
        svg: () => {
          const out = svg();
          if (out === null) throw new Error(`${key}: ${s} 슬롯을 그릴 방법이 없습니다`);
          return out;
        },
        prompt: promptFor(s, subject, kind, build),
      });
    }
  };

  for (const cls of registry.classes.all()) {
    const spec: CreatureSpec = {
      id: cls.id,
      name: cls.name,
      family: 'humanoid',
      rank: 'C',
      element: CLASS_ELEMENT[cls.id] ?? 'physical',
      prop: CLASS_PROP[cls.id] ?? 'sword',
      hair: CLASS_HAIR[cls.id] ?? 'short',
      classId: cls.id,
    };
    add(
      cls.art,
      (slot) => (slot === 'battler' ? battlerSvg(spec) : slot === 'portrait' ? portraitSvg(spec) : null),
      classSubject(cls.id),
      'character',
    );
  }

  // 대화 인물 — 헌터와 같은 사람 그림, 계열 색을 빌려 쓴다
  for (const c of registry.characters.all()) {
    const fig = c.figure ?? { hair: 'short', prop: 'none', palette: 'blade' };
    const spec: CreatureSpec = {
      id: `char:${c.id}`,
      name: c.name,
      family: 'humanoid',
      rank: 'C',
      element: CLASS_ELEMENT[fig.palette] ?? 'physical',
      prop: fig.prop,
      hair: fig.hair,
      classId: fig.palette,
    };
    add(
      c.art,
      (slot) => (slot === 'portrait' ? portraitSvg(spec) : slot === 'battler' ? battlerSvg(spec) : null),
      `${c.look ?? 'modern-day Korean person'}, modern-day South Korean gate hunter world`,
      'character',
    );
  }

  for (const m of registry.monsters.all()) {
    const spec: CreatureSpec = {
      id: m.id,
      name: m.name,
      family: m.family,
      rank: m.rank,
      element: monsterElement(m.skills, m.family),
    };
    add(
      m.art,
      (slot) => (slot === 'battler' ? battlerSvg(spec) : slot === 'portrait' ? portraitSvg(spec) : null),
      monsterSubject(m),
      'creature',
      buildOf(m.id, m.family),
    );
  }

  for (const g of registry.gates.all()) {
    const theme = GATE_SCENE[g.id] ?? fallbackTheme(g.rank);
    add(
      g.art,
      (slot) =>
        slot === 'scene'
          ? gateSceneSvg({ id: g.id, name: g.name, rank: g.rank })
          : null,
      gateSubject({ id: g.id, rank: g.rank, motif: theme.motif, element: theme.element }),
      'scene',
    );
  }

  // 거점 — 협회 거리
  add(
    HUB.art,
    (slot) => (slot === 'scene' ? hubSceneSvg(HUB.places) : null),
    'a modern Korean city street at dusk: a glass hunter association tower on the left, a guarded gate rift in a plaza at the centre, a small shop with a striped awning and an infirmary with a red cross on the right',
    'scene',
  );

  return jobs;
}

/** GATE_SCENE 에 없는 게이트가 생겨도 멈추지 않는다. */
function fallbackTheme(rank: Rank): { motif: Motif; element: Element } {
  const high = rank === 'A' || rank === 'S' || rank === 'SS';
  return { motif: high ? 'void' : 'cave', element: high ? 'shadow' : 'earth' };
}

function loadManifest(): AssetManifest {
  if (!existsSync(MANIFEST_PATH)) return { version: 1, basePath: 'assets/', entries: {} };
  return JSON.parse(readFileSync(MANIFEST_PATH, 'utf8')) as AssetManifest;
}

function saveManifest(manifest: AssetManifest): void {
  writeFileSync(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`);
}

function isGenerated(manifest: AssetManifest, key: string): boolean {
  return manifest.entries[key]?.credit === CREDIT;
}

function arg(name: string): string | undefined {
  const at = process.argv.indexOf(name);
  return at >= 0 ? process.argv[at + 1] : undefined;
}

function main(): void {
  const manifest = loadManifest();
  const force = process.argv.includes('--force');
  const clean = process.argv.includes('--clean');
  const only = arg('--only');
  let jobs = collect();
  if (only) jobs = jobs.filter((j) => j.key.includes(only));

  if (clean) {
    let removed = 0;
    for (const job of jobs) {
      if (!isGenerated(manifest, job.key)) continue;
      const file = resolve(ASSET_DIR, `${job.key}.svg`);
      if (existsSync(file)) rmSync(file);
      delete manifest.entries[job.key];
      removed += 1;
    }
    saveManifest(manifest);
    console.log(`생성본 ${removed}개를 지웠습니다.`);
    return;
  }

  let made = 0;
  let kept = 0;
  let bytes = 0;
  for (const job of jobs) {
    const registered = job.key in manifest.entries;
    // 사람이 넣은 그림은 --force 로도 덮지 않는다.
    // 생성기가 지울 수 있는 건 자기가 만든 것뿐이다. 이 보장이 깨지면
    // 아트 작업을 하루 날린다.
    if (registered && !isGenerated(manifest, job.key)) {
      kept += 1;
      continue;
    }
    if (registered && isGenerated(manifest, job.key) && !force) {
      const file = resolve(ASSET_DIR, `${job.key}.svg`);
      if (existsSync(file)) {
        kept += 1;
        continue;
      }
    }
    const svg = job.svg();
    const file = resolve(ASSET_DIR, `${job.key}.svg`);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, svg);
    manifest.entries[job.key] = {
      default: { kind: 'still', src: `${job.key}.svg` },
      prompt: job.prompt,
      credit: CREDIT,
    };
    made += 1;
    bytes += Buffer.byteLength(svg);
  }

  saveManifest(manifest);
  console.log(
    `아트 키 ${jobs.length}개 — 새로 ${made}개 생성, ${kept}개 유지 (${(bytes / 1024).toFixed(0)} KB)`,
  );
  if (made > 0) console.log(`→ ${ASSET_DIR}`);
}

main();
