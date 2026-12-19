# 아트 프롬프트집 — 제미나이용

`npx tsx scripts/art-report.ts --gemini` 이 만든 파일이다. 직접 고치지 말 것.

`ART-PROMPTS-GPT.md` 와 대상은 같고, **제미나이(Nano Banana)에 맞게** 다시 썼다.
구글 문서가 권하는 방식이 GPT 와 세 가지 다르다.

- 태그 나열 대신 **서술형 문단**. 흩어진 단어보다 이어 쓴 쪽이 낫다고 못박아 두었다.
- 금지어 목록 대신 **원하는 것**을 적는다. "글자 금지"가 아니라 "화면에 든 건 그림뿐"으로 쓴다.
- 화면비를 말로 받는다. 첫 문장에 들어 있다.

**투명 배경은 요구하지 않았다.** 알파를 직접 내주는 건 API 의 `background: TRANSPARENT` 뿐이고,
채팅창에는 그 값을 넣을 자리가 없다. 그래서 입상은 **순검정 단색** 배경을 달라고 한다.
받은 뒤 `rembg` 로 벗겨 내면 된다 — 단색이 체커무늬보다 훨씬 깨끗하게 떨어진다.
자세한 건 `docs/ART.md` 의 "입상(battler)은 배경이 없어야 한다" 절에 있다.

받은 그림은 이름을 바꿀 필요 없다. 자리만 지정하면 된다.

```bash
npx tsx scripts/import-art.ts --file <받은 그림> --key <아트 키>
```

## portrait — 1:1 정사각, 512x512, 상반신 (57장)

### 검사

- 아트 키: `class/blade/portrait`
- 대상: 검사 — 마력을 칼날에 싣는 근접 전투 특화 각성자

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a young male hunter swordsman — short black hair, black tactical coat over a high collar, mana-wreathed longsword held low, modern-day South Korean gate hunter.

Render it as a painterly anime key visual, at the quality of a modern Japanese TV anime or a light novel illustration. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. Give it large expressive anime eyes with a layered iris and a specular highlight, glossy hair, and a costume with visible straps, buckles and fabric folds. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 마법사

- 아트 키: `class/mage/portrait`
- 대상: 마법사 — 원소를 직접 구현하는 고화력 원거리 각성자

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a young female elemental mage — long violet hair, hooded technical coat, floating runic sigils around her staff, violet mana glow as the accent light, modern-day South Korean gate hunter.

Render it as a painterly anime key visual, at the quality of a modern Japanese TV anime or a light novel illustration. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. Give it large expressive anime eyes with a layered iris and a specular highlight, glossy hair, and a costume with visible straps, buckles and fabric folds. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 수호자

- 아트 키: `class/guardian/portrait`
- 대상: 수호자 — 파티의 벽. 피해를 받아내고 버티는 각성자

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a broad-shouldered shield bearer in heavy plate — tower shield planted on the ground, calm determined face, pale steel and amber lamplight as the accent, modern-day South Korean gate hunter.

Render it as a painterly anime key visual, at the quality of a modern Japanese TV anime or a light novel illustration. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. Give it large expressive anime eyes with a layered iris and a specular highlight, glossy hair, and a costume with visible straps, buckles and fabric folds. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 암살자

- 아트 키: `class/assassin/portrait`
- 대상: 암살자 — 한 번에 끝내는 치명타 특화 각성자

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a lean hooded knife fighter — dark purple bodysuit, low crouch, shadow clinging to twin daggers, cold magenta edge light as the accent, modern-day South Korean gate hunter.

Render it as a painterly anime key visual, at the quality of a modern Japanese TV anime or a light novel illustration. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. Give it large expressive anime eyes with a layered iris and a specular highlight, glossy hair, and a costume with visible straps, buckles and fabric folds. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 치유사

- 아트 키: `class/healer/portrait`
- 대상: 치유사 — 파티를 살려내는 희귀 지원 각성자

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a gentle female support caster — long golden hair, white and gold robe, warm light gathering in cupped hands, warm gold glow as the accent against the dark, modern-day South Korean gate hunter.

Render it as a painterly anime key visual, at the quality of a modern Japanese TV anime or a light novel illustration. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. Give it large expressive anime eyes with a layered iris and a specular highlight, glossy hair, and a costume with visible straps, buckles and fabric folds. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 점액 덩어리

- 아트 키: `monster/slime_blob/portrait`
- 대상: F급 spirit "점액 덩어리" — 게이트 입구에 흔히 고여 있는 마력 점액. 느리고 약하다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a translucent gelatinous slime blob — jiggling dome body, swallowed debris floating inside, two simple glowing eye dots. It is a rank-F dungeon monster. Frame it close, on the upper half of its mass and on whatever core, eyes or mouth surface there, turned three-quarter toward the viewer. The mass is all there is of it, so the crop sits where the body is thickest. Whatever features it has — eyes, a mouth, a core — form out of the mass itself, the way a shape surfaces in water.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 들개

- 아트 키: `monster/stray_hound/portrait`
- 대상: F급 beast "들개" — 게이트 마력에 닿아 사나워진 길거리 개. 빠르지만 약하다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a mangy feral stray dog — matted grey fur, ribs showing, bared yellow teeth, faint mana glow in its eyes. It is a rank-F dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its head and face are an animal’s throughout.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 이끼 벌레

- 아트 키: `monster/moss_crawler/portrait`
- 대상: F급 insect "이끼 벌레" — 습한 곳에 붙어 사는 벌레. 물리면 따갑다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a fat moss-covered grub the size of a dog — damp green carapace, mandibles, segmented body. It is a rank-F dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its head is an insect’s, built of plates and mandibles.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 먼지 정령

- 아트 키: `monster/dust_wisp/portrait`
- 대상: F급 spirit "먼지 정령" — 마력이 먼지에 엉겨 생긴 작은 정령. 성가신 마법을 쓴다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a small floating dust spirit — swirling grey motes around a dim core, trailing wisps. It is a rank-F dungeon monster. Frame it close, on the upper half of its mass and on whatever core, eyes or mouth surface there, turned three-quarter toward the viewer. The mass is all there is of it, so the crop sits where the body is thickest. Whatever features it has — eyes, a mouth, a core — form out of the mass itself, the way a shape surfaces in water.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 고철 인형

- 아트 키: `monster/scrap_puppet/portrait`
- 대상: F급 golem "고철 인형" — 버려진 기계에 마력이 깃든 것. 단단하지만 굼뜨다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a crude puppet assembled from scrap metal and junk — mismatched limbs, single flickering lamp eye. It is a rank-F dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. It is carved or forged all the way through: stone, iron and rivets where skin would be, and a face that belongs to an object.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 뒷골목의 왕

- 아트 키: `monster/alley_king/portrait`
- 대상: F급 beast "뒷골목의 왕" — 소형 게이트를 제 영역으로 삼은 비대한 들개. 첫 보스다운 크기다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is an enormous alpha stray dog — twice the size of a normal dog, hulking four-legged beast, scarred muzzle, torn ear, thick matted mane. It is a rank-F dungeon monster. It has no crown and no clothing. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its head and face are an animal’s throughout.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 점액 모체

- 아트 키: `monster/sludge_mother/portrait`
- 대상: F급 spirit "점액 모체" — 작은 점액들이 전부 여기서 갈라져 나왔다. 느리지만 끈질기다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a bloated dark sludge creature — dripping viscous body, smaller slimes budding off its mass. It is a rank-F dungeon monster. Frame it close, on the upper half of its mass and on whatever core, eyes or mouth surface there, turned three-quarter toward the viewer. The mass is all there is of it, so the crop sits where the body is thickest. Whatever features it has — eyes, a mouth, a core — form out of the mass itself, the way a shape surfaces in water.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 고블린

- 아트 키: `monster/goblin/portrait`
- 대상: E급 humanoid "고블린" — 가장 흔한 저급 마수. 혼자서는 약하지만 떼로 몰려다닌다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a small green goblin — pointed ears, loincloth and scavenged leather, rusty cleaver, cunning sneer. It is a rank-E dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 고블린 궁수

- 아트 키: `monster/goblin_archer/portrait`
- 대상: E급 humanoid "고블린 궁수" — 조잡한 활을 쓰는 고블린. 뒤에서 성가시게 군다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a lean green goblin archer — crude shortbow drawn, quiver of bone-tipped arrows, squinting aim. It is a rank-E dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 동굴 쥐

- 아트 키: `monster/cave_rat/portrait`
- 대상: E급 beast "동굴 쥐" — 마력에 오염되어 비대해진 쥐. 출혈을 일으킨다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is an enormous cave rat — wet grey fur, long naked tail, chisel incisors, red eyes. It is a rank-E dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its head and face are an animal’s throughout.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 고블린 두목

- 아트 키: `monster/goblin_chief/portrait`
- 대상: E급 humanoid "고블린 두목" — 무리를 이끄는 덩치 큰 고블린. 부하를 부추겨 몰아붙인다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a hulking goblin chieftain — scarred green skin, bone trophies and stolen pauldron, massive cleaver, roaring. It is a rank-E dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 코볼트

- 아트 키: `monster/kobold/portrait`
- 대상: E급 humanoid "코볼트" — 고블린보다 영리한 소형 마수. 함정을 파 놓고 기다린다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a small reptilian kobold — russet scales, snout and horns, mining pick, hunched posture. It is a rank-E dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 묘지 나방

- 아트 키: `monster/grave_moth/portrait`
- 대상: E급 insect "묘지 나방" — 비늘가루가 눈에 들어가면 한동안 앞이 보이지 않는다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a giant graveyard moth — dusty grey wings with eyespot markings, feathered antennae, fur-covered thorax. It is a rank-E dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its head and face are a beast’s throughout.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 늪의 손

- 아트 키: `monster/bog_hand/portrait`
- 대상: E급 undead "늪의 손" — 습지 바닥에서 솟아오르는 썩은 팔. 발목을 잡는다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a drowned undead arm and torso rising out of black swamp water — waterlogged grey flesh, grasping hand. It is a rank-E dungeon monster. Frame it close, on the head, the shoulders and the reaching hand, turned three-quarter toward the viewer. It is a drowned corpse: waterlogged, rotted flesh, and a face long past anything human.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 코볼트 주술사

