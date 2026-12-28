# 포즈별 전투 입상 프롬프트 — 2D 전투 장면용

`npx tsx scripts/art-report.ts --poses` 이 만든 파일이다. 직접 고치지 말 것.

전투 장면은 헌터를 **왼쪽(오른쪽을 봄)**, 몬스터를 **오른쪽(왼쪽을 봄)** 에 세운다.
포즈가 바뀔 때 그림이 바뀌므로, 다섯 장이 **같은 인물**로 보여야 한다.

## 만드는 순서

1. 한 인물마다 **새 대화창**을 연다.
2. **대기** 프롬프트로 첫 장을 만든다. 마음에 들 때까지 다시 뽑는다.
3. 같은 대화창에서 **공격 → 시전 → 피격 → 쓰러짐** 순서로 이어서 붙여 넣는다. (프롬프트가 "앞 그림과 같은 인물" 이라고 적혀 있다)
4. 받은 그림을 아래 파일 이름으로 `art-in/` 에 넣고 설치한다. 제미나이 그림은 검은 배경을 먼저 벗긴다.

```bash
npx tsx scripts/import-art.ts
```

포즈 그림은 없어도 된다. 없는 포즈는 대기 그림으로 대신하고, 움직임은 코드가 입힌다.
**대기 한 장만 넣어도** 지금의 상반신 그림이 전신으로 바뀐다.

## 검사 (헌터)

### 대기 — `art-in/class/blade/battler.png`

<details><summary>GPT</summary>

```
A single tall image, 3:4 portrait orientation, of a 2D side-view game battle sprite.

Subject: young male hunter swordsman, short black hair, black tactical coat over a high collar, mana-wreathed longsword held low, modern-day South Korean gate hunter.
Pose: a relaxed battle-ready stance, longsword held low in the right hand, weight on the back leg.
Full body from head to toe, feet near the bottom edge, seen from the side in a three-quarter side view and facing right (toward the right edge of the image).

Style: Painterly anime key visual, the quality of a modern Japanese TV anime or light novel adaptation. Soft airbrushed rendering with sharp accent shadows — not flat cel fills, and no heavy black outlines. Large expressive anime eyes with a layered iris and specular highlights, glossy hair, costume with visible straps, buckles and fabric folds.

The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the sprite will be placed over a 2D battle stage.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

</details>

<details><summary>제미나이</summary>

```
Create a tall 3:4 image of a single 2D side-view battle sprite for an anime role-playing game: young male hunter swordsman, short black hair, black tactical coat over a high collar, mana-wreathed longsword held low, modern-day South Korean gate hunter.

The pose: a relaxed battle-ready stance, longsword held low in the right hand, weight on the back leg. The whole body is in frame from head to toe with the feet near the bottom edge, seen in a three-quarter side view and turned to face right, toward the right side of the image.

Render it as a painterly anime key visual, at the quality of a modern Japanese TV anime or a light novel illustration. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. Give it large expressive anime eyes with a layered iris and a specular highlight, glossy hair, and a costume with visible straps, buckles and fabric folds.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

</details>

### 공격 (달려들어 벨 때) — `art-in/class/blade/battler@attack.png`

<details><summary>GPT</summary>

```
Same character as the previous image — identical face, hair, outfit, colours, weapon and drawing style, at the same scale. A single tall image, 3:4 portrait orientation, of a 2D side-view game battle sprite.

Subject: young male hunter swordsman, short black hair, black tactical coat over a high collar, mana-wreathed longsword held low, modern-day South Korean gate hunter.
Pose: mid-lunge horizontal slash, body thrown forward, longsword swung out in front at full extension, coat flaring behind.
Full body from head to toe, feet near the bottom edge, seen from the side in a three-quarter side view and facing right (toward the right edge of the image).

Style: Painterly anime key visual, the quality of a modern Japanese TV anime or light novel adaptation. Soft airbrushed rendering with sharp accent shadows — not flat cel fills, and no heavy black outlines. Large expressive anime eyes with a layered iris and specular highlights, glossy hair, costume with visible straps, buckles and fabric folds.

The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the sprite will be placed over a 2D battle stage.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

</details>

<details><summary>제미나이</summary>

```
Keep the exact same character from the previous image — the same face, hair, outfit, colours, weapon and painting style, drawn at the same scale — and draw them again as a 2D side-view battle sprite in a new pose.

The pose: mid-lunge horizontal slash, body thrown forward, longsword swung out in front at full extension, coat flaring behind. The whole body is in frame from head to toe with the feet near the bottom edge, seen in a three-quarter side view and turned to face right, toward the right side of the image.

Render it as a painterly anime key visual, at the quality of a modern Japanese TV anime or a light novel illustration. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. Give it large expressive anime eyes with a layered iris and a specular highlight, glossy hair, and a costume with visible straps, buckles and fabric folds.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

</details>

### 시전 (기술·마법을 쓸 때) — `art-in/class/blade/battler@cast.png`

<details><summary>GPT</summary>

```
Same character as the previous image — identical face, hair, outfit, colours, weapon and drawing style, at the same scale. A single tall image, 3:4 portrait orientation, of a 2D side-view game battle sprite.

Subject: young male hunter swordsman, short black hair, black tactical coat over a high collar, mana-wreathed longsword held low, modern-day South Korean gate hunter.
Pose: sword raised vertically in front of the face with both hands, blue mana flaring up the blade, feet planted.
Full body from head to toe, feet near the bottom edge, seen from the side in a three-quarter side view and facing right (toward the right edge of the image).

Style: Painterly anime key visual, the quality of a modern Japanese TV anime or light novel adaptation. Soft airbrushed rendering with sharp accent shadows — not flat cel fills, and no heavy black outlines. Large expressive anime eyes with a layered iris and specular highlights, glossy hair, costume with visible straps, buckles and fabric folds.

The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the sprite will be placed over a 2D battle stage.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

</details>

<details><summary>제미나이</summary>

```
Keep the exact same character from the previous image — the same face, hair, outfit, colours, weapon and painting style, drawn at the same scale — and draw them again as a 2D side-view battle sprite in a new pose.

