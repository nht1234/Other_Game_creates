# 아트 프롬프트집

`npx tsx scripts/art-report.ts --pack` 이 만든 파일이다. 직접 고치지 말 것.

## 쓰는 법

1. 아래 프롬프트로 이미지를 만든다.
2. **저장 이름** 그대로 `art-in/` 아래에 넣는다. 폴더를 살려도 되고
   `monster__goblin__battler.png` 처럼 납작하게 넣어도 된다.
3. `npx tsx scripts/import-art.ts` 를 돌린다.
4. `npm run dev` 로 확인한다.

한 번에 다 만들 필요 없다. 한 장만 넣어도 그 자리만 바뀐다.
넣지 않은 자리는 생성 SVG가 계속 채운다.

## 공통 스타일 (모든 프롬프트에 이미 붙어 있다)

아래 프롬프트에는 **이미 붙어 있다.** 따로 넣을 필요 없다.
화풍을 손보고 싶으면 `scripts/art/prompt.ts` 한 군데만 고치고
`npx tsx scripts/art-report.ts --pack` 을 다시 돌리면 140개가 같이 바뀐다.

모든 그림의 바탕:

```
anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

여기에 종류별로 더 붙는다:

**인물(헌터) — portrait · battler**

```
soft gradient on skin, large expressive anime eyes with layered iris and specular highlights, glossy hair with angel-ring highlight, detailed costume with straps, buckles and fabric folds, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

**몬스터 — portrait · battler**

```
anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

**배경 — scene**

```
detailed anime background art, matte painting, deep perspective with distinct foreground, midground and far layers, volumetric god rays, atmospheric haze, airborne dust and particles, environmental storytelling through props, debris and wear, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

## 네거티브 프롬프트 (모델이 받는다면 같이 넣을 것)

인물 · 몬스터 · 아이템 · 이펙트:

```
3d render, photorealistic, western cartoon, chibi, rough sketch, flat vector, text, letters, watermark, signature, extra limbs, extra fingers, blurry, jpeg artifacts, lowres
```

배경(scene)은 사람이 들어가면 못 쓴다. 금지어를 더 건다:

```
3d render, photorealistic, western cartoon, chibi, rough sketch, flat vector, text, letters, watermark, signature, extra limbs, extra fingers, blurry, jpeg artifacts, lowres, person, people, character, human figure, silhouette of a person, portrait
```

## 화풍을 맞추는 요령

- **같은 시드 / 같은 캐릭터 참조**로 한 인물의 입상과 초상을 뽑으면
  두 그림이 같은 사람이 된다. 모델이 참조 이미지를 받으면 입상을 먼저
  만들고 그걸 참조로 초상을 뽑는 편이 확실하다.
- 입상(battler)은 **배경을 투명**으로 뽑아야 한다. 투명이 안 되면
  단색 배경으로 뽑고 지운다. 배경이 남으면 전투 화면에 네모가 보인다.
- 배경(scene)에는 **사람을 넣지 않는다.** 게이트 카드 배너로 쓰인다.
- 프롬프트에 한국어 이름은 일부러 빼 두었다. 금지어에 `text` 가
  들어가 있는데 한글 이름을 같이 주면 모델이 간판·글자를 그려 넣으려 든다.
  이름은 각 항목의 '대상' 줄에만 적어 두었으니 사람이 보고 고르면 된다.
- 움직이는 그림을 원하면 같은 자리에 GIF를 넣으면 된다. 코드 수정은
  필요 없다 — 매니페스트가 알아서 `animated` 로 잡는다.

## portrait — 1:1 정사각, 512x512, 상반신 (57장)

### 검사

- 저장 이름: `class/blade/portrait.png`
- 대상: 검사 — 마력을 칼날에 싣는 근접 전투 특화 각성자

```
young male hunter swordsman, short black hair, black tactical coat over a high collar, mana-wreathed longsword held low, modern-day South Korean gate hunter, bust portrait, chest up, three-quarter view, looking at the viewer, simple dark gradient background, soft gradient on skin, large expressive anime eyes with layered iris and specular highlights, glossy hair with angel-ring highlight, detailed costume with straps, buckles and fabric folds, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 마법사

- 저장 이름: `class/mage/portrait.png`
- 대상: 마법사 — 원소를 직접 구현하는 고화력 원거리 각성자

```
young female elemental mage, long violet hair, hooded technical coat, floating runic sigils around her staff, violet mana glow as the accent light, modern-day South Korean gate hunter, bust portrait, chest up, three-quarter view, looking at the viewer, simple dark gradient background, soft gradient on skin, large expressive anime eyes with layered iris and specular highlights, glossy hair with angel-ring highlight, detailed costume with straps, buckles and fabric folds, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 수호자

- 저장 이름: `class/guardian/portrait.png`
- 대상: 수호자 — 파티의 벽. 피해를 받아내고 버티는 각성자

```
broad-shouldered shield bearer in heavy plate, tower shield planted on the ground, calm determined face, pale steel and amber lamplight as the accent, modern-day South Korean gate hunter, bust portrait, chest up, three-quarter view, looking at the viewer, simple dark gradient background, soft gradient on skin, large expressive anime eyes with layered iris and specular highlights, glossy hair with angel-ring highlight, detailed costume with straps, buckles and fabric folds, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 암살자

- 저장 이름: `class/assassin/portrait.png`
- 대상: 암살자 — 한 번에 끝내는 치명타 특화 각성자

```
lean hooded knife fighter, dark purple bodysuit, low crouch, shadow clinging to twin daggers, cold magenta edge light as the accent, modern-day South Korean gate hunter, bust portrait, chest up, three-quarter view, looking at the viewer, simple dark gradient background, soft gradient on skin, large expressive anime eyes with layered iris and specular highlights, glossy hair with angel-ring highlight, detailed costume with straps, buckles and fabric folds, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 치유사

- 저장 이름: `class/healer/portrait.png`
- 대상: 치유사 — 파티를 살려내는 희귀 지원 각성자

```
gentle female support caster, long golden hair, white and gold robe, warm light gathering in cupped hands, warm gold glow as the accent against the dark, modern-day South Korean gate hunter, bust portrait, chest up, three-quarter view, looking at the viewer, simple dark gradient background, soft gradient on skin, large expressive anime eyes with layered iris and specular highlights, glossy hair with angel-ring highlight, detailed costume with straps, buckles and fabric folds, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 점액 덩어리

- 저장 이름: `monster/slime_blob/portrait.png`
- 대상: F급 spirit "점액 덩어리" — 게이트 입구에 흔히 고여 있는 마력 점액. 느리고 약하다.

```
translucent gelatinous slime blob, jiggling dome body, swallowed debris floating inside, two simple glowing eye dots, rank-F dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 들개

- 저장 이름: `monster/stray_hound/portrait.png`
- 대상: F급 beast "들개" — 게이트 마력에 닿아 사나워진 길거리 개. 빠르지만 약하다.

```
mangy feral stray dog, matted grey fur, ribs showing, bared yellow teeth, faint mana glow in its eyes, rank-F dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 이끼 벌레

- 저장 이름: `monster/moss_crawler/portrait.png`
- 대상: F급 insect "이끼 벌레" — 습한 곳에 붙어 사는 벌레. 물리면 따갑다.

```
fat moss-covered grub the size of a dog, damp green carapace, mandibles, segmented body, rank-F dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 먼지 정령

- 저장 이름: `monster/dust_wisp/portrait.png`
- 대상: F급 spirit "먼지 정령" — 마력이 먼지에 엉겨 생긴 작은 정령. 성가신 마법을 쓴다.

```
small floating dust spirit, swirling grey motes around a dim core, trailing wisps, rank-F dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 고철 인형

- 저장 이름: `monster/scrap_puppet/portrait.png`
- 대상: F급 golem "고철 인형" — 버려진 기계에 마력이 깃든 것. 단단하지만 굼뜨다.

```
crude puppet assembled from scrap metal and junk, mismatched limbs, single flickering lamp eye, rank-F dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 뒷골목의 왕

- 저장 이름: `monster/alley_king/portrait.png`
- 대상: F급 beast "뒷골목의 왕" — 소형 게이트를 제 영역으로 삼은 비대한 들개. 첫 보스다운 크기다.

