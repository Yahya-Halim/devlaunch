import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

/** A small rounded label, used for meta rows and status hints. */
export function Pill({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <span className={cx('inline-flex h-[23px] items-center gap-1 rounded-full px-[12px] text-[13.5px] leading-none font-medium whitespace-nowrap', className)}>{children}</span>
  )
}
