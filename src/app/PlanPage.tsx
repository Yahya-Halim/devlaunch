import { Printer, RotateCcw } from 'lucide-react'
import { useMemo, useState } from 'react'

import { Button } from '../components/Button'
import { Field, Input, Segmented } from '../components/Field'
import { LessonRow } from '../components/LessonRow'
import { PageHeader } from '../components/PageHeader'
import { Panel } from '../components/Panel'
import { courseStats, modules } from '../data'
import { fromISO, isISODate, todayISO, weekLabel } from '../lib/dates'
import { formatDuration } from '../lib/format'
import { resetProgress, useProgress } from '../lib/progress'
import { buildSchedule, finishDate } from '../lib/schedule'
import { PageShell } from './PageShell'

const hourOptions = [5, 8, 10, 15, 20, 25, 30]

export function PlanPage() {
  const [start, setStart] = useState(todayISO())
  const [hours, setHours] = useState(10)
  const { count } = useProgress()

  const weeks = useMemo(() => buildSchedule(modules, isISODate(start) ? start : todayISO(), hours), [start, hours])
  const finish = finishDate(weeks)
  const finishLabel = finish ? fromISO(finish).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '—'
  const totalHours = Math.round(courseStats.minutes / 60 / 5) * 5

  return (
    <PageShell>
      <PageHeader
        title="Your study plan"
        intro="Set a start date and the hours you can give each week. The course is laid out week by week, in order, with every lesson and project. Change either value and the plan rebuilds."
        actions={
          <>
            <Button variant="secondary" onClick={() => window.print()}>
              <Printer aria-hidden />
              Print the plan
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                if (window.confirm('Clear every tick in this browser? This cannot be undone.')) resetProgress()
              }}
              disabled={count === 0}
            >
              <RotateCcw aria-hidden />
              Reset progress
            </Button>
          </>
        }
      />

      <Panel className="on-light no-print">
        <div className="grid gap-5 sm:grid-cols-[minmax(0,220px)_minmax(0,1fr)] sm:items-start">
          <Field label="Start date" hint="A Monday works well">
            <Input type="date" value={start} onChange={(e) => setStart(e.target.value)} />
          </Field>
          <div>
            <p className="mb-1.5 text-[13px] font-medium text-ink-soft">Hours a week</p>
            <Segmented name="Hours a week" value={hours} options={hourOptions} onChange={setHours} format={(h) => `${h} h`} />
            <p className="mt-1.5 text-[12.5px] text-ink-soft">Be honest rather than ambitious. A plan you can keep beats a plan you abandon in week three.</p>
          </div>
        </div>
      </Panel>

      <dl className="mt-4 grid gap-3 sm:grid-cols-3">
        {[
          { label: 'Weeks', value: String(weeks.length) },
          { label: 'Finish', value: finishLabel },
          { label: 'Total work', value: `~${totalHours} h` },
        ].map((stat) => (
          <div key={stat.label} className="on-light rounded-column bg-card p-4 text-ink shadow-card">
            <dt className="text-[12px] font-medium tracking-[0.07em] text-ink-soft uppercase">{stat.label}</dt>
            <dd className="mt-0.5 text-[19px] leading-tight font-semibold tracking-[-0.015em]">{stat.value}</dd>
          </div>
        ))}
      </dl>

      <Panel className="on-light mt-4" title={`Week by week`} action={<span className="text-[12.5px] text-ink-soft">{weeks.length} weeks</span>}>
        <ol className="divide-y divide-line">
          {weeks.map((week) => {
            const moduleTitles = [...new Set(week.items.map((item) => item.module.title))]
            return (
              <li key={week.n} className="py-4 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <p className="text-[14.5px] font-semibold text-ink">Week {week.n}</p>
                  <p className="text-[12.5px] text-ink-soft tabular-nums">
                    {weekLabel(week.start)} · {formatDuration(week.minutes)}
                  </p>
                </div>
                <p className="mt-0.5 text-[12.5px] text-ink-soft">{moduleTitles.join(' · ')}</p>
                <div className="mt-1.5 space-y-0.5">
                  {week.items.map((item) => (
                    <LessonRow key={item.lesson.id} lesson={item.lesson} />
                  ))}
                </div>
              </li>
            )
          })}
        </ol>
      </Panel>

      <p className="mt-4 text-center text-[12.5px] leading-[1.5] text-white/75">
        Print this page and put it somewhere visible. Tick lessons on any screen; they all use the same progress.
      </p>
    </PageShell>
  )
}
