import { Code } from 'lucide-react'

import { Link } from '../lib/router'

export function Logo({ label }: { label: string }) {
  return (
    <Link href="/" className="inline-flex min-h-10 items-center gap-[10px] rounded-[10px] text-white">
      <span className="grid size-8 place-items-center rounded-[9px] bg-white/16 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.22)]">
        <Code size={18} strokeWidth={2.2} aria-hidden />
      </span>
      <span className="text-[18px] font-semibold tracking-[-0.02em] whitespace-nowrap">{label}</span>
    </Link>
  )
}
