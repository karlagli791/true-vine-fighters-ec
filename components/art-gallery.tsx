'use client'

import Image from 'next/image'
import { useRef, useState, type MouseEvent } from 'react'

export type GalleryItem = { src: string; alt: string; caption: string }

export function ArtGallery({ items }: { items: GalleryItem[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null)

  function openLightbox(item: GalleryItem) {
    setActiveItem(item)
    dialogRef.current?.showModal()
  }

  function closeLightbox() {
    dialogRef.current?.close()
  }

  function closeOnBackdropClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) closeLightbox()
  }

  return (
    <>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.src}>
            <button
              type="button"
              onClick={() => openLightbox(item)}
              className="group relative block w-full overflow-hidden rounded-2xl border border-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <span className="relative block aspect-video w-full">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </span>
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/90 to-transparent px-4 pt-10 pb-3 text-left font-display text-sm text-white">
                {item.caption}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-labelledby="gallery-lightbox-caption"
        onClick={closeOnBackdropClick}
        className="m-auto w-[min(92vw,1100px)] bg-transparent p-0 text-stone-200 backdrop:bg-night/90 backdrop:backdrop-blur-sm"
      >
        {activeItem && (
          <figure className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-night p-4">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl">
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                sizes="92vw"
                className="object-contain"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-4">
              <span id="gallery-lightbox-caption" className="font-display text-lg text-white">
                {activeItem.caption}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                className="rounded-md border border-white/25 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-vine-light hover:text-vine-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Close
              </button>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  )
}
