# 구조

## 원칙

1. **엔진과 콘텐츠를 분리한다.** 몬스터·스킬·아이템·게이트를 추가할 때
   `src/content/` 의 데이터만 고친다. `src/core/` 는 건드리지 않는다.
2. **엔진과 UI를 분리한다.** `src/core/` 는 DOM도 React도 모른다.
   Node에서 그대로 돌아가므로 테스트와 시뮬레이션이 쉽다.
3. **모든 무작위는 시드를 거친다.** `Math.random()` 금지.
   같은 세이브 + 같은 입력이면 같은 결과가 나온다.
4. **세이브를 깨뜨리지 않는다.** 구조를 바꾸면 `SAVE_VERSION` 을 올리고
   `save.ts` 의 `MIGRATIONS` 에 변환을 추가한다.

## 레이어

```
content/          데이터 (몬스터, 스킬, 아이템, 게이트, 클래스, 상태이상)
   ↓ register
core/registry     ID → 정의 조회 + 참조 무결성 검사
   ↓
core/             엔진 — 순수 TypeScript, DOM 없음
   ├─ rng         결정론적 난수
   ├─ types       스탯, 등급, 속성
   ├─ formulas    전투 수식 + 밸런스 상수
   ├─ effects     상태이상
   ├─ skills      스킬 정의 타입
   ├─ combatant   전투 개체 (헌터/몬스터 공통)
   ├─ combat      턴제 전투 엔진
   ├─ monster     몬스터 정의 + 소환
   ├─ items       아이템 / 인벤토리 / 미감정 장비 (감정 결과 고르기)
   ├─ hunter      플레이어 + 성장
   ├─ quests      협회 의뢰 (방문 추첨, 진행도 — 지급은 game.ts)
   ├─ shop        협회 매점 (구역 열림 판정, 랜덤 매물 추첨)
   ├─ story       직업별 서사 (장 해금 판정, 읽음 = flags, 이름 자리표시자)
   ├─ dungeon     게이트 / 갈림길 / 층 / 보상
   ├─ game        게임 상태 + 상위 API ← UI는 여기만 호출한다
   ├─ save        직렬화 / 마이그레이션
   ├─ art         에셋 레지스트리 (AI 생성 이미지 연결점)
   └─ korean      조사 처리
   ↓
sim/policy        기준 플레이어 — 밸런스 판정용 (순수 TS, 스크립트·테스트 공용)
   ↓
ui/               React
   ├─ store       GameState 구독 (useSyncExternalStore)
   ├─ prefs       화면 설정 (연출 속도 등) — 세이브와 분리
   ├─ battle/     전투 연출 — 엔진 로그를 시간순으로 되먹인다
   │   ├─ view        BattleView 상태 + applyEvent + durationOf (순수 TS)
   │   └─ usePlayback 타이머로 재생하는 React 훅
   ├─ components  Art, Bar, Chip, EffectIcons, Story(새 기록 카드 · 연대기 · 읽기 화면)
   └─ screens     Awakening, Gates, Battle, Status, Skills, Inventory
```

## 게이트 한 층

층마다 갈림길이 생긴다. 흐름은 이렇다.

```
rollPaths()        그 층에서 고를 수 있는 길 2~3개를 뽑는다
   │                 - 싸우지 않고 지나갈 수 있는 층 수(maxQuietFloors)를 넘기면
   │                   전투 노드만 남는다
   │                 - 각 길의 공개 수준(reveal)은 PER + 탐지/추적 스킬로 정해진다
   ↓
takePath()         고른 길로 들어간다
   │                 - 전투 노드 → spawnEncounter()
   │                 - 함정이 깔린 조용한 길 → 전투로 뒤집힌다
   │                 - 보물/빈 통로 → RunEvent 를 남기고 phase='event'
   ↓
resolveCombatEnd() 전투였다면 보상을 모아 pending 에 쌓고 다음 갈림길을 뽑는다
   ↓
searchFloor()      층마다 한 번. 보통은 자잘한 보상,
                   추적 스킬이 있으면 히든 루트가 열리기도 한다
```

`PathChoice` 는 **화면에 보여 줄 정보만** 담는다. 실제 내용(`kind`)은
들어가기 전까지 확정되어 있지만, `reveal` 이 낮으면 UI가 가린다.

## 전투 흐름

행동 순서는 **행동 게이지** 방식이다.

