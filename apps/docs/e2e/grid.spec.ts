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

async function box(locator: import('@playwright/test').Locator) {
  const rect = await locator.boundingBox()
  if (!rect) throw new Error('not rendered')
  return rect
}

// Mixed columns: one column on a phone, a template from a breakpoint up.
for (const { name, width, columns } of [
  { name: 'a phone', width: 390, columns: 1 },
  { name: 'a tablet', width: 800, columns: 2 },
  { name: 'a desktop', width: 1440, columns: 2 },
]) {
  test(`the maker story sets its photograph beside the story from md, on ${name}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/components/grid')
    const story = page.getByRole('region', { name: 'Made in small batches, close to home.' })
    const photo = await box(story.getByRole('img'))
    const text = await box(story.getByRole('heading', { name: 'Made in small batches, close to home.' }).locator('..'))
    if (columns === 1) {
      expect(text.y).toBeGreaterThanOrEqual(photo.y + photo.height)
      expect(text.width).toBeCloseTo(photo.width, 0)
    } else {
      // Side by side, the photograph's column 1.15 times the story's.
      expect(text.x).toBeGreaterThan(photo.x + photo.width)
      expect(photo.width / text.width).toBeCloseTo(1.15, 1)
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
  })
}

for (const { name, width, columns } of [
  { name: 'a phone', width: 390, columns: 1 },
  { name: 'a tablet', width: 900, columns: 1 },
  { name: 'a desktop', width: 1280, columns: 2 },
]) {
  test(`the contact form puts the pitch beside the form from lg, on ${name}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/recipes/contact-form')
    const pitch = page.getByRole('region', { name: 'Talk to sales' })
    const layout = await box(pitch.locator('..'))
    const left = await box(pitch)
    const name = page.getByRole('textbox', { name: 'Full name' })
    const field = await box(name)
    if (columns === 1) {
      expect(field.y).toBeGreaterThan(left.y + left.height)
      expect(left.width).toBeCloseTo(layout.width, 0)
    } else {
      expect(field.x).toBeGreaterThan(left.x + left.width)
      // 1fr beside 1.15fr, with the xl (32px) gap between.
      expect((layout.width - 32 - left.width) / left.width).toBeCloseTo(1.15, 1)
    }
    await name.fill('Ada Lovelace')
    await expect(name).toHaveValue('Ada Lovelace')
  })
}