```
enormous alpha stray dog, twice the size of a normal dog, hulking four-legged beast, scarred muzzle, torn ear, thick matted mane, no crown and no clothing, rank-F dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 점액 모체

- 저장 이름: `monster/sludge_mother/portrait.png`
- 대상: F급 spirit "점액 모체" — 작은 점액들이 전부 여기서 갈라져 나왔다. 느리지만 끈질기다.

```
bloated dark sludge creature, dripping viscous body, smaller slimes budding off its mass, rank-F dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 고블린

- 저장 이름: `monster/goblin/portrait.png`
- 대상: E급 humanoid "고블린" — 가장 흔한 저급 마수. 혼자서는 약하지만 떼로 몰려다닌다.

```
small green goblin, pointed ears, loincloth and scavenged leather, rusty cleaver, cunning sneer, rank-E dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 고블린 궁수

- 저장 이름: `monster/goblin_archer/portrait.png`
- 대상: E급 humanoid "고블린 궁수" — 조잡한 활을 쓰는 고블린. 뒤에서 성가시게 군다.

```
lean green goblin archer, crude shortbow drawn, quiver of bone-tipped arrows, squinting aim, rank-E dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 동굴 쥐

- 저장 이름: `monster/cave_rat/portrait.png`
- 대상: E급 beast "동굴 쥐" — 마력에 오염되어 비대해진 쥐. 출혈을 일으킨다.

```
enormous cave rat, wet grey fur, long naked tail, chisel incisors, red eyes, rank-E dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 고블린 두목

- 저장 이름: `monster/goblin_chief/portrait.png`
- 대상: E급 humanoid "고블린 두목" — 무리를 이끄는 덩치 큰 고블린. 부하를 부추겨 몰아붙인다.

```
hulking goblin chieftain, scarred green skin, bone trophies and stolen pauldron, massive cleaver, roaring, rank-E dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 코볼트

- 저장 이름: `monster/kobold/portrait.png`
- 대상: E급 humanoid "코볼트" — 고블린보다 영리한 소형 마수. 함정을 파 놓고 기다린다.

```
small reptilian kobold, russet scales, snout and horns, mining pick, hunched posture, rank-E dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 묘지 나방

- 저장 이름: `monster/grave_moth/portrait.png`
- 대상: E급 insect "묘지 나방" — 비늘가루가 눈에 들어가면 한동안 앞이 보이지 않는다.

```
giant graveyard moth, dusty grey wings with eyespot markings, feathered antennae, fur-covered thorax, rank-E dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 늪의 손

- 저장 이름: `monster/bog_hand/portrait.png`
- 대상: E급 undead "늪의 손" — 습지 바닥에서 솟아오르는 썩은 팔. 발목을 잡는다.

```
drowned undead arm and torso rising out of black swamp water, waterlogged grey flesh, grasping hand, rank-E dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 코볼트 주술사

- 저장 이름: `monster/kobold_shaman/portrait.png`
- 대상: E급 humanoid "코볼트 주술사" — 무리를 이끄는 주술사. 동료를 일으켜 세운다.

```
kobold shaman in bone fetishes and hide robe, raised totem staff, sickly green mana flame, rank-E dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 터널의 공포

- 저장 이름: `monster/tunnel_horror/portrait.png`
- 대상: E급 beast "터널의 공포" — 폐지하철 깊은 곳에서 자란 것. 어둠 속에서만 움직인다.

```
eyeless subway tunnel predator, pale stretched hide, oversized jaws, long clawed forelimbs, rank-E dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 구울

- 저장 이름: `monster/ghoul/portrait.png`
- 대상: D급 undead "구울" — 게이트 안에서 죽은 자가 일어선 것. 썩은 손톱이 위험하다.

```
gaunt undead ghoul, grey rotting flesh, distended jaw, elongated grasping fingers, hunched sprint, rank-D dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 하수 슬라임

- 저장 이름: `monster/sewer_slime/portrait.png`
- 대상: D급 spirit "하수 슬라임" — 산성 점액 덩어리. 장비를 녹인다.

```
acidic sewer slime, dark green corrosive body, bubbling surface, dissolving metal scraps inside, rank-D dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 마랑

- 저장 이름: `monster/dire_wolf/portrait.png`
- 대상: D급 beast "마랑" — 마력에 물든 늑대. 무리 사냥에 능하다.

```
enormous dire wolf, thick black fur with frost on its ruff, lowered head, glowing pale eyes, snarling, rank-D dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 동굴 거미

- 저장 이름: `monster/cave_spider/portrait.png`
- 대상: D급 insect "동굴 거미" — 거미줄로 발을 묶고 독니로 마무리한다.

```
giant cave spider, eight segmented legs, dark chitin with pale markings, cluster of black eyes, dripping fangs, rank-D dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 해골 사제

- 저장 이름: `monster/bone_priest/portrait.png`
- 대상: D급 undead "해골 사제" — 죽은 뒤에도 기도를 멈추지 않는 언데드. 동료를 치유한다.

```
skeletal undead priest in rotted vestments, exposed skull, floating censer, cold blue soul flame, rank-D dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 부패 기사

- 저장 이름: `monster/rot_knight/portrait.png`
- 대상: D급 undead "부패 기사" — 썩어가는 갑옷 속에서 아직도 명령을 기다리는 기사.

```
decayed undead knight in rusted pitted plate, visor half torn away, notched greatsword, rot seeping from the joints, rank-D dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 리자드맨

- 저장 이름: `monster/lizardman/portrait.png`
- 대상: D급 humanoid "리자드맨" — 창을 쓰는 아인종. 무리 전술에 능하다.

```
muscular lizardman warrior, emerald scales, crested head, bone-and-hide armour, spear and buckler, rank-D dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 하피

- 저장 이름: `monster/harpy/portrait.png`
- 대상: D급 beast "하피" — 절벽 위에서 급강하해 낚아채 간다. 매우 빠르다.

```
harpy with a woman’s torso and great feathered wings for arms, taloned feet, wind-torn plumage, shrieking, rank-D dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 거미 모체

- 저장 이름: `monster/spider_matron/portrait.png`
- 대상: D급 insect "거미 모체" — 납골당 천장을 통째로 거미줄로 덮은 어미.

```
bloated spider matron, massive egg-swollen abdomen, pale banded legs, silk sacs hanging behind her, rank-D dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 제분기의 포식자

- 저장 이름: `monster/mill_devourer/portrait.png`
- 대상: D급 golem "제분기의 포식자" — 멈춘 제분기 안에서 자란 것. 톱니와 살이 섞여 있다.

```
animated mill machinery turned devourer, grinding millstone maw, belts and gears, flour dust pouring out, rank-D dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 임프

- 저장 이름: `monster/imp/portrait.png`
- 대상: C급 demon "임프" — 하급 악마. 암흑 마법을 난사한다.

```
small red demon imp, bat wings, barbed tail, wicked grin, flicking a cinder between its claws, rank-C dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 석상 골렘

- 저장 이름: `monster/stone_golem/portrait.png`
- 대상: C급 golem "석상 골렘" — 균열에서 깨어난 수호 구조물. 물리 공격이 거의 통하지 않는다.

```
statue golem of weathered temple stone, moss in its seams, blunt fists, glowing rune in its chest, rank-C dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 주술 마녀

- 저장 이름: `monster/hex_witch/portrait.png`
- 대상: C급 humanoid "주술 마녀" — 저주를 걸어 상대를 약하게 만든 뒤 천천히 죽인다.

```
hexing witch in black layered robes, wide brimmed hat, hovering cursed dolls, violet sigils around her hands, rank-C dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 심연 사냥개

- 저장 이름: `monster/abyss_hound/portrait.png`
- 대상: C급 beast "심연 사냥개" — 그림자를 밟고 달려드는 사냥개. 한 번 물리면 피가 멎지 않는다.

```
abyssal hound, void-black hide, two heads of shadow, purple fire bleeding from its jaws and eyes, rank-C dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 균열의 감시자

- 저장 이름: `monster/rift_warden/portrait.png`
- 대상: C급 demon "균열의 감시자" — 균열을 지키는 상위 악마. 전장 전체를 뒤흔든다.

```
rift warden demon, armoured insectile limbs, floating fracture-glass shards, a vertical tear of light behind it, rank-C dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 가고일

- 저장 이름: `monster/gargoyle/portrait.png`
- 대상: C급 golem "가고일" — 폐성당 처마에 붙어 있다가 떨어져 내린다. 돌 같지만 날아다닌다.

