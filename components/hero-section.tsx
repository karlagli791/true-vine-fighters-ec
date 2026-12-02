import Image from 'next/image'
import { VineArt } from '@/components/vine-art'
import { heroContent } from '@/lib/site-content'

export function HeroSection() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden px-5 pt-28 pb-20 sm:px-8 sm:pt-36"
    >
      <VineArt className="-left-24 top-10 h-[120%] w-80 opacity-30" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div className="text-center lg:text-left">
          <h1
            id="hero-title"
            className="font-display text-5xl leading-[0.95] text-white text-balance sm:text-7xl lg:text-8xl"
          >
            {heroContent.title}
          </h1>
          <p className="mt-6 font-display text-2xl leading-snug text-vine-light text-balance sm:text-3xl">
            {heroContent.tagline}
          </p>
          <p className="mt-6 text-lg leading-relaxed text-stone-300 text-pretty">
            {heroContent.whatItIs}
          </p>
          <p className="mt-4 text-lg leading-relaxed text-stone-300 text-pretty">
            {heroContent.whyItMatters}
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href="#world"
              className="inline-flex items-center justify-center rounded-md bg-vine px-6 py-3 font-semibold text-white transition-colors hover:bg-vine/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Explore the world
            </a>
            <a
              href="#gameplay"
              className="inline-flex items-center justify-center rounded-md border border-white/25 px-6 py-3 font-semibold text-white transition-colors hover:border-vine-light hover:text-vine-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              See the combat
            </a>
          </div>
          <p className="mt-6 text-sm text-stone-400">{heroContent.whereToSee}</p>
        </div>
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/10 lg:aspect-[3/4]">
          <Image
            src="/images/TS13_trio_title_key_art.jpg"
            alt="Three fighters in combat stances: a purple-haired fighter in a fox mask casting lightning, a white-robed fighter wielding a blazing red blade, and a blue-haired fighter with ice wings."
            fill
            priority
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/20 to-transparent" />
        </div>
      </div>
    </section>
  )
}
