'use client'

import { useEffect, useState } from 'react'
import { nairobiTime, type NairobiTime } from '@/lib/nairobi'

/**
 * Keeps the Nairobi clock ticking inside the header and hero only, so the full
 * menu below doesn't re-render every time the minute changes.
 */
export function useNairobiClock(initial: NairobiTime) {
  const [time, setTime] = useState(initial)

  useEffect(() => {
    const tick = () => {
      const next = nairobiTime()
      setTime((prev) => (prev.label === next.label && prev.hour === next.hour ? prev : next))
    }
    tick()
    const id = window.setInterval(tick, 15_000)
    return () => window.clearInterval(id)
  }, [])

  return time
}

export function NairobiClock({ initial }: { initial: NairobiTime }) {
  const time = useNairobiClock(initial)

  return (
    <p
      className="flex items-center gap-1.5 text-[11px] font-medium tracking-wide text-muted-foreground sm:text-xs"
      title="Current time in Nairobi"
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-primary motion-safe:animate-pulse" />
      Nairobi <span className="text-foreground/80 tabular-nums">{time.label}</span>
    </p>
  )
}
