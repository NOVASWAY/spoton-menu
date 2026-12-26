import { QRCodeSVG } from 'qrcode.react'
import { cn } from '@/lib/utils'

/*
 * QR codes need guaranteed dark-on-light contrast, so they use fixed colours
 * matching the theme (--background ink, --foreground ivory) instead of flipping
 * with the print palette.
 */
export const QR_INK = '#0b120f'
export const QR_PAPER = '#f4f0e4'
export const QR_LEVEL = 'H' as const

const QR_LOGO = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#f6b73c"/><circle cx="24" cy="24" r="12.5" fill="none" stroke="#0b120f" stroke-width="4.4"/><circle cx="24" cy="24" r="5" fill="#0b120f"/></svg>',
)}`

/** Centre badge sized as a share of the code so screen, print and PNG exports stay in proportion. */
export function qrLogo(size: number) {
  const edge = Math.round(size * 0.2)
  return { src: QR_LOGO, width: edge, height: edge, excavate: true }
}

type QrTileProps = {
  url: string
  /** Outer edge of the ivory tile in px. The code inside keeps its own quiet zone. */
  size: number
  /** The centre badge is dropped on the smallest tile so every module stays crisp. */
  logo?: boolean
  className?: string
}

const CODE_INSET = 0.86

export function QrTile({ url, size, logo = true, className }: QrTileProps) {
  const codeSize = Math.round(size * CODE_INSET)

  return (
    <div
      className={cn('grid shrink-0 place-items-center rounded-2xl', className)}
      style={{ width: size, height: size, backgroundColor: QR_PAPER }}
    >
      {url ? (
        <QRCodeSVG
          value={url}
          size={codeSize}
          level={QR_LEVEL}
          marginSize={2}
          fgColor={QR_INK}
          bgColor={QR_PAPER}
          title="QR code that opens the Spot On menu"
          imageSettings={logo ? qrLogo(codeSize) : undefined}
        />
      ) : (
        <span className="sr-only">Generating QR code…</span>
      )}
    </div>
  )
}