The pose: sword raised vertically in front of the face with both hands, blue mana flaring up the blade, feet planted. The whole body is in frame from head to toe with the feet near the bottom edge, seen in a three-quarter side view and turned to face right, toward the right side of the image.

Render it as a painterly anime key visual, at the quality of a modern Japanese TV anime or a light novel illustration. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. Give it large expressive anime eyes with a layered iris and a specular highlight, glossy hair, and a costume with visible straps, buckles and fabric folds.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

</details>

### 피격 (맞았을 때) — `art-in/class/blade/battler@hit.png`

<details><summary>GPT</summary>

```
Same character as the previous image — identical face, hair, outfit, colours, weapon and drawing style, at the same scale. A single tall image, 3:4 portrait orientation, of a 2D side-view game battle sprite.

Subject: young male hunter swordsman, short black hair, black tactical coat over a high collar, mana-wreathed longsword held low, modern-day South Korean gate hunter.
Pose: recoiling backwards from a blow, torso bent, one arm thrown up to guard, sword arm swinging wide, grimacing.
Full body from head to toe, feet near the bottom edge, seen from the side in a three-quarter side view and facing right (toward the right edge of the image).

Style: Painterly anime key visual, the quality of a modern Japanese TV anime or light novel adaptation. Soft airbrushed rendering with sharp accent shadows — not flat cel fills, and no heavy black outlines. Large expressive anime eyes with a layered iris and specular highlights, glossy hair, costume with visible straps, buckles and fabric folds.

The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the sprite will be placed over a 2D battle stage.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

</details>

<details><summary>제미나이</summary>

```
Keep the exact same character from the previous image — the same face, hair, outfit, colours, weapon and painting style, drawn at the same scale — and draw them again as a 2D side-view battle sprite in a new pose.

The pose: recoiling backwards from a blow, torso bent, one arm thrown up to guard, sword arm swinging wide, grimacing. The whole body is in frame from head to toe with the feet near the bottom edge, seen in a three-quarter side view and turned to face right, toward the right side of the image.

Render it as a painterly anime key visual, at the quality of a modern Japanese TV anime or a light novel illustration. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. Give it large expressive anime eyes with a layered iris and a specular highlight, glossy hair, and a costume with visible straps, buckles and fabric folds.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

</details>

### 쓰러짐 — `art-in/class/blade/battler@down.png`

<details><summary>GPT</summary>

```
Same character as the previous image — identical face, hair, outfit, colours, weapon and drawing style, at the same scale. A single tall image, 3:4 portrait orientation, of a 2D side-view game battle sprite.

Subject: young male hunter swordsman, short black hair, black tactical coat over a high collar, mana-wreathed longsword held low, modern-day South Korean gate hunter.
Pose: knocked to one knee, sword planted in the ground as a prop, head bowed, exhausted.
Full body from head to toe, feet near the bottom edge, seen from the side in a three-quarter side view and facing right (toward the right edge of the image).

Style: Painterly anime key visual, the quality of a modern Japanese TV anime or light novel adaptation. Soft airbrushed rendering with sharp accent shadows — not flat cel fills, and no heavy black outlines. Large expressive anime eyes with a layered iris and specular highlights, glossy hair, costume with visible straps, buckles and fabric folds.

The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the sprite will be placed over a 2D battle stage.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

</details>

<details><summary>제미나이</summary>

```
Keep the exact same character from the previous image — the same face, hair, outfit, colours, weapon and painting style, drawn at the same scale — and draw them again as a 2D side-view battle sprite in a new pose.

The pose: knocked to one knee, sword planted in the ground as a prop, head bowed, exhausted. The whole body is in frame from head to toe with the feet near the bottom edge, seen in a three-quarter side view and turned to face right, toward the right side of the image.

Render it as a painterly anime key visual, at the quality of a modern Japanese TV anime or a light novel illustration. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. Give it large expressive anime eyes with a layered iris and a specular highlight, glossy hair, and a costume with visible straps, buckles and fabric folds.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

</details>

## 마법사 (헌터)

### 대기 — `art-in/class/mage/battler.png`

<details><summary>GPT</summary>

```
A single tall image, 3:4 portrait orientation, of a 2D side-view game battle sprite.

Subject: young female elemental mage, long violet hair, hooded technical coat, floating runic sigils around her staff, violet mana glow as the accent light, modern-day South Korean gate hunter.
Pose: standing poised, staff held upright in one hand, the other hand open with a small floating sigil.
Full body from head to toe, feet near the bottom edge, seen from the side in a three-quarter side view and facing right (toward the right edge of the image).

Style: Painterly anime key visual, the quality of a modern Japanese TV anime or light novel adaptation. Soft airbrushed rendering with sharp accent shadows — not flat cel fills, and no heavy black outlines. Large expressive anime eyes with a layered iris and specular highlights, glossy hair, costume with visible straps, buckles and fabric folds.

The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the sprite will be placed over a 2D battle stage.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

</details>

<details><summary>제미나이</summary>

```
Create a tall 3:4 image of a single 2D side-view battle sprite for an anime role-playing game: young female elemental mage, long violet hair, hooded technical coat, floating runic sigils around her staff, violet mana glow as the accent light, modern-day South Korean gate hunter.

