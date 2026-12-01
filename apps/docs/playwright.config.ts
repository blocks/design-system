import { defineConfig, devices } from '@playwright/test'

const port = Number(process.env.DOCS_PORT ?? 4310)

export default defineConfig({
  testDir: './e2e',
  // Packed-consumer journeys run through `bun run pack:check`.
  testIgnore: 'packed/**',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: process.env.CI ? 'line' : 'list',
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    // The production build, never a dev server. Run `bun run build` first.
    command: `bun run start --port ${port} --hostname 127.0.0.1`,
    url: `http://127.0.0.1:${port}`,
    // Set PW_REUSE_SERVER=1 only while iterating against a server you started.
    reuseExistingServer: process.env.PW_REUSE_SERVER === '1',
    timeout: 60_000,
  },
})
