import { ArrowRight } from 'lucide-react'

import { PageHeader } from '../components/PageHeader'
import { ProgressBar } from '../components/ProgressBar'
import { allLessons, courseStats, moduleMinutes, trackModules, tracks, type Module } from '../data'
import { completion, useProgress } from '../lib/progress'
import { Link } from '../lib/router'
import { PageShell } from './PageShell'

function ModuleCard({ module, color }: { module: Module; color: string }) {
  const { done } = useProgress()
  const pct = completion(
    done,
    module.lessons.map((l) => l.id),
  )
  return (
    <Link
      href={`/module/${module.id}`}
      className="on-light group flex flex-col rounded-column bg-card p-4 text-ink shadow-card transition-shadow hover:shadow-card-hover"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-[15.5px] leading-[1.3] font-semibold tracking-[-0.01em]">{module.title}</h3>
        <span className="shrink-0 text-[12.5px] font-semibold tabular-nums" style={{ color }}>
          {Math.round(pct * 100)}%
        </span>
      </div>
      <p className="mt-1.5 line-clamp-3 flex-1 text-[13.5px] leading-[1.5] text-ink-soft">{module.summary}</p>
      <ProgressBar value={pct} color={color} label={`${module.title} progress`} className="mt-3" />
      <div className="mt-2 flex items-center justify-between text-[12.5px] text-ink-soft">
        <span>
          {module.lessons.length} steps · {Math.round(moduleMinutes(module) / 60)} h
        </span>
        <span className="inline-flex items-center gap-1 font-medium text-ink transition-transform group-hover:translate-x-0.5">
          Open <ArrowRight size={13} aria-hidden />
        </span>
      </div>
    </Link>
  )
}

export function CurriculumPage() {
  const { done } = useProgress()
  const pct = completion(
    done,
    allLessons.map((entry) => entry.lesson.id),
  )
  const hours = Math.round(courseStats.minutes / 60 / 5) * 5

  return (
    <PageShell wide>
      <PageHeader
        title="The free junior developer course"
        intro={`${courseStats.tracks} tracks, ${courseStats.modules} modules and about ${hours} hours of focused work. Work top to bottom, or jump to the track you need. Tick lessons as you finish them and your progress is saved in this browser.`}
      />

      <div className="on-light flex flex-wrap items-center gap-4 rounded-column bg-card p-4 text-ink shadow-card">
        <div className="min-w-[180px] flex-1">
          <p className="text-[15px] font-semibold">
            {Math.round(pct * 100)}% complete
            <span className="ml-2 text-[13px] font-normal text-ink-soft">
              {allLessons.filter((entry) => done.has(entry.lesson.id)).length} of {courseStats.lessons} steps
            </span>
          </p>
          <ProgressBar value={pct} label="Course progress" className="mt-2" />
        </div>
        <dl className="flex flex-wrap gap-x-6 gap-y-1 text-[13px]">
          {[
            ['Tracks', String(courseStats.tracks)],
            ['Modules', String(courseStats.modules)],
            ['Hours', `~${hours}`],
            ['Projects', String(courseStats.projects)],
          ].map(([label, value]) => (
            <div key={label} className="flex items-baseline gap-1.5">
              <dt className="text-ink-soft">{label}</dt>
              <dd className="font-semibold tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {tracks.map((track) => {
        const mods = trackModules(track.id)
        const Icon = track.icon
        const ids = mods.flatMap((m) => m.lessons.map((l) => l.id))
        const trackPct = completion(done, ids)
        return (
          <section key={track.id} className="mt-10">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-[12px] bg-white/14 text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.2)]">
                  <Icon size={19} aria-hidden />
                </span>
                <div>
                  <h2 className="text-[20px] leading-tight font-semibold tracking-[-0.02em]">{track.name}</h2>
                  <p className="text-[13.5px] text-white/80">{track.tagline}</p>
                </div>
              </div>
              <p className="text-[13px] font-medium text-white/85 tabular-nums">{Math.round(trackPct * 100)}% done</p>
            </div>
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {mods.map((module) => (
                <ModuleCard key={module.id} module={module} color={track.color} />
              ))}
            </div>
          </section>
        )
      })}
    </PageShell>
  )
}
