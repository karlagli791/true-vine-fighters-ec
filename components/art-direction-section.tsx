import { ImageSlot } from '@/components/image-slot'
import { SiteSection } from '@/components/site-section'
import { artDirection } from '@/lib/site-content'

export function ArtDirectionSection() {
  return (
    <SiteSection id="art-direction" number="06" title="Art Direction">
      <ul className="mx-auto grid max-w-4xl gap-3 sm:grid-cols-2">
        {artDirection.principles.map((principle) => (
          <li
            key={principle}
            className="flex gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-5 text-stone-300"
          >
            <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-gold" />
            <span>{principle}</span>
          </li>
        ))}
      </ul>

      <ul className="mt-14 grid gap-6 md:grid-cols-3">
        {artDirection.effects.map((effect) => (
          <li key={effect.name} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h3 className="font-display text-xl text-white">{effect.name}</h3>
            <p className="mt-3 leading-relaxed text-stone-300">{effect.description}</p>
          </li>
        ))}
      </ul>

      <ul className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
        {artDirection.gallery.map((slot, index) => (
          <li key={`${slot.label}-${index}`}>
            <ImageSlot label={slot.label} className="aspect-video w-full" />
          </li>
        ))}
      </ul>
    </SiteSection>
  )
}
