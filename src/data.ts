import { Briefcase, Code, Compass, Layers, Rocket, Server, type LucideIcon } from 'lucide-react'

// The whole course lives in this file: tracks, modules, lessons, free
// resources, the job-readiness checklist and the copy on the home page.
// Lessons are given stable ids once at load (module:number), so ticking a
// lesson in one browser stays ticked in every view.

export const copy = {
  brand: 'DevLaunch',
  headline: 'From zero to your first developer job.',
  subcopy:
    'A complete, free junior software development course: 24 modules, about 230 hours of focused work, 23 hands-on projects, and the job-search playbook that gets replies.',
  cta: 'Start the free course',
  ctaSecondary: 'See the 24-week plan',
}

export type Track = {
  id: string
  name: string
  tagline: string
  /** Accent colour for dots, labels and track rails. */
  color: string
  icon: LucideIcon
}

export const tracks: Track[] = [
  { id: 'foundations', name: 'Foundations', tagline: 'The web, HTML, CSS and Git', color: '#0891b2', icon: Compass },
  { id: 'javascript', name: 'JavaScript & TypeScript', tagline: 'The language everything else runs on', color: '#d97706', icon: Code },
  { id: 'frontend', name: 'Frontend with React', tagline: 'Interfaces people can actually use', color: '#7c3aed', icon: Layers },
  { id: 'backend', name: 'Backend, data & auth', tagline: 'Servers, SQL and keeping accounts safe', color: '#16a34a', icon: Server },
  { id: 'ship', name: 'Ship & operate', tagline: 'Deploy, monitor and work with AI tools', color: '#2563eb', icon: Rocket },
  { id: 'hired', name: 'Get hired', tagline: 'Portfolio, applications and interviews', color: '#db2777', icon: Briefcase },
]

export type Lesson = {
  id: string
  title: string
  minutes: number
  /** A free resource that teaches this well. */
  href?: string
  /** A portfolio piece rather than a reading/video block. */
  project?: boolean
}

export type Module = {
  id: string
  track: string
  title: string
  summary: string
  outcomes: string[]
  lessons: Lesson[]
}

type RawLesson = Omit<Lesson, 'id'>
type RawModule = Omit<Module, 'lessons'> & { lessons: RawLesson[] }

