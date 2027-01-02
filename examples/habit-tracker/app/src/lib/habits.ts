import type { AppData, DateKey, Habit } from '../types'
import { addDays, weekdayOf } from './date'

export const isScheduled = (habit: Habit, key: DateKey) => habit.days.includes(weekdayOf(key))

export const isDone = (data: AppData, id: string, key: DateKey) =>
  data.done[key]?.includes(id) ?? false

/** Whether a day should count towards totals: scheduled, and the habit existed or was back-filled. */
export const counts = (data: AppData, habit: Habit, key: DateKey) =>
  isScheduled(habit, key) && (key >= habit.createdAt || isDone(data, habit.id, key))

/**
 * Consecutive scheduled days completed, ending today. Unscheduled days are
 * skipped, and an unfinished today does not break the streak yet.
 */
export function streak(data: AppData, habit: Habit, today: DateKey): number {
  const earliest = Object.keys(data.done).sort()[0]
  if (!earliest) return 0
  let total = 0
  for (let key = today; key >= earliest; key = addDays(key, -1)) {
    if (!isScheduled(habit, key)) continue
    if (isDone(data, habit.id, key)) total++
    else if (key !== today) break
  }
  return total
}

export function progress(data: AppData, habits: Habit[], keys: DateKey[]) {
  let done = 0
  let total = 0
  for (const habit of habits) {
    for (const key of keys) {
      if (!counts(data, habit, key)) continue
      total++
      if (isDone(data, habit.id, key)) done++
    }
  }
  return { done, total, percent: total ? Math.round((done / total) * 100) : 0 }
}
