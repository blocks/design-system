import { expect, type Locator, type Page, test } from '@playwright/test'

async function tabTo(page: Page, link: Locator) {
  for (let i = 0; i < 80; i++) {
    await page.keyboard.press('Tab')
    if (await link.evaluate((element) => element === document.activeElement)) return
  }
  throw new Error('the link is not reachable with Tab')
}

const outline = (link: Locator) => link.evaluate((element) => getComputedStyle(element).outlineStyle)

test('follow native and Next links from a reference page', async ({ page }) => {
  await page.goto('/components/link')
  const related = page.getByRole('navigation', { name: 'Related pages' })
  await page.evaluate(() => Object.assign(window, { __marker: 'kept' }))

  // next/link: client-side navigation, so the window survives.
  const next = related.getByRole('link', { name: 'Grid, with next/link' })
  await tabTo(page, next)
  expect(await outline(next)).not.toBe('none')
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL('/components/grid')
  await expect(page.getByRole('heading', { level: 1, name: 'Grid' })).toBeVisible()
  expect(await page.evaluate(() => (window as unknown as { __marker?: string }).__marker)).toBe('kept')
  await page.goBack()
  await expect(page).toHaveURL('/components/link')

  // A native anchor: a full page load.
  const native = related.getByRole('link', { name: 'Box, with a native link' })
  await tabTo(page, native)
  expect(await outline(native)).not.toBe('none')
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL('/components/box')
  await expect(page.getByRole('heading', { level: 1, name: 'Box' })).toBeVisible()
  expect(await page.evaluate(() => (window as unknown as { __marker?: string }).__marker)).toBeUndefined()
  await page.goBack()
  await expect(page).toHaveURL('/components/link')
  await expect(related.getByRole('link', { name: 'Box, with a native link' })).toBeVisible()
})

test('a link takes the size of the text around it', async ({ page }) => {
  await page.goto('/recipes/sign-in')
  const fontSize = (locator: Locator) => locator.evaluate((element) => getComputedStyle(element).fontSize)

  // In the small "New to Ledger?" line, the link is small too.
  const create = page.getByRole('link', { name: 'Create an account' })
  const sentence = create.locator('xpath=..')
  expect(await fontSize(create)).toBe(await fontSize(sentence))

  // A standalone link sets its own size: "Forgot password?" is `fontSize="sm"` beside a label.
  await expect(page.getByRole('link', { name: 'Forgot password?' })).toHaveCSS('font-size', '14px')
})
