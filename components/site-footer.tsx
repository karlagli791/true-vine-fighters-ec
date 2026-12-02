import { VineArt } from '@/components/vine-art'
import { footerContent } from '@/lib/site-content'

export function SiteFooter() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-white/10 px-5 py-16 sm:px-8">
      <VineArt className="top-0 right-0 h-full w-64 opacity-25" />
      <div className="relative mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
        <p className="font-display text-xl text-white">{footerContent.status}</p>
        <a
          href={footerContent.githubHref}
          className="rounded-md border border-vine-light/50 px-5 py-3 font-semibold text-vine-light transition-colors hover:bg-vine/20 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          {footerContent.githubLabel}
        </a>
      </div>
    </footer>
  )
}
