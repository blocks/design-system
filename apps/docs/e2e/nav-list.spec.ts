import { expect, test } from '@playwright/test'

test('find a nested component from the docs sidebar', async ({ page }) => {
  await page.goto('/getting-started/installation')
  const sidebar = page.getByRole('navigation', { name: 'Documentation' })
  const forms = sidebar.getByRole('button', { name: 'Forms', exact: true })
  const checkbox = sidebar.getByRole('link', { name: 'Checkbox', exact: true })

  // No current page inside Forms, so it starts closed.
  await expect(forms).toHaveAttribute('aria-expanded', 'false')
  await expect(checkbox).toBeHidden()

  // Open it from the keyboard and follow a nested link.
  await forms.focus()
  await page.keyboard.press('Enter')
  await expect(forms).toHaveAttribute('aria-expanded', 'true')
  await expect(checkbox).toBeVisible()
  await checkbox.focus()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL('/components/checkbox')
  await expect(page.getByRole('heading', { level: 1, name: 'Checkbox' })).toBeVisible()

  // The current page is identified, inside an open group; other groups stay closed.
  await expect(checkbox).toHaveAttribute('aria-current', 'page')
  await expect(sidebar.locator('[aria-current="page"]')).toHaveCount(1)
  await expect(forms).toHaveAttribute('aria-expanded', 'true')
  await expect(sidebar.getByRole('button', { name: 'Layout', exact: true })).toHaveAttribute('aria-expanded', 'false')

  // Space closes the group again.
  await forms.focus()
  await page.keyboard.press('Space')
  await expect(checkbox).toBeHidden()
})

test('a group opens when navigation lands on one of its pages', async ({ page }) => {
  await page.goto('/components/checkbox')
  const sidebar = page.getByRole('navigation', { name: 'Documentation' })
  // Next/previous links move to a page in another group, which opens.
  await page.getByRole('navigation', { name: 'Previous and next' }).getByRole('link', { name: /Field/ }).click()
  await expect(page).toHaveURL('/components/field')
  await page.getByRole('navigation', { name: 'Previous and next' }).getByRole('link', { name: /Label, Input and Textarea/ }).click()
  await page.getByRole('navigation', { name: 'Previous and next' }).getByRole('link', { name: /Button/ }).click()
  await page.getByRole('navigation', { name: 'Previous and next' }).getByRole('link', { name: /Table/ }).click()
  await expect(page).toHaveURL('/components/table')
  await expect(sidebar.getByRole('button', { name: 'Content', exact: true })).toHaveAttribute('aria-expanded', 'true')
  await expect(sidebar.getByRole('link', { name: 'Table', exact: true })).toHaveAttribute('aria-current', 'page')
})
