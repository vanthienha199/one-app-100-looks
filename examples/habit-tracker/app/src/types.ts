export const COLORS = ['indigo', 'emerald', 'amber', 'rose', 'sky', 'violet'] as const
export type Color = (typeof COLORS)[number]

export type Theme = 'system' | 'light' | 'dark'
/** 0 = Sunday, 1 = Monday */
export type WeekStart = 0 | 1

/** A local calendar date formatted as YYYY-MM-DD. */
export type DateKey = string

export interface Habit {
  id: string
  name: string
  emoji: string
  color: Color
  /** Weekdays the habit is scheduled on, 0 = Sunday. Never empty. */
  days: number[]
  createdAt: DateKey
}

export interface AppData {
  version: 1
  habits: Habit[]
  /** Habit ids completed on each date. */
  done: Record<DateKey, string[]>
  theme: Theme
  weekStart: WeekStart
}
