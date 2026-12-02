import { SiteSection } from '@/components/site-section'
import { devLog, tourStats, type LogTag } from '@/lib/site-content'
import { cn } from '@/lib/utils'

const tagColor: Record<LogTag, string> = {
  Combat: 'text-ember border-ember/40',
  Art: 'text-sap border-sap/40',
  Pipeline: 'text-gold border-gold/40',
  QA: 'text-[#9cc3ff] border-[#9cc3ff]/40',
  Web: 'text-bone border-line-strong',
}

export function DevLogSection() {
  return (
    <SiteSection id="dev-log" tier="Fruit" title="Dev Log" intro="Milestones from the project’s own notes, autumn 2026.">
      <div className="grid gap-14 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-20">
        <ol className="relative">
          {devLog.map((entry, i) => (
            <li key={`${entry.dateTime}-${i}`} className="grid grid-cols-[4.5rem_1fr] gap-6 border-t border-line py-6 first:border-t-0 first:pt-0">
              <time dateTime={entry.dateTime} className="font-mono text-sm text-gold">
                {entry.label}
              </time>
              <div>
                <span className={cn('type-label inline-block rounded-full border px-2.5 py-1', tagColor[entry.tag])}>{entry.tag}</span>
                <p className="mt-3 text-lg leading-relaxed text-bone text-pretty">{entry.text}</p>
              </div>
            </li>
          ))}
        </ol>

        {/* A plain container: an <aside> inside a section would be a misplaced complementary landmark. */}
        <div className="panel h-fit p-7 lg:sticky lg:top-28">
          <p className="type-label text-mist">Quality check</p>
          <h3 className="type-h3 mt-3 text-white">
            {tourStats.heading}
          </h3>
          <p className="mt-3 leading-relaxed text-mist">{tourStats.detail}</p>
          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-line">
            {tourStats.stats.map((stat) => (
              <div key={stat.label} className="bg-ink-2 p-5">
                <dt className="type-label text-mist">{stat.label}</dt>
                <dd className="mt-2 font-mono text-4xl text-white">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </SiteSection>
  )
}
