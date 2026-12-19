# 아트 프롬프트집 — GPT용

`npx tsx scripts/art-report.ts --gpt --only alley_king,kobold,sludge_mother,grave_moth,bog_hand,kobold_shaman,sewer_slime,ghoul,cave_spider,tunnel_horror --out docs/ART-PROMPTS-BATCH2.md` 이 만든 파일이다. 직접 고치지 말 것.

태그를 쉼표로 늘어놓은 `ART-PROMPTS.md` 와 내용은 같고, **문장으로** 다시 썼다.
GPT 는 네거티브 프롬프트 칸이 따로 없어서 금지 사항도 문장 안에 넣었다.
블록 하나를 통째로 복사해 GPT 에 그대로 붙여 넣으면 된다.

받은 그림은 이름을 바꿀 필요 없다. 자리만 지정하면 된다.

```bash
npx tsx scripts/import-art.ts --file <받은 그림> --key <아트 키>
```

## battler — 3:4 세로, 512x683, 전신, 배경 투명 (PNG) (10장)

### 뒷골목의 왕

- 아트 키: `monster/alley_king/battler`
- 대상: F급 beast "뒷골목의 왕" — 소형 게이트를 제 영역으로 삼은 비대한 들개. 첫 보스다운 크기다.

```
A single tall image, 3:4 portrait orientation. Full body on all fours, seen from a three-quarter side angle, head lowered and about to lunge. It walks on four legs — do not stand it upright. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: enormous alpha stray dog, twice the size of a normal dog, hulking four-legged beast, scarred muzzle, torn ear, thick matted mane, no crown and no clothing, rank-F dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 점액 모체

- 아트 키: `monster/sludge_mother/battler`
- 대상: F급 spirit "점액 모체" — 작은 점액들이 전부 여기서 갈라져 나왔다. 느리지만 끈질기다.

```
A single tall image, 3:4 portrait orientation. Full body, hovering or settled in place. It has no legs and no skeleton — do not invent any. Three-quarter view. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: bloated dark sludge creature, dripping viscous body, smaller slimes budding off its mass, rank-F dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 코볼트

- 아트 키: `monster/kobold/battler`
- 대상: E급 humanoid "코볼트" — 고블린보다 영리한 소형 마수. 함정을 파 놓고 기다린다.

```
A single tall image, 3:4 portrait orientation. Full body, standing battle-ready with the weight on one leg, turned slightly three-quarter. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: small reptilian kobold, russet scales, snout and horns, mining pick, hunched posture, rank-E dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 묘지 나방

- 아트 키: `monster/grave_moth/battler`
- 대상: E급 insect "묘지 나방" — 비늘가루가 눈에 들어가면 한동안 앞이 보이지 않는다.

```
A single tall image, 3:4 portrait orientation. Full body with the wings spread, seen three-quarter from slightly below so it looms over the viewer. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: giant graveyard moth, dusty grey wings with eyespot markings, feathered antennae, fur-covered thorax, rank-E dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 늪의 손

- 아트 키: `monster/bog_hand/battler`
- 대상: E급 undead "늪의 손" — 습지 바닥에서 솟아오르는 썩은 팔. 발목을 잡는다.

```
A single tall image, 3:4 portrait orientation. Only the upper body and arms are above ground — it rises out of a shallow pool of black water, so do not draw legs or a lower body. Three-quarter view, one hand reaching toward the viewer. The shallow pool it rises from counts as part of the figure; include nothing else around it. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: drowned undead arm and torso rising out of black swamp water, waterlogged grey flesh, grasping hand, rank-E dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is a drowned corpse, not a living person — keep the flesh rotted and the face inhuman.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 코볼트 주술사

- 아트 키: `monster/kobold_shaman/battler`
- 대상: E급 humanoid "코볼트 주술사" — 무리를 이끄는 주술사. 동료를 일으켜 세운다.

```
A single tall image, 3:4 portrait orientation. Full body, standing battle-ready with the weight on one leg, turned slightly three-quarter. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: kobold shaman in bone fetishes and hide robe, raised totem staff, sickly green mana flame, rank-E dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 터널의 공포

- 아트 키: `monster/tunnel_horror/battler`
- 대상: E급 beast "터널의 공포" — 폐지하철 깊은 곳에서 자란 것. 어둠 속에서만 움직인다.

```
A single tall image, 3:4 portrait orientation. Full body on all fours, seen from a three-quarter side angle, head lowered and about to lunge. It walks on four legs — do not stand it upright. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: eyeless subway tunnel predator, pale stretched hide, oversized jaws, long clawed forelimbs, rank-E dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 구울

- 아트 키: `monster/ghoul/battler`
- 대상: D급 undead "구울" — 게이트 안에서 죽은 자가 일어선 것. 썩은 손톱이 위험하다.

```
A single tall image, 3:4 portrait orientation. Full body, standing battle-ready with the weight on one leg, turned slightly three-quarter. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: gaunt undead ghoul, grey rotting flesh, distended jaw, elongated grasping fingers, hunched sprint, rank-D dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 하수 슬라임

