import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Dela_Gothic_One, IBM_Plex_Mono, Zen_Kaku_Gothic_New } from 'next/font/google'
import { siteUrl } from '@/lib/site-url'
import './globals.css'

const displayFont = Dela_Gothic_One({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-dela-gothic',
  display: 'swap',
  // Japanese families ship as ~120 unicode-range slices per weight. Preloading would fetch every one;
  // left to the browser, it downloads only the slices the page's text uses.
  preload: false,
})

const bodyFont = Zen_Kaku_Gothic_New({
  weight: ['400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-zen-kaku',
  display: 'swap',
  preload: false,
})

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
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}
    >
      <body>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
