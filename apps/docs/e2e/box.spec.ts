import { expect, type Page, test } from '@playwright/test'

async function openSummary(page: Page) {
  await page.goto('/components/box')
  const summary = page.getByRole('article', { name: 'Mount Hood, 5,370 ft' })
  await expect(summary).toBeVisible()
  return summary
}

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('the server-rendered summary has its landmark, heading and action', async ({ page }) => {
    const summary = await openSummary(page)
    await expect(summary.getByRole('heading', { name: 'Mount Hood, 5,370 ft' })).toBeVisible()
    await expect(summary.getByText('Snow depth 84 in')).toBeVisible()
    await expect(summary.getByRole('link', { name: 'View station history' })).toHaveAttribute('href', '#station-history')
  })
})

for (const { name, width, row } of [
  { name: 'a phone', width: 390, row: false },
  { name: 'a desktop', width: 1280, row: true },
]) {
  test(`on ${name} the summary ${row ? 'becomes a row' : 'stacks'} without clipping its action`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    const summary = await openSummary(page)
    const heading = await summary.getByRole('heading').boundingBox()
    const action = summary.getByRole('link', { name: 'View station history' })
    const link = await action.boundingBox()
    const box = await summary.boundingBox()
    if (!heading || !link || !box) throw new Error('summary is not laid out')

    if (row) {
      expect(link.x).toBeGreaterThan(heading.x + heading.width)
      expect(Math.abs(link.y + link.height / 2 - (box.y + box.height / 2))).toBeLessThan(4)
    } else {
      expect(link.y).toBeGreaterThanOrEqual(heading.y + heading.height)
      // Stretched to the summary's content width.
      expect(link.width).toBeGreaterThan(box.width * 0.8)
    }
    // The action stays inside the summary and the page doesn't scroll sideways.
    expect(link.x + link.width).toBeLessThanOrEqual(box.x + box.width)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)

    await action.focus()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/#station-history$/)
  })
}
