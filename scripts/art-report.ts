/**
 * 아트 현황 리포트.
 *
 *   npx tsx scripts/art-report.ts              # 비어 있는 아트 키 목록
 *   npx tsx scripts/art-report.ts --prompts    # 그대로 붙여넣을 생성 프롬프트
 *   npx tsx scripts/art-report.ts --prompts battler   # 특정 슬롯만
 *   npx tsx scripts/art-report.ts --stub       # 비어 있는 키를 매니페스트에 틀만 추가
 *   npx tsx scripts/art-report.ts --pack       # docs/ART-PROMPTS.md 에 전체 프롬프트집 생성
 *   npx tsx scripts/art-report.ts --gpt        # docs/ART-PROMPTS-GPT.md (GPT 에 붙여넣는 문장형)
 *   npx tsx scripts/art-report.ts --gemini     # docs/ART-PROMPTS-GEMINI.md (제미나이용 서술형)
 *   npx tsx scripts/art-report.ts --gpt --only goblin,stray_hound --out docs/X.md
 *                                              # 몇 개만 따로 — 한 묶음씩 뽑을 때
 *   npx tsx scripts/art-report.ts --poses      # docs/ART-PROMPTS-POSES.md — 2D 전투용 포즈별 입상
 *   npx tsx scripts/art-report.ts --poses --only goblin,alley_king   # 몬스터 포즈도 뽑을 때
 *
 * 콘텐츠가 요구하는 art 키를 전부 모아 public/assets/manifest.json 과 비교한다.
 * AI로 그림을 만들 때 "무엇을 몇 장 만들어야 하는지" 목록을 뽑는 용도다.
 */

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import type { AssetManifest, ArtRefs, ArtSlot } from '../src/core/art.ts';
import type { Build } from './art/prompt.ts';
import { registerContent } from '../src/content/index.ts';
import { registry } from '../src/core/registry.ts';
import {
  NEGATIVE,
  NEGATIVE_SCENE,
  SLOT_SPEC,
  STYLE_BASE,
  STYLE_BLOCKS,
  classSubject,
  gateSubject,
  gptPromptFor,
  monsterSubject,
  buildOf,
  geminiPromptFor,
  promptFor,
  POSE_LABEL,
  geminiPosePrompt,
  gptPosePrompt,
  type Pose,
  type SubjectKind,
} from './art/prompt.ts';
import { HUB } from '../src/content/world.ts';
import { GATE_SCENE } from './art/scene.ts';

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
  /** 인물이냐 괴물이냐 배경이냐 — 붙는 스타일 지시문이 다르다 */
  kind: SubjectKind;
  /** 몬스터 계열. 입상 자세를 체형에 맞게 고르는 데 쓴다 */
  family?: string;
  /** 입상 자세와 초상 구도를 정하는 몸꼴. id 우선, 없으면 계열. */
  build?: Build;
}

