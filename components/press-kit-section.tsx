import { ArrowDownToLine } from 'lucide-react'
import { CopyButton } from '@/components/copy-button'
import { SiteSection } from '@/components/site-section'
import { pressKit } from '@/lib/site-content'
import { siteUrl } from '@/lib/site-url'

/** The facts as plain text, ready to paste into an article or a notes app. */
const factSheet = [
  'True Vine Fighters: fact sheet',
  '',
  ...pressKit.facts.map((fact) => `${fact.term}: ${fact.detail}`),
  '',
  `Website: ${siteUrl}`,
  `Press kit: ${siteUrl}${pressKit.downloads[0].href}`,
].join('\n')

export function PressKitSection() {
  const [primary, ...rest] = pressKit.downloads
  return (
    <SiteSection id="press" tier="Fruit" title="Press Kit" intro={pressKit.intro}>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16">
        <div className="flex flex-col gap-6">
          <dl className="divide-y divide-line border-y border-line">
            {pressKit.facts.map((fact) => (
              <div key={fact.term} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr] sm:gap-6">
                <dt className="type-label pt-1 text-gold">{fact.term}</dt>
                <dd className="text-lg text-bone">{fact.detail}</dd>
              </div>
            ))}
          </dl>
          <CopyButton text={factSheet} label="Copy fact sheet" doneLabel="Fact sheet copied" />
        </div>

        <div className="flex flex-col gap-4">
          {/* The action comes first in the markup, so a screen reader hears "Download the press kit" before
              the size; flex-col-reverse keeps the size label on top on screen. */}
          <a
            href={primary.href}
            download={primary.filename}
            className="group relative isolate flex flex-col overflow-hidden rounded-2xl border border-sap/40 bg-vine/15 p-7 transition-colors duration-300 hover:border-sap hover:bg-vine/25"
          >
            <span className="flex items-start justify-between gap-6">
              <span className="flex flex-col-reverse">
                <span className="mt-3 block font-display text-3xl text-white">Download the {primary.label.toLowerCase()}</span>
                <span className="type-label text-sap">{primary.meta}</span>
              </span>
              <ArrowDownToLine aria-hidden="true" className="size-7 shrink-0 text-sap transition-transform duration-300 group-hover:translate-y-0.5" />
            </span>
            <span className="mt-4 leading-relaxed text-mist">{primary.detail}</span>
          </a>
          {rest.map((item) => (
            <a
              key={item.href}
              href={item.href}
              download={item.filename}
              className="group flex items-center justify-between gap-6 rounded-2xl border border-line-strong p-5 transition-colors duration-300 hover:border-sap hover:bg-ink-2"
            >
              <span>
                <span className="block font-medium text-white">
                  <span className="sr-only">Download </span>
                  {item.label}
                </span>
                <span className="mt-1 block text-sm text-mist">{item.detail}</span>
              </span>
              <span className="flex shrink-0 items-center gap-3">
                <span className="font-mono text-xs text-mist">{item.meta}</span>
                <ArrowDownToLine aria-hidden="true" className="size-5 text-mist transition-colors group-hover:text-sap" />
              </span>
            </a>
          ))}
          <p className="mt-2 text-sm text-mist">{pressKit.note}</p>
        </div>
      </div>
    </SiteSection>
  )
}
