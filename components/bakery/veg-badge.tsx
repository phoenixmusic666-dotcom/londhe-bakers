export function VegMark({ className = 'size-3.5' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-[2px] border-[1.5px] border-veg bg-foreground p-[2px] ${className}`}
    >
      <span className="size-full rounded-full bg-veg" />
    </span>
  )
}

export function VegBadge() {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-background px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-foreground">
      <VegMark />
      Pure Veg
    </span>
  )
}
