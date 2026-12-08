import { bakery } from '@/lib/bakery'

const giftingMessage = encodeURIComponent(
  'Hello Londhe Bakers, I would like to ask about festive or family gifting and a bulk order.',
)
const franchiseMessage = encodeURIComponent(
  'Hello Londhe Bakers, I am interested in learning about franchise opportunities.',
)

export function BulkAndFranchise() {
  return (
    <section id="bulk" aria-labelledby="bulk-heading" className="border-y border-border/70 bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-20 md:gap-12 md:py-24">
        <div className="flex flex-col gap-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-bhagwa">For family gatherings, celebrations and partners</p>
          <h2 id="bulk-heading" className="max-w-3xl font-serif text-4xl font-medium leading-tight text-balance md:text-5xl">
            A little something for the table—and the people around it.
          </h2>
          <p className="max-w-2xl leading-relaxed text-muted-foreground">
            Bring Londhe Bakers to family celebrations, festive visits and shared occasions. Ask us about gifting boxes, larger orders or a future franchise conversation.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 md:gap-7">
          <article className="flex flex-col items-start gap-5 rounded-xl bg-card p-6 md:p-8">
            <div className="flex flex-col gap-2">
              <h3 className="font-serif text-2xl font-medium text-foreground">Gifting & celebrations</h3>
              <p className="max-w-md leading-relaxed text-muted-foreground">
                Planning for a family occasion, festive visit or event? Share your date and quantity and we&apos;ll help you plan a bulk order.
              </p>
            </div>
            <a
              href={`${bakery.whatsappHref}?text=${giftingMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto rounded-full bg-bhagwa px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-bhagwa-hover"
            >
              Ask about gifting boxes
            </a>
          </article>
          <article className="flex flex-col items-start gap-5 rounded-xl border border-border/70 p-6 md:p-8">
            <div className="flex flex-col gap-2">
              <h3 className="font-serif text-2xl font-medium text-foreground">Franchise inquiries</h3>
              <p className="max-w-md leading-relaxed text-muted-foreground">
                Interested in bringing Londhe Bakers to your neighbourhood? Get in touch to register your interest and discuss your plans.
              </p>
            </div>
            <a
              href={`${bakery.whatsappHref}?text=${franchiseMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto rounded-full border border-foreground/20 px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-bhagwa-hover"
            >
              Discuss a franchise
            </a>
          </article>
        </div>
      </div>
    </section>
  )
}
