'use client'

import { useEffect, useMemo, useRef, useState } from 'react'

/**
 * The page's signature: a vine that grows down the left gutter as the reader scrolls.
 * It sprouts a node at every section (labelled Root, Branch or Fruit) and a leaf between them.
 * Desktop only; with reduced motion it is drawn in full from the start.
 *
 * Scrolling writes the vine's length straight to the SVG each frame; React re-renders only when
 * the vine passes a node or a leaf, which is a handful of times per page.
 */

type Node = { y: number; tier: string; title: string }

const X = 44 // center line of the vine inside its 88px gutter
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

/** A leaf sits halfway between two nodes, or a little past the last one. */
function leafY(nodes: Node[], index: number) {
  return index < nodes.length - 1 ? (nodes[index].y + nodes[index + 1].y) / 2 : nodes[index].y + 220
}

export function VineSpine() {
  const rootRef = useRef<HTMLDivElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const [height, setHeight] = useState(0)
  const [nodes, setNodes] = useState<Node[]>([])
  // How far the vine has grown, rounded down to the last node or leaf it passed.
  const [grownTo, setGrownTo] = useState(-1)
  const layout = useRef({ height: 0, marks: [] as number[] })
  const updateRef = useRef<() => void>(() => {})

  useEffect(() => {
    const root = rootRef.current
    const main = root?.parentElement
    if (!root || !main) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')

    const update = () => {
      frame = 0
      const rect = main.getBoundingClientRect()
      const progress = reduce.matches ? 1 : Math.max(0, Math.min(1, (window.innerHeight * 0.62 - rect.top) / rect.height))
      if (pathRef.current) pathRef.current.style.strokeDashoffset = String(1 - progress)
      const grown = progress * layout.current.height
      let passed = -1
      for (const mark of layout.current.marks) if (mark <= grown) passed = mark
      setGrownTo(passed)
    }
    updateRef.current = update

    // Measure the main column and the section anchors.
    const measure = () => {
      const top = main.getBoundingClientRect().top + window.scrollY
      const measured = Array.from(main.querySelectorAll<HTMLElement>('[data-vine-node]')).map((section) => ({
        y: section.getBoundingClientRect().top + window.scrollY - top + 112,
        tier: section.dataset.vineNode ?? '',
        title: section.querySelector('h2')?.textContent ?? '',
      }))
      // offsetHeight, not scrollHeight: the vine sits inside <main>, and scrollHeight would count
      // the vine itself, so the page could grow but never shrink back (a shorter tab panel, say).
      const mainHeight = main.offsetHeight
      layout.current = {
        height: mainHeight,
        marks: [...measured.map((n) => n.y), ...measured.map((_, i) => leafY(measured, i))].sort((a, b) => a - b),
      }
      setHeight(mainHeight)
      setNodes(measured)
      schedule()
    }

    let frame = 0
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    measure()
    const resizeObserver = new ResizeObserver(measure)
    resizeObserver.observe(main)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    reduce.addEventListener('change', schedule)
    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      reduce.removeEventListener('change', schedule)
    }
  }, [])

  // The grown path mounts after the first measurement; give it its length straight away.
  useEffect(() => {
    if (height > 0) updateRef.current()
  }, [height])

  const d = useMemo(() => (height > 0 ? buildPath(height) : ''), [height])

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-[max(0px,calc(50%-36rem-4rem))] hidden w-[88px] lg:block"
      style={{ height }}
    >
      {height > 0 && (
        <svg width="88" height={height} viewBox={`0 0 88 ${height}`} className="overflow-visible">
          {/* The full vine, faint, so the path ahead is legible. */}
          <path d={d} fill="none" stroke="var(--color-line)" strokeWidth="1.5" />
          {/* The grown vine; its dash offset is set from scroll, outside React. */}
          <path
            ref={pathRef}
            d={d}
            fill="none"
            stroke="var(--color-vine)"
            strokeWidth="2.5"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={1}
          />
          {nodes.map((node, index) => {
            const reached = grownTo >= node.y
            const leaf = leafY(nodes, index)
            const leafSide = index % 2 === 0 ? 1 : -1
            return (
              <g key={`${node.tier}-${node.y}`}>
                {/* The tilt lives on the group: a CSS transform-origin on the ellipse would also move the
                    pivot of an SVG rotate() attribute and throw the leaf far off the vine. The ellipse
                    itself only grows, from its own center. */}
                <g transform={`rotate(${leafSide * -28} ${X + leafSide * 16} ${leaf})`}>
                  <ellipse
                    cx={X + leafSide * 16}
                    cy={leaf}
                    rx="13"
                    ry="5"
                    fill="var(--color-sap)"
                    style={{
                      opacity: grownTo >= leaf ? 0.75 : 0,
                      transform: grownTo >= leaf ? 'scale(1)' : 'scale(0.4)',
                      transformBox: 'fill-box',
                      transformOrigin: 'center',
                      transition: 'opacity 500ms var(--ease-grow), transform 500ms var(--ease-grow)',
                    }}
                  />
                </g>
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
