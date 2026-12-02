import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Mono } from 'next/font/google'
import { preload } from 'react-dom'
import { siteUrl } from '@/lib/site-url'
import './fonts.css'
import './globals.css'

// Dela Gothic One and Zen Kaku Gothic New are Japanese families. Through next/font they ship
// ~120 unicode-range slices per weight and a 270 KB @font-face table; the site only sets Latin
// text, so fonts.css self-hosts just the Latin and Latin Extended slices.

const monoFont = IBM_Plex_Mono({
  weight: ['400', '500'],
  subsets: ['latin'],
  variable: '--font-plex-mono',
  display: 'swap',
})

const description =
  'True Vine Fighters is a 3D anime arena fighter set in True Vine, a spiritually grounded fantasy saga. Is your power rooted in mercy or wrath?'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'True Vine Fighters | 3D anime arena fighter',
  description,
  applicationName: 'True Vine Fighters',
  keywords: ['True Vine Fighters', 'anime fighting game', '3D arena fighter', 'Unity', 'indie game', 'game development'],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'True Vine Fighters',
    title: 'True Vine Fighters',
    description,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'True Vine Fighters',
    description,
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0a0d0b',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // The hero title (the LCP element) and body copy use these two files first.
  preload('/fonts/dela-gothic-one-400-01.woff2', { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' })
  preload('/fonts/zen-kaku-gothic-new-400-01.woff2', { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' })
  return (
    <html lang="en" className={monoFont.variable}>
      <body>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
