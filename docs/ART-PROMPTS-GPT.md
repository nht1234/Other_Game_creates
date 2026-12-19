# 아트 프롬프트집 — GPT용

`npx tsx scripts/art-report.ts --gpt` 이 만든 파일이다. 직접 고치지 말 것.

태그를 쉼표로 늘어놓은 `ART-PROMPTS.md` 와 내용은 같고, **문장으로** 다시 썼다.
GPT 는 네거티브 프롬프트 칸이 따로 없어서 금지 사항도 문장 안에 넣었다.
블록 하나를 통째로 복사해 GPT 에 그대로 붙여 넣으면 된다.

받은 그림은 이름을 바꿀 필요 없다. 자리만 지정하면 된다.

```bash
npx tsx scripts/import-art.ts --file <받은 그림> --key <아트 키>
```

## portrait — 1:1 정사각, 512x512, 상반신 (57장)

### 검사

- 아트 키: `class/blade/portrait`
- 대상: 검사 — 마력을 칼날에 싣는 근접 전투 특화 각성자

```
A single square (1:1) image. Bust portrait — chest up, three-quarter view, looking at the viewer. Plain dark background, no scenery.

Subject: young male hunter swordsman, short black hair, black tactical coat over a high collar, mana-wreathed longsword held low, modern-day South Korean gate hunter.

Style: Painterly anime key visual, the quality of a modern Japanese TV anime or light novel adaptation. Soft airbrushed rendering with sharp accent shadows — not flat cel fills, and no heavy black outlines. Large expressive anime eyes with a layered iris and specular highlights, glossy hair, costume with visible straps, buckles and fabric folds.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 마법사

- 아트 키: `class/mage/portrait`
- 대상: 마법사 — 원소를 직접 구현하는 고화력 원거리 각성자

```
A single square (1:1) image. Bust portrait — chest up, three-quarter view, looking at the viewer. Plain dark background, no scenery.

Subject: young female elemental mage, long violet hair, hooded technical coat, floating runic sigils around her staff, violet mana glow as the accent light, modern-day South Korean gate hunter.

Style: Painterly anime key visual, the quality of a modern Japanese TV anime or light novel adaptation. Soft airbrushed rendering with sharp accent shadows — not flat cel fills, and no heavy black outlines. Large expressive anime eyes with a layered iris and specular highlights, glossy hair, costume with visible straps, buckles and fabric folds.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 수호자

- 아트 키: `class/guardian/portrait`
- 대상: 수호자 — 파티의 벽. 피해를 받아내고 버티는 각성자

```
A single square (1:1) image. Bust portrait — chest up, three-quarter view, looking at the viewer. Plain dark background, no scenery.

Subject: broad-shouldered shield bearer in heavy plate, tower shield planted on the ground, calm determined face, pale steel and amber lamplight as the accent, modern-day South Korean gate hunter.

Style: Painterly anime key visual, the quality of a modern Japanese TV anime or light novel adaptation. Soft airbrushed rendering with sharp accent shadows — not flat cel fills, and no heavy black outlines. Large expressive anime eyes with a layered iris and specular highlights, glossy hair, costume with visible straps, buckles and fabric folds.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 암살자

- 아트 키: `class/assassin/portrait`
- 대상: 암살자 — 한 번에 끝내는 치명타 특화 각성자

```
A single square (1:1) image. Bust portrait — chest up, three-quarter view, looking at the viewer. Plain dark background, no scenery.

Subject: lean hooded knife fighter, dark purple bodysuit, low crouch, shadow clinging to twin daggers, cold magenta edge light as the accent, modern-day South Korean gate hunter.

Style: Painterly anime key visual, the quality of a modern Japanese TV anime or light novel adaptation. Soft airbrushed rendering with sharp accent shadows — not flat cel fills, and no heavy black outlines. Large expressive anime eyes with a layered iris and specular highlights, glossy hair, costume with visible straps, buckles and fabric folds.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 치유사

- 아트 키: `class/healer/portrait`
- 대상: 치유사 — 파티를 살려내는 희귀 지원 각성자

```
A single square (1:1) image. Bust portrait — chest up, three-quarter view, looking at the viewer. Plain dark background, no scenery.

Subject: gentle female support caster, long golden hair, white and gold robe, warm light gathering in cupped hands, warm gold glow as the accent against the dark, modern-day South Korean gate hunter.

Style: Painterly anime key visual, the quality of a modern Japanese TV anime or light novel adaptation. Soft airbrushed rendering with sharp accent shadows — not flat cel fills, and no heavy black outlines. Large expressive anime eyes with a layered iris and specular highlights, glossy hair, costume with visible straps, buckles and fabric folds.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 점액 덩어리

- 아트 키: `monster/slime_blob/portrait`
- 대상: F급 spirit "점액 덩어리" — 게이트 입구에 흔히 고여 있는 마력 점액. 느리고 약하다.

```
A single square (1:1) image. Close up on the upper half of its mass and whatever core, eyes or mouth it has — it has no head, so do not give it one. Three-quarter view, facing the viewer. Plain dark background, no scenery.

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
A single square (1:1) image. Close up on the upper half of its mass and whatever core, eyes or mouth it has — it has no head, so do not give it one. Three-quarter view, facing the viewer. Plain dark background, no scenery.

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

### 마랑

- 아트 키: `monster/dire_wolf/portrait`
- 대상: D급 beast "마랑" — 마력에 물든 늑대. 무리 사냥에 능하다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: enormous dire wolf, thick black fur with frost on its ruff, lowered head, glowing pale eyes, snarling, rank-D dungeon monster.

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

### 해골 사제

- 아트 키: `monster/bone_priest/portrait`
- 대상: D급 undead "해골 사제" — 죽은 뒤에도 기도를 멈추지 않는 언데드. 동료를 치유한다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: skeletal undead priest in rotted vestments, exposed skull, floating censer, cold blue soul flame, rank-D dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 부패 기사

- 아트 키: `monster/rot_knight/portrait`
- 대상: D급 undead "부패 기사" — 썩어가는 갑옷 속에서 아직도 명령을 기다리는 기사.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: decayed undead knight in rusted pitted plate, visor half torn away, notched greatsword, rot seeping from the joints, rank-D dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 리자드맨

- 아트 키: `monster/lizardman/portrait`
- 대상: D급 humanoid "리자드맨" — 창을 쓰는 아인종. 무리 전술에 능하다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: muscular lizardman warrior, emerald scales, crested head, bone-and-hide armour, spear and buckler, rank-D dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 하피

- 아트 키: `monster/harpy/portrait`
- 대상: D급 beast "하피" — 절벽 위에서 급강하해 낚아채 간다. 매우 빠르다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: harpy with a woman’s torso and great feathered wings for arms, taloned feet, wind-torn plumage, shrieking, rank-D dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 거미 모체

- 아트 키: `monster/spider_matron/portrait`
- 대상: D급 insect "거미 모체" — 납골당 천장을 통째로 거미줄로 덮은 어미.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: bloated spider matron, massive egg-swollen abdomen, pale banded legs, silk sacs hanging behind her, rank-D dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 제분기의 포식자

- 아트 키: `monster/mill_devourer/portrait`
- 대상: D급 golem "제분기의 포식자" — 멈춘 제분기 안에서 자란 것. 톱니와 살이 섞여 있다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: animated mill machinery turned devourer, grinding millstone maw, belts and gears, flour dust pouring out, rank-D dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is a machine or a statue, not a person — no human skin and no human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 임프