- 아트 키: `monster/kobold_shaman/portrait`
- 대상: E급 humanoid "코볼트 주술사" — 무리를 이끄는 주술사. 동료를 일으켜 세운다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a kobold shaman in bone fetishes and hide robe — raised totem staff, sickly green mana flame. It is a rank-E dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 터널의 공포

- 아트 키: `monster/tunnel_horror/portrait`
- 대상: E급 beast "터널의 공포" — 폐지하철 깊은 곳에서 자란 것. 어둠 속에서만 움직인다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is an eyeless subway tunnel predator — pale stretched hide, oversized jaws, long clawed forelimbs. It is a rank-E dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its head and face are an animal’s throughout.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 구울

- 아트 키: `monster/ghoul/portrait`
- 대상: D급 undead "구울" — 게이트 안에서 죽은 자가 일어선 것. 썩은 손톱이 위험하다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a gaunt undead ghoul — grey rotting flesh, distended jaw, elongated grasping fingers, hunched sprint. It is a rank-D dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 하수 슬라임

- 아트 키: `monster/sewer_slime/portrait`
- 대상: D급 spirit "하수 슬라임" — 산성 점액 덩어리. 장비를 녹인다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is an acidic sewer slime — dark green corrosive body, bubbling surface, dissolving metal scraps inside. It is a rank-D dungeon monster. Frame it close, on the upper half of its mass and on whatever core, eyes or mouth surface there, turned three-quarter toward the viewer. The mass is all there is of it, so the crop sits where the body is thickest. Whatever features it has — eyes, a mouth, a core — form out of the mass itself, the way a shape surfaces in water.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 마랑

- 아트 키: `monster/dire_wolf/portrait`
- 대상: D급 beast "마랑" — 마력에 물든 늑대. 무리 사냥에 능하다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is an enormous dire wolf — thick black fur with frost on its ruff, lowered head, glowing pale eyes, snarling. It is a rank-D dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its head and face are an animal’s throughout.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 동굴 거미

- 아트 키: `monster/cave_spider/portrait`
- 대상: D급 insect "동굴 거미" — 거미줄로 발을 묶고 독니로 마무리한다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a giant cave spider — eight segmented legs, dark chitin with pale markings, cluster of black eyes, dripping fangs. It is a rank-D dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its head is an insect’s, built of plates and mandibles.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 해골 사제

- 아트 키: `monster/bone_priest/portrait`
- 대상: D급 undead "해골 사제" — 죽은 뒤에도 기도를 멈추지 않는 언데드. 동료를 치유한다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a skeletal undead priest in rotted vestments — exposed skull, floating censer, cold blue soul flame. It is a rank-D dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 부패 기사

- 아트 키: `monster/rot_knight/portrait`
- 대상: D급 undead "부패 기사" — 썩어가는 갑옷 속에서 아직도 명령을 기다리는 기사.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a decayed undead knight in rusted pitted plate — visor half torn away, notched greatsword, rot seeping from the joints. It is a rank-D dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 리자드맨

- 아트 키: `monster/lizardman/portrait`
- 대상: D급 humanoid "리자드맨" — 창을 쓰는 아인종. 무리 전술에 능하다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a muscular lizardman warrior — emerald scales, crested head, bone-and-hide armour, spear and buckler. It is a rank-D dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 하피

- 아트 키: `monster/harpy/portrait`
- 대상: D급 beast "하피" — 절벽 위에서 급강하해 낚아채 간다. 매우 빠르다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a harpy with a woman’s torso and great feathered wings for arms — taloned feet, wind-torn plumage, shrieking. It is a rank-D dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its head and face are a beast’s throughout.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 거미 모체

- 아트 키: `monster/spider_matron/portrait`
- 대상: D급 insect "거미 모체" — 납골당 천장을 통째로 거미줄로 덮은 어미.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a bloated spider matron — massive egg-swollen abdomen, pale banded legs, silk sacs hanging behind her. It is a rank-D dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its head is an insect’s, built of plates and mandibles.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 제분기의 포식자

- 아트 키: `monster/mill_devourer/portrait`
- 대상: D급 golem "제분기의 포식자" — 멈춘 제분기 안에서 자란 것. 톱니와 살이 섞여 있다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is an animated mill machinery turned devourer — grinding millstone maw, belts and gears, flour dust pouring out. It is a rank-D dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. It is carved or forged all the way through: stone, iron and rivets where skin would be, and a face that belongs to an object.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 임프

- 아트 키: `monster/imp/portrait`
- 대상: C급 demon "임프" — 하급 악마. 암흑 마법을 난사한다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a small red demon imp — bat wings, barbed tail, wicked grin, flicking a cinder between its claws. It is a rank-C dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its head and face are a beast’s throughout.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 석상 골렘

- 아트 키: `monster/stone_golem/portrait`
- 대상: C급 golem "석상 골렘" — 균열에서 깨어난 수호 구조물. 물리 공격이 거의 통하지 않는다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a statue golem of weathered temple stone — moss in its seams, blunt fists, glowing rune in its chest. It is a rank-C dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. It is carved or forged all the way through: stone, iron and rivets where skin would be, and a face that belongs to an object.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 주술 마녀

- 아트 키: `monster/hex_witch/portrait`
- 대상: C급 humanoid "주술 마녀" — 저주를 걸어 상대를 약하게 만든 뒤 천천히 죽인다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a hexing witch in black layered robes — wide brimmed hat, hovering cursed dolls, violet sigils around her hands. It is a rank-C dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 심연 사냥개

- 아트 키: `monster/abyss_hound/portrait`
- 대상: C급 beast "심연 사냥개" — 그림자를 밟고 달려드는 사냥개. 한 번 물리면 피가 멎지 않는다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is an abyssal hound — void-black hide, two heads of shadow, purple fire bleeding from its jaws and eyes. It is a rank-C dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its head and face are an animal’s throughout.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 균열의 감시자

- 아트 키: `monster/rift_warden/portrait`
- 대상: C급 demon "균열의 감시자" — 균열을 지키는 상위 악마. 전장 전체를 뒤흔든다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a rift warden demon — armoured insectile limbs, floating fracture-glass shards, a vertical tear of light behind it. It is a rank-C dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 가고일

- 아트 키: `monster/gargoyle/portrait`
- 대상: C급 golem "가고일" — 폐성당 처마에 붙어 있다가 떨어져 내린다. 돌 같지만 날아다닌다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a stone gargoyle — folded granite wings, hooked beak and horns, perched and mid-wake, cracks leaking light. It is a rank-C dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its head and face are a beast’s throughout.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 서리 망령

- 아트 키: `monster/frost_revenant/portrait`
- 대상: C급 undead "서리 망령" — 빙결 균열에서 얼어붙은 채 떠도는 망령. 닿으면 체온을 빼앗긴다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a frost revenant — ice-crusted corpse in frozen armour, pale blue mist pouring off it, icicle claws. It is a rank-C dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 잿빛 군주

- 아트 키: `monster/ash_sovereign/portrait`
- 대상: C급 demon "잿빛 군주" — 용광로 폐구역의 주인. 식지 않은 쇳물을 그대로 두르고 있다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is an ash sovereign demon — charcoal skin cracked with molten orange, drifting ash, crown of burnt horns. It is a rank-C dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 성가대의 괴물

- 아트 키: `monster/choir_abomination/portrait`
- 대상: C급 undead "성가대의 괴물" — 폐성당의 성가대가 하나로 엉겨 붙은 것. 아직도 노래한다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a choir abomination — a mass of fused corpses in cathedral robes, too many singing mouths. It is a rank-C dungeon monster. It has no eyes. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 드레이크

- 아트 키: `monster/drake/portrait`
- 대상: B급 dragon "드레이크" — 아직 다 자라지 않은 비룡. 그래도 숨결 한 번이면 소대가 날아간다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a young drake — broad scaled body, short horns, folded membrane wings, smoke curling from its nostrils. It is a rank-B dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its head and face are a beast’s throughout.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 화염 폭군

- 아트 키: `monster/flame_tyrant/portrait`
- 대상: B급 dragon "화염 폭군" — 둥지의 주인. 접근하는 모든 것을 재로 만든다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a flame tyrant dragon — magma glowing between black scales, flame roiling in its open jaws, wings spread. It is a rank-B dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its head and face are a beast’s throughout.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 와이번

- 아트 키: `monster/wyvern/portrait`
- 대상: B급 dragon "와이번" — 드레이크보다 작지만 더 빠르다. 하늘을 내주면 끝이다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a wyvern — two legs and vast membrane wings, whip tail with a venom barb, hooked wing claws, diving posture. It is a rank-B dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its head and face are a beast’s throughout.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 강철 거신

- 아트 키: `monster/iron_colossus/portrait`
- 대상: B급 golem "강철 거신" — 공중 요새를 지키던 병기. 한 발짝에 바닥이 꺼진다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a colossal iron construct — riveted plate body, furnace-glow core, piston limbs, one arm a siege hammer. It is a rank-B dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. It is carved or forged all the way through: stone, iron and rivets where skin would be, and a face that belongs to an object.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 폭풍룡

- 아트 키: `monster/storm_wyrm/portrait`
- 대상: B급 dragon "폭풍룡" — 공중 요새 잔해 위에 자리잡은 용. 날개를 펴면 구름이 갈라진다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a serpentine storm dragon — long coiling body, lightning arcing along its spines, storm clouds in its wake. It is a rank-B dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its head and face are a beast’s throughout.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 심연의 문지기

- 아트 키: `monster/abyss_gatekeeper/portrait`
- 대상: B급 demon "심연의 문지기" — 더 깊은 곳으로 가는 문 앞에 서 있다. 지나가려면 치워야 한다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is an abyss gatekeeper demon — towering armoured figure with a sealed faceplate, chained greatsword, void seeping from its back. It is a rank-B dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 공허 추적자

- 아트 키: `monster/void_stalker/portrait`
- 대상: A급 demon "공허 추적자" — 시야 밖에서만 움직인다. 보였을 때는 이미 거리가 좁혀져 있다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a void stalker demon — elongated black figure, arms too long, reality smearing around its edges. It is a rank-A dungeon monster. It has no face. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 천사의 껍데기

