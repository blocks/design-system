import { expect, test } from '@playwright/test'

test('a reader learns RadioGroup from its reference page', async ({ page }) => {
  await page.goto('/components/checkbox')
  await page.getByRole('navigation', { name: 'Documentation' }).getByRole('link', { name: 'RadioGroup and Radio' }).click()
  await expect(page).toHaveURL('/components/radio')
  await expect(page.getByRole('heading', { level: 1, name: 'RadioGroup and Radio' })).toBeVisible()
  const units = page.getByRole('radiogroup', { name: 'Units' })
  await units.getByRole('radio', { name: 'Centimeters and meters' }).click()
  await expect(page.getByText('Snow depth: 213 cm')).toBeVisible()
  await expect(page.getByRole('table').filter({ hasText: 'Selects the next option' })).toBeVisible()
  for (const part of ['RadioGroup', 'Radio']) {
    await expect(page.getByRole('region', { name: `${part} props`, exact: true })).toBeAttached()
  }
})
