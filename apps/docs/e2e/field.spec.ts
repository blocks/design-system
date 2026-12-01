import { expect, test } from '@playwright/test'

test('correct an invalid value and save the form', async ({ page }) => {
  await page.goto('/components/field')
  const form = page.getByRole('form', { name: 'Station details' })
  const elevation = form.getByLabel('Elevation (ft)')
  await expect(elevation).toHaveAccessibleDescription('Measured at the snow pillow, between 0 and 20,000 ft.')

  // An out-of-range value: the error is announced with the description and the save is blocked.
  await elevation.fill('30000')
  await elevation.press('Tab')
  await expect(elevation).toHaveAttribute('aria-invalid', 'true')
  await expect(elevation).toHaveAccessibleDescription(
    'Measured at the snow pillow, between 0 and 20,000 ft. Elevation must be 20,000 ft or less.',
  )
  await expect(form.getByText('Elevation must be 20,000 ft or less.')).toBeVisible()
  await form.getByRole('button', { name: 'Save station' }).click()
  await expect(page).toHaveURL('/components/field')

  // Correct it, and the error goes away; the form saves.
  await elevation.fill('5370')
  await elevation.press('Tab')
  await expect(elevation).not.toHaveAttribute('aria-invalid', 'true')
  await expect(form.getByText('Elevation must be 20,000 ft or less.')).toHaveCount(0)
  await form.getByRole('button', { name: 'Save station' }).click()
  await expect(page).toHaveURL('/components/field?elevation=5370')
})
