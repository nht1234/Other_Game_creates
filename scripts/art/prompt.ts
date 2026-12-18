/**
 * 생성 프롬프트 재료.
 *
 * 목표 화풍은 **2020년대 라이트노벨 원작 TV 애니메이션의 키 비주얼**이다.
 * (전생슬 · 나혼렙 · 던만추 계열)
 *
 * 지금 자리를 채우고 있는 SVG는 그때까지 게임이 돌아가게 하는 임시물이다.
 * 이미지 모델로 같은 자리를 채울 때 **화풍이 튀지 않도록** 프롬프트 문장을
 * 여기 한 군데서만 만든다. art-report 와 gen-art 가 같은 걸 쓴다.
 */

import type { ArtSlot } from '../../src/core/art.ts';

/** 모든 그림이 한 작품에서 나온 것처럼 보이게 하는 공통 지시문 */
export const STYLE = [
  'anime key visual, modern Japanese TV anime production quality',
  'light novel adaptation art style, 2020s digital cel animation',
  'crisp clean line art with varying line weight',
  'two-tone cel shading with sharp shadow edges, soft gradient on skin',
  'large expressive anime eyes with layered iris and highlights',
  'glossy hair with angel-ring highlight',
  'strong rim light from behind, cinematic contrast',
  'detailed costume with straps, buckles and fabric folds',
  'modern urban fantasy, present-day Seoul gate-hunter setting',
  'highly detailed, official artwork, masterpiece',
].join(', ');

/** 이미지 모델에 같이 넣는 금지어 */
export const NEGATIVE = [
  '3d render',
  'photorealistic',
  'western cartoon',
  'chibi',
  'rough sketch',
  'flat vector',
  'text',
  'watermark',
  'signature',
  'extra limbs',
  'extra fingers',
  'blurry',
  'jpeg artifacts',
  'lowres',
].join(', ');

export const SLOT_PROMPT: Record<ArtSlot, string> = {
  portrait:
    'bust portrait, chest up, three-quarter view, looking at the viewer, simple dark gradient background',
  battler:
    'full body, standing battle-ready pose with weight on one leg, slight three-quarter turn, full transparent background, no ground shadow',
  icon: 'single game item icon, centered object, clean silhouette, plain dark background',
  scene:
    'wide anime background painting, no characters, layered depth, atmospheric light shafts, painted sky',
  effect:
    'anime VFX sprite on fully transparent background, hand-drawn effect animation frame, bright core with sharp falloff',
};

export const SLOT_SPEC: Record<ArtSlot, string> = {
  portrait: '1:1 정사각, 512x512, 상반신',
  battler: '3:4 세로, 512x683, 전신, 배경 투명 (PNG)',
  icon: '1:1 정사각, 128x128, 단순한 실루엣',
  scene: '16:9 가로, 1024x576, 배경 일러스트',
  effect: '1:1 또는 애니메이션 GIF, 투명 배경',
};

export const CLASS_SUBJECT: Record<string, string> = {
  blade:
    'young male hunter swordsman, short black hair, black tactical coat over a high collar, mana-wreathed longsword held low',
  mage: 'young female elemental mage, long violet hair, hooded technical coat, floating runic sigils around her staff',
  guardian:
    'broad-shouldered shield bearer in heavy plate, tower shield planted on the ground, calm determined face',
  assassin:
    'lean hooded knife fighter, dark purple bodysuit, low crouch, shadow clinging to twin daggers',
  healer:
    'gentle female support caster, long golden hair, white and gold robe, warm light gathering in cupped hands',
};

export const FAMILY_SUBJECT: Record<string, string> = {
  humanoid: 'feral humanoid monster with pointed ears',
  beast: 'four-legged predatory beast with glowing eyes',
  undead: 'undead revenant wrapped in tattered cloth',
  demon: 'horned winged demon',
  golem: 'towering stone-and-metal construct with a glowing core',
  insect: 'giant chitinous insectoid monster',
  spirit: 'floating formless mana spirit, translucent',
  dragon: 'scaled draconic monster with membrane wings',
};

export function promptFor(slot: ArtSlot, subject: string): string {
  return `${subject}, ${SLOT_PROMPT[slot]}, ${STYLE}`;
}
