'use client'

import { Check, Copy } from 'lucide-react'
import { useEffect, useState } from 'react'

/** Copies a block of plain text, then confirms in place for a moment (announced to screen readers). */
export function CopyButton({ text, label, doneLabel }: { text: string; label: string; doneLabel: string }) {
  const [state, setState] = useState<'idle' | 'done' | 'failed'>('idle')

  useEffect(() => {
    if (state === 'idle') return
    const timer = window.setTimeout(() => setState('idle'), 2400)
    return () => window.clearTimeout(timer)
  }, [state])

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setState('done')
    } catch {
      setState('failed')
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-2 self-start rounded-full border border-line-strong px-4 py-2 text-sm text-bone transition-colors duration-200 hover:border-sap hover:text-sap"
    >
      {state === 'done' ? <Check aria-hidden="true" className="size-4 text-sap" /> : <Copy aria-hidden="true" className="size-4" />}
      <span aria-live="polite">{state === 'done' ? doneLabel : state === 'failed' ? 'Copy failed. Select the text instead.' : label}</span>
    </button>
  )
}
