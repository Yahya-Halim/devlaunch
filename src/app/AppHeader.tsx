import { useProgress } from '../lib/progress'
import { allLessons, copy } from '../data'
import { completion } from '../lib/progress'
import { Logo } from '../components/Logo'
import { ProgressRing } from '../components/ProgressRing'
import { Link } from '../lib/router'
import { cx } from '../lib/cx'

const nav = [
  { href: '/curriculum', label: 'Course' },
  { href: '/plan', label: 'Study plan' },
  { href: '/job-ready', label: 'Job-ready' },
]

function isActive(href: string, path: string) {
  if (href === '/curriculum') return path === '/curriculum' || path.startsWith('/module/')
  return path === href
}

export function AppHeader({ path }: { path: string }) {
  const { done } = useProgress()
  const pct = completion(
    done,
    allLessons.map((entry) => entry.lesson.id),
  )

  return (
    <header className="no-print relative z-20 flex min-h-[62px] shrink-0 flex-wrap items-center justify-between gap-x-3 gap-y-2 px-[clamp(16px,2.8vw,40px)] py-2">
      <Logo label={copy.brand} />
      <nav aria-label="Main" className="flex flex-wrap items-center gap-1">
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive(item.href, path) ? 'page' : undefined}
            className={cx(
              'inline-flex h-9 items-center rounded-full px-3 text-[13.5px] font-medium transition-colors',
              isActive(item.href, path)
                ? 'bg-white/18 text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.2)]'
                : 'text-white/85 hover:bg-white/12 hover:text-white',
            )}
          >
            {item.label}
          </Link>
        ))}
        <span
          className="ml-1.5 hidden items-center gap-2 rounded-full bg-white/12 py-1 pr-3 pl-1 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.16)] md:inline-flex"
          title={`${Math.round(pct * 100)}% of the course complete`}
        >
          <ProgressRing value={pct} size={26} stroke={3.5} color="#ffffff" track="rgb(255 255 255 / 0.25)">
            <span className="sr-only">{Math.round(pct * 100)}% complete</span>
          </ProgressRing>
          <span className="text-[12.5px] font-semibold text-white/90 tabular-nums">{Math.round(pct * 100)}%</span>
        </span>
      </nav>
    </header>
  )
}
