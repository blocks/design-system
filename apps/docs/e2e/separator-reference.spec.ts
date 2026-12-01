import { expect, test } from '@playwright/test'

test('a reader learns Separator from its reference page', async ({ page }) => {
  await page.goto('/components/select')
  await page.getByRole('navigation', { name: 'Documentation' }).getByRole('link', { name: 'Separator' }).click()
  await expect(page).toHaveURL('/components/separator')
  await expect(page.getByRole('heading', { level: 1, name: 'Separator' })).toBeVisible()
  const summary = page.getByRole('article', { name: 'Station summary' })
  // One meaningful horizontal separator; the decorative one is hidden.
  await expect(summary.getByRole('separator')).toHaveCount(1)
  await expect(summary.getByRole('separator')).toHaveAttribute('aria-orientation', 'horizontal')
  const box = await summary.getByRole('separator').boundingBox()
  expect(box && box.width > box.height).toBe(true)
  await expect(page.getByRole('region', { name: 'Separator props', exact: true }).getByRole('rowheader', { name: 'orientation' })).toBeVisible()
})
