const PATHS = {
  check: 'M5 13l4 4L19 7',
  calendar: 'M4 7h16M8 3v4m8-4v4M5 5h14a1 1 0 011 1v13a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1z',
  sliders: 'M4 8h10m4 0h2M4 16h2m4 0h10M14 5v6M8 13v6',
  left: 'M15 5l-7 7 7 7',
  right: 'M9 5l7 7-7 7',
}

export type IconName = keyof typeof PATHS

export function Icon({ name, className = 'size-5' }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d={PATHS[name]} />
    </svg>
  )
}
