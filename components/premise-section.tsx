import { premise } from '@/lib/site-content'

export function PremiseSection() {
  return (
    <section aria-labelledby="premise-title" className="relative px-5 py-24 sm:px-8 sm:py-32 lg:pl-24">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-20">
        <div>
          <h2 id="premise-title" className="type-label text-gold">
            The premise
          </h2>
          <p className="mt-6 font-display text-3xl leading-tight text-white text-balance sm:text-4xl">
            {premise.heading}
          </p>
          <p className="type-lede mt-8 text-mist text-pretty">{premise.body}</p>
        </div>
        <figure className="self-end border-l-2 border-vine pl-8">
          <blockquote>
            <p className="type-h2 text-white">{premise.question}</p>
          </blockquote>
          <figcaption className="mt-6 leading-relaxed text-mist text-pretty">
            {premise.whyItMatters}
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
