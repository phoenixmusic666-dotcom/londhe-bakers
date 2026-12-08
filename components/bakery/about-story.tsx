import Image from 'next/image'

export function AboutStory() {
  return (
    <section id="story" aria-labelledby="story-heading" className="border-t border-border/70">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2 md:items-center md:gap-16 md:py-24">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-card">
          <Image
            src="/images/about.png"
            alt="Freshly baked goods displayed inside the Londhe Bakers shop"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-bhagwa">Our Story</p>
          <h2 id="story-heading" className="font-serif text-5xl font-medium leading-tight tracking-tight text-balance md:text-6xl">
            The taste of home, <em className="font-normal text-gold">baked in Parner</em>
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            At our bakery on Nagar Road in Supa, near Hotel Woodland, our ovens start warming early. At Londhe Bakers we keep things simple: pure desi ghee, good flour and recipes we trust, baked until every biscuit turns perfectly golden.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            Ghee gives our bakes their rich, nutty aroma and soft, crumbly bite. We&apos;re a family bakery at heart, and every batch is made the way we&apos;d want it for our own table—from an evening chai packet to a family celebration.
          </p>
        </div>
      </div>
    </section>
  )
}
