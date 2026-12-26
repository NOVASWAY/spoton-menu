import { Fragment } from 'react'

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/** Renders text with every occurrence of the search term marked. */
export function Highlight({ text, query }: { text: string; query: string }) {
  const term = query.trim()
  if (!term) return <>{text}</>

  const parts = text.split(new RegExp(`(${escapeRegExp(term)})`, 'ig'))
  if (parts.length === 1) return <>{text}</>

  const needle = term.toLowerCase()
  return (
    <>
      {parts.map((part, index) =>
        part.toLowerCase() === needle ? (
          <mark key={index} className="rounded-[3px] bg-primary/30 px-0.5 text-foreground">
            {part}
          </mark>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </>
  )
}
