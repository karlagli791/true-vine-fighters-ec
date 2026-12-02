import { siteUrl } from '@/lib/site-url'

/** schema.org description of the game, so search engines can read the page as a video game. */
export function StructuredData() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    name: 'True Vine Fighters',
    url: siteUrl,
    description:
      'A 3D anime arena fighter set in True Vine, a spiritually grounded fantasy saga. Every power grows from a root: the True Vine or the False Vine.',
    genre: ['Fighting', 'Arena fighter', 'Anime'],
    gamePlatform: 'PC',
    operatingSystem: 'Windows',
    applicationCategory: 'Game',
    playMode: ['SinglePlayer', 'MultiPlayer'],
    numberOfPlayers: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 2 },
    image: `${siteUrl}/images/TS13_trio_title_key_art.jpg`,
    screenshot: ['hud-warcamp', 'versus', 'hit-nine', 'temple-night', 'cold-heart-ice', 'colosseum-juggle'].map((name) => `${siteUrl}/gameplay/${name}.jpg`),
    gameEngine: 'Unity',
    character: ['Kaze Guren', 'Tachi', 'Tatsuya', 'Koji', 'Shinji', 'Shimatsu'].map((name) => ({ '@type': 'Person', name })),
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}
