/**
 * 생성 프롬프트 재료.
 *
 * 목표 화풍은 **2020년대 라이트노벨 원작 TV 애니메이션의 키 비주얼**이다.
 * (전생슬 · 나혼렙 · 던만추 계열)
 *
 * 지금 자리를 채우고 있는 SVG는 그때까지 게임이 돌아가게 하는 임시물이다.
 * 이미지 모델로 같은 자리를 채울 때 **화풍이 튀지 않도록** 프롬프트 문장을
 * 여기 한 군데서만 만든다. art-report 와 gen-art 가 같은 걸 쓴다.
 *
 * 주의: 스타일 지시문을 슬롯 구분 없이 전부 이어 붙이면 안 된다.
 * 배경 그림에 "커다란 눈동자", "옷 주름" 을 붙이면 모델이 '사람 없는 배경'
 * 이라는 지시를 무시하고 인물을 집어넣는다. 그래서 공통(BASE)과
 * 인물/괴물/배경을 나눠 둔다.
 */

import type { ArtSlot } from '../../src/core/art.ts';
import type { Element, Rank } from '../../src/core/types.ts';

/** 어떤 종류의 그림인가. 붙일 스타일 지시문이 달라진다. */
export type SubjectKind = 'character' | 'creature' | 'scene' | 'object' | 'effect';

/**
 * 모든 그림에 공통으로 붙는 지시문.
 *
 * 'cel shading' 과 'clean line art' 는 뺐다. 채택된 첫 그림이 선화 없는
 * 회화풍이었는데 여기에 셀 지시문이 남아 있으면 프롬프트가 자기들끼리
 * 싸운다. 모델은 그럴 때 둘 다 어설프게 섞은 것을 내놓는다.
 */
export const STYLE_BASE = [
  'anime key visual, modern Japanese TV anime production quality',
  'light novel adaptation art style',
  'strong rim light, cinematic contrast',
  'modern urban fantasy, present-day South Korea gate-hunter setting',
  'highly detailed, official artwork, masterpiece',
].join(', ');

/**
 * 받아들인 첫 AI 그림(검사 초상)에서 뽑아낸 '우리 화풍'.
 *
 * 다섯 장이 한 화면에 나란히 서므로, 톤이 어긋나면 한 작품으로 안 보인다.
 * 색상은 계열마다 달라야 하니 여기서 고정하지 않는다. 고정하는 것은
 * **밝기와 마감**이다. 실제로 측정한 값: 주요 색이 전부 206~213° 의
 * 푸른 계열, 채도 0.4 안팎, 평균 명도 0.28. 즉 어둡고 차분하다.
 *
 * 한 가지 더. 프롬프트는 'cel shading, clean line art' 를 요구했는데
 * 돌아온 그림은 선화 없는 회화풍이었고, 그쪽이 채택됐다. 말과 결과가
 * 다르면 결과를 따른다.
 */
export const SET_LOOK = [
  'painterly digital illustration, soft airbrushed rendering with sharp accent shadows',
  'dark low-key palette, deep shadows, average value kept low',
  'cool night key light with warm city glow as the only accent',
  'high contrast between the lit rim and the dark mass',
].join(', ');

/** 사람(헌터)에게만 붙는 지시문 */
export const STYLE_CHARACTER = [
  'soft gradient on skin',
  'large expressive anime eyes with layered iris and specular highlights',
  'glossy hair with angel-ring highlight',
  'detailed costume with straps, buckles and fabric folds',
  SET_LOOK,
].join(', ');

/** 몬스터에게 붙는 지시문. 사람 눈·머리카락 지시문은 빼야 한다 — 슬라임에 눈동자 작화를 요구하면 사람 얼굴이 박힌다. */
export const STYLE_CREATURE = [
  'anime monster design, intimidating silhouette readable at a glance',
  'glowing eyes, detailed hide, scales or armour plating',
  'wet specular highlights on claws and teeth',
  SET_LOOK,
].join(', ');

/** 배경에 붙는 지시문 */
export const STYLE_SCENE = [
  'detailed anime background art, matte painting',
  'deep perspective with distinct foreground, midground and far layers',
  'volumetric god rays, atmospheric haze, airborne dust and particles',
  'environmental storytelling through props, debris and wear',
].join(', ');

/** 아이템 아이콘 */
export const STYLE_OBJECT = [
  'anime game item icon, single object centered',
  'clean readable silhouette, soft inner glow',
].join(', ');

/** 스킬 이펙트 */
export const STYLE_EFFECT = [
  'hand-drawn anime VFX frame, sakuga effect animation',
  'bright core with sharp falloff, debris and spark particles',
].join(', ');

const STYLE_OF: Record<SubjectKind, string> = {
  character: `${STYLE_CHARACTER}, ${STYLE_BASE}`,
  creature: `${STYLE_CREATURE}, ${STYLE_BASE}`,
  scene: `${STYLE_SCENE}, ${STYLE_BASE}`,
  object: `${STYLE_OBJECT}, ${STYLE_BASE}`,
  effect: `${STYLE_EFFECT}, ${STYLE_BASE}`,
};

/** 프롬프트집 머리말에 그대로 싣는다. */
export const STYLE_BLOCKS: { kind: SubjectKind; label: string; text: string }[] = [
  { kind: 'character', label: '인물(헌터) — portrait · battler', text: STYLE_OF.character },
  { kind: 'creature', label: '몬스터 — portrait · battler', text: STYLE_OF.creature },
  { kind: 'scene', label: '배경 — scene', text: STYLE_OF.scene },
];

/** 하위 호환: 예전에 STYLE 하나만 쓰던 자리 */
export const STYLE = STYLE_BASE;

/** 이미지 모델에 같이 넣는 금지어 */
export const NEGATIVE = [
  '3d render',
  'photorealistic',
  'western cartoon',
  'chibi',
  'rough sketch',
  'flat vector',
  'text',
  'letters',
  'watermark',
  'signature',
  'extra limbs',
  'extra fingers',
  'blurry',
  'jpeg artifacts',
  'lowres',
].join(', ');

/** 배경에는 사람이 들어가면 안 된다. 금지어를 더 건다. */
export const NEGATIVE_SCENE = [
  NEGATIVE,
  'person',
  'people',
  'character',
  'human figure',
  'silhouette of a person',
  'portrait',
].join(', ');

