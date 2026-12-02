export type NavItem = { label: string; href: string; tier: 'Root' | 'Branch' | 'Fruit' }

export const navItems: NavItem[] = [
  { label: 'The World', href: '#world', tier: 'Root' },
  { label: 'Power', href: '#power-system', tier: 'Root' },
  { label: 'Characters', href: '#characters', tier: 'Branch' },
  { label: 'Themes', href: '#themes', tier: 'Branch' },
  { label: 'Gameplay', href: '#gameplay', tier: 'Branch' },
  { label: 'Art', href: '#art-direction', tier: 'Fruit' },
  { label: 'Dev Log', href: '#dev-log', tier: 'Fruit' },
  { label: 'Tech', href: '#how-its-built', tier: 'Fruit' },
  { label: 'Press', href: '#press', tier: 'Fruit' },
]

export const heroContent = {
  title: 'True Vine Fighters',
  kicker: '3D anime arena fighter · In development',
  tagline: 'True power flows from the true vine.',
  keyArtAlt:
    'Key art of three fighters on a stone rampart at dusk: Tachi casting violet lightning, Kaze Guren holding a blazing red blade, and Tatsuya with wings of ice.',
  /** Fighters in the key art, left to right, with their horizontal position in the image. */
  lineup: [
    { name: 'Tachi', element: 'Storm', x: '24%' },
    { name: 'Kaze Guren', element: 'Wind and fire', x: '50%' },
    { name: 'Tatsuya', element: 'Ice', x: '80%' },
  ],
}

export const premise = {
  heading: 'Two brothers. Seven nations. One question.',
  body: 'True Vine Fighters is a 3D anime arena fighter set in True Vine, a spiritually grounded fantasy saga. At its heart are two royal brothers: Kintaro, the gentle elder son who stays rooted in the True Vine, and Koji, his fierce younger brother, hungry for strength and drawn toward wrath. A fracture between them shapes the fate of seven nations, as Kintaro sets out to restore the world through mercy rather than force.',
  question: 'Mercy or wrath?',
  whyItMatters:
    'It is a fighting game where the question is not only who is stronger, but what your power is rooted in.',
}

export const worldContent = {
  intro:
    'Beneath reality runs the True Vine, an unseen living Source. Every person, family and nation is a tree whose roots draw from either the True Vine or its counterfeit, the False Vine. The seven nations are seven great “covenant trees.” When they are rooted rightly, life flows; as they drift, creation itself begins to wither.',
  trueVine: {
    label: 'The True Vine',
    roots: ['Love', 'Faith', 'Humility', 'Joy', 'Unity', 'Justice'],
  },
  falseVine: {
    label: 'The False Vine',
    roots: ['Fear', 'Pride', 'Greed', 'Wrath', 'Dead religion'],
  },
  nationsNote: 'Five of the seven covenant trees',
  nations: [
    {
      id: 'raikoku',
      name: 'The Raikoku nation',
      subtitle: 'Wrath / Power',
      calling: 'Righteous power, and to protect the weak.',
      now: 'Ruled by fear and brutality.',
      palette: 'War and military: orange and black with red slashes',
      colors: ['#f0791f', '#120808', '#c4161c'],
      accent: 'linear-gradient(135deg, #f0791f 0%, #120808 55%, #c4161c 100%)',
      image: '/images/R1_raikoku_arena_aerial.jpg',
      imageAlt: 'Aerial view of the Raikoku arena under red-orange skies, with crowds in tiered stands around a sand ring.',
    },
    {
      id: 'banky',
      name: 'Banky’s nation',
      subtitle: 'Greed / Prosperity',
      calling: 'To steward abundance, trade and creativity.',
      now: 'Driven by greed and extraction.',
      palette: 'Dark and gritty: purple, gold, black and dark green',
      colors: ['#6b2fa6', '#c9a227', '#2a1840', '#0d1f17'],
      accent: 'linear-gradient(135deg, #6b2fa6 0%, #0d1f17 100%)',
      image: '/gameplay/casino.jpg',
      imageAlt: 'The Gilded Wheel, a casino arena in Banky’s nation, captured from the build: a giant roulette wheel under city lights.',
    },
    {
      id: 'faith',
      name: 'The Faith nation',
      subtitle: 'Tree of Faith',
      calling: 'Keepers of doctrine.',
      now: 'Home of the Faith crest and the Royal Guard. White stone built around living trees.',
      palette: 'Imperial white, blue and gold outside; pale and dry within',
      colors: ['#f3eee2', '#d8cfb8', '#a89f88'],
      accent: 'linear-gradient(135deg, #f3eee2 0%, #a89f88 100%)',
      image: '/images/F1_faith_imperial_avenue_day.jpg',
      imageAlt: 'Grand white stone avenue of the Faith nation under a blue sky, with a tall arch and blue banners.',
    },
    {
      id: 'leao',
      name: 'Leao’s Unity nation',
      subtitle: 'Unity',
      calling: 'Communal strength, joy and the gathering of nations.',
      palette: 'Courage and unity: gold and green',
      colors: ['#c9a227', '#7a9a3a', '#2e7d4f'],
      accent: 'linear-gradient(135deg, #c9a227 0%, #2e7d4f 100%)',
      image: '/images/S12_fawzi_village.jpg',
      imageAlt:
        'A Fawzi village, home of Leao’s Unity people: thatched huts and hide tents around a lion-banner chief’s tent under a stormy sky.',
    },
    {
      id: 'reigal',
      name: 'Reigal’s nation',
      subtitle: 'Pride / Fear',
      calling: 'A holy fear that keeps rulers humble.',
      palette: 'Vibrant and hot: yellow to rust',
      colors: ['#e6bf2c', '#c27a22', '#8a3b16'],
      accent: 'linear-gradient(135deg, #e6bf2c 0%, #8a3b16 100%)',
      image: '/gameplay/sun-colosseum-stands.jpg',
      imageAlt:
        'The Sun Colosseum, the arena of Reigal’s nation, captured from the build: Shinji powers up before packed stands, with a fortress city on the cliffs behind.',
    },
  ] as Nation[],
}

