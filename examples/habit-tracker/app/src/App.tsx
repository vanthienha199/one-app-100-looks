import { useEffect, useState } from 'react'
import { Icon, type IconName } from './components/Icon'
import Settings from './screens/Settings'
import Today from './screens/Today'
import Week from './screens/Week'
import { useStore, useToday } from './useStore'

const TABS = [
  { id: 'today', label: 'Today', icon: 'check' },
  { id: 'week', label: 'Week', icon: 'calendar' },
  { id: 'settings', label: 'Settings', icon: 'sliders' },
] as const satisfies readonly { id: string; label: string; icon: IconName }[]

type Screen = (typeof TABS)[number]['id']

const screenFromHash = (): Screen =>
  TABS.find((t) => `#/${t.id}` === window.location.hash)?.id ?? 'today'

export default function App() {
  const store = useStore()
  const today = useToday()
  const [screen, setScreen] = useState(screenFromHash)

  useEffect(() => {
    const onHashChange = () => {
      setScreen(screenFromHash())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return (
    <div className="mx-auto min-h-dvh max-w-2xl px-4 pt-6 pb-28 sm:pt-24">
      <nav className="fixed inset-x-0 bottom-0 z-10 border-t border-slate-200 bg-white/85 pb-[env(safe-area-inset-bottom)] backdrop-blur sm:top-0 sm:bottom-auto sm:border-t-0 sm:border-b dark:border-slate-800 dark:bg-slate-900/85">
        <ul className="mx-auto flex max-w-2xl gap-1 p-2">
          {TABS.map((tab) => (
            <li key={tab.id} className="flex-1">
              <a
                href={`#/${tab.id}`}
                aria-current={screen === tab.id ? 'page' : undefined}
                className="flex flex-col items-center gap-1 rounded-xl py-2 text-xs font-medium text-slate-500 transition hover:bg-slate-100 aria-[current]:bg-indigo-50 aria-[current]:text-indigo-600 sm:flex-row sm:justify-center sm:gap-2 sm:text-sm dark:text-slate-400 dark:hover:bg-slate-800 dark:aria-[current]:bg-indigo-500/15 dark:aria-[current]:text-indigo-300"
              >
                <Icon name={tab.icon} />
                {tab.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {store.saveFailed && (
        <p role="alert" className="mb-4 rounded-xl bg-rose-100 p-3 text-sm text-rose-800">
          Your browser is blocking storage, so changes will be lost when you close this tab.
        </p>
      )}

      <main>
        {screen === 'today' && <Today store={store} today={today} />}
        {screen === 'week' && <Week store={store} today={today} />}
        {screen === 'settings' && <Settings store={store} today={today} />}
      </main>
    </div>
  )
}
