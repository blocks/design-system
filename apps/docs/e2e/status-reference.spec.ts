import { expect, test } from '@playwright/test'

test('a reader learns Badge and Spinner from the reference page', async ({ page }) => {
  await page.goto('/components/card')
  await page.getByRole('navigation', { name: 'Documentation' }).getByRole('link', { name: 'Badge and Spinner' }).click()
  await expect(page).toHaveURL('/components/status')
  await expect(page.getByRole('heading', { level: 1, name: 'Badge and Spinner' })).toBeVisible()
  const solid = page.getByRole('figure', { name: 'Example: Tones' }).getByLabel('Solid badges')
  await expect(solid.getByText('danger', { exact: true })).toHaveCSS('background-color', 'rgb(229, 72, 77)')
  for (const size of ['small', 'medium', 'large']) {
    await expect(page.getByRole('status', { name: `Loading ${size}` })).toBeVisible()
  }
  await expect(page.getByRole('table', { name: 'Badge props' }).getByRole('rowheader', { name: 'tone' })).toBeVisible()
  await expect(page.getByRole('table', { name: 'Spinner props' }).getByRole('rowheader', { name: 'label' })).toBeVisible()
})