export type Nation = {
  id: string
  name: string
  subtitle: string
  calling: string
  now?: string
  palette: string
  colors: string[]
  accent: string
  image?: string
  imageAlt?: string
}

export type ElementKey = 'unity' | 'fire' | 'wind-fire' | 'storm' | 'ice' | 'blade'

export type Character = {
  name: string
  role: string
  description: string
  element?: string
  elementKey?: ElementKey
  /** In the current game build, per the project docs (Oct 2026). */
  inBuild?: boolean
  swatches?: { name: string; hex: string }[]
  /** Fallback tint for characters without a canon palette. */
  tint?: string
  /** Select-screen art cropped from the October 2026 build, or concept art for fighters not yet in it. */
  portrait?: string
  /** Alt text, when the portrait is not the fighter's select-screen art. */
  portraitAlt?: string
  /** The title and style tags printed on the fighter's select card in the build. */
  epithet?: string
  tags?: string[]
  /** Id of a clip in gameplayClips that shows this fighter. */
  clip?: string
  /** Id of the nation in worldContent.nations this character leads. */
  nation?: string
}

export const characters: Character[] = [
  {
    name: 'Kintaro',
    role: 'Elder brother',
    description:
      'The last active True Vine head. His power is unity and sacrificial love, drawing out the gifts of others.',
    element: 'Unity',
    elementKey: 'unity',
    portrait: '/characters/kintaro.jpg',
    portraitAlt: 'Concept art of Kintaro in white and navy robes, sword drawn, mid-strike on a mountain terrace.',
    swatches: [
      { name: 'White', hex: '#f4f4ef' },
      { name: 'Navy', hex: '#1d2b4f' },
    ],
  },
  {
    name: 'Koji',
    role: 'Younger brother',
    description: 'A gifted fighter of fire and wrath who believes strength equals worth.',
    element: 'Fire',
    elementKey: 'fire',
    inBuild: true,
    portrait: '/characters/koji.jpg',
    epithet: 'The Crimson Fang',
    tags: ['Wrath brawler', 'Decay', 'Pressure'],
    swatches: [
      { name: 'Black', hex: '#0c0c0c' },
      { name: 'Wine red', hex: '#6b1a2a' },
      { name: 'Gold', hex: '#c9a227' },
    ],
  },
  {
    name: 'Kaze Guren',
    role: 'Master of wind and fire',
    description: 'Takes Kintaro in and trains him.',
    element: 'Wind and fire',
    elementKey: 'wind-fire',
    inBuild: true,
    portrait: '/characters/guren.jpg',
    clip: 'guren-super',
    epithet: 'The Still Flame',
    tags: ['Fire kenjutsu', 'Iaijutsu', 'Counter'],
    swatches: [
      { name: 'White', hex: '#f4f4ef' },
      { name: 'Baby green', hex: '#a7e3b5' },
    ],
  },
  {
    name: 'Tachi',
    role: 'Senior disciple',
    description:
      'An older-sister figure in Kaze Guren’s mountain community and a storm / weather fighter.',
    element: 'Storm / weather',
    elementKey: 'storm',
    inBuild: true,
    portrait: '/characters/tachi.jpg',
    clip: 'sakura-storm',
    epithet: 'The Storm’s Composure',
    tags: ['Storm zoner', 'Wind', 'Lightning'],
    tint: '#4b2f8f',
  },
  {
    name: 'Shinji',
    role: 'Young disciple',
    description: 'Hot-headed, and part of Kaze Guren’s mountain community. His fire is strong but uncontrolled.',
    element: 'Fire',
    elementKey: 'fire',
    inBuild: true,
    portrait: '/characters/shinji.jpg',
    clip: 'wind-and-fire',
    epithet: 'The Hothead',
    tags: ['Grudge rushdown', 'Grudge', 'Redirect'],
    tint: '#8a2f1c',
  },
  {
    name: 'Leao',
    role: 'Chief',
    description: 'Towering chief of the Unity nation.',
    tint: '#7a6a1f',
    nation: 'leao',
  },
  {
    name: 'Tatsuya',
    role: 'Admiral',
    description:
      'Admiral of the allied army in an earlier war, an ice wielder known by his frozen cape.',
    element: 'Ice',
    elementKey: 'ice',
    inBuild: true,
    portrait: '/characters/tatsuya.jpg',
    clip: 'cold-heart',
    epithet: 'The Last Wall',
    tags: ['Ice bulwark', 'Defense', 'Zoning'],
    tint: '#3d6fa8',
  },
  {
    name: 'Shimatsu',
    role: 'Veteran',
    description: 'A composed veteran blade fighter from the same earlier war as Tatsuya.',
    element: 'Blade',
    elementKey: 'blade',
    inBuild: true,
    portrait: '/characters/shimatsu.jpg',
    clip: 'round-start',
    epithet: 'The Quiet Blade',
    tags: ['Sacrifice', 'Mark', 'Assassin swordsman'],
    tint: '#3a4148',
  },
]

