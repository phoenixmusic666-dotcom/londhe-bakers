const promises = [
  { title: 'Pure Ghee', body: 'Baked in pure ghee for the rich aroma and crunch Supa knows us for.' },
  { title: 'Pure Veg', body: 'No egg, ever. Every product is made in a vegetarian-only kitchen.' },
  { title: 'Baked Fresh Daily', body: 'Small batches every morning, packed fresh so it reaches you crisp.' },
]

export function OurPromise() {
  return (
    <section id="promise" aria-labelledby="promise-heading" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-bhagwa">Our Promise</p>
      <h2
        id="promise-heading"
        className="mt-4 max-w-2xl font-display text-5xl font-medium leading-none tracking-tight text-balance md:text-6xl"
      >
        What goes into <em className="font-normal text-gold">every pack</em>
      </h2>
      <ul className="mt-14 grid gap-10 md:grid-cols-3">
        {promises.map((item) => (
          <li key={item.title} className="flex flex-col gap-3 border-t pt-6">
            <h3 className="font-display text-3xl font-medium">{item.title}</h3>
            <p className="leading-relaxed text-muted-foreground">{item.body}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
