type VineArtProps = {
  className?: string
}

export function VineArt({ className = '' }: VineArtProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 400 800"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none absolute text-vine ${className}`}
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M200 0 C120 120 280 220 200 360 S120 560 230 800" />
        <path d="M200 360 C260 330 320 350 360 300" />
        <path d="M200 360 C150 380 90 360 50 400" />
        <path d="M250 560 C300 540 340 560 380 520" />
        <path d="M150 220 C110 200 80 160 60 120" />
        <path d="M230 800 C200 760 170 740 150 700" />
        <path d="M230 800 C260 770 290 760 320 730" />
        <path d="M230 800 C235 780 215 770 205 755" />
      </g>
      <g fill="currentColor" opacity="0.6">
        <ellipse cx="290" cy="330" rx="22" ry="8" transform="rotate(-25 290 330)" />
        <ellipse cx="110" cy="385" rx="20" ry="7" transform="rotate(20 110 385)" />
        <ellipse cx="350" cy="530" rx="18" ry="6" transform="rotate(-15 350 530)" />
        <ellipse cx="90" cy="150" rx="18" ry="6" transform="rotate(-40 90 150)" />
        <ellipse cx="250" cy="745" rx="16" ry="5" transform="rotate(30 250 745)" />
      </g>
    </svg>
  )
}
