import { expect, test } from '@playwright/test'

test('a reader learns Stack from its reference page', async ({ page }) => {
  await page.goto('/components/box')
  await page.getByRole('navigation', { name: 'Documentation' }).getByRole('link', { name: 'Stack' }).click()
  await expect(page).toHaveURL('/components/stack')
  await expect(page.getByRole('heading', { level: 1, name: 'Stack' })).toBeVisible()
  await expect(page.getByRole('list', { name: 'Release steps' }).getByRole('listitem')).toHaveCount(3)
  await expect(page.getByRole('heading', { name: 'Launch checklist' })).toBeVisible()

  const approve = page.getByRole('button', { name: 'Approve changes' })
  const request = page.getByRole('button', { name: 'Request changes' })
  const [a, b] = [await approve.boundingBox(), await request.boundingBox()]
  expect(b && a && Math.abs(b.y - a.y)).toBeLessThan(2) // side by side on desktop

  await expect(page.getByRole('table', { name: 'Stack props' }).getByRole('rowheader', { name: 'direction' })).toBeVisible()
})
