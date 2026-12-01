import { followDocsLink } from './docs-nav'
import { expect, test } from '@playwright/test'

test('a reader learns Menu from its reference page', async ({ page }) => {
  await page.goto('/components/tooltip')
  await followDocsLink(page, 'Menu')
  await expect(page).toHaveURL('/components/menu')
  await expect(page.getByRole('heading', { level: 1, name: 'Menu' })).toBeVisible()

  // Link items in a server-authored menu, with typeahead.
  await page.getByRole('button', { name: 'Export' }).click()
  const menu = page.getByRole('menu')
  await expect(menu.getByRole('group', { name: 'This station' }).getByRole('menuitem')).toHaveCount(2)
  // One letter: typeahead resets after a pause, and only one item starts with A.
  await page.keyboard.press('a')
  await expect(menu.getByRole('menuitem', { name: 'All stations…' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#export-all$/)
  // Following a link closes the menu, even when the page stays.
  await expect(menu).toBeHidden()

  // Checkbox item toggles and reports its state.
  await page.getByRole('button', { name: 'Item actions' }).click()
  const showDone = page.getByRole('menuitemcheckbox', { name: 'Show done items' })
  await expect(showDone).toHaveAttribute('aria-checked', 'true')
  await showDone.click()
  await expect(page.getByRole('status', { name: 'Board view' })).toContainText('hiding done items')

  await expect(page.getByRole('region', { name: 'MenuRadioItem props', exact: true })).toBeAttached()
})
