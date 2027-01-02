import { useState, type FormEvent } from 'react'
import { FILL } from '../lib/colors'
import { orderedWeekdays, WEEKDAY_NAMES } from '../lib/date'
import { COLORS, type DateKey, type Habit, type WeekStart } from '../types'

interface Props {
  habit?: Habit
  today: DateKey
  weekStart: WeekStart
  onSave: (habit: Habit) => void
  onCancel: () => void
}

export function HabitForm({ habit, today, weekStart, onSave, onCancel }: Props) {
  const [name, setName] = useState(habit?.name ?? '')
  const [emoji, setEmoji] = useState(habit?.emoji ?? '✨')
  const [color, setColor] = useState(habit?.color ?? 'indigo')
  const [days, setDays] = useState(habit?.days ?? [0, 1, 2, 3, 4, 5, 6])
  const valid = name.trim() !== '' && days.length > 0

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!valid) return
    onSave({
      id: habit?.id ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
      createdAt: habit?.createdAt ?? today,
      name: name.trim(),
      emoji: emoji.trim() || '✨',
      color,
      days,
    })
  }

  return (
    <form onSubmit={submit} className="space-y-4 p-4">
      <div className="flex gap-2">
        <input className="field !w-16 text-center" aria-label="Emoji" value={emoji} maxLength={8} onChange={(e) => setEmoji(e.target.value)} />
        <input className="field" aria-label="Habit name" placeholder="Habit name" value={name} maxLength={60} autoFocus onChange={(e) => setName(e.target.value)} />
      </div>

      <fieldset>
        <legend className="mb-2 text-sm font-medium">Repeat on</legend>
        <div className="grid grid-cols-7 gap-1">
          {orderedWeekdays(weekStart).map((day) => (
            <button
              key={day}
              type="button"
              aria-pressed={days.includes(day)}
              onClick={() => setDays(days.includes(day) ? days.filter((d) => d !== day) : [...days, day])}
              className="btn bg-slate-100 !px-0 aria-pressed:bg-indigo-600 aria-pressed:text-white dark:bg-slate-800"
            >
              {WEEKDAY_NAMES[day]}
            </button>
          ))}
        </div>
        {days.length === 0 && <p className="mt-1 text-sm text-rose-600">Pick at least one day.</p>}
      </fieldset>

      <fieldset>
        <legend className="mb-2 text-sm font-medium">Color</legend>
        <div className="flex gap-3">
          {COLORS.map((c) => (
            <button
              key={c}
              type="button"
              aria-label={c}
              aria-pressed={color === c}
              onClick={() => setColor(c)}
              className={`size-8 cursor-pointer rounded-full ring-offset-2 ring-offset-white aria-pressed:ring-2 aria-pressed:ring-slate-500 dark:ring-offset-slate-900 ${FILL[c]}`}
            />
          ))}
        </div>
      </fieldset>

      <div className="flex justify-end gap-2">
        <button type="button" className="btn hover:bg-slate-100 dark:hover:bg-slate-800" onClick={onCancel}>Cancel</button>
        <button type="submit" disabled={!valid} className="btn bg-indigo-600 text-white hover:bg-indigo-500">Save habit</button>
      </div>
    </form>
  )
}