const rawModules: RawModule[] = [
  // ── Foundations ────────────────────────────────────────────────────────────
  {
    id: 'setup',
    track: 'foundations',
    title: 'Set up like a developer',
    summary: 'Install the tools professionals use, understand what happens when you open a URL, and get a page live on the internet in your first week.',
    outcomes: [
      'Explain DNS, HTTP and rendering in your own words',
      'Move around a terminal without copying commands you do not understand',
      'Publish a page anyone in the world can open',
    ],
    lessons: [
      { title: 'What happens when you open a website', minutes: 60, href: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works' },
      { title: 'Install VS Code, Git and Bun', minutes: 45, href: 'https://code.visualstudio.com/docs/setup/setup-overview' },
      { title: 'The terminal: paths, files and pipes', minutes: 90, href: 'https://missing.csail.mit.edu/' },
      { title: 'Your first HTML page, opened locally', minutes: 60, href: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website' },
      { title: 'Browser DevTools: elements, console, network', minutes: 75, href: 'https://developer.chrome.com/docs/devtools/overview' },
      { title: 'Read documentation and ask questions that get answers', minutes: 45, href: 'https://developer.mozilla.org/en-US/docs/MDN/Community/Issues' },
      { title: 'Ship your first page to the internet', minutes: 240, project: true, href: 'https://pages.cloudflare.com/' },
    ],
  },
  {
    id: 'html',
    track: 'foundations',
    title: 'HTML that holds up',
    summary: 'Write markup that a screen reader, a search engine, a form and the next developer can all understand.',
    outcomes: [
      'Structure a page with landmarks and a sane heading order',
      'Build forms with labels, hints and validation',
      'Understand why semantics matter more than divs',
    ],
    lessons: [
      { title: 'Document structure and semantic elements', minutes: 60, href: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content' },
      { title: 'Links, images and alternative text', minutes: 45, href: 'https://web.dev/learn/accessibility/images' },
      { title: 'Forms: labels, inputs and hints', minutes: 75, href: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms' },
      { title: 'Landmarks, headings and keyboard order', minutes: 60, href: 'https://web.dev/learn/accessibility/structure' },
      { title: 'Tables, lists and when to use each', minutes: 45 },
      { title: 'Validate your markup and fix what it finds', minutes: 30, href: 'https://validator.w3.org/' },
      { title: 'Rebuild a real page as a semantic document', minutes: 150, project: true },
    ],
  },
  {
    id: 'css',
    track: 'foundations',
    title: 'CSS, layout and responsive design',
    summary: 'Turn a design into a page that works from a 320px phone to a wide monitor, without pixel-pushing hacks.',
    outcomes: [
      'Lay out pages with flexbox and grid on purpose',
      'Build layouts that adapt instead of breaking',
      'Use tokens so a design stays consistent',
    ],
    lessons: [
      { title: 'The box model, units and the cascade', minutes: 75, href: 'https://web.dev/learn/css/box-model' },
      { title: 'Flexbox, properly', minutes: 90, href: 'https://web.dev/learn/css/flexbox' },
      { title: 'Grid for page and card layouts', minutes: 90, href: 'https://web.dev/learn/css/grid' },
      { title: 'Responsive design and container queries', minutes: 75, href: 'https://web.dev/learn/design' },
      { title: 'Design tokens, type scales and spacing', minutes: 60 },
      { title: 'Transitions, motion and prefers-reduced-motion', minutes: 45 },
      { title: 'Debugging layout with DevTools', minutes: 45 },
      { title: 'Build a responsive landing page from a design', minutes: 240, project: true, href: 'https://www.frontendmentor.io/challenges' },
    ],
  },
  {
    id: 'git',
    track: 'foundations',
    title: 'Git, GitHub and working with others',
    summary: 'Version control is the difference between a hobbyist and a teammate. Learn the five commands you will use every day, then branch and open a pull request.',
    outcomes: [
      'Write commits a reviewer can follow',
      'Resolve a merge conflict without losing work',
      'Open a pull request that gets merged',
    ],
    lessons: [
      { title: 'Commits that tell a story', minutes: 60, href: 'https://git-scm.com/book/en/v2' },
      { title: 'Branches, merges and pull requests', minutes: 75, href: 'https://skills.github.com/' },
      { title: 'Merge conflicts without panic', minutes: 45 },
      { title: 'Undo almost anything', minutes: 60, href: 'https://ohshitgit.com/' },
      { title: '.gitignore, secrets and a clean history', minutes: 30 },
      { title: 'READMEs and issues that help your future self', minutes: 45 },
      { title: 'Contribute a real pull request to an open-source repo', minutes: 120, project: true, href: 'https://github.com/firstcontributions/first-contributions' },
    ],
  },

  // ── JavaScript & TypeScript ───────────────────────────────────────────────
  {
    id: 'js-core',
    track: 'javascript',
    title: "JavaScript you'll use every day",
    summary: 'The language under every framework. Values, functions, arrays, objects, closures and modules, practised rather than memorised.',
    outcomes: [
      'Read and write functions, arrays and objects fluently',
      'Explain scope, closures and why a value changed',
      'Break a problem into small, testable pieces',
    ],
    lessons: [
      { title: 'Values, types and operators', minutes: 60, href: 'https://javascript.info/types' },
      { title: 'Functions, scope and closures', minutes: 90, href: 'https://javascript.info/closure' },
      { title: 'Arrays and objects: the toolkit', minutes: 90, href: 'https://javascript.info/array-methods' },
      { title: 'Destructuring, spread and optional chaining', minutes: 60, href: 'https://javascript.info/destructuring-assignment' },
      { title: 'Control flow, loops and early returns', minutes: 60 },
      { title: 'Modules: import and export', minutes: 45, href: 'https://javascript.info/modules-intro' },
      { title: 'Errors, null and defensive code', minutes: 60, href: 'https://javascript.info/error-handling' },
      { title: 'Debugging JavaScript in the console', minutes: 60 },
      { title: 'Work through 40 small exercises', minutes: 180, project: true, href: 'https://exercism.org/tracks/javascript' },
    ],
  },
  {
    id: 'dom',
    track: 'javascript',
    title: 'The DOM, events and the browser',
    summary: 'Make a page react to a person. Select nodes, handle events, save state and keep the result accessible without any framework.',
    outcomes: [
      'Build an interactive page in plain JavaScript',
      'Use event delegation and explain bubbling',
      'Persist state in the browser safely',
    ],
    lessons: [
      { title: 'Selecting and changing nodes', minutes: 60, href: 'https://javascript.info/dom-nodes' },
      { title: 'Events, bubbling and delegation', minutes: 75, href: 'https://javascript.info/events' },
      { title: 'Forms and validation in the browser', minutes: 60 },
      { title: 'localStorage and client state', minutes: 45 },
      { title: 'Rendering lists without a framework', minutes: 60 },
      { title: 'Accessible dynamic UI: focus, announcements, keyboard', minutes: 60 },
      { title: 'Build a to-do app in plain JavaScript', minutes: 180, project: true },
    ],
  },
  {
    id: 'async',
    track: 'javascript',
    title: 'Async JavaScript and APIs',
    summary: 'Fetch data, handle the three states every request has, and never leak an API key into a browser bundle.',
    outcomes: [
      'Use promises and async/await without guessing',
      'Design loading, error and empty states',
      'Call a public API and explain rate limits and keys',
    ],
    lessons: [
      { title: 'Promises and async/await', minutes: 75, href: 'https://javascript.info/async' },
      { title: 'fetch, JSON and the network tab', minutes: 75, href: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch' },
      { title: 'Loading, error and empty states', minutes: 45 },
      { title: 'Cancelling requests and avoiding stale data', minutes: 45, href: 'https://developer.mozilla.org/en-US/docs/Web/API/AbortController' },
      { title: 'Working with public APIs: keys, limits, CORS', minutes: 60, href: 'https://github.com/public-apis/public-apis' },
      { title: 'Environment variables and keeping secrets out of the browser', minutes: 45 },
      { title: 'Build a dashboard on a public API', minutes: 210, project: true },
    ],
  },
  {
    id: 'ts-test',
    track: 'javascript',
    title: 'TypeScript and testing',
    summary: 'Types catch the mistakes you would otherwise ship at 5pm on a Friday. Tests prove a change did not break the last one.',
    outcomes: [
      'Add strict TypeScript to a JavaScript project',
      'Model data with unions instead of booleans',
      'Write unit tests that survive a refactor',
    ],
    lessons: [
      { title: 'Why types are worth the effort', minutes: 45, href: 'https://www.typescriptlang.org/why-create-typescript' },
      { title: 'Types, interfaces and unions', minutes: 90, href: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html' },
      { title: 'Narrowing and strict mode', minutes: 75, href: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html' },
      { title: 'Generics without the headache', minutes: 60, href: 'https://www.typescriptlang.org/docs/handbook/2/generics.html' },
      { title: 'Unit tests with Vitest', minutes: 75, href: 'https://vitest.dev/guide/' },
      { title: 'Testing behaviour, not implementation', minutes: 60, href: 'https://testing-library.com/docs/queries/about/' },
      { title: 'Test-first for one small feature', minutes: 60 },
      { title: 'Add types and tests to your to-do app', minutes: 150, project: true },
    ],
  },
  {
    id: 'js-project',
    track: 'javascript',
    title: 'Project: a real JavaScript app',
    summary: 'Scope something finishable, build it in slices, write the README and publish it. Your first portfolio piece.',
    outcomes: [
      'Cut a feature list down to something shippable',
      'Work in small commits with a working app at every step',
      'Present a project in a README and a short demo',
    ],
    lessons: [
      { title: 'Choose a scope you can finish in two weeks', minutes: 45 },
      { title: 'Build it in slices, committing as you go', minutes: 180 },
      { title: 'Write the README: problem, stack, setup, screenshots', minutes: 90 },
      { title: 'Publish and present it to someone who is not a developer', minutes: 240, project: true },
    ],
  },

  // ── Frontend with React ───────────────────────────────────────────────────
  {
    id: 'react-core',
    track: 'frontend',
    title: 'React from the ground up',
    summary: 'Components, props, state and rendering. Learn the mental model before the ecosystem.',
    outcomes: [
      'Split a screen into components that make sense',
      'Explain why a component re-rendered',
      'Build a small app without a tutorial holding your hand',
    ],
    lessons: [
      { title: 'Components and JSX', minutes: 60, href: 'https://react.dev/learn/describing-the-ui' },
      { title: 'Props and composing UI', minutes: 60, href: 'https://react.dev/learn/passing-props-to-a-component' },
      { title: 'State and re-rendering', minutes: 75, href: 'https://react.dev/learn/state-a-components-memory' },
      { title: 'Lists, keys and conditional rendering', minutes: 60, href: 'https://react.dev/learn/rendering-lists' },
      { title: 'Events and forms', minutes: 60, href: 'https://react.dev/learn/reacting-to-input-with-state' },
      { title: 'Thinking in components: split a real screen', minutes: 60 },
      { title: 'The React DevTools', minutes: 30 },
      { title: 'Build a small React app from scratch', minutes: 180, project: true, href: 'https://react.dev/learn/tutorial-tic-tac-toe' },
    ],
  },
  {
    id: 'react-data',
    track: 'frontend',
    title: 'Data, forms and state that scales',
    summary: 'Effects, fetching, hooks and forms: the parts of React that separate a demo from an app.',
    outcomes: [
      'Fetch data with proper loading and error handling',
      'Extract a custom hook when logic repeats',
      'Validate a form and keep it usable',
    ],
    lessons: [
      { title: 'Effects and data fetching', minutes: 75, href: 'https://react.dev/learn/synchronizing-with-effects' },
      { title: 'Loading, error and retry patterns', minutes: 60 },
      { title: 'Lifting state and custom hooks', minutes: 90, href: 'https://react.dev/learn/reusing-logic-with-custom-hooks' },
      { title: 'Context without over-engineering', minutes: 60, href: 'https://react.dev/learn/passing-data-deeply-with-context' },
      { title: 'Controlled forms and validation', minutes: 75, href: 'https://react.dev/reference/react-dom/components/form' },
      { title: 'Server state: caching and refetching', minutes: 60 },
      { title: 'Error boundaries', minutes: 45, href: 'https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary' },
      { title: 'A CRUD app with optimistic updates', minutes: 210, project: true },
    ],
  },
  {
    id: 'react-ux',
    track: 'frontend',
    title: 'Routing, UX and accessibility',
    summary: 'Deep links, focus management, empty states and performance. This is the difference between "works" and "feels professional".',
    outcomes: [
      'Add routing with real URLs and a proper 404',
      'Ship a screen a keyboard user can finish',
      'Spend performance effort where it is noticed',
    ],
    lessons: [
      { title: 'Routing with React Router', minutes: 60, href: 'https://reactrouter.com/start/declarative/installation' },
      { title: 'Deep links, 404s and scroll restoration', minutes: 45 },
      { title: 'Accessibility in React', minutes: 75, href: 'https://web.dev/learn/accessibility' },
      { title: 'Empty, loading and error states', minutes: 45 },
      { title: 'Toasts, dialogs and trapping focus', minutes: 60 },
      { title: 'Performance basics: keys, memo, bundle size', minutes: 60, href: 'https://web.dev/learn/performance' },
      { title: 'Polish one screen to a professional standard', minutes: 150, project: true },
    ],
  },
  {
    id: 'react-project',
    track: 'frontend',
    title: 'Project: a full CRUD frontend',
    summary: 'Plan the data and the screens, build and test it, deploy it and write the case study that makes an interviewer care.',
    outcomes: [
      'Plan screens and data before typing',
      'Ship a tested, deployed frontend',
      'Explain trade-offs you made and what you would change',
    ],
    lessons: [
      { title: 'Plan the data and the screens on paper', minutes: 60 },
      { title: 'Build the app and test the important paths', minutes: 240 },
      { title: 'Deploy it and write the case study', minutes: 90 },
      { title: 'Frontend capstone: finish, polish, publish', minutes: 300, project: true },
    ],
  },

  // ── Backend, data & auth ──────────────────────────────────────────────────
  {
    id: 'node',
    track: 'backend',
    title: 'Servers, HTTP and REST',
    summary: 'What actually happens on the other side of a fetch. Routes, middleware, validation and an error contract you can stand behind.',
    outcomes: [
      'Build and document a JSON API',
      'Validate input before it reaches your data',
      'Return the right status code every time',
    ],
    lessons: [
      { title: 'How a server handles a request', minutes: 60, href: 'https://nodejs.org/en/learn/getting-started/introduction-to-nodejs' },
      { title: 'Routing and middleware with Hono or Express', minutes: 90, href: 'https://hono.dev/docs/' },
      { title: 'REST that makes sense', minutes: 75, href: 'https://developer.mozilla.org/en-US/docs/Glossary/REST' },
      { title: 'Validation at the edge of your system', minutes: 60 },
      { title: 'Status codes, errors and JSON contracts', minutes: 60 },
      { title: 'Environment variables and config', minutes: 45 },
      { title: 'Logging so you can debug later', minutes: 45 },
      { title: 'Build and document a JSON API', minutes: 210, project: true },
    ],
  },
  {
    id: 'sql',
    track: 'backend',
    title: 'SQL and data modelling',
    summary: 'Data outlives code. Learn to model it, query it and change it without breaking production.',
    outcomes: [
      'Write SELECTs with joins and aggregates',
      'Design tables with the right keys and indexes',
      'Ship a schema change as a migration',
    ],
    lessons: [
      { title: 'Tables, rows and keys', minutes: 60, href: 'https://sqlbolt.com/' },
      { title: 'SELECT, WHERE, ORDER BY, LIMIT', minutes: 75, href: 'https://sqlbolt.com/lesson/select_queries_introduction' },
      { title: 'Joins and relationships', minutes: 90, href: 'https://sqlbolt.com/lesson/select_queries_with_joins' },
      { title: 'Aggregates and reports', minutes: 60 },
      { title: 'Schema design and indexes', minutes: 75, href: 'https://www.postgresql.org/docs/current/ddl.html' },
      { title: 'Migrations and safe schema changes', minutes: 60 },
      { title: 'Using SQL from your server', minutes: 75 },
      { title: 'Model a real product in SQL', minutes: 180, project: true },
    ],
  },
  {
    id: 'auth',
    track: 'backend',
    title: 'Accounts, auth and security',
    summary: 'Sign-in, sessions and the mistakes that get companies breached. Build it once, properly, and talk about it in interviews.',
    outcomes: [
      'Implement sign-in without rolling your own crypto',
      'Enforce ownership and roles on every request',
      'Name and prevent the OWASP top risks',
    ],
    lessons: [
      { title: 'Sessions, cookies and tokens', minutes: 75, href: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies' },
      { title: 'Add sign-in to your app', minutes: 90 },
      { title: 'Authorisation: roles and ownership', minutes: 75 },
      { title: 'Hashing, secrets and rate limits', minutes: 60 },
      { title: 'XSS, CSRF and SQL injection', minutes: 90, href: 'https://owasp.org/www-project-top-ten/' },
      { title: 'Input validation and file uploads', minutes: 60 },
      { title: 'Privacy: what you must never log', minutes: 30 },
      { title: 'Lock down your API', minutes: 180, project: true },
    ],
  },
  {
    id: 'api-project',
    track: 'backend',
    title: 'Project: a full-stack app',
    summary: 'The piece that gets you hired: accounts, a database, a deployed frontend and tests that cover the whole flow.',
    outcomes: [
      'Design an API and schema before building',
      'Connect a React frontend to your own backend',
      'Test sign-in, permissions and the happy path end to end',
    ],
    lessons: [
      { title: 'Design the API and schema', minutes: 75 },
      { title: 'Build the backend', minutes: 240 },
      { title: 'Build the frontend against it', minutes: 240 },
      { title: 'Test the whole flow, including signed-out users', minutes: 90 },
      { title: 'Full-stack capstone: accounts plus data', minutes: 300, project: true },
    ],
  },

  // ── Ship & operate ────────────────────────────────────────────────────────
  {
    id: 'deploy',
    track: 'ship',
    title: 'Deploy and CI',
    summary: 'A project nobody can open does not count. Get it online, keep secrets out of the repo, and let CI run your tests.',
    outcomes: [
      'Deploy a frontend and an API with environment variables',
      'Run tests automatically on every push',
      'Roll back a bad deploy',
    ],
    lessons: [
      { title: 'Build for production', minutes: 60 },
      { title: 'Deploy a Worker or Node app', minutes: 90, href: 'https://developers.cloudflare.com/workers/get-started/guide/' },
      { title: 'Domains, env vars and secrets in production', minutes: 60 },
      { title: 'GitHub Actions: test on every push', minutes: 75, href: 'https://docs.github.com/en/actions' },
      { title: 'Preview environments and rollbacks', minutes: 45 },
      { title: 'Ship the capstone with CI', minutes: 150, project: true },
    ],
  },
  {
    id: 'ops',
    track: 'ship',
    title: 'Logs, errors and performance',
    summary: 'Production is where your assumptions meet real users. Learn to see what is happening and fix it before it is reported.',
    outcomes: [
      'Read logs to find the real cause',
      'Catch errors before a user emails you',
      'Measure and improve the numbers that matter',
    ],
    lessons: [
      { title: 'Logs that answer questions', minutes: 60 },
      { title: 'Catch errors before users report them', minutes: 60 },
      { title: 'Web Vitals and bundle size', minutes: 75, href: 'https://web.dev/articles/vitals' },
      { title: 'Caching and CDNs', minutes: 60 },
      { title: 'Backups, migrations and safe releases', minutes: 60 },
      { title: 'Add monitoring and a performance budget', minutes: 120, project: true },
    ],
  },
  {
    id: 'ai',
    track: 'ship',
    title: 'AI-assisted development, done right',
    summary: 'Every team now expects you to use AI tools well. The skill is not prompting; it is verifying and explaining what comes back.',
    outcomes: [
      'Use AI for scaffolding, tests and explanations',
      'Review generated code for security and correctness',
      'Keep secrets, licences and data out of prompts',
    ],
    lessons: [
      { title: 'What AI coding tools are good and bad at', minutes: 45 },
      { title: 'Prompting for code you can verify', minutes: 60 },
      { title: 'Reviewing AI output like a senior', minutes: 60 },
      { title: 'Secrets, licences and customer data', minutes: 45 },
      { title: 'Using AI to learn faster, not to skip learning', minutes: 45 },
      { title: 'Ship a feature with AI, then explain every line', minutes: 120, project: true },
    ],
  },

  // ── Get hired ─────────────────────────────────────────────────────────────
  {
    id: 'portfolio',
    track: 'hired',
    title: 'A portfolio that gets replies',
    summary: 'Three projects that prove different things, READMEs a busy reviewer can skim, and a 30-second pitch you can say out loud.',
    outcomes: [
      'Choose projects that answer hiring questions',
      'Write a README and case study that survive a skim',
      'Pitch your work in half a minute',
    ],
    lessons: [
      { title: 'Pick three projects that prove different things', minutes: 45 },
      { title: 'READMEs and case studies that get read', minutes: 75 },
      { title: 'A portfolio site in a weekend', minutes: 90 },
      { title: 'GitHub as a hiring signal', minutes: 60 },
      { title: 'Screenshots, demos and the 30-second pitch', minutes: 60 },
      { title: 'Publish your portfolio and get feedback', minutes: 180, project: true },
    ],
  },
  {
    id: 'applications',
    track: 'hired',
    title: 'Resume, LinkedIn and applications',
    summary: 'How junior hiring works from the other side of the inbox, and a two-week sprint that produces real conversations.',
    outcomes: [
      'Write a one-page resume that survives the skim',
      'Be findable and credible on LinkedIn',
      'Apply in volume without spamming',
    ],
    lessons: [
      { title: 'A one-page resume that passes the skim', minutes: 75 },
      { title: 'LinkedIn and being findable', minutes: 60 },
      { title: 'Find roles that actually hire juniors', minutes: 45 },
      { title: 'Apply well: 20 quality applications', minutes: 90 },
      { title: 'Referrals, communities and meetups', minutes: 60 },
      { title: 'Tracking, follow-ups and handling rejection', minutes: 45 },
      { title: 'Run a two-week application sprint', minutes: 240, project: true },
    ],
  },
  {
    id: 'interviews',
    track: 'hired',
    title: 'Interviews: code, take-homes, behaviour',
    summary: 'What junior interviews really test, how to think out loud, and how to leave an interviewer confident you are easy to work with.',
    outcomes: [
      'Solve common junior coding questions with a clear method',
      'Complete a take-home without over-building it',
      'Tell eight strong stories with the STAR structure',
    ],
    lessons: [
      { title: 'What junior interviews actually test', minutes: 45 },
      { title: 'Explain your project in three minutes', minutes: 60 },
      { title: 'Arrays, strings and hash maps', minutes: 120, href: 'https://neetcode.io/roadmap' },
      { title: 'Recursion, sorting and Big-O basics', minutes: 90 },
      { title: 'The take-home, end to end', minutes: 90 },
      { title: 'Behavioural interviews with STAR', minutes: 75, href: 'https://www.techinterviewhandbook.org/behavioral-interview/' },
      { title: 'Questions to ask and salary basics', minutes: 60 },
      { title: 'Two mock interviews and one honest review', minutes: 180, project: true },
    ],
  },
  {
    id: 'first-90',
    track: 'hired',
    title: 'Your first 90 days',
    summary: 'Getting the offer is the start. These habits decide whether you pass probation and get the second job easily.',
    outcomes: [
      'Get productive in an unfamiliar codebase quickly',
      'Ask for help without burning a teammate’s afternoon',
      'Give and take code review well',
    ],
    lessons: [
      { title: 'Onboarding: setup, docs and your first ticket', minutes: 45 },
      { title: 'Asking questions that save everyone time', minutes: 45 },
      { title: 'Code review etiquette', minutes: 45 },
      { title: 'Ship small, ship often, write it down', minutes: 45 },
    ],
  },
]

export const modules: Module[] = rawModules.map((m) => ({
  ...m,
  lessons: m.lessons.map((lesson, i) => ({ ...lesson, id: `${m.id}:${i + 1}` })),
}))

export function getModule(id: string): Module | undefined {
  return modules.find((m) => m.id === id)
}

export function trackOf(module: Module): Track {
  return tracks.find((t) => t.id === module.track) ?? tracks[0]!
}

export function moduleMinutes(m: Module): number {
  return m.lessons.reduce((sum, l) => sum + l.minutes, 0)
}

export function trackModules(trackId: string): Module[] {
  return modules.filter((m) => m.track === trackId)
}

export type FlatLesson = { lesson: Lesson; module: Module }

export const allLessons: FlatLesson[] = modules.flatMap((module) => module.lessons.map((lesson) => ({ lesson, module })))

export const courseStats = {
  modules: modules.length,
  tracks: tracks.length,
  lessons: allLessons.length,
  projects: allLessons.filter((l) => l.lesson.project).length,
  minutes: allLessons.reduce((sum, l) => sum + l.lesson.minutes, 0),
}

// ── Job readiness ───────────────────────────────────────────────────────────

export type ChecklistItem = { id: string; title: string; detail?: string }
export type ChecklistGroup = { id: string; title: string; intro: string; items: ChecklistItem[] }

const rawChecklist: Array<Omit<ChecklistGroup, 'items'> & { items: Array<Omit<ChecklistItem, 'id'>> }> = [
  {
    id: 'proof',
    title: 'Proof of work',
    intro: 'Hiring managers look for evidence they can open in a browser, not claims.',
    items: [
      { title: 'Three deployed projects, each with a live URL', detail: 'At least one full-stack with accounts and a database.' },
      { title: 'Every project has a public repo and a README', detail: 'Problem, stack, how to run it, screenshots, what you would improve.' },
      { title: 'One written case study with real trade-offs', detail: 'Why this database, why this state model, what broke and how you fixed it.' },
      { title: 'A personal portfolio site with a contact link', detail: 'Three projects, your name, one sentence about what you want to do.' },
      { title: 'A GitHub profile with pinned repos', detail: 'No secrets, no commented-out junk, no abandoned tutorial code on top.' },
      { title: 'Tests on the project you talk about most', detail: 'Even five meaningful tests are a strong junior signal.' },
    ],
  },
  {
    id: 'applications',
    title: 'Resume and applications',
    intro: 'A junior search is a numbers game played with care: many applications, each one specific.',
    items: [
      { title: 'A one-page resume with links that work', detail: 'Projects above education; no skill you cannot defend.' },
      { title: 'LinkedIn headline, projects and open-to-work set', detail: 'Recruiters search for the stack, so name it plainly.' },
      { title: 'Twenty targeted applications sent', detail: 'Tailored first line, relevant project, correct role title.' },
      { title: 'A tracker for applications and follow-ups', detail: 'Date, company, contact, stage, next action.' },
      { title: 'One referral conversation or community event a week', detail: 'Most junior offers come through a person, not a portal.' },
      { title: 'A short answer to "tell me about yourself"', detail: 'Sixty seconds: what you build, what you are learning, what you want.' },
    ],
  },
  {
    id: 'interviews',
    title: 'Interview readiness',
    intro: 'You do not need to be the best coder in the room. You need to be clear, calm and easy to teach.',
    items: [
      { title: 'Explain your best project in three minutes', detail: 'Record yourself; watch it back once.' },
      { title: 'Forty easy coding problems solved with a method', detail: 'Arrays, strings, hash maps. Say the approach before typing.' },
      { title: 'One timed take-home finished end to end', detail: 'Readme, tests, deploy, and a note on what you left out.' },
      { title: 'Two mock interviews completed', detail: 'A peer, a community mock, or a recorded self-review.' },
      { title: 'Eight STAR stories written down', detail: 'Conflict, failure, learning fast, helping someone, shipping under pressure.' },
      { title: 'Three questions ready for every interviewer', detail: 'About the team, the code review culture and what success looks like.' },
    ],
  },
]

export const jobChecklist: ChecklistGroup[] = rawChecklist.map((g) => ({
  ...g,
  items: g.items.map((item, i) => ({ ...item, id: `job:${g.id}:${i + 1}` })),
}))

export const jobItems = jobChecklist.flatMap((g) => g.items)

export const roles = [
  { title: 'Junior Frontend Developer', fit: 'React, TypeScript, CSS and accessibility. The most common first job.' },
  { title: 'Junior Full-stack Developer', fit: 'The capstone project is the interview: React plus your own API and database.' },
  { title: 'Junior Web Developer', fit: 'Agencies and small teams that need someone who can build and ship a whole page.' },
  { title: 'QA / Automation Engineer', fit: 'Testing and debugging skills transfer directly; a common side door into product teams.' },
  { title: 'Application Support Engineer', fit: 'Logs, SQL and debugging real incidents, with a path into engineering.' },
]

export const marketSkills = [
  { area: 'Frontend', items: ['React', 'TypeScript', 'Modern CSS and Tailwind', 'Accessibility', 'Testing Library'] },
  { area: 'Backend', items: ['Node or Bun', 'REST API design', 'SQL and schemas', 'Auth and sessions', 'Input validation'] },
  { area: 'Platform', items: ['Git and GitHub', 'CI with Actions', 'Deploying and env vars', 'Logs and monitoring', 'Web performance'] },
  { area: 'How you work', items: ['Clear writing', 'Code review', 'Debugging method', 'Good questions', 'AI tools used responsibly'] },
]

export const screening = [
  'Can you take a small feature from ticket to deployed, on your own?',
  'Can you read an unfamiliar codebase and ask one precise question?',
  'Do your commits, PRs and READMEs explain themselves?',
  'Do you debug with evidence instead of guessing?',
  'Do you handle the empty, loading and error states?',
  'Would a teammate enjoy pairing with you for an hour?',
]

export const faq = [
  {
    q: 'Is it really free?',
    a: 'Yes. Every lesson links to a free, public resource (MDN, web.dev, react.dev, freeCodeCamp, CS50, NeetCode and similar), and everything else in this app is yours to use. There is no account, no paywall and no certificate to buy.',
  },
  {
    q: 'Do I need a degree or previous experience?',
    a: 'No. The course starts at "what happens when you open a website" and assumes only a browser and a terminal. Employers hiring juniors care about deployed projects, clear communication and evidence you can learn.',
  },
  {
    q: 'How long does it take?',
    a: 'About 250 hours of structured lessons and projects. At 10 hours a week that is roughly six months; at 20 hours a week, about three. The plan page builds a week-by-week schedule around your hours and start date.',
  },
  {
    q: 'What computer do I need?',
    a: 'Any laptop from the last several years that runs a current browser and a terminal. All the tools in the course are free and cross-platform.',
  },
  {
    q: 'Will this guarantee a job?',
    a: 'No course can. What it does is remove the guesswork: a sequence that covers what junior roles interview for, projects that prove it, and a job-search process you can run every week. Your results depend on how many quality applications you send and how you respond to feedback.',
  },
]

export const principles = [
  {
    title: 'Build more than you watch',
    body: 'Every module ends in something you can open. Videos are a starting point, not the work.',
  },
  {
    title: 'Understand before you copy',
    body: 'You should be able to explain every line in your own project, including the AI-assisted ones.',
  },
  {
    title: 'Finish and ship',
    body: 'A finished small project beats three ambitious half-built ones, both for learning and for hiring.',
  },
]

