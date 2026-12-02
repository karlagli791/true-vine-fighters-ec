import { characters, gameplay, gameplayClips } from '@/lib/site-content'
import { siteUrl } from '@/lib/site-url'

/** The day the clips were published on this site. */
const CLIPS_PUBLISHED = '2026-12-01'

/**
 * schema.org description of the game, so search engines can read the page as a video game.
 * Screenshots, fighters and clips come from the same content the page shows, so the two never drift.
 */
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
    playMode: ['https://schema.org/SinglePlayer', 'https://schema.org/MultiPlayer'],
    numberOfPlayers: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 2 },
    image: `${siteUrl}/images/TS13_trio_title_key_art.jpg`,
    screenshot: gameplay.screens.map((screen) => `${siteUrl}${screen.src}`),
    // Only fighters playable in the current build.
    character: characters.filter((c) => c.inBuild).map((c) => ({ '@type': 'Person', name: c.name })),
    trailer: gameplayClips.map((clip) => ({
      '@type': 'VideoObject',
      name: `True Vine Fighters: ${clip.label}`,
      description: clip.detail,
      thumbnailUrl: `${siteUrl}${clip.poster}`,
      contentUrl: `${siteUrl}${clip.src}`,
      uploadDate: CLIPS_PUBLISHED,
    })),
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}
