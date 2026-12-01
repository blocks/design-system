import { pressTab } from './keyboard'
import { expect, type Page, test } from '@playwright/test'

async function catalogColumns(page: Page) {
  const catalog = page.getByRole('region', { name: 'Station catalog' })
  const cards = catalog.getByRole('listitem')
  await expect(cards).toHaveCount(6)
  const lefts = await cards.evaluateAll((items) => items.map((item) => Math.round(item.getBoundingClientRect().left)))
  return { catalog, columns: new Set(lefts).size }
}

test('browse the catalog in columns on a desktop', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/components/grid')
  const { catalog, columns } = await catalogColumns(page)
  expect(columns).toBe(3)
  await catalog.getByRole('link', { name: 'Browse all stations' }).click()
  await expect(page).toHaveURL(/#all-stations$/)
})

test.describe('on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('the catalog becomes one readable list and the last link stays reachable', async ({ page }) => {
    await page.goto('/components/grid')
    const { catalog, columns } = await catalogColumns(page)
    expect(columns).toBe(1)
    // Cards fill the width without pushing the page sideways.
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
    const card = await catalog.getByRole('listitem').first().boundingBox()
    const list = await catalog.getByRole('list').boundingBox()
    expect(card && list && card.width).toBeGreaterThan((list?.width ?? 0) - 1)

    // Keyboard: the final link follows the last card.
    await catalog.getByRole('link', { name: 'Taos' }).focus()
    await pressTab(page)
    const browse = catalog.getByRole('link', { name: 'Browse all stations' })
    await expect(browse).toBeFocused()
    await expect(browse).toBeInViewport()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/#all-stations$/)
  })
})
