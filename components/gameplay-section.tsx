import { SiteSection } from '@/components/site-section'
import { gameplay } from '@/lib/site-content'

export function GameplaySection() {
  return (
    <SiteSection id="gameplay" tier="Branch" title="Gameplay" intro={gameplay.intro}>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {gameplay.features.map((feature) => (
          <li key={feature.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h3 className="font-display text-lg text-white text-balance">{feature.title}</h3>
            <p className="mt-3 leading-relaxed text-stone-300">{feature.description}</p>
          </li>
        ))}
      </ul>

      <div className="mx-auto mt-14 max-w-3xl rounded-2xl border border-vine/40 bg-vine/10 p-8">
        <h3 className="font-display text-2xl text-white">On the roadmap</h3>
        <ul className="mt-5 flex list-disc flex-col gap-3 pl-5 text-stone-300 marker:text-gold">
          {gameplay.roadmap.map((item) => (
            <li key={item} className="leading-relaxed">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </SiteSection>
  )
}
