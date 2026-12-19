# 아트 프롬프트집 — 제미나이용

`npx tsx scripts/art-report.ts --gemini --only alley_king,kobold,sludge_mother,grave_moth,bog_hand,kobold_shaman,sewer_slime,ghoul,cave_spider,tunnel_horror --out docs/ART-PROMPTS-BATCH2-GEMINI.md` 이 만든 파일이다. 직접 고치지 말 것.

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

## battler — 3:4 세로, 512x683, 전신, 배경 투명 (PNG) (10장)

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

### 동굴 거미

- 아트 키: `monster/cave_spider/battler`
- 대상: D급 insect "동굴 거미" — 거미줄로 발을 묶고 독니로 마무리한다.

```
Draw one single illustration in a 3:4 vertical aspect ratio. The subject is a giant cave spider — eight segmented legs, dark chitin with pale markings, cluster of black eyes, dripping fangs. It is a rank-D dungeon monster. It stays low to the ground on its many legs, seen three-quarter from slightly above. Its limbs are an invertebrate’s throughout, jointed like a shell rather than like an arm. Its head is an insect’s, built of plates and mandibles.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

## portrait — 1:1 정사각, 512x512, 상반신 (10장)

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

### 동굴 거미

- 아트 키: `monster/cave_spider/portrait`
- 대상: D급 insect "동굴 거미" — 거미줄로 발을 묶고 독니로 마무리한다.

```
Draw one single illustration in a 1:1 square aspect ratio. The subject is a giant cave spider — eight segmented legs, dark chitin with pale markings, cluster of black eyes, dripping fangs. It is a rank-D dungeon monster. Frame it close, on the head and the front of the body, turned three-quarter toward the viewer. Its head is an insect’s, built of plates and mandibles.

Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light. Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.

Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

