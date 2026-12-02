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
    'Beneath reality runs the True Vine, an unseen living Source. Every person, family and nation is a tree whose roots draw from either the True Vine or its counterfeit, the False Vine. The seven nations are seven great “covenant trees”. When they are rooted rightly, life flows; as they drift, creation itself begins to wither.',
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
      imageAlt: 'Aerial view of the Raikoku arena under red-orange skies, crowds in tiered stands around a sand ring',
    },
    {
      id: 'banky',
      name: 'Banky’s nation',
      subtitle: 'Greed / Prosperity',
      calling: 'To steward abundance, trade and creativity.',
      now: 'Driven by greed and extraction.',
      palette: 'Dark and gritty: purple to black-green',
      colors: ['#6b2fa6', '#2a1840', '#0d1f17'],
      accent: 'linear-gradient(135deg, #6b2fa6 0%, #0d1f17 100%)',
    },
    {
      id: 'faith',
      name: 'The Faith nation',
      subtitle: 'Tree of Faith',
      calling: 'Keepers of doctrine.',
      now: 'Home of the Faith crest, the Royal Guard and the Eternity Gate. White stone built around living trees.',
      palette: 'Pale and dry',
      colors: ['#f3eee2', '#d8cfb8', '#a89f88'],
      accent: 'linear-gradient(135deg, #f3eee2 0%, #a89f88 100%)',
      image: '/images/F1_faith_imperial_avenue_day.jpg',
      imageAlt: 'Grand white stone avenue of the Faith nation under a blue sky, with a tall arch and blue banners',
    },
    {
      id: 'leao',
      name: 'Leao’s Unity nation',
      subtitle: 'Unity',
      calling: 'Communal strength, joy and the gathering of nations.',
      palette: 'Courage and unity: gold and green',
      colors: ['#c9a227', '#7a9a3a', '#2e7d4f'],
      accent: 'linear-gradient(135deg, #c9a227 0%, #2e7d4f 100%)',
    },
    {
      id: 'reigal',
      name: 'Reigal’s nation',
      subtitle: 'Pride / Fear',
      calling: 'A holy fear that keeps rulers humble.',
      palette: 'Vibrant and hot: yellow to rust',
      colors: ['#e6bf2c', '#c27a22', '#8a3b16'],
      accent: 'linear-gradient(135deg, #e6bf2c 0%, #8a3b16 100%)',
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
}

export const characters: Character[] = [
  {
    name: 'Kintaro',
    role: 'Elder son',
    description:
      'The last active True Vine head. His power is unity and sacrificial love, drawing out the gifts of others.',
    element: 'Unity',
    elementKey: 'unity',
    swatches: [
      { name: 'White', hex: '#f4f4ef' },
      { name: 'Navy', hex: '#1d2b4f' },
    ],
  },
  {
    name: 'Koji',
    role: 'Younger brother',
    description: 'A gifted fighter of the fire / wrath branch who believes strength equals worth.',
    element: 'Fire',
    elementKey: 'fire',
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
    tint: '#4b2f8f',
  },
  {
    name: 'Shinji',
    role: 'Young disciple',
    description: 'Hot-headed, at Kaze Guren’s mountain. His fire is strong but uncontrolled.',
    element: 'Fire',
    elementKey: 'fire',
    tint: '#8a2f1c',
  },
  {
    name: 'Leao',
    role: 'Chief',
    description: 'Towering chief of the Unity nation.',
    tint: '#7a6a1f',
  },
  {
    name: 'Tatsuya',
    role: 'Admiral',
    description:
      'Admiral of the Faith forces in an earlier war, an ice wielder known by his frozen cape.',
    element: 'Ice',
    elementKey: 'ice',
    inBuild: true,
    tint: '#3d6fa8',
  },
  {
    name: 'Shimatsu',
    role: 'Veteran',
    description: 'A composed veteran blade fighter from that earlier war.',
    element: 'Blade',
    elementKey: 'blade',
    tint: '#3a4148',
  },
]