The pose: standing poised, staff held upright in one hand, the other hand open with a small floating sigil. The whole body is in frame from head to toe with the feet near the bottom edge, seen in a three-quarter side view and turned to face right, toward the right side of the image.

Render it as a painterly anime key visual, at the quality of a modern Japanese TV anime or a light novel illustration. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. Give it large expressive anime eyes with a layered iris and a specular highlight, glossy hair, and a costume with visible straps, buckles and fabric folds.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

</details>

### 공격 (달려들어 벨 때) — `art-in/class/mage/battler@attack.png`

<details><summary>GPT</summary>

```
Same character as the previous image — identical face, hair, outfit, colours, weapon and drawing style, at the same scale. A single tall image, 3:4 portrait orientation, of a 2D side-view game battle sprite.

Subject: young female elemental mage, long violet hair, hooded technical coat, floating runic sigils around her staff, violet mana glow as the accent light, modern-day South Korean gate hunter.
Pose: stepping forward and swinging the staff in a wide arc, sparks trailing from its head.
Full body from head to toe, feet near the bottom edge, seen from the side in a three-quarter side view and facing right (toward the right edge of the image).

Style: Painterly anime key visual, the quality of a modern Japanese TV anime or light novel adaptation. Soft airbrushed rendering with sharp accent shadows — not flat cel fills, and no heavy black outlines. Large expressive anime eyes with a layered iris and specular highlights, glossy hair, costume with visible straps, buckles and fabric folds.

The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the sprite will be placed over a 2D battle stage.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

</details>

<details><summary>제미나이</summary>

```
Keep the exact same character from the previous image — the same face, hair, outfit, colours, weapon and painting style, drawn at the same scale — and draw them again as a 2D side-view battle sprite in a new pose.

The pose: stepping forward and swinging the staff in a wide arc, sparks trailing from its head. The whole body is in frame from head to toe with the feet near the bottom edge, seen in a three-quarter side view and turned to face right, toward the right side of the image.

Render it as a painterly anime key visual, at the quality of a modern Japanese TV anime or a light novel illustration. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. Give it large expressive anime eyes with a layered iris and a specular highlight, glossy hair, and a costume with visible straps, buckles and fabric folds.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

</details>

### 시전 (기술·마법을 쓸 때) — `art-in/class/mage/battler@cast.png`

<details><summary>GPT</summary>

```
Same character as the previous image — identical face, hair, outfit, colours, weapon and drawing style, at the same scale. A single tall image, 3:4 portrait orientation, of a 2D side-view game battle sprite.

Subject: young female elemental mage, long violet hair, hooded technical coat, floating runic sigils around her staff, violet mana glow as the accent light, modern-day South Korean gate hunter.
Pose: both arms thrust forward, a large glowing rune circle blooming in front of the palms, hair and coat lifted by the mana wind.
Full body from head to toe, feet near the bottom edge, seen from the side in a three-quarter side view and facing right (toward the right edge of the image).

Style: Painterly anime key visual, the quality of a modern Japanese TV anime or light novel adaptation. Soft airbrushed rendering with sharp accent shadows — not flat cel fills, and no heavy black outlines. Large expressive anime eyes with a layered iris and specular highlights, glossy hair, costume with visible straps, buckles and fabric folds.

The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the sprite will be placed over a 2D battle stage.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

</details>

<details><summary>제미나이</summary>

```
Keep the exact same character from the previous image — the same face, hair, outfit, colours, weapon and painting style, drawn at the same scale — and draw them again as a 2D side-view battle sprite in a new pose.

The pose: both arms thrust forward, a large glowing rune circle blooming in front of the palms, hair and coat lifted by the mana wind. The whole body is in frame from head to toe with the feet near the bottom edge, seen in a three-quarter side view and turned to face right, toward the right side of the image.

Render it as a painterly anime key visual, at the quality of a modern Japanese TV anime or a light novel illustration. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. Give it large expressive anime eyes with a layered iris and a specular highlight, glossy hair, and a costume with visible straps, buckles and fabric folds.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

</details>

### 피격 (맞았을 때) — `art-in/class/mage/battler@hit.png`

<details><summary>GPT</summary>

```
Same character as the previous image — identical face, hair, outfit, colours, weapon and drawing style, at the same scale. A single tall image, 3:4 portrait orientation, of a 2D side-view game battle sprite.

Subject: young female elemental mage, long violet hair, hooded technical coat, floating runic sigils around her staff, violet mana glow as the accent light, modern-day South Korean gate hunter.
Pose: flinching backwards, hood blown back, staff clutched to the chest, eyes shut.
Full body from head to toe, feet near the bottom edge, seen from the side in a three-quarter side view and facing right (toward the right edge of the image).

Style: Painterly anime key visual, the quality of a modern Japanese TV anime or light novel adaptation. Soft airbrushed rendering with sharp accent shadows — not flat cel fills, and no heavy black outlines. Large expressive anime eyes with a layered iris and specular highlights, glossy hair, costume with visible straps, buckles and fabric folds.

The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the sprite will be placed over a 2D battle stage.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

</details>

<details><summary>제미나이</summary>

```
Keep the exact same character from the previous image — the same face, hair, outfit, colours, weapon and painting style, drawn at the same scale — and draw them again as a 2D side-view battle sprite in a new pose.

The pose: flinching backwards, hood blown back, staff clutched to the chest, eyes shut. The whole body is in frame from head to toe with the feet near the bottom edge, seen in a three-quarter side view and turned to face right, toward the right side of the image.

