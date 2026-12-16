/**
 * 공유용 정적 빌드.
 *
 *   node scripts/build-artifact.mjs
 *
 * 어느 하위 경로에 올려도 동작하도록 상대 경로(base './')로 빌드하고,
 * 공유 페이지가 쓰는 설명 메타 태그를 넣는다. 결과물은 dist/.
 */

import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = process.cwd();

const DESCRIPTION =
  '현대 판타지 헌터물 턴제 던전 RPG. 각성한 헌터를 만들어 게이트에 들어가고, ' +
  '층마다 나타나는 마수와 턴제로 싸워 보스를 잡는다. ' +
  '다섯 계열 중 하나를 고르고 스탯과 스킬을 올려 더 높은 등급의 게이트를 연다. ' +
  '어두운 UI의 세로형 텍스트 RPG로, 던전 크롤러나 헌터물 웹소설 게임판에 가깝다.';

console.log('빌드 중 (base: ./)...');
execFileSync('npx', ['vite', 'build'], {
  cwd: root,
  stdio: 'inherit',
  env: { ...process.env, BASE_PATH: './' },
});

const indexPath = resolve(root, 'dist/index.html');
let html = readFileSync(indexPath, 'utf8');

if (!html.includes('name="claude:search"')) {
  html = html.replace(
    /<\/title>/,
    `</title>\n    <meta name="claude:search" content="${DESCRIPTION}" />`,
  );
}

writeFileSync(indexPath, html);
console.log('dist/index.html 에 설명 메타 태그를 넣었습니다.');
console.log('\n완료. dist/ 를 그대로 올리면 됩니다.');
