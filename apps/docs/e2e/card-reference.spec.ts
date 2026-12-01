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
  await expect(options.getByText('Drop files here').first().locator('..')).toHaveCSS('border-top-style', 'dashed')
  await expect(page.getByRole('table', { name: 'Card props' }).getByRole('rowheader', { name: 'borderColor' })).toBeVisible()
})
