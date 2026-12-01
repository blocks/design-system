import { pressTab } from '../keyboard'
import { expect, type Locator, test } from '@playwright/test'

const style = (locator: Locator, property: string) =>
  locator.evaluate((element, name) => getComputedStyle(element).getPropertyValue(name), property)

for (const colorScheme of ['light', 'dark'] as const) {
  test(`installed tokens theme the page (${colorScheme} preference)`, async ({ page }) => {
    await page.emulateMedia({ colorScheme })
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1, name: 'Packed consumer' })).toBeVisible()
    const system = page.getByRole('region', { name: 'System theme card' })
    const dark = page.getByRole('region', { name: 'Dark theme card' })
    // bg-subtle: slate-2 / slate-dark-2
    await expect(system).toHaveCSS('background-color', colorScheme === 'dark' ? 'rgb(24, 25, 27)' : 'rgb(249, 249, 251)')
    await expect(dark).toHaveCSS('background-color', 'rgb(24, 25, 27)')
    // The reset paints the body from the tokens.
    await expect(page.locator('body')).toHaveCSS('background-color', colorScheme === 'dark' ? 'rgb(17, 17, 19)' : 'rgb(252, 252, 253)')
  })
}

test('installed Geist fonts load and their URLs resolve directly', async ({ page, request }) => {
  const fonts: string[] = []
  page.on('response', (response) => {
    if (response.url().endsWith('.woff2')) {
      expect(response.status(), response.url()).toBe(200)
      fonts.push(response.url())
    }
  })
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  expect(await page.evaluate(() => document.fonts.check('16px "Geist"'))).toBe(true)
  expect(await page.evaluate(() => document.fonts.check('16px "Geist Mono"'))).toBe(true)
  expect(await style(page.locator('body'), 'font-family')).toMatch(/^"?Geist"?,/)
  expect(fonts.length).toBeGreaterThanOrEqual(2)
  for (const url of fonts) {
    const response = await request.get(url)
    expect(response.ok(), url).toBe(true)
    expect((await response.body()).byteLength).toBeGreaterThan(10_000)
  }
})

test('the installed reset shows keyboard focus', async ({ page }) => {
  await page.goto('/')
  await pressTab(page)
  const link = page.getByRole('link', { name: 'Jump to the dark card' })
  await expect(link).toBeFocused()
  await expect(link).toHaveCSS('outline-color', 'rgb(62, 99, 221)')
})

test.describe('a Server Component composing Box', () => {
  test.use({ javaScriptEnabled: false })

  test('renders a server-local host as the station article', async ({ page }) => {
    await page.goto('/station')
    const article = page.getByRole('article', { name: 'Station' })
    await expect(article).toBeVisible()
    await expect(article).toHaveAttribute('data-host', 'station-article')
    await expect(article.getByRole('heading', { level: 1, name: 'Station' })).toBeVisible()
    // Box's padding reached the host through className.
    await expect(article).toHaveCSS('padding-top', '16px')
  })
})

test('switch station views with the keyboard', async ({ page }) => {
  await page.goto('/station')
  await expect(page.getByRole('heading', { name: 'Station' })).toBeVisible()
  const tabs = page.getByRole('tablist', { name: 'Station views' })
  const summary = tabs.getByRole('tab', { name: 'Summary' })
  const history = tabs.getByRole('tab', { name: 'History' })
  await summary.focus()
  await page.keyboard.press('ArrowRight')
  await expect(history).toBeFocused()
  // Manual activation, the default: focus moves first, Enter selects.
  await expect(history).toHaveAttribute('aria-selected', 'false')
  await page.keyboard.press('Enter')
  await expect(history).toHaveAttribute('aria-selected', 'true')
  await expect(page.getByRole('tabpanel', { name: 'History' })).toHaveText('Past observations')
  await page.keyboard.press('Home')
  await expect(summary).toBeFocused()
  await page.keyboard.press('Space')
  await expect(page.getByRole('tabpanel', { name: 'Summary' })).toHaveText('Current conditions')
})

test('a client-authored dot-API instance keeps its own state', async ({ page }) => {
  await page.goto('/station')
  const units = page.getByRole('region', { name: 'Units' })
  await units.getByRole('tab', { name: 'Metric' }).click()
  await expect(units.getByRole('tabpanel', { name: 'Metric' })).toHaveText('Snow depth 213 cm')
  await expect(units.getByText('Showing metric units')).toBeVisible()
  // The server-authored tabs are unaffected.
  await expect(page.getByRole('tablist', { name: 'Station views' }).getByRole('tab', { name: 'Summary' })).toHaveAttribute(
    'aria-selected',
    'true',
  )
})

test('themed overlays from the tarball stay in their theme', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/settings')
  const panel = page.getByRole('region', { name: 'Station settings' })
  await panel.getByRole('combobox', { name: 'Units' }).click()
  const listbox = page.getByRole('listbox')
  expect(await panel.evaluate((element, list) => element.contains(list), await listbox.elementHandle())).toBe(true)
  await expect(listbox.locator('..')).toHaveCSS('background-color', 'rgb(17, 17, 19)')
  await page.getByRole('option', { name: 'Centimeters' }).click()
  await expect(panel.getByRole('combobox', { name: 'Units' })).toHaveText('Centimeters')

  await panel.getByRole('button', { name: 'Reset station' }).click()
  const dialog = page.getByRole('dialog', { name: 'Reset station' })
  await expect(dialog).toHaveCSS('background-color', 'rgb(17, 17, 19)')
  await page.keyboard.press('Escape')
  await expect(panel.getByRole('button', { name: 'Reset station' })).toBeFocused()
})

test('record the transfer size of a static and an interactive route', async ({ browser, browserName }) => {
  test.skip(browserName !== 'chromium' || !process.env.FOOTPRINT_OUT, 'pack-check records the footprint once, in Chromium')
  const { writeFileSync } = await import('node:fs')
  const routes: Record<string, { js: number; css: number }> = {}
  for (const route of ['/', '/station']) {
    // A fresh context per route, so neither reuses the other's cached chunks.
    const context = await browser.newContext()
    const page = await context.newPage()
    const totals = { js: 0, css: 0 }
    const sizes: Promise<void>[] = []
    const listener = (response: import('@playwright/test').Response) => {
      const type = response.request().resourceType()
      if (type !== 'script' && type !== 'stylesheet') return
      sizes.push(
        response
          .request()
          .sizes()
          .then(({ responseBodySize }) => {
            totals[type === 'script' ? 'js' : 'css'] += responseBodySize
          }),
      )
    }
    page.on('response', listener)
    await page.goto(route, { waitUntil: 'networkidle' })
    await Promise.all(sizes)
    page.off('response', listener)
    await context.close()
    routes[route] = totals
  }
  writeFileSync(process.env.FOOTPRINT_OUT as string, `${JSON.stringify(routes, null, 2)}\n`)
  expect(routes['/station']?.js).toBeGreaterThan(routes['/']?.js ?? 0)
})
