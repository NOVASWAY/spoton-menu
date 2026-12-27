'use client'

import Image from 'next/image'
import { blurFor } from '@/lib/image-blur'
import type { Category } from '@/lib/menu'
import { greetingFor, type NairobiTime } from '@/lib/nairobi'
import { useNairobiClock } from './nairobi-clock'

type MenuHeroProps = {
  category: Category
  initialTime: NairobiTime
}

export function MenuHero({ category, initialTime }: MenuHeroProps) {
  const { hero } = category
  const time = useNairobiClock(initialTime)
  const eyebrow = `${greetingFor(time.hour)} · ${time.label} in Nairobi`

  return (
    <section aria-labelledby="menu-hero-title" className="overflow-hidden rounded-3xl bg-card">
      <div className="relative aspect-[4/3] sm:aspect-[16/9]">
        <Image
          src={hero.image}
          alt={hero.alt}
          width={1344}
          height={756}
          preload
          fetchPriority="high"
          quality={70}
          placeholder="blur"
          blurDataURL={blurFor(hero.image)}
          sizes="(min-width: 768px) 720px, (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
          className="h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/0"
        />
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">{eyebrow}</p>
          <h1
            id="menu-hero-title"
            className="mt-1.5 font-display text-[34px] font-extrabold leading-[0.95] tracking-tight text-balance sm:text-[44px]"
          >
            {hero.title}
          </h1>
          <p className="mt-2.5 max-w-md text-sm leading-relaxed text-foreground/80 text-pretty sm:text-[15px]">
            {hero.blurb}
          </p>
        </div>
      </div>
    </section>
  )
}
