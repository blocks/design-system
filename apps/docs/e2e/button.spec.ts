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
