import { ArtGallery } from '@/components/art-gallery'
import { CommandList } from '@/components/command-list'
import { GameplayReel } from '@/components/gameplay-reel'
import { HudAnatomy } from '@/components/hud-anatomy'
import { SiteSection } from '@/components/site-section'
import { SuperScrubber } from '@/components/super-scrubber'
import { gameplay, gameplayClips } from '@/lib/site-content'

export function GameplaySection() {
  return (
    <SiteSection id="gameplay" tier="Branch" title="Gameplay" intro={gameplay.intro}>
      {gameplayClips.length > 0 && (
        <div className="mb-20">
          <GameplayReel clips={gameplayClips} />
        </div>
      )}

      <HudAnatomy />

      <div className="mt-20">
        <CommandList />
      </div>

      <div className="mt-20 grid gap-12 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-start">
        <SuperScrubber />
        <div className="rounded-2xl border border-vine/40 bg-vine/10 p-8 lg:mt-16">
          <h3 className="type-label text-sap">On the roadmap</h3>
          <ul className="mt-5 flex flex-col gap-4">
            {gameplay.roadmap.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed text-bone">
                <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-gold" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-20">
        <h3 className="type-label text-gold">Screens from the build</h3>
        <div className="mt-6">
          <ArtGallery items={gameplay.screens} columns={3} />
        </div>
      </div>
    </SiteSection>
  )
}
