import type { CategoryKey } from './menu'

const TIME_ZONE = 'Africa/Nairobi'

const partsFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: TIME_ZONE,
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

export type NairobiTime = {
  /** Hour of the day in Nairobi on a 24-hour clock (0–23). */
  hour: number
  /** Human label such as "8:41 am". */
  label: string
}

export function nairobiTime(date: Date = new Date()): NairobiTime {
  const parts = partsFormatter.formatToParts(date)
  const value = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? '00'
  const hour = Number(value('hour'))
  const minute = value('minute')
  const period = hour < 12 ? 'am' : 'pm'
  const displayHour = hour % 12 === 0 ? 12 : hour % 12

  return { hour, label: `${displayHour}:${minute} ${period}` }
}

export function greetingFor(hour: number): string {
  if (hour >= 5 && hour < 12) return 'Good morning'
  if (hour >= 12 && hour < 17) return 'Good afternoon'
  return 'Good evening'
}

/** Breakfast owns the menu until 11 am, then lunch and dinner take over. */
export function defaultCategoryFor(hour: number): CategoryKey {
  return hour < 11 ? 'b' : 'm'
}
