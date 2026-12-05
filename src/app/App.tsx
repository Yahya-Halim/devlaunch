import { MotionConfig } from 'motion/react'

import { useRoute } from '../lib/router'
import { AppHeader } from './AppHeader'
import { CurriculumPage } from './CurriculumPage'
import { Home } from './Home'
import { JobReadyPage } from './JobReadyPage'
import { ModulePage } from './ModulePage'
import { NotFound } from './NotFound'
import { PlanPage } from './PlanPage'

export function App() {
  const route = useRoute()
  const path = route.path.replace(/\/+$/, '') || '/'

  let page
  if (path === '/') page = <Home />
  else if (path === '/curriculum') page = <CurriculumPage />
  else if (path.startsWith('/module/')) page = <ModulePage id={decodeURIComponent(path.slice('/module/'.length))} />
  else if (path === '/plan') page = <PlanPage />
  else if (path === '/job-ready') page = <JobReadyPage />
  else page = <NotFound />

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-white px-4 py-2 text-teal-900 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        {/* A slow light drifting across the teal, behind everything. */}
        <div aria-hidden className="no-print pointer-events-none fixed inset-0 overflow-hidden">
          <div className="absolute -top-[30%] left-[15%] h-[80vh] w-[70vw] animate-drift rounded-full bg-[radial-gradient(closest-side,rgb(64_196_180/0.16),transparent)]" />
        </div>

        <AppHeader path={path} />
        <main id="main" className="relative z-10 flex flex-1 flex-col">
          {page}
        </main>
      </div>
    </MotionConfig>
  )
}