- 아트 키: `monster/imp/portrait`
- 대상: C급 demon "임프" — 하급 악마. 암흑 마법을 난사한다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: small red demon imp, bat wings, barbed tail, wicked grin, flicking a cinder between its claws, rank-C dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 석상 골렘

- 아트 키: `monster/stone_golem/portrait`
- 대상: C급 golem "석상 골렘" — 균열에서 깨어난 수호 구조물. 물리 공격이 거의 통하지 않는다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: statue golem of weathered temple stone, moss in its seams, blunt fists, glowing rune in its chest, rank-C dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is a machine or a statue, not a person — no human skin and no human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 주술 마녀

- 아트 키: `monster/hex_witch/portrait`
- 대상: C급 humanoid "주술 마녀" — 저주를 걸어 상대를 약하게 만든 뒤 천천히 죽인다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: hexing witch in black layered robes, wide brimmed hat, hovering cursed dolls, violet sigils around her hands, rank-C dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 심연 사냥개

- 아트 키: `monster/abyss_hound/portrait`
- 대상: C급 beast "심연 사냥개" — 그림자를 밟고 달려드는 사냥개. 한 번 물리면 피가 멎지 않는다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: abyssal hound, void-black hide, two heads of shadow, purple fire bleeding from its jaws and eyes, rank-C dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 균열의 감시자

- 아트 키: `monster/rift_warden/portrait`
- 대상: C급 demon "균열의 감시자" — 균열을 지키는 상위 악마. 전장 전체를 뒤흔든다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: rift warden demon, armoured insectile limbs, floating fracture-glass shards, a vertical tear of light behind it, rank-C dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 가고일

- 아트 키: `monster/gargoyle/portrait`
- 대상: C급 golem "가고일" — 폐성당 처마에 붙어 있다가 떨어져 내린다. 돌 같지만 날아다닌다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: stone gargoyle, folded granite wings, hooked beak and horns, perched and mid-wake, cracks leaking light, rank-C dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 서리 망령

- 아트 키: `monster/frost_revenant/portrait`
- 대상: C급 undead "서리 망령" — 빙결 균열에서 얼어붙은 채 떠도는 망령. 닿으면 체온을 빼앗긴다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: frost revenant, ice-crusted corpse in frozen armour, pale blue mist pouring off it, icicle claws, rank-C dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 잿빛 군주

- 아트 키: `monster/ash_sovereign/portrait`
- 대상: C급 demon "잿빛 군주" — 용광로 폐구역의 주인. 식지 않은 쇳물을 그대로 두르고 있다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: ash sovereign demon, charcoal skin cracked with molten orange, drifting ash, crown of burnt horns, rank-C dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 성가대의 괴물

- 아트 키: `monster/choir_abomination/portrait`
- 대상: C급 undead "성가대의 괴물" — 폐성당의 성가대가 하나로 엉겨 붙은 것. 아직도 노래한다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: choir abomination, a mass of fused corpses in cathedral robes, too many singing mouths, no eyes, rank-C dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 드레이크

- 아트 키: `monster/drake/portrait`
- 대상: B급 dragon "드레이크" — 아직 다 자라지 않은 비룡. 그래도 숨결 한 번이면 소대가 날아간다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: young drake, broad scaled body, short horns, folded membrane wings, smoke curling from its nostrils, rank-B dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 화염 폭군

- 아트 키: `monster/flame_tyrant/portrait`
- 대상: B급 dragon "화염 폭군" — 둥지의 주인. 접근하는 모든 것을 재로 만든다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: flame tyrant dragon, magma glowing between black scales, flame roiling in its open jaws, wings spread, rank-B dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 와이번

- 아트 키: `monster/wyvern/portrait`
- 대상: B급 dragon "와이번" — 드레이크보다 작지만 더 빠르다. 하늘을 내주면 끝이다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: wyvern, two legs and vast membrane wings, whip tail with a venom barb, hooked wing claws, diving posture, rank-B dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 강철 거신

- 아트 키: `monster/iron_colossus/portrait`
- 대상: B급 golem "강철 거신" — 공중 요새를 지키던 병기. 한 발짝에 바닥이 꺼진다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: colossal iron construct, riveted plate body, furnace-glow core, piston limbs, one arm a siege hammer, rank-B dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is a machine or a statue, not a person — no human skin and no human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 폭풍룡

- 아트 키: `monster/storm_wyrm/portrait`
- 대상: B급 dragon "폭풍룡" — 공중 요새 잔해 위에 자리잡은 용. 날개를 펴면 구름이 갈라진다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: serpentine storm dragon, long coiling body, lightning arcing along its spines, storm clouds in its wake, rank-B dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 심연의 문지기

- 아트 키: `monster/abyss_gatekeeper/portrait`
- 대상: B급 demon "심연의 문지기" — 더 깊은 곳으로 가는 문 앞에 서 있다. 지나가려면 치워야 한다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: abyss gatekeeper demon, towering armoured figure with a sealed faceplate, chained greatsword, void seeping from its back, rank-B dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 공허 추적자

- 아트 키: `monster/void_stalker/portrait`
- 대상: A급 demon "공허 추적자" — 시야 밖에서만 움직인다. 보였을 때는 이미 거리가 좁혀져 있다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: void stalker demon, elongated black figure, no face, arms too long, reality smearing around its edges, rank-A dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 천사의 껍데기

- 아트 키: `monster/seraph_husk/portrait`
- 대상: A급 spirit "천사의 껍데기" — 무언가 거대한 것이 빠져나간 자리. 아직 심판만 반복한다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: hollow seraph husk, empty gilded armour held together by light, six ragged wings of feathers and glass, halo cracked, rank-A dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 거신의 파편

- 아트 키: `monster/titan_shard/portrait`
- 대상: A급 golem "거신의 파편" — 거신 하나가 부서져 생긴 조각. 조각 하나가 건물만 하다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: fragment of a fallen titan, enormous broken stone limb reassembled by glowing mana, runes along the fracture lines, rank-A dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is a machine or a statue, not a person — no human skin and no human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 혈계 기사

- 아트 키: `monster/blood_knight/portrait`
- 대상: A급 undead "혈계 기사" — 폐왕을 섬기던 기사. 제 피를 태워 검을 휘두른다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: blood knight, crimson-stained plate armour, blood flowing like liquid along the blade, red mist at its feet, rank-A dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 폐왕

- 아트 키: `monster/fallen_king/portrait`
- 대상: A급 undead "폐왕" — 제 나라를 게이트째로 잃은 왕. 옥좌에서 내려온 적이 없다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: fallen undead king on his feet, tattered royal mantle over mummified armour, cracked crown, cold authority, rank-A dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 공허의 파수꾼

- 아트 키: `monster/void_warden/portrait`
- 대상: A급 demon "공허의 파수꾼" — 회랑 끝에 서서 들어온 것을 하나씩 지워 간다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: void warden, immense sentinel of layered dark plate, many burning eyes in the gaps, gravity bending around it, rank-A dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 재앙 망령

- 아트 키: `monster/calamity_wraith/portrait`
- 대상: S급 spirit "재앙 망령" — 게이트가 닫히지 않은 채 수십 년을 버틴 자리에서 태어난다.

