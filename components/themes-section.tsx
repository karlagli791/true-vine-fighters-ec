import { SiteSection } from '@/components/site-section'
import { themes } from '@/lib/site-content'

export function ThemesSection() {
  return (
    <SiteSection id="themes" tier="Branch" title="Themes">
      <ul className="flex flex-col gap-10 text-center">
        {themes.map((theme) => (
          <li key={theme.first} className="font-display text-4xl leading-tight text-balance sm:text-6xl lg:text-7xl">
            <span className="text-stone-500">{theme.first}</span>
            <span className="mx-3 text-base align-middle text-gold sm:text-xl">vs</span>
            <span className="text-white">{theme.second}</span>
          </li>
        ))}
      </ul>
    </SiteSection>
  )
}
