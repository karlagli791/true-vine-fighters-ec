import { navItems } from '@/lib/site-content'

export function SiteNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-night/90 backdrop-blur supports-[backdrop-filter]:bg-night/75">
      <nav aria-label="Page sections" className="mx-auto flex max-w-6xl items-center gap-6 px-5 py-3 sm:px-8">
        <a
          href="#top"
          className="shrink-0 rounded-md font-display text-base text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          True Vine Fighters
        </a>
        <ul className="flex min-w-0 flex-1 gap-1 overflow-x-auto whitespace-nowrap [scrollbar-width:none] sm:justify-end [&::-webkit-scrollbar]:hidden">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="block rounded-md px-3 py-2 text-sm text-stone-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-gold"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
