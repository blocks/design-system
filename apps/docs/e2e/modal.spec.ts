import { pressTab } from './keyboard'
import { expect, test } from '@playwright/test'

test('cancel and confirm an edit in a dialog', async ({ page }) => {
  await page.goto('/components/modal')
  const status = page.getByRole('status').filter({ hasText: 'renamed' })
  const trigger = page.getByRole('button', { name: 'Rename item' })
  await expect(status).toHaveText('Launch checklist · renamed 0 times')

  // Open: a labelled dialog with focus inside it.
  await trigger.click()
  const dialog = page.getByRole('dialog', { name: 'Rename item' })
  await expect(dialog).toBeVisible()
  await expect(dialog).toHaveAccessibleDescription('The new name shows on the board and in notifications.')
  const name = dialog.getByLabel('Name')
  await expect(name).toBeFocused()

  // Focus stays inside while tabbing around.
  for (let i = 0; i < 6; i++) {
    await pressTab(page)
    // Base UI wraps focus through a guard element, so poll for where it settles.
    await expect.poll(() => dialog.evaluate((element) => element.contains(document.activeElement))).toBe(true)
  }

  // Cancel: Escape closes without a change and focus returns to the trigger.
  await name.fill('Something else')
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
  await expect(status).toHaveText('Launch checklist · renamed 0 times')

  // Confirm: one rename.
  await page.keyboard.press('Enter')
  await expect(dialog).toBeVisible()
  await dialog.getByLabel('Name').fill('Launch checklist v2')
  await dialog.getByRole('button', { name: 'Rename' }).dblclick()
  await expect(dialog).toBeHidden()
  await expect(status).toHaveText('Launch checklist v2 · renamed 1 time')
  await expect(trigger).toBeFocused()
})
