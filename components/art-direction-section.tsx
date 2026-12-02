import { ArtGallery } from '@/components/art-gallery'
import { SiteSection } from '@/components/site-section'
import { artDirection } from '@/lib/site-content'

/** Each effect gets a small swatch drawn in the way the art direction describes it. */
const effectSwatch: Record<string, string> = {
  'Holy fire': 'linear-gradient(0deg, #e0582a 0%, #ffb36b 55%, transparent 100%)',
  'False Vine power': 'repeating-linear-gradient(135deg, #1a0f24 0 6px, #7a4bb0 6px 9px)',
  'Unity field': 'radial-gradient(80% 60% at 30% 40%, #8fd3a2aa, transparent 60%), radial-gradient(70% 60% at 75% 60%, #9cc3ffaa, transparent 60%), #101511',
}

export function ArtDirectionSection() {
  return (
    <SiteSection id="art-direction" tier="Fruit" title="Art Direction" intro="Handmade anime, rendered in real time.">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        {/* The rules have no order, so they are marked with the vine's gold node rather than numbered. */}
        <ul className="divide-y divide-line border-y border-line">
          {artDirection.principles.map((principle) => (
            <li key={principle} className="flex items-start gap-5 py-4">
              <span aria-hidden="true" className="mt-[0.7rem] size-1.5 shrink-0 rotate-45 bg-gold" />
              <span className="text-lg text-bone">{principle}</span>
            </li>
          ))}
        </ul>
        <ul className="grid gap-4 self-start sm:grid-cols-3">
          {artDirection.effects.map((effect) => (
            <li key={effect.name} className="panel flex overflow-hidden sm:block">
              {/* A side swatch on phones keeps the three cards to one screen; a top band from sm up. */}
              <div aria-hidden="true" className="w-24 shrink-0 forced-color-adjust-none sm:h-28 sm:w-auto" style={{ background: effectSwatch[effect.name] }} />
              <div className="p-4 sm:p-5">
                <h3 className="font-display text-lg text-white">{effect.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{effect.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-20">
        <h3 className="type-label text-gold">Stage art</h3>
        <div className="mt-6">
          <ArtGallery items={artDirection.gallery} />
        </div>
      </div>
    </SiteSection>
  )
}
