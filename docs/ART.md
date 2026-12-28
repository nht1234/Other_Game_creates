# 아트 파이프라인 — 생성 SVG와 AI 이미지/GIF 붙이기

이 게임은 **그림이 한 장도 없어도 돌아간다.** 아트가 없는 자리는 글리프 +
등급 색상 플레이스홀더로 그려진다(규칙 6). 그 위에 두 층이 더 있다.

| 층 | 무엇 | 언제 |
| --- | --- | --- |
| 글리프 | 이모지 + 등급 색상 | 아무것도 없을 때 |
| **생성 SVG** | `scripts/gen-art.ts` 가 그린 벡터 아트 | **지금 들어가 있는 것** |
| AI 이미지/GIF | 이미지 모델로 만든 PNG·GIF·WebP | 같은 키에 덮어쓰면 끝 |

세 층 모두 같은 `artKey` 를 본다. 위층이 생기면 아래층은 그냥 안 쓰일 뿐,
코드는 한 줄도 바뀌지 않는다.

## 0. 생성 SVG — 지금 화면에 깔려 있는 것

```bash
npx tsx scripts/gen-art.ts            # 비어 있는 키만 채운다
npx tsx scripts/gen-art.ts --force    # 생성본을 전부 다시 만든다
npx tsx scripts/gen-art.ts --only monster/goblin
npx tsx scripts/gen-art.ts --clean    # 생성본만 지운다
```

콘텐츠가 요구하는 아트 키를 전부 모아, 계열·등급·속성에 맞는 SVG를 그려
`public/assets/<키>.svg` 로 떨어뜨리고 매니페스트에 등록한다.
**콘텐츠를 추가했으면 이걸 돌린다.** 안 돌리면 `src/test/art.test.ts` 가 잡는다.

- 시드가 키 이름이라 같은 콘텐츠는 **언제나 같은 그림**이 나온다.
- SVG 안에 CSS 애니메이션이 들어 있어서 `<img>` 로 띄워도 숨 쉬고, 떠다니고,
  눈이 깜빡인다. `prefers-reduced-motion` 을 켜면 멈춘다.
- 화풍은 **일본 만화 작화**다. 세 가지가 전부다.
  1. **굵은 잉크 윤곽선** — 모든 덩어리에 선이 있다.
  2. **2도 셀 음영** — 그라데이션을 쓰지 않는다. 같은 모양을 어두운 색으로
     깔고, 밝은 색을 빛 방향(`ink.ts` 의 `LIGHT`)으로 밀어 자기 자신에
     클립한다. 그러면 경계가 칼처럼 끊긴다.
  3. **진한 평면 채색** — 어두운 실루엣이 아니라 또렷한 색으로 칠한다.
  배경도 같은 규칙이다. 하늘은 그라데이션이 아니라 평면 띠 세 장이다.
- 모듈: 렌더러(`ink.ts`) → 인체(`body.ts`) · 비인간(`beasts.ts`) →
  조립(`creature.ts`) · 게이트 배경(`gates.ts`) · 색(`palette.ts`) · 도형(`shapes.ts`).
- 같은 계열이라도 **실루엣이 달라야 한다.** 뼈대 함수는 자세·목 길이·머리
  크기·귀·꼬리를 인자로 받는다. 같은 네 발 뼈대로 쥐도 비룡도 나온다.
  등급은 덩치로 읽힌다(`creature.ts` 의 `scale`). 속성은 몸 색에 섞인다
  (`palette.ts` 의 `blend`) — 얼음 늑대는 푸르고 불 늑대는 붉다.
- **덮어쓰기 규칙**: 매니페스트 항목의 `credit` 이
  `procedural svg · scripts/gen-art.ts` 인 것만 생성기가 건드린다.
  사람이 넣은 그림이나 AI 이미지는 `--force` 를 줘도 `credit` 이 다르면 그대로 둔다.

