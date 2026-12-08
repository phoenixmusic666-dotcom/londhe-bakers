import { Cookie, Leaf, MapPin, Wheat } from 'lucide-react'

const promises = [
  { title: 'Pure Ghee', body: 'A rich, familiar aroma in every bake.', icon: Wheat },
  { title: 'Pure Veg', body: 'Vegetarian bakes for the whole family.', icon: Leaf },
  { title: 'Fresh Daily', body: 'Small batches, baked fresh for chai time.', icon: Cookie },
  { title: 'Made in Supa', body: 'A local bakery serving Parner and nearby.', icon: MapPin },
]

export function OurPromise() {
  return (
    <section id="promise" aria-labelledby="promise-heading" className="bg-foreground text-background">
      <h2 id="promise-heading" className="sr-only">The Londhe Bakers promise</h2>
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-8 px-5 py-8 sm:grid-cols-4 md:py-10">
        {promises.map(({ title, body, icon: Icon }) => (
          <li key={title} className="flex items-start gap-3">
            <Icon className="mt-1 size-5 shrink-0 text-gold" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <h3 className="font-serif text-lg font-semibold">{title}</h3>
              <p className="text-sm leading-relaxed text-background/70">{body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
