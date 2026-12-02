'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { navItems, type NavItem } from '@/lib/site-content'

const tiers: NavItem['tier'][] = ['Root', 'Branch', 'Fruit']

/** Tracks which section is under the upper third of the viewport. */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((el): el is HTMLElement => el !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        }
      },
      { rootMargin: '-30% 0px -65% 0px' },
    )
    sections.forEach((section) => observer.observe(section))

    const clearAtTop = () => {
      if (window.scrollY < window.innerHeight * 0.5) setActive(null)
    }
    window.addEventListener('scroll', clearAtTop, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', clearAtTop)
    }
  }, [])

  return active
}

export function SiteNav() {
  const active = useActiveSection()
  const [scrolled, setScrolled] = useState(false)
  const menuRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // The menu is for narrow screens. If the window widens past xl while it is open (a tablet
  // rotated to landscape), CSS hides it but a modal dialog would keep the page inert; close it.
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 80rem)')
    const closeIfWide = () => {
      if (wide.matches) menuRef.current?.close()
    }
    wide.addEventListener('change', closeIfWide)
    return () => wide.removeEventListener('change', closeIfWide)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        scrolled ? 'border-b border-line bg-ink/85 backdrop-blur-md' : 'border-b border-transparent',
      )}
    >
      <nav aria-label="Page sections" className="mx-auto flex max-w-6xl items-center gap-6 px-5 py-3 max-[359px]:gap-3 max-[359px]:px-4 sm:px-8 lg:pl-24">
        <a href="#top" className="flex shrink-0 items-center gap-3 rounded-md max-[359px]:gap-2 font-display text-base text-white max-[359px]:text-sm">
          <Image
            src="/images/B11_brand_mark_tree_vine.jpg"
            alt=""
            width={36}
            height={36}
            className="size-9 rounded-full object-cover ring-1 ring-gold/40"
          />
          <span>True Vine Fighters</span>
        </a>

        <ul className="ml-auto hidden items-center gap-1 xl:flex">
          {navItems.map((item) => {
            const isActive = active === item.href
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={cn(
                    'relative block whitespace-nowrap rounded-md px-3 py-2 text-sm transition-colors duration-200',
                    isActive ? 'text-sap' : 'text-mist hover:text-white',
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute inset-x-3 -bottom-0.5 h-px origin-left bg-sap transition-transform duration-300 ease-grow',
                      isActive ? 'scale-x-100' : 'scale-x-0',
                    )}
                  />
                </a>
              </li>
            )
          })}
        </ul>

        <button
          type="button"
          onClick={() => menuRef.current?.showModal()}
          aria-haspopup="dialog"
          className="js-menu type-label ml-auto rounded-full border border-line-strong px-4 py-2.5 text-bone xl:hidden"
        >
          Menu
        </button>
        {/* Without JavaScript the menu dialog can't open, so a link takes the button's place and jumps
            to the list of sections in the footer. */}
        <noscript>
          <style>{'.js-menu{display:none!important}header nav noscript{margin-left:auto}'}</style>
          <a
            href="#site-links"
            className="type-label inline-block rounded-full border border-line-strong px-4 py-2.5 text-bone xl:hidden"
          >
            Menu
          </a>
        </noscript>
      </nav>

      <dialog
        ref={menuRef}
        aria-label="Page sections"
        className="m-0 h-[100dvh] max-h-none w-full max-w-none bg-ink p-0 text-bone backdrop:bg-ink/80 xl:hidden"
        onClick={(event) => {
          if ((event.target as HTMLElement).closest('a')) menuRef.current?.close()
        }}
      >
        <div className="flex h-full flex-col px-5 py-4 sm:px-8">
          <div className="flex items-center justify-between">
            <span className="font-display text-base text-white">True Vine Fighters</span>
            <button
              type="button"
              onClick={() => menuRef.current?.close()}
              className="type-label rounded-full border border-line-strong px-4 py-2.5"
            >
              Close
            </button>
          </div>
          <div className="mt-10 grid gap-10 overflow-y-auto pb-10">
            {tiers.map((tier) => (
              <div key={tier}>
                <p className="type-label text-gold">{tier}</p>
                <ul className="mt-3 border-l border-line pl-5">
                  {navItems
                    .filter((item) => item.tier === tier)
                    .map((item) => (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          aria-current={active === item.href ? 'location' : undefined}
                          className={cn(
                            'block py-2 font-display text-3xl',
                            active === item.href ? 'text-sap' : 'text-white',
                          )}
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </dialog>
    </header>
  )
}