export const SLOT_PROMPT: Record<ArtSlot, string> = {
  portrait:
    'bust portrait, chest up, three-quarter view, looking at the viewer, simple dark gradient background',
  battler:
    'full body, standing battle-ready pose with weight on one leg, slight three-quarter turn, full transparent background, no ground shadow',
  icon: 'single game item icon, centered object, clean silhouette, plain dark background',
  scene:
    'wide establishing shot of the location, empty of people, eye-level camera',
  effect:
    'single VFX sprite on fully transparent background, no background elements',
};

/**
 * 입상 자세는 **체형**에 따라 달라야 한다.
 *
 * 'weight on one leg' 는 사람에게나 맞는 말이다. 슬라임한테 한쪽 다리에
 * 무게를 실으라고 하면 모델은 없는 다리를 만들어 낸다. 실제로 그렇게 나온다.
 * 그래서 계열에서 체형을 뽑아 자세 문장을 갈아 끼운다.
 */
export type Build =
  | 'biped'
  | 'quadruped'
  | 'crawler'
  | 'amorphous'
  | 'construct'
  | 'winged'
  | 'rooted';

export const BUILD_OF: Record<string, Build> = {
  humanoid: 'biped',
  undead: 'biped',
  demon: 'biped',
  golem: 'construct',
  beast: 'quadruped',
  insect: 'crawler',
  spirit: 'amorphous',
  dragon: 'winged',
};

/**
 * 계열은 너무 거칠다. 같은 계열 안에서 몸꼴이 아주 다른 녀석들이 있다.
 *
 * 하피는 beast 라서 '네 발로 엎드려'가 나왔고, 묘지 나방은 insect 라서
 * '여러 다리로 땅에 붙어'가 나왔다. 둘 다 날개로 나는 것들이다.
 * 늪의 손은 undead 라서 '한쪽 다리에 무게를 싣고'가 나왔는데
 * 애초에 다리가 없는 팔뚝이다. 이런 것만 여기서 덮어쓴다.
 */
export const BUILD_OVERRIDE: Record<string, Build> = {
  grave_moth: 'winged', // 나방이다. 날개로 난다
  harpy: 'winged', // 팔이 날개다
  gargoyle: 'winged', // 석상이지만 날개를 편다
  seraph_husk: 'winged', // 여섯 날개
  imp: 'winged', // 박쥐 날개로 떠 있다
  dread_archon: 'winged', // 거대한 날개
  bog_hand: 'rooted', // 늪 바닥에서 솟은 팔. 다리가 없다
};

/** 체형을 정하는 단 하나의 자리. id 가 먼저, 없으면 계열. */
export function buildOf(id?: string, family?: string): Build | undefined {
  if (id !== undefined && BUILD_OVERRIDE[id] !== undefined) return BUILD_OVERRIDE[id];
  return family !== undefined ? BUILD_OF[family] : undefined;
}

/** 태그형(SD) 자세 문장 */
export const BATTLER_POSE: Record<Build, string> = {
  biped: 'full body, standing battle-ready pose with weight on one leg, slight three-quarter turn',
  quadruped: 'full body on all fours, three-quarter side view, head lowered and lunging',
  crawler: 'full body low to the ground on many legs, three-quarter view from slightly above',
  amorphous: 'full body, no legs, hovering or settled in place, three-quarter view',
  construct: 'full body, standing heavy and planted with both feet down, slight three-quarter turn',
  winged: 'full body with wings spread, three-quarter view from slightly below',
  rooted:
    'upper body only, rising out of a shallow pool of black water, no legs and no lower body, three-quarter view, one hand reaching forward',
};

/**
 * 초상 구도도 체형을 탄다.
 * 머리가 없는 것에게 '머리를 클로즈업'이라고 하면 모델이 머리를 만들어 낸다.
 */
export const PORTRAIT_FOCUS: Partial<Record<Build, string>> = {
  amorphous:
    'close up on the upper mass and its glowing core, no head, three-quarter view, simple dark gradient background',
  rooted:
    'close up on the head, shoulders and the grasping hand, three-quarter view, simple dark gradient background',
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
  mage: 'young female elemental mage, long violet hair, hooded technical coat, floating runic sigils around her staff, violet mana glow as the accent light',
  guardian:
    'broad-shouldered shield bearer in heavy plate, tower shield planted on the ground, calm determined face, pale steel and amber lamplight as the accent',
  assassin:
    'lean hooded knife fighter, dark purple bodysuit, low crouch, shadow clinging to twin daggers, cold magenta edge light as the accent',
  healer:
    'gentle female support caster, long golden hair, white and gold robe, warm light gathering in cupped hands, warm gold glow as the accent against the dark',
};

/** 계열 기본값. MONSTER_SUBJECT 에 없는 몬스터가 생겨도 멈추지 않게. */
export const FAMILY_SUBJECT: Record<string, string> = {
  humanoid: 'feral humanoid monster with pointed ears and crude weapons',
  beast: 'four-legged predatory beast with glowing eyes',
  undead: 'undead revenant wrapped in tattered grave cloth',
  demon: 'horned winged demon with burning eyes',
  golem: 'towering stone-and-metal construct with a glowing core',
  insect: 'giant chitinous insectoid monster',
  spirit: 'floating translucent mana spirit',
  dragon: 'scaled draconic monster with membrane wings',
};

/**
 * 몬스터별 소재.
 *
 * 계열 문장만 쓰면 고블린 · 고블린 궁수 · 고블린 두목이 **똑같은 프롬프트**가
 * 되어 같은 그림 세 장이 나온다. 그래서 52마리를 따로 적는다.
 */
