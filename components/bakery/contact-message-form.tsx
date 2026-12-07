'use client'

import { useState, type FormEvent } from 'react'
import { bakery } from '@/lib/bakery'

export function ContactMessageForm() {
  const [message, setMessage] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const text = [
      `Hello Londhe Bakers, I am ${String(formData.get('name') ?? '').trim()}.`,
      `Phone: ${String(formData.get('phone') ?? '').trim() || 'Not provided'}`,
      `Topic: ${String(formData.get('topic') ?? '').trim()}`,
      `Message: ${String(formData.get('message') ?? '').trim()}`,
    ].join('\n')
    const url = `${bakery.whatsappHref}?text=${encodeURIComponent(text)}`
    window.open(url, '_blank', 'noopener,noreferrer')
    setMessage('Your message is ready in WhatsApp. Review it there and tap send.')
    event.currentTarget.reset()
  }

  return (
    <form onSubmit={handleSubmit} className="mt-10 flex max-w-2xl flex-col gap-5 border-t border-border/70 pt-8">
      <h3 className="font-display text-3xl font-medium">Send us a message</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm text-muted-foreground">
          Your name
          <input name="name" autoComplete="name" required maxLength={80} className="rounded-lg bg-background px-4 py-3 text-foreground ring-1 ring-border focus:outline-none focus:ring-bhagwa" />
        </label>
        <label className="flex flex-col gap-2 text-sm text-muted-foreground">
          Phone number (optional)
          <input name="phone" type="tel" autoComplete="tel" maxLength={32} className="rounded-lg bg-background px-4 py-3 text-foreground ring-1 ring-border focus:outline-none focus:ring-bhagwa" />
        </label>
      </div>
      <label className="flex flex-col gap-2 text-sm text-muted-foreground">
        Topic
        <select name="topic" className="rounded-lg bg-background px-4 py-3 text-foreground ring-1 ring-border focus:outline-none focus:ring-bhagwa">
          <option>Product availability</option>
          <option>Bulk or festive enquiry</option>
          <option>Franchise updates</option>
          <option>Feedback</option>
          <option>Other</option>
        </select>
      </label>
      <label className="flex flex-col gap-2 text-sm text-muted-foreground">
        Your message
        <textarea name="message" required maxLength={1200} rows={4} className="resize-y rounded-lg bg-background px-4 py-3 text-foreground ring-1 ring-border focus:outline-none focus:ring-bhagwa" />
      </label>
      <button type="submit" className="w-fit rounded-full bg-bhagwa px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-bhagwa-hover">
        Send message
      </button>
      <p role="status" aria-live="polite" className="min-h-5 text-sm text-muted-foreground">{message}</p>
    </form>
  )
}
