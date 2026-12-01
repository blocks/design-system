import { expect, test } from '@playwright/test'

test('change an option from an action menu', async ({ page }) => {
  await page.goto('/components/menu')
  const trigger = page.getByRole('button', { name: 'Item actions' })
  const status = page.getByRole('status', { name: 'Board view' })
  await expect(status).toHaveText('Sorted by newest · showing done items · 0 copies')

  // Open from the keyboard; the first item is focused.
  await trigger.focus()
  await page.keyboard.press('ArrowDown')
  const menu = page.getByRole('menu')
  await expect(menu).toBeVisible()
  await expect(menu.getByRole('menuitem', { name: 'Duplicate' })).toBeFocused()

  // The disabled item can be reached (so readers learn it exists) but never runs:
  // Enter on it leaves the menu open and changes nothing.
  const move = menu.getByRole('menuitem', { name: 'Move to another board' })
  await expect(move).toHaveAttribute('aria-disabled', 'true')
  await page.keyboard.press('ArrowDown')
  await expect(move).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(menu).toBeVisible()
  await page.keyboard.press('ArrowDown')
  await expect(menu.getByRole('menuitem', { name: 'Open item page' })).toBeFocused()

  // The current choice is exposed, and Enter commits a new one once.
  await expect(menu.getByRole('menuitemradio', { name: 'Newest' })).toHaveAttribute('aria-checked', 'true')
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('ArrowDown')
  await expect(menu.getByRole('menuitemradio', { name: 'Oldest' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(status).toHaveText('Sorted by oldest · showing done items · 0 copies')

  // Close with Escape; focus returns to the trigger.
  if (await menu.isVisible()) await page.keyboard.press('Escape')
  await expect(menu).toBeHidden()
  await expect(trigger).toBeFocused()

  // An action runs once and closes the menu.
  await page.keyboard.press('Enter')
  await page.getByRole('menuitem', { name: 'Duplicate' }).click()
  await expect(page.getByRole('menu')).toBeHidden()
  await expect(status).toHaveText('Sorted by oldest · showing done items · 1 copy')
  await expect(trigger).toBeFocused()
})