Render it as a painterly anime key visual, at the quality of a modern Japanese TV anime or a light novel illustration. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. Give it large expressive anime eyes with a layered iris and a specular highlight, glossy hair, and a costume with visible straps, buckles and fabric folds.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

</details>

### 쓰러짐 — `art-in/class/mage/battler@down.png`

<details><summary>GPT</summary>

```
Same character as the previous image — identical face, hair, outfit, colours, weapon and drawing style, at the same scale. A single tall image, 3:4 portrait orientation, of a 2D side-view game battle sprite.

Subject: young female elemental mage, long violet hair, hooded technical coat, floating runic sigils around her staff, violet mana glow as the accent light, modern-day South Korean gate hunter.
Pose: collapsed sitting on the ground, leaning on the staff, sigils fading around her.
Full body from head to toe, feet near the bottom edge, seen from the side in a three-quarter side view and facing right (toward the right edge of the image).

Style: Painterly anime key visual, the quality of a modern Japanese TV anime or light novel adaptation. Soft airbrushed rendering with sharp accent shadows — not flat cel fills, and no heavy black outlines. Large expressive anime eyes with a layered iris and specular highlights, glossy hair, costume with visible straps, buckles and fabric folds.

The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the sprite will be placed over a 2D battle stage.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

</details>

<details><summary>제미나이</summary>

```
Keep the exact same character from the previous image — the same face, hair, outfit, colours, weapon and painting style, drawn at the same scale — and draw them again as a 2D side-view battle sprite in a new pose.

The pose: collapsed sitting on the ground, leaning on the staff, sigils fading around her. The whole body is in frame from head to toe with the feet near the bottom edge, seen in a three-quarter side view and turned to face right, toward the right side of the image.

Render it as a painterly anime key visual, at the quality of a modern Japanese TV anime or a light novel illustration. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. Give it large expressive anime eyes with a layered iris and a specular highlight, glossy hair, and a costume with visible straps, buckles and fabric folds.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

</details>

## 수호자 (헌터)

### 대기 — `art-in/class/guardian/battler.png`

<details><summary>GPT</summary>

```
A single tall image, 3:4 portrait orientation, of a 2D side-view game battle sprite.

Subject: broad-shouldered shield bearer in heavy plate, tower shield planted on the ground, calm determined face, pale steel and amber lamplight as the accent, modern-day South Korean gate hunter.
Pose: solid stance behind a tower shield, weapon resting on the shoulder.
Full body from head to toe, feet near the bottom edge, seen from the side in a three-quarter side view and facing right (toward the right edge of the image).

Style: Painterly anime key visual, the quality of a modern Japanese TV anime or light novel adaptation. Soft airbrushed rendering with sharp accent shadows — not flat cel fills, and no heavy black outlines. Large expressive anime eyes with a layered iris and specular highlights, glossy hair, costume with visible straps, buckles and fabric folds.

The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the sprite will be placed over a 2D battle stage.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

</details>

<details><summary>제미나이</summary>

```
Create a tall 3:4 image of a single 2D side-view battle sprite for an anime role-playing game: broad-shouldered shield bearer in heavy plate, tower shield planted on the ground, calm determined face, pale steel and amber lamplight as the accent, modern-day South Korean gate hunter.

The pose: solid stance behind a tower shield, weapon resting on the shoulder. The whole body is in frame from head to toe with the feet near the bottom edge, seen in a three-quarter side view and turned to face right, toward the right side of the image.

Render it as a painterly anime key visual, at the quality of a modern Japanese TV anime or a light novel illustration. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. Give it large expressive anime eyes with a layered iris and a specular highlight, glossy hair, and a costume with visible straps, buckles and fabric folds.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

</details>

### 공격 (달려들어 벨 때) — `art-in/class/guardian/battler@attack.png`

<details><summary>GPT</summary>

```
Same character as the previous image — identical face, hair, outfit, colours, weapon and drawing style, at the same scale. A single tall image, 3:4 portrait orientation, of a 2D side-view game battle sprite.

Subject: broad-shouldered shield bearer in heavy plate, tower shield planted on the ground, calm determined face, pale steel and amber lamplight as the accent, modern-day South Korean gate hunter.
Pose: charging shield bash, shield driven forward with the full weight of the body, one foot off the ground.
Full body from head to toe, feet near the bottom edge, seen from the side in a three-quarter side view and facing right (toward the right edge of the image).

Style: Painterly anime key visual, the quality of a modern Japanese TV anime or light novel adaptation. Soft airbrushed rendering with sharp accent shadows — not flat cel fills, and no heavy black outlines. Large expressive anime eyes with a layered iris and specular highlights, glossy hair, costume with visible straps, buckles and fabric folds.

The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the sprite will be placed over a 2D battle stage.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

</details>

<details><summary>제미나이</summary>

```
Keep the exact same character from the previous image — the same face, hair, outfit, colours, weapon and painting style, drawn at the same scale — and draw them again as a 2D side-view battle sprite in a new pose.

The pose: charging shield bash, shield driven forward with the full weight of the body, one foot off the ground. The whole body is in frame from head to toe with the feet near the bottom edge, seen in a three-quarter side view and turned to face right, toward the right side of the image.

Render it as a painterly anime key visual, at the quality of a modern Japanese TV anime or a light novel illustration. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. Give it large expressive anime eyes with a layered iris and a specular highlight, glossy hair, and a costume with visible straps, buckles and fabric folds.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

</details>

### 시전 (기술·마법을 쓸 때) — `art-in/class/guardian/battler@cast.png`

<details><summary>GPT</summary>

