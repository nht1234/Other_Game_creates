/**
 * AI로 만든 이미지를 게임에 꽂는다.
 *
 *   npx tsx scripts/import-art.ts              # art-in/ 을 읽어 설치
 *   npx tsx scripts/import-art.ts --dir ~/Downloads/gate
 *   npx tsx scripts/import-art.ts --dry        # 무엇이 어디로 갈지만 보여준다
 *   npx tsx scripts/import-art.ts --file ~/Downloads/a.png --key class/blade/portrait
 *                                              # 한 장만. 이름을 안 바꿔도 된다
 *   npx tsx scripts/import-art.ts --keys       # 쓸 수 있는 아트 키 전부
 *
 * 포즈(상태)별 그림
 *   파일 이름 끝에 `@포즈` 를 붙이면 그 상태의 그림으로 들어간다.
 *     class/mage/battler@attack.png   → 공격할 때
 *     monster__goblin__battler@hit.png → 맞을 때
 *   포즈: idle(=기본) · attack · cast · hit · down
 *   전투 입상(battler)의 기본 그림을 새로 넣으면 '상반신' 표시가 지워지고(전신으로 본다),
 *   보는 방향이 정해진다 — 헌터는 오른쪽, 몬스터는 왼쪽 (프롬프트가 그렇게 요청한다).
 *
 * 쓰는 법
 *   1. `npx tsx scripts/art-report.ts --pack` 으로 docs/ART-PROMPTS.md 를 뽑는다.
 *      키마다 프롬프트와 **저장할 파일 이름**이 적혀 있다.
 *   2. 이미지 모델에서 그림을 만들어 그 이름 그대로 art-in/ 에 넣는다.
 *      폴더를 그대로 살려도 되고(art-in/monster/goblin/battler.png),
 *      납작하게 넣어도 된다(art-in/monster__goblin__battler.png).
 *   3. 이 스크립트를 돌린다.
 *
 * 설치된 그림은 `credit` 이 사람 것이므로 gen-art.ts --force 로도 덮이지 않는다.
 * 지우고 SVG로 되돌리려면 그 파일을 지우고 gen-art 를 다시 돌리면 된다.
 */

import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, relative, resolve } from 'node:path';
import type { AssetManifest } from '../src/core/art.ts';
import { registerContent } from '../src/content/index.ts';
import { registry } from '../src/core/registry.ts';
import { HUB } from '../src/content/world.ts';

const ROOT = process.cwd();
const ASSETS = resolve(ROOT, 'public/assets');
const MANIFEST_PATH = join(ASSETS, 'manifest.json');

/** 이 확장자만 받는다 */
const KIND_OF: Record<string, 'still' | 'animated'> = {
  '.png': 'still',
  '.jpg': 'still',
  '.jpeg': 'still',
  '.webp': 'still',
  '.svg': 'still',
  '.gif': 'animated',
  '.webm': 'animated',
  '.mp4': 'animated',
};

/** 사람이 넣은 그림임을 표시한다. 생성기는 이 값을 건드리지 않는다. */
const CREDIT = 'ai image · 사람이 넣음';

function argOf(flag: string): string | undefined {
  const i = process.argv.indexOf(flag);
  return i >= 0 ? process.argv[i + 1] : undefined;
}

/** 콘텐츠가 요구하는 모든 아트 키 */
function artKeys(): Set<string> {
  registerContent({ force: true });
  const keys = new Set<string>();
  const add = (refs: Record<string, string | undefined> | undefined): void => {
    for (const key of Object.values(refs ?? {})) if (key) keys.add(key);
  };
  for (const c of registry.classes.all()) add(c.art as never);
  for (const m of registry.monsters.all()) add(m.art as never);
  for (const g of registry.gates.all()) add(g.art as never);
  for (const i of registry.items.all()) add(i.art as never);
  for (const s of registry.skills.all()) add(s.art as never);
  add(HUB.art as never);
  return keys;
}

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

/**
 * 파일 경로에서 아트 키를 알아낸다.
 * `monster/goblin/battler.png` 도, `monster__goblin__battler.png` 도,
 * `monster-goblin-battler.png` 도 같은 키로 본다.
 */
const POSES = ['idle', 'attack', 'cast', 'hit', 'down'] as const;
type Pose = (typeof POSES)[number];

/** `…battler@attack.png` → 'attack'. 없으면 undefined */
export function poseOf(rel: string): Pose | undefined {
  const noExt = rel.slice(0, rel.length - extname(rel).length);
  const m = /@(idle|attack|cast|hit|down)$/.exec(noExt);
  return m ? (m[1] as Pose) : undefined;
}

export function keyOf(rel: string, keys: Set<string>): string | undefined {
  const noExt = rel.slice(0, rel.length - extname(rel).length).replace(/@(idle|attack|cast|hit|down)$/, '');
  const candidates = [
    noExt,
    noExt.replaceAll('__', '/'),
    noExt.replaceAll('\\', '/'),
    noExt.replaceAll('-', '/'),
  ];
  for (const c of candidates) if (keys.has(c)) return c;
  // 마지막 수단: 파일 이름 끝이 일치하는 키를 찾는다.
  // 단 **하나로 좁혀질 때만** 쓴다. portrait.png 처럼 흔한 이름을 아무 키에나
  // 꽂아버리면 엉뚱한 자리에 그림이 들어가고, 그걸 눈치채는 건 한참 뒤다.
  const tail = noExt.split(/[\\/]/).slice(-3).join('/');
  const hits = [...keys].filter((k) => k === tail || k.endsWith(`/${tail}`));
  return hits.length === 1 ? hits[0] : undefined;
}

