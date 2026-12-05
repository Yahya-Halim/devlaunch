import { Check } from 'lucide-react'

import { cx } from '../lib/cx'
import { useProgress } from '../lib/progress'

/** A checklist line: a tick, a title and an optional explanation. */
export function CheckRow({ id, title, detail }: { id: string; title: string; detail?: string }) {
  const { isDone, toggle } = useProgress()
  const done = isDone(id)
  return (
    <div className="flex items-start gap-3 py-2.5">
      <button
        type="button"
        role="checkbox"
        aria-checked={done}
        onClick={() => toggle(id)}
        className={cx(
          'mt-0.5 grid size-[22px] shrink-0 place-items-center rounded-[7px] border transition-colors',
          done ? 'border-teal-700 bg-teal-700 text-white' : 'border-[#c6d2d1] bg-white text-transparent hover:border-teal-700',
        )}
      >
        <Check size={14} strokeWidth={3} aria-hidden />
        <span className="sr-only">
          {done ? 'Mark as not done' : 'Mark as done'}: {title}
        </span>
      </button>
      <div className="min-w-0">
        <p className={cx('text-[14.5px] leading-[1.4] font-medium text-ink', done && 'text-ink-soft line-through decoration-ink-faint')}>{title}</p>
        {detail && <p className="mt-0.5 text-[13px] leading-[1.5] text-ink-soft">{detail}</p>}
      </div>
    </div>
  )
}