export const MONSTER_SUBJECT: Record<string, string> = {
  // F
  slime_blob: 'translucent gelatinous slime blob, jiggling dome body, swallowed debris floating inside, two simple glowing eye dots',
  stray_hound: 'mangy feral stray dog, matted grey fur, ribs showing, bared yellow teeth, faint mana glow in its eyes',
  moss_crawler: 'fat moss-covered grub the size of a dog, damp green carapace, mandibles, segmented body',
  dust_wisp: 'small floating dust spirit, swirling grey motes around a dim core, trailing wisps',
  scrap_puppet: 'crude puppet assembled from scrap metal and junk, mismatched limbs, single flickering lamp eye',
  // 'king' 이라는 단어를 넣었더니 모델이 왕관 쓴 사람을 그려 왔다. 개라고 못박는다.
  alley_king:
    'enormous alpha stray dog, twice the size of a normal dog, hulking four-legged beast, scarred muzzle, torn ear, thick matted mane, no crown and no clothing',
  sludge_mother: 'bloated dark sludge creature, dripping viscous body, smaller slimes budding off its mass',
  // E
  goblin: 'small green goblin, pointed ears, loincloth and scavenged leather, rusty cleaver, cunning sneer',
  goblin_archer: 'lean green goblin archer, crude shortbow drawn, quiver of bone-tipped arrows, squinting aim',
  cave_rat: 'enormous cave rat, wet grey fur, long naked tail, chisel incisors, red eyes',
  goblin_chief: 'hulking goblin chieftain, scarred green skin, bone trophies and stolen pauldron, massive cleaver, roaring',
  kobold: 'small reptilian kobold, russet scales, snout and horns, mining pick, hunched posture',
  grave_moth: 'giant graveyard moth, dusty grey wings with eyespot markings, feathered antennae, fur-covered thorax',
  bog_hand: 'drowned undead arm and torso rising out of black swamp water, waterlogged grey flesh, grasping hand',
  kobold_shaman: 'kobold shaman in bone fetishes and hide robe, raised totem staff, sickly green mana flame',
  tunnel_horror: 'eyeless subway tunnel predator, pale stretched hide, oversized jaws, long clawed forelimbs',
  // D
  ghoul: 'gaunt undead ghoul, grey rotting flesh, distended jaw, elongated grasping fingers, hunched sprint',
  sewer_slime: 'acidic sewer slime, dark green corrosive body, bubbling surface, dissolving metal scraps inside',
  dire_wolf: 'enormous dire wolf, thick black fur with frost on its ruff, lowered head, glowing pale eyes, snarling',
  cave_spider: 'giant cave spider, eight segmented legs, dark chitin with pale markings, cluster of black eyes, dripping fangs',
  bone_priest: 'skeletal undead priest in rotted vestments, exposed skull, floating censer, cold blue soul flame',
  rot_knight: 'decayed undead knight in rusted pitted plate, visor half torn away, notched greatsword, rot seeping from the joints',
  lizardman: 'muscular lizardman warrior, emerald scales, crested head, bone-and-hide armour, spear and buckler',
  harpy: 'harpy with a woman’s torso and great feathered wings for arms, taloned feet, wind-torn plumage, shrieking',
  spider_matron: 'bloated spider matron, massive egg-swollen abdomen, pale banded legs, silk sacs hanging behind her',
  mill_devourer: 'animated mill machinery turned devourer, grinding millstone maw, belts and gears, flour dust pouring out',
  // C
  imp: 'small red demon imp, bat wings, barbed tail, wicked grin, flicking a cinder between its claws',
  stone_golem: 'statue golem of weathered temple stone, moss in its seams, blunt fists, glowing rune in its chest',
  hex_witch: 'hexing witch in black layered robes, wide brimmed hat, hovering cursed dolls, violet sigils around her hands',
  abyss_hound: 'abyssal hound, void-black hide, two heads of shadow, purple fire bleeding from its jaws and eyes',
  rift_warden: 'rift warden demon, armoured insectile limbs, floating fracture-glass shards, a vertical tear of light behind it',
  gargoyle: 'stone gargoyle, folded granite wings, hooked beak and horns, perched and mid-wake, cracks leaking light',
  frost_revenant: 'frost revenant, ice-crusted corpse in frozen armour, pale blue mist pouring off it, icicle claws',
  ash_sovereign: 'ash sovereign demon, charcoal skin cracked with molten orange, drifting ash, crown of burnt horns',
  choir_abomination: 'choir abomination, a mass of fused corpses in cathedral robes, too many singing mouths, no eyes',
  // B
  drake: 'young drake, broad scaled body, short horns, folded membrane wings, smoke curling from its nostrils',
  flame_tyrant: 'flame tyrant dragon, magma glowing between black scales, flame roiling in its open jaws, wings spread',
  wyvern: 'wyvern, two legs and vast membrane wings, whip tail with a venom barb, hooked wing claws, diving posture',
  iron_colossus: 'colossal iron construct, riveted plate body, furnace-glow core, piston limbs, one arm a siege hammer',
  storm_wyrm: 'serpentine storm dragon, long coiling body, lightning arcing along its spines, storm clouds in its wake',
  abyss_gatekeeper: 'abyss gatekeeper demon, towering armoured figure with a sealed faceplate, chained greatsword, void seeping from its back',
  // A
  void_stalker: 'void stalker demon, elongated black figure, no face, arms too long, reality smearing around its edges',
  seraph_husk: 'hollow seraph husk, empty gilded armour held together by light, six ragged wings of feathers and glass, halo cracked',
  titan_shard: 'fragment of a fallen titan, enormous broken stone limb reassembled by glowing mana, runes along the fracture lines',
  blood_knight: 'blood knight, crimson-stained plate armour, blood flowing like liquid along the blade, red mist at its feet',
  fallen_king: 'fallen undead king on his feet, tattered royal mantle over mummified armour, cracked crown, cold authority',
  void_warden: 'void warden, immense sentinel of layered dark plate, many burning eyes in the gaps, gravity bending around it',
  // S
  calamity_wraith: 'calamity wraith, colossal spectral shroud, hollow screaming face, storm of torn cloth and spirits',
  dread_archon: 'dread archon, supreme demon general in baroque black armour, enormous spread wings, halo of burning sigils',
  elder_drake: 'elder dragon, ancient scarred scales, broken horn, vast wings, eyes like furnaces, mountain-scale presence',
  gate_sovereign: 'gate sovereign, the master of the gates, regal demonic figure, a tear in the world as a throne behind it',
  world_ender: 'world ender, incomprehensible rift entity, folding geometry, light bleeding from the seams of reality',
};