```
A single square (1:1) image. Close up on the upper half of its mass and whatever core, eyes or mouth it has — it has no head, so do not give it one. Three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: calamity wraith, colossal spectral shroud, hollow screaming face, storm of torn cloth and spirits, rank-S dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 공포의 집정관

- 아트 키: `monster/dread_archon/portrait`
- 대상: S급 demon "공포의 집정관" — 게이트 너머의 질서를 집행한다. 교섭 기록은 없다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: dread archon, supreme demon general in baroque black armour, enormous spread wings, halo of burning sigils, rank-S dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 고룡

- 아트 키: `monster/elder_drake/portrait`
- 대상: S급 dragon "고룡" — 드레이크와 같은 이름을 쓰는 것이 실례인 존재.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: elder dragon, ancient scarred scales, broken horn, vast wings, eyes like furnaces, mountain-scale presence, rank-S dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 게이트의 주인

- 아트 키: `monster/gate_sovereign/portrait`
- 대상: S급 demon "게이트의 주인" — 정점의 게이트 최심부에 앉아 있는 것. 협회의 공식 기록에는 "관측됨"이라는 한 줄만 남아 있다.

```
A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: gate sovereign, the master of the gates, regal demonic figure, a tear in the world as a throne behind it, rank-S dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 종말의 균열체

- 아트 키: `monster/world_ender/portrait`
- 대상: S급 spirit "종말의 균열체" — 재앙 균열 그 자체가 형태를 가진 것. 닫지 못하면 도시가 사라진다.

```
A single square (1:1) image. Close up on the upper half of its mass and whatever core, eyes or mouth it has — it has no head, so do not give it one. Three-quarter view, facing the viewer. Plain dark background, no scenery.

Subject: world ender, incomprehensible rift entity, folding geometry, light bleeding from the seams of reality, rank-S dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

## battler — 3:4 세로, 512x683, 전신, 배경 투명 (PNG) (57장)

### 검사

- 아트 키: `class/blade/battler`
- 대상: 검사 — 마력을 칼날에 싣는 근접 전투 특화 각성자

```
A single tall image, 3:4 portrait orientation. Full body, standing battle-ready pose with the weight on one leg, turned slightly three-quarter. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: young male hunter swordsman, short black hair, black tactical coat over a high collar, mana-wreathed longsword held low, modern-day South Korean gate hunter.

Style: Painterly anime key visual, the quality of a modern Japanese TV anime or light novel adaptation. Soft airbrushed rendering with sharp accent shadows — not flat cel fills, and no heavy black outlines. Large expressive anime eyes with a layered iris and specular highlights, glossy hair, costume with visible straps, buckles and fabric folds.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 마법사

- 아트 키: `class/mage/battler`
- 대상: 마법사 — 원소를 직접 구현하는 고화력 원거리 각성자

```
A single tall image, 3:4 portrait orientation. Full body, standing battle-ready pose with the weight on one leg, turned slightly three-quarter. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: young female elemental mage, long violet hair, hooded technical coat, floating runic sigils around her staff, violet mana glow as the accent light, modern-day South Korean gate hunter.

Style: Painterly anime key visual, the quality of a modern Japanese TV anime or light novel adaptation. Soft airbrushed rendering with sharp accent shadows — not flat cel fills, and no heavy black outlines. Large expressive anime eyes with a layered iris and specular highlights, glossy hair, costume with visible straps, buckles and fabric folds.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 수호자

- 아트 키: `class/guardian/battler`
- 대상: 수호자 — 파티의 벽. 피해를 받아내고 버티는 각성자

```
A single tall image, 3:4 portrait orientation. Full body, standing battle-ready pose with the weight on one leg, turned slightly three-quarter. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: broad-shouldered shield bearer in heavy plate, tower shield planted on the ground, calm determined face, pale steel and amber lamplight as the accent, modern-day South Korean gate hunter.

Style: Painterly anime key visual, the quality of a modern Japanese TV anime or light novel adaptation. Soft airbrushed rendering with sharp accent shadows — not flat cel fills, and no heavy black outlines. Large expressive anime eyes with a layered iris and specular highlights, glossy hair, costume with visible straps, buckles and fabric folds.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 암살자

- 아트 키: `class/assassin/battler`
- 대상: 암살자 — 한 번에 끝내는 치명타 특화 각성자

```
A single tall image, 3:4 portrait orientation. Full body, standing battle-ready pose with the weight on one leg, turned slightly three-quarter. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: lean hooded knife fighter, dark purple bodysuit, low crouch, shadow clinging to twin daggers, cold magenta edge light as the accent, modern-day South Korean gate hunter.

Style: Painterly anime key visual, the quality of a modern Japanese TV anime or light novel adaptation. Soft airbrushed rendering with sharp accent shadows — not flat cel fills, and no heavy black outlines. Large expressive anime eyes with a layered iris and specular highlights, glossy hair, costume with visible straps, buckles and fabric folds.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 치유사

- 아트 키: `class/healer/battler`
- 대상: 치유사 — 파티를 살려내는 희귀 지원 각성자

```
A single tall image, 3:4 portrait orientation. Full body, standing battle-ready pose with the weight on one leg, turned slightly three-quarter. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: gentle female support caster, long golden hair, white and gold robe, warm light gathering in cupped hands, warm gold glow as the accent against the dark, modern-day South Korean gate hunter.

Style: Painterly anime key visual, the quality of a modern Japanese TV anime or light novel adaptation. Soft airbrushed rendering with sharp accent shadows — not flat cel fills, and no heavy black outlines. Large expressive anime eyes with a layered iris and specular highlights, glossy hair, costume with visible straps, buckles and fabric folds.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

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

### 마랑

- 아트 키: `monster/dire_wolf/battler`
- 대상: D급 beast "마랑" — 마력에 물든 늑대. 무리 사냥에 능하다.

```
A single tall image, 3:4 portrait orientation. Full body on all fours, seen from a three-quarter side angle, head lowered and about to lunge. It walks on four legs — do not stand it upright. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: enormous dire wolf, thick black fur with frost on its ruff, lowered head, glowing pale eyes, snarling, rank-D dungeon monster.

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

### 해골 사제

- 아트 키: `monster/bone_priest/battler`
- 대상: D급 undead "해골 사제" — 죽은 뒤에도 기도를 멈추지 않는 언데드. 동료를 치유한다.

```
A single tall image, 3:4 portrait orientation. Full body, standing battle-ready with the weight on one leg, turned slightly three-quarter. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: skeletal undead priest in rotted vestments, exposed skull, floating censer, cold blue soul flame, rank-D dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 부패 기사

- 아트 키: `monster/rot_knight/battler`
- 대상: D급 undead "부패 기사" — 썩어가는 갑옷 속에서 아직도 명령을 기다리는 기사.

```
A single tall image, 3:4 portrait orientation. Full body, standing battle-ready with the weight on one leg, turned slightly three-quarter. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: decayed undead knight in rusted pitted plate, visor half torn away, notched greatsword, rot seeping from the joints, rank-D dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 리자드맨

- 아트 키: `monster/lizardman/battler`
- 대상: D급 humanoid "리자드맨" — 창을 쓰는 아인종. 무리 전술에 능하다.

```
A single tall image, 3:4 portrait orientation. Full body, standing battle-ready with the weight on one leg, turned slightly three-quarter. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: muscular lizardman warrior, emerald scales, crested head, bone-and-hide armour, spear and buckler, rank-D dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 하피

