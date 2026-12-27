'use client'

import { useEffect } from 'react'

/**
 * Vercel Web Analytics is non-essential, so keep it out of the initial bundle
 * and only fetch it once the browser is idle.
 */
export function DeferredAnalytics() {
  useEffect(() => {
    let cancelled = false

    const load = () => {
      if (cancelled) return
      import('@vercel/analytics').then(({ inject }) => {
        if (!cancelled) inject({ framework: 'next' })
      })
    }

    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(load, { timeout: 3000 })
      return () => {
        cancelled = true
        window.cancelIdleCallback(id)
      }
    }

    const id = window.setTimeout(load, 1500)
    return () => {
      cancelled = true
      window.clearTimeout(id)
    }
  }, [])

  return null
}