/** 배경 모티프 기본값 */
export const MOTIF_SCENE: Record<string, string> = {
  city: 'back-alley urban canyon, concrete and signage, tangled wiring',
  forest: 'dense overgrown woodland, tall trunks, shafts of light through the canopy',
  water: 'flooded channel, standing water, dripping concrete',
  industrial: 'abandoned industrial interior, gantries, rusted machinery',
  ruin: 'collapsed stone architecture, broken columns, scattered rubble',
  ice: 'frozen cavern, blue ice walls, frost haze',
  cave: 'natural rock cavern, stalactites, narrow passages',
  void: 'impossible void space, floating fragments, no horizon',
};

/** 속성이 배경의 색·공기를 정한다. */
export const ELEMENT_MOOD: Record<Element, string> = {
  physical: 'neutral daylight, dust in the air',
  fire: 'ember light, heat shimmer, drifting cinders',
  ice: 'cold blue light, frost and freezing mist',
  lightning: 'storm light, arcing electricity, charged air',
  earth: 'warm green and ochre light, moss and soil',
  shadow: 'deep violet darkness, creeping shadow, low key lighting',
  holy: 'pale gold light, drifting motes, cathedral radiance',
  poison: 'sickly green haze, dripping corrosion, miasma',
};

/** 게이트별 장소 묘사. 같은 모티프여도 장소가 달라야 배너가 구분된다. */
export const GATE_SUBJECT: Record<string, string> = {
  gate_alley: 'a narrow commercial back alley behind shuttered shops, air-conditioner units and stacked crates, a small shimmering rift between the walls',
  gate_park: 'a neighbourhood playground at dusk, swings and a sandpit split open by a glowing crack in the ground, apartment blocks behind the treeline',
  gate_depot: 'the interior of a condemned materials warehouse, stacked pallets and dead machinery, a rift glowing between the shelving',
  gate_canal: 'the lower level of a storm drain canal, standing water and slime on the concrete, pale light from a grate overhead',
  gate_schoolyard: 'the dirt field of an abandoned elementary school, rusted goalposts and a faded running track, a rift above the centre circle',
  gate_training: 'a managed low-risk training gate in light woodland, association marker posts and tape between the trees, a calm stable rift',
  gate_quarry: 'an abandoned stone quarry, terraced rock faces and spoil heaps, crude tunnel mouths dug into the walls',
  gate_shrine: 'a collapsed mountain shrine, toppled stone lanterns and a rotted wooden gate, moths in the lantern light',
  gate_marsh: 'a fog-blind marsh, black water between reed banks, dead trees, visibility only a few metres',
  gate_tunnel: 'a decommissioned subway tunnel, dead rails and hanging cables, the tunnel mouth swallowed by darkness',
  gate_sewer: 'the old city sewer mains, vaulted brick tunnels, acidic green sludge on the channel floor',
  gate_forest: 'a sealed forest basin, enormous old-growth trunks and warded rope, territory markers torn down',
  gate_catacomb: 'an underground ossuary exposed by excavation, stacked bone niches, the whole ceiling sheeted in webbing',
  gate_cliff: 'a sea cliff gate, wind-torn rock face above crashing surf, updrafts and wheeling feathers',
  gate_mill: 'a flour mill abandoned for thirty years, every belt and millstone running with no power, flour dust in the light',
  gate_rift: 'a sealed third-district industrial estate, cracked tarmac between dead factories, a large unstable rift overhead',
  gate_foundry: 'a decommissioned blast furnace hall, molten glow from the crucible, heat warping the gantries',
  gate_cathedral: 'the nave of a derelict cathedral at night, broken rose window, candles still burning, choir stalls',
  gate_glacier: 'a frozen rift interior at minus sixty, blue ice walls and frozen figures still standing where they died',
  gate_nest: 'a deep dragon nest cavern, enormous claw-scored stone, cracked eggshells, magma veins in the floor',
  gate_citadel: 'the wreck of a flying fortress three hundred metres up, broken stone battlements adrift in open sky, clouds below',
  gate_abyssgate: 'the mouth of the abyss, an immense doorway of black stone, the measured readings still climbing, nothing visible beyond',
  gate_throne: 'the throne hall of a dead kingdom inside the gate, vast ruined court, a crowned figure still seated at the far end',
  gate_void: 'a corridor of the void, floating fragments of architecture, no floor and no horizon, time reading differently at each step',
  gate_apex: 'the apex gate, a colossal rift standing over a two-kilometre exclusion zone, unapproved and untouched',
  gate_calamity: 'a calamity rift that will not close, the tear visibly widening, the landscape pulling into it',
};

/** 헌터 직업 소재 */
export function classSubject(id: string): string {
  const base = CLASS_SUBJECT[id] ?? 'awakened hunter';
  return `${base}, modern-day South Korean gate hunter`;
}

/**
 * 몬스터 소재.
 *
 * 한국어 이름은 프롬프트에 넣지 않는다. 금지어에 `text` 가 들어가 있는데
 * 프롬프트로 한글 이름을 주면 모델이 간판·글자를 그려 넣으려 든다.
 * 이름은 프롬프트집의 '대상' 줄에만 남긴다.
 */
export function monsterSubject(m: { id: string; family: string; rank: Rank }): string {
  const base = MONSTER_SUBJECT[m.id] ?? FAMILY_SUBJECT[m.family] ?? m.family;
  return `${base}, rank-${m.rank} dungeon monster`;
}

/** 게이트 배경 소재 */
export function gateSubject(g: {
  id: string;
  rank: Rank;
  motif?: string;
  element?: Element;
}): string {
  const place = GATE_SUBJECT[g.id] ?? MOTIF_SCENE[g.motif ?? 'cave'] ?? 'a dungeon interior';
  const mood = ELEMENT_MOOD[g.element ?? 'physical'];
  return `${place}, rank-${g.rank} gate interior, ${mood}`;
}

export function promptFor(
  slot: ArtSlot,
  subject: string,
  kind: SubjectKind = 'character',
  build?: Build,
): string {
  let framing = SLOT_PROMPT[slot];
  if (slot === 'battler' && build) {
    framing = `${BATTLER_POSE[build]}, full transparent background, no ground shadow`;
  } else if (slot === 'portrait' && kind === 'creature') {
    framing =
      (build && PORTRAIT_FOCUS[build]) ??
      'close up on the head and front of the body, three-quarter view, facing the viewer, simple dark gradient background';
  }
  return `${subject}, ${framing}, ${STYLE_OF[kind]}`;
}

