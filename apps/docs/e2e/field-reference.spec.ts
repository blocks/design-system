import { expect, test } from '@playwright/test'

test('a reader learns Field from its reference page', async ({ page }) => {
  await page.goto('/components/inputs')
  await page.getByRole('navigation', { name: 'Documentation' }).getByRole('link', { name: 'Field', exact: true }).click()
  await expect(page).toHaveURL('/components/field')
  await expect(page.getByRole('heading', { level: 1, name: 'Field' })).toBeVisible()

  // Client-authored dot API with custom validation.
  const notes = page.getByLabel('Observer notes')
  await notes.fill('Wind slab on north aspects.')
  await expect(notes).toHaveAccessibleDescription('53 characters left.')
  await notes.fill('x'.repeat(81))
  await expect(notes).toHaveAccessibleDescription(/Keep notes to 80 characters\./)
  await expect(notes).toHaveAttribute('aria-invalid', 'true')

  await expect(page.getByLabel('Station ID')).toBeDisabled()
  for (const part of ['Field', 'FieldLabel', 'FieldControl', 'FieldDescription', 'FieldError']) {
    await expect(page.getByRole('region', { name: `${part} props`, exact: true })).toBeAttached()
  }
})
