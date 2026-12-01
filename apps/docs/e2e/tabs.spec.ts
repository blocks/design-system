import { pressTab } from './keyboard'
import { expect, test } from '@playwright/test'

test('switch board views with the keyboard', async ({ page }) => {
  await page.goto('/components/tabs')
  const views = page.getByRole('tablist', { name: 'Board views' })
  const tab = (name: string) => views.getByRole('tab', { name })
  const expectView = async (name: string, text: string) => {
    await expect(tab(name)).toBeFocused()
    await expect(tab(name)).toHaveAttribute('aria-selected', 'true')
    await expect(page.getByRole('tabpanel', { name })).toHaveText(text)
  }

  await tab('List').focus()
  await expectView('List', 'Twelve open items, newest first.')

  // Board activates a view as soon as an arrow key reaches it.
  await page.keyboard.press('ArrowRight')
  await expectView('Board', 'Columns for To do, Doing and Done.')
  await expect(tab('List')).toHaveAttribute('aria-selected', 'false')
  await expect(page.getByRole('figure', { name: 'Example: Board views' }).getByRole('tabpanel')).toHaveCount(1)

  await page.keyboard.press('End')
  await expectView('Calendar', 'Items placed on their due dates.')
  await page.keyboard.press('Home')
  await expectView('List', 'Twelve open items, newest first.')
  await page.keyboard.press('ArrowLeft')
  await expectView('Calendar', 'Items placed on their due dates.')

  // Tab leaves the tab list for the selected panel.
  await pressTab(page)
  await expect(page.getByRole('tabpanel', { name: 'Calendar' })).toBeFocused()
})
