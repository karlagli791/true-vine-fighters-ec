'use client'

import Image from 'next/image'
import { MapPin, Play } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { characters, gameplayClips, worldContent, type Character } from '@/lib/site-content'
import { ElementIcon } from '@/components/element-icon'
import { reopenIfSameHash } from '@/components/use-hash-select'
import { useTabs } from '@/components/use-tabs'

function baseColor(character: Character) {
  return character.swatches?.[1]?.hex ?? character.swatches?.[0]?.hex ?? character.tint ?? '#2e7d4f'
}

function isLight(hex: string) {
  const value = parseInt(hex.slice(1), 16)
  return 0.299 * ((value >> 16) & 255) + 0.587 * ((value >> 8) & 255) + 0.114 * (value & 255) > 160
}

function Monogram({ character, size }: { character: Character; size: 'sm' | 'lg' }) {
  const color = baseColor(character)
  return (
    <span
      aria-hidden="true"
      className="relative flex size-full items-center justify-center overflow-hidden"
      style={{ background: `radial-gradient(circle at 50% 35%, ${color}, #0a0d0b 125%)` }}
    >
      <span
        className={cn(
          'font-display leading-none',
          isLight(color) ? 'text-ink' : 'text-white',
          size === 'lg' ? 'text-[6.5rem] sm:text-[13rem]' : 'text-3xl',
        )}
      >
        {character.name.charAt(0)}
      </span>
      {size === 'lg' && (
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full text-white/10" preserveAspectRatio="none">
          <path d="M0 100 C 30 70, 20 40, 50 30 S 80 0, 100 10" fill="none" stroke="currentColor" strokeWidth="0.4" />
        </svg>
      )}
    </span>
  )
}

/** The fighter's select-screen art from the build, or a monogram for those not yet in it. */
function CharacterArt({ character, size }: { character: Character; size: 'sm' | 'lg' }) {
  if (!character.portrait) return <Monogram character={character} size={size} />
  return (
    <span className="relative block size-full overflow-hidden bg-ink-3">
      <Image
        src={character.portrait}
        alt={size === 'lg' ? (character.portraitAlt ?? `${character.name}’s select-screen portrait from the current build.`) : ''}
        fill
        sizes={size === 'lg' ? '(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 100vw' : '(min-width: 1024px) 10vw, 25vw'}
        className={cn('object-cover', size === 'lg' ? 'object-[50%_15%]' : 'object-[50%_20%]')}
      />
      {size === 'lg' && !character.inBuild && (
        <span className="type-label absolute bottom-3 left-3 rounded-full bg-ink/80 px-2.5 py-1 text-bone backdrop-blur-sm">Concept art</span>
      )}
    </span>
  )
}

/** A jump from the dossier to the same fighter elsewhere on the page (their clip, their nation). */
function DossierLink({ hash, icon, children }: { hash: string; icon: ReactNode; children: ReactNode }) {
  return (
    <a
      href={hash}
      onClick={() => reopenIfSameHash(hash)}
      className="group mt-5 inline-flex items-center gap-2.5 self-start rounded-full text-sm font-medium text-sap hover:text-white"
    >
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-sap/15 ring-1 ring-sap/40 transition-colors group-hover:bg-sap group-hover:text-ink">
        {icon}
      </span>
      {children}
    </a>
  )
}

