import Image from 'next/image'
import { ArrowDown, MapPin } from 'lucide-react'
import { VegBadge } from './veg-badge'

export function Hero() {
  return (
    <section id="top" className="relative isolate min-h-[72svh] overflow-hidden bg-foreground">
      <Image
        src="/images/hero.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/60 to-foreground/15" />
      <div className="relative mx-auto flex min-h-[72svh] max-w-6xl items-center px-5 py-12 md:py-14">
        <div className="flex max-w-3xl flex-col gap-5 text-background">
          <div className="animate-rise flex flex-wrap items-center gap-4">
            <VegBadge />
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-background/80">
              <MapPin className="size-3.5 text-gold" aria-hidden="true" />
              Supa, Parner
            </span>
          </div>
          <h1
            className="animate-rise font-serif text-4xl font-medium leading-[1.04] tracking-tight text-balance md:text-6xl lg:text-7xl"
            style={{ animationDelay: '100ms' }}
          >
            Baked in <em className="font-normal text-gold">pure ghee</em>, the slow way.
          </h1>
          <p
            className="animate-rise max-w-xl text-base leading-relaxed text-background/80 text-pretty md:text-lg"
            style={{ animationDelay: '180ms' }}
          >
            Crisp toasts, flaky khari and golden cookies from the Londhe family oven, made fresh every day for
            your evening chai.
          </p>
          <div className="animate-rise flex flex-wrap gap-3" style={{ animationDelay: '260ms' }}>
            <a
              href="#products"
              className="flex w-fit items-center gap-3 rounded-full bg-bhagwa px-7 py-3.5 text-sm font-semibold tracking-wide text-foreground transition-colors hover:bg-bhagwa-hover hover:text-background"
            >
              Explore the range
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#story"
              className="flex w-fit items-center rounded-full border border-background/55 px-7 py-3.5 text-sm font-semibold tracking-wide text-background transition-colors hover:bg-background hover:text-foreground"
            >
              Our story
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
