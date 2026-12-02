import { Reveal } from '@/components/reveal'
import { SiteSection } from '@/components/site-section'
import { themes } from '@/lib/site-content'

export function ThemesSection() {
  return (
    <SiteSection id="themes" tier="Branch" title="Themes" intro="One spine runs through all three: what you are rooted in, and who you serve.">
      <ul className="border-t border-line">
        {themes.map((theme) => (
          <li key={theme.first} className="border-b border-line">
            <Reveal className="group grid items-baseline gap-2 py-10 sm:py-14 lg:grid-cols-[1fr_auto_1fr] lg:gap-8">
              <span className="font-display text-4xl text-mist/60 transition-colors duration-500 sm:text-6xl lg:text-right lg:text-[clamp(3rem,5.2vw,4.5rem)]">
                {theme.first}
              </span>
              <span className="type-label text-gold">versus</span>
              <span className="relative w-fit font-display text-4xl text-white sm:text-6xl lg:text-[clamp(3rem,5.2vw,4.5rem)]">
                {theme.second}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-2 h-1 origin-left scale-x-0 rounded-full bg-vine transition-transform delay-200 duration-1000 ease-grow group-data-[shown=true]:scale-x-100"
                />
              </span>
            </Reveal>
          </li>
        ))}
      </ul>
    </SiteSection>
  )
}
