import { SiteSection } from '@/components/site-section'
import { techStack } from '@/lib/site-content'

export function TechStackSection() {
  return (
    <SiteSection id="how-its-built" tier="Fruit" title="How It’s Built" intro="The engine, shaders and tools behind the game.">
      <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
        {techStack.map((group) => (
          <section key={group.group} aria-labelledby={`stack-${group.group}`} className="bg-ink p-7 sm:p-8">
            <h3 id={`stack-${group.group}`} className="type-label text-gold">
              {group.group}
            </h3>
            <ul className="mt-5 flex flex-col gap-4">
              {group.items.map((item) => (
                <li key={item.name}>
                  <p className="font-medium text-white">{item.name}</p>
                  <p className="mt-1 text-sm leading-relaxed text-mist">{item.detail}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </SiteSection>
  )
}
