import { expect, test } from '@playwright/test'

test('a keyboard reader reaches the installation guide from the home page', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1, name: /Build with\s*Blocks\./ })).toBeVisible()

  // The skip link comes first, then the header: the brand, System index and Docs.
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Blocks Design System home' }).first()).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'System index' })).toBeFocused()
  await page.keyboard.press('Tab')
  const docs = page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Docs', exact: true })
  await expect(docs).toBeFocused()
  await page.keyboard.press('Enter')

  await expect(page).toHaveURL('/getting-started/installation')
  await expect(page).toHaveTitle('Installation · Blocks Design System')
  await expect(page.getByRole('heading', { level: 1, name: 'Installation' })).toBeVisible()
  await expect(page.getByText('bun add @blocks/design-system react react-dom')).toBeVisible()
  await expect(page.getByRole('navigation', { name: 'Documentation' }).getByRole('link', { name: 'Installation' })).toHaveAttribute(
    'aria-current',
    'page',
  )
})

test('the skip link moves focus past the navigation', async ({ page }) => {
  await page.goto('/getting-started/installation')
  await page.keyboard.press('Tab')
  await page.keyboard.press('Enter')
  await expect(page.getByRole('main')).toBeFocused()
})
