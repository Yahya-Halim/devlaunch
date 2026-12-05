import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

/** A slim progress rail. `value` is 0..1. */
export function ProgressBar({
  value,
  color = 'var(--color-teal-700)',
  track = '#e6eceb',
  label,
  className,
}: {
  value: number
  color?: string
  track?: string
  /** Accessible name for the bar. */
  label?: string
  className?: string
}) {
  const pct = Math.round(Math.max(0, Math.min(1, value)) * 100)
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      className={cx('h-1.5 overflow-hidden rounded-full', className)}
      style={{ background: track }}
    >
      <div className="h-full rounded-full transition-[width] duration-500 ease-out" style={{ width: `${pct}%`, background: color }} />
    </div>
  )
}

export function TrackDot({ color, children }: { color: string; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium" style={{ color }}>
      <span aria-hidden className="size-2 rounded-full" style={{ background: color }} />
      {children}
    </span>
  )
}
