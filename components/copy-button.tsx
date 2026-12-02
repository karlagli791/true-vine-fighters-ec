'use client'

import { Check, Copy, Link2, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

type CopyButtonProps = {
  /** The text to copy, or a function that builds it at click time (for example from the current URL). */
  text: string | (() => string)
  label: string
  doneLabel: string
  /** What to tell the reader if the clipboard is unavailable: where else they can copy it from. */
  failedLabel?: string
  /** Icon-only round button; the label stays available to screen readers and as a tooltip. */
  compact?: boolean
}

/** Copies a block of plain text, then confirms in place for a moment (announced to screen readers). */
export function CopyButton({
  text,
  label,
  doneLabel,
  failedLabel = 'Copy failed. Select the text instead.',
  compact = false,
}: CopyButtonProps) {
  const [state, setState] = useState<'idle' | 'done' | 'failed'>('idle')

  useEffect(() => {
    if (state === 'idle') return
    const timer = window.setTimeout(() => setState('idle'), 2400)
    return () => window.clearTimeout(timer)
  }, [state])

  async function copy() {
    try {
      await navigator.clipboard.writeText(typeof text === 'function' ? text() : text)
      setState('done')
    } catch {
      setState('failed')
    }
  }

  const message = state === 'done' ? doneLabel : state === 'failed' ? failedLabel : label
  const Icon = state === 'done' ? Check : state === 'failed' ? X : compact ? Link2 : Copy

  return (
    <button
      type="button"
      onClick={copy}
      // The compact button has no visible text, so its tooltip carries the outcome.
      title={compact ? message : undefined}
      className={cn(
        'inline-flex shrink-0 items-center gap-2 rounded-full border border-line-strong text-bone transition-colors duration-200 hover:border-sap hover:text-sap',
        compact ? 'size-12 justify-center' : 'self-start px-4 py-2 text-sm',
      )}
    >
      <Icon aria-hidden="true" className={cn('size-4', state === 'done' && 'text-sap', state === 'failed' && 'text-ember')} />
      <span aria-live="polite" className={cn(compact && 'sr-only')}>
        {message}
      </span>
    </button>
  )
}