function collect(): Needed[] {
  registerContent({ force: true });
  const out: Needed[] = [];

  const push = (
    refs: ArtRefs | undefined,
    owner: string,
    label: string,
    hint: string,
    kind: SubjectKind,
    subject?: string,
    family?: string,
    build?: Build,
  ) => {
    for (const [slot, key] of Object.entries(refs ?? {})) {
      if (key) out.push({ key, slot: slot as ArtSlot, owner, label, hint, kind, subject, family, build });
    }
  };

  for (const cls of registry.classes.all()) {
    push(
      cls.art,
      `class:${cls.id}`,
      cls.name,
      `${cls.name} — ${cls.tagline}`,
      'character',
      classSubject(cls.id),
    );
  }
  for (const m of registry.monsters.all()) {
    push(
      m.art,
      `monster:${m.id}`,
      m.name,
      `${m.rank}급 ${m.family} "${m.name}" — ${m.description}`,
      'creature',
      monsterSubject(m),
      m.family,
      buildOf(m.id, m.family),
    );
  }
  for (const g of registry.gates.all()) {
    push(
      g.art,
      `gate:${g.id}`,
      g.name,
      `${g.rank}급 게이트 "${g.name}" — ${g.description}`,
      'scene',
      gateSubject({ id: g.id, rank: g.rank, ...GATE_SCENE[g.id] }),
    );
  }
  push(
    HUB.art,
    'world:hub',
    HUB.name,
    '거점 — 협회 거리. 건물 배치는 src/content/world.ts 를 지킬 것 (왼쪽 협회 탑, 가운데 게이트 광장, 오른쪽 매점·의무실)',
    'scene',
    'a modern Korean city street at dusk seen from the front: a tall glass hunter association tower filling the left quarter, a guarded gate rift between two barrier pillars in a plaza at the centre, a small shop with a striped awning and a display window of potions right of centre, and a white infirmary with a red cross at the far right, all standing on the same paved plaza',
  );
  for (const item of registry.items.all()) {
    push(
      item.art,
      `item:${item.id}`,
      item.name,
      `${item.name} — ${item.description}`,
      'object',
      `game inventory item: ${item.name}`,
    );
  }
  for (const skill of registry.skills.all()) {
    push(
      skill.art,
      `skill:${skill.id}`,
      skill.name,
      `${skill.name} — ${skill.description}`,
      'effect',
      `${skill.element} element combat effect`,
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
  lines.push('아래 프롬프트에는 **이미 붙어 있다.** 따로 넣을 필요 없다.');
  lines.push('화풍을 손보고 싶으면 `scripts/art/prompt.ts` 한 군데만 고치고');
  lines.push('`npx tsx scripts/art-report.ts --pack` 을 다시 돌리면 140개가 같이 바뀐다.');
  lines.push('');
  lines.push('모든 그림의 바탕:');
  lines.push('');
  lines.push('```');
  lines.push(STYLE_BASE);
  lines.push('```');
  lines.push('');
  lines.push('여기에 종류별로 더 붙는다:');
  lines.push('');
  for (const b of STYLE_BLOCKS) {
    lines.push(`**${b.label}**`);
    lines.push('');
    lines.push('```');
    lines.push(b.text);
    lines.push('```');
    lines.push('');
  }
  lines.push('## 네거티브 프롬프트 (모델이 받는다면 같이 넣을 것)');
  lines.push('');
  lines.push('인물 · 몬스터 · 아이템 · 이펙트:');
  lines.push('');
  lines.push('```');
  lines.push(NEGATIVE);
  lines.push('```');
  lines.push('');
  lines.push('배경(scene)은 사람이 들어가면 못 쓴다. 금지어를 더 건다:');
  lines.push('');
  lines.push('```');
  lines.push(NEGATIVE_SCENE);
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
  lines.push('- 프롬프트에 한국어 이름은 일부러 빼 두었다. 금지어에 `text` 가');
  lines.push('  들어가 있는데 한글 이름을 같이 주면 모델이 간판·글자를 그려 넣으려 든다.');
  lines.push('  이름은 각 항목의 \'대상\' 줄에만 적어 두었으니 사람이 보고 고르면 된다.');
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
    if (slot === 'scene') {
      lines.push('> 이 절은 **배경 전용 네거티브**를 쓴다. 사람이 한 명이라도');
      lines.push('> 들어가면 게이트 카드 배너로 못 쓴다.');
      lines.push('');
    }
    for (const n of list) {
      lines.push(`### ${n.label}`);
      lines.push('');
      lines.push(`- 저장 이름: \`${n.key}.png\``);
      lines.push(`- 대상: ${n.hint}`);
      lines.push('');
      lines.push('```');
      lines.push(promptFor(slot, n.subject ?? n.label, n.kind, n.build));
      lines.push('```');
      lines.push('');
    }
  }
  writeFileSync(path, `${lines.join('\n')}\n`);
  console.log(`프롬프트 ${needed.length}개를 ${path} 에 적었습니다.`);
  console.log('그림을 만들어 art-in/ 에 넣고 npx tsx scripts/import-art.ts 를 돌리세요.');
}

/**
 * GPT(ChatGPT 이미지 생성)용 프롬프트집.
 *
 * GPT 는 네거티브 칸이 따로 없고 태그 나열보다 문장을 잘 따른다.
 * 소재 문장은 --pack 과 같은 걸 쓰므로 둘이 갈라지지 않는다.
 */
function writeGptPack(needed: Needed[], out = 'docs/ART-PROMPTS-GPT.md'): void {
  const path = resolve(process.cwd(), out);
  const lines: string[] = [];
  lines.push('# 아트 프롬프트집 — GPT용');
  lines.push('');
  lines.push(`\`${['npx tsx scripts/art-report.ts', ...process.argv.slice(2)].join(' ')}\` 이 만든 파일이다. 직접 고치지 말 것.`);
  lines.push('');
  lines.push('태그를 쉼표로 늘어놓은 `ART-PROMPTS.md` 와 내용은 같고, **문장으로** 다시 썼다.');
  lines.push('GPT 는 네거티브 프롬프트 칸이 따로 없어서 금지 사항도 문장 안에 넣었다.');
  lines.push('블록 하나를 통째로 복사해 GPT 에 그대로 붙여 넣으면 된다.');
  lines.push('');
  lines.push('받은 그림은 이름을 바꿀 필요 없다. 자리만 지정하면 된다.');
  lines.push('');
  lines.push('```bash');
  lines.push('npx tsx scripts/import-art.ts --file <받은 그림> --key <아트 키>');
  lines.push('```');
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
      lines.push(`- 아트 키: \`${n.key}\``);
      lines.push(`- 대상: ${n.hint}`);
      lines.push('');
      lines.push('```');
      lines.push(gptPromptFor(slot, n.subject ?? n.label, n.kind, n.build));
      lines.push('```');
      lines.push('');
    }
  }
  writeFileSync(path, `${lines.join('\n')}\n`);
  console.log(`GPT용 프롬프트 ${needed.length}개를 ${path} 에 적었습니다.`);
}