```
Same character as the previous image — identical face, hair, outfit, colours, weapon and drawing style, at the same scale. A single tall image, 3:4 portrait orientation, of a 2D side-view game battle sprite.

Subject: broad-shouldered shield bearer in heavy plate, tower shield planted on the ground, calm determined face, pale steel and amber lamplight as the accent, modern-day South Korean gate hunter.
Pose: shield raised overhead, an amber barrier dome forming around the body, braced low.
Full body from head to toe, feet near the bottom edge, seen from the side in a three-quarter side view and facing right (toward the right edge of the image).

Style: Painterly anime key visual, the quality of a modern Japanese TV anime or light novel adaptation. Soft airbrushed rendering with sharp accent shadows — not flat cel fills, and no heavy black outlines. Large expressive anime eyes with a layered iris and specular highlights, glossy hair, costume with visible straps, buckles and fabric folds.

The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the sprite will be placed over a 2D battle stage.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

</details>

<details><summary>제미나이</summary>

```
Keep the exact same character from the previous image — the same face, hair, outfit, colours, weapon and painting style, drawn at the same scale — and draw them again as a 2D side-view battle sprite in a new pose.

The pose: shield raised overhead, an amber barrier dome forming around the body, braced low. The whole body is in frame from head to toe with the feet near the bottom edge, seen in a three-quarter side view and turned to face right, toward the right side of the image.

Render it as a painterly anime key visual, at the quality of a modern Japanese TV anime or a light novel illustration. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. Give it large expressive anime eyes with a layered iris and a specular highlight, glossy hair, and a costume with visible straps, buckles and fabric folds.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

</details>

### 피격 (맞았을 때) — `art-in/class/guardian/battler@hit.png`

<details><summary>GPT</summary>

```
Same character as the previous image — identical face, hair, outfit, colours, weapon and drawing style, at the same scale. A single tall image, 3:4 portrait orientation, of a 2D side-view game battle sprite.

Subject: broad-shouldered shield bearer in heavy plate, tower shield planted on the ground, calm determined face, pale steel and amber lamplight as the accent, modern-day South Korean gate hunter.
Pose: sliding back a step behind the shield, sparks bursting off its face, teeth gritted.
Full body from head to toe, feet near the bottom edge, seen from the side in a three-quarter side view and facing right (toward the right edge of the image).

Style: Painterly anime key visual, the quality of a modern Japanese TV anime or light novel adaptation. Soft airbrushed rendering with sharp accent shadows — not flat cel fills, and no heavy black outlines. Large expressive anime eyes with a layered iris and specular highlights, glossy hair, costume with visible straps, buckles and fabric folds.

The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the sprite will be placed over a 2D battle stage.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

</details>

<details><summary>제미나이</summary>

```
Keep the exact same character from the previous image — the same face, hair, outfit, colours, weapon and painting style, drawn at the same scale — and draw them again as a 2D side-view battle sprite in a new pose.

The pose: sliding back a step behind the shield, sparks bursting off its face, teeth gritted. The whole body is in frame from head to toe with the feet near the bottom edge, seen in a three-quarter side view and turned to face right, toward the right side of the image.

Render it as a painterly anime key visual, at the quality of a modern Japanese TV anime or a light novel illustration. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. Give it large expressive anime eyes with a layered iris and a specular highlight, glossy hair, and a costume with visible straps, buckles and fabric folds.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

</details>

### 쓰러짐 — `art-in/class/guardian/battler@down.png`

<details><summary>GPT</summary>

```
Same character as the previous image — identical face, hair, outfit, colours, weapon and drawing style, at the same scale. A single tall image, 3:4 portrait orientation, of a 2D side-view game battle sprite.

Subject: broad-shouldered shield bearer in heavy plate, tower shield planted on the ground, calm determined face, pale steel and amber lamplight as the accent, modern-day South Korean gate hunter.
Pose: down on both knees behind the shield, shield propped up as cover, head lowered.
Full body from head to toe, feet near the bottom edge, seen from the side in a three-quarter side view and facing right (toward the right edge of the image).

Style: Painterly anime key visual, the quality of a modern Japanese TV anime or light novel adaptation. Soft airbrushed rendering with sharp accent shadows — not flat cel fills, and no heavy black outlines. Large expressive anime eyes with a layered iris and specular highlights, glossy hair, costume with visible straps, buckles and fabric folds.

The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the sprite will be placed over a 2D battle stage.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

</details>

<details><summary>제미나이</summary>

```
Keep the exact same character from the previous image — the same face, hair, outfit, colours, weapon and painting style, drawn at the same scale — and draw them again as a 2D side-view battle sprite in a new pose.

The pose: down on both knees behind the shield, shield propped up as cover, head lowered. The whole body is in frame from head to toe with the feet near the bottom edge, seen in a three-quarter side view and turned to face right, toward the right side of the image.

Render it as a painterly anime key visual, at the quality of a modern Japanese TV anime or a light novel illustration. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. Give it large expressive anime eyes with a layered iris and a specular highlight, glossy hair, and a costume with visible straps, buckles and fabric folds.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

</details>

## 암살자 (헌터)

### 대기 — `art-in/class/assassin/battler.png`

<details><summary>GPT</summary>

