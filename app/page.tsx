import { ArtDirectionSection } from '@/components/art-direction-section'
import { CharactersSection } from '@/components/characters-section'
import { DevLogSection } from '@/components/dev-log-section'
import { GameplaySection } from '@/components/gameplay-section'
import { HeroSection } from '@/components/hero-section'
import { PowerSystemSection } from '@/components/power-system-section'
import { PremiseSection } from '@/components/premise-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteNav } from '@/components/site-nav'
import { StructuredData } from '@/components/structured-data'
import { PressKitSection } from '@/components/press-kit-section'
import { TechStackSection } from '@/components/tech-stack-section'
import { ThemesSection } from '@/components/themes-section'
import { VineSpine } from '@/components/vine-spine'
import { WorldSection } from '@/components/world-section'

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-vine focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <StructuredData />
      <SiteNav />
      <HeroSection />
      <main id="main" className="relative">
        <VineSpine />
        <PremiseSection />
        <WorldSection />
        <PowerSystemSection />
        <CharactersSection />
        <ThemesSection />
        <GameplaySection />
        <ArtDirectionSection />
        <DevLogSection />
        <TechStackSection />
        <PressKitSection />
      </main>
      <SiteFooter />
    </>
  )
}
