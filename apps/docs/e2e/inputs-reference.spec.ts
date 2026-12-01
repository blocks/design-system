import { expect, test } from '@playwright/test'

test('a reader learns the native controls from the reference page', async ({ page }) => {
  await page.goto('/components/status')
  await page.getByRole('navigation', { name: 'Documentation' }).getByRole('link', { name: 'Label, Input and Textarea' }).click()
  await expect(page).toHaveURL('/components/inputs')
  await expect(page.getByRole('heading', { level: 1, name: 'Label, Input and Textarea' })).toBeVisible()

  const elevation = page.getByLabel('Elevation (ft)')
  await expect(elevation).toHaveAttribute('aria-invalid', 'true')
  await expect(elevation).toHaveAccessibleDescription('Enter a number, such as 5370.')
  await expect(elevation).toHaveCSS('border-top-color', 'rgb(229, 72, 77)')
  await expect(page.getByLabel('Small')).toHaveCSS('height', '28px')
  await expect(page.getByLabel('Large')).toHaveCSS('height', '40px')

  await expect(page.getByRole('table').filter({ hasText: 'Input.Label' })).toBeVisible()
  for (const part of ['Label', 'Input', 'InputSelect', 'InputWrap', 'InputLabel', 'Textarea']) {
    await expect(page.getByRole('table', { name: `${part} props`, exact: true })).toBeAttached()
  }
})