/** 슬롯에 맞는 금지어 */
export function negativeFor(kind: SubjectKind): string {
  return kind === 'scene' ? NEGATIVE_SCENE : NEGATIVE;
}

// ─────────────────────────────────────────────────────────────────────────
// GPT(ChatGPT 이미지 생성)용 프롬프트
//
// GPT 는 네거티브 프롬프트 칸이 따로 없고, 쉼표로 늘어놓은 태그보다
// 사람에게 말하듯 쓴 문장을 훨씬 잘 따른다. 그래서 같은 내용을 문장으로
// 다시 쓴다. 내용은 위와 같다 — 기준이 둘로 갈라지지 않게 소재 문장
// (CLASS_SUBJECT / MONSTER_SUBJECT / GATE_SUBJECT)은 그대로 쓴다.
// ─────────────────────────────────────────────────────────────────────────

/** 슬롯별 구도·크기 지시 */
const GPT_FRAMING: Record<ArtSlot, string> = {
  portrait:
    'A single square (1:1) image. Bust portrait — chest up, three-quarter view, looking at the viewer. Plain dark background, no scenery.',
  battler:
    'A single tall image, 3:4 portrait orientation. Full body, standing battle-ready pose with the weight on one leg, turned slightly three-quarter. The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.',
  icon: 'A single square (1:1) image. One object, centred, on a plain dark background.',
  scene:
    'A single wide image, 16:9 landscape. A location only — absolutely no people, no characters and no figures of any kind. Eye-level camera, wide establishing shot.',
  effect:
    'A single square image of one visual effect on a fully transparent background (PNG with alpha). No background elements.',
};

/** GPT용 입상 자세 — 체형마다 다르다 */
const GPT_POSE: Record<Build, string> = {
  biped:
    'Full body, standing battle-ready with the weight on one leg, turned slightly three-quarter.',
  quadruped:
    'Full body on all fours, seen from a three-quarter side angle, head lowered and about to lunge. It walks on four legs — do not stand it upright.',
  crawler:
    'Full body, low to the ground on many legs, seen three-quarter from slightly above. It is an invertebrate — do not give it arms or legs like a person.',
  amorphous:
    'Full body, hovering or settled in place. It has no legs and no skeleton — do not invent any. Three-quarter view.',
  construct:
    'Full body, standing heavy and planted with both feet on the ground, turned slightly three-quarter.',
  winged:
    'Full body with the wings spread, seen three-quarter from slightly below so it looms over the viewer.',
  rooted:
    'Only the upper body and arms are above ground — it rises out of a shallow pool of black water, so do not draw legs or a lower body. Three-quarter view, one hand reaching toward the viewer. The shallow pool it rises from counts as part of the figure; include nothing else around it.',
};

/** GPT용 초상 구도 — 머리가 없는 체형은 따로 적는다 */
const GPT_PORTRAIT_FOCUS: Partial<Record<Build, string>> = {
  amorphous:
    "A single square (1:1) image. Close up on the upper half of its mass and whatever core, eyes or mouth it has — it has no head, so do not give it one. Three-quarter view, facing the viewer. Plain dark background, no scenery.",
  rooted:
    "A single square (1:1) image. Close up on its head, shoulders and the grasping hand, three-quarter view, facing the viewer. Plain dark background, no scenery.",
};

/** 종류별 화풍 지시 */
const GPT_STYLE: Record<SubjectKind, string> = {
  character:
    'Painterly anime key visual, the quality of a modern Japanese TV anime or light novel adaptation. Soft airbrushed rendering with sharp accent shadows — not flat cel fills, and no heavy black outlines. Large expressive anime eyes with a layered iris and specular highlights, glossy hair, costume with visible straps, buckles and fabric folds.',
  creature:
    'Painterly anime monster design, the quality of a modern Japanese TV anime. Soft airbrushed rendering with sharp accent shadows, no heavy black outlines. The silhouette must read at a glance. Glowing eyes, detailed hide, scales or armour plating, wet highlights on claws and teeth.',
  scene:
    'Painterly anime background art, the quality of a modern Japanese TV anime. Clear foreground, midground and far layers. Volumetric light shafts, atmospheric haze, airborne dust. Tell the story of the place through props, debris and wear.',
  object:
    'Painterly anime game-item icon. Clean readable silhouette, soft inner glow.',
  effect:
    'Hand-drawn anime VFX frame, sakuga effect animation. Bright core with a sharp falloff, sparks and debris.',
};

/**
 * 톤 지시. 이게 이 세트의 핵심이다.
 *
 * 검사·치유사 두 장을 재어 보니 배경 바탕이 각각 명도 0.11 과 0.12 였다.
 * 밝기는 인물이 내는 빛에서만 올라왔다. 다섯 장이 한 화면에 서는데
 * 이 조건이 깨지면 한 작품으로 안 보인다. 그래서 문장으로 못박는다.
 */
const GPT_TONE =
  'Tone: keep the whole image dark and low-key. The background must stay close to black. All of the brightness has to come from the subject itself and its own light — do not light the scene evenly, and do not use a bright or white backdrop. Strong rim light, high contrast between the lit edge and the dark mass.';

const GPT_AVOID =
  'Avoid: 3D renders, photorealism, Western cartoon style, chibi proportions, flat vector art, rough sketch lines, any text, letters, watermarks or signatures, extra limbs or extra fingers.';

const GPT_AVOID_SCENE = `${GPT_AVOID} Above all, no people — not even a distant silhouette.`;

/** GPT 에 그대로 붙여 넣을 프롬프트 */
/**
 * 사람 얼굴 금지는 **비인간형에만** 붙인다.
 * 고블린·언데드·악마는 사람 꼴이 맞다. 거기에 "사람 얼굴 금지"를 붙이면
 * 모델이 얼굴 자리를 뭉개 버린다.
 */
const GPT_FACE: Partial<Record<Build, string>> = {
  biped: 'It is humanoid in shape, but it must not read as a human being — keep the face monstrous.',
  quadruped: 'Do not give it a human face.',
  crawler: 'Do not give it a human face.',
  amorphous: 'Do not give it a human face.',
  construct: 'It is a machine or a statue, not a person — no human skin and no human face.',
  winged: 'Do not give it a human face.',
  rooted: 'It is a drowned corpse, not a living person — keep the flesh rotted and the face inhuman.',
};

