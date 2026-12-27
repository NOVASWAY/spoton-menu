'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'

const Analytics = dynamic(
  () => import('@vercel/analytics/next').then((mod) => mod.Analytics),
  { ssr: false },
)

/**
 * Vercel Web Analytics is non-essential, so keep it out of the initial bundle
 * and only fetch it once the browser is idle.
 */
export function DeferredAnalytics() {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(() => setEnabled(true), { timeout: 3000 })
      return () => window.cancelIdleCallback(id)
    }
    const id = window.setTimeout(() => setEnabled(true), 1500)
    return () => window.clearTimeout(id)
  }, [])

  return enabled ? <Analytics /> : null
}