- 아트 키: `monster/sewer_slime/battler`
- 대상: D급 spirit "하수 슬라임" — 산성 점액 덩어리. 장비를 녹인다.

```
A single tall image, 3:4 portrait orientation. Full body, hovering or settled in place. It has no legs and no skeleton — do not invent any. Three-quarter view. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: acidic sewer slime, dark green corrosive body, bubbling surface, dissolving metal scraps inside, rank-D dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 동굴 거미

- 아트 키: `monster/cave_spider/battler`
- 대상: D급 insect "동굴 거미" — 거미줄로 발을 묶고 독니로 마무리한다.

```
A single tall image, 3:4 portrait orientation. Full body, low to the ground on many legs, seen three-quarter from slightly above. It is an invertebrate — do not give it arms or legs like a person. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: giant cave spider, eight segmented legs, dark chitin with pale markings, cluster of black eyes, dripping fangs, rank-D dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

## portrait — 1:1 정사각, 512x512, 상반신 (10장)

### 뒷골목의 왕

- 아트 키: `monster/alley_king/portrait`
- 대상: F급 beast "뒷골목의 왕" — 소형 게이트를 제 영역으로 삼은 비대한 들개. 첫 보스다운 크기다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: enormous alpha stray dog, twice the size of a normal dog, hulking four-legged beast, scarred muzzle, torn ear, thick matted mane, no crown and no clothing, rank-F dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 점액 모체

- 아트 키: `monster/sludge_mother/portrait`
- 대상: F급 spirit "점액 모체" — 작은 점액들이 전부 여기서 갈라져 나왔다. 느리지만 끈질기다.

```
A single square (1:1) image. Close up on the upper half of its mass and whatever core, eyes or mouth it has — it has no head, so do not give it one. Three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: bloated dark sludge creature, dripping viscous body, smaller slimes budding off its mass, rank-F dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 코볼트

- 아트 키: `monster/kobold/portrait`
- 대상: E급 humanoid "코볼트" — 고블린보다 영리한 소형 마수. 함정을 파 놓고 기다린다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: small reptilian kobold, russet scales, snout and horns, mining pick, hunched posture, rank-E dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 묘지 나방

- 아트 키: `monster/grave_moth/portrait`
- 대상: E급 insect "묘지 나방" — 비늘가루가 눈에 들어가면 한동안 앞이 보이지 않는다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: giant graveyard moth, dusty grey wings with eyespot markings, feathered antennae, fur-covered thorax, rank-E dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 늪의 손

- 아트 키: `monster/bog_hand/portrait`
- 대상: E급 undead "늪의 손" — 습지 바닥에서 솟아오르는 썩은 팔. 발목을 잡는다.

```
A single square (1:1) image. Close up on its head, shoulders and the grasping hand, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: drowned undead arm and torso rising out of black swamp water, waterlogged grey flesh, grasping hand, rank-E dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is a drowned corpse, not a living person — keep the flesh rotted and the face inhuman.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 코볼트 주술사

- 아트 키: `monster/kobold_shaman/portrait`
- 대상: E급 humanoid "코볼트 주술사" — 무리를 이끄는 주술사. 동료를 일으켜 세운다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: kobold shaman in bone fetishes and hide robe, raised totem staff, sickly green mana flame, rank-E dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 터널의 공포

- 아트 키: `monster/tunnel_horror/portrait`
- 대상: E급 beast "터널의 공포" — 폐지하철 깊은 곳에서 자란 것. 어둠 속에서만 움직인다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: eyeless subway tunnel predator, pale stretched hide, oversized jaws, long clawed forelimbs, rank-E dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 구울

- 아트 키: `monster/ghoul/portrait`
- 대상: D급 undead "구울" — 게이트 안에서 죽은 자가 일어선 것. 썩은 손톱이 위험하다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: gaunt undead ghoul, grey rotting flesh, distended jaw, elongated grasping fingers, hunched sprint, rank-D dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 하수 슬라임

- 아트 키: `monster/sewer_slime/portrait`
- 대상: D급 spirit "하수 슬라임" — 산성 점액 덩어리. 장비를 녹인다.

```
A single square (1:1) image. Close up on the upper half of its mass and whatever core, eyes or mouth it has — it has no head, so do not give it one. Three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: acidic sewer slime, dark green corrosive body, bubbling surface, dissolving metal scraps inside, rank-D dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 동굴 거미

- 아트 키: `monster/cave_spider/portrait`
- 대상: D급 insect "동굴 거미" — 거미줄로 발을 묶고 독니로 마무리한다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: giant cave spider, eight segmented legs, dark chitin with pale markings, cluster of black eyes, dripping fangs, rank-D dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

