'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { cn } from '@/lib/utils'
import { worldContent } from '@/lib/site-content'
import { useHashSelect } from '@/components/use-hash-select'
import { useTabs } from '@/components/use-tabs'

const nations = worldContent.nations
const nationIds = nations.map((n) => n.id)

export function NationAtlas() {
  const { index, setIndex, tabProps } = useTabs(nations.length, 'vertical')
  const nation = nations[index]
  const wrapRef = useRef<HTMLDivElement>(null)
  // A ruler's dossier, or a shared link, opens a nation with #nation-<id>.
  useHashSelect('nation-', nationIds, setIndex, wrapRef)

  return (
    <div ref={wrapRef} className="grid scroll-mt-24 gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)]">
      <div>
        <h3 className="type-label text-mist">{worldContent.nationsNote}</h3>
        <div role="tablist" aria-orientation="vertical" aria-label="Nations" className="mt-4 flex flex-col gap-1.5">
          {nations.map((item, i) => (
            <button
              key={item.id}
              id={`nation-tab-${item.id}`}
              aria-controls="nation-panel"
              {...tabProps(i)}
              className={cn(
                'group flex items-center gap-4 rounded-xl border px-4 py-3.5 text-left transition-colors duration-200',
                i === index ? 'border-line-strong bg-ink-3' : 'border-transparent hover:bg-ink-2',
              )}
            >
              <span
                aria-hidden="true"
                className={cn('size-3 shrink-0 rounded-full transition-transform duration-300 forced-color-adjust-none', i === index && 'scale-125')}
                style={{ background: item.accent }}
              />
              <span className="min-w-0 flex-1">
                <span className={cn('block font-display text-lg', i === index ? 'text-white' : 'text-bone')}>
                  {item.name}
                </span>
                <span className="type-label mt-1 block text-mist">{item.subtitle}</span>
              </span>
            </button>
          ))}
        </div>
        <p className="mt-4 hidden text-sm text-mist lg:block">Use the arrow keys to move between nations.</p>
      </div>

      <div
        id="nation-panel"
        role="tabpanel"
        aria-labelledby={`nation-tab-${nation.id}`}
        className="panel relative isolate overflow-hidden"
      >
        <div key={nation.id} className="animate-in fade-in duration-500">
          <div className="relative aspect-[16/8] w-full overflow-hidden">
            {nation.image ? (
              <Image
                src={nation.image}
                alt={nation.imageAlt ?? ''}
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover"
              />
            ) : null}
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{ background: nation.accent, opacity: nation.image ? 0.45 : 1, mixBlendMode: nation.image ? 'multiply' : undefined }}
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-2 via-transparent to-transparent" />
            {!nation.image && (
              <span aria-hidden="true" className="absolute right-6 bottom-2 font-display text-[8rem] leading-none text-white/10">
                {nation.name.replace(/^The /, '').charAt(0)}
              </span>
            )}
          </div>

          <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-2">
            <div>
              <h3 className="type-h3 text-white">{nation.name}</h3>
              <p className="type-label mt-2 text-gold">{nation.subtitle}</p>
              <dl className="mt-6 grid gap-5">
                <div>
                  <dt className="type-label text-sap">Calling</dt>
                  <dd className="mt-2 text-lg leading-relaxed text-bone">{nation.calling}</dd>
                </div>
                {nation.now && (
                  <div>
                    <dt className="type-label text-mist">Now</dt>
                    <dd className="mt-2 text-lg leading-relaxed text-bone">{nation.now}</dd>
                  </div>
                )}
              </dl>
            </div>
            <div className="md:border-l md:border-line md:pl-8">
              <p className="type-label text-mist">Palette</p>
              <ul className="mt-4 flex gap-2" aria-label={`${nation.name} palette`}>
                {nation.colors.map((color) => (
                  <li key={color} className="h-14 flex-1 rounded-lg ring-1 ring-line forced-color-adjust-none" style={{ background: color }}>
                    <span className="sr-only">{color}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 leading-relaxed text-mist">{nation.palette}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
