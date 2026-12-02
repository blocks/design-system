import { followDocsLink } from './docs-nav'
import { expect, test } from '@playwright/test'
import { pages } from '../app/nav'

test('the docs are indexable', async ({ page, request }) => {
  const robots = await (await request.get('/robots.txt')).text()
  expect(robots).toContain('Allow: /')
  expect(robots).toContain('Disallow: /demos/')
  const sitemap = await (await request.get('/sitemap.xml')).text()
  for (const { href } of pages) expect(sitemap, href).toContain(`${href}</loc>`)

  await page.goto('/foundations/tokens')
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /Every design token/)
})

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('the installation guide’s first page renders on the server', async ({ page }) => {
    await page.goto('/getting-started/installation')
    const station = page.getByRole('article', { name: 'Station' })
    await expect(station.getByRole('heading', { name: 'Station' })).toBeVisible()
    await expect(station.getByRole('tabpanel')).toHaveText('Current conditions')
    await expect(station).toHaveCSS('background-color', 'rgb(17, 17, 19)')
  })
})

test('the first page’s tabs work from the same import', async ({ page }) => {
  await page.goto('/getting-started/installation')
  const station = page.getByRole('article', { name: 'Station' })
  await station.getByRole('tab', { name: 'Summary' }).focus()
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('Enter')
  await expect(station.getByRole('tabpanel', { name: 'History' })).toHaveText('Past observations')
})

test('a reader finds tokens, layout and composition guidance', async ({ page }) => {
  await page.goto('/getting-started/installation')
  await followDocsLink(page, 'Tokens')
  const space = page.getByRole('table', { name: 'Space (px)' })
  await expect(space.getByRole('row', { name: /^md --ds-space-md 8$/ })).toBeVisible()
  const colors = page.getByRole('table', { name: 'Semantic colors' })
  await expect(colors.getByRole('row', { name: /--ds-color-focus-ring indigo-9 indigo-dark-9/ })).toBeVisible()

  await followDocsLink(page, 'Responsive layout')
  const cells = page.getByLabel('Readings').locator('> *')
  await expect(cells).toHaveCount(4)
  // Four columns from lg: every reading on one row.
  const rows = () => cells.evaluateAll((items) => new Set(items.map((item) => Math.round(item.getBoundingClientRect().top))).size)
  await expect.poll(rows).toBe(1)

  await followDocsLink(page, 'Style helpers')
  const raw = page.getByRole('figure', { name: 'Raw reading' })
  await expect(raw).toHaveCSS('border-top-style', 'dashed')
  await expect(raw.getByRole('status')).toHaveCSS('font-family', /monospace/)

  await followDocsLink(page, 'Composition')
  await page.getByRole('button', { name: 'Station actions' }).click()
  await expect(page.getByRole('menuitem', { name: 'Resync' })).toBeVisible()
})