계열을 하나 추가했다면 `MonsterFamily` 와 `BUILDERS` 에 뼈대를 하나 더 넣고,
게이트를 추가했다면 `scripts/art/gates.ts` 의 `SETS` 에 그 게이트의 구도를 하나 넣는다
(통로형 `corridor`, 홀형 `hall`, 동굴 테두리 `cavernFrame`, 풍경은 직접 — 기존 세트를 복사해 시작하면 된다).
넣지 않으면 기본 동굴 구도로 그려진다. AI 프롬프트용 풍경 문구는 여전히 `scene.ts` 의 `GATE_SCENE` 이다.
게이트 배경만 다시 만들 때: `npx tsx scripts/gen-art.ts --force --only gate/`
지정하지 않아도 등급으로 기본값이 잡히지만, 어울리는 곳을 골라 주는 편이 낫다.

## 0-A. AI 이미지로 갈아끼우기 (목표 화풍: 애니메이션)

생성 SVG는 **게임이 돌아가게 하는 임시물**이다. 벡터 도형으로는 TV 애니메이션
작화에 닿지 않는다. 목표는 이미지 모델로 만든 애니 그림으로 자리를 채우는 것이고,
파이프라인은 그걸 전제로 짜여 있다.

```bash
npx tsx scripts/art-report.ts --pack   # docs/ART-PROMPTS.md 에 프롬프트 140개
mkdir -p art-in                        # 만든 그림을 여기에 넣는다
npx tsx scripts/import-art.ts          # 게임에 설치
npx tsx scripts/import-art.ts --dry    # 어디로 갈지만 확인
npx tsx scripts/import-art.ts --keys   # 쓸 수 있는 아트 키 140개
npx tsx scripts/art-report.ts --gpt    # docs/ART-PROMPTS-GPT.md (GPT용 문장형)
```

프롬프트집은 두 벌이다. 내용은 같고 쓰는 곳이 다르다.

| 파일 | 형태 | 어디에 |
| --- | --- | --- |
| `docs/ART-PROMPTS.md` | 쉼표로 늘어놓은 태그 + 별도 네거티브 | Stable Diffusion 계열 |
| `docs/ART-PROMPTS-GPT.md` | 문장. 금지 사항도 문장 안에 | ChatGPT 등 네거티브 칸이 없는 것 |

소재 문장은 `scripts/art/prompt.ts` 한 군데에서 나오므로 두 벌이 갈라지지 않는다.

**한 장만 시험해 볼 때**는 이름을 바꿀 필요도, 폴더를 만들 필요도 없다.
받은 파일을 그대로 가리키고 자리를 지정하면 된다.

```bash
npx tsx scripts/import-art.ts --file ~/Downloads/blade.png --key class/blade/portrait
```

되돌리는 것도 두 줄이다.

```bash
rm public/assets/class/blade/portrait.png
npx tsx scripts/gen-art.ts
```

- 프롬프트집에는 키마다 **저장할 파일 이름**이 적혀 있다. 그 이름 그대로
  `art-in/` 에 넣으면 된다. 폴더를 살려도 되고(`art-in/monster/goblin/battler.png`),
  납작하게 넣어도 된다(`art-in/monster__goblin__battler.png`).
- **한 번에 다 만들 필요 없다.** 한 장만 넣어도 그 자리만 바뀌고, 나머지는
  생성 SVG가 계속 채운다. 애니 그림과 SVG가 섞여 있어도 게임은 돌아간다.
- PNG·JPG·WebP·SVG는 `still`, GIF·WebM·MP4는 `animated` 로 자동 등록된다.
  **움직이는 그림을 넣고 싶으면 같은 자리에 GIF를 넣으면 끝이다.** 코드 수정은 없다.
- 설치된 그림은 `credit` 이 `ai image · 사람이 넣음` 이 된다.
  **`gen-art.ts --force` 로도 덮이지 않는다.** 생성기가 지울 수 있는 건 자기가
  만든 것뿐이다. 되돌리려면 그 파일을 지우고 매니페스트 항목을 지운 뒤 gen-art 를 돌린다.
