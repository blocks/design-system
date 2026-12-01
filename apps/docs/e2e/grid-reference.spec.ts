import { expect, test } from '@playwright/test'

test('a reader learns Grid from its reference page', async ({ page }) => {
  await page.goto('/components/stack')
  await page.getByRole('navigation', { name: 'Documentation' }).getByRole('link', { name: 'Grid' }).click()
  await expect(page).toHaveURL('/components/grid')
  await expect(page.getByRole('heading', { level: 1, name: 'Grid' })).toBeVisible()

  const tops = await page
    .getByRole('figure', { name: 'Example: Four equal columns' })
    .getByText(/^(Depth|New snow|Wind|Temp)$/)
    .evaluateAll((cells) => cells.map((cell) => Math.round(cell.getBoundingClientRect().top)))
  expect(new Set(tops).size).toBe(1)

  const filters = await page.getByRole('complementary', { name: 'Filters' }).boundingBox()
  expect(filters?.width).toBeCloseTo(192, 0) // 12rem

  await expect(page.getByRole('table', { name: 'Grid props' }).getByRole('rowheader', { name: 'columns' })).toBeVisible()
})
