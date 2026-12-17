/**
 * 생성 프롬프트 재료.
 *
 * 지금 들어가 있는 그림은 전부 scripts/gen-art.ts 가 만든 SVG다.
 * 나중에 이미지 모델로 같은 자리를 다시 채울 때 **화풍이 튀지 않도록**
 * 프롬프트 문장을 여기 한 군데서만 만든다.
 * (art-report 와 gen-art 가 같은 걸 쓴다)
 */

import type { ArtSlot } from '../../src/core/art.ts';

/** 모든 그림이 한 세계에서 나온 것처럼 보이게 하는 공통 지시문 */
export const STYLE = [
  'semi-realistic painterly game art',
  'modern urban fantasy, present-day Seoul gate-hunter setting',
  'dark desaturated palette with one saturated accent light',
  'dramatic rim lighting, cinematic contrast',
  'clean readable silhouette, no text, no watermark, no signature',
].join(', ');

export const SLOT_PROMPT: Record<ArtSlot, string> = {
  portrait: 'bust portrait, chest up, facing camera three-quarter, plain dark background',
  battler:
    'full body, standing combat-ready pose, centered, transparent background, no ground shadow baked in',
  icon: 'single flat icon, centered object, simple silhouette, solid dark background',
  scene: 'wide environment establishing shot, no characters, atmospheric haze',
  effect:
    'VFX sprite on fully transparent background, radial burst shape, bright core and soft falloff',
};

export const SLOT_SPEC: Record<ArtSlot, string> = {
  portrait: '1:1 정사각, 512x512, 상반신',
  battler: '3:4 세로, 512x683, 전신, 배경 투명',
  icon: '1:1 정사각, 128x128, 단순한 실루엣',
  scene: '16:9 가로, 1024x576, 배경 일러스트',
  effect: '1:1 또는 애니메이션 GIF, 투명 배경',
};

export const CLASS_SUBJECT: Record<string, string> = {
  blade: 'male swordsman in a black tactical coat, mana-wreathed longsword',
  mage: 'female elemental mage in a long technical coat, floating runic sigils',
  guardian: 'heavily armored shield bearer, tower shield planted, stoic',
  assassin: 'hooded knife fighter, low crouch, shadow clinging to the blade',
  healer: 'serene support caster, warm light gathering in cupped hands',
};

export const FAMILY_SUBJECT: Record<string, string> = {
  humanoid: 'feral humanoid monster',
  beast: 'predatory beast',
  undead: 'undead creature',
  demon: 'demonic creature',
  golem: 'stone-and-metal construct',
  insect: 'giant insectoid monster',
  spirit: 'formless mana spirit',
  dragon: 'draconic monster',
};

export function promptFor(slot: ArtSlot, subject: string): string {
  return `${subject}, ${SLOT_PROMPT[slot]}, ${STYLE}`;
}