- 아트 키: `monster/harpy/battler`
- 대상: D급 beast "하피" — 절벽 위에서 급강하해 낚아채 간다. 매우 빠르다.

```
A single tall image, 3:4 portrait orientation. Full body with the wings spread, seen three-quarter from slightly below so it looms over the viewer. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: harpy with a woman’s torso and great feathered wings for arms, taloned feet, wind-torn plumage, shrieking, rank-D dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 거미 모체

- 아트 키: `monster/spider_matron/battler`
- 대상: D급 insect "거미 모체" — 납골당 천장을 통째로 거미줄로 덮은 어미.

```
A single tall image, 3:4 portrait orientation. Full body, low to the ground on many legs, seen three-quarter from slightly above. It is an invertebrate — do not give it arms or legs like a person. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: bloated spider matron, massive egg-swollen abdomen, pale banded legs, silk sacs hanging behind her, rank-D dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 제분기의 포식자

- 아트 키: `monster/mill_devourer/battler`
- 대상: D급 golem "제분기의 포식자" — 멈춘 제분기 안에서 자란 것. 톱니와 살이 섞여 있다.

```
A single tall image, 3:4 portrait orientation. Full body, standing heavy and planted with both feet on the ground, turned slightly three-quarter. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: animated mill machinery turned devourer, grinding millstone maw, belts and gears, flour dust pouring out, rank-D dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is a machine or a statue, not a person — no human skin and no human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 임프

- 아트 키: `monster/imp/battler`
- 대상: C급 demon "임프" — 하급 악마. 암흑 마법을 난사한다.

```
A single tall image, 3:4 portrait orientation. Full body with the wings spread, seen three-quarter from slightly below so it looms over the viewer. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: small red demon imp, bat wings, barbed tail, wicked grin, flicking a cinder between its claws, rank-C dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 석상 골렘

- 아트 키: `monster/stone_golem/battler`
- 대상: C급 golem "석상 골렘" — 균열에서 깨어난 수호 구조물. 물리 공격이 거의 통하지 않는다.

```
A single tall image, 3:4 portrait orientation. Full body, standing heavy and planted with both feet on the ground, turned slightly three-quarter. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: statue golem of weathered temple stone, moss in its seams, blunt fists, glowing rune in its chest, rank-C dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is a machine or a statue, not a person — no human skin and no human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 주술 마녀

- 아트 키: `monster/hex_witch/battler`
- 대상: C급 humanoid "주술 마녀" — 저주를 걸어 상대를 약하게 만든 뒤 천천히 죽인다.

```
A single tall image, 3:4 portrait orientation. Full body, standing battle-ready with the weight on one leg, turned slightly three-quarter. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: hexing witch in black layered robes, wide brimmed hat, hovering cursed dolls, violet sigils around her hands, rank-C dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 심연 사냥개

- 아트 키: `monster/abyss_hound/battler`
- 대상: C급 beast "심연 사냥개" — 그림자를 밟고 달려드는 사냥개. 한 번 물리면 피가 멎지 않는다.

```
A single tall image, 3:4 portrait orientation. Full body on all fours, seen from a three-quarter side angle, head lowered and about to lunge. It walks on four legs — do not stand it upright. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: abyssal hound, void-black hide, two heads of shadow, purple fire bleeding from its jaws and eyes, rank-C dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 균열의 감시자

- 아트 키: `monster/rift_warden/battler`
- 대상: C급 demon "균열의 감시자" — 균열을 지키는 상위 악마. 전장 전체를 뒤흔든다.

```
A single tall image, 3:4 portrait orientation. Full body, standing battle-ready with the weight on one leg, turned slightly three-quarter. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: rift warden demon, armoured insectile limbs, floating fracture-glass shards, a vertical tear of light behind it, rank-C dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 가고일

- 아트 키: `monster/gargoyle/battler`
- 대상: C급 golem "가고일" — 폐성당 처마에 붙어 있다가 떨어져 내린다. 돌 같지만 날아다닌다.

```
A single tall image, 3:4 portrait orientation. Full body with the wings spread, seen three-quarter from slightly below so it looms over the viewer. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: stone gargoyle, folded granite wings, hooked beak and horns, perched and mid-wake, cracks leaking light, rank-C dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 서리 망령

- 아트 키: `monster/frost_revenant/battler`
- 대상: C급 undead "서리 망령" — 빙결 균열에서 얼어붙은 채 떠도는 망령. 닿으면 체온을 빼앗긴다.

```
A single tall image, 3:4 portrait orientation. Full body, standing battle-ready with the weight on one leg, turned slightly three-quarter. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: frost revenant, ice-crusted corpse in frozen armour, pale blue mist pouring off it, icicle claws, rank-C dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 잿빛 군주

- 아트 키: `monster/ash_sovereign/battler`
- 대상: C급 demon "잿빛 군주" — 용광로 폐구역의 주인. 식지 않은 쇳물을 그대로 두르고 있다.

```
A single tall image, 3:4 portrait orientation. Full body, standing battle-ready with the weight on one leg, turned slightly three-quarter. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: ash sovereign demon, charcoal skin cracked with molten orange, drifting ash, crown of burnt horns, rank-C dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 성가대의 괴물

- 아트 키: `monster/choir_abomination/battler`
- 대상: C급 undead "성가대의 괴물" — 폐성당의 성가대가 하나로 엉겨 붙은 것. 아직도 노래한다.

```
A single tall image, 3:4 portrait orientation. Full body, standing battle-ready with the weight on one leg, turned slightly three-quarter. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: choir abomination, a mass of fused corpses in cathedral robes, too many singing mouths, no eyes, rank-C dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 드레이크

- 아트 키: `monster/drake/battler`
- 대상: B급 dragon "드레이크" — 아직 다 자라지 않은 비룡. 그래도 숨결 한 번이면 소대가 날아간다.

```
A single tall image, 3:4 portrait orientation. Full body with the wings spread, seen three-quarter from slightly below so it looms over the viewer. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: young drake, broad scaled body, short horns, folded membrane wings, smoke curling from its nostrils, rank-B dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 화염 폭군

- 아트 키: `monster/flame_tyrant/battler`
- 대상: B급 dragon "화염 폭군" — 둥지의 주인. 접근하는 모든 것을 재로 만든다.

```
A single tall image, 3:4 portrait orientation. Full body with the wings spread, seen three-quarter from slightly below so it looms over the viewer. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: flame tyrant dragon, magma glowing between black scales, flame roiling in its open jaws, wings spread, rank-B dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 와이번

- 아트 키: `monster/wyvern/battler`
- 대상: B급 dragon "와이번" — 드레이크보다 작지만 더 빠르다. 하늘을 내주면 끝이다.

```
A single tall image, 3:4 portrait orientation. Full body with the wings spread, seen three-quarter from slightly below so it looms over the viewer. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: wyvern, two legs and vast membrane wings, whip tail with a venom barb, hooked wing claws, diving posture, rank-B dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 강철 거신

- 아트 키: `monster/iron_colossus/battler`
- 대상: B급 golem "강철 거신" — 공중 요새를 지키던 병기. 한 발짝에 바닥이 꺼진다.

```
A single tall image, 3:4 portrait orientation. Full body, standing heavy and planted with both feet on the ground, turned slightly three-quarter. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: colossal iron construct, riveted plate body, furnace-glow core, piston limbs, one arm a siege hammer, rank-B dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is a machine or a statue, not a person — no human skin and no human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 폭풍룡