```
A single tall image, 3:4 portrait orientation, of a 2D side-view game battle sprite.

Subject: lean hooded knife fighter, dark purple bodysuit, low crouch, shadow clinging to twin daggers, cold magenta edge light as the accent, modern-day South Korean gate hunter.
Pose: low crouch on the balls of the feet, twin daggers held reverse grip, hood low.
Full body from head to toe, feet near the bottom edge, seen from the side in a three-quarter side view and facing right (toward the right edge of the image).

Style: Painterly anime key visual, the quality of a modern Japanese TV anime or light novel adaptation. Soft airbrushed rendering with sharp accent shadows — not flat cel fills, and no heavy black outlines. Large expressive anime eyes with a layered iris and specular highlights, glossy hair, costume with visible straps, buckles and fabric folds.

The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the sprite will be placed over a 2D battle stage.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

</details>

<details><summary>제미나이</summary>

```
Create a tall 3:4 image of a single 2D side-view battle sprite for an anime role-playing game: lean hooded knife fighter, dark purple bodysuit, low crouch, shadow clinging to twin daggers, cold magenta edge light as the accent, modern-day South Korean gate hunter.

The pose: low crouch on the balls of the feet, twin daggers held reverse grip, hood low. The whole body is in frame from head to toe with the feet near the bottom edge, seen in a three-quarter side view and turned to face right, toward the right side of the image.

Render it as a painterly anime key visual, at the quality of a modern Japanese TV anime or a light novel illustration. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. Give it large expressive anime eyes with a layered iris and a specular highlight, glossy hair, and a costume with visible straps, buckles and fabric folds.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

</details>

### 공격 (달려들어 벨 때) — `art-in/class/assassin/battler@attack.png`

<details><summary>GPT</summary>

```
Same character as the previous image — identical face, hair, outfit, colours, weapon and drawing style, at the same scale. A single tall image, 3:4 portrait orientation, of a 2D side-view game battle sprite.

Subject: lean hooded knife fighter, dark purple bodysuit, low crouch, shadow clinging to twin daggers, cold magenta edge light as the accent, modern-day South Korean gate hunter.
Pose: dashing slash, body almost horizontal, both daggers sweeping forward in a cross, afterimage-like motion.
Full body from head to toe, feet near the bottom edge, seen from the side in a three-quarter side view and facing right (toward the right edge of the image).

Style: Painterly anime key visual, the quality of a modern Japanese TV anime or light novel adaptation. Soft airbrushed rendering with sharp accent shadows — not flat cel fills, and no heavy black outlines. Large expressive anime eyes with a layered iris and specular highlights, glossy hair, costume with visible straps, buckles and fabric folds.

The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the sprite will be placed over a 2D battle stage.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

</details>

<details><summary>제미나이</summary>

```
Keep the exact same character from the previous image — the same face, hair, outfit, colours, weapon and painting style, drawn at the same scale — and draw them again as a 2D side-view battle sprite in a new pose.

The pose: dashing slash, body almost horizontal, both daggers sweeping forward in a cross, afterimage-like motion. The whole body is in frame from head to toe with the feet near the bottom edge, seen in a three-quarter side view and turned to face right, toward the right side of the image.

Render it as a painterly anime key visual, at the quality of a modern Japanese TV anime or a light novel illustration. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. Give it large expressive anime eyes with a layered iris and a specular highlight, glossy hair, and a costume with visible straps, buckles and fabric folds.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

</details>

### 시전 (기술·마법을 쓸 때) — `art-in/class/assassin/battler@cast.png`

<details><summary>GPT</summary>

```
Same character as the previous image — identical face, hair, outfit, colours, weapon and drawing style, at the same scale. A single tall image, 3:4 portrait orientation, of a 2D side-view game battle sprite.

Subject: lean hooded knife fighter, dark purple bodysuit, low crouch, shadow clinging to twin daggers, cold magenta edge light as the accent, modern-day South Korean gate hunter.
Pose: crouched with one hand on the ground, purple shadow pooling and rising around the body.
Full body from head to toe, feet near the bottom edge, seen from the side in a three-quarter side view and facing right (toward the right edge of the image).

Style: Painterly anime key visual, the quality of a modern Japanese TV anime or light novel adaptation. Soft airbrushed rendering with sharp accent shadows — not flat cel fills, and no heavy black outlines. Large expressive anime eyes with a layered iris and specular highlights, glossy hair, costume with visible straps, buckles and fabric folds.

The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the sprite will be placed over a 2D battle stage.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

</details>

<details><summary>제미나이</summary>

```
Keep the exact same character from the previous image — the same face, hair, outfit, colours, weapon and painting style, drawn at the same scale — and draw them again as a 2D side-view battle sprite in a new pose.

The pose: crouched with one hand on the ground, purple shadow pooling and rising around the body. The whole body is in frame from head to toe with the feet near the bottom edge, seen in a three-quarter side view and turned to face right, toward the right side of the image.

Render it as a painterly anime key visual, at the quality of a modern Japanese TV anime or a light novel illustration. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. Give it large expressive anime eyes with a layered iris and a specular highlight, glossy hair, and a costume with visible straps, buckles and fabric folds.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

</details>

### 피격 (맞았을 때) — `art-in/class/assassin/battler@hit.png`

<details><summary>GPT</summary>

```
Same character as the previous image — identical face, hair, outfit, colours, weapon and drawing style, at the same scale. A single tall image, 3:4 portrait orientation, of a 2D side-view game battle sprite.

Subject: lean hooded knife fighter, dark purple bodysuit, low crouch, shadow clinging to twin daggers, cold magenta edge light as the accent, modern-day South Korean gate hunter.
Pose: knocked back mid-air, cloak whipping, one dagger slipping from the hand.
Full body from head to toe, feet near the bottom edge, seen from the side in a three-quarter side view and facing right (toward the right edge of the image).

Style: Painterly anime key visual, the quality of a modern Japanese TV anime or light novel adaptation. Soft airbrushed rendering with sharp accent shadows — not flat cel fills, and no heavy black outlines. Large expressive anime eyes with a layered iris and specular highlights, glossy hair, costume with visible straps, buckles and fabric folds.

The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the sprite will be placed over a 2D battle stage.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

</details>

<details><summary>제미나이</summary>

```
Keep the exact same character from the previous image — the same face, hair, outfit, colours, weapon and painting style, drawn at the same scale — and draw them again as a 2D side-view battle sprite in a new pose.