```
stone gargoyle, folded granite wings, hooked beak and horns, perched and mid-wake, cracks leaking light, rank-C dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 서리 망령

- 저장 이름: `monster/frost_revenant/portrait.png`
- 대상: C급 undead "서리 망령" — 빙결 균열에서 얼어붙은 채 떠도는 망령. 닿으면 체온을 빼앗긴다.

```
frost revenant, ice-crusted corpse in frozen armour, pale blue mist pouring off it, icicle claws, rank-C dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 잿빛 군주

- 저장 이름: `monster/ash_sovereign/portrait.png`
- 대상: C급 demon "잿빛 군주" — 용광로 폐구역의 주인. 식지 않은 쇳물을 그대로 두르고 있다.

```
ash sovereign demon, charcoal skin cracked with molten orange, drifting ash, crown of burnt horns, rank-C dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 성가대의 괴물

- 저장 이름: `monster/choir_abomination/portrait.png`
- 대상: C급 undead "성가대의 괴물" — 폐성당의 성가대가 하나로 엉겨 붙은 것. 아직도 노래한다.

```
choir abomination, a mass of fused corpses in cathedral robes, too many singing mouths, no eyes, rank-C dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 드레이크

- 저장 이름: `monster/drake/portrait.png`
- 대상: B급 dragon "드레이크" — 아직 다 자라지 않은 비룡. 그래도 숨결 한 번이면 소대가 날아간다.

```
young drake, broad scaled body, short horns, folded membrane wings, smoke curling from its nostrils, rank-B dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 화염 폭군

- 저장 이름: `monster/flame_tyrant/portrait.png`
- 대상: B급 dragon "화염 폭군" — 둥지의 주인. 접근하는 모든 것을 재로 만든다.

```
flame tyrant dragon, magma glowing between black scales, flame roiling in its open jaws, wings spread, rank-B dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 와이번

- 저장 이름: `monster/wyvern/portrait.png`
- 대상: B급 dragon "와이번" — 드레이크보다 작지만 더 빠르다. 하늘을 내주면 끝이다.

```
wyvern, two legs and vast membrane wings, whip tail with a venom barb, hooked wing claws, diving posture, rank-B dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 강철 거신

- 저장 이름: `monster/iron_colossus/portrait.png`
- 대상: B급 golem "강철 거신" — 공중 요새를 지키던 병기. 한 발짝에 바닥이 꺼진다.

```
colossal iron construct, riveted plate body, furnace-glow core, piston limbs, one arm a siege hammer, rank-B dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 폭풍룡

- 저장 이름: `monster/storm_wyrm/portrait.png`
- 대상: B급 dragon "폭풍룡" — 공중 요새 잔해 위에 자리잡은 용. 날개를 펴면 구름이 갈라진다.

```
serpentine storm dragon, long coiling body, lightning arcing along its spines, storm clouds in its wake, rank-B dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 심연의 문지기

- 저장 이름: `monster/abyss_gatekeeper/portrait.png`
- 대상: B급 demon "심연의 문지기" — 더 깊은 곳으로 가는 문 앞에 서 있다. 지나가려면 치워야 한다.

```
abyss gatekeeper demon, towering armoured figure with a sealed faceplate, chained greatsword, void seeping from its back, rank-B dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 공허 추적자

- 저장 이름: `monster/void_stalker/portrait.png`
- 대상: A급 demon "공허 추적자" — 시야 밖에서만 움직인다. 보였을 때는 이미 거리가 좁혀져 있다.

```
void stalker demon, elongated black figure, no face, arms too long, reality smearing around its edges, rank-A dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 천사의 껍데기

- 저장 이름: `monster/seraph_husk/portrait.png`
- 대상: A급 spirit "천사의 껍데기" — 무언가 거대한 것이 빠져나간 자리. 아직 심판만 반복한다.

```
hollow seraph husk, empty gilded armour held together by light, six ragged wings of feathers and glass, halo cracked, rank-A dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 거신의 파편

- 저장 이름: `monster/titan_shard/portrait.png`
- 대상: A급 golem "거신의 파편" — 거신 하나가 부서져 생긴 조각. 조각 하나가 건물만 하다.

```
fragment of a fallen titan, enormous broken stone limb reassembled by glowing mana, runes along the fracture lines, rank-A dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 혈계 기사

- 저장 이름: `monster/blood_knight/portrait.png`
- 대상: A급 undead "혈계 기사" — 폐왕을 섬기던 기사. 제 피를 태워 검을 휘두른다.

```
blood knight, crimson-stained plate armour, blood flowing like liquid along the blade, red mist at its feet, rank-A dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 폐왕

- 저장 이름: `monster/fallen_king/portrait.png`
- 대상: A급 undead "폐왕" — 제 나라를 게이트째로 잃은 왕. 옥좌에서 내려온 적이 없다.

```
fallen undead king on his feet, tattered royal mantle over mummified armour, cracked crown, cold authority, rank-A dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 공허의 파수꾼

- 저장 이름: `monster/void_warden/portrait.png`
- 대상: A급 demon "공허의 파수꾼" — 회랑 끝에 서서 들어온 것을 하나씩 지워 간다.

```
void warden, immense sentinel of layered dark plate, many burning eyes in the gaps, gravity bending around it, rank-A dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 재앙 망령

- 저장 이름: `monster/calamity_wraith/portrait.png`
- 대상: S급 spirit "재앙 망령" — 게이트가 닫히지 않은 채 수십 년을 버틴 자리에서 태어난다.

```
calamity wraith, colossal spectral shroud, hollow screaming face, storm of torn cloth and spirits, rank-S dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 공포의 집정관

- 저장 이름: `monster/dread_archon/portrait.png`
- 대상: S급 demon "공포의 집정관" — 게이트 너머의 질서를 집행한다. 교섭 기록은 없다.

```
dread archon, supreme demon general in baroque black armour, enormous spread wings, halo of burning sigils, rank-S dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 고룡

- 저장 이름: `monster/elder_drake/portrait.png`
- 대상: S급 dragon "고룡" — 드레이크와 같은 이름을 쓰는 것이 실례인 존재.

```
elder dragon, ancient scarred scales, broken horn, vast wings, eyes like furnaces, mountain-scale presence, rank-S dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 게이트의 주인

- 저장 이름: `monster/gate_sovereign/portrait.png`
- 대상: S급 demon "게이트의 주인" — 정점의 게이트 최심부에 앉아 있는 것. 협회의 공식 기록에는 "관측됨"이라는 한 줄만 남아 있다.

```
gate sovereign, the master of the gates, regal demonic figure, a tear in the world as a throne behind it, rank-S dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 종말의 균열체

- 저장 이름: `monster/world_ender/portrait.png`
- 대상: S급 spirit "종말의 균열체" — 재앙 균열 그 자체가 형태를 가진 것. 닫지 못하면 도시가 사라진다.

```
world ender, incomprehensible rift entity, folding geometry, light bleeding from the seams of reality, rank-S dungeon monster, close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

## battler — 3:4 세로, 512x683, 전신, 배경 투명 (PNG) (57장)

### 검사

- 저장 이름: `class/blade/battler.png`
- 대상: 검사 — 마력을 칼날에 싣는 근접 전투 특화 각성자

```
young male hunter swordsman, short black hair, black tactical coat over a high collar, mana-wreathed longsword held low, modern-day South Korean gate hunter, full body, standing battle-ready pose with weight on one leg, slight three-quarter turn, full transparent background, no ground shadow, soft gradient on skin, large expressive anime eyes with layered iris and specular highlights, glossy hair with angel-ring highlight, detailed costume with straps, buckles and fabric folds, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 마법사

- 저장 이름: `class/mage/battler.png`
- 대상: 마법사 — 원소를 직접 구현하는 고화력 원거리 각성자

```
young female elemental mage, long violet hair, hooded technical coat, floating runic sigils around her staff, violet mana glow as the accent light, modern-day South Korean gate hunter, full body, standing battle-ready pose with weight on one leg, slight three-quarter turn, full transparent background, no ground shadow, soft gradient on skin, large expressive anime eyes with layered iris and specular highlights, glossy hair with angel-ring highlight, detailed costume with straps, buckles and fabric folds, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 수호자

- 저장 이름: `class/guardian/battler.png`
- 대상: 수호자 — 파티의 벽. 피해를 받아내고 버티는 각성자

```
broad-shouldered shield bearer in heavy plate, tower shield planted on the ground, calm determined face, pale steel and amber lamplight as the accent, modern-day South Korean gate hunter, full body, standing battle-ready pose with weight on one leg, slight three-quarter turn, full transparent background, no ground shadow, soft gradient on skin, large expressive anime eyes with layered iris and specular highlights, glossy hair with angel-ring highlight, detailed costume with straps, buckles and fabric folds, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 암살자

