import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'True Vine Fighters',
    short_name: 'True Vine',
    description: 'Project site for True Vine Fighters, a 3D anime arena fighter in development.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0a0d0b',
    theme_color: '#0a0d0b',
    icons: [
      { src: '/icon.png', sizes: '192x192', type: 'image/png' },
      { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  }
}
