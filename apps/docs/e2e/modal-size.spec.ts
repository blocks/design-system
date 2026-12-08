import { expect, type Locator, type Page, test } from '@playwright/test'

async function box(locator: Locator) {
  const rect = await locator.boundingBox()
  if (!rect) throw new Error('not rendered')
  return rect
}

/** Waits for the dialog to finish scaling in, then measures it. */
async function settledBox(dialog: Locator) {
  await dialog.evaluate((element) => Promise.all(element.getAnimations({ subtree: true }).map((animation) => animation.finished)))
  return box(dialog)
}

const thumbnails = (page: Page) => page.getByRole('figure', { name: 'Example: Photo viewer' })

async function openPhoto(page: Page, name: string) {
  const thumbnail = thumbnails(page).getByRole('button', { name: `View the photo of the ${name}` })
  await thumbnail.scrollIntoViewIfNeeded()
  await thumbnail.focus()
  await page.keyboard.press('Enter')
  const dialog = page.getByRole('dialog', { name })
  await expect(dialog).toBeVisible()
  return { thumbnail, dialog }
}

test('the photo viewer is wider than the search dialog on a desktop', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/components/modal')

  // The search dialog keeps the default width.
  await page.getByRole('button', { name: 'Search the shop' }).click()
  const search = page.getByRole('dialog', { name: 'Search North Bound Goods' })
  const standard = await settledBox(search)
  expect(standard.width).toBeCloseTo(610, -1) // 38rem and its border
  await page.keyboard.press('Escape')
  await expect(search).toBeHidden()

  const { thumbnail, dialog } = await openPhoto(page, 'Beeswax Pillar Candle')
  const viewer = await settledBox(dialog)
  expect(viewer.width).toBeGreaterThan(standard.width + 300)
  expect(viewer.x).toBeGreaterThanOrEqual(0)
  expect(viewer.x + viewer.width).toBeLessThanOrEqual(1440)
  // It fits the screen's height without scrolling.
  expect(viewer.y + viewer.height).toBeLessThanOrEqual(900)
  expect(await dialog.evaluate((element) => element.scrollHeight <= element.clientHeight)).toBe(true)

  // The selected photograph, whole: contained in a landscape frame.
  const photo = dialog.getByRole('img', { name: 'A lit honey-colored beeswax pillar candle' })
  await expect.poll(() => photo.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth)).toBeGreaterThan(0)
  expect(await photo.evaluate((image: HTMLImageElement) => image.currentSrc)).toContain('beeswax-candle')
  await expect(photo).toHaveCSS('object-fit', 'contain')
  const frame = await box(photo)
  expect(frame.width / frame.height).toBeCloseTo(16 / 9, 1)

  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(thumbnail).toBeFocused()
})

test('each thumbnail opens its own photograph and gets focus back', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/components/modal')
  const photos = [
    ['Speckled Enamel Mug', 'enamel-mug'],
    ['Waxed Canvas Pouch', 'canvas-pouch'],
  ] as const
  for (const [name, file] of photos) {
    const { thumbnail, dialog } = await openPhoto(page, name)
    const photo = dialog.getByRole('img')
    await expect.poll(() => photo.evaluate((image: HTMLImageElement) => image.currentSrc)).toContain(file)
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    await expect(thumbnail).toBeFocused()
  }
})

test.describe('on a phone', () => {
  test.use({ viewport: { width: 360, height: 740 } })

  test('the photo viewer fits the screen', async ({ page }) => {
    await page.goto('/components/modal')
    const { thumbnail, dialog } = await openPhoto(page, 'Cat Leather Bookmark')
    const viewer = await settledBox(dialog)
    expect(viewer.x).toBeGreaterThanOrEqual(0)
    expect(viewer.x + viewer.width).toBeLessThanOrEqual(360)
    expect(viewer.y).toBeGreaterThanOrEqual(0)
    expect(viewer.y + viewer.height).toBeLessThanOrEqual(740)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360)
    // A portrait frame on a phone, inside the dialog.
    const photo = await box(dialog.getByRole('img'))
    expect(photo.height).toBeGreaterThan(photo.width)
    expect(photo.x + photo.width).toBeLessThanOrEqual(viewer.x + viewer.width)

    await dialog.getByRole('button', { name: 'Close' }).click()
    await expect(dialog).toBeHidden()
    await expect(thumbnail).toBeFocused()
  })
})