The pose: knocked back mid-air, cloak whipping, one dagger slipping from the hand. The whole body is in frame from head to toe with the feet near the bottom edge, seen in a three-quarter side view and turned to face right, toward the right side of the image.

Render it as a painterly anime key visual, at the quality of a modern Japanese TV anime or a light novel illustration. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. Give it large expressive anime eyes with a layered iris and a specular highlight, glossy hair, and a costume with visible straps, buckles and fabric folds.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

</details>

### 쓰러짐 — `art-in/class/assassin/battler@down.png`

<details><summary>GPT</summary>

```
Same character as the previous image — identical face, hair, outfit, colours, weapon and drawing style, at the same scale. A single tall image, 3:4 portrait orientation, of a 2D side-view game battle sprite.

Subject: lean hooded knife fighter, dark purple bodysuit, low crouch, shadow clinging to twin daggers, cold magenta edge light as the accent, modern-day South Korean gate hunter.
Pose: lying on one side, propped on an elbow, daggers scattered nearby.
Full body from head to toe, feet near the bottom edge, seen from the side in a three-quarter side view and facing right (toward the right edge of the image).

Style: Painterly anime key visual, the quality of a modern Japanese TV anime or light novel adaptation. Soft airbrushed rendering with sharp accent shadows — not flat cel fills, and no heavy black outlines. Large expressive anime eyes with a layered iris and specular highlights, glossy hair, costume with visible straps, buckles and fabric folds.

The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the sprite will be placed over a 2D battle stage.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

</details>

<details><summary>제미나이</summary>

```
Keep the exact same character from the previous image — the same face, hair, outfit, colours, weapon and painting style, drawn at the same scale — and draw them again as a 2D side-view battle sprite in a new pose.

The pose: lying on one side, propped on an elbow, daggers scattered nearby. The whole body is in frame from head to toe with the feet near the bottom edge, seen in a three-quarter side view and turned to face right, toward the right side of the image.

Render it as a painterly anime key visual, at the quality of a modern Japanese TV anime or a light novel illustration. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. Give it large expressive anime eyes with a layered iris and a specular highlight, glossy hair, and a costume with visible straps, buckles and fabric folds.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

</details>

## 치유사 (헌터)

### 대기 — `art-in/class/healer/battler.png`

<details><summary>GPT</summary>

```
A single tall image, 3:4 portrait orientation, of a 2D side-view game battle sprite.

Subject: gentle female support caster, long golden hair, white and gold robe, warm light gathering in cupped hands, warm gold glow as the accent against the dark, modern-day South Korean gate hunter.
Pose: standing gently, hands cupped in front of the chest holding a soft ball of light.
Full body from head to toe, feet near the bottom edge, seen from the side in a three-quarter side view and facing right (toward the right edge of the image).

Style: Painterly anime key visual, the quality of a modern Japanese TV anime or light novel adaptation. Soft airbrushed rendering with sharp accent shadows — not flat cel fills, and no heavy black outlines. Large expressive anime eyes with a layered iris and specular highlights, glossy hair, costume with visible straps, buckles and fabric folds.

The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the sprite will be placed over a 2D battle stage.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

</details>

<details><summary>제미나이</summary>

```
Create a tall 3:4 image of a single 2D side-view battle sprite for an anime role-playing game: gentle female support caster, long golden hair, white and gold robe, warm light gathering in cupped hands, warm gold glow as the accent against the dark, modern-day South Korean gate hunter.

The pose: standing gently, hands cupped in front of the chest holding a soft ball of light. The whole body is in frame from head to toe with the feet near the bottom edge, seen in a three-quarter side view and turned to face right, toward the right side of the image.

Render it as a painterly anime key visual, at the quality of a modern Japanese TV anime or a light novel illustration. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. Give it large expressive anime eyes with a layered iris and a specular highlight, glossy hair, and a costume with visible straps, buckles and fabric folds.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

</details>

### 공격 (달려들어 벨 때) — `art-in/class/healer/battler@attack.png`

<details><summary>GPT</summary>

```
Same character as the previous image — identical face, hair, outfit, colours, weapon and drawing style, at the same scale. A single tall image, 3:4 portrait orientation, of a 2D side-view game battle sprite.

Subject: gentle female support caster, long golden hair, white and gold robe, warm light gathering in cupped hands, warm gold glow as the accent against the dark, modern-day South Korean gate hunter.
Pose: thrusting one palm forward, a sharp shard of golden light bursting out of it.
Full body from head to toe, feet near the bottom edge, seen from the side in a three-quarter side view and facing right (toward the right edge of the image).

Style: Painterly anime key visual, the quality of a modern Japanese TV anime or light novel adaptation. Soft airbrushed rendering with sharp accent shadows — not flat cel fills, and no heavy black outlines. Large expressive anime eyes with a layered iris and specular highlights, glossy hair, costume with visible straps, buckles and fabric folds.

The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the sprite will be placed over a 2D battle stage.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

</details>

<details><summary>제미나이</summary>

```
Keep the exact same character from the previous image — the same face, hair, outfit, colours, weapon and painting style, drawn at the same scale — and draw them again as a 2D side-view battle sprite in a new pose.