/**
 * 제미나이용 팩.
 *
 * GPT 팩과 안내문이 다르다. 투명 배경을 받을 수 없어서 순검정 단색을
 * 달라고 하므로, 받은 뒤 배경을 벗겨야 한다는 걸 파일 머리에 적어 둔다.
 */
function writeGeminiPack(needed: Needed[], out = 'docs/ART-PROMPTS-GEMINI.md'): void {
  const path = resolve(process.cwd(), out);
  const lines: string[] = [];
  lines.push('# 아트 프롬프트집 — 제미나이용');
  lines.push('');
  lines.push(`\`${['npx tsx scripts/art-report.ts', ...process.argv.slice(2)].join(' ')}\` 이 만든 파일이다. 직접 고치지 말 것.`);
  lines.push('');
  lines.push('`ART-PROMPTS-GPT.md` 와 대상은 같고, **제미나이(Nano Banana)에 맞게** 다시 썼다.');
  lines.push('구글 문서가 권하는 방식이 GPT 와 세 가지 다르다.');
  lines.push('');
  lines.push('- 태그 나열 대신 **서술형 문단**. 흩어진 단어보다 이어 쓴 쪽이 낫다고 못박아 두었다.');
  lines.push('- 금지어 목록 대신 **원하는 것**을 적는다. "글자 금지"가 아니라 "화면에 든 건 그림뿐"으로 쓴다.');
  lines.push('- 화면비를 말로 받는다. 첫 문장에 들어 있다.');
  lines.push('');
  lines.push('**투명 배경은 요구하지 않았다.** 알파를 직접 내주는 건 API 의 `background: TRANSPARENT` 뿐이고,');
  lines.push('채팅창에는 그 값을 넣을 자리가 없다. 그래서 입상은 **순검정 단색** 배경을 달라고 한다.');
  lines.push('받은 뒤 `rembg` 로 벗겨 내면 된다 — 단색이 체커무늬보다 훨씬 깨끗하게 떨어진다.');
  lines.push('자세한 건 `docs/ART.md` 의 "입상(battler)은 배경이 없어야 한다" 절에 있다.');
  lines.push('');
  lines.push('받은 그림은 이름을 바꿀 필요 없다. 자리만 지정하면 된다.');
  lines.push('');
  lines.push('```bash');
  lines.push('npx tsx scripts/import-art.ts --file <받은 그림> --key <아트 키>');
  lines.push('```');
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
      lines.push(`- 아트 키: \`${n.key}\``);
      lines.push(`- 대상: ${n.hint}`);
      lines.push('');
      lines.push('```');
      lines.push(geminiPromptFor(slot, n.subject ?? n.label, n.kind, n.build));
      lines.push('```');
      lines.push('');
    }
  }
  writeFileSync(path, `${lines.join('\n')}\n`);
  console.log(`제미나이용 프롬프트 ${needed.length}개를 ${path} 에 적었습니다.`);
}