- 입상(battler)은 배경이 **투명**이어야 한다. 배경이 남으면 전투 화면에 네모가 보인다.

### 톤 기준 — 받은 그림이 세트에 맞는지

초상 다섯 장은 각성 판정 화면에 **한꺼번에** 뜬다. 한 장만 톤이 어긋나도
세트가 깨져 보인다. 눈으로 판단하지 말고 재서 비교한다.

실제로 채택된 다섯 장의 값이다. 이것이 기준선이다.

| | 평균 명도 | 평균 채도 | 바탕 명도 |
| --- | --- | --- | --- |
| 검사 | 0.28 | 0.42 | 0.16 |
| 마법사 | 0.28 | 0.42 | 0.12 |
| 암살자 | 0.14 | 0.42 | 0.04 |
| 치유사 | 0.40 | 0.31 | 0.19 |
| 수호자 | 0.30 | 0.32 | 0.12 |

- **바탕 명도가 0.2 를 넘으면 손봐야 한다.** 이게 세트를 깨는 주범이다.
  평균 명도는 직업마다 달라도 된다 — 치유사가 밝은 건 맞는 일이다.
- 수호자는 원본의 바탕 명도가 0.46 이었다. 푸른 기류가 화면을 채워
  혼자 떠 보였다. 피사체를 부드러운 타원으로 가리고 바깥을 0.42 배로
  낮춰 0.12 로 내렸다. 다시 뽑는 것보다 빨랐고 결과도 좋았다.
- 재는 방법은 간단하다. 64x64 로 줄이고 HSV 로 바꿔 명도 평균을 내고,
  3색으로 양자화해 가장 넓은 색의 명도를 '바탕'으로 본다.
  (이 계산은 저장소에 스크립트로 넣지 않았다. Node 만으로는 PNG 를
  못 읽고, 이것 하나 때문에 의존성을 늘릴 일은 아니다.)

### 모아 찍은 시트에서 잘라 쓰기

크레딧이 빠듯하면 한 장에 여러 마리를 담아 뽑게 된다. 그런 시트는
**투명 배경이 아니다.** 체커무늬가 픽셀로 그려져 들어온다.

- 체커를 색으로 구분하려 들지 말 것. 늑대 털·회색 두건·금속 갑옷이
  같은 회색이라 함께 지워진다. 한 번 해보고 그림을 뭉갰다.
- 칸 나누기는 전경 마스크의 **가로·세로 투영**으로 한다. 빈 띠가
  칸 경계다. 두 그림이 닿아 한 덩어리가 되면 제일 얇은 곳에서 가른다.
- 각 칸은 `rembg` 에 따로 넣는다. 배경이 무엇이든 알아서 뗀다.
- 초상 칸은 대개 어두운 판 위에 그려져 온다. 가장자리에서 안쪽으로
  체커 줄을 벗겨내고(행/열의 체커 비율 40% 기준), 정사각으로 맞춘다.

같은 묶음을 여러 번 뽑았다면 **한 시트만 쓴다.** 시트마다 그림체가
달라서, 입상은 A 시트 초상은 B 시트로 섞으면 같은 몬스터가 다른
생물처럼 보인다. 모서리에 체커가 덜 파고든 쪽을 고르면 된다.

### 이름이 프롬프트를 망칠 때

'뒷골목의 왕'은 **커다란 들개**인데, 소재 문장에 `back-alley king`
이라고 적었더니 모델이 왕관 쓴 사람을 그려 왔다. 두 시트 모두 그랬다.
`king`·`lord`·`queen` 같은 단어는 종을 덮어쓴다. 동물이면 동물이라고
먼저 못박고, 아니라고 할 것까지 적는다 (`no crown and no clothing`).

### 한 묶음씩 뽑기

