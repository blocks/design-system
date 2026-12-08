import { expect, type Locator, type Page, test } from '@playwright/test'
import { pressTab } from './keyboard'

async function box(locator: Locator) {
  const rect = await locator.boundingBox()
  if (!rect) throw new Error('not rendered')
  return rect
}

const css = (locator: Locator, property: string) =>
  locator.evaluate((element, name) => getComputedStyle(element).getPropertyValue(name), property)

/** The field's border and focus ring are drawn once, by the group around the input. */
async function expectOneField(input: Locator, focused: boolean) {
  const group = input.locator('xpath=..')
  expect(await css(input, 'border-top-width')).toBe('0px')
  expect(await css(input, 'outline-style')).toBe('none')
  expect(await css(group, 'border-top-width')).toBe('1px')
  expect(await css(group, 'outline-style')).toBe(focused ? 'solid' : 'none')
  // Everything in the row sits inside the one border.
  const outer = await box(group)
  for (const child of await group.locator('> *').all()) {
    const inner = await box(child)
    expect(inner.x).toBeGreaterThanOrEqual(outer.x)
    expect(inner.x + inner.width).toBeLessThanOrEqual(outer.x + outer.width + 0.5)
    expect(inner.y).toBeGreaterThanOrEqual(outer.y)
    expect(inner.y + inner.height).toBeLessThanOrEqual(outer.y + outer.height + 0.5)
  }
  return group
}

async function openSearchDialog(page: Page) {
  const trigger = page.getByRole('button', { name: 'Search the shop' })
  await trigger.focus()
  await page.keyboard.press('Enter')
  const dialog = page.getByRole('dialog', { name: 'Search North Bound Goods' })
  await expect(dialog).toBeVisible()
  return { trigger, dialog }
}

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('search the catalog from its labeled field', async ({ page }) => {
    await page.goto('/components/inputs')
    const search = page.getByRole('search').filter({ has: page.getByLabel('Search the catalog') })
    await search.getByText('Search the catalog', { exact: true }).click()
    const field = search.getByRole('searchbox', { name: 'Search the catalog' })
    await expect(field).toBeFocused()
    await field.fill('bookmark')
    await field.press('Enter')
    await expect(page).toHaveURL('/components/inputs?q=bookmark')
  })
})

test('the catalog search draws one field around its icon and input', async ({ page }) => {
  await page.goto('/components/inputs')
  const field = page.getByRole('searchbox', { name: 'Search the catalog' })
  await field.scrollIntoViewIfNeeded()
  const group = await expectOneField(field, false)
  // The icon is decorative: the field's name is its label alone.
  await expect(group.locator('svg')).toHaveAttribute('aria-hidden', 'true')
  await page.getByRole('figure', { name: 'Example: Catalog search' }).getByText('Search the catalog', { exact: true }).click()
  await expect(field).toBeFocused()
  await expectOneField(field, true)
})

test('search the shop from the dialog by keyboard', async ({ page }) => {
  await page.goto('/components/inputs')
  const { trigger, dialog } = await openSearchDialog(page)
  const field = dialog.getByRole('searchbox', { name: 'What are you looking for?' })
  const submit = dialog.getByRole('button', { name: 'Search', exact: true })
  await expect(field).toBeFocused()
  await expectOneField(field, true)

  // An empty search doesn't submit: the field is required.
  await submit.click()
  await expect(dialog).toBeVisible()
  await expect(page).toHaveURL('/components/inputs')

  // Field, then the Search button, in reading order.
  await field.fill('candle')
  await field.focus()
  await pressTab(page)
  await expect(submit).toBeFocused()
  await expect(submit).not.toHaveCSS('outline-style', 'none')
  await expect(submit).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
  await expectOneField(field, false)
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL('/components/inputs?q=candle')
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeVisible()
})

test('Escape closes the search dialog and returns to its button', async ({ page }) => {
  await page.goto('/components/inputs')
  const { trigger, dialog } = await openSearchDialog(page)
  await page.keyboard.type('mug')
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
  await expect(page).toHaveURL('/components/inputs')
})

test.describe('on a phone', () => {
  test.use({ viewport: { width: 360, height: 780 } })

  test('the dialog’s field and Search button fit', async ({ page }) => {
    await page.goto('/components/inputs')
    const { dialog } = await openSearchDialog(page)
    const field = dialog.getByRole('searchbox', { name: 'What are you looking for?' })
    await dialog.evaluate((element) => Promise.all(element.getAnimations({ subtree: true }).map((animation) => animation.finished)))
    const group = await expectOneField(field, true)
    const rect = await box(group)
    expect(rect.x).toBeGreaterThanOrEqual(0)
    expect(rect.x + rect.width).toBeLessThanOrEqual(360)
    expect((await box(field)).width).toBeGreaterThan(120)
  })
})

test('filter extensions from the search results field', async ({ page }) => {
  await page.goto('/recipes/search-results')
  const field = page.getByRole('searchbox', { name: 'Search extensions' })
  await field.click()
  await expectOneField(field, true)
  await field.fill('git')
  await expect(page.getByRole('status').first()).toContainText(/\d+ result/)
})
