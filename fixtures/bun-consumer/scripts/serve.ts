// Serves dist/ for the browser journeys.
import { join } from 'node:path'

const dist = join(import.meta.dir, '../dist')
const port = Number(process.env.PORT ?? 4330)

Bun.serve({
  port,
  hostname: process.env.HOSTNAME ?? '127.0.0.1',
  async fetch(request) {
    const { pathname } = new URL(request.url)
    const file = Bun.file(join(dist, pathname === '/' ? 'index.html' : pathname))
    return (await file.exists()) ? new Response(file) : new Response('Not found', { status: 404 })
  },
})
console.log(`Serving dist/ on http://127.0.0.1:${port}`)