- 저장 이름: `class/assassin/battler.png`
- 대상: 암살자 — 한 번에 끝내는 치명타 특화 각성자

```
lean hooded knife fighter, dark purple bodysuit, low crouch, shadow clinging to twin daggers, cold magenta edge light as the accent, modern-day South Korean gate hunter, full body, standing battle-ready pose with weight on one leg, slight three-quarter turn, full transparent background, no ground shadow, soft gradient on skin, large expressive anime eyes with layered iris and specular highlights, glossy hair with angel-ring highlight, detailed costume with straps, buckles and fabric folds, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 치유사

- 저장 이름: `class/healer/battler.png`
- 대상: 치유사 — 파티를 살려내는 희귀 지원 각성자

```
gentle female support caster, long golden hair, white and gold robe, warm light gathering in cupped hands, warm gold glow as the accent against the dark, modern-day South Korean gate hunter, full body, standing battle-ready pose with weight on one leg, slight three-quarter turn, full transparent background, no ground shadow, soft gradient on skin, large expressive anime eyes with layered iris and specular highlights, glossy hair with angel-ring highlight, detailed costume with straps, buckles and fabric folds, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 점액 덩어리

- 저장 이름: `monster/slime_blob/battler.png`
- 대상: F급 spirit "점액 덩어리" — 게이트 입구에 흔히 고여 있는 마력 점액. 느리고 약하다.

```
translucent gelatinous slime blob, jiggling dome body, swallowed debris floating inside, two simple glowing eye dots, rank-F dungeon monster, full body, no legs, hovering or settled in place, three-quarter view, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 들개

- 저장 이름: `monster/stray_hound/battler.png`
- 대상: F급 beast "들개" — 게이트 마력에 닿아 사나워진 길거리 개. 빠르지만 약하다.

```
mangy feral stray dog, matted grey fur, ribs showing, bared yellow teeth, faint mana glow in its eyes, rank-F dungeon monster, full body on all fours, three-quarter side view, head lowered and lunging, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 이끼 벌레

- 저장 이름: `monster/moss_crawler/battler.png`
- 대상: F급 insect "이끼 벌레" — 습한 곳에 붙어 사는 벌레. 물리면 따갑다.

```
fat moss-covered grub the size of a dog, damp green carapace, mandibles, segmented body, rank-F dungeon monster, full body low to the ground on many legs, three-quarter view from slightly above, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 먼지 정령

- 저장 이름: `monster/dust_wisp/battler.png`
- 대상: F급 spirit "먼지 정령" — 마력이 먼지에 엉겨 생긴 작은 정령. 성가신 마법을 쓴다.

```
small floating dust spirit, swirling grey motes around a dim core, trailing wisps, rank-F dungeon monster, full body, no legs, hovering or settled in place, three-quarter view, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 고철 인형

- 저장 이름: `monster/scrap_puppet/battler.png`
- 대상: F급 golem "고철 인형" — 버려진 기계에 마력이 깃든 것. 단단하지만 굼뜨다.

```
crude puppet assembled from scrap metal and junk, mismatched limbs, single flickering lamp eye, rank-F dungeon monster, full body, standing heavy and planted with both feet down, slight three-quarter turn, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 뒷골목의 왕

- 저장 이름: `monster/alley_king/battler.png`
- 대상: F급 beast "뒷골목의 왕" — 소형 게이트를 제 영역으로 삼은 비대한 들개. 첫 보스다운 크기다.

```
enormous alpha stray dog, twice the size of a normal dog, hulking four-legged beast, scarred muzzle, torn ear, thick matted mane, no crown and no clothing, rank-F dungeon monster, full body on all fours, three-quarter side view, head lowered and lunging, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 점액 모체

- 저장 이름: `monster/sludge_mother/battler.png`
- 대상: F급 spirit "점액 모체" — 작은 점액들이 전부 여기서 갈라져 나왔다. 느리지만 끈질기다.

```
bloated dark sludge creature, dripping viscous body, smaller slimes budding off its mass, rank-F dungeon monster, full body, no legs, hovering or settled in place, three-quarter view, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 고블린

- 저장 이름: `monster/goblin/battler.png`
- 대상: E급 humanoid "고블린" — 가장 흔한 저급 마수. 혼자서는 약하지만 떼로 몰려다닌다.

```
small green goblin, pointed ears, loincloth and scavenged leather, rusty cleaver, cunning sneer, rank-E dungeon monster, full body, standing battle-ready pose with weight on one leg, slight three-quarter turn, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 고블린 궁수

- 저장 이름: `monster/goblin_archer/battler.png`
- 대상: E급 humanoid "고블린 궁수" — 조잡한 활을 쓰는 고블린. 뒤에서 성가시게 군다.

```
lean green goblin archer, crude shortbow drawn, quiver of bone-tipped arrows, squinting aim, rank-E dungeon monster, full body, standing battle-ready pose with weight on one leg, slight three-quarter turn, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 동굴 쥐

- 저장 이름: `monster/cave_rat/battler.png`
- 대상: E급 beast "동굴 쥐" — 마력에 오염되어 비대해진 쥐. 출혈을 일으킨다.

```
enormous cave rat, wet grey fur, long naked tail, chisel incisors, red eyes, rank-E dungeon monster, full body on all fours, three-quarter side view, head lowered and lunging, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 고블린 두목

- 저장 이름: `monster/goblin_chief/battler.png`
- 대상: E급 humanoid "고블린 두목" — 무리를 이끄는 덩치 큰 고블린. 부하를 부추겨 몰아붙인다.

```
hulking goblin chieftain, scarred green skin, bone trophies and stolen pauldron, massive cleaver, roaring, rank-E dungeon monster, full body, standing battle-ready pose with weight on one leg, slight three-quarter turn, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 코볼트

- 저장 이름: `monster/kobold/battler.png`
- 대상: E급 humanoid "코볼트" — 고블린보다 영리한 소형 마수. 함정을 파 놓고 기다린다.

```
small reptilian kobold, russet scales, snout and horns, mining pick, hunched posture, rank-E dungeon monster, full body, standing battle-ready pose with weight on one leg, slight three-quarter turn, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 묘지 나방

- 저장 이름: `monster/grave_moth/battler.png`
- 대상: E급 insect "묘지 나방" — 비늘가루가 눈에 들어가면 한동안 앞이 보이지 않는다.

```
giant graveyard moth, dusty grey wings with eyespot markings, feathered antennae, fur-covered thorax, rank-E dungeon monster, full body low to the ground on many legs, three-quarter view from slightly above, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 늪의 손

- 저장 이름: `monster/bog_hand/battler.png`
- 대상: E급 undead "늪의 손" — 습지 바닥에서 솟아오르는 썩은 팔. 발목을 잡는다.

```
drowned undead arm and torso rising out of black swamp water, waterlogged grey flesh, grasping hand, rank-E dungeon monster, full body, standing battle-ready pose with weight on one leg, slight three-quarter turn, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 코볼트 주술사

- 저장 이름: `monster/kobold_shaman/battler.png`
- 대상: E급 humanoid "코볼트 주술사" — 무리를 이끄는 주술사. 동료를 일으켜 세운다.

```
kobold shaman in bone fetishes and hide robe, raised totem staff, sickly green mana flame, rank-E dungeon monster, full body, standing battle-ready pose with weight on one leg, slight three-quarter turn, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 터널의 공포

- 저장 이름: `monster/tunnel_horror/battler.png`
- 대상: E급 beast "터널의 공포" — 폐지하철 깊은 곳에서 자란 것. 어둠 속에서만 움직인다.

```
eyeless subway tunnel predator, pale stretched hide, oversized jaws, long clawed forelimbs, rank-E dungeon monster, full body on all fours, three-quarter side view, head lowered and lunging, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 구울

- 저장 이름: `monster/ghoul/battler.png`
- 대상: D급 undead "구울" — 게이트 안에서 죽은 자가 일어선 것. 썩은 손톱이 위험하다.

