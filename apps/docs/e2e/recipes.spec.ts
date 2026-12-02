import { enterDocs, followDocsLink } from './docs-nav'
import { expect, test } from '@playwright/test'

test('edit Board preferences from the recipe', async ({ page }) => {
  await enterDocs(page)
  await followDocsLink(page, 'Board item edit')
  await expect(page).toHaveURL('/recipes/board-item-edit')
  const item = page.getByRole('article', { name: 'Write release notes' })

  // Views by keyboard.
  await item.getByRole('tab', { name: 'Details' }).focus()
  await page.keyboard.press('ArrowRight')
  await expect(item.getByRole('tabpanel', { name: 'Activity' })).toHaveText('Moved to Doing this morning.')

  // Cancel an edit: nothing changes, no notice.
  const edit = item.getByRole('button', { name: 'Edit item' })
  await edit.click()
  let dialog = page.getByRole('dialog', { name: 'Edit item' })
  await expect(dialog.getByLabel('Title')).toBeFocused()
  await dialog.getByLabel('Title').fill('Something else')
  await dialog.getByRole('button', { name: 'Cancel' }).click()
  await expect(dialog).toBeHidden()
  await expect(edit).toBeFocused()
  await expect(item.getByRole('heading', { name: 'Write release notes' })).toBeVisible()

  // Fix validation, choose an option, save, and follow the notice.
  await edit.click()
  dialog = page.getByRole('dialog', { name: 'Edit item' })
  const title = dialog.getByLabel('Title')
  await title.fill('')
  await title.press('Tab')
  await expect(title).toHaveAccessibleDescription('Give the item a title.')
  await title.fill('Publish release notes')
  await dialog.getByRole('combobox', { name: 'Column' }).click()
  await page.getByRole('option', { name: 'Done' }).click()
  await dialog.getByRole('checkbox', { name: 'Urgent' }).check()
  await dialog.getByRole('button', { name: 'Save' }).click()
  await expect(dialog).toBeHidden()
  const saved = page.getByRole('article', { name: 'Publish release notes' })
  await expect(saved.getByText('Done', { exact: true })).toBeVisible()
  await expect(saved.getByText('Urgent', { exact: true })).toBeVisible()
  await expect(page.getByRole('region', { name: 'Notifications' })).toContainText('Saved “Publish release notes”')
})

for (const { name, width } of [
  { name: 'desktop', width: 1280 },
  { name: 'phone', width: 375 },
]) {
  test(`read a station summary on a ${name}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/recipes/station-summary')
    const station = page.getByRole('article', { name: 'Mount Hood Test Site' })
    await expect(station.getByRole('term').first()).toHaveText('Snow depth')
    await expect(station.getByRole('definition').first()).toHaveText('84 in')
    const table = station.getByRole('table', { name: 'Hourly observations, December 1' })
    await expect(table.getByRole('columnheader')).toHaveText(['Time', 'Depth', 'Water', 'Air'])
    await expect(table.getByRole('row').filter({ has: page.getByRole('rowheader', { name: '05:00' }) }).getByRole('cell').first()).toHaveText(
      '84 in',
    )
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    await station.getByRole('link', { name: 'SNOTEL 651:OR:SNTL' }).click()
    await expect(page).toHaveURL(/#snotel-651$/)
    await page.goBack()
    await expect(page).toHaveURL('/recipes/station-summary')
  })
}

test('inspect a setting in a themed panel', async ({ page }) => {
  await page.goto('/recipes/property-inspector')
  const inspector = page.getByRole('complementary', { name: 'Inspector' })
  const preview = page.getByRole('status', { name: 'Inspector preview' })
  await expect(preview).toHaveText('A medium button')

  const size = inspector.getByRole('combobox', { name: 'Size' })
  await size.focus()
  await page.keyboard.press('ArrowDown')
  const listbox = page.getByRole('listbox')
  expect(await inspector.evaluate((element, list) => element.contains(list), await listbox.elementHandle())).toBe(true)
  await expect(listbox.locator('..')).toHaveCSS('background-color', 'rgb(17, 17, 19)')
  await page.keyboard.press('Escape')
  await expect(size).toBeFocused()
  await size.click()
  await page.getByRole('option', { name: 'Large' }).click()
  await expect(preview).toHaveText('A large button')

  await inspector.getByRole('switch', { name: 'Visible' }).click()
  await expect(preview).toHaveText('Hidden')

  await inspector.getByRole('button', { name: 'About size' }).click()
  const about = page.getByRole('dialog', { name: 'Size' })
  expect(await inspector.evaluate((element, popup) => element.contains(popup), await about.elementHandle())).toBe(true)
  await page.keyboard.press('Escape')
  await expect(inspector.getByRole('button', { name: 'About size' })).toBeFocused()
})

test('the migration guide maps old June URLs', async ({ page }) => {
  await enterDocs(page)
  await followDocsLink(page, 'Migration')
  await expect(page.getByRole('heading', { level: 1, name: 'Migration' })).toBeVisible()
  const urls = page.getByRole('table').filter({ hasText: '/design-system/layout/box' })
  await expect(urls.getByRole('row', { name: /\/design-system\/forms\/select \/components\/select/ })).toBeVisible()
})
