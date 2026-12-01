import { expect, test } from '@playwright/test'

test('a keyboard reader reaches the installation guide from the home page', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1, name: 'Blocks Design System' })).toBeVisible()

  // The skip link comes first, then the top bar (menu, title, source link), then the docs nav.
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('button', { name: 'Menu' })).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Blocks Design System' })).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Source on GitHub' })).toBeFocused()
  await page.keyboard.press('Tab')
  const installation = page
    .getByRole('navigation', { name: 'Documentation' })
    .getByRole('link', { name: 'Installation' })
  await expect(installation).toBeFocused()
  await page.keyboard.press('Enter')

  await expect(page).toHaveURL('/getting-started/installation')
  await expect(page).toHaveTitle('Installation · Blocks Design System')
  await expect(page.getByRole('heading', { level: 1, name: 'Installation' })).toBeVisible()
  await expect(page.getByText('bun add @blocks/design-system react react-dom')).toBeVisible()
})

test('the skip link moves focus past the navigation', async ({ page }) => {
  await page.goto('/getting-started/installation')
  await page.keyboard.press('Tab')
  await page.keyboard.press('Enter')
  await expect(page.getByRole('main')).toBeFocused()
})
