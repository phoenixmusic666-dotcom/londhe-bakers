import Image from 'next/image'
import { ArrowDown } from 'lucide-react'
import { VegBadge } from './veg-badge'

export function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl gap-14 px-5 py-16 md:grid-cols-12 md:items-center md:py-24">
      <div className="flex flex-col gap-7 md:col-span-6">
        <div className="animate-rise flex flex-wrap items-center gap-4">
          <VegBadge />
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            Supa, Parner
          </span>
        </div>
        <h1
          className="animate-rise font-display text-6xl font-medium leading-[0.95] tracking-tight text-balance md:text-8xl"
          style={{ animationDelay: '100ms' }}
        >
          Baked in <em className="font-normal text-bhagwa">pure ghee</em>, the slow way.
        </h1>
        <p
          className="animate-rise max-w-md text-lg leading-relaxed text-muted-foreground text-pretty"
          style={{ animationDelay: '180ms' }}
        >
          Crisp toasts, flaky khari and golden cookies from the Londhe family oven, made fresh every day for
          your evening chai.
        </p>
        <a
          href="#products"
          className="animate-rise flex w-fit items-center gap-3 rounded-full bg-bhagwa px-7 py-3.5 text-sm font-semibold tracking-wide text-foreground transition-colors hover:bg-bhagwa-hover"
          style={{ animationDelay: '260ms' }}
        >
          Explore the range
          <ArrowDown className="size-4" aria-hidden="true" />
        </a>
      </div>
      <div className="animate-rise md:col-span-6" style={{ animationDelay: '180ms' }}>
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl shadow-black/50">
          <Image
            src="/products/jeera-toast.jpg"
            alt="A Londhe Bakers pack of jeera toast on a bakery counter"
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  )
}