export function CharacterRoster() {
  const { index, tabProps } = useTabs(characters.length, 'both')
  const character = characters[index]
  const clip = character.clip ? gameplayClips.find((c) => c.id === character.clip) : undefined
  const nation = character.nation ? worldContent.nations.find((n) => n.id === character.nation) : undefined

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12">
      {/* Dossier */}
      <div
        id="character-panel"
        role="tabpanel"
        aria-labelledby={`character-tab-${index}`}
        className="panel order-2 overflow-hidden"
      >
        <div key={character.name} className="grid animate-in fade-in duration-500 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          {/* Without a portrait, a monogram needs only a band on phones, not a full portrait frame. */}
          <div className={cn('sm:aspect-auto sm:min-h-[26rem]', character.portrait ? 'aspect-[4/5]' : 'aspect-[2/1]')}>
            <CharacterArt character={character} size="lg" />
          </div>
          <div className="flex flex-col p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <p className="type-label text-gold">{character.role}</p>
              {character.inBuild && (
                <p className="type-label rounded-full border border-sap/40 px-2.5 py-1 text-sap">In the current build</p>
              )}
            </div>
            <h3 className="mt-4 font-display text-[clamp(2rem,3.4vw,3rem)] leading-none text-white text-balance">
              {character.name}
            </h3>
            {character.epithet && <p className="mt-3 font-display text-lg text-bone/80">{character.epithet}</p>}
            {character.element && character.elementKey && (
              <p className="mt-5 flex items-center gap-3 text-sap">
                <ElementIcon element={character.elementKey} className="size-5" />
                <span className="type-label">{character.element}</span>
              </p>
            )}
            <p className="mt-6 text-lg leading-relaxed text-bone text-pretty">{character.description}</p>
            {clip && (
              <DossierLink hash={`#clip-${clip.id}`} icon={<Play className="size-3.5 translate-x-px" aria-hidden="true" />}>
                Watch {clip.label}
              </DossierLink>
            )}
            {nation && (
              <DossierLink hash={`#nation-${nation.id}`} icon={<MapPin className="size-3.5" aria-hidden="true" />}>
                See {nation.name}
              </DossierLink>
            )}
            {character.tags && (
              <div className="mt-6">
                <p className="type-label text-mist">Fighting style</p>
                <ul aria-label={`${character.name} fighting style`} className="mt-3 flex flex-wrap gap-2">
                  {character.tags.map((tag) => (
                    <li key={tag} className="rounded-full border border-line-strong px-3 py-1 text-sm text-bone">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {character.swatches && (
              <div className="mt-auto pt-8">
                <p className="type-label text-mist">Palette</p>
                <ul aria-label={`${character.name} palette`} className="mt-3 flex flex-wrap gap-3">
                  {character.swatches.map((swatch) => (
                    <li key={swatch.name} className="flex items-center gap-2 text-sm text-mist">
                      <span className="size-5 rounded-full ring-1 ring-line-strong forced-color-adjust-none" style={{ background: swatch.hex }} />
                      {swatch.name}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Select grid */}
      <div className="order-1">
        <div role="tablist" aria-label="Characters" className="grid grid-cols-4 gap-2 sm:gap-3">
          {characters.map((item, i) => (
            <button
              key={item.name}
              id={`character-tab-${i}`}
              aria-controls="character-panel"
              {...tabProps(i)}
              className={cn(
                'group relative aspect-[3/4] overflow-hidden rounded-xl ring-1 transition-all duration-300 ease-grow',
                i === index ? 'ring-2 ring-gold' : 'ring-line hover:ring-line-strong',
              )}
            >
              <span className={cn('absolute inset-0 transition-[filter] duration-300', i === index ? '' : 'grayscale-[0.6] group-hover:grayscale-0')}>
                <CharacterArt character={item} size="sm" />
              </span>
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/95 to-transparent px-2 pt-6 pb-2 text-left">
                <span className="block truncate text-xs font-medium text-white sm:text-sm">{item.name}</span>
              </span>
              {item.inBuild && (
                <span aria-hidden="true" className="absolute top-2 right-2 size-2 rounded-full bg-sap shadow-[0_0_8px] shadow-sap" />
              )}
            </button>
          ))}
        </div>
        <p className="mt-5 flex items-center gap-2 text-sm text-mist">
          <span aria-hidden="true" className="size-2 rounded-full bg-sap" />
          In the current build.
        </p>
        <p className="mt-2 hidden text-sm text-mist lg:block">Use the arrow keys to move through the roster.</p>
      </div>
    </div>
  )
}