export const powerSystem = {
  intro: 'Root, branch, fruit. The heart decides what an element becomes.',
  steps: [
    {
      step: 'Step 1',
      name: 'Root',
      meaning: 'The heart',
      detail: 'Roots in the True Vine or the False Vine.',
    },
    {
      step: 'Step 2',
      name: 'Branch',
      meaning: 'The element',
      detail: 'Fire, wind, water, unity, weather.',
    },
    {
      step: 'Step 3',
      name: 'Fruit',
      meaning: 'The techniques',
      detail: 'The techniques that grow from the branch.',
    },
  ],
  sameBranch: {
    heading: 'Same branch, different root',
    lead: 'Switch the root and watch the same fire bear different fruit.',
    trueFire: { label: 'True Vine fire', words: ['Precise', 'Protective', 'Cleansing'] },
    falseFire: { label: 'False Vine fire', words: ['Explosive', 'Devouring'] },
  },
  evolves: 'Powers evolve with the heart: healing water can harden into ice as its user’s heart grows cold.',
  notes: [
    {
      title: 'Heirlooms',
      text: 'Bloodline-locked covenant artifacts that awaken only for their family, and only when the bearer’s heart and calling align.',
    },
    {
      title: 'Extraction',
      text: 'Forbidden technology that tears power out of heirlooms.',
    },
    {
      title: 'The Withering',
      text: 'As it spreads, the nations still show leaves but bear no fruit.',
    },
  ],
}

export const themes = [
  { first: 'Judgment', second: 'Mercy' },
  { first: 'Control', second: 'Trust' },
  { first: 'Fear', second: 'Love' },
]