- 아트 키: `monster/seraph_husk/portrait`
- 대상: A급 spirit "천사의 껍데기" — 무언가 거대한 것이 빠져나간 자리. 아직 심판만 반복한다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a hollow seraph husk — empty gilded armour held together by light, six ragged wings of feathers and glass, halo cracked. It is a rank-A dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its head and face are a beast’s throughout.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 거신의 파편

- 아트 키: `monster/titan_shard/portrait`
- 대상: A급 golem "거신의 파편" — 거신 하나가 부서져 생긴 조각. 조각 하나가 건물만 하다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a fragment of a fallen titan — enormous broken stone limb reassembled by glowing mana, runes along the fracture lines. It is a rank-A dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. It is carved or forged all the way through: stone, iron and rivets where skin would be, and a face that belongs to an object.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 혈계 기사

- 아트 키: `monster/blood_knight/portrait`
- 대상: A급 undead "혈계 기사" — 폐왕을 섬기던 기사. 제 피를 태워 검을 휘두른다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a blood knight — crimson-stained plate armour, blood flowing like liquid along the blade, red mist at its feet. It is a rank-A dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 폐왕

- 아트 키: `monster/fallen_king/portrait`
- 대상: A급 undead "폐왕" — 제 나라를 게이트째로 잃은 왕. 옥좌에서 내려온 적이 없다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a fallen undead king on his feet — tattered royal mantle over mummified armour, cracked crown, cold authority. It is a rank-A dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 공허의 파수꾼

- 아트 키: `monster/void_warden/portrait`
- 대상: A급 demon "공허의 파수꾼" — 회랑 끝에 서서 들어온 것을 하나씩 지워 간다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a void warden — immense sentinel of layered dark plate, many burning eyes in the gaps, gravity bending around it. It is a rank-A dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 재앙 망령

- 아트 키: `monster/calamity_wraith/portrait`
- 대상: S급 spirit "재앙 망령" — 게이트가 닫히지 않은 채 수십 년을 버틴 자리에서 태어난다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a calamity wraith — colossal spectral shroud, hollow screaming face, storm of torn cloth and spirits. It is a rank-S dungeon monster. Frame it close, on the upper half of its mass and on whatever core, eyes or mouth surface there, turned three-quarter toward the viewer. The mass is all there is of it, so the crop sits where the body is thickest. Whatever features it has — eyes, a mouth, a core — form out of the mass itself, the way a shape surfaces in water.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 공포의 집정관

- 아트 키: `monster/dread_archon/portrait`
- 대상: S급 demon "공포의 집정관" — 게이트 너머의 질서를 집행한다. 교섭 기록은 없다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a dread archon — supreme demon general in baroque black armour, enormous spread wings, halo of burning sigils. It is a rank-S dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its head and face are a beast’s throughout.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 고룡

- 아트 키: `monster/elder_drake/portrait`
- 대상: S급 dragon "고룡" — 드레이크와 같은 이름을 쓰는 것이 실례인 존재.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is an elder dragon — ancient scarred scales, broken horn, vast wings, eyes like furnaces, mountain-scale presence. It is a rank-S dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its head and face are a beast’s throughout.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 게이트의 주인

- 아트 키: `monster/gate_sovereign/portrait`
- 대상: S급 demon "게이트의 주인" — 정점의 게이트 최심부에 앉아 있는 것. 협회의 공식 기록에는 "관측됨"이라는 한 줄만 남아 있다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a gate sovereign — the master of the gates, regal demonic figure, a tear in the world as a throne behind it. It is a rank-S dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 종말의 균열체

- 아트 키: `monster/world_ender/portrait`
- 대상: S급 spirit "종말의 균열체" — 재앙 균열 그 자체가 형태를 가진 것. 닫지 못하면 도시가 사라진다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a world ender — incomprehensible rift entity, folding geometry, light bleeding from the seams of reality. It is a rank-S dungeon monster. Frame it close, on the upper half of its mass and on whatever core, eyes or mouth surface there, turned three-quarter toward the viewer. The mass is all there is of it, so the crop sits where the body is thickest. Whatever features it has — eyes, a mouth, a core — form out of the mass itself, the way a shape surfaces in water.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

## battler — 3:4 세로, 512x683, 전신, 배경 투명 (PNG) (57장)

### 검사

- 아트 키: `class/blade/battler`
- 대상: 검사 — 마력을 칼날에 싣는 근접 전투 특화 각성자

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a young male hunter swordsman — short black hair, black tactical coat over a high collar, mana-wreathed longsword held low, modern-day South Korean gate hunter.

Render it as a painterly anime key visual, at the quality of a modern Japanese TV anime or a light novel illustration. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. Give it large expressive anime eyes with a layered iris and a specular highlight, glossy hair, and a costume with visible straps, buckles and fabric folds. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 마법사

- 아트 키: `class/mage/battler`
- 대상: 마법사 — 원소를 직접 구현하는 고화력 원거리 각성자

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a young female elemental mage — long violet hair, hooded technical coat, floating runic sigils around her staff, violet mana glow as the accent light, modern-day South Korean gate hunter.

Render it as a painterly anime key visual, at the quality of a modern Japanese TV anime or a light novel illustration. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. Give it large expressive anime eyes with a layered iris and a specular highlight, glossy hair, and a costume with visible straps, buckles and fabric folds. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 수호자

- 아트 키: `class/guardian/battler`
- 대상: 수호자 — 파티의 벽. 피해를 받아내고 버티는 각성자

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a broad-shouldered shield bearer in heavy plate — tower shield planted on the ground, calm determined face, pale steel and amber lamplight as the accent, modern-day South Korean gate hunter.

Render it as a painterly anime key visual, at the quality of a modern Japanese TV anime or a light novel illustration. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. Give it large expressive anime eyes with a layered iris and a specular highlight, glossy hair, and a costume with visible straps, buckles and fabric folds. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 암살자

- 아트 키: `class/assassin/battler`
- 대상: 암살자 — 한 번에 끝내는 치명타 특화 각성자

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a lean hooded knife fighter — dark purple bodysuit, low crouch, shadow clinging to twin daggers, cold magenta edge light as the accent, modern-day South Korean gate hunter.

Render it as a painterly anime key visual, at the quality of a modern Japanese TV anime or a light novel illustration. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. Give it large expressive anime eyes with a layered iris and a specular highlight, glossy hair, and a costume with visible straps, buckles and fabric folds. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 치유사

- 아트 키: `class/healer/battler`
- 대상: 치유사 — 파티를 살려내는 희귀 지원 각성자

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a gentle female support caster — long golden hair, white and gold robe, warm light gathering in cupped hands, warm gold glow as the accent against the dark, modern-day South Korean gate hunter.

Render it as a painterly anime key visual, at the quality of a modern Japanese TV anime or a light novel illustration. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. Give it large expressive anime eyes with a layered iris and a specular highlight, glossy hair, and a costume with visible straps, buckles and fabric folds. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 점액 덩어리

- 아트 키: `monster/slime_blob/battler`
- 대상: F급 spirit "점액 덩어리" — 게이트 입구에 흔히 고여 있는 마력 점액. 느리고 약하다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a translucent gelatinous slime blob — jiggling dome body, swallowed debris floating inside, two simple glowing eye dots. It is a rank-F dungeon monster. Its whole body is one boneless mass that hovers or sits settled in place, seen three-quarter. It travels by flowing, so the silhouette reads as a liquid or a cloud all the way down. Whatever features it has — eyes, a mouth, a core — form out of the mass itself, the way a shape surfaces in water.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 들개

- 아트 키: `monster/stray_hound/battler`
- 대상: F급 beast "들개" — 게이트 마력에 닿아 사나워진 길거리 개. 빠르지만 약하다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a mangy feral stray dog — matted grey fur, ribs showing, bared yellow teeth, faint mana glow in its eyes. It is a rank-F dungeon monster. It moves on all fours, seen from a three-quarter side angle, head lowered and gathering itself to lunge. All four feet stay on the ground. Its head and face are an animal’s throughout.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 이끼 벌레

- 아트 키: `monster/moss_crawler/battler`
- 대상: F급 insect "이끼 벌레" — 습한 곳에 붙어 사는 벌레. 물리면 따갑다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a fat moss-covered grub the size of a dog — damp green carapace, mandibles, segmented body. It is a rank-F dungeon monster. It stays low to the ground on its many legs, seen three-quarter from slightly above. Its limbs are an invertebrate’s throughout, jointed like a shell rather than like an arm. Its head is an insect’s, built of plates and mandibles.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 먼지 정령

- 아트 키: `monster/dust_wisp/battler`
- 대상: F급 spirit "먼지 정령" — 마력이 먼지에 엉겨 생긴 작은 정령. 성가신 마법을 쓴다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a small floating dust spirit — swirling grey motes around a dim core, trailing wisps. It is a rank-F dungeon monster. Its whole body is one boneless mass that hovers or sits settled in place, seen three-quarter. It travels by flowing, so the silhouette reads as a liquid or a cloud all the way down. Whatever features it has — eyes, a mouth, a core — form out of the mass itself, the way a shape surfaces in water.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 고철 인형

- 아트 키: `monster/scrap_puppet/battler`
- 대상: F급 golem "고철 인형" — 버려진 기계에 마력이 깃든 것. 단단하지만 굼뜨다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a crude puppet assembled from scrap metal and junk — mismatched limbs, single flickering lamp eye. It is a rank-F dungeon monster. It stands heavy and planted, both feet flat on the ground, the body turned a little off-axis toward the viewer. It is carved or forged all the way through: stone, iron and rivets where skin would be, and a face that belongs to an object.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 뒷골목의 왕

- 아트 키: `monster/alley_king/battler`
- 대상: F급 beast "뒷골목의 왕" — 소형 게이트를 제 영역으로 삼은 비대한 들개. 첫 보스다운 크기다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is an enormous alpha stray dog — twice the size of a normal dog, hulking four-legged beast, scarred muzzle, torn ear, thick matted mane. It is a rank-F dungeon monster. It has no crown and no clothing. It moves on all fours, seen from a three-quarter side angle, head lowered and gathering itself to lunge. All four feet stay on the ground. Its head and face are an animal’s throughout.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 점액 모체

