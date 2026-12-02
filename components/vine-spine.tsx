'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * The page's signature: a vine that grows down the left gutter as the reader scrolls.
 * It sprouts a node at every section (labelled Root, Branch or Fruit) and a leaf between them.
 * Desktop only; with reduced motion it is drawn in full from the start.
 */

type Node = { y: number; tier: string; title: string }

const X = 44 // centre line of the vine inside its 88px gutter
const SWAY = 14

function buildPath(height: number) {
  const step = 360
  let d = `M ${X} 0`
  let y = 0
  let side = 1
  while (y < height) {
    const next = Math.min(y + step, height)
    const mid = (y + next) / 2
    d += ` C ${X + SWAY * side} ${y + step * 0.25}, ${X + SWAY * side} ${mid + step * 0.25}, ${X} ${next}`
    y = next
    side *= -1
  }
  return d
}

export function VineSpine() {
  const rootRef = useRef<HTMLDivElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const [height, setHeight] = useState(0)
  const [nodes, setNodes] = useState<Node[]>([])
  const [progress, setProgress] = useState(0)

  // Measure the main column and the section anchors.
  useEffect(() => {
    const root = rootRef.current
    const main = root?.parentElement
    if (!root || !main) return

    const measure = () => {
      const top = main.getBoundingClientRect().top + window.scrollY
      setHeight(main.scrollHeight)
      setNodes(
        Array.from(main.querySelectorAll<HTMLElement>('[data-vine-node]')).map((section) => ({
          y: section.getBoundingClientRect().top + window.scrollY - top + 112,
          tier: section.dataset.vineNode ?? '',
          title: section.querySelector('h2')?.textContent ?? '',
        })),
      )
    }

    measure()
    const resizeObserver = new ResizeObserver(measure)
    resizeObserver.observe(main)
    return () => resizeObserver.disconnect()
  }, [])

  // Grow with scroll.
  useEffect(() => {
    const main = rootRef.current?.parentElement
    if (!main) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')

    let frame = 0
    const update = () => {
      frame = 0
      if (reduce.matches) {
        setProgress(1)
        return
      }
      const rect = main.getBoundingClientRect()
      const reach = window.innerHeight * 0.62 - rect.top
      setProgress(Math.max(0, Math.min(1, reach / rect.height)))
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    reduce.addEventListener('change', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      reduce.removeEventListener('change', schedule)
    }
  }, [])

  const grownTo = progress * height

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-[max(0px,calc(50%-36rem-1.5rem))] hidden w-[88px] lg:block"
      style={{ height }}
    >
      {height > 0 && (
        <svg width="88" height={height} viewBox={`0 0 88 ${height}`} className="overflow-visible">
          {/* The full vine, faint, so the path ahead is legible. */}
          <path d={buildPath(height)} fill="none" stroke="var(--color-line)" strokeWidth="1.5" />
          {/* The grown vine. */}
          <path
            ref={pathRef}
            d={buildPath(height)}
            fill="none"
            stroke="var(--color-vine)"
            strokeWidth="2.5"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={1 - progress}
          />
          {nodes.map((node, index) => {
            const reached = grownTo >= node.y
            const leafY = index < nodes.length - 1 ? (node.y + nodes[index + 1].y) / 2 : node.y + 220
            const leafSide = index % 2 === 0 ? 1 : -1
            return (
              <g key={`${node.tier}-${node.y}`}>
                <ellipse
                  cx={X + leafSide * 16}
                  cy={leafY}
                  rx="13"
                  ry="5"
                  transform={`rotate(${leafSide * -28} ${X + leafSide * 16} ${leafY})`}
                  fill="var(--color-sap)"
                  style={{
                    opacity: grownTo >= leafY ? 0.75 : 0,
                    transform: grownTo >= leafY ? undefined : 'scale(0.4)',
                    transformOrigin: `${X}px ${leafY}px`,
                    transition: 'opacity 500ms var(--ease-grow), transform 500ms var(--ease-grow)',
                  }}
                />
                <circle
                  cx={X}
                  cy={node.y}
                  r={reached ? 7 : 5}
                  fill={reached ? 'var(--color-gold)' : 'var(--color-ink)'}
                  stroke={reached ? 'var(--color-gold)' : 'var(--color-line-strong)'}
                  strokeWidth="1.5"
                  style={{ transition: 'all 400ms var(--ease-grow)' }}
                />
                {reached && (
                  <circle cx={X} cy={node.y} r="14" fill="none" stroke="var(--color-gold)" strokeOpacity="0.25" />
                )}
              </g>
            )
          })}
        </svg>
      )}
    </div>
  )
}
