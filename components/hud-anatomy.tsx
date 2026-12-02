'use client'

import Image from 'next/image'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { gameplay } from '@/lib/site-content'

const { hud } = gameplay

/** A real in-game frame with markers on each HUD element. Markers are buttons; the reading appears beside the frame. */
export function HudAnatomy() {
  const [activeId, setActiveId] = useState(hud.spots[0].id)
  const active = hud.spots.find((spot) => spot.id === activeId) ?? hud.spots[0]

  return (
    <figure className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]">
      <div className="relative overflow-hidden rounded-2xl ring-1 ring-line">
        <div className="relative aspect-video">
          <Image src={hud.image} alt={hud.alt} fill sizes="(min-width: 1280px) 60vw, 100vw" className="object-cover" />
          {hud.spots.map((spot, index) => {
            const isActive = spot.id === activeId
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => setActiveId(spot.id)}
                onMouseEnter={() => setActiveId(spot.id)}
                onFocus={() => setActiveId(spot.id)}
                aria-pressed={isActive}
                aria-label={`${index + 1}. ${spot.label}: ${spot.detail}`}
                className="group absolute -translate-x-1/2 -translate-y-1/2 p-2"
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
              >
                <span
                  className={cn(
                    'relative flex size-6 items-center justify-center rounded-full font-mono text-[11px] font-medium transition-all duration-300 ease-grow sm:size-7',
                    isActive ? 'scale-110 bg-gold text-ink' : 'bg-ink/80 text-gold ring-1 ring-gold/70 group-hover:bg-ink',
                  )}
                >
                  {index + 1}
                  {isActive && <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-gold/50 [animation-iteration-count:2]" />}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="flex flex-col">
        <p className="type-label text-gold">HUD anatomy</p>
        <div aria-live="polite" className="panel mt-4 p-6">
          <p className="font-mono text-sm text-mist">
            {String(hud.spots.indexOf(active) + 1).padStart(2, '0')} / {String(hud.spots.length).padStart(2, '0')}
          </p>
          <p className="type-h3 mt-3 text-white">{active.label}</p>
          <p className="mt-3 leading-relaxed text-bone">{active.detail}</p>
        </div>
        <ol className="mt-4 grid grid-cols-2 gap-1.5 text-sm">
          {hud.spots.map((spot, index) => (
            <li key={spot.id}>
              <button
                type="button"
                onClick={() => setActiveId(spot.id)}
                className={cn(
                  'flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left transition-colors',
                  spot.id === activeId ? 'bg-ink-3 text-white' : 'text-mist hover:text-white',
                )}
              >
                <span className="font-mono text-xs text-gold">{index + 1}</span>
                {spot.label}
              </button>
            </li>
          ))}
        </ol>
        <figcaption className="mt-auto pt-6 text-sm leading-relaxed text-mist">{hud.caption}</figcaption>
      </div>
    </figure>
  )
}