- 아트 키: `monster/sludge_mother/battler`
- 대상: F급 spirit "점액 모체" — 작은 점액들이 전부 여기서 갈라져 나왔다. 느리지만 끈질기다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a bloated dark sludge creature — dripping viscous body, smaller slimes budding off its mass. It is a rank-F dungeon monster. Its whole body is one boneless mass that hovers or sits settled in place, seen three-quarter. It travels by flowing, so the silhouette reads as a liquid or a cloud all the way down. Whatever features it has — eyes, a mouth, a core — form out of the mass itself, the way a shape surfaces in water.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 고블린

- 아트 키: `monster/goblin/battler`
- 대상: E급 humanoid "고블린" — 가장 흔한 저급 마수. 혼자서는 약하지만 떼로 몰려다닌다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a small green goblin — pointed ears, loincloth and scavenged leather, rusty cleaver, cunning sneer. It is a rank-E dungeon monster. It stands ready to fight, its weight settled onto one leg, the body turned a little off-axis toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 고블린 궁수

- 아트 키: `monster/goblin_archer/battler`
- 대상: E급 humanoid "고블린 궁수" — 조잡한 활을 쓰는 고블린. 뒤에서 성가시게 군다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a lean green goblin archer — crude shortbow drawn, quiver of bone-tipped arrows, squinting aim. It is a rank-E dungeon monster. It stands ready to fight, its weight settled onto one leg, the body turned a little off-axis toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 동굴 쥐

- 아트 키: `monster/cave_rat/battler`
- 대상: E급 beast "동굴 쥐" — 마력에 오염되어 비대해진 쥐. 출혈을 일으킨다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is an enormous cave rat — wet grey fur, long naked tail, chisel incisors, red eyes. It is a rank-E dungeon monster. It moves on all fours, seen from a three-quarter side angle, head lowered and gathering itself to lunge. All four feet stay on the ground. Its head and face are an animal’s throughout.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 고블린 두목

- 아트 키: `monster/goblin_chief/battler`
- 대상: E급 humanoid "고블린 두목" — 무리를 이끄는 덩치 큰 고블린. 부하를 부추겨 몰아붙인다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a hulking goblin chieftain — scarred green skin, bone trophies and stolen pauldron, massive cleaver, roaring. It is a rank-E dungeon monster. It stands ready to fight, its weight settled onto one leg, the body turned a little off-axis toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 코볼트

- 아트 키: `monster/kobold/battler`
- 대상: E급 humanoid "코볼트" — 고블린보다 영리한 소형 마수. 함정을 파 놓고 기다린다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a small reptilian kobold — russet scales, snout and horns, mining pick, hunched posture. It is a rank-E dungeon monster. It stands ready to fight, its weight settled onto one leg, the body turned a little off-axis toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 묘지 나방

- 아트 키: `monster/grave_moth/battler`
- 대상: E급 insect "묘지 나방" — 비늘가루가 눈에 들어가면 한동안 앞이 보이지 않는다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a giant graveyard moth — dusty grey wings with eyespot markings, feathered antennae, fur-covered thorax. It is a rank-E dungeon monster. Its wings are spread wide, seen three-quarter from slightly below so that it looms over the viewer. Its head and face are a beast’s throughout.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 늪의 손

- 아트 키: `monster/bog_hand/battler`
- 대상: E급 undead "늪의 손" — 습지 바닥에서 솟아오르는 썩은 팔. 발목을 잡는다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a drowned undead arm and torso rising out of black swamp water — waterlogged grey flesh, grasping hand. It is a rank-E dungeon monster. Only its upper body and arms have broken the surface. It rises out of a shallow pool of black water and the figure ends at the waterline, half-buried still. Three-quarter view, one hand reaching toward the viewer. It is a drowned corpse: waterlogged, rotted flesh, and a face long past anything human.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 코볼트 주술사

- 아트 키: `monster/kobold_shaman/battler`
- 대상: E급 humanoid "코볼트 주술사" — 무리를 이끄는 주술사. 동료를 일으켜 세운다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a kobold shaman in bone fetishes and hide robe — raised totem staff, sickly green mana flame. It is a rank-E dungeon monster. It stands ready to fight, its weight settled onto one leg, the body turned a little off-axis toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 터널의 공포

- 아트 키: `monster/tunnel_horror/battler`
- 대상: E급 beast "터널의 공포" — 폐지하철 깊은 곳에서 자란 것. 어둠 속에서만 움직인다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is an eyeless subway tunnel predator — pale stretched hide, oversized jaws, long clawed forelimbs. It is a rank-E dungeon monster. It moves on all fours, seen from a three-quarter side angle, head lowered and gathering itself to lunge. All four feet stay on the ground. Its head and face are an animal’s throughout.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 구울

- 아트 키: `monster/ghoul/battler`
- 대상: D급 undead "구울" — 게이트 안에서 죽은 자가 일어선 것. 썩은 손톱이 위험하다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a gaunt undead ghoul — grey rotting flesh, distended jaw, elongated grasping fingers, hunched sprint. It is a rank-D dungeon monster. It stands ready to fight, its weight settled onto one leg, the body turned a little off-axis toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 하수 슬라임

- 아트 키: `monster/sewer_slime/battler`
- 대상: D급 spirit "하수 슬라임" — 산성 점액 덩어리. 장비를 녹인다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is an acidic sewer slime — dark green corrosive body, bubbling surface, dissolving metal scraps inside. It is a rank-D dungeon monster. Its whole body is one boneless mass that hovers or sits settled in place, seen three-quarter. It travels by flowing, so the silhouette reads as a liquid or a cloud all the way down. Whatever features it has — eyes, a mouth, a core — form out of the mass itself, the way a shape surfaces in water.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 마랑

- 아트 키: `monster/dire_wolf/battler`
- 대상: D급 beast "마랑" — 마력에 물든 늑대. 무리 사냥에 능하다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is an enormous dire wolf — thick black fur with frost on its ruff, lowered head, glowing pale eyes, snarling. It is a rank-D dungeon monster. It moves on all fours, seen from a three-quarter side angle, head lowered and gathering itself to lunge. All four feet stay on the ground. Its head and face are an animal’s throughout.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 동굴 거미

- 아트 키: `monster/cave_spider/battler`
- 대상: D급 insect "동굴 거미" — 거미줄로 발을 묶고 독니로 마무리한다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a giant cave spider — eight segmented legs, dark chitin with pale markings, cluster of black eyes, dripping fangs. It is a rank-D dungeon monster. It stays low to the ground on its many legs, seen three-quarter from slightly above. Its limbs are an invertebrate’s throughout, jointed like a shell rather than like an arm. Its head is an insect’s, built of plates and mandibles.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 해골 사제

- 아트 키: `monster/bone_priest/battler`
- 대상: D급 undead "해골 사제" — 죽은 뒤에도 기도를 멈추지 않는 언데드. 동료를 치유한다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a skeletal undead priest in rotted vestments — exposed skull, floating censer, cold blue soul flame. It is a rank-D dungeon monster. It stands ready to fight, its weight settled onto one leg, the body turned a little off-axis toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 부패 기사

- 아트 키: `monster/rot_knight/battler`
- 대상: D급 undead "부패 기사" — 썩어가는 갑옷 속에서 아직도 명령을 기다리는 기사.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a decayed undead knight in rusted pitted plate — visor half torn away, notched greatsword, rot seeping from the joints. It is a rank-D dungeon monster. It stands ready to fight, its weight settled onto one leg, the body turned a little off-axis toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 리자드맨

- 아트 키: `monster/lizardman/battler`
- 대상: D급 humanoid "리자드맨" — 창을 쓰는 아인종. 무리 전술에 능하다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a muscular lizardman warrior — emerald scales, crested head, bone-and-hide armour, spear and buckler. It is a rank-D dungeon monster. It stands ready to fight, its weight settled onto one leg, the body turned a little off-axis toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 하피

- 아트 키: `monster/harpy/battler`
- 대상: D급 beast "하피" — 절벽 위에서 급강하해 낚아채 간다. 매우 빠르다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a harpy with a woman’s torso and great feathered wings for arms — taloned feet, wind-torn plumage, shrieking. It is a rank-D dungeon monster. Its wings are spread wide, seen three-quarter from slightly below so that it looms over the viewer. Its head and face are a beast’s throughout.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 거미 모체

- 아트 키: `monster/spider_matron/battler`
- 대상: D급 insect "거미 모체" — 납골당 천장을 통째로 거미줄로 덮은 어미.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a bloated spider matron — massive egg-swollen abdomen, pale banded legs, silk sacs hanging behind her. It is a rank-D dungeon monster. It stays low to the ground on its many legs, seen three-quarter from slightly above. Its limbs are an invertebrate’s throughout, jointed like a shell rather than like an arm. Its head is an insect’s, built of plates and mandibles.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 제분기의 포식자

- 아트 키: `monster/mill_devourer/battler`
- 대상: D급 golem "제분기의 포식자" — 멈춘 제분기 안에서 자란 것. 톱니와 살이 섞여 있다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is an animated mill machinery turned devourer — grinding millstone maw, belts and gears, flour dust pouring out. It is a rank-D dungeon monster. It stands heavy and planted, both feet flat on the ground, the body turned a little off-axis toward the viewer. It is carved or forged all the way through: stone, iron and rivets where skin would be, and a face that belongs to an object.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 임프

- 아트 키: `monster/imp/battler`
- 대상: C급 demon "임프" — 하급 악마. 암흑 마법을 난사한다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a small red demon imp — bat wings, barbed tail, wicked grin, flicking a cinder between its claws. It is a rank-C dungeon monster. Its wings are spread wide, seen three-quarter from slightly below so that it looms over the viewer. Its head and face are a beast’s throughout.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 석상 골렘

- 아트 키: `monster/stone_golem/battler`
- 대상: C급 golem "석상 골렘" — 균열에서 깨어난 수호 구조물. 물리 공격이 거의 통하지 않는다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a statue golem of weathered temple stone — moss in its seams, blunt fists, glowing rune in its chest. It is a rank-C dungeon monster. It stands heavy and planted, both feet flat on the ground, the body turned a little off-axis toward the viewer. It is carved or forged all the way through: stone, iron and rivets where skin would be, and a face that belongs to an object.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 주술 마녀

