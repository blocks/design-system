import { expect, test } from '@playwright/test'

test('a reader learns Table from its reference page', async ({ page }) => {
  await page.goto('/components/inputs')
  await page.getByRole('navigation', { name: 'Documentation' }).getByRole('link', { name: 'Table', exact: true }).click()
  await expect(page).toHaveURL('/components/table')
  await expect(page.getByRole('heading', { level: 1, name: 'Table' })).toBeVisible()
  const watchlist = page.getByRole('table', { name: 'Watchlist' })
  await expect(watchlist.getByRole('columnheader')).toHaveCount(2)
  await expect(watchlist.getByRole('cell')).toHaveText('No equities on your watchlist yet.')
  expect(await watchlist.getByRole('cell').getAttribute('colspan')).toBe('2')
  for (const part of ['Table', 'TableContainer', 'TableHeader', 'TableBody', 'TableRow', 'TableHead', 'TableCell']) {
    await expect(page.getByRole('table', { name: `${part} props`, exact: true })).toBeAttached()
  }
})
