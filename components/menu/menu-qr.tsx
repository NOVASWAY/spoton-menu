'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, Download, Link2, Printer, QrCode, X } from 'lucide-react'
import { QRCodeCanvas } from 'qrcode.react'
import { Brand } from './brand'
import { QrTile, QR_INK, QR_LEVEL, QR_PAPER, qrLogo } from './qr-tile'
import { cn } from '@/lib/utils'

const PNG_SIZE = 1024

/** The menu lives at whatever origin serves it, so the code always points at the real page. */
function useMenuUrl() {
  const [url, setUrl] = useState('')

  useEffect(() => {
    setUrl(`${window.location.origin}${window.location.pathname}`)
  }, [])

  return url
}

function displayUrl(url: string) {
  return url.replace(/^https?:\/\//, '')
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    const copied = document.execCommand('copy')
    area.remove()
    return copied
  }
}

const actionClass =
  'inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-semibold transition-colors disabled:pointer-events-none disabled:opacity-50'
const primaryActionClass = cn(actionClass, 'bg-primary text-primary-foreground hover:bg-primary/90')
const quietActionClass = cn(
  actionClass,
  'border border-border text-foreground/85 hover:bg-muted hover:text-foreground',
)

type QrActionsProps = {
  url: string
  className?: string
}

export function QrActions({ url, className }: QrActionsProps) {
  const [copied, setCopied] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const resetTimer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (resetTimer.current) window.clearTimeout(resetTimer.current)
    }
  }, [])

  function downloadPng() {
    const canvas = canvasRef.current
    if (!canvas) return
    const link = document.createElement('a')
    link.href = canvas.toDataURL('image/png')
    link.download = 'spot-on-menu-qr.png'
    document.body.appendChild(link)
    link.click()
    link.remove()
  }

  async function copyLink() {
    if (!(await copyText(url))) return
    setCopied(true)
    if (resetTimer.current) window.clearTimeout(resetTimer.current)
    resetTimer.current = window.setTimeout(() => setCopied(false), 2200)
  }

  function printCard() {
    // Close the scan dialog first so print preview never includes a modal layer.
    document.querySelector<HTMLDialogElement>('dialog[open]')?.close()
    window.print()
  }

  return (
    <>
      <div className={cn('flex flex-wrap items-center gap-2', className)}>
        <button
          type="button"
          onClick={downloadPng}
          disabled={!url}
          className={primaryActionClass}
        >
          <Download aria-hidden="true" className="size-3.5" />
          Download PNG
        </button>
        <button type="button" onClick={copyLink} disabled={!url} className={quietActionClass}>
          {copied ? (
            <Check aria-hidden="true" className="size-3.5 text-primary" />
          ) : (
            <Link2 aria-hidden="true" className="size-3.5" />
          )}
          {copied ? 'Link copied' : 'Copy link'}
        </button>
        <button type="button" onClick={printCard} disabled={!url} className={quietActionClass}>
          <Printer aria-hidden="true" className="size-3.5" />
          Print table card
        </button>
      </div>
      <span role="status" className="sr-only">
        {copied ? 'Menu link copied to clipboard' : ''}
      </span>
      <div className="hidden" aria-hidden="true">
        {url ? (
          <QRCodeCanvas
            ref={canvasRef}
            value={url}
            size={PNG_SIZE}
            level={QR_LEVEL}
            marginSize={4}
            fgColor={QR_INK}
            bgColor={QR_PAPER}
            imageSettings={qrLogo(PNG_SIZE)}
          />
        ) : null}
      </div>
    </>
  )
}

export function MenuQrDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const url = useMenuUrl()

  function openDialog() {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }

  return (
    <>
      <button
        type="button"
        onClick={openDialog}
        aria-haspopup="dialog"
        aria-label="Show QR code for the menu"
        title="Menu QR code"
        className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border text-foreground/85 transition-colors hover:border-primary hover:bg-card hover:text-foreground"
      >
        <QrCode aria-hidden="true" className="size-[18px]" />
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="menu-qr-dialog-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
        className="m-auto max-h-[calc(100dvh-2rem)] w-[min(24rem,calc(100%-2rem))] overflow-y-auto rounded-3xl border border-border bg-card p-0 text-card-foreground shadow-2xl backdrop:bg-background/85 backdrop:backdrop-blur-sm open:motion-safe:animate-rise"
      >
        <div className="relative flex flex-col items-center px-5 pb-6 pt-7 text-center sm:px-6">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close"
            className="absolute right-3.5 top-3.5 inline-flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X aria-hidden="true" className="size-4" />
          </button>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
            Spot On · Nairobi
          </p>
          <h2
            id="menu-qr-dialog-title"
            className="mt-1.5 font-display text-[26px] font-extrabold leading-[0.95] tracking-tight text-balance"
          >
            Scan for the menu
          </h2>
          <p className="mt-2 max-w-[17rem] text-sm leading-relaxed text-muted-foreground text-pretty">
            Point your phone camera at the code — it opens this menu straight away.
          </p>
          <QrTile url={url} size={224} className="mt-5" />
          <p
            className="mt-4 w-full truncate font-mono text-[11px] text-muted-foreground"
            title={url}
          >
            {url ? displayUrl(url) : '\u00a0'}
          </p>
          <QrActions url={url} className="mt-4 justify-center" />
        </div>
      </dialog>
    </>
  )
}

export function MenuQrCard() {
  const url = useMenuUrl()

  return (
    <section
      aria-labelledby="menu-qr-title"
      className="flex flex-col items-center gap-5 rounded-3xl border border-border bg-card p-5 text-center sm:flex-row sm:gap-6 sm:p-6 sm:text-left"
    >
      <QrTile url={url} size={140} logo={false} />
      <div className="flex min-w-0 flex-1 flex-col items-center sm:items-start">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
          Take it with you
        </p>
        <h2
          id="menu-qr-title"
          className="mt-1 font-display text-[22px] font-extrabold leading-none tracking-tight text-balance"
        >
          Scan for the menu
        </h2>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground text-pretty">
          Point your phone camera at the code to open this menu, or print the card for your table.
        </p>
        <QrActions url={url} className="mt-3.5 justify-center sm:justify-start" />
      </div>
    </section>
  )
}

/** Shown only when printing: the rest of the page is hidden so the table card prints clean. */
export function MenuPrintCard() {
  const url = useMenuUrl()

  return (
    <article className="hidden break-inside-avoid flex-col items-center px-6 py-16 text-center print:flex">
      <Brand />
      <QrTile url={url} size={280} className="mt-12" />
      <h1 className="mt-12 font-display text-[40px] font-extrabold leading-[0.95] tracking-tight text-balance">
        Scan for our menu
      </h1>
      <p className="mt-4 max-w-sm text-base leading-relaxed text-muted-foreground text-pretty">
        Open your phone camera and point it at the code to see the full Spot On menu, with prices in
        KSh.
      </p>
      <p className="mt-6 font-mono text-xs text-muted-foreground">{url ? displayUrl(url) : ''}</p>
    </article>
  )
}
