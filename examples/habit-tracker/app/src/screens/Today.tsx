import { Header } from '../components/Header'
import { Icon } from '../components/Icon'
import { FILL, TINT } from '../lib/colors'
import { format } from '../lib/date'
import { isDone, isScheduled, streak } from '../lib/habits'
import type { DateKey } from '../types'
import type { Store } from '../useStore'

export default function Today({ store, today }: { store: Store; today: DateKey }) {
  const { data, toggle } = store
  const habits = data.habits.filter((h) => isScheduled(h, today))
  const done = habits.filter((h) => isDone(data, h.id, today)).length
  const percent = habits.length ? Math.round((done / habits.length) * 100) : 0

  return (
    <>
      <Header
        eyebrow={format(today, { weekday: 'long', month: 'long', day: 'numeric' })}
        title="Today"
      />

      {habits.length === 0 ? (
        <div className="card p-8 text-center">
          <p className="text-4xl">🌤️</p>
          <p className="mt-3 font-semibold">{data.habits.length ? 'Nothing scheduled today' : 'No habits yet'}</p>
          <a href="#/settings" className="mt-1 inline-block text-sm text-indigo-600 dark:text-indigo-300">
            Manage your habits
          </a>
        </div>
      ) : (
        <>
          <section className="mb-4 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 p-5 text-white shadow-lg shadow-indigo-500/20">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-sm text-indigo-100">
                  {done === habits.length ? 'All done. Nice work!' : 'Keep going'}
                </p>
                <p className="text-2xl font-semibold">
                  {done} of {habits.length} complete
                </p>
              </div>
              <p className="text-4xl font-bold tabular-nums">{percent}%</p>
            </div>
            <div
              role="progressbar"
              aria-label="Today's progress"
              aria-valuenow={percent}
              aria-valuemin={0}
              aria-valuemax={100}
              className="mt-4 h-2 overflow-hidden rounded-full bg-white/25"
            >
              <div className="h-full rounded-full bg-white transition-all duration-500" style={{ width: `${percent}%` }} />
            </div>
          </section>

          <ul className="space-y-3">
            {habits.map((habit) => {
              const checked = isDone(data, habit.id, today)
              const days = streak(data, habit, today)
              return (
                <li key={habit.id}>
                  <button
                    type="button"
                    aria-pressed={checked}
                    onClick={() => toggle(habit.id, today)}
                    className="card flex w-full cursor-pointer items-center gap-4 p-4 text-left transition hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <span aria-hidden="true" className={`grid size-12 shrink-0 place-items-center rounded-xl text-2xl ${TINT[habit.color]}`}>
                      {habit.emoji}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={`block truncate font-semibold ${checked ? 'text-slate-400 line-through dark:text-slate-500' : ''}`}>
                        {habit.name}
                      </span>
                      <span className="block text-sm text-slate-500 dark:text-slate-400">
                        {days > 0 ? `🔥 ${days}-day streak` : 'Start a streak today'}
                      </span>
                    </span>
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-full border-2 transition ${
                        checked ? `${FILL[habit.color]} text-white` : 'border-slate-300 text-transparent dark:border-slate-600'
                      }`}
                    >
                      <Icon name="check" />
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </>
      )}
    </>
  )
}