- 아트 키: `monster/hex_witch/battler`
- 대상: C급 humanoid "주술 마녀" — 저주를 걸어 상대를 약하게 만든 뒤 천천히 죽인다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a hexing witch in black layered robes — wide brimmed hat, hovering cursed dolls, violet sigils around her hands. It is a rank-C dungeon monster. It stands ready to fight, its weight settled onto one leg, the body turned a little off-axis toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 심연 사냥개

- 아트 키: `monster/abyss_hound/battler`
- 대상: C급 beast "심연 사냥개" — 그림자를 밟고 달려드는 사냥개. 한 번 물리면 피가 멎지 않는다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is an abyssal hound — void-black hide, two heads of shadow, purple fire bleeding from its jaws and eyes. It is a rank-C dungeon monster. It moves on all fours, seen from a three-quarter side angle, head lowered and gathering itself to lunge. All four feet stay on the ground. Its head and face are an animal’s throughout.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 균열의 감시자

- 아트 키: `monster/rift_warden/battler`
- 대상: C급 demon "균열의 감시자" — 균열을 지키는 상위 악마. 전장 전체를 뒤흔든다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a rift warden demon — armoured insectile limbs, floating fracture-glass shards, a vertical tear of light behind it. It is a rank-C dungeon monster. It stands ready to fight, its weight settled onto one leg, the body turned a little off-axis toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 가고일

- 아트 키: `monster/gargoyle/battler`
- 대상: C급 golem "가고일" — 폐성당 처마에 붙어 있다가 떨어져 내린다. 돌 같지만 날아다닌다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a stone gargoyle — folded granite wings, hooked beak and horns, perched and mid-wake, cracks leaking light. It is a rank-C dungeon monster. Its wings are spread wide, seen three-quarter from slightly below so that it looms over the viewer. Its head and face are a beast’s throughout.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 서리 망령

- 아트 키: `monster/frost_revenant/battler`
- 대상: C급 undead "서리 망령" — 빙결 균열에서 얼어붙은 채 떠도는 망령. 닿으면 체온을 빼앗긴다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a frost revenant — ice-crusted corpse in frozen armour, pale blue mist pouring off it, icicle claws. It is a rank-C dungeon monster. It stands ready to fight, its weight settled onto one leg, the body turned a little off-axis toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 잿빛 군주

- 아트 키: `monster/ash_sovereign/battler`
- 대상: C급 demon "잿빛 군주" — 용광로 폐구역의 주인. 식지 않은 쇳물을 그대로 두르고 있다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is an ash sovereign demon — charcoal skin cracked with molten orange, drifting ash, crown of burnt horns. It is a rank-C dungeon monster. It stands ready to fight, its weight settled onto one leg, the body turned a little off-axis toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 성가대의 괴물

- 아트 키: `monster/choir_abomination/battler`
- 대상: C급 undead "성가대의 괴물" — 폐성당의 성가대가 하나로 엉겨 붙은 것. 아직도 노래한다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a choir abomination — a mass of fused corpses in cathedral robes, too many singing mouths. It is a rank-C dungeon monster. It has no eyes. It stands ready to fight, its weight settled onto one leg, the body turned a little off-axis toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 드레이크

- 아트 키: `monster/drake/battler`
- 대상: B급 dragon "드레이크" — 아직 다 자라지 않은 비룡. 그래도 숨결 한 번이면 소대가 날아간다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a young drake — broad scaled body, short horns, folded membrane wings, smoke curling from its nostrils. It is a rank-B dungeon monster. Its wings are spread wide, seen three-quarter from slightly below so that it looms over the viewer. Its head and face are a beast’s throughout.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 화염 폭군

- 아트 키: `monster/flame_tyrant/battler`
- 대상: B급 dragon "화염 폭군" — 둥지의 주인. 접근하는 모든 것을 재로 만든다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a flame tyrant dragon — magma glowing between black scales, flame roiling in its open jaws, wings spread. It is a rank-B dungeon monster. Its wings are spread wide, seen three-quarter from slightly below so that it looms over the viewer. Its head and face are a beast’s throughout.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 와이번

- 아트 키: `monster/wyvern/battler`
- 대상: B급 dragon "와이번" — 드레이크보다 작지만 더 빠르다. 하늘을 내주면 끝이다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a wyvern — two legs and vast membrane wings, whip tail with a venom barb, hooked wing claws, diving posture. It is a rank-B dungeon monster. Its wings are spread wide, seen three-quarter from slightly below so that it looms over the viewer. Its head and face are a beast’s throughout.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 강철 거신

- 아트 키: `monster/iron_colossus/battler`
- 대상: B급 golem "강철 거신" — 공중 요새를 지키던 병기. 한 발짝에 바닥이 꺼진다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a colossal iron construct — riveted plate body, furnace-glow core, piston limbs, one arm a siege hammer. It is a rank-B dungeon monster. It stands heavy and planted, both feet flat on the ground, the body turned a little off-axis toward the viewer. It is carved or forged all the way through: stone, iron and rivets where skin would be, and a face that belongs to an object.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 폭풍룡

- 아트 키: `monster/storm_wyrm/battler`
- 대상: B급 dragon "폭풍룡" — 공중 요새 잔해 위에 자리잡은 용. 날개를 펴면 구름이 갈라진다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a serpentine storm dragon — long coiling body, lightning arcing along its spines, storm clouds in its wake. It is a rank-B dungeon monster. Its wings are spread wide, seen three-quarter from slightly below so that it looms over the viewer. Its head and face are a beast’s throughout.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 심연의 문지기

- 아트 키: `monster/abyss_gatekeeper/battler`
- 대상: B급 demon "심연의 문지기" — 더 깊은 곳으로 가는 문 앞에 서 있다. 지나가려면 치워야 한다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is an abyss gatekeeper demon — towering armoured figure with a sealed faceplate, chained greatsword, void seeping from its back. It is a rank-B dungeon monster. It stands ready to fight, its weight settled onto one leg, the body turned a little off-axis toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 공허 추적자

- 아트 키: `monster/void_stalker/battler`
- 대상: A급 demon "공허 추적자" — 시야 밖에서만 움직인다. 보였을 때는 이미 거리가 좁혀져 있다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a void stalker demon — elongated black figure, arms too long, reality smearing around its edges. It is a rank-A dungeon monster. It has no face. It stands ready to fight, its weight settled onto one leg, the body turned a little off-axis toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 천사의 껍데기

- 아트 키: `monster/seraph_husk/battler`
- 대상: A급 spirit "천사의 껍데기" — 무언가 거대한 것이 빠져나간 자리. 아직 심판만 반복한다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a hollow seraph husk — empty gilded armour held together by light, six ragged wings of feathers and glass, halo cracked. It is a rank-A dungeon monster. Its wings are spread wide, seen three-quarter from slightly below so that it looms over the viewer. Its head and face are a beast’s throughout.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 거신의 파편

- 아트 키: `monster/titan_shard/battler`
- 대상: A급 golem "거신의 파편" — 거신 하나가 부서져 생긴 조각. 조각 하나가 건물만 하다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a fragment of a fallen titan — enormous broken stone limb reassembled by glowing mana, runes along the fracture lines. It is a rank-A dungeon monster. It stands heavy and planted, both feet flat on the ground, the body turned a little off-axis toward the viewer. It is carved or forged all the way through: stone, iron and rivets where skin would be, and a face that belongs to an object.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 혈계 기사

- 아트 키: `monster/blood_knight/battler`
- 대상: A급 undead "혈계 기사" — 폐왕을 섬기던 기사. 제 피를 태워 검을 휘두른다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a blood knight — crimson-stained plate armour, blood flowing like liquid along the blade, red mist at its feet. It is a rank-A dungeon monster. It stands ready to fight, its weight settled onto one leg, the body turned a little off-axis toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 폐왕

- 아트 키: `monster/fallen_king/battler`
- 대상: A급 undead "폐왕" — 제 나라를 게이트째로 잃은 왕. 옥좌에서 내려온 적이 없다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a fallen undead king on his feet — tattered royal mantle over mummified armour, cracked crown, cold authority. It is a rank-A dungeon monster. It stands ready to fight, its weight settled onto one leg, the body turned a little off-axis toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 공허의 파수꾼

- 아트 키: `monster/void_warden/battler`
- 대상: A급 demon "공허의 파수꾼" — 회랑 끝에 서서 들어온 것을 하나씩 지워 간다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a void warden — immense sentinel of layered dark plate, many burning eyes in the gaps, gravity bending around it. It is a rank-A dungeon monster. It stands ready to fight, its weight settled onto one leg, the body turned a little off-axis toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 재앙 망령

- 아트 키: `monster/calamity_wraith/battler`
- 대상: S급 spirit "재앙 망령" — 게이트가 닫히지 않은 채 수십 년을 버틴 자리에서 태어난다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a calamity wraith — colossal spectral shroud, hollow screaming face, storm of torn cloth and spirits. It is a rank-S dungeon monster. Its whole body is one boneless mass that hovers or sits settled in place, seen three-quarter. It travels by flowing, so the silhouette reads as a liquid or a cloud all the way down. Whatever features it has — eyes, a mouth, a core — form out of the mass itself, the way a shape surfaces in water.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 공포의 집정관

- 아트 키: `monster/dread_archon/battler`
- 대상: S급 demon "공포의 집정관" — 게이트 너머의 질서를 집행한다. 교섭 기록은 없다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a dread archon — supreme demon general in baroque black armour, enormous spread wings, halo of burning sigils. It is a rank-S dungeon monster. Its wings are spread wide, seen three-quarter from slightly below so that it looms over the viewer. Its head and face are a beast’s throughout.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 고룡

- 아트 키: `monster/elder_drake/battler`
- 대상: S급 dragon "고룡" — 드레이크와 같은 이름을 쓰는 것이 실례인 존재.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is an elder dragon — ancient scarred scales, broken horn, vast wings, eyes like furnaces, mountain-scale presence. It is a rank-S dungeon monster. Its wings are spread wide, seen three-quarter from slightly below so that it looms over the viewer. Its head and face are a beast’s throughout.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 게이트의 주인

- 아트 키: `monster/gate_sovereign/battler`
- 대상: S급 demon "게이트의 주인" — 정점의 게이트 최심부에 앉아 있는 것. 협회의 공식 기록에는 "관측됨"이라는 한 줄만 남아 있다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a gate sovereign — the master of the gates, regal demonic figure, a tear in the world as a throne behind it. It is a rank-S dungeon monster. It stands ready to fight, its weight settled onto one leg, the body turned a little off-axis toward the viewer. Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

