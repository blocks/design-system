import { expect, type Locator, type Page, test } from '@playwright/test'
import { pressTab } from './keyboard'

const hero = (page: Page) => page.getByRole('region', { name: 'Cabin season.' })
const tile = (page: Page) => page.getByRole('article', { name: 'Cat Leather Bookmark' })

async function box(locator: Locator) {
  const rect = await locator.boundingBox()
  if (!rect) throw new Error('not rendered')
  return rect
}

/** Asserts `inner` lies inside `outer`, so the frame doesn't clip it. */
async function expectInside(inner: Locator, outer: Locator) {
  const a = await box(inner)
  const b = await box(outer)
  expect(a.x).toBeGreaterThanOrEqual(b.x - 0.5)
  expect(a.y).toBeGreaterThanOrEqual(b.y - 0.5)
  expect(a.x + a.width).toBeLessThanOrEqual(b.x + b.width + 0.5)
  expect(a.y + a.height).toBeLessThanOrEqual(b.y + b.height + 0.5)
}

async function expectLoaded(image: Locator) {
  await image.scrollIntoViewIfNeeded()
  await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth)).toBeGreaterThan(0)
}

test('shop the winter edit from the hero on a desktop', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/components/media')
  const section = hero(page)
  const photo = section.getByRole('img', { name: /log cabin with lit windows/ })
  await expectLoaded(photo)
  // The photograph fills the frame, cropped around the cabin.
  expect(await box(photo)).toEqual(await box(section))
  await expect(photo).toHaveCSS('object-fit', 'cover')
  await expect(photo).toHaveCSS('object-position', '70% 77%')
  // The frame keeps at least its 2:1 shape and holds the copy.
  const frame = await box(section)
  expect(frame.height).toBeGreaterThanOrEqual(frame.width / 2 - 1)
  await expect(section.getByText('The winter edit', { exact: true })).toBeVisible()
  const cta = section.getByRole('link', { name: 'Shop the winter edit' })
  await expectInside(cta, section)
  // The decorative gradient layer doesn't take the click.
  await cta.click()
  await expect(page).toHaveURL(/#winter-edit$/)
})

test.describe('on a phone', () => {
  test.use({ viewport: { width: 360, height: 780 } })

  test('the hero keeps its copy and the cabin in view, and the link is reachable by keyboard', async ({ page }) => {
    await page.goto('/components/media')
    const section = hero(page)
    await section.scrollIntoViewIfNeeded()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360)
    // Portrait on a phone; taller still if the copy needs it, never clipped.
    const frame = await box(section)
    expect(frame.height).toBeGreaterThanOrEqual((frame.width * 5) / 4 - 1)
    const heading = section.getByRole('heading', { name: 'Cabin season.' })
    await expectInside(heading, section)
    const cta = section.getByRole('link', { name: 'Shop the winter edit' })
    await expectInside(cta, section)
    await expect(section.getByRole('img')).toHaveCSS('object-position', '70% 77%')

    // Larger text grows the frame rather than cutting the copy off below.
    const before = (await box(section)).height
    await page.evaluate(() => {
      document.documentElement.style.fontSize = '200%'
    })
    await expect.poll(async () => (await box(section)).height).toBeGreaterThan(before)
    expect((await box(cta)).y + (await box(cta)).height).toBeLessThanOrEqual((await box(section)).y + (await box(section)).height + 0.5)
    await page.evaluate(() => {
      document.documentElement.style.fontSize = ''
    })

    // Back from the example's source toggle, the next stop before it.
    await page.getByRole('figure', { name: 'Example: Cabin season' }).getByText(/^Source/).focus()
    await pressTab(page, { shift: true })
    await expect(cta).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/#winter-edit$/)
  })
})

test('save the bookmark without leaving the tile, then open it', async ({ page }) => {
  await page.goto('/components/media')
  const article = tile(page)
  const media = article.getByRole('img', { name: /cognac leather bookmark/ })
  await expectLoaded(media)
  // A nearly square portrait crop, about 1 to 1.07.
  const { width, height } = await box(media)
  expect(height / width).toBeCloseTo(1.07, 1)

  const save = article.getByRole('button', { name: 'Save Cat Leather Bookmark' })
  await expect(save).toHaveAttribute('aria-pressed', 'false')
  await expectInside(save, media)
  const url = page.url()
  await save.focus()
  await page.keyboard.press('Space')
  await expect(save).toHaveAttribute('aria-pressed', 'true')
  expect(page.url()).toBe(url)
  // The name stays the same; only the pressed state changes.
  await page.keyboard.press('Enter')
  await expect(article.getByRole('button', { name: 'Save Cat Leather Bookmark' })).toHaveAttribute('aria-pressed', 'false')
  await save.click()
  await expect(save).toHaveAttribute('aria-pressed', 'true')

  // The product link is the next stop and works on its own.
  await save.focus()
  await pressTab(page)
  const link = article.getByRole('link', { name: 'Cat Leather Bookmark' })
  await expect(link).toBeFocused()
  await expect(article.getByText('Ark Colour Design')).toBeVisible()
  await expect(article.getByText('$14')).toBeVisible()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#cat-leather-bookmark$/)
  await expect(save).toHaveAttribute('aria-pressed', 'true')
})