/** 설치할 거리 하나 */
interface Source {
  /** 원본 파일의 실제 경로 */
  path: string;
  /** 사람에게 보여줄 이름 */
  label: string;
  /** --key 로 직접 지정했다면 그 키 */
  forced?: string;
}

function main(): void {
  const dry = process.argv.includes('--dry');
  const keys = artKeys();

  if (process.argv.includes('--keys')) {
    for (const k of [...keys].sort()) console.log(k);
    console.log(`\n아트 키 ${keys.size}개. --key 에 그대로 넣으면 된다.`);
    return;
  }

  const one = argOf('--file');
  const forced = argOf('--key');
  const sources: Source[] = [];

  if (forced && !keys.has(forced)) {
    console.log(`그런 아트 키가 없습니다: ${forced}`);
    console.log('npx tsx scripts/import-art.ts --keys   # 쓸 수 있는 키 목록');
    process.exitCode = 1;
    return;
  }

  if (one) {
    const path = resolve(ROOT, one);
    if (!existsSync(path)) {
      console.log(`파일이 없습니다: ${path}`);
      process.exitCode = 1;
      return;
    }
    sources.push({ path, label: one, ...(forced ? { forced } : {}) });
  } else {
    const dir = resolve(ROOT, argOf('--dir') ?? 'art-in');
    if (!existsSync(dir)) {
      console.log(`폴더가 없습니다: ${dir}`);
      console.log('만들고 그 안에 그림을 넣은 뒤 다시 실행하세요.');
      console.log('  mkdir -p art-in');
      console.log('  npx tsx scripts/art-report.ts --pack   # 파일 이름 목록이 나옵니다');
      console.log('');
      console.log('한 장만 넣어보려면 이름을 안 바꿔도 된다:');
      console.log('  npx tsx scripts/import-art.ts --file <그림> --key class/blade/portrait');
      return;
    }
    for (const path of walk(dir)) {
      sources.push({ path, label: relative(dir, path).replaceAll('\\', '/'), ...(forced ? { forced } : {}) });
    }
  }

  const manifest: AssetManifest = existsSync(MANIFEST_PATH)
    ? (JSON.parse(readFileSync(MANIFEST_PATH, 'utf8')) as AssetManifest)
    : { version: 1, basePath: 'assets/', entries: {} };

  let installed = 0;
  const skipped: string[] = [];

  for (const source of sources) {
    const ext = extname(source.path).toLowerCase();
    const kind = KIND_OF[ext];
    if (!kind) {
      skipped.push(`${source.label} — 지원하지 않는 확장자`);
      continue;
    }
    const rel = source.label;
    const key = source.forced ?? keyOf(rel, keys);
    if (!key) {
      skipped.push(`${rel} — 어떤 아트 키인지 알 수 없음 (--key 로 지정할 수 있다)`);
      continue;
    }

    const pose = poseOf(rel);
    const state = pose && pose !== 'idle' ? pose : undefined;
    const src = state ? `${key}.${state}${ext}` : `${key}${ext}`;
    const dest = join(ASSETS, src);
    if (!dry) {
      mkdirSync(dirname(dest), { recursive: true });
      copyFileSync(source.path, dest);
      const prev = manifest.entries[key];
      if (state) {
        // 포즈 그림만 넣고 기본 그림은 그대로 둔다 (기본이 없으면 이 그림을 기본으로도 쓴다)
        manifest.entries[key] = {
          ...prev,
          default: prev?.default ?? { kind, src },
          states: { ...(prev?.states ?? {}), [state]: { kind, src } },
          credit: CREDIT,
        };
      } else {
        const next = { ...prev, default: { kind, src }, credit: CREDIT };
        if (key.endsWith('/battler')) {
          delete next.framing;
          next.facing = key.startsWith('class/') ? 'right' : 'left';
        }
        manifest.entries[key] = next;
      }
    }
    console.log(`  ${rel}  →  ${key}${state ? ` [${state}]` : ''}  (${kind})`);
    installed += 1;
  }

  if (!dry && installed > 0) {
    writeFileSync(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`);
  }

  console.log('');
  console.log(`${installed}개 설치${dry ? ' 예정 (--dry)' : ''}, ${skipped.length}개 건너뜀`);
  for (const s of skipped) console.log(`  건너뜀: ${s}`);

  const filled = [...keys].filter((k) => manifest.entries[k]?.credit === CREDIT).length;
  console.log(`\n아트 키 ${keys.size}개 중 ${filled}개가 사람이 넣은 그림입니다.`);
  if (filled < keys.size) {
    console.log('나머지는 생성 SVG가 채우고 있습니다 — npx tsx scripts/art-report.ts --pack');
  }
  console.log('\n확인: npm run dev  /  npm test -- art');
}

/** 테스트에서 import 할 때는 돌지 않아야 한다. */
if (process.argv[1]?.endsWith('import-art.ts')) main();