- 아트 키: `monster/storm_wyrm/battler`
- 대상: B급 dragon "폭풍룡" — 공중 요새 잔해 위에 자리잡은 용. 날개를 펴면 구름이 갈라진다.

```
A single tall image, 3:4 portrait orientation. Full body with the wings spread, seen three-quarter from slightly below so it looms over the viewer. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: serpentine storm dragon, long coiling body, lightning arcing along its spines, storm clouds in its wake, rank-B dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 심연의 문지기

- 아트 키: `monster/abyss_gatekeeper/battler`
- 대상: B급 demon "심연의 문지기" — 더 깊은 곳으로 가는 문 앞에 서 있다. 지나가려면 치워야 한다.

```
A single tall image, 3:4 portrait orientation. Full body, standing battle-ready with the weight on one leg, turned slightly three-quarter. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: abyss gatekeeper demon, towering armoured figure with a sealed faceplate, chained greatsword, void seeping from its back, rank-B dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 공허 추적자

- 아트 키: `monster/void_stalker/battler`
- 대상: A급 demon "공허 추적자" — 시야 밖에서만 움직인다. 보였을 때는 이미 거리가 좁혀져 있다.

```
A single tall image, 3:4 portrait orientation. Full body, standing battle-ready with the weight on one leg, turned slightly three-quarter. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: void stalker demon, elongated black figure, no face, arms too long, reality smearing around its edges, rank-A dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 천사의 껍데기

- 아트 키: `monster/seraph_husk/battler`
- 대상: A급 spirit "천사의 껍데기" — 무언가 거대한 것이 빠져나간 자리. 아직 심판만 반복한다.

```
A single tall image, 3:4 portrait orientation. Full body with the wings spread, seen three-quarter from slightly below so it looms over the viewer. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: hollow seraph husk, empty gilded armour held together by light, six ragged wings of feathers and glass, halo cracked, rank-A dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 거신의 파편

- 아트 키: `monster/titan_shard/battler`
- 대상: A급 golem "거신의 파편" — 거신 하나가 부서져 생긴 조각. 조각 하나가 건물만 하다.

```
A single tall image, 3:4 portrait orientation. Full body, standing heavy and planted with both feet on the ground, turned slightly three-quarter. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: fragment of a fallen titan, enormous broken stone limb reassembled by glowing mana, runes along the fracture lines, rank-A dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is a machine or a statue, not a person — no human skin and no human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 혈계 기사

- 아트 키: `monster/blood_knight/battler`
- 대상: A급 undead "혈계 기사" — 폐왕을 섬기던 기사. 제 피를 태워 검을 휘두른다.

```
A single tall image, 3:4 portrait orientation. Full body, standing battle-ready with the weight on one leg, turned slightly three-quarter. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: blood knight, crimson-stained plate armour, blood flowing like liquid along the blade, red mist at its feet, rank-A dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 폐왕

- 아트 키: `monster/fallen_king/battler`
- 대상: A급 undead "폐왕" — 제 나라를 게이트째로 잃은 왕. 옥좌에서 내려온 적이 없다.

```
A single tall image, 3:4 portrait orientation. Full body, standing battle-ready with the weight on one leg, turned slightly three-quarter. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: fallen undead king on his feet, tattered royal mantle over mummified armour, cracked crown, cold authority, rank-A dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 공허의 파수꾼

- 아트 키: `monster/void_warden/battler`
- 대상: A급 demon "공허의 파수꾼" — 회랑 끝에 서서 들어온 것을 하나씩 지워 간다.

```
A single tall image, 3:4 portrait orientation. Full body, standing battle-ready with the weight on one leg, turned slightly three-quarter. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: void warden, immense sentinel of layered dark plate, many burning eyes in the gaps, gravity bending around it, rank-A dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 재앙 망령

- 아트 키: `monster/calamity_wraith/battler`
- 대상: S급 spirit "재앙 망령" — 게이트가 닫히지 않은 채 수십 년을 버틴 자리에서 태어난다.

```
A single tall image, 3:4 portrait orientation. Full body, hovering or settled in place. It has no legs and no skeleton — do not invent any. Three-quarter view. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: calamity wraith, colossal spectral shroud, hollow screaming face, storm of torn cloth and spirits, rank-S dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 공포의 집정관

- 아트 키: `monster/dread_archon/battler`
- 대상: S급 demon "공포의 집정관" — 게이트 너머의 질서를 집행한다. 교섭 기록은 없다.

```
A single tall image, 3:4 portrait orientation. Full body with the wings spread, seen three-quarter from slightly below so it looms over the viewer. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: dread archon, supreme demon general in baroque black armour, enormous spread wings, halo of burning sigils, rank-S dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 고룡

- 아트 키: `monster/elder_drake/battler`
- 대상: S급 dragon "고룡" — 드레이크와 같은 이름을 쓰는 것이 실례인 존재.

```
A single tall image, 3:4 portrait orientation. Full body with the wings spread, seen three-quarter from slightly below so it looms over the viewer. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: elder dragon, ancient scarred scales, broken horn, vast wings, eyes like furnaces, mountain-scale presence, rank-S dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 게이트의 주인

- 아트 키: `monster/gate_sovereign/battler`
- 대상: S급 demon "게이트의 주인" — 정점의 게이트 최심부에 앉아 있는 것. 협회의 공식 기록에는 "관측됨"이라는 한 줄만 남아 있다.

```
A single tall image, 3:4 portrait orientation. Full body, standing battle-ready with the weight on one leg, turned slightly three-quarter. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: gate sovereign, the master of the gates, regal demonic figure, a tear in the world as a throne behind it, rank-S dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. It is humanoid in shape, but it must not read as a human being — keep the face monstrous.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

### 종말의 균열체

- 아트 키: `monster/world_ender/battler`
- 대상: S급 spirit "종말의 균열체" — 재앙 균열 그 자체가 형태를 가진 것. 닫지 못하면 도시가 사라진다.

```
A single tall image, 3:4 portrait orientation. Full body, hovering or settled in place. It has no legs and no skeleton — do not invent any. Three-quarter view. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.

Subject: world ender, incomprehensible rift entity, folding geometry, light bleeding from the seams of reality, rank-S dungeon monster.

Style: Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth. Do not give it a human face.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

## scene — 16:9 가로, 1024x576, 배경 일러스트 (26장)

### 뒷골목 소형 게이트

- 아트 키: `gate/alley/scene`
- 대상: F급 게이트 "뒷골목 소형 게이트" — 상가 뒤편에 열린 손바닥만 한 게이트. 협회가 신규 헌터에게 가장 먼저 배정하는 현장이다. 죽는 사람도 가끔 나온다.

```
A single wide image, 16:9 landscape. A location only — absolutely no people, no characters and no figures of any kind. Eye-level camera, wide establishing shot.

Subject: a narrow commercial back alley behind shuttered shops, air-conditioner units and stacked crates, a small shimmering rift between the walls, rank-F gate interior, deep violet darkness, creeping shadow, low key lighting.

