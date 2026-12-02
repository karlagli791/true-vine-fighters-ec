import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Dela_Gothic_One, IBM_Plex_Mono, Zen_Kaku_Gothic_New } from 'next/font/google'
import './globals.css'

const displayFont = Dela_Gothic_One({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-dela-gothic',
  display: 'swap',
})

const bodyFont = Zen_Kaku_Gothic_New({
  weight: ['400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-zen-kaku',
  display: 'swap',
})

const monoFont = IBM_Plex_Mono({
  weight: ['400', '500'],
  subsets: ['latin'],
  variable: '--font-plex-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'True Vine Fighters | 3D anime arena fighter',
  description:
    'True Vine Fighters is a 3D anime arena fighter set in True Vine, a spiritually grounded fantasy saga. Is your power rooted in mercy or wrath?',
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