```
gaunt undead ghoul, grey rotting flesh, distended jaw, elongated grasping fingers, hunched sprint, rank-D dungeon monster, full body, standing battle-ready pose with weight on one leg, slight three-quarter turn, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 하수 슬라임

- 저장 이름: `monster/sewer_slime/battler.png`
- 대상: D급 spirit "하수 슬라임" — 산성 점액 덩어리. 장비를 녹인다.

```
acidic sewer slime, dark green corrosive body, bubbling surface, dissolving metal scraps inside, rank-D dungeon monster, full body, no legs, hovering or settled in place, three-quarter view, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 마랑

- 저장 이름: `monster/dire_wolf/battler.png`
- 대상: D급 beast "마랑" — 마력에 물든 늑대. 무리 사냥에 능하다.

```
enormous dire wolf, thick black fur with frost on its ruff, lowered head, glowing pale eyes, snarling, rank-D dungeon monster, full body on all fours, three-quarter side view, head lowered and lunging, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 동굴 거미

- 저장 이름: `monster/cave_spider/battler.png`
- 대상: D급 insect "동굴 거미" — 거미줄로 발을 묶고 독니로 마무리한다.

```
giant cave spider, eight segmented legs, dark chitin with pale markings, cluster of black eyes, dripping fangs, rank-D dungeon monster, full body low to the ground on many legs, three-quarter view from slightly above, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 해골 사제

- 저장 이름: `monster/bone_priest/battler.png`
- 대상: D급 undead "해골 사제" — 죽은 뒤에도 기도를 멈추지 않는 언데드. 동료를 치유한다.

```
skeletal undead priest in rotted vestments, exposed skull, floating censer, cold blue soul flame, rank-D dungeon monster, full body, standing battle-ready pose with weight on one leg, slight three-quarter turn, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 부패 기사

- 저장 이름: `monster/rot_knight/battler.png`
- 대상: D급 undead "부패 기사" — 썩어가는 갑옷 속에서 아직도 명령을 기다리는 기사.

```
decayed undead knight in rusted pitted plate, visor half torn away, notched greatsword, rot seeping from the joints, rank-D dungeon monster, full body, standing battle-ready pose with weight on one leg, slight three-quarter turn, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 리자드맨

- 저장 이름: `monster/lizardman/battler.png`
- 대상: D급 humanoid "리자드맨" — 창을 쓰는 아인종. 무리 전술에 능하다.

```
muscular lizardman warrior, emerald scales, crested head, bone-and-hide armour, spear and buckler, rank-D dungeon monster, full body, standing battle-ready pose with weight on one leg, slight three-quarter turn, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 하피

- 저장 이름: `monster/harpy/battler.png`
- 대상: D급 beast "하피" — 절벽 위에서 급강하해 낚아채 간다. 매우 빠르다.

```
harpy with a woman’s torso and great feathered wings for arms, taloned feet, wind-torn plumage, shrieking, rank-D dungeon monster, full body on all fours, three-quarter side view, head lowered and lunging, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 거미 모체

- 저장 이름: `monster/spider_matron/battler.png`
- 대상: D급 insect "거미 모체" — 납골당 천장을 통째로 거미줄로 덮은 어미.

```
bloated spider matron, massive egg-swollen abdomen, pale banded legs, silk sacs hanging behind her, rank-D dungeon monster, full body low to the ground on many legs, three-quarter view from slightly above, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 제분기의 포식자

- 저장 이름: `monster/mill_devourer/battler.png`
- 대상: D급 golem "제분기의 포식자" — 멈춘 제분기 안에서 자란 것. 톱니와 살이 섞여 있다.

```
animated mill machinery turned devourer, grinding millstone maw, belts and gears, flour dust pouring out, rank-D dungeon monster, full body, standing heavy and planted with both feet down, slight three-quarter turn, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 임프

- 저장 이름: `monster/imp/battler.png`
- 대상: C급 demon "임프" — 하급 악마. 암흑 마법을 난사한다.

```
small red demon imp, bat wings, barbed tail, wicked grin, flicking a cinder between its claws, rank-C dungeon monster, full body, standing battle-ready pose with weight on one leg, slight three-quarter turn, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 석상 골렘

- 저장 이름: `monster/stone_golem/battler.png`
- 대상: C급 golem "석상 골렘" — 균열에서 깨어난 수호 구조물. 물리 공격이 거의 통하지 않는다.

```
statue golem of weathered temple stone, moss in its seams, blunt fists, glowing rune in its chest, rank-C dungeon monster, full body, standing heavy and planted with both feet down, slight three-quarter turn, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 주술 마녀

- 저장 이름: `monster/hex_witch/battler.png`
- 대상: C급 humanoid "주술 마녀" — 저주를 걸어 상대를 약하게 만든 뒤 천천히 죽인다.

```
hexing witch in black layered robes, wide brimmed hat, hovering cursed dolls, violet sigils around her hands, rank-C dungeon monster, full body, standing battle-ready pose with weight on one leg, slight three-quarter turn, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 심연 사냥개

- 저장 이름: `monster/abyss_hound/battler.png`
- 대상: C급 beast "심연 사냥개" — 그림자를 밟고 달려드는 사냥개. 한 번 물리면 피가 멎지 않는다.

```
abyssal hound, void-black hide, two heads of shadow, purple fire bleeding from its jaws and eyes, rank-C dungeon monster, full body on all fours, three-quarter side view, head lowered and lunging, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 균열의 감시자

- 저장 이름: `monster/rift_warden/battler.png`
- 대상: C급 demon "균열의 감시자" — 균열을 지키는 상위 악마. 전장 전체를 뒤흔든다.

```
rift warden demon, armoured insectile limbs, floating fracture-glass shards, a vertical tear of light behind it, rank-C dungeon monster, full body, standing battle-ready pose with weight on one leg, slight three-quarter turn, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 가고일

- 저장 이름: `monster/gargoyle/battler.png`
- 대상: C급 golem "가고일" — 폐성당 처마에 붙어 있다가 떨어져 내린다. 돌 같지만 날아다닌다.

```
stone gargoyle, folded granite wings, hooked beak and horns, perched and mid-wake, cracks leaking light, rank-C dungeon monster, full body, standing heavy and planted with both feet down, slight three-quarter turn, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 서리 망령

- 저장 이름: `monster/frost_revenant/battler.png`
- 대상: C급 undead "서리 망령" — 빙결 균열에서 얼어붙은 채 떠도는 망령. 닿으면 체온을 빼앗긴다.

```
frost revenant, ice-crusted corpse in frozen armour, pale blue mist pouring off it, icicle claws, rank-C dungeon monster, full body, standing battle-ready pose with weight on one leg, slight three-quarter turn, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 잿빛 군주

- 저장 이름: `monster/ash_sovereign/battler.png`
- 대상: C급 demon "잿빛 군주" — 용광로 폐구역의 주인. 식지 않은 쇳물을 그대로 두르고 있다.

```
ash sovereign demon, charcoal skin cracked with molten orange, drifting ash, crown of burnt horns, rank-C dungeon monster, full body, standing battle-ready pose with weight on one leg, slight three-quarter turn, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 성가대의 괴물

- 저장 이름: `monster/choir_abomination/battler.png`
- 대상: C급 undead "성가대의 괴물" — 폐성당의 성가대가 하나로 엉겨 붙은 것. 아직도 노래한다.

```
choir abomination, a mass of fused corpses in cathedral robes, too many singing mouths, no eyes, rank-C dungeon monster, full body, standing battle-ready pose with weight on one leg, slight three-quarter turn, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 드레이크

- 저장 이름: `monster/drake/battler.png`
- 대상: B급 dragon "드레이크" — 아직 다 자라지 않은 비룡. 그래도 숨결 한 번이면 소대가 날아간다.

```
young drake, broad scaled body, short horns, folded membrane wings, smoke curling from its nostrils, rank-B dungeon monster, full body with wings spread, three-quarter view from slightly below, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 화염 폭군

- 저장 이름: `monster/flame_tyrant/battler.png`
- 대상: B급 dragon "화염 폭군" — 둥지의 주인. 접근하는 모든 것을 재로 만든다.

```
flame tyrant dragon, magma glowing between black scales, flame roiling in its open jaws, wings spread, rank-B dungeon monster, full body with wings spread, three-quarter view from slightly below, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 와이번

- 저장 이름: `monster/wyvern/battler.png`
- 대상: B급 dragon "와이번" — 드레이크보다 작지만 더 빠르다. 하늘을 내주면 끝이다.

```
wyvern, two legs and vast membrane wings, whip tail with a venom barb, hooked wing claws, diving posture, rank-B dungeon monster, full body with wings spread, three-quarter view from slightly below, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 강철 거신

