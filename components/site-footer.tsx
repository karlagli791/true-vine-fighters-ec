import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { heroContent, footerContent, navItems } from '@/lib/site-content'

function GitHubMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className={className} fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  )
}

export function SiteFooter() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-line px-5 pt-24 pb-12 sm:px-8 lg:pl-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end">
          <div className="min-w-0">
            <p className="type-label text-gold">{heroContent.tagline}</p>
            {/* break-words only matters when a reader's own text spacing makes a word wider than the column. */}
            <p className="type-h2 mt-5 break-words text-white text-balance max-[359px]:text-[2.125rem]">{footerContent.status}</p>
          </div>
          <a
            href={footerContent.githubHref}
            className="group flex items-center justify-between gap-6 rounded-2xl border border-line-strong p-6 transition-colors duration-300 hover:border-sap hover:bg-vine/10"
          >
            <span className="flex items-center gap-4">
              <GitHubMark className="size-8 text-white" />
              <span>
                <span className="block font-medium text-white">{footerContent.githubLabel}</span>
                <span className="mt-1 block font-mono text-xs text-mist">karlagli791/true-vine-fighters-ec</span>
              </span>
            </span>
            <ArrowUpRight className="size-6 text-mist transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sap" />
          </a>
        </div>

        <div className="mt-20 flex flex-col gap-8 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
          <a href="#top" className="flex items-center gap-3 font-display text-white">
            <Image src="/images/B11_brand_mark_tree_vine.jpg" alt="" width={32} height={32} className="size-8 rounded-full" />
            True Vine Fighters
          </a>
          <nav id="site-links" aria-label="Footer">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-mist">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-8 text-xs text-mist">{footerContent.builtWith}</p>
      </div>
    </footer>
  )
}
