import { COLORS, type AppData, type Habit } from '../types'
import { addDays, toKey } from './date'

export const STORAGE_KEY = 'habit-tracker:v1'

const EVERY_DAY = [0, 1, 2, 3, 4, 5, 6]

export function sampleData(): AppData {
  const today = toKey(new Date())
  const createdAt = addDays(today, -21)
  const habits: Habit[] = [
    { id: 'water', name: 'Drink 2L of water', emoji: '💧', color: 'sky', days: EVERY_DAY, createdAt },
    { id: 'read', name: 'Read 20 minutes', emoji: '📚', color: 'amber', days: EVERY_DAY, createdAt },
    { id: 'move', name: 'Workout', emoji: '🏃', color: 'rose', days: [1, 3, 5], createdAt },
    { id: 'meditate', name: 'Meditate', emoji: '🧘', color: 'violet', days: EVERY_DAY, createdAt },
    { id: 'plan', name: 'Plan tomorrow', emoji: '📝', color: 'emerald', days: [1, 2, 3, 4, 5], createdAt },
  ]
  // A fixed pattern of past check-ins, so streaks and the week view have something to show.
  const done: AppData['done'] = {}
  for (let ago = 21; ago >= 1; ago--) {
    done[addDays(today, -ago)] = habits
      .filter((_, i) => (ago * (i + 2)) % 11 !== 7)
      .map((h) => h.id)
  }
  done[today] = ['water']
  return { version: 1, habits, done, theme: 'system', weekStart: 1 }
}

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const isDateKey = (value: unknown): value is string =>
  typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)

function isHabit(value: unknown): value is Habit {
  return (
    isObject(value) &&
    typeof value.id === 'string' &&
    typeof value.name === 'string' &&
    typeof value.emoji === 'string' &&
    COLORS.includes(value.color as Habit['color']) &&
    Array.isArray(value.days) &&
    value.days.length > 0 &&
    value.days.every((d) => Number.isInteger(d) && d >= 0 && d <= 6) &&
    isDateKey(value.createdAt)
  )
}

/** Validates stored or imported JSON. Returns null if it is not usable. */
export function parseData(json: string): AppData | null {
  try {
    const value: unknown = JSON.parse(json)
    if (!isObject(value) || value.version !== 1) return null
    const { habits, done, theme, weekStart } = value
    if (!Array.isArray(habits) || !habits.every(isHabit) || !isObject(done)) return null
    const validDays = Object.entries(done).every(
      ([key, ids]) => isDateKey(key) && Array.isArray(ids) && ids.every((id) => typeof id === 'string'),
    )
    if (!validDays) return null
    if (theme !== 'system' && theme !== 'light' && theme !== 'dark') return null
    if (weekStart !== 0 && weekStart !== 1) return null
    return { version: 1, habits, done: done as AppData['done'], theme, weekStart }
  } catch {
    return null
  }
}

export function load(): AppData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === null) return sampleData()
    const data = parseData(raw)
    if (data) return data
    // Keep a copy of unreadable data before it gets overwritten.
    localStorage.setItem(`${STORAGE_KEY}:backup`, raw)
  } catch {
    // Storage is blocked; the app still works for this session.
  }
  return sampleData()
}

/** Returns false if the browser refused to save. */
export function save(data: AppData): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    return true
  } catch {
    return false
  }
}
