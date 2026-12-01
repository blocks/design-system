import { defineConfig, devices } from '@playwright/test'

// Driven by scripts/pack-check.ts, which builds a fixture copied outside the
// repository and passes its directory. Run `bun run pack:check`, not this.
const dir = process.env.FIXTURE_DIR
const port = Number(process.env.FIXTURE_PORT ?? 4320)
if (!dir) throw new Error('FIXTURE_DIR is not set; run `bun run pack:check` from the repo root')

export default defineConfig({
  testDir: './e2e/packed',
  reporter: process.env.CI ? 'line' : 'list',
  use: { baseURL: `http://127.0.0.1:${port}`, trace: 'retain-on-failure' },
  projects: [
    { name: 'next-consumer', testMatch: 'next-consumer.spec.ts', use: { ...devices['Desktop Chrome'] } },
    { name: 'bun-consumer', testMatch: 'bun-consumer.spec.ts', use: { ...devices['Desktop Chrome'] } },
  ],
  webServer: {
    // Each fixture's start script serves its production build on PORT.
    command: 'bun run start',
    cwd: dir,
    env: { PORT: String(port), HOSTNAME: '127.0.0.1' },
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: false,
    timeout: 60_000,
  },
})
