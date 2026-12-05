import { ArrowRight, Target } from 'lucide-react'

import { Button } from '../components/Button'
import { CheckRow } from '../components/CheckRow'
import { PageHeader } from '../components/PageHeader'
import { Panel } from '../components/Panel'
import { ProgressBar } from '../components/ProgressBar'
import { ProgressRing } from '../components/ProgressRing'
import { jobChecklist, jobItems, roles, screening } from '../data'
import { completion, useProgress } from '../lib/progress'
import { navigate } from '../lib/router'
import { PageShell } from './PageShell'

export function JobReadyPage() {
  const { done } = useProgress()
  const pct = completion(
    done,
    jobItems.map((item) => item.id),
  )
  const ticked = jobItems.filter((item) => done.has(item.id)).length

  return (
    <PageShell>
      <PageHeader
        title="Job-ready checklist"
        intro="Skills get you shortlisted; proof gets you hired. This is the work that runs alongside the course, from your first deployed project to the week you start applying."
        actions={
          <div className="flex items-center gap-3 rounded-full bg-white/12 py-1.5 pr-4 pl-1.5 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.18)]">
            <ProgressRing value={pct} size={40} stroke={5} color="#ffffff" track="rgb(255 255 255 / 0.25)" label={`${Math.round(pct * 100)}% of the checklist done`}>
              <span className="text-[10.5px] font-bold tabular-nums">{Math.round(pct * 100)}%</span>
            </ProgressRing>
            <span className="text-[13px] font-medium text-white/90 tabular-nums">
              {ticked}/{jobItems.length} done
            </span>
          </div>
        }
      />

      <div className="grid gap-4">
        {jobChecklist.map((group) => {
          const groupPct = completion(
            done,
            group.items.map((item) => item.id),
          )
          return (
            <Panel key={group.id} className="on-light" title={group.title}>
              <p className="-mt-2 mb-1 text-[13px] leading-[1.5] text-ink-soft">{group.intro}</p>
              <ProgressBar value={groupPct} label={`${group.title} progress`} className="mb-1.5" />
              <div className="divide-y divide-line">
                {group.items.map((item) => (
                  <CheckRow key={item.id} id={item.id} title={item.title} detail={item.detail} />
                ))}
              </div>
            </Panel>
          )
        })}
      </div>

      <section className="mt-10">
        <h2 className="font-display text-[clamp(22px,2.4vw,30px)] leading-[1.1] font-bold tracking-[-0.03em]">What interviewers are really checking</h2>
        <p className="mt-1 max-w-[64ch] text-[15px] text-white/80">Behind every junior interview question is one of these. Build your answers and your projects around them.</p>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {screening.map((item) => (
            <div key={item} className="flex items-start gap-3 rounded-column bg-column p-4 shadow-[inset_0_0_0_1px_var(--color-column-edge)]">
              <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-white/16 text-white">
                <Target size={14} aria-hidden />
              </span>
              <p className="text-[14px] leading-[1.5] text-white/92">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-[clamp(22px,2.4vw,30px)] leading-[1.1] font-bold tracking-[-0.03em]">Roles this prepares you for</h2>
        <p className="mt-1 max-w-[64ch] text-[15px] text-white/80">Titles vary by company and country. These are the ones a portfolio of this shape realistically opens.</p>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {roles.map((role) => (
            <div key={role.title} className="on-light rounded-column bg-card p-4 text-ink shadow-card">
              <p className="text-[15px] font-semibold">{role.title}</p>
              <p className="mt-1 text-[13.5px] leading-[1.5] text-ink-soft">{role.fit}</p>
            </div>
          ))}
        </div>
      </section>

      <Panel className="on-light mt-10" title="The honest part">
        <p className="text-[13.5px] leading-[1.6] text-ink-soft">
          No course can promise a job, and anyone who does is selling something. What this gives you is the full skill path junior roles interview for, projects that
          prove it, and a repeatable application process. The variable you control is volume: twenty tailored applications a week, every week, with feedback turned
          into the next project. Most people who follow it need two to six months of searching after the course ends.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button variant="primary" onClick={() => navigate('/curriculum')}>
            Back to the course
            <ArrowRight aria-hidden />
          </Button>
          <Button variant="secondary" onClick={() => navigate('/plan')}>
            Plan my weeks
          </Button>
        </div>
      </Panel>
    </PageShell>
  )
}
