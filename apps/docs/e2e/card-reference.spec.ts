import { expect, test } from '@playwright/test'

test('a reader learns Card from its reference page', async ({ page }) => {
  await page.goto('/components/button')
  await page.getByRole('navigation', { name: 'Documentation' }).getByRole('link', { name: 'Card' }).click()
  await expect(page).toHaveURL('/components/card')
  await expect(page.getByRole('heading', { level: 1, name: 'Card' })).toBeVisible()
  const article = page.getByRole('article', { name: 'Storm cycle ending' })
  await expect(article.getByRole('link', { name: 'Read forecast' })).toBeVisible()
  const options = page.getByRole('figure', { name: 'Example: Border options' })
  await expect(options.getByText('Selected').first().locator('..')).toHaveCSS('border-top-width', '2px')
  const dropTarget = options.getByText('Drop files here').first().locator('..')
  await expect(dropTarget).toHaveCSS('border-top-style', 'dashed')
  // padding="lg" replaces Card's default md padding on every side.
  await expect(dropTarget).toHaveCSS('padding-left', '16px')
  await expect(dropTarget).toHaveCSS('padding-top', '16px')
  await expect(options.getByText('Default').first().locator('..')).toHaveCSS('padding-left', '8px')
  await expect(page.getByRole('table', { name: 'Card props' }).getByRole('rowheader', { name: 'borderColor' })).toBeVisible()
})