### 종말의 균열체

- 아트 키: `monster/world_ender/battler`
- 대상: S급 spirit "종말의 균열체" — 재앙 균열 그 자체가 형태를 가진 것. 닫지 못하면 도시가 사라진다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a world ender — incomprehensible rift entity, folding geometry, light bleeding from the seams of reality. It is a rank-S dungeon monster. Its whole body is one boneless mass that hovers or sits settled in place, seen three-quarter. It travels by flowing, so the silhouette reads as a liquid or a cloud all the way down. Whatever features it has — eyes, a mouth, a core — form out of the mass itself, the way a shape surfaces in water.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

## scene — 16:9 가로, 1024x576, 배경 일러스트 (26장)

### 뒷골목 소형 게이트

- 아트 키: `gate/alley/scene`
- 대상: F급 게이트 "뒷골목 소형 게이트" — 상가 뒤편에 열린 손바닥만 한 게이트. 협회가 신규 헌터에게 가장 먼저 배정하는 현장이다. 죽는 사람도 가끔 나온다.

```
Draw one single illustration in a 16:9 widescreen aspect ratio. The subject is a narrow commercial back alley behind shuttered shops — air-conditioner units and stacked crates, a small shimmering rift between the walls, deep violet darkness, creeping shadow, low key lighting. It is a rank-F gate interior.

Render it as painterly anime background art, at the quality of a modern Japanese TV anime. Separate the foreground, the midground and the far distance clearly. Add volumetric shafts of light, atmospheric haze and airborne dust. Tell the story of the place through its props, its debris and its wear. Keep the whole image dark and low-key. What light there is has a source inside the scene — the rift itself, a failing lamp, a crack of daylight through a collapse — and everything away from those sources holds a value close to black, so the picture reads as a dark place with a few bright wounds in it.

Finish it as hand-painted anime background art. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere. The place stands deserted — its story is told entirely by the architecture, the debris and the light, and the only things in frame are those.
```

### 근린공원 균열

- 아트 키: `gate/park/scene`
- 대상: F급 게이트 "근린공원 균열" — 놀이터 모래밭 한가운데가 갈라졌다. 깊이는 얕지만 주택가와 붙어 있어 우선 순위가 높다.

```
Draw one single illustration in a 16:9 widescreen aspect ratio. The subject is a neighbourhood playground at dusk — swings and a sandpit split open by a glowing crack in the ground, apartment blocks behind the treeline, warm green and ochre light, moss and soil. It is a rank-F gate interior.

Render it as painterly anime background art, at the quality of a modern Japanese TV anime. Separate the foreground, the midground and the far distance clearly. Add volumetric shafts of light, atmospheric haze and airborne dust. Tell the story of the place through its props, its debris and its wear. Keep the whole image dark and low-key. What light there is has a source inside the scene — the rift itself, a failing lamp, a crack of daylight through a collapse — and everything away from those sources holds a value close to black, so the picture reads as a dark place with a few bright wounds in it.

Finish it as hand-painted anime background art. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere. The place stands deserted — its story is told entirely by the architecture, the debris and the light, and the only things in frame are those.
```

### 폐자재 창고

- 아트 키: `gate/depot/scene`
- 대상: F급 게이트 "폐자재 창고" — 철거를 앞둔 창고 안쪽에 생긴 게이트. 버려진 기계에 마력이 깃들어 제멋대로 움직인다.

```
Draw one single illustration in a 16:9 widescreen aspect ratio. The subject is the interior of a condemned materials warehouse — stacked pallets and dead machinery, a rift glowing between the shelving, warm green and ochre light, moss and soil. It is a rank-F gate interior.

Render it as painterly anime background art, at the quality of a modern Japanese TV anime. Separate the foreground, the midground and the far distance clearly. Add volumetric shafts of light, atmospheric haze and airborne dust. Tell the story of the place through its props, its debris and its wear. Keep the whole image dark and low-key. What light there is has a source inside the scene — the rift itself, a failing lamp, a crack of daylight through a collapse — and everything away from those sources holds a value close to black, so the picture reads as a dark place with a few bright wounds in it.

Finish it as hand-painted anime background art. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere. The place stands deserted — its story is told entirely by the architecture, the debris and the light, and the only things in frame are those.
```

### 수로 하단

- 아트 키: `gate/canal/scene`
- 대상: F급 게이트 "수로 하단" — 빗물 수로 아래쪽. 물이 고인 자리마다 점액이 자라고 있다. 냄새가 지독해 지원자가 잘 붙지 않는다.

```
Draw one single illustration in a 16:9 widescreen aspect ratio. The subject is the lower level of a storm drain canal — standing water and slime on the concrete, pale light from a grate overhead, cold blue light, frost and freezing mist. It is a rank-F gate interior.

Render it as painterly anime background art, at the quality of a modern Japanese TV anime. Separate the foreground, the midground and the far distance clearly. Add volumetric shafts of light, atmospheric haze and airborne dust. Tell the story of the place through its props, its debris and its wear. Keep the whole image dark and low-key. What light there is has a source inside the scene — the rift itself, a failing lamp, a crack of daylight through a collapse — and everything away from those sources holds a value close to black, so the picture reads as a dark place with a few bright wounds in it.

Finish it as hand-painted anime background art. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere. The place stands deserted — its story is told entirely by the architecture, the debris and the light, and the only things in frame are those.
```

### 폐교 운동장

- 아트 키: `gate/schoolyard/scene`
- 대상: F급 게이트 "폐교 운동장" — 문 닫은 초등학교 운동장 한복판. 들개 무리가 자리를 잡았고, 그중 하나가 눈에 띄게 커졌다.

```
Draw one single illustration in a 16:9 widescreen aspect ratio. The subject is the dirt field of an abandoned elementary school — rusted goalposts and a faded running track, a rift above the centre circle, deep violet darkness, creeping shadow, low key lighting. It is a rank-F gate interior.

Render it as painterly anime background art, at the quality of a modern Japanese TV anime. Separate the foreground, the midground and the far distance clearly. Add volumetric shafts of light, atmospheric haze and airborne dust. Tell the story of the place through its props, its debris and its wear. Keep the whole image dark and low-key. What light there is has a source inside the scene — the rift itself, a failing lamp, a crack of daylight through a collapse — and everything away from those sources holds a value close to black, so the picture reads as a dark place with a few bright wounds in it.

Finish it as hand-painted anime background art. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere. The place stands deserted — its story is told entirely by the architecture, the debris and the light, and the only things in frame are those.
```

### 훈련용 게이트 · 수림

- 아트 키: `gate/training/scene`
- 대상: E급 게이트 "훈련용 게이트 · 수림" — 협회가 신입 헌터 평가용으로 유지하는 저위험 게이트. 고블린 몇 마리가 전부지만, 첫 실전이라는 사실은 변하지 않는다.

```
Draw one single illustration in a 16:9 widescreen aspect ratio. The subject is a managed low-risk training gate in light woodland — association marker posts and tape between the trees, a calm stable rift, warm green and ochre light, moss and soil. It is a rank-E gate interior.

Render it as painterly anime background art, at the quality of a modern Japanese TV anime. Separate the foreground, the midground and the far distance clearly. Add volumetric shafts of light, atmospheric haze and airborne dust. Tell the story of the place through its props, its debris and its wear. Keep the whole image dark and low-key. What light there is has a source inside the scene — the rift itself, a failing lamp, a crack of daylight through a collapse — and everything away from those sources holds a value close to black, so the picture reads as a dark place with a few bright wounds in it.

Finish it as hand-painted anime background art. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere. The place stands deserted — its story is told entirely by the architecture, the debris and the light, and the only things in frame are those.
```

### 폐채석장

- 아트 키: `gate/quarry/scene`
- 대상: E급 게이트 "폐채석장" — 채굴이 끝난 뒤 방치된 채석장. 코볼트가 굴을 파고 들어앉았다. 좁은 길목마다 조잡한 함정이 깔려 있다.

```
Draw one single illustration in a 16:9 widescreen aspect ratio. The subject is an abandoned stone quarry — terraced rock faces and spoil heaps, crude tunnel mouths dug into the walls, warm green and ochre light, moss and soil. It is a rank-E gate interior.

Render it as painterly anime background art, at the quality of a modern Japanese TV anime. Separate the foreground, the midground and the far distance clearly. Add volumetric shafts of light, atmospheric haze and airborne dust. Tell the story of the place through its props, its debris and its wear. Keep the whole image dark and low-key. What light there is has a source inside the scene — the rift itself, a failing lamp, a crack of daylight through a collapse — and everything away from those sources holds a value close to black, so the picture reads as a dark place with a few bright wounds in it.

Finish it as hand-painted anime background art. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere. The place stands deserted — its story is told entirely by the architecture, the debris and the light, and the only things in frame are those.
```

### 무너진 사당

- 아트 키: `gate/shrine/scene`
- 대상: E급 게이트 "무너진 사당" — 산길 중턱의 오래된 사당 자리. 묘지 나방이 들끓고, 밤이면 등불 없이는 한 걸음도 못 뗀다.

```
Draw one single illustration in a 16:9 widescreen aspect ratio. The subject is a collapsed mountain shrine — toppled stone lanterns and a rotted wooden gate, moths in the lantern light, pale gold light, drifting motes, cathedral radiance. It is a rank-E gate interior.

Render it as painterly anime background art, at the quality of a modern Japanese TV anime. Separate the foreground, the midground and the far distance clearly. Add volumetric shafts of light, atmospheric haze and airborne dust. Tell the story of the place through its props, its debris and its wear. Keep the whole image dark and low-key. What light there is has a source inside the scene — the rift itself, a failing lamp, a crack of daylight through a collapse — and everything away from those sources holds a value close to black, so the picture reads as a dark place with a few bright wounds in it.

Finish it as hand-painted anime background art. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere. The place stands deserted — its story is told entirely by the architecture, the debris and the light, and the only things in frame are those.
```

### 안개 습지

