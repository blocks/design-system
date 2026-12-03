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
