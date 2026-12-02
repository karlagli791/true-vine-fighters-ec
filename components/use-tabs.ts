'use client'

import { useRef, useState, type KeyboardEvent } from 'react'

/**
 * Roving-tabindex selection for WAI-ARIA tab lists.
 * Arrow keys move and select, Home/End jump to the ends.
 */
export function useTabs(count: number, orientation: 'horizontal' | 'vertical' | 'both' = 'both') {
  const [index, setIndex] = useState(0)
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  function select(next: number) {
    const wrapped = (next + count) % count
    setIndex(wrapped)
    refs.current[wrapped]?.focus()
  }

  function onKeyDown(event: KeyboardEvent) {
    const forward = orientation === 'vertical' ? ['ArrowDown'] : orientation === 'horizontal' ? ['ArrowRight'] : ['ArrowRight', 'ArrowDown']
    const back = orientation === 'vertical' ? ['ArrowUp'] : orientation === 'horizontal' ? ['ArrowLeft'] : ['ArrowLeft', 'ArrowUp']
    if (forward.includes(event.key)) select(index + 1)
    else if (back.includes(event.key)) select(index - 1)
    else if (event.key === 'Home') select(0)
    else if (event.key === 'End') select(count - 1)
    else return
    event.preventDefault()
  }

  function tabProps(i: number) {
    return {
      ref: (el: HTMLButtonElement | null) => {
        refs.current[i] = el
      },
      role: 'tab' as const,
      'aria-selected': i === index,
      tabIndex: i === index ? 0 : -1,
      onClick: () => setIndex(i),
      onKeyDown,
    }
  }

  return { index, setIndex, tabProps }
}
