import Image from 'next/image'
import { Highlight } from './highlight'
import { blurFor } from '@/lib/image-blur'
import { categoryByKey, type Dish, type Plate, type VisibleSection } from '@/lib/menu'
import { cn } from '@/lib/utils'

function DishRow({ dish, query }: { dish: Dish; query: string }) {
  return (
    <li className="-mx-3 rounded-xl px-3 py-3.5 transition-colors duration-300 ease-out hover:bg-card/70">
      <div className="flex items-baseline gap-2.5">
        <span className="text-[15.5px] font-medium leading-snug text-foreground">
          <Highlight text={dish.name} query={query} />
        </span>
        <span
          aria-hidden="true"
          className="min-w-3 flex-1 -translate-y-1 border-b border-dotted border-foreground/25"
        />
        <span className="whitespace-nowrap font-display text-[17px] font-bold leading-none tracking-tight text-primary tabular-nums">
          <Highlight text={dish.price} query={query} />
        </span>
      </div>
      {dish.desc ? (
        <p className="mt-1 max-w-[92%] text-[13.5px] leading-relaxed text-muted-foreground">
          <Highlight text={dish.desc} query={query} />
        </p>
      ) : null}
    </li>
  )
}

function PlateCard({ plate, query }: { plate: Plate; query: string }) {
  const cells = [
    { label: 'Plain', price: plate.plain },
    { label: 'With side', price: plate.withSide },
    ...(plate.friesPilau ? [{ label: 'Fries / pilau', price: plate.friesPilau }] : []),
  ]

  return (
    <li className="rounded-2xl border border-border bg-card p-4 transition-colors duration-300 ease-out hover:border-primary/40">
      <h3 className="text-base font-semibold leading-snug text-foreground">
        <Highlight text={plate.name} query={query} />
      </h3>
      <p className="mt-0.5 text-[13px] leading-relaxed text-muted-foreground">
        Served with {plate.side}
      </p>
      <dl
        className="mt-3.5 grid"
        style={{ gridTemplateColumns: `repeat(${cells.length}, minmax(0, 1fr))` }}
      >
        {cells.map((cell, index) => (
          <div key={cell.label} className={cn(index === 0 ? 'pr-3' : 'border-l border-border pl-3.5')}>
            <dt className="text-[10.5px] font-semibold uppercase leading-tight tracking-[0.1em] text-muted-foreground">
              {cell.label}
            </dt>
            <dd className="mt-1.5 font-display text-[21px] font-bold leading-none tracking-tight text-primary tabular-nums">
              <Highlight text={cell.price} query={query} />
            </dd>
          </div>
        ))}
      </dl>
    </li>
  )
}

type MenuSectionProps = {
  visible: VisibleSection
  query: string
  /** Shown above the heading when searching, so results say where they come from. */
  showCategoryLabel: boolean
  /** Position in the list, used to stagger the entrance animation. */
  index: number
}

export function MenuSection({ visible, query, showCategoryLabel, index }: MenuSectionProps) {
  const { section, dishes, plates } = visible
  const total = dishes.length + plates.length
  const category = categoryByKey[section.category]
  const headingId = `${section.id}-title`

  return (
    <section
      id={section.id}
      tabIndex={-1}
      aria-labelledby={headingId}
      style={{ animationDelay: `${Math.min(index, 5) * 70}ms` }}
      className="scroll-mt-[13rem] outline-none motion-safe:animate-rise"
    >
      <div className="relative mb-5 aspect-[2/1] overflow-hidden rounded-2xl bg-card sm:aspect-[2.6/1]">
        <Image
          src={section.image.src}
          alt={section.image.alt}
          width={1344}
          height={756}
          loading="lazy"
          decoding="async"
          quality={70}
          placeholder="blur"
          blurDataURL={blurFor(section.image.src)}
          sizes="(min-width: 768px) 720px, (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
          className="h-full w-full object-cover motion-safe:animate-photo-in"
        />
      </div>

      <div className="flex items-end justify-between gap-3 border-b border-border pb-2.5">
        <div className="min-w-0">
          {showCategoryLabel ? (
            <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.16em] text-spot">
              {category.tab}
            </p>
          ) : null}
          <h2
            id={headingId}
            className="flex items-center gap-2.5 font-display text-[26px] font-bold leading-none tracking-tight text-balance sm:text-[28px]"
          >
            <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-spot" />
            <span>
              <Highlight text={section.title} query={query} />
            </span>
          </h2>
        </div>
        <span className="whitespace-nowrap pb-0.5 text-xs font-medium text-muted-foreground tabular-nums">
          {total} {total === 1 ? 'item' : 'items'}
        </span>
      </div>

      {dishes.length ? (
        <ul className="mt-2">
          {dishes.map((dish) => (
            <DishRow key={dish.name} dish={dish} query={query} />
          ))}
        </ul>
      ) : null}

      {plates.length ? (
        <ul className={cn('mt-5 grid gap-2.5', plates.length > 1 && 'sm:grid-cols-2')}>
          {plates.map((plate) => (
            <PlateCard key={plate.name} plate={plate} query={query} />
          ))}
        </ul>
      ) : null}
    </section>
  )
}
