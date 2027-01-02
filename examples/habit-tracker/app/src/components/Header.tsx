export function Header({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <header className="mb-6">
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{eyebrow}</p>
      <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
    </header>
  )
}
