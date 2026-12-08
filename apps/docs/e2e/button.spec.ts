import { pressTab } from './keyboard'
import { expect, test } from '@playwright/test'
import { contrast } from './contrast'

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('save a form with a plain submit button', async ({ page }) => {
    const submissions: string[] = []
    page.on('request', (request) => {
      if (request.url().includes('station=')) submissions.push(request.url())
    })
    await page.goto('/components/button')
    const form = page.getByRole('form', { name: 'Station name' })
    await form.getByLabel('Station name').fill('Alta')
    await form.getByRole('button', { name: 'Save station' }).click()
    await expect(page).toHaveURL('/components/button?station=Alta')
    expect(submissions).toHaveLength(1)
  })
})

test('cancel a second edit without submitting', async ({ page }) => {
  await page.goto('/components/button')
  const form = page.getByRole('form', { name: 'Rename item' })
  const name = form.getByLabel('Item name')
  const status = form.getByRole('status')

  await name.fill('Launch checklist v2')
  await name.press('Enter')
  await expect(status).toHaveText('Saved “Launch checklist v2” 1 time')

  // A second edit, cancelled with the keyboard: type="button" never submits.
  await name.fill('Something else')
  await form.getByRole('button', { name: 'Cancel' }).focus()
  await page.keyboard.press('Enter')
  await expect(name).toHaveValue('Launch checklist v2')
  await expect(status).toHaveText('Saved “Launch checklist v2” 1 time')
  await expect(page).toHaveURL('/components/button')
})

test('a link styled as a button navigates', async ({ page }) => {
  await page.goto('/components/button')
  const link = page.getByRole('link', { name: 'See all variants' })
  await expect(link).toHaveCSS('min-height', '32px') // the md control height
  await link.click()
  await expect(page).toHaveURL('/components/button#variants')
})

test('a full-width link button stays inside its card', async ({ page }) => {
  await page.goto('/recipes/pricing-plans')
  const card = page.getByRole('article', { name: 'Enterprise' })
  const cardBox = await card.boundingBox()
  const linkBox = await card.getByRole('link', { name: 'Contact us' }).boundingBox()
  if (!cardBox || !linkBox) throw new Error('The Enterprise card and its link should render')
  // Border-box: width 100% includes the padding and border, so the link ends inside the card.
  expect(linkBox.x).toBeGreaterThanOrEqual(cardBox.x)
  expect(linkBox.x + linkBox.width).toBeLessThanOrEqual(cardBox.x + cardBox.width)
})

for (const colorScheme of ['light', 'dark'] as const) {
  test(`a disabled primary button stays legible (${colorScheme} preference)`, async ({ page }) => {
    await page.emulateMedia({ colorScheme })
    await page.goto('/recipes/comment-thread')
    const comment = page.getByRole('button', { name: 'Comment', exact: true })
    await expect(comment).toBeDisabled()

    const { color, background, opacity } = await comment.evaluate((element) => {
      const style = getComputedStyle(element)
      return { color: style.color, background: style.backgroundColor, opacity: style.opacity }
    })
    expect(opacity).toBe('1')
    expect(contrast(color, background)).toBeGreaterThanOrEqual(4.5)
  })
}

test('reset the catalog filters with a plain text button', async ({ page }) => {
  await page.goto('/components/button')
  const filters = page.getByRole('form', { name: 'Filters' })
  const reset = filters.getByRole('button', { name: 'Reset filters' })
  const category = filters.getByLabel('Category')
  const inStock = filters.getByRole('checkbox', { name: 'In stock only' })

  // Nothing to reset yet: disabled, and drawn as plain text.
  await expect(reset).toBeDisabled()
  await expect(reset).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
  await expect(reset).toHaveCSS('border-top-color', 'rgba(0, 0, 0, 0)')

  await category.selectOption('stationery')
  await inStock.check()
  await expect(reset).toBeEnabled()
  const resting = await reset.evaluate((element) => getComputedStyle(element).color)
  await reset.hover()
  await expect(reset).toHaveCSS('text-decoration-line', 'none')
  await expect(reset).not.toHaveCSS('color', resting)
  await expect(reset).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')

  // By keyboard: back from the first filter, a visible focus ring, then Enter.
  await category.focus()
  await pressTab(page, { shift: true })
  await expect(reset).toBeFocused()
  await expect(reset).not.toHaveCSS('outline-style', 'none')
  await page.keyboard.press('Enter')

  // The browser's native reset restores every control.
  await expect(category).toHaveValue('all')
  await expect(filters.getByLabel('Price')).toHaveValue('any')
  await expect(inStock).not.toBeChecked()
  await expect(reset).toBeDisabled()
  await expect(category).toBeFocused()
  await expect(page).toHaveURL('/components/button')
})
