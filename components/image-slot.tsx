type ImageSlotProps = {
  label: string
  className?: string
}

export function ImageSlot({ label, className = '' }: ImageSlotProps) {
  return (
    <div
      role="img"
      aria-label={`${label} image slot`}
      className={`flex items-center justify-center rounded-2xl border border-dashed border-vine/60 bg-white/[0.02] bg-[radial-gradient(circle_at_center,rgba(46,125,79,0.2),transparent_70%)] ${className}`}
    >
      <span className="font-display text-xs tracking-[0.25em] text-stone-400 uppercase">
        {label}
      </span>
    </div>
  )
}
