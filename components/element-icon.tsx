import { CloudLightning, Flame, HeartHandshake, Snowflake, Sword, Wind, type LucideProps } from 'lucide-react'
import type { ElementKey } from '@/lib/site-content'

const icons: Record<ElementKey, React.ComponentType<LucideProps>[]> = {
  unity: [HeartHandshake],
  fire: [Flame],
  'wind-fire': [Wind, Flame],
  storm: [CloudLightning],
  ice: [Snowflake],
  blade: [Sword],
}

export function ElementIcon({ element, className }: { element: ElementKey; className?: string }) {
  return (
    <span aria-hidden="true" className="inline-flex items-center gap-1">
      {icons[element].map((Icon, i) => (
        <Icon key={i} className={className} strokeWidth={1.75} />
      ))}
    </span>
  )
}
