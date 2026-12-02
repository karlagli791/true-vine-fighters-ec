'use client'

import Image from 'next/image'
import { cn } from '@/lib/utils'
import { gameplay } from '@/lib/site-content'
import { useTabs } from '@/components/use-tabs'

const groups = gameplay.commandGroups

/** Styled after the game's own pause-menu command list: one tab per family of mechanics, each with a frame from the build. */
export function CommandList() {
  const { index, tabProps } = useTabs(groups.length, 'horizontal')
  const group = groups[index]

  return (
    <div className="panel overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
        <h3 className="type-label text-gold">Command list</h3>
        <div role="tablist" aria-label="Mechanics" className="flex flex-wrap gap-1">
          {groups.map((g, i) => (
            <button
              key={g.id}
              id={`cmd-tab-${g.id}`}
              aria-controls="cmd-panel"
              {...tabProps(i)}
              className={cn(
                'type-label rounded-full px-3.5 py-2 transition-colors duration-200',
                i === index ? 'bg-bone text-ink' : 'text-mist hover:text-white',
              )}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      <div id="cmd-panel" role="tabpanel" aria-labelledby={`cmd-tab-${group.id}`} className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <ul key={group.id} className="animate-in fade-in divide-y divide-line duration-300">
          {group.items.map((item) => (
            <li key={item.title} className="flex gap-4 px-5 py-5 sm:px-6">
              <span aria-hidden="true" className="mt-2 h-px w-4 shrink-0 bg-ember" />
              <span>
                <span className="block font-medium text-white">{item.title}</span>
                <span className="mt-1 block leading-relaxed text-mist">{item.detail}</span>
              </span>
            </li>
          ))}
        </ul>
        <div className="relative aspect-video border-t border-line lg:aspect-auto lg:border-t-0 lg:border-l">
          <Image
            key={group.image}
            src={group.image}
            alt={group.imageAlt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="animate-in fade-in object-cover duration-500"
          />
        </div>
      </div>
    </div>
  )
}