/**
 * `src` is the 720p60 master. Every clip also ships a lighter 854 × 480, 30 fps copy beside it,
 * named `<name>-480.mp4`, which phones load instead (see phoneClipSrc).
 */
export type Clip = { id: string; label: string; detail: string; src: string; poster: string }

/** The phone-sized copy of a clip, by the naming rule above. */
export function phoneClipSrc(src: string) {
  return src.replace(/\.mp4$/, '-480.mp4')
}

/** Screen recordings of the game's scripted player tour (October 2026 build), muted. */
export const gameplayClips: Clip[] = [
  {
    id: 'round-start',
    label: 'Round start',
    detail: 'Kaze Guren vs Shimatsu: the versus screen, then the call to fight in the Temple Garden.',
    src: '/gameplay/clips/round-start.mp4',
    poster: '/gameplay/clips/round-start.jpg',
  },
  {
    id: 'fire-string',
    label: 'Fire string',
    detail: 'Kaze Guren chains strikes and pillars of fire into a combo.',
    src: '/gameplay/clips/fire-string.mp4',
    poster: '/gameplay/clips/fire-string.jpg',
  },
  {
    id: 'guren-super',
    label: 'Kaze Guren’s super',
    detail: 'The full super cinematic, from the cut-in to the blaze and back to the arena.',
    src: '/gameplay/clips/guren-super.mp4',
    poster: '/gameplay/clips/guren-super.jpg',
  },
  {
    id: 'last-stand',
    label: 'Last Stand',
    detail: 'Once a match, a lone fighter facing a full team makes a Last Stand: gauges refill and power rises.',
    src: '/gameplay/clips/last-stand.mp4',
    poster: '/gameplay/clips/last-stand.jpg',
  },
  {
    id: 'warcamp-combo',
    label: 'War Camp combo',
    detail: 'Tachi vs Tatsuya, round 3: a lightning string past 13 hits in the rain.',
    src: '/gameplay/clips/warcamp-combo.mp4',
    poster: '/gameplay/clips/warcamp-combo.jpg',
  },
  {
    id: 'sakura-storm',
    label: 'Sakura Storm',
    detail: 'Tachi’s special: the title card, the cinematic and the storm that powers her moves.',
    src: '/gameplay/clips/sakura-storm.mp4',
    poster: '/gameplay/clips/sakura-storm.jpg',
  },
  {
    id: 'cold-heart',
    label: 'Cold Heart',
    detail: 'Tatsuya’s Cold Heart: the cinematic, then the arena floor freezes into an ice field under his strikes.',
    src: '/gameplay/clips/cold-heart.mp4',
    poster: '/gameplay/clips/cold-heart.jpg',
  },
  {
    id: 'wind-and-fire',
    label: 'Wind and Fire',
    detail: 'Shinji’s awakening at the Sun Colosseum: the title card, the cinematic, then a juggle combo.',
    src: '/gameplay/clips/wind-and-fire.mp4',
    poster: '/gameplay/clips/wind-and-fire.jpg',
  },
]

export type HudSpot ={ id: string; x: number; y: number; label: string; detail: string }
export type CommandGroup = { id: string; label: string; image: string; imageAlt: string; items: { title: string; detail: string }[] }

