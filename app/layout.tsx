import type { Metadata, Viewport } from 'next'
import { Fredoka, Instrument_Sans } from 'next/font/google'
import { DeferredAnalytics } from '@/components/deferred-analytics'
import './globals.css'

const fredoka = Fredoka({
  subsets: ['latin'],
  variable: '--font-fredoka',
  display: 'swap',
})

const instrument = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-instrument',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'SpotOn Dishes — Menu',
  description:
    "SpotOn Dishes' full menu: breakfast, lunch and dinner, snacks and drinks, with prices in Kenyan shillings. Search for a dish, jump to a section, and see what's cooking in Nairobi right now.",
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0b0a08',
  viewportFit: 'cover',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${fredoka.variable} ${instrument.variable} bg-background`}
    >
      <body className="min-h-dvh bg-background font-sans text-foreground antialiased">
        {children}
        {process.env.VERCEL && <DeferredAnalytics />}
      </body>
    </html>
  )
}
