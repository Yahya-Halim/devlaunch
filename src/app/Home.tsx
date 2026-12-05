import { ArrowRight, Check, Clock, Sparkles } from 'lucide-react'

import { Button } from '../components/Button'
import { Panel } from '../components/Panel'
import { Pill } from '../components/Pill'
import { ProgressBar } from '../components/ProgressBar'
import { ProgressRing } from '../components/ProgressRing'
import { allLessons, copy, courseStats, faq, jobItems, marketSkills, principles, tracks, trackModules } from '../data'
import { formatDuration } from '../lib/format'
import { completion, useProgress } from '../lib/progress'
import { Link, navigate } from '../lib/router'
import { PageShell } from './PageShell'

const outcomes = [
  { title: 'Build a page from a design', body: 'Semantic HTML, flexbox, grid, responsive layouts and design tokens, without a framework.' },
  { title: 'Write JavaScript and TypeScript', body: 'Functions, async, APIs, types and tests, debugged with evidence rather than guesses.' },
  { title: 'Build real interfaces in React', body: 'Components, state, data fetching, forms, routing and accessibility that holds up.' },
  { title: 'Own the backend', body: 'JSON APIs, SQL schemas, secure sign-in and validation, all running against a real database.' },
  { title: 'Ship and operate it', body: 'Deploy, run CI, read logs, watch performance and use AI tools without trusting them blindly.' },
  { title: 'Get hired', body: 'A portfolio recruiters can skim, applications that get replies and interview practice that works.' },
]

function SectionHead({ title, body }: { title: string; body: string }) {
  return (
    <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="font-display text-[clamp(24px,2.6vw,32px)] leading-[1.1] font-bold tracking-[-0.03em]">{title}</h2>
        <p className="mt-1 max-w-[64ch] text-[15px] leading-[1.5] text-white/80">{body}</p>
      </div>
    </div>
  )
}

