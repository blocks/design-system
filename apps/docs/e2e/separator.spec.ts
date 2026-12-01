import { expect, test } from '@playwright/test'

test('navigate between labelled action groups', async ({ page }) => {
  await page.goto('/components/separator')
  const toolbar = page.getByRole('toolbar', { name: 'Item tools' })
  await expect(toolbar.getByRole('group', { name: 'Edit' })).toBeVisible()
  await expect(toolbar.getByRole('group', { name: 'Status' })).toBeVisible()

  // The separator between the groups is perceivable and vertical.
  const separator = toolbar.getByRole('separator')
  await expect(separator).toHaveAttribute('aria-orientation', 'vertical')
  const box = await separator.boundingBox()
  expect(box && box.height > box.width).toBe(true)

  // It adds no stop: Tab goes from the last Edit action to the first Status action.
  await toolbar.getByRole('button', { name: 'Duplicate' }).focus()
  await page.keyboard.press('Tab')
  await expect(toolbar.getByRole('button', { name: 'Mark done' })).toBeFocused()
})