Style: Painterly anime background art, the quality of a modern Japanese TV anime. Clear foreground, midground and far layers. Volumetric light shafts, atmospheric haze, airborne dust. Tell the story of the place through props, debris and wear.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers. Above all, no people — not even a distant silhouette.
```

### 근린공원 균열

- 아트 키: `gate/park/scene`
- 대상: F급 게이트 "근린공원 균열" — 놀이터 모래밭 한가운데가 갈라졌다. 깊이는 얕지만 주택가와 붙어 있어 우선 순위가 높다.

```
A single wide image, 16:9 landscape. A location only — absolutely no people, no characters and no figures of any kind. Eye-level camera, wide establishing shot.

Subject: a neighbourhood playground at dusk, swings and a sandpit split open by a glowing crack in the ground, apartment blocks behind the treeline, rank-F gate interior, warm green and ochre light, moss and soil.

Style: Painterly anime background art, the quality of a modern Japanese TV anime. Clear foreground, midground and far layers. Volumetric light shafts, atmospheric haze, airborne dust. Tell the story of the place through props, debris and wear.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers. Above all, no people — not even a distant silhouette.
```

### 폐자재 창고

- 아트 키: `gate/depot/scene`
- 대상: F급 게이트 "폐자재 창고" — 철거를 앞둔 창고 안쪽에 생긴 게이트. 버려진 기계에 마력이 깃들어 제멋대로 움직인다.

```
A single wide image, 16:9 landscape. A location only — absolutely no people, no characters and no figures of any kind. Eye-level camera, wide establishing shot.

Subject: the interior of a condemned materials warehouse, stacked pallets and dead machinery, a rift glowing between the shelving, rank-F gate interior, warm green and ochre light, moss and soil.

Style: Painterly anime background art, the quality of a modern Japanese TV anime. Clear foreground, midground and far layers. Volumetric light shafts, atmospheric haze, airborne dust. Tell the story of the place through props, debris and wear.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers. Above all, no people — not even a distant silhouette.
```

### 수로 하단

- 아트 키: `gate/canal/scene`
- 대상: F급 게이트 "수로 하단" — 빗물 수로 아래쪽. 물이 고인 자리마다 점액이 자라고 있다. 냄새가 지독해 지원자가 잘 붙지 않는다.

```
A single wide image, 16:9 landscape. A location only — absolutely no people, no characters and no figures of any kind. Eye-level camera, wide establishing shot.

Subject: the lower level of a storm drain canal, standing water and slime on the concrete, pale light from a grate overhead, rank-F gate interior, cold blue light, frost and freezing mist.

Style: Painterly anime background art, the quality of a modern Japanese TV anime. Clear foreground, midground and far layers. Volumetric light shafts, atmospheric haze, airborne dust. Tell the story of the place through props, debris and wear.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers. Above all, no people — not even a distant silhouette.
```

### 폐교 운동장

- 아트 키: `gate/schoolyard/scene`
- 대상: F급 게이트 "폐교 운동장" — 문 닫은 초등학교 운동장 한복판. 들개 무리가 자리를 잡았고, 그중 하나가 눈에 띄게 커졌다.

```
A single wide image, 16:9 landscape. A location only — absolutely no people, no characters and no figures of any kind. Eye-level camera, wide establishing shot.

Subject: the dirt field of an abandoned elementary school, rusted goalposts and a faded running track, a rift above the centre circle, rank-F gate interior, deep violet darkness, creeping shadow, low key lighting.

Style: Painterly anime background art, the quality of a modern Japanese TV anime. Clear foreground, midground and far layers. Volumetric light shafts, atmospheric haze, airborne dust. Tell the story of the place through props, debris and wear.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers. Above all, no people — not even a distant silhouette.
```

### 훈련용 게이트 · 수림

- 아트 키: `gate/training/scene`
- 대상: E급 게이트 "훈련용 게이트 · 수림" — 협회가 신입 헌터 평가용으로 유지하는 저위험 게이트. 고블린 몇 마리가 전부지만, 첫 실전이라는 사실은 변하지 않는다.

```
A single wide image, 16:9 landscape. A location only — absolutely no people, no characters and no figures of any kind. Eye-level camera, wide establishing shot.

Subject: a managed low-risk training gate in light woodland, association marker posts and tape between the trees, a calm stable rift, rank-E gate interior, warm green and ochre light, moss and soil.

Style: Painterly anime background art, the quality of a modern Japanese TV anime. Clear foreground, midground and far layers. Volumetric light shafts, atmospheric haze, airborne dust. Tell the story of the place through props, debris and wear.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers. Above all, no people — not even a distant silhouette.
```

### 폐채석장

- 아트 키: `gate/quarry/scene`
- 대상: E급 게이트 "폐채석장" — 채굴이 끝난 뒤 방치된 채석장. 코볼트가 굴을 파고 들어앉았다. 좁은 길목마다 조잡한 함정이 깔려 있다.

```
A single wide image, 16:9 landscape. A location only — absolutely no people, no characters and no figures of any kind. Eye-level camera, wide establishing shot.

Subject: an abandoned stone quarry, terraced rock faces and spoil heaps, crude tunnel mouths dug into the walls, rank-E gate interior, warm green and ochre light, moss and soil.

Style: Painterly anime background art, the quality of a modern Japanese TV anime. Clear foreground, midground and far layers. Volumetric light shafts, atmospheric haze, airborne dust. Tell the story of the place through props, debris and wear.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers. Above all, no people — not even a distant silhouette.
```

### 무너진 사당

- 아트 키: `gate/shrine/scene`
- 대상: E급 게이트 "무너진 사당" — 산길 중턱의 오래된 사당 자리. 묘지 나방이 들끓고, 밤이면 등불 없이는 한 걸음도 못 뗀다.

```
A single wide image, 16:9 landscape. A location only — absolutely no people, no characters and no figures of any kind. Eye-level camera, wide establishing shot.

Subject: a collapsed mountain shrine, toppled stone lanterns and a rotted wooden gate, moths in the lantern light, rank-E gate interior, pale gold light, drifting motes, cathedral radiance.

Style: Painterly anime background art, the quality of a modern Japanese TV anime. Clear foreground, midground and far layers. Volumetric light shafts, atmospheric haze, airborne dust. Tell the story of the place through props, debris and wear.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers. Above all, no people — not even a distant silhouette.
```

### 안개 습지

- 아트 키: `gate/marsh/scene`
- 대상: E급 게이트 "안개 습지" — 한 치 앞이 안 보이는 습지. 발밑에서 손이 올라온다는 보고가 반복적으로 접수됐고, 전부 사실이었다.

```
A single wide image, 16:9 landscape. A location only — absolutely no people, no characters and no figures of any kind. Eye-level camera, wide establishing shot.

Subject: a fog-blind marsh, black water between reed banks, dead trees, visibility only a few metres, rank-E gate interior, sickly green haze, dripping corrosion, miasma.

Style: Painterly anime background art, the quality of a modern Japanese TV anime. Clear foreground, midground and far layers. Volumetric light shafts, atmospheric haze, airborne dust. Tell the story of the place through props, debris and wear.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers. Above all, no people — not even a distant silhouette.
```

### 폐지하철 터널

- 아트 키: `gate/tunnel/scene`
- 대상: E급 게이트 "폐지하철 터널" — 운행이 끊긴 구간에서 열린 게이트. 어둠 속에서 뭔가가 선로를 따라 움직인다. 조명을 켜면 멈춘다.

```
A single wide image, 16:9 landscape. A location only — absolutely no people, no characters and no figures of any kind. Eye-level camera, wide establishing shot.

