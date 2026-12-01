import { expect, test } from '@playwright/test'

test('a reader learns Checkbox from its reference page', async ({ page }) => {
  await page.goto('/components/field')
  await page.getByRole('navigation', { name: 'Documentation' }).getByRole('link', { name: 'Checkbox' }).click()
  await expect(page).toHaveURL('/components/checkbox')
  await expect(page.getByRole('heading', { level: 1, name: 'Checkbox' })).toBeVisible()
  const publicMap = page.getByRole('checkbox', { name: 'Show this station on the public map' })
  await expect(publicMap).toBeChecked()
  await expect(publicMap).toHaveAccessibleDescription('Anyone with the link can see its readings.')
  await publicMap.click()
  await expect(publicMap).not.toBeChecked()
  await expect(page.getByRole('region', { name: 'Checkbox props', exact: true }).getByRole('rowheader', { name: 'indeterminate' })).toBeVisible()
})