```
chargeUntilReady()   모든 생존자의 gauge += speed, GAUGE_MAX(1000) 초과한 쪽이 행동
   ↓
beginTurn()          쿨타임 감소, 지속 피해/회복 적용
   ↓
파티면 phase='awaitingInput' 로 멈춤 → UI가 submitCommand() 호출
적이면 decideAiCommand() 로 AI가 결정
   ↓
resolveSkill()       MP 소모 → 대상 선정 → 명중 판정 → 피해 계산 → 상태이상 적용
   ↓
endTurn()            상태이상 지속시간 감소, gauge -= GAUGE_MAX
   ↓
checkEnd()           한쪽이 전멸하면 종료
```

민첩이 높으면 게이지가 빨리 차서 자연스럽게 턴을 더 자주 얻는다.

`previewTurnOrder()` 는 이 게이지 계산을 복사본 위에서 미리 돌려, 다가오는
행동 순서를 알려 준다. 엔진 상태는 건드리지 않는다.

## 전투 연출

엔진은 명령 하나를 받으면 **전투가 멈출 때까지** 돌아간다. 플레이어 턴이
끝나면 적들이 반격하고, 그 결과가 한 번에 돌아온다. 이걸 그대로 그리면
숫자만 툭 바뀌고 화면에는 아무 일도 일어나지 않는다.

그래서 UI는 엔진의 현재 값을 그리지 않는다.

```
CombatState.start        전투 시작 시점의 HP/MP 스냅샷 (엔진이 기록)
   ↓
startView()              여기서 출발하는 BattleView 를 만든다
   ↓
usePlayback()            log[played] 를 하나씩 꺼내
   ├─ applyEvent()         BattleView 에 반영 (HP 감소, 모션, 팝업, 배너)
   └─ durationOf()         그 사건이 차지할 시간만큼 기다림 ÷ 배속
   ↓
syncToEngine()           다 재생하면 엔진 최종값으로 맞춰 오차를 지운다
```

- **`view.units[id].hp` 가 화면이 그리는 체력**이다. `combatant.hp` 가 아니다.
- `CombatEvent` 종류를 추가하면 `durationOf` 와 `applyEvent` 에도 넣어야 한다.
  빠뜨리면 그 사건은 연출 없이 지나간다 (게임은 정상 동작한다).
- 연출 도중 보상이 들어오면 전투가 끝나기도 전에 화면이 넘어간다. 그래서
  `act(state, cmd, { deferSettle: true })` 로 정산을 미루고, 재생이 끝난 뒤
  `settleCombat(state)` 를 부른다. 미루지 않으면 예전처럼 즉시 정산된다
  (시뮬레이터와 테스트는 이 경로를 쓴다).
- 속도와 토글은 `ui/prefs.ts` 에 있고 세이브가 아니라 브라우저에 따로 저장된다.
  `즉시` 로 두면 연출을 건너뛴다. 연출을 전부 꺼도 게임은 성립해야 한다.

연출 요소는 전부 `BattleView` 의 필드로 표현된다. CSS가 그걸 보고 그린다.

| 필드 | 화면에서 |
| --- | --- |
| `units[id].motion` | 돌진 / 시전 / 피격 / 쓰러짐 자세 |
| `units[id].impact` | 맞은 자리의 속성 폭발 + 불똥 |
| `popups` | 떠오르는 피해 숫자 |
| `banner` | 스킬명, 보스 조우, 승패 |
| `shake` | 화면 흔들림 |
| `flash` | 치명타 / 격파 / 승패의 화면 섬광 |
| `hitstop` | 타격이 꽂히는 순간의 짧은 정지 |
| `cutin` | 큰 기술 · 필살기 · 보스 등장 컷인 (`bossId` 는 시작 스냅샷이 기억한다) |

`durationOf(event, prev, cut)` 가 사건의 길이를 정한다. 같은 대상에게 연달아
꽂히는 타격은 짧게 끊어 연타로 읽히게 한다. 컷인이 붙은 사건은 `CUT_MS` 만큼 늘어난다.

### 컷인

`cutInTier(event, lookup, bossId)` 하나가 '이 사건에 컷인을 붙일지'를 정한다. `applyEvent` 와
`usePlayback` 이 같은 함수를 써서, 화면에 그리는 것과 기다리는 시간이 어긋나지 않는다.

