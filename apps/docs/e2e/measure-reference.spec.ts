import { expect, test } from '@playwright/test'

test('a reader learns Measure from its reference page', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/components/grid')
  await page.getByRole('navigation', { name: 'Documentation' }).getByRole('link', { name: 'Measure' }).click()
  await expect(page).toHaveURL('/components/measure')
  await expect(page.getByRole('heading', { level: 1, name: 'Measure' })).toBeVisible()
  const sizes = page.getByRole('figure', { name: 'Example: Measure sizes' })
  for (const [size, rem] of [['sm', 26], ['md', 38], ['lg', 46]] as const) {
    const box = await sizes.getByText(`size="${size}"`).boundingBox()
    expect(box?.width).toBeLessThanOrEqual(rem * 16)
  }
  await expect(page.getByRole('table', { name: 'Measure props' }).getByRole('rowheader', { name: 'size' })).toBeVisible()
})
