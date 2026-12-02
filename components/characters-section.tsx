import { CharacterRoster } from '@/components/character-roster'
import { SiteSection } from '@/components/site-section'

export function CharactersSection() {
  return (
    <SiteSection
      id="characters"
      tier="Branch"
      title="Characters"
      intro="The saga’s cast, from the two brothers at its heart to the masters and veterans around them."
    >
      <CharacterRoster />
    </SiteSection>
  )
}
