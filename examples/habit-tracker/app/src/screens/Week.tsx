import { useState } from 'react'
import { Header } from '../components/Header'
import { Icon } from '../components/Icon'
import { FILL } from '../lib/colors'
import { addDays, format, weekOf } from '../lib/date'
import { isDone, isScheduled, progress } from '../lib/habits'
import type { DateKey } from '../types'
import type { Store } from '../useStore'

const short = (key: DateKey) => format(key, { month: 'short', day: 'numeric' })

export default function Week({ store, today }: { store: Store; today: DateKey }) {
  const { data, toggle } = store
  const [offset, setOffset] = useState(0)
  const days = weekOf(addDays(today, offset * 7), data.weekStart)
  const past = days.filter((d) => d <= today)
  const total = progress(data, data.habits, past)

  const nav = 'btn card grid place-items-center !p-2'

  return (
    <>
      <Header
        eyebrow={`${short(days[0])} – ${short(days[6])}`}
        title={offset === 0 ? 'This week' : offset === -1 ? 'Last week' : `${-offset} weeks ago`}
      />

      <div className="mb-4 flex items-center gap-2">
        <button type="button" className={nav} aria-label="Previous week" onClick={() => setOffset(offset - 1)}>
          <Icon name="left" />
        </button>
        <button type="button" className={nav} aria-label="Next week" disabled={offset >= 0} onClick={() => setOffset(offset + 1)}>
          <Icon name="right" />
        </button>
        {offset !== 0 && (
          <button type="button" className="btn text-indigo-600 dark:text-indigo-300" onClick={() => setOffset(0)}>
            This week
          </button>
        )}
        <p className="ml-auto text-sm text-slate-500 dark:text-slate-400">
          <span className="text-lg font-bold text-slate-900 dark:text-white">{total.percent}%</span> completed
        </p>
      </div>

      {data.habits.length === 0 ? (
        <p className="card p-8 text-center">
          No habits yet. <a href="#/settings" className="text-indigo-600 dark:text-indigo-300">Add one</a>
        </p>
      ) : (
        <ul className="space-y-3">
          {data.habits.map((habit) => {
            const stats = progress(data, [habit], past)
            return (
              <li key={habit.id} className="card p-4">
                <div className="mb-3 flex items-center gap-2">
                  <span aria-hidden="true">{habit.emoji}</span>
                  <h2 className="min-w-0 flex-1 truncate font-semibold">{habit.name}</h2>
                  <span className="text-sm text-slate-500 tabular-nums dark:text-slate-400">
                    {stats.done}/{stats.total}
                  </span>
                </div>
                <div className="grid grid-cols-7 gap-1.5 sm:gap-3">
                  {days.map((day) => {
                    const checked = isDone(data, habit.id, day)
                    const off = !isScheduled(habit, day)
                    const future = day > today
                    return (
                      <div key={day} className="flex flex-col items-center gap-1">
                        <span className={`text-xs ${day === today ? 'font-bold text-indigo-600 dark:text-indigo-300' : 'text-slate-400'}`}>
                          {format(day, { weekday: 'short' })}
                        </span>
                        <button
                          type="button"
                          aria-pressed={checked}
                          aria-label={`${habit.name}, ${format(day, { weekday: 'long', month: 'long', day: 'numeric' })}${off ? ', not scheduled' : ''}`}
                          disabled={future || (off && !checked)}
                          onClick={() => toggle(habit.id, day)}
                          className={`aspect-square w-full max-w-11 cursor-pointer rounded-xl border-2 text-sm font-medium tabular-nums transition disabled:cursor-default ${
                            checked
                              ? `${FILL[habit.color]} text-white`
                              : off
                                ? 'border-transparent text-slate-300 dark:text-slate-700'
                                : future
                                  ? 'border-dashed border-slate-200 text-slate-400 dark:border-slate-700'
                                  : 'border-slate-200 text-slate-500 hover:border-slate-400 dark:border-slate-700 dark:text-slate-400'
                          }`}
                        >
                          {format(day, { day: 'numeric' })}
                        </button>
                      </div>
                    )
                  })}
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </>
  )
}
