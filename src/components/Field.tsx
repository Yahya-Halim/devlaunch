import { motion } from 'motion/react'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'

import { cx } from '../lib/cx'

/** A label above a control, with an optional hint. */
export function Field({ label, hint, children }: { label: string; hint?: ReactNode; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-baseline justify-between text-[13px] font-medium text-ink-soft">
        {label}
        {hint && <span className="font-normal text-ink-soft">{hint}</span>}
      </span>
      {children}
    </label>
  )
}

const control =
  'h-10 w-full rounded-[11px] bg-[#f3f6f6] px-3 text-[14.5px] text-ink shadow-[inset_0_0_0_1px_#dbe2e2] outline-none transition-shadow placeholder:text-[#6f7c7b] focus:bg-white focus:shadow-[inset_0_0_0_1.5px_var(--color-teal-700),0_0_0_4px_rgb(11_128_120/0.12)]'

export function Input({ className, ...rest }: ComponentPropsWithoutRef<'input'>) {
  return <input className={cx(control, className)} {...rest} />
}

type SegTone = 'light' | 'glass'

/** A row of options with a sliding highlight. `glass` sits on the teal page. */
export function Segmented<T extends string | number>({
  value,
  options,
  onChange,
  format = String,
  name,
  tone = 'light',
}: {
  value: T
  options: readonly T[]
  onChange: (v: T) => void
  format?: (v: T) => ReactNode
  /** Accessible name; also keys the sliding highlight, so keep it unique per screen. */
  name: string
  tone?: SegTone
}) {
  const glass = tone === 'glass'
  return (
    <div
      role="radiogroup"
      aria-label={name}
      className={cx(
        'flex flex-wrap gap-1 p-1',
        glass ? 'rounded-full bg-white/12 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.16)] backdrop-blur-sm' : 'rounded-[12px] bg-[#f3f6f6] shadow-[inset_0_0_0_1px_#dbe2e2]',
      )}
      onKeyDown={(e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
        e.preventDefault()
        const i = options.indexOf(value)
        const next = options[(i + (e.key === 'ArrowRight' ? 1 : -1) + options.length) % options.length]!
        onChange(next)
        requestAnimationFrame(() => e.currentTarget.querySelector<HTMLElement>('[aria-checked="true"]')?.focus())
      }}
    >
      {options.map((o) => {
        const on = o === value
        return (
          <button
            key={o}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(o)}
            className={cx(
              'relative min-w-12 flex-1 px-2.5 text-[13px] font-medium transition-colors',
              glass ? 'h-8 rounded-full max-sm:h-9' : 'h-8 rounded-[9px] max-sm:h-9',
              glass ? (on ? 'text-teal-900' : 'text-white/95 hover:text-white') : on ? 'text-ink' : 'text-ink-soft hover:text-ink',
            )}
          >
            {on && (
              <motion.span
                layoutId={`seg-${name}`}
                className={cx(
                  'absolute inset-0',
                  glass ? 'rounded-full bg-white shadow-[0_2px_8px_-2px_rgb(0_0_0/0.2)]' : 'rounded-[9px] bg-white shadow-[0_1px_2px_rgb(0_0_0/0.08),0_0_0_1px_rgb(0_0_0/0.04)]',
                )}
                transition={{ type: 'spring', stiffness: 500, damping: 36 }}
              />
            )}
            <span className="relative inline-flex items-center gap-1.5">{format(o)}</span>
          </button>
        )
      })}
    </div>
  )
}
