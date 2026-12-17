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
