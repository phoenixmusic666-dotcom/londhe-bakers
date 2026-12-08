import { bakery } from '@/lib/bakery'
import { VegMark } from './veg-badge'

const links = [
  { href: '#top', label: 'Home' },
  { href: '#story', label: 'About' },
  { href: '#products', label: 'Products' },
  { href: '#bulk', label: 'Franchise' },
  { href: '#visit', label: 'Contact' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-3 md:flex-row md:items-center md:justify-between md:gap-5 md:py-0">
        <div className="flex items-center justify-between gap-4">
          <a href="#top" className="flex shrink-0 items-center" aria-label="Londhe Bakers home">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-12-06%20at%2021.26.39%20%281%29-oa8qLNjNJCDzIHy6IL79tfcKxF4XLw.jpeg"
              alt="Londhe Baker’s logo"
              width="519"
              height="239"
              fetchPriority="high"
              decoding="async"
              className="logo-mark logo-intro h-10 w-auto object-contain sm:h-12"
            />
          </a>
          <span className="flex shrink-0 items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-foreground">
            <VegMark />
            Pure Veg
          </span>
        </div>
        <nav aria-label="Primary" className="w-full md:w-auto">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 py-1 md:flex-nowrap md:gap-4">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-[10px] font-semibold uppercase tracking-[0.13em] text-muted-foreground transition-colors hover:text-foreground hover:underline hover:decoration-bhagwa-hover hover:underline-offset-4">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={bakery.whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="w-fit shrink-0 rounded-full bg-bhagwa px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-foreground transition-colors hover:bg-bhagwa-hover"
        >
          Order on WhatsApp
        </a>
      </div>
    </header>
  )
}