export const gameplay = {
  intro:
    'A 3D anime arena fighter with a behind-the-back camera and teams of three: one main fighter plus two assists you can switch to. Every image in this section is captured from the October 2026 build.',
  hud: {
    image: '/gameplay/hud-warcamp.jpg',
    alt: 'In-game screenshot, War Camp at night, round 1: Tachi faces Tatsuya with the full battle HUD on screen.',
    caption: 'Tachi vs Tatsuya at War Camp, the Raikoku royal training yard, at night. Select a marker or a name to see what each part does.',
    spots: [
      { id: 'health', x: 22, y: 8, label: 'Health', detail: 'Each fighter’s health bar, with the portrait, name and element sign beside it.' },
      { id: 'round', x: 50, y: 10, label: 'Round', detail: 'The round marker and timer at the center of the screen.' },
      { id: 'gauges', x: 33, y: 19, label: 'Gauges', detail: 'Stun, dodge, heavy and guard. Stamina is spent only on dodges; guarding has its own gauge.' },
      { id: 'team', x: 4, y: 21, label: 'Team', detail: 'Your two assists, with the bond and substitution meters.' },
      { id: 'follow-up', x: 15, y: 24, label: 'Y follow-up', detail: 'Every fighter has one extra Y follow-up. Tachi’s is Storm Palm.' },
      { id: 'kit', x: 11, y: 82, label: 'Ability kit', detail: 'Five abilities: three skills, one special and one ultimate. The 12 is a live cooldown on the heavy skill.' },
      { id: 'ex', x: 31, y: 95, label: 'EX and assist', detail: 'The EX meter holds three bars that power amplified moves, next to the assist gauge.' },
    ] as HudSpot[],
  },
  superSequence: {
    title: 'A super, frame by frame',
    caption: 'Kaze Guren’s super at the Temple Garden. Each frame is a capture from the build.',
    frames: [
      { src: '/gameplay/super-guren-0.jpg', alt: 'Kaze Guren grips his blade inside a ring of fire as a brush-stroke glyph appears behind him.' },
      { src: '/gameplay/super-guren-1.jpg', alt: 'Ink-style impact frame in black, white and halftone as the strike lands.' },
      { src: '/gameplay/super-guren-2.jpg', alt: 'A pale line-art frame with speed lines as both fighters are thrown across the arena.' },
      { src: '/gameplay/super-guren-3.jpg', alt: 'White silhouettes against black with radiating speed lines at the moment of impact.' },
      { src: '/gameplay/super-guren-4.jpg', alt: 'A pillar of fire erupts across a burning plain while Kaze Guren raises his fist.' },
      { src: '/gameplay/super-guren-5.jpg', alt: 'Kaze Guren drives a flaming kick through his opponent under a starfield.' },
    ],
  },
  commandGroups: [
    {
      id: 'offense',
      label: 'Offense',
      image: '/gameplay/combo-warcamp.jpg',
      imageAlt: 'Tachi lands a lightning slash on Tatsuya at War Camp as the hit counter climbs.',
      items: [
        { title: '7-hit main string', detail: 'Branching attacks at any point: launcher, slam, area attack and finisher.' },
        { title: '5-ability kit', detail: 'Each fighter has three skills, one special and one ultimate.' },
        { title: 'EX meter', detail: 'Three bars that power amplified moves.' },
        { title: 'BRANCH and FRUIT', detail: 'Skill tiers named after the vine.' },
      ],
    },
    {
      id: 'defense',
      label: 'Defense',
      image: '/gameplay/first-attack.jpg',
      imageAlt: 'Kaze Guren and Shimatsu clash in the Temple Garden inside a ring of fire, with a First Attack callout.',
      items: [
        { title: 'Dodges and guarding', detail: 'Perfect-dodge timing and a separate guard gauge.' },
        { title: 'Throws and guard counters', detail: 'Added in Combat v2.1.' },
        { title: 'Guard Break', detail: 'Break through an opponent’s guard.' },
      ],
    },
    {
      id: 'team',
      label: 'Team',
      image: '/gameplay/intro-guren.jpg',
      imageAlt: 'Kaze Guren’s pre-fight intro in the Temple Garden, letterboxed, with fire behind him.',
      items: [
        { title: 'Teams of three', detail: 'One main fighter plus two assists you can switch to.' },
        { title: 'Substitution', detail: 'Switch to your assists mid-fight.' },
        { title: 'Bond system', detail: 'Pair cinematics between fighters.' },
      ],
    },
    {
      id: 'spectacle',
      label: 'Spectacle',
      image: '/gameplay/super-guren-4.jpg',
      imageAlt: 'A pillar of fire erupts during Kaze Guren’s super.',
      items: [
        { title: 'Ultimate cinematics', detail: 'Ultimates trigger a cinematic when they land.' },
        { title: 'TRUE FINISH', detail: 'An extended finisher.' },
        { title: 'Intro cinematics', detail: 'Each fighter has an intro cinematic.' },
        { title: 'Local 2-player', detail: 'Two players on one PC, with keyboard and gamepad support.' },
      ],
    },
  ] as CommandGroup[],
  screens: [
    { src: '/gameplay/title.jpg', alt: 'Title screen: Kaze Guren sits beneath a vast cherry tree.', caption: 'Title screen' },
    { src: '/gameplay/select.jpg', alt: 'Character select screen with the roster portraits.', caption: 'Character select' },
    { src: '/gameplay/versus.jpg', alt: 'Versus loading screen, Kaze Guren against Shimatsu.', caption: 'Versus screen' },
    { src: '/gameplay/casino.jpg', alt: 'The Gilded Wheel, a casino arena with a giant roulette wheel and a crowd, Kaze Guren facing Tachi.', caption: 'The Gilded Wheel' },
    { src: '/gameplay/temple-night.jpg', alt: 'The Temple Garden at night with glowing blossoms, Kaze Guren facing Tachi.', caption: 'Temple Garden, night' },
    { src: '/gameplay/hit-nine.jpg', alt: 'Kaze Guren strikes Shimatsu for a nine-hit combo in the Temple Garden.', caption: 'Nine-hit combo' },
    {
      src: '/gameplay/cold-heart-ice.jpg',
      alt: 'Tatsuya’s Cold Heart: the arena floor frozen into ice plates as an ice blade comes down for a third hit.',
      caption: 'Cold Heart',
    },
    {
      src: '/gameplay/colosseum-juggle.jpg',
      alt: 'Shinji juggles Tatsuya in the air at the Sun Colosseum, a sand arena ringed by stone arches.',
      caption: 'The Sun Colosseum',
    },
    {
      src: '/gameplay/colosseum-assist.jpg',
      alt: 'Shimatsu steps in as Shinji’s assist at the Sun Colosseum, with a green slash in flight.',
      caption: 'Assist call',
    },
  ],
  roadmap: [
    'An open world for Story mode',
    'More fighters joining the roster',
    'New moves with their own animation, effects and sound',
  ],
}

