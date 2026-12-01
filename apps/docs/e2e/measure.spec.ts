import { expect, test } from '@playwright/test'

const article = (page: import('@playwright/test').Page) => page.getByRole('article', { name: 'Reading a snow course' })

test('read a long article on a desktop at the reading width', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/components/measure')
  const box = await article(page).boundingBox()
  expect(box?.width).toBeCloseTo(38 * 16, 0) // the md measure
  // Centered inside the example.
  const preview = await article(page).evaluate((element) => {
    const parent = element.parentElement?.getBoundingClientRect()
    const own = element.getBoundingClientRect()
    return parent ? Math.abs(own.left - parent.left - (parent.right - own.right)) : Number.NaN
  })
  expect(preview).toBeLessThan(1)
})

test.describe('on a phone', () => {
  test.use({ viewport: { width: 360, height: 780 } })

  test('the article fits without horizontal scrolling', async ({ page }) => {
    await page.goto('/components/measure')
    const box = await article(page).boundingBox()
    expect(box && box.x + box.width).toBeLessThanOrEqual(360)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360)
    const next = article(page).getByRole('link', { name: 'Next: comparing seasons' })
    await next.scrollIntoViewIfNeeded()
    await next.click()
    await expect(page).toHaveURL(/#next-reading$/)
  })
})