- 아군: 재사용 대기 3턴 이상이거나 C급 이상 기술 → `skill`, A급 이상 → `ultimate`
- 적: 보스의 기술만 `skill`. 보스가 있는 전투의 `battle-start` → `boss`
- 설정의 `컷인` 을 끄거나 `즉시` 모드면 `usePlayback(…, cutIns=false)` 로 아예 계산하지 않는다.
- 그리는 쪽은 `Battle.tsx` 의 `CutInLayer`, 모양은 `ui/anime.css`. 애니메이션 길이는 재생 시간(배속 반영)을 CSS 변수로 받는다.

### 화면 전환 · 축하 연출

`ui/components/Moments.tsx` 가 직전 상태와 지금 상태를 비교해서 '방금 일어난 일'만 띄운다
(게이트 진입 · 일반 전투 돌입 · 레벨 업 · 등급 상승). 게임 상태는 건드리지 않고, 클릭을 막지 않으며,
정해진 시간이 지나면 사라진다. 탭을 바꾸면 화면이 미끄러져 들어온다(`.screen-enter`).

### 2D 장면

| 화면 | 파일 | 무엇 |
| --- | --- | --- |
| 협회 거리 | `ui/screens/Hub.tsx` | 거리 그림 + 건물 버튼, 걸어가기, 아래에서 올라오는 창(Sheet) |
| 게이트 탐험 | `ui/screens/Explore.tsx` | 층 장면, 갈림길 물체(`MapNode`), 장면 안 대사창(`SceneBox`) |
| 전투 | `ui/screens/Battle.tsx` | 무대 진형, 달려들기, `HitFx`(베기 궤적 · 투사체) |

- 세 장면 모두 `.scene2d` 컨테이너(`container-type: size`) 안에서 `cqh` 로 크기를 잡는다. 화면이 달라도 비율이 같다.
- 개체 위치는 무대 위 백분율(left %, bottom %)이다. 달려들기·걷기는 그 값을 바꾸고 CSS transition 이 잇는다.
- 전투의 '누가 누구를 때렸나' 는 `BattleView.lastHit` (근접/원거리 구분은 시전 자세에서 나갔는지로 본다).
- 거리 그림의 건물 자리는 `content/world.ts` 의 `HUB.places`. 그림 생성기(`scripts/art/gates.ts` 의 `hubSceneSvg`)와
  화면의 버튼이 같은 숫자를 쓴다. 거리는 늘 16:9 그대로 그리고, 좁은 화면에서는 옆으로 민다(`.hub__pan`).
- 아트 매니페스트 항목의 `framing`(`bust`/`full`)과 `facing`(`left`/`right`/`front`)을 장면이 읽는다.
  상반신은 소환진 위에 띄우고, 아군은 오른쪽·적은 왼쪽을 보게 뒤집는다.

### 게이트 테마

`GateDef.ui` (`core/dungeon.ts` 의 `GateUi`: frame · fx · accent · accent2 · font · mood) 는 데이터일 뿐이다.
`ui/gateTheme.tsx` 가 그걸 CSS 변수(`--accent`, `--accent-2`)와 클래스(`gt gt--frame-* gt--font-*`)로 바꾸고,
`App` 이 공략 중에 `.app` 에 붙인다 — 그래서 기존 화면(상단 바·탭·버튼)이 손대지 않아도 강조색을 따른다.
입자는 `GateFxLayer` 가 무대 안에 한 장 깔고(`.gate-fx--*`), 목록 카드는 같은 함수로 미리보기를 입는다.
새 게이트는 `ui` 를 꼭 넣는다 (`content.test.ts` 가 검사한다).

### 화풍 레이어

`ui/styles.css` 가 배치와 기능을, `ui/anime.css` 가 '애니풍으로 보이는 방식'을 맡는다
(컷인, 만화풍 숫자, 대기 모션, 비주얼노벨, 전환 연출, 테마). 둘 다 `main.tsx` 가 순서대로 불러온다.
모든 움직임은 `prefers-reduced-motion` 에서 멈추거나 정지 화면으로 바뀐다.

## 인물 대화

```
content/characters.ts ─┐
core/chat.ts ──────────┼─ characterMet · newsSince · chatPrompt (순수, 테스트 가능)
core/game.ts ──────────┘  chatOpen · chatPost · chatReset (state.chats 에 기록)
ui/ai.ts ─ window.claude.use('sample') — 아티팩트 안에서만. 없으면 null
ui/screens/Chat.tsx ─ 목록 · 대화방. 대답 하나는 effect 하나 (떠나면 abort)
```