140장을 한 번에 뽑을 일은 없다. "초반 몬스터 열 마리"처럼 묶어서 작업한다.
`--only` 로 id 를 골라 따로 파일을 뽑을 수 있다.

```bash
npx tsx scripts/art-report.ts --gpt \
  --only slime_blob,stray_hound,goblin \
  --out docs/ART-PROMPTS-BATCH1.md
```

id 는 아트 키 가운데 토막이다 (`monster/slime_blob/battler` → `slime_blob`).
없는 id 를 적으면 그 자리에서 알려주고 멈춘다 — 조용히 빠뜨리지 않는다.

### 모델마다 프롬프트집이 다르다

같은 140개 대상을 세 벌로 뽑는다. 모델이 알아듣는 방식이 달라서다.

| 파일 | 명령 | 쓰는 곳 |
| --- | --- | --- |
| `ART-PROMPTS.md` | `--pack` | SD 계열. 태그를 쉼표로 늘어놓는다 |
| `ART-PROMPTS-GPT.md` | `--gpt` | GPT. 문장형 + 금지 목록 |
| `ART-PROMPTS-GEMINI.md` | `--gemini` | 제미나이(Nano Banana). 서술형 문단 |

제미나이 쪽이 GPT 와 다른 점은 세 가지다. 구글 문서가 그렇게 쓰라고 한다.

1. **서술형 문단.** 흩어진 단어 목록보다 이어 쓴 문단이 거의 항상 낫다고
   못박아 두었다. 그래서 소재의 태그 나열을 `narrate()` 로 문장으로 푼다.
2. **금지어 대신 원하는 것.** "차 없음" 이 아니라 "차 한 대 없이 텅 빈 거리"
   로 쓰라고 한다(semantic negative prompt). GPT 팩의 `Avoid:` 목록을
   그대로 옮기지 않고 긍정문으로 다시 썼다.
3. **화면비를 말로 받는다.** 첫 문장에 3:4 / 1:1 / 16:9 가 들어 있다.

**투명 배경은 요구하지 않는다.** 알파를 직접 내주는 건 API 의
`background: TRANSPARENT` 뿐이고 채팅창에는 그 값을 넣을 자리가 없다.
그래서 입상은 **순검정 단색** 배경을 달라고 하고, 받은 뒤 `rembg` 로 벗긴다.
단색이 체커무늬보다 훨씬 깨끗하게 떨어진다 — 지난번 GPT 시트에서
체커를 픽셀로 그려 보내 잘라내느라 고생한 걸 이걸로 막는다.

한 가지 더. 같은 소재라도 슬롯·체형별 문장은 팩마다 따로 쓴다.
점액에게 "발톱과 이빨의 젖은 하이라이트"를 요구하거나, 아무도 없는
배경에 "팔다리 개수"를 요구하는 일이 생긴다. 제미나이 팩은 그 둘을
각각 "제 몸이 실제로 무엇으로 되어 있든 그 표면"과 배경 전용 마감 문단으로
갈라 두었다.

### 자세는 체형에 따라 달라진다

`'weight on one leg'` 는 사람에게나 맞는 말이다. 슬라임에게 한쪽 다리에
무게를 실으라고 하면 모델은 **없는 다리를 만들어 낸다.** 그래서 몬스터
계열에서 체형을 뽑아 자세 문장을 갈아 끼운다 (`BUILD_OF`, `GPT_POSE`).

| 계열 | 체형 | 자세 |
| --- | --- | --- |
| humanoid, undead, demon | biped | 한쪽 다리에 무게, 3/4 턴 |
| beast | quadruped | 네 발로, 머리 낮추고 덮치기 직전 |
| insect | crawler | 바닥에 붙어 여러 다리로, 약간 위에서 |
| spirit | amorphous | 다리도 뼈대도 없음, 떠 있거나 고여 있음 |
| golem | construct | 두 발 딛고 무겁게 |
| dragon | winged | 날개 펴고, 약간 아래에서 올려다보기 |