/**
 * `--only a,b,c` — 아트 키에 들어 있는 id 로 걸러낸다.
 * 한 번에 140장을 뽑을 일은 없다. 보통 "초반 몬스터 열 마리"처럼
 * 묶음으로 작업하므로, 그 묶음만 따로 뽑을 수 있어야 한다.
 */
const POSES: Pose[] = ['idle', 'attack', 'cast', 'hit', 'down'];

/**
 * 2D 전투 장면용 포즈 팩.
 *
 * 헌터 다섯 계열은 늘 넣는다 (지금 상반신 그림인 계열이 많아서 가장 시급하다).
 * --only 로 몬스터 id 를 주면 그 몬스터의 포즈도 넣는다.
 */
function writePosePack(out = 'docs/ART-PROMPTS-POSES.md'): void {
  registerContent({ force: true });
  const at = process.argv.indexOf('--only');
  const extra = at >= 0 ? (process.argv[at + 1] ?? '').split(',').map((x) => x.trim()).filter(Boolean) : [];
  const subjects: { id: string; label: string; key: string; subject: string; kind: SubjectKind; facing: 'right' | 'left' }[] = [];
  for (const cls of registry.classes.all()) {
    if (cls.art?.battler) subjects.push({ id: cls.id, label: `${cls.name} (헌터)`, key: cls.art.battler, subject: classSubject(cls.id), kind: 'character', facing: 'right' });
  }
  for (const id of extra) {
    const m = registry.monsters.get(id);
    if (!m) {
      console.error(`그런 몬스터가 없습니다: ${id}`);
      process.exit(1);
    }
    if (m.art?.battler) subjects.push({ id: m.id, label: `${m.name} (몬스터)`, key: m.art.battler, subject: monsterSubject(m), kind: 'creature', facing: 'left' });
  }

  const lines: string[] = [];
  lines.push('# 포즈별 전투 입상 프롬프트 — 2D 전투 장면용');
  lines.push('');
  lines.push(`\`${['npx tsx scripts/art-report.ts', ...process.argv.slice(2)].join(' ')}\` 이 만든 파일이다. 직접 고치지 말 것.`);
  lines.push('');
  lines.push('전투 장면은 헌터를 **왼쪽(오른쪽을 봄)**, 몬스터를 **오른쪽(왼쪽을 봄)** 에 세운다.');
  lines.push('포즈가 바뀔 때 그림이 바뀌므로, 다섯 장이 **같은 인물**로 보여야 한다.');
  lines.push('');
  lines.push('## 만드는 순서');
  lines.push('');
  lines.push('1. 한 인물마다 **새 대화창**을 연다.');
  lines.push('2. **대기** 프롬프트로 첫 장을 만든다. 마음에 들 때까지 다시 뽑는다.');
  lines.push('3. 같은 대화창에서 **공격 → 시전 → 피격 → 쓰러짐** 순서로 이어서 붙여 넣는다. (프롬프트가 "앞 그림과 같은 인물" 이라고 적혀 있다)');
  lines.push('4. 받은 그림을 아래 파일 이름으로 `art-in/` 에 넣고 설치한다. 제미나이 그림은 검은 배경을 먼저 벗긴다.');
  lines.push('');
  lines.push('```bash');
  lines.push('npx tsx scripts/import-art.ts');
  lines.push('```');
  lines.push('');
  lines.push('포즈 그림은 없어도 된다. 없는 포즈는 대기 그림으로 대신하고, 움직임은 코드가 입힌다.');
  lines.push('**대기 한 장만 넣어도** 지금의 상반신 그림이 전신으로 바뀐다.');
  lines.push('');

  for (const s of subjects) {
    lines.push(`## ${s.label}`);
    lines.push('');
    for (const pose of POSES) {
      const file = pose === 'idle' ? `${s.key}.png` : `${s.key}@${pose}.png`;
      lines.push(`### ${POSE_LABEL[pose]} — \`art-in/${file}\``);
      lines.push('');
      lines.push('<details><summary>GPT</summary>');
      lines.push('');
      lines.push('```');
      lines.push(gptPosePrompt(s.id, s.subject, s.kind, pose, s.facing));
      lines.push('```');
      lines.push('');
      lines.push('</details>');
      lines.push('');
      lines.push('<details><summary>제미나이</summary>');
      lines.push('');
      lines.push('```');
      lines.push(geminiPosePrompt(s.id, s.subject, s.kind, pose, s.facing));
      lines.push('```');
      lines.push('');
      lines.push('</details>');
      lines.push('');
    }
  }
  const path = resolve(process.cwd(), out);
  writeFileSync(path, `${lines.join('\n')}\n`);
  console.log(`포즈 프롬프트 ${subjects.length * POSES.length}개를 ${path} 에 적었습니다.`);
}

