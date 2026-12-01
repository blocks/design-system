import { defineConfig, devices } from '@playwright/test'

// Driven by scripts/pack-check.ts, which builds a fixture copied outside the
// repository and passes its directory. Run `bun run pack:check`, not this.
// PW_BROWSERS=chromium,webkit limits the engines, e.g. where one can't launch.
const browsers = (process.env.PW_BROWSERS ?? 'chromium,firefox,webkit').split(',')
const dir = process.env.FIXTURE_DIR
const port = Number(process.env.FIXTURE_PORT ?? 4320)
if (!dir) throw new Error('FIXTURE_DIR is not set; run `bun run pack:check` from the repo root')

export default defineConfig({
  testDir: './e2e/packed',
  reporter: process.env.CI ? 'line' : 'list',
  use: { baseURL: `http://127.0.0.1:${port}`, trace: 'retain-on-failure' },
  // Each fixture in all three engines; pack-check selects the fixture with --project.
  projects: (['next-consumer', 'bun-consumer'] as const).flatMap((fixture) =>
    (
      [
        ['chromium', devices['Desktop Chrome']],
        ['firefox', devices['Desktop Firefox']],
        ['webkit', devices['Desktop Safari']],
      ] as const
    )
      .filter(([browser]) => browsers.includes(browser))
      .map(([browser, device]) => ({
      name: browser === 'chromium' ? fixture : `${fixture}-${browser}`,
      testMatch: `${fixture}.spec.ts`,
      use: { ...device },
    })),
  ),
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