export const artDirection = {
  principles: [
    'Hard two-tone cel shading with warm shadows',
    'Tinted 1–2 px ink lines',
    'Flat faces with designed shadow shapes',
    'Hard colored rim lights',
    'Japanese ink-brush effects',
    'Bloom on effects only',
  ],
  effects: [
    {
      name: 'Holy fire',
      description: 'Clean, vertical and red-orange.',
    },
    {
      name: 'False Vine power',
      description: 'Black-violet and jagged.',
    },
    {
      name: 'Unity field',
      description: 'Soft and aurora-like.',
    },
  ],
  gallery: [
    {
      src: '/images/S01a_kazekure_mountain_path_prayer_stones_banners.jpg',
      alt: 'Stone steps climbing a misty mountain to a temple with a torii gate, prayer stones and banners.',
      caption: 'Kazekure mountain path',
    },
    {
      src: '/images/F1_faith_imperial_avenue_day.jpg',
      alt: 'Grand white stone avenue of the Faith nation under a blue sky, with a tall arch and blue banners.',
      caption: 'Faith imperial avenue',
    },
    {
      src: '/images/R1_raikoku_arena_aerial.jpg',
      alt: 'Aerial view of the Raikoku arena under red-orange skies, with crowds in tiered stands around a sand ring.',
      caption: 'Raikoku arena',
    },
    {
      src: '/images/TempleGarden_4K.jpg',
      alt: 'Two fighters facing off in a sunlit temple garden beside a pagoda and cherry trees.',
      caption: 'Temple Garden',
    },
  ],
}

export type LogTag = 'Combat' | 'Art' | 'Pipeline' | 'QA' | 'Web'

export const devLog: { dateTime: string; label: string; tag: LogTag; text: string }[] = [
  { dateTime: '2026-09-17', label: 'Sep 17', tag: 'Pipeline', text: 'First commit.' },
  { dateTime: '2026-09-29', label: 'Sep 29', tag: 'QA', text: 'Standalone build QA and the automated player tour, which drives the real UI with a virtual pad.' },
  { dateTime: '2026-10-01', label: 'Oct 1', tag: 'Combat', text: 'Combat v2 and release build 6.' },
  { dateTime: '2026-10-05', label: 'Oct 5', tag: 'Art', text: 'Ink flash effect in Unity.' },
  { dateTime: '2026-10-06', label: 'Oct 6', tag: 'Art', text: 'Koji rebuilt in Blender.' },
  { dateTime: '2026-10-14', label: 'Oct 14', tag: 'Combat', text: 'Combat v2.1: throws, guard counters, BRANCH and FRUIT skill tiers.' },
  { dateTime: '2026-12-01', label: 'Dec 1', tag: 'Web', text: 'This project site, built in v0 and refined by hand.' },
]

