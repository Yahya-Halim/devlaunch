// Serves the built site (dist/client) on this computer with a single-page-app
// fallback, so the Desktop shortcut can open DevLaunch without a dev server.
// Run `bun run build` after changing the course, then launch again.
import { spawn } from 'node:child_process'
import { createReadStream, existsSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { dirname, extname, join, normalize, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const publicDir = join(root, 'dist', 'client')
const port = Number(process.env.DEVLAUNCH_PORT || 5182)
const host = '127.0.0.1'
const address = `http://${host}:${port}/`

if (!existsSync(join(publicDir, 'index.html'))) {
  console.error(`No build found in ${publicDir}`)
  console.error('Open the project folder, run "bun run build", then try again.')
  process.exit(1)
}

const types = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.mjs', 'text/javascript; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.svg', 'image/svg+xml'],
  ['.ico', 'image/x-icon'],
  ['.png', 'image/png'],
  ['.jpg', 'image/jpeg'],
  ['.jpeg', 'image/jpeg'],
  ['.webp', 'image/webp'],
  ['.woff2', 'font/woff2'],
  ['.txt', 'text/plain; charset=utf-8'],
  ['.webmanifest', 'application/manifest+json'],
])

function openBrowser() {
  const [command, args] =
    process.platform === 'win32'
      ? ['cmd', ['/c', 'start', '', address]]
      : process.platform === 'darwin'
        ? ['open', [address]]
        : ['xdg-open', [address]]
  spawn(command, args, { detached: true, stdio: 'ignore' }).unref()
}

// Any path that is not a real file is an app route: hand back index.html so
// /curriculum, /plan, /module/css and /job-ready all load.
function fileFor(pathname) {
  if (pathname === '/') return join(publicDir, 'index.html')
  const target = normalize(join(publicDir, pathname))
  const inside = target === publicDir || target.startsWith(publicDir + sep)
  if (inside && existsSync(target) && statSync(target).isFile()) return target
  return join(publicDir, 'index.html')
}

const server = createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' }).end()
    return
  }

  let pathname = '/'
  try {
    pathname = decodeURIComponent(new URL(req.url || '/', address).pathname)
  } catch {
    res.writeHead(400).end('Bad request')
    return
  }

  const file = fileFor(pathname)
  const type = types.get(extname(file).toLowerCase()) || 'application/octet-stream'
  const cache = pathname.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache'

  res.writeHead(200, { 'content-type': type, 'cache-control': cache })
  if (req.method === 'HEAD') {
    res.end()
    return
  }

  const stream = createReadStream(file)
  stream.on('error', () => res.destroy())
  stream.pipe(res)
})

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.log(`DevLaunch is already running at ${address}`)
    openBrowser()
    process.exit(0)
  }
  console.error(error)
  process.exit(1)
})

server.listen(port, host, () => {
  console.log('')
  console.log('  DevLaunch - free junior developer course')
  console.log(`  ${address}`)
  console.log('')
  console.log('  Your progress is saved in this browser.')
  console.log('  Keep this window open while you study. Close it to stop the site.')
  console.log('')
  if (process.env.NO_BROWSER !== '1') openBrowser()
})

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => server.close(() => process.exit(0)))
}