- 저장 이름: `monster/iron_colossus/battler.png`
- 대상: B급 golem "강철 거신" — 공중 요새를 지키던 병기. 한 발짝에 바닥이 꺼진다.

```
colossal iron construct, riveted plate body, furnace-glow core, piston limbs, one arm a siege hammer, rank-B dungeon monster, full body, standing heavy and planted with both feet down, slight three-quarter turn, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 폭풍룡

- 저장 이름: `monster/storm_wyrm/battler.png`
- 대상: B급 dragon "폭풍룡" — 공중 요새 잔해 위에 자리잡은 용. 날개를 펴면 구름이 갈라진다.

```
serpentine storm dragon, long coiling body, lightning arcing along its spines, storm clouds in its wake, rank-B dungeon monster, full body with wings spread, three-quarter view from slightly below, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 심연의 문지기

- 저장 이름: `monster/abyss_gatekeeper/battler.png`
- 대상: B급 demon "심연의 문지기" — 더 깊은 곳으로 가는 문 앞에 서 있다. 지나가려면 치워야 한다.

```
abyss gatekeeper demon, towering armoured figure with a sealed faceplate, chained greatsword, void seeping from its back, rank-B dungeon monster, full body, standing battle-ready pose with weight on one leg, slight three-quarter turn, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 공허 추적자

- 저장 이름: `monster/void_stalker/battler.png`
- 대상: A급 demon "공허 추적자" — 시야 밖에서만 움직인다. 보였을 때는 이미 거리가 좁혀져 있다.

```
void stalker demon, elongated black figure, no face, arms too long, reality smearing around its edges, rank-A dungeon monster, full body, standing battle-ready pose with weight on one leg, slight three-quarter turn, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 천사의 껍데기

- 저장 이름: `monster/seraph_husk/battler.png`
- 대상: A급 spirit "천사의 껍데기" — 무언가 거대한 것이 빠져나간 자리. 아직 심판만 반복한다.

```
hollow seraph husk, empty gilded armour held together by light, six ragged wings of feathers and glass, halo cracked, rank-A dungeon monster, full body, no legs, hovering or settled in place, three-quarter view, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 거신의 파편

- 저장 이름: `monster/titan_shard/battler.png`
- 대상: A급 golem "거신의 파편" — 거신 하나가 부서져 생긴 조각. 조각 하나가 건물만 하다.

```
fragment of a fallen titan, enormous broken stone limb reassembled by glowing mana, runes along the fracture lines, rank-A dungeon monster, full body, standing heavy and planted with both feet down, slight three-quarter turn, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 혈계 기사

- 저장 이름: `monster/blood_knight/battler.png`
- 대상: A급 undead "혈계 기사" — 폐왕을 섬기던 기사. 제 피를 태워 검을 휘두른다.

```
blood knight, crimson-stained plate armour, blood flowing like liquid along the blade, red mist at its feet, rank-A dungeon monster, full body, standing battle-ready pose with weight on one leg, slight three-quarter turn, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 폐왕

- 저장 이름: `monster/fallen_king/battler.png`
- 대상: A급 undead "폐왕" — 제 나라를 게이트째로 잃은 왕. 옥좌에서 내려온 적이 없다.

```
fallen undead king on his feet, tattered royal mantle over mummified armour, cracked crown, cold authority, rank-A dungeon monster, full body, standing battle-ready pose with weight on one leg, slight three-quarter turn, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 공허의 파수꾼

- 저장 이름: `monster/void_warden/battler.png`
- 대상: A급 demon "공허의 파수꾼" — 회랑 끝에 서서 들어온 것을 하나씩 지워 간다.

```
void warden, immense sentinel of layered dark plate, many burning eyes in the gaps, gravity bending around it, rank-A dungeon monster, full body, standing battle-ready pose with weight on one leg, slight three-quarter turn, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 재앙 망령

- 저장 이름: `monster/calamity_wraith/battler.png`
- 대상: S급 spirit "재앙 망령" — 게이트가 닫히지 않은 채 수십 년을 버틴 자리에서 태어난다.

```
calamity wraith, colossal spectral shroud, hollow screaming face, storm of torn cloth and spirits, rank-S dungeon monster, full body, no legs, hovering or settled in place, three-quarter view, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 공포의 집정관

- 저장 이름: `monster/dread_archon/battler.png`
- 대상: S급 demon "공포의 집정관" — 게이트 너머의 질서를 집행한다. 교섭 기록은 없다.

```
dread archon, supreme demon general in baroque black armour, enormous spread wings, halo of burning sigils, rank-S dungeon monster, full body, standing battle-ready pose with weight on one leg, slight three-quarter turn, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 고룡

- 저장 이름: `monster/elder_drake/battler.png`
- 대상: S급 dragon "고룡" — 드레이크와 같은 이름을 쓰는 것이 실례인 존재.

```
elder dragon, ancient scarred scales, broken horn, vast wings, eyes like furnaces, mountain-scale presence, rank-S dungeon monster, full body with wings spread, three-quarter view from slightly below, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 게이트의 주인

- 저장 이름: `monster/gate_sovereign/battler.png`
- 대상: S급 demon "게이트의 주인" — 정점의 게이트 최심부에 앉아 있는 것. 협회의 공식 기록에는 "관측됨"이라는 한 줄만 남아 있다.

```
gate sovereign, the master of the gates, regal demonic figure, a tear in the world as a throne behind it, rank-S dungeon monster, full body, standing battle-ready pose with weight on one leg, slight three-quarter turn, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 종말의 균열체

- 저장 이름: `monster/world_ender/battler.png`
- 대상: S급 spirit "종말의 균열체" — 재앙 균열 그 자체가 형태를 가진 것. 닫지 못하면 도시가 사라진다.

```
world ender, incomprehensible rift entity, folding geometry, light bleeding from the seams of reality, rank-S dungeon monster, full body, no legs, hovering or settled in place, three-quarter view, full transparent background, no ground shadow, anime monster design, intimidating silhouette readable at a glance, glowing eyes, detailed hide, scales or armour plating, wet specular highlights on claws and teeth, painterly digital illustration, soft airbrushed rendering with sharp accent shadows, dark low-key palette, deep shadows, average value kept low, cool night key light with warm city glow as the only accent, high contrast between the lit rim and the dark mass, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

## scene — 16:9 가로, 1024x576, 배경 일러스트 (26장)

> 이 절은 **배경 전용 네거티브**를 쓴다. 사람이 한 명이라도
> 들어가면 게이트 카드 배너로 못 쓴다.

### 뒷골목 소형 게이트

- 저장 이름: `gate/alley/scene.png`
- 대상: F급 게이트 "뒷골목 소형 게이트" — 상가 뒤편에 열린 손바닥만 한 게이트. 협회가 신규 헌터에게 가장 먼저 배정하는 현장이다. 죽는 사람도 가끔 나온다.

```
a narrow commercial back alley behind shuttered shops, air-conditioner units and stacked crates, a small shimmering rift between the walls, rank-F gate interior, deep violet darkness, creeping shadow, low key lighting, wide establishing shot of the location, empty of people, eye-level camera, detailed anime background art, matte painting, deep perspective with distinct foreground, midground and far layers, volumetric god rays, atmospheric haze, airborne dust and particles, environmental storytelling through props, debris and wear, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 근린공원 균열

- 저장 이름: `gate/park/scene.png`
- 대상: F급 게이트 "근린공원 균열" — 놀이터 모래밭 한가운데가 갈라졌다. 깊이는 얕지만 주택가와 붙어 있어 우선 순위가 높다.

```
a neighbourhood playground at dusk, swings and a sandpit split open by a glowing crack in the ground, apartment blocks behind the treeline, rank-F gate interior, warm green and ochre light, moss and soil, wide establishing shot of the location, empty of people, eye-level camera, detailed anime background art, matte painting, deep perspective with distinct foreground, midground and far layers, volumetric god rays, atmospheric haze, airborne dust and particles, environmental storytelling through props, debris and wear, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 폐자재 창고

- 저장 이름: `gate/depot/scene.png`
- 대상: F급 게이트 "폐자재 창고" — 철거를 앞둔 창고 안쪽에 생긴 게이트. 버려진 기계에 마력이 깃들어 제멋대로 움직인다.

