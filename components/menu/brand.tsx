import Image from 'next/image'
import { cn } from '@/lib/utils'

export function Brand({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <Image
        src="/images/brand/spoton-emblem.png"
        alt=""
        width={526}
        height={392}
        preload
        className="h-9 w-auto sm:h-10"
      />
      <span className="font-display text-[19px] font-bold leading-[0.95] tracking-tight sm:text-[21px]">
        <span className="block text-foreground">SpotOn</span>
        <span className="block text-primary">Dishes</span>
      </span>
    </span>
  )
}

export function BrandLockup({ className }: { className?: string }) {
  return (
    <Image
      src="/images/brand/spoton-dishes-lockup.png"
      alt="SpotOn Dishes — every meal made special"
      width={601}
      height={690}
      className={cn('h-auto w-40 sm:w-44', className)}
    />
  )
}
