'use client'

import Image from 'next/image'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react'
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

  const open = (index: number) => {
    setActiveIndex(index)
    dialogRef.current?.showModal()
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

  const active = activeIndex === null ? null : items[activeIndex]

  return (
    <>
      <ul className={cn('grid grid-cols-1 gap-4 sm:grid-cols-2', columns === 3 && 'lg:grid-cols-3')}>
        {items.map((item, index) => (
          <li
            key={item.src}
            // An odd count leaves a hole in two columns, so the first image takes the full row there.
            className={cn(index === 0 && items.length % 2 === 1 && 'sm:col-span-2', index === 0 && columns === 3 && 'lg:col-span-1')}
          >
            <button
              ref={(el) => {
                triggerRefs.current[index] = el
              }}
              type="button"
              onClick={() => open(index)}
              aria-label={`Open ${item.caption} full size`}
              className="group relative block w-full overflow-hidden rounded-2xl ring-1 ring-line"
            >
              <span className="relative block aspect-video w-full">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes={columns === 3 ? '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw' : '(min-width: 640px) 50vw, 100vw'}
                  className="object-cover transition-transform duration-700 ease-grow group-hover:scale-[1.04]"
                />
              </span>
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-ink/90 to-transparent px-4 pt-12 pb-3 text-left">
                <span className="font-display text-sm text-white">{item.caption}</span>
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
        className="m-auto w-[min(94vw,1280px)] max-w-none bg-transparent p-0 text-bone backdrop:bg-ink/92 backdrop:backdrop-blur-sm"
      >
        {active && activeIndex !== null && (
          <figure className="flex flex-col gap-4">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-ink-2 ring-1 ring-line">
              <Image key={active.src} src={active.src} alt={active.alt} fill sizes="94vw" className="animate-in fade-in object-contain duration-300" />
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
                <button type="button" onClick={close} aria-label="Close" className="flex size-11 items-center justify-center rounded-full bg-bone text-ink">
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