- 엔진은 AI를 모른다. `chatPrompt` 가 '무엇을 물을지'만 만들고, 화면이 그걸 들고 Claude 에게 간다.
- 프롬프트의 첫 메시지는 지시문(세계·인물·상대·규칙·읽은 장 본문), 마지막은 늘 user, 중간은 번갈아 온다.
- AI가 없으면 `offlineReply` — 기록 길이로 고르는 준비된 대사. 결정적이다.
- 아티팩트에 올릴 때는 `sample` 능력을 선언해 둬야 한다(선언 → 그다음 올리기).

## 피해 계산

```
mitigation = def / (def + 60 + 공격자레벨 × 6)
damage = (power / 100) × 공격스탯 × (1 - mitigation)
       × 변동(±10%) × 치명타배율 × 속성배율 × 추가배율
```

밸런스 상수는 전부 `core/formulas.ts` 의 `BALANCE` 에 모여 있다.

## 상태 관리

`GameState` 는 React 바깥(`ui/store.ts`)에 있고, 엔진은 상태를 **제자리에서**
바꾼다. 변경 후 `store.mutate()` 가 버전 카운터를 올려 리렌더를 유발하고,
600ms 디바운스로 localStorage에 자동 저장한다.

```tsx
store.mutate((state) => enterGate(state, 'gate_alley'));
```

## 콘텐츠 추가하기

| 추가할 것 | 고칠 파일 |
| --- | --- |
| 몬스터 | `src/content/monsters.ts` |
| 스킬 | `src/content/skills.ts` |
| 아이템 | `src/content/items.ts` |
| 게이트 | `src/content/gates.ts` |
| 클래스 | `src/content/classes.ts` |
| 상태이상 | `src/content/effects.ts` |

추가한 콘텐츠에 `art` 키를 붙였다면 `npx tsx scripts/gen-art.ts` 로 그림을 채운다
(생성기와 화풍은 `docs/ART.md`).

추가 후 `npm test` 를 돌리면 `content.test.ts` 가 참조 무결성과 데이터 규약을
검사한다. 없는 스킬 ID를 참조하거나, 선행 스킬 등급이 뒤집혀 있거나,
어떤 층에서도 뽑히지 않는 조우 테이블이 있으면 바로 잡힌다.

## 테스트

```bash
npm test          # 전체
npm run typecheck # 타입만
```

- `rng.test.ts` — 결정론, 분포
- `formulas.test.ts` — 수식 경계값
- `combat.test.ts` — 전투 종료 보장, 결정론, 상태이상
- `game.test.ts` — 인벤토리, 장비, 성장, 게이트 완주 시뮬레이션
- `content.test.ts` — 콘텐츠 무결성 / 밸런스 규약
- `save.test.ts` — 세이브 왕복, 마이그레이션, 에셋 레지스트리
- `balance.test.ts` — 권장 레벨 클리어율 회귀 (`src/sim/policy.ts` 기준)
- `korean.test.ts` — 조사 처리
- `art.test.ts` — 아트 키 등록 / 에셋 경로 존재

## 직업별 서사 추가하기

본문은 `src/content/stories.ts` 에만 있다. 엔진(`core/story.ts`)은 장의 `trigger` 만 본다.

- `{ kind: 'start' }` 각성 직후, `{ kind: 'rank', rank }` 재평가, `{ kind: 'clear', gateId }` 최초 공략
- 읽음 여부는 `GameState.flags['story:<장 ID>']`. 세이브 구조를 바꾸지 않으므로 SAVE_VERSION 을 올릴 필요가 없다.
- 열렸는지는 저장하지 않고 매번 계산한다. 그래서 장을 새로 넣으면 이미 그 조건을 지난 세이브에도 바로 열린다.
- 이름은 `{name}`, 조사가 붙으면 `{name:은/는}` (이름까지 포함한다 — 앞에 `{name}` 을 또 쓰지 않는다).
- 등급 재평가는 화면에서 `hunter.rankUp` 이 아니라 `game.reevaluate` 를 부른다. 새 장 알림이 거기서 나간다.
- 대사는 `말하는 이|“…”` 로 쓴다 (헌터는 `{name}|“…”`). 읽기 화면이 이름표와 입상을 붙인다.
  `게이트의 주인` 은 보스 그림을, 그림이 없는 인물은 실루엣을 쓴다.
- `scene` 은 배경으로 깔 게이트 ID. `arc()` 의 두 번째 인자로 계열마다 여덟 개를 준다.
- `src/test/story.test.ts` 가 계열마다 여덟 장, 해금 순서, 자리표시자, 화자, 배경을 검사한다.

