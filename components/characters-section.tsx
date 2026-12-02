import { ImageSlot } from '@/components/image-slot'
import { SiteSection } from '@/components/site-section'
import { characters, type Character } from '@/lib/site-content'

function CharacterCard({ name, role, description, element, swatches }: Character) {
  return (
    <li className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
      <ImageSlot label="Portrait" className="aspect-[3/4] rounded-none border-x-0 border-t-0" />
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl text-white">{name}</h3>
        <p className="mt-1 text-sm text-gold">{role}</p>
        {element && (
          <p className="mt-3 w-fit rounded-full border border-vine-light/40 px-3 py-1 text-xs tracking-widest text-vine-light uppercase">
            Element: {element}
          </p>
        )}
        <p className="mt-4 text-sm leading-relaxed text-stone-300">{description}</p>
        {swatches && (
          <ul aria-label={`${name} color palette`} className="mt-auto flex gap-2 pt-5">
            {swatches.map((swatch) => (
              <li
                key={swatch.name}
                title={swatch.name}
                className="size-6 rounded-full ring-1 ring-white/25"
                style={{ backgroundColor: swatch.hex }}
              >
                <span className="sr-only">{swatch.name}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  )
}

export function CharactersSection() {
  return (
    <SiteSection id="characters" number="02" title="Characters">
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {characters.map((character) => (
          <CharacterCard key={character.name} {...character} />
        ))}
      </ul>
    </SiteSection>
  )
}
