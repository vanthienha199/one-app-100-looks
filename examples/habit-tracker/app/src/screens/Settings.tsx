import { useState, type ChangeEvent } from 'react'
import { HabitForm } from '../components/HabitForm'
import { Header } from '../components/Header'
import { TINT } from '../lib/colors'
import { orderedWeekdays, WEEKDAY_NAMES } from '../lib/date'
import { parseData, sampleData } from '../lib/storage'
import type { DateKey, Habit, Theme } from '../types'
import type { Store } from '../useStore'

const secondary = 'btn bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700'

const scheduleLabel = (habit: Habit, order: number[]) =>
  habit.days.length === 7
    ? 'Every day'
    : order.filter((d) => habit.days.includes(d)).map((d) => WEEKDAY_NAMES[d]).join(', ')

export default function Settings({ store, today }: { store: Store; today: DateKey }) {
  const { data, update, replace, saveHabit, deleteHabit } = store
  // A habit id, 'new', or null when no form is open.
  const [editing, setEditing] = useState<string | null>(null)
  const [message, setMessage] = useState('')
  const order = orderedWeekdays(data.weekStart)

  const form = (habit?: Habit) => (
    <HabitForm
      habit={habit}
      today={today}
      weekStart={data.weekStart}
      onCancel={() => setEditing(null)}
      onSave={(next) => {
        saveHabit(next)
        setEditing(null)
      }}
    />
  )

  const exportData = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }))
    const link = document.createElement('a')
    link.href = url
    link.download = `habits-${today}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  const importData = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.target
    const file = input.files?.[0]
    if (!file) return
    const next = parseData(await file.text())
    input.value = ''
    if (!next) return setMessage('That file is not a valid habit backup.')
    if (!window.confirm('Replace your current habits and history with this backup?')) return
    replace(next)
    setEditing(null)
    setMessage('Backup imported.')
  }

  return (
    <>
      <Header eyebrow="Make it yours" title="Settings" />

      <section className="mb-6">
        <h2 className="mb-2 font-semibold">Habits</h2>
        <ul className="card divide-y divide-slate-100 dark:divide-slate-800">
          {data.habits.map((habit) => (
            <li key={habit.id}>
              {editing === habit.id ? (
                form(habit)
              ) : (
                <div className="flex items-center gap-3 p-3">
                  <span aria-hidden="true" className={`grid size-10 shrink-0 place-items-center rounded-xl text-xl ${TINT[habit.color]}`}>
                    {habit.emoji}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{habit.name}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{scheduleLabel(habit, order)}</p>
                  </div>
                  <button type="button" className="btn !px-2 text-indigo-600 dark:text-indigo-300" aria-label={`Edit ${habit.name}`} onClick={() => setEditing(habit.id)}>
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn !px-2 text-rose-600 dark:text-rose-400"
                    aria-label={`Delete ${habit.name}`}
                    onClick={() => {
                      if (window.confirm(`Delete "${habit.name}" and its history?`)) deleteHabit(habit.id)
                    }}
                  >
                    Delete
                  </button>
                </div>
              )}
            </li>
          ))}
          <li>
            {editing === 'new' ? (
              form()
            ) : (
              <button type="button" className="btn w-full !py-3 text-indigo-600 dark:text-indigo-300" onClick={() => setEditing('new')}>
                + Add habit
              </button>
            )}
          </li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="mb-2 font-semibold">Preferences</h2>
        <div className="card space-y-4 p-4">
          <label className="flex items-center justify-between gap-4 text-sm font-medium">
            Theme
            <select className="field !w-40" value={data.theme} onChange={(e) => update({ theme: e.target.value as Theme })}>
              <option value="system">System</option>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </label>
          <label className="flex items-center justify-between gap-4 text-sm font-medium">
            Week starts on
            <select className="field !w-40" value={data.weekStart} onChange={(e) => update({ weekStart: e.target.value === '0' ? 0 : 1 })}>
              <option value={1}>Monday</option>
              <option value={0}>Sunday</option>
            </select>
          </label>
        </div>
      </section>

      <section>
        <h2 className="mb-2 font-semibold">Your data</h2>
        <div className="card p-4">
          <p className="mb-3 text-sm text-slate-500 dark:text-slate-400">
            Everything is saved in this browser only. Export a backup to keep a copy or move it.
          </p>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={secondary} onClick={exportData}>Export</button>
            <label className={`${secondary} focus-within:outline-2 focus-within:outline-indigo-500`}>
              Import
              <input type="file" accept="application/json,.json" className="sr-only" onChange={importData} />
            </label>
            <button
              type="button"
              className={secondary}
              onClick={() => {
                if (!window.confirm('Replace everything with the sample habits?')) return
                replace({ ...sampleData(), theme: data.theme, weekStart: data.weekStart })
                setEditing(null)
                setMessage('Sample data restored.')
              }}
            >
              Restore samples
            </button>
            <button
              type="button"
              className="btn text-rose-600 dark:text-rose-400"
              onClick={() => {
                if (!window.confirm('Delete all habits and history? This cannot be undone.')) return
                update({ habits: [], done: {} })
                setEditing(null)
                setMessage('All habits deleted.')
              }}
            >
              Clear all
            </button>
          </div>
          <p role="status" className="mt-3 text-sm empty:mt-0">{message}</p>
        </div>
      </section>
    </>
  )
}
