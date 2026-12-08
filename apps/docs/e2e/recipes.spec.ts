import { enterDocs, followDocsLink } from './docs-nav'
import { expect, test } from '@playwright/test'

test('edit a board item from the recipe', async ({ page }) => {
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
    await station.getByRole('link', { name: 'Station 651 hourly feed' }).click()
    await expect(page).toHaveURL(/#station-651$/)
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

test('choose a view and a color, then add the Ridgeline jacket to the bag', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await enterDocs(page)
  await followDocsLink(page, 'Product page')
  const product = page.getByRole('article', { name: 'Ridgeline insulated jacket' })
  const view = product.getByRole('img', { name: /^Ridgeline insulated jacket in/ })
  await expect(view).toHaveAccessibleName('Ridgeline insulated jacket in Spruce, front')

  // The large view and every thumbnail are square frames; the art sits inside
  // the large frame's padding.
  const stage = await view.locator('..').boundingBox()
  const art = await view.boundingBox()
  expect(stage?.height).toBeCloseTo(stage?.width ?? 0, 0)
  expect((art?.x ?? 0) - (stage?.x ?? 0)).toBeGreaterThanOrEqual(24)
  expect((stage?.y ?? 0) + (stage?.height ?? 0) - (art?.y ?? 0) - (art?.height ?? 0)).toBeGreaterThanOrEqual(24)
  const thumbnails = product.getByRole('button', { name: /^(Front|Back|Zip detail|Packed in its pocket)$/ })
  await expect(thumbnails).toHaveCount(4)
  for (const thumbnail of await thumbnails.all()) {
    const size = await thumbnail.boundingBox()
    expect(size?.height).toBeCloseTo(size?.width ?? 0, 0)
  }

  // Switch views with the pointer and the keyboard.
  const front = product.getByRole('button', { name: 'Front' })
  const detail = product.getByRole('button', { name: 'Zip detail' })
  await expect(front).toHaveAttribute('aria-pressed', 'true')
  await detail.click()
  await expect(detail).toHaveAttribute('aria-pressed', 'true')
  await expect(front).toHaveAttribute('aria-pressed', 'false')
  await expect(view).toHaveAccessibleName('Ridgeline insulated jacket in Spruce, zip detail')
  // The selected view is outlined as well as announced.
  await expect(front).toHaveCSS('border-top-color', 'rgba(0, 0, 0, 0)')
  await expect(detail).not.toHaveCSS('border-top-color', 'rgba(0, 0, 0, 0)')
  await product.getByRole('button', { name: 'Back' }).focus()
  await page.keyboard.press('Enter')
  await expect(view).toHaveAccessibleName('Ridgeline insulated jacket in Spruce, back')

  // A new color redraws the view and names it in the legend.
  // The swatches are native radios under their chips: arrow keys move along them.
  await product.getByRole('radio', { name: 'Spruce' }).focus()
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('ArrowRight')
  await expect(product.getByRole('radio', { name: 'Glacier' })).toBeChecked()
  await expect(view).toHaveAccessibleName('Ridgeline insulated jacket in Glacier, back')
  await expect(product.getByRole('group', { name: 'Color: Glacier' })).toBeVisible()

  // Add to bag needs a size first; XL is sold out.
  const add = product.getByRole('button', { name: 'Add to bag' })
  await add.click()
  await expect(product.getByRole('alert')).toHaveText('Choose a size to add the jacket to your bag.')
  await expect(product.getByRole('radio', { name: /^XL\b.*sold out/ })).toBeDisabled()
  await product.getByRole('radiogroup', { name: 'Size' }).getByText('M', { exact: true }).click()
  await expect(product.getByRole('radio', { name: 'M', exact: true })).toBeChecked()
  await expect(product.getByRole('alert')).toBeHidden()
  await product.getByRole('combobox', { name: 'Quantity' }).selectOption('2')
  await add.click()
  const toast = page.getByRole('region', { name: 'Notifications' })
  await expect(toast).toContainText('Added to your bag')
  await expect(toast).toContainText('2 × Ridgeline insulated jacket, Glacier, size M')

  // Shipping, returns and care open in place.
  await product.getByText('Returns', { exact: true }).click()
  await expect(product.getByText(/Return unworn gear within 60 days/)).toBeVisible()
})
