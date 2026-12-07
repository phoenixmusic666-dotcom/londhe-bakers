import { VegMark } from './veg-badge'

const links = [
  { href: '#story', label: 'Our Story' },
  { href: '#products', label: 'Products' },
  { href: '#promise', label: 'Our Promise' },
  { href: '#bulk', label: 'Bulk & Franchise' },
  { href: '#visit', label: 'Visit' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-3 md:flex-row md:items-center md:justify-between md:gap-5 md:py-0">
        <div className="flex items-center justify-between gap-4">
          <a href="#top" className="flex items-baseline gap-1.5 font-display text-2xl leading-none" aria-label="Londhe Bakers home">
            <span className="font-semibold text-foreground">Londhe</span>
            <span className="italic text-gold">Bakers</span>
          </a>
          <span className="flex shrink-0 items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-gold">
            <VegMark />
            Pure Veg
          </span>
        </div>
        <nav aria-label="Primary" className="w-full md:w-auto">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 py-1 md:flex-nowrap md:gap-4">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-[10px] font-semibold uppercase tracking-[0.13em] text-muted-foreground transition-colors hover:text-bhagwa-hover">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
