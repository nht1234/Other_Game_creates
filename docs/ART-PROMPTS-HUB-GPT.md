# 아트 프롬프트집 — GPT용

`npx tsx scripts/art-report.ts --gpt --only hub --out docs/ART-PROMPTS-HUB-GPT.md` 이 만든 파일이다. 직접 고치지 말 것.

태그를 쉼표로 늘어놓은 `ART-PROMPTS.md` 와 내용은 같고, **문장으로** 다시 썼다.
GPT 는 네거티브 프롬프트 칸이 따로 없어서 금지 사항도 문장 안에 넣었다.
블록 하나를 통째로 복사해 GPT 에 그대로 붙여 넣으면 된다.

받은 그림은 이름을 바꿀 필요 없다. 자리만 지정하면 된다.

```bash
npx tsx scripts/import-art.ts --file <받은 그림> --key <아트 키>
```

## scene — 16:9 가로, 1024x576, 배경 일러스트 (1장)

### 협회 거리

- 아트 키: `world/hub/scene`
- 대상: 거점 — 협회 거리. 건물 배치는 src/content/world.ts 를 지킬 것 (왼쪽 협회 탑, 가운데 게이트 광장, 오른쪽 매점·의무실)

```
A single wide image, 16:9 landscape. A location only — absolutely no people, no characters and no figures of any kind. Eye-level camera, wide establishing shot.

Subject: a modern Korean city street at dusk seen from the front: a tall glass hunter association tower filling the left quarter, a guarded gate rift between two barrier pillars in a plaza at the centre, a small shop with a striped awning and a display window of potions right of centre, and a white infirmary with a red cross at the far right, all standing on the same paved plaza.

Style: Painterly anime background art, the quality of a modern Japanese TV anime. Clear foreground, midground and far layers. Volumetric light shafts, atmospheric haze, airborne dust. Tell the story of the place through props, debris and wear.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers. Above all, no people — not even a distant silhouette.
```

