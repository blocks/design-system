import { followDocsLink } from './docs-nav'
import { expect, test } from '@playwright/test'

test('a reader learns Link from its reference page', async ({ page }) => {
  await page.goto('/components/prose')
  await followDocsLink(page, 'Link')
  await expect(page).toHaveURL('/components/link')
  await expect(page.getByRole('heading', { level: 1, name: 'Link' })).toBeVisible()
  const network = page.getByRole('link', { name: 'station network' })
  await expect(network).toHaveCSS('color', 'rgb(58, 91, 199)') // accent-text, light
  await expect(network).toHaveCSS('text-decoration-line', 'underline')
  await expect(page.getByRole('link', { name: 'methodology' })).toHaveCSS('color', 'rgb(96, 100, 108)') // text-muted
  await expect(page.getByRole('table', { name: 'Link props' }).getByRole('rowheader', { name: 'color' })).toBeVisible()
})

test('a reader compares Link decorations on the reference page', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/components/link')
  await expect(page.getByRole('heading', { level: 2, name: 'Decoration' })).toBeVisible()
  const table = page.getByRole('table').filter({ has: page.getByRole('columnheader', { name: 'Use it for' }) })
  await expect(table.getByRole('row')).toHaveCount(4)

  const title = page.getByRole('list', { name: 'Journal' }).getByRole('link', { name: 'Rewaxing a canvas pouch' })
  await expect(title).toHaveCSS('text-decoration-line', 'none')
  await title.hover()
  await expect(title).toHaveCSS('text-decoration-line', 'underline')
  await expect(page.getByRole('table', { name: 'Link props' }).getByRole('rowheader', { name: 'decoration' })).toBeVisible()
})
