import { SiteSection } from '@/components/site-section'
import { powerSystem } from '@/lib/site-content'

/** Root, branch, fruit drawn as one growing line: roots below the ground, a branch, a fruit. */
function GrowthDiagram() {
  return (
    <svg aria-hidden="true" viewBox="0 0 1000 150" className="hidden h-auto w-full md:block" fill="none">
      <line x1="0" y1="96" x2="1000" y2="96" stroke="var(--color-line)" strokeDasharray="4 6" />
      {/* roots */}
      <g stroke="var(--color-gold)" strokeWidth="2" strokeLinecap="round">
        <path d="M166 96 C 150 112, 128 118, 112 140" />
        <path d="M166 96 C 170 116, 160 130, 168 148" />
        <path d="M166 96 C 186 110, 206 118, 220 138" />
      </g>
      {/* stem to branch to fruit */}
      <path d="M166 96 C 300 96, 360 40, 500 52 S 720 92, 834 54" stroke="var(--color-vine)" strokeWidth="3" strokeLinecap="round" />
      <path d="M500 52 C 520 30, 560 22, 590 24" stroke="var(--color-vine)" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="604" cy="22" rx="16" ry="6" transform="rotate(-12 604 22)" fill="var(--color-sap)" opacity="0.8" />
      <circle cx="166" cy="96" r="8" fill="var(--color-gold)" />
      <circle cx="500" cy="52" r="8" fill="var(--color-vine)" stroke="var(--color-sap)" strokeWidth="2" />
      <circle cx="846" cy="50" r="18" fill="var(--color-ember)" opacity="0.9" />
      <circle cx="840" cy="44" r="5" fill="#fff" opacity="0.35" />
    </svg>
  )
}

export function PowerSystemSection() {
  const { sameBranch } = powerSystem
  return (
    <SiteSection id="power-system" tier="Root" title="Power System" intro="Root, branch, fruit. The heart decides what an element becomes.">
      <GrowthDiagram />
      <ol className="grid gap-4 md:-mt-2 md:grid-cols-3">
        {powerSystem.steps.map((step, i) => (
          <li key={step.name} className="panel p-6">
            <p className="type-label text-mist">
              <span className="text-gold">{String(i + 1).padStart(2, '0')}</span> · {step.meaning}
            </p>
            <h3 className="mt-3 font-display text-4xl text-white">{step.name}</h3>
            <p className="mt-4 leading-relaxed text-mist">{step.detail}</p>
          </li>
        ))}
      </ol>

      <div className="mt-20">
        <h3 className="type-h3 text-white">{sameBranch.heading}</h3>
        <div className="mt-6 grid overflow-hidden rounded-2xl border border-line md:grid-cols-2">
          <div className="relative isolate overflow-hidden bg-[linear-gradient(180deg,rgb(224_88_42/0.2),transparent_70%)] p-8 sm:p-10">
            <svg aria-hidden="true" viewBox="0 0 60 120" className="absolute top-6 right-8 -z-10 h-32 text-ember/70" fill="currentColor">
              <path d="M30 2 C 34 30, 46 44, 44 70 C 42 96, 36 110, 30 118 C 24 110, 18 96, 16 70 C 14 44, 26 30, 30 2 Z" />
            </svg>
            <p className="type-label text-ember">{sameBranch.trueFire.label}</p>
            <ul className="mt-6 flex flex-col gap-1">
              {sameBranch.trueFire.words.map((word) => (
                <li key={word} className="font-display text-3xl text-white sm:text-4xl">
                  {word}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative isolate overflow-hidden border-t border-line bg-[linear-gradient(180deg,rgb(122_75_176/0.24),transparent_70%)] p-8 sm:p-10 md:border-t-0 md:border-l">
            <svg aria-hidden="true" viewBox="0 0 120 120" className="absolute top-6 right-8 -z-10 h-32 text-blight/80" fill="currentColor">
              <path d="M60 4 L 70 40 L 104 18 L 82 52 L 116 64 L 78 74 L 96 112 L 60 86 L 26 114 L 42 74 L 4 66 L 38 52 L 14 16 L 50 40 Z" />
            </svg>
            <p className="type-label text-[#b48ee0]">{sameBranch.falseFire.label}</p>
            <ul className="mt-6 flex flex-col gap-1">
              {sameBranch.falseFire.words.map((word) => (
                <li key={word} className="font-display text-3xl text-white sm:text-4xl">
                  {word}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="type-lede mt-8 max-w-3xl text-mist text-pretty">{powerSystem.evolves}</p>
      </div>

      <dl className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
        {powerSystem.notes.map((note) => (
          <div key={note.title} className="bg-ink p-7">
            <dt className="font-display text-xl text-white">{note.title}</dt>
            <dd className="mt-3 leading-relaxed text-mist">{note.text}</dd>
          </div>
        ))}
      </dl>
    </SiteSection>
  )
}
