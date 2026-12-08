import { bakery } from '@/lib/bakery'

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between">
        <a href="#top" className="flex items-center" aria-label="Londhe Bakers home">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-12-06%20at%2021.26.39%20%281%29-oa8qLNjNJCDzIHy6IL79tfcKxF4XLw.jpeg"
            alt="Londhe Baker’s logo"
            width="519"
            height="239"
            loading="lazy"
            decoding="async"
            className="logo-mark h-9 w-auto object-contain sm:h-10"
          />
        </a>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
          <a href="#story" className="transition-colors hover:text-foreground hover:underline hover:decoration-bhagwa-hover hover:underline-offset-4">Our story</a>
          <a href="#products" className="transition-colors hover:text-foreground hover:underline hover:decoration-bhagwa-hover hover:underline-offset-4">Products</a>
          <a href="#bulk" className="transition-colors hover:text-foreground hover:underline hover:decoration-bhagwa-hover hover:underline-offset-4">Bulk & franchise</a>
          <a href="#visit" className="transition-colors hover:text-foreground hover:underline hover:decoration-bhagwa-hover hover:underline-offset-4">Contact</a>
          <a href={bakery.phoneHref} className="transition-colors hover:text-foreground hover:underline hover:decoration-bhagwa-hover hover:underline-offset-4">{bakery.phoneDisplay}</a>
        </nav>
      </div>
      <p className="pb-6 text-center text-xs text-muted-foreground">Pure Ghee • Pure Veg • Parner</p>
    </footer>
  )
}
