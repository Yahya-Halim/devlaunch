import { ArrowLeft, ArrowRight, Check, Clock, ExternalLink } from 'lucide-react'

import { Button } from '../components/Button'
import { LessonRow } from '../components/LessonRow'
import { Panel } from '../components/Panel'
import { ProgressBar } from '../components/ProgressBar'
import { getModule, moduleMinutes, modules, trackOf } from '../data'
import { completion, useProgress } from '../lib/progress'
import { navigate } from '../lib/router'
import { NotFound } from './NotFound'
import { PageShell } from './PageShell'

export function ModulePage({ id }: { id: string }) {
  const { done } = useProgress()
  const module = getModule(id)
  if (!module) return <NotFound message="That module is not part of the course. It may have been renamed." />

  const track = trackOf(module)
  const index = modules.findIndex((m) => m.id === module.id)
  const prev = modules[index - 1]
  const next = modules[index + 1]
  const pct = completion(
    done,
    module.lessons.map((l) => l.id),
  )
  const hours = moduleMinutes(module) / 60
  const Icon = track.icon

  return (
    <PageShell>
      <div className="pt-[clamp(16px,4vh,36px)]">
        <button
          type="button"
          onClick={() => navigate('/curriculum')}
          className="inline-flex min-h-10 items-center gap-1.5 text-[13.5px] font-medium text-white/85 hover:text-white"
        >
          <ArrowLeft size={15} aria-hidden />
          All modules
        </button>

        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-2.5 py-1 text-[12.5px] font-medium text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.16)]">
            <Icon size={13} style={{ color: track.color }} aria-hidden />
            {track.name}
          </span>
          <span className="text-[12.5px] text-white/70 tabular-nums">
            Module {index + 1} of {modules.length}
          </span>
        </div>

        <h1 className="mt-3 max-w-[24ch] font-display text-[clamp(30px,4.2vw,48px)] leading-[1.05] font-bold tracking-[-0.035em] text-balance">{module.title}</h1>
        <p className="mt-3 max-w-[62ch] text-[16px] leading-[1.55] text-white/88">{module.summary}</p>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-[13px] text-white/85">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.14)]">
            <Clock size={13} aria-hidden />
            {hours < 1 ? `${Math.round(hours * 60)} min` : `${Math.round(hours)} h`}
          </span>
          <span className="rounded-full bg-white/12 px-3 py-1 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.14)]">{module.lessons.length} steps</span>
          <span className="rounded-full bg-white/12 px-3 py-1 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.14)]">{Math.round(pct * 100)}% done</span>
        </div>
      </div>

      <div className="mt-7 grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start">
        <Panel className="on-light" title="Lessons and projects" action={<span className="text-[12.5px] text-ink-soft">{module.lessons.filter((l) => done.has(l.id)).length}/{module.lessons.length}</span>}>
          <ProgressBar value={pct} color={track.color} label={`${module.title} progress`} className="mb-2" />
          <div className="space-y-0.5">
            {module.lessons.map((lesson) => (
              <LessonRow key={lesson.id} lesson={lesson} />
            ))}
          </div>
          <p className="mt-3 flex items-start gap-2 text-[12.5px] leading-[1.5] text-ink-soft">
            <ExternalLink size={13} className="mt-0.5 shrink-0" aria-hidden />
            Links open free, public resources (MDN, web.dev, react.dev, freeCodeCamp and similar) in a new tab.
          </p>
        </Panel>

        <div className="space-y-4">
          <Panel className="on-light" title="By the end you can">
            <ul className="space-y-2.5">
              {module.outcomes.map((outcome) => (
                <li key={outcome} className="flex items-start gap-2 text-[13.5px] leading-[1.5] text-ink">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#eef6f5] text-teal-700">
                    <Check size={12} strokeWidth={3} aria-hidden />
                  </span>
                  {outcome}
                </li>
              ))}
            </ul>
          </Panel>
          <Panel className="on-light" title="Make it stick">
            <p className="text-[13px] leading-[1.55] text-ink-soft">
              Type every example yourself instead of copying it. When you finish a project step, commit it and write one sentence in the README about
              what you built and what broke.
            </p>
          </Panel>
        </div>
      </div>

      <nav aria-label="Module navigation" className="mt-6 mb-2 flex flex-wrap items-stretch justify-between gap-3">
        {prev ? (
          <Button variant="glass" onClick={() => navigate(`/module/${prev.id}`)}>
            <ArrowLeft aria-hidden />
            {prev.title}
          </Button>
        ) : (
          <span />
        )}
        {next && (
          <Button variant="glass" onClick={() => navigate(`/module/${next.id}`)}>
            {next.title}
            <ArrowRight aria-hidden />
          </Button>
        )}
      </nav>
    </PageShell>
  )
}