function applyOnly(needed: Needed[]): Needed[] {
  const at = process.argv.indexOf('--only');
  if (at < 0) return needed;
  const ids = (process.argv[at + 1] ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  if (ids.length === 0) {
    console.error('--only 뒤에 id 를 쉼표로 적어야 합니다. 예: --only goblin,stray_hound');
    process.exit(1);
  }
  const picked = needed.filter((n) => ids.some((id) => n.owner.endsWith(`:${id}`)));
  const found = new Set(picked.map((n) => n.owner.split(':')[1]));
  const unknown = ids.filter((id) => !found.has(id));
  if (unknown.length > 0) {
    console.error(`그런 id 가 없습니다: ${unknown.join(', ')}`);
    process.exit(1);
  }
  return picked;
}

function outPath(fallback: string): string {
  const at = process.argv.indexOf('--out');
  return at >= 0 ? (process.argv[at + 1] ?? fallback) : fallback;
}

function main(): void {
  if (process.argv.includes('--poses')) {
    writePosePack(outPath('docs/ART-PROMPTS-POSES.md'));
    return;
  }
  const needed = applyOnly(collect());
  const manifest = loadManifest();
  const missing = needed.filter((n) => !(n.key in manifest.entries));
  const present = needed.length - missing.length;

  console.log(`아트 키 ${needed.length}개 중 ${present}개 등록됨, ${missing.length}개 비어 있음\n`);

  if (process.argv.includes('--pack')) {
    writePack(needed);
    return;
  }

  if (process.argv.includes('--gpt')) {
    writeGptPack(needed, outPath('docs/ART-PROMPTS-GPT.md'));
    return;
  }

  if (process.argv.includes('--gemini')) {
    writeGeminiPack(needed, outPath('docs/ART-PROMPTS-GEMINI.md'));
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
        console.log(promptFor(slot, n.subject ?? n.label, n.kind, n.build));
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
        prompt: promptFor(n.slot, n.subject ?? n.label, n.kind, n.build),
      };
    }
    writeFileSync(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`);
    console.log(`매니페스트에 ${missing.length}개 항목의 틀을 추가했습니다: ${MANIFEST_PATH}`);
    console.log('이제 같은 경로에 이미지 파일을 넣으면 됩니다.');
  }
}

main();
