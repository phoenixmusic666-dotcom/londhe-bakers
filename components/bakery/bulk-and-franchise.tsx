import { bakery } from '@/lib/bakery'

const partnershipSteps = ['Register your interest', 'Hear when program details are ready', 'Discuss your location and plans']

export function BulkAndFranchise() {
  return (
    <section id="bulk" aria-labelledby="bulk-heading" className="border-y border-border/70 bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-7 px-5 py-16 md:py-20">
        <div className="flex flex-col gap-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-bhagwa">For shops, events and festivals</p>
          <h2 id="bulk-heading" className="max-w-3xl font-display text-4xl font-medium leading-tight text-balance md:text-5xl">
            Planning a gathering or looking to partner with us?
          </h2>
          <p className="max-w-2xl leading-relaxed text-muted-foreground">
            We bake in bulk for retailers, functions and festive gifting. Share your quantity and date with us for a quote. Our franchise program is coming soon; register your interest for updates.
          </p>
        </div>
        <div className="grid gap-4 border-y border-border/70 py-6 md:grid-cols-[1fr_2fr] md:items-center">
          <h3 className="font-display text-2xl font-medium text-gold">Franchise program</h3>
          <ol className="flex flex-col gap-2 text-sm leading-relaxed text-muted-foreground sm:flex-row sm:flex-wrap sm:gap-x-6">
            {partnershipSteps.map((step) => <li key={step}>{step}</li>)}
          </ol>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={`${bakery.whatsappHref}?text=Hello%20Londhe%20Bakers%2C%20I%27d%20like%20to%20ask%20about%20a%20bulk%20order.`}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-bhagwa px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-bhagwa-hover"
          >
            Ask about bulk orders
          </a>
          <a
            href={`${bakery.whatsappHref}?text=Hello%20Londhe%20Bakers%2C%20I%27m%20interested%20in%20franchise%20updates.`}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-foreground/20 px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-bhagwa-hover hover:text-bhagwa-hover"
          >
            Franchise updates
          </a>
        </div>
      </div>
    </section>
  )
}
