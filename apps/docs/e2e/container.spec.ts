import { expect, type Locator, test } from '@playwright/test'

/** Where the storefront's column starts: centered at 1600px, then a 20–80px gutter. */
const columnStart = (width: number) => Math.max(0, (width - 1600) / 2) + Math.min(80, Math.max(20, width * 0.05))

async function box(locator: Locator) {
  const box = await locator.boundingBox()
  if (!box) throw new Error('not rendered')
  return box
}

for (const { name, width } of [
  { name: 'a phone', width: 375 },
  { name: 'a desktop', width: 1280 },
  { name: 'a window wider than the cap', width: 2000 },
]) {
  test(`the storefront's hero copy and shelf line up on ${name}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 })
    await page.goto('/demos/north-bound-goods')
    const hero = page.getByRole('region', { name: 'Cabin season.' })
    const shelf = page.getByRole('region', { name: 'The winter edit' })

    // The photograph bleeds to both edges of the window.
    const photo = await box(hero.getByRole('img'))
    expect(photo.x).toBe(0)
    expect(photo.width).toBe(width)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)

    // The copy, the shelf heading and the first tile share one left edge.
    const start = columnStart(width)
    for (const edge of [
      hero.getByRole('heading', { name: 'Cabin season.' }),
      hero.getByRole('link', { name: 'Shop the winter edit' }),
      shelf.getByRole('heading', { name: 'The winter edit' }),
      shelf.getByRole('listitem').first(),
    ]) {
      expect((await box(edge)).x).toBeCloseTo(start, 0)
    }
    // And the shelf ends the same distance from the right edge.
    const last = await box(shelf.getByRole('listitem').last())
    expect(width - (last.x + last.width)).toBeCloseTo(start, 0)
  })
}

test('the storefront follows its own width in the docs', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/components/container')
  const example = page.getByRole('figure', { name: 'Example: North Bound Goods storefront' })
  const hero = example.getByRole('region', { name: 'Cabin season.' })
  const frame = await box(hero)
  const start = frame.x + Math.min(80, Math.max(20, frame.width * 0.05))
  expect((await box(hero.getByRole('heading', { name: 'Cabin season.' }))).x).toBeCloseTo(start, 0)
  expect((await box(example.getByRole('heading', { name: 'The winter edit' }))).x).toBeCloseTo(start, 0)
  await page.getByRole('link', { name: 'Open the storefront at full width' }).click()
  await expect(page).toHaveURL('/demos/north-bound-goods')
  await expect(page.getByRole('heading', { level: 2, name: 'Cabin season.' })).toBeVisible()
})
