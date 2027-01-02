import { useEffect, useState } from 'react'
import { toKey } from './lib/date'
import { load, parseData, save, STORAGE_KEY } from './lib/storage'
import type { AppData, DateKey, Habit } from './types'

export function useStore() {
  const [data, setData] = useState<AppData>(load)
  const [saveFailed, setSaveFailed] = useState(false)

  useEffect(() => {
    setSaveFailed(!save(data))
  }, [data])

  // Stay in step with changes made in other tabs.
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY || !event.newValue) return
      const next = parseData(event.newValue)
      if (next) setData(next)
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      const dark = data.theme === 'dark' || (data.theme === 'system' && media.matches)
      document.documentElement.classList.toggle('dark', dark)
    }
    apply()
    media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [data.theme])

  return {
    data,
    saveFailed,
    replace: setData,
    update: (patch: Partial<AppData>) => setData((d) => ({ ...d, ...patch })),
    toggle: (id: string, key: DateKey) =>
      setData((d) => {
        const ids = d.done[key] ?? []
        const next = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]
        return { ...d, done: { ...d.done, [key]: next } }
      }),
    saveHabit: (habit: Habit) =>
      setData((d) => ({
        ...d,
        habits: d.habits.some((h) => h.id === habit.id)
          ? d.habits.map((h) => (h.id === habit.id ? habit : h))
          : [...d.habits, habit],
      })),
    deleteHabit: (id: string) =>
      setData((d) => ({
        ...d,
        habits: d.habits.filter((h) => h.id !== id),
        done: Object.fromEntries(
          Object.entries(d.done).map(([key, ids]) => [key, ids.filter((x) => x !== id)]),
        ),
      })),
  }
}

export type Store = ReturnType<typeof useStore>

/** Today's date, refreshed when the day rolls over while the app is open. */
export function useToday(): DateKey {
  const [today, setToday] = useState(() => toKey(new Date()))
  useEffect(() => {
    const check = () => setToday(toKey(new Date()))
    const timer = window.setInterval(check, 30_000)
    document.addEventListener('visibilitychange', check)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', check)
    }
  }, [])
  return today
}
