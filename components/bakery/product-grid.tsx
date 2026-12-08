import Image from 'next/image'
import { cms } from '@/lib/cms'

export async function ProductGrid() {
  const products = (await cms.getEntries('products'))
    .filter((product) => product.data.status === 'published')
    .sort((a, b) => a.data.sortOrder - b.data.sortOrder)

  return (
    <section id="products" aria-labelledby="products-heading" className="bg-card py-24 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
      <div className="mb-14 flex flex-col gap-5 md:mb-16 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-bhagwa">From our ovens</p>
          <h2 id="products-heading" className="font-serif text-5xl font-medium leading-tight tracking-tight text-balance md:text-6xl">
            The bakery <em className="font-normal text-gold">favorites</em>
          </h2>
        </div>
        <p className="max-w-sm leading-relaxed text-muted-foreground">A considered selection of crisp toast, flaky khari and coconut cookies, with weights and prices at a glance.</p>
      </div>

      <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 md:gap-y-14 lg:grid-cols-4">
        {products.map(({ slug, data: product, body }) => (
          <li key={slug} className="group min-w-0 overflow-hidden rounded-xl border border-border/70 bg-background transition-all hover:-translate-y-1 hover:shadow-lg">
            <div className="relative aspect-square overflow-hidden bg-card">
              <Image
                src={product.image}
                alt={product.imageAlt}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex flex-col gap-2 px-4 pb-4 pt-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-bhagwa">{product.category}</p>
              <h3 className="font-serif text-xl font-medium leading-snug text-foreground md:text-2xl">{product.name}</h3>
              <p className="min-h-12 text-sm leading-relaxed text-muted-foreground">{body}</p>
              <div className="flex items-center justify-between gap-2 border-t border-border/70 pt-3 text-sm">
                <span className="text-muted-foreground">{product.weight}</span>
                <span className="font-mono font-semibold tabular-nums text-foreground">₹{product.price.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-12 border-t border-border/70 pt-7">
        <p className="text-sm leading-relaxed text-muted-foreground">
          Also at the bakery: Cream Rolls, Pure Ghee Sweet Biscuits, and Khari.
        </p>
      </div>
      </div>
    </section>
  )
}
