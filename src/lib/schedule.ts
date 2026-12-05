import type { Module } from '../data'
import { addDays, type ISODate } from './dates'

// Turns the course into a week-by-week schedule for the hours someone can
// actually give it. Lessons stay whole and in order; a week fills up until the
// next lesson would overflow it.

export type PlannedLesson = { lesson: Module['lessons'][number]; module: Module }

export type PlanWeek = {
  n: number
  start: ISODate
  end: ISODate
  minutes: number
  items: PlannedLesson[]
}

export function buildSchedule(modules: Module[], start: ISODate, hoursPerWeek: number): PlanWeek[] {
  const weeklyMinutes = Math.max(60, Math.round(hoursPerWeek * 60))
  const weeks: PlanWeek[] = []
  let week: PlanWeek = { n: 1, start, end: addDays(start, 6), minutes: 0, items: [] }

  for (const module of modules) {
    for (const lesson of module.lessons) {
      const wouldOverflow = week.items.length > 0 && week.minutes + lesson.minutes > weeklyMinutes
      if (wouldOverflow) {
        weeks.push(week)
        const nextStart = addDays(week.start, 7)
        week = { n: week.n + 1, start: nextStart, end: addDays(nextStart, 6), minutes: 0, items: [] }
      }
      week.items.push({ lesson, module })
      week.minutes += lesson.minutes
    }
  }
  if (week.items.length > 0) weeks.push(week)
  return weeks
}

/** The long date a schedule finishes on (the end of its last week). */
export function finishDate(weeks: PlanWeek[]): ISODate | null {
  return weeks.at(-1)?.end ?? null
}