export function gptPromptFor(
  slot: ArtSlot,
  subject: string,
  kind: SubjectKind = 'character',
  build?: Build,
): string {
  let framing = GPT_FRAMING[slot];
  if (slot === 'battler' && build) {
    framing = `A single tall image, 3:4 portrait orientation. ${GPT_POSE[build]} The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the figure will be placed over a battle screen.`;
  } else if (slot === 'portrait' && kind === 'creature') {
    // '가슴 위'는 사람에게나 쓰는 말이다. 네발짐승과 슬라임에는 안 맞는다.
    framing =
      (build && GPT_PORTRAIT_FOCUS[build]) ??
      "A single square (1:1) image. Close up on the creature's head and the front of its body, three-quarter view, facing the viewer. Plain dark background, no scenery.";
  }
  const style = build && GPT_FACE[build] ? `${GPT_STYLE[kind]} ${GPT_FACE[build]}` : GPT_STYLE[kind];
  return [
    framing,
    '',
    `Subject: ${subject}.`,
    '',
    `Style: ${style}`,
    '',
    GPT_TONE,
    '',
    kind === 'scene' ? GPT_AVOID_SCENE : GPT_AVOID,
  ].join('\n');
}

// ─────────────────────────────────────────────────────────────────────────
// 제미나이(Gemini / Nano Banana)용 프롬프트
//
// 구글 문서가 권하는 방식이 GPT 와 다르다. 세 가지다.
//
//  1. 태그 나열이 아니라 **서술형 문단**. 흩어진 단어 목록보다 이야기처럼
//     이어 쓴 쪽이 거의 항상 낫다고 문서가 못박아 두었다.
//  2. 금지어 목록 대신 **원하는 것을 적는다**(semantic negative prompt).
//     "차 없음" 이 아니라 "차 한 대 없이 텅 빈 거리" 로 쓰라고 한다.
//     그래서 GPT_AVOID 같은 금지 목록을 그대로 옮기지 않고 다시 썼다.
//  3. 구도는 사진·영화 용어를 알아듣는다. 화면비도 말로 받는다.
//
// 투명 배경은 모델을 탄다. 알파를 직접 내주는 건 API 의
// background: TRANSPARENT 이고, 그건 Nano Banana 3 에서만 되며
// 채팅창에서는 그 값을 넣을 자리가 없다. 그래서 입상은 투명 대신
// **순검정 단색 배경**을 달라고 한다. 어차피 rembg 로 벗겨 낼 것이고,
// 지난번 GPT 가 체커무늬를 픽셀로 그려 보내 잘라내느라 고생한 것도
// 이걸로 막는다. 단색이 체커보다 벗기기 훨씬 쉽다.
// ─────────────────────────────────────────────────────────────────────────

/**
 * 소재 문장을 서술형으로 푼다.
 *
 * 소재는 태그를 쉼표로 늘어놓은 꼴로 저장돼 있다. SD 와 GPT 는 그걸로 되지만
 * 제미나이는 '흩어진 단어 목록보다 이어 쓴 문단' 을 달라고 한다. 140개를
 * 손으로 다시 쓸 일은 아니므로, 맨 앞 덩어리를 주어로 세우고 나머지를
 * 줄표 뒤에 붙여 문장 꼴로 만든다. 'rank-F dungeon monster' 같은 꼬리와
 * 'no ~' 로 시작하는 조건은 각각 떼어 따로 문장을 만든다.
 */
function narrate(subject: string): string {
  const rank: string[] = [];
  const nots: string[] = [];
  const traits: string[] = [];
  for (const c of subject.split(', ').map((x) => x.trim()).filter(Boolean)) {
    if (/^rank-[A-Z] /.test(c)) rank.push(c);
    else if (c.startsWith('no ')) nots.push(c);
    else traits.push(c);
  }
  const head = traits.shift() ?? subject;
  const article = /^(a |an |the |one |some )/i.test(head)
    ? ''
    : /^[aeiou]/i.test(head)
      ? 'an '
      : 'a ';

  let text = traits.length > 0 ? `${article}${head} — ${traits.join(', ')}.` : `${article}${head}.`;
  if (rank.length > 0) text += ` It is a ${rank.join(', ')}.`;
  if (nots.length > 0) text += ` It has ${nots.join(' and ')}.`;
  return text;
}

/** 첫 문장 — 몇 장, 어떤 화면비인지 */
const GEMINI_OPEN: Record<ArtSlot, string> = {
  battler: 'Draw one single illustration in a 3:4 vertical aspect ratio.',
  portrait: 'Draw one single illustration in a 1:1 square aspect ratio.',
  scene: 'Draw one single illustration in a 16:9 widescreen aspect ratio.',
  icon: 'Draw one single illustration in a 1:1 square aspect ratio, simple enough to read at the size of a thumbnail.',
  effect: 'Draw one single illustration in a 1:1 square aspect ratio.',
};

/** 서술형 자세 — 체형마다 다르다 */
const GEMINI_POSE: Record<Build, string> = {
  biped:
    'It stands ready to fight, its weight settled onto one leg, the body turned a little off-axis toward the viewer.',
  quadruped:
    'It moves on all fours, seen from a three-quarter side angle, head lowered and gathering itself to lunge. All four feet stay on the ground.',
  crawler:
    'It stays low to the ground on its many legs, seen three-quarter from slightly above. Its limbs are an invertebrate’s throughout, jointed like a shell rather than like an arm.',
  amorphous:
    'Its whole body is one boneless mass that hovers or sits settled in place, seen three-quarter. It travels by flowing, so the silhouette reads as a liquid or a cloud all the way down.',
  construct:
    'It stands heavy and planted, both feet flat on the ground, the body turned a little off-axis toward the viewer.',
  winged:
    'Its wings are spread wide, seen three-quarter from slightly below so that it looms over the viewer.',
  rooted:
    'Only its upper body and arms have broken the surface. It rises out of a shallow pool of black water and the figure ends at the waterline, half-buried still. Three-quarter view, one hand reaching toward the viewer.',
};

