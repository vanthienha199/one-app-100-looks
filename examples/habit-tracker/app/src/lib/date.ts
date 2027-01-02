import type { DateKey, WeekStart } from '../types'

export function toKey(date: Date): DateKey {
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${m}-${d}`
}

/** Parses at noon so that daylight saving shifts can never change the day. */
export function fromKey(key: DateKey): Date {
  const [y, m, d] = key.split('-').map(Number)
  return new Date(y, m - 1, d, 12)
}

export function addDays(key: DateKey, amount: number): DateKey {
  const date = fromKey(key)
  date.setDate(date.getDate() + amount)
  return toKey(date)
}

export function weekdayOf(key: DateKey): number {
  return fromKey(key).getDay()
}

export function weekOf(key: DateKey, weekStart: WeekStart): DateKey[] {
  const offset = (weekdayOf(key) - weekStart + 7) % 7
  const first = addDays(key, -offset)
  return Array.from({ length: 7 }, (_, i) => addDays(first, i))
}

export function orderedWeekdays(weekStart: WeekStart): number[] {
  return Array.from({ length: 7 }, (_, i) => (weekStart + i) % 7)
}

export const WEEKDAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export function format(key: DateKey, options: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat('en-US', options).format(fromKey(key))
}
