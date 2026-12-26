'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Search, X } from 'lucide-react'
import { Brand } from './brand'
import { MenuHero } from './menu-hero'
import { MenuPrintCard, MenuQrCard, MenuQrDialog } from './menu-qr'
import { MenuSection } from './menu-section'
import { categories, categoryByKey, countItems, filterMenu, type CategoryKey } from '@/lib/menu'
import { greetingFor, nairobiTime, type NairobiTime } from '@/lib/nairobi'
import { cn } from '@/lib/utils'

type MenuClientProps = {
  initialCategory: CategoryKey
  initialTime: NairobiTime
}

function useNairobiClock(initial: NairobiTime) {
  const [time, setTime] = useState(initial)

  useEffect(() => {
    const tick = () => setTime(nairobiTime())
    tick()
    const id = window.setInterval(tick, 15_000)
    return () => window.clearInterval(id)
  }, [])

  return time
}

export function MenuClient({ initialCategory, initialTime }: MenuClientProps) {
  const [active, setActive] = useState<CategoryKey>(initialCategory)
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const time = useNairobiClock(initialTime)

  const searching = query.trim().length > 0
  const visibleSections = useMemo(
    () => filterMenu(searching ? null : active, query),
    [active, query, searching],
  )
  const total = useMemo(() => countItems(visibleSections), [visibleSections])
  const activeCategory = categoryByKey[active]
  const eyebrow = `${greetingFor(time.hour)} · ${time.label} in Nairobi`

  function selectCategory(key: CategoryKey) {
    setActive(key)
    setQuery('')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  function clearQuery() {
    setQuery('')
    inputRef.current?.focus()
  }

  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur-md supports-[backdrop-filter]:bg-background/80 print:hidden">
        <div className="mx-auto w-full max-w-3xl px-4 pb-2.5 pt-3 sm:px-6">
          <div className="flex items-center justify-between gap-3">
            <a href="#top" aria-label="Spot On, back to top">
              <Brand />
            </a>
            <div className="flex items-center gap-2.5">
              <p
                className="flex items-center gap-1.5 text-[11px] font-medium tracking-wide text-muted-foreground sm:text-xs"
                title="Current time in Nairobi"
              >
                <span aria-hidden="true" className="size-1.5 rounded-full bg-primary motion-safe:animate-pulse" />
                Nairobi{' '}
                <span className="text-foreground/80 tabular-nums">{time.label}</span>
              </p>
              <MenuQrDialog />
            </div>
          </div>

          <div className="relative mt-2.5">
            <label htmlFor="menu-search" className="sr-only">
              Search the menu
            </label>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              ref={inputRef}
              id="menu-search"
              type="search"
              value={query}
              onChange={(event) => {
                const next = event.target.value
                // Bring the "Results for" heading and first matches into view.
                if (!searching && next.trim()) window.scrollTo({ top: 0 })
                setQuery(next)
              }}
              onKeyDown={(event) => {
                if (event.key === 'Escape' && query) {
                  event.preventDefault()
                  clearQuery()
                }
              }}
              placeholder="Search food or drink, e.g. pilau"
              autoComplete="off"
              enterKeyHint="search"
              className="h-11 w-full rounded-xl border border-border bg-card pl-10 pr-11 text-[15px] text-foreground outline-none transition-colors placeholder:text-muted-foreground/80 focus:border-primary focus:ring-2 focus:ring-primary/30 [&::-webkit-search-cancel-button]:appearance-none"
            />
            {query ? (
              <button
                type="button"
                onClick={clearQuery}
                aria-label="Clear search"
                className="absolute right-1.5 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            ) : null}
          </div>

          <div
            role="group"
            aria-label="Menu category"
            className="no-scrollbar -mx-4 mt-2.5 flex gap-1.5 overflow-x-auto px-4 sm:mx-0 sm:px-0"
          >
            {categories.map((category) => (
              <button
                key={category.key}
                type="button"
                aria-pressed={!searching && active === category.key}
                onClick={() => selectCategory(category.key)}
                className="h-9 shrink-0 whitespace-nowrap rounded-full border border-border px-3.5 text-[13px] font-semibold text-foreground/85 transition-colors hover:bg-card aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
              >
                <span className="sm:hidden">{category.shortTab}</span>
                <span className="hidden sm:inline">{category.tab}</span>
              </button>
            ))}
          </div>

          {visibleSections.length > 1 ? (
            <nav
              aria-label="Jump to a section"
              className="no-scrollbar -mx-4 mt-1 flex items-center gap-4 overflow-x-auto px-4 sm:mx-0 sm:px-0"
            >
              {visibleSections.map(({ section }) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="shrink-0 whitespace-nowrap py-1.5 text-[12.5px] font-medium leading-none text-muted-foreground underline decoration-primary/60 decoration-1 underline-offset-4 transition-colors hover:text-foreground"
                >
                  {section.title}
                </a>
              ))}
            </nav>
          ) : null}
        </div>
      </header>

      <main id="top" className="mx-auto w-full max-w-3xl px-4 sm:px-6 print:hidden">
        <p aria-live="polite" className="sr-only">
          {searching ? `${total} ${total === 1 ? 'result' : 'results'} for ${query.trim()}` : ''}
        </p>

        {searching ? (
          <div className="pt-6">
            <div className="flex items-end justify-between gap-3 border-b border-border pb-3">
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">Search</p>
                <h1 className="mt-1 font-display text-2xl font-extrabold leading-tight tracking-tight text-balance sm:text-3xl">
                  Results for <span className="text-primary">“{query.trim()}”</span>
                </h1>
              </div>
              <p className="whitespace-nowrap pb-1 text-sm text-muted-foreground tabular-nums">
                {total} {total === 1 ? 'item' : 'items'}
              </p>
            </div>
          </div>
        ) : (
          <>
            <div className="mt-4 sm:mt-5">
              <MenuHero key={active} category={activeCategory} eyebrow={eyebrow} />
            </div>
            <div className="mt-5 flex items-baseline justify-between gap-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              <p>Prices in KSh.</p>
              <p className="tabular-nums">
                {total} {total === 1 ? 'item' : 'items'}
              </p>
            </div>
          </>
        )}

        {visibleSections.length ? (
          <div
            key={searching ? 'search' : active}
            className="mt-8 space-y-12 motion-safe:animate-rise"
          >
            {visibleSections.map((visible) => (
              <MenuSection
                key={visible.section.id}
                visible={visible}
                query={query}
                showCategoryLabel={searching}
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-border px-6 py-12 text-center">
            <p className="font-display text-xl font-extrabold tracking-tight text-balance">
              Nothing matches “{query.trim()}”
            </p>
            <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground text-pretty">
              Try a shorter word, or ask your waiter.
            </p>
            <button
              type="button"
              onClick={clearQuery}
              className="mt-5 h-10 rounded-full border border-primary px-5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              Clear search
            </button>
          </div>
        )}

        <footer className="mt-16 border-t border-border pb-10 pt-8">
          <MenuQrCard />
          <div className="mt-8 text-center">
            <Brand className="justify-center" />
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Prices in KSh. Ask your waiter about today&apos;s specials.
            </p>
            <p className="mt-1 text-xs text-muted-foreground/70">Spot On · Nairobi</p>
          </div>
        </footer>
      </main>
      <MenuPrintCard />
    </div>
  )
}
