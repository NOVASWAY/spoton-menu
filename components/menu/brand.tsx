import { cn } from '@/lib/utils'

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={cn('size-[22px]', className)}>
      <circle cx="12" cy="12" r="8.75" stroke="currentColor" strokeWidth="2.6" />
      <circle cx="12" cy="12" r="3.2" fill="currentColor" />
    </svg>
  )
}

export function Brand({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2 text-primary', className)}>
      <BrandMark />
      <span className="font-display text-[22px] font-extrabold leading-none tracking-tight text-foreground">
        Spot On
      </span>
    </span>
  )
}