export function Home() {
  const { done } = useProgress()
  const hours = Math.round(courseStats.minutes / 60 / 5) * 5
  const lessonIds = allLessons.map((entry) => entry.lesson.id)
  const pct = completion(done, lessonIds)
  const nextUp = allLessons.find((entry) => !done.has(entry.lesson.id))
  const doneMinutes = allLessons.reduce((sum, entry) => sum + (done.has(entry.lesson.id) ? entry.lesson.minutes : 0), 0)
  const jobPct = completion(
    done,
    jobItems.map((item) => item.id),
  )
  const nextJobs = jobItems.filter((item) => !done.has(item.id)).slice(0, 4)

  return (
    <PageShell wide>
      <section className="pt-[clamp(20px,5vh,48px)] pb-6">
        <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <Pill className="gap-1.5 bg-white/16 pr-3 pl-2.5 text-[12.5px] text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.22)]">
              <Sparkles size={14} aria-hidden />
              Free · self-paced · no sign-up
            </Pill>
            <h1 className="mt-4 max-w-[17ch] font-display text-[clamp(36px,5vw,62px)] leading-[1.02] font-bold tracking-[-0.035em] text-balance">{copy.headline}</h1>
            <p className="mt-4 max-w-[58ch] text-[16.5px] leading-[1.55] text-white/88">{copy.subcopy}</p>
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <Button variant="pill" size="lg" onClick={() => navigate('/curriculum')}>
                {copy.cta}
                <ArrowRight aria-hidden />
              </Button>
              <Button variant="glass" size="lg" onClick={() => navigate('/plan')}>
                Build my study plan
              </Button>
            </div>
            <dl className="mt-8 grid max-w-[540px] grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
              {[
                { label: 'Tracks', value: courseStats.tracks },
                { label: 'Modules', value: courseStats.modules },
                { label: 'Hours', value: `~${hours}` },
                { label: 'Projects', value: courseStats.projects },
              ].map((stat) => (
                <div key={stat.label}>
                  <dt className="text-[12px] font-medium tracking-[0.08em] text-white/65 uppercase">{stat.label}</dt>
                  <dd className="text-[22px] leading-tight font-semibold tabular-nums">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <Panel className="on-light">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[15px] font-semibold">Your progress</p>
                <p className="mt-0.5 text-[13px] text-ink-soft">
                  {Math.round(pct * 100)}% of {courseStats.lessons} steps · {Math.round(doneMinutes / 60)} of {hours} hours
                </p>
              </div>
              <ProgressRing value={pct} size={54} stroke={6} label={`${Math.round(pct * 100)}% of the course complete`}>
                <span className="text-[12.5px] font-bold tabular-nums">{Math.round(pct * 100)}%</span>
              </ProgressRing>
            </div>
            <ProgressBar value={pct} label="Course progress" className="mt-3" />
            <div className="mt-4 rounded-[12px] bg-[#f4f8f7] p-3">
              <p className="text-[11.5px] font-semibold tracking-[0.07em] text-ink-soft uppercase">{nextUp ? 'Next up' : 'Course complete'}</p>
              {nextUp ? (
                <>
                  <p className="mt-1 text-[14.5px] font-semibold text-ink">{nextUp.lesson.title}</p>
                  <p className="mt-0.5 text-[13px] text-ink-soft">
                    {nextUp.module.title} · <Clock size={11} className="inline -translate-y-px" aria-hidden /> {formatDuration(nextUp.lesson.minutes)}
                  </p>
                </>
              ) : (
                <p className="mt-1 text-[14.5px] font-semibold text-ink">Every lesson ticked. Now work the job-ready checklist.</p>
              )}
            </div>
            <Button
              variant="primary"
              className="mt-4 w-full"
              onClick={() => navigate(nextUp ? `/module/${nextUp.module.id}` : '/job-ready')}
            >
              {nextUp ? 'Continue where I left off' : 'Start applying'}
              <ArrowRight aria-hidden />
            </Button>
          </Panel>
        </div>
      </section>

      <section className="mt-10">
        <SectionHead title="What you'll be able to do" body="Every claim here maps to a lesson and a project you can show someone." />
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {outcomes.map((item) => (
            <div key={item.title} className="on-light rounded-column bg-card p-4 text-ink shadow-card">
              <span className="grid size-8 place-items-center rounded-chip bg-[#eef6f5] text-teal-700">
                <Check size={16} strokeWidth={2.8} aria-hidden />
              </span>
              <p className="mt-2.5 text-[15px] font-semibold tracking-[-0.01em]">{item.title}</p>
              <p className="mt-1 text-[13.5px] leading-[1.5] text-ink-soft">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <SectionHead title="The path" body="Six tracks in the order the skills build. Each one ends in something you can open in a browser." />
        <div className="grid gap-3 md:grid-cols-2">
          {tracks.map((track) => {
            const mods = trackModules(track.id)
            const ids = mods.flatMap((m) => m.lessons.map((l) => l.id))
            const trackPct = completion(done, ids)
            const mins = mods.reduce((sum, m) => sum + m.lessons.reduce((s, l) => s + l.minutes, 0), 0)
            const Icon = track.icon
            return (
              <Link
                key={track.id}
                href="/curriculum"
                className="on-light block rounded-column bg-card p-4 text-ink shadow-card transition-shadow hover:shadow-card-hover"
              >
                <div className="flex items-start gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-[12px]" style={{ background: `${track.color}1a`, color: track.color }}>
                    <Icon size={19} aria-hidden />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[15px] font-semibold">{track.name}</p>
                    <p className="text-[13px] text-ink-soft">{track.tagline}</p>
                  </div>
                  <ArrowRight size={16} className="mt-1.5 shrink-0 text-ink-faint" aria-hidden />
                </div>
                <p className="mt-3 text-[12.5px] text-ink-soft">
                  {mods.length} modules · {Math.round(mins / 60)} hours
                </p>
                <ProgressBar value={trackPct} color={track.color} label={`${track.name} progress`} className="mt-2" />
              </Link>
            )
          })}
        </div>
      </section>

      <section className="mt-12">
        <SectionHead title="What the market asks for" body="The skills that appear again and again in junior job ads, and the ones that get you through the interview." />
        <Panel className="on-light">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {marketSkills.map((group) => (
              <div key={group.area}>
                <p className="text-[11.5px] font-semibold tracking-[0.08em] text-ink-soft uppercase">{group.area}</p>
                <ul className="mt-2 space-y-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[13.5px] leading-[1.4] text-ink">
                      <Check size={13} className="mt-1 shrink-0 text-teal-700" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Panel>
      </section>

      <section className="mt-12">
        <SectionHead title="How the course works" body="No videos to binge. Read a little, build something, then prove it." />
        <div className="grid gap-3 md:grid-cols-3">
          {principles.map((p, i) => (
            <div key={p.title} className="rounded-column bg-column p-4 shadow-[inset_0_0_0_1px_var(--color-column-edge)]">
              <span className="text-[12px] font-semibold tracking-[0.08em] text-white/60 uppercase">Step {i + 1}</span>
              <p className="mt-1 text-[15px] font-semibold">{p.title}</p>
              <p className="mt-1 text-[13.5px] leading-[1.5] text-white/82">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <SectionHead title="You are job-ready when…" body="The course gets you the skills. This checklist turns them into interviews." />
        <Panel className="on-light">
          <div className="grid gap-6 md:grid-cols-[auto_1fr] md:items-center">
            <div className="flex items-center gap-4">
              <ProgressRing value={jobPct} size={72} stroke={7} label={`${Math.round(jobPct * 100)}% of the job-ready checklist done`}>
                <span className="text-[15px] font-bold tabular-nums">{Math.round(jobPct * 100)}%</span>
              </ProgressRing>
              <div>
                <p className="text-[16px] font-semibold">Job-ready checklist</p>
                <p className="text-[13.5px] text-ink-soft">
                  {jobItems.length} things that separate "finished a course" from "hire this person".
                </p>
              </div>
            </div>
            <ul className="space-y-1.5">
              {nextJobs.map((item) => (
                <li key={item.id} className="flex items-start gap-2 text-[13.5px] leading-[1.4] text-ink">
                  <span aria-hidden className="mt-[7px] size-1.5 shrink-0 rounded-full bg-teal-700" />
                  {item.title}
                </li>
              ))}
              {nextJobs.length === 0 && <li className="text-[13.5px] text-ink-soft">Everything ticked. Go send the applications.</li>}
            </ul>
          </div>
          <Button variant="primary" className="mt-4" onClick={() => navigate('/job-ready')}>
            Open the checklist
            <ArrowRight aria-hidden />
          </Button>
        </Panel>
      </section>

      <section className="mt-12">
        <SectionHead title="Questions people ask" body="Short answers, no sales pitch." />
        <Panel className="on-light">
          <div className="divide-y divide-line">
            {faq.map((item) => (
              <details key={item.q} className="group py-3 first:pt-0 last:pb-0">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-[14.5px] font-semibold text-ink">
                  {item.q}
                  <span aria-hidden className="text-[18px] leading-none text-ink-soft transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-2 max-w-[72ch] text-[13.5px] leading-[1.55] text-ink-soft">{item.a}</p>
              </details>
            ))}
          </div>
        </Panel>
      </section>

      <section className="mt-12 mb-4 rounded-column bg-column p-6 text-center shadow-[inset_0_0_0_1px_var(--color-column-edge)]">
        <p className="mx-auto max-w-[30ch] font-display text-[clamp(22px,2.6vw,30px)] leading-[1.15] font-bold tracking-[-0.03em] text-balance">
          The first lesson takes an hour. Start it today.
        </p>
        <Button variant="pill" size="lg" className="mt-4" onClick={() => navigate('/curriculum')}>
          Start the free course
          <ArrowRight aria-hidden />
        </Button>
      </section>
    </PageShell>
  )
}
