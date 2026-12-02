'use client'

import Image from 'next/image'
import { Pause, Play } from 'lucide-react'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { gameplay } from '@/lib/site-content'

const { superSequence } = gameplay
const FRAME_MS = 700

/** Step through a super move one captured frame at a time: slider, play/pause, or arrow keys. */
export function SuperScrubber() {
  const frames = superSequence.frames
  const [frame, setFrame] = useState(0)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => setFrame((f) => (f + 1) % frames.length), FRAME_MS)
    return () => window.clearInterval(timer)
  }, [playing, frames.length])

  return (
    <figure>
      <div className="flex items-end justify-between gap-4">
        <h3 className="type-h3 text-white">{superSequence.title}</h3>
        <p className="shrink-0 whitespace-nowrap font-mono text-sm text-mist" aria-hidden="true">
          {String(frame + 1).padStart(2, '0')} / {String(frames.length).padStart(2, '0')}
        </p>
      </div>

      <div className="relative mt-6 aspect-video overflow-hidden rounded-2xl ring-1 ring-line">
        {frames.map((f, i) => (
          <Image
            key={f.src}
            src={f.src}
            alt={i === frame ? f.alt : ''}
            aria-hidden={i !== frame}
            fill
            sizes="(min-width: 1024px) 70vw, 100vw"
            className={cn('object-cover transition-opacity duration-200', i === frame ? 'opacity-100' : 'opacity-0')}
          />
        ))}
      </div>

      <div className="mt-5 flex items-center gap-4">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Pause the sequence' : 'Play the sequence'}
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-ember text-white transition-transform duration-200 hover:scale-105"
        >
          {playing ? <Pause className="size-5" /> : <Play className="size-5 translate-x-px" />}
        </button>
        <div className="flex-1">
          <label htmlFor="super-frame" className="sr-only">
            Frame
          </label>
          <input
            id="super-frame"
            type="range"
            min={0}
            max={frames.length - 1}
            step={1}
            value={frame}
            onChange={(event) => {
              setPlaying(false)
              setFrame(Number(event.target.value))
            }}
            aria-valuetext={`Frame ${frame + 1} of ${frames.length}`}
            className="w-full accent-[var(--color-ember)]"
          />
          <div aria-hidden="true" className="mt-2 grid grid-cols-6 gap-1.5">
            {frames.map((f, i) => (
              <button
                key={f.src}
                type="button"
                tabIndex={-1}
                // These are pointer shortcuts for the slider above; keep focus off the hidden buttons.
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => {
                  setPlaying(false)
                  setFrame(i)
                }}
                className={cn(
                  'relative aspect-video overflow-hidden rounded-md ring-1 transition-all',
                  i === frame ? 'ring-2 ring-ember' : 'opacity-60 ring-line hover:opacity-100',
                )}
              >
                <Image src={f.src} alt="" fill sizes="10vw" className="object-cover" />
              </button>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="mt-4 text-sm leading-relaxed text-mist">{superSequence.caption}</figcaption>
    </figure>
  )
}
