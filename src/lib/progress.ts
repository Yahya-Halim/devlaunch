import { useMemo, useSyncExternalStore } from 'react'

// Tick state for lessons, projects and the job checklist. It lives in this
// browser's localStorage, so there is no account and no backend to run.

const KEY = 'devlaunch:progress:v1'

type Snapshot = { done: string[] }

function read(): Snapshot {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return { done: [] }
    const parsed = JSON.parse(raw) as { done?: unknown }
    if (Array.isArray(parsed.done)) {
      return { done: parsed.done.filter((id): id is string => typeof id === 'string') }
    }
  } catch {
    // Private mode, disabled storage or an old value: start clean.
  }
  return { done: [] }
}

let current = read()
const listeners = new Set<() => void>()

function subscribe(fn: () => void) {
  listeners.add(fn)
  return () => {
    listeners.delete(fn)
  }
}

function write(done: string[]) {
  current = { done }
  try {
    localStorage.setItem(KEY, JSON.stringify(current))
  } catch {
    // Still usable for this visit even if the browser refuses to persist.
  }
  for (const fn of listeners) fn()
}

export function toggleLesson(id: string) {
  write(current.done.includes(id) ? current.done.filter((x) => x !== id) : [...current.done, id])
}

export function setLessonDone(id: string, done: boolean) {
  if (current.done.includes(id) === done) return
  write(done ? [...current.done, id] : current.done.filter((x) => x !== id))
}

export function resetProgress() {
  write([])
}

export function useProgress() {
  const snap = useSyncExternalStore(
    subscribe,
    () => current,
    () => current,
  )
  const done = useMemo(() => new Set(snap.done), [snap])
  return {
    done,
    count: done.size,
    isDone: (id: string) => done.has(id),
    toggle: toggleLesson,
    reset: resetProgress,
  }
}

/** Ticks in `ids` divided by their count, as 0..1. */
export function completion(done: Set<string>, ids: string[]): number {
  if (ids.length === 0) return 0
  let hit = 0
  for (const id of ids) if (done.has(id)) hit += 1
  return hit / ids.length
}
