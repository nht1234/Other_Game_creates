/**
 * 아트 매니페스트 점검.
 *
 * 게임은 그림이 없어도 글리프로 돌아간다(규칙 6). 그래서 아트가 비어도
 * 아무도 눈치채지 못한 채 묻힌다. 이 테스트가 그걸 잡는다.
 *   - 콘텐츠가 가리키는 art 키는 전부 매니페스트에 있어야 한다
 *   - 매니페스트가 가리키는 파일은 실제로 있어야 한다
 * 콘텐츠를 추가했다면 `npx tsx scripts/gen-art.ts` 를 돌리면 된다.
 */

import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { ArtRefs, AssetManifest } from '../core/art.ts';
import { registerContent } from '../content/index.ts';
import { registry } from '../core/registry.ts';
import { keyOf, poseOf } from '../../scripts/import-art.ts';

const ASSET_DIR = resolve(process.cwd(), 'public/assets');
const manifest = JSON.parse(
  readFileSync(resolve(ASSET_DIR, 'manifest.json'), 'utf8'),
) as AssetManifest;

function neededKeys(): string[] {
  registerContent({ force: true });
  const keys: string[] = [];
  const push = (refs: ArtRefs | undefined): void => {
    for (const key of Object.values(refs ?? {})) if (key) keys.push(key);
  };
  for (const c of registry.classes.all()) push(c.art);
  for (const m of registry.monsters.all()) push(m.art);
  for (const g of registry.gates.all()) push(g.art);
  for (const i of registry.items.all()) push(i.art);
  for (const s of registry.skills.all()) push(s.art);
  return keys;
}

describe('아트 매니페스트', () => {
  it('콘텐츠가 가리키는 아트 키는 전부 등록되어 있다', () => {
    const missing = neededKeys().filter((key) => !(key in manifest.entries));
    expect(missing, `gen-art 를 돌려야 합니다: ${missing.slice(0, 5).join(', ')}`).toEqual([]);
  });

  it('등록된 에셋 파일이 실제로 존재한다', () => {
    const base = manifest.basePath ?? 'assets/';
    const gone: string[] = [];
    for (const [key, entry] of Object.entries(manifest.entries)) {
      const srcs = [entry.default, ...Object.values(entry.states ?? {})].map((a) => a.src);
      for (const src of srcs) {
        if (/^(https?:)?\/\//.test(src) || src.startsWith('data:')) continue;
        const rel = src.startsWith(base) ? src.slice(base.length) : src;
        if (!existsSync(resolve(ASSET_DIR, rel))) gone.push(`${key} → ${src}`);
      }
    }
    expect(gone).toEqual([]);
  });

  it('클래스·몬스터·게이트에 쓸 아트가 한 장이라도 있다', () => {
    expect(Object.keys(manifest.entries).length).toBeGreaterThan(100);
  });
});

/**
 * AI 그림을 넣을 때 파일 이름에서 아트 키를 알아내는 부분.
 *
 * 여기가 틀리면 그림이 **엉뚱한 자리**에 조용히 들어간다. 게임은 멀쩡히
 * 돌아가고 에러도 없어서, 한참 뒤 화면을 보다가 알게 된다.
 */
describe('import-art: 파일 이름 → 아트 키', () => {
  const keys = new Set([
    'class/blade/portrait',
    'class/assassin/portrait',
    'monster/goblin/battler',
    'monster/goblin_archer/battler',
    'gate/mill/scene',
  ]);

  it('폴더를 살린 이름을 받는다', () => {
    expect(keyOf('monster/goblin/battler.png', keys)).toBe('monster/goblin/battler');
  });

  it('__ 로 납작하게 만든 이름을 받는다', () => {
    expect(keyOf('monster__goblin_archer__battler.png', keys)).toBe(
      'monster/goblin_archer/battler',
    );
  });

  it('하나로 좁혀지면 꼬리만 보고도 찾는다', () => {
    expect(keyOf('mill/scene.webp', keys)).toBe('gate/mill/scene');
  });

  it('여러 키에 걸리는 이름은 찍지 않고 포기한다', () => {
    // portrait 로 끝나는 키가 둘이다. 아무거나 고르면 암살자 자리에
    // 검사 그림이 들어간다. 모르면 모른다고 해야 한다.
    expect(keyOf('portrait.png', keys)).toBeUndefined();
  });

  it('없는 대상은 포기한다', () => {
    expect(keyOf('monster/dragon/battler.png', keys)).toBeUndefined();
  });
});

describe('포즈별 그림 파일 이름', () => {
  const keys = new Set(['class/mage/battler', 'monster/goblin/battler']);

  it('`@포즈` 를 떼고 아트 키를 찾는다', () => {
    expect(keyOf('class/mage/battler@attack.png', keys)).toBe('class/mage/battler');
    expect(keyOf('monster__goblin__battler@hit.png', keys)).toBe('monster/goblin/battler');
  });

  it('포즈를 읽는다 — 없으면 기본 그림', () => {
    expect(poseOf('class/mage/battler@cast.png')).toBe('cast');
    expect(poseOf('class/mage/battler@down.webp')).toBe('down');
    expect(poseOf('class/mage/battler.png')).toBeUndefined();
    expect(poseOf('class/mage/battler@dance.png')).toBeUndefined();
  });
});