#### 계열만으로는 모자란다

계열은 거칠다. 같은 계열 안에서 몸꼴이 전혀 다른 녀석이 있다.
하피는 `beast` 라서 '네 발로 엎드려'가 나왔는데 팔이 날개인 것이고,
묘지 나방은 `insect` 라서 '여러 다리로 바닥에 붙어'가 나왔는데 나방이다.
늪의 손은 `undead` 라서 '한쪽 다리에 무게를 싣고'가 나왔는데
애초에 늪 바닥에서 솟은 팔뚝이라 다리가 없다.

그래서 `BUILD_OVERRIDE` 에 id 로 덮어쓴다. 계열보다 id 가 우선이다.
체형을 묻는 자리는 `buildOf(id, family)` 하나뿐이고,
`gen-art.ts` 와 `art-report.ts` 가 같은 걸 쓴다.

| 몬스터 | 계열 | 덮어쓴 체형 | 이유 |
| --- | --- | --- | --- |
| 묘지 나방 | insect | winged | 나방이다 |
| 하피 | beast | winged | 팔이 날개다 |
| 가고일 | golem | winged | 석상이지만 날개를 편다 |
| 천사의 껍데기 | spirit | winged | 여섯 날개 |
| 임프 | demon | winged | 박쥐 날개로 떠 있다 |
| 공포의 집정관 | demon | winged | 거대한 날개 |
| 늪의 손 | undead | rooted | 다리가 없다 |

`rooted` 는 땅에서 솟은 것 전용이다. 다리를 그리지 말라고 하고,
자기가 솟아 있는 얕은 웅덩이까지가 '그림'이라고 못박는다.
그래야 투명 배경 요구와 "늪에서 솟는다"는 설정이 서로 안 싸운다.

#### 얼굴과 초상도 같이 갈린다

"사람 얼굴 금지"도 체형을 탄다. 고블린·언데드·악마는 사람 꼴이 맞으므로
금지하면 모델이 얼굴 자리를 뭉갠다. 대신 "사람으로 읽히면 안 된다"로 쓴다.

초상도 마찬가지다. 몬스터에게 'chest up(가슴 위)' 은 안 맞아서
'머리와 몸 앞쪽 클로즈업' 으로 바꾼다. 그런데 **머리가 없는 것**에게
'머리를 클로즈업'이라고 하면 모델이 머리를 만들어 낸다. 슬라임에 얼굴이
달려 나온다. 그래서 `PORTRAIT_FOCUS` 로 따로 적는다.

| 체형 | 초상 구도 |
| --- | --- |
| amorphous | 덩어리 위쪽과 핵. **머리는 없다고 명시** |
| rooted | 머리·어깨·뻗은 손 |
| 나머지 | 머리와 몸 앞쪽 |

### 입상(battler)은 배경이 없어야 한다

초상은 배경이 있어도 된다. 카드 안에 들어가니까. **입상은 다르다.**
전투 화면에서 몬스터와 나란히 서는 그림이라, 네모난 배경이 남아 있으면
서 있는 게 아니라 '붙어 있는' 것처럼 보인다.

GPT 가 내주는 그림은 대개 배경이 불투명하다. 그래서 받은 뒤에 따로 뗀다.
이 저장소에는 그 도구를 넣지 않았다 — 한 번 쓰고 마는 작업에
977MB 짜리 모델을 의존성으로 걸 이유가 없다. 필요할 때 임시로 깔아 쓴다.

```bash
pip install rembg          # onnxruntime 는 이미 있다
```

```python
from rembg import remove
from PIL import Image
remove(Image.open('in.png').convert('RGBA')).save('cut.png')
```

뗀 다음 3:4 캔버스에 올린다. 두 경우로 갈린다.

