# GATE — 헌터 연대기

현대 판타지 헌터물 **턴제 던전 RPG**. 브라우저에서 돌아간다.
바이브 코딩으로 만들고, 계속 확장해 나가는 프로젝트.

## 명령

```bash
npm run dev        # 개발 서버
npm test           # 테스트 (코드 변경 후 반드시)
npm run typecheck  # 타입 검사
npm run build      # 프로덕션 빌드 (typecheck 포함)
npx tsx scripts/gen-art.ts      # 콘텐츠의 아트를 SVG로 생성 (콘텐츠 추가 후 필수)
npx tsx scripts/gen-art.ts --force --only gate/   # 게이트 배경만 다시 그린다 (scripts/art/gates.ts)
npx tsx scripts/art-report.ts   # 비어 있는 아트 키 목록
npx tsx scripts/art-report.ts --pack      # docs/ART-PROMPTS.md 에 프롬프트집 생성
npx tsx scripts/art-report.ts --gpt       # docs/ART-PROMPTS-GPT.md (GPT용 문장형)
npx tsx scripts/art-report.ts --gemini    # docs/ART-PROMPTS-GEMINI.md (제미나이용 서술형)
npx tsx scripts/art-report.ts --gpt --only goblin,stray_hound --out docs/X.md   # 묶음만
npx tsx scripts/art-report.ts --poses     # docs/ART-PROMPTS-POSES.md (2D 전투용 포즈별 입상)
npx tsx scripts/import-art.ts   # art-in/ 의 AI 이미지를 게임에 설치
npx tsx scripts/balance.ts      # 게이트 × 계열 클리어율 시뮬레이션
npx tsx scripts/difficulty.ts --tier D   # 등급별 난이도 곡선 (BALANCE.enemyPressure 조정용)
npx tsx scripts/difficulty.ts --classes "" 10   # 게이트 × 계열 전부, 패배 원인과 전투 길이
npx tsx scripts/tune-pressure.ts S A 40        # 게이트별 적 배율(gates.ts 의 pressure) 자동 탐색
```

## 작업 규칙

1. **콘텐츠를 추가할 때는 `src/content/` 의 데이터만 고친다.**
   몬스터·스킬·아이템·게이트·클래스·상태이상·직업별 서사(`stories.ts`) 모두 데이터 주도다.
   게이트를 추가하면 화면 테마 `ui` (테두리·입자·색·분위기)도 함께 넣는다.
   대화 인물은 `characters.ts` — 성격·말투·배경·숨긴 것과 첫마디, AI가 없을 때의 대사까지 넣는다.
   엔진(`src/core/`)을 고쳐야 한다면, 정말로 새로운 **메커니즘**인지 먼저 따진다.

2. **`src/core/` 에 DOM이나 React를 들이지 않는다.** 순수 TypeScript로 유지한다.
   그래야 Node에서 시뮬레이션과 테스트가 돈다.

3. **`Math.random()` 을 쓰지 않는다.** 반드시 `core/rng.ts` 의 시드 난수를 쓴다.
   전투 결정론이 깨지면 세이브·리플레이·테스트가 전부 무너진다.

4. **세이브 호환을 깨지 않는다.** `GameState` 구조를 바꾸면
   `core/game.ts` 의 `SAVE_VERSION` 을 올리고 `core/save.ts` 의 `MIGRATIONS` 에
   변환 함수를 추가한다.

5. **밸런스 숫자는 `core/formulas.ts` 의 `BALANCE` 와 콘텐츠 데이터에서만 만진다.**
   수식 자체를 고쳤다면 `src/test/formulas.test.ts` 의 기준값도 함께 갱신한다.
   수치를 바꿨으면 `npx tsx scripts/balance.ts` 로 승률을 확인한다.
   체감으로 판단하지 않는다. 기준은 `docs/DESIGN.md` 의 "밸런스 확인" 절에 있다.

6. **아트는 없어도 돌아가야 한다.** 새 콘텐츠에 `art` 키를 붙이더라도
   `glyph` 를 함께 넣어 플레이스홀더가 비지 않게 한다.
   콘텐츠를 추가했으면 `npx tsx scripts/gen-art.ts` 로 그림을 채운다.
   생성기는 `credit` 이 자기 것인 항목만 덮어쓰므로, 사람이 넣은 그림은 안전하다.
   자세한 건 `docs/ART.md`.

7. **UI는 `core/game.ts` 의 함수만 호출한다.** 전투 엔진이나 레지스트리를
   화면에서 직접 조작하지 않는다. 상태 변경은 `store.mutate()` 로 감싼다.

8. **한국어 문장에는 `core/korean.ts` 의 조사 헬퍼를 쓴다.**
   `"${name} 은(는)"` 같은 문자열을 새로 만들지 않는다.

9. **밸런스 판정의 '기준 플레이어'는 `src/sim/policy.ts` 하나뿐이다.**
   `scripts/balance.ts` 와 `src/test/balance.test.ts` 가 같은 걸 쓴다.
   둘이 다른 판단을 하면 기준 자체가 흔들린다. 고칠 일이 있으면 여기만 고친다.

10. **전투 중 화면은 엔진의 현재 값을 그리지 않는다.**
   엔진은 명령 하나로 적의 반격까지 끝내므로, 그대로 그리면 결과만 툭 바뀐다.
   `src/ui/battle/` 가 로그를 시간순으로 되먹여 '지금 보여줄 상태'를 만든다.
   - `core/combat.ts` 에 `CombatEvent` 종류를 추가하면
     `ui/battle/view.ts` 의 `durationOf` 와 `applyEvent` 에도 반드시 넣는다.
     빠뜨리면 그 사건은 화면에서 그냥 지나간다.
   - 전투 결과 정산은 `act(state, cmd, { deferSettle: true })` 로 미루고,
     연출이 끝난 뒤 `settleCombat(state)` 를 부른다.
   - 연출 유무와 상관없이 게임이 성립해야 한다. `설정 → 전투 연출 → 즉시` 로
     전부 꺼도 진행에 문제가 없어야 한다.
   - 컷인을 붙일지는 `ui/battle/view.ts` 의 `cutInTier` 하나가 정한다. 화면과 재생 시간이 같은 판단을 쓴다.
   - 보이는 방식(애니풍 연출·테마)은 `ui/anime.css` 에 모은다. 기능 배치는 `ui/styles.css`.

11. 커밋 전에 `npm test` 와 `npm run build` 가 모두 통과해야 한다.

12. **AI 호출은 `ui/ai.ts` 하나로만 한다.** 엔진(`core/chat.ts`)은 프롬프트만 만든다.
   AI가 없어도(`npm run dev`, 다른 호스팅) 대화는 준비된 대사로 돌아야 한다.

## 문서

- `docs/DESIGN.md` — 세계관, 시스템, 밸런스 기준, 앞으로 넣을 것
- `docs/ARCHITECTURE.md` — 레이어 구조, 전투 흐름, 콘텐츠 추가 방법
- `docs/ART.md` — AI로 만든 이미지/GIF를 붙이는 방법

## 기술 스택

Vite + React 19 + TypeScript (strict). 런타임 의존성은 React뿐이다.
게임 로직에는 외부 라이브러리를 쓰지 않는다.
