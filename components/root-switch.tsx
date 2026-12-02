'use client'

import { useId, useState } from 'react'
import { cn } from '@/lib/utils'
import { powerSystem } from '@/lib/site-content'

type Root = 'true' | 'false'

/**
 * The same branch (fire) grown from two different roots. Switching the root redraws the roots,
 * the stem and the flame, and swaps the fruit the branch bears.
 */
export function RootSwitch() {
  const [root, setRoot] = useState<Root>('true')
  const name = useId()
  const { trueFire, falseFire } = powerSystem.sameBranch
  const fire = root === 'true' ? trueFire : falseFire
  const isTrue = root === 'true'

  return (
    <div
      className={cn(
        'grid overflow-hidden rounded-2xl border transition-colors duration-700 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]',
        isTrue ? 'border-ember/30 bg-[linear-gradient(180deg,rgb(224_88_42/0.14),transparent_75%)]' : 'border-blight/40 bg-[linear-gradient(180deg,rgb(122_75_176/0.2),transparent_75%)]',
      )}
    >
      <div className="relative flex items-center justify-center border-b border-line p-6 md:border-r md:border-b-0">
        <svg viewBox="0 0 240 300" className="h-72 w-auto" aria-hidden="true" fill="none">
          {/* ground */}
          <line x1="20" y1="222" x2="220" y2="222" stroke="var(--color-line-strong)" strokeDasharray="3 6" />
          {/* roots and stem: gold roots and one smooth stem, or violet barbed roots and a jagged stem */}
          <g strokeLinecap="round" strokeLinejoin="round" className={cn('transition-opacity duration-700', isTrue ? 'opacity-100' : 'opacity-0')}>
            <g stroke="var(--color-gold)" strokeWidth="2.5">
              <path d="M120 222 C 108 240, 90 250, 74 280" />
              <path d="M120 222 C 122 246, 116 264, 122 292" />
              <path d="M120 222 C 136 238, 154 248, 168 276" />
            </g>
            <path d="M120 222 C 112 196, 130 176, 120 150 C 112 130, 126 116, 120 100" stroke="var(--color-vine)" strokeWidth="4" />
          </g>
          <g strokeLinecap="round" strokeLinejoin="round" className={cn('transition-opacity duration-700', isTrue ? 'opacity-0' : 'opacity-100')}>
            <g stroke="var(--color-blight)" strokeWidth="2.5">
              <path d="M120 222 L 104 238 L 98 236 L 86 258 L 80 256 L 70 282" />
              <path d="M120 222 L 126 242 L 118 252 L 126 270 L 118 292" />
              <path d="M120 222 L 138 236 L 144 234 L 152 256 L 160 254 L 170 280" />
            </g>
            <path d="M120 222 L 110 202 L 128 186 L 112 166 L 130 148 L 114 128 L 126 112 L 120 100" stroke="#5b3a82" strokeWidth="4" />
          </g>
          {/* the fruit: a clean vertical flame, or a burst */}
          <g className="origin-[120px_70px] transition-transform duration-700" style={{ transform: isTrue ? 'scale(1)' : 'scale(1.08)' }}>
            <path
              d="M120 18 C 128 44, 146 58, 144 82 C 142 100, 132 108, 120 112 C 108 108, 98 100, 96 82 C 94 58, 112 44, 120 18 Z"
              fill="url(#true-flame)"
              className={cn('transition-opacity duration-500', isTrue ? 'opacity-100' : 'opacity-0')}
            />
            <path d="M120 54 C 124 68, 132 76, 130 90 C 128 100, 124 104, 120 106 C 116 104, 112 100, 110 90 C 108 76, 116 68, 120 54 Z" fill="#fff3d6" className={cn('transition-opacity duration-500', isTrue ? 'opacity-80' : 'opacity-0')} />
            <path
              d="M120 14 L 130 50 L 166 30 L 144 64 L 180 76 L 142 88 L 160 122 L 122 100 L 84 124 L 100 88 L 60 78 L 96 64 L 72 28 L 110 50 Z"
              fill="url(#false-flame)"
              className={cn('transition-opacity duration-500', isTrue ? 'opacity-0' : 'opacity-100')}
            />
          </g>
          <defs>
            <linearGradient id="true-flame" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0" stopColor="#e0582a" />
              <stop offset="1" stopColor="#ffb36b" />
            </linearGradient>
            <radialGradient id="false-flame" cx="0.5" cy="0.55" r="0.6">
              <stop offset="0" stopColor="#e0582a" />
              <stop offset="0.45" stopColor="#7a4bb0" />
              <stop offset="1" stopColor="#1a0f24" />
            </radialGradient>
          </defs>
        </svg>
      </div>

      <div className="flex flex-col p-7 sm:p-10">
        <fieldset>
          <legend className="type-label text-mist">Choose the root</legend>
          <div className="mt-4 inline-grid grid-cols-2 rounded-full border border-line-strong p-1">
            {(['true', 'false'] as const).map((value) => (
              <label
                key={value}
                className={cn(
                  'relative cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold',
                  root === value ? (value === 'true' ? 'bg-ember text-ink' : 'bg-blight text-white') : 'text-mist hover:text-white',
                )}
              >
                <input type="radio" name={name} value={value} checked={root === value} onChange={() => setRoot(value)} className="sr-only" />
                {value === 'true' ? 'True Vine' : 'False Vine'}
              </label>
            ))}
          </div>
        </fieldset>

        <p className="type-label mt-10 text-mist">
          Branch: <span className="text-white">Fire</span>
        </p>
        <p aria-live="polite" className={cn('type-label mt-2 transition-colors duration-500', isTrue ? 'text-ember' : 'text-[#b48ee0]')}>
          {fire.label}
        </p>
        {/* Held at three lines tall so switching roots never shifts the page. */}
        <ul key={root} className="mt-5 flex min-h-[7.25rem] flex-col gap-1 sm:min-h-[8rem]">
          {fire.words.map((word, i) => (
            <li
              key={word}
              className="animate-in fade-in slide-in-from-bottom-2 fill-mode-both font-display text-3xl text-white duration-500 sm:text-4xl"
              style={{ animationDelay: `${i * 90}ms` }}
            >
              {word}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/** Healing water hardening into ice as the heart grows cold. */
export function HeartSlider() {
  const [cold, setCold] = useState(0)
  const id = useId()
  const t = cold / 100
  const isIce = cold >= 50
  const state = isIce ? 'Ice' : 'Healing water'

  return (
    <div className="panel grid items-center gap-8 p-7 sm:p-10 md:grid-cols-[auto_minmax(0,1fr)]">
      <svg viewBox="0 0 120 140" className="mx-auto h-40 w-auto" aria-hidden="true">
        <path
          d="M60 8 C 72 34, 100 58, 100 88 C 100 112, 82 130, 60 130 C 38 130, 20 112, 20 88 C 20 58, 48 34, 60 8 Z"
          fill="#4fa3d9"
          style={{ opacity: 1 - t }}
        />
        <path d="M44 92 C 44 104, 52 112, 62 114" stroke="#fff" strokeOpacity={0.5 * (1 - t)} strokeWidth="4" strokeLinecap="round" fill="none" />
        <g style={{ opacity: t }} stroke="#dff3ff" strokeWidth="5" strokeLinecap="round">
          <path d="M60 22 V 126" />
          <path d="M15 48 L 105 100" />
          <path d="M15 100 L 105 48" />
          <path d="M48 32 L 60 44 L 72 32 M48 116 L 60 104 L 72 116" fill="none" />
        </g>
      </svg>
      <div>
        <p className="type-label text-mist">Branch: Water</p>
        <p aria-hidden="true" className={cn('mt-3 font-display text-4xl transition-colors duration-500', isIce ? 'text-[#dff3ff]' : 'text-[#7cc4ef]')}>
          {state}
        </p>
        <label htmlFor={id} className="mt-6 block text-sm text-mist">
          How cold the heart grows
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          value={cold}
          onChange={(e) => setCold(Number(e.target.value))}
          aria-valuetext={state}
          className="mt-3 w-full accent-[#7cc4ef]"
        />
        <p className="mt-5 leading-relaxed text-mist text-pretty">{powerSystem.evolves}</p>
      </div>
    </div>
  )
}