- **전신·3/4신 그림** — 그대로 가운데 정렬해서 512x683 으로 맞춘다.
  인물이 프레임에 닿지 않으므로 손댈 게 없다.
- **흉상(얼굴 위주) 그림** — 인물이 프레임을 꽉 채우고 있어서
  그냥 올리면 **네모난 스티커**로 보인다. 알파에 부드러운 타원
  감쇠를 곱해 가장자리를 어둠 속으로 흘려보낸다.

```python
nx = (xx/(w-1) - 0.5) / 0.52
ny = (yy/(h-1) - 0.44) / 0.60
r  = np.sqrt(nx*nx + ny*ny)
m  = np.clip((1.08 - r) / 0.28, 0, 1)
alpha *= m*m*(3-2*m)          # smoothstep
```

지금 직업 5개의 입상이 이렇게 들어가 있다. 검사만 3/4신이고
나머지 넷은 흉상이라 크기가 서로 다르다. 넷을 전신으로 다시 뽑으면
`docs/ART-PROMPTS-GPT.md` 의 battler 프롬프트를 그대로 쓰면 된다.

어두운 그림은 전투 화면(거의 검은 배경)에 묻힌다.
`.battler__figure::before` 에 옅은 무대광과 바닥 그림자를 깔아 두었다.
그림을 바꿔도 이건 건드릴 일이 없다.

### 프롬프트를 고칠 때

문장은 `scripts/art/prompt.ts` 한 군데에서만 만든다. `art-report --pack` 과
`gen-art` 가 같은 걸 쓰므로, 여기만 고치고 `--pack` 을 다시 돌리면 140개가
같이 바뀐다.

스타일 지시문은 **종류별로 나뉘어 있다**. 전부 이어 붙이면 안 된다.

| 상수 | 붙는 대상 |
| --- | --- |
| `STYLE_BASE` | 전부 |
| `STYLE_CHARACTER` | 헌터 — 눈·머리카락·옷 주름 |
| `STYLE_CREATURE` | 몬스터 — 실루엣·비늘·발톱 |
| `STYLE_SCENE` | 배경 — 원근·광선·공기 |

배경 프롬프트에 인물 지시문("커다란 눈동자", "옷 주름")을 붙이면 모델이
'사람 없는 배경'이라는 지시를 무시하고 인물을 집어넣는다. 배경에는
`NEGATIVE_SCENE`(사람 금지어 추가)을 쓴다.

소재 문장은 세 표에 들어 있다. 몬스터는 **마리마다** 적는다 —
계열 문장만 쓰면 고블린·고블린 궁수·고블린 두목이 같은 프롬프트가 되어
같은 그림 세 장이 나온다.

| 표 | 내용 |
| --- | --- |
| `CLASS_SUBJECT` | 직업 5개 |
| `MONSTER_SUBJECT` | 몬스터 52마리 (없으면 `FAMILY_SUBJECT` 로 떨어진다) |
| `GATE_SUBJECT` | 게이트 26곳 (없으면 `MOTIF_SCENE` + `ELEMENT_MOOD`) |

한국어 이름은 프롬프트에 넣지 않는다. 금지어에 `text` 가 들어가 있는데
한글 이름을 같이 주면 모델이 간판·글자를 그려 넣으려 든다. 이름은
프롬프트집의 '대상' 줄에만 남긴다.

## 1. 무엇을 만들어야 하는지 뽑기

```bash
npx tsx scripts/art-report.ts
```

콘텐츠가 요구하는 아트 키를 전부 모아, 아직 비어 있는 것을 슬롯별로 보여준다.
각 항목에는 그 대상의 설명이 함께 나오므로 그대로 생성 프롬프트로 쓸 수 있다.

매니페스트에 빈 틀을 자동으로 채워 넣으려면:

```bash
npx tsx scripts/art-report.ts --stub
```

## 2. 파일 넣기

이미지를 `public/assets/` 아래, 매니페스트에 적은 경로로 둔다.