Subject: a decommissioned subway tunnel, dead rails and hanging cables, the tunnel mouth swallowed by darkness, rank-E gate interior, storm light, arcing electricity, charged air.

Style: Painterly anime background art, the quality of a modern Japanese TV anime. Clear foreground, midground and far layers. Volumetric light shafts, atmospheric haze, airborne dust. Tell the story of the place through props, debris and wear.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers. Above all, no people — not even a distant silhouette.
```

### 구 도심 하수도

- 아트 키: `gate/sewer/scene`
- 대상: D급 게이트 "구 도심 하수도" — 도심 지하에서 열린 게이트. 산성 점액과 썩은 냄새가 가득하다. 민간 피해가 우려되어 협회가 상시 공략 대상으로 지정했다.

```
A single wide image, 16:9 landscape. A location only — absolutely no people, no characters and no figures of any kind. Eye-level camera, wide establishing shot.

Subject: the old city sewer mains, vaulted brick tunnels, acidic green sludge on the channel floor, rank-D gate interior, sickly green haze, dripping corrosion, miasma.

Style: Painterly anime background art, the quality of a modern Japanese TV anime. Clear foreground, midground and far layers. Volumetric light shafts, atmospheric haze, airborne dust. Tell the story of the place through props, debris and wear.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers. Above all, no people — not even a distant silhouette.
```

### 봉인된 수림지대

- 아트 키: `gate/forest/scene`
- 대상: D급 게이트 "봉인된 수림지대" — 교외 산지에 자리잡은 중형 게이트. 마랑 무리가 영역을 넓히고 있어 주변 마을 소개령이 내려졌다.

```
A single wide image, 16:9 landscape. A location only — absolutely no people, no characters and no figures of any kind. Eye-level camera, wide establishing shot.

Subject: a sealed forest basin, enormous old-growth trunks and warded rope, territory markers torn down, rank-D gate interior, warm green and ochre light, moss and soil.

Style: Painterly anime background art, the quality of a modern Japanese TV anime. Clear foreground, midground and far layers. Volumetric light shafts, atmospheric haze, airborne dust. Tell the story of the place through props, debris and wear.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers. Above all, no people — not even a distant silhouette.
```

### 지하 납골당

- 아트 키: `gate/catacomb/scene`
- 대상: D급 게이트 "지하 납골당" — 재개발 터파기 중 드러난 납골당. 거미줄이 천장을 통째로 덮고 있고, 그 위에서 뭔가가 내려다본다.

```
A single wide image, 16:9 landscape. A location only — absolutely no people, no characters and no figures of any kind. Eye-level camera, wide establishing shot.

Subject: an underground ossuary exposed by excavation, stacked bone niches, the whole ceiling sheeted in webbing, rank-D gate interior, deep violet darkness, creeping shadow, low key lighting.

Style: Painterly anime background art, the quality of a modern Japanese TV anime. Clear foreground, midground and far layers. Volumetric light shafts, atmospheric haze, airborne dust. Tell the story of the place through props, debris and wear.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers. Above all, no people — not even a distant silhouette.
```

### 바람의 절벽

- 아트 키: `gate/cliff/scene`
- 대상: D급 게이트 "바람의 절벽" — 해안 절벽에 걸린 게이트. 하피 무리가 상승 기류를 타고 내려다보다 급강하한다. 추락 사고가 가장 많은 현장이다.

```
A single wide image, 16:9 landscape. A location only — absolutely no people, no characters and no figures of any kind. Eye-level camera, wide establishing shot.

Subject: a sea cliff gate, wind-torn rock face above crashing surf, updrafts and wheeling feathers, rank-D gate interior, storm light, arcing electricity, charged air.

Style: Painterly anime background art, the quality of a modern Japanese TV anime. Clear foreground, midground and far layers. Volumetric light shafts, atmospheric haze, airborne dust. Tell the story of the place through props, debris and wear.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers. Above all, no people — not even a distant silhouette.
```

### 버려진 제분소

- 아트 키: `gate/mill/scene`
- 대상: D급 게이트 "버려진 제분소" — 30년 전 멈춘 제분소. 설비가 전부 돌아가고 있다는 신고가 들어왔고, 전력은 들어오지 않은 상태였다.

```
A single wide image, 16:9 landscape. A location only — absolutely no people, no characters and no figures of any kind. Eye-level camera, wide establishing shot.

Subject: a flour mill abandoned for thirty years, every belt and millstone running with no power, flour dust in the light, rank-D gate interior, warm green and ochre light, moss and soil.

Style: Painterly anime background art, the quality of a modern Japanese TV anime. Clear foreground, midground and far layers. Volumetric light shafts, atmospheric haze, airborne dust. Tell the story of the place through props, debris and wear.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers. Above all, no people — not even a distant silhouette.
```

### 균열 지대 · 제3공업구

- 아트 키: `gate/rift/scene`
- 대상: C급 게이트 "균열 지대 · 제3공업구" — 폐쇄된 공업단지 한복판에 생긴 C급 균열. 악마형 마수가 확인되어 단독 공략은 권장되지 않는다. 그럼에도 보상은 압도적이다.

```
A single wide image, 16:9 landscape. A location only — absolutely no people, no characters and no figures of any kind. Eye-level camera, wide establishing shot.

Subject: a sealed third-district industrial estate, cracked tarmac between dead factories, a large unstable rift overhead, rank-C gate interior, storm light, arcing electricity, charged air.

Style: Painterly anime background art, the quality of a modern Japanese TV anime. Clear foreground, midground and far layers. Volumetric light shafts, atmospheric haze, airborne dust. Tell the story of the place through props, debris and wear.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers. Above all, no people — not even a distant silhouette.
```

### 용광로 폐구역

- 아트 키: `gate/foundry/scene`
- 대상: C급 게이트 "용광로 폐구역" — 제철소 폐구역에 열린 C급 게이트. 내부 온도가 측정 한계를 넘어 장비가 먼저 녹는다. 화염 저항 장비는 선택이 아니다.

```
A single wide image, 16:9 landscape. A location only — absolutely no people, no characters and no figures of any kind. Eye-level camera, wide establishing shot.

Subject: a decommissioned blast furnace hall, molten glow from the crucible, heat warping the gantries, rank-C gate interior, ember light, heat shimmer, drifting cinders.

Style: Painterly anime background art, the quality of a modern Japanese TV anime. Clear foreground, midground and far layers. Volumetric light shafts, atmospheric haze, airborne dust. Tell the story of the place through props, debris and wear.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers. Above all, no people — not even a distant silhouette.
```

### 폐성당

- 아트 키: `gate/cathedral/scene`
- 대상: C급 게이트 "폐성당" — 한밤중에 종이 울려 발견된 게이트. 안에서는 아직도 성가가 들리고, 노래하는 것들은 사람 모양이 아니다.

```
A single wide image, 16:9 landscape. A location only — absolutely no people, no characters and no figures of any kind. Eye-level camera, wide establishing shot.

Subject: the nave of a derelict cathedral at night, broken rose window, candles still burning, choir stalls, rank-C gate interior, pale gold light, drifting motes, cathedral radiance.

