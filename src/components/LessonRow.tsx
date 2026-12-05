import { Check, Clock, ExternalLink } from 'lucide-react'

import type { Lesson } from '../data'
import { cx } from '../lib/cx'
import { formatDuration } from '../lib/format'
import { useProgress } from '../lib/progress'

/** One lesson or project with a tick and, when there is one, its free resource. */
export function LessonRow({ lesson }: { lesson: Lesson }) {
  const { isDone, toggle } = useProgress()
  const done = isDone(lesson.id)
  return (
    <div className={cx('flex items-start gap-3 rounded-[11px] px-2 py-2.5 transition-colors hover:bg-[#f4f8f7]', done && 'opacity-70')}>
      <button
        type="button"
        role="checkbox"
        aria-checked={done}
        onClick={() => toggle(lesson.id)}
        className={cx(
          'mt-0.5 grid size-[22px] shrink-0 place-items-center rounded-[7px] border transition-colors',
          done ? 'border-teal-700 bg-teal-700 text-white' : 'border-[#c6d2d1] bg-white text-transparent hover:border-teal-700',
        )}
      >
        <Check size={14} strokeWidth={3} aria-hidden />
        <span className="sr-only">
          {done ? 'Mark as not done' : 'Mark as done'}: {lesson.title}
        </span>
      </button>
      <div className="min-w-0 flex-1">
        <p className={cx('text-[14.5px] leading-[1.4] font-medium text-ink', done && 'line-through decoration-ink-faint')}>{lesson.title}</p>
        <div className="mt-1 flex flex-wrap items-center gap-2 text-[12.5px] text-ink-soft">
          <span className="inline-flex items-center gap-1">
            <Clock size={12} aria-hidden />
            {formatDuration(lesson.minutes)}
          </span>
          {lesson.project && <span className="rounded-full bg-flag px-2 py-0.5 text-[11.5px] font-semibold text-flag-ink">Project</span>}
        </div>
      </div>
      {lesson.href && (
        <a
          href={lesson.href}
          target="_blank"
          rel="noreferrer noopener"
          className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-black/5 hover:text-ink"
          aria-label={`Open the free resource for ${lesson.title} in a new tab`}
        >
          <ExternalLink size={15} aria-hidden />
        </a>
      )}
    </div>
  )
}
