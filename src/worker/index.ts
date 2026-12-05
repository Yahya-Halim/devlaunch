import { Hono } from 'hono'

// The Worker in front of the static app. Progress lives in the browser
// (localStorage), so the only API route is a health check; add routes here
// when you move progress to a database or add accounts. Unknown /api paths are
// a JSON 404; everything else falls through to the built assets, which answer
// any app path (/, /curriculum, /module/:id, /plan, /job-ready) with index.html.
type Env = {
  ASSETS: Fetcher
}

const app = new Hono<{ Bindings: Env }>()

app.get('/api/health', (c) => c.json({ ok: true }))
app.all('/api/health', (c) => c.json({ error: 'Method not allowed' }, 405, { Allow: 'GET' }))
app.all('/api/*', (c) => c.json({ error: 'Not found' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app
