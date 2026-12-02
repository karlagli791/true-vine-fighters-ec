import type { ReactNode } from 'react'

type SiteSectionProps = {
  id: string
  number: string
  title: string
  intro?: string
  children: ReactNode
}

export function SiteSection({ id, number, title, intro, children }: SiteSectionProps) {
  const titleId = `${id}-title`

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className="relative scroll-mt-20 overflow-hidden border-t border-white/10 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="relative mx-auto max-w-6xl">
        <header className="mx-auto max-w-3xl text-center">
          <p className="font-display text-sm tracking-[0.3em] text-gold">{number}</p>
          <h2
            id={titleId}
            className="mt-3 font-display text-4xl leading-tight text-white text-balance sm:text-5xl"
          >
            {title}
          </h2>
          {intro && (
            <p className="mt-6 text-lg leading-relaxed text-stone-300 text-pretty">{intro}</p>
          )}
        </header>
        <div className="mt-14">{children}</div>
      </div>
    </section>
  )
}
