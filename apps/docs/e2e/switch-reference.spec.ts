import { expect, test } from '@playwright/test'

test('a reader learns Switch from its reference page', async ({ page }) => {
  await page.goto('/components/radio')
  await page.getByRole('navigation', { name: 'Documentation' }).getByRole('link', { name: 'Switch' }).click()
  await expect(page).toHaveURL('/components/switch')
  await expect(page.getByRole('heading', { level: 1, name: 'Switch' })).toBeVisible()
  const sync = page.getByRole('switch', { name: 'Sync readings every hour' })
  await expect(sync).toBeChecked()
  await expect(sync).toHaveAccessibleDescription('Turn off to save battery on solar-powered stations.')
  await expect(page.getByRole('region', { name: 'Switch props', exact: true }).getByRole('rowheader', { name: 'onCheckedChange' })).toBeVisible()
})
