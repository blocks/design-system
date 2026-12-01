import { expect, test } from '@playwright/test'

test('return from a detail page through its parent section', async ({ page }) => {
  await page.goto('/components/breadcrumb-and-sidebar')
  const breadcrumb = page.getByRole('navigation', { name: 'Breadcrumb' })
  const regions = page.getByRole('navigation', { name: 'Regions' })
  await expect(breadcrumb).toBeVisible()
  await expect(regions).toBeVisible()

  // The current page is text, marked as current; its parents are links.
  const current = breadcrumb.getByText('Mount Hood')
  await expect(current).toHaveAttribute('aria-current', 'page')
  await expect(breadcrumb.getByRole('link')).toHaveText(['Stations', 'Oregon'])
  await expect(breadcrumb.getByRole('listitem').filter({ hasText: '/' })).toHaveCount(0) // separators are hidden
  await expect(regions.getByRole('link', { name: 'Oregon' })).toHaveAttribute('aria-current', 'true')

  // Up to the parent section by keyboard, then Back.
  await breadcrumb.getByRole('link', { name: 'Stations' }).focus()
  await page.keyboard.press('Tab')
  await expect(breadcrumb.getByRole('link', { name: 'Oregon' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#region-oregon$/)
  await page.goBack()
  await expect(page).toHaveURL('/components/breadcrumb-and-sidebar')
  await expect(current).toBeVisible()
})