```
the interior of a condemned materials warehouse, stacked pallets and dead machinery, a rift glowing between the shelving, rank-F gate interior, warm green and ochre light, moss and soil, wide establishing shot of the location, empty of people, eye-level camera, detailed anime background art, matte painting, deep perspective with distinct foreground, midground and far layers, volumetric god rays, atmospheric haze, airborne dust and particles, environmental storytelling through props, debris and wear, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 수로 하단

- 저장 이름: `gate/canal/scene.png`
- 대상: F급 게이트 "수로 하단" — 빗물 수로 아래쪽. 물이 고인 자리마다 점액이 자라고 있다. 냄새가 지독해 지원자가 잘 붙지 않는다.

```
the lower level of a storm drain canal, standing water and slime on the concrete, pale light from a grate overhead, rank-F gate interior, cold blue light, frost and freezing mist, wide establishing shot of the location, empty of people, eye-level camera, detailed anime background art, matte painting, deep perspective with distinct foreground, midground and far layers, volumetric god rays, atmospheric haze, airborne dust and particles, environmental storytelling through props, debris and wear, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 폐교 운동장

- 저장 이름: `gate/schoolyard/scene.png`
- 대상: F급 게이트 "폐교 운동장" — 문 닫은 초등학교 운동장 한복판. 들개 무리가 자리를 잡았고, 그중 하나가 눈에 띄게 커졌다.

```
the dirt field of an abandoned elementary school, rusted goalposts and a faded running track, a rift above the centre circle, rank-F gate interior, deep violet darkness, creeping shadow, low key lighting, wide establishing shot of the location, empty of people, eye-level camera, detailed anime background art, matte painting, deep perspective with distinct foreground, midground and far layers, volumetric god rays, atmospheric haze, airborne dust and particles, environmental storytelling through props, debris and wear, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 훈련용 게이트 · 수림

- 저장 이름: `gate/training/scene.png`
- 대상: E급 게이트 "훈련용 게이트 · 수림" — 협회가 신입 헌터 평가용으로 유지하는 저위험 게이트. 고블린 몇 마리가 전부지만, 첫 실전이라는 사실은 변하지 않는다.

```
a managed low-risk training gate in light woodland, association marker posts and tape between the trees, a calm stable rift, rank-E gate interior, warm green and ochre light, moss and soil, wide establishing shot of the location, empty of people, eye-level camera, detailed anime background art, matte painting, deep perspective with distinct foreground, midground and far layers, volumetric god rays, atmospheric haze, airborne dust and particles, environmental storytelling through props, debris and wear, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 폐채석장

- 저장 이름: `gate/quarry/scene.png`
- 대상: E급 게이트 "폐채석장" — 채굴이 끝난 뒤 방치된 채석장. 코볼트가 굴을 파고 들어앉았다. 좁은 길목마다 조잡한 함정이 깔려 있다.

```
an abandoned stone quarry, terraced rock faces and spoil heaps, crude tunnel mouths dug into the walls, rank-E gate interior, warm green and ochre light, moss and soil, wide establishing shot of the location, empty of people, eye-level camera, detailed anime background art, matte painting, deep perspective with distinct foreground, midground and far layers, volumetric god rays, atmospheric haze, airborne dust and particles, environmental storytelling through props, debris and wear, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 무너진 사당

- 저장 이름: `gate/shrine/scene.png`
- 대상: E급 게이트 "무너진 사당" — 산길 중턱의 오래된 사당 자리. 묘지 나방이 들끓고, 밤이면 등불 없이는 한 걸음도 못 뗀다.

```
a collapsed mountain shrine, toppled stone lanterns and a rotted wooden gate, moths in the lantern light, rank-E gate interior, pale gold light, drifting motes, cathedral radiance, wide establishing shot of the location, empty of people, eye-level camera, detailed anime background art, matte painting, deep perspective with distinct foreground, midground and far layers, volumetric god rays, atmospheric haze, airborne dust and particles, environmental storytelling through props, debris and wear, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 안개 습지

- 저장 이름: `gate/marsh/scene.png`
- 대상: E급 게이트 "안개 습지" — 한 치 앞이 안 보이는 습지. 발밑에서 손이 올라온다는 보고가 반복적으로 접수됐고, 전부 사실이었다.

```
a fog-blind marsh, black water between reed banks, dead trees, visibility only a few metres, rank-E gate interior, sickly green haze, dripping corrosion, miasma, wide establishing shot of the location, empty of people, eye-level camera, detailed anime background art, matte painting, deep perspective with distinct foreground, midground and far layers, volumetric god rays, atmospheric haze, airborne dust and particles, environmental storytelling through props, debris and wear, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 폐지하철 터널

- 저장 이름: `gate/tunnel/scene.png`
- 대상: E급 게이트 "폐지하철 터널" — 운행이 끊긴 구간에서 열린 게이트. 어둠 속에서 뭔가가 선로를 따라 움직인다. 조명을 켜면 멈춘다.

```
a decommissioned subway tunnel, dead rails and hanging cables, the tunnel mouth swallowed by darkness, rank-E gate interior, storm light, arcing electricity, charged air, wide establishing shot of the location, empty of people, eye-level camera, detailed anime background art, matte painting, deep perspective with distinct foreground, midground and far layers, volumetric god rays, atmospheric haze, airborne dust and particles, environmental storytelling through props, debris and wear, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 구 도심 하수도

- 저장 이름: `gate/sewer/scene.png`
- 대상: D급 게이트 "구 도심 하수도" — 도심 지하에서 열린 게이트. 산성 점액과 썩은 냄새가 가득하다. 민간 피해가 우려되어 협회가 상시 공략 대상으로 지정했다.

```
the old city sewer mains, vaulted brick tunnels, acidic green sludge on the channel floor, rank-D gate interior, sickly green haze, dripping corrosion, miasma, wide establishing shot of the location, empty of people, eye-level camera, detailed anime background art, matte painting, deep perspective with distinct foreground, midground and far layers, volumetric god rays, atmospheric haze, airborne dust and particles, environmental storytelling through props, debris and wear, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 봉인된 수림지대

- 저장 이름: `gate/forest/scene.png`
- 대상: D급 게이트 "봉인된 수림지대" — 교외 산지에 자리잡은 중형 게이트. 마랑 무리가 영역을 넓히고 있어 주변 마을 소개령이 내려졌다.

```
a sealed forest basin, enormous old-growth trunks and warded rope, territory markers torn down, rank-D gate interior, warm green and ochre light, moss and soil, wide establishing shot of the location, empty of people, eye-level camera, detailed anime background art, matte painting, deep perspective with distinct foreground, midground and far layers, volumetric god rays, atmospheric haze, airborne dust and particles, environmental storytelling through props, debris and wear, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 지하 납골당

- 저장 이름: `gate/catacomb/scene.png`
- 대상: D급 게이트 "지하 납골당" — 재개발 터파기 중 드러난 납골당. 거미줄이 천장을 통째로 덮고 있고, 그 위에서 뭔가가 내려다본다.

```
an underground ossuary exposed by excavation, stacked bone niches, the whole ceiling sheeted in webbing, rank-D gate interior, deep violet darkness, creeping shadow, low key lighting, wide establishing shot of the location, empty of people, eye-level camera, detailed anime background art, matte painting, deep perspective with distinct foreground, midground and far layers, volumetric god rays, atmospheric haze, airborne dust and particles, environmental storytelling through props, debris and wear, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 바람의 절벽

- 저장 이름: `gate/cliff/scene.png`
- 대상: D급 게이트 "바람의 절벽" — 해안 절벽에 걸린 게이트. 하피 무리가 상승 기류를 타고 내려다보다 급강하한다. 추락 사고가 가장 많은 현장이다.

```
a sea cliff gate, wind-torn rock face above crashing surf, updrafts and wheeling feathers, rank-D gate interior, storm light, arcing electricity, charged air, wide establishing shot of the location, empty of people, eye-level camera, detailed anime background art, matte painting, deep perspective with distinct foreground, midground and far layers, volumetric god rays, atmospheric haze, airborne dust and particles, environmental storytelling through props, debris and wear, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 버려진 제분소

- 저장 이름: `gate/mill/scene.png`
- 대상: D급 게이트 "버려진 제분소" — 30년 전 멈춘 제분소. 설비가 전부 돌아가고 있다는 신고가 들어왔고, 전력은 들어오지 않은 상태였다.

