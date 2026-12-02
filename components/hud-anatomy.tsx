'use client'

import Image from 'next/image'
import { cn } from '@/lib/utils'
import { useTabs } from '@/components/use-tabs'
import { gameplay } from '@/lib/site-content'

const { hud } = gameplay

/**
 * A real in-game frame with numbered markers on each HUD element. The list beside the frame is the
 * control: a tab set, one stop for the keyboard, arrow keys to move. The markers on the frame are
 * pointer shortcuts to the same tabs, so they are left out of the tab order and the accessibility tree.
 */
export function HudAnatomy() {
  const { index, setIndex, tabProps } = useTabs(hud.spots.length, 'both')
  const active = hud.spots[index]

  return (
    <figure className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]">
      <div className="relative overflow-hidden rounded-2xl ring-1 ring-line">
        <div className="relative aspect-video">
          <Image src={hud.image} alt={hud.alt} fill sizes="(min-width: 1280px) 60vw, 100vw" className="object-cover" />
          {hud.spots.map((spot, i) => {
            const isActive = i === index
            return (
              <button
                key={spot.id}
                type="button"
                tabIndex={-1}
                aria-hidden="true"
                // Keep focus where it was: a hidden button that takes focus would strand the arrow keys.
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => setIndex(i)}
                onMouseEnter={() => setIndex(i)}
                className="group absolute -translate-x-1/2 -translate-y-1/2 p-2"
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
              >
                <span
                  className={cn(
                    'relative flex size-6 items-center justify-center rounded-full font-mono text-[11px] font-medium transition-all duration-300 ease-grow sm:size-7',
                    isActive ? 'scale-110 bg-gold text-ink' : 'bg-ink/80 text-gold ring-1 ring-gold/70 group-hover:bg-ink',
                  )}
                >
                  {i + 1}
                  {isActive && <span className="absolute inset-0 animate-ping rounded-full bg-gold/50 [animation-iteration-count:2]" />}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="flex flex-col">
        <h3 className="type-label text-gold">HUD anatomy</h3>
        <div
          id="hud-panel"
          role="tabpanel"
          aria-labelledby={`hud-tab-${active.id}`}
          className="panel mt-4 p-6"
        >
          <p className="font-mono text-sm text-mist">
            {String(index + 1).padStart(2, '0')} / {String(hud.spots.length).padStart(2, '0')}
          </p>
          <p className="type-h3 mt-3 text-white">{active.label}</p>
          <p className="mt-3 leading-relaxed text-bone">{active.detail}</p>
        </div>
        <div role="tablist" aria-label="HUD elements" className="mt-4 grid grid-cols-2 gap-1.5 text-sm">
          {hud.spots.map((spot, i) => (
            <button
              key={spot.id}
              type="button"
              {...tabProps(i)}
              id={`hud-tab-${spot.id}`}
              aria-controls="hud-panel"
              className={cn(
                'flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left transition-colors',
                i === index ? 'bg-ink-3 text-white' : 'text-mist hover:text-white',
              )}
            >
              <span className="font-mono text-xs text-gold">{i + 1}</span>
              {spot.label}
            </button>
          ))}
        </div>
        <figcaption className="mt-auto pt-6 text-sm leading-relaxed text-mist">{hud.caption}</figcaption>
      </div>
    </figure>
  )
}
