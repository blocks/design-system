import { followDocsLink } from './docs-nav'
import { expect, test } from '@playwright/test'

test('a reader learns typography from its reference page', async ({ page }) => {
  await page.goto('/components/measure')
  await followDocsLink(page, 'Typography')
  await expect(page).toHaveURL('/components/typography')
  await expect(page.getByRole('heading', { level: 1, name: 'Typography' })).toBeVisible()

  const levels = page.getByRole('figure', { name: 'Example: Levels and sizes' })
  await expect(levels.getByRole('heading', { level: 2 })).toHaveCSS('font-size', '20px')
  await expect(levels.getByRole('heading', { level: 3 })).toHaveCSS('font-size', '32px')
  await expect(levels.getByRole('heading')).toHaveCount(2)
  await expect(levels.getByText('A heading style on a span').first()).toBeVisible()

  await expect(page.getByText('STN-651 · 05:00 UTC').first()).toHaveCSS('font-family', /monospace/)
  for (const part of ['Text', 'Heading', 'Body', 'BodySmall']) {
    await expect(page.getByRole('table', { name: `${part} props` })).toBeVisible()
  }
})
