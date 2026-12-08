import { expect, type Locator, test } from '@playwright/test'
import { pressTab } from './keyboard'

async function box(locator: Locator) {
  const rect = await locator.boundingBox()
  if (!rect) throw new Error('not rendered')
  return rect
}

/** The button is a square of `side` and its icon sits in the middle. */
async function expectSquareAndCentered(button: Locator, side: number) {
  const outer = await box(button)
  expect(outer.width).toBeCloseTo(side, 0)
  expect(outer.height).toBeCloseTo(side, 0)
  const glyph = await box(button.locator('svg'))
  expect(glyph.x + glyph.width / 2).toBeCloseTo(outer.x + outer.width / 2, 0)
  expect(glyph.y + glyph.height / 2).toBeCloseTo(outer.y + outer.height / 2, 0)
}

test('icon-only buttons are square at every size, and a bookmark toggle announces its state', async ({ page }) => {
  await page.goto('/components/button')
  const example = page.getByRole('figure', { name: 'Example: Icon-only buttons' })
  await expectSquareAndCentered(example.getByRole('button', { name: 'Edit note' }), 28)
  await expectSquareAndCentered(example.getByRole('button', { name: 'Delete note', exact: true }), 32)
  const bookmark = example.getByRole('button', { name: 'Bookmark note' })
  await expectSquareAndCentered(bookmark, 40)
  await expect(bookmark).toHaveCSS('border-top-left-radius', '50%')

  // By keyboard: the name stays, the pressed state flips.
  await example.getByRole('button', { name: 'Delete note', exact: true }).focus()
  await pressTab(page)
  await expect(bookmark).toBeFocused()
  await expect(bookmark).not.toHaveCSS('outline-style', 'none')
  await expect(example.getByRole('button', { name: 'Bookmark note', pressed: false })).toBeVisible()
  await page.keyboard.press('Space')
  await expect(example.getByRole('button', { name: 'Bookmark note', pressed: true })).toBeVisible()
  await page.keyboard.press('Enter')
  await expect(example.getByRole('button', { name: 'Bookmark note', pressed: false })).toBeVisible()

  // Disabled stays square and out of the tab order.
  const disabled = example.getByRole('button', { name: 'Delete archived note' })
  await expect(disabled).toBeDisabled()
  await expectSquareAndCentered(disabled, 40)
  await pressTab(page)
  await expect(disabled).not.toBeFocused()
})

test('save the bookmark with its square Save toggle', async ({ page }) => {
  await page.goto('/components/media')
  const tile = page.getByRole('article', { name: 'Cat Leather Bookmark' })
  const save = tile.getByRole('button', { name: 'Save Cat Leather Bookmark' })
  await save.scrollIntoViewIfNeeded()
  await expectSquareAndCentered(save, 40)
  await save.focus()
  await expect(save).not.toHaveCSS('outline-style', 'none')
  await page.keyboard.press('Enter')
  await expect(tile.getByRole('button', { name: 'Save Cat Leather Bookmark', pressed: true })).toBeVisible()
})

test('close a dialog with its square close button', async ({ page }) => {
  await page.goto('/components/modal')
  const trigger = page.getByRole('button', { name: 'Rename item' })
  await trigger.focus()
  await page.keyboard.press('Enter')
  const dialog = page.getByRole('dialog', { name: 'Rename item' })
  const close = dialog.getByRole('button', { name: 'Close' })
  // Measure once the dialog has finished scaling in.
  await dialog.evaluate((element) => Promise.all(element.getAnimations({ subtree: true }).map((animation) => animation.finished)))
  await expectSquareAndCentered(close, 28)
  await expect(close).toHaveCSS('border-top-left-radius', '50%')
  // Tab through the dialog to its close button.
  for (let i = 0; i < 6 && !(await close.evaluate((element) => element === document.activeElement)); i++) await pressTab(page)
  await expect(close).toBeFocused()
  await expect(close).not.toHaveCSS('outline-style', 'none')
  await page.keyboard.press('Enter')
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
})
