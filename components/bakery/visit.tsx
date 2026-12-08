import { MapPin, MessageCircle, Phone } from 'lucide-react'
import { bakery } from '@/lib/bakery'
import { ContactMessageForm } from './contact-message-form'

const linkClass =
  'underline decoration-foreground/20 underline-offset-[6px] transition-colors hover:text-bhagwa-hover hover:decoration-bhagwa-hover'

export function Visit() {
  return (
    <section id="visit" aria-labelledby="visit-heading" className="border-t bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-20 md:py-24">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-bhagwa">Visit the Bakery</p>
        <h2
          id="visit-heading"
          className="font-display text-5xl font-medium leading-none tracking-tight text-balance md:text-6xl"
        >
          Find us in <em className="font-normal text-gold">Supa</em>
        </h2>
        <address className="mt-2 flex max-w-2xl flex-col gap-4 text-lg not-italic leading-relaxed">
          <span className="flex items-start gap-3">
            <MapPin className="mt-1.5 size-5 shrink-0 text-bhagwa" aria-hidden="true" />
            <a href={bakery.mapsHref} target="_blank" rel="noreferrer" className={linkClass}>
              {bakery.address}
              <span className="sr-only"> (opens in Google Maps)</span>
            </a>
          </span>
          <span className="flex items-center gap-3">
            <Phone className="size-5 shrink-0 text-bhagwa" aria-hidden="true" />
            <a href={bakery.phoneHref} className={`${linkClass} tabular-nums`}>
              <span className="sr-only">Call </span>
              {bakery.phoneDisplay}
            </a>
          </span>
          <span className="flex items-center gap-3">
            <MessageCircle className="size-5 shrink-0 text-bhagwa" aria-hidden="true" />
            <a href={bakery.whatsappHref} target="_blank" rel="noreferrer" className={linkClass}>
              Chat on WhatsApp
              <span className="sr-only"> (opens WhatsApp)</span>
            </a>
          </span>
        </address>
        <p className="text-sm leading-relaxed text-muted-foreground">Call or WhatsApp us for today&apos;s opening hours.</p>
        <ContactMessageForm />
      </div>
    </section>
  )
}