The pose: thrusting one palm forward, a sharp shard of golden light bursting out of it. The whole body is in frame from head to toe with the feet near the bottom edge, seen in a three-quarter side view and turned to face right, toward the right side of the image.

Render it as a painterly anime key visual, at the quality of a modern Japanese TV anime or a light novel illustration. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. Give it large expressive anime eyes with a layered iris and a specular highlight, glossy hair, and a costume with visible straps, buckles and fabric folds.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

</details>

### 시전 (기술·마법을 쓸 때) — `art-in/class/healer/battler@cast.png`

<details><summary>GPT</summary>

```
Same character as the previous image — identical face, hair, outfit, colours, weapon and drawing style, at the same scale. A single tall image, 3:4 portrait orientation, of a 2D side-view game battle sprite.

Subject: gentle female support caster, long golden hair, white and gold robe, warm light gathering in cupped hands, warm gold glow as the accent against the dark, modern-day South Korean gate hunter.
Pose: hands clasped in prayer, eyes closed, a halo of golden light and floating feathers around her.
Full body from head to toe, feet near the bottom edge, seen from the side in a three-quarter side view and facing right (toward the right edge of the image).

Style: Painterly anime key visual, the quality of a modern Japanese TV anime or light novel adaptation. Soft airbrushed rendering with sharp accent shadows — not flat cel fills, and no heavy black outlines. Large expressive anime eyes with a layered iris and specular highlights, glossy hair, costume with visible straps, buckles and fabric folds.

The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the sprite will be placed over a 2D battle stage.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

</details>

<details><summary>제미나이</summary>

```
Keep the exact same character from the previous image — the same face, hair, outfit, colours, weapon and painting style, drawn at the same scale — and draw them again as a 2D side-view battle sprite in a new pose.

The pose: hands clasped in prayer, eyes closed, a halo of golden light and floating feathers around her. The whole body is in frame from head to toe with the feet near the bottom edge, seen in a three-quarter side view and turned to face right, toward the right side of the image.

Render it as a painterly anime key visual, at the quality of a modern Japanese TV anime or a light novel illustration. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. Give it large expressive anime eyes with a layered iris and a specular highlight, glossy hair, and a costume with visible straps, buckles and fabric folds.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

</details>

### 피격 (맞았을 때) — `art-in/class/healer/battler@hit.png`

<details><summary>GPT</summary>

```
Same character as the previous image — identical face, hair, outfit, colours, weapon and drawing style, at the same scale. A single tall image, 3:4 portrait orientation, of a 2D side-view game battle sprite.

Subject: gentle female support caster, long golden hair, white and gold robe, warm light gathering in cupped hands, warm gold glow as the accent against the dark, modern-day South Korean gate hunter.
Pose: stumbling backwards, robe swirling, one hand raised to shield the face.
Full body from head to toe, feet near the bottom edge, seen from the side in a three-quarter side view and facing right (toward the right edge of the image).

Style: Painterly anime key visual, the quality of a modern Japanese TV anime or light novel adaptation. Soft airbrushed rendering with sharp accent shadows — not flat cel fills, and no heavy black outlines. Large expressive anime eyes with a layered iris and specular highlights, glossy hair, costume with visible straps, buckles and fabric folds.

The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the sprite will be placed over a 2D battle stage.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

</details>

<details><summary>제미나이</summary>

```
Keep the exact same character from the previous image — the same face, hair, outfit, colours, weapon and painting style, drawn at the same scale — and draw them again as a 2D side-view battle sprite in a new pose.

The pose: stumbling backwards, robe swirling, one hand raised to shield the face. The whole body is in frame from head to toe with the feet near the bottom edge, seen in a three-quarter side view and turned to face right, toward the right side of the image.

Render it as a painterly anime key visual, at the quality of a modern Japanese TV anime or a light novel illustration. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. Give it large expressive anime eyes with a layered iris and a specular highlight, glossy hair, and a costume with visible straps, buckles and fabric folds.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

</details>

### 쓰러짐 — `art-in/class/healer/battler@down.png`

<details><summary>GPT</summary>

```
Same character as the previous image — identical face, hair, outfit, colours, weapon and drawing style, at the same scale. A single tall image, 3:4 portrait orientation, of a 2D side-view game battle sprite.

Subject: gentle female support caster, long golden hair, white and gold robe, warm light gathering in cupped hands, warm gold glow as the accent against the dark, modern-day South Korean gate hunter.
Pose: kneeling on the ground, hands in her lap, light dimmed to a faint glow.
Full body from head to toe, feet near the bottom edge, seen from the side in a three-quarter side view and facing right (toward the right edge of the image).

Style: Painterly anime key visual, the quality of a modern Japanese TV anime or light novel adaptation. Soft airbrushed rendering with sharp accent shadows — not flat cel fills, and no heavy black outlines. Large expressive anime eyes with a layered iris and specular highlights, glossy hair, costume with visible straps, buckles and fabric folds.

The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the sprite will be placed over a 2D battle stage.

Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.
```

</details>

<details><summary>제미나이</summary>

```
Keep the exact same character from the previous image — the same face, hair, outfit, colours, weapon and painting style, drawn at the same scale — and draw them again as a 2D side-view battle sprite in a new pose.

The pose: kneeling on the ground, hands in her lap, light dimmed to a faint glow. The whole body is in frame from head to toe with the feet near the bottom edge, seen in a three-quarter side view and turned to face right, toward the right side of the image.

Render it as a painterly anime key visual, at the quality of a modern Japanese TV anime or a light novel illustration. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. Give it large expressive anime eyes with a layered iris and a specular highlight, glossy hair, and a costume with visible straps, buckles and fabric folds.

Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.

Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.
```

</details>

