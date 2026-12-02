import { SiteSection } from '@/components/site-section'
import { worldContent } from '@/lib/site-content'

type VineList = (typeof worldContent)['trueVine']

function RootList({ label, roots }: VineList) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
      <h3 className="font-display text-xl text-white">{label}</h3>
      <ul className="mt-4 flex flex-wrap gap-2">
        {roots.map((root) => (
          <li
            key={root}
            className="rounded-full border border-white/15 px-3 py-1 text-sm text-stone-200"
          >
            {root}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function WorldSection() {
  return (
    <SiteSection id="world" number="01" title="The World" intro={worldContent.intro}>
      <div className="grid gap-6 md:grid-cols-2">
        <RootList {...worldContent.trueVine} />
        <RootList {...worldContent.falseVine} />
      </div>

      <ul className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {worldContent.nations.map((nation) => (
          <li
            key={nation.name}
            className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
          >
            <div aria-hidden="true" className="h-32 w-full" style={{ background: nation.accent }} />
            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-display text-xl text-white text-balance">{nation.name}</h3>
              {nation.subtitle && (
                <p className="mt-1 text-sm tracking-widest text-gold uppercase">{nation.subtitle}</p>
              )}
              <p className="mt-4 leading-relaxed text-stone-300">{nation.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </SiteSection>
  )
}
