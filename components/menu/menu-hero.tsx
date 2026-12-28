'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { blurFor } from '@/lib/image-blur'
import { categoryByKey, type Category, type CategoryKey } from '@/lib/menu'
import { greetingFor, type NairobiTime } from '@/lib/nairobi'
import { useNairobiClock } from './nairobi-clock'

// Matches the --animate-hero-in duration so the outgoing photo unmounts once
// the crossfade has finished.
const CROSSFADE_MS = 700

type MenuHeroProps = {
  category: Category
  initialTime: NairobiTime
}

function heroImageClass(extra?: string) {
  return ['absolute inset-0 h-full w-full object-cover', extra].filter(Boolean).join(' ')
}

export function MenuHero({ category, initialTime }: MenuHeroProps) {
  const [shownKey, setShownKey] = useState<CategoryKey>(category.key)
  const [outgoingKey, setOutgoingKey] = useState<CategoryKey | null>(null)

  // Keep the previous photo mounted for one transition so the two crossfade
  // instead of the hero flashing back to the card colour.
  if (shownKey !== category.key) {
    setOutgoingKey(shownKey)
    setShownKey(category.key)
  }

  useEffect(() => {
    if (!outgoingKey) return
    const timer = window.setTimeout(() => setOutgoingKey(null), CROSSFADE_MS)
    return () => window.clearTimeout(timer)
  }, [outgoingKey, shownKey])

  const shown = categoryByKey[shownKey]
  const outgoing = outgoingKey ? categoryByKey[outgoingKey] : null
  const { hero } = shown
  const time = useNairobiClock(initialTime)
  const eyebrow = `${greetingFor(time.hour)} · ${time.label} in Nairobi`
  const imgSizes =
    '(min-width: 768px) 720px, (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)'

  return (
    <section aria-labelledby="menu-hero-title" className="overflow-hidden rounded-3xl bg-card">
      <div className="relative aspect-[4/3] sm:aspect-[16/9]">
        {outgoing ? (
          <Image
            key={`out-${outgoing.key}`}
            src={outgoing.hero.image}
            alt=""
            aria-hidden="true"
            width={1344}
            height={756}
            quality={70}
            placeholder="blur"
            blurDataURL={blurFor(outgoing.hero.image)}
            sizes={imgSizes}
            className={heroImageClass()}
          />
        ) : null}
        <Image
          key={shown.key}
          src={hero.image}
          alt={hero.alt}
          width={1344}
          height={756}
          preload={!outgoing}
          fetchPriority={outgoing ? 'auto' : 'high'}
          quality={70}
          placeholder="blur"
          blurDataURL={blurFor(hero.image)}
          sizes={imgSizes}
          className={heroImageClass('motion-safe:animate-hero-in')}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/0"
        />
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-spot">{eyebrow}</p>
          <div key={shown.key} className="motion-safe:animate-fade-up motion-safe:[animation-delay:90ms]">
            <h1
              id="menu-hero-title"
              className="mt-1.5 font-display text-[34px] font-bold leading-[0.95] tracking-tight text-balance sm:text-[44px]"
            >
              {hero.title}
            </h1>
            <p className="mt-2.5 max-w-md text-sm leading-relaxed text-foreground/80 text-pretty sm:text-[15px]">
              {hero.blurb}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