/**
 * 얼굴 지시 — '사람 얼굴 금지' 를 긍정문으로 다시 썼다.
 * 구글 문서가 권하는 방식이기도 하고, 금지문을 쓰면 모델이
 * 얼굴 자리를 뭉개는 건 GPT 에서 이미 겪었다.
 */
const GEMINI_FACE: Record<Build, string> = {
  biped:
    'Its outline is humanoid, but the face stays a monster’s — a creature wearing a person’s shape, read as such at a glance.',
  quadruped: 'Its head and face are an animal’s throughout.',
  crawler: 'Its head is an insect’s, built of plates and mandibles.',
  amorphous:
    'Whatever features it has — eyes, a mouth, a core — form out of the mass itself, the way a shape surfaces in water.',
  construct:
    'It is carved or forged all the way through: stone, iron and rivets where skin would be, and a face that belongs to an object.',
  winged: 'Its head and face are a beast’s throughout.',
  rooted:
    'It is a drowned corpse: waterlogged, rotted flesh, and a face long past anything human.',
};

/** 종류별 화풍 — 서술형 */
const GEMINI_STYLE: Record<SubjectKind, string> = {
  character:
    'Render it as a painterly anime key visual, at the quality of a modern Japanese TV anime or a light novel illustration. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. Give it large expressive anime eyes with a layered iris and a specular highlight, glossy hair, and a costume with visible straps, buckles and fabric folds.',
  creature:
    'Render it as painterly anime monster design, at the quality of a modern Japanese TV anime. The shading is soft and airbrushed, broken by a few sharp accent shadows, and the drawing reads through that shading rather than through a heavy black outline. The silhouette reads at a glance. Give it glowing eyes and a detailed surface — hide, scales, chitin, armour plating or wet membrane, whichever its body is actually made of — with slick highlights wherever that surface catches the light.',
  scene:
    'Render it as painterly anime background art, at the quality of a modern Japanese TV anime. Separate the foreground, the midground and the far distance clearly. Add volumetric shafts of light, atmospheric haze and airborne dust. Tell the story of the place through its props, its debris and its wear.',
  object:
    'Render it as a painterly anime game-item icon, with a clean readable silhouette and a soft inner glow.',
  effect:
    'Render it as a hand-drawn anime VFX frame in the sakuga tradition, with a bright core, a sharp falloff, and sparks and debris thrown clear of it.',
};

/** 톤 — 세트 전체를 묶는 조건이라 문장으로 못박는다 */
const GEMINI_TONE =
  'Keep the whole image dark and low-key. Every bit of brightness comes from the subject itself and the light it gives off, with a strong rim light along one contour so that the lit edge reads bright against a dark mass. Everything around it holds a value close to black.';

/** 배경 그림용 톤 — 빛을 내는 '주인공' 이 없으므로 광원을 장면 안에 둔다 */
const GEMINI_TONE_SCENE =
  'Keep the whole image dark and low-key. What light there is has a source inside the scene — the rift itself, a failing lamp, a crack of daylight through a collapse — and everything away from those sources holds a value close to black, so the picture reads as a dark place with a few bright wounds in it.';

/** 배경 — 슬롯마다 다르다. 입상만 잘라 쓸 것이므로 단색을 달라고 한다. */
const GEMINI_PLATE: Partial<Record<ArtSlot, string>> = {
  battler:
    'Place it alone against a perfectly flat, even field of pure black (#000000) — one unbroken colour across the entire background, with the figure as the only thing in frame and the ground left out so that nothing casts a shadow onto it. This figure gets cut out and composited over a battle screen, and a single solid colour is what makes a clean cut possible, so keep the backdrop one flat tone rather than a checkerboard pattern, a gradient or a room. Save the result as a PNG.',
  portrait:
    'Set it against a plain, even backdrop that holds close to black, with the subject alone in frame and no scenery behind it.',
  icon:
    'Place it alone against a perfectly flat, even field of pure black (#000000), one unbroken colour across the entire background, so that the shape can be cut out cleanly. Save the result as a PNG.',
  effect:
    'Place the effect alone against a perfectly flat, even field of pure black (#000000), one unbroken colour across the entire background, so that it can be cut out and composited. Save the result as a PNG.',
};

/** 마감 — 금지 목록을 긍정문으로 바꿔 적는다 */
const GEMINI_CLEAN =
  'Finish it as a hand-painted anime illustration with believable anatomy — the limb count its own body plan calls for, each limb finished, and no duplicated or stray parts. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere.';

/**
 * 배경용 마감. GEMINI_CLEAN 을 물려받지 않는다.
 * '팔다리 개수' 는 아무도 없는 풍경에 쓸 말이 아니다.
 */
const GEMINI_CLEAN_SCENE =
  'Finish it as hand-painted anime background art. The frame carries artwork alone: every surface in it is part of the picture, with no caption, label, watermark or signature anywhere. The place stands deserted — its story is told entirely by the architecture, the debris and the light, and the only things in frame are those.';

/** 제미나이에 그대로 붙여 넣을 프롬프트 */
export function geminiPromptFor(
  slot: ArtSlot,
  subject: string,
  kind: SubjectKind = 'character',
  build?: Build,
): string {
  const shape: string[] = [`${GEMINI_OPEN[slot]} The subject is ${narrate(subject)}`];
  if (slot === 'battler' && build) shape.push(GEMINI_POSE[build]);
  if (slot === 'portrait' && kind === 'creature') {
    shape.push(
      build === 'amorphous'
        ? 'Frame it close, on the upper half of its mass and on whatever core, eyes or mouth surface there, turned three-quarter toward the viewer. The mass is all there is of it, so the crop sits where the body is thickest.'
        : build === 'rooted'
          ? 'Frame it close, on the head, the shoulders and the reaching hand, turned three-quarter toward the viewer.'
          : 'Frame it close, on the head and the front of the body, turned three-quarter toward the viewer.',
    );
  }
  if (build && kind === 'creature') shape.push(GEMINI_FACE[build]);

  const paragraphs = [
    shape.join(' '),
    `${GEMINI_STYLE[kind]} ${kind === 'scene' ? GEMINI_TONE_SCENE : GEMINI_TONE}`,
    GEMINI_PLATE[slot],
    kind === 'scene' ? GEMINI_CLEAN_SCENE : GEMINI_CLEAN,
  ].filter((p): p is string => p !== undefined && p.length > 0);

  return paragraphs.join('\n\n');
}

