import type { Color } from '../types'

// Full class names, so Tailwind can find them at build time.
export const FILL: Record<Color, string> = {
  indigo: 'bg-indigo-500 border-indigo-500',
  emerald: 'bg-emerald-500 border-emerald-500',
  amber: 'bg-amber-500 border-amber-500',
  rose: 'bg-rose-500 border-rose-500',
  sky: 'bg-sky-500 border-sky-500',
  violet: 'bg-violet-500 border-violet-500',
}

export const TINT: Record<Color, string> = {
  indigo: 'bg-indigo-100 dark:bg-indigo-500/20',
  emerald: 'bg-emerald-100 dark:bg-emerald-500/20',
  amber: 'bg-amber-100 dark:bg-amber-500/20',
  rose: 'bg-rose-100 dark:bg-rose-500/20',
  sky: 'bg-sky-100 dark:bg-sky-500/20',
  violet: 'bg-violet-100 dark:bg-violet-500/20',
}
