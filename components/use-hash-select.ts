'use client'

import { useEffect, useRef, type RefObject } from 'react'

/**
 * Opens a tab set from the address: `#<prefix><id>` (for example `#clip-cold-heart`) selects that
 * tab, brings the set into view and focuses the tab, on load and whenever the hash changes.
 * Links elsewhere on the page, and shared links, use it to point at one clip or one nation.
 * The tab's element id must be `<prefix>tab-<id>`.
 */
export function useHashSelect(
  prefix: string,
  ids: readonly string[],
  select: (index: number) => void,
  scrollTarget: RefObject<HTMLElement | null>,
) {
  const latest = useRef({ ids, select })
  useEffect(() => {
    latest.current = { ids, select }
  })

  useEffect(() => {
    function open() {
      let hash: string
      try {
        hash = decodeURIComponent(window.location.hash.slice(1))
      } catch {
        return // a malformed escape such as #100% names nothing here
      }
      if (!hash.startsWith(prefix)) return
      const { ids, select } = latest.current
      const index = ids.indexOf(hash.slice(prefix.length))
      if (index < 0) return
      select(index)
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      scrollTarget.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' })
      // Keyboard users land on the tab, not back at the link they followed.
      document.getElementById(`${prefix}tab-${ids[index]}`)?.focus({ preventScroll: true })
    }
    open()
    window.addEventListener('hashchange', open)
    return () => window.removeEventListener('hashchange', open)
  }, [prefix, scrollTarget])
}

/** Following a link to the hash already in the address fires no hashchange; fire one so the target reopens. */
export function reopenIfSameHash(hash: string) {
  if (window.location.hash === hash) window.dispatchEvent(new HashChangeEvent('hashchange'))
}
