import { SiteSection } from '@/components/site-section'
import { techStack } from '@/lib/site-content'

export function TechStackSection() {
  return (
    <SiteSection id="how-its-built" tier="Fruit" title="How It’s Built">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {techStack.map((item) => (
          <li key={item.name} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h3 className="font-display text-lg text-white text-balance">{item.name}</h3>
            {item.detail && <p className="mt-2 leading-relaxed text-stone-300">{item.detail}</p>}
          </li>
        ))}
      </ul>
    </SiteSection>
  )
}