// ─────────────────────────────────────────────────────────────────────────
// 포즈별 전투 입상 — 2D 전투 장면용
//
// 전투 장면은 헌터를 왼쪽(오른쪽을 봄), 몬스터를 오른쪽(왼쪽을 봄)에 세운다.
// 같은 인물이 다섯 장 내내 같아 보여야 하므로, 첫 장(대기)을 만든 뒤
// **같은 대화창에서** 나머지 포즈를 이어 달라고 하는 게 핵심이다.
// ─────────────────────────────────────────────────────────────────────────

export type Pose = 'idle' | 'attack' | 'cast' | 'hit' | 'down';

export const POSE_LABEL: Record<Pose, string> = {
  idle: '대기',
  attack: '공격 (달려들어 벨 때)',
  cast: '시전 (기술·마법을 쓸 때)',
  hit: '피격 (맞았을 때)',
  down: '쓰러짐',
};

/** 계열마다 포즈를 구체적으로 — 무기가 다르면 동작도 다르다 */
export const CLASS_POSE: Record<string, Record<Pose, string>> = {
  blade: {
    idle: 'a relaxed battle-ready stance, longsword held low in the right hand, weight on the back leg',
    attack: 'mid-lunge horizontal slash, body thrown forward, longsword swung out in front at full extension, coat flaring behind',
    cast: 'sword raised vertically in front of the face with both hands, blue mana flaring up the blade, feet planted',
    hit: 'recoiling backwards from a blow, torso bent, one arm thrown up to guard, sword arm swinging wide, grimacing',
    down: 'knocked to one knee, sword planted in the ground as a prop, head bowed, exhausted',
  },
  mage: {
    idle: 'standing poised, staff held upright in one hand, the other hand open with a small floating sigil',
    attack: 'stepping forward and swinging the staff in a wide arc, sparks trailing from its head',
    cast: 'both arms thrust forward, a large glowing rune circle blooming in front of the palms, hair and coat lifted by the mana wind',
    hit: 'flinching backwards, hood blown back, staff clutched to the chest, eyes shut',
    down: 'collapsed sitting on the ground, leaning on the staff, sigils fading around her',
  },
  guardian: {
    idle: 'solid stance behind a tower shield, weapon resting on the shoulder',
    attack: 'charging shield bash, shield driven forward with the full weight of the body, one foot off the ground',
    cast: 'shield raised overhead, an amber barrier dome forming around the body, braced low',
    hit: 'sliding back a step behind the shield, sparks bursting off its face, teeth gritted',
    down: 'down on both knees behind the shield, shield propped up as cover, head lowered',
  },
  assassin: {
    idle: 'low crouch on the balls of the feet, twin daggers held reverse grip, hood low',
    attack: 'dashing slash, body almost horizontal, both daggers sweeping forward in a cross, afterimage-like motion',
    cast: 'crouched with one hand on the ground, purple shadow pooling and rising around the body',
    hit: 'knocked back mid-air, cloak whipping, one dagger slipping from the hand',
    down: 'lying on one side, propped on an elbow, daggers scattered nearby',
  },
  healer: {
    idle: 'standing gently, hands cupped in front of the chest holding a soft ball of light',
    attack: 'thrusting one palm forward, a sharp shard of golden light bursting out of it',
    cast: 'hands clasped in prayer, eyes closed, a halo of golden light and floating feathers around her',
    hit: 'stumbling backwards, robe swirling, one hand raised to shield the face',
    down: 'kneeling on the ground, hands in her lap, light dimmed to a faint glow',
  },
};

const GENERIC_POSE: Record<Pose, string> = {
  idle: 'standing battle-ready',
  attack: 'lunging into an attack at full extension',
  cast: 'channelling power, glowing energy gathering around the body',
  hit: 'recoiling backwards from a heavy blow',
  down: 'collapsed on the ground, defeated',
};

function poseOf(id: string, pose: Pose): string {
  return CLASS_POSE[id]?.[pose] ?? GENERIC_POSE[pose];
}

/** GPT 용 포즈 프롬프트 */
export function gptPosePrompt(id: string, subject: string, kind: SubjectKind, pose: Pose, facing: 'right' | 'left'): string {
  const first = pose === 'idle';
  return [
    first
      ? 'A single tall image, 3:4 portrait orientation, of a 2D side-view game battle sprite.'
      : 'Same character as the previous image — identical face, hair, outfit, colours, weapon and drawing style, at the same scale. A single tall image, 3:4 portrait orientation, of a 2D side-view game battle sprite.',
    '',
    `Subject: ${subject}.`,
    `Pose: ${poseOf(id, pose)}.`,
    `Full body from head to toe, feet near the bottom edge, seen from the side in a three-quarter side view and facing ${facing} (toward the ${facing} edge of the image).`,
    '',
    `Style: ${GPT_STYLE[kind]}`,
    '',
    'The background must be fully transparent (save as PNG with alpha) and there must be no ground shadow — the sprite will be placed over a 2D battle stage.',
    '',
    GPT_AVOID,
  ].join('\n');
}

/** 제미나이용 포즈 프롬프트 — 서술형, 순검정 배경 */
export function geminiPosePrompt(id: string, subject: string, kind: SubjectKind, pose: Pose, facing: 'right' | 'left'): string {
  const first = pose === 'idle';
  return [
    first
      ? `Create a tall 3:4 image of a single 2D side-view battle sprite for an anime role-playing game: ${subject}.`
      : `Keep the exact same character from the previous image — the same face, hair, outfit, colours, weapon and painting style, drawn at the same scale — and draw them again as a 2D side-view battle sprite in a new pose.`,
    `The pose: ${poseOf(id, pose)}. The whole body is in frame from head to toe with the feet near the bottom edge, seen in a three-quarter side view and turned to face ${facing}, toward the ${facing} side of the image.`,
    GEMINI_STYLE[kind],
    GEMINI_PLATE.battler ?? '',
    GEMINI_CLEAN,
  ].join('\n\n');
}