export const powerSystem = {
  intro: 'Root, branch, fruit.',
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
  points: [
    'The same branch looks different depending on the root. True-vine fire is precise, protective and cleansing; false-vine fire is explosive and devouring.',
    'Powers evolve with the heart: healing water can harden into ice as its user’s heart grows cold.',
    'Heirlooms are bloodline-locked covenant artifacts that awaken only for their family, and only when the bearer’s heart and calling align.',
    'Forbidden extraction technology tears power out of heirlooms, while the Withering spreads: the nations still show leaves but bear no fruit.',
  ],
}

export const themes = [
  { first: 'Judgment', second: 'Mercy' },
  { first: 'Control', second: 'Trust' },
  { first: 'Fear', second: 'Love' },
]

export const gameplay = {
  intro:
    'A 3D anime arena fighter with a behind-the-back camera and teams of three: one main fighter plus two assists you can switch to.',
  features: [
    {
      title: '7-hit main string',
      description:
        'Branching attacks at any point: launcher, slam, area attack and finisher.',
    },
    {
      title: '5-ability kit',
      description: 'Each fighter has 3 skills, 1 special and 1 ultimate.',
    },
    {
      title: 'EX meter',
      description: '3 bars that power amplified moves.',
    },
    {
      title: 'Ultimate cinematics',
      description: 'Ultimates trigger a cinematic when they land.',
    },
    {
      title: 'Dodges and guarding',
      description:
        'Perfect-dodge timing, a separate guard gauge, throws and guard counters.',
    },
    {
      title: 'BRANCH and FRUIT',
      description: 'Skill tiers named after the vine.',
    },
    {
      title: 'Bond system',
      description: 'Pair cinematics between fighters.',
    },
    {
      title: 'Substitution and Guard Break',
      description: 'Switch to your assists and break through an opponent’s guard.',
    },
    {
      title: 'TRUE FINISH',
      description: 'An extended finisher.',
    },
    {
      title: 'Intro cinematics',
      description: 'Each character has their own intro cinematic.',
    },
    {
      title: 'Local 2-player',
      description: 'Play with keyboard and gamepad support.',
    },
  ],
  roadmap: [
    'Story Mode open world',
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
      name: 'False-vine power',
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
      alt: 'Stone steps climbing a misty mountain to a temple with a torii gate, prayer stones and banners',
      caption: 'Kazekure mountain path',
    },
    {
      src: '/images/F1_faith_imperial_avenue_day.jpg',
      alt: 'Grand white stone avenue of the Faith nation under a blue sky, with a tall arch and blue banners',
      caption: 'Faith imperial avenue',
    },
    {
      src: '/images/R1_raikoku_arena_aerial.jpg',
      alt: 'Aerial view of the Raikoku arena under red-orange skies, with crowds in tiered stands around a sand ring',
      caption: 'Raikoku arena',
    },
    {
      src: '/images/TempleGarden_4K.jpg',
      alt: 'Two fighters facing off in a sunlit temple garden beside a pagoda and cherry trees',
      caption: 'Temple Garden',
    },
  ],
}

export const devLog = [
  { dateTime: '2026-09-17', label: 'Sep 17, 2026', text: 'First commit' },
  {
    dateTime: '2026-10-01',
    label: 'Oct 1, 2026',
    text: 'Combat V2 and release build 6',
  },
  { dateTime: '2026-10-05', label: 'Oct 5, 2026', text: 'Ink flash effect in Unity' },
  { dateTime: '2026-10-06', label: 'Oct 6, 2026', text: 'Koji rebuilt in Blender' },
  {
    dateTime: '2026-10-14',
    label: 'Oct 14, 2026',
    text: 'Combat v2.1 (throws, guard counters, BRANCH/FRUIT skill tiers)',
  },
]

export const techStack = [
  { name: 'Unity 6 (6000.6)', detail: 'With URP Forward+' },
  { name: 'Custom HLSL shaders', detail: 'AnimeCelShading and FXFlat' },
  {
    name: 'Deterministic 60 Hz gameplay simulation',
    detail: '105–150 fps at 1080p',
  },
  { name: 'Blender 5.2 and Goo Engine', detail: 'Toon shading' },
  { name: 'Tripo Studio', detail: '3D characters' },
  { name: 'Unity Input System and Timeline', detail: '' },
]

export const footerContent = {
  status: 'True Vine Fighters: in development',
  githubLabel: 'View the code on GitHub',
  githubHref: 'https://github.com/karlagli791/true-vine-fighters-ec',
}
