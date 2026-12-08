export function CustomerReviews() {
  return (
    <section aria-labelledby="reviews-heading" className="bg-foreground py-16 text-background md:py-20">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-5 px-5 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">Your Words</p>
        <h2 id="reviews-heading" className="font-serif text-4xl font-medium text-balance md:text-5xl">
          Tried our ghee bakes?
        </h2>
        <p className="max-w-xl leading-relaxed text-background/75">
          We&apos;d love to hear what you think. Your review helps families in Parner find their next chai-time favorite.
        </p>
        <a
          href="https://www.google.com/maps/search/?api=1&query=Londhe+Bakers+Ahmednagar+Nagar+Road+Near+Hotel+Woodland+Supa+Parner+Maharashtra"
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-bhagwa px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-background hover:text-foreground"
        >
          Leave a review
        </a>
      </div>
    </section>
  )
}
