import { NationAtlas } from '@/components/nation-atlas'
import { SiteSection } from '@/components/site-section'
import { worldContent } from '@/lib/site-content'

/** Two roots, drawn as a diptych: the living vine is smooth, the counterfeit is jagged. */
function VineDiptych() {
  return (
    <div className="grid overflow-hidden rounded-2xl border border-line md:grid-cols-2">
      <div className="relative isolate bg-[radial-gradient(120%_120%_at_0%_0%,rgb(46_125_79/0.32),transparent_60%)] p-8 sm:p-10">
        <svg aria-hidden="true" viewBox="0 0 200 40" className="h-8 w-40 text-sap" fill="none">
          <path d="M2 20 C 30 2, 50 38, 80 20 S 130 2, 160 20 S 190 34, 198 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <h3 className="type-h3 mt-6 text-white">{worldContent.trueVine.label}</h3>
        <p className="mt-2 text-mist">The living Source.</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {worldContent.trueVine.roots.map((root) => (
            <li key={root} className="rounded-full border border-sap/35 bg-vine/15 px-3.5 py-1.5 text-sm text-bone">
              {root}
            </li>
          ))}
        </ul>
      </div>
      <div className="relative isolate border-t border-line bg-[radial-gradient(120%_120%_at_100%_0%,rgb(122_75_176/0.28),transparent_60%)] p-8 sm:p-10 md:border-t-0 md:border-l">
        <svg aria-hidden="true" viewBox="0 0 200 40" className="h-8 w-40 text-blight" fill="none">
          <path d="M2 20 L 22 6 L 34 30 L 58 8 L 70 34 L 96 4 L 110 28 L 136 10 L 150 32 L 176 6 L 198 22" stroke="currentColor" strokeWidth="2" strokeLinejoin="bevel" />
        </svg>
        <h3 className="type-h3 mt-6 text-white">{worldContent.falseVine.label}</h3>
        <p className="mt-2 text-mist">Its counterfeit.</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {worldContent.falseVine.roots.map((root) => (
            <li key={root} className="rounded-full border border-blight/40 bg-blight/15 px-3.5 py-1.5 text-sm text-bone">
              {root}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export function WorldSection() {
  return (
    <SiteSection id="world" tier="Root" title="The World" intro={worldContent.intro}>
      <VineDiptych />
      <div className="mt-20">
        <NationAtlas />
      </div>
    </SiteSection>
  )
}
