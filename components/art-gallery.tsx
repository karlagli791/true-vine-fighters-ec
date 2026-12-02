'use client'

import Image from 'next/image'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type MouseEvent, type TouchEvent } from 'react'
import { flushSync } from 'react-dom'
import { cn } from '@/lib/utils'

export type GalleryItem = { src: string; alt: string; caption: string }

type ArtGalleryProps = {
  items: GalleryItem[]
  columns?: 2 | 3
}

/** A grid of frames that open in a lightbox. Arrow keys step through; Escape closes and returns focus. */
export function ArtGallery({ items, columns = 2 }: ArtGalleryProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([])
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  const open = (index: number) => {
    // Render the frame first, so its controls exist when the dialog opens; then start on Close, the
    // usual first stop in a lightbox (the arrow keys step through from anywhere inside).
    flushSync(() => setActiveIndex(index))
    dialogRef.current?.showModal()
    closeRef.current?.focus()
  }
  const close = () => dialogRef.current?.close()
  const step = useCallback(
    (delta: number) => setActiveIndex((i) => (i === null ? i : (i + delta + items.length) % items.length)),
    [items.length],
  )

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') step(1)
      if (event.key === 'ArrowLeft') step(-1)
    }
    const onClose = () => {
      setActiveIndex((i) => {
        if (i !== null) triggerRefs.current[i]?.focus()
        return null
      })
    }
    dialog.addEventListener('keydown', onKey)
    dialog.addEventListener('close', onClose)
    return () => {
      dialog.removeEventListener('keydown', onKey)
      dialog.removeEventListener('close', onClose)
    }
  }, [step])

  const closeOnBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) close()
  }

  // On touch screens a horizontal swipe steps through, like the arrow keys.
  const onTouchStart = (event: TouchEvent) => {
    const t = event.touches[0]
    touchStart.current = { x: t.clientX, y: t.clientY }
  }
  const onTouchEnd = (event: TouchEvent) => {
    const start = touchStart.current
    touchStart.current = null
    if (!start) return
    const t = event.changedTouches[0]
    const dx = t.clientX - start.x
    const dy = t.clientY - start.y
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1)
  }

  const active = activeIndex === null ? null : items[activeIndex]
  // An odd count leaves a hole in two columns, so the first image takes the full row there.
  const leadSpans = items.length % 2 === 1

  return (
    <>
      <ul className={cn('grid grid-cols-2 gap-3 sm:gap-4', columns === 3 && 'lg:grid-cols-3')}>
        {items.map((item, index) => (
          <li
            key={item.src}
            className={cn(index === 0 && leadSpans && 'col-span-2', index === 0 && leadSpans && columns === 3 && 'lg:col-span-1')}
          >
            <button
              ref={(el) => {
                triggerRefs.current[index] = el
              }}
              type="button"
              onClick={() => open(index)}
              aria-label={`Open ${item.caption} full size`}
              className="group relative block w-full overflow-hidden rounded-xl ring-1 ring-line sm:rounded-2xl"
            >
              <span className="relative block aspect-video w-full">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes={
                    index === 0 && leadSpans
                      ? columns === 3
                        ? '(min-width: 1024px) 33vw, 100vw'
                        : '100vw'
                      : columns === 3
                        ? '(min-width: 1024px) 33vw, 50vw'
                        : '50vw'
                  }
                  className="object-cover transition-transform duration-700 ease-grow group-hover:scale-[1.04]"
                />
              </span>
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-ink/90 to-transparent px-3 pt-8 pb-2 text-left sm:px-4 sm:pt-12 sm:pb-3">
                <span className="font-display text-xs leading-snug text-white sm:text-sm">{item.caption}</span>
                <span aria-hidden="true" className="type-label text-mist opacity-0 transition-opacity group-hover:opacity-100">
                  View
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={active ? active.caption : 'Image viewer'}
        onClick={closeOnBackdrop}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        // The 16:9 image plus the control row (about 6.5rem) must fit the height too, so on short
        // screens (a laptop at 720px, a phone held sideways) the width also follows the height.
        className="m-auto w-[min(94vw,1280px,calc((100svh_-_6.5rem)*16/9))] max-w-none bg-transparent p-0 text-bone backdrop:bg-ink/92 backdrop:backdrop-blur-sm"
      >
        {active && activeIndex !== null && (
          <figure className="flex flex-col gap-4">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-ink-2 ring-1 ring-line">
              <Image key={active.src} src={active.src} alt={active.alt} fill sizes="94vw" className="animate-in fade-in object-contain duration-300" />
              {/* Fetch the neighbours at the same size while this one is on screen, so stepping is instant. */}
              {[...new Set([-1, 1].map((d) => items[(activeIndex + d + items.length) % items.length].src))]
                .filter((src) => src !== active.src)
                .map((src) => (
                  <Image key={`next-${src}`} src={src} alt="" aria-hidden="true" fill sizes="94vw" loading="eager" className="invisible" />
                ))}
            </div>
            <figcaption className="flex items-center justify-between gap-4">
              <span>
                <span className="font-display text-lg text-white">{active.caption}</span>
                <span className="ml-3 font-mono text-sm text-mist">
                  {activeIndex + 1} / {items.length}
                </span>
              </span>
              <span className="flex gap-2">
                <button type="button" onClick={() => step(-1)} aria-label="Previous image" className="flex size-11 items-center justify-center rounded-full border border-line-strong hover:border-sap hover:text-sap">
                  <ChevronLeft className="size-5" />
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Next image" className="flex size-11 items-center justify-center rounded-full border border-line-strong hover:border-sap hover:text-sap">
                  <ChevronRight className="size-5" />
                </button>
                <button ref={closeRef} type="button" onClick={close} aria-label="Close" className="flex size-11 items-center justify-center rounded-full bg-bone text-ink">
                  <X className="size-5" />
                </button>
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  )
}
