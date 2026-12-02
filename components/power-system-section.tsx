import Image from 'next/image'
import { SiteSection } from '@/components/site-section'
import { powerSystem } from '@/lib/site-content'

export function PowerSystemSection() {
  return (
    <SiteSection id="power-system" tier="Root" title="Power System" intro={powerSystem.intro}>
      <div className="relative isolate">
        <Image
          src="/images/B11_brand_mark_tree_vine.jpg"
          alt=""
          aria-hidden="true"
          width={1024}
          height={1024}
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-auto w-[min(90vw,640px)] -translate-x-1/2 -translate-y-1/2 opacity-[0.08] [mask-image:radial-gradient(closest-side,black_55%,transparent)] [-webkit-mask-image:radial-gradient(closest-side,black_55%,transparent)]"
        />

        <ol className="grid gap-4 md:grid-cols-3">
          {powerSystem.steps.map((step) => (
            <li
              key={step.name}
              className="rounded-2xl border border-vine/40 bg-vine/10 p-6"
            >
              <p className="font-display text-sm tracking-widest text-gold uppercase">{step.step}</p>
              <h3 className="mt-2 font-display text-3xl text-white">{step.name}</h3>
              <p className="mt-1 font-semibold text-vine-light">{step.meaning}</p>
              <p className="mt-4 leading-relaxed text-stone-300">{step.detail}</p>
            </li>
          ))}
        </ol>

        <ul className="mx-auto mt-14 grid max-w-4xl gap-4">
          {powerSystem.points.map((point) => (
            <li
              key={point}
              className="flex gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-5 leading-relaxed text-stone-300"
            >
              <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-vine-light" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </SiteSection>
  )
}