export const tourStats = {
  heading: 'October 14 player tour',
  detail: 'One automated run through menus, character select and five matches on the release build.',
  stats: [
    { value: '267', label: 'Screens captured' },
    { value: '0', label: 'Errors' },
    { value: '0', label: 'Exceptions' },
    { value: '0', label: 'Shader misses' },
  ],
}

export const techStack: { group: string; items: { name: string; detail: string }[] }[] = [
  {
    group: 'Engine',
    items: [
      { name: 'Unity 6000.6', detail: 'Universal Render Pipeline 17.6, Forward+' },
      { name: 'Direct3D 11', detail: 'MSAA 2×; DX12 measured at about 1.5× the GPU cost' },
      { name: 'Deterministic 60 Hz simulation', detail: '105–150 fps at 1080p' },
    ],
  },
  {
    group: 'Rendering',
    items: [
      { name: 'AnimeCelShading', detail: 'Custom HLSL: two-tone cel, tinted ink lines, hard rim light' },
      { name: 'FXFlat', detail: 'Custom HLSL for flat, ink-brush effects' },
    ],
  },
  {
    group: 'Pipeline',
    items: [
      { name: 'Blender 5.2 and Goo Engine', detail: 'Toon shading; Goo Engine built from source' },
      { name: 'Tripo Studio', detail: '3D characters' },
      { name: 'BlendCap', detail: 'Motion-capture toolset' },
      { name: 'Unity Input System and Timeline', detail: 'Keyboard, gamepad and cinematics' },
    ],
  },
  {
    group: 'Audio',
    items: [
      { name: 'Qwen3-TTS', detail: 'Voices, run locally' },
      { name: 'Music and effects', detail: 'PeriTune (CC BY 4.0), Pixabay and CC0 recordings' },
    ],
  },
]

export const footerContent = {
  status: 'True Vine Fighters is in development.',
  githubLabel: 'View the code on GitHub',
  githubHref: 'https://github.com/karlagli791/true-vine-fighters-ec',
  builtWith: 'Site built with Next.js, Tailwind CSS and v0. Hosted on Vercel.',
}

export const pressKit = {
  intro: 'Facts, art and screenshots for anyone writing about the game.',
  facts: [
    { term: 'Genre', detail: '3D anime arena fighter' },
    { term: 'Status', detail: 'In development, playable build from October 2026' },
    { term: 'Platform', detail: 'Windows PC (development build)' },
    { term: 'Engine', detail: 'Unity 6, Universal Render Pipeline' },
    { term: 'Players', detail: 'One player against the CPU, or two players on one PC, with keyboard and gamepad' },
    { term: 'Modes', detail: 'Story, Versus, Training' },
    { term: 'Teams', detail: 'One main fighter plus two assists' },
    { term: 'Stages', detail: 'Temple Garden (day, dusk and night), War Camp, The Gilded Wheel, The Sun Colosseum' },
  ],
  downloads: [
    {
      label: 'Press kit',
      detail: 'Key art, brand mark, fighter portraits from the select screen, ten 1920 × 1080 screenshots and a fact sheet',
      href: '/press/true-vine-fighters-press-kit.zip',
      filename: 'true-vine-fighters-press-kit.zip',
      meta: 'ZIP · 5.8 MB',
    },
    { label: 'Key art', detail: 'Tachi, Kaze Guren and Tatsuya', href: '/images/TS13_trio_title_key_art.jpg', filename: 'true-vine-fighters-key-art.jpg', meta: 'JPG · 1400 × 781' },
    { label: 'Brand mark', detail: 'The tree-and-vine emblem', href: '/images/B11_brand_mark_tree_vine.jpg', filename: 'true-vine-fighters-brand-mark.jpg', meta: 'JPG · 1400 × 1400' },
  ],
  note: 'All screenshots and clips are captured from the October 2026 build.',
}