```
a flour mill abandoned for thirty years, every belt and millstone running with no power, flour dust in the light, rank-D gate interior, warm green and ochre light, moss and soil, wide establishing shot of the location, empty of people, eye-level camera, detailed anime background art, matte painting, deep perspective with distinct foreground, midground and far layers, volumetric god rays, atmospheric haze, airborne dust and particles, environmental storytelling through props, debris and wear, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 균열 지대 · 제3공업구

- 저장 이름: `gate/rift/scene.png`
- 대상: C급 게이트 "균열 지대 · 제3공업구" — 폐쇄된 공업단지 한복판에 생긴 C급 균열. 악마형 마수가 확인되어 단독 공략은 권장되지 않는다. 그럼에도 보상은 압도적이다.

```
a sealed third-district industrial estate, cracked tarmac between dead factories, a large unstable rift overhead, rank-C gate interior, storm light, arcing electricity, charged air, wide establishing shot of the location, empty of people, eye-level camera, detailed anime background art, matte painting, deep perspective with distinct foreground, midground and far layers, volumetric god rays, atmospheric haze, airborne dust and particles, environmental storytelling through props, debris and wear, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 용광로 폐구역

- 저장 이름: `gate/foundry/scene.png`
- 대상: C급 게이트 "용광로 폐구역" — 제철소 폐구역에 열린 C급 게이트. 내부 온도가 측정 한계를 넘어 장비가 먼저 녹는다. 화염 저항 장비는 선택이 아니다.

```
a decommissioned blast furnace hall, molten glow from the crucible, heat warping the gantries, rank-C gate interior, ember light, heat shimmer, drifting cinders, wide establishing shot of the location, empty of people, eye-level camera, detailed anime background art, matte painting, deep perspective with distinct foreground, midground and far layers, volumetric god rays, atmospheric haze, airborne dust and particles, environmental storytelling through props, debris and wear, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 폐성당

- 저장 이름: `gate/cathedral/scene.png`
- 대상: C급 게이트 "폐성당" — 한밤중에 종이 울려 발견된 게이트. 안에서는 아직도 성가가 들리고, 노래하는 것들은 사람 모양이 아니다.

```
the nave of a derelict cathedral at night, broken rose window, candles still burning, choir stalls, rank-C gate interior, pale gold light, drifting motes, cathedral radiance, wide establishing shot of the location, empty of people, eye-level camera, detailed anime background art, matte painting, deep perspective with distinct foreground, midground and far layers, volumetric god rays, atmospheric haze, airborne dust and particles, environmental storytelling through props, debris and wear, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 빙결 균열

- 저장 이름: `gate/glacier/scene.png`
- 대상: C급 게이트 "빙결 균열" — 한여름에 도로가 얼어붙어 발견됐다. 내부는 영하 60도로 유지되며, 얼어 죽은 선행 공략조가 그대로 서 있다.

```
a frozen rift interior at minus sixty, blue ice walls and frozen figures still standing where they died, rank-C gate interior, cold blue light, frost and freezing mist, wide establishing shot of the location, empty of people, eye-level camera, detailed anime background art, matte painting, deep perspective with distinct foreground, midground and far layers, volumetric god rays, atmospheric haze, airborne dust and particles, environmental storytelling through props, debris and wear, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 용의 둥지

- 저장 이름: `gate/nest/scene.png`
- 대상: B급 게이트 "용의 둥지" — 국내에서 확인된 가장 깊은 B급 게이트. 비룡이 서식하며, 내부에서 확인된 열원은 기존 측정 장비의 한계를 넘었다.

```
a deep dragon nest cavern, enormous claw-scored stone, cracked eggshells, magma veins in the floor, rank-B gate interior, ember light, heat shimmer, drifting cinders, wide establishing shot of the location, empty of people, eye-level camera, detailed anime background art, matte painting, deep perspective with distinct foreground, midground and far layers, volumetric god rays, atmospheric haze, airborne dust and particles, environmental storytelling through props, debris and wear, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 공중 요새 잔해

- 저장 이름: `gate/citadel/scene.png`
- 대상: B급 게이트 "공중 요새 잔해" — 상공 300미터에 떠 있는 구조물. 어디서 왔는지는 아무도 모른다. 진입은 헬기로 하고, 퇴각 수단은 각자 마련해야 한다.

```
the wreck of a flying fortress three hundred metres up, broken stone battlements adrift in open sky, clouds below, rank-B gate interior, storm light, arcing electricity, charged air, wide establishing shot of the location, empty of people, eye-level camera, detailed anime background art, matte painting, deep perspective with distinct foreground, midground and far layers, volumetric god rays, atmospheric haze, airborne dust and particles, environmental storytelling through props, debris and wear, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 심연의 입구

- 저장 이름: `gate/abyssgate/scene.png`
- 대상: B급 게이트 "심연의 입구" — B급으로 분류되어 있지만, 측정값은 계속 올라가는 중이다. 이 문 너머부터는 A급 인가 없이 들어갈 수 없다.

```
the mouth of the abyss, an immense doorway of black stone, the measured readings still climbing, nothing visible beyond, rank-B gate interior, deep violet darkness, creeping shadow, low key lighting, wide establishing shot of the location, empty of people, eye-level camera, detailed anime background art, matte painting, deep perspective with distinct foreground, midground and far layers, volumetric god rays, atmospheric haze, airborne dust and particles, environmental storytelling through props, debris and wear, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 폐왕의 옥좌

- 저장 이름: `gate/throne/scene.png`
- 대상: A급 게이트 "폐왕의 옥좌" — 게이트 안에 나라 하나가 통째로 들어 있다. 이미 멸망한 나라이고, 왕은 아직 옥좌에 앉아 있다.

```
the throne hall of a dead kingdom inside the gate, vast ruined court, a crowned figure still seated at the far end, rank-A gate interior, deep violet darkness, creeping shadow, low key lighting, wide establishing shot of the location, empty of people, eye-level camera, detailed anime background art, matte painting, deep perspective with distinct foreground, midground and far layers, volumetric god rays, atmospheric haze, airborne dust and particles, environmental storytelling through props, debris and wear, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 공허의 회랑

- 저장 이름: `gate/void/scene.png`
- 대상: A급 게이트 "공허의 회랑" — 들어간 사람의 기록이 남지 않는 게이트. 돌아온 헌터들은 안에서 보낸 시간을 전부 다르게 기억한다.

```
a corridor of the void, floating fragments of architecture, no floor and no horizon, time reading differently at each step, rank-A gate interior, deep violet darkness, creeping shadow, low key lighting, wide establishing shot of the location, empty of people, eye-level camera, detailed anime background art, matte painting, deep perspective with distinct foreground, midground and far layers, volumetric god rays, atmospheric haze, airborne dust and particles, environmental storytelling through props, debris and wear, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 정점의 게이트

- 저장 이름: `gate/apex/scene.png`
- 대상: S급 게이트 "정점의 게이트" — 국내에서 확인된 유일한 S급. 입구 반경 2km가 통제 구역이며, 공략 허가는 아직 누구에게도 내려지지 않았다.

```
the apex gate, a colossal rift standing over a two-kilometre exclusion zone, unapproved and untouched, rank-S gate interior, pale gold light, drifting motes, cathedral radiance, wide establishing shot of the location, empty of people, eye-level camera, detailed anime background art, matte painting, deep perspective with distinct foreground, midground and far layers, volumetric god rays, atmospheric haze, airborne dust and particles, environmental storytelling through props, debris and wear, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

### 재앙 균열

- 저장 이름: `gate/calamity/scene.png`
- 대상: S급 게이트 "재앙 균열" — 닫히지 않는 균열. 넓어지는 속도가 측정될 정도로 빠르다. 여기서 실패하면 다음 기회는 없다는 뜻이다.

```
a calamity rift that will not close, the tear visibly widening, the landscape pulling into it, rank-S gate interior, ember light, heat shimmer, drifting cinders, wide establishing shot of the location, empty of people, eye-level camera, detailed anime background art, matte painting, deep perspective with distinct foreground, midground and far layers, volumetric god rays, atmospheric haze, airborne dust and particles, environmental storytelling through props, debris and wear, anime key visual, modern Japanese TV anime production quality, light novel adaptation art style, strong rim light, cinematic contrast, modern urban fantasy, present-day South Korea gate-hunter setting, highly detailed, official artwork, masterpiece
```