```
public/assets/
├── manifest.json
├── class/
│   └── blade/
│       ├── portrait.png
│       └── battler-idle.gif
├── monster/
│   └── goblin/
│       ├── battler-idle.gif
│       └── battler-hit.png
└── gate/
    └── training/
        └── scene.webp
```

## 3. 매니페스트에 등록하기

`public/assets/manifest.json`:

```json
{
  "version": 1,
  "basePath": "assets/",
  "entries": {
    "monster/goblin/battler": {
      "default": { "kind": "animated", "src": "monster/goblin/battler-idle.gif", "loop": true },
      "states": {
        "hit": { "kind": "still", "src": "monster/goblin/battler-hit.png" }
      },
      "prompt": "E급 고블린, 현대 판타지 헌터물, 어두운 던전 조명, 전신, 배경 투명",
      "credit": "생성 모델명"
    },
    "class/blade/portrait": {
      "default": { "kind": "still", "src": "class/blade/portrait.png" }
    }
  }
}
```

`prompt` 와 `credit` 은 게임 로직에 쓰이지 않는다. 나중에 같은 화풍으로
다시 뽑거나 출처를 추적할 때를 위한 기록이다.

## 4. 지원하는 에셋 형태

| kind | 쓰임 | 비고 |
| --- | --- | --- |
| `still` | PNG / JPG / WebP / SVG 한 장 | 가장 단순 |
| `animated` | **GIF / APNG / 애니메이션 WebP** | 브라우저가 알아서 재생한다. AI로 만든 움직이는 그림을 그대로 꽂는 가장 쉬운 길 |
| `sheet` | 스프라이트시트 | 프레임을 직접 제어해야 할 때. `frameWidth`, `frameHeight`, `frames`, `fps`, `columns` 필요 |

스프라이트시트 예시:

```json
{
  "kind": "sheet",
  "src": "monster/drake/attack.png",
  "frameWidth": 256,
  "frameHeight": 256,
  "frames": 8,
  "fps": 12,
  "columns": 4,
  "loop": false
}
```

## 5. 슬롯별 권장 규격

| 슬롯 | 비율 | 권장 크기 | 쓰이는 곳 |
| --- | --- | --- | --- |
| `portrait` | 1:1 | 512×512 | 헌터 정보, 클래스 선택, 몬스터 도감 |
| `battler` | 3:4 | 512×683 | 전투 화면 (배경 투명 권장) |
| `icon` | 1:1 | 128×128 | 스킬·아이템 아이콘 |
| `scene` | 16:9 | 1024×576 | 게이트 배경 |
| `effect` | 자유 | — | 스킬 연출 (GIF 권장) |

## 6. 연출 상태 (`states`)

**포즈별 그림을 넣는 가장 쉬운 길** — 파일 이름 끝에 `@포즈` 를 붙여 `art-in/` 에 넣고 `import-art` 를 돌린다.

```
art-in/class/mage/battler.png          기본(대기)
art-in/class/mage/battler@attack.png   공격
art-in/class/mage/battler@cast.png     시전
art-in/class/mage/battler@hit.png      피격
art-in/class/mage/battler@down.png     쓰러짐
```

프롬프트는 `npx tsx scripts/art-report.ts --poses` 가 `docs/ART-PROMPTS-POSES.md` 에 뽑는다
(헌터 다섯 계열 × 다섯 포즈, GPT·제미나이 둘 다. 몬스터는 `--only goblin,alley_king` 처럼 더한다).
전투 장면은 헌터를 왼쪽에 세워 **오른쪽을 보게**, 몬스터를 오른쪽에 세워 **왼쪽을 보게** 그려 달라고 한다.
전투 입상의 기본 그림을 새로 넣으면 '상반신' 표시가 지워지고 그 방향이 기록된다.

