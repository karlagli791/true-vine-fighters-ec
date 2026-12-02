import { SiteSection } from '@/components/site-section'
import { devLog } from '@/lib/site-content'

export function DevLogSection() {
  return (
    <SiteSection id="dev-log" tier="Fruit" title="Dev Log">
      <ol className="relative mx-auto max-w-2xl border-l border-vine/60 pl-10">
        {devLog.map((entry) => (
          <li key={entry.dateTime} className="relative pb-10 last:pb-0">
            <span
              aria-hidden="true"
              className="absolute top-1 -left-10 size-4 -translate-x-1/2 rounded-full bg-vine ring-4 ring-night"
            />
            <time dateTime={entry.dateTime} className="font-display text-sm tracking-widest text-gold uppercase">
              {entry.label}
            </time>
            <p className="mt-2 text-lg leading-relaxed text-white text-pretty">{entry.text}</p>
          </li>
        ))}
      </ol>
    </SiteSection>
  )
}
