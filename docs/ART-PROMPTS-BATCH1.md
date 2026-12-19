# 아트 프롬프트집 — GPT용

`npx tsx scripts/art-report.ts --gpt --only slime_blob,stray_hound,moss_crawler,dust_wisp,goblin,cave_rat,scrap_puppet,goblin_archer,alley_king,goblin_chief --out docs/ART-PROMPTS-BATCH1.md` 이 만든 파일이다. 직접 고치지 말 것.

태그를 쉼표로 늘어놓은 `ART-PROMPTS.md` 와 내용은 같고, **문장으로** 다시 썼다.
GPT 는 네거티브 프롬프트 칸이 따로 없어서 금지 사항도 문장 안에 넣었다.
블록 하나를 통째로 복사해 GPT 에 그대로 붙여 넣으면 된다.

받은 그림은 이름을 바꿀 필요 없다. 자리만 지정하면 된다.

```bash
npx tsx scripts/import-art.ts --file <받은 그림> --key <아트 키>
```

## battler — 3:4 세로, 512x683, 전신, 배경 투명 (PNG) (10장)

### 점액 덩어리

- 아트 키: `monster/slime_blob/battler`
- 대상: F급 spirit "점액 덩어리" — 게이트 입구에 흔히 고여 있는 마력 점액. 느리고 약하다.

```
A single tall image, 3:4 portrait orientation. Full body, hovering or settled in place. It has no legs and no skeleton — do not invent any. Three-quarter view. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: translucent gelatinous slime blob, jiggling dome body, swallowed debris floating inside, two simple glowing eye dots, rank-F dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 들개

- 아트 키: `monster/stray_hound/battler`
- 대상: F급 beast "들개" — 게이트 마력에 닿아 사나워진 길거리 개. 빠르지만 약하다.

```
A single tall image, 3:4 portrait orientation. Full body on all fours, seen from a three-quarter side angle, head lowered and about to lunge. It walks on four legs — do not stand it upright. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: mangy feral stray dog, matted grey fur, ribs showing, bared yellow teeth, faint mana glow in its eyes, rank-F dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 이끼 벌레

- 아트 키: `monster/moss_crawler/battler`
- 대상: F급 insect "이끼 벌레" — 습한 곳에 붙어 사는 벌레. 물리면 따갑다.

```
A single tall image, 3:4 portrait orientation. Full body, low to the ground on many legs, seen three-quarter from slightly above. It is an invertebrate — do not give it arms or legs like a person. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: fat moss-covered grub the size of a dog, damp green carapace, mandibles, segmented body, rank-F dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 먼지 정령

- 아트 키: `monster/dust_wisp/battler`
- 대상: F급 spirit "먼지 정령" — 마력이 먼지에 엉겨 생긴 작은 정령. 성가신 마법을 쓴다.

```
A single tall image, 3:4 portrait orientation. Full body, hovering or settled in place. It has no legs and no skeleton — do not invent any. Three-quarter view. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: small floating dust spirit, swirling grey motes around a dim core, trailing wisps, rank-F dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 고철 인형

- 아트 키: `monster/scrap_puppet/battler`
- 대상: F급 golem "고철 인형" — 버려진 기계에 마력이 깃든 것. 단단하지만 굼뜨다.

```
A single tall image, 3:4 portrait orientation. Full body, standing heavy and planted with both feet on the ground, turned slightly three-quarter. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: crude puppet assembled from scrap metal and junk, mismatched limbs, single flickering lamp eye, rank-F dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is a machine or a statue, not a person — no human skin and no human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 뒷골목의 왕

- 아트 키: `monster/alley_king/battler`
- 대상: F급 beast "뒷골목의 왕" — 소형 게이트를 제 영역으로 삼은 비대한 들개. 첫 보스다운 크기다.

```
A single tall image, 3:4 portrait orientation. Full body on all fours, seen from a three-quarter side angle, head lowered and about to lunge. It walks on four legs — do not stand it upright. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: oversized alpha stray dog, scarred muzzle, torn ear, thick matted mane, back-alley king, rank-F dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 고블린

- 아트 키: `monster/goblin/battler`
- 대상: E급 humanoid "고블린" — 가장 흔한 저급 마수. 혼자서는 약하지만 떼로 몰려다닌다.

```
A single tall image, 3:4 portrait orientation. Full body, standing battle-ready with the weight on one leg, turned slightly three-quarter. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: small green goblin, pointed ears, loincloth and scavenged leather, rusty cleaver, cunning sneer, rank-E dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 고블린 궁수

- 아트 키: `monster/goblin_archer/battler`
- 대상: E급 humanoid "고블린 궁수" — 조잡한 활을 쓰는 고블린. 뒤에서 성가시게 군다.

```
A single tall image, 3:4 portrait orientation. Full body, standing battle-ready with the weight on one leg, turned slightly three-quarter. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: lean green goblin archer, crude shortbow drawn, quiver of bone-tipped arrows, squinting aim, rank-E dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 동굴 쥐

