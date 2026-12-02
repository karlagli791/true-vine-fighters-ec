import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

export const alt = 'True Vine Fighters key art: Tachi, Kaze Guren and Tatsuya beside the title.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpengraphImage() {
  const [art, font] = await Promise.all([
    readFile(join(process.cwd(), 'public/images/TS13_trio_title_key_art.jpg')),
    readFile(join(process.cwd(), 'assets/DelaGothicOne-subset.ttf')),
  ])
  const artSrc = `data:image/jpeg;base64,${art.toString('base64')}`

  return new ImageResponse(
    (
      <div style={{ display: 'flex', width: '100%', height: '100%', position: 'relative', background: '#0a0d0b' }}>
        {/* Art fills the right two-thirds; the trio sits clear of the text. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={artSrc}
          alt=""
          width={900}
          height={630}
          style={{ position: 'absolute', top: 0, right: 0, width: 900, height: 630, objectFit: 'cover', objectPosition: '50% 15%' }}
        />
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 300,
            width: 200,
            height: 630,
            display: 'flex',
            backgroundImage: 'linear-gradient(90deg, #0a0d0b 0%, rgba(10,13,11,0) 100%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: 300,
            height: 630,
            padding: '0 0 0 64px',
            overflow: 'visible',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            fontFamily: 'Dela Gothic One',
            background: '#0a0d0b',
          }}
        >
          <div style={{ display: 'flex', fontSize: 15, letterSpacing: 3, width: 440, color: '#c9a227' }}>TRUE POWER FLOWS FROM THE TRUE VINE.</div>
          <div style={{ display: 'flex', flexDirection: 'column', marginTop: 22, fontSize: 76, lineHeight: 1.04, color: '#ffffff' }}>
            <span>True</span>
            <span>Vine</span>
            <span>Fighters</span>
          </div>
          <div style={{ display: 'flex', marginTop: 28, fontSize: 24, width: 440, color: '#8fd3a2' }}>3D anime arena fighter</div>
          <div style={{ display: 'flex', marginTop: 8, fontSize: 24, color: '#a6ada5' }}>In development</div>
        </div>
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 8, display: 'flex', background: '#2e7d4f' }} />
      </div>
    ),
    { ...size, fonts: [{ name: 'Dela Gothic One', data: font, style: 'normal', weight: 400 }] },
  )
}