- 아트 키: `gate/marsh/scene`
- 대상: E급 게이트 "안개 습지" — 한 치 앞이 안 보이는 습지. 발밑에서 손이 올라온다는 보고가 반복적으로 접수됐고, 전부 사실이었다.

```
Draw one single illustration in a 16:9 widescreen aspect ratio. The subject is a fog-blind marsh — black water between reed banks, dead trees, visibility only a few metres, sickly green haze, dripping corrosion, miasma. It is a rank-E gate interior.

Render it as painterly anime background art, at the quality of a modern Japanese TV anime. Separate the foreground, the midground and the far distance clearly. Add volumetric shafts of light, atmospheric haze and airborne dust. Tell the story of the place through its props, its debris and its wear. Keep the whole image dark and low-key. What light there is has a source inside the scene — the rift itself, a failing lamp, a crack of daylight through a collapse — and everything away from those sources holds a value close to black, so the picture reads as a dark place with a few bright wounds in it.

Finish it as hand-painted anime background art. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere. The place stands deserted — its story is told entirely by the architecture, the debris and the light, and the only things in frame are those.
```

### 폐지하철 터널

- 아트 키: `gate/tunnel/scene`
- 대상: E급 게이트 "폐지하철 터널" — 운행이 끊긴 구간에서 열린 게이트. 어둠 속에서 뭔가가 선로를 따라 움직인다. 조명을 켜면 멈춘다.

```
Draw one single illustration in a 16:9 widescreen aspect ratio. The subject is a decommissioned subway tunnel — dead rails and hanging cables, the tunnel mouth swallowed by darkness, storm light, arcing electricity, charged air. It is a rank-E gate interior.

Render it as painterly anime background art, at the quality of a modern Japanese TV anime. Separate the foreground, the midground and the far distance clearly. Add volumetric shafts of light, atmospheric haze and airborne dust. Tell the story of the place through its props, its debris and its wear. Keep the whole image dark and low-key. What light there is has a source inside the scene — the rift itself, a failing lamp, a crack of daylight through a collapse — and everything away from those sources holds a value close to black, so the picture reads as a dark place with a few bright wounds in it.

Finish it as hand-painted anime background art. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere. The place stands deserted — its story is told entirely by the architecture, the debris and the light, and the only things in frame are those.
```

### 구 도심 하수도

- 아트 키: `gate/sewer/scene`
- 대상: D급 게이트 "구 도심 하수도" — 도심 지하에서 열린 게이트. 산성 점액과 썩은 냄새가 가득하다. 민간 피해가 우려되어 협회가 상시 공략 대상으로 지정했다.

```
Draw one single illustration in a 16:9 widescreen aspect ratio. The subject is the old city sewer mains — vaulted brick tunnels, acidic green sludge on the channel floor, sickly green haze, dripping corrosion, miasma. It is a rank-D gate interior.

Render it as painterly anime background art, at the quality of a modern Japanese TV anime. Separate the foreground, the midground and the far distance clearly. Add volumetric shafts of light, atmospheric haze and airborne dust. Tell the story of the place through its props, its debris and its wear. Keep the whole image dark and low-key. What light there is has a source inside the scene — the rift itself, a failing lamp, a crack of daylight through a collapse — and everything away from those sources holds a value close to black, so the picture reads as a dark place with a few bright wounds in it.

Finish it as hand-painted anime background art. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere. The place stands deserted — its story is told entirely by the architecture, the debris and the light, and the only things in frame are those.
```

### 봉인된 수림지대

- 아트 키: `gate/forest/scene`
- 대상: D급 게이트 "봉인된 수림지대" — 교외 산지에 자리잡은 중형 게이트. 마랑 무리가 영역을 넓히고 있어 주변 마을 소개령이 내려졌다.

```
Draw one single illustration in a 16:9 widescreen aspect ratio. The subject is a sealed forest basin — enormous old-growth trunks and warded rope, territory markers torn down, warm green and ochre light, moss and soil. It is a rank-D gate interior.

Render it as painterly anime background art, at the quality of a modern Japanese TV anime. Separate the foreground, the midground and the far distance clearly. Add volumetric shafts of light, atmospheric haze and airborne dust. Tell the story of the place through its props, its debris and its wear. Keep the whole image dark and low-key. What light there is has a source inside the scene — the rift itself, a failing lamp, a crack of daylight through a collapse — and everything away from those sources holds a value close to black, so the picture reads as a dark place with a few bright wounds in it.

Finish it as hand-painted anime background art. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere. The place stands deserted — its story is told entirely by the architecture, the debris and the light, and the only things in frame are those.
```

### 지하 납골당

- 아트 키: `gate/catacomb/scene`
- 대상: D급 게이트 "지하 납골당" — 재개발 터파기 중 드러난 납골당. 거미줄이 천장을 통째로 덮고 있고, 그 위에서 뭔가가 내려다본다.

```
Draw one single illustration in a 16:9 widescreen aspect ratio. The subject is an underground ossuary exposed by excavation — stacked bone niches, the whole ceiling sheeted in webbing, deep violet darkness, creeping shadow, low key lighting. It is a rank-D gate interior.

Render it as painterly anime background art, at the quality of a modern Japanese TV anime. Separate the foreground, the midground and the far distance clearly. Add volumetric shafts of light, atmospheric haze and airborne dust. Tell the story of the place through its props, its debris and its wear. Keep the whole image dark and low-key. What light there is has a source inside the scene — the rift itself, a failing lamp, a crack of daylight through a collapse — and everything away from those sources holds a value close to black, so the picture reads as a dark place with a few bright wounds in it.

Finish it as hand-painted anime background art. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere. The place stands deserted — its story is told entirely by the architecture, the debris and the light, and the only things in frame are those.
```

### 바람의 절벽

- 아트 키: `gate/cliff/scene`
- 대상: D급 게이트 "바람의 절벽" — 해안 절벽에 걸린 게이트. 하피 무리가 상승 기류를 타고 내려다보다 급강하한다. 추락 사고가 가장 많은 현장이다.

```
Draw one single illustration in a 16:9 widescreen aspect ratio. The subject is a sea cliff gate — wind-torn rock face above crashing surf, updrafts and wheeling feathers, storm light, arcing electricity, charged air. It is a rank-D gate interior.

Render it as painterly anime background art, at the quality of a modern Japanese TV anime. Separate the foreground, the midground and the far distance clearly. Add volumetric shafts of light, atmospheric haze and airborne dust. Tell the story of the place through its props, its debris and its wear. Keep the whole image dark and low-key. What light there is has a source inside the scene — the rift itself, a failing lamp, a crack of daylight through a collapse — and everything away from those sources holds a value close to black, so the picture reads as a dark place with a few bright wounds in it.

Finish it as hand-painted anime background art. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere. The place stands deserted — its story is told entirely by the architecture, the debris and the light, and the only things in frame are those.
```

### 버려진 제분소

- 아트 키: `gate/mill/scene`
- 대상: D급 게이트 "버려진 제분소" — 30년 전 멈춘 제분소. 설비가 전부 돌아가고 있다는 신고가 들어왔고, 전력은 들어오지 않은 상태였다.

```
Draw one single illustration in a 16:9 widescreen aspect ratio. The subject is a flour mill abandoned for thirty years — every belt and millstone running with no power, flour dust in the light, warm green and ochre light, moss and soil. It is a rank-D gate interior.

Render it as painterly anime background art, at the quality of a modern Japanese TV anime. Separate the foreground, the midground and the far distance clearly. Add volumetric shafts of light, atmospheric haze and airborne dust. Tell the story of the place through its props, its debris and its wear. Keep the whole image dark and low-key. What light there is has a source inside the scene — the rift itself, a failing lamp, a crack of daylight through a collapse — and everything away from those sources holds a value close to black, so the picture reads as a dark place with a few bright wounds in it.

Finish it as hand-painted anime background art. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere. The place stands deserted — its story is told entirely by the architecture, the debris and the light, and the only things in frame are those.
```

### 균열 지대 · 제3공업구

- 아트 키: `gate/rift/scene`
- 대상: C급 게이트 "균열 지대 · 제3공업구" — 폐쇄된 공업단지 한복판에 생긴 C급 균열. 악마형 마수가 확인되어 단독 공략은 권장되지 않는다. 그럼에도 보상은 압도적이다.

```
Draw one single illustration in a 16:9 widescreen aspect ratio. The subject is a sealed third-district industrial estate — cracked tarmac between dead factories, a large unstable rift overhead, storm light, arcing electricity, charged air. It is a rank-C gate interior.

Render it as painterly anime background art, at the quality of a modern Japanese TV anime. Separate the foreground, the midground and the far distance clearly. Add volumetric shafts of light, atmospheric haze and airborne dust. Tell the story of the place through its props, its debris and its wear. Keep the whole image dark and low-key. What light there is has a source inside the scene — the rift itself, a failing lamp, a crack of daylight through a collapse — and everything away from those sources holds a value close to black, so the picture reads as a dark place with a few bright wounds in it.

Finish it as hand-painted anime background art. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere. The place stands deserted — its story is told entirely by the architecture, the debris and the light, and the only things in frame are those.
```

### 용광로 폐구역

- 아트 키: `gate/foundry/scene`
- 대상: C급 게이트 "용광로 폐구역" — 제철소 폐구역에 열린 C급 게이트. 내부 온도가 측정 한계를 넘어 장비가 먼저 녹는다. 화염 저항 장비는 선택이 아니다.

```
Draw one single illustration in a 16:9 widescreen aspect ratio. The subject is a decommissioned blast furnace hall — molten glow from the crucible, heat warping the gantries, ember light, heat shimmer, drifting cinders. It is a rank-C gate interior.

Render it as painterly anime background art, at the quality of a modern Japanese TV anime. Separate the foreground, the midground and the far distance clearly. Add volumetric shafts of light, atmospheric haze and airborne dust. Tell the story of the place through its props, its debris and its wear. Keep the whole image dark and low-key. What light there is has a source inside the scene — the rift itself, a failing lamp, a crack of daylight through a collapse — and everything away from those sources holds a value close to black, so the picture reads as a dark place with a few bright wounds in it.

Finish it as hand-painted anime background art. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere. The place stands deserted — its story is told entirely by the architecture, the debris and the light, and the only things in frame are those.
```

### 폐성당