- 아트 키: `monster/cave_rat/battler`
- 대상: E급 beast "동굴 쥐" — 마력에 오염되어 비대해진 쥐. 출혈을 일으킨다.

```
A single tall image, 3:4 portrait orientation. Full body on all fours, seen from a three-quarter side angle, head lowered and about to lunge. It walks on four legs — do not stand it upright. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: enormous cave rat, wet grey fur, long naked tail, chisel incisors, red eyes, rank-E dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 고블린 두목

- 아트 키: `monster/goblin_chief/battler`
- 대상: E급 humanoid "고블린 두목" — 무리를 이끄는 덩치 큰 고블린. 부하를 부추겨 몰아붙인다.

```
A single tall image, 3:4 portrait orientation. Full body, standing battle-ready with the weight on one leg, turned slightly three-quarter. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: hulking goblin chieftain, scarred green skin, bone trophies and stolen pauldron, massive cleaver, roaring, rank-E dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

## portrait — 1:1 정사각, 512x512, 상반신 (10장)

### 점액 덩어리

- 아트 키: `monster/slime_blob/portrait`
- 대상: F급 spirit "점액 덩어리" — 게이트 입구에 흔히 고여 있는 마력 점액. 느리고 약하다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: translucent gelatinous slime blob, jiggling dome body, swallowed debris floating inside, two simple glowing eye dots, rank-F dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 들개

- 아트 키: `monster/stray_hound/portrait`
- 대상: F급 beast "들개" — 게이트 마력에 닿아 사나워진 길거리 개. 빠르지만 약하다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: mangy feral stray dog, matted grey fur, ribs showing, bared yellow teeth, faint mana glow in its eyes, rank-F dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 이끼 벌레

- 아트 키: `monster/moss_crawler/portrait`
- 대상: F급 insect "이끼 벌레" — 습한 곳에 붙어 사는 벌레. 물리면 따갑다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: fat moss-covered grub the size of a dog, damp green carapace, mandibles, segmented body, rank-F dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 먼지 정령

- 아트 키: `monster/dust_wisp/portrait`
- 대상: F급 spirit "먼지 정령" — 마력이 먼지에 엉겨 생긴 작은 정령. 성가신 마법을 쓴다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: small floating dust spirit, swirling grey motes around a dim core, trailing wisps, rank-F dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 고철 인형

- 아트 키: `monster/scrap_puppet/portrait`
- 대상: F급 golem "고철 인형" — 버려진 기계에 마력이 깃든 것. 단단하지만 굼뜨다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: crude puppet assembled from scrap metal and junk, mismatched limbs, single flickering lamp eye, rank-F dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is a machine or a statue, not a person — no human skin and no human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 뒷골목의 왕

- 아트 키: `monster/alley_king/portrait`
- 대상: F급 beast "뒷골목의 왕" — 소형 게이트를 제 영역으로 삼은 비대한 들개. 첫 보스다운 크기다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: oversized alpha stray dog, scarred muzzle, torn ear, thick matted mane, back-alley king, rank-F dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 고블린

- 아트 키: `monster/goblin/portrait`
- 대상: E급 humanoid "고블린" — 가장 흔한 저급 마수. 혼자서는 약하지만 떼로 몰려다닌다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: small green goblin, pointed ears, loincloth and scavenged leather, rusty cleaver, cunning sneer, rank-E dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 고블린 궁수

- 아트 키: `monster/goblin_archer/portrait`
- 대상: E급 humanoid "고블린 궁수" — 조잡한 활을 쓰는 고블린. 뒤에서 성가시게 군다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: lean green goblin archer, crude shortbow drawn, quiver of bone-tipped arrows, squinting aim, rank-E dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 동굴 쥐

- 아트 키: `monster/cave_rat/portrait`
- 대상: E급 beast "동굴 쥐" — 마력에 오염되어 비대해진 쥐. 출혈을 일으킨다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: enormous cave rat, wet grey fur, long naked tail, chisel incisors, red eyes, rank-E dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 고블린 두목

- 아트 키: `monster/goblin_chief/portrait`
- 대상: E급 humanoid "고블린 두목" — 무리를 이끄는 덩치 큰 고블린. 부하를 부추겨 몰아붙인다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: hulking goblin chieftain, scarred green skin, bone trophies and stolen pauldron, massive cleaver, roaring, rank-E dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