거점 거리 그림(`world/hub/scene`)도 AI 그림으로 바꿀 수 있다. 건물 자리를 `src/content/world.ts` 와 맞춰야
누르는 자리가 어긋나지 않는다 (왼쪽 4분의 1에 협회 탑, 가운데 게이트, 오른쪽에 매점과 의무실).
프롬프트: `npx tsx scripts/art-report.ts --gpt --only hub --out docs/ART-PROMPTS-HUB-GPT.md`

| 상태 | 언제 |
| --- | --- |
| `idle` | 기본. 아무것도 지정하지 않으면 이것 |
| `attack` | 공격 모션 |
| `cast` | 스킬 시전 |
| `hit` | 피격 |
| `down` | 쓰러짐 |

상태별 에셋이 없으면 자동으로 `default` 로 떨어지므로, **idle 한 장만 있어도 된다.**

## 7. 화풍 통일 요령

아트가 섞이면 게임이 가장 싸 보인다. 생성할 때 공통 접두 프롬프트를 고정해 둔다:

```
현대 판타지 헌터물, 한국 웹툰풍 채색, 차가운 블루-퍼플 조명,
어두운 배경에 림라이트, 반신 이상 꽉 찬 구도, 텍스트 없음
```

여기에 `art-report.ts` 가 뽑아준 대상 설명을 이어 붙이면 된다.
생성에 쓴 프롬프트는 매니페스트의 `prompt` 필드에 남겨 둘 것.
생성 SVG도 자기 자리에 맞는 프롬프트를 `prompt` 에 미리 적어 둔다.
그 자리를 이미지 모델로 바꿀 때 그대로 복사해 쓰면 된다.

## 8. 확인

```bash
npm run dev
```

브라우저에서 바로 보인다. 플레이스홀더에는 `data-art-key` 속성이 붙어 있으므로
개발자 도구에서 어떤 키가 비어 있는지 바로 알 수 있다.

```bash
npm test -- art        # 빠진 키 / 깨진 경로 점검
```

`src/test/art.test.ts` 가 (1) 콘텐츠의 모든 art 키가 매니페스트에 있는지,
(2) 매니페스트가 가리키는 파일이 실제로 있는지를 본다.


## 프롬프트 뽑기

어떤 그림이 필요한지, 어떤 문장으로 만들면 되는지는 스크립트가 알려 준다.

```bash
npx tsx scripts/art-report.ts              # 비어 있는 키 목록
npx tsx scripts/art-report.ts --prompts    # 그대로 붙여넣을 영어 프롬프트
npx tsx scripts/art-report.ts --prompts battler   # 전투용 전신만
```

출력된 프롬프트에는 **공통 스타일 문구**가 붙어 있다. 같은 문구를 쓰면
서로 다른 세션에서 만든 그림도 한 세계처럼 보인다. 스타일을 바꾸고 싶으면
`scripts/art/prompt.ts` 의 `STYLE` 상수 하나만 고치면 전부 따라온다.
`art-report.ts` 와 `gen-art.ts` 가 같은 파일을 본다.

만든 파일은 출력에 적힌 키 그대로 `public/assets/<키>.png` 에 넣고,

```bash
npx tsx scripts/art-report.ts --stub
```

를 돌리면 매니페스트에 등록된다. 등록되는 순간 전투 화면·상태창·게이트 목록이
한꺼번에 그 그림을 쓴다. 코드는 건드릴 필요가 없다.

### 전투 연출에 쓰이는 상태 이미지

`battler` 키에 상태별 그림을 붙이면 전투 중에 바뀐다.

| 상태 | 언제 |
| --- | --- |
| `idle` | 평소 |
| `attack` | 평타·물리 스킬을 쓸 때 |
| `cast` | 마법·버프를 쓸 때 |
| `hit` | 맞았을 때 |
| `down` | 쓰러졌을 때 |

없으면 `default` 가 쓰이고, 그것도 없으면 글리프 플레이스홀더가 나온다.
어느 쪽이든 게임은 정상 동작한다.
