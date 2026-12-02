import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/**
 * The page follows the game's own power model: the heart is the root, the element is the branch,
 * the techniques are the fruit. Each section is filed under one of the three.
 */
export type VineTier = 'Root' | 'Branch' | 'Fruit'

type SiteSectionProps = {
  id: string
  tier: VineTier
  title: string
  intro?: ReactNode
  /** Center the header instead of the default editorial left alignment. */
  centered?: boolean
  className?: string
  children: ReactNode
}

const tierMeaning: Record<VineTier, string> = {
  Root: 'The heart of it',
  Branch: 'Who and how',
  Fruit: 'What it bears',
}

export function SiteSection({
  id,
  tier,
  title,
  intro,
  centered = false,
  className,
  children,
}: SiteSectionProps) {
  const titleId = `${id}-title`

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      data-vine-node={tier}
      className={cn('relative px-5 py-24 sm:px-8 sm:py-32 lg:pl-24', className)}
    >
      <div className="relative mx-auto max-w-6xl">
        <header
          className={cn(
            'grid gap-6',
            centered ? 'mx-auto max-w-3xl text-center' : 'lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-end lg:gap-16',
          )}
        >
          <div>
            <p className="type-label flex items-center gap-3 text-gold" style={{ justifyContent: centered ? 'center' : undefined }}>
              <span>{tier}</span>
              <span aria-hidden="true" className="reveal-rule h-px w-8 bg-gold/50" />
              <span className="text-mist">{tierMeaning[tier]}</span>
            </p>
            <h2 id={titleId} className="reveal-up type-h2 mt-5 text-white text-balance">
              {title}
            </h2>
          </div>
          {intro && <div className="reveal-up type-lede text-mist text-pretty">{intro}</div>}
        </header>
        <div className="mt-16">{children}</div>
      </div>
    </section>
  )
}
