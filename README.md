# DevLaunch

A free junior software development course you can finish and take to market.

- Live site: <https://devlaunch-course.netlify.app>
- Source: <https://github.com/Yahya-Halim/devlaunch>

Six tracks, 24 modules and 23 hands-on projects take someone from "what happens
when you open a website" to a portfolio, a job-search process and interview
practice. No account, no paywall, no backend: progress is saved in the browser.

## The course

1. **Foundations** — the web, the terminal, HTML, CSS layout, Git and GitHub.
2. **JavaScript & TypeScript** — language core, the DOM, async and APIs, types,
   tests, and a first shipped app.
3. **Frontend with React** — components, data and forms, routing, accessibility,
   performance and a deployed CRUD capstone.
4. **Backend, data & auth** — JSON APIs, SQL modelling, sessions, authorisation
   and the OWASP risks, ending in a full-stack capstone with accounts.
5. **Ship & operate** — deploy, CI, logs, Web Vitals, and using AI coding tools
   responsibly.
6. **Get hired** — portfolio, resume, applications, interviews and the first
   90 days.

Every lesson links to a free public resource (MDN, web.dev, react.dev,
javascript.info, freeCodeCamp, CS50, SQLBolt, NeetCode and similar).

## Screens

- `/` — what the course is, what you will be able to do, the tracks, the skills
  the market asks for, the job-ready checklist and FAQs.
- `/curriculum` — all six tracks with per-module and per-track progress.
- `/module/<id>` — outcomes, lessons, free resources and projects, with ticks
  saved locally.
- `/plan` — pick a start date and hours per week; the whole course is laid out
  week by week, printable, and shares the same progress.
- `/job-ready` — an 18-item checklist across proof of work, applications and
  interview readiness, plus what interviewers check and the roles this opens.

## Run it

### Desktop shortcut

The **DevLaunch - Free Junior Dev Course** shortcut on your Desktop starts
`scripts/serve-local.mjs`, which serves the built site at
<http://127.0.0.1:5182> and opens your browser. A minimised console window shows
the address: keep it open while you study and close it to stop the site. Progress
is stored in that browser, so use the same browser each time.

The shortcut serves the build, so rebuild after editing the course:

```sh
bun run build
```

If the project folder moves, recreate the shortcut:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/make-shortcut.ps1
```

### Development server

```sh
bun install
bun run dev        # http://localhost:5182 (Vite + the Worker in workerd)
bun run build      # dist/client (assets) + dist/devlaunch/index.js (Worker)
bun run typecheck
```

`node scripts/make-icon.mjs` regenerates `public/devlaunch.ico`, the shortcut and
favicon artwork.

## Edit it

- `src/data.ts` is the course. Tracks, modules, lessons, free-resource links,
  the job checklist, market skills and all copy live there. Lesson and checklist
  ids are generated at load (`module:number`, `job:group:number`), so editing
  text keeps existing ticks.
- `src/lib/progress.ts` is the localStorage store (`devlaunch:progress:v1`).
  Swap its `read`/`write` for API calls to add accounts.
- `src/lib/schedule.ts` turns the course into weeks for a given start date and
  hours per week.
- `src/app/` holds the screens: `Home`, `CurriculumPage`, `ModulePage`,
  `PlanPage`, `JobReadyPage`, plus `App` and `AppHeader`.
- `src/components/` is the design system: `Button`, `Panel`, `PageHeader`,
  `Field` (`Field`, `Input`, `Segmented`), `Pill`, `ProgressRing`,
  `ProgressBar`, `StatTile`, `EmptyState`, `LessonRow`, `CheckRow`, `Toast`,
  `Logo`.
- `src/styles.css` holds the teal page, card surfaces, radii, shadows and
  motion tokens. There are no photos; imagery is lucide icons and CSS.

## Deploy to Netlify

`netlify.toml` builds with `npm run build` and publishes `dist/client`, and
redirects every route to `index.html` (the app is client-side). To ship a new
version from this folder:

```sh
bun run build
netlify deploy --prod --dir=dist/client
```

## Deploy with Freebuff Sites

`deploy.json` points at the build output. After `bun run build`, deploy it with
the `sites_deploy` tool (or the Sites API) from this directory.
