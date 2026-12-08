import { defineConfig, devices } from '@playwright/test'

const port = Number(process.env.DOCS_PORT ?? 4310)

// PW_BROWSERS=chromium,webkit limits the engines, e.g. where one can't launch.
const browsers = (process.env.PW_BROWSERS ?? 'chromium,firefox,webkit').split(',')

const crossBrowser = [
  // Keyboard and overlays
  'tabs.spec.ts',
  'modal.spec.ts',
  'icon-button.spec.ts',
  'input-group.spec.ts',
  'modal-size.spec.ts',
  'popover.spec.ts',
  'tooltip.spec.ts',
  'menu.spec.ts',
  'select.spec.ts',
  'nav-list.spec.ts',
  // Responsive layout
  'box.spec.ts',
  'stack.spec.ts',
  'grid.spec.ts',
  'measure.spec.ts',
  'media.spec.ts',
  'container.spec.ts',
  'table.spec.ts',
  'app-layout.spec.ts',
  'recipe-gallery.spec.ts',
  // The landing page: keyboard, responsive and its themed specimen
  'home.spec.ts',
  // Themes, reset and fonts
  'themes.spec.ts',
  'reset-and-fonts.spec.ts',
].map((file) => `**/${file}`)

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
  projects: [
    // Every journey in Chromium.
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    // Keyboard overlays, responsive layout, themes, and CSS/font flows in the
    // other engines too.
    { name: 'firefox', testMatch: crossBrowser, use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', testMatch: crossBrowser, use: { ...devices['Desktop Safari'] } },
  ].filter((project) => browsers.includes(project.name)),
  webServer: {
    // The production build, never a dev server. Run `bun run build` first.
    command: `bun run start --port ${port} --hostname 127.0.0.1`,
    url: `http://127.0.0.1:${port}`,
    // Set PW_REUSE_SERVER=1 only while iterating against a server you started.
    reuseExistingServer: process.env.PW_REUSE_SERVER === '1',
    timeout: 60_000,
  },
})
