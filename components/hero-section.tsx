import Image from 'next/image'
import { heroContent } from '@/lib/site-content'

export function HeroSection() {
  const centerFighter = heroContent.lineup[Math.floor(heroContent.lineup.length / 2)]
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      // pt-24 keeps the title clear of the fixed header on short screens (a phone held sideways);
      // on taller ones the bottom-anchored content never reaches it.
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden pt-24"
    >
      {/* Key art, shown whole like a title screen. Faces sit in the top half; the title takes the stone floor. */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/TS13_trio_title_key_art.jpg"
          alt={heroContent.keyArtAlt}
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="hero-art object-cover object-[50%_22%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_top,var(--color-ink)_6%,rgb(10_13_11/0.9)_28%,rgb(10_13_11/0.35)_52%,transparent_70%,rgb(10_13_11/0.45)_100%)]"
        />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8 sm:pb-20 lg:pl-24">
        <p className="hero-rise flex flex-wrap gap-2">
          {heroContent.kicker.split(' · ').map((part, i) => (
            <span
              key={part}
              className={`type-label whitespace-nowrap rounded-full border bg-ink/70 px-3.5 py-2 backdrop-blur-sm ${
                i === 0 ? 'border-sap/30 text-sap' : 'border-gold/30 text-gold'
              }`}
            >
              {part}
            </span>
          ))}
        </p>
        <h1 id="hero-title" className="hero-rise type-hero mt-5 text-white [animation-delay:120ms]">
          True Vine{' '}
          <br />
          Fighters
        </h1>
        <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <p className="hero-rise max-w-md font-display text-2xl leading-snug text-bone text-balance [animation-delay:240ms] sm:text-3xl">
            {heroContent.tagline}
          </p>
          <div className="hero-rise flex flex-col gap-3 [animation-delay:360ms] sm:flex-row">
            <a
              href="#world"
              className="inline-flex items-center justify-center rounded-full bg-vine px-7 py-3.5 font-medium text-white transition-colors duration-200 hover:bg-[#35905b]"
            >
              Explore the world
            </a>
            <a
              href="#gameplay"
              className="inline-flex items-center justify-center rounded-full border border-line-strong px-7 py-3.5 font-medium text-bone transition-colors duration-200 hover:border-sap hover:text-sap"
            >
              See the combat
            </a>
          </div>
        </div>
        <p className="hero-rise type-label mt-12 text-mist [animation-delay:480ms]">
          Pictured:{' '}
          {/* Narrower than 4:3, the cover crop keeps only the center fighter in view, so the caption names only them. */}
          <span className="[@media(min-aspect-ratio:4/3)]:hidden">{centerFighter.name}</span>
          <span className="hidden [@media(min-aspect-ratio:4/3)]:inline">
            {heroContent.lineup.map((fighter) => fighter.name).join(', ')}
          </span>
        </p>
      </div>
    </section>
  )
}
