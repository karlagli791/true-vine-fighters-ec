import Image from 'next/image'
import Link from 'next/link'

export const metadata = {
  title: 'Page not found | True Vine Fighters',
}

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center px-6 py-24 text-center">
      <Image
        src="/images/B11_brand_mark_tree_vine.jpg"
        alt=""
        width={72}
        height={72}
        className="size-18 rounded-full object-cover ring-1 ring-gold/40"
      />
      <p className="type-label mt-8 text-gold">Error 404</p>
      <h1 className="type-h2 mt-4 text-white text-balance">Page not found</h1>
      <p className="mt-5 max-w-md text-lg leading-relaxed text-mist text-pretty">
        That address doesn’t lead to anything on this site. The whole project lives on one page.
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex items-center rounded-full bg-bone px-6 py-3 text-sm font-medium text-ink transition-transform duration-200 hover:scale-[1.03]"
      >
        Back to True Vine Fighters
      </Link>
    </main>
  )
}