- 아트 키: `gate/cathedral/scene`
- 대상: C급 게이트 "폐성당" — 한밤중에 종이 울려 발견된 게이트. 안에서는 아직도 성가가 들리고, 노래하는 것들은 사람 모양이 아니다.

```
Draw one single illustration in a 16:9 widescreen aspect ratio. The subject is the nave of a derelict cathedral at night — broken rose window, candles still burning, choir stalls, pale gold light, drifting motes, cathedral radiance. It is a rank-C gate interior.

Render it as painterly anime background art, at the quality of a modern Japanese TV anime. Separate the foreground, the midground and the far distance clearly. Add volumetric shafts of light, atmospheric haze and airborne dust. Tell the story of the place through its props, its debris and its wear. Keep the whole image dark and low-key. What light there is has a source inside the scene — the rift itself, a failing lamp, a crack of daylight through a collapse — and everything away from those sources holds a value close to black, so the picture reads as a dark place with a few bright wounds in it.

Finish it as hand-painted anime background art. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere. The place stands deserted — its story is told entirely by the architecture, the debris and the light, and the only things in frame are those.
```

### 빙결 균열

- 아트 키: `gate/glacier/scene`
- 대상: C급 게이트 "빙결 균열" — 한여름에 도로가 얼어붙어 발견됐다. 내부는 영하 60도로 유지되며, 얼어 죽은 선행 공략조가 그대로 서 있다.

```
Draw one single illustration in a 16:9 widescreen aspect ratio. The subject is a frozen rift interior at minus sixty — blue ice walls and frozen figures still standing where they died, cold blue light, frost and freezing mist. It is a rank-C gate interior.

Render it as painterly anime background art, at the quality of a modern Japanese TV anime. Separate the foreground, the midground and the far distance clearly. Add volumetric shafts of light, atmospheric haze and airborne dust. Tell the story of the place through its props, its debris and its wear. Keep the whole image dark and low-key. What light there is has a source inside the scene — the rift itself, a failing lamp, a crack of daylight through a collapse — and everything away from those sources holds a value close to black, so the picture reads as a dark place with a few bright wounds in it.

Finish it as hand-painted anime background art. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere. The place stands deserted — its story is told entirely by the architecture, the debris and the light, and the only things in frame are those.
```

### 용의 둥지

- 아트 키: `gate/nest/scene`
- 대상: B급 게이트 "용의 둥지" — 국내에서 확인된 가장 깊은 B급 게이트. 비룡이 서식하며, 내부에서 확인된 열원은 기존 측정 장비의 한계를 넘었다.

```
Draw one single illustration in a 16:9 widescreen aspect ratio. The subject is a deep dragon nest cavern — enormous claw-scored stone, cracked eggshells, magma veins in the floor, ember light, heat shimmer, drifting cinders. It is a rank-B gate interior.

Render it as painterly anime background art, at the quality of a modern Japanese TV anime. Separate the foreground, the midground and the far distance clearly. Add volumetric shafts of light, atmospheric haze and airborne dust. Tell the story of the place through its props, its debris and its wear. Keep the whole image dark and low-key. What light there is has a source inside the scene — the rift itself, a failing lamp, a crack of daylight through a collapse — and everything away from those sources holds a value close to black, so the picture reads as a dark place with a few bright wounds in it.

Finish it as hand-painted anime background art. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere. The place stands deserted — its story is told entirely by the architecture, the debris and the light, and the only things in frame are those.
```

### 공중 요새 잔해

- 아트 키: `gate/citadel/scene`
- 대상: B급 게이트 "공중 요새 잔해" — 상공 300미터에 떠 있는 구조물. 어디서 왔는지는 아무도 모른다. 진입은 헬기로 하고, 퇴각 수단은 각자 마련해야 한다.

```
Draw one single illustration in a 16:9 widescreen aspect ratio. The subject is the wreck of a flying fortress three hundred metres up — broken stone battlements adrift in open sky, clouds below, storm light, arcing electricity, charged air. It is a rank-B gate interior.

Render it as painterly anime background art, at the quality of a modern Japanese TV anime. Separate the foreground, the midground and the far distance clearly. Add volumetric shafts of light, atmospheric haze and airborne dust. Tell the story of the place through its props, its debris and its wear. Keep the whole image dark and low-key. What light there is has a source inside the scene — the rift itself, a failing lamp, a crack of daylight through a collapse — and everything away from those sources holds a value close to black, so the picture reads as a dark place with a few bright wounds in it.

Finish it as hand-painted anime background art. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere. The place stands deserted — its story is told entirely by the architecture, the debris and the light, and the only things in frame are those.
```

### 심연의 입구

- 아트 키: `gate/abyssgate/scene`
- 대상: B급 게이트 "심연의 입구" — B급으로 분류되어 있지만, 측정값은 계속 올라가는 중이다. 이 문 너머부터는 A급 인가 없이 들어갈 수 없다.

```
Draw one single illustration in a 16:9 widescreen aspect ratio. The subject is the mouth of the abyss — an immense doorway of black stone, the measured readings still climbing, nothing visible beyond, deep violet darkness, creeping shadow, low key lighting. It is a rank-B gate interior.

Render it as painterly anime background art, at the quality of a modern Japanese TV anime. Separate the foreground, the midground and the far distance clearly. Add volumetric shafts of light, atmospheric haze and airborne dust. Tell the story of the place through its props, its debris and its wear. Keep the whole image dark and low-key. What light there is has a source inside the scene — the rift itself, a failing lamp, a crack of daylight through a collapse — and everything away from those sources holds a value close to black, so the picture reads as a dark place with a few bright wounds in it.

Finish it as hand-painted anime background art. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere. The place stands deserted — its story is told entirely by the architecture, the debris and the light, and the only things in frame are those.
```

### 폐왕의 옥좌

- 아트 키: `gate/throne/scene`
- 대상: A급 게이트 "폐왕의 옥좌" — 게이트 안에 나라 하나가 통째로 들어 있다. 이미 멸망한 나라이고, 왕은 아직 옥좌에 앉아 있다.

```
Draw one single illustration in a 16:9 widescreen aspect ratio. The subject is the throne hall of a dead kingdom inside the gate — vast ruined court, a crowned figure still seated at the far end, deep violet darkness, creeping shadow, low key lighting. It is a rank-A gate interior.

Render it as painterly anime background art, at the quality of a modern Japanese TV anime. Separate the foreground, the midground and the far distance clearly. Add volumetric shafts of light, atmospheric haze and airborne dust. Tell the story of the place through its props, its debris and its wear. Keep the whole image dark and low-key. What light there is has a source inside the scene — the rift itself, a failing lamp, a crack of daylight through a collapse — and everything away from those sources holds a value close to black, so the picture reads as a dark place with a few bright wounds in it.

Finish it as hand-painted anime background art. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere. The place stands deserted — its story is told entirely by the architecture, the debris and the light, and the only things in frame are those.
```

### 공허의 회랑

- 아트 키: `gate/void/scene`
- 대상: A급 게이트 "공허의 회랑" — 들어간 사람의 기록이 남지 않는 게이트. 돌아온 헌터들은 안에서 보낸 시간을 전부 다르게 기억한다.

```
Draw one single illustration in a 16:9 widescreen aspect ratio. The subject is a corridor of the void — floating fragments of architecture, time reading differently at each step, deep violet darkness, creeping shadow, low key lighting. It is a rank-A gate interior. It has no floor and no horizon.

Render it as painterly anime background art, at the quality of a modern Japanese TV anime. Separate the foreground, the midground and the far distance clearly. Add volumetric shafts of light, atmospheric haze and airborne dust. Tell the story of the place through its props, its debris and its wear. Keep the whole image dark and low-key. What light there is has a source inside the scene — the rift itself, a failing lamp, a crack of daylight through a collapse — and everything away from those sources holds a value close to black, so the picture reads as a dark place with a few bright wounds in it.

Finish it as hand-painted anime background art. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere. The place stands deserted — its story is told entirely by the architecture, the debris and the light, and the only things in frame are those.
```

### 정점의 게이트

- 아트 키: `gate/apex/scene`
- 대상: S급 게이트 "정점의 게이트" — 국내에서 확인된 유일한 S급. 입구 반경 2km가 통제 구역이며, 공략 허가는 아직 누구에게도 내려지지 않았다.

```
Draw one single illustration in a 16:9 widescreen aspect ratio. The subject is the apex gate — a colossal rift standing over a two-kilometre exclusion zone, unapproved and untouched, pale gold light, drifting motes, cathedral radiance. It is a rank-S gate interior.

Render it as painterly anime background art, at the quality of a modern Japanese TV anime. Separate the foreground, the midground and the far distance clearly. Add volumetric shafts of light, atmospheric haze and airborne dust. Tell the story of the place through its props, its debris and its wear. Keep the whole image dark and low-key. What light there is has a source inside the scene — the rift itself, a failing lamp, a crack of daylight through a collapse — and everything away from those sources holds a value close to black, so the picture reads as a dark place with a few bright wounds in it.

Finish it as hand-painted anime background art. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere. The place stands deserted — its story is told entirely by the architecture, the debris and the light, and the only things in frame are those.
```

### 재앙 균열

- 아트 키: `gate/calamity/scene`
- 대상: S급 게이트 "재앙 균열" — 닫히지 않는 균열. 넓어지는 속도가 측정될 정도로 빠르다. 여기서 실패하면 다음 기회는 없다는 뜻이다.

```
Draw one single illustration in a 16:9 widescreen aspect ratio. The subject is a calamity rift that will not close — the tear visibly widening, the landscape pulling into it, ember light, heat shimmer, drifting cinders. It is a rank-S gate interior.

Render it as painterly anime background art, at the quality of a modern Japanese TV anime. Separate the foreground, the midground and the far distance clearly. Add volumetric shafts of light, atmospheric haze and airborne dust. Tell the story of the place through its props, its debris and its wear. Keep the whole image dark and low-key. What light there is has a source inside the scene — the rift itself, a failing lamp, a crack of daylight through a collapse — and everything away from those sources holds a value close to black, so the picture reads as a dark place with a few bright wounds in it.

Finish it as hand-painted anime background art. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere. The place stands deserted — its story is told entirely by the architecture, the debris and the light, and the only things in frame are those.
```