Style: Painterly anime background art, the quality of a modern Japanese TV anime. Clear foreground, midground and far layers. Volumetric light shafts, atmospheric haze, airborne dust. Tell the story of the place through props, debris and wear.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers. Above all, no people — not even a distant silhouette.
```

### 빙결 균열

- 아트 키: `gate/glacier/scene`
- 대상: C급 게이트 "빙결 균열" — 한여름에 도로가 얼어붙어 발견됐다. 내부는 영하 60도로 유지되며, 얼어 죽은 선행 공략조가 그대로 서 있다.

```
A single wide image, 16:9 landscape. A location only — absolutely no people, no characters and no figures of any kind. Eye-level camera, wide establishing shot.

Subject: a frozen rift interior at minus sixty, blue ice walls and frozen figures still standing where they died, rank-C gate interior, cold blue light, frost and freezing mist.

Style: Painterly anime background art, the quality of a modern Japanese TV anime. Clear foreground, midground and far layers. Volumetric light shafts, atmospheric haze, airborne dust. Tell the story of the place through props, debris and wear.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers. Above all, no people — not even a distant silhouette.
```

### 용의 둥지

- 아트 키: `gate/nest/scene`
- 대상: B급 게이트 "용의 둥지" — 국내에서 확인된 가장 깊은 B급 게이트. 비룡이 서식하며, 내부에서 확인된 열원은 기존 측정 장비의 한계를 넘었다.

```
A single wide image, 16:9 landscape. A location only — absolutely no people, no characters and no figures of any kind. Eye-level camera, wide establishing shot.

Subject: a deep dragon nest cavern, enormous claw-scored stone, cracked eggshells, magma veins in the floor, rank-B gate interior, ember light, heat shimmer, drifting cinders.

Style: Painterly anime background art, the quality of a modern Japanese TV anime. Clear foreground, midground and far layers. Volumetric light shafts, atmospheric haze, airborne dust. Tell the story of the place through props, debris and wear.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers. Above all, no people — not even a distant silhouette.
```

### 공중 요새 잔해

- 아트 키: `gate/citadel/scene`
- 대상: B급 게이트 "공중 요새 잔해" — 상공 300미터에 떠 있는 구조물. 어디서 왔는지는 아무도 모른다. 진입은 헬기로 하고, 퇴각 수단은 각자 마련해야 한다.

```
A single wide image, 16:9 landscape. A location only — absolutely no people, no characters and no figures of any kind. Eye-level camera, wide establishing shot.

Subject: the wreck of a flying fortress three hundred metres up, broken stone battlements adrift in open sky, clouds below, rank-B gate interior, storm light, arcing electricity, charged air.

Style: Painterly anime background art, the quality of a modern Japanese TV anime. Clear foreground, midground and far layers. Volumetric light shafts, atmospheric haze, airborne dust. Tell the story of the place through props, debris and wear.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers. Above all, no people — not even a distant silhouette.
```

### 심연의 입구

- 아트 키: `gate/abyssgate/scene`
- 대상: B급 게이트 "심연의 입구" — B급으로 분류되어 있지만, 측정값은 계속 올라가는 중이다. 이 문 너머부터는 A급 인가 없이 들어갈 수 없다.

```
A single wide image, 16:9 landscape. A location only — absolutely no people, no characters and no figures of any kind. Eye-level camera, wide establishing shot.

Subject: the mouth of the abyss, an immense doorway of black stone, the measured readings still climbing, nothing visible beyond, rank-B gate interior, deep violet darkness, creeping shadow, low key lighting.

Style: Painterly anime background art, the quality of a modern Japanese TV anime. Clear foreground, midground and far layers. Volumetric light shafts, atmospheric haze, airborne dust. Tell the story of the place through props, debris and wear.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers. Above all, no people — not even a distant silhouette.
```

### 폐왕의 옥좌

- 아트 키: `gate/throne/scene`
- 대상: A급 게이트 "폐왕의 옥좌" — 게이트 안에 나라 하나가 통째로 들어 있다. 이미 멸망한 나라이고, 왕은 아직 옥좌에 앉아 있다.

```
A single wide image, 16:9 landscape. A location only — absolutely no people, no characters and no figures of any kind. Eye-level camera, wide establishing shot.

Subject: the throne hall of a dead kingdom inside the gate, vast ruined court, a crowned figure still seated at the far end, rank-A gate interior, deep violet darkness, creeping shadow, low key lighting.

Style: Painterly anime background art, the quality of a modern Japanese TV anime. Clear foreground, midground and far layers. Volumetric light shafts, atmospheric haze, airborne dust. Tell the story of the place through props, debris and wear.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers. Above all, no people — not even a distant silhouette.
```

### 공허의 회랑

- 아트 키: `gate/void/scene`
- 대상: A급 게이트 "공허의 회랑" — 들어간 사람의 기록이 남지 않는 게이트. 돌아온 헌터들은 안에서 보낸 시간을 전부 다르게 기억한다.

```
A single wide image, 16:9 landscape. A location only — absolutely no people, no characters and no figures of any kind. Eye-level camera, wide establishing shot.

Subject: a corridor of the void, floating fragments of architecture, no floor and no horizon, time reading differently at each step, rank-A gate interior, deep violet darkness, creeping shadow, low key lighting.

Style: Painterly anime background art, the quality of a modern Japanese TV anime. Clear foreground, midground and far layers. Volumetric light shafts, atmospheric haze, airborne dust. Tell the story of the place through props, debris and wear.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers. Above all, no people — not even a distant silhouette.
```

### 정점의 게이트

- 아트 키: `gate/apex/scene`
- 대상: S급 게이트 "정점의 게이트" — 국내에서 확인된 유일한 S급. 입구 반경 2km가 통제 구역이며, 공략 허가는 아직 누구에게도 내려지지 않았다.

```
A single wide image, 16:9 landscape. A location only — absolutely no people, no characters and no figures of any kind. Eye-level camera, wide establishing shot.

Subject: the apex gate, a colossal rift standing over a two-kilometre exclusion zone, unapproved and untouched, rank-S gate interior, pale gold light, drifting motes, cathedral radiance.

Style: Painterly anime background art, the quality of a modern Japanese TV anime. Clear foreground, midground and far layers. Volumetric light shafts, atmospheric haze, airborne dust. Tell the story of the place through props, debris and wear.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers. Above all, no people — not even a distant silhouette.
```

### 재앙 균열

- 아트 키: `gate/calamity/scene`
- 대상: S급 게이트 "재앙 균열" — 닫히지 않는 균열. 넓어지는 속도가 측정될 정도로 빠르다. 여기서 실패하면 다음 기회는 없다는 뜻이다.

```
A single wide image, 16:9 landscape. A location only — absolutely no people, no characters and no figures of any kind. Eye-level camera, wide establishing shot.

Subject: a calamity rift that will not close, the tear visibly widening, the landscape pulling into it, rank-S gate interior, ember light, heat shimmer, drifting cinders.

Style: Painterly anime background art, the quality of a modern Japanese TV anime. Clear foreground, midground and far layers. Volumetric light shafts, atmospheric haze, airborne dust. Tell the story of the place through props, debris and wear.

Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers. Above all, no people — not even a distant silhouette.
```

